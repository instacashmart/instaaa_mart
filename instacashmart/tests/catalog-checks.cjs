const assert=require("node:assert/strict")
const {buildSync}=require('esbuild')
const out=buildSync({stdin:{contents:'export * from "./src/data/sellCatalog";export * from "./src/pages/sell/evaluateDevice";export * from "./src/pages/sell/estimate";export * from "./src/pages/sell/conditionGroups"',resolveDir:process.cwd()},bundle:true,write:false,format:"cjs",loader:{".webp":"empty"}})
const mod={};new Function("module",out.outputFiles[0].text)(mod)
const {SELL_CATALOG,variantFactor,variantOptions,searchModels,initialOffer,maximumEstimate,estimatePrice,conditionGroups}=mod.exports
let models=0,variants=0,checks=0,unpriced=0

for(const [cat,c] of Object.entries(SELL_CATALOG)){
 const {first,second,screenQs,problemQs}=conditionGroups(cat,5)
 const questions=[...first,...second].flatMap(g=>g.questions)
 assert.equal(questions.length,screenQs.length+problemQs.length)
 assert(first.length && second.length && [...first,...second].every(g=>g.questions.length && g.cell))
 assert.equal(5 + questions.length, {phone:20,laptop:17,tablet:20,smartwatch:16,earbuds:11,console:15,camera:16}[cat], cat)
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
 const model=SELL_CATALOG[item.category].models[item.brand].find(m=>m.name===item.name && maximumEstimate(item.category, item.brand, m)===item.price)
 assert(model, item.name)
}
console.log({models,variants,checks,unpriced})

const {evaluateDevice, resaleVariants, RESALE_BRANDS} = mod.exports;
let matched = 0;
for (const brand of RESALE_BRANDS) {
  for (const model of SELL_CATALOG.phone.models[brand]) {
    for (const variant of resaleVariants("phone", brand, model)) {
      const params = new URLSearchParams({
        cat:"phone", brand, model:model.name, ram:variant.ram, storage:variant.storage,
        condition:"Flawless condition", accessories:"Original Box, Original charger, Purchase bill",
        price:"99", basePrice:"999999", estimate:"999999",
      });
      const clean = evaluateDevice(params, []);
      assert.equal(clean.resale, true);
      assert.equal(clean.listed, variant.price);
      assert.equal(clean.final, Math.floor(variant.price * 5 / 6));
      assert(clean.final < clean.listed);
      assert.equal(clean.totalDeduction, variant.price - clean.final);
      assert.equal(maximumEstimate("phone",brand,model), Math.floor(model.base * 5 / 6));
      params.set("screenBody", "Broken/scratch on device screen");
      const damaged = evaluateDevice(params, []);
      assert.equal(damaged.final, clean.final - Math.ceil(clean.final * .18));
      params.set("storage", "unknown");
      assert.equal(evaluateDevice(params, []).resale, false);
      matched++;
    }
  }
}
assert(matched > 0);
console.log("Exact resale variants:", matched);
