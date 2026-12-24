'use strict';
// Entitlements are account-bound and independent of later level changes.
// Never derive these keys from a submitted loadout, nickname or the current level.
const key='poker_app:garage:legacy-jewelry:v1';
const catalog=require('../app-garage-catalog');
const items=catalog.legacyJewelry;
const allowed=new Set(items.map(item=>item.key));
function granted(raw,saved){
  const keys=new Set(String(raw||'').split(',').filter(k=>allowed.has(k)));
  for(const item of items)if(saved?.[item.kind]===item.id)keys.add(item.key);
  return [...keys];
}
function beforeSwitch(level,saved){
  const earned=items.filter(i=>i.target<=level).map(i=>i.key);
  return granted(earned.join(','),saved);
}
// Only an explicit wardrobe save can replace a tournament jewel. Never remove
// the reward itself or the bands on the opposite wrist.
function savedSelection(state,previous){
  const picked=slot=>state.garage[slot]!==previous?.[slot]&&catalog.items.some(i=>
    i.kind===slot&&i.id===state.garage[slot]&&i.id!=='none'&&!i.id.startsWith('outfit_')&&
    (i.metric==='level'||i.metric==='legacy'));
  if(picked('ring')&&state.jewels.ring!=null){
    state.jewels={...state.jewels,ring:null};
    delete state.jewels.gold;
  }
  if(picked('bracelet')){
    delete state.villaKit.seriesBand;
    state.jewels={...state.jewels,arms:[[],state.jewels.arms[1]]};
  }
}
// Independent cutoff: installations that already froze jewelry must not reopen that snapshot.
const wardrobe={
 key:'poker_app:garage:wardrobe-before-rebalance:v1',
 beforeSwitch(level,saved){
  return catalog.movedWardrobe.filter(i=>i.target<=level||saved?.[i.kind]===i.id).map(i=>i.key);
 },
 granted(raw,saved){
  const stored=new Set(String(raw||'').split(','));
  return catalog.movedWardrobe.filter(i=>stored.has(i.key)||saved?.[i.kind]===i.id).map(i=>i.key);
 }
};
module.exports={key,granted,beforeSwitch,savedSelection,wardrobe};
