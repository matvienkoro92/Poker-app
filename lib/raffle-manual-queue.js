'use strict';
const {randomUUID, createHash} = require('node:crypto');
const LAST = 'poker_app:raffle_last_manual_broadcast';
const STATUS = LAST + ':status';
const hash = text => createHash('sha256').update(text).digest('hex');
// Compare the exact snapshot before claiming a batch. A stale worker cannot
// overwrite a newer report or send a batch claimed by another invocation.
const SAVE = `
if (redis.call('GET',KEYS[1]) or '') ~= ARGV[1] then return 0 end
if KEYS[3] then
  if redis.call('EXISTS',KEYS[3]) == 1 then return 0 end
  redis.call('SET',KEYS[3],ARGV[4],'EX',86400)
end
redis.call('SET',KEYS[1],ARGV[2])
redis.call('SET',KEYS[2],ARGV[3])
return 1`;

function summary(job) {
  const {id,at,inProgress,sent,processed,total,retryBroadcast,unknown} = job;
  return {id,at,inProgress,sent,processed,total,retry:!!retryBroadcast,
    failuresTotal:job.failures.length,unknown:unknown.length};
}

function createQueue({pipeline,send,now=Date.now,sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))}) {
  async function run(command) {
    const rows = await pipeline([command], {throwOnError:true,context:'raffle.manual-queue'});
    if (!rows?.[0] || rows[0].error) throw Error('Broadcast storage unavailable');
    return rows[0].result;
  }
  async function status() {
    return JSON.parse(await run(['GET',STATUS]) || 'null');
  }
  async function save(before,job,idem) {
    const raw = JSON.stringify(job);
    const keys = [LAST, STATUS];
    if (idem) keys.push(idem);
    const ok = await run(['EVAL',SAVE,keys.length,...keys,before,raw,JSON.stringify(summary(job)),job.id]);
    return Number(ok) === 1 ? raw : null;
  }

  async function enqueue({ids,text,requestKey,retry,source}) {
    const before = await run(['GET',LAST]) || '';
    const last = JSON.parse(before || 'null');
    const idem = requestKey && 'poker_app:raffle_manual_bc_idem:' + hash(requestKey);
    const existing = idem && await run(['GET',idem]);
    if (existing && existing !== last?.id) throw Error('Этот запрос уже принят. Проверьте отчёт.');
    const duplicate = last?.id && !retry && last.fullHash === hash(text) && now()-last.fullAt < 600000;
    if (existing || duplicate || last?.id && last.inProgress) {
      return {...summary(last),replay:true,busy:last.inProgress && !duplicate && !existing};
    }
    if (retry && before !== source) throw Error('Отчёт изменился. Откройте его заново.');
    const pending = [...new Set(ids.map(String).filter(id=>/^[1-9]\d*$/.test(id)))];
    const job = {
      id:randomUUID(),at:new Date(now()).toISOString(),messageText:text,
      fullHash:retry ? last.fullHash : hash(text),fullAt:retry ? last.fullAt : now(),
      retryBroadcast:retry,pending,total:pending.length,processed:0,sent:0,
      inProgress:pending.length>0,failures:[],unknown:[],batch:[],resumeAt:0,
      successfulChatIds:retry ? last.successfulChatIds || [] : [],
      excluded:retry ? excluded(last) : []
    };
    if (!await save(before,job,idem)) throw Error('Рассылка уже меняется. Проверьте отчёт.');
    return summary(job);
  }

  async function drain(budget=35000) {
    const deadline = now()+budget;
    if (!(await status())?.inProgress) return;
    let raw = await run(['GET',LAST]);
    const job = JSON.parse(raw);
    if (!job?.id || !job.inProgress || job.resumeAt > now()) return;
    // Telegram has no idempotency key. A crash after dispatch cannot safely
    // be distinguished from a delivered message whose receipt was lost.
    if (job.batch.length) {
      job.unknown.push(...job.batch);
      job.processed += job.batch.length;
      job.batch = [];
    }
    while (now() < deadline) {
      job.batch = job.pending.splice(0,8);
      job.inProgress = job.batch.length > 0;
      job.resumeAt = now()+25000;
      raw = await save(raw,job);
      if (!raw || !job.inProgress) return;
      const started = now();
      const results = await Promise.all(job.batch.map(async id => {
        try { return await send(id,job.messageText); }
        catch { return {unknown:true}; }
      }));
      let pause = 0;
      results.forEach((result,index)=>{
        const id = job.batch[index];
        if (result.retryAfter) {
          pause = Math.max(pause,result.retryAfter);
          job.throttles ||= {};
          job.throttles[id] = (job.throttles[id] || 0) + 1;
          if (job.throttles[id] <= 5) {
            job.pending.push(id);
            return;
          }
        }
        job.processed++;
        if (result.ok) { job.sent++; job.successfulChatIds.push(id); }
        else if (result.unknown) job.unknown.push(id);
        else job.failures.push({chatId:id,hint:result.retryAfter ? 'Лимит Telegram' : result.hint || 'Ошибка Telegram'});
      });
      job.batch = [];
      job.inProgress = job.pending.length > 0;
      job.resumeAt = now()+pause*1000;
      raw = await save(raw,job);
      if (!raw || !job.inProgress || pause) return;
      await sleep(Math.max(0,450-(now()-started)));
    }
  }
  return {enqueue,drain,status};
}
function excluded(last) {
  return [...new Set([...(last.excluded || []), ...(last.unknown || []),
    ...(last.failures || []).filter(f=>f.hint==='user_blocked'||f.hint==='user_deactivated').map(f=>String(f.chatId))])];
}
module.exports = {createQueue,excluded,LAST};
