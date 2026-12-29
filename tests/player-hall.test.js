'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),{createRequire}=require('node:module');
const H=require('../lib/player-hall');
const profile={accountId:'ID1',nick:'Waaaarr',bound:true,name:'Игрок'},stats={first:5,heroes:2,total:1000001,big50:1,big100:1};
const rows=[{tournamentId:'t1',tournament:'Турнир',date:'2026-10-01T12:00:00',nick:'Waaar',place:1,reward:1200},{tournamentId:'t1',tournament:'Турнир',date:'2026-10-01T12:00:00',nick:'Друг',place:2,reward:600}];
test('hall uses verified nickname aliases and preserves exact tournament results and excludes memories',()=>{const list=H.catalog(profile,[{userId:'ID2',nick:'Друг'}],rows,stats,[]);assert.equal(list.filter(i=>i.kind==='cups').length,1);assert.equal(list.filter(i=>i.kind==='memories').length,0);assert.equal(list.find(i=>i.kind==='cups').history.results[0].reward,1200);assert.equal(H.catalog({...profile,bound:false},[],rows,stats,[]).length,0);});
test('server rejects unearned awards, duplicates, unknown lighting and more than five trophies',()=>{const items=H.catalog(profile,[],rows,stats,[]);const good={featured:[items[0].id],theme:'walnut',goal:'wins'};assert.deepEqual(H.selection(good,items,stats),good);assert.throws(()=>H.selection({...good,featured:['forged']},items,stats),/не получена/);assert.throws(()=>H.selection({...good,featured:Array(6).fill(items[0].id)},items,stats),/пяти/);for(const theme of ['walnut','midnight'])assert.equal(H.selection({...good,theme},items,{first:0}).theme,theme);assert.throws(()=>H.selection({...good,theme:'forged'},items,stats),/не открыто/);assert.throws(()=>H.selection({...good,goal:'profit'},items,stats),/цель/);});
test('earned season wall is based on archived summer, excluding September and October',()=>{const seasons=require('../lib/player-hall-seasons.json');assert.ok(Object.values(seasons).flat().length>0);assert.ok(Object.values(seasons).flat().every(i=>['winter','spring','summer'].includes(i.season)&&i.place>0&&[1,2].includes(i.league)));const summer=seasons['покерманки'].find(i=>i.season==='summer'&&i.league===1);assert.equal(summer.place,2);assert.equal(seasons.waaar.find(i=>i.season==='summer'&&i.league===1).place,1);});
function mock(file,stubs){const full=path.resolve(__dirname,'..',file),req=createRequire(full),module={exports:{}};vm.runInNewContext(fs.readFileSync(full,'utf8'),{module,exports:module.exports,require:id=>Object.hasOwn(stubs,id)?stubs[id]:req(id),console,process,Map,Set,Date});return module.exports;}
test('save is always scoped to authenticated user, public target cannot edit another room',async()=>{let target;const handler=mock('lib/api-handlers/player-hall.js',{'../club-social':{context:async()=>({accountId:'ID1',admin:true,villaAccess:true,body:{action:'save',targetId:'ID2'}})},'../account-id':{resolveAccountId:async()=>{throw Error('not allowed');}},'../player-hall':{save:async id=>{target=id;return {};}}});const res={status(n){this.code=n;return this;},json(d){this.body=d;return this;}};await handler({},res);assert.equal(target,'ID1');assert.equal(res.code,200);});
test('memory survives a rolling result feed; conflicting version and CAS cannot overwrite room',async()=>{let raw=JSON.stringify({version:3,nick:'waaar',items:[{id:'saved',kind:'cups',title:'Сохранённый кубок'}],featured:['saved']}),collision=false;const hall=mock('lib/player-hall.js',{'./club-social':{memberProfile:async()=>profile,redis:async cmds=>cmds.map(c=>c[0]==='GET'?raw:c[0]==='SMEMBERS'?[]:c[0]==='EVAL'?(collision?0:(raw=c[5],1)):null)},'./player-hall-tournament-results.json':[],'./profile-achievement-catalog.json':{waaar:stats},'./player-hall-seasons.json':{}});assert.ok((await hall.read('ID1',true)).items.some(i=>i.id==='saved'));await assert.rejects(()=>hall.save('ID1',{version:2}),/другой вкладке/);collision=true;await assert.rejects(()=>hall.save('ID1',{version:3,featured:['saved'],theme:'walnut',goal:'wins'}),/изменился/);collision=false;const saved=await hall.save('ID1',{version:3,featured:['saved'],theme:'walnut',goal:'wins'});assert.equal(saved.version,4);});

test('achievement progress includes locked awards with real counters',()=>{const progress=H.achievementProgress({first:0,total:250000});assert.equal(progress.length,13);assert.equal(progress.find(a=>a.id==='millionaire').value,250000);assert.equal(progress.find(a=>a.id==='millionaire').unlocked,false);assert.equal(H.achievementProgress({first:1})[0].unlocked,true);});

test('two shelves allow five earned awards each and preserve empty positions',()=>{const items=[...Array.from({length:6},(_,n)=>({id:'c'+n,kind:'cups'})),...Array.from({length:5},(_,n)=>({id:'a'+n,kind:'achievements'}))];const shelves={cups:['c0','c1','c2','c3','c4'],achievements:['a0','a1','a2','a3','a4']};const good={featured:[...shelves.cups,...shelves.achievements],shelves,theme:'walnut',goal:'wins'};assert.deepEqual(H.selection(good,items,stats),good);assert.throws(()=>H.selection({...good,featured:[...good.featured,'c5']},items,stats),/пяти/);assert.throws(()=>H.selection({...good,shelves:{...shelves,achievements:['c0',null,null,null,null]}},items,stats),/Неверные/);const sparse={...good,featured:['c0','a0'],shelves:{cups:[null,'c0',null,null,null],achievements:[null,null,null,'a0',null]}};assert.deepEqual(H.selection(sparse,items,stats),sparse);});

test('villa owner can open save and inspect rooms without granting administrator privileges',async()=>{
 for(const action of ['get','save','showcase','presence']){
  let accessed=false;const method=action==='get'?'read':action;
  const handler=mock('lib/api-handlers/player-hall.js',{'../club-social':{context:async()=>({accountId:'ID1',admin:false,villaAccess:true,body:{action,targetId:'ID2'}})},'../account-id':{resolveAccountId:async()=> 'ID2'},'../player-hall':{[method]:async(id)=>{accessed=true;assert.equal(id,action==='save'?'ID1':'ID2');return {accountId:id};}},'../lounge-presence':{read:async()=>{accessed=true;return {};}}});
  const res={status(n){this.code=n;return this;},json(d){this.body=d;return this;}};await handler({},res);assert.equal(res.code,200);assert.equal(accessed,true);
 }
});

test('hall includes February tournament wins beyond friend-news retention',()=>{const archive=require('../lib/player-hall-tournament-results.json');const feed=require('../lib/friend-tournament-results.json');const list=H.catalog({accountId:'ID1',nick:'ПокерМанки',bound:true},[],archive,{},[]);const old=list.filter(i=>i.kind==='cups'&&i.history.date.startsWith('2026-02')&&i.history.results[0].reward>=250000);assert.ok(old.length>0);assert.ok(old.every(i=>!feed.some(r=>r.tournamentId===i.history.tournamentId)));});

test('achievement metrics distinguish verified money totals from award counts',()=>{const progress=H.achievementProgress({...stats,big100:7});assert.deepEqual(progress.find(a=>a.id==='millionaire').metric,{value:1000001,unit:'rub',label:''});assert.deepEqual(progress.find(a=>a.id==='win-100').metric,{value:7,unit:'count',label:'Заносов'});const extra=require('../lib/player-hall-extra-achievements').profileAwards({nick:'ПокерМанки'},[{nick:'ПокерМанки',reward:267750,dateLabel:'01.10.2026'}],[{place:2,title:'Лето',league:1}]);assert.equal(extra.find(a=>a.id==='top-win-2026').metric.value,267750);assert.equal(extra.find(a=>a.id==='rating-top10').metric.value,1);assert.equal(extra.find(a=>a.id==='offline-win').metric.value,120000);assert.equal(extra.find(a=>a.id==='poker21-leaderboard').metric.value,250000);});

test('garage showcase exposes only the public saved outfit, never friends or internal progress',()=>{const d={profile:{accountId:'ID123456',nick:'Игрок',name:'Имя'},saved:{garage:{paint:'ruby',badges:['millionaire']},version:4,items:[{private:true}]},garage:{stats:{level:100,earnedBadges:['millionaire']},friendBest:{name:'Secret',best:9}}};const v=H.showcaseView(d,false,{picker:true,admin:true});assert.deepEqual(Object.keys(v).sort(),['absolute','accountId','customized','garage','grandSlam','monthSignets','name','nick','selectedTransport','self','version']);assert.deepEqual(Object.keys(v.garage),['loadout','bicycle','scooter']);assert.deepEqual(Object.keys(v.garage.bicycle),['loadout']);assert.equal(v.garage.loadout.paint,'ruby');assert.deepEqual(v.garage.loadout.badges,['millionaire']);assert.equal(v.self,false);assert.equal(v.customized,true);assert.equal(H.showcaseView({...d,saved:{}},true).customized,false);});

test('showcase reads saved cosmetics without loading friends, lounge presence or writing room state',async()=>{const profile={accountId:'ID123456',nick:'Unbound',bound:false,level:0};let reads=0;const stub=mock('lib/player-hall.js',{'./club-social':{memberProfile:async id=>{assert.equal(id,profile.accountId);return profile;},redis:async commands=>{reads++;assert.equal(commands.length,4);assert.ok(commands.slice(0,3).every(c=>c[0]==='GET'));assert.equal(commands[3][0],'SMEMBERS');assert.equal(commands[0][1],'poker_app:player_hall:ID123456');return [JSON.stringify({garage:{paint:'champagne',badges:['millionaire']}}),'{}','{}'];}},'./player-lounge':{read(){throw Error('must not load lounge');}}});const v=await stub.showcase(profile.accountId,false);assert.equal(reads,1);assert.equal(v.garage.loadout.paint,'champagne');assert.equal(v.garage.loadout.badges.length,0);assert.equal(v.customized,true);});
test('admin showcase resolves the exact target and never invokes save',async()=>{let target;const handler=mock('lib/api-handlers/player-hall.js',{'../club-social':{context:async()=>({accountId:'ID1',admin:true,body:{action:'showcase',targetId:'tg_123'}})},'../account-id':{resolveAccountId:async id=>{assert.equal(id,'tg_123');return 'ID2';}},'../player-hall':{showcase:async(id,self)=>{target=id;assert.equal(self,false);return {accountId:id};},save(){throw Error('must not save');}}});const res={status(n){this.code=n;return this;},json(d){this.body=d;return this;}};await handler({},res);assert.equal(target,'ID2');assert.equal(res.code,200);assert.equal(res.body.showcase.accountId,'ID2');});


test('occupied garage plate rejects the save and reports its owner',async()=>{
 const garage=require('../app-garage-catalog').defaults;
 const raw=JSON.stringify({version:0,nick:'waaar',items:[]});
 let claims=0;
 const hall=mock('lib/player-hall.js',{
  './club-social':{memberProfile:async id=>id==='ID2'?{nick:'Владелец номера'}:{...profile,level:100},redis:async cmds=>cmds.map(c=>c[0]==='GET'?raw:c[0]==='SMEMBERS'?[]:null)},
  './garage-plate-registry':{plateKey:require('../lib/garage-plate-registry').plateKey,save:async(_redis,id,_raw,state)=>{claims++;assert.equal(id,'ID1');assert.equal(state.garage.number,garage.number);return {ok:false,owner:'ID2'};}},
  './player-hall-tournament-results.json':[],'./profile-achievement-catalog.json':{waaar:stats},'./player-hall-seasons.json':{}
 });
 await assert.rejects(()=>hall.save('ID1',{version:0,featured:[],theme:'walnut',goal:'wins',garage}),e=>e.status===409&&/уже занят игроком Владелец номера/.test(e.message));
 assert.equal(claims,1);
});

test('public character rendering stays available to verified members and admins but not guests',()=>{
 const G=require('../app-garage-catalog');assert.equal(G.canAccessHall({status:'verified'}),true);assert.equal(G.canAccessHall({adminAccess:true}),true);assert.equal(G.canAccessHall(null),false);assert.equal(G.canAccessHall({status:'guest'}),false);
});

test('every player uses the real profile level for villa clothing and vehicle unlocks',async()=>{
 const G=require('../app-garage-catalog');
 for(const level of [1,10,29,60,100]){
  const hall=mock('lib/player-hall.js',{'./club-social':{memberProfile:async()=>({...profile,level,levelProgress:{xp:17,target:100}}),redis:async cmds=>cmds.map(c=>c[0]==='GET'?'{}':c[0]==='SMEMBERS'?[]:null)},'./player-hall-tournament-results.json':[],'./profile-achievement-catalog.json':{waaar:stats},'./player-hall-seasons.json':{}});
  for(const self of [true,false]){const data=await hall.read('ID1',self);assert.equal(data.garage.stats.level,level);assert.equal(data.levelProgress.level,level);assert.equal(data.levelProgress.xp,17);
   for(const item of data.garage.catalog.filter(i=>i.metric==='level'))assert.equal(item.unlocked,level>=item.target,item.key);
  }
  const item=G.items.find(i=>!G.characterFields.includes(i.kind)&&i.metric==='level'&&i.target===level);
  if(item)assert.equal(G.normalize({[item.kind]:item.id},{level},true)[item.kind],item.id);
 }
});

test('table XP comes from the same verified profile status as the leaderboard',async()=>{
 const cached={nickname:'Игрок',totalCounter:{fee:345678,mttCount:20,mttFirstCount:2}};
 const social=mock('lib/club-social.js',{'./redis':{pipeline:async()=>[{result:JSON.stringify(cached)},{result:'123'},{result:'Игрок'},{result:'0'}]}});
 const p=await social.memberProfile('ID1');
 const expected=require('../lib/chat-profile-status').pokerProfileStatusFromCachedProfile(cached,{pokerPlusLinked:true});
 assert.equal(p.levelProgress.xp,Math.floor(expected.points-expected.levelStart));
 assert.equal(p.levelProgress.target,expected.nextStart-expected.levelStart);
 assert.equal(p.level,expected.level);
 const unbound=mock('lib/club-social.js',{'./redis':{pipeline:async()=>[{result:JSON.stringify(cached)},{result:null},{result:'Гость'},{result:'0'}]}});
 assert.equal((await unbound.memberProfile('ID2')).levelProgress,null);
});

for(const existing of [null,{number:'А123ВС',region:'54',chassis:'aeroPrototype',paint:'champagne',hair:'hairNatural'}]){
 test('character save ignores occupied and supplied vehicle plates '+(existing?'with an existing car':'before any car save'),async()=>{
  let raw=JSON.stringify({version:0,nick:'waaar',items:[],...(existing?{garage:existing}:{})}),claimed=0;
  const hall=mock('lib/player-hall.js',{
   './club-social':{memberProfile:async()=>({...profile,level:100}),redis:async cmds=>cmds.map(c=>c[0]==='GET'?raw:c[0]==='SMEMBERS'?[]:c[0]==='EVAL'?(raw=c[5],1):null)},
   './garage-plate-registry':{plateKey:require('../lib/garage-plate-registry').plateKey,save:async()=>{claimed++;return {ok:false,owner:'ID2'};}},
   './player-hall-tournament-results.json':[],'./profile-achievement-catalog.json':{waaar:stats},'./player-hall-seasons.json':{}
  });
  const G=require('../app-garage-catalog');
  const result=await hall.save('ID1',{version:0,featured:[],theme:'walnut',goal:'wins',garageScope:'character',garage:{...G.defaults,hair:'hairBuzz',number:'А777АА',region:'77'}});
  const saved=JSON.parse(raw);assert.equal(result.version,1);assert.equal(claimed,0);assert.equal(saved.garage.hair,'hairBuzz');
  for(const key of ['number','region','chassis','paint'])assert.equal(saved.garage[key],existing?.[key]);
 });
}
test('saving vehicle settings preserves the saved character and does not reclaim an unchanged plate',async()=>{
 const G=require('../app-garage-catalog'),old={...G.defaults,hair:'hairBuzz',body:'bodyNormal',suit:'palmTank'};
 let raw=JSON.stringify({version:0,nick:'waaar',items:[],garage:old}),claimed=0;
 const hall=mock('lib/player-hall.js',{
  './club-social':{memberProfile:async()=>({...profile,level:12}),redis:async cmds=>cmds.map(c=>c[0]==='GET'?raw:c[0]==='SMEMBERS'?[]:c[0]==='EVAL'?(raw=c[5],1):null)},
  './garage-plate-registry':{plateKey:require('../lib/garage-plate-registry').plateKey,save:async()=>{claimed++;return {ok:false,owner:'ID2'};}},
  './player-hall-tournament-results.json':[],'./profile-achievement-catalog.json':{waaar:stats},'./player-hall-seasons.json':{}
 });
 await hall.save('ID1',{version:0,featured:[],theme:'walnut',goal:'wins',garageScope:'vehicle',garage:{...G.defaults,vinylText:'TEST'}});
 const saved=JSON.parse(raw).garage;assert.equal(claimed,0);assert.equal(saved.vinylText,'TEST');
 for(const key of G.characterFields)assert.equal(saved[key],old[key]);
});

test('selected transport accepts basic bicycle, scooter and kart but rejects locked vehicles',()=>{
 const good={featured:[],theme:'walnut',goal:'wins'};
 for(const selectedTransport of ['kart','bicycle','scooter'])assert.equal(H.selection({...good,selectedTransport},[],{}).selectedTransport,selectedTransport);
 for(const selectedTransport of ['shelby','bmw','harley',5,null,{}])assert.throws(()=>H.selection({...good,selectedTransport},[],{}),/транспорт/);
 assert.equal(Object.hasOwn(H.selection(good,[],{}),'selectedTransport'),false);
});

test('public showcase includes selected basic transport even without garage upgrades',()=>{const d={profile:{accountId:'ID123456',nick:'Игрок'},saved:{},garage:{stats:{level:3,earnedBadges:[]}}};for(const selectedTransport of ['bicycle','scooter']){const v=H.showcaseView({...d,saved:{selectedTransport}},false);assert.equal(v.selectedTransport,selectedTransport);assert.equal(v.customized,true);}assert.equal(H.showcaseView({...d,saved:{selectedTransport:'locked-car'}},false).selectedTransport,'bicycle');});

test('Imported car selection requires server-verified admin access',async()=>{
 for(const selectedTransport of ['bmw-e60','mustang-gt500'])for(const admin of [false,true]){
  let raw=JSON.stringify({version:0,featured:[],theme:'walnut',goal:'wins'});
  const hall=mock('lib/player-hall.js',{
   './club-social':{memberProfile:async()=>({...profile,level:admin?1:75}),redis:async cmds=>cmds.map(c=>c[0]==='GET'?raw:c[0]==='SMEMBERS'?[]:c[0]==='EVAL'?(raw=c[5],1):null)},
   './player-hall-tournament-results.json':[],'./profile-achievement-catalog.json':{waaar:stats},'./player-hall-seasons.json':{}
  });
  const body={version:0,featured:[],theme:'walnut',goal:'wins',selectedTransport};
  const G=require('../app-garage-catalog');
  const upgrades=Object.fromEntries(G.importedCarUpgradeKinds(selectedTransport).map(kind=>[kind,G.defaults[kind]]));
  const importedCar={transport:selectedTransport,upgrades};
  if(!admin){
   await assert.rejects(()=>hall.save('ID1',body),{status:403});
   await assert.rejects(()=>hall.save('ID1',{...body,selectedTransport:'bicycle',importedCar}),{status:403});
  }else {
   assert.equal((await hall.save('ID1',body,true)).selectedTransport,selectedTransport);
   assert.equal((await hall.read('ID1',true,true)).selectedTransport,selectedTransport);
   const publicHall=await hall.read('ID1',false,true);
   assert.notEqual(publicHall.selectedTransport,selectedTransport);
   assert.equal(publicHall.garage.importedCars,undefined);
   await assert.rejects(()=>hall.save('ID1',{...body,version:1,importedCar:{...importedCar,upgrades:{...upgrades,paint:'royal'}}},true),/ещё не открыто/);
   await hall.save('ID1',{...body,version:1,importedCar},true);
   const saved=(await hall.read('ID1',true,true)).garage;
   assert.deepEqual({...saved.importedCars[selectedTransport]},upgrades);
   assert.equal(saved.loadout.paint,G.defaults.paint);
   const showcase=await hall.showcase('ID1',false);
   assert.equal(showcase.selectedTransport,selectedTransport);
   assert.deepEqual({...showcase.garage.importedCar},upgrades);
   assert.equal(showcase.garage.importedCars,undefined);
  }
 }
});

test('legacy car selections automatically show a bicycle below level twelve in hall and public showcase',()=>{
 const G=require('../app-garage-catalog');
 for(const level of [1,5,11,12]){
  const saved={selectedTransport:'kart',garage:{...G.defaults,suit:'palmTank'}};
  const d={profile:{...profile},saved,stats:{},items:[],garage:{stats:{level}},lounge:{friends:[],available:false}};
  const expected=level<12?'bicycle':'kart';
  assert.equal(H.view(d,true).selectedTransport,expected);
  assert.equal(H.showcaseView(d,false).selectedTransport,expected);
  assert.equal(H.view(d,true).garage.loadout.suit,'palmTank');
 }
});

test('server prevents choosing the car below twelve while allowing the bicycle',async()=>{
 for(const [level,selectedTransport,allowed] of [[11,'kart',false],[11,'bicycle',true],[12,'kart',true]]){
  let raw=JSON.stringify({version:0,featured:[],theme:'walnut',goal:'wins',selectedTransport:'kart'});
  const hall=mock('lib/player-hall.js',{
   './club-social':{memberProfile:async()=>({...profile,level}),redis:async cmds=>cmds.map(c=>c[0]==='GET'?raw:c[0]==='SMEMBERS'?[]:c[0]==='EVAL'?(raw=c[5],1):null)},
   './player-hall-tournament-results.json':[],'./profile-achievement-catalog.json':{waaar:stats},'./player-hall-seasons.json':{}
  });
  const body={version:0,featured:[],theme:'walnut',goal:'wins',selectedTransport};
  if(!allowed)await assert.rejects(()=>hall.save('ID1',body),/12/);
  else assert.equal((await hall.save('ID1',body)).selectedTransport,selectedTransport);
 }
});
test('profile picker validates unlocked vehicles and retains unrelated equipment',()=>{
 const ent={kit:{vehicle:0,edition:0,outfit:3},grants:['0:vehicle','0:edition','15:vehicle']};
 const old={nick:'test',version:7,garage:{paint:'blue'},loungeSeats:['a']};
 assert.deepEqual(H.profileVehicles(ent,1,false).map(o=>o.key),['bicycle','0:vehicle','0:edition','15:vehicle']);
 assert.deepEqual(H.profileVehicles(ent,1,false).map(o=>o.source),['Уровень 1','За кубок · ПН','За кубок · ПН · Спецверсия','Уровень 75']);
 const prizes={grants:['7:vehicle','7:royalCoupe','9:vehicle'],milestones:[{slot:'vehicle',id:9,metric:'wins',target:50}]};
 assert.deepEqual(H.profileVehicles(prizes,1,false).map(o=>o.source),['Уровень 1','За кубок месяца','За 3 кубка месяца','За 50 побед']);
 for(const id of ['kart','bmw-e60','15:paint','16:vehicle'])assert.throws(()=>H.withProfileVehicle(old,ent,1,false,id,'test'),/недоступен/);
 const saved=H.withProfileVehicle(old,ent,81,false,'15:vehicle','test');
 assert.deepEqual(saved,{...old,version:8,selectedTransport:'kart',villaKit:{vehicle:15,outfit:3}});
 assert.ok(H.profileVehicles(ent,81,true).some(o=>o.key==='bmw-e60'));
});
test('old nominations disappear from saved displays without losing earned achievements or participation',async()=>{
 const legacy='year26-D0A2', regular='saved-club-achievement';
 const saved={nick:'waaar',featured:[legacy,regular],items:[legacy,regular].map(id=>({id,kind:'achievements',title:id}))};
 const hall=mock('lib/player-hall.js',{
  './club-social':{memberProfile:async()=>({...profile,level:81}),redis:async cmds=>cmds.map(c=>{
   if(c[0]==='GET'&&c[1]==='poker_app:player_hall:ID1')return JSON.stringify(saved);
   if(c[0]==='HGET'&&c[1]==='poker_app:year:2026:claims')return JSON.stringify(['Участник 2026','Терминатор','Миллионеры']);
   if(c[0]==='SMEMBERS')return [];
   return null;
  })},
  './player-hall-tournament-results.json':[],'./profile-achievement-catalog.json':{waaar:stats},'./player-hall-seasons.json':{}
 });
 const view=await hall.read('ID1',false);
 assert.deepEqual(Array.from(view.featured),[regular]);
 const badges=await hall.yearAchievements('ID1');
 assert.deepEqual(Array.from(badges.items,i=>i.id).filter(id=>id.startsWith('year26-')),['year26-participant']);
});
test('profile selection persists after reopening without saving other submitted fields',async()=>{
 const initial={version:3,theme:'midnight',featured:[],goal:'wins',garage:{paint:'ruby'},selectedTransport:'kart'};
 let raw=JSON.stringify(initial);
 const hall=mock('lib/player-hall.js',{
  './club-social':{memberProfile:async()=>({...profile,level:81}),redis:async cmds=>cmds.map(c=>{
   if(c[0]==='GET'&&c[1]==='poker_app:player_hall:ID1')return raw;
   if(c[0]==='SMEMBERS')return [];
   if(c[0]==='EVAL'&&c[3]==='poker_app:player_hall:ID1'&&c[4]===raw){raw=c[5];return 1;}
   return null;
  })},
  './player-hall-tournament-results.json':[],'./profile-achievement-catalog.json':{waaar:stats},'./player-hall-seasons.json':{}
 });
 const before=await hall.showcase('ID1',true,{picker:true});
 assert.ok(before.profileVehicles.some(o=>o.key==='15:vehicle'));
 assert.ok(!before.profileVehicles.some(o=>o.key==='16:vehicle'));
 await hall.save('ID1',{version:3,profileVehicle:'15:vehicle',theme:'walnut',garage:{paint:'other'}});
 const reopened=await hall.showcase('ID1',true,{picker:true});
 assert.equal(reopened.garage.loadout.villaKit.vehicle,15);
 assert.equal(reopened.vehicleSource,'Уровень 75');
 assert.equal(JSON.parse(raw).theme,'midnight');
 assert.deepEqual(JSON.parse(raw).garage,initial.garage);
 await assert.rejects(hall.save('ID1',{version:3,profileVehicle:'kart'}),/другой вкладке/);
 await hall.save('ID1',{version:4,profileVehicle:'kart'});
 await assert.rejects(hall.save('ID1',{version:5,rankFrame:85}),/ещё не открыто/);
 await assert.rejects(hall.save('ID1',{version:5,rankFrame:64}),/ещё не открыто/);
 const framed=await hall.save('ID1',{version:5,rankFrame:75});
 assert.equal(framed.rankFrame,75);
 assert.deepEqual(JSON.parse(raw).garage,initial.garage);
 assert.equal((await hall.read('ID1',false)).rankFrame,75);
 await hall.save('ID1',{version:6,rankFrame:0});
 assert.equal(JSON.parse(raw).rankFrame,0);
 assert.equal((await hall.showcase('ID1',false)).garage.loadout.villaKit?.vehicle,undefined);
});

test('hall switches jewelry and wardrobe entitlements independently only after each snapshot is published',async()=>{
 const archive=require('../lib/level-jewelry');
 const snapshots=new Set(), rights=new Map();
 const hall=mock('lib/player-hall.js',{
  './club-social':{
   memberProfile:async()=>({...profile,level:100}),
   redis:async cmds=>cmds.map(([op,key,field])=>{
    if(op==='HEXISTS'&&field==='_snapshot')return Number(snapshots.has(key));
    if(op==='HGET'&&field==='ID1')return rights.get(key)||null;
    return op==='GET'?'{}':op==='SMEMBERS'?[]:null;
   })
  },
  './player-hall-tournament-results.json':[],'./profile-achievement-catalog.json':{waaar:stats},'./player-hall-seasons.json':{}
 });
 const read=async()=> (await hall.read('ID1',true)).garage.stats;
 let state=await read();
 assert.equal(state.legacyJewelry.length,6);
 assert.equal(state.priorWardrobe.length,8);
 snapshots.add(archive.key);
 state=await read();
 assert.equal(state.legacyJewelry.length,0);
 assert.equal(state.priorWardrobe.length,8);
 snapshots.add(archive.wardrobe.key);
 rights.set(archive.key,'ring:goldAces');
 state=await read();
 assert.equal(state.legacyJewelry.join(','),'ring:goldAces');
 assert.equal(state.priorWardrobe.length,0);
});

test('unselected transport uses the monthly cup or most frequent weekday in hall and news',()=>{
 const rewards=require('../lib/villa-rewards');
 for(const [counts,expected] of [
  [[1,0,0,1,1,0,2,0],6],[[3,3,0,0,0,0,0,0],0],[[0,5,0,0,0,0,0,1],7],[Array(8).fill(0),undefined]
 ]){
  const hall=mock('lib/player-hall.js',{'./villa-rewards':{...rewards,account:()=>({
   ...rewards.account(profile,0,{}),...rewards.grantsFor(0,counts),kit:{outfit:1}
  })}});
  const d={profile,saved:{},stats:{},items:[],garage:{stats:{level:13}},lounge:{friends:[],available:false}};
  for(const result of [hall.view(d,true),hall.showcaseView(d,false)]){
   assert.equal(result.garage.loadout.villaKit.vehicle,expected);
   assert.equal(result.garage.loadout.villaKit.outfit,1);
  }
  assert.deepEqual(d.saved,{});
  for(const transport of ['kart','bicycle']){
   d.saved.selectedTransport=transport;
   const result=hall.showcaseView(d,false);
   assert.equal(result.selectedTransport,transport);
   assert.equal(result.garage.loadout.villaKit.vehicle,undefined);
  }
 }
});

test('wardrobe checks the award and changes only the outfit slot',async()=>{
 const rewards=require('../lib/villa-rewards');
 let raw=JSON.stringify({version:0,nick:'waaar',villaKit:{outfit:1,platinum:1,vehicle:1},items:[]});
 const hall=mock('lib/player-hall.js',{
  './club-social':{memberProfile:async()=>({...profile,level:100}),redis:async cmds=>cmds.map(c=>c[0]==='GET'?raw:c[0]==='SMEMBERS'?[]:c[0]==='EVAL'?(raw=c[5],1):null)},
  './villa-rewards':{...rewards,account:()=>({...rewards.account(profile,0,{}),...rewards.grantsFor(2,[1,1,0,0,0,0,0,0]),kit:JSON.parse(raw).villaKit})},
  './player-hall-tournament-results.json':[],'./profile-achievement-catalog.json':{waaar:stats},'./player-hall-seasons.json':{}
 });
 const save=wardrobePrize=>hall.save('ID1',{version:JSON.parse(raw).version,featured:[],theme:'walnut',goal:'wins',garageScope:'character',garage:{...require('../app-garage-catalog').defaults,wardrobePrize}});
 await assert.rejects(save(7),/не открыт/);
 await save(0);
 assert.deepEqual(JSON.parse(raw).villaKit,{vehicle:1,outfit:0});
 await save(null);
 assert.deepEqual(JSON.parse(raw).villaKit,{vehicle:1});
 raw=JSON.stringify({...JSON.parse(raw),villaKit:{vehicle:1,outfit:0,seriesChain:0,seriesBand:0}});
 await hall.save('ID1',{version:JSON.parse(raw).version,featured:[],theme:'walnut',goal:'wins',garageScope:'character',
   garage:{...require('../app-garage-catalog').defaults,wardrobePrize:null,clearWear:true,body:'bodyNormal'}});
 assert.deepEqual(JSON.parse(raw).villaKit,{vehicle:1});
 assert.deepEqual(JSON.parse(raw).jewels,{ring:null,arms:[[],[]]});
 assert.equal(JSON.parse(raw).garage.body,'bodyNormal');
});
test('wearing a level reward persists through reload and leaves transport unchanged',async()=>{
 const G=require('../app-garage-catalog');
 let raw=JSON.stringify({version:1,theme:'walnut',featured:[],goal:'wins',garage:{paint:'ruby'},selectedTransport:'bicycle'});
 const hall=mock('lib/player-hall.js',{
  './club-social':{memberProfile:async()=>({...profile,level:100}),redis:async cmds=>cmds.map(c=>{
   if(c[0]==='GET'&&c[1]==='poker_app:player_hall:ID1')return raw;
   if(c[0]==='SMEMBERS')return [];
   if(c[0]==='EVAL'&&c[3]==='poker_app:player_hall:ID1'&&c[4]===raw){raw=c[5];return 1;}
   return null;
  })},
  './player-hall-tournament-results.json':[],'./profile-achievement-catalog.json':{waaar:stats},'./player-hall-seasons.json':{}
 });
 const h=await hall.read('ID1',true);
 await hall.save('ID1',{version:h.version,theme:h.theme,goal:h.goal,featured:h.featured,shelves:h.shelves,
  garageScope:'character',garage:G.outfitLoadout(h.garage.loadout,'acesLegend')});
 const after=await hall.read('ID1',true);
 assert.equal(after.garage.loadout.suit,'club_acesLegend');
 assert.equal(after.garage.loadout.paint,'ruby');
 assert.equal(after.selectedTransport,'bicycle');
});

test('a saved top prize outside 2026 disappears from the shelf without losing unrelated cups',async()=>{
 const raw=JSON.stringify({nick:'бабник',items:[{id:'top-win-2026',kind:'achievements'},{id:'saved',kind:'cups'}],featured:['top-win-2026','saved']});
 const hall=mock('lib/player-hall.js',{
  './club-social':{memberProfile:async()=>({...profile,nick:'Бабник'}),redis:async cmds=>cmds.map(c=>c[0]==='GET'?raw:c[0]==='SMEMBERS'?[]:null)},
  './player-hall-tournament-results.json':[{nick:'Бабник',reward:269872,dateLabel:'17.12.2025',date:'2025-12-17T12:00:00',tournamentId:'old',place:1}],
  './profile-achievement-catalog.json':{},'./player-hall-seasons.json':{}
 });
 const data=await hall.read('ID1',true);
 assert(data.items.some(i=>i.id==='saved'));
 assert(!data.items.some(i=>i.id==='top-win-2026'));
 assert(!data.featured.includes('top-win-2026'));
 assert.equal(data.achievementProgress.find(a=>a.id==='top-win-2026').unlocked,false);
});
