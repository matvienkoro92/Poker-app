'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const G=require('../app-garage-catalog');
const style=require('../lib/level-style');
const inventory=require('../lib/villa-level-inventory');
const garage=require('../lib/player-garage');
const cues=require('../app-billiards-cues');
const {cleanEquipment}=require('../lib/billiards-equipment');
const {cleanNards}=require('../lib/nards-equipment');
const {cleanChess}=require('../lib/chess-equipment');
const at=n=>G.levelPresentation(n-1,n,G.levelSummary(n-1,n,inventory(n)));

test('last twenty promotions have eight isolated workshop stops and six new highlights',()=>{
 const stops=[];
 for(let n=81;n<=100;n++)if(at(n).variant==='progress')stops.push(n);
 assert.deepEqual(stops,[82,84,86,88,91,94,96,98]);
 for(const [level,id] of [[81,'royalSkeleton'],[87,'lvTrainer'],[99,'diamondRoyal'],[42,'braceletLagoon'],[57,'polaris']]){
  const i=at(level).primary;
  assert.equal(i.id,id);
  const loadout={[i.kind]:id};
  assert.throws(()=>garage.choose(loadout,{stats:{level:level-1}}));
  assert.equal(garage.choose(loadout,{stats:{level}})[i.kind],id);
 }
 for(const [level,slot] of [[83,'nards'],[93,'chess'],[97,'cue']])assert.equal(at(level).extra.slot,slot);
 assert.equal(at(100).model.title,'Formula Legend');
});
test('elite game sets are checked on the server and old IDs never lose access',()=>{
 const n=Object.fromEntries(['nardsBoard','nardsInterior','nardsDice','checkers'].map(k=>[k,'jade-palace']));
 for(const key of Object.keys(n)){
  assert.notEqual(cleanNards(n,82)[key],n[key]);
  assert.equal(cleanNards(n,83)[key],n[key]);
 }
 const c={board:'polar-star',pieces:'polar-star'};
 assert.deepEqual(cleanChess(c,92),{board:'walnut',pieces:'classic'});
 assert.deepEqual(cleanChess(c,93),c);
 assert.equal(cues.available('sovereign',96).id,'maple');
 assert.equal(cues.available('sovereign',97).named,true);
 assert.equal(cues.available('sovereign',100).id,'sovereign');
});
test('monthly champion watch is render-only and the old Diamond Royal remains wearable',()=>{
 for(const level of [1,99,100]){
  assert.throws(()=>garage.choose({watch:'royalMonth'},{stats:{level}}));
  assert.ok(!G.catalog({level}).some(i=>i.id==='royalMonth'));
 }
 const ordinary=G.savedLoadout({watch:'diamondRoyal'},{level:100});
 assert.equal(ordinary.watch,'diamondRoyal');
 assert.equal(G.savedLoadout({...ordinary,villaKit:{watch:7}},{level:100}).watch,'royalMonth');
 assert.equal(G.savedLoadout({necklace:'nicknameBling',patchText:'MYNAME'},{ownerNickname:'Guest'}).patchText,'MYNAME');
});
test('each pet, interior and title can be equipped, changed and removed separately',()=>{
 assert.deepEqual(G.levelStyles.filter(x=>x.slot==='finish').map(x=>x.level),[25,50,75,100]);
 for(const item of G.levelStyles){
  const {slot,id,level}=item;
  assert.throws(()=>style.select({},level-1,slot,id),{status:403});
  assert.deepEqual(style.select({},level,slot,id),{[slot]:id});
  assert.deepEqual(G.earnedStyle({[slot]:id},level-1),{});
  assert.deepEqual(style.select({[slot]:id},level,slot,null),{});
 }
 const before={finish:'jade',pet:'kitten',title:'insider'};
 assert.deepEqual(style.select(before,75,'pet','shiba'),{...before,pet:'shiba'});
 assert.deepEqual(style.select(before,75,'pet',null),{finish:'jade',title:'insider'});
 assert.throws(()=>style.select(before,100,'pet','jade'));
 assert.throws(()=>style.select(before,100,'__proto__','cat'));
 assert.deepEqual(G.earnedStyle({title:'<img>',pet:'cat'},100),{});
});
test('one early gift per milestone with no loss of normal unlocks or competitive checks',async()=>{
 for(const pick of G.levelPicks){
  const {slot,level,options}=pick;
  assert.equal(at(level).extra.slot,slot);
  assert.deepEqual(options.map(x=>x.kind),['suit','paint','cue']);
  for(const option of options){
   const {id,target,kind}=option;
   const value=id.split(':')[1];
   assert.throws(()=>style.select({},level-1,slot,id));
   const previous=style.select({},level,slot,id);
   assert.throws(()=>style.select(previous,level,slot,null));
   for(const other of options.filter(o=>o!==option))assert.throws(()=>style.select(previous,level,slot,other.id));
   assert.throws(()=>style.select({},target,slot,id));
   if(kind==='cue'){
    assert.equal(cues.cues.find(c=>c.id===value).level,target);
    const lookup=async()=>[JSON.stringify({levelStyle:previous})];
    const earlyCues=await style.earlyCues('ID1',{bound:true,level},lookup);
    assert.deepEqual(earlyCues,[id]);
    assert.deepEqual(await style.earlyCues('ID1',{bound:false,level},lookup),[]);
    assert.equal(cleanEquipment({cue:value,earlyCues},level).cue,'maple');
    assert.equal(cleanEquipment({cue:value},level,{earlyCues}).cue,value);
    assert.equal(cleanEquipment({cue:value},target).cue,value);
    assert.equal(cleanEquipment({cue:'decisive'},level,{earlyCues:['cue:decisive']}).cue,'maple');
   }else{
    const body={[kind]:value,levelStyle:previous};
    const scope=kind==='paint'?'vehicle':'character';
    assert.throws(()=>garage.chooseScoped(body,{stats:{level}},{},scope));
    const stats={level,levelStyle:previous};
    assert.equal(garage.chooseScoped(body,{stats},{},scope)[kind],value);
    assert.equal(garage.chooseScoped(body,{stats:{level:target}},{},scope)[kind],value);
    assert.ok(G.catalog(stats).find(i=>i.key===id).early);
    assert.deepEqual(G.catalog(stats).filter(i=>i.early).map(i=>i.key),[id]);
   }
  }
  for(const bad of ['watch:royalMonth','cue:decisive','ring:goldAces','paint:legend'])assert.throws(()=>style.select({},100,slot,bad));
 }
});
test('same-account compare-and-set keeps every unrelated field and rejects stale or spoofed requests',async()=>{
 const state={version:5,villaKit:{watch:7},garage:{ring:'goldAces'},shelves:{cups:['a']},futureField:17};
 let raw=JSON.stringify(state);
 let profile={bound:true,level:21};
 const deps={memberProfile:async()=>profile,redis:async([cmd])=>{
  if(cmd[0]==='GET'){assert.equal(cmd[1],'poker_app:player_hall:ID1');return [raw];}
  assert.equal(cmd[0],'EVAL');assert.equal(cmd[3],'poker_app:player_hall:ID1');
  if(cmd[4]!==raw)return [0];
  raw=cmd[5];return [1];
 }};
 const body={slot:'pet',id:'kitten',version:5,level:100,garage:{watch:'royalMonth'}};
 const submit=extra=>style.save('ID1',{...body,...extra},deps);
 await assert.rejects(submit({targetId:'ID2'}),{status:403});
 await assert.rejects(submit({slot:'finish',id:'jade'}),{status:403});
 profile.bound=false;
 await assert.rejects(submit({}),{status:403});
 profile.bound=true;
 const races=await Promise.allSettled([submit({}),submit({id:'shiba'})]);
 assert.equal(races.filter(r=>r.status==='fulfilled').length,1);
 assert.equal(races.find(r=>r.status==='rejected').reason.status,409);
 await assert.rejects(submit({}),{status:409});
 const saved=JSON.parse(raw);
 assert.deepEqual(saved,{...state,version:6,levelStyle:races.find(r=>r.value).value.levelStyle});
 await submit({version:6,id:null});
 assert.deepEqual(JSON.parse(raw),{...state,version:7,levelStyle:{}});
});
