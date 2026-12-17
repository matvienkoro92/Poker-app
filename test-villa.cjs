const assert=require('node:assert/strict'),fs=require('fs'),Module=require('module')
let raw=null
const id='ID73',nickKey=s=>String(s).toLowerCase(),profile={accountId:id,bound:true,nick:'Test',level:12}
const stub={'./club-social':{redis:async requests=>requests.map(([verb,key,n,db,old,value])=>{
 if(verb==='GET'&&key.endsWith(id))return raw
 if(verb==='EVAL'){if(old!==(raw||''))return 0;raw=value;return 1}
 return null}),memberProfile:async()=>profile},'./profile-appearance':{nickKey},'./hero-memories':{memories:()=>[]},'./player-garage':{read:async()=>({stats:{}}),view:()=>({loadout:{}})},'./player-lounge':{read:async()=>({}),view:()=>({})},'./pokerplus':{},'./player-hall-extra-achievements':{liveStats:()=>({}),profileAwards:()=>[]},'./club-honors':{entitlements:async()=>[]},'./billiards-super-shot-rewards':{read:async()=>({})},'./nards-villa-awards':{read:async()=>0},'./garage-plate-registry':{},'./profile-achievement-catalog.json':{test:{first:15}},'./player-hall-seasons.json':{},'unused-calendar':[[],[['01.01.2026',[[1,'Test']]]],[],[],[],[],[]]}
const entry={place:1,tournament:'Турнир Вторника',nick:'Test',tournamentId:'01.01.2026|18:00|Турнир Вторника|3'}
stub['./player-hall-tournament-results.json']=[entry,entry,{...entry,tournamentId:'m1',tournament:'Турнир Месяца'},{...entry,tournamentId:'m2',tournament:'Турнир Месяца',place:2}]
const orig=Module.prototype.require
Module.prototype.require=function(k){if(Object.hasOwn(stub,k))return stub[k];return orig.call(this,k)}
const originalRead=fs.readFileSync
fs.readFileSync=function(file,...args){
 if(String(file).endsWith('/app-tournament-history-data.js'))return [0,1,2,3,4,5,6].map(i=>'HOME_TOURNAMENT_HISTORY_BY_WEEKDAY['+i+'].cupResults = '+JSON.stringify(stub['unused-calendar'][(i+6)%7])+';').join('\n')
 return originalRead.call(this,file,...args)
}
const hall=require('./lib/player-hall')
;(async()=>{
let h=await hall.read(id,true)
assert.deepEqual(h.collections.counts,[0,1,0,0,0,0,0,1])
const body={version:0,featured:[],theme:h.theme,goal:h.goal}
for(let jewels of [{arms:[[10,10],[]],ring:null},{arms:[[1,1,1,1,1,1],[]],ring:null},{arms:[[],[]],ring:2},{arms:[[-5],[]],ring:null}])await assert.rejects(hall.save(id,{...body,jewels}),{status:400})
const jewels={arms:[[5],[10]],ring:1}
h=await hall.save(id,{...body,jewels});assert.deepEqual(h.collections.equipped,jewels)
await assert.rejects(hall.save(id,body),{status:409})
await hall.save(id,{...body,version:1})
h=await hall.read(id,false);assert.equal(h.garage.loadout.villaJewels.ring,1)
profile.bound=false;h=await hall.read(id,true);assert.equal(h.collections.grants.length,0);assert(!h.garage.loadout.villaJewels)
console.log('PASS villa server')
})()
