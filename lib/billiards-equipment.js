'use strict';
const tables=require('../app-billiards-tables'),cues=require('../app-billiards-cues');
function cleanEquipment(value,level=0,rewards={}){
 const v=value||{},n=Math.max(0,Math.floor(Number(level)||0));
 const selected=cues.available(v.cue,n,rewards.wins,rewards.earlyCues);
 const signed=cues.personalized(selected,rewards.earlyCues).signature;
 const effect=rewards.selectedEffect||'master-spark';
 return {...((rewards.effects||[]).includes(effect)?{cueEffect:effect}:{}),
  table:tables.available(v.table,n).id,cue:selected.id,...(signed?{signature:true}:{})};
}
module.exports={cleanEquipment};
