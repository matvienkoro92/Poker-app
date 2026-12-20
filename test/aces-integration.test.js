'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const rewards=require('../lib/villa-rewards')
const {nickKey}=require('../lib/profile-appearance')
const rows=require('../lib/player-hall-tournament-results.json')
const calendar=rewards.calendar()
const index=rewards.indexRows(rows,calendar,nickKey)
test('all weekly grants and Royal thresholds',()=>{
 const unlocked=new Set()
 const slots=['ring','vehicle','outfit','frame','cue','table','backgammon','checkers','chess','goldRing','paint','platinum','edition']
 for(let n=0;n<=5;n++){
  const r=rewards.grantsFor(8*n,Array(8).fill(n))
  for(let i=0;i<7;i++)for(const k of slots){
   const id=i+':'+k,has=r.grants.includes(id)
   assert.equal(has,n>=1)
   if(has)unlocked.add(id)
  }
  assert.equal(r.grants.includes('7:royalCoupe'),n>=3)
  assert.equal(r.grants.includes('7:royalYacht'),n>=5)
  assert.equal(r.absolute,n>0)
 }
 assert.equal(unlocked.size,91)
})
test('published winners reconcile per nickname and series, repeated input is idempotent',()=>{
 assert.deepEqual(rewards.indexRows([...rows,...rows],calendar,nickKey),index)
 calendar.forEach((list,i)=>{
  const expected=new Map()
  for(const [,places] of list)for(const [place,nick] of places)if(+place===1){
   const key=nickKey(nick)
   expected.set(key,(expected.get(key)||0)+1)
  }
  for(const [key,n] of expected)assert.equal(index.get(key)?.[i],n)
  for(const [key,counts] of index)assert.equal(counts[i],expected.get(key)||0)
 })
})
test('equipment and receipt survive reload and are visible to another player',async t=>{
 const social=require('../lib/club-social'),store=new Map(),id='ID000001'
 const nick=[...index].find(([,counts])=>counts[0]===1)[0]
 t.mock.method(social,'memberProfile',async()=>({bound:true,nick,level:10,accountId:id}))
 t.mock.method(social,'redis',async commands=>commands.map(([cmd,k,a,b,c,d])=>{
  if(cmd==='SET'){store.set(k,a);return 'OK'}
  if(cmd==='EVAL'&&b==='poker_app:player_hall:'+id){assert.equal(store.get(b)||'',c);store.set(b,d);return 1}
  if(cmd==='SMEMBERS')return []
  return store.get(k)||null
 }))
 const h=require('../lib/player-hall')
 const before=await h.read(id,true)
 assert.equal(before.collections.counts[0],1)
 assert.equal(rewards.choose({arms:[[],[]],ring:0,gold:false},before.collections).gold,false)
 const kit={frame:0,vehicle:0,paint:0,chess:0,checkers:0,backgammon:0,cue:0,table:0}
 const body={version:0,featured:[],theme:'walnut',goal:'wins',villaKit:kit,jewels:{arms:[[1],[]],ring:0}}
 await h.save(id,body)
 const after=await h.read(id,true)
 assert.deepEqual(after.collections.kit,kit)
 assert.equal(after.garage.loadout.villaJewels.gold,true)
 assert.deepEqual((await h.showcase(id,false)).garage.loadout.villaKit,kit)
 const r=before.collections
 const snapshot={wins:r.wins,counts:r.counts,absolute:r.absolute,level:10,months:[],milestones:r.milestones.map(x=>x.art)}
 assert.equal((await h.prizeStatus(id)).pending,true)
 await assert.rejects(h.acknowledge(id,{...snapshot,wins:99999}),{status:409})
 await h.acknowledge(id,snapshot)
 assert.equal((await h.prizeStatus(id)).pending,false)
 assert.deepEqual((await h.read(id,true)).collections.seen,snapshot)
 const upgraded={outfit:0,platinum:0,vehicle:0,edition:0}
 await h.save(id,{...body,version:1,villaKit:upgraded,jewels:{...body.jewels,gold:false}})
 const restored=await h.read(id,true)
 assert.deepEqual(restored.collections.kit,upgraded)
 assert.equal(restored.garage.loadout.outfitCups,restored.collections.counts[0])
 assert.equal(restored.garage.loadout.villaJewels.gold,false)
 await h.save(id,{...body,version:2,villaKit:{},jewels:{arms:[[],[]],ring:null}})
 assert.deepEqual((await h.read(id,true)).collections.kit,{})
})
for(const discipline of ['chess','long','pool8'])test('immutable host rewards: '+discipline,async()=>{
 let room
 const kit={cue:0,table:0,chess:0,backgammon:0,checkers:0}
 const service=require('../lib/'+(discipline==='pool8'?'billiards':'board-games')+'-room')({
  profile:async m=>({level:10,accountId:m==='a'?'ID000001':'ID000002'}),gameKit:async()=>({...kit}),
  create:async(_,r)=>{room=structuredClone(r);return true},load:async()=>structuredClone(room),
  cas:async(...args)=>{room=structuredClone(args.find(x=>x?.players));return true}
 })
 const first=await service.call('a',{action:'create',discipline,villaKit:{cue:5}})
 assert.deepEqual(first.villaKit,kit)
 const roomId=first.roomId
 for(const action of ['join','watch']){
  const result=await service.call(action,{action,roomId,villaKit:{cue:4}})
  assert.deepEqual(result.villaKit,kit)
 }
})
