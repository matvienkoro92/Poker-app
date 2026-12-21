'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {randomUUID}=require('node:crypto');
const redis=require('../lib/redis');
const {applyOperation,summary}=require('../lib/admin-deposits');
const handle=require('../lib/api-handlers/poker21-withdrawals');

test('non-USDT withdrawals automatically enter the cabinet and share the admin reservation balance',async t=>{
  let clock=Date.parse('2026-11-26T12:00:00Z');
  t.mock.method(Date,'now',()=>clock);
  const entryId=randomUUID();
  let offerId=randomUUID();
  const entry={room:'P21',playerId:'123456',recipient:'Тест',bank:'Тест',phone:'+79990000000',total:900000};
  let state=applyOperation(null,{action:'create',requestId:entryId,entry},'admin').state;
  const original=process.env.POKER21_WITHDRAWALS_SYNC_KEY;
  process.env.POKER21_WITHDRAWALS_SYNC_KEY='test-connection';
  t.after(()=>{if(original===undefined)delete process.env.POKER21_WITHDRAWALS_SYNC_KEY;else process.env.POKER21_WITHDRAWALS_SYNC_KEY=original;});
  const files=new Map();
  t.mock.method(redis,'pipeline',async ([command])=>{
    if(command[0]==='GET')return [{result:JSON.stringify(state)}];
    const pos=3+command[2];
    assert.match(command[1],/redis\.sha1hex\(redis\.call\('GET',KEYS\[1\]\)/);
    assert.equal(command[pos],require('../lib/deposit-ledger-version').versionOf(JSON.stringify(state)));
    if(command[2]>=2){const notice=JSON.parse(command[pos+2]);assert.equal(notice.amountCents,900000);assert.equal(notice.clubId,'123');}
    if(command[2]===3)files.set(command[5],command[pos+3]);
    state=JSON.parse(command[pos+1]);return [{result:1}];
  });
  async function call(action,item,clubId='123',receipt,userId='42',ownerOverview=false,includePublications=false,includeActors=false){
    const res={code:200,setHeader(){},status(n){this.code=n;return this;},json(data){this.data=data;},end(){}};
    await handle({method:'POST',headers:{authorization:'Bearer test-connection'},body:{action,item,clubId,userId,receipt,ownerOverview,includePublications,includeActors,...(action==='take'?{takingFeeBps:250}:{})}},res);
    return res;
  }
  state.entries.push({...state.entries[0],id:randomUUID(),paymentType:'usdt',bank:'USDT'});
  const legacyOfferId=randomUUID();
  state.entries[0].poker21Offer={id:legacyOfferId,amount:100000};
  const beforePayment=(await call('list')).data.items[0];
  assert.equal(beforePayment.amount,9000);
  assert.equal(beforePayment.number,undefined);
  assert.equal(beforePayment.details,undefined);
  assert.deepEqual((await call('confirmed-withdrawals',undefined,'123',undefined,'42',false,true)).data.publications.map(p=>p.amountCents),[900000]);
  const paymentId=randomUUID();
  state=applyOperation(state,{action:'payment',entryId,requestId:paymentId,amount:500000},'admin').state;
  assert.equal((await call('list')).data.items[0].amount,4000);
  assert.equal((await call('take',beforePayment.id.slice('withdrawal:'.length))).code,409);
  assert.equal((await call('take',legacyOfferId)).code,409);
  state=applyOperation(state,{action:'void',entryId,requestId:randomUUID(),paymentId},'admin').state;
  const items=(await call('list')).data.items;
  assert.equal(items.length,1);
  const daytime=clock;
  for(const [time,paused] of [['22:59:59',false],['23:00:00',true],['02:59:59',true],['03:00:00',false]]){
    clock=Date.parse('2026-11-26T'+time+'Z');
    const card=(await call('list')).data.items[0];
    assert.equal(card.bookingPaused,paused);
    if(paused)assert.equal((await call('take',card.id.slice(11))).code,409);
  }
  const beforeResume=structuredClone(state);
  clock=Date.parse('2026-11-27T00:00:00Z');
  const pausedId=(await call('list')).data.items[0].id.slice(11);
  assert.equal((await call('resume',pausedId,'321')).code,403);
  assert.equal((await call('resume',pausedId,'758417')).code,200);
  assert.equal((await call('list')).data.items[0].bookingPaused,false);
  assert.equal((await call('take',pausedId)).code,200);
  state=beforeResume;
  assert.equal((await call('resume',pausedId,'758417')).code,200);
  clock+=86400000;
  assert.equal((await call('list')).data.items[0].bookingPaused,true);
  state=structuredClone(beforeResume);
  clock=daytime;
  offerId=items[0].id.slice('withdrawal:'.length);
  assert.equal(summary(state.entries[0]).available,900000);
  assert.equal((await call('list')).data.items[0].amount,9000);
  assert.equal((await call('remove',offerId,'321')).code,403);
  for(const admin of ['388008256','5053253480']){
    const previous=structuredClone(state);
    assert.equal((await call('remove',offerId,'321',undefined,admin)).code,200);
    assert.deepEqual((await call('list')).data.items,[]);
    state=applyOperation(state,{action:'payment',entryId,requestId:randomUUID(),amount:10000},'admin').state;
    assert.deepEqual((await call('list')).data.items,[]);
    assert.equal(summary(state.entries[0]).available,890000);
    state=previous;
  }
  assert.equal((await call('remove',offerId,'758417')).code,200);
  assert.deepEqual((await call('list')).data.items,[]);
  state=applyOperation(state,{action:'poker21-publish',entryId,requestId:randomUUID(),amount:900000},'admin').state;
  offerId=state.entries[0].poker21Offer.id;
  assert.equal((await call('take',offerId,'758417')).code,403);
  assert.equal((await call('take',offerId)).code,200);
  assert.equal((await call('take',offerId,'321')).code,409);
  assert.equal((await call('remove',offerId,'758417')).code,409);
  assert.equal(summary(state.entries[0]).available,0);
  const reservationId=state.entries[0].reservations[0].id;
  const booked=(await call('list')).data.items.find(row=>row.taker);
  assert.equal(booked.number,entry.phone);
  assert.ok(booked.details.startsWith(entry.phone));
  assert.ok((await call('list',undefined,'321')).data.items.every(row=>!row.number&&!row.details));
  assert.equal((await call('cancel',reservationId)).code,200);
  assert.equal(summary(state.entries[0]).available,900000);
  await call('take',offerId);
  const second=state.entries[0].reservations[1].id;
  const receipt='data:application/pdf;base64,'+Buffer.from('%PDF-1.4\nTest receipt\n%%EOF').toString('base64');
  assert.equal((await call('paid',second,'123','data:image/png;base64,AAAA')).code,400);
  assert.equal((await call('paid',second,'321',receipt)).code,409);
  assert.equal((await call('paid',reservationId,'123',receipt)).code,409);
  assert.equal((await call('paid',second)).code,400);
  assert.equal(booked.canSendReceipt,true);
  assert.ok(!booked.canMarkPaid);
  const previous=state.entries[0].reservations[1];
  previous.poker21Paid=Date.now()-3600000;
  previous.poker21ExpiresAt=Date.now()-1800000;
  assert.equal((await call('telegram-confirm',second,'758417')).code,409);
  const legacyOwner=(await call('list',undefined,'758417',undefined,'42',true)).data.items[0];
  assert.equal(legacyOwner.bookings[0].canConfirm,false);
  assert.equal((await call('list')).data.items[0].canSendReceipt,true);
  assert.equal(files.size,0);
  assert.equal((await call('paid',second,'123',receipt)).code,200);
  assert.throws(()=>applyOperation(state,{action:'release-reservation',entryId,reservationId:second,requestId:randomUUID()},'manager'),/Клуб уже отметил оплату/);
  assert.equal(files.get('poker21:withdrawal-receipt:'+second),receipt);
  assert.equal(state.entries[0].reservations[1].hasPoker21Receipt,true);
  assert.equal((await call('list')).data.items[0].status,'Ожидает подтверждения');
  assert.equal((await call('paid',second,'123',receipt)).code,409);
  const overview=async(clubId='758417')=>(await call('list',undefined,clubId,undefined,'42',true)).data.items[0];
  const ownerCard=await overview();
  assert.equal(ownerCard.bookings[0].canConfirm,true);
  assert.equal(ownerCard.bookings[0].hasReceipt,true);
  assert.equal(ownerCard.bookings.length,1);
  const directBooking=(await call('list',second,'758417',undefined,'42',true)).data.selectedBooking;
  assert.equal(directBooking.hasReceipt,true);
  assert.equal(directBooking.canConfirm,true);
  assert.equal(ownerCard.historyOnly,true);
  assert.equal(ownerCard.availableCents,0);
  assert.deepEqual(ownerCard.bookings.map(r=>[r.clubId,r.amountCents,r.stage]),[
    ['123',900000,'Плательщик отметил оплату']
  ]);
  assert.equal((await overview('123')).bookings,undefined);
  clock=state.entries[0].reservations[1].poker21ExpiresAt+3600000;
  assert.equal((await overview()).availableCents,0);
  assert.equal(files.get('poker21:withdrawal-receipt:'+second),receipt);
  const paidState=structuredClone(state);
  assert.equal((await call('telegram-confirm',second,'123')).code,400);
  const deliveryPath=require.resolve('../lib/poker21-credit-delivery');
  require(deliveryPath);
  const delivery=Promise.withResolvers();
  const deliver=t.mock.method(require.cache[deliveryPath],'exports',()=>delivery.promise);
  try {
    assert.equal((await call('telegram-confirm',second,'758417')).code,200);
    assert.equal(deliver.mock.callCount(),1);
    assert.equal(deliver.mock.calls[0].arguments[1].reservationId,second);
  } finally {
    delivery.resolve();
  }
  assert.throws(()=>applyOperation(state,{action:'poker21-cancel',entryId,reservationId:second,clubId:'123',
    cancelPaidAt:previous.poker21Paid,requestId:randomUUID()},'test',clock,'test',{poker21:true,canCancelPaid:true}),/Бронь больше недоступна/);
  assert.equal((await call('telegram-confirm',second,'758417')).data.alreadyConfirmed,true);
  assert.equal(deliver.mock.callCount(),1);
  assert.equal(state.entries[0].payments.filter(p=>p.reservationId===second).length,1);
  assert.deepEqual(state.poker21Credits.map(c=>[c.id,c.clubId,c.amountCents]),[[second,'123',900000]]);
  assert.equal(summary(state.entries[0]).paid,900000);
  assert.equal(await overview(),undefined);
  const journal=(await call('confirmed-withdrawals',undefined,'123',undefined,'42',false,true)).data;
  assert.equal(journal.publications.filter(p=>p.id===offerId).length,1);
  assert.equal(journal.publications.find(p=>p.id===offerId).amountCents,900000);
  assert.equal(journal.credits.filter(c=>c.id===second).length,1);
  assert.equal(journal.credits[0].actors,undefined);
  assert.equal(state.poker21Credits[0].takingFeeBps,250);
  assert.equal(journal.credits[0].takingFeeBps,250);
  const withActors=await call('confirmed-withdrawals',undefined,'123',undefined,'42',false,false,true);
  assert.equal(withActors.data.credits[0].actors.booking.id,'tg_42');
  assert.equal(withActors.data.credits[0].actors.payment.id,'tg_42');
  assert.equal(withActors.data.credits[0].actors.confirmation.id,'tg_42');
  state=paidState;
  assert.equal((await call('remove',second,'123')).code,403);
  assert.equal((await call('remove',second,'123',undefined,'5053253480')).code,200);
  assert.deepEqual((await call('list')).data.items,[]);
  assert.equal(summary(state.entries[0]).reserved,900000);
  state=applyOperation(state,{action:'confirm-reservation',entryId,requestId:randomUUID(),reservationId:second,amount:900000},'admin').state;
  assert.deepEqual(state.poker21Credits.map(c=>[c.id,c.clubId,c.amountCents]),[[second,'123',900000]]);
  assert.equal(summary(state.entries[0]).paid,900000);
  assert.equal(await overview(),undefined);
  assert.deepEqual((await call('list')).data.items,[]);
});

test('partial withdrawal enforces minimum and keeps independent reservations',t=>{
  t.mock.method(Date,'now',()=>Date.parse('2026-11-26T12:00:00Z'));
  const {availablePoker21Offer}=require('../lib/admin-deposits');
  const entryId=randomUUID(),now=Date.now();
  let state=applyOperation(null,{action:'create',requestId:entryId,entry:{room:'P21',playerId:'123456',recipient:'Тест',bank:'Тест',phone:'+79990000000',total:5000000}},'admin',now).state;
  const offer=()=>availablePoker21Offer(summary(state.entries[0]));
  function run(action,params){
    const requestId=randomUUID();
    state=applyOperation(state,{action,entryId,requestId,...params},'test',now,'test',{poker21:true}).state;
    return requestId;
  }
  const first=offer().id;
  assert.throws(()=>run('poker21-split',{offerId:first,clubId:'123',minimum:1000000}));
  run('poker21-split',{offerId:first,clubId:'758417',minimum:1000000});
  for(const amount of [999999,5000001])assert.throws(()=>run('poker21-take',{offerId:first,clubId:'123',takeCents:amount}));
  const reservationId=run('poker21-take',{offerId:first,clubId:'123',takeCents:2000000});
  const expiry=state.entries[0].reservations.find(r=>r.id===reservationId).poker21ExpiresAt;
  assert.throws(()=>run('poker21-extend',{reservationId,clubId:'456'}));
  run('poker21-extend',{reservationId,clubId:'123'});
  assert.equal(state.entries[0].reservations.find(r=>r.id===reservationId).poker21ExpiresAt,expiry+3600000);
  assert.throws(()=>run('poker21-extend',{reservationId,clubId:'123'}));
  assert.equal(offer().amount,3000000);
  assert.throws(()=>run('poker21-take',{offerId:first,clubId:'456',takeCents:2000000}));
  run('poker21-take',{offerId:offer().id,clubId:'456',takeCents:2500000});
  assert.equal(offer().amount,500000);
  assert.throws(()=>run('poker21-take',{offerId:offer().id,clubId:'789',takeCents:499999}));
  run('poker21-take',{offerId:offer().id,clubId:'789'});
  assert.equal(offer(),null);
  run('poker21-cancel',{reservationId,clubId:'123'});
  assert.equal(offer().amount,2000000);
});

test('two clubs see the latest remainder and cancellation restores only the first booking',async t=>{
  let clock=Date.parse('2026-11-26T12:00:00Z');
  t.mock.method(Date,'now',()=>clock);
  const entryId=randomUUID();

  const entry={room:'P21',playerId:'123456',recipient:'Тест',bank:'Тест',phone:'+79990000000',total:1500000};
  let state=applyOperation(null,{action:'create',requestId:entryId,entry},'admin').state;
  const original=process.env.POKER21_WITHDRAWALS_SYNC_KEY;
  process.env.POKER21_WITHDRAWALS_SYNC_KEY='test-connection';
  t.after(()=>{if(original===undefined)delete process.env.POKER21_WITHDRAWALS_SYNC_KEY;else process.env.POKER21_WITHDRAWALS_SYNC_KEY=original;});
  const files=new Map();
  t.mock.method(redis,'pipeline',async ([command])=>{
    if(command[0]==='GET')return [{result:JSON.stringify(state)}];
    const pos=3+command[2];
    assert.match(command[1],/redis\.sha1hex\(redis\.call\('GET',KEYS\[1\]\)/);
    assert.equal(command[pos],require('../lib/deposit-ledger-version').versionOf(JSON.stringify(state)));

    if(command[2]===3)files.set(command[5],command[pos+3]);
    state=JSON.parse(command[pos+1]);return [{result:1}];
  });
  async function call(action,item,clubId='123',receipt,userId='42',ownerOverview=false,options={}){
    const res={code:200,setHeader(){},status(n){this.code=n;return this;},json(data){this.data=data;},end(){}};
    await handle({method:'POST',headers:{authorization:'Bearer test-connection'},body:{action,item,clubId,userId,receipt,ownerOverview,...options}},res);
    return res;
  }
  const list=async club=>(await call('list',undefined,club,undefined,'42',club==='758417')).data.items;
  const initial=(await list('123'))[0];
  const id=initial.id.slice(11);
  assert.equal((await call('split',id,'758417',undefined,'42',false,{minimum:1000000})).code,200);
  const take=(club,id,amount)=>call('take',id,club,undefined,'42',false,{takeCents:amount});
  const a=await take('123',id,1000000);
  assert.equal(a.code,200);
  assert.equal((await take('456',id,1000000)).code,409);
  const rest=(await list('456'))[0];
  assert.equal(rest.amount,5000);assert.equal(rest.offerGroup,initial.offerGroup);
  assert.equal((await list('123')).find(x=>x.taker).amount,10000);
  const b=await take('456',rest.id.slice(11),500000);assert.equal(b.code,200);
  const cancelled=await call('cancel',a.data.notice.id,'123');
  assert.equal(cancelled.data.notice.kind,'withdrawal-cancelled');
  assert.equal(cancelled.data.notice.amountCents,1000000);
  const owner=(await list('758417'))[0];
  assert.equal(owner.availableCents,1000000);
  assert.deepEqual(owner.bookings.map(r=>[r.clubId,r.stage]),[['456','Забронировано']]);
  assert.equal((await list('456')).find(x=>x.taker).amount,5000);
  const booking=b.data.notice.id;
  const pdf='data:application/pdf;base64,'+Buffer.from('%PDF-1.4 Test receipt %%EOF').toString('base64');
  assert.equal((await call('paid',booking,'456',pdf)).code,200);
  assert.equal((await list('456')).find(x=>x.taker).cancelPaidAt,undefined);
  const admin='388008256';
  const {cancelPaidAt}=(await call('list',undefined,'456',undefined,admin)).data.items.find(x=>x.taker);
  assert.equal(cancelPaidAt,clock);
  const cancel=(club,stamp,user=admin)=>call('cancel',booking,club,undefined,user,false,{cancelPaidAt:stamp});
  assert.equal((await cancel('456',clock,'42')).code,403);
  assert.equal((await cancel('758417',clock,'42')).code,403);
  assert.equal((await cancel('456',undefined,'42')).code,409);
  assert.equal((await cancel('123',clock)).code,409);
  assert.equal((await cancel('456',undefined)).code,409);
  assert.equal((await cancel('456',clock-1)).code,409);
  clock+=3600000;
  const released=await cancel('758417',cancelPaidAt);
  assert.equal(released.code,200);
  assert.equal(released.data.notice.clubId,'456');
  assert.equal((await cancel('456',cancelPaidAt)).code,409);
  assert.equal((await call('telegram-confirm',booking,'758417')).code,409);
  assert.equal((await list('758417'))[0].availableCents,1500000);
});

test('partial booking keeps the original ruble increment across reservations',()=>{
  const {availablePoker21Offer}=require('../lib/admin-deposits');
  const now=Date.parse('2026-11-26T12:00:00Z');
  for(const [total,invalid,first,next] of [[1000000,190000,200000,150000],[690000,190001,190000,110000],[693000,null,193001,110123]]){
    const entryId=randomUUID();
    let state=applyOperation(null,{action:'create',requestId:entryId,entry:{room:'P21',playerId:'123456',recipient:'Тест',bank:'Тест',phone:'+79990000000',total}},'admin',now).state;
    function run(action,fields){
      const offer=availablePoker21Offer(summary(state.entries[0],now));
      state=applyOperation(state,{action,entryId,requestId:randomUUID(),offerId:offer.id,...fields},'test',now,'test',{poker21:true}).state;
    }
    run('poker21-split',{clubId:'758417',minimum:100000});
    if(invalid)assert.throws(()=>run('poker21-take',{clubId:'123',takeCents:invalid}),/кратна/);
    run('poker21-take',{clubId:'123',takeCents:first});
    run('poker21-take',{clubId:'456',takeCents:next});
    assert.deepEqual(state.entries[0].reservations.map(r=>r.amount),[first,next]);
  }
});
