"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {PREFIX, sample, earned, day, saveCommand, enrich} = require("../lib/poker21-activity");
const cron = require("../lib/api-handlers/cron-poker21-activity");
const {TOTALS, PLAYER_READY} = require("../lib/raffle-prize-totals");
const {ID_TO_USER_KEY} = require("../lib/account-id");
const now = Date.parse("2026-12-18T21:00:00Z");
const fieldNames = ["fee","mttCount","mttItmCount","mttFirstCount","sngCount","sngItmCount","sngFirstCount"];
const counter = (...args) => Object.fromEntries(fieldNames.map((name,i)=>[name,args[i]??0]));
const profile = {pokerPlusUserId:"22",totalCounter:counter(1200,5,3,1,6,3,2),todayCounter:counter(200,2,1,1,3,2,1),gameExperience:80000};

test("Moscow midnight and XP use only Poker21 fee and tournament results",()=>{
  assert.equal(day(now)-day(now-1),1);
  const {total,start}=sample(profile,now);
  assert.deepEqual(start,[1000,3,2,0,3,1,1]);
  assert.equal(earned(total,start),200+600+3000+180+140+400);
  assert.equal(earned(total,total),0);
  assert.equal(earned(start,total),null);
  assert.equal(earned(total,null),null);
  assert.equal(sample({...profile,totalCounter:counter()},now),null);
  assert.equal(sample({...profile,totalCounter:{fee:100}},now),null);
  assert.equal(sample({...profile,todayCounter:null},now).start,null);
});

test("CRM separates missing, stale, relinked and zero activity and sums only issued prizes",async()=>{
  const rows=Array.from({length:577},(_,i)=>({accountId:"ID"+(100000+i),pokerPlusUserId:"22"}));
  const {total,start}=sample(profile,now);
  const db={
    [PREFIX+"latest"]:{
      ID100000:JSON.stringify({id:"22",at:now,total}),
      ID100001:JSON.stringify({id:"22",at:now-27*3600000,total}),
      ID100002:JSON.stringify({id:"33",at:now,total}),
    },
    [PREFIX+"error"]:{ID100003:JSON.stringify({id:"22",at:now,code:"missing"})},
    [PREFIX+(day(now)-6)]:{ID100000:JSON.stringify({id:"22",start:total})},
    [PREFIX+(day(now)-29)]:{ID100000:JSON.stringify({id:"22",start})},
    [ID_TO_USER_KEY]:{ID100000:"tg_123"},
    [TOTALS]:{[PLAYER_READY]:"1","issued:ID100000":"50000","issued:tg_123":"1234",ID100000:"900000"}
  };
  const read=async cmds=>cmds.map(([op,key,...fields])=>{
    assert.ok(fields.length<=500);
    const values=fields.map(f=>db[key]?.[f]??null);
    return {result:op==="HMGET"?values:values[0]};
  });
  await enrich(rows,read,now);
  assert.equal(rows[0].xp7,0);
  assert.equal(rows[0].xp30,4520);
  assert.equal(rows[0].raffleIssued,512.34);
  assert.equal(rows[1].xp7,null);
  assert.equal(rows[2].activityAt,null);
  assert.equal(rows[3].activityError,"missing");
  assert.equal(rows[576].xp30,null);
  delete db[TOTALS][PLAYER_READY];
  await enrich(rows.slice(0,1),read,now);
  assert.equal(rows[0].raffleIssued,null);
});

test("cron skips duplicate delivery and isolates missing keys, failed reads and unlinked accounts",async()=>{
  const source={BIND_HASH_KEY:"bind",fetchActivityProfile:async id=>{
    if(id==="missing")return null;
    if(id==="failed")throw Error("private");
    return profile;
  }};
  let locked=false;
  const redis=async ([cmd])=>{
    if(cmd[0]==="SET"){const result=!locked;locked=true;return [{result}];}
    if(cmd[0]==="HSET"){assert.ok(!cmd.join("").includes("private"));return [{result:1}];}
    if(cmd[2]===2)return [{result:["good","22","missing","24","failed","25","changed","22"]}];
    assert.equal(cmd[1],saveCommand("bind","good",profile,now)[1]);
    return [{result:cmd[7]==="good"?1:0}];
  };
  assert.deepEqual(await cron.collect(redis,source,now),{updated:1,missing:1,failed:1,skipped:1});
  assert.deepEqual(await cron.collect(redis,source,now),{duplicate:true});
  const res={status(code){this.code=code;return this;},json(){}};
  await cron({method:"GET",headers:{}},res);
  assert.equal(res.code,403);
});

test("uses a linked cached profile and exact Moscow legacy boundary, excludes old bindings",async()=>{
  const row={accountId:"ID123456",pokerPlusUserId:"22",linkedAt:"2026-10-01T00:00:00Z"};
  const profiles={[row.accountId]:JSON.stringify({...profile,syncedAt:now})};
  const capturedAt=now-29*86400000+7200000;
  let unbound=null;
  const read=async cmds=>cmds.map(([op,key,...fields])=>{
    if(key.endsWith("unbound_at")) return {result:[unbound]};
    if(key.endsWith(":ID123456")){
      assert.deepEqual(fields,["2026-12-13","2026-11-20"]);
      return {result:[null,JSON.stringify({date:fields[1],capturedAt,totalCounter:profile.totalCounter,todayCounter:profile.todayCounter})]};
    }
    return {result:op==="HMGET"?fields.map(()=>null):null};
  });
  await enrich([row],read,now,profiles);
  assert.equal(row.xp30,4520);
  assert.equal(row.xp7,null);
  unbound=capturedAt+1;
  await enrich([row],read,now,profiles);
  assert.equal(row.xp30,null);
  await enrich([row],read,now+27*3600000,profiles);
  assert.equal(row.xp30,null);
});

test("a counter rollback cannot unlock the grace period",async()=>{
  const read=async cmds=>cmds.map(([op,key])=>{
    if(op==="HGET")return {result:null};
    const value=key===PREFIX+"latest"?{id:"22",at:now,total:sample(profile,now).total}:
      key===PREFIX+(day(now)-29)?{id:"22",start:[9999,0,0,0,0,0,0]}:null;
    return {result:[JSON.stringify(value)]};
  });
  const result=await require("../lib/poker21-activity").readActivity("ID100000","22",read,null,now);
  assert.equal(result.stale,true);
  assert.equal(result.xp30,null);
});

test("fresh profile reads the same XP as the raffle check in one Redis trip",async()=>{
  const {readActivity}=require("../lib/poker21-activity");
  const {total,start}=sample(profile,now);
  const db={[PREFIX+"latest"]:JSON.stringify({id:"22",at:now,total}),
    [PREFIX+(day(now)-29)]:JSON.stringify({id:"22",start})};
  let calls=0;
  const pipeline=async cmds=>{
    calls++;
    return cmds.map(([op,key])=>({result:op==="HMGET"?[db[key]||null]:db[key]||null}));
  };
  const fast=await readActivity("ID100000","22",pipeline,{...profile,syncedAt:now},now);
  assert.equal(calls,1);
  assert.equal(fast.xp30,4520);
  assert.deepEqual(fast,await readActivity("ID100000","22",pipeline,null,now));
});

test("earliest matching legacy or daily snapshot proves activity, short history preserves grace",async()=>{
  const {readActivity}=require("../lib/poker21-activity");
  const {checkActivity}=require("../lib/raffle-activity");
  const at=Date.now(), capturedAt=at-23*86400000;
  const date=new Date(capturedAt+10800000).toISOString().slice(0,10);
  const p={...profile,syncedAt:at,totalCounter:counter(6000),todayCounter:counter(100)};
  const db={
    [PREFIX+"latest"]:{id:"22",at,total:sample(p,at).total},
    [PREFIX+(day(at)-26)]:{id:"33",start:Array(7).fill(0)},
    [PREFIX+(day(at)-4)]:{id:"22",start:[1850,0,0,0,0,0,0]},
    [date]:{date,capturedAt,pokerPlusUserId:"22",totalCounter:counter(1000),todayCounter:counter()}
  };
  let calls=0;
  const pipeline=async cmds=>{
    calls++;
    return cmds.map(([op,key,...fields])=>{
      const get=f=>JSON.stringify(db[key.startsWith("poker_app:pokerplus_profile_snapshots:")?f:key]??null);
      return {result:op==="HMGET"?fields.map(get):get(fields[0])};
    });
  };
  const a=await readActivity("ID100000","22",pipeline,p,at);
  assert.equal(calls,2);
  assert.deepEqual([a.days,a.xp30,a.active],[24,5000,true]);
  const check=()=>checkActivity({activityMode:"required"},[],"ID100000","22",pipeline);
  assert.equal((await check()).active,true);
  delete db[date];
  const b=await check();
  assert.deepEqual([b.days,b.xp30,b.active,b.pending,b.ok],[5,4150,null,true,true]);
  delete db[PREFIX+(day(at)-4)];
  const c=await readActivity("ID100000","22",pipeline,p,at);
  assert.deepEqual([c.days,c.xp30,c.active],[1,100,null]);
});
