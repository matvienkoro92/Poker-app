const fs=require('fs'),assert=require('assert/strict'),Module=require('module')
const root=require('node:path').resolve(__dirname,'..')
const source=fs.readFileSync(root+'/lib/villa-rewards.js','utf8')
const m=new Module('audit');m.filename=root+'/lib/villa-rewards.js'
const orig=m.require.bind(m);m.require=id=>id==='./profile-appearance'?{nickKey:x=>x}:orig(id)
m._compile(source+'\nmodule.exports.seed=rows=>cached=rows',m.filename)
const R=m.exports,db=new Map()
const script=fs.readFileSync(root+'/lib/player-hall.js','utf8')
const G=require('../app-garage-catalog')
const redis=async req=>{const [cmd,script,n,id,old,next]=req[0];assert.equal(cmd,'EVAL');if((db.get(id)||'')!==old)return [0];db.set(id,next);return[1]}
const load=async id=>{let raw=db.get('poker_app:player_hall:'+id)||'';return {raw,saved:JSON.parse(raw||'{}'),profile:{nick:id,bound:true,accountId:id},stats:{first:100},items:[],garage:{stats:{level:90}}}}
const view=d=>R.account(d.profile,d.stats.first,d.saved)
const save=new Function('load','view','Rewards','redis','require','nickKey','themes','goalOptions','fail',script.slice(script.indexOf('function selection('),script.indexOf('function verifiedAchievementStats('))+script.slice(script.indexOf('function saveImportedCar('),script.indexOf('function showcaseView('))+';return save')(load,view,R,redis,x=>x.includes('garage-catalog')?G:{},x=>x,[{id:'walnut',min:0}],()=>[{id:'wins'}],(msg,status)=>{throw Object.assign(Error(msg),{status})})
require('node:test')('one win: 98 grants survive reload, reject locked items and stale saves, keep Royal thresholds',async()=>{
let total=0
for(let i=0;i<7;i++)for(let [key,t] of Object.entries({vehicle:1,outfit:1,ring:1,cue:1,table:1,backgammon:1,checkers:1,chess:1,frame:1,goldRing:1,paint:1,platinum:1,edition:1,seriesBand:1})){
 let counts=Array(8).fill(0);counts[i]=t;let id='test'+total;R.seed(new Map([[id,counts]]))
 const ring=/ring/i.test(key)
 let ent=view(await load(id))
 assert.equal(ent.grants.filter(g=>g.startsWith(i+':')).length,14)
 assert.throws(()=>R.wardrobe({seriesBand:(i+1)%7},ent),{status:400})
 assert.throws(()=>R.choose({arms:[[],[]],ring:(i+1)%7,gold:true},ent),{status:400})
 const kit=ring?{}:{[key]:i,...(key==='edition'||key==='paint'?{vehicle:i}:key==='platinum'?{outfit:i}:{})}
 let req={version:0,theme:'walnut',goal:'wins',featured:[],villaKit:kit,jewels:{arms:[[1],[]],ring:ring?i:null,...(ring?{gold:key==='goldRing'}:{})}}
 await save(id,req)
 const state=view(await load(id))
 assert.deepEqual(state.kit,kit);assert.deepEqual(state.equipped,req.jewels)
 await assert.rejects(save(id,req),{status:409})
 const look=R.decorate({loadout:{}},state).loadout
 if(ring)assert.equal(look.villaJewels.gold,key==='goldRing')
 if(key==='seriesBand')assert.equal(look.villaKit.seriesBand,i)
 total++
}
assert.equal(total,98)
 for(const n of [0,1,2,3,5]){
  const id='royal'+n
  R.seed(new Map([[id,[0,0,0,0,0,0,0,n]]]))
  const r=view(await load(id))
  for(const [key,min] of Object.entries({paint:2,royalCoupe:3,royalYacht:5}))assert.equal(r.grants.includes('7:'+key),n>=min)
  assert.equal(r.grants.some(k=>k.endsWith(':seriesBand')),false)
 }

})
