"use strict";

const { PREFIX, run, sample, saveCommand, day } = require("./poker21-activity");

// One short reservation shared by devices and cron. Manual refresh bypasses it.
const RESERVE = `
if redis.call('HGET',KEYS[1],ARGV[1]) ~= ARGV[2] then return 0 end
local latest=redis.call('HGET',KEYS[2],ARGV[1])
local synced=tonumber(redis.call('HGET',KEYS[3],ARGV[1]) or '0')
if latest and synced>=tonumber(ARGV[3]) then
 local item=cjson.decode(latest)
 if item.id==ARGV[2] and item.at>=tonumber(ARGV[3]) then return math.min(synced,item.at) end
end
if not redis.call('SET',KEYS[4],'1','NX','EX',300) then return 0 end
return {redis.call('HGET',KEYS[5],ARGV[1]) or ''}`;

async function syncAccount(redis, source, account, id, at = Date.now(), daily = false, timing = {}, failedAt = 0) {
  id = String(id);
  const since = failedAt || (daily ? day(at)*86400000-10800000 : at-86400000);
  const [reserved] = await run(redis,[
    ["EVAL",RESERVE,5,source.BIND_HASH_KEY,PREFIX+"latest",source.PROFILE_SYNC_AT_HASH_KEY,
      PREFIX+"refresh:"+account+":"+id+":"+day(at),source.PROFILE_HASH_KEY,account,id,since]
  ]);
  if (typeof reserved==="number" && reserved>1) {
    timing.nextCheckAt=reserved+86400000;
    return "skipped";
  }
  if (!reserved) return "skipped";
  const [raw]=reserved;
  let code="failed";
  try {
    const fresh=await source.fetchActivityProfile(account,id,timing);
    if (!fresh) code="missing";
    else if (String(fresh.pokerPlusUserId)!==id) code="identity_mismatch";
    else if (fresh.statsPending || fresh.reusedPokerStats) code="pending";
    else if (!sample(fresh,at)) code="counters";
    else {
      code="storage";
      const old=JSON.parse(raw || "null");
      // Refresh only Poker21 counters. Keep the saved identity, private metadata
      // and the separate game XP balance intact.
      const profile=old && String(old.pokerPlusUserId)===id ? {...old} : {...fresh};
      Object.assign(profile,{syncedAt:at,totalCounter:fresh.totalCounter,todayCounter:fresh.todayCounter,weekCounter:fresh.weekCounter});
      delete profile.statsPending;
      delete profile.reusedPokerStats;
      delete profile.syncRequestId;
      delete profile.statsSnapshots;
      const cmd=saveCommand(source.BIND_HASH_KEY,account,profile,at,{source,raw});
      const [written]=await run(redis,[cmd]);
      if (written) timing.nextCheckAt=at+86400000;
      return written ? "updated" : "skipped";
    }
  } catch (err) {
    // Persist only fixed categories, never API payloads or exception text.
    if (["key_unavailable","rate_limited","timeout","service_auth","binding_rejected",
      "player_not_found","parameters","upstream","identity_mismatch","missing_id"].includes(err?.activityCode)) {
      code=err.activityCode;
    }
  }
  await run(redis,[["HSET",PREFIX+"error",account,JSON.stringify({id,at,code})]]);
  return code==="missing" ? "missing" : "failed";
}

module.exports={syncAccount};
