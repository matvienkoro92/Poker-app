'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const G=require('../app-garage-catalog');
const Garage=require('../lib/player-garage');
const progress={stats:{level:100,legacyJewelry:G.catalog({level:100}).filter(i=>i.legacy).map(i=>i.key),earnedHonors:['month:01.2026','year:2026']}};
const options=G.catalog(progress.stats).filter(item=>item.unlocked && G.characterFields.includes(item.kind) && item.kind!=='body');
for(const body of ['bodySlim','bodyNormal','bodyBelly']){
 test('character saves preserve the vehicle and each available item on '+body,()=>{
  const previous=Garage.choose({chassis:'aeroPrototype',paint:'champagne'},progress);
  for(const {kind,id,key} of options){
   const selected=Garage.chooseScoped({body,patchText:'ACES',[kind]:id,paint:'classic'},progress,previous,'character');
   const {loadout}=Garage.view({garage:JSON.parse(JSON.stringify(selected))},progress);
   assert.equal(loadout.body,body,key);
   assert.equal(loadout[kind],id,key);
   assert.equal(loadout.paint,previous.paint,key);
   assert.equal(loadout.chassis,previous.chassis,key);
  }
 });
}
