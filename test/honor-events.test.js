const test=require('node:test')
const assert=require('node:assert/strict')
const H=require('../lib/honor-events')
const R=require('../lib/villa-rewards')
function storage(){
 const data=new Map(),leases=new Map()
 const redis=async cmds=>cmds.map(([cmd,key,a,b,c,d,e,f])=>{
  if(cmd==='HKEYS')return [...data.keys()]
  if(cmd==='HSETNX'){if(!data.has(a))data.set(a,b);return 1}
  if(cmd==='SADD')return 1
  if(cmd==='HGET')return data.get(a)
  if(cmd==='HMGET')return [data.get(a),data.get(b)]
  if(cmd==='EVAL'){
   if(key.includes('HEXISTS')){
    if(data.has(e)||leases.has(b))return null
    leases.set(b,d);return 'OK'
   }
   if(leases.get(b)!==d)return 0
   if(f==='honor-renew')return 1
   leases.delete(b);data.set(e,d);return 1
  }
  throw Error(cmd)
 })
 return {redis,data,leases}
}
test('Six weekly series plus Royal and repeats do not qualify',()=>{
 for(const [counts,ok] of [[[22,1,1,1,1,1,0,1],false],[[1,1,1,1,1,1,0,0],false],[[1,1,1,1,1,1,1,0],true]]){
  assert.equal(R.grantsFor(30,counts).grandSlam,ok)
 }
})
test('Historical 7/7 precedes latest official month, inventory is unique',async()=>{
 const {redis,data}=storage()
 const earned=['month:01.2026','month:12.2025','month:01.2026']
 const run=()=>H.sync('x','nick',earned,true,redis)
 const list=await run()
 assert.deepEqual(list.map(x=>x.id),['grand_slam_7:x','player_month:x:2026-01'])
 await Promise.all([run(),run()])
 assert.equal([...data.keys()].filter(k=>k.startsWith('item:')).length,4)
 assert.equal(H.events('x','nick',[H.GRAND],false)[0].title,H.TITLE)
})
test('Two clients, interruption before acknowledgement, skip and next month',async()=>{
 const {redis,leases}=storage(),earned=[]
 const run=()=>H.sync('x','nick',earned,false,redis)
 assert.deepEqual(await run(),[])
 earned.push('month:01.2026')
 const [{id:event}]=await run()
 const send=async(action,device='a')=>(await H.receipt('x',{event,action:'honor-'+action,attempt:device.repeat(32)},redis)).accepted
 assert.ok(await send('start'))
 assert.ok(await send('renew'))
 assert.ok(!await send('start','b'))
 assert.ok(!await send('seen','b'))
 leases.clear()
 assert.equal((await run()).length,1)
 assert.ok(await send('start','b'))
 assert.ok(await send('seen','b'))
 assert.ok(!await send('start'))
 assert.deepEqual(await run(),[])
 earned.push('month:02.2026')
 assert.deepEqual((await run()).map(x=>x.month),['02.2026'])
})
test('Independent equipment slots require actual entitlement',()=>{
 assert.throws(()=>H.select({},{month:'01.2026'},[],true))
 assert.throws(()=>H.select({},{bracelet:true},[],false))
 assert.deepEqual(H.select({month:'01.2026'},{ring:true,bracelet:true},[H.GRAND],false),{month:'01.2026',ring:true,bracelet:true})
})
test('VII shares the loadout with ordinary jewelry and clothing without spending either',()=>{
 const equipped={ring:2,arms:[[1],[3]]}
 const kit={outfit:4,platinum:4}
 const r={...R.grantsFor(7,[1,1,1,1,1,1,1,0]),kit,equipped,honorWear:{ring:true,bracelet:true}}
 const garage=R.decorate({stats:{},loadout:{shoes:'saved'}},r)
 assert.deepEqual(garage.loadout.honorGear,r.honorWear)
 assert.deepEqual(garage.loadout.villaJewels.arms,[[1],[3]])
 assert.equal(garage.loadout.villaJewels.ring,2)
 assert.equal(garage.loadout.shoes,'saved')
 assert.deepEqual(garage.loadout.villaKit,kit)
})
