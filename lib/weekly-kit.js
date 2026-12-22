'use strict';
const rewards=require('./villa-rewards');
const appearance=[
 ['vehicle','paint','edition','royalCoupe'],['outfit','platinum'],['seriesBand'],['seriesChain']
];
const groups=[...appearance,
 ['cue'],['table'],['backgammon'],['checkers'],['chess'],['frame']
];
const weekly=id=>Number.isInteger(id)&&id>=0&&id<7;

// Store only the slots covered by weekly prizes. Switching series keeps the
// original choice, while a later manual garage selection supersedes it.
function remember(saved,ent,state){
 const before=saved.nick===state.nick?saved.beforeWeekly||{}:{};
 const next={};
 for(const keys of groups){
  const key=keys[0];
  if(!weekly(state.villaKit[key]))continue;
  if(weekly(ent.kit[key])){
   if(before[key])next[key]=before[key];
   continue;
  }
  next[key]=Object.fromEntries(keys.filter(k=>ent.kit[k]!=null).map(k=>[k,ent.kit[k]]));
  if(key==='vehicle'&&ent.kit.vehicle==null)next.transport=saved.selectedTransport;
 }
 if(weekly(state.villaKit.vehicle)&&weekly(ent.kit.vehicle))next.transport=before.transport;
 if(weekly(state.jewels.ring))next.ring=weekly(ent.equipped.ring)?before.ring:ent.equipped.ring;
 if(Object.keys(next).length)state.beforeWeekly=next;
}

function restore(saved,ent,appearanceOnly=false){
 const before=saved.beforeWeekly||{};
 const kit={...ent.kit},jewels={...ent.equipped};
 for(const keys of appearanceOnly?appearance:groups){
  if(!weekly(kit[keys[0]]))continue;
  const previous=before[keys[0]];
  for(const k of keys){
   delete kit[k];
   if(previous?.[k]!=null)kit[k]=previous[k];
  }
 }
 if(weekly(jewels.ring)){
  jewels.ring=before.ring??null;
  if(!rewards.valid(jewels,ent))jewels.ring=null;
 }
 return {villaKit:rewards.wardrobe(kit,ent,false),jewels,
  selectedTransport:weekly(ent.kit.vehicle)?before.transport:undefined};
}
module.exports={remember,restore};
