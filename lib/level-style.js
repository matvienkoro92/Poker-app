'use strict';
const G=require('../app-garage-catalog');
const fail=(message,status=400)=>{throw Object.assign(Error(message),{status});};
const stale=()=>fail('Зал изменился. Открой его заново.',409);
const key=id=>'poker_app:player_hall:'+id;
function decode(raw){
 if(!raw)return {};
 try{const value=JSON.parse(raw);if(value&&!Array.isArray(value)&&typeof value==='object')return value;}catch{}
 fail('Не удалось прочитать оформление зала.',503);
}
// Only the authenticated owner's profile and stored selection confer access.
// A garage save cannot mint an early choice by including client-side stats.
function select(previous,level,slot,id){
 if(slot==='petName'){
  const active=G.earnedStyle(previous,level).pet;
  if(level<G.collarReward.level||!active)fail('Сначала позови питомца и открой ошейник.',403);
  const names={...previous.petNames};
  if(id===null)delete names[active];
  else{
   const name=G.petName(id);
   if(!name)fail('Кличка до 12 букв или цифр. Можно использовать пробел и дефис.');
   names[active]=name;
  }
  return {...previous,petNames:names};
 }
 const pick=G.levelPicks.find(p=>p.slot===slot);
 if(!pick&&slot!=='garageFinish'&&!G.levelStyles.some(s=>s.slot===slot))fail('Неизвестный вид награды.');
 const next={...previous};
 if(pick){
  if(previous?.[slot]&&previous[slot]!==id)fail('Подарок уже выбран.',409);
  const option=pick.options.find(o=>o.id===id);
  if(!option)fail('Такого подарка нет.');
 }else if(id===null){
  delete next[slot];
  return next;
 }
 if(typeof id!=='string'||G.earnedStyle({[slot]:id},level)[slot]!==id)fail('Награда пока недоступна.',403);
 next[slot]=id;
 return next;
}
const cas="local old=redis.call('GET',KEYS[1]); if (old or '') ~= ARGV[1] then return 0 end; redis.call('SET',KEYS[1],ARGV[2]); return 1";
async function save(accountId,body,{memberProfile,redis}){
 if(body.targetId!==undefined)fail('Можно менять только свой зал.',403);
 const [profile,[raw]]=await Promise.all([memberProfile(accountId),redis([['GET',key(accountId)]])]);
 if(!profile.bound)fail('Сначала привяжи игровой профиль.',403);
 const state=decode(raw),level=Number(profile.level)||0,version=Number(state.version)||0;
 if(version!==body.version)stale();
 state.levelStyle=select(state.levelStyle,level,body.slot,body.id);
 state.version=version+1;
 const [ok]=await redis([['EVAL',cas,1,key(accountId),raw||'',JSON.stringify(state)]]);
 if(Number(ok)!==1)stale();
 return {ok:true,levelStyle:G.earnedStyle(state.levelStyle,level),version:state.version};
}
async function earlyCues(accountId,profile,commands){
 const level=Number(profile.level)||0;
 if(!profile.bound||!G.levelPicks.some(p=>level>=p.level))return [];
 const [raw]=await commands([['GET',key(accountId)]]);
 return G.earlyKeys(decode(raw).levelStyle,level).filter(k=>k.startsWith('cue:'));
}
// Only return the owner's two validated catalogue keys, never the rest of the hall.
async function giftChoices(accountId,commands){
 const [raw]=await commands([['GET',key(accountId)]]);
 const chosen=decode(raw).levelStyle;
 return Object.fromEntries(G.levelPicks.filter(p=>p.keys.includes(chosen?.[p.slot])).map(p=>[p.slot,chosen[p.slot]]));
}
module.exports={select,save,earlyCues,giftChoices};
