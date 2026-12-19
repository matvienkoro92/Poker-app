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
if prev and cjson.decode(prev).at >= tonumber(ARGV[3]) then return 0 end
redis.call('HSET',KEYS[2],ARGV[1],ARGV[4])
if ARGV[5] ~= '' then
  redis.call('HSET',KEYS[3],ARGV[1],ARGV[5])
  redis.call('EXPIRE',KEYS[3],2851200)
end
redis.call('HDEL',KEYS[4],ARGV[1])
return 1`;

function saveCommand(bindKey, account, profile, at) {
  const s = sample(profile, at);
  if (!s || !profile.pokerPlusUserId) return null;
  const id = String(profile.pokerPlusUserId);
  return ["EVAL",SAVE,4,bindKey,PREFIX+"latest",PREFIX+day(at),PREFIX+"error",account,id,at,
    JSON.stringify({id,at,total:s.total}),s.start ? JSON.stringify({id,start:s.start}) : ""];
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

function legacyStart(raw, row, d, at, unbound) {
  const snap = parse(raw);
  if (!snap || snap.date !== dateKey(d) || !Number.isFinite(snap.capturedAt) ||
      day(snap.capturedAt) !== d || snap.capturedAt > at) return null;
  // Old snapshots were keyed by app account only. Never cross a rebind.
  const linked = Date.parse(row.linkedAt);
  if (snap.pokerPlusUserId ? String(snap.pokerPlusUserId) !== row.pokerPlusUserId :
      !Number.isFinite(linked) || snap.capturedAt < linked || snap.capturedAt <= Number(unbound || 0)) return null;
  return sample(snap, snap.capturedAt)?.start || null;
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
      for (const days of periodsToRead) keys.add(day(s.at)-days+1);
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
      const base = s && parse(byDay.get(day(s.at)-days+1)?.[i]);
      const valid = base && base.id===s.id && now>=s.at && now-s.at<=26*3600000;
      row["xp"+days] = valid ? earned(s.total,base.start) : null;
      if (valid && days===30 && row.xp30==null) row.activityError = "counters";
    }
    if (s && now >= s.at && now-s.at <= 26*3600000) {
      const periods = periodsToRead.filter(n => !byDay.get(day(s.at)-n+1)?.[i]);
      if (periods.length) missing.push({row,s,periods});
    }
    if (!includePrizes) { row.activityTotal = s?.total; return; }
    const cents = [...new Set([row.accountId,telegram[i]])].reduce((n,id)=>n+(amounts.get(id)??0),0);
    row.raffleIssued = issued && amounts.has(row.accountId) && Number.isSafeInteger(cents) && cents>=0 ? cents/100 : null;
  });
  // Only fetch the missing boundary dates, never the entire profile history.
  if (missing.length) {
    const [unbound,...history] = await run(pipeline, [["HMGET","poker_app:pokerplus_unbound_at",...missing.map(m=>m.row.accountId)], ...missing.map(({row,s,periods}) =>
      ["HMGET", LEGACY+row.accountId, ...periods.map(n=>dateKey(day(s.at)-n+1))])]);
    missing.forEach(({row,s,periods},i) => periods.forEach((n,j) => {
      const start = legacyStart(history[i]?.[j],row,day(s.at)-n+1,s.at,unbound[i]);
      row["xp"+n] = earned(s.total,start);
      if (start && n===30 && row.xp30==null) row.activityError = "counters";
    }));
  }
}

// A shorter window proves a minimum, never inactivity. Keep CRM periods exact.
async function activityResult(row,total,at,xp30,stale,pipeline,unbound,currentStart) {
  let days = xp30 == null ? null : 30;
  if (!stale && xp30 == null) {
    const dates = Array.from({length:29},(_,i)=>day(at)-28+i);
    const [history,...daily] = await run(pipeline,[
      ["HMGET",LEGACY+row.accountId,...dates.map(dateKey)],
      ...dates.map(d=>["HGET",PREFIX+d,row.accountId])
    ]);
    for (const [i,d] of dates.entries()) {
      const base = parse(daily[i]);
      const start = (base?.id === row.pokerPlusUserId && base.start) ||
        legacyStart(history?.[i],row,d,at,unbound) || (d===day(at) && currentStart);
      if (!start) continue;
      xp30 = earned(total,start);
      stale = xp30 == null;
      if (!stale) days = day(at)-d+1;
      break;
    }
  }
  const partial = days != null && days < 30;
  const active = stale || xp30 == null ? null : xp30 >= ACTIVE_XP ? true : partial ? null : false;
  return {at,xp30,days,partial,stale,target:ACTIVE_XP,active};
}

async function readActivity(accountId, pokerPlusUserId, pipeline, profile, now=Date.now()) {
  // With a current profile the exact Moscow boundary is known before the first read.
  const at = profile?.syncedAt;
  const id = String(pokerPlusUserId);
  const current = at <= now && now-at <= 26*3600000 && !profile?.statsPending &&
    !profile?.reusedPokerStats && String(profile?.pokerPlusUserId) === id && sample(profile,at);
  if (current) {
    const d = day(at)-29;
    const [latestRaw,baseRaw,legacy,linked,unbound] = await run(pipeline,[
      ["HGET",PREFIX+"latest",accountId], ["HGET",PREFIX+d,accountId],
      ["HGET",LEGACY+accountId,dateKey(d)], ["HGET","poker_app:pokerplus_bound_at",accountId],
      ["HGET","poker_app:pokerplus_unbound_at",accountId]
    ]);
    const latest = parse(latestRaw);
    // A concurrent cron update may have crossed midnight. Use the normal path then.
    if (!latest || latest.at < at || (latest.id===id && latest.at===at)) {
      const row = {accountId,pokerPlusUserId:id,linkedAt:Number(linked)>0?new Date(Number(linked)).toISOString():null};
      const base = parse(baseRaw);
      const start = baseRaw ? (base?.id===id ? base.start : null) : legacyStart(legacy,row,d,at,unbound);
      const total = latest?.at===at ? latest.total : current.total;
      const xp30 = earned(total,start);
      return activityResult(row,total,at,xp30,!!start && xp30==null,pipeline,unbound,current.start);
    }
  }
  const [bound,unbound,stored] = await run(pipeline, [
    ["HGET","poker_app:pokerplus_bound_at",accountId],
    ["HGET","poker_app:pokerplus_unbound_at",accountId],
    ...(profile ? [] : [["HGET","poker_app:pokerplus_profiles",accountId]])
  ]);
  const row = {accountId,pokerPlusUserId:String(pokerPlusUserId),
    linkedAt: Number(bound)>0 ? new Date(Number(bound)).toISOString() : null};
  await enrich([row],pipeline,now,{[accountId]:profile || stored},false);
  const stale = row.activityError === "counters" || !row.activityAt || row.activityAt > now || now-row.activityAt > 26*3600000;
  const cached = profile || parse(stored);
  const start = cached?.syncedAt === row.activityAt && String(cached.pokerPlusUserId) === id &&
    !cached.statsPending && !cached.reusedPokerStats && sample(cached,row.activityAt)?.start;
  return activityResult(row,row.activityTotal,row.activityAt,row.xp30,stale,pipeline,unbound,start);
}

module.exports = { ACTIVE_XP, readActivity, PREFIX, day, legacyStart, sample, earned, saveCommand, enrich, run };
