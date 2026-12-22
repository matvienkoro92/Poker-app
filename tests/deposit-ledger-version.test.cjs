'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const version = require('../lib/deposit-ledger-version');
const {view} = require('../lib/admin-deposits');
const makeRedis = require('./helpers/payment-redis.cjs');

test('existing ledger, concurrent payment write and timed release share the conditional poll', async () => {
  const redis = makeRedis();
  const deadline = Date.now()+60000;
  const state = {revision:1, entries:[{id:'one',total:1000,payments:[],
    reservations:[{amount:100,poker21ExpiresAt:deadline}]}]};
  const raw = JSON.stringify(state);
  redis.strings.set(version.ledgerKey,raw);
  const poll = async known => (await redis.pipeline([['EVAL',version.poll,2,version.ledgerKey,version.versionKey,known]]))[0].result;
  const initial = version.versionOf(raw);
  assert.deepEqual(await poll(initial),[initial]);
  state.paymentFormPayments=[{id:'42',providerId:'prodamus',status:'confirmed',amount:10000,confirmedAt:Date.now()}];
  const next=JSON.stringify(state);
  const write=async previous=>(await redis.pipeline([version.saveCommand(version.ledgerKey,previous,next)]))[0].result;
  assert.equal(await write(raw),1);
  assert.equal(await write(raw),0);
  const [updated,changed]=await poll(initial);
  assert.equal(updated,version.versionOf(next));
  assert.equal(view(JSON.parse(changed)).pendingProdamusPayments[0].id,'42');
  assert.equal(view(JSON.parse(changed)).totals.reserved,100);
  assert.deepEqual(await poll(updated),[updated]);
  const originalNow=Date.now;
  try {
    Date.now=()=>deadline;
    const [same,forced]=await poll('');
    assert.equal(same,updated);
    const fresh=view(JSON.parse(forced));
    assert.equal(fresh.totals.reserved,0);
    assert.equal(fresh.totals.available,1000);
  } finally {Date.now=originalNow;}
});

test('large ledger sends only one snapshot and hashes the previous UTF-8 bytes',()=>{
  const raw=JSON.stringify({name:'Игрок',data:'x'.repeat(5300000)});
  const cmd=version.saveCommand(version.ledgerKey,raw,raw);
  assert.equal(cmd[4],version.versionOf(raw));
  assert.ok(Buffer.byteLength(JSON.stringify([cmd]))<5400000);
});
