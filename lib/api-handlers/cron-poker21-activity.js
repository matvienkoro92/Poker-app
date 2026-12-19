"use strict";
const {pipeline} = require("../redis");
const poker = require("../pokerplus");
const {PREFIX,day,saveCommand,run} = require("../poker21-activity");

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
for i=math.floor(#ids*slot/288)+1,math.floor(#ids*(slot+1)/288) do
  local id=redis.call('HGET',KEYS[1],ids[i])
  if id then table.insert(batch,ids[i]);table.insert(batch,id) end
end
return batch`;

async function collect(redis, source, now=Date.now()) {
  const date=day(now), slot=Math.floor((now+10800000)%86400000/300000);
  const [locked] = await run(redis,[["SET",PREFIX+"slot:"+date+":"+slot,"1","NX","EX",600]]);
  if (!locked) return {duplicate:true};
  const [batch]=await run(redis,[["EVAL",BATCH,2,source.BIND_HASH_KEY,PREFIX+"roster:"+date,slot]]);
  const counts={updated:0,missing:0,failed:0,skipped:0};
  async function update(account,id) {
    const at=Date.now();
    let code="failed";
    try {
      const profile=await source.fetchActivityProfile(account,id);
      if (!profile) code="missing";
      else {
        const cmd=saveCommand(source.BIND_HASH_KEY,account,profile,at);
        if (cmd) {
          const [written]=await run(redis,[cmd]);
          counts[written ? "updated" : "skipped"]++;
          return;
        }
      }
    } catch { /* Never log upstream responses or credentials. */ }
    counts[code]++;
    await run(redis,[["HSET",PREFIX+"error",account,JSON.stringify({id,at,code})]]);
  }
  for(let i=0;i<batch.length;i+=4) {
    const work=[update(batch[i],batch[i+1])];
    if(i+2<batch.length) work.push(update(batch[i+2],batch[i+3]));
    await Promise.all(work);
  }
  return counts;
}

module.exports=async function(req,res) {
  if(req.method!=="GET") return res.status(405).json({ok:false});
  if(!process.env.CRON_SECRET || req.headers?.authorization!=="Bearer "+process.env.CRON_SECRET) return res.status(403).json({ok:false});
  if(!poker.hasPokerPlusConfig()) return res.status(503).json({ok:false});
  try {return res.status(200).json({ok:true,...await collect(pipeline,poker)});}
  catch {return res.status(503).json({ok:false});}
};
module.exports.collect=collect;
