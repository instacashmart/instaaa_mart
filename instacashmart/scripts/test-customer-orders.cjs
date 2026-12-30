const root=process.cwd()+'/node_modules/firebase/'
const {initializeApp}=require(root+'app')
const {getFirestore,doc,setDoc,getDoc,updateDoc,serverTimestamp,connectFirestoreEmulator,deleteDoc,terminate}=require(root+'firestore')
const assert=require('node:assert/strict')
let count=0
function user(uid,admin=false){
 const app=initializeApp({projectId:"demo-icm",apiKey:"test",appId:"test"},uid)
 const db=getFirestore(app)
 connectFirestoreEmulator(db,"127.0.0.1",8739,{mockUserToken:{sub:uid,admin}})
 return db
}
const customer=user("c-owner"), stranger=user("c-other"), admin=user("c-admin",true)
const deny=async f=>{await assert.rejects(f,e=>e.code==='permission-denied');count++}
;(async()=>{
for(const type of ["sell","buy"]){
 const id="TEST-"+Date.now()
 const r=db=>doc(db,type,id)
 const data={id,createdAt:new Date().toISOString(),status:"New",ownerUid:"c-owner",phone:"9000000000",address:"42 Test Street",location:"Chennai",date:"2030-12-31",timeSlot:"9 AM – 12 PM",pincode:"600001"}
 const edit={phone:"9111111111",customerAction:"edited",customerRevision:1,customerChangedAt:serverTimestamp()}
 const cancel=revision=>({status:'Cancelled',customerAction:'cancelled',customerRevision:revision,note:'Cancelled by customer.',customerChangedAt:serverTimestamp()})
 await deny(()=>setDoc(r(customer),{...data,status:"Paid"}))
 await setDoc(r(customer),data)
 await deny(()=>getDoc(r(stranger)))
 await deny(()=>updateDoc(r(stranger),edit))
 await deny(()=>updateDoc(r(stranger),cancel(1)))
 await deny(()=>updateDoc(r(customer),{...edit,estimatedPrice:5}))
 await deny(()=>updateDoc(r(customer),{...edit,ownerUid:"c-other"}))
 await deny(()=>updateDoc(r(customer),{...edit,technician:{name:"bad"}}))
 await deny(()=>updateDoc(r(customer),{...edit,customerChangedAt:new Date(0)}))
 await deny(()=>deleteDoc(r(customer)))
 await updateDoc(r(customer),edit)
 assert.equal((await getDoc(r(admin))).data().phone,edit.phone)
 await deny(()=>updateDoc(r(customer),{...edit,address:'Changed street'}))
 let rev=2
 if(type==="sell"){
 const assignment={status:'Scheduled',technician:{name:'Ravi'},history:{New:data.createdAt,Scheduled:data.createdAt}}
 await updateDoc(r(admin),assignment)
 const reschedule={...edit,customerRevision:rev++,date:'2031-01-01'}
 await deny(()=>updateDoc(r(customer),reschedule))
 await updateDoc(r(customer),{...reschedule,status:'New',technician:null,history:{New:data.createdAt},note:'Pickup changed. Awaiting technician assignment.'})
 await updateDoc(r(admin),assignment)
 }else await updateDoc(r(customer),{...edit,pincode:'600002',customerRevision:rev++})
 await updateDoc(r(customer),cancel(rev++))
 assert.equal((await getDoc(r(admin))).data().status,'Cancelled')
 await deny(()=>updateDoc(r(customer),{...edit,customerRevision:rev,address:"another address"}))
 for(const status of (type==='sell'?['Picked up','Paid']:['Packed','Shipped','Delivered'])){
 await updateDoc(r(admin),{status})
 await deny(()=>updateDoc(r(customer),cancel(rev)))
 await deny(()=>updateDoc(r(customer),{...edit,customerRevision:rev,address:'Another street'}))
 }
 console.log(type,'owner edits, admin reads, cancellation passed')
}
console.log(count,'disallowed operations rejected')
await Promise.all([customer,stranger,admin].map(terminate))
})().then(()=>process.exit(0)).catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)})
