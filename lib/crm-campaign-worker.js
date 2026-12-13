"use strict";
const QUEUE = "poker_app:crm_campaign_due";
// Commit the cursor and the wake-up together, including pause and completion.
const SAVE = `-- crm_schedule_v1
if ARGV[1]=='new' and redis.call('EXISTS',KEYS[1])==1 then return 0 end
redis.call('SET',KEYS[1],ARGV[2],'EX',7200)
redis.call('SET',KEYS[2],ARGV[3],'EX',7200)
if ARGV[4]=='' then redis.call('ZREM',KEYS[3],ARGV[5])
else redis.call('ZADD',KEYS[3],ARGV[4],ARGV[5]) end
return 1`;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
function createWorker({pipeline, step, jobPrefix, progressPrefix, now = Date.now, wait = sleep}) {
  const request = async command => (await pipeline([command], {
    throwOnError:true, timeoutMs:5000, context:"crm.worker"
  }))[0].result;
  async function save(id, job, progress, initial = false) {
    Object.assign(progress, {serverManaged:true, progressId:id, updatedAt:new Date(now()).toISOString()});
    const active = ["queued","sending","throttled"].includes(progress.status);
    const due = Math.max(now() + (progress.status === "sending" && !progress.resumedAt ? 1200 : 0), Date.parse(progress.cooldownUntil) || 0);
    job.nextBatchAt = due;
    return Number(await request(["EVAL",SAVE,"3",jobPrefix+id,progressPrefix+id,QUEUE,
      initial ? "new" : "update",JSON.stringify(job),JSON.stringify(progress),active ? String(due) : "",id])) === 1;
  }
  async function drain(budget = 35000) {
    const end = now()+budget;
    while (now()<end) {
      const ids = await request(["ZRANGEBYSCORE",QUEUE,"-inf",String(now()),"LIMIT","0","8"]);
      let advanced = false;
      for (const id of ids) {
        if (now()>=end) break;
        try {
          const result = await step(id);
          if (result.status===404) await request(["ZREM",QUEUE,id]);
          if (result.status!==200) continue;
          advanced = true;
          if (!result.json.jobDone && !result.json.jobPaused) await wait(1250);
        } catch (error) {
          console.error("CRM batch interrupted", error.code || "worker_error");
        }
      }
      if (!advanced) break;
    }
  }
  function start() {
    const task = drain(22000).catch(error => console.error("CRM worker interrupted",error.code || "worker_error"));
    require("@vercel/functions").waitUntil(task);
  }
  return {save,drain,start};
}
module.exports = {createWorker};
