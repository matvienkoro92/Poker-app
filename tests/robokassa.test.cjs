'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{createHash}=require('node:crypto');
const {applyOperation,view}=require('../lib/admin-deposits');
function fixture(){
 let sent=[],failSend=false,topicFail=false,topics=[],failAcknowledgement='';
 const redis=require('./helpers/payment-redis.cjs')();
 const pipeline=redis.pipeline;
 redis.pipeline=async commands=>{
   if(failAcknowledgement && commands.some(c=>c[0]==='EVAL' && c[2]===2 && c[3]==='ledger' &&
     JSON.parse(c[6]).paymentFormPayments?.some(payment=>payment.notifiedAt))){
     const failure=failAcknowledgement;failAcknowledgement='';
     if(failure==='after')await pipeline(commands);
     throw Error('transient Redis error');
   }
   return pipeline(commands);
 };
 const env={ROBOKASSA_PASSWORD2:'test-only-secret',CRON_SECRET:'cron',PRODAMUS_WITHDRAWALS_CHAT_ID:'-123',TELEGRAM_BOT_TOKEN:'test-token'};
 const policy={guardedFetch:async(_url,options)=>{if(failSend)throw Error('offline');sent.push(JSON.parse(options.body));return {ok:true,json:async()=>({ok:true})};}};
 const modules={};function load(file){if(modules[file])return modules[file];const ctx={module:{exports:{}},require:id=>id==='./deposit-ledger-version'?require('../lib/deposit-ledger-version'):id==='./payment-notification-queue'?require('../lib/payment-notification-queue'):id==='./payment-income-topic'?{notify:async p=>{if(topicFail)throw Error('offline');topics.push(p.id);return true;}}:id==='node:crypto'?require(id):id.endsWith('/deposit-payment-forms')?require('../lib/deposit-payment-forms'):id.endsWith('/deposit-unique-links')?require('../lib/deposit-unique-links'):id.endsWith('/redis')?redis:id.endsWith('/telegram-deposit-withdrawals')?{STORE_KEY:'ledger'}:id.endsWith('/telegram-group-policy')?policy:id.endsWith('/robokassa-payments')?load('lib/robokassa-payments.js'):require(id),process:{env},console:{error(){}},URL,URLSearchParams,Buffer,Response,Intl,Date,AbortSignal};vm.runInNewContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});return modules[file]=ctx.module.exports;}
 const handler=load('lib/api-handlers/robokassa-webhook.js');
 async function call(values={},method='POST',transform=x=>x){const fields={OutSum:'1234.560000',InvId:'42',...values};fields.SignatureValue=createHash('md5').update([fields.OutSum,fields.InvId,env.ROBOKASSA_PASSWORD2,...Object.keys(fields).filter(k=>/^Shp_/.test(k)).sort().map(k=>k+'='+fields[k])].join(':')).digest('hex');const payload=transform(new URLSearchParams(fields).toString());const req={method,headers:{'content-type':'application/x-www-form-urlencoded'},...(method==='GET'?{url:'/api/robokassa-webhook?'+payload}:{body:payload})};const res={setHeader(){},status(n){this.code=n;return this;},end(){},send(s){this.body=s;}};await handler(req,res);return res;}
 return {call,topics,failAck(when){failAcknowledgement=when;},topicOffline(v){topicFail=v;},get state(){return JSON.parse(redis.strings.get('ledger')||'{}');},get sent(){return sent;},payments:load('lib/robokassa-payments.js'),offline(v){failSend=v;}};
}
test('signed production six-decimal payment is saved and notified once across POST/GET retries',async()=>{const f=fixture();assert.equal((await f.call({Shp_z:'я',Shp_a:'1'})).body,'OK42');assert.equal((await f.call({},'GET')).body,'OK42');assert.equal(f.state.paymentFormPayments.length,1);assert.equal(f.state.paymentFormPayments[0].amount,123456);assert.equal(f.sent.length,1);assert.ok(f.state.paymentFormPayments[0].notifiedAt);});
test('invalid signatures, duplicate parameters, tests and fractional kopecks do not enter ledger',async()=>{for(const [values,transform,code]of [[{},s=>s.replace('OutSum=1234.560000','OutSum=999.000000'),403],[{},s=>s+'&InvId=77',400],[{IsTest:'1'},s=>s,400],[{OutSum:'1.000001'},s=>s,400],[{OutSum:'0'},s=>s,400]]){const f=fixture();assert.equal((await f.call(values,'POST',transform)).code,code);assert.equal(f.state.paymentFormPayments,undefined);}});
test('notification failure retains the payment for retry; changed amount cannot overwrite it',async()=>{const f=fixture();f.offline(true);assert.equal((await f.call()).body,'OK42');assert.equal(f.state.paymentFormPayments[0].notifiedAt,undefined);f.offline(false);await f.payments.deliver(f.state.paymentFormPayments[0]);assert.equal(f.sent.length,1);assert.ok(f.state.paymentFormPayments[0].notifiedAt);assert.equal((await f.call({OutSum:'2.000000'})).code,503);assert.equal(f.state.paymentFormPayments[0].amount,123456);});
test('email followed by webhook preserves one payment, original receipt time and one notification',async()=>{
 const f=fixture();
 await f.payments.savePayment({id:'42',providerId:'robokassa',status:'confirmed',amount:123456,confirmedAt:123,receivedAt:123,source:'email'});
 assert.equal((await f.call()).body,'OK42');
 assert.equal(f.state.paymentFormPayments.length,1);
 assert.equal(f.state.paymentFormPayments[0].confirmedAt,123);
 await f.payments.deliver(f.state.paymentFormPayments[0]);
 assert.equal(f.sent.length,1);
});
test('same invoice from two providers stays independent; confirmed amount is server owned and cancellation reopens payment',()=>{
 const now=Date.now(),base={revision:0,entries:[],requests:[],paymentFormPayments:[{id:'42',providerId:'robokassa',status:'confirmed',amount:123456,confirmedAt:now},{id:'42',providerId:'prodamus',status:'confirmed',amount:100000,confirmedAt:now}]};
 const body={action:'channel-operation',channelId:'robokassa',direction:'income',room:'X',playerId:'123',amount:1,robokassaPaymentId:'42',requestId:'robokassa_operation_0001'};
 let state=applyOperation(base,body,'manager',now).state;
 assert.equal(state.channelOperations[0].amount,123456);assert.equal(view(state,now).pendingRobokassaPayments.length,0);assert.equal(view(state,now).pendingProdamusPayments.length,1);assert.equal(view(state,now).paymentForms.providers.find(p=>p.id==='robokassa').total,123456);
 assert.throws(()=>applyOperation(state,{...body,requestId:'robokassa_operation_0002'},'manager',now),/уже записан/);
 assert.throws(()=>applyOperation(base,{...body,channelId:'other'},'manager',now),/недоступен/);
 assert.throws(()=>applyOperation(base,{...body,direction:'outgoing'},'manager',now),/только приход/);
 state=applyOperation(state,{action:'void-channel-operation',operationId:body.requestId,requestId:'robokassa_operation_0003'},'manager',now+1).state;
 assert.equal(view(state,now).pendingRobokassaPayments.length,1);assert.equal(view(state,now).paymentForms.providers.find(p=>p.id==='robokassa').total,123456);
});
test('shift report respects Moscow half-open windows and ignores voided ledger rows',()=>{const source=fs.readFileSync('lib/api-handlers/cron-robokassa.js','utf8');const context={module:{exports:{}},require:id=>id==='../deposit-payment-forms'?require('../lib/deposit-payment-forms'):{},Intl,Date};vm.runInNewContext(source,context);const start=Date.parse('2026-11-12T06:00:00+03:00'),end=start+12*3600000;const report=context.module.exports.shiftReport({paymentFormPayments:[{providerId:'robokassa',status:'confirmed',id:'1',amount:100000,confirmedAt:start},{providerId:'robokassa',status:'confirmed',id:'2',amount:200000,confirmedAt:end}],channelOperations:[{channelId:'robokassa',direction:'income',robokassaPaymentId:'1',amount:100000,createdAt:start},{channelId:'robokassa',direction:'income',amount:300000,createdAt:start,voidedAt:end}]},start,end,'Ани');assert.match(report,/По уведомлениям: 1 оплат/);assert.match(report,/В депозитах: 1 записей/);assert.match(report,/Без привязки к депозиту: 0/);});

test('Robokassa group messages show nominal credit while the receipt retains charged amount',async()=>{
 for(const [gross,credit] of [['1100.000000',1000],['1650.000000',1500],['2180.000000',2000]]){
  const f=fixture();assert.equal((await f.call({OutSum:gross})).code,200);assert.equal(f.state.paymentFormPayments[0].amount,Math.round(Number(gross)*100));assert.equal(f.sent.length,1);
  assert.ok(f.sent[0].text.replace(/\s/g,'').includes('-'+credit+',00₽'),f.sent[0].text);
 }
});

test('topic failure keeps a durable retry after the withdrawals group succeeds',async()=>{
  const f=fixture();
  f.topicOffline(true);
  assert.equal((await f.call()).code,200);
  assert.ok(f.state.paymentFormPayments[0].incomeNotificationPending);
  assert.equal(f.sent.length,1);
  f.topicOffline(false);
  await f.payments.retryPending();
  await f.payments.retryPending();
  assert.equal(f.state.paymentFormPayments[0].incomeNotificationPending,undefined);
  assert.deepEqual(f.topics,['42']);
  assert.equal(f.sent.length,1);
});

test('a transient Redis failure before or after saving a delivery receipt does not repeat the send',async()=>{
  for (const when of ['before','after']) {
    const f=fixture();
    f.failAck(when);
    assert.equal((await f.call()).code,200);
    assert.ok(f.state.paymentFormPayments[0].notifiedAt);
    await f.payments.retryPending();
    await f.call();
    assert.equal(f.sent.length,1);
  }
});

test('parsed email and signed webhook share one deposit receipt in either order and concurrently',async()=>{
 const {parsePayment}=require('../lib/robokassa-mail');
 const raw=Buffer.from('From: robot@robokassa.ru\r\nSubject: Notification from ROBOKASSA\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nПолучена оплата:\r\nЦена: 1234.56\r\ninv_id: 00042\r\n');
 const verify=async()=>({results:[{signingDomain:'robokassa.ru',status:{result:'pass'},signingHeaders:{keys:'From: Subject'}}]});
 const receipt=await parsePayment(raw,Date.now(),{verify});
 for(const order of ['mail-first','webhook-first','concurrent']){
   const f=fixture(), mail=()=>f.payments.savePayment({...receipt}), hook=async()=>assert.equal((await f.call()).body,'OK42');
   if(order==='concurrent') await Promise.all([mail(),hook()]);
   else if(order==='mail-first'){await mail();await hook();}
   else {await hook();await mail();}
   await mail();await hook();await f.payments.retryPending();
   const state=f.state;
   assert.equal(state.paymentFormPayments.length,1);
   const screen=view(state,Date.now());
   assert.equal(screen.pendingRobokassaPayments.length,1);
   assert.equal(screen.pendingRobokassaPayments[0].id,'42');
   assert.equal(screen.pendingRobokassaPayments[0].amount,123456);
   assert.equal(f.sent.length,1);
 }
});
