'use strict';
const {redis,memberProfile}=require('./club-social');
const {nickKey}=require('./profile-appearance');
const {memories}=require('./hero-memories');
const Rewards=require('./villa-rewards');
const Honors=require('./honor-events');
const Garage=require('./player-garage');
const archive=require('./level-jewelry');
const garageCatalog=require('../app-garage-catalog');
const Lounge=require('./player-lounge');
const {PROFILE_HASH_KEY,BIND_HASH_KEY}=require('./pokerplus');
const themes=[{id:'walnut',title:'Тёплый свет',min:0},{id:'midnight',title:'Ночной режим',min:0}];
function fail(message,status=400){throw Object.assign(new Error(message),{status});}
function catalog(profile,friends,rows,stats,seasons){
 if(!profile.bound||!profile.nick)return [];
 const key=nickKey(profile.nick),normalizedRows=rows.map(r=>({...r,nick:nickKey(r.nick)}));
 const events=memories({userId:profile.accountId,nick:key},friends.map(f=>({...f,nick:nickKey(f.nick)})),normalizedRows);
 const names=new Map([[profile.accountId,profile.nick],...friends.map(f=>[f.userId,f.nick])]);
 for(const event of events){for(const result of event.history.results)result.nick=names.get(result.accountId)||result.nick;if(event.history.kind==='shared-tournament'){const friend=event.history.results[1];event.title='В призах вместе с '+friend.nick;event.origin=event.origin.replace(/ · [^·]+: (\d+)-е место$/, ' · '+friend.nick+': '+friend.place+'-е место');}}
 const extra=require('./player-hall-extra-achievements').profileAwards(profile,rows,seasons);
 const extraIds=new Set(extra.map(i=>i.id));
 const badges=achievementProgress(stats).filter(a=>a.unlocked&&!extraIds.has(a.id)).map(a=>({...a,art:7,origin:a.condition}));
 return [...events.filter(a=>a.history.kind!=='shared-tournament').map(a=>({...a,kind:'cups'})),...badges,...extra,...seasons];
}
function achievementProgress(stats){return [
 ['tournament-king','Король турниров','first',1,'Занять первое место в турнире'],
 ['day-hero','Герой дня','heroes',1,'Стать героем дня'],
 ['millionaire','Миллионер клуба','total',1000000,'Набрать 1 000 000 ₽ опубликованных призовых'],
 ['win-50','Занос от 50 до 100к','big50',1,'Получить призовые от 50 000 до 100 000 ₽ в одном турнире'],
 ['win-100','Занос от 100к','big100',1,'Получить призовые от 100 000 ₽ в одном турнире'],
 ['month-champion','Чемпион месяца','monthChampion',1,'Занять первое место месяца по сумме призовых'],
 ['vice-champion','Вице-чемпион месяца','viceChampion',1,'Занять второе место месяца по сумме призовых'],
 ['club-choice','Народный герой','clubChoice',1,'Победить в голосовании клуба за достижение месяца'],
 ['top-win-2026','Топ занос клуба 2026','topWin',1,'Попасть в топ-15 крупнейших единичных заносов клуба'],
 ['rating-top10','Топ-10 рейтинга','ratingTop10',1,'Завершить сезон в топ-10 своей лиги'],
 ['offline-win','Победа в оффлайн турнире','offlineWin',1,'Получить подтверждённый оффлайн результат в профиле'],
 ['poker21-leaderboard','МТТ-лидерборд Poker21','poker21Leaderboard',1,'Занять место в итоговом топ-3 лидерборда Poker21'],
 ['sng-champion','Победитель СНГ-баттла','sngChampion',1,'Занять первое место в завершённом СНГ-баттле']
].map(([id,title,key,target,condition])=>({id,title,kind:'achievements',value:Number(stats[key])||0,metric:{value:Number(stats[key])||0,unit:key==='total'?'rub':'count',label:({first:'Побед',heroes:'Герой дня',big50:'Заносов',big100:'Заносов',monthChampion:'Побед',viceChampion:'Вторых мест',clubChoice:'Побед',topWin:'Попаданий',ratingTop10:'Сезонов',offlineWin:'Результатов',poker21Leaderboard:'Наград',sngChampion:'Побед'})[key]||''},target,condition,unlocked:Number(stats[key])>=target}));}
function goalOptions(stats){const wins=Number(stats.first)||0,heroes=Number(stats.heroes)||0;return [{id:'wins',title:'Следующая ступень побед',value:wins,target:[1,5,10,25,50,100].find(n=>n>wins)||Math.ceil((wins+1)/50)*50},{id:'heroes',title:'Герой дня',value:heroes,target:[1,5,10,25,50].find(n=>n>heroes)||Math.ceil((heroes+1)/25)*25}];}
function parse(raw){try{return JSON.parse(raw||'{}')||{};}catch(_){return {};}}
function selection(body,items,stats){
 if(!Array.isArray(body.featured)||body.featured.length>15||new Set(body.featured).size!==body.featured.length)fail('Выберите до пяти разных наград');
 if(['cups','achievements','seasons'].some(kind=>body.featured.filter(id=>items.some(i=>i.id===id&&i.kind===kind)).length>5))fail('На каждой полке не больше пяти наград');
 if(body.featured.some(id=>typeof id!=='string'||!items.some(i=>i.id===id)))fail('Награда ещё не получена');
 const theme=themes.find(t=>t.id===body.theme);if(!theme||Number(stats.first||0)<theme.min)fail('Оформление ещё не открыто');
 if(!goalOptions(stats).some(g=>g.id===body.goal))fail('Неизвестная цель');
 const chosen={featured:body.featured,theme:theme.id,goal:body.goal};
 if(body.selectedTransport!==undefined){if(!['kart','bmw-e60','mustang-gt500','bicycle','scooter','hoverboard'].includes(body.selectedTransport))fail('Этот транспорт пока недоступен');chosen.selectedTransport=body.selectedTransport;}
 if(body.shelves){chosen.shelves={};for(const kind of ['cups','achievements']){const slots=body.shelves[kind];if(!Array.isArray(slots)||slots.length!==5)fail('На полке должно быть пять мест');if(slots.some(id=>id!==null&&(!body.featured.includes(id)||!items.some(i=>i.id===id&&i.kind===kind)))||new Set(slots.filter(Boolean)).size!==slots.filter(Boolean).length)fail('Неверные награды на полке');if(body.featured.filter(id=>items.some(i=>i.id===id&&i.kind===kind)).some(id=>!slots.includes(id)))fail('Награда не размещена на полке');chosen.shelves[kind]=slots.slice();}}
 return chosen;
}
function verifiedAchievementStats(profile,choice,sng){const stats=profile.bound?{...(require('./profile-achievement-catalog.json')[nickKey(profile.nick)]||{})}:{};if(profile.bound)Object.assign(stats,require('./player-hall-extra-achievements').liveStats(profile,stats,choice,sng));
 const extraAwards=profile.bound?require('./player-hall-extra-achievements').profileAwards(profile,require('./player-hall-tournament-results.json'),require('./player-hall-seasons.json')[nickKey(profile.nick)]||[]):[];
 for(const [id,key] of [['top-win-2026','topWin'],['rating-top10','ratingTop10'],['offline-win','offlineWin'],['poker21-leaderboard','poker21Leaderboard']])stats[key]=extraAwards.some(a=>a.id===id)?1:0;
return stats;}
function receiptKey(id){return 'poker_app:villa:prizes:v2:'+id}
async function prizeStatus(accountId,expected,entry=false){
 const profile=await memberProfile(accountId,{tournamentIdentity:true})
 if((!profile.bound||!profile.nick)&&expected===undefined)return {ok:true,pending:false}
 if(!profile.bound||!profile.nick)fail('Привяжите Poker21',403)
 const nick=nickKey(profile.nick)
 const r=Rewards.account(profile,require('./profile-achievement-catalog.json')[nick]?.first,{})
 const honors=await require('./club-honors').entitlements(accountId,redis)
 const snapshot={milestones:r.milestones.map(x=>x.art),wins:r.wins,counts:r.counts,absolute:r.absolute,
  months:honors.filter(x=>/^month:\d\d\.\d{4}$/.test(x)).sort(),level:Math.max(1,profile.level||0)}
 const same=require('node:util').isDeepStrictEqual
 if(expected===undefined){
  const extra=entry?{honors:await Honors.sync(accountId,profile.nick,honors,r.grandSlam,redis)}:{}
  const weekly=require('./weekly-ceremonies')
  const checkWeekly=entry&&r.counts.slice(0,7).some(Boolean)
  const [raw,seen]=await redis([['GET',receiptKey(accountId)],...(checkWeekly?[['SMEMBERS',weekly.key(accountId,nick)]]:[])])
  if(checkWeekly)extra.weeklyAwards=weekly.pending(r.counts,seen)
  const receipt=parse(raw)
  if(receipt.nick===nick&&same(receipt.snapshot,snapshot))return {ok:true,...extra,pending:false}
  if(receipt.nick===nick||snapshot.wins||snapshot.months.length||snapshot.counts.some(Boolean))return {ok:true,...extra,pending:true}
  // Record an empty baseline so the first future win gets its own ceremony.
  await redis([['SET',receiptKey(accountId),JSON.stringify({nick,snapshot}),'NX']])
  return {ok:true,...extra,pending:false}
 }
 if(!same(snapshot,expected))fail('Награды обновились',409)
 const value={nick,snapshot}
 await redis([['SET',receiptKey(accountId),JSON.stringify(value)]])
 return {ok:true}
}
async function load(accountId){
 const [profile,values]=await Promise.all([memberProfile(accountId,{tournamentIdentity:true}),redis([['GET','poker_app:player_hall:'+accountId],['SMEMBERS','poker_app:friendships:'+accountId],['GET','poker_app:club_choice_vote'],['GET','poker_app:sng_champions'],['GET',receiptKey(accountId)],['HGET',archive.key,accountId],['HGET',archive.wardrobe.key,accountId],['HEXISTS',archive.key,'_snapshot'],['HEXISTS',archive.wardrobe.key,'_snapshot'],['HGET',require('./year-2026').claims,accountId]])]);
 const [raw,ids]=values,saved=parse(raw),friendIds=(Array.isArray(ids)?ids:[]).filter(id=>/^ID\d+$/.test(id)&&id!==accountId).slice(0,100);
 const friendValues=profile.bound&&friendIds.length?await redis(friendIds.flatMap(id=>[['HGET',PROFILE_HASH_KEY,id],['HGET',BIND_HASH_KEY,id]])):[];
 const friends=friendIds.flatMap((id,n)=>{if(!friendValues[n*2+1])return [];const p=parse(friendValues[n*2]);return [{accountId:id,bound:true,nick:String(p.nickname||p.Nike||p.nick||'').trim()}];});
 const stats=verifiedAchievementStats(profile,parse(values[2]),parse(values[3]));
 const superShot=await require('./billiards-super-shot-rewards').read(accountId,redis);
 const fresh=catalog(profile,friends.filter(p=>p.bound).map(p=>({userId:p.accountId,nick:p.nick})),require('./player-hall-tournament-results.json'),stats,require('./player-hall-seasons.json')[nickKey(profile.nick)]||[]);
 const yearItems=values[9]?JSON.parse(values[9]):[];
 fresh.push(...require("./year-2026").trophies(yearItems));
 if(superShot.badge)fresh.push({id:'super-shot-master',title:'Мастер решающего удара',kind:'achievements',art:7,origin:'Успешных суперударов: '+superShot.wins,metric:{value:superShot.wins,unit:'count',label:'Суперударов'}});
 if(superShot.wins)fresh.push({id:'super-shot-golden-ball',title:'Золотой шар · Первый суперудар',kind:'achievements',art:7,origin:'Успешный решающий удар № 1'+(superShot.firstWin?.at?' · '+new Date(superShot.firstWin.at).toLocaleDateString('ru-RU',{timeZone:'Asia/Novosibirsk'}):''),metric:{value:1,unit:'count',label:'Первый суперудар'}});
 const [billiardsRaw]=await redis([['HGET','poker_app:billiards:stats:v1:pyramid:players',accountId]]),billiards=parse(billiardsRaw);
 if(billiards.goldenFinishes>0)fresh.push({id:'billiards-golden-finish',title:'Золотой финиш',kind:'achievements',art:7,origin:'Победа ударом по золотому шару',metric:{value:billiards.goldenFinishes,unit:'count',label:'Золотых финишей'}});
 // Retain server-issued memories when the rolling published result feed changes.
 // The top 15 changes with every result, so always use its current membership and rank.
 const byId=new Map((profile.bound&&saved.nick===nickKey(profile.nick)?saved.items||[]:[]).filter(i=>i.id!=='top-win-2026'&&!String(i.id).startsWith("year26-")).map(i=>[i.id,i]));fresh.forEach(i=>byId.set(i.id,i));
 const [garage,lounge,nardsWins]=await Promise.all([Garage.read(accountId,redis,friends),Lounge.read(accountId,friendIds,redis),
  require('./nards-villa-awards').read(accountId,redis).catch(error=>{console.error('[villa] nards awards',error.message);return null;})]);
 garage.stats.year26=yearItems.length>0;
 garage.stats.level=Math.max(1,profile.level||0);
 garage.stats.ownerNickname=profile.bound?(profile.nick||profile.name):'';
 garage.stats.levelStyle=garageCatalog.earnedStyle(saved.levelStyle,profile.bound?garage.stats.level:0);
 garage.stats.priorWardrobe=Number(values[8])===1
  ? archive.wardrobe.granted(values[6],saved.garage)
  : archive.wardrobe.beforeSwitch(garage.stats.level,saved.garage);
 garage.stats.legacyJewelry=Number(values[7])===1
  ? archive.granted(values[5],saved.garage)
  : archive.beforeSwitch(garage.stats.level,saved.garage);
 garage.stats.prizeTotal=Number(stats.total)||0;
 garage.stats.earnedHonors=await require('./club-honors').entitlements(accountId,redis);
 garage.stats.earnedBadges=profile.bound?achievementProgress(stats).filter(a=>a.unlocked).map(a=>a.id):[];
 return {receipt:parse(values[4]),nardsWins,superShot,raw,profile,saved,stats,garage,lounge,items:[...byId.values()].filter(i=>i.kind!=='memories')};
}
// Derive a display vehicle from verified trophies, never overwrite a saved choice.
function displayRewards(profile,wins,saved){
 const rewards=Rewards.account(profile,wins,saved);
 if(saved.selectedTransport!=null||rewards.kit.vehicle!=null)return rewards;
 const counts=rewards.counts;
 const vehicle=counts[7]>0?7:counts.indexOf(Math.max(...counts.slice(0,7)));
 if(!counts[vehicle]||!rewards.grants.includes(vehicle+':vehicle'))return rewards;
 return {...rewards,kit:{...rewards.kit,vehicle}};
}
function view(d,self,admin=false){const {profile,saved,stats,items}=d;const earnedIds=new Set(items.map(i=>i.id));const collections=displayRewards(profile,stats.first,saved);collections.frequency=Rewards.frequency()
 collections.prestige=Rewards.prestige(collections)
 if(self&&profile.bound)collections.levelInventory=require("./villa-level-inventory")(d.garage.stats.level)
 if(self&&profile.bound&&profile.nick)collections.seen=d.receipt?.nick===nickKey(profile.nick)?d.receipt.snapshot:null
 const honorEvents=self&&profile.bound?Honors.events(profile.accountId,profile.nick,d.garage.stats.earnedHonors||[],collections.grandSlam):[]
 return {rankFrame:saved.rankFrame??null,...(self?{fleet:require("./villa-fleet")(collections,profileVehicles(collections,d.garage.stats.level,admin),admin),profileVehicles:profileVehicles(collections,d.garage.stats.level,admin)}:{}),...(self&&saved.selectedTransport==null&&saved.villaKit?.vehicle==null?{automaticVehicle:true}:{}),honorEvents,collections,nardsWins:d.nardsWins,superShot:d.superShot,accountId:profile.accountId,name:profile.name,nick:profile.nick,self,linked:profile.bound,levelProgress:{level:d.garage.stats.level,...(profile.levelProgress||{xp:0,target:1})},version:Number(saved.version)||0,garage:{...(self?{accountId:profile.accountId}:{}),...Rewards.decorate(Garage.view(saved,d.garage),collections),...(self&&admin===true?{importedCars:saved.importedCars||{}}:{})},selectedTransport:collections.kit.vehicle!=null?'kart':require('../app-garage-catalog').availableTransport(saved.selectedTransport,d.garage.stats.level,self&&admin===true),lounge:Lounge.view(saved,d.lounge,self),items,shelves:saved.shelves,featured:Array.isArray(saved.featured)?saved.featured.filter(id=>earnedIds.has(id)):items.slice(0,3).map(i=>i.id),theme:themes.some(t=>t.id===saved.theme&&Number(stats.first||0)>=t.min)?saved.theme:'walnut',goal:saved.goal||'wins',goals:goalOptions(stats),themes:themes.map(t=>({...t,unlocked:Number(stats.first||0)>=t.min})),achievementProgress:achievementProgress(stats),wins:Number(stats.first)||0};}
async function read(accountId,self,admin=false){return view(await load(accountId),self,admin);}
function saveImportedCar(change,saved,stats,admin){
 if(change===undefined)return saved;
 if(admin!==true)fail('Этот транспорт доступен только администратору',403);
 if(!garageCatalog.adminTransport(change?.transport))fail('Неизвестная машина');
 const options=garageCatalog.catalog(stats);
 const upgrades={};
 for(const kind of garageCatalog.importedCarUpgradeKinds(change.transport)){
  const id=change.upgrades?.[kind];
  if(!options.some(option=>option.kind===kind&&option.id===id&&(option.unlocked||id===garageCatalog.defaults[kind])))fail('Улучшение ещё не открыто');
  upgrades[kind]=id;
 }
 return {...saved,[change.transport]:upgrades};
}
const weeklyKit=require('./weekly-kit');
function vehicleSource(ent,transport,id,style){
 if(id==null)return garageCatalog.adminTransport(transport)?'Транспорт администратора':'Уровень '+garageCatalog.transportLevel(transport);
 const level=garageCatalog.levelVehicles.find(v=>v.id===id);
 if(level)return 'Уровень '+level.level;
 const award=ent.milestones?.find(x=>x.slot==='vehicle'&&x.id===id);
 if(award)return 'За '+award.target+(award.metric==='wins'?' побед':' коллекций');
 if(id===7)return ['За кубок месяца','За 2 кубка месяца','За 3 кубка месяца'][style==='royalCoupe'?2:style==='paint'?1:0];
 const day=['ПН','ВТ','СР','ЧТ','ПТ','СБ','ВС'][id];
 return day?'За кубок · '+day+({paint:' · Окраска',edition:' · Спецверсия'}[style]||''):'';
}
function profileVehicles(ent,level,admin){
 const options=[];
 for(const transport of ['bicycle','scooter','hoverboard','kart','bmw-e60','mustang-gt500']){
  if(level>=garageCatalog.transportLevel(transport,admin))options.push({key:transport,transport});
 }
 for(const grant of new Set(ent.grants)){
  if(!grant.endsWith(':vehicle'))continue;
  const vehicle=Number(grant.split(':')[0]);
  for(const style of ['vehicle','paint','edition','royalCoupe']){
   if(ent.grants.includes(vehicle+':'+style))options.push({key:vehicle+':'+style,transport:'kart',vehicle,style});
  }
 }
 return options.map(o=>({...o,source:vehicleSource(ent,o.transport,o.vehicle,o.style)}));
}
function withProfileVehicle(saved,ent,level,admin,key,nick){
 const choice=profileVehicles(ent,level,admin).find(option=>option.key===key);
 if(!choice)fail('Этот транспорт пока недоступен',403);
 const kit={...ent.kit};
 for(const slot of ['vehicle','paint','edition','royalCoupe'])delete kit[slot];
 if(choice.vehicle!=null){kit.vehicle=choice.vehicle;kit[choice.style]=choice.vehicle;}
 return {...saved,nick,selectedTransport:choice.transport,villaKit:kit,version:(Number(saved.version)||0)+1};
}
async function save(accountId,body,admin=false){const d=await load(accountId);if(body.version!==(Number(d.saved.version)||0))fail('Зал изменился в другой вкладке. Откройте его заново.',409);const ent=Rewards.account(d.profile,d.stats.first,d.saved);
 if(body.rankFrame!==undefined){
  const n=body.rankFrame;
  if(n!==0&&(!garageCatalog.rankStyles.some(style=>style.level===n)||n>d.garage.stats.level))fail('Оформление ещё не открыто',403);
  const next={...d.saved,rankFrame:n,version:body.version+1};
  await persistHall(accountId,d,next);
  return view({...d,saved:next},true,admin);
 }
 if(body.profileVehicle!==undefined){
  const next=withProfileVehicle(d.saved,ent,d.garage.stats.level,admin,body.profileVehicle,nickKey(d.profile.nick));
  delete next.beforeWeekly;
  const weekly={...next,jewels:ent.equipped};
  weeklyKit.remember(d.saved,ent,weekly);
  if(weekly.beforeWeekly)next.beforeWeekly=weekly.beforeWeekly;
  await persistHall(accountId,d,next);
  return view({...d,saved:next},true,admin);
 }
 if(body.removeWeekly===true)body={...body,...weeklyKit.restore(d.saved,ent,body.appearanceOnly===true)};
 const chosen=selection(body,d.items,d.stats);if(require('../app-garage-catalog').adminTransport(chosen.selectedTransport)&&admin!==true)fail('Этот транспорт доступен только администратору',403);if(chosen.selectedTransport==='kart'&&d.garage.stats.level<require('../app-garage-catalog').CAR_UNLOCK_LEVEL&&Rewards.account(d.profile,d.stats.first,d.saved).kit.vehicle!=null)delete chosen.selectedTransport;
 if(chosen.selectedTransport&&d.garage.stats.level<require('../app-garage-catalog').transportLevel(chosen.selectedTransport,admin))fail('Этот транспорт доступен с '+require('../app-garage-catalog').transportLevel(chosen.selectedTransport)+'-го уровня');if(body.loungeSeats!==undefined&&!d.lounge.available)fail('Друзья пока недоступны. Попробуйте позже.',503);const kit=body.villaKit===undefined?{...ent.kit}:Rewards.wardrobe(body.villaKit,ent);
 if(body.villaKit===undefined&&chosen.selectedTransport&&chosen.selectedTransport!=='kart'){delete kit.vehicle;delete kit.paint;delete kit.edition;delete kit.royalCoupe}
 if(kit.vehicle!=null)chosen.selectedTransport='kart'
 const honorWear=Honors.select(d.saved.honorWear,body.honorWear,d.garage.stats.earnedHonors,ent.grandSlam)
 const state={...chosen,rankFrame:d.saved.rankFrame??null,levelStyle:d.saved.levelStyle,honorWear,villaKit:kit,jewels:body.jewels===undefined?ent.equipped:Rewards.choose({...body.jewels,gold:body.jewels?.gold??(body.jewels?.ring===ent.equipped.ring?ent.equipped.gold:true)},ent),importedCars:saveImportedCar(body.importedCar,d.saved.importedCars,d.garage.stats,admin),scooter:body.scooter!==undefined?require('../app-scooter-catalog').normalize(body.scooter,d.garage.stats.level,true):d.saved.scooter,bicycle:body.bicycle!==undefined?require('../app-bicycle-catalog').normalize(body.bicycle,d.garage.stats.level,true):d.saved.bicycle,selectedTransport:chosen.selectedTransport??d.saved.selectedTransport,loungeSeats:body.loungeSeats!==undefined?Lounge.seats(body.loungeSeats,d.lounge.friends,true):d.saved.loungeSeats,garage:body.garage?Garage.chooseScoped(body.garage,d.garage,d.saved.garage,body.garageScope):d.saved.garage,nick:nickKey(d.profile.nick),items:d.items,version:(Number(d.saved.version)||0)+1};
 if(body.honorWear?.month)state.garage={...state.garage,ring:'monthChampion'}
 if(body.garageScope==='character'&&body.garage&&body.jewels===undefined&&body.villaKit===undefined){
  archive.savedSelection(state,d.saved.garage)
 }
 // A collection outfit covers the underlying clothes. Keep the rest of the kit.
 if(body.garageScope==='character'&&body.garage&&body.villaKit===undefined&&body.garage.wardrobePrize!==undefined){
  const id=body.garage.wardrobePrize
  if(id!==null&&(!Number.isInteger(id)||!ent.grants.includes(id+':outfit')))fail('Образ ещё не открыт',403)
  delete kit.platinum
  if(id===null)delete kit.outfit
  else kit.outfit=id
 }else if(body.garageScope==='character'&&body.garage&&body.villaKit===undefined&&kit.outfit!=null){
  const defaults=require('../app-garage-catalog').defaults
  if(['suit','pants','shoes'].some(k=>state.garage[k]!== (d.saved.garage?.[k]??defaults[k]))){delete kit.outfit;delete kit.platinum}
 }
 if(body.garageScope==='character'&&body.garage?.clearWear===true){
  for(const slot of ['watch','chain','shades','crown','seriesChain','seriesBand'])delete state.villaKit[slot];
  state.jewels={ring:null,arms:[[],[]]};
  state.honorWear={};
 }
 weeklyKit.remember(d.saved,ent,state);
 const plateRegistry=require('./garage-plate-registry');
 if(body.garage&&body.garageScope!=='character'&&plateRegistry.plateKey(state.garage)!==plateRegistry.plateKey(d.saved.garage)){const result=await require('./garage-plate-registry').save(redis,accountId,d.raw,state,d.saved);if(result.owner){let owner=result.owner;try{const profile=await memberProfile(result.owner);owner=profile.nick||profile.name||owner;}catch(_){}fail('Номер '+state.garage.number+' · '+state.garage.region+' уже занят игроком '+owner+'. Выберите другой номер или регион.',409);}if(!result.ok)fail('Зал изменился. Откройте его заново.',409);}
 await persistHall(accountId,d,state);
 return view({...d,saved:state},true,admin);}
async function persistHall(accountId,d,state){
 const script="local old=redis.call('GET',KEYS[1]); if (old or '') ~= ARGV[1] then return 0 end; redis.call('SET',KEYS[1],ARGV[2]); return 1";
 const [ok]=await redis([['EVAL',script,1,'poker_app:player_hall:'+accountId,d.raw||'',JSON.stringify(state)]]);if(Number(ok)!==1)fail('Зал изменился. Откройте его заново.',409);}
function showcaseView(d,self,{includeAwards=false,picker=false,admin=false}={}){
 const {profile,saved,garage}=d,level=garage.stats.level;
 const imported=garageCatalog.adminTransport(saved.selectedTransport);
 const prizes=displayRewards(profile,garage.stats.tournamentWins,saved)
 const selectedTransport=prizes.kit.vehicle!=null?'kart':garageCatalog.availableTransport(saved.selectedTransport,level,imported);
 return {accountId:profile.accountId,nick:profile.nick,name:profile.name,self,selectedTransport,
  ...(self?{vehicleSource:vehicleSource(prizes,selectedTransport,prizes.kit.vehicle,['paint','edition','royalCoupe'].find(k=>prizes.kit[k]===prizes.kit.vehicle))}:{}),
  ...(self&&picker?{profileVehicles:profileVehicles(prizes,level,admin),...(admin?{importedCars:saved.importedCars||{}}:{})}:{}),
  grandSlam:prizes.grandSlam||garage.stats.earnedHonors?.includes(Honors.GRAND)||false,
  monthSignets:(garage.stats.earnedHonors||[]).filter(id=>/^month:\d{2}\.\d{4}$/.test(id)).length,
  absolute:prizes.absolute,
  ...(profile.bound?{prestige:{...Rewards.prestige(prizes),wins:prizes.wins,archive:Rewards.frequency().date}}:{}),
  ...(includeAwards ? {
   level,
   tournamentWins:Number(garage.stats.tournamentWins)||0,
   yearCount:(garage.stats.earnedHonors||[]).filter(id=>id.startsWith('year:')).length,
   awardMonths:(garage.stats.earnedHonors||[]).filter(id=>id.startsWith('month:')).map(id=>id.slice(6)),
   ringCount:(garage.stats.earnedHonors||[]).filter(id=>id.startsWith("month:")).length} : {}),
  customized:!!Object.keys(prizes.kit).length||!!(prizes.equipped.arms.flat().length||prizes.equipped.ring!=null)||imported||!!saved.garage||['bicycle','scooter','hoverboard'].includes(saved.selectedTransport),
  version:Number(saved.version)||0,garage:{
   loadout:Rewards.decorate(Garage.view(saved,garage),prizes).loadout,
   bicycle:{loadout:require('../app-bicycle-catalog').normalize(saved.bicycle,level)},
   scooter:{loadout:require('../app-scooter-catalog').normalize(saved.scooter,level)},
   ...(imported?{importedCar:saved.importedCars?.[selectedTransport]||{}}:{})
  }};
}
async function showcase(accountId,self,options){
 const [profile,values]=await Promise.all([
  memberProfile(accountId,{tournamentIdentity:true}),
  redis([['GET','poker_app:player_hall:'+accountId],['GET','poker_app:club_choice_vote'],
   ['GET','poker_app:sng_champions'],['SMEMBERS',require('./club-honors').PREFIX+'earned:'+accountId]])
 ]);
 const saved=parse(values[0]),stats=verifiedAchievementStats(profile,parse(values[1]),parse(values[2]));
 const garage={stats:{
  ownerNickname:profile.bound?(profile.nick||profile.name):'',
  levelStyle:profile.bound?garageCatalog.earnedStyle(saved.levelStyle,profile.level):{},
  tournamentWins:stats.first,earnedHonors:Array.isArray(values[3])?values[3]:[],
  level:Math.max(1,profile.level||0),prizeTotal:Number(stats.total)||0,
  earnedBadges:profile.bound?achievementProgress(stats).filter(a=>a.unlocked).map(a=>a.id):[]
 }};
 return showcaseView({profile,saved,garage},self,options);
}
async function yearAchievements(id){
 const {items,profile}=await load(id);
 return {
  bound:profile.bound,
  playerKey:profile.bound?nickKey(profile.nick):null,
  items:items.filter(i=>i.kind==='achievements').map(({id,title,origin})=>({id,title,origin}))
 };
}
module.exports={yearAchievements,profileVehicles,withProfileVehicle,prizeStatus,acknowledge:(id,snapshot)=>prizeStatus(id,snapshot??null),showcase,showcaseView,catalog,selection,achievementProgress,goalOptions,read,save,view};
