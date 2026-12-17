"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");

function setup(participantPhoto = async () => null) {
  const members = new Set();
  const otherMembers = new Set();
  const messages = [];
  let reachable = true, groupId = "";
  const pipeline = async (commands) => commands.map(([cmd, key, id]) => {
    const selected = key === "poker_app:tournament_bet_subscribers" ? members : otherMembers;
    if (cmd === "SISMEMBER") return { result: Number(selected.has(id)) };
    if (cmd === "SADD") selected.add(id);
    if (cmd === "SREM") selected.delete(id);
    return { result: 1 };
  });
  const deps = {
    "./club-insights": { telegram: (id, topic, value) => require('../lib/club-insights').telegram(id, topic, value, 'telegram', '', Date.now(), async () => []) },
    "node:fs/promises": fs.promises,
    "./tournament-bet-garage": { participantPhoto },
    "./telegram-group-policy": { eventChatId: async () => groupId },
    "./redis": { pipeline, sscanall: async (key) => [...(key === "poker_app:tournament_bet_subscribers" ? members : otherMembers)] },
    "./account-id": { getPreferredUserIdByDtId: async () => "tg_42" },
    "./telegram-participation-gate": { canReachTelegramBot: async () => reachable },
    "./telegram-bot-send": { sendTelegramMessage: async (token, msg) => { messages.push(msg); return { ok: true }; } },
    "./bot-subscription-events": { BOT_SUBSCRIPTION_SET_KEYS: require('../lib/bot-subscription-events').BOT_SUBSCRIPTION_SET_KEYS, hasAnyBotSubscription: async () => false, recordBotSubscriptionTransition: async () => {} },
  };
  const context = { module: { exports: {} }, require: (id) => deps[id], process: { env: {} }, URL, console };
  vm.runInNewContext(fs.readFileSync(require.resolve("../lib/tournament-bet-subscriptions"), "utf8"), context);
  return { api: context.module.exports, members, otherMembers, messages, setReachable: (value) => { reachable = value; }, setGroup: (id) => {groupId = id;} };
}
const auth = { ok: true, memberId: "tg_123", identity: { id: 123 } };

test("owner launch reaches all bot subscription categories once plus the group", async () => {
  const { api, members, otherMembers, messages, setGroup } = setup();
  members.add('123'); otherMembers.add('123'); otherMembers.add('456'); otherMembers.add('-999');
  setGroup('-1001227353220');
  await api.notify({ id: 'tb_owner', title: 'Magic', stakePrice: 500 }, 'token');
  assert.match(messages[0].photoBase64, /^\/9j/);
  assert.equal(messages[0].notificationScope, "tournament-bet-start");
  assert.ok(messages.slice(1).every(m => !m.photoBase64));
  assert.deepEqual(messages.map(msg => msg.chat_id), ['-1001227353220', '123', '456']);
  assert.ok(messages.every(msg => msg.buttonUrl.includes('tournament_bet_tb_owner')));
});

test("player-created event keeps its dedicated subscription audience", async () => {
  const { api, otherMembers, messages } = setup();
  otherMembers.add('456');
  await api.notify({ id: 'tb_player', title: 'Magic', stakePrice: 500, createdByPlayer: true }, 'token');
  assert.equal(messages.length, 0);
});

test("subscription persists, is idempotent, and can be disabled", async () => {
  const { api, members } = setup();
  assert.equal(await api.status(auth, "ID123456"), false);
  await api.subscribe(auth, "ID123456", true, "token");
  await api.subscribe(auth, "ID123456", true, "token");
  assert.equal(members.size, 1);
  assert.equal(await api.status(auth, "ID123456"), true);
  await api.subscribe(auth, "ID123456", false, "token");
  assert.equal(await api.status(auth, "ID123456"), false);
});

test("unreachable bot does not create a subscription; unauthenticated status is false", async () => {
  const { api, members, setReachable } = setup();
  setReachable(false);
  assert.equal((await api.subscribe(auth, "ID123456", true, "token")).ok, false);
  assert.equal(members.size, 0);
  assert.equal(await api.status({ ok: false }, ""), false);
});

test("new events notify only subscribers with an event deep link and stake", async () => {
  const { api, messages } = setup();
  await api.subscribe(auth, "ID123456", true, "token");
  await api.notify({ id: "tb_test_1", title: "Magic MKO", stakePrice: 500, tournamentTime: "18:00", createdByPlayer: true }, "token");
  assert.equal(messages.length, 1);
  assert.equal(messages[0].chat_id, "123");
  assert.match(messages[0].text, /Ставка на себя: 500 ₽/);
  assert.match(messages[0].text, /Magic MKO в 18 мск/);
  assert.match(messages[0].text, /Сейчас участников 0\./);
  assert.match(messages[0].text, /Регистрация закроется в 20:00 мск/);
  assert.doesNotMatch(messages[0].text, /Турнир вечера/);
  assert.equal(new URL(messages[0].buttonUrl).searchParams.get("startapp"), "tournament_bet_tb_test_1");
  await api.subscribe(auth, "ID123456", false, "token");
  await api.notify({ id: "tb_test_2", title: "Next", stakePrice: 100 }, "token");
  assert.equal(messages.length, 1);
});

test("new participant notifies existing event players once, without section subscription", async () => {
  const { api, messages } = setup();
  const newcomer = { accountId: "ID000003", memberId: "tg_333", name: "New Nick", stake: 1300 };
  const event = { id: "tb_join", title: "Magic MKO", stakePrice: 300, entries: [
    { accountId: "ID000001", memberId: "tg_111" },
    { accountId: "ID000002", memberId: "tg_222" },
    { accountId: "ID000004", memberId: "tg_111" }, newcomer,
  ] };
  await api.notifyParticipantJoined(event, newcomer, 9500, "token");
  assert.deepEqual(messages.map((msg) => msg.chat_id), ["111", "222"]);
  assert.match(messages[0].text, /Новый участник «New Nick» сделал ставку на себя/);
  assert.match(messages[0].text.replace(/\u00a0/g, " "), /Общий банк теперь: 9 500 ₽/);
  assert.match(messages[0].text.replace(/\u00a0/g, " "), /Сумма ставки: 1 300 ₽/);
  assert.match(messages[0].text, /Событие — турнир «Magic MKO»/);
  assert.match(messages[0].text, /Участники:\n1\. ID000001\n2\. ID000002\n3\. ID000004\n4\. New Nick\n\n✅/);
  assert.equal(new URL(messages[0].buttonUrl).searchParams.get("startapp"), "tournament_bet_tb_join");
});

test("first participant has no other participants to notify", async () => {
  const { api, messages } = setup();
  const entry = { accountId: "ID000001", memberId: "tg_111", name: "First" };
  await api.notifyParticipantJoined({ id: "tb_first", title: "Tournament", entries: [entry] }, entry, 500, "token");
  assert.equal(messages.length, 0);
});

test("registration confirmation goes to the entrant with their stake and updated bank", async () => {
  const { api, messages } = setup();
  const entry = { accountId: "ID000003", memberId: "tg_333", stake: 500 };
  await api.notifyRegistration({ id: "tb_registered", title: "Magic MKO", stakePrice: 999 }, entry, 9500, "token");
  assert.equal(messages.length, 1);
  assert.equal(messages[0].chat_id, "333");
  const text = messages[0].text.replace(/\u00a0/g, " ");
  assert.match(text, /Вы зарегистрированы в событии «Ставка на себя» в турнире «Magic MKO»/);
  assert.match(text, /Ваша ставка: 500 ₽/);
  assert.match(text, /Общий банк: 9 500 ₽/);
  assert.equal(new URL(messages[0].buttonUrl).searchParams.get("startapp"), "tournament_bet_tb_registered");
});

test("personal event creator receives confirmation with their initial bank", async () => {
  const { api, messages } = setup();
  const entry = { accountId: "ID000001", memberId: "tg_111", stake: 700 };
  await api.notifyRegistration({ id: "tb_personal", title: "Personal tournament", createdByPlayer: true }, entry, 700, "token");
  assert.equal(messages[0].chat_id, "111");
  assert.match(messages[0].text, /Ваша ставка: 700 ₽/);
  assert.match(messages[0].text, /Общий банк: 700 ₽/);
});


test("configured group receives creation and entrant announcements with event links", async () => {
  const { api, messages, setGroup } = setup(); setGroup("-1001227353220");
  const event={id:"tb_group_test",title:"Меджик",startingBank:5000,stakePrice:500,entries:[]};
  await api.notify(event,"test");
  const entrant={accountId:"ID123456",memberId:"tg_123",name:"Игрок",stake:500};event.entries.push(entrant);
  await api.notifyParticipantJoined(event,entrant,5500,"test");
  assert.equal(messages.length,2);
  for(const message of messages){assert.equal(message.chat_id,"-1001227353220");assert.equal(message.notificationScope,message === messages[0] ? "tournament-bet-start" : "tournament-bet");assert.match(message.buttonUrl,/startapp=tournament_bet_tb_group_test/);}
  assert.match(messages[0].text,/Новая/);assert.match(messages[1].text,/Игрок/);assert.match(messages[1].text,/5\s500/);
  assert.equal(messages[0].parseMode,"HTML");
  assert.match(messages[0].text,/Меджик\n\n<b>Банк на ставку: 5\s000 ₽<\/b>\n\n<b>Ставка на себя: 500 ₽<\/b>\n\nЗадача/);
});

test("club photo uses the new participant only and keeps the task on a long caption", async () => {
  const ids = [];
  const { api, messages, setGroup } = setup(async id => { ids.push(id); return "jpeg"; });
  setGroup("-100123");
  const newcomer = {accountId:"new", name:"Игрок"};
  const entries = Array.from({length:60}, () => ({accountId:"old",memberId:"tg_123",name:"Длинное имя игрока"}));
  entries.push(newcomer);
  await api.notifyParticipantJoined({id:"tb_photo",title:"MTT",entries}, newcomer, 7000, "test");
  assert.deepEqual(ids, ["new"]);
  const photo = messages.find(m => m.chat_id === "-100123");
  assert.equal(photo.notificationScope, "tournament-bet-joined");
  assert.equal(photo.photoBase64, "jpeg");
  assert.equal(photo.buttonText, "Открыть событие");
  assert.ok(photo.text.length <= 1024);
  assert.match(photo.text, /Полный список в событии\n\n✅ Задача/);
  assert.equal(messages.filter(m => m.photoBase64).length, 1);
});

test("club registration keeps the reserve vehicle if the vehicle render stalls", async () => {
  const page = {
    route: async () => {}, goto: async () => {}, addScriptTag: async () => {},
    evaluate: async fn => fn.name === "drawGarage" ? "reserve-vehicle-jpeg" : new Promise(() => {})
  };
  let closed = false;
  const browser = { newPage: async () => page, close: async () => { closed = true; } };
  const ctx = {module:{exports:{}}, process:{platform:"test"}, setTimeout, clearTimeout,
    console:{warn(){}}, require: id => id === "playwright-core" ?
      {chromium:{launch:async()=>browser}} : require(id)};
  vm.runInNewContext(fs.readFileSync(require.resolve("../lib/tournament-bet-garage"),"utf8"),ctx);
  const {api,messages,setGroup} = setup(() => ctx.module.exports.renderGarage({garage:{}},1));
  setGroup("-100123");
  const entrant = {accountId:"player",name:"Игрок"};
  await api.notifyParticipantJoined({id:"tb_test",title:"MTT",entries:[entrant]}, entrant, 500, "token");
  assert.equal(closed,true);
  assert.equal(messages.length,1);
  assert.equal(messages[0].notificationScope,"tournament-bet-joined");
  assert.equal(messages[0].photoBase64,"reserve-vehicle-jpeg");
  assert.equal(messages[0].buttonText,"Открыть событие");
  assert.match(messages[0].text,/Игрок/);
});

test("garage photo reuses only complete scenes with unchanged profile settings", async () => {
  let renders=0;
  const page={route:async()=>{},goto:async()=>{},addScriptTag:async()=>{},
    evaluate:async fn=>fn.name==="drawGarage"?"portrait":"scene"+(++renders)};
  const ctx={module:{exports:{}},process:{platform:"test"},setTimeout,clearTimeout,console,
    require:id=>id==="playwright-core"?{chromium:{launch:async()=>({newPage:async()=>page,close:async()=>{}})}}:require(id)};
  vm.runInNewContext(fs.readFileSync(require.resolve("../lib/tournament-bet-garage"),"utf8"),ctx);
  const render=ctx.module.exports.renderGarage;
  const data={selectedTransport:"kart",garage:{loadout:{paint:"mint"}}};
  assert.equal(await render(data),"scene1");
  assert.equal(await render(data),"scene1");
  data.garage.loadout.paint="red";
  assert.equal(await render(data),"scene2");
  data.selectedTransport="bmw-e60";
  assert.equal(await render(data),"scene3");
  data.level=63;
  assert.equal(await render(data),"scene4");
  data.winner={name:"Player",amount:7100};
  assert.equal(await render(data),"scene5");
  data.winner.amount=7500;
  assert.equal(await render(data),"scene6");
});
