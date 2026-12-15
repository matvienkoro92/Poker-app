'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'), vm=require('node:vm');
const parser=require('../app-admin-deposits-parser');
const {applyOperation,view}=require('../lib/admin-deposits');
const tokens=require('../lib/admin-menu-access-token');
const entry={room:'P21',playerId:'123456',recipient:'Иван Петров',bank:'Сбербанк',phone:'+79991234567',total:1500000};
const requestId=n=>'operation_00000000_'+n;
function create(){return applyOperation(null,{action:'create',requestId:requestId(1),entry},'admin-a').state;}

test('recognizes pasted card / SBP / amounts without mistaking account digits for money',()=>{
  const a=parser.parse('Получатель: Иван Петров\nБанк: Сбербанк\n2202 2002 1234 5678\nСумма: 15 000,50 ₽');
  assert.equal(a.card,'2202200212345678');assert.equal(a.amount,1500050);assert.equal(a.recipient,'Иван Петров');
  const b=parser.parse('Иван Петров\nТ-Банк\n8 (999) 123-45-67\n10 500 руб.');
  assert.equal(b.phone,'+79991234567');assert.equal(b.amount,1050000);assert.equal(b.bank,'Т-Банк');
  assert.equal(parser.parse('2202 2002 1234 5678\n+79991234567').amount,null);
  assert.equal(parser.parse('Сумма: 10.000 ₽').amount,null);
  const c=parser.parse('Сумма 5000\nОстаток 2000');assert.equal(c.amount,null);assert.ok(c.warnings.length);
  assert.equal(parser.safeLink('javascript:alert(1)'),'');assert.equal(parser.safeLink('http://bank.test'),'');
  assert.equal(parser.money('0'),null);assert.equal(parser.money('-1'),null);assert.equal(parser.money('1,01'),101);
});
test('ledger decreases remainder, supports exact kopeks, rejects overpayment and duplicate requests',()=>{
  let state=create();const payment={action:'payment',requestId:requestId(2),entryId:requestId(1),amount:500001};
  state=applyOperation(state,payment,'admin-a').state;
  assert.equal(view(state).entries[0].remaining,999999);assert.equal(view(state).totals.paid,500001);
  const repeat=applyOperation(state,payment,'admin-a');assert.equal(repeat.duplicate,true);assert.equal(repeat.state.revision,2);
  assert.throws(()=>applyOperation(state,{...payment,amount:1},'admin-a'),/уже использован/);
  assert.throws(()=>applyOperation(state,{...payment,requestId:requestId(3),amount:1000000},'admin-b'),/больше/);
  assert.throws(()=>applyOperation(state,{action:'archive',entryId:requestId(1),requestId:requestId(4)},'admin-a'),/полностью/);
});
test('void restores balance, never erases history, and reopens archived entries',()=>{
  let state=create();state=applyOperation(state,{action:'payment',requestId:requestId(2),entryId:requestId(1),amount:entry.total},'admin-b').state;
  state=applyOperation(state,{action:'archive',requestId:requestId(3),entryId:requestId(1)},'admin-a').state;
  assert.equal(view(state).totals.total,0);
  state=applyOperation(state,{action:'void',requestId:requestId(4),entryId:requestId(1),paymentId:requestId(2)},'admin-a').state;
  assert.equal(view(state).entries[0].remaining,entry.total);assert.equal(state.entries[0].archived,false);
  assert.equal(state.entries[0].payments.length,1);assert.ok(state.entries[0].payments[0].voidedAt);
  assert.throws(()=>applyOperation(state,{action:'void',requestId:requestId(5),entryId:requestId(1),paymentId:requestId(2)},'admin-a'),/уже отменена/);
});
test('total adjustments are audited and cannot undercut paid funds',()=>{
  let state=create();state=applyOperation(state,{action:'payment',requestId:requestId(2),entryId:requestId(1),amount:500000},'admin-a').state;
  assert.throws(()=>applyOperation(state,{action:'adjust',requestId:requestId(3),entryId:requestId(1),total:499999,reason:'Ошибка'},'admin-b'),/меньше/);
  state=applyOperation(state,{action:'adjust',requestId:requestId(3),entryId:requestId(1),total:1000000,reason:'Уточнили сумму'},'admin-b').state;
  assert.equal(view(state).entries[0].remaining,500000);assert.equal(state.entries[0].changes[0].before,1500000);
  assert.throws(()=>applyOperation(state,{action:'create',requestId:requestId(4),entry},'admin-a'),/уже есть/);
});
function apiSetup(prizeSnapshot={rows:[],operations:[],returns:[],returned:0},sources={}){
  let stored='',offline=false,unknown=false;const notificationEvents=[],timerDelays=[];
  const redis={isConfigured:()=>true,pipeline:async commands=>{
    if(offline)throw Error('offline');
    return commands.map(c=>{if(c[0]==='GET')return{result:stored||null};if(c[0]==='EVAL'){
      const args=c.slice(3+Number(c[2]));if(require('../lib/deposit-ledger-version').versionOf(stored)!==args[0])return{result:0};stored=args[1];if(args[2])notificationEvents.push(JSON.parse(args[3]));if(unknown){unknown=false;throw Error('lost response');}return{result:1};
    }throw Error('unexpected command');});
  }};
  const mod={exports:{}};
  vm.runInNewContext(fs.readFileSync(require.resolve('../lib/api-handlers/admin-deposits'),'utf8'),{
    module:mod,exports:mod.exports,process:{env:{BOT_TOKEN:'test-secret'}},console,setTimeout:(...args)=>{timerDelays.push(args[1]);return setTimeout(...args);},clearTimeout,
    require:id=>id==='../deposit-ledger-version'?require('../lib/deposit-ledger-version'):id==='../redis'?redis:id==='../api-auth'?{setCors(){},parseBody:r=>r.body,authRequired:(r,b)=>b.user==='admin-a'||b.user==='admin-b'||b.user==='388008256'||b.user==='5053253480'?{ok:true,memberId:b.user}:{ok:false,status:403}}:id==='../admin-menu-access-token'?tokens:id==='../admin-deposits'?require('../lib/admin-deposits'):id==='../deposit-player-recents'?require('../lib/deposit-player-recents'):id==='../deposit-raffle-prizes'?{...require('../lib/deposit-raffle-prizes'),loadSnapshot:sources.raffles||async function(){return prizeSnapshot;}}:id==='../deposit-player-notifications'?require('../lib/deposit-player-notifications'):id==='../deposit-spin-returns'?{...require('../lib/deposit-spin-returns'),loadSnapshot:sources.spins||async function(){return {rows:[],returns:[],returned:0};}}:null
  });
  async function call(body,user='admin-a',scope='deposits'){
    const res={statusCode:200,setHeader(){},status(n){this.statusCode=n;return this;},json(value){this.data=value;return this;},end(){return this;}};
    await mod.exports({method:'POST',body:{...body,user,accessToken:tokens.signAccessToken(scope,user,'test-secret')}},res);return res;
  }
  return{call,notificationEvents,timerDelays,fail:()=>offline=true,lose:()=>unknown=true};
}
test('API requires admin identity and the separate deposit password token',async()=>{
  const a=apiSetup();assert.equal((await a.call({action:'list'},'player')).statusCode,403);
  assert.equal((await a.call({action:'list'},'admin-a','admin')).statusCode,403);
  assert.equal((await a.call({action:'list'})).statusCode,200);
  a.fail();assert.equal((await a.call({action:'list'})).statusCode,503);
});
test('simultaneous admins cannot overspend and successful retries are counted once',async()=>{
  const a=apiSetup();await a.call({action:'create',requestId:requestId(1),entry});
  const pay={action:'payment',entryId:requestId(1),amount:1000000};
  const results=await Promise.all([a.call({...pay,requestId:requestId(2)}),a.call({...pay,requestId:requestId(3)},'admin-b')]);
  assert.deepEqual(results.map(r=>r.statusCode).sort(),[200,409]);
  const state=await a.call({action:'list'});assert.equal(state.data.entries[0].paid,1000000);
  a.lose();const final={...pay,requestId:requestId(4),amount:500000};
  assert.equal((await a.call(final)).statusCode,503);
  const retry=await a.call(final);assert.equal(retry.statusCode,200);assert.equal(retry.data.entries[0].paid,1500000);
  assert.equal(retry.data.entries[0].payments.length,2);
});
test('reservations freeze shared available funds until confirmation or release',()=>{
 let state=create();const reserve={action:'reserve',requestId:requestId(10),entryId:requestId(1),amount:1000000};
 state=applyOperation(state,reserve,'admin-a').state;
 assert.equal(view(state).entries[0].available,500000);assert.equal(view(state).entries[0].remaining,1500000);assert.equal(view(state).entries[0].paid,0);
 assert.equal(applyOperation(state,reserve,'admin-a').duplicate,true);
 assert.throws(()=>applyOperation(state,{...reserve,requestId:requestId(11)},'admin-b'),/доступного/);
 assert.throws(()=>applyOperation(state,{action:'payment',requestId:requestId(12),entryId:requestId(1),amount:600000},'admin-b'),/больше/);
 assert.throws(()=>applyOperation(state,{action:'adjust',requestId:requestId(13),entryId:requestId(1),total:900000,reason:'test'},'admin-b'),/меньше/);
 const confirm={action:'confirm-reservation',amount:1000000,depositorId:'player123',depositorRoom:'P21',requestId:requestId(14),entryId:requestId(1),reservationId:requestId(10)};
 state=applyOperation(state,confirm,'admin-b').state;
 assert.equal(view(state).entries[0].paid,1000000);assert.equal(view(state).entries[0].reserved,0);assert.equal(view(state).entries[0].available,500000);
 assert.equal(applyOperation(state,confirm,'admin-b').duplicate,true);
 assert.throws(()=>applyOperation(state,{...confirm,requestId:requestId(15)},'admin-b'),/обработан/);
 state=applyOperation(state,{...reserve,requestId:requestId(16),amount:500000},'admin-a').state;
 state=applyOperation(state,{action:'release-reservation',requestId:requestId(17),entryId:requestId(1),reservationId:requestId(16)},'admin-b').state;
 assert.equal(view(state).entries[0].available,500000);assert.equal(view(state).entries[0].paid,1000000);
});
test('API reserves atomically across administrators and confirms after lost response exactly once',async()=>{
 const a=apiSetup();await a.call({action:'create',requestId:requestId(1),entry});
 const reserve={action:'reserve',entryId:requestId(1),amount:1000000};
 const results=await Promise.all([a.call({...reserve,requestId:requestId(20)}),a.call({...reserve,requestId:requestId(21)},'admin-b')]);
 assert.deepEqual(results.map(r=>r.statusCode).sort(),[200,409]);
 const list=await a.call({action:'list'}),r=list.data.entries[0].reservations[0];
 a.lose();const confirm={action:'confirm-reservation',amount:1000000,depositorId:'player123',depositorRoom:'P21',requestId:requestId(22),entryId:requestId(1),reservationId:r.id};
 assert.equal((await a.call(confirm)).statusCode,503);
 const retry=await a.call(confirm);assert.equal(retry.statusCode,200);assert.equal(retry.data.entries[0].paid,1000000);assert.equal(retry.data.entries[0].payments.length,1);
});
test('cash returns reduce withdrawal balance without increasing deposit statistics; audited undo restores it',()=>{
 let state=create();const returned={action:'return',requestId:requestId(30),entryId:requestId(1),amount:400000,note:'По просьбе игрока'};
 state=applyOperation(state,returned,'admin-a',1234,'Менеджер').state;
 let data=view(state);assert.equal(data.entries[0].remaining,1100000);assert.equal(data.entries[0].available,1100000);assert.equal(data.statistics.returned,400000);assert.equal(data.statistics.deposits,0);assert.equal(data.entries[0].returns[0].createdByName,'Менеджер');
 assert.equal(applyOperation(state,returned,'admin-a').duplicate,true);
 assert.throws(()=>applyOperation(state,{...returned,requestId:requestId(31),amount:1100001},'admin-b'),/больше/);
 state=applyOperation(state,{action:'reserve',requestId:requestId(32),entryId:requestId(1),amount:1000000},'admin-b').state;
 assert.throws(()=>applyOperation(state,{...returned,requestId:requestId(33),amount:100001},'admin-a'),/больше/);
 assert.throws(()=>applyOperation(state,{action:'adjust',requestId:requestId(34),entryId:requestId(1),total:1399999,reason:'test'},'admin-a'),/меньше/);
 state=applyOperation(state,{action:'void-return',requestId:requestId(35),entryId:requestId(1),returnId:requestId(30)},'admin-b').state;
 data=view(state);assert.equal(data.statistics.returned,0);assert.equal(data.entries[0].remaining,1500000);assert.equal(data.entries[0].returns.length,1);
});
test('deposit statistics retain archived payments, exclude pending reservations and expose unconnected destinations',()=>{
 let state=create();state=applyOperation(state,{action:'payment',requestId:requestId(40),entryId:requestId(1),amount:1000000},'admin-a').state;
 state=applyOperation(state,{action:'return',requestId:requestId(41),entryId:requestId(1),amount:500000},'admin-a').state;
 state=applyOperation(state,{action:'archive',requestId:requestId(42),entryId:requestId(1)},'admin-a').state;
 const data=view(state);assert.equal(data.totals.paid,0);assert.equal(data.statistics.deposits,1000000);assert.equal(data.statistics.returned,500000);assert.equal(data.statistics.destinations[0].amount,1000000);assert.ok(data.statistics.destinations.filter(d=>['payment-links','all-friends'].includes(d.id)).every(d=>d.amount===null));
});
test('API simultaneous return and reservation cannot overspend and return retries count once',async()=>{
 const a=apiSetup();await a.call({action:'create',requestId:requestId(1),entry});
 const results=await Promise.all([a.call({action:'return',requestId:requestId(50),entryId:requestId(1),amount:1000000}),a.call({action:'reserve',requestId:requestId(51),entryId:requestId(1),amount:1000000},'admin-b')]);
 assert.deepEqual(results.map(r=>r.statusCode).sort(),[200,409]);
 const list=await a.call({action:'list'});assert.equal(list.data.entries[0].available,500000);
 a.lose();const returned={action:'return',requestId:requestId(52),entryId:requestId(1),amount:500000};
 assert.equal((await a.call(returned)).statusCode,503);const retry=await a.call(returned);assert.equal(retry.statusCode,200);assert.equal(retry.data.entries[0].available,0);
});

test('recognizes conversational withdrawal amount and inline bank recipient',()=>{
 const p=parser.parse('Здравствуйте, можно вывести 8000\n+79253239894 Тинькофф Саян Баирович');
 assert.equal(p.amount,800000);assert.equal(p.recipient,'Саян Баирович');assert.equal(p.phone,'+79253239894');assert.equal(p.bank,'Тинькофф');
 const room=parser.parse('Рум: Супрема\nID: 999123');assert.equal(room.room,'Supr');assert.equal(room.playerId,'999123');
});
test('room and player ID persist while older payout cards remain readable',()=>{
 const state=create();assert.equal(view(state).entries[0].room,'P21');assert.equal(view(state).entries[0].playerId,'123456');
 assert.throws(()=>applyOperation(null,{action:'create',requestId:requestId(60),entry:{...entry,room:'other'}},'admin-a'),/Выберите рум/);
 assert.throws(()=>applyOperation(null,{action:'create',requestId:requestId(61),entry:{...entry,playerId:''}},'admin-a'),/ID/);
 delete state.entries[0].room;delete state.entries[0].playerId;
 assert.equal(view(state).entries[0].remaining,1500000);
});
test('manager statistics attribute reserved deposits to the taker, track returns separately and reconcile with totals',()=>{
 let state=create();const id=requestId(1);
 state=applyOperation(state,{action:'reserve',requestId:requestId(70),entryId:id,amount:500000},'taker',1000,'Первый менеджер').state;
 state=applyOperation(state,{action:'confirm-reservation',amount:500000,depositorId:'player123',depositorRoom:'P21',requestId:requestId(71),entryId:id,reservationId:requestId(70)},'confirmer',2000,'Подтверждающий').state;
 state=applyOperation(state,{action:'return',requestId:requestId(72),entryId:id,amount:200000},'second',3000,'Второй менеджер').state;
 state=applyOperation(state,{action:'reserve',requestId:requestId(73),entryId:id,amount:100000},'second',4000,'Второй менеджер').state;
 let stats=view(state).statistics;assert.equal(stats.managers.length,2);
 const first=stats.managers.find(m=>m.id==='taker'),second=stats.managers.find(m=>m.id==='second');
 assert.equal(first.deposits,500000);assert.equal(first.destinations[0].amount,500000);assert.equal(second.deposits,0);assert.equal(second.returned,200000);assert.equal(second.reserved,100000);
 assert.equal(stats.managers.reduce((s,m)=>s+m.deposits,0),stats.deposits);assert.equal(stats.managers.reduce((s,m)=>s+m.returned,0),stats.returned);
 state=applyOperation(state,{action:'void',requestId:requestId(74),entryId:id,paymentId:requestId(71)},'confirmer').state;
 stats=view(state).statistics;assert.equal(stats.deposits,0);assert.equal(stats.managers.some(m=>m.id==='taker'),false);
});

test('depositor ID survives reservation confirmation and API retry',async()=>{
 const a=apiSetup();await a.call({action:'create',requestId:requestId(1),entry});
 const reserve={action:'reserve',requestId:requestId(80),entryId:requestId(1),amount:100000,depositorId:'9007199254740993123'};
 const saved=await a.call(reserve);assert.equal(saved.data.entries[0].reservations[0].depositorId,reserve.depositorId);
 const confirmed=await a.call({action:'confirm-reservation',amount:100000,depositorRoom:'P21',requestId:requestId(81),entryId:requestId(1),reservationId:requestId(80)});
 assert.equal(confirmed.data.entries[0].payments[0].depositorId,reserve.depositorId);
 assert.equal((await a.call({...reserve,requestId:requestId(82),depositorId:'<invalid>'})).statusCode,400);
});

test('USDT withdrawal recognizes thousands, preceding ID and wallet and saves without bank details',()=>{
 const raw='Вывод 15к\nС покер 21\n655861 айди\nUSDT\nTSaMfZDt41PKCjk5oxcNWBdCXZH8V8HDRe\nTron TRC20';
 const p=parser.parse(raw);assert.equal(p.amount,1500000);assert.equal(p.playerId,'655861');assert.equal(p.room,'P21');assert.equal(p.paymentType,'usdt');assert.equal(p.network,'TRC20');assert.equal(p.wallet,'TSaMfZDt41PKCjk5oxcNWBdCXZH8V8HDRe');assert.deepEqual(p.warnings,[]);
 const create={action:'create',requestId:requestId(90),entry:{...p,total:p.amount}};
 const state=applyOperation(null,create,'admin-a').state;assert.equal(state.entries[0].wallet,p.wallet);assert.equal(state.entries[0].recipient,'ID 655861');assert.equal(view(state).entries[0].remaining,1500000);
 assert.throws(()=>applyOperation(state,{...create,requestId:requestId(91)},'admin-b'),/уже есть/);
 assert.throws(()=>applyOperation(null,{...create,entry:{...create.entry,wallet:'bad-address'}},'admin-a'),/кошелёк/);
 assert.equal(parser.money('15к'),1500000);assert.equal(parser.money('1,5k'),150000);
 assert.equal(parser.parse('айди\nUSDT').playerId,'');
});

test('withdrawal amount ignores a separated к before the source room',()=>{
 const p=parser.parse('Вывести 5000 к с Х покер id 4307998\n\nПо номеру телефона 89064333905 СБЕРБАНК');
 assert.equal(p.amount,500000);assert.equal(p.room,'X');assert.equal(p.playerId,'4307998');assert.equal(p.phone,'+79064333905');assert.equal(p.bank,'СБЕРБАНК');
 assert.equal(parser.parse('Вывести 5к с Х покер id 4307998').amount,500000);
 assert.equal(parser.parse('Вывести 5 к').amount,500000);
});

test('club IDs identify four rooms without replacing the player ID',()=>{
 for(const [club,room] of Object.entries({'758417':'P21','1786376':'X','19645':'Supr','1004444':'PP'})){
  const p=parser.parse('айди клуба '+club+'\n655861 айди\nВывод 15к');assert.equal(p.room,room);assert.equal(p.playerId,'655861');assert.equal(p.amount,1500000);
  assert.equal(parser.parse('ID клуба: '+club).playerId,'');assert.equal(parser.parse(club).room,room);
 }
 assert.equal(parser.parse('Хпокер\nID: 123456').room,'X');
 assert.equal(parser.parse('ППпокер').room,'PP');
 const conflict=parser.parse('Хпокер\nайди клуба 19645');assert.equal(conflict.room,'');assert.ok(conflict.warnings.some(w=>w.includes('не совпадают')));
});
test('recognizes compact rouble suffix after phone without consuming phone digits',()=>{
 const p=parser.parse('Айди клуба 758417 мой айди 603371 банк газпромбанк 89834425169  3000р');
 assert.equal(p.amount,300000);assert.equal(p.room,'P21');assert.equal(p.playerId,'603371');assert.equal(p.bank,'газпромбанк');assert.equal(p.phone,'+79834425169');
 assert.equal(parser.parse('+79991234567 3000р').amount,300000);
 assert.equal(parser.parse('3000р.').amount,300000);
 assert.equal(parser.parse('3000реквизит').amount,null);
});

test('single recipient name after inline phone is recognized without taking the greeting',()=>{
 const p=parser.parse('Добрый день вывод 4000руб id 347414 Тинькофф +79213169590 Вадим');
 assert.equal(p.recipient,'Вадим');assert.equal(p.amount,400000);assert.equal(p.playerId,'347414');assert.equal(p.phone,'+79213169590');
 assert.equal(parser.parse('Добрый день вывод 4000руб id 347414 Тинькофф +79213169590').recipient,'');
 assert.equal(parser.parse('Здравствуйте, можно вывести 8000\n+79253239894 Тинькофф Саян Баирович').recipient,'Саян Баирович');
});

test('unlabelled leading amount is distinct from club, player and phone numbers',()=>{
 const p=parser.parse('4000, клуб 758417, мой 892420, банк Инго, 89233283889');
 assert.equal(p.amount,400000);assert.equal(p.playerId,'892420');assert.equal(p.room,'P21');assert.equal(p.bank,'Инго');assert.equal(p.phone,'+79233283889');
 assert.equal(parser.parse('758417, клуб 758417').amount,null);
 assert.equal(parser.parse('89233283889, банк Инго').amount,null);
});

test('bare player ID and phone stay separate instead of forming a bank card',()=>{
 const p=parser.parse('Можно плиз вывести 3к\n642453 89600989957 только юмани');
 assert.equal(p.amount,300000);assert.equal(p.playerId,'642453');assert.equal(p.phone,'+79600989957');assert.equal(p.card,'');assert.equal(p.bank,'юмани');
 assert.equal(parser.parse('2202 2002 1234 5678').card,'2202200212345678');
 assert.equal(parser.parse('2202200212345678').card,'2202200212345678');
});

test('polite imperative withdrawal request separates amount, card and player ID',()=>{
 const p=parser.parse('Выведите пожалуйста 3500 на 2204 1801 2754 7347 id 253005Ъ');
 assert.equal(p.amount,350000);assert.equal(p.card,'2204180127547347');assert.equal(p.playerId,'253005');
 assert.equal(parser.parse('Выведите, пожалуйста, 3500 на карту').amount,350000);
});

test('known standalone club IDs separate adjacent amount and player ID before card detection',()=>{
 for(const [club,room] of Object.entries({'758417':'P21','1786376':'X','19645':'Supr','1004444':'PP'})){
  const p=parser.parse('Вывод 11000 '+club+' 415678 переводить на сбер 89001848485');
  assert.equal(p.amount,1100000);assert.equal(p.room,room);assert.equal(p.playerId,'415678');assert.equal(p.phone,'+79001848485');assert.equal(p.card,'');
 }
 assert.equal(parser.parse('ID 17584172').room,'');
 assert.equal(parser.parse('Вывод 3500 на 2204 1801 2754 7347 id 253005').card,'2204180127547347');
});

test('sentence context recognizes alternative banks and a local ten-digit mobile number',()=>{
 const p=parser.parse('Вывод нужен 16к на сбер и т банк 9091849816, спасибо');
 assert.equal(p.amount,1600000);assert.equal(p.phone,'+79091849816');assert.equal(p.card,'');assert.equal(p.bank,'сбер / т банк');
 assert.equal(parser.parse('Вывод 16к ID 9091849816').phone,'');
 assert.equal(parser.parse('Вывод 16к на сбер 9091849816').phone,'+79091849816');
});

test('bare six-digit player ID before club is distinct from usual withdrawal amounts',()=>{
 const p=parser.parse('4000, 676837, 758417 ОЗОН БАНК 89831399622');
 assert.equal(p.amount,400000);assert.equal(p.playerId,'676837');assert.equal(p.room,'P21');assert.equal(p.phone,'+79831399622');assert.equal(p.card,'');assert.equal(p.bank,'ОЗОН БАНК');
 for(const amount of ['4000','50000','100000']){const parsed=parser.parse(amount+', 676837, 758417 ОЗОН БАНК 89831399622');assert.equal(parsed.amount,Number(amount)*100);assert.equal(parsed.playerId,'676837');}
 assert.equal(parser.parse('4000, 758417 ОЗОН БАНК 89831399622').playerId,'');
});

test('polite withdrawal with from-ID and recipient initial recognizes all fields',()=>{
 const p=parser.parse('Ясно извините!выведите пожалуйста 6000 с 778130 на +79967261926 Т банк Мария К.');
 assert.equal(p.amount,600000);assert.equal(p.playerId,'778130');assert.equal(p.recipient,'Мария К.');assert.equal(p.phone,'+79967261926');assert.equal(p.bank,'Т банк');assert.equal(p.card,'');
});

test('deposit destination room is separate from withdrawal room and survives confirmation',async()=>{
 const a=apiSetup();await a.call({action:'create',requestId:requestId(1),entry});
 const reserve={action:'reserve',requestId:requestId(95),entryId:requestId(1),amount:100000,depositorId:'456789',depositorRoom:'X'};
 const saved=await a.call(reserve);assert.equal(saved.statusCode,200);assert.equal(saved.data.entries[0].reservations[0].depositorRoom,'X');assert.equal(saved.data.entries[0].room,'P21');
 const confirmed=await a.call({action:'confirm-reservation',amount:100000,requestId:requestId(96),entryId:requestId(1),reservationId:requestId(95)});assert.equal(confirmed.data.entries[0].payments[0].depositorRoom,'X');
 assert.equal((await a.call({...reserve,requestId:requestId(97),depositorRoom:'bad'})).statusCode,400);
 assert.equal((await a.call({...reserve,requestId:requestId(98),depositorId:''})).statusCode,400);
});

test('only owner can delete a payout; removed rows and statistics disappear while audit survives',async()=>{
 const a=apiSetup();await a.call({action:'create',requestId:requestId(1),entry});
 const operation={action:'delete',requestId:requestId(100),entryId:requestId(1)};
 assert.equal((await a.call(operation,'admin-b')).statusCode,403);
 assert.equal((await a.call({action:'list'},'admin-b')).data.permissions.canDelete,false);
 const deleted=await a.call(operation,'388008256');assert.equal(deleted.statusCode,200);assert.equal(deleted.data.entries.length,0);assert.equal(deleted.data.totals.total,0);
 assert.equal((await a.call(operation,'388008256')).statusCode,200);
 let state=create();assert.throws(()=>applyOperation(state,operation,'admin-a'),/главному/);
 state=applyOperation(state,operation,'388008256',12345,'Владелец',{canDelete:true}).state;
 assert.equal(state.entries[0].deletedBy,'388008256');assert.equal(state.entries[0].deletedAt,12345);
 assert.throws(()=>applyOperation(state,{action:'reserve',requestId:requestId(101),entryId:requestId(1),amount:100},'admin-a'),/удалён/);
 assert.equal(applyOperation(state,{action:'create',requestId:requestId(102),entry},'admin-a').state.entries.length,2);
});

test('second verified owner account receives deletion permission, managers do not',async()=>{
 const a=apiSetup();await a.call({action:'create',requestId:requestId(1),entry});
 assert.equal((await a.call({action:'list'},'5053253480')).data.permissions.canDelete,true);
 assert.equal((await a.call({action:'list'},'admin-b')).data.permissions.canDelete,false);
 assert.equal((await a.call({action:'delete',requestId:requestId(110),entryId:requestId(1)},'5053253480')).statusCode,200);
});

test('manual channels keep income and outgoing with room, player and manager and audited cancellation',()=>{
 let state=create();const op={action:'channel-operation',requestId:requestId(120),channelId:'runex',direction:'income',amount:400000,room:'X',playerId:'123456'};
 const now=Date.parse('2026-10-18T08:00:00+07:00');state=applyOperation(state,op,'admin-a',now,'Аня').state;
 state=applyOperation(state,{...op,requestId:requestId(121),direction:'outgoing',amount:100000},'admin-b',now,'Вика').state;
 let data=view(state,now);assert.equal(data.channelOperations.length,2);assert.equal(data.statistics.deposits,400000);assert.equal(data.statistics.outgoing,100000);assert.equal(data.paymentForms.providers.find(p=>p.id==='runex').total,400000);assert.equal(data.paymentForms.providers.find(p=>p.id==='runex').outgoing,100000);
 assert.equal(data.statistics.managers.find(m=>m.id==='admin-a').deposits,400000);assert.equal(data.statistics.managers.find(m=>m.id==='admin-b').outgoing,100000);
 assert.equal(applyOperation(state,op,'admin-a').duplicate,true);
 assert.throws(()=>applyOperation(state,{...op,requestId:requestId(122),room:''},'admin-a'),/рум/);
 assert.throws(()=>applyOperation(state,{...op,requestId:requestId(122),channelId:'bad'},'admin-a'),/направление/);
 state=applyOperation(state,{action:'void-channel-operation',requestId:requestId(123),operationId:requestId(120)},'admin-a',now).state;
 data=view(state,now);assert.equal(data.statistics.deposits,0);assert.equal(data.channelOperations.length,2);assert.equal(data.paymentForms.providers.find(p=>p.id==='runex').total,0);
});
test('manual channel API retries after lost response keep one entry',async()=>{
 const a=apiSetup(),op={action:'channel-operation',requestId:requestId(125),channelId:'exchip',direction:'outgoing',amount:100000,room:'PP',playerId:'789123'};
 a.lose();assert.equal((await a.call(op)).statusCode,503);const retry=await a.call(op);assert.equal(retry.statusCode,200);assert.equal(retry.data.channelOperations.length,1);assert.equal(retry.data.channelOperations[0].playerId,'789123');
 assert.equal((await a.call({...op,requestId:requestId(126),playerId:''})).statusCode,400);
});

test('transfer saves both room accounts atomically, retries once and cancels both sides',()=>{
 const body={action:'transfer',requestId:requestId(700),playerName:'Пряник',profileKey:'P21|398176',fromRoom:'P21',fromPlayerId:'398176',toRoom:'X',toPlayerId:'2728933',amount:125050,note:'Между румами'};
 const now=Date.now();const state=applyOperation(null,body,'admin-a',now).state;
 assert.equal(state.channelOperations.length,2);
 assert.ok(state.channelOperations.every(r=>r.playerName==='Пряник'));
 assert.deepEqual(state.channelOperations.map(r=>[r.room,r.playerId,r.direction,r.amount]),[['P21','398176','outgoing',125050],['X','2728933','income',125050]]);
 assert.equal(applyOperation(state,body,'admin-a',now).state.channelOperations.length,2);
 const result=view(state,now),channel=result.paymentForms.providers.find(p=>p.id==='transfer');
 assert.equal(channel.total,125050);assert.equal(channel.outgoing,125050);
 assert.equal(result.statistics.deposits,0);assert.equal(result.statistics.outgoing,0);
 const cancelled=applyOperation(state,{action:'void-channel-operation',operationId:state.channelOperations[0].id,requestId:requestId(701)},'admin-a',now+1).state;
 assert.ok(cancelled.channelOperations.every(r=>r.voidedAt));
 assert.equal(view(cancelled,now+1).paymentForms.providers.find(p=>p.id==='transfer').total,0);
 assert.throws(()=>applyOperation(null,{...body,toRoom:'P21',toPlayerId:'123'},'admin-a'),/разные румы/);
 assert.throws(()=>applyOperation(null,{...body,toRoom:''},'admin-a'),/рум/);
 assert.throws(()=>applyOperation(null,{...body,toPlayerId:''},'admin-a'),/ID/);
});

test('cash withdrawal statistic counts placed totals including archive, with Exchip outgoing separate',()=>{
 let state=create();state.entries[0].archived=true;
 state=applyOperation(state,{action:'channel-operation',requestId:requestId(710),channelId:'exchip',direction:'outgoing',room:'X',playerId:'77',amount:12300},'admin-a').state;
 const stats=view(state).statistics;
 assert.equal(stats.cashWithdrawals,entry.total);assert.equal(stats.exchipWithdrawals,12300);
 state.entries[0].deletedAt=Date.now();assert.equal(view(state).statistics.cashWithdrawals,0);
 state.channelOperations[0].voidedAt=Date.now();assert.equal(view(state).statistics.exchipWithdrawals,0);
});

test('bank withdrawal accepts an empty recipient and still validates payment details',()=>{
 const body={action:'create',requestId:requestId(720),entry:{...entry,recipient:''}};
 const state=applyOperation(null,body,'admin-a').state;
 assert.equal(state.entries[0].recipient,'');assert.equal(view(state).entries[0].total,entry.total);
 assert.throws(()=>applyOperation(null,{...body,entry:{...body.entry,phone:'',card:'',paymentLink:''}},'admin-a'),/карту, телефон/);
 const parsed=parser.parse('Т-банк 8-999-999-8855 Сумма 1 ID 123353 Покер21');
 assert.ok(!parsed.warnings.some(w=>/получател/i.test(w)));
});

test('Prodamus manual income updates provider and statistics once and supports cancellation',()=>{
 const now=Date.now(),body={action:'channel-operation',requestId:requestId(730),channelId:'prodamus',direction:'income',room:'P21',playerId:'777',amount:150000};
 const state=applyOperation(null,body,'anna',now).state;
 const result=view(state,now);assert.equal(result.paymentForms.providers.filter(p=>p.id==='prodamus').length,1);assert.equal(result.paymentForms.providers.find(p=>p.id==='prodamus').total,150000);assert.equal(result.statistics.deposits,150000);
 assert.equal(applyOperation(state,body,'anna',now).state.channelOperations.length,1);
 assert.throws(()=>applyOperation(null,{...body,direction:'outgoing'},'anna',now),/только приход/);
 const cancelled=applyOperation(state,{action:'void-channel-operation',requestId:requestId(731),operationId:body.requestId},'anna',now+1).state;
 assert.equal(view(cancelled,now+1).statistics.deposits,0);
 assert.equal(view(state,now+86400000).paymentForms.providers.find(p=>p.id==='prodamus').total,null);
});
test('Prodamus stores nominal credit with gross audit amount and historical rows use the same nominal totals',()=>{
 const now=Date.now();
 for(const [gross,nominal] of [[218000,200000],[110000,100000],[165000,150000]]){
  const body={action:'channel-operation',requestId:requestId(900+gross),channelId:'prodamus',direction:'income',room:'Supr',playerId:'1611851',amount:gross};
  const state=applyOperation(null,body,'anna',now).state;
  assert.equal(state.channelOperations[0].amount,nominal);assert.equal(state.channelOperations[0].grossAmount,gross);
  const old={...state,channelOperations:[{...state.channelOperations[0],amount:gross}]},result=view(old,now);
  assert.equal(result.channelOperations[0].amount,nominal);assert.equal(result.statistics.deposits,nominal);
  assert.equal(result.paymentForms.providers.find(p=>p.id==='prodamus').total,nominal);assert.equal(old.channelOperations[0].amount,gross);
  const pending={revision:0,entries:[],requests:[],paymentFormPayments:[{id:'paid',providerId:'prodamus',status:'confirmed',amount:gross,confirmedAt:now}]};
  const recorded=applyOperation(pending,{...body,prodamusPaymentId:'paid',amount:nominal},'anna',now).state;
  assert.equal(recorded.channelOperations[0].amount,nominal);assert.equal(recorded.paymentFormPayments[0].amount,gross);
 }
});

test('reserve without identity requires depositor room and ID only on payment confirmation',()=>{
 const id=requestId(1),reserveId=requestId(740);let state=create();
 state=applyOperation(state,{action:'reserve',requestId:reserveId,entryId:id,amount:50000},'admin-a').state;
 assert.equal(state.entries[0].reservations[0].depositorId,'');
 const confirm={action:'confirm-reservation',amount:50000,requestId:requestId(741),entryId:id,reservationId:reserveId};
 assert.throws(()=>applyOperation(state,confirm,'admin-a'),/рум/);
 assert.throws(()=>applyOperation(state,{...confirm,depositorRoom:'X'},'admin-a'),/ID/);
 const body={...confirm,depositorRoom:'X',depositorId:'123353'};const saved=applyOperation(state,body,'admin-a').state;
 assert.equal(saved.entries[0].payments[0].depositorId,'123353');assert.equal(saved.entries[0].payments[0].depositorRoom,'X');
 assert.equal(applyOperation(saved,body,'admin-a').state.entries[0].payments.length,1);
});

test('split payment confirms once with exact allocation total and cancels as one payment',()=>{
 const id=requestId(1),reserveId=requestId(750);let state=create();state=applyOperation(state,{action:'reserve',requestId:reserveId,entryId:id,amount:100000},'admin-a').state;
 const confirm={action:'confirm-reservation',amount:100000,requestId:requestId(751),entryId:id,reservationId:reserveId,allocations:[{depositorId:'111',depositorRoom:'P21',amount:40000},{depositorId:'222',depositorRoom:'X',amount:60000}]};
 assert.throws(()=>applyOperation(state,{...confirm,allocations:[{...confirm.allocations[0],amount:1},confirm.allocations[1]]},'admin-a'),/совпадать/);
 assert.throws(()=>applyOperation(state,{...confirm,allocations:[{...confirm.allocations[0],depositorRoom:''},confirm.allocations[1]]},'admin-a'),/рум/);
 assert.throws(()=>applyOperation(state,{...confirm,allocations:[{...confirm.allocations[0],depositorId:''},confirm.allocations[1]]},'admin-a'),/ID/);
 state=applyOperation(state,confirm,'admin-a').state;
 assert.deepEqual(state.entries[0].payments[0].allocations,confirm.allocations);assert.equal(view(state).statistics.deposits,100000);
 assert.equal(applyOperation(state,confirm,'admin-a').state.entries[0].payments.length,1);
 state=applyOperation(state,{action:'void',requestId:requestId(752),entryId:id,paymentId:confirm.requestId},'admin-a').state;assert.equal(view(state).statistics.deposits,0);assert.equal(view(state).entries[0].remaining,entry.total);
});

test('every income channel supports exact split amounts, retry and audited cancellation',()=>{
 for(const channelId of ['prodamus','runex','exchip','r-crypto','other']){
  const body={action:'channel-operation',note:'Разделённый приход',requestId:requestId('split_'+channelId),channelId,direction:'income',amount:100000,allocations:[{depositorId:'11',depositorRoom:'P21',amount:30000},{depositorId:'22',depositorRoom:'PP',amount:70000}]};
  let state=applyOperation(null,body,'admin-a').state;assert.deepEqual(state.channelOperations[0].allocations,body.allocations);assert.equal(view(state).statistics.deposits,100000);assert.equal(view(state).paymentForms.providers.find(p=>p.id===channelId).total,100000);
  assert.equal(applyOperation(state,body,'admin-a').state.channelOperations.length,1);
  assert.throws(()=>applyOperation(null,{...body,amount:99999},'admin-a'),/совпадать/);
  state=applyOperation(state,{action:'void-channel-operation',requestId:requestId('cancel_'+channelId),operationId:body.requestId},'admin-a').state;assert.equal(view(state).statistics.deposits,0);
 }
});

test('statistics display Anna and Vika by account ID even for old saved names',()=>{
 const state=create();state.entries[0].payments=[{id:'anna-old',amount:10000,createdBy:'tg_2144406710',createdByName:'aany92',createdAt:1},{id:'vika-old',amount:20000,createdBy:'tg_1897001087',createdByName:'Администратор',createdAt:2}];
 const managers=view(state).statistics.managers;
 assert.equal(managers.find(m=>m.id==='tg_2144406710').name,'Аня');assert.equal(managers.find(m=>m.id==='tg_1897001087').name,'Вика');
 const saved=applyOperation(null,{action:'create',entry,requestId:requestId(780)},'tg_2144406710',Date.now(),'aany92').state;
 assert.equal(saved.entries[0].createdByName,'Аня');
});

test('withdrawal summary filters cards by operational creation date and reconciles current statuses',()=>{
 let state=create();state.entries[0].createdAt=Date.parse('2026-10-18T03:00:00Z');
 state.entries[0].payments=[{id:'paid',amount:350000,createdAt:Date.parse('2026-10-18T10:00:00Z')}];state.entries[0].returns=[{id:'returned',amount:100000,createdAt:Date.parse('2026-10-18T11:00:00Z')}];state.entries[0].archived=true;
 const now=Date.parse('2026-10-18T12:00:00Z');const w=view(state,now,{preset:'custom',from:'2026-10-18',to:'2026-10-18'}).statistics.withdrawals;
 assert.equal(w.total,entry.total);assert.equal(w.paid,350000);assert.equal(w.returned,100000);assert.equal(w.total,w.paid+w.returned+w.remaining);
 assert.equal(view(state,now,{preset:'custom',from:'2026-10-17',to:'2026-10-17'}).statistics.withdrawals.total,0);
});

test('today report follows Moscow 06:00 boundary',()=>{
 const {statisticsRange}=require('../lib/admin-deposits');
 const before=statisticsRange({preset:'today'},Date.parse('2026-10-18T02:59:59Z'));
 const after=statisticsRange({preset:'today'},Date.parse('2026-10-18T03:00:00Z'));
 assert.equal(before.from,'2026-10-17');assert.equal(after.from,'2026-10-18');assert.equal(after.start,Date.parse('2026-10-18T03:00:00Z'));assert.equal(after.end,Date.parse('2026-10-19T03:00:00Z'));
});

test('player report separates room IDs, attributes splits, matches known report nicknames and reconciles totals',()=>{
 let state=create();state.entries[0].playerId='108754';state.entries[0].payments=[{id:'payment',amount:100000,createdAt:1,allocations:[{depositorId:'108754',depositorRoom:'P21',amount:30000},{depositorId:'108754',depositorRoom:'X',amount:70000}]}];
 state.channelOperations=[{id:'manual',channelId:'prodamus',direction:'income',room:'Supr',playerId:'456',amount:20000,createdAt:2},{id:'cancelled',channelId:'runex',direction:'income',room:'X',playerId:'bad',amount:900000,createdAt:2,voidedAt:3},{id:'out',channelId:'exchip',direction:'outgoing',room:'X',playerId:'108754',amount:10000,createdAt:2},{id:'transfer',channelId:'transfer',transferId:'internal',direction:'income',room:'P21',playerId:'108754',amount:50000,createdAt:2}];
 const stats=view(state).statistics,players=stats.players;
 assert.equal(players.find(p=>p.room==='P21'&&p.playerId==='108754').nick,'Sobyanin');assert.equal(players.find(p=>p.room==='X'&&p.playerId==='108754').nick,'');
 assert.equal(players.find(p=>p.room==='P21'&&p.playerId==='108754').withdrawals,100000);
 assert.equal(players.reduce((s,p)=>s+p.deposits,0),stats.deposits);assert.equal(players.reduce((s,p)=>s+p.withdrawals,0),stats.outgoing);assert.ok(!players.some(p=>p.playerId==='bad'));
 assert.equal(view(state,Date.now(),{preset:'today'}).statistics.players.length,0);
});

test('Vika operations remain attributed by verified account ID despite generic display name',()=>{
 const body={action:'channel-operation',requestId:requestId(790),channelId:'prodamus',direction:'income',room:'X',playerId:'123',amount:250000};
 const state=applyOperation(null,body,'tg_1897001087',Date.now(),'Администратор').state;
 assert.equal(state.channelOperations[0].createdByName,'Вика');const managers=view(state).statistics.managers;assert.equal(managers.find(m=>m.id==='tg_1897001087').deposits,250000);assert.equal(managers[0].name,'Вика');
});

test('report always shows Anna and Vika and hides unrelated zero columns',()=>{
 const source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),fn=source.slice(source.indexOf('  function reportManagers('),source.indexOf('  function managerAmounts('));const context={};vm.createContext(context);vm.runInContext(fn,context);
 const rows=context.reportManagers([{id:'tg_2144406710',name:'aany92',deposits:1000},{id:'tg_388008256',name:'Администратор',deposits:0,outgoing:1}]);
 assert.deepEqual(Array.from(rows,m=>m.name),['Аня','Вика']);assert.equal(rows[0].deposits,1000);assert.equal(rows[1].deposits,0);
 const vika=context.reportManagers([{id:'tg_1897001087',name:'Администратор',deposits:3000}]);assert.equal(vika[1].name,'Вика');assert.equal(vika[1].deposits,3000);
});

test('room summary adds player deposits and withdrawals within each room',()=>{
 const source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),fn=source.slice(source.indexOf('  function roomStatisticsHtml('),source.indexOf('  function playerStatisticsHtml('));
 const ctx={depositRooms:[['P21','Покер21'],['X','Хпокер']],esc:String,money:n=>String(n)};vm.createContext(ctx);vm.runInContext(fn,ctx);
 const html=ctx.roomStatisticsHtml([{room:'P21',deposits:100,withdrawals:200},{room:'P21',deposits:50,withdrawals:30},{room:'X',deposits:20,withdrawals:10}]);
 assert.match(html,/Покер21<\/th><td>150<\/td><td>230<\/td>/);assert.match(html,/Хпокер<\/th><td>20<\/td><td>10<\/td>/);
});

test('copied report groups payment providers once and reconciles deposit categories',()=>{
 const source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8');
 const fn=source.slice(source.indexOf('  function reportCopyText('),source.indexOf('  function statisticsHtml('));
 const context={money:n=>(Number(n||0)/100).toLocaleString('ru-RU')+' ₽'};vm.createContext(context);vm.runInContext(fn,context);
 const stats={deposits:6800000,destinations:[{id:'withdrawals',amount:3800000},{id:'payment-links',amount:null},{id:'prodamus',title:'Продамус',amount:700000},{id:'runex',amount:2300000},{id:'exchip',amount:0},{id:'r-crypto',amount:0},{id:'other',amount:0},{id:'transfer',amount:0},{id:'all-friends',amount:null}],cashWithdrawals:3600000,returned:100000,exchipWithdrawals:100,managers:[{reserved:0}]};
 const plain=s=>s.replace(/\u00a0/g,' ');
 assert.equal(plain(context.reportCopyText(stats)), 'Отчёт\nЗа всё время · включая архив\n\nВся детализация отчёта:\nДепозит: 68 000 ₽\nНа выводы: 38 000 ₽\nВ платёжки: 7 000 ₽\n  - Продамус: 7 000 ₽\nРунекс: 23 000 ₽\nЭксчип бот: 0 ₽\nРоман Крипта: 0 ₽\nДругое: 0 ₽\nПеревод: 0 ₽\n\nВыводы Эксчип: 1 ₽\nВывод снятия с кассы: 36 000 ₽\nЧаевые: 0 ₽\nВсего снято с чаевыми: 36 000 ₽\nВозвраты в кассу: 1 000 ₽\nБонусы: 0 ₽\nЗаморожено: 0 ₽');
 stats.destinations.push({id:'future-provider',title:'Новый сервис',amount:20000});stats.deposits+=20000;
 assert.match(plain(context.reportCopyText(stats)),/В платёжки: 7 200 ₽\n  - Продамус: 7 000 ₽\n  - Новый сервис: 200 ₽/);
 stats.otherCategories=[{title:'Наличные\nв клубе',amount:10000}];
 assert.match(context.reportCopyText(stats),/  - Наличные в клубе: 100 ₽/);
});

test('other comment categories use only confirmed income in selected period',()=>{
 const now=Date.parse('2026-10-18T10:00:00Z');let state={entries:[],channelOperations:[],requests:[]};
 for(const [i,note,direction,at] of [[1,'Наличные','income',now],[2,'Наличные','income',now],[3,'Старое','income',now-86400000],[4,'Расход','outgoing',now],[5,'Отменено','income',now],[6,'','income',now]]){
  state=applyOperation(state,{action:'channel-operation',requestId:requestId(800+i),channelId:'other',direction,room:'P21',playerId:'123',amount:10000,note},'admin-a',at,'Администратор',{canDelete:!note}).state;
 }
 state.channelOperations.find(r=>r.note==='Отменено').voidedAt=now;
 const stats=view(state,now,{preset:'today'}).statistics;
 assert.deepEqual(stats.otherCategories,[{title:'Наличные',amount:20000},{title:'Без комментария',amount:10000}]);
 assert.equal(stats.otherCategories.reduce((s,r)=>s+r.amount,0),stats.destinations.find(r=>r.id==='other').amount);
});

test('owner edits other managers’ channel records with audit, retry protection and recalculated reports',()=>{
 const at=Date.now(),original={action:'channel-operation',requestId:requestId(901),channelId:'runex',direction:'income',room:'X',playerId:'2000',amount:411086200,note:'ошибка'};
 let state=applyOperation(null,original,'vika',at,'Вика').state;
 const edit={action:'edit-channel-operation',requestId:requestId(902),operationId:requestId(901),editVersion:0,amount:200000,room:'X',playerId:'4110862',note:'Исправлено'};
 assert.throws(()=>applyOperation(state,edit,'manager',at),e=>e.status===403);
 state=applyOperation(state,edit,'owner',at+1,'Владелец',{canDelete:true}).state;
 const row=state.channelOperations[0];assert.equal(row.playerId,'4110862');assert.equal(row.amount,200000);assert.equal(row.createdBy,'vika');assert.equal(row.createdAt,at);
 assert.equal(row.edits[0].before.amount,411086200);assert.equal(row.edits[0].before.playerId,'2000');assert.equal(row.edits[0].by,'owner');
 assert.equal(view(state).statistics.deposits,200000);assert.equal(view(state).statistics.players[0].playerId,'4110862');
 assert.equal(applyOperation(state,edit,'owner',at+2,'Владелец',{canDelete:true}).duplicate,true);
 assert.throws(()=>applyOperation(state,{...edit,requestId:requestId(903)},'owner',at+2,'Владелец',{canDelete:true}),e=>e.status===409);
 const split={...edit,requestId:requestId(904),editVersion:1,allocations:[{amount:100000,depositorRoom:'X',depositorId:'4110862'},{amount:100000,depositorRoom:'P21',depositorId:'123'}]};
 state=applyOperation(state,split,'owner',at+3,'Владелец',{canDelete:true}).state;assert.equal(view(state).statistics.players.length,2);
 assert.throws(()=>applyOperation(state,{...edit,requestId:requestId(905),editVersion:2,amount:0},'owner',at+4,'Владелец',{canDelete:true}));
 state=applyOperation(state,{action:'void-channel-operation',requestId:requestId(906),operationId:requestId(901)},'owner',at+4).state;
 assert.throws(()=>applyOperation(state,{...edit,requestId:requestId(907),editVersion:2},'owner',at+5,'Владелец',{canDelete:true}),e=>e.status===409);
});

test('bonus accruals are separate from money, filtered by date, editable and cancellable',()=>{
 const now=Date.parse('2026-10-19T03:00:00Z'),body={action:'channel-operation',requestId:requestId(950),channelId:'bonuses',direction:'income',room:'X',playerId:'123',amount:50000,note:'Акция'};
 let state=applyOperation(null,body,'manager',now).state;
 const stats=view(state,now,{preset:'today'}).statistics;
 assert.equal(stats.bonuses,50000);assert.equal(stats.deposits,0);assert.equal(stats.outgoing,0);assert.equal(stats.players.length,0);assert.equal(stats.managers.length,0);assert.ok(!stats.destinations.some(d=>d.id==='bonuses'));
 assert.equal(view(state,now+86400000,{preset:'today'}).statistics.bonuses,0);
 assert.equal(view(state,now).paymentForms.providers.find(p=>p.id==='bonuses').total,50000);
 assert.equal(view(applyOperation(null,{...body,direction:'outgoing'},'manager',now).state).statistics.bonuses,-50000);
 state=applyOperation(state,{action:'edit-channel-operation',requestId:requestId(951),operationId:requestId(950),editVersion:0,room:'P21',playerId:'321',amount:25000,note:'Исправлено'},'owner',now+1,'Владелец',{canDelete:true}).state;
 assert.equal(view(state).statistics.bonuses,25000);assert.equal(view(state).statistics.deposits,0);
 state=applyOperation(state,{action:'void-channel-operation',requestId:requestId(952),operationId:requestId(950)},'manager',now+2).state;
 assert.equal(view(state).statistics.bonuses,0);assert.equal(state.channelOperations[0].edits[0].before.amount,50000);
});

test('payment manager filter separates verified accounts, periods and voids without changing all totals',()=>{
 const source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),fn=source.slice(source.indexOf('  function matchesPaymentManager('),source.indexOf('  function isAllFriendsOperation('));
 const data={paymentForms:{period:{start:10,end:20},providers:[{id:'runex',total:300,outgoing:50}]},channelOperations:[{channelId:'runex',direction:'income',amount:100,createdBy:'tg_2144406710',createdAt:10},{channelId:'runex',direction:'income',amount:200,createdBy:'1897001087',createdAt:11},{channelId:'runex',direction:'outgoing',amount:50,createdBy:'tg_1897001087',createdAt:12},{channelId:'runex',direction:'income',amount:999,createdBy:'tg_1897001087',createdAt:20},{channelId:'runex',direction:'income',amount:999,createdBy:'tg_1897001087',createdAt:12,voidedAt:13}]};
 const ctx={data,paymentManager:'all'};vm.createContext(ctx);vm.runInContext(fn,ctx);
 assert.equal(ctx.filteredPaymentForms(),data.paymentForms);ctx.paymentManager='2144406710';assert.equal(ctx.filteredPaymentForms().providers[0].total,100);
 ctx.paymentManager='1897001087';const v=ctx.filteredPaymentForms().providers[0];assert.equal(v.total,200);assert.equal(v.outgoing,50);assert.equal(data.paymentForms.providers[0].total,300);
 assert.equal(ctx.matchesPaymentManager({createdBy:'tg_2144406710'}),false);
});

test('payment summary counts confirmed payments by taker and channels without bonuses or transfers',()=>{
 const source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8');const fn=source.slice(source.indexOf('  function paymentFormsTotals('),source.indexOf('  function paymentFormsTotalsHtml('));
 const forms={period:{start:10,end:20},providers:[{id:'runex',total:200},{id:'prodamus',total:100},{id:'transfer',total:999},{id:'bonuses',total:999}]};
 const ctx={data:{entries:[{reservations:[{id:'r',createdBy:'anna'}],payments:[{amount:1000,createdAt:10,createdBy:'vika',reservationId:'r'},{amount:500,createdAt:15,createdBy:'vika'},{amount:999,createdAt:20,createdBy:'anna'},{amount:999,createdAt:15,voidedAt:16}]}]},matchesPaymentManager:r=>r.createdBy==='anna'};vm.createContext(ctx);vm.runInContext(fn,ctx);
 assert.equal(ctx.paymentFormsTotals(forms).withdrawals,1000);assert.equal(ctx.paymentFormsTotals(forms).deposits,1300);
 ctx.matchesPaymentManager=()=>true;assert.equal(ctx.paymentFormsTotals(forms).withdrawals,1500);assert.equal(ctx.paymentFormsTotals(forms).deposits,1800);
});

test('player directory keeps room identities separate and recent depositors independent of recipients',()=>{
 const {depositPlayerDirectory}=require('../lib/deposit-player-directory');
 const state={entries:[{room:'X',playerId:'999',recipient:'Получатель',payments:[{depositorRoom:'X',depositorId:'123',createdAt:10},{createdAt:20,allocations:[{depositorRoom:'P21',depositorId:'123',amount:100},{depositorRoom:'X',depositorId:'456',amount:100}]},{depositorRoom:'X',depositorId:'bad',createdAt:99,voidedAt:100}]},{room:'X',playerId:'deleted',recipient:'Удалён',deletedAt:1}],channelOperations:[{room:'X',playerId:'123',direction:'income',createdAt:30,channelId:'runex'},{room:'X',playerId:'bonusOnly',direction:'income',createdAt:99,channelId:'bonuses'},{room:'X',playerId:'cancelled',direction:'income',createdAt:99,voidedAt:100,channelId:'other'}]};
 const rows=depositPlayerDirectory(state),find=(room,id)=>rows.find(p=>p.room===room&&p.playerId===id);
 assert.equal(rows[0].room,'X');assert.equal(rows[0].playerId,'123');assert.equal(rows[0].lastUsedAt,30);assert.equal(rows[0].name,'');assert.equal(find('X','999').name,'Получатель');assert.equal(find('P21','123').lastUsedAt,20);assert.equal(find('X','456').lastUsedAt,20);
 for(const id of ['bad','deleted','bonusOnly','cancelled'])assert.ok(!find('X',id));
 assert.ok(rows.some(r=>r.room==='P21'&&r.nick));
});

test('player suggestions search nickname name and partial ID and show only recent on empty query',()=>{
 const source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),fn=source.slice(source.indexOf('  function playerChoices('),source.indexOf('  function playerChoicesHtml('));const ctx={data:{playerDirectory:[{room:'X',playerId:'4110862',name:'Иван',lastUsedAt:20},{room:'P21',playerId:'123',nick:'Туз',lastUsedAt:0}]}};
 ctx.data.recentPlayers=[ctx.data.playerDirectory[0]];vm.createContext(ctx);vm.runInContext(fn,ctx);assert.equal(ctx.playerChoices('').length,1);assert.equal(ctx.playerChoices('1086')[0].playerId,'4110862');assert.equal(ctx.playerChoices('ИВАН')[0].room,'X');assert.equal(ctx.playerChoices('туз')[0].room,'P21');assert.equal(ctx.playerChoices('missing').length,0);
});

test('Cooler Russian alias preserves Poker21 nickname and ID and is searchable',()=>{
 const rows=require('../lib/deposit-player-directory').depositPlayerDirectory({});
 const cooler=rows.find(p=>p.room==='P21'&&p.playerId==='286730');assert.equal(cooler.nick,'Coo1er91');assert.ok(cooler.aliases.includes('Кулер'));assert.ok(cooler.aliases.includes('NeCoo1er91'));
 const source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),fn=source.slice(source.indexOf('  function playerChoices('),source.indexOf('  function playerChoicesHtml('));const ctx={data:{playerDirectory:rows}};vm.createContext(ctx);vm.runInContext(fn,ctx);
 for(const query of ['кулер','КУЛ','Coo1er91','286730'])assert.ok(ctx.playerChoices(query).some(p=>p.playerId==='286730'&&p.room==='P21'));
});

test('all report nicknames and confirmed aliases remain searchable without merging IDs',()=>{
 const rows=require('../lib/deposit-player-directory').depositPlayerDirectory({}),source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),fn=source.slice(source.indexOf('  function playerChoices('),source.indexOf('  function playerChoicesHtml('));const ctx={data:{playerDirectory:rows}};vm.createContext(ctx);vm.runInContext(fn,ctx);
 for(const row of rows)for(const query of [row.nick,...row.aliases].filter(Boolean)){
  assert.ok(ctx.playerChoices(query).some(p=>p.room===row.room&&p.playerId===row.playerId),query+' → '+row.playerId);
 }
 for(const [query,id] of [['кулер','286730'],['ваар','590773'],['Pryanik','398176'],['бабник','256073'],['babnik','256073'],['pokermanki','208238'],['муж на час','512401'],['emil13','124128'],['  Coo1er 91!! ','286730']])assert.ok(ctx.playerChoices(query).some(p=>p.playerId===id),query);
 const frank=ctx.playerChoices('4ezzi');assert.ok(frank.some(p=>p.playerId==='720457'));assert.ok(frank.some(p=>p.playerId==='2188305'));
 assert.equal(ctx.playerChoices('несуществующийигрок123').length,0);
});

test('saved player accounts share nick across rooms, persist without payments and reject conflicting links',()=>{
 const body={action:'save-player-account',requestId:requestId(970),profileKey:'P21|286730',room:'X',playerId:'445566',nick:'Кулер'};
 let state=applyOperation(null,body,'manager',1000,'Вика').state;
 let result=view(state),account=result.playerDirectory.find(p=>p.room==='X'&&p.playerId==='445566');
 assert.equal(account.profileKey,'P21|286730');assert.equal(account.nick,'Coo1er91');assert.ok(account.aliases.includes('Кулер'));assert.equal(result.statistics.deposits,0);assert.equal(result.channelOperations.length,0);
 assert.equal(state.playerAccounts[0].createdBy,'manager');assert.equal(applyOperation(state,body,'manager',1001,'Вика').duplicate,true);
 state=applyOperation(state,{...body,requestId:requestId(971)},'manager',1002,'Вика').state;assert.equal(state.playerAccounts.length,1);
 assert.throws(()=>applyOperation(state,{...body,requestId:requestId(972),profileKey:'P21|398176'},'other',1003),e=>e.status===409);
 assert.throws(()=>applyOperation(state,{...body,requestId:requestId(973),room:'P21',playerId:'398176'},'other',1003),e=>e.status===409);
 state=applyOperation(state,{action:'save-player-account',requestId:requestId(974),room:'PP',playerId:'new123',nick:'Новый игрок'},'manager',1004).state;
 assert.equal(view(state).playerDirectory.find(p=>p.room==='PP'&&p.playerId==='new123').nick,'Новый игрок');
 state=applyOperation(state,{...body,requestId:requestId(975),profileKey:'PP|new123',room:'Supr',playerId:'new456'},'manager',1005).state;
 assert.equal(view(state).playerDirectory.find(p=>p.room==='Supr'&&p.playerId==='new456').nick,'Новый игрок');
 assert.throws(()=>applyOperation(state,{...body,requestId:requestId(976),profileKey:'X|absent'},'manager',1006));
 const source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),fn=source.slice(source.indexOf('  function playerChoices('),source.indexOf('  function playerChoicesHtml('));const ctx={data:{playerDirectory:view(state).playerDirectory}};vm.createContext(ctx);vm.runInContext(fn,ctx);
 assert.ok(ctx.playerChoices('кулер').some(p=>p.room==='P21'&&p.playerId==='286730'));assert.ok(ctx.playerChoices('кулер').some(p=>p.room==='X'&&p.playerId==='445566'));
});

test('API persists account links and forwards transfer names and owner edit versions',async()=>{
 const api=apiSetup();let response=await api.call({action:'save-player-account',requestId:requestId(980),profileKey:'P21|286730',room:'X',playerId:'445566',nick:'Кулер'});
 assert.equal(response.statusCode,200);assert.equal(response.data.playerDirectory.find(p=>p.room==='X'&&p.playerId==='445566').profileKey,'P21|286730');
 response=await api.call({action:'transfer',requestId:requestId(981),playerName:'Кулер',profileKey:'P21|286730',fromRoom:'P21',fromPlayerId:'286730',toRoom:'X',toPlayerId:'445566',amount:10000});assert.equal(response.statusCode,200);assert.ok(response.data.channelOperations.every(r=>r.playerName==='Coo1er91'));
 await api.call({action:'channel-operation',requestId:requestId(982),channelId:'runex',direction:'income',room:'X',playerId:'445566',amount:10000});
 response=await api.call({action:'edit-channel-operation',requestId:requestId(983),operationId:requestId(982),editVersion:0,room:'X',playerId:'445566',amount:20000},'388008256');
 assert.equal(response.statusCode,200);assert.equal(response.data.statistics.deposits,20000);
});

test('X-Poker export IDs get their real room instead of a generated Poker21 identity',()=>{
 const {depositPlayerDirectory,knownPlayerNick}=require('../lib/deposit-player-directory'),source=require('../lib/deposit-xpoker-players.json').players;
 const rows=depositPlayerDirectory({});assert.equal(Object.keys(source).length,138);
 for(const [id,nick] of Object.entries(source)){assert.ok(rows.some(p=>p.room==='X'&&p.playerId===id&&p.nick===nick),id);assert.ok(!rows.some(p=>p.room==='P21'&&p.playerId===id),'false P21 '+id);}
 assert.ok(rows.some(p=>p.room==='P21'&&p.playerId==='398176'&&p.nick==='Пряник'));assert.ok(rows.some(p=>p.room==='X'&&p.playerId==='2728933'&&p.aliases.includes('Пряник')));
 assert.equal(knownPlayerNick('P21','2728933'),'');assert.equal(knownPlayerNick('X','2728933'),'pryanik2la');
 const legacy=depositPlayerDirectory({playerAccounts:[{profileKey:'P21|2728933',room:'X',playerId:'extra123',nick:'pryanik2la',createdAt:100}]});
 assert.equal(legacy.find(p=>p.room==='X'&&p.playerId==='extra123').profileKey,'P21|398176');assert.ok(!legacy.some(p=>p.room==='P21'&&p.playerId==='2728933'));
 const sourceJs=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),fn=sourceJs.slice(sourceJs.indexOf('  function playerChoices('),sourceJs.indexOf('  function playerChoicesHtml('));const ctx={data:{playerDirectory:rows}};vm.createContext(ctx);vm.runInContext(fn,ctx);
 assert.ok(ctx.playerChoices('butovskiy').some(p=>p.room==='X'&&p.playerId==='4127179'));
});

test('Russian Lucky pronunciation finds both Lucky accounts and related nicknames without merging them',()=>{
 const rows=require('../lib/deposit-player-directory').depositPlayerDirectory({}),source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),fn=source.slice(source.indexOf('  function playerChoices('),source.indexOf('  function playerChoicesHtml('));const ctx={data:{playerDirectory:rows}};vm.createContext(ctx);vm.runInContext(fn,ctx);
 for(const query of ['лаки','ЛАКИ']){const found=ctx.playerChoices(query);for(const id of ['140093','425586'])assert.ok(found.some(p=>p.room==='P21'&&p.playerId===id),query+' '+id);assert.ok(found.some(p=>p.playerId==='948204'));}
 for(const query of ['лак из сак','лакисак']){const found=ctx.playerChoices(query);assert.ok(found.some(p=>p.room==='P21'&&p.playerId==='936923'));assert.ok(found.some(p=>p.room==='X'&&p.playerId==='3019341'));}
 assert.ok(ctx.playerChoices('лакибум').some(p=>p.playerId==='948204'));
});

test('transfers reject another player and same room even when the submitted name matches',()=>{
 const body={action:'transfer',requestId:requestId(990),profileKey:'P21|398176',playerName:'Пряник',fromRoom:'P21',fromPlayerId:'398176',toRoom:'X',toPlayerId:'2728933',amount:10000};
 const valid=applyOperation(null,body,'manager').state;
 assert.ok(valid.channelOperations.every(r=>r.profileKey==='P21|398176'));
 assert.throws(()=>applyOperation(null,{...body,toRoom:'P21',toPlayerId:'256073'},'manager'),/разные румы/);
 assert.throws(()=>applyOperation(null,{...body,toPlayerId:'3019341'},'manager'),/одного игрока/);
 assert.throws(()=>applyOperation(null,{...body,toPlayerId:'unknown123'},'manager'),/одного игрока/);
 assert.throws(()=>applyOperation(null,{...body,profileKey:'P21|286730'},'manager'),/одного игрока/);
 assert.equal(applyOperation(null,{...body,profileKey:''},'manager').state.channelOperations.length,2);
 const state=applyOperation(null,{action:'save-player-account',requestId:requestId(991),profileKey:'P21|398176',room:'PP',playerId:'pp123'},'manager').state;
 assert.equal(applyOperation(state,{...body,toRoom:'PP',toPlayerId:'pp123'},'manager').state.channelOperations.length,2);
});

test('latest X-Poker week adds new IDs and retains older club accounts',()=>{
 const source=require('../lib/deposit-xpoker-players.json'),rows=require('../lib/deposit-player-directory').depositPlayerDirectory({});
 assert.equal(source.sources.length,2);assert.equal(source.sources[1].period,'2026-10-12 — 2026-10-18');
 for(const [id,nick] of [['4110862','Киборг'],['3683162','Бабник'],['2299644','PokerMonkeyX'],['2577836','Masikk'],['2728933','pryanik2la']]){
  assert.equal(source.players[id],nick);assert.ok(rows.some(r=>r.room==='X'&&r.playerId===id&&r.nick===nick));assert.ok(!rows.some(r=>r.room==='P21'&&r.playerId===id));
 }
 assert.ok(rows.some(r=>r.room==='P21'&&r.playerId==='256073'&&r.nick==='Бабник'));
});

test('different room nicknames can be explicitly linked without changing money or overriding another profile',()=>{
 const link={action:'save-player-account',requestId:requestId(1100),profileKey:'P21|839673',room:'X',playerId:'4307998',nick:'SantaClauS'};
 assert.throws(()=>applyOperation(null,link,'manager'),/Подтвердите/);
 const result=applyOperation(null,{...link,confirmSamePlayer:true},'manager',1000,'Аня');
 const account=view(result.state).playerDirectory.find(p=>p.room==='X'&&p.playerId==='4307998');assert.equal(account.profileKey,'P21|839673');assert.ok(account.aliases.includes('✴️ВадиМ✴'));assert.equal(result.state.playerAccounts[0].previousNick,'✴️ВадиМ✴');assert.equal(view(result.state).statistics.deposits,0);assert.equal(result.state.channelOperations?.length||0,0);
 const transfer={action:'transfer',requestId:requestId(1101),profileKey:'P21|839673',fromRoom:'P21',fromPlayerId:'839673',toRoom:'X',toPlayerId:'4307998',amount:200000};assert.equal(applyOperation(result.state,transfer,'manager').state.channelOperations.length,2);
 assert.throws(()=>applyOperation(result.state,{...link,requestId:requestId(1102),profileKey:'P21|398176',confirmSamePlayer:true},'other'),/другим игроком/);
 const linkedGroup={...link,requestId:requestId(1103),profileKey:'P21|839673',room:'X',playerId:'2728933',confirmSamePlayer:true};assert.throws(()=>applyOperation(null,linkedGroup,'manager'),/Подтвердите/);
});

test('API forwards explicit same-player confirmation for differently named room accounts',async()=>{
 const api=apiSetup(),body={action:'save-player-account',requestId:requestId(1110),profileKey:'P21|839673',room:'X',playerId:'4307998',nick:'SantaClauS'};
 assert.equal((await api.call(body)).statusCode,409);
 const response=await api.call({...body,confirmSamePlayer:true});assert.equal(response.statusCode,200);assert.equal(response.data.playerDirectory.find(p=>p.room==='X'&&p.playerId==='4307998').profileKey,'P21|839673');assert.equal(response.data.channelOperations.length,0);
});

test('Exchip reservation freezes part of a withdrawal and settles without creating a deposit',()=>{
 let state=applyOperation(null,{action:'create',requestId:requestId(1200),entry},'manager',1000).state;const id=state.entries[0].id;
 const reserve={action:'reserve',requestId:requestId(1201),entryId:id,amount:200000,reservationChannel:'exchip'};
 state=applyOperation(state,reserve,'manager',1001).state;assert.equal(view(state).entries[0].available,1300000);assert.equal(view(state).entries[0].reserved,200000);assert.equal(view(state).statistics.deposits,0);assert.equal(applyOperation(state,reserve,'manager',1002).duplicate,true);
 assert.throws(()=>applyOperation(state,{...reserve,requestId:requestId(1202),amount:1400000},'other',1003),e=>e.status===409);
 const confirm={action:'confirm-reservation',amount:200000,requestId:requestId(1203),entryId:id,reservationId:reserve.requestId};state=applyOperation(state,confirm,'manager',1004).state;const result=view(state,1005);
 assert.equal(result.entries[0].paid,200000);assert.equal(result.entries[0].reserved,0);assert.equal(result.entries[0].available,1300000);assert.equal(result.statistics.deposits,0);assert.equal(result.statistics.outgoing,200000);assert.equal(result.statistics.exchipWithdrawals,200000);assert.equal(result.statistics.players.find(p=>p.playerId===entry.playerId).withdrawals,200000);assert.ok(result.statistics.players.every(p=>p.deposits===0));assert.equal(result.statistics.managers[0].deposits,0);assert.equal(result.paymentForms.providers.find(p=>p.id==='exchip').outgoing,200000);assert.equal(applyOperation(state,confirm,'manager',1005).duplicate,true);
 state=applyOperation(state,{action:'void',requestId:requestId(1204),entryId:id,paymentId:confirm.requestId},'manager',1006).state;assert.equal(view(state).entries[0].available,1500000);assert.equal(view(state).statistics.exchipWithdrawals,0);
 state=applyOperation(state,{...reserve,requestId:requestId(1205)},'manager',1007).state;state=applyOperation(state,{action:'release-reservation',requestId:requestId(1206),entryId:id,reservationId:requestId(1205)},'manager',1008).state;assert.equal(view(state).entries[0].available,1500000);assert.equal(view(state).entries[0].paid,0);
});
test('API persists the Exchip reservation channel',async()=>{
 const api=apiSetup(),created=await api.call({action:'create',requestId:requestId(1210),entry});const entryId=created.data.entries[0].id;
 const reserve=await api.call({action:'reserve',requestId:requestId(1211),entryId,amount:10000,reservationChannel:'exchip'});assert.equal(reserve.data.entries[0].reservations[0].channelId,'exchip');
 const paid=await api.call({action:'confirm-reservation',amount:10000,requestId:requestId(1212),entryId,reservationId:requestId(1211)});assert.equal(paid.statusCode,200);assert.equal(paid.data.statistics.deposits,0);assert.equal(paid.data.statistics.exchipWithdrawals,10000);
});

test('raffle returns read the source once per report and never create duplicate financial operations',async()=>{
 const source={rows:[{key:'r:initial_0',kind:'ticket'}],operations:[],returns:[{amount:250000,createdBy:'tg_2144406710'}],returned:250000},api=apiSetup(source);
 const first=await api.call({action:'list',includeReturns:true});assert.equal(first.statusCode,200);assert.equal(first.data.statistics.returned,250000);assert.equal(first.data.statistics.deposits,0);assert.equal(first.data.channelOperations.length,0);
 const again=await api.call({action:'list',includeReturns:true});assert.equal(again.data.statistics.returned,250000);source.returned=300000;source.returns[0].amount=300000;
 const updated=await api.call({action:'list',includeReturns:true});assert.equal(updated.data.statistics.returned,300000);assert.equal(updated.data.channelOperations.length,0);assert.equal(updated.data.entries.length,0);
 const separate=await api.call({action:'raffle-prizes'});assert.equal(separate.statusCode,200);assert.equal(separate.data.rows.length,1);assert.equal(separate.data.returned,300000);
});

test('X-Poker allows transfers between distinct saved players without merging profiles or counting deposits',()=>{
 const body={action:'transfer',requestId:requestId(1300),profileKey:'P21|398176',fromRoom:'X',fromPlayerId:'2728933',toRoom:'X',toPlayerId:'3019341',amount:200000};
 const result=applyOperation(null,body,'manager',1000).state,rows=result.channelOperations;assert.equal(rows.length,2);assert.equal(rows[0].direction,'outgoing');assert.equal(rows[1].direction,'income');assert.equal(rows[0].profileKey,'P21|398176');assert.equal(rows[1].profileKey,'P21|936923');assert.equal(rows[0].counterpartyId,'3019341');assert.equal(rows[1].playerName,'Luck_is_Suck');assert.equal(view(result).statistics.deposits,0);assert.equal(view(result).statistics.outgoing,0);assert.equal(applyOperation(result,body,'manager',1001).duplicate,true);
 assert.throws(()=>applyOperation(null,{...body,toPlayerId:'2728933'},'manager'),/разных отправителя/);assert.throws(()=>applyOperation(null,{...body,toPlayerId:'unknown'},'manager'),/сохранённых отправителя/);assert.throws(()=>applyOperation(null,{...body,profileKey:'P21|839673'},'manager'),/сохранённых отправителя/);
 const cancelled=applyOperation(result,{action:'void-channel-operation',requestId:requestId(1301),operationId:rows[0].id},'manager',1002).state;assert.ok(cancelled.channelOperations.every(r=>r.voidedAt));
});

test('USDT paste recognizes Cyrillic TRC20 and standalone 10k, preserving an incomplete wallet for correction',()=>{
 const wallet='TLg9d2ny6aTH71rSqiayjBWwKvnWsq7x',parsed=parser.parse(wallet+'\nТрц20\u00a0\n10к');assert.equal(wallet.length,32);assert.equal(parsed.paymentType,'usdt');assert.equal(parsed.network,'TRC20');assert.equal(parsed.amount,1000000);assert.equal(parsed.wallet,wallet);assert.ok(parsed.warnings.some(w=>/32.*34/.test(w)));
 assert.throws(()=>applyOperation(null,{action:'create',requestId:requestId(1400),entry:{...parsed,room:'X',playerId:'123',total:parsed.amount}},'manager'),/32.*34/);
 for(const spelling of ['ТРЦ-20','трс20','TRC20','Tron','Трон']){const p=parser.parse('T'+'A'.repeat(33)+'\n'+spelling+'\n10k');assert.equal(p.paymentType,'usdt');assert.equal(p.network,'TRC20');assert.equal(p.amount,1000000);assert.equal(p.warnings.length,0);}
 const p=parser.parse('T'+'A'.repeat(33)+'\nТрц20\n10к\n20к');assert.equal(p.amount,null);assert.ok(p.warnings.some(w=>/несколько сумм/.test(w)));
 const state=applyOperation(null,{action:'create',requestId:requestId(1401),entry:{room:'X',playerId:'123',paymentType:'usdt',wallet:'T'+'A'.repeat(33),network:'Трц20',total:1000000}},'manager').state;assert.equal(state.entries[0].network,'TRC20');
});

test('transfer accepts an older selected account key after a confirmed reverse link without permitting another player',()=>{
 const link={action:'save-player-account',requestId:requestId(1500),profileKey:'X|4302724',room:'P21',playerId:'302631',nick:'RedRocket🚀',confirmSamePlayer:true};
 const state=applyOperation(null,link,'manager',1000).state;assert.equal(view(state).playerDirectory.find(p=>p.room==='P21'&&p.playerId==='302631').profileKey,'X|4302724');
 const transfer={action:'transfer',requestId:requestId(1501),profileKey:'P21|302631',fromRoom:'P21',fromPlayerId:'302631',toRoom:'X',toPlayerId:'4302724',amount:240000};
 const saved=applyOperation(state,transfer,'manager',1001);assert.equal(saved.state.channelOperations.length,2);assert.ok(saved.state.channelOperations.every(r=>r.profileKey==='X|4302724'));assert.equal(applyOperation(saved.state,transfer,'manager',1002).duplicate,true);
 assert.throws(()=>applyOperation(state,{...transfer,profileKey:'P21|839673'},'manager',1002),/одного игрока/);assert.throws(()=>applyOperation(state,{...transfer,toPlayerId:'2728933'},'manager',1002),/одного игрока/);
});
test('API accepts a previously selected player after linking their account from the other room',async()=>{
 const api=apiSetup();const linked=await api.call({action:'save-player-account',requestId:requestId(1510),profileKey:'X|4302724',room:'P21',playerId:'302631',nick:'RedRocket🚀',confirmSamePlayer:true});assert.equal(linked.statusCode,200);
 const response=await api.call({action:'transfer',requestId:requestId(1511),profileKey:'P21|302631',fromRoom:'P21',fromPlayerId:'302631',toRoom:'X',toPlayerId:'4302724',amount:240000});assert.equal(response.statusCode,200);assert.equal(response.data.channelOperations.length,2);
});


test('transfer resolves saved sender when the name field has lost its selection',()=>{
 let state=applyOperation(null,{action:'save-player-account',requestId:requestId(1520),room:'P21',playerId:'482282',nick:'хер вам)))))'},'manager',1000).state;
 state=applyOperation(state,{action:'save-player-account',requestId:requestId(1521),profileKey:'P21|482282',room:'X',playerId:'3973346',confirmSamePlayer:true},'manager',1001).state;
 const body={action:'transfer',requestId:requestId(1522),profileKey:'',fromRoom:'P21',fromPlayerId:'482282',toRoom:'X',toPlayerId:'3973346',amount:360000};
 const result=applyOperation(state,body,'manager',1002).state;
 assert.equal(result.channelOperations.length,2);assert.ok(result.channelOperations.every(r=>r.profileKey==='P21|482282'));assert.equal(view(result).statistics.deposits,0);
 assert.throws(()=>applyOperation(state,{...body,toPlayerId:'3019341'},'manager',1002),/одного игрока/);
 assert.throws(()=>applyOperation(state,{...body,profileKey:'P21|839673'},'manager',1002),/одного игрока/);
 assert.throws(()=>applyOperation(state,{...body,fromPlayerId:'unknown'},'manager',1002),/одного игрока/);
});

test('player operation search finds linked Russian nicknames and handles all-time and older operations',()=>{
 const source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),code=source.slice(source.indexOf('  function dayPlayerOperations('),source.indexOf('  function openDayPlayerSearch('));
 const host={innerHTML:''},data={statistics:{period:{start:2000,end:3000}},playerDirectory:view({entries:[]}).playerDirectory,channelOperations:[{room:'X',playerId:'2728933',direction:'income',channelId:'runex',createdAt:1000,amount:200000},{room:'P21',playerId:'398176',direction:'income',channelId:'runex',createdAt:2200,amount:100000},{room:'P21',playerId:'398176',createdAt:2300,voidedAt:2400,amount:1000}],entries:[]};
 const context={data,channelInfo:()=>null,editorPopup:{querySelector:()=>host},esc:String,money:String};vm.createContext(context);vm.runInContext(code,context);
 assert.equal(context.dayPlayerOperations('пряник').length,1);assert.equal(context.dayPlayerOperations('пряник',true).length,2);assert.equal(context.dayPlayerOperations('2728933',true).length,1);assert.equal(context.dayPlayerOperations('несуществующий',true).length,0);
 data.statistics.period={start:null,end:null};assert.equal(context.dayPlayerOperations('пряник').length,2);
 data.statistics.period={start:3000,end:4000};context.renderDayPlayerOperations('пряник');assert.match(host.innerHTML,/За выбранный период операций нет/);assert.match(host.innerHTML,/Найдено операций: 2/);assert.match(host.innerHTML,/МСК/);
});

test('player operation results separate withdrawal recipient from depositor and keep aliases hidden',()=>{
 const source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),code=source.slice(source.indexOf('  function dayPlayerOperations('),source.indexOf('  function renderDayPlayerOperations('));
 const data={statistics:{period:{start:null,end:null}},playerDirectory:[{room:'P21',playerId:'286730',nick:'Coo1er91',name:'Coo1er91',aliases:['Кулер','NeCoo1er91']},{room:'P21',playerId:'563356',nick:'Штукатур',name:'Штукатур',aliases:[]}],entries:[{room:'P21',playerId:'286730',createdAt:1000,total:1000000,payments:[{depositorRoom:'P21',depositorId:'563356',createdAt:2000,amount:350000}]}]};
 const c={data,channelInfo:()=>null};vm.createContext(c);vm.runInContext(code,c);const row=c.dayPlayerOperations('Кулер')[0];assert.equal(row.identity,'Получатель: Кулер · Покер21 · ID 286730 / Депозит внёс: Штукатур · Покер21 · ID 563356');assert.equal(c.dayPlayerOperations('NeCoo1er91').length,2);assert.equal(c.dayPlayerOperations('Штукатур').length,1);assert.ok(!row.identity.includes('NeCoo1er91'));
});

test('owner pays a reserved withdrawal without creating any player deposit; retry and void are safe',()=>{
 let s=applyOperation(null,{action:'create',requestId:requestId(1400),entry:{...entry,total:7500000}},'tg_2144406710',1000).state;
 const id=requestId(1400);s=applyOperation(s,{action:'reserve',requestId:requestId(1401),entryId:id,amount:7500000},'tg_2144406710',1001).state;
 const operation={action:'confirm-reservation',amount:7500000,requestId:requestId(1402),entryId:id,reservationId:requestId(1401),paymentSource:'owner'};
 s=applyOperation(s,operation,'tg_2144406710',1002).state;let v=view(s,1003);
 assert.equal(v.entries[0].remaining,0);assert.equal(v.entries[0].reserved,0);assert.equal(v.entries[0].paid,7500000);assert.equal(v.entries[0].payments[0].paymentSource,'owner');assert.equal(v.statistics.ownerPaid,7500000);assert.equal(v.statistics.outgoing,7500000);assert.equal(v.statistics.deposits,0);assert.equal(v.statistics.destinations.find(d=>d.id==='withdrawals').amount,0);assert.equal(v.statistics.managers[0].deposits,0);assert.equal(v.statistics.managers[0].ownerPaid,7500000);assert(v.statistics.players.every(p=>p.deposits===0));assert.equal(v.statistics.players.find(p=>p.playerId===entry.playerId).withdrawals,7500000);assert.equal(s.channelOperations?.length||0,0);
 assert.equal(applyOperation(s,operation,'tg_2144406710',1004).duplicate,true);assert.equal(s.entries[0].payments.length,1);
 s=applyOperation(s,{action:'void',requestId:requestId(1403),entryId:id,paymentId:requestId(1402)},'tg_2144406710',1005).state;v=view(s,1006);assert.equal(v.entries[0].remaining,7500000);assert.equal(v.statistics.ownerPaid,0);assert.equal(v.statistics.deposits,0);assert.equal(v.statistics.outgoing,0);
});
test('owner source rejects player allocations and cannot relabel an Exchip payment',()=>{
 let s=create();s=applyOperation(s,{action:'reserve',requestId:requestId(1410),entryId:requestId(1),amount:100000},'manager').state;
 const op={action:'confirm-reservation',amount:100000,requestId:requestId(1411),entryId:requestId(1),reservationId:requestId(1410),paymentSource:'owner'};
 assert.throws(()=>applyOperation(s,{...op,depositorId:'123',depositorRoom:'P21'},'manager'),/не указывайте/);assert.throws(()=>applyOperation(s,{...op,allocations:[]},'manager'),/не указывайте/);
 s=create();s=applyOperation(s,{action:'reserve',requestId:requestId(1412),entryId:requestId(1),amount:100000,reservationChannel:'exchip'},'manager').state;assert.throws(()=>applyOperation(s,{...op,reservationId:requestId(1412)},'manager'),/Эксчип/);
});
test('API carries the owner source through confirmation',async()=>{
 const api=apiSetup();await api.call({action:'create',requestId:requestId(1420),entry});await api.call({action:'reserve',requestId:requestId(1421),entryId:requestId(1420),amount:1500000});const r=await api.call({action:'confirm-reservation',amount:1500000,requestId:requestId(1422),entryId:requestId(1420),reservationId:requestId(1421),paymentSource:'owner'});assert.equal(r.statusCode,200);assert.equal(r.data.entries[0].remaining,0);assert.equal(r.data.entries[0].payments[0].paymentSource,'owner');assert.equal(r.data.statistics.deposits,0);assert.equal(r.data.statistics.ownerPaid,1500000);
});

test('sponsored raffle bonus debit reduces net bonuses and never becomes a cash withdrawal',()=>{
 const now=Date.parse('2026-10-19T04:00Z');const credit={action:'channel-operation',requestId:requestId(1500),channelId:'bonuses',direction:'income',room:'P21',playerId:'875394',amount:500000,note:'Призы'};
 let s=applyOperation(null,credit,'tg_2144406710',now).state;const debit={...credit,requestId:requestId(1501),direction:'outgoing',amount:120000,note:'На розыгрыш за свой счёт'};s=applyOperation(s,debit,'tg_2144406710',now+1).state;
 let v=view(s,now+2,{preset:'today'}),provider=v.paymentForms.providers.find(p=>p.id==='bonuses');assert.equal(v.statistics.bonuses,380000);assert.equal(v.statistics.bonusDebits,120000);assert.equal(provider.total,380000);assert.equal(provider.outgoing,120000);assert.equal(v.statistics.deposits,0);assert.equal(v.statistics.outgoing,0);assert.equal(v.statistics.players.length,0);assert.equal(v.statistics.managers.length,0);assert.equal(v.entries.length,0);assert.equal(applyOperation(s,debit,'tg_2144406710',now+3).duplicate,true);
 s=applyOperation(s,{action:'edit-channel-operation',requestId:requestId(1502),operationId:requestId(1501),editVersion:0,room:'X',playerId:'123',amount:150000,note:'Уточнено'},'owner',now+4,'Владелец',{canDelete:true}).state;assert.equal(s.channelOperations[1].direction,'outgoing');assert.equal(view(s,now+5,{preset:'today'}).statistics.bonuses,350000);
 s=applyOperation(s,{action:'void-channel-operation',requestId:requestId(1503),operationId:requestId(1501)},'tg_2144406710',now+6).state;assert.equal(view(s,now+7,{preset:'today'}).statistics.bonuses,500000);assert.equal(view(s,now+7,{preset:'today'}).statistics.bonusDebits,0);
 assert.equal(view(s,now+864e5,{preset:'today'}).statistics.bonuses,0);
});
test('bonus debit permits sponsorship without a prior journal accrual but rejects splits and invalid sums',()=>{
 const op={action:'channel-operation',requestId:requestId(1510),channelId:'bonuses',direction:'outgoing',room:'P21',playerId:'123',amount:10000};const s=applyOperation(null,op,'manager').state;assert.equal(view(s).statistics.bonuses,-10000);assert.equal(view(s).statistics.outgoing,0);
 assert.throws(()=>applyOperation(null,{...op,allocations:[]},'manager'),/одного игрока/);for(const amount of [0,-1,1.5])assert.throws(()=>applyOperation(null,{...op,amount},'manager'));
});

test('report starts both return sources together and combines totals after both complete',async()=>{
 let finishRaffles,finishSpins;const started=[];
 const api=apiSetup(undefined,{raffles:()=>{started.push('raffles');return new Promise(r=>finishRaffles=r);},spins:()=>{started.push('spins');return new Promise(r=>finishSpins=r);}});
 const request=api.call({action:'list',includeReturns:true});for(let i=0;i<10;i++)await Promise.resolve();
 assert.deepEqual(started,['raffles','spins']);
 finishRaffles({returns:[],returned:10000});finishSpins({returns:[],returned:20000});
 const response=await request;assert.equal(response.statusCode,200);assert.equal(response.data.statistics.returned,30000);
 assert.equal(response.data.statistics.spinReturnsAvailable,true);assert.equal(response.data.raffleReturnsAvailable,true);
});
test('one failed return source leaves other totals available and marks the report incomplete',async()=>{
 const api=apiSetup(undefined,{raffles:async()=>{throw Error('offline');},spins:async()=>({returns:[],returned:20000})});
 const response=await api.call({action:'list',includeReturns:true});assert.equal(response.statusCode,200);assert.equal(response.data.statistics.returned,20000);assert.equal(response.data.raffleReturnsAvailable,false);assert.equal(response.data.statistics.spinReturnsAvailable,true);
});

test('withdrawal notifications are committed with the ledger, and retry after a lost response queues one event',async()=>{
 const api=apiSetup(),created={action:'create',requestId:requestId(9901),entry};
 assert.equal((await api.call(created)).statusCode,200);assert.equal(api.notificationEvents.length,1);
 const request={action:'payment',entryId:created.requestId,requestId:requestId(9902),amount:entry.total};api.lose();
 assert.equal((await api.call(request)).statusCode,503);
 assert.equal(api.notificationEvents.length,2);assert.match(api.notificationEvents[1].text,/Выплачено:/);
 assert.equal((await api.call(request)).statusCode,200);assert.equal(api.notificationEvents.length,2);
 const bad={action:'payment',entryId:created.requestId,requestId:requestId(9903),amount:entry.total+1};assert.equal((await api.call(bad)).statusCode,409);assert.equal(api.notificationEvents.length,2);
});

test('manual SBP phone formats normalize identically in parser and create API',()=>{
  for(const phone of ['7999-999-8877','+7 (999) 999-88-77','8 (999) 999-88-77','9999998877','7\u00a0999\u202f999–88—77']){
    assert.equal(parser.phoneError(phone),'');
    assert.equal(parser.normalizePhone(phone),'+79999998877');
    const result=applyOperation(null,{action:'create',requestId:requestId(1),entry:{...entry,phone}},'admin-a');
    assert.equal(result.state.entries[0].phone,'+79999998877');
  }
  for(const phone of ['8999998877','799999988777','+7abc9999998877','+9999998877']){
    assert.ok(parser.phoneError(phone));
    assert.throws(()=>applyOperation(null,{action:'create',requestId:requestId(1),entry:{...entry,phone}},'admin-a'));
  }
  assert.equal(parser.phoneError(''),'');
  assert.equal(parser.normalizePhone(''),'');
});

test('first withdrawal atomically links the room account before notification and retry preserves it',()=>{
 const notification=require('../lib/deposit-player-notifications');
 const op={action:'create',requestId:requestId('first_link'),entry:{...entry,room:'X',playerId:'2299644',linkPoker21Id:'208238',confirmAccountLink:true}};
 const result=applyOperation(null,op,'admin-a');
 assert.equal(notification.poker21Anchor(result.state,{room:'X',playerId:'2299644'}),'208238');
 assert.equal(notification.eventForOperation(result.state,op).action,'create');
 const retry=applyOperation(result.state,op,'admin-a');assert.equal(retry.duplicate,true);assert.equal(retry.state.playerAccounts.length,1);
 assert.throws(()=>applyOperation(null,{...op,entry:{...op.entry,confirmAccountLink:false}},'admin-a'),/Подтвердите/);
 assert.throws(()=>applyOperation(null,{...op,entry:{...op.entry,linkPoker21Id:'missing'}},'admin-a'),/не найден/);
});
test('an isolated saved room account can be linked on its first withdrawal but another player cannot be overwritten',()=>{
 const input={revision:0,requests:[],entries:[],playerAccounts:[{profileKey:'X|2299644',room:'X',playerId:'2299644',nick:'PokerMonkeyX'}]};
 const op={action:'create',requestId:requestId('existing_link'),entry:{...entry,room:'X',playerId:'2299644',linkPoker21Id:'208238',confirmAccountLink:true}};
 const result=applyOperation(input,op,'admin-a');assert.equal(result.state.playerAccounts[0].profileKey,'P21|208238');
 input.playerAccounts[0].profileKey='P21|839673';
 assert.throws(()=>applyOperation(input,op,'admin-a'),/другим игроком/);
});

test('selected player persists with the first withdrawal even without the separate save button',()=>{
 const op={action:'create',requestId:requestId('selected_profile'),entry:{...entry,room:'X',playerId:'2299644',selectedProfileKey:'P21|208238',confirmAccountLink:true}};
 const {state}=applyOperation(null,op,'admin-a');
 const n=require('../lib/deposit-player-notifications'),event=n.eventForOperation(state,op);
 assert.equal(event.action,'create');assert.equal(n.poker21Anchor(state,{room:op.entry.room,playerId:op.entry.playerId}),'208238');
 assert.equal(state.playerAccounts.find(p=>p.room==='X'&&p.playerId==='2299644').profileKey,'P21|208238');
 assert.throws(()=>applyOperation(null,{...op,entry:{...op.entry,confirmAccountLink:false}},'admin-a'),/Подтвердите/);
 assert.throws(()=>applyOperation(null,{...op,entry:{...op.entry,selectedProfileKey:'P21|missing'}},'admin-a'),/не найден/);
});

test('explicit other-player transfers support same and different rooms without merging identities',()=>{
 for(const [n,toRoom,toPlayerId] of [[0,'P21','936923'],[1,'X','3019341']]) {
 const body={action:'transfer',requestId:requestId(1600+n),recipientMode:'other',profileKey:'P21|398176',fromRoom:'P21',fromPlayerId:'398176',toRoom,toPlayerId,amount:200000};
 const state=applyOperation(null,body,'manager',1000).state,rows=state.channelOperations;
 assert.equal(rows.length,2);assert.equal(rows[0].profileKey,'P21|398176');assert.equal(rows[1].profileKey,'P21|936923');assert.equal(rows[1].playerName,'Luck_is_Suck');assert.equal(rows[0].amount,rows[1].amount);assert.equal(view(state).statistics.deposits,0);assert.equal(applyOperation(state,body,'manager',1001).duplicate,true);
 assert.throws(()=>applyOperation(null,{...body,toPlayerId:'unknown'},'manager'),/сохранённых/);
 }
 assert.throws(()=>applyOperation(null,{action:'transfer',requestId:requestId(1603),recipientMode:'other',profileKey:'P21|398176',fromRoom:'P21',fromPlayerId:'398176',toRoom:'P21',toPlayerId:'398176',amount:100},'manager'),/разных отправителя/);
});

test('API forwards explicit other-player recipient mode',async()=>{
 const api=apiSetup();const response=await api.call({action:'transfer',requestId:requestId(1604),recipientMode:'other',profileKey:'P21|398176',fromRoom:'P21',fromPlayerId:'398176',toRoom:'P21',toPlayerId:'936923',amount:10000});
 assert.equal(response.statusCode,200);assert.equal(response.data.channelOperations.length,2);assert.equal(response.data.channelOperations[1].profileKey,'P21|936923');
});

test('automatic recipient mode transfers across players without linking their profiles',()=>{
 const body={action:'transfer',requestId:requestId(1700),recipientMode:'auto',profileKey:'P21|398176',fromRoom:'P21',fromPlayerId:'398176',toRoom:'X',toPlayerId:'3019341',amount:200000};
 const result=applyOperation(null,body,'manager',1000),rows=result.state.channelOperations;
 assert.equal(rows.length,2);assert.equal(rows[0].profileKey,'P21|398176');assert.equal(rows[1].profileKey,'P21|936923');assert.equal(rows[1].transferKind,'player');
 assert.equal(rows[0].amount,rows[1].amount);assert.equal(view(result.state).statistics.deposits,0);
 assert.equal(applyOperation(result.state,body,'manager',1001).duplicate,true);
 assert.throws(()=>applyOperation(null,{...body,toPlayerId:'missing'},'manager'),/сохранённых/);
});
test('automatic recipient mode preserves own-account transfers and supports same-room peers',()=>{
 const own={action:'transfer',requestId:requestId(1701),recipientMode:'auto',profileKey:'P21|398176',fromRoom:'P21',fromPlayerId:'398176',toRoom:'X',toPlayerId:'2728933',amount:200000};
 const rows=applyOperation(null,own,'manager').state.channelOperations;
 assert(rows.every(r=>r.profileKey==='P21|398176'));assert.equal(rows[0].transferKind,undefined);
 const peer=applyOperation(null,{...own,requestId:requestId(1702),toRoom:'P21',toPlayerId:'936923'},'manager').state.channelOperations;
 assert.equal(peer[1].profileKey,'P21|936923');
 assert.throws(()=>applyOperation(null,{...own,toRoom:'P21',toPlayerId:'398176'},'manager'),/разных отправителя/);
});
test('transfer editor defaults to automatic ID matching instead of requiring identity merging',()=>{
 const source=require('node:fs').readFileSync(require.resolve('../app-admin-deposits.js'),'utf8');
 assert.match(source,/<select name="transferRecipient"><option value="auto">/);
 assert(!source.includes('Эти ID ещё не связаны.'));
});

test('Allfriends pays a reserved withdrawal without creating any player deposit; retry and void are safe',()=>{
 let s=applyOperation(null,{action:'create',requestId:requestId(1400),entry:{...entry,total:7500000}},'tg_2144406710',1000).state;
 const id=requestId(1400);s=applyOperation(s,{action:'reserve',requestId:requestId(1401),entryId:id,amount:7500000},'tg_2144406710',1001).state;
 const operation={action:'confirm-reservation',amount:7500000,requestId:requestId(1402),entryId:id,reservationId:requestId(1401),paymentSource:'allfriends'};
 s=applyOperation(s,operation,'tg_2144406710',1002).state;let v=view(s,1003);
 assert.equal(v.entries[0].remaining,0);assert.equal(v.entries[0].reserved,0);assert.equal(v.entries[0].paid,7500000);assert.equal(v.entries[0].payments[0].paymentSource,'allfriends');assert.equal(v.statistics.allfriendsPaid,7500000);assert.equal(v.statistics.outgoing,7500000);assert.equal(v.statistics.deposits,0);assert.equal(v.statistics.destinations.find(d=>d.id==='withdrawals').amount,0);assert.equal(v.statistics.managers[0].deposits,0);assert.equal(v.statistics.managers[0].allfriendsPaid,7500000);assert(v.statistics.players.every(p=>p.deposits===0));assert.equal(v.statistics.players.find(p=>p.playerId===entry.playerId).withdrawals,7500000);assert.equal(s.channelOperations?.length||0,0);
 assert.equal(applyOperation(s,operation,'tg_2144406710',1004).duplicate,true);assert.equal(s.entries[0].payments.length,1);
 s=applyOperation(s,{action:'void',requestId:requestId(1403),entryId:id,paymentId:requestId(1402)},'tg_2144406710',1005).state;v=view(s,1006);assert.equal(v.entries[0].remaining,7500000);assert.equal(v.statistics.allfriendsPaid,0);assert.equal(v.statistics.deposits,0);assert.equal(v.statistics.outgoing,0);
});

test('withdrawal summary includes owner and AllFriends with a visible breakdown, without adding them to player deposits',()=>{
 const source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),fn=source.slice(source.indexOf('  function paymentFormsTotals('),source.indexOf('  function prodamusProviderHtml('));
 const forms={period:{start:10,end:20,timeZone:'Europe/Moscow'},providers:[{id:'runex',total:200},{id:'transfer',total:999},{id:'bonuses',total:999}]};
 const ctx={data:{entries:[{reservations:[{id:'owner-reservation',createdBy:'anna'}],payments:[
  {amount:1000,createdAt:10,createdBy:'anna'},
  {amount:2000,createdAt:11,createdBy:'vika',reservationId:'owner-reservation',paymentSource:'owner'},
  {amount:3000,createdAt:12,createdBy:'anna',paymentSource:'allfriends'},
  {amount:4000,createdAt:12,createdBy:'vika',paymentSource:'allfriends'},
  {amount:99999,createdAt:13,createdBy:'anna',channelId:'exchip'},
  {amount:99999,createdAt:13,createdBy:'anna',paymentSource:'owner',voidedAt:14},
  {amount:99999,createdAt:20,createdBy:'anna',paymentSource:'allfriends'},
  {amount:99999,createdAt:9,createdBy:'anna',paymentSource:'owner'}
 ]}]},matchesPaymentManager:r=>r.createdBy==='anna',esc:s=>s,money:n=>String(n)};
 vm.createContext(ctx);vm.runInContext(fn,ctx);
 const selected=ctx.paymentFormsTotals(forms);assert.equal(selected.withdrawals,6000);assert.equal(selected.deposits,1200);assert.equal(JSON.stringify(selected.sources),JSON.stringify({player:1000,owner:2000,allfriends:3000,sergeyMarina:0,romaPpc:0}));
 const html=ctx.paymentFormsTotalsHtml(forms);assert.match(html,/Пришло на выводы<\/dt><dd>6000/);assert.match(html,/От игроков<\/span><b>1000/);assert.match(html,/Владелец<\/span><b>−2000/);assert.match(html,/AllFriends<\/span><b>−3000/);
 ctx.matchesPaymentManager=()=>true;assert.equal(ctx.paymentFormsTotals(forms).withdrawals,10000);assert.equal(ctx.paymentFormsTotals(forms).deposits,1200);
});

test('reservation confirmation validates the bound reservation amount for all payment sources',()=>{
 for(const source of ['player','owner','allfriends','exchip']){
  let state=applyOperation(null,{action:'create',requestId:requestId(1700),entry:{...entry,total:5000000}},'manager').state;
  state=applyOperation(state,{action:'reserve',requestId:requestId(1701),entryId:requestId(1700),amount:5000000,...(source==='exchip'?{reservationChannel:'exchip'}:{})},'manager').state;
  const operation={action:'confirm-reservation',requestId:requestId(1702),entryId:requestId(1700),reservationId:requestId(1701),...(source==='player'?{depositorId:'865851',depositorRoom:'P21'}:source==='exchip'?{}:{paymentSource:source})};
  const before=JSON.stringify(state);assert.throws(()=>applyOperation(state,operation,'manager'),/устарела/);
  for(const amount of [300000,0,-1,5000000.1,'5000000',null])assert.throws(()=>applyOperation(state,{...operation,amount},'manager'),/не совпадает/);
  assert.equal(JSON.stringify(state),before);assert.equal(view(state).entries[0].reserved,5000000);
  const confirmed=applyOperation(state,{...operation,amount:5000000},'manager');assert.equal(view(confirmed.state).entries[0].paid,5000000);
  assert.equal(applyOperation(confirmed.state,{...operation,amount:5000000},'manager').duplicate,true);
 }
});
test('API rejects 3000 against a 50000 reservation and confirming another withdrawal leaves it frozen',async()=>{
 const api=apiSetup();const large=requestId(1710),small=requestId(1711),rLarge=requestId(1712),rSmall=requestId(1713);
 await api.call({action:'create',requestId:large,entry:{...entry,total:5000000}});await api.call({action:'create',requestId:small,entry:{...entry,playerId:'973892',phone:'+79998887755',total:300000}});
 await api.call({action:'reserve',requestId:rLarge,entryId:large,amount:5000000});await api.call({action:'reserve',requestId:rSmall,entryId:small,amount:300000});
 const base={action:'confirm-reservation',depositorId:'865851',depositorRoom:'P21'};
 const wrong=await api.call({...base,requestId:requestId(1714),entryId:large,reservationId:rLarge,amount:300000});assert.equal(wrong.statusCode,409);
 const oldClient=await api.call({...base,requestId:requestId(1715),entryId:large,reservationId:rLarge});assert.equal(oldClient.statusCode,409);
 const result=await api.call({...base,requestId:requestId(1716),entryId:small,reservationId:rSmall,amount:300000});assert.equal(result.statusCode,200);
 const untouched=result.data.entries.find(e=>e.id===large),paid=result.data.entries.find(e=>e.id===small);assert.equal(untouched.reserved,5000000);assert.equal(untouched.paid,0);assert.equal(paid.paid,300000);assert.equal(paid.payments.length,1);
});

test('API tips cashouts forward manager and source room, reject overspending and preserve lost-response idempotency',async()=>{
 const api=apiSetup();const received=await api.call({action:'tip',requestId:requestId(1800),amount:100000,room:'P21',playerId:'111',playerName:'Даритель'});assert.equal(received.statusCode,200);assert.equal(received.data.currentActor,'admin-a');
 const forbidden=await api.call({action:'tip-cashout',requestId:requestId(1801),managerId:'admin-a',tipRoom:'P21',room:'X',playerId:'222',amount:60000},'admin-b');assert.equal(forbidden.statusCode,403);
 const base={action:'tip-cashout',managerId:'admin-a',tipRoom:'P21',room:'X',playerId:'222',amount:60000};
 const parallel=await Promise.all([api.call({...base,requestId:requestId(1802)}),api.call({...base,requestId:requestId(1803)})]);assert.deepEqual(parallel.map(r=>r.statusCode).sort(),[200,409]);const saved=parallel.find(r=>r.statusCode===200);assert.equal(saved.data.tipCashouts[0].tipRoom,'P21');assert.equal(saved.data.tipCashouts[0].room,'X');assert.equal(saved.data.tipAccounts[0].balance,40000);
 api.lose();const last={...base,requestId:requestId(1804),amount:40000};assert.equal((await api.call(last)).statusCode,503);const retry=await api.call(last);assert.equal(retry.statusCode,200);assert.equal(retry.data.tipCashouts.length,2);assert.equal(retry.data.statistics.deposits,100000);assert.equal(retry.data.tipAccounts[0].balance,0);assert.equal(api.notificationEvents.length,0);
});

test('payment form deposit total includes tips cashouts once and respects period and manager filter',()=>{
 const source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),code=source.slice(source.indexOf('  function matchesPaymentManager('),source.indexOf('  function paymentFormsTotalsHtml('));const c={paymentManager:'all',data:{entries:[],channelOperations:[],tipCashouts:[{amount:60000,createdAt:15,managerId:'tg_1897001087'},{amount:20000,createdAt:15,managerId:'tg_2144406710'},{amount:90000,createdAt:15,managerId:'tg_1897001087',voidedAt:16},{amount:70000,createdAt:20,managerId:'tg_1897001087'}]}};vm.createContext(c);vm.runInContext(code,c);const forms={period:{start:10,end:20},providers:[]};assert.equal(c.paymentFormsTotals(forms).deposits,80000);assert.equal(c.paymentFormsTotals(forms).withdrawals,0);c.paymentManager='1897001087';assert.equal(c.paymentFormsTotals(forms).deposits,60000);c.paymentManager='2144406710';assert.equal(c.paymentFormsTotals(forms).deposits,20000);
});

test('manager payment-form Exchip withdrawals include confirmed reservations, with taker attribution and no cancelled duplicates',()=>{
 const source=fs.readFileSync(require.resolve('../app-admin-deposits.js'),'utf8'),code=source.slice(source.indexOf('  function matchesPaymentManager('),source.indexOf('  function paymentFormsTotalsHtml('));const c={paymentManager:'anna',data:{paymentForms:{period:{start:10,end:20},providers:[{id:'exchip',outgoing:900,total:0}]},channelOperations:[{channelId:'exchip',direction:'outgoing',amount:100,createdAt:15,createdBy:'anna'}],entries:[{reservations:[{id:'r',createdBy:'anna'}],payments:[{id:'p',reservationId:'r',channelId:'exchip',amount:500,createdAt:15,createdBy:'vika'},{id:'void',channelId:'exchip',amount:700,createdAt:15,createdBy:'anna',voidedAt:16},{id:'later',channelId:'exchip',amount:1000,createdAt:20,createdBy:'anna'},{id:'other',channelId:'exchip',amount:300,createdAt:15,createdBy:'vika'}]}]}};vm.createContext(c);vm.runInContext(code,c);assert.equal(c.filteredPaymentForms().providers[0].outgoing,600);c.paymentManager='vika';assert.equal(c.filteredPaymentForms().providers[0].outgoing,300);c.paymentManager='all';assert.equal(c.filteredPaymentForms().providers[0].outgoing,900);
});

test('full-history returns have enough time to load while daily reports retain their short deadlines',async()=>{
 const all=apiSetup();await all.call({action:'list',includeReturns:true,statisticsPeriod:{preset:'all'}});assert.deepEqual(all.timerDelays,[10000,10000]);const day=apiSetup();await day.call({action:'list',includeReturns:true,statisticsPeriod:{preset:'today'}});assert.deepEqual(day.timerDelays,[3000,5000]);
});

 test('payment panel does not read raffle or spin history until a report requests returns',async()=>{
 const started=[];const api=apiSetup(undefined,{raffles:async()=>{started.push('raffles');return {returns:[],returned:0};},spins:async()=>{started.push('spins');return {returns:[],returned:0};}});
 const response=await api.call({action:'list'});
 assert.equal(response.statusCode,200);assert.deepEqual(started,[]);assert.deepEqual(api.timerDelays,[]);
 assert.equal(response.data.statistics.spinReturnsAvailable,false);
 await api.call({action:'list',includeReturns:true});assert.deepEqual(started,['raffles','spins']);
 });

test('partial Exchip confirmation keeps the unpaid balance reserved and retries exactly once',()=>{
 let state=create();const reserve={action:'reserve',requestId:requestId(1800),entryId:requestId(1),amount:1000000,reservationChannel:'exchip'};
 state=applyOperation(state,reserve,'manager',1000).state;
 const part={action:'confirm-reservation',requestId:requestId(1801),entryId:requestId(1),reservationId:reserve.requestId,amount:300001,expectedReservationAmount:1000000};
 state=applyOperation(state,part,'manager',1001).state;
 let result=view(state,1002);assert.equal(result.entries[0].paid,300001);assert.equal(result.entries[0].reserved,699999);assert.equal(result.entries[0].available,500000);assert.equal(result.statistics.deposits,0);assert.equal(result.statistics.exchipWithdrawals,300001);
 assert.equal(state.entries[0].reservations[0].originalAmount,1000000);assert.equal(state.entries[0].reservations[0].confirmedAt,undefined);assert.equal(applyOperation(state,part,'manager',1003).duplicate,true);
 assert.throws(()=>applyOperation(state,{...part,requestId:requestId(1802)},'other',1004),/брони изменилась/);
 const final={...part,requestId:requestId(1803),amount:699999,expectedReservationAmount:699999};state=applyOperation(state,final,'manager',1005).state;
 result=view(state,1006);assert.equal(result.entries[0].paid,1000000);assert.equal(result.entries[0].reserved,0);assert.equal(result.entries[0].available,500000);assert.equal(result.statistics.exchipWithdrawals,1000000);assert.equal(state.entries[0].reservations[0].confirmedAt,1005);
});
test('partial Exchip payment validates amount and a fresh reservation snapshot through the API',async()=>{
 const api=apiSetup(),id=requestId(1810),reservationId=requestId(1811);
 await api.call({action:'create',requestId:id,entry});await api.call({action:'reserve',requestId:reservationId,entryId:id,amount:1000000,reservationChannel:'exchip'});
 const part={action:'confirm-reservation',requestId:requestId(1812),entryId:id,reservationId,amount:300000,expectedReservationAmount:1000000};
 for(const amount of [0,-1,1000001,1.5])assert.equal((await api.call({...part,amount})).statusCode,409);
 const result=await api.call(part);assert.equal(result.statusCode,200);assert.equal(result.data.entries[0].reserved,700000);assert.equal(result.data.statistics.exchipWithdrawals,300000);assert.equal(result.data.statistics.deposits,0);
 assert.equal((await api.call(part)).data.entries[0].paid,300000);
 assert.equal((await api.call({...part,requestId:requestId(1813)})).statusCode,409);
 const released=await api.call({action:'release-reservation',requestId:requestId(1814),entryId:id,reservationId});assert.equal(released.data.entries[0].reserved,0);assert.equal(released.data.entries[0].available,1200000);assert.equal(released.data.entries[0].paid,300000);
});

test('phone correction preserves amounts and payment history, records author, and retries safely',()=>{
 const state=create(),op={action:'edit-phone',requestId:requestId(930),entryId:requestId(1),previousPhone:entry.phone,phone:'8 (999) 123-45-68'};
 const result=applyOperation(state,op,'admin-a',1000,'Аня');const row=result.state.entries[0];
 assert.equal(row.phone,'+79991234568');assert.equal(row.total,entry.total);assert.deepEqual(row.payments,state.entries[0].payments);assert.equal(view(result.state).entries[0].remaining,entry.total);
 assert.deepEqual(row.phoneChanges[0],{id:op.requestId,before:entry.phone,after:'+79991234568',createdAt:1000,createdBy:'admin-a',createdByName:'Аня'});
 assert.equal(applyOperation(result.state,op,'admin-a').duplicate,true);
 assert.throws(()=>applyOperation(result.state,{...op,requestId:requestId(931)},'admin-a'),/уже изменён/);
 assert.equal(state.entries[0].phone,entry.phone);
});
test('phone correction rejects invalid phones, active reservations and duplicate recipients',()=>{
 const state=create(),op={action:'edit-phone',requestId:requestId(940),entryId:requestId(1),previousPhone:entry.phone,phone:'+79991234568'};
 assert.throws(()=>applyOperation(state,{...op,phone:'123'},'admin-a'),/телефон|номер/i);
 const reserved=applyOperation(state,{action:'reserve',requestId:requestId(941),entryId:requestId(1),amount:10000},'admin-a').state;
 assert.throws(()=>applyOperation(reserved,op,'admin-a'),/брони/);
 const duplicate=applyOperation(state,{action:'create',requestId:requestId(942),entry:{...entry,phone:op.phone}},'admin-a').state;
 assert.throws(()=>applyOperation(duplicate,op,'admin-a'),/активный реквизит/);
});

test('club income is linked to an active club and counted once for the shift',()=>{
  const now=Date.now(),body={action:'channel-operation',requestId:requestId(80),channelId:'clubs',clubId:'591373',amount:3500000,direction:'income',room:'P21',playerId:'123456'};
  const access={availableClubs:[{id:'591373',name:'ALL FRIENDS PLUS'}]};
  assert.throws(()=>applyOperation(null,body,'admin',now),/подключённый клуб/);
  assert.throws(()=>applyOperation(null,{...body,direction:'outgoing'},'admin',now,'Аня',access),/подключённый клуб/);
  const {state}=applyOperation(null,body,'admin',now,'Аня',access);
  assert.equal(state.channelOperations[0].clubName,'ALL FRIENDS PLUS');
  assert.equal(state.channelOperations[0].clubId,'591373');
  assert.equal(applyOperation(state,body,'admin',now).duplicate,true);
  const stats=view(state,now);
  assert.equal(stats.paymentForms.providers.find(p=>p.id==='clubs').total,3500000);
  assert.equal(stats.statistics.deposits,3500000);
});

test('income receipt and status survive a lost response without another write or a ledger download',async()=>{
  const a=apiSetup(), op={action:'channel-operation',requestId:requestId(9123),channelId:'exchip',direction:'income',amount:200000,room:'P21',playerId:'123456',receiptOnly:true};
  const check={action:'channel-operation-status',requestId:op.requestId};
  assert.equal((await a.call(check)).data.saved,false);
  a.lose();
  assert.equal((await a.call(op)).statusCode,503);
  assert.equal((await a.call(check,'admin-b')).data.saved,false);
  for(const body of [check,op,{...op,requestId:requestId(9124)}]){
    const {data}=await a.call(body);
    assert.equal(data.saved,true);
    assert.equal(data.requestId,body.requestId);
    assert.equal(data.entries,undefined);
    assert.equal(data.channelOperations,undefined);
  }
  assert.equal((await a.call({...op,amount:300000})).statusCode,409);
  assert.equal((await a.call({action:'list'})).data.channelOperations.length,2);
});

test('income timeout verifies once and never suggests re-entry after a failed list refresh',async()=>{
  const src=fs.readFileSync(require.resolve('../app-admin-deposits'),'utf8');
  const calls=[], messages=[];
  const ctx={generation:0,loaded:true,host:{},busy:false,pending:null,editing:true,uid:()=>requestId(9200),
    setBusy(v){ctx.busy=v;},closeEditor(){ctx.editing=false;},tell(m){messages.push(m);},
    async api(body){
      calls.push(body.action);
      if(body.action==='operation-status')return {ok:true,saved:true,requestId:body.requestId};
      throw Object.assign(Error('lost connection'),{name:'AbortError'});
    }};
  vm.runInNewContext(src.slice(src.indexOf('async function save(operation)'),src.indexOf('async function open(target)')),ctx);
  await ctx.save({action:'channel-operation',amount:200000});
  assert.deepEqual(calls,['channel-operation','operation-status','list']);
  assert.equal(ctx.pending,null);
  assert.equal(ctx.busy,false);
  assert.equal(ctx.editing,false);
  assert.match(messages.at(-1),/повторять операцию не нужно/);
  ctx.api=async()=>{throw Error('offline');};
  ctx.handleError=()=>{};
  await ctx.save({action:'channel-operation',amount:200000});
  assert.equal(ctx.pending.requestId,requestId(9200));
});

test('compact writes execute Redis comparisons against the current ledger including Cyrillic',async()=>{
  const src=fs.readFileSync(require.resolve('../lib/api-handlers/admin-deposits'),'utf8');
  const ledgerVersion=require('../lib/deposit-ledger-version');
  const {CAS,LINK_CAS}=vm.runInNewContext(src.slice(src.indexOf('const LINK_CAS ='),src.indexOf('\n',src.indexOf('const CAS =')))+'\n;({CAS,LINK_CAS})',{ledgerVersion});
  const redis=require('./helpers/payment-redis.cjs')();
  for(const script of [CAS,LINK_CAS]){
    const raw=JSON.stringify({name:'Два туза',revision:4});
    redis.strings.set(ledgerVersion.ledgerKey,raw);
    const keys=script===CAS?[ledgerVersion.ledgerKey,'outbox','queue']:[ledgerVersion.ledgerKey];
    const command=['EVAL',script,keys.length,...keys,ledgerVersion.versionOf(raw),'new','','','0','',''];
    assert.equal((await redis.pipeline([command]))[0].result,1);
    assert.equal((await redis.pipeline([command]))[0].result,0);
    assert.equal(redis.strings.get(ledgerVersion.versionKey),ledgerVersion.versionOf('new'));
  }
});

test('a lost creation reply is verified by actor without a second write',async()=>{
  const a=apiSetup(), op={action:'create',entry,requestId:requestId(9567),receiptOnly:true};
  a.lose();
  assert.equal((await a.call(op)).statusCode,503);
  const check={action:'operation-status',requestId:op.requestId};
  assert.equal((await a.call(check,'admin-b')).data.saved,false);
  assert.equal((await a.call(check)).data.saved,true);
  assert.equal((await a.call(op)).data.saved,true);
  assert.equal((await a.call({action:'list'})).data.entries.length,1);
});

test('double submit, failed verification and expired access preserve the same pending return',async()=>{
  const src=fs.readFileSync(require.resolve('../app-admin-deposits'),'utf8');
  const calls=[];
  const ctx={generation:0,busy:false,pending:null,editing:false,uid:()=>requestId(9345),
    setBusy(v){ctx.busy=v;},tell(){},handleError(){},async api(body){
      calls.push(body);
      throw Object.assign(Error('offline'),{status:calls.length>2?403:503});
    }};
  vm.runInNewContext(src.slice(src.indexOf('async function save(operation)'),src.indexOf('async function open(target)')),ctx);
  const op={action:'return',amount:120000};
  await Promise.all([ctx.save(op),ctx.save({...op})]);
  assert.deepEqual(calls.map(x=>x.action),['return','operation-status']);
  await ctx.save(ctx.pending);
  assert.equal(ctx.pending,op);
  assert.ok(calls.every(x=>x.requestId===requestId(9345)));
});

test('spin and raffle returns distinguish a saved result from an unavailable report and reject blank amounts',async()=>{
  const src=fs.readFileSync(require.resolve('../app-admin-deposits'),'utf8');
  const messages=[],calls=[];
  const ctx={spinReturns:{rows:[{key:'spin'}]},rafflePrizes:{rows:[{key:'prize'}]},
    parser:{money:Number},setBusy(){},tell(message){messages.push(message);},closeEditor(){},
    AbortController,setTimeout,clearTimeout,async fetch(){calls.push('raffle');return {ok:true,json:async()=>({ok:true})};},
    async api(body){calls.push(body.action);if(body.action==='list')throw Error('offline');return {ok:true};}};
  vm.runInNewContext(src.slice(src.indexOf('async function saveSpinReturn('),src.indexOf('function openPaymentForm(')),ctx);
  const form={dataset:{spinKey:'spin',prizeKey:'prize'}};
  for(const save of [ctx.saveSpinReturn,ctx.saveRafflePrize]){
    await save(form,{amount:'  '});
    assert.match(messages.at(-1),/Укажите/);
    await save(form,{amount:'50'});
    assert.match(messages.at(-1),/Возврат записан/);
  }
  assert.deepEqual(calls,['spin-return','list','raffle','list']);
});

test('manager edits own deposit, cannot impersonate its author or clear required income note',async()=>{
  const api=apiSetup();
  const original={action:'channel-operation',requestId:requestId(1901),channelId:'other',direction:'income',room:'X',playerId:'123',amount:10000,note:'Приход'};
  const created=await api.call(original,'admin-a');
  assert.equal(created.statusCode,200);
  const edit={action:'edit-channel-operation',requestId:requestId(1902),operationId:original.requestId,editVersion:0,channelId:'other',room:'X',playerId:'123',amount:12000,note:'Уточнение'};
  const denied=await api.call({...edit,createdBy:'admin-b',canDelete:true},'admin-b');
  assert.equal(denied.statusCode,403);
  const empty=await api.call({...edit,channelId:'runex',note:'   '},'admin-a');
  assert.equal(empty.statusCode,400);
  const saved=await api.call(edit,'admin-a');
  assert.equal(saved.statusCode,200);
  const row=saved.data.channelOperations.find(r=>r.id===original.requestId);
  assert.equal(row.note,edit.note);
  assert.equal(row.edits[0].before.note,original.note);
  assert.equal(row.edits[0].by,row.createdBy);
  assert.equal(saved.data.statistics.deposits,12000);
  assert.equal((await api.call({...edit,requestId:requestId(1903)},'admin-a')).statusCode,409);
});
