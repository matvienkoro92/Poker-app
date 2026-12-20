"use strict";
const {day,run,ACTIVE_XP,counters,earned}=require("./poker21-activity");

const key=id=>"poker_app:raffle:activity-review:"+id;
const names=require("../rating-player-id-map.json");
const {nickKey}=require("./friend-news");
const unique=new Map();
for(const [id,name] of Object.entries(names)){
  const nick=nickKey(name);
  unique.set(nick,unique.has(nick)?null:id);
}

// A lower bound, never an estimate. A partial XP snapshot can cover the
// same games, so compare totals instead of adding it to report-based XP.
function reportXP(id,now=Date.now(),rows=require("./player-hall-tournament-results.json"),
  periods=require("./raffle-cash-history.json"),profile=null){
  const first=day(now)-29;
  const nick=nickKey(names[id]);
  const week=day(now)-(day(now)+3)%7; // Monday in Moscow
  const events=new Map(),recent=new Map();
  if(nick && unique.get(nick)===id){
    for(const row of rows){
      if(!row.tournamentId || !(row.place>0 && row.reward>0) || nickKey(row.nick)!==nick)continue;
      const at=Date.parse(row.date+"+03:00");
      if(!(at<=now && day(at)>=first))continue;
      const [date,time,name]=row.tournamentId.split("|");
      const event=[date,time,name].join("|");
      const bucket=day(at)>=week?recent:events;
      const win=row.place===1;
      bucket.set(event,bucket.has(event)?bucket.get(event)&&win:win);
    }
  }
  let cents=0;
  for(const period of periods){
    // Never prorate a week straddling the 30-day boundary.
    if(day(Date.parse(period.startDate))>=first && day(Date.parse(period.endDate))<week)
      cents+=period.fees[id]||0;
  }
  const zero=[0,0,0,0,0,0,0];
  const points=bucket=>earned([0,bucket.size,bucket.size,[...bucket.values()].filter(Boolean).length,0,0,0],zero);
  const weekly=profile && String(profile.pokerPlusUserId)===id && !profile.statsPending &&
    !profile.reusedPokerStats && profile.syncedAt<=now && day(profile.syncedAt)>=week &&
    counters(profile.weekCounter);
  const total=counters(profile?.totalCounter);
  const valid=weekly && total && weekly.every((v,i)=>v<=total[i]) &&
    weekly[1]>=weekly[2] && weekly[2]>=weekly[3] && weekly[4]>=weekly[5] && weekly[5]>=weekly[6];
  const [fee,mtt,itm,wins,sng,sngItm,sngWins]=valid?weekly:zero;
  const recentMtt=earned([0,mtt,itm,wins,0,0,0],zero);
  return points(events)+Math.max(points(recent),recentMtt)+
    earned([cents/100+fee,0,0,0,sng,sngItm,sngWins],zero);
}

async function fallback(raffle,account,id,pipeline,request){
  const [stored]=await run(pipeline,[["HGET","poker_app:pokerplus_profiles",account]]);
  const reportXp=reportXP(id,Date.now(),undefined,undefined,stored?JSON.parse(stored):null);
  if(reportXp>=ACTIVE_XP)return {verifiedBy:"results",reportXp};
  const field=JSON.stringify([String(account),id]);
  const hash=key(raffle.id);
  const commands=[];
  if(request){
    commands.push(["HSETNX",hash,field,JSON.stringify({status:"waiting",at:Date.now(),reportXp})],
      ["EXPIREAT",hash,Math.ceil(Date.parse(raffle.endDate)/1000)+86400]);
  }
  commands.push(["HGET",hash,field]);
  const raw=(await run(pipeline,commands)).at(-1);
  const review=raw?JSON.parse(raw).status:null;
  return {reportXp,review,verifiedBy:review==="approved"?"admin":null};
}

async function reviewAction(raffle,body,adminId,pipeline){
  const hash=key(raffle.id);
  if(body.action==="decide-activity"){
    if(!["approved","declined"].includes(body.decision)||typeof body.field!=="string")return null;
    const [changed]=await run(pipeline,[["EVAL",`
      local raw=redis.call('HGET',KEYS[1],ARGV[1])
      if not raw then return 0 end
      local item=cjson.decode(raw)
      if item.status~='waiting' then return 0 end
      item.status=ARGV[2]
      item.admin=ARGV[3]
      item.decidedAt=ARGV[4]
      redis.call('HSET',KEYS[1],ARGV[1],cjson.encode(item))
      return 1`,1,hash,body.field,body.decision,String(adminId),Date.now()]]);
    if(Number(changed)!==1)return null;
  }
  const [values]=await run(pipeline,[["HGETALL",hash]]);
  const items=[];
  for(let i=0;i<values.length;i+=2){
    const field=values[i],item=JSON.parse(values[i+1]);
    if(item.status!=="waiting")continue;
    const [,id]=JSON.parse(field);
    items.push({field,id,nick:names[id]||"",reportXp:item.reportXp});
  }
  return items;
}
module.exports={reportXP,fallback,reviewAction};
