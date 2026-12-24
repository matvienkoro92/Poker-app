'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const G=require('../app-garage-catalog');
const style=require('../lib/level-style');
const inventory=require('../lib/villa-level-inventory');
const garage=require('../lib/player-garage');
const cues=require('../app-billiards-cues');
const {cleanEquipment}=require('../lib/billiards-equipment');
const at=n=>G.levelPresentation(n-1,n,G.levelSummary(n-1,n,inventory(n)));

test('last twenty promotions keep the original boards and highlight twelve prizes',()=>{
 const stops=[];
 for(let n=81;n<=100;n++)if(at(n).variant==='progress')stops.push(n);
 assert.deepEqual(stops,[82,84,86,88,91,93,96,98]);
 for(const [level,id] of [[81,'royalSkeleton'],[87,'lvTrainer'],[99,'diamondRoyal'],[42,'braceletLagoon'],[57,'polaris']]){
  const i=at(level).primary;
  assert.equal(i.id,id);
  const loadout={[i.kind]:id};
  assert.throws(()=>garage.choose(loadout,{stats:{level:level-1}}));
  assert.equal(garage.choose(loadout,{stats:{level}})[i.kind],id);
 }
 for(const [level,slot] of [[39,'collar'],[67,'pet'],[97,'cue']])assert.equal(at(level).extra.slot,slot);
 assert.equal(at(100).model.title,'Formula Legend');
});
test('the level 97 cue is still checked on the server',()=>{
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
test('one interior reward unlocks both rooms with one card and level-gated selection',()=>{
 const fs=require('node:fs');
 assert.deepEqual(G.villaInteriors.map(i=>[i.id,i.level]),[['jade',25],['sapphire',50],['claret',75],['onyx',100]]);
 for(const {level,id,title,garageImage,garagePreview} of G.villaInteriors){
  for(const file of [garageImage,garagePreview])assert.ok(fs.existsSync(require('node:path').resolve(__dirname,'..',file)));
  const list=G.allLevelRewards({level}).filter(i=>i.target===level&&i.slot==='finish');
  assert.equal(list.length,1);
  assert.equal(list[0].caption,'Интерьер зала и гаража');
  const receipt=G.levelSummary(level-1,level,inventory(level)).cards.find(i=>i.id==='style-finish');
  assert.equal(receipt.count,1);
  assert.deepEqual(receipt.parts[0].names,[title]);
  assert.equal(G.garageInterior({finish:id},level),id);
  assert.equal(G.garageInterior({finish:id,garageFinish:id},level-1),'');
  assert.throws(()=>style.select({},level-1,'garageFinish',id),{status:403});
  assert.equal(G.garageInterior(style.select({},level,'garageFinish',id),level),id);
 }
});
test('garage override survives hall changes and can be reset independently, including older accounts',()=>{
 const before={finish:'jade',pet:'kitten',title:'insider',gift27:'paint:wine'};
 const manual=style.select(before,81,'garageFinish','claret');
 const changed=style.select(manual,81,'finish','sapphire');
 assert.deepEqual(G.earnedStyle(changed,81),{...before,garageFinish:'claret',finish:'sapphire'});
 assert.equal(G.garageInterior(changed,81),'claret');
 assert.equal(G.garageInterior(changed,50),'sapphire');
 const classic=style.select(changed,81,'garageFinish','classic');
 assert.equal(G.garageInterior(classic,81),'classic');
 assert.equal(G.garageInterior(style.select(classic,81,'garageFinish',null),81),'sapphire');
 assert.deepEqual(style.select(manual,81,'garageFinish',null),before);
 assert.equal(G.garageInterior({garageFinish:'bogus',finish:'jade'},81),'jade');
 assert.equal(G.garageInterior({},100),'');
 for(const id of ['kitten','legend','onyx','../../asset',{},false,''])assert.throws(()=>style.select(before,81,'garageFinish',id),{status:403});
});
test('only the physical display shows earned highlights after the final level',()=>{
 const display=level=>G.rewardShelfSlots({stats:{level}},{displayCompleted:true});
 assert.deepEqual(G.rewardShelfSlots({stats:{level:100}}),[]);
 assert.deepEqual(display(100).map(s=>s.selected.target),[100,99,97]);
 assert.ok(display(100).every(s=>s.selected.unlocked));
 for(const level of [17,25,66,81,98,99])assert.deepEqual(display(level),G.rewardShelfSlots({stats:{level}}));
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
   for(const attained of [target,81,100])assert.deepEqual(style.select({},attained,slot,id),previous);
   const getNames=style=>{
    const receipt=G.levelSummary(target-1,target,inventory(target),{levelStyle:style});
    return [...receipt.cards,receipt.workshop].flatMap(c=>c.parts.flatMap(p=>p.names)).sort();
   };
   const name=kind==='cue'?cues.cues.find(c=>c.id===value).name:option.title;
   const ordinary=getNames({});
   assert.ok(ordinary.includes(name),id);
   assert.deepEqual(getNames(previous),ordinary.filter(n=>n!==name));
   const snapshot=async()=>[JSON.stringify({levelStyle:{...previous,pet:'kitten'},garage:{}})];
   assert.deepEqual(await style.giftChoices('ID1',snapshot),previous);
   const receipt=G.levelSummary(level-1,target,inventory(target),{levelStyle:previous});
   assert.ok(!receipt.cards.some(c=>c.id===slot));
   assert.ok(!G.rewardShelfSlots({stats:{level,levelStyle:previous}}).some(s=>s.selected.key===id));
   if(kind==='cue'){
    assert.equal(cues.cues.find(c=>c.id===value).level,target);
    const lookup=async()=>[JSON.stringify({levelStyle:previous})];
    const earlyCues=await style.earlyCues('ID1',{bound:true,level},lookup);
    assert.deepEqual(earlyCues,[id]);
    assert.deepEqual(await style.earlyCues('ID1',{bound:false,level},lookup),[]);
    assert.equal(cleanEquipment({cue:value,earlyCues},level).cue,'maple');
    assert.equal(cleanEquipment({cue:value},level,{earlyCues}).cue,value);
    assert.equal(cleanEquipment({cue:value},target).cue,value);
    const late=await style.earlyCues('ID1',{bound:true,level:100},lookup);
    assert.deepEqual(late,[id]);
    assert.equal(cleanEquipment({cue:value,signature:true},100).signature,undefined);
    assert.equal(cleanEquipment({cue:value},100,{earlyCues:late}).signature,true);
    const earlyLoadout=G.earnedStyle(previous,level);
    assert.deepEqual(earlyLoadout,previous);
    const original=cues.available(value,100);
    assert.equal(cues.engraving(cues.personalized(original,late),'Игрок'),'♠ Игрок ♠');
    assert.equal(original.signature,undefined);
    assert.equal(cleanEquipment({cue:'decisive'},level,{earlyCues:['cue:decisive']}).cue,'maple');
   }else{
    const body={[kind]:value,levelStyle:previous};
    const scope=kind==='paint'?'vehicle':'character';
    assert.throws(()=>garage.chooseScoped(body,{stats:{level}},{},scope));
    const stats={level,levelStyle:previous};
    assert.equal(garage.chooseScoped(body,{stats},{},scope)[kind],value);
    assert.equal(garage.chooseScoped(body,{stats:{level:target}},{},scope)[kind],value);
    assert.ok(G.catalog(stats).find(i=>i.key===id).early);
    const look=G.savedLoadout(body,{...stats,level:100,ownerNickname:'Игрок'});
    assert.equal(G.giftLabel(look,kind),'Игрок');
    assert.equal(G.giftLabel(G.savedLoadout(look,{level:100,ownerNickname:'Друг'}),kind),'');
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
 await assert.rejects(submit({slot:'garageFinish',id:'jade'}),{status:403});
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
 profile.level=75;
 const changeGarage={version:7,slot:'garageFinish',id:'claret'};
 await assert.rejects(submit({...changeGarage,targetId:'ID2'}),{status:403});
 await submit(changeGarage);
 await assert.rejects(submit({...changeGarage,id:'classic'}),{status:409});
 assert.deepEqual(JSON.parse(raw),{...state,version:8,levelStyle:{garageFinish:'claret'}});
});

test('level 39 is a collar even with the wine finish, names persist separately and are optional',()=>{
 const summary=G.levelSummary(38,39,inventory(39),{levelStyle:{gift27:'paint:wine'}});
 assert.equal(summary.workshop.count,0);
 assert.equal(G.levelPresentation(38,39,summary).primary.slot,'collar');
 const name=(s,l,n)=>style.select(s,l,'petName',n);
 assert.throws(()=>name({},39,'Том'),{status:403});
 assert.throws(()=>name({pet:'kitten'},38,'Том'),{status:403});
 assert.throws(()=>name({pet:'raccoon'},66,'Том'),{status:403});
 let s=name({pet:'kitten'},39,'  Кот  7 ');
 for(const bad of ['','<img>',[],true,'Х'.repeat(13),'-Пёс','Том\nДжерри'])assert.throws(()=>name(s,39,bad));
 s=name(style.select(s,67,'pet','shiba'),67,'Сиба-ину');
 s=name(style.select(s,67,'pet','raccoon'),67,'Фишер');
 assert.deepEqual(G.earnedStyle(s,67).petNames,{kitten:'Кот 7',shiba:'Сиба-ину',raccoon:'Фишер'});
 assert.deepEqual(name(s,67,null).petNames,{kitten:'Кот 7',shiba:'Сиба-ину'});
 assert.deepEqual(G.earnedStyle(s,38),{});
});
test('one upcoming highlight per level, including pets, both gifts, collar and the billiards cue',()=>{
 const shelf=level=>G.rewardShelfSlots({stats:{level}}).map(s=>s.selected);
 for(let level=1;level<100;level++){
  const levels=shelf(level).map(s=>s.target);
  if(at(level+1).variant!=='progress')assert.equal(levels[0],level+1);
  assert.deepEqual(levels,[...new Set(levels)].sort((a,b)=>a-b));
 }
 for(const [level,slot] of [[10,'pet'],[21,'pet'],[27,'gift27'],[39,'collar'],[67,'pet'],[68,'gift68'],[97,'cue']])
  assert.equal(shelf(level-1)[0].slot,slot);
 assert.deepEqual(shelf(81).slice(0,3).map(s=>s.target),[83,85,87]);
 assert.equal(shelf(66)[0].id,'raccoon');
 const target=shelf(66)[0].key;
 assert.equal(G.normalize({target},{level:53},true).target,target);
 assert.equal(G.rewardShelfSlots({stats:{level:53},loadout:{target}})[0].isTarget,true);
});

test('a guest and a spectator see the owner’s signed cue without inheriting the gift',async()=>{
 let stored;
 const service=require('../lib/billiards-room')({
  profile:async id=>id==='host'?{name:'ПокерМанки',level:100,superShot:{earlyCues:['cue:signature']}}:{level:1,name:'Гость'},
  create:async(id,r)=>{stored=r;return true;},load:async()=>stored,cas:async()=>true
 });
 const host=await service.call('host',{action:'create',equipment:{cue:'signature'}});
 for(const [member,action]of [['guest','join'],['visitor','watch']]){
  const view=await service.call(member,{action,roomId:host.roomId});
  assert.equal(view.equipmentOwner,'ПокерМанки');
  assert.equal(view.equipment.signature,true);
  assert.equal(view.equipment.cue,'signature');
  assert.equal(cleanEquipment(view.equipment,1).cue,'maple');
  assert.equal(cleanEquipment(view.equipment,100).signature,undefined);
 }
});

test('final looks open as distinct wearable sets and preserve the selected prop',()=>{
 const seen=new Set();
 for(const [id,level,count] of [['emir',85,5],['miami',90,4],['don',95,4],['acesLegend',100,4]]){
  const look=G.outfitLoadout({...G.defaults,carry:'whisky'},id);
  const items=G.catalog({level}).filter(i=>i.outfit===id);
  assert.equal(items.length,count);
  assert.equal(look.carry,'whisky');
  for(const item of items){
   const {kind,key,id}=item;
   assert.ok(!seen.has(key));seen.add(key);
   assert.equal(look[kind],id);
   const equip=n=>garage.chooseScoped({[kind]:id},{stats:{level:n}},{},'character');
   assert.throws(()=>equip(level-1));
   assert.equal(equip(level)[kind],id);
  }
 }
});

test('each prop has its own promotion and a server-checked equip slot',()=>{
 for(const [level,carry] of [[33,'whisky'],[58,'havana'],[83,'chipCase'],[94,'spadeCane']]){
  assert.equal(at(level).primary.key,'carry:'+carry);
  const equip=n=>garage.chooseScoped({carry},{stats:{level:n}},{},'character');
  assert.throws(()=>equip(level-1));
  assert.equal(equip(level).carry,carry);
  assert.equal(G.savedLoadout({carry,ownerNickname:'Other'},{level,ownerNickname:'Игрок'}).ownerNickname,'Игрок');
 }
});
