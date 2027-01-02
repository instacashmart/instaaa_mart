// Run from the app directory with Playwright, Chrome, and local Firestore on port 8739.
// Auth is mocked. Firestore applies the real rules to the pickup form and price import.
const fs=require("fs"), assert=require("assert/strict");
const {chromium}=require('playwright');
(async()=>{
 const {outputFiles}=await require("esbuild").build({stdin:{contents:`
 import {createRoot} from 'react-dom/client';
 import {BrowserRouter} from "react-router-dom";
 import {PickupPage} from "./src/pages/sell/PickupPage";
 import {usePriceBooks, importPrices} from "./src/data/priceBooks";
 import {defaultBooks} from "./src/data/sellModels";
 import {db} from "./src/firebase";
 function Test(){
 const {ready,books}=usePriceBooks();
 if(location.search==="?admin")return <button onClick={()=>importPrices(defaultBooks)}>Import</button>
 return <BrowserRouter><div id="ready">{ready ? Object.keys(books).length : "connecting"}</div><PickupPage/></BrowserRouter>
 }
 createRoot(document.getElementById("app")).render(<Test/>)
 `,loader:"jsx",resolveDir:process.cwd()},bundle:true,write:false,jsx:"automatic",
 define:{"import.meta.env":"{}"},loader:{".css":"empty",".webp":"empty",".svg":"empty",".png":"empty",".jpg":"empty",".jpeg":"empty"},
 plugins:[{name:"db",setup(b){
 b.onLoad({filter:/[\\/]firebase\.js$/},()=>({contents:`
 import {initializeApp} from 'firebase/app';
 import {getFirestore,connectFirestoreEmulator} from 'firebase/firestore';
 export const db=getFirestore(initializeApp({projectId:"demo-pickup-${Date.now()}",appId:"test",apiKey:"test"}));
 const admin=location.search==="?admin";
 connectFirestoreEmulator(db,'127.0.0.1',8739,{mockUserToken:{sub:admin?"admin":"buyer",admin}});
 const user={uid:"buyer",providerData:[{providerId:"google.com"}],getIdToken:async()=>"local",getIdTokenResult:async()=>({claims:{}})};
 export const auth={currentUser:location.search.includes("blocked")&&!sessionStorage.returned?null:user}, authReady=Promise.resolve(),getFirebaseUser=async()=>auth.currentUser,hasAdminAccess=()=>admin;
 export function signInWithGoogle(){throw {code:"auth/popup-blocked"}}
 export function startGoogleRedirect(){sessionStorage.returned="yes";location.reload()}
 `,resolveDir:process.cwd()}));
 b.onLoad({filter:/AppContext[.]jsx$/},()=>({contents:'export const useApp=()=>({user:null,city:"Chennai"})'}));
 b.onLoad({filter:/LocationGate[.]jsx$/},()=>({contents:'export const LocationButton=()=>null'}));
 b.onLoad({filter:/ProductArt[.]jsx$/},()=>({contents:"export const ProductArt=()=>null"}));
 b.onLoad({filter:/Logo[.]jsx$/},()=>({contents:'export const SimpleHeader=()=>null,headerButtonClass=""'}));
 b.onLoad({filter:/store[.]js$/},({path})=>path.endsWith("lib/store.js")||path.endsWith("lib\\store.js")?{contents:fs.readFileSync(path,"utf8").replace("if (auth) {","if (false) {")}:null);
 b.onLoad({filter:/[\\/](vehicles|sellModels)\.js$/},({path})=>({contents:fs.readFileSync(path,"utf8").replace(/import\.meta\.glob\([^]*?\}\)/g,"{}")}));
 }}]});
 const browser=await chromium.launch({channel:"chrome"});
 try {
 const context=await browser.newContext({viewport:{width:375,height:812}});
 await context.route("http://127.0.0.1:8739/ui-test**",route=>route.fulfill({contentType:"text/html",body:'<div id="app"></div>'}));
 const page=async suffix=>{
 const p=await context.newPage();p.setDefaultTimeout(26000);
 p.on("pageerror",e=>console.log("ERR",e.message.slice(0,180)));
 p.on("console",m=>{if(m.type()==="error")console.log(m.text().slice(0,140))});
 await p.goto("http://127.0.0.1:8739/ui-test"+suffix);
 await p.addScriptTag({content:outputFiles[0].text});return p};
 const query="?cat=phone&brand=Apple&model=Apple+iPhone+18+Pro+Max&ram=12+GB&storage=256+GB&basePrice=132000";
 const c=await page(query);
 const fill=async p=>{
 await p.locator("#addressInput").fill("123 Test Street, Chennai");
 await p.locator("#phoneInput").fill("9000000000");
 await p.getByText("Choose pickup time",{exact:false}).click();
 for(const input of await p.locator("input[name=timeSlot]").all()){
 await input.click();assert(await input.isChecked());
 }
 await p.locator("#customFromInput").fill("01:00");
 await p.locator("#customToInput").fill("02:00");
 await p.locator("#expectedPriceInput").fill("8500");
 };
 try{
 await fill(c);
 assert.equal(await c.locator("input[name=timeSlot]").count(),5);
 await c.locator("#ready").getByText("0",{exact:true}).waitFor();
 await c.locator('button[type=submit]').click();
 await c.getByText(/temporarily unavailable/).waitFor();
 console.log("Empty price book error verified");
 const a=await page("?admin");
 await a.getByText("Import").click();
 await c.locator("#ready").getByText("9",{exact:true}).waitFor();
 await c.locator('button[type=submit]').click();
 await c.getByRole("heading",{name:"Pickup Confirmed",exact:true}).first().waitFor();
 console.log("Live price recovery, custom time and pickup saved");
 await a.close();await c.close();
 const p=await page(query+"&blocked=1");
 await fill(p);
 await p.locator("#ready").getByText("9",{exact:true}).waitFor();
 await p.locator("input[name=timeSlot]").first().click();
 await Promise.all([p.waitForNavigation({waitUntil:"domcontentloaded"}),p.locator('button[type=submit]').click()]);
 await p.addScriptTag({content:outputFiles[0].text});
 console.log("restored", await p.locator("#expectedPriceInput").inputValue(),await p.locator("input[name=timeSlot]").first().isChecked());
 assert.equal(await p.locator("#expectedPriceInput").inputValue(),"8500");
 assert(await p.locator("input[name=timeSlot]").first().isChecked());
 await p.locator("#ready").getByText("9",{exact:true}).waitFor();
 await p.locator('button[type=submit]').click();
 await p.getByRole("heading",{name:"Pickup Confirmed",exact:true}).first().waitFor();
 console.log("Redirect draft restored and morning booking saved");
 }catch(e){for (const p of context.pages())console.log((await p.locator("body").innerText()).slice(-240));throw e}
 }finally{await browser.close()}
})().catch(e=>{console.error(String(e).slice(0,400));process.exitCode=1});