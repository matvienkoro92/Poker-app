'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {saveCommand,takeDue}=require('../lib/payment-notification-queue');
const makeRedis=require('./helpers/payment-redis.cjs');

test('imports only outstanding legacy receipts, reserves disjoint batches and recovers abandoned work',async()=>{
  const redis=makeRedis(),provider='mandarin';
  const payments=Array.from({length:12},(_,i)=>({providerId:provider,id:String(100+i),status:'confirmed'}));
  redis.strings.set('ledger',JSON.stringify({paymentFormPayments:[...payments,
    {...payments[0],id:'done',notifiedAt:10,incomeNotifiedAt:11},
    {...payments[0],id:'not-confirmed',status:'processing'},
    {...payments[0],id:'other',providerId:'prodamus'}]}));
  const [first,second]=await Promise.all([takeDue(redis,'ledger',provider,100),takeDue(redis,'ledger',provider,100)]);
  assert.equal(new Set([...first,...second]).size,10);
  const last=await takeDue(redis,'ledger',provider,100);
  assert.deepEqual([...first,...second,...last].sort(),payments.map(p=>p.id));
  assert.deepEqual(await takeDue(redis,'ledger',provider,60099),[]);
  assert.deepEqual(await takeDue(redis,'ledger',provider,60100),first);
});

test('ledger conflicts never enqueue a phantom payment or remove a pending notification',async()=>{
  const redis=makeRedis(),p={id:'22',providerId:'robokassa',status:'confirmed'};
  const state={paymentFormPayments:[p]},save=(raw,receipt)=>redis.pipeline([saveCommand('ledger',raw,{paymentFormPayments:[receipt]},receipt)]);
  assert.equal((await save('stale',p))[0].result,0);
  assert.deepEqual(await takeDue(redis,'ledger',p.providerId,1),[]);
  assert.equal((await save('',p))[0].result,1);
  assert.equal((await save('stale',{...p,notifiedAt:1}))[0].result,0);
  assert.deepEqual(await takeDue(redis,'ledger',p.providerId,1),['22']);
  assert.equal((await save(JSON.stringify(state),{...p,notifiedAt:1}))[0].result,1);
  assert.deepEqual(await takeDue(redis,'ledger',p.providerId,70000),[]);
});

test('Robokassa imports older receipts even with a stale index and skips the journal on idle ticks',async()=>{
  const redis=makeRedis();
  redis.strings.set('poker21:robokassa:notification-queue:v1:initialized','1');
  const raw=JSON.stringify({paymentFormPayments:[
    {providerId:'robokassa',id:42,status:'confirmed',notifiedAt:1,incomeNotificationPending:true},
    {providerId:'robokassa',id:'done',status:'confirmed',notifiedAt:1}
  ]});
  redis.strings.set('ledger',raw);
  assert.deepEqual(await takeDue(redis,'ledger','robokassa',100),['42']);
  redis.strings.set('ledger','invalid if read again');
  assert.deepEqual(await takeDue(redis,'ledger','robokassa',101),[]);
  const {clearStale}=require('../lib/payment-notification-queue');
  await clearStale(redis,'ledger',raw,'robokassa','42');
  assert.deepEqual(await takeDue(redis,'ledger','robokassa',70000),['42']);
  await clearStale(redis,'ledger','invalid if read again','robokassa','42');
  assert.deepEqual(await takeDue(redis,'ledger','robokassa',200000),[]);
});
