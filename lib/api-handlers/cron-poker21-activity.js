"use strict";
const {pipeline} = require("../redis");
const poker = require("../pokerplus");
const {PREFIX,day,run} = require("../poker21-activity");

// Freeze each day's roster so a new binding cannot shift later batches.
// One five-minute slot per batch, with a lock against repeated cron delivery.
const BATCH = `
local raw=redis.call('GET',KEYS[2])
local ids
if raw then ids=cjson.decode(raw) else
  ids=redis.call('HKEYS',KEYS[1])
  table.sort(ids)
  redis.call('SET',KEYS[2],cjson.encode(ids),'EX',90000)
end
local slot=tonumber(ARGV[1])
local batch={}
local function append(s)
 for i=math.floor(#ids*s/288)+1,math.floor(#ids*(s+1)/288) do
  local id=redis.call('HGET',KEYS[1],ids[i])
  if id then table.insert(batch,ids[i]);table.insert(batch,id) end
 end
end
append(slot)
-- Recover at most one earlier five-minute interval without scanning all profiles.
local gap=redis.call('BITPOS',KEYS[3],0)
if gap>=0 and gap<slot then
 for i=math.floor(#ids*gap/288)+1,math.floor(#ids*(gap+1)/288) do
  local id=redis.call('HGET',KEYS[1],ids[i])
  local function recent(key)
   local raw=redis.call('HGET',key,ids[i])
   if not raw then return false end
   local entry=cjson.decode(raw)
   return entry.id==id and entry.at>=tonumber(ARGV[2])
  end
  if id and not recent(KEYS[4]) and not recent(KEYS[5]) then
   table.insert(batch,ids[i]);table.insert(batch,id)
  end
 end
else gap=-1 end
return {gap,batch}`;

const COMPLETE = `
redis.call('SETBIT',KEYS[1],ARGV[1],1)
if tonumber(ARGV[2])>=0 then redis.call('SETBIT',KEYS[1],ARGV[2],1) end
return redis.call('EXPIRE',KEYS[1],90000)`;

async function collect(redis, source, now=Date.now()) {
  const date=day(now), slot=Math.floor((now+10800000)%86400000/300000);
  const [locked] = await run(redis,[["SET",PREFIX+"slot:"+date+":"+slot,"1","NX","EX",600]]);
  if (!locked) return {duplicate:true};
  const completed=PREFIX+"completed:"+date;
  const [[gap,batch]]=await run(redis,[["EVAL",BATCH,5,source.BIND_HASH_KEY,PREFIX+"roster:"+date,
    completed,PREFIX+"latest",PREFIX+"error",slot,date*86400000-10800000]]);
  const result=await processBatch(redis,source,batch);
  if (!result.interrupted) await run(redis,[["EVAL",COMPLETE,1,completed,slot,gap]]);
  return result;
}

async function processBatch(redis,source,batch,failures) {
  const counts={updated:0,missing:0,failed:0,skipped:0};
  async function update(account,id) {
    try {
      const timing={};
      const result=await require("../poker21-background").syncAccount(redis,source,account,id,Date.now(),true,timing,failures?.get(account));
      counts[result]++;
      if (result==="updated" && ["alternate","keyOnly"].includes(timing.lookup)) {
        counts[timing.lookup]=(counts[timing.lookup]||0)+1;
      }
    } catch { counts.failed++; counts.interrupted=true; }
  }
  for(let i=0;i<batch.length;i+=4) {
    const work=[update(batch[i],batch[i+1])];
    if(i+2<batch.length) work.push(update(batch[i+2],batch[i+3]));
    await Promise.all(work);
  }
  return counts;
}

// Retry only an observed failure. Never accept a player ID from the caller.
async function retryFailures(redis,source,rows) {
  const accounts=rows.map(row=>row.account);
  const [errors,latest]=await run(redis,["error","latest"].map(key=>["HMGET",PREFIX+key,...accounts]));
  const batch=[];
  rows.forEach(({account,at},i)=>{
    const error=JSON.parse(errors[i] || "null");
    const saved=JSON.parse(latest[i] || "null");
    if(error?.at===at && error.id && !(saved?.id===error.id && saved.at>=at)) {
      batch.push(account,error.id);
    }
  });
  const result=await processBatch(redis,source,batch,new Map(rows.map(row=>[row.account,row.at])));
  result.skipped+=rows.length-batch.length/2;
  return result;
}

module.exports=async function(req,res) {
  if(req.method!=="GET" && req.method!=="POST") return res.status(405).json({ok:false});
  if(!process.env.CRON_SECRET || req.headers?.authorization!=="Bearer "+process.env.CRON_SECRET) return res.status(403).json({ok:false});
  if(!poker.hasPokerPlusConfig()) return res.status(503).json({ok:false});
  try {
    if(req.method==="POST") {
      const rows=req.body?.retry;
      if(!Array.isArray(rows) || !rows.length || rows.length>6 ||
        !rows.every(row=>typeof row?.account==="string" && row.account.length>0 &&
          row.account.length<=128 && Number.isSafeInteger(row.at) && row.at>0)) {
        return res.status(400).json({ok:false});
      }
      return res.status(200).json({ok:true,...await retryFailures(pipeline,poker,rows)});
    }
    return res.status(200).json({ok:true,...await collect(pipeline,poker)});
  }
  catch {return res.status(503).json({ok:false});}
};
module.exports.collect=collect;
module.exports.retryFailures=retryFailures;
