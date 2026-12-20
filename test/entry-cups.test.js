'use strict'
const test=require('node:test')
const assert=require('node:assert/strict')
const social=require('../lib/club-social')
const home=require('../lib/home-cups')
const rewards=require('../lib/villa-rewards')
const rows=require('../lib/player-hall-tournament-results.json')
const {nickKey}=require('../lib/profile-appearance')
const db=new Map()
let offline=false
social.redis=async commands=>{
 if(offline)throw Error('offline')
 return commands.map(([cmd,key,...args])=>{
  assert.match(key,/^poker_app:cups:entry:/)
  if(!db.has(key))db.set(key,new Map())
  const hash=db.get(key)
  if(cmd==='HGET')return hash.get(args[0])??null
  if(cmd==='HMGET')return args.map(id=>hash.get(id)??null)
  assert.equal(cmd,'HSETNX')
  if(hash.has(args[0]))return 0
  hash.set(args[0],args[1]);return 1
 })
}
const api=require('../lib/entry-cups')
const members=new Map()
home.read=async accountId=>members.get(accountId)
function account(id){
 const profile={nick:'ПокерМанки',accountId:id,bound:true}
 const all=home.cups(profile,rows)
 const wins=api.ordinary(all)
 const user={profile,items:[],all,wins}
 members.set(id,user)
 return user
}
const ids=items=>items.map(x=>x.history.tournamentId)
const receipt=(accountId,kind,items)=>({accountId,kind,ids:ids(items)})
const empty={history:[],wins:[]}
for(const n of [0,1,2,3,4,5,6,40])test('archive of '+n+' ordinary wins, reload, second device',async()=>{
 const id='archive'+n,u=account(id)
 u.items=u.wins.slice(0,n).reverse()
 const result=await api.pending(id)
 assert.deepEqual(result.history,u.wins.slice(0,Math.min(n,5)))
 assert.deepEqual(result.wins,[])
 assert.deepEqual(await api.pending(id),result)
 if(n){
  const body=receipt(id,'history',result.history)
  const claims=await Promise.all([api.claim(id,body),api.claim(id,body)])
  assert.equal(claims.filter(x=>x.claimed).length,1)
 }
 assert.deepEqual(await api.pending(id),empty)
 assert.equal(u.items.length,n)
})
test('empty first entry, then individual wins, skip one, new device continues',async()=>{
 const id='new',u=account(id)
 await api.pending(id)
 u.items=[u.wins[2]]
 assert.deepEqual((await api.pending(id)).wins,u.items)
 u.items=u.wins.slice(0,3)
 const queue=(await api.pending(id)).wins
 assert.deepEqual(queue,u.items.slice().reverse())
 assert.equal((await api.claim(id,receipt(id,'win',queue))).claimed,false)
 for(const [i,item] of queue.entries()){
  assert.equal((await api.claim(id,receipt(id,'win',[item]))).claimed,true)
  assert.deepEqual((await api.pending(id)).wins,queue.slice(i+1))
 }
})
test('calendar winners and Royal excluded, special grants preserved alongside ordinary win',async()=>{
 const id='mix',u=account(id)
 await api.pending(id)
 const weekly=u.all.find(x=>!u.wins.includes(x)&&!x.history.tournament.includes('Месяца'))
 const royal=u.all.find(x=>x.history.tournament.includes('Месяца'))
 assert.ok(weekly&&royal)
 u.items=[weekly,u.wins[0],royal]
 assert.deepEqual((await api.pending(id)).wins,[u.wins[0]])
 const counts=rewards.indexRows(u.items.map(x=>({...x.history,...x.history.results[0]})),rewards.calendar(),nickKey).get(nickKey(u.profile.nick))
 assert.equal(counts[7],1)
 assert.equal(counts.slice(0,7).reduce((a,b)=>a+b),1)
})
test('account switch, guests, offline service, invalid receipts and reconnect',async()=>{
 const a=account('a'),b=account('b')
 a.items=a.wins.slice(1,8);b.items=b.wins.slice(1,8)
 assert.deepEqual(await api.pending('guest_12'),empty)
 const user=account('unlinked');user.profile.bound=false;user.items=user.wins
 assert.deepEqual(await api.pending('unlinked'),empty)
 const history=(await api.pending('a')).history
 const body=receipt('a','history',history)
 assert.equal((await api.claim('b',body)).claimed,false)
 assert.equal((await api.claim('a',{...body,ids:['unknown']})).claimed,false)
 offline=true
 try{await assert.rejects(api.claim('a',body),/offline/)}finally{offline=false}
 a.items.unshift(a.wins[0])
 assert.deepEqual((await api.pending('a')).history,history)
 assert.equal((await api.claim('a',body)).claimed,false)
 assert.deepEqual((await api.pending('a')).wins,[a.wins[0]])
 assert.equal((await api.claim('a',receipt('a','win',[a.wins[0]]))).claimed,true)
 assert.equal((await api.claim('a',body)).claimed,true)
 assert.equal((await api.pending('b')).history.length,5)
})
test('lost acknowledgement can be recovered only by the original in-flight attempt',async()=>{
 const id='retry',u=account(id)
 u.items=u.wins.slice(0,1)
 const body={...receipt(id,'history',u.items),attempt:'a'.repeat(32)}
 assert.equal((await api.claim(id,body)).claimed,true)
 assert.equal((await api.claim(id,{...body,retry:true})).claimed,true)
 assert.equal((await api.claim(id,{...body,retry:true,attempt:'b'.repeat(32)})).claimed,false)
 assert.deepEqual(await api.pending(id),empty)
})
test('individual archived trophies resume after interruption and stop at five',async()=>{
 const id='single-history',u=account(id)
 u.items=u.wins.slice(0,12)
 for(let i=0;i<5;i++){
  const {history}=await api.pending(id)
  assert.deepEqual(history,u.wins.slice(i,5))
  const body=receipt(id,'archive-win',history.slice(0,1))
  assert.equal((await api.claim(id,body)).claimed,true)
  assert.equal((await api.claim(id,body)).claimed,false)
 }
 assert.deepEqual(await api.pending(id),empty)
})
