const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {createRequire} = require('node:module');
const file = require.resolve('../lib/api-handlers/cron-bonus-balances-report');
const localRequire = createRequire(file);

test('weekly report reads 5001 ledger entries and suppresses delivery on a failed chunk', async () => {
  const sizes = [];
  let fail = false, delivered = 0;
  const redis = {
    ...localRequire('../redis'), isConfigured: () => true,
    async pipeline(cmds, opts) {
      switch (opts.context) {
      case 'bonus-balances-weekly.base': return cmds.map(() => ({result:null}));
      case 'bonus-balances-weekly.ledger.ids':
        if (cmds[0][0] === 'LLEN') return [{result:5001}];
        assert.equal(cmds[0][0], 'LRANGE');
        const start = Number(cmds[0][2]), end = Number(cmds[0][3]);
        assert.ok(start < 0 && end < 0 && end - start < 500);
        return [{result:Array.from({length:end-start+1},(_,n)=>String(5001+start+n))}];
      case 'bonus-balances-weekly.ledger.entries':
        sizes.push(cmds.length);
        if (fail && cmds.length === 1) throw Error('unavailable');
        return cmds.map(([,id]) => ({result:JSON.stringify({id,createdAt:new Date(Date.now()-60000).toISOString(),amount:1,direction:'credit'})}));
      default: return [{result:'OK'}];
      }
    },
  };
  const mod = {exports:{}};
  vm.runInNewContext(fs.readFileSync(file,'utf8'), {module:mod, process:{env:{CRON_SECRET:'test',TELEGRAM_BOT_TOKEN:'test'}},
    require(name) {
      if (name === '../redis') return redis;
      if (name === '../telegram-bot-send') return {resolveTelegramOpenButtonUrl:()=>'',sendTelegramMessage:async()=>{delivered++; return {ok:true};}};
      return localRequire(name);
    }});
  const res = {setHeader(){},status(code){this.code=code;return this;},json(data){this.data=data;}};
  const req = {method:'GET',headers:{authorization:'Bearer test'}};
  await mod.exports(req,res);
  assert.equal(res.code,200);
  assert.equal(res.data.credited,5001);
  assert.deepEqual(sizes,[...Array(10).fill(500),1]);
  const sent = delivered;
  fail = true;
  await mod.exports(req,res);
  assert.equal(res.code,500);
  assert.equal(sent,delivered);
});
