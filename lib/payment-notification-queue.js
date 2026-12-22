'use strict';
const ledgerVersion = require('./deposit-ledger-version');

// Update the retry index in the same compare-and-set as the ledger receipt.
const save = `
if (redis.call('GET',KEYS[1]) or '') ~= ARGV[1] then return 0 end
if ARGV[4]=='pending' then redis.call('ZADD',KEYS[2],'NX',0,ARGV[3])
else redis.call('ZREM',KEYS[2],ARGV[3]) end
${ledgerVersion.writeLedger}; return 1`;

const take = `
if redis.call('EXISTS',KEYS[3])==0 then
  local raw=redis.call('GET',KEYS[1])
  local ledger=raw and cjson.decode(raw) or {}
  local function missing(v) return not v or v==cjson.null or v==0 or v=='' end
  for _,p in ipairs(ledger.paymentFormPayments or {}) do
    if p.providerId==ARGV[1] and p.status=='confirmed' and
      (missing(p.notifiedAt) or p.incomeNotificationPending==true or (p.providerId=='mandarin' and missing(p.incomeNotifiedAt)) or (p.providerId=='cashera' and (missing(p.incomeNotifiedAt) or missing(p.dialogNotifiedAt)))) then
      local id=type(p.id)=='number' and string.format('%.0f',p.id) or tostring(p.id)
      redis.call('ZADD',KEYS[2],'NX',0,id)
    end
  end
  redis.call('SET',KEYS[3],'1')
end
local ids=redis.call('ZRANGEBYSCORE',KEYS[2],'-inf',ARGV[2],'LIMIT',0,5)
for _,id in ipairs(ids) do redis.call('ZADD',KEYS[2],ARGV[3],id) end
return ids`;

function key(provider) {
  // Robokassa's former full-journal worker could leave an older retry index stale.
  return 'poker21:'+provider+':notification-queue:'+(provider === 'robokassa' ? 'v2' : 'v1');
}

async function clearStale(redis, ledger, raw, provider, id) {
  const script = "if (redis.call('GET',KEYS[1]) or '') == ARGV[1] then return redis.call('ZREM',KEYS[2],ARGV[2]) end; return 0";
  await redis.pipeline([['EVAL',script,2,ledger,key(provider),raw,id]],{throwOnError:true});
}
function saveCommand(ledger, raw, state, payment) {
  const pending = payment.status === 'confirmed' && (!payment.notifiedAt || payment.incomeNotificationPending ||
    payment.providerId === 'mandarin' && !payment.incomeNotifiedAt ||
    payment.providerId === 'cashera' && (!payment.incomeNotifiedAt || !payment.dialogNotifiedAt));
  const cmd=['EVAL',save,2,ledger,key(payment.providerId),raw,JSON.stringify(state),payment.id,pending?'pending':'done'];
  if(raw?.length>=65536 && ledger===ledgerVersion.ledgerKey){
    cmd[1]=save.replace("(redis.call('GET',KEYS[1]) or '')", "redis.sha1hex(redis.call('GET',KEYS[1]) or '')");
    return ledgerVersion.prepare(cmd,raw);
  }
  return cmd;
}
async function takeDue(redis, ledger, provider, now = Date.now()) {
  const queue = key(provider);
  const [row] = await redis.pipeline([['EVAL',take,3,ledger,queue,queue+':initialized',provider,now,now+60000]],{throwOnError:true});
  return row.result;
}
// A Telegram success is already final. Retry only the idempotent Redis acknowledgement.
async function acknowledge(write) {
  try { return await write(); }
  catch { return write(); }
}
module.exports = {saveCommand,takeDue,acknowledge,clearStale};
