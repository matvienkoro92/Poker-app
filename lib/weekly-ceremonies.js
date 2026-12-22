'use strict';
// Separate per-award receipts: the old villa snapshot was also written on
// visits where no ceremony was rendered, so it cannot prove an award was seen.
const key=(id,nick)=>'poker_app:weekly:shown:v1:'+id+':'+encodeURIComponent(nick);
function pending(counts,seen){
 const done=new Set(seen||[]),queue=[];
 for(let series=0;series<7;series++){
  for(let tier=1;tier<=3&&tier<=counts[series];tier++){
   if(!done.has(series+':'+tier))queue.push({series,tier});
  }
 }
 return queue;
}
async function receipt(id,body){
 const {memberProfile,redis}=require('./club-social');
 const {series,tier}=body;
 if(body.accountId!==id||!Number.isInteger(series)||series<0||series>=7||
  !Number.isInteger(tier)||tier<1||tier>3)throw Object.assign(Error('Неверная награда'),{status:400});
 const profile=await memberProfile(id,{tournamentIdentity:true});
 if(!profile.bound||!profile.nick||require('./villa-rewards').account(profile,0,{}).counts[series]<tier)
  throw Object.assign(Error('Награда не открыта'),{status:403});
 await redis([['SADD',key(id,require('./profile-appearance').nickKey(profile.nick)),series+':'+tier]]);
 return {ok:true};
}
module.exports={key,pending,receipt};
