const test=require('node:test'),assert=require('node:assert/strict');
const {createRaffleGroupNotifier}=require('../lib/raffle-group-notifications');
test('only active ticket raffles are announced once with direct link',async()=>{
 const store=new Map(),sent=[];const notify=createRaffleGroupNotifier({botToken:'test',eventChatId:async()=>'-1001227353220',pipeline:async commands=>commands.map(([cmd,key,value,...args])=>{if(cmd==='DEL'){store.delete(key);return {result:1}}if(args.includes('NX')&&store.has(key))return {result:null};store.set(key,value);return {result:'OK'}}),sendTelegramMessage:async(token,payload)=>{sent.push(payload);return {ok:true}}});
 const r={id:'abc',title:'Билеты в Меджик',status:'active',prizeKind:'tournament_ticket'};
 await notify({...r,status:'draft'});await notify({...r,prizeKind:'prizes'});assert.equal(sent.length,0);
 await notify(r);await notify(r);assert.equal(sent.length,1);assert.equal(sent[0].chatId,'-1001227353220');assert.equal(sent[0].notificationScope,'raffle-start');assert.equal(sent[0].parseMode,'HTML');assert.match(sent[0].buttonUrl,/startapp=r_abc$/);
 assert.equal(sent[0].photoMimeType,'image/jpeg');assert.ok(Buffer.from(sent[0].photoBase64,'base64').length>1000);
});
test('an image rendering failure releases the delivery lock for retry',async()=>{
 const commands=[];let sends=0;
 const notify=createRaffleGroupNotifier({botToken:'test',eventChatId:async()=>'-1001',pipeline:async rows=>{commands.push(...rows);return [{result:'OK'}]},renderAnnouncement:async()=>{throw Error('render failed')},sendTelegramMessage:async()=>{sends++;}});
 await assert.rejects(notify({id:'retry-art',status:'active',prizeKind:'cash'}),/render failed/);
 assert.equal(sends,0);assert.equal(commands.at(-1)[0],'DEL');
});
test('announcement includes total, quantities, values and tournament description with time',()=>{
 const {buildRaffleAnnouncement}=require('../lib/raffle-group-notifications');
 const text=buildRaffleAnnouncement({title:'Розыгрыш',groups:[{count:5,prize:'Беккинг-билет 1 000 ₽ — Меджик 18:00 МСК'}]});
 assert.match(text,/Общая сумма: 5\s000 ₽/);assert.match(text,/5 бил. по 1\s000 ₽/);assert.match(text,/Меджик 18:00 МСК/);
 assert.match(text,/^🎟\n<b>Розыгрыш<\/b>\n\n<b>Общая сумма: 5\s000 ₽<\/b>\n\n🔑 <b>Уровень доступа: всем<\/b>\n\n•/);
});

const { createRaffleCompletedGroupNotifier, buildRaffleCompletedAnnouncement } = require('../lib/raffle-group-notifications');
function completedHarness() {
  const store = new Map(), sent = [];
  let fail = false, chat = '-1001227353220';
  const notify = createRaffleCompletedGroupNotifier({
    botToken: 'test', eventChatId: async () => chat,
    pipeline: async commands => commands.map(([cmd, key, value, ...args]) => {
      if (cmd === 'SADD' || cmd === 'SREM') return { result: 1 };
      if (cmd === 'GET') return { result: store.get(key) || null };
      if (cmd === 'DEL') { store.delete(key); return { result: 1 }; }
      if (args.includes('NX') && store.has(key)) return { result: null };
      store.set(key, value); return { result: 'OK' };
    }),
    sendTelegramMessage: async (token, payload) => { if (fail) return { ok: false }; sent.push(payload); return { ok: true }; },
  });
  return { notify, sent, store, setFail(value) { fail = value; }, setChat(value) { chat = value; } };
}
test('completion announces actual winners for all prize types, with a button to completed results', async () => {
  const h = completedHarness();
  for (const prizeKind of ['cash', 'tournament_ticket']) {
    await h.notify({ id: prizeKind, completedNumber: 42, status: 'drawn', prizeKind, title: 'Вечерний розыгрыш', totalWinners: 10, groups: [{count: 2, prize: 'Беккинг-билет 500 ₽ — Вечерний & турнир'}], winners: [{ userId: '1', name: 'Игрок', p21Id: '1234' }, { userId: '2' }] });
  }
  assert.equal(h.sent.length, 2);
  for (const message of h.sent) {
    assert.equal(message.chatId, '-1001227353220');
    assert.equal(message.notificationScope, 'raffle-completed');
    assert.match(message.text, /завершён!/);
    assert.match(message.text, /Победителей: 2(?:\n|$)/);
    assert.equal(message.buttonText, 'Посмотреть розыгрыш');
    assert.match(message.buttonUrl, /startapp=raffle_42$/);
    assert.equal(message.parseMode, "HTML");
  }
  assert.equal(h.sent[1].text, '🎉 Розыгрыш билетов на турнир Вечерний &amp; турнир · 500 ₽ завершён!\nПобедителей: 2');
});
test('completion ignores unfinished/cancelled raffles and deduplicates parallel or repeated callbacks', async () => {
  const h = completedHarness(), raffle = { id: 'one', status: 'drawn', winners: [] };
  for (const status of ['active', 'draft', 'cancelled']) await h.notify({ ...raffle, status });
  assert.equal(h.sent.length, 0);
  await Promise.all([h.notify(raffle), h.notify(raffle)]);
  await h.notify(raffle);
  assert.equal(h.sent.length, 1);
  assert.match(h.sent[0].text, /Победителей: 0$/);
  assert.equal(h.store.get('poker_app:raffle_group_completed:one'), 'sent');
  assert.match(h.sent[0].buttonUrl, /startapp=raffle_one$/);
});
test('completion can retry a rejected send and does not consume delivery marker without a destination', async () => {
  const h = completedHarness(), raffle = { id: 'retry', status: 'drawn' };
  h.setChat(''); await h.notify(raffle); assert.equal(h.store.size, 0);
  h.setChat('-1001227353220'); h.setFail(true);
  await assert.rejects(h.notify(raffle)); assert.equal(h.store.size, 0);
  h.setFail(false); await h.notify(raffle); assert.equal(h.sent.length, 1);
  assert.match(buildRaffleCompletedAnnouncement(raffle), /Победителей: 0$/);
});

test('winners have safe mentions, ready players first and a separated reminder', () => {
  const text = buildRaffleCompletedAnnouncement({ title: '<Итоги>', winners: [
    { name: 'Ожидает', telegramUsername: '@waiting', userId: '12' },
    { name: 'Готов & игрок', userId: '34', winnerReady: true },
  ] });
  assert.match(text, /&lt;Итоги&gt;/);
  assert.match(text, /✅ Готов &amp; игрок — <a href="tg:\/\/user\?id=34">Готов &amp; игрок<\/a>\nГотов\n\n⏳ Ожидает — @waiting\nНе готов\n\nНажмите «Готов», чтобы забрать билет\./);
});
test('ready changes edit the saved message and preserve its button', async () => {
  const store = new Map(), edits = []; let sends = 0;
  const notify = createRaffleCompletedGroupNotifier({ botToken: 'test', eventChatId: async () => '-1001',
    pipeline: async commands => commands.map(([cmd, key, value, ...args]) => {
      if (cmd === 'SADD' || cmd === 'SREM') return { result: 1 };
      if (cmd === 'GET') return { result: store.get(key) || null };
      if (cmd === 'DEL') { store.delete(key); return { result: 1 }; }
      if (args.includes('NX') && store.has(key)) return { result: null };
      store.set(key, value); return { result: 'OK' };
    }),
    sendTelegramMessage: async () => { sends++; return { ok: true, messageId: 75 }; },
    editTelegramMessage: async (_, payload) => { edits.push(payload); return { ok: true }; },
  });
  const raffle = { id: 'update', status: 'drawn', winners: [{ name: 'Игрок', telegramUsername: 'player' }] };
  await notify(raffle);
  raffle.winners[0].winnerReady = true;
  await notify(raffle);
  assert.equal(sends, 1); assert.equal(edits.length, 1);
  assert.equal(edits[0].messageId, 75); assert.equal(edits[0].chatId, '-1001');
  assert.match(edits[0].text, /✅ Игрок — @player\nГотов/); assert.doesNotMatch(edits[0].text, /Нажмите/);
  assert.equal(edits[0].buttonText, 'Посмотреть розыгрыш');
  await notify(raffle);
  assert.equal(edits.length, 1);
});

test('reroll retains unclaimed players separately and marks replacement winners', () => {
  const text = buildRaffleCompletedAnnouncement({ winners: [
    { name: 'Первый', telegramUsername: 'first', winnerReadyExpired: true, winnerReadyState: 'missed' },
    { name: 'Второй', telegramUsername: 'second', winnerReroll: true, winnerReady: true },
    { name: 'Третий', telegramUsername: 'third', winnerReroll: true },
    { name: 'Четвертый', telegramUsername: 'fourth', winnerBurned: true },
    { name: 'Пятый', telegramUsername: 'fifth', winnerReady: true },
  ] });
  assert.match(text, /Победителей: 3/);
  assert.match(text, /✅ Пятый — @fifth\nГотов\n\nПобедители реролла:\n✅ Второй — @second\nГотов\n\n⏳ Третий — @third/);
  assert.match(text, /Не забрали билет:\n❌ Первый — @first\nНе забрал\n❌ Четвертый — @fourth\nНе забрал/);
  assert.match(text, /\n\nНажмите «Готов»/);
});
test('no reminder remains when all tickets expired', () => {
  const text = buildRaffleCompletedAnnouncement({ winners: [{ name: 'Игрок', winnerReadyState: 'burned' }] });
  assert.match(text, /❌ Игрок\nНе забрал/);
  assert.match(text, /Победителей: 0/);
  assert.doesNotMatch(text, /Нажмите «Готов»/);
});

test('Poker21 IDs appear for original, reroll and unclaimed players before status marks', () => {
  const text = buildRaffleCompletedAnnouncement({ winners: [
    { name: 'Первый', telegramUsername: 'first', p21Id: '12345', winnerReady: true },
    { name: 'Второй', telegramUsername: 'second', p21Id: '67890', winnerReroll: true },
    { name: 'Третий', telegramUsername: 'third', p21Id: '54321', winnerReadyExpired: true },
    { name: 'Без ID', telegramUsername: 'no_id' },
  ] });
  assert.match(text, /✅ Первый — @first · ID 12345\nГотов/);
  assert.match(text, /@second · ID 67890/);
  assert.match(text, /❌ Третий — @third · ID 54321\nНе забрал/);
  assert.doesNotMatch(text, /@no_id · ID/);
});

test('active cash raffles announce their start once in the group', async () => {
  const sent = [], store = new Set();
  const notify = createRaffleGroupNotifier({ botToken: 'test', eventChatId: async () => '-1001',
    pipeline: async commands => commands.map(([cmd,key,value,...args]) => {
      if (args.includes('NX') && store.has(key)) return { result: null };
      store.add(key); return { result: 'OK' };
    }),
    sendTelegramMessage: async (_, payload) => { sent.push(payload); return { ok: true }; },
  });
  const raffle = { id: 'cash', status: 'active', prizeKind: 'cash', title: 'Кеш 20/40', groups: [{count: 7, prize: '1000 ₽ на кеш 20/40'}] };
  await notify(raffle); await notify(raffle);
  assert.equal(sent.length, 1);
  assert.match(sent[0].text, /Новый розыгрыш бай-инов на кеш/);
  assert.match(sent[0].text, /7 бай-ин/);
  assert.match(sent[0].buttonUrl, /startapp=r_cash$/);
});

test('readiness and seating countdowns use deadlines and disappear when resolved', () => {
  const { winnerCountdown } = require('../lib/raffle-group-notifications');
  const now = Date.parse('2026-10-10T10:00:00Z');
  const winner = { name: 'Игрок', winnerReadyDeadlineAt: '2026-10-10T10:07:00Z' };
  assert.equal(winnerCountdown(winner, now), '⏳ Не готов · осталось 7 мин');
  assert.equal(winnerCountdown(winner, now + 60000), '⏳ Не готов · осталось 6 мин');
  assert.equal(winnerCountdown({ ...winner, winnerReady: true }, now), '');
  assert.equal(winnerCountdown({ ...winner, winnerReadyExpired: true }, now), '');
  const cash = { ...winner, winnerReady: true, cashSeatingMonitor: {status:'pending', issuedAt:'2026-10-10T09:58:00Z'} };
  assert.equal(winnerCountdown(cash, now), '⏳ сесть за стол: 8 мин');
  assert.match(buildRaffleCompletedAnnouncement({ winners: [cash] }, now), /✅ Игрок\nГотов · сесть за стол: 8 мин/);
  assert.equal(winnerCountdown(cash, now + 480000), '⏳ проверяем посадку');
  assert.equal(winnerCountdown({...cash, cashSeatingMonitor:{status:'returning'}}, now), '⏳ проверяем возврат бай-ина');
  for (const status of ['seated', 'returned']) {
    assert.equal(winnerCountdown({ ...cash, cashSeatingMonitor: {...cash.cashSeatingMonitor, status} }, now), '');
  }
  assert.equal(winnerCountdown({ ...winner, winnerReadyDeadlineAt: 'invalid' }, now), '');
});

test('minute refresh loads current raffle state and removes deleted or unfinished raffles', async () => {
  const { refreshGroupTimers } = require('../lib/raffle-group-notifications');
  const updated = [], removed = [];
  await refreshGroupTimers({
    pipeline: async commands => commands.map(([cmd,key,id]) => {
      if (cmd === 'SMEMBERS') return { result: ['live','deleted','active'] };
      if (cmd === 'MGET') return { result: commands[0].slice(1).map(k => k.endsWith(':deleted') ? null : JSON.stringify({status:k.endsWith(':active')?'active':'drawn',winners:[{winnerReady:true}]})) };
      if (cmd === 'SREM') { removed.push(id); return {result:1}; }
      throw Error(cmd);
    }),
    notify: async raffle => updated.push(raffle),
  });
  assert.deepEqual(updated.map(raffle => raffle.id), ['live']);
  assert.equal(updated[0].winners[0].winnerReady, true);
  assert.deepEqual(removed.sort(), ['active','deleted']);
});

test('cash group post distinguishes readiness from actual seating', () => {
  const text = buildRaffleCompletedAnnouncement({prizeKind:'cash',winners:[
    {name:'Сел',winnerCashTable:'Classic · 20/40 · №7',winnerReady:true,winnerStatus:'ok',cashSeatingMonitor:{status:'seated'}},
    {name:'Ждём',winnerReady:true,winnerStatus:'ok',cashSeatingMonitor:{status:'pending',issuedAt:'2026-10-10T10:00:00Z'}},
    {name:'Не сел',winnerReady:true,winnerStatus:'ok',cashSeatingMonitor:{status:'returned'}},
  ]}, Date.parse('2026-10-10T10:02:00Z'));
  assert.match(text,/✅ Сел\nГотов · сел 🪑 Classic · 20\/40 · №7/);
  assert.match(text,/🔵 Ждём\nГотов · ожидаем посадку · сесть за стол: 8 мин/);
  assert.match(text,/❌ Не сел\nНе сел за 10 минут/);
});

test('cash start names the destination and totals bare numeric buy-ins', () => {
  const {buildRaffleAnnouncement} = require('../lib/raffle-group-notifications');
  const text = buildRaffleAnnouncement({prizeKind:'cash', title:'Беккинг байины на кеш Бонус гейм 20/40 и 5/10', groups:[{count:3,prize:'200'}]});
  assert.match(text,/Куда: Бонус гейм 20\/40 и 5\/10/);
  assert.match(text,/Общая сумма: 600 ₽/);
  assert.match(text,/3 бай-ин\. по 200 ₽ — Бонус гейм 20\/40 и 5\/10/);
  assert.doesNotMatch(text,/не указана/);
});

test('completed cash post specifies destination and buy-in amounts', () => {
  const text = buildRaffleCompletedAnnouncement({prizeKind:'cash',title:'Беккинг байины на кеш Бонус гейм 20/40 и 5/10',groups:[{count:3,prize:'200'}]});
  assert.match(text,/Куда: Бонус гейм 20\/40 и 5\/10/);
  assert.match(text,/3 бай-ин\. по 200 ₽/);
});

test('final cash status stays queued until Telegram accepts the edit', async () => {
  const raffle = {id:'delivery', status:'drawn', prizeKind:'cash', winners:[{winnerReady:true, winnerSeatStatus:'seated'}]};
  let removed = false, delivered = false;
  const notify = createRaffleCompletedGroupNotifier({
    botToken:'test', eventChatId:async()=>'-1001',
    pipeline:async commands=>commands.map(([op])=>{
      if (op === 'GET') return {result:JSON.stringify({chatId:'-1001',messageId:12,text:'ожидаем посадку'})};
      if (op === 'SREM') removed = true;
      return {result:'OK'};
    }),
    editTelegramMessage:async()=>({ok:delivered}),
  });
  await assert.rejects(notify(raffle), /update failed/);
  assert.equal(removed,false);
  delivered = true;
  await notify(raffle);
  assert.equal(removed,true);
});

test('start caption highlights inherited access and identifies each prize group when levels differ',()=>{
 const {buildRaffleAnnouncement}=require('../lib/raffle-group-notifications');
 const ticket={count:2,prize:'Билет 2000 ₽'};
 const raffle={accessLevel:10,maxAccessLevel:19,groups:[ticket]};
 assert.match(buildRaffleAnnouncement(raffle),/\n\n🔑 <b>Уровень доступа: 10–19<\/b>\n\n•/);
 const mixed=buildRaffleAnnouncement({...raffle,groups:[ticket,{...ticket,accessLevel:20}]});
 assert.match(mixed,/Уровень доступа: 10–19 · 20\+/);
 assert.match(mixed,/доступ: 10–19<\/b>\n•.*доступ: 20\+/);
});

test('old return timers retire without Telegram requests, fresh rounds and seating still update', async () => {
  const {refreshGroupTimers} = require('../lib/raffle-group-notifications');
  const removed = [], updated = [];
  const winners = [{cashSeatingMonitor:{status:'returning'}},
    {winnerReadyDeadlineAt:new Date(Date.now()+60000).toISOString()},
    {cashSeatingMonitor:{status:'pending',issuedAt:new Date().toISOString()}}];
  await refreshGroupTimers({
    pipeline:async commands=>commands.map(([cmd,key,id])=>{
      if(cmd==='SMEMBERS') return {result:['old','reroll','seat']};
      if(cmd==='MGET') return {result:winners.map(w=>JSON.stringify({
        status:'drawn',endDate:'2020-01-01T10:00:00Z',winners:[w]
      }))};
      if(cmd==='SREM') removed.push(id);
      return {result:1};
    }),
    notify:async r=>updated.push(r.id),
  });
  assert.deepEqual(removed,['old']);
  assert.deepEqual(updated,['reroll','seat']);
});

test('missing Telegram post is retired without reposting, other errors remain retryable', async () => {
  const raffle={id:'missing',status:'drawn',prizeKind:'cash',winners:[{winnerReadyDeadlineAt:new Date(Date.now()+60000).toISOString()}]};
  let saved=JSON.stringify({chatId:'-1001',messageId:12,text:'original'}), queued=false, edits=0, code;
  const notify=createRaffleCompletedGroupNotifier({
    botToken:'test',eventChatId:async()=>'-1001',
    pipeline:async commands=>commands.map(([cmd,key,value])=>{
      if(cmd==='GET') return {result:saved};
      if(cmd==='SET') saved=value;
      if(cmd==='SADD'||cmd==='SREM') queued=cmd==='SADD';
      return {result:1};
    }),
    editTelegramMessage:async()=>{edits++;return {ok:false,code}},
    sendTelegramMessage:async()=>assert.fail('duplicate post'),
  });
  for(code of ['telegram_edit_400','telegram_edit_429','telegram_edit_transport']){
    await assert.rejects(notify(raffle),/update failed/);
    assert.equal(queued,true);
  }
  code='telegram_edit_unavailable';
  await notify(raffle);
  await notify(raffle);
  assert.equal(queued,false);
  assert.equal(edits,4);
  assert.equal(JSON.parse(saved).text,'original');
});
test('active-only note follows the checkbox for cash and tickets',()=>{
 const {buildRaffleAnnouncement}=require('../lib/raffle-group-notifications');
 for(const prizeKind of ['cash','tournament_ticket']){
  const raffle={prizeKind,groups:[{count:1,prize:'200 ₽'}]};
  assert.match(buildRaffleAnnouncement({...raffle,activityMode:'required'}),/Для активных|Только для активных игроков · 5 000 XP за 30 дней/);
  assert.doesNotMatch(buildRaffleAnnouncement({...raffle,activityMode:'off'}),/активных/);
 }
});
