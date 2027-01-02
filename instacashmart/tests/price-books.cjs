// From the app root, run node tests/price-books.cjs [--emulator] with demo-icm on port 8739.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const {build} = require("esbuild");
const {initializeApp} = require("firebase/app");
const {getFirestore,connectFirestoreEmulator,doc,getDoc,setDoc,terminate,setLogLevel} = require("firebase/firestore");
async function main() {
  const result = await build({stdin:{contents:`
    export * from "./src/data/sellCatalog";
    export * from "./src/data/priceRecords";
    export * from "./src/data/priceBooks";
    export * from "./src/data/vehicles";
    export * from "./src/pages/sell/evaluateDevice";`,resolveDir:process.cwd()},
    plugins:[{name:"fixtures",setup(b){
      b.onLoad({filter:/[\\/](firebase|vehicles|store)\.js$/},({path})=>{
        if(path.endsWith("vehicles.js"))return {contents:fs.readFileSync(path,"utf8").replace(/import\.meta\.glob\([^]*?\);/g,"{};")};
        return {contents:"export const db=null;export const useStoreList=()=>[]"};
      });
    }}],bundle:true,packages:"external",write:false,format:"cjs",loader:{".webp":"empty",".svg":"empty",".png":"empty"}});
  const mod={};new Function("module","require",result.outputFiles[0].text)(mod,require);
  const {SELL_CATALOG,VEHICLE_PRICES,makeBooks,savePrice,importPrices,pricedModel,evaluateDevice,variantOptions,variantFactor,resaleVariants}=mod.exports;
  const catalog=Object.fromEntries(Object.entries(SELL_CATALOG).map(([k,c])=>[k,c.models]));
  const books=makeBooks(catalog,VEHICLE_PRICES);
  let count=0;
  for (const [key,value] of Object.entries(books)) {
    const bytes=Buffer.byteLength(JSON.stringify(value));
    console.log(key,bytes);
    assert(bytes < 900000);
    for (const [brand,models] of Object.entries(value.brands)) {
      for (const [name,record] of Object.entries(models)) {
        assert(record.base>0,name);
        if(!catalog[key])continue;
        const m=catalog[key][brand].find(m=>m.name===name);
        assert.equal(record.mode,resaleVariants(key,brand,m).length?"resale":"standard");
        const opts=variantOptions(key,m);
        for (const [spec,price] of Object.entries(record.prices)){
          const [ram,storage]=spec.split("|");
          const factor=variantFactor(key,opts.storage?.opts.indexOf(storage),opts.ram?.opts.indexOf(ram),m);
          const expected=m.variants?.find(v=>v.ram===ram&&v.storage===storage)?.price ??
            (m.cashify?m.base:Math.floor(m.base*factor));
          assert.equal(price,expected);
          assert(price>0);
          count++;
        }
      }
    }
  }
  console.log(count,"variant prices checked");
  if(!process.argv.includes("--emulator"))return;
  setLogLevel("silent");
  function client(uid,admin=false){
    const db=getFirestore(initializeApp({projectId:"demo-icm",apiKey:"test",appId:"test"},uid));
    connectFirestoreEmulator(db,"127.0.0.1",8739,{mockUserToken:{sub:uid,admin}});
    return db;
  }
  const a=client("admin",true),c=client("customer");
  const deny=f=>assert.rejects(f,e=>e.code==="permission-denied");
  try {
    await importPrices(()=>books,a);
    for(const category of Object.keys(books)) {
      const ref=doc(c,"priceBooks",category);
      const actual=(await getDoc(ref)).data();
      await deny(()=>setDoc(ref,{brands:{}}));
      const [brand,models]=Object.entries(actual.brands).find(([,m])=>Object.keys(m).length);
      const [name,previous]=Object.entries(models)[0];
      const base=previous.base+100;
      const record={...previous,base};
      if(previous.prices)record.prices=Object.fromEntries(Object.keys(previous.prices).map(k=>[k,base]));
      const edit={category,brand,name,record,previous};
      await savePrice(edit,a);
      await assert.rejects(()=>savePrice(edit,a),/Another admin/);
      await importPrices(()=>books,a);
      const updated=(await getDoc(ref)).data().brands[brand][name];
      assert.equal(updated.base,base);
      if (!updated.prices)continue;
      const [ram,storage]=Object.keys(updated.prices)[0].split("|");
      const list=catalog[category][brand],index=list.findIndex(m=>m.name===name);
      list[index]=pricedModel(list[index],updated);
      const q=evaluateDevice(new URLSearchParams({cat:category,brand,model:name,ram,storage,basePrice:"999999"}),[]);
      assert.equal(q.listed,base);
      assert(q.final < base);
      assert.equal(q.final,Math.floor(q.base * 5 / 6));
      const id=category+Date.now();
      const order={id,brand,category,model:name,ram,storage,pricingMode:updated.mode,basePrice:base,
        quote:q.base,estimatedPrice:q.final,expectedPrice:q.final,status:"New",ownerUid:"customer"};
      const dest=doc(c,"sell",id);
      await deny(()=>setDoc(dest,{...order,basePrice:base+1}));
      await deny(()=>setDoc(dest,{...order,pricingMode:updated.mode==="resale"?"standard":"resale"}));
      await setDoc(dest,order);
      console.log(category,brand,name,updated.mode,"passed");
    }
  } finally {await Promise.all([terminate(a),terminate(c)])}
}
main().catch(e=>{console.error(e);process.exitCode=1});
