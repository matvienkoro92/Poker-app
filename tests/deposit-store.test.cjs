'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const store=require('../lib/deposit-store'),v=require('../lib/deposit-ledger-version');
const {issuePaymentLink}=require('../lib/deposit-link-routing');
const make=require('./helpers/payment-redis.cjs');
const base=()=>({revision:99,entries:[],requests:[],channelOperations:[],paymentFormPayments:[],paymentLinkRouting:{},paymentLinkIssues:[],extra:'🌳я'});
const id=i=>'deposit_request_0000'+i;
function fixture(state){
  const r=make(),raw=JSON.stringify(state),version=v.versionOf(raw);
  for(const [k,value] of [[v.ledgerKey,raw],[v.versionKey,version],[store.active,'g'],['g:version',version],['g:meta',JSON.stringify(store.metadata(state))]])r.strings.set(k,value);
  return r;
}
test('byte ranges preserve Unicode, arrays, appended keys, removals and changed fingerprints',()=>{
  const state=base();
  for(let i=0;i<50;i++)state.requests.push({id:id(i),actor:'ёж🎉',fingerprint:String(i)});
  for(const mutate of [s=>s.requests.unshift({id:'первый'}),s=>s.requests.splice(3,4),s=>s.requests.push({id:'новый'}),s=>s.requests.reverse(),s=>s.requests=[],s=>s.extra2={a:[]} ]){
    const raw=JSON.stringify(state),next=JSON.parse(raw);mutate(next);
    assert.equal(store.apply(raw,store.diff(state,next,raw,JSON.stringify(next))),JSON.stringify(next));
  }
});
test('rolling window, day cutoff, retry and version conflict preserve exact legacy output',async()=>{
  const s=base(),now=Date.now();
  for(let i=0;i<205;i++){
    const m=store.metadata(s,now),raw=JSON.stringify(s);
    issuePaymentLink(s,{amount:100000,requestId:id(i)},'актёр',now);
    const p=store.linkPatch(m,s.paymentLinkIssues.at(-1),s);
    assert.equal(store.apply(raw,p.patch),JSON.stringify(s));
    assert.deepEqual(JSON.parse(p.meta),store.metadata(s,now));
  }
  const r=fixture(s),body={amount:200000,requestId:id(250)};
  const link=await store.issue(r,body,'актёр');
  const current=r.strings.get(v.ledgerKey),saved=JSON.parse(current);
  issuePaymentLink(s,body,'актёр',saved.paymentLinkIssues.at(-1).createdAt);
  assert.equal(current,JSON.stringify(s));
  assert.deepEqual(await store.issue(r,body,'актёр'),link);
  assert.equal((await r.pipeline(r.calls[1].commands))[0].result,0);
  assert.equal(r.strings.get(v.ledgerKey),current);
  r.strings.set('g:meta',JSON.stringify(store.metadata(saved,now-86400000)));
  assert.equal(await store.issue(r,{...body,requestId:id(251)},'актёр'),null);
});
test('atomic write, pending receipts, stale snapshot rejection and cache replay',async()=>{
  const s=base(),r=fixture(s),raw=JSON.stringify(s);
  await store.readCached(r.pipeline,{});
  s.revision++;s.paymentFormPayments.push({id:'rr',providerId:'prodamus',status:'confirmed',amount:110000,confirmedAt:Date.now()});
  const next=JSON.stringify(s),cmd=store.compact(v.saveCommand(v.ledgerKey,raw,next),raw);
  assert.equal((await r.pipeline([cmd]))[0].result,1);
  assert.equal((await r.pipeline([cmd]))[0].result,0);
  assert.equal((await store.readPending(r,'')).pendingProdamusPayments.length,1);
  assert.equal((await store.readCached(r.pipeline,{}))[0].result,next);
  assert.equal(r.calls.at(-1).commands[0][0],'EVAL');
  assert.equal(r.strings.get('g:version'),v.versionOf(next));
  assert.equal(r.hashes.get('g:rows').get('paymentFormPayments:prodamus:rr'),JSON.stringify(s.paymentFormPayments[0]));
});
test('large journals update notification queue once and preserve all existing requests',async()=>{
  const s=base(),payment={providerId:'cashera',id:'abc',status:'confirmed',amount:110000,confirmedAt:Date.now()};
  s.requests.push({id:id(2),fingerprint:'я'.repeat(70000)});
  const r=fixture(s),raw=JSON.stringify(s);
  s.paymentFormPayments.push(payment);s.revision++;
  const cmd=require('../lib/payment-notification-queue').saveCommand(v.ledgerKey,raw,s,payment);
  assert.ok(Buffer.byteLength(JSON.stringify(cmd))<10000);
  assert.deepEqual((await r.pipeline([cmd,cmd])).map(row=>row.result),[1,0]);
  assert.equal(r.strings.get(v.ledgerKey),JSON.stringify(s));
  assert.equal(r.scores.get(cmd[4]).size,1);
});
test('date index separates deposit creation, payout, return and cancellation',()=>{
  const s={entries:[{id:'one',createdAt:100,total:700,payments:[{id:'pay',amount:300,createdAt:110},{id:'void',amount:200,createdAt:120,voidedAt:130}],returns:[{id:'return',amount:400,createdAt:140}]}]};
  assert.deepEqual([...store.records(s).values()].map(r=>r[1]),[100,110,120,140]);
  assert.deepEqual(store.metadata(s).totals,{total:700,paid:300,returned:400,remaining:0});
});
