const assert=require("node:assert/strict")
const {buildSync}=require('esbuild')
const out=buildSync({stdin:{contents:'export * from "./src/data/sellCatalog";export * from "./src/pages/sell/estimate";export * from "./src/pages/sell/conditionGroups"',resolveDir:process.cwd()},bundle:true,write:false,format:"cjs",loader:{".webp":"empty"}})
const mod={};new Function("module",out.outputFiles[0].text)(mod)
const {SELL_CATALOG,variantFactor,variantOptions,searchModels,initialOffer,offerLimit,estimatePrice,conditionGroups}=mod.exports
let models=0,variants=0,checks=0,unpriced=0

for(const [cat,c] of Object.entries(SELL_CATALOG)){
 const {first,second,screenQs,problemQs}=conditionGroups(cat,5)
 const questions=[...first,...second].flatMap(g=>g.questions)
 assert.equal(questions.length,screenQs.length+problemQs.length)
 assert.equal(new Set(questions.map(q=>q.label)).size,questions.length)
 for(const [brand,list] of Object.entries(c.models)){
  for(const m of list){
   models++
   if(!m.base){unpriced++;continue}
   let opts=m.variants?.length ? m.variants : []
   if(!opts.length){
    const u=variantOptions(cat,m)
    for(const [si,storage] of (u.storage?.opts||[""]).entries())for(const [ri,ram] of (u.ram?.opts||[""]).entries()){
     opts.push({storage,ram,price:m.cashify?m.base:Math.floor(m.base*variantFactor(cat,si,ri,m))})
    }
   }
   for(const {ram,storage,price} of opts){
    variants++
    for(const k of [1,.88,.72])for(const extra of [0,400,500,600,900,1000,1100,1500]){
     const q=initialOffer(price,k,extra)
     const p={cat,basePrice:price}
     const ok=estimatePrice(q,[],key=>p[key])
     const fault=estimatePrice(q,[],key=>key==="problems"?problemQs[0].label:p[key])
     assert(q>0&&q<=price*.6&&ok.final<=price*.5&&ok.final<q&&fault.final<ok.final&&fault.final>=0,JSON.stringify({cat,price,q,ok,fault}))
     assert.equal(fault.deductions.reduce((sum,d)=>sum+d.amount,0),q-fault.final)
     checks++
    }
   }
  }
 }
}
for (const item of searchModels("")) {
 const model=SELL_CATALOG[item.category].models[item.brand].find(m=>m.name===item.name && offerLimit(m.base)===item.price)
 assert(model, item.name)
}
console.log({models,variants,checks,unpriced})
