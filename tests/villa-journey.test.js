'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const G=require('../app-garage-catalog');
const hall=require('../lib/player-hall');
const rewards=require('../lib/villa-rewards');
const fleet=require('../lib/villa-fleet');
const {activity}=require('../lib/villa-visits');
const garage=require('../lib/player-garage');

test('every displayed wardrobe reward is selectable at the stated level',()=>{
 const catalog=G.catalog({level:100});
 for(let level=1;level<=100;level++){
   const shelf=G.rewardShelfSlots({stats:{level},loadout:{}}).slice(0,3);
   for(const {selected:i} of shelf){
     assert.ok(i.target>level);
     if(G.characterFields.includes(i.kind))assert.ok(!G.temporarilyHiddenWardrobeItem(i)&&G.curatedWardrobeItem(i),i.key);
   }
   for(const i of catalog.filter(i=>i.target===level&&G.visibleReward(i)&&G.characterFields.includes(i.kind))){
     const input={[i.kind]:i.id};
     if(i.key==='patch:name')input.patchText='Тест';
     assert.equal(garage.chooseScoped(input,{stats:{level}}, {},'character')[i.kind],i.id,i.key);
   }
 }
 assert.deepEqual(G.rewardShelfSlots({stats:{level:1}}).slice(0,3).map(s=>s.selected.key),['watch:carbonChrono','vehicle:scooter','hat:propellerCap']);
});
test('fleet covers grants and excludes admin vehicles for ordinary accounts',()=>{
 for(const admin of [true,false]){
   const ent=rewards.grantsFor(250,Array(8).fill(5));
   for(const v of [...G.levelVehicles,...ent.milestones.filter(v=>v.slot==='vehicle')])ent.grants.push(v.id+':vehicle');
   const options=hall.profileVehicles(ent,100,admin);
   const rows=fleet(ent,options,admin);
   assert.deepEqual(rows.filter(v=>v.owned).map(v=>v.key).sort(),options.map(o=>o.key).sort());
   assert.equal(rows.some(v=>v.key==='bmw-e60'),admin);
   assert.ok(rows.every(v=>v.condition&&!v.condition.includes('undefined')));
 }
 const ent=rewards.grantsFor(0,Array(8).fill(0));
 const rows=fleet(ent,hall.profileVehicles(ent,1,false),false);
 assert.deepEqual(rows.filter(v=>v.owned).map(v=>v.key),['bicycle']);
 assert.throws(()=>hall.withProfileVehicle({},ent,1,false,'12:vehicle'),/недоступен/);
});
test('only the owner can read recent visits and self rating is rejected',async()=>{
 const deps={memberProfile:async()=>({name:'Друг'}),redis:async cmds=>{
   if(cmds[0][0]==='EVAL')return [1,[1,0,4,1,1,0,4]];
   if(cmds.length===2)return [[1,0,4,1,0,0,0],['friend','105']];
   return [['Друг']];
 }};
 const guest=await activity('owner','friend',{field:'stars',value:4},deps);
 assert.equal(guest.rating,4);
 assert.equal(guest.visitors,undefined);
 const self=await activity('owner','owner',{},deps);
 assert.deepEqual(self.visitors,[{name:'Друг',at:105}]);
 for(const [viewer,field,value] of [['owner','look',1],['friend','stars',6],['friend','stars',0],['friend','car',2],['friend','other',1]]){
   await assert.rejects(activity('owner',viewer,{field,value},deps),{status:400});
 }
});

test('all 100 stops match server XP, each fifth has a look and every collection is legendary',()=>{
 const status=require('../lib/chat-profile-status');
 const inventory=require('../lib/villa-level-inventory')(100);
 const rows=G.levelRoad(inventory,status.POKER_PROFILE_LEVEL_BANDS,[]);
 assert.equal(rows.length,100);
 for(const {level,start,entries} of rows){
   assert.equal(status.pokerProfileLevelFromPointsServer(start).level,level);
   if(level>1)assert.equal(status.pokerProfileLevelFromPointsServer(start-1).level,level-1);
   assert.ok(entries.length>0);
   if(level%5===0){
     assert.ok(entries.some(x=>x.outfit||x.preset),String(level));
     const style=entries.find(x=>x.frame===level);
     assert.equal(style.rarity,level%25===0?4:level%10===0?3:level>=80?3:2);
   }
   for(const entry of entries){
     assert.ok(entry.title&&G.rarityNames[entry.rarity]);
     assert.ok(entry.rarity<5);
     if(!entry.key)continue;
     const item=G.items.find(i=>i.key===entry.key);
     assert.equal(item.metric,'level');
     assert.equal(Math.max(1,item.target),level);
   }
 }
 for(const item of inventory)for(const title of item.names)
   assert.ok(rows[item.level-1].entries.some(e=>e.group===item.title&&e.title===title));
});
test('new looks and prestige belts save at the stated level and never earlier',()=>{
 for(const {level,pieces} of G.roadLooks){
   assert.throws(()=>garage.choose(pieces,{stats:{level:level-1}}));
   const saved=garage.chooseScoped(pieces,{stats:{level}},{paint:'pearl'},'character');
   for(const [key,value] of Object.entries(pieces))assert.equal(saved[key],value);
   assert.equal(saved.paint,'pearl');
 }
 for(const i of G.items.filter(x=>x.kind==='belt'&&x.target>80)){
   assert.throws(()=>garage.choose({belt:i.id},{stats:{level:i.target-1}}));
   assert.equal(garage.choose({belt:i.id},{stats:{level:i.target}}).belt,i.id);
 }
});
