'use strict';
const G=require('../app-garage-catalog');
const {BIND_HASH_KEY,PROFILE_HASH_KEY}=require('./pokerplus');
const archive=require('./level-jewelry');
const {nickKey}=require('./profile-appearance');
const {pokerProfileStatusFromCachedProfile}=require('./chat-profile-status');
const {clean}=require('./club-social');
function parse(raw){
 try{
  const value=JSON.parse(raw||'{}');
  return value&&typeof value==='object'?value:{};
 }catch{return {}}
}
const clothing=G.catalog({}).filter(i=>G.characterFields.includes(i.kind)&&i.id!=='none');
const sets=[...G.outfitSets,...G.themedOutfits.filter(o=>!o.hidden)];
function keys(stats,rewards){
 const unlocked=new Set(G.catalog(stats).filter(i=>i.unlocked).map(i=>i.key));
 const keys=clothing.filter(i=>unlocked.has(i.key)).map(i=>i.key);
 for(const set of sets){
  if(stats.level>=(set.level||0)&&Object.entries(set.pieces).every(([k,v])=>v===G.defaults[k]||unlocked.has(k+':'+v)))keys.push((G.outfitSets.includes(set)?'set:':'theme:')+set.id);
 }
 for(const grant of rewards.grants)if(grant.endsWith(':outfit'))keys.push('cup:'+grant.split(':')[0]);
 for(const v of require('./player-hall').profileVehicles(rewards,stats.level,false))keys.push('vehicle:'+v.key);
 return new Set(keys);
}
async function build(redis){
 const [bindings,jewels,wardrobe]=await redis([['HGETALL',BIND_HASH_KEY],['HEXISTS',archive.key,'_snapshot'],['HEXISTS',archive.wardrobe.key,'_snapshot']]);
 const pairs=Array.isArray(bindings)?Array.from({length:bindings.length/2},(_,i)=>bindings.slice(i*2,i*2+2)):Object.entries(bindings);
 const accounts=pairs.filter(([id,b])=>/^ID\d+$/.test(id)&&b);
 const seen=new Set(),index=new Map();
 for(let offset=0;offset<accounts.length;offset+=100){
  const batch=accounts.slice(offset,offset+100),ids=batch.map(([id])=>id);
  const [profiles,xp,users,old,prior,saves,...honors]=await redis([
   ...[PROFILE_HASH_KEY,require('./game-experience').TOTALS,require('./account-id').ID_TO_USER_KEY,archive.key,archive.wardrobe.key].map(k=>['HMGET',k,...ids]),
   ['MGET',...ids.map(id=>'poker_app:player_hall:'+id)],
   ...ids.map(id=>['SMEMBERS',require('./club-honors').PREFIX+'earned:'+id])
  ]);
  batch.forEach(([accountId,bound],i)=>{
   const p=parse(profiles[i]),name=clean(p.nickname||p.Nike||p.nick,80);
   if(!name||seen.has(bound))return;
   seen.add(bound);
   p.gameExperience=Math.max(0,Number(xp[i])||0);
   const {level}=pokerProfileStatusFromCachedProfile(p,{pokerPlusLinked:true,accountId,accountIds:[users[i]]});
   const nick=require('./profile-rating-nick')(bound,name);
   const first=require('./profile-achievement-catalog.json')[nickKey(nick)]?.first||0;
   const rewards=require('./villa-rewards').account({nick,bound:true,level},first,{});
   const saved=parse(saves[i]);
   const stats={level,earnedHonors:honors[i],levelStyle:G.earnedStyle(saved.levelStyle,level),
    legacyJewelry:Number(jewels)?archive.granted(old[i],saved.garage):archive.beforeSwitch(level,saved.garage),
    priorWardrobe:Number(wardrobe)?archive.wardrobe.granted(prior[i],saved.garage):archive.wardrobe.beforeSwitch(level,saved.garage)};
   for(const key of keys(stats,rewards)){
    if(!index.has(key))index.set(key,[]);
    index.get(key).push(name);
   }
  });
 }
 for(const names of index.values())names.sort((a,b)=>a.localeCompare(b,'ru'));
 return index;
}
let snapshot,expires=0;
async function read(redis,key,page){
 if(!snapshot||Date.now()>expires){
  expires=Date.now()+300000;
  snapshot=build(redis).catch(err=>{snapshot=null;throw err});
 }
 const names=(await snapshot).get(key)||[],start=Number.isSafeInteger(page)&&page>0?page*30:0;
 return {ok:true,count:names.length,names:names.slice(start,start+30)};
}
module.exports={read,keys,build};
