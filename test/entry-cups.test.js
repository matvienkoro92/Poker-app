const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const rewards=require('../lib/villa-rewards')
test('last five ordinary wins only once, then every new cup even after an empty debut',async()=>{
 const db=new Map(),items=[]
 const redis=async([[cmd,key,...args]])=>{
  if(!db.has(key))db.set(key,new Set())
  const set=db.get(key)
  if(cmd==='SADD')args.forEach(id=>set.add(id))
  return [[...set]]
 }
 const mod={}
 const mocks={'./club-social':{redis},'./home-cups':{read:async()=>({items,profile:{bound:true,nick:'a'}})},
  './profile-appearance':{nickKey:x=>x},'./villa-rewards':{...rewards,calendar:()=>[[['08',[[1,'a']]]]]}}
 new Function('module','require',fs.readFileSync(require.resolve('../lib/entry-cups'),'utf8'))(mod,id=>mocks[id])
 const {pending,acknowledge}=mod.exports
 assert.deepEqual(await pending('A'),[])
 for(let n=1;n<=9;n++){
  const day=String(n).padStart(2,'0')
  items.push({id:String(n),history:{date:'2026-01-'+day+'T18:00:00',tournamentId:day+'|18:00',tournament:n===9?'Турнир месяца':'Обычный',results:[{place:1,nick:'a',reward:100-n}]}})
 }
 const ids=async id=>(await pending(id)).map(x=>x.id)
 assert.equal((await ids('A')).length,7)
 assert.deepEqual(await ids('B'),['7','6','5','4','3'])
 assert.deepEqual(await ids('B'),['7','6','5','4','3'])
 await acknowledge('B',await ids('B'))
 assert.deepEqual(await ids('B'),[])
 items.push({...items[0],id:'10',history:{...items[0].history,tournamentId:'10|19:00'}})
 assert.deepEqual(await ids('B'),['10'])
})
