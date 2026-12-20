const test=require("node:test");
const assert=require("node:assert/strict");
const {reportXP,reviewAction}=require("../lib/raffle-activity-review");
const {cashHistory}=require("../scripts/raffle-cash-history.cjs");
const {checkActivity}=require("../lib/raffle-activity");
const {day,PREFIX}=require("../lib/poker21-activity");
const id="120005",now=Date.parse("2026-12-20T14:00:00Z");
const result=(place,time,date="2026-12-16")=>({nick:"Hakas",date:date+"T12:00:00",place,reward:500,tournamentId:date+"|"+time+"|MTT|0"});
const rows=[result(1,10),result(2,12),result(2,12),result(1,14,"2026-11-20"),result(1,15,"2026-12-21")];
const period=(startDate,endDate,cashRake)=>({startDate,endDate,directory:{clubs:[{id:"758417",playerRows:[{id,cashRake,mttRake:9800}]}]}});
test("shared XP rules, duplicate prizes, overlapping and partial weeks",()=>{
  assert.equal(reportXP(id,now,rows,[]),4300);
  assert.equal(reportXP(id,now,[2,3,4].map(n=>result(n,n)),[]),3000);
  const a=period("2026-11-23","2026-11-29",700);
  const b=period("2026-11-16","2026-11-22",9000);
  assert.equal(reportXP(id,now,rows,cashHistory([a,b])),5000);
  assert.throws(()=>cashHistory([a,a]));
  assert.equal(reportXP("99999999",now,rows,[]),0);
});
test("same weekly finishes are not added twice, only matching profile supplies cash and SNG",()=>{
  const weekCounter={fee:240,mttCount:2,mttItmCount:2,mttFirstCount:1,sngCount:1,sngItmCount:1,sngFirstCount:1};
  const profile={syncedAt:now,pokerPlusUserId:id,weekCounter,totalCounter:weekCounter};
  assert.equal(reportXP(id,now,rows,[],profile),5000);
  assert.equal(reportXP(id,now,rows,[],{...profile,pokerPlusUserId:"42"}),4300);
});
test("requests are idempotent and approval is limited to one draw and account",async()=>{
 const hash=new Map(),bound="99999999",at=Date.now();
 const raffle={id:"1",activityMode:"required",endDate:new Date(at+3600000).toISOString()};
 const result={target:5000,active:null,stale:false,xp30:4200};
 const redis=async commands=>commands.map(([op,key,field,value,...rest])=>{
   if(key===PREFIX+"latest")return {result:[JSON.stringify({id:bound,at,cachedDay:day(at),result})]};
   if(op==="EVAL"){
     const [item,decision]=rest;
     if(!hash.has(value+item))return {result:0};
     hash.set(value+item,JSON.stringify({status:decision}));return {result:1};
   }
   if(op==="HSETNX"&&!hash.has(key+field))hash.set(key+field,value);
   if(op==="HGETALL")return {result:[...hash.entries()].map(([k,v])=>[k.slice(key.length),v]).flat()};
   return {result:hash.get(key+field)||null};
 });
 const check=(draw=raffle,account="A",request=false)=>checkActivity(draw,[],account,bound,redis,request);
 assert.equal((await check()).ok,false);
 assert.equal((await check(raffle,"A",true)).review,"waiting");
 const [entry]=await reviewAction(raffle,{},"admin",redis);
 await reviewAction(raffle,{field:entry.field,action:"decide-activity",decision:"approved"},"admin",redis);
 assert.equal((await check(raffle,"A",true)).verifiedBy,"admin");
 assert.equal((await check({...raffle,id:"2"})).ok,false);
 assert.equal((await check(raffle,"B")).ok,false);
 result.active=false;
 assert.equal((await check()).ok,false);
});
test("profile uses the same confirmed minimum as raffle only with incomplete history",()=>{
  const {profileActivity}=require("../lib/raffle-activity-review");
  const profile={pokerPlusUserId:"113729"};
  const partial={xp30:0,days:2,active:null,partial:true,stale:false};
  const known=reportXP(profile.pokerPlusUserId,now);
  assert.ok(known>=5300);
  assert.deepEqual(profileActivity(partial,profile,now),{...partial,days:30,xp30:known,source:"reports",active:true});
  for(const a of [{...partial,stale:true},{...partial,active:false,partial:false,days:30},{...partial,active:true,xp30:8000}]){
    assert.equal(profileActivity(a,profile,now),a);
  }
});
test("missing participation counts retain confirmed MTT and SNG finishes without duplicate XP",()=>{
  const {earned}=require("../lib/poker21-activity");
  const zero=[0,0,0,0,0,0,0];
  const weekly={fee:0,mttCount:0,mttItmCount:3,mttFirstCount:1,sngCount:0,sngItmCount:0,sngFirstCount:0};
  const profile={syncedAt:now,pokerPlusUserId:id,weekCounter:weekly,totalCounter:{...weekly}};
  const xp=()=>reportXP(id,now,rows,[],profile);
  assert.equal(earned([0,0,3,1,0,0,0],zero),5300);
  assert.equal(xp(),5300);
  weekly.mttItmCount=2;
  assert.equal(xp(),4300);
  weekly.fee=240;
  weekly.sngItmCount=weekly.sngFirstCount=1;
  profile.totalCounter={...weekly};
  assert.equal(xp(),5000);
  weekly.mttFirstCount=3;
  assert.equal(xp(),5000);
  weekly.mttFirstCount=1;
  profile.totalCounter.fee=239;
  assert.equal(xp(),4760);
  profile.totalCounter.fee=240;
  profile.statsPending=true;
  assert.equal(xp(),4300);
});
test("impossible MTT totals cannot unlock a draw or cancel verified cash",()=>{
  const weekly={fee:730,mttCount:2,mttItmCount:6,mttFirstCount:1,sngCount:0,sngItmCount:0,sngFirstCount:0};
  const profile={syncedAt:now,pokerPlusUserId:id,weekCounter:weekly,totalCounter:{...weekly,mttCount:0,mttItmCount:3}};
  assert.equal(reportXP(id,now,[],[],profile),730);
  assert.equal(reportXP(id,now,rows,[],profile),5030);
});
