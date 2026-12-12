"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const chipsHandler = require("../lib/api-handlers/pokerplus-chips");

function loadPokerPlusWithFetch(responses) {
  process.env.POKERPLUS_MERCHANT_ID = "merchant-test";
  process.env.POKERPLUS_SECRET_KEY = "secret-test";
  process.env.POKERPLUS_OPERATOR_MERCHANT_ID = "operator-merchant-test";
  process.env.POKERPLUS_OPERATOR_SECRET_KEY = "operator-secret-test";
  delete require.cache[require.resolve("../lib/pokerplus")];
  const calls = [];
  global.fetch = async function (url, options) {
    calls.push({ url: String(url), form: Object.fromEntries(options.body.entries()) });
    const payload = responses.shift();
    return { ok: true, status: 200, json: async () => payload };
  };
  return { api: require("../lib/pokerplus"), calls };
}

test("changeGroupMemberChips sends a signed positive or negative chip delta", async (t) => {
  const previousFetch = global.fetch;
  t.after(() => { global.fetch = previousFetch; });
  const guard=require('../lib/cash-operation-guard'),oldCheck=guard.check;guard.check=async()=>{};t.after(()=>{guard.check=oldCheck;});
  const fixture = loadPokerPlusWithFetch([
    { status: 1, data: { token: "token-test" } },
    { status: 1, data: [] },
  ]);

  const result = await fixture.api.changeGroupMemberChips({ userId: "990919", chips: -100, orderId: "12345678901234567890" });
  assert.deepEqual(result, { userId: "990919", chips: -100, orderId: "12345678901234567890" });
  assert.equal(fixture.calls[1].url.endsWith("/changeGroupMemberChips"), true);
  assert.deepEqual(fixture.calls[1].form, { userId: "990919", chips: "-100", orderId: "12345678901234567890", token: "token-test" });
});

test("changeGroupMemberChips requires the documented 20-digit order ID", async (t) => {
  const previousFetch = global.fetch;
  t.after(() => { global.fetch = previousFetch; });
  const fixture = loadPokerPlusWithFetch([]);
  await assert.rejects(
    fixture.api.changeGroupMemberChips({ userId: "990919", chips: 1, orderId: "short" }),
    /exactly 20 digits/
  );
  assert.equal(fixture.calls.length, 0);
});

test("agentSendChipsToPlayer rejects deductions before calling Poker21", async (t) => {
  const previousFetch = global.fetch;
  t.after(() => { global.fetch = previousFetch; });
  const fixture = loadPokerPlusWithFetch([]);
  await assert.rejects(
    fixture.api.agentSendChipsToPlayer({ agentId: "85956", userId: "89779", chips: -1 }),
    /greater than zero/
  );
  assert.equal(fixture.calls.length, 0);
});

test("getAgentBalances normalizes the documented balance response", async (t) => {
  const previousFetch = global.fetch;
  t.after(() => { global.fetch = previousFetch; });
  const fixture = loadPokerPlusWithFetch([
    { status: 1, data: { token: "token-test" } },
    { status: 1, data: { group_id: "1072", user_id: "85956", position: "3", group_gold: "36480192", group_gold_limit: "248900" } },
  ]);

  const result = await fixture.api.getAgentBalances({ agentId: "85956" });
  assert.deepEqual(result, {
    agentId: "85956",
    groupId: "1072",
    userId: "85956",
    position: "3",
    chips: 36480192,
    points: 248900,
  });
});

test("getGroupMemberData returns the player's merchant-club context", async (t) => {
  const previousFetch = global.fetch;
  t.after(() => { global.fetch = previousFetch; });
  const fixture = loadPokerPlusWithFetch([
    { status: 1, data: { token: "token-test" } },
    { status: 1, data: { data: [{ Id: "208238", Nike: "ПокерМанки", group_id: "758417", Role: "Manager", gold: "486214.6000" }] } },
  ]);

  const result = await fixture.api.getGroupMemberData({ userId: "208238" });
  assert.deepEqual(result, {
    userId: "208238",
    nickname: "ПокерМанки",
    groupId: "758417",
    role: "Manager",
    balance: 486214.6,
  });
  assert.equal(fixture.calls[1].url.endsWith("/getPlayerGroupData"), true);
});

test("Poker21 reconciliation accepts only the exact successful operation", () => {
  const orderId = "12345678901234567890";
  const pending = { orderId, userId: "208238", chips: "100" };
  assert.equal(chipsHandler.samePoker21Order({ orderId, status: 1, userId: "208238", chips: 100 }, pending), true);
  assert.equal(chipsHandler.samePoker21Order({ orderId, status: 1, userId: "208238", chips: 101 }, pending), false);
  assert.equal(chipsHandler.samePoker21Order({ orderId, status: 1, userId: "999999", chips: 100 }, pending), false);
  assert.equal(chipsHandler.samePoker21Order({ orderId, status: 0, userId: "208238", chips: 100 }, pending), false);
  assert.equal(chipsHandler.samePoker21Order({ orderId: "99999999999999999999", status: 1, userId: "208238", chips: 100 }, pending), false);
});

test("the same payment key always derives the same 20-digit Poker21 order ID", () => {
  const first = chipsHandler.poker21OrderId("payment:pay_123456");
  const second = chipsHandler.poker21OrderId("payment:pay_123456");
  assert.match(first, /^\d{20}$/);
  assert.equal(first, second);
  assert.notEqual(first, chipsHandler.poker21OrderId("payment:pay_123457"));
});

test('default service limit accepts 5000 and rejects 5001 before any payment',()=>{
 const fs=require('node:fs'),vm=require('node:vm'),source=fs.readFileSync(require.resolve('../lib/api-handlers/pokerplus-chips'),'utf8');
 const limit=source.match(/const MAX_ABS_CHIPS = [^;]+;/)[0],validation=source.slice(source.indexOf('function requestedChips('),source.indexOf('async function requireExpectedGroupMember'));
 const context={process:{env:{POKERPLUS_CHIPS_MAX_ABS:'1000'}},require:name=>{assert.equal(name,'../pokerplus-transfer-limit');return require('../lib/pokerplus-transfer-limit');}};vm.createContext(context);vm.runInContext(limit+validation,context);
 for(const amount of [1001,2000,4999,5000])assert.equal(context.requestedChips(amount),amount);
 for(const amount of [5001,10000])assert.throws(()=>context.requestedChips(amount),/per-operation limit/);
 for(const amount of [0,NaN,Infinity])assert.throws(()=>context.requestedChips(amount));
});

test('cash guard rejection stops the provider request before obtaining an operator token',async(t)=>{
 const previousFetch=global.fetch;const guard=require('../lib/cash-operation-guard'),previousCheck=guard.check;
 t.after(()=>{global.fetch=previousFetch;guard.check=previousCheck;});
 guard.check=async()=>{throw Error('approval required');};const f=loadPokerPlusWithFetch([]);
 await assert.rejects(f.api.changeGroupMemberChips({userId:'990919',chips:-100,orderId:'12345678901234567890'}),/approval required/);
 assert.equal(f.calls.length,0);
});
