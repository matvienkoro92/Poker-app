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
  const source={BIND_HASH_KEY:"bind",PROFILE_HASH_KEY:"profiles",PROFILE_SYNC_AT_HASH_KEY:"sync",PROFILE_SNAPSHOT_HASH_PREFIX:"history:",fetchActivityProfile:async id=>{
    if(id==="missing")return null;
    if(id==="failed")throw Error("private");
    return profile;
  }};
  let locked=false;
  const redis=async ([cmd])=>{
    if(cmd[0]==="SET"){const result=!locked;locked=true;return [{result}];}
    if(cmd[0]==="HSET"){assert.ok(!cmd.join("").includes("private"));return [{result:1}];}
    if(cmd[2]===1)return [{result:1}];
    if(cmd[1].includes("BITPOS"))return [{result:[-1,["good","22","missing","24","failed","25","changed","22"]]}];
    if(cmd[2]===5)return [{result:[""]}];
    assert.equal(cmd[2],8);
    assert.ok(cmd[1].includes("profileWithGameExperience"));
    return [{result:cmd[11]==="good"?1:0}];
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
  // Hydrate the historical window once, then verify the actual cached path.
  const migrate=async cmds=>{
    if(cmds[0][0]!=="EVAL")return pipeline(cmds);
    const [, , , key, , old, value]=cmds[0];
    assert.equal(db[key],old);
    db[key]=value;
    return [{result:1}];
  };
  const imported=await readActivity("ID100000","22",migrate,{...profile,syncedAt:now},now);
  calls=0;
  const fast=await readActivity("ID100000","22",pipeline,{...profile,syncedAt:now},now);
  assert.deepEqual(fast,imported);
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
  assert.equal(calls,3); // read, one-time import, cache write
  assert.deepEqual([a.days,a.xp30,a.active],[24,5000,true]);
  const check=()=>checkActivity({activityMode:"required"},[],"ID100000","22",pipeline);
  assert.equal((await check()).active,true);
  delete db[date];
  const b=await check();
  assert.deepEqual([b.days,b.xp30,b.active,b.pending,b.ok],[5,4150,null,true,false]);
  delete db[PREFIX+(day(at)-4)];
  const c=await readActivity("ID100000","22",pipeline,p,at);
  assert.deepEqual([c.days,c.xp30,c.active],[1,100,null]);
});

test('recover a missing link date only from a confirmed first pair and real timestamp',async()=>{
  const {readActivity}=require('../lib/poker21-activity');
  const account='ID100000', at=now-29*86400000;
  const old={capturedAt:at,date:'2026-11-20',totalCounter:counter(1000),todayCounter:counter(100)};
  const db={'account:ID100000':'22','poker21:22':account,'22':at-1000};
  const pipe=async cmds=>cmds.map(([op,key,...fields])=>{
    const get=f=>key.endsWith(':'+account)&&f===old.date?JSON.stringify(old):
      key.endsWith('unbound_at')?db.unbound:key.includes('first_')?db[f]:null;
    return {result:op==='HMGET'?fields.map(get):get(fields[0])};
  });
  const read=()=>readActivity(account,'22',pipe,{...profile,syncedAt:now,totalCounter:counter(6000),todayCounter:counter(200)},now);
  const a=await read();
  assert.deepEqual([a.days,a.xp30,a.active],[30,5100,true]);
  delete old.todayCounter;
  old.totalCounter=counter(1100);
  const partial=await read();
  assert.deepEqual([partial.xp30,partial.partial,partial.active],[4900,true,null]);
  db.unbound=at+1;
  assert.equal((await read()).days,1);
  db.unbound=null;db['22']=1;
  assert.equal((await read()).days,1);
  db['22']=at-1000;db['poker21:22']='ID222222';
  assert.equal((await read()).days,1);
});

test('background refresh skips fresh accounts and rejects a different Poker21 identity',async()=>{
  const {syncAccount}=require('../lib/poker21-background');
  let calls=0,reserve=0;
  const source={...require('../lib/pokerplus'),fetchActivityProfile:async()=>{calls++;return profile;}};
  const pipe=async cmds=>cmds.map(([op,key])=>{
    if(op==='EVAL'){assert.match(key,/SET.*NX/);return {result:reserve};}
    if(op==='HSET')assert.equal(key,PREFIX+'error');
    return {result:null};
  });
  assert.equal(await syncAccount(pipe,source,'ID100000','33',now),'skipped');
  assert.equal(calls,0);
  reserve=[""];
  assert.equal(await syncAccount(pipe,source,'ID100000','33',now),'failed');
  assert.equal(calls,1);
});

test('login triggers a single background check without a local key or profile tab',async()=>{
  const file=require('node:fs').readFileSync(require.resolve('../app-auth.js'),'utf8');
  const listeners={},calls=[],events=[];
  let tick;
  const target={addEventListener:(name,fn)=>{listeners[name]=fn;}};
  const window={...target,dispatchEvent:event=>events.push(event)};
  require('node:vm').runInNewContext(file.slice(file.indexOf('(function installPoker21BackgroundRefresh')),{
    window,document:target,pokerApiHasCredential:()=>true,pokerApiAuthJsonBody:body=>body,
    setTimeout:fn=>{tick=fn;},clearTimeout:()=>{},
    CustomEvent:class {constructor(type,options){this.type=type;this.detail=options.detail;}},
    fetch:async(url,options)=>{calls.push(JSON.parse(options.body));return {ok:true,json:async()=>({ok:true,updated:true,accountId:'ID100000'})};}
  });
  await tick();assert.equal(calls.length,0);
  window.__pokerTelegramAuth={status:'verified',user:{id:123}};
  listeners['poker-telegram-auth']();
  await Promise.all([tick(),tick()]);
  listeners.visibilitychange();await tick();
  assert.deepEqual(calls,[{background:true}]);
  assert.equal(events[0].type,'poker21-stats-updated');
  assert.equal(events[0].detail.accountId,'ID100000');
});

test('at Moscow midnight the expired day leaves the window before the next sync',async()=>{
  const at=now-60000;
  const p={...profile,syncedAt:at,totalCounter:counter(10000)};
  const pipeline=async cmds=>cmds.map(([op,key])=>{
    const d=Number(key.slice(PREFIX.length));
    const fee=d===day(now)-29?8200:1000;
    return {result:op==='HMGET'?[Number.isInteger(d)?JSON.stringify({id:'22',start:[fee,0,0,0,0,0,0]}):null]:null};
  });
  const result=await require('../lib/poker21-activity').readActivity('ID100000','22',pipeline,p,now);
  assert.equal(result.xp30,1800);
  assert.equal(result.active,false);
});

test('cached activity costs one command, two after a sync or MSK day change; stale data expires',async()=>{
  const {readActivity}=require('../lib/poker21-activity');
  const account='ID100000';
  const at=now-60000;
  const state={id:'22',at,total:sample({...profile,totalCounter:counter(9000)},at).total,imported:true,
    points:{[day(now)-30]:{start:[1000,0,0,0,0,0,0]},[day(now)-29]:{start:[6000,0,0,0,0,0,0]}}};
  let raw=JSON.stringify(state), commands=0;
  const pipe=async cmds=>cmds.map(([op,key,count,hash,field,expected,value])=>{
    commands++;
    if(op==='EVAL'){
      assert.equal(hash,PREFIX+'latest');
      assert.equal(field,account);
      assert.equal(expected,raw);
      raw=value;
      return {result:1};
    }
    assert.equal(key,PREFIX+'latest');
    return {result:[raw]};
  });
  const read=async(time,cost)=>{
    commands=0;
    const a=await readActivity(account,'22',pipe,null,time);
    assert.equal(commands,cost);
    return a;
  };
  assert.equal((await read(at,2)).xp30,8000);
  assert.equal((await read(at+1,1)).active,true);
  assert.equal((await read(now,2)).xp30,3000);
  assert.equal((await read(now+1,1)).active,false);
  raw=JSON.stringify({...state,at:now+2,total:[12000,0,0,0,0,0,0]});
  assert.equal((await read(now+3,2)).xp30,6000);
  assert.equal((await read(now+4,1)).active,true);
  assert.equal((await read(now+27*3600000,1)).stale,true);
});

test('fresh login survives a reload, another player still receives a check',async()=>{
  const file=require('node:fs').readFileSync(require.resolve('../app-auth.js'),'utf8');
  const source=file.slice(file.indexOf('(function installPoker21BackgroundRefresh'));
  const storage=new Map();
  let requests=0;
  async function login(id){
    let tick;
    const target={addEventListener(){}};
    const window={...target,__pokerTelegramAuth:{status:'verified',user:{id}}};
    require('node:vm').runInNewContext(source,{
      window,document:target,pokerApiHasCredential:()=>true,pokerApiAuthJsonBody:body=>body,
      localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
      setTimeout:fn=>{tick=fn;},clearTimeout:()=>{},
      fetch:async()=>{requests++;return {ok:true,json:async()=>({ok:true,nextCheckAt:Date.now()+3600000})};}
    });
    await tick();
  }
  await login(1);await login(1);
  assert.equal(requests,1);
  await login(2);
  assert.equal(requests,2);
});

test("activity retries stale metadata once, checks identity and never retries throttling",async()=>{
  const text=require("node:fs").readFileSync(require.resolve("../lib/pokerplus"),"utf8");
  const calls=[];
  let mode="recover";
  const ctx={
    ID_TO_USER_KEY:"direct",CIPHERTEXT_HASH_KEY:"k",TELEGRAM_HASH_KEY:"t",EMAIL_HASH_KEY:"e",KEY_FIELD_HASH_KEY:"f",
    redisPipeline:async()=>["saved","123","","key"].map(result=>({result})),
    normalizePokerPlusCiphertext:x=>x,decryptStoredCiphertext:x=>x,
    pokerPlusKeyBindPayload:(user,key)=>({user_app_id:user,key}),
    isPokerPlusBindingFailedError:()=>mode!=="secondary" || calls.length===1,
    isPokerPlusNoBindingInfoError:()=>false,isPokerPlusPlayerNotFoundError:()=>false,
    isPokerPlusParameterError:()=>true,normalizePlayerProfile:x=>x,
    requestWithToken:async(_,params)=>{
      calls.push(params);
      if(params.user_app_id || mode==="reject" || mode==="secondary")throw Object.assign(Error("private"),{statusCode:mode==="limit"?429:502});
      return {Id:mode==="changed"?"99":"22"};
    }
  };
  require("node:vm").runInNewContext(text.slice(text.indexOf("async function fetchActivityProfile("),
    text.indexOf("async function refreshMiniAppPlayerBySavedKey(")),ctx);
  const lookup=()=>ctx.fetchActivityProfile("account","22");
  assert.equal((await lookup()).Id,"22");
  assert.deepEqual(calls.splice(0),[{user_app_id:"123",key:"saved"},{user_app_id:"",key:"saved"}]);
  const originalRedis=ctx.redisPipeline,originalRequest=ctx.requestWithToken;
  ctx.redisPipeline=async()=>["saved","ID100001","","key","tg_123"].map(result=>({result}));
  ctx.requestWithToken=async(_,params)=>{
    calls.push(params);
    if(params.user_app_id!=="123")throw Error("binding failed");
    return {Id:"22"};
  };
  const timing={};
  assert.equal((await ctx.fetchActivityProfile("ID100001","22",timing)).Id,"22");
  assert.equal(timing.lookup,"alternate");
  assert.deepEqual(calls.splice(0).map(p=>p.user_app_id),["ID100001","123"]);
  ctx.redisPipeline=originalRedis;
  ctx.requestWithToken=originalRequest;
  for(const [type,activityCode,n] of [["limit","rate_limited",1],["changed","identity_mismatch",2],["reject","binding_rejected",2],["secondary","binding_rejected",2]]){
    mode=type;
    await assert.rejects(lookup,{activityCode});
    assert.equal(calls.splice(0).length,n);
  }
});

test("background errors retain only safe categories and do not replace XP",async()=>{
  const {syncAccount}=require("../lib/poker21-background");
  for(const [reason,expected] of [["timeout","timeout"],["private","failed"],["empty","counters"]]){
    const writes=[];
    const redis=async ([cmd])=>{
      if(cmd[0]==="HSET")writes.push(JSON.parse(cmd[3]));
      return [{result:[""]}];
    };
    const source={fetchActivityProfile:async()=>{
      if(reason==="empty")return {...profile,totalCounter:counter()};
      throw Object.assign(Error("private"),{activityCode:reason});
    }};
    assert.equal(await syncAccount(redis,source,"account","22",now),"failed");
    assert.deepEqual(writes,[{id:"22",at:now,code:expected}]);
  }
});

test("retry only processes matching errors without newer stats",async()=>{
  const rows=["failed","fixed","changed","deleted"].map(account=>({account,at:now}));
  const error=JSON.stringify({id:"22",at:now});
  const redis=async ([cmd])=>{
    if(cmd[0]==="HMGET")return [{result:[error,error,JSON.stringify({id:"22",at:now+1}),null]},
      {result:[null,error,null,null]}];
    assert.equal(cmd[0],"EVAL");
    assert.equal(cmd[8],"failed");
    assert.equal(cmd[9],"22");
    assert.equal(cmd[10],now);
    return [{result:0}];
  };
  assert.deepEqual(await cron.retryFailures(redis,{},rows),{updated:0,missing:0,failed:0,skipped:4});
  const res={status(code){this.code=code;return this;},json(){}};
  await cron({method:"POST",body:{retry:rows},headers:{}},res);
  assert.equal(res.code,403);
});

test("daily collector marks both intervals only after all storage calls finish",async()=>{
  for (const fail of [true,false]) {
    const marked=[],seen=[];
    const redis=async ([cmd])=>{
      if(cmd[0]==="SET")return [{result:"OK"}];
      if(cmd[1].includes("BITPOS"))return [{result:[3,["current","22","past","23"]]}];
      if(cmd[1].includes("SETBIT")){ marked.push(cmd.slice(-2));return [{result:1}]; }
      seen.push(cmd[8]);
      if(fail && cmd[8]==="past")throw Error("unavailable");
      return [{result:0}];
    };
    const result=await cron.collect(redis,{BIND_HASH_KEY:"bind"},now+6*3600000);
    assert.deepEqual(seen,["current","past"]);
    assert.equal(result.failed,Number(fail));
    assert.deepEqual(marked,fail?[]:[[72,3]]);
  }
});

test('Active-only draw: unknown activity cannot join, partial history can prove 5000 XP',async()=>{
 const {checkActivity}=require('../lib/raffle-activity');
 const raffle={activityMode:'required',totalWinners:2,prizeKind:'tournament_ticket'};
 const check=async (xp30,active,stale=false)=>{
  const at=Date.now();
  const raw=JSON.stringify({id:'22',at,cachedDay:day(at),result:{target:5000,stale,xp30,active}});
  return checkActivity(raffle,[],'A','22',async()=>[{result:[raw]}]);
 };
 assert.equal((await check(5000,true)).ok,true);
 assert.equal((await check(4999,false)).ok,false);
 assert.equal((await check(4999,null)).ok,false);
 assert.equal((await check(null,null)).ok,false);
 assert.equal((await check(6000,true,true)).ok,false);
});
