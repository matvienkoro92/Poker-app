'use strict'
const assert=require('node:assert/strict')
const mod=require('./lib/villa-rewards')
const rows=require('./lib/player-hall-tournament-results.json')
const days=mod.calendar()
for(let i=0;i<8;i++)for(let n=0;n<=6;n++){
 const nick='repeat-test-'+i+'-'+n
 for(let k=0;k<n;k++){
  const date=nick+'-'+k
  if(i<7)days[i].push([date,[[1,nick]]])
  rows.push({nick,place:1,tournamentId:date+'|18:00|test',tournament:i===7?'Турнир месяца':'test'})
 }
}
const fs=require('node:fs'),read=fs.readFileSync
const history=days.map((day,i)=>'HOME_TOURNAMENT_HISTORY_BY_WEEKDAY['+((i+1)%7)+'].cupResults = '+JSON.stringify(day)+';').join('\n')
fs.readFileSync=function(file,...args){return String(file).endsWith('app-tournament-history-data.js')?history:read.call(this,file,...args)}
try{
 for(let i=0;i<8;i++)for(let n=0;n<=6;n++){
  const nick='repeat-test-'+i+'-'+n
  const r=mod.account({nick,bound:true},n,{})
  for(const [target,key] of [[3,i===7?'royalCoupe':'platinum'],[5,i===7?'royalYacht':'edition']]){
   const kit={[key]:i,...(key==='platinum'?{outfit:i}:key==='royalYacht'?{}:{vehicle:i})}
   assert.equal(r.grants.includes(i+':'+key),n>=target)
   if(n<target)assert.throws(()=>mod.wardrobe(kit,r))
   else{
    assert.deepEqual(mod.wardrobe(kit,r),kit)
    assert.deepEqual(mod.account({nick,bound:true},n,{nick,villaKit:kit}).kit,kit)
    if(key!=='royalYacht')assert.throws(()=>mod.wardrobe({[key]:i},r))
   }
  }
 }
 console.log('56 scenarios passed')
}finally{fs.readFileSync=read}
