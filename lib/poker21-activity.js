"use strict";

const { pokerProfileLevelPointsFromCachedProfile } = require("./chat-profile-status");
const prizes = require("./raffle-prize-totals");
const { ID_TO_USER_KEY } = require("./account-id");
const PREFIX = "poker_app:p21_activity:v1:";
const ACTIVE_XP = 5000;
const DAY = 86400000;
const day = ms => Math.floor((ms + 3 * 3600000) / DAY);
const fields = ["fee", "mttCount", "mttItmCount", "mttFirstCount", "sngCount", "sngItmCount", "sngFirstCount"];

function counters(raw) {
  if (!raw) return null;
  const values = fields.map(key => raw[key]);
  if (!values.every((x,i) => Number.isFinite(x) && x >= 0 && (!i || Number.isInteger(x)))) return null;
  return values;
}

// Use a cumulative counter at midnight MSK. Missing intermediate days are OK.
// Never add together partial daily snapshots, binding bonuses or in-app games.
function sample(profile, at) {
  const total = counters(profile.totalCounter);
  const today = counters(profile.todayCounter);
  if (!total || !total.some(Boolean)) return null;
  const start = today && today.every((v,i) => v <= total[i]) ? total.map((v,i) => v - today[i]) : null;
  return { at, total, start };
}

function earned(total, start) {
  if (!start || !total || start.length !== fields.length || total.length !== fields.length) return null;
  if (!total.every(Number.isFinite) || !start.every(Number.isFinite)) return null;
  const diff = total.map((v,i) => v - start[i]);
  if (diff.some(v => !Number.isFinite(v) || v < 0)) return null;
  const totalCounter = Object.fromEntries(fields.map((key,i) => [key, diff[i]]));
  const { breakdown } = pokerProfileLevelPointsFromCachedProfile({ totalCounter }, { pokerPlusLinked:false });
  return Math.floor(Object.values(breakdown).reduce((a,b) => a+b, 0));
}

const SAVE = `
if redis.call('HGET',KEYS[1],ARGV[1]) ~= ARGV[2] then return 0 end
local prev = redis.call('HGET',KEYS[2],ARGV[1])
local previous=prev and cjson.decode(prev)
if previous and previous.at >= tonumber(ARGV[3]) then return 0 end
if KEYS[5] then
 if (redis.call('HGET',KEYS[5],ARGV[1]) or '') ~= ARGV[6] then return 0 end
 if tonumber(redis.call('HGET',KEYS[6],ARGV[1]) or '0') >= tonumber(ARGV[3]) then return 0 end
 local total=tonumber(redis.call('HGET',KEYS[7],ARGV[1]) or '0')
 redis.call('HSET',KEYS[5],ARGV[1],profileWithGameExperience(ARGV[7],total))
 redis.call('HSET',KEYS[6],ARGV[1],ARGV[3])
 if ARGV[10] then redis.call('HSETNX',KEYS[8],ARGV[10],ARGV[11]) end
 if ARGV[5] ~= '' then redis.call('HSET',KEYS[8],ARGV[8],ARGV[9]) end
end
local current=cjson.decode(ARGV[4])
local today=math.floor((tonumber(ARGV[3])+10800000)/86400000)
local points={}
if previous and previous.id==current.id then
 current.imported=previous.imported
 for d,p in pairs(previous.points or {}) do
  if tonumber(d)>today-30 and tonumber(d)<=today then points[d]=p end
 end
end
if ARGV[5] ~= '' then points[tostring(today)]={start=cjson.decode(ARGV[5]).start}
elseif not points[tostring(today)] then points[tostring(today)]={start=current.total,from=current.at} end
current.points=points
redis.call('HSET',KEYS[2],ARGV[1],cjson.encode(current))
if ARGV[5] ~= '' then
  redis.call('HSET',KEYS[3],ARGV[1],ARGV[5])
  redis.call('EXPIRE',KEYS[3],2851200)
end
redis.call('HDEL',KEYS[4],ARGV[1])
return 1`;

function saveCommand(bindKey, account, profile, at, background) {
  const s = sample(profile, at);
  if (!s || !profile.pokerPlusUserId) return null;
  const id = String(profile.pokerPlusUserId);
  const keys=[bindKey,PREFIX+"latest",PREFIX+day(at),PREFIX+"error"];
  const args=[account,id,at,JSON.stringify({id,at,total:s.total}),s.start ? JSON.stringify({id,start:s.start}) : ""];
  if (background) {
    const {source,raw}=background;
    keys.push(source.PROFILE_HASH_KEY,source.PROFILE_SYNC_AT_HASH_KEY,require("./game-experience").TOTALS,
      source.PROFILE_SNAPSHOT_HASH_PREFIX+account);
    const date=dateKey(day(at));
    args.push(raw || "", JSON.stringify(profile),date,JSON.stringify({date,capturedAt:at,pokerPlusUserId:id,
      totalCounter:profile.totalCounter,todayCounter:profile.todayCounter,weekCounter:profile.weekCounter}));
  }
  if (background?.raw) {
    const old=parse(background.raw);
    if (old && String(old.pokerPlusUserId)===id && !old.statsPending && !old.reusedPokerStats &&
        Number.isFinite(old.syncedAt) && old.syncedAt<at && day(old.syncedAt)>=day(at)-29 &&
        day(old.syncedAt)<day(at) && sample(old,old.syncedAt)) {
      const date=dateKey(day(old.syncedAt));
      args.push(date,JSON.stringify({date,capturedAt:old.syncedAt,pokerPlusUserId:id,
        totalCounter:old.totalCounter,todayCounter:old.todayCounter,weekCounter:old.weekCounter}));
    }
  }
  return ["EVAL", (background ? require("./profile-game-experience-json").LUA : "")+SAVE,keys.length,...keys,...args];
}

function parse(value) {
  try { return JSON.parse(value || "null"); } catch { return null; }
}

async function run(pipeline, commands) {
  const rows = await pipeline(commands,{throwOnError:true,context:"poker21.activity",timeoutMs:5000});
  if (!rows || rows.length !== commands.length || rows.some(r => !r || r.error)) throw Error("Activity storage unavailable");
  return rows.map(r => r.result);
}

const LEGACY = "poker_app:pokerplus_profile_snapshots:";
const dateKey = d => new Date(d * DAY).toISOString().slice(0,10);

function legacySample(raw, row, d, at, unbound) {
  const snap = parse(raw);
  if (!snap || snap.date !== dateKey(d) || !Number.isFinite(snap.capturedAt) ||
      day(snap.capturedAt) !== d || snap.capturedAt > at) return null;
  // Old snapshots were keyed by app account only. Never cross a rebind.
  const linked = Date.parse(row.linkedAt);
  if (snap.pokerPlusUserId ? String(snap.pokerPlusUserId) !== row.pokerPlusUserId :
      !Number.isFinite(linked) || snap.capturedAt < linked || snap.capturedAt <= Number(unbound || 0)) return null;
  if (snap.reusedPokerStats || snap.statsPending) return null;
  return sample(snap, snap.capturedAt);
}

function legacyStart(raw, row, d, at, unbound) {
  return legacySample(raw,row,d,at,unbound)?.start || null;
}

async function enrich(rows, pipeline, now = Date.now(), profiles = {}, includePrizes = true) {
  if (!rows.length) return;
  // Each account can have two prize identities. Stay below 500 HMGET fields.
  if (rows.length > 240) {
    const batches = [];
    for (let i=0; i<rows.length; i+=240) batches.push(enrich(rows.slice(i,i+240),pipeline,now,profiles,includePrizes));
    await Promise.all(batches);
    return;
  }
  const ids = rows.map(r=>r.accountId);
  const get = key => ["HMGET",key,...ids];
  const [latest,errors,telegram,ready] = await run(pipeline,[
    get(PREFIX+"latest"),get(PREFIX+"error"),...(includePrizes ? [get(ID_TO_USER_KEY),["HGET",prizes.TOTALS,prizes.PLAYER_READY]] : [])
  ]);
  const periodsToRead = includePrizes ? [7,30] : [30];
  const keys = new Set();
  const values = latest.map((raw,i) => {
    let s = parse(raw);
    const row = rows[i];
    const cached = profiles[row.accountId];
    const p = typeof cached === "string" ? parse(cached) : cached;
    if (p && !p.statsPending && !p.reusedPokerStats && String(p.pokerPlusUserId) === row.pokerPlusUserId &&
        Number.isFinite(p.syncedAt) && p.syncedAt <= now && (!s || p.syncedAt > s.at)) {
      const current = sample(p,p.syncedAt);
      if (current) s = {id:row.pokerPlusUserId,at:p.syncedAt,total:current.total};
    }
    if (!s || s.id !== String(rows[i].pokerPlusUserId)) return null;
    if (now >= s.at && now-s.at <= 26*3600000) {
      for (const days of periodsToRead) keys.add(day(now)-days+1);
    }
    return s;
  });
  const prizeIds = [...new Set(ids.concat(telegram || []).filter(id=>/^(ID\d{6}|tg_[1-9]\d*)$/.test(id)))];
  const commands = [...keys.keys()].map(k=>get(PREFIX+k));
  if (String(ready)==="1" && prizeIds.length) commands.push(["HMGET",prizes.TOTALS,...prizeIds.map(id=>"issued:"+id)]);
  const results = commands.length ? await run(pipeline,commands) : [];
  const issued = results[keys.size];
  if (results.some(r=>!Array.isArray(r)) || (issued && issued.length!==prizeIds.length)) throw Error("Incomplete CRM activity response");
  const amounts = new Map(prizeIds.map((id,i)=>[id,Number(issued?.[i] ?? 0)]));
  const byDay = new Map([...keys.keys()].map((k,i)=>[k,results[i]]));
  const missing = [];
  rows.forEach((row,i)=>{
    const s = values[i], error = parse(errors[i]);
    row.activityAt = s?.at || null;
    row.activityError = error?.id === row.pokerPlusUserId && error.at > (s?.at || 0) ? error.code : "";
    for (const days of periodsToRead) {
      const base = s && parse(byDay.get(day(now)-days+1)?.[i]);
      const valid = base && base.id===s.id && now>=s.at && now-s.at<=26*3600000;
      row["xp"+days] = valid ? earned(s.total,base.start) : null;
      if (valid && days===30 && row.xp30==null) row.activityError = "counters";
    }
    if (s && now >= s.at && now-s.at <= 26*3600000) {
      const periods = periodsToRead.filter(n => !byDay.get(day(now)-n+1)?.[i]);
      if (periods.length) missing.push({row,s,periods});
    }
    if (!includePrizes) return;
    const cents = [...new Set([row.accountId,telegram[i]])].reduce((n,id)=>n+(amounts.get(id)??0),0);
    row.raffleIssued = issued && amounts.has(row.accountId) && Number.isSafeInteger(cents) && cents>=0 ? cents/100 : null;
  });
  // Only fetch the missing boundary dates, never the entire profile history.
  if (missing.length) {
    const [unbound,...history] = await run(pipeline, [["HMGET","poker_app:pokerplus_unbound_at",...missing.map(m=>m.row.accountId)], ...missing.map(({row,s,periods}) =>
      ["HMGET", LEGACY+row.accountId, ...periods.map(n=>dateKey(day(now)-n+1))])]);
    missing.forEach(({row,s,periods},i) => periods.forEach((n,j) => {
      const start = legacyStart(history[i]?.[j],row,day(now)-n+1,s.at,unbound[i]);
      row["xp"+n] = earned(s.total,start);
      if (start && n===30 && row.xp30==null) row.activityError = "counters";
    }));
  }
}

// Initial import only. Later saves carry the compact window forward atomically.
async function importHistory(accountId, current, pipeline, now) {
  const {id,at}=current;
  const first=day(now)-29;
  const dates=Array.from({length:day(at)-first+1},(_,i)=>first+i);
  const pair="poker_app:pokerplus_first_pair:v1";
  const [bound,unbound,firstId,firstAccount,firstAt,history,...daily]=await run(pipeline,[
    ["HGET","poker_app:pokerplus_bound_at",accountId],
    ["HGET","poker_app:pokerplus_unbound_at",accountId],
    ["HGET",pair,"account:"+accountId], ["HGET",pair,"poker21:"+id.toLowerCase()],
    ["HGET","poker_app:pokerplus_first_bound_at",id.toLowerCase()],
    ["HMGET",LEGACY+accountId,...dates.map(dateKey)],
    ...dates.map(d=>["HMGET",PREFIX+d,accountId])
  ]);
  let linked=Number(bound);
  if (!linked && !Number(unbound) && firstId===id.toLowerCase() && firstAccount===accountId)
    linked=Number(firstAt);
  const row={pokerPlusUserId:id,linkedAt:linked>1 && linked<=at ? new Date(linked).toISOString():null};
  const points={};
  dates.forEach((d,i)=>{
    const base=parse(daily[i]?.[0]);
    const old=legacySample(history?.[i],row,d,at,unbound);
    const start=(base?.id===id && base.start) || old?.start;
    if (start) points[d]={start};
    else if (old) points[d]={start:old.total,from:old.at};
  });
  return points;
}

// A shorter window proves a minimum, never inactivity. CRM keeps exact periods.
function calculate(current,now) {
  const at=current?.at || null;
  let stale=!at || at>now || now-at>26*3600000;
  let xp30=null, days=null, partial=false;
  if (!stale) {
    for(let d=day(now)-29;d<=day(at);d++){
      const point=current.points[d];
      if (!point || point.from>=at) continue;
      xp30=earned(current.total,point.start);
      stale=xp30==null;
      if (!stale) {
        days=day(now)-d+1;
        partial=days<30 || !!point.from;
      }
      break;
    }
  }
  const active=stale || xp30==null ? null : xp30>=ACTIVE_XP ? true : partial ? null : false;
  return {at,xp30,days,partial,stale,target:ACTIVE_XP,active};
}

// Never overwrite a manual refresh or cron result which arrived during import.
const CACHE = `
if redis.call('HGET',KEYS[1],ARGV[1]) ~= ARGV[2] then return 0 end
redis.call('HSET',KEYS[1],ARGV[1],ARGV[3])
return 1`;

async function readActivity(accountId,pokerPlusUserId,pipeline,profile,now=Date.now()) {
  const id=String(pokerPlusUserId);
  const [[raw]]=await run(pipeline,[["HMGET",PREFIX+"latest",accountId]]);
  const latest=parse(raw);
  let current=latest?.id===id ? latest : null;
  if (!profile && !current) {
    const [stored]=await run(pipeline,[["HGET","poker_app:pokerplus_profiles",accountId]]);
    profile=parse(stored);
  }
  const at=profile?.syncedAt;
  const fresh=Number.isFinite(at) && at<=now && !profile.statsPending && !profile.reusedPokerStats &&
    String(profile.pokerPlusUserId)===id && sample(profile,at);
  if (fresh && (!current || at>current.at)) current={id,at,total:fresh.total};
  if (!current || !current.at || current.at>now || now-current.at>26*3600000)
    return calculate(current,now);
  if (current.cachedDay===day(now) && current.result?.target===ACTIVE_XP) return current.result;
  if (!current.imported) {
    const history=await importHistory(accountId,current,pipeline,now);
    current.points={...history,...current.points};
    current.imported=true;
  }
  if (fresh?.start && at===current.at) current.points[day(at)]={start:fresh.start};
  current.result=calculate(current,now);
  current.cachedDay=day(now);
  if (current===latest) {
    await run(pipeline,[["EVAL",CACHE,1,PREFIX+"latest",accountId,raw,JSON.stringify(current)]]);
  }
  return current.result;
}

module.exports = { ACTIVE_XP, readActivity, PREFIX, day, legacyStart, sample, counters, earned, saveCommand, enrich, run };
