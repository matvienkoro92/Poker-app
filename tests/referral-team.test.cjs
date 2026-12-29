"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { team, starts } = require("../lib/referral-team");
const { SAVE_INVITE, referralFromBodyOrInitData } = require("../lib/referrals");
const lua = require("../scripts/contract-redis-lua");
const me = "ID100000",
  now = Date.parse("2026-12-28T07:30:00+03:00"),
  day = 86400000;
function store() {
  const hashes = {};
  const h = (key) => (hashes[key] ??= {});
  const set = (key, id, value) => (h("poker_app:" + key)[id] = value);
  const run = ([cmd, key, ...args]) => {
    if (cmd === "EVAL")
      return lua(
        key,
        args.slice(1, +args[0] + 1),
        args.slice(+args[0] + 1),
        run
      );
    const values = h(key);
    if (cmd === "HSET") {
      values[args[0]] = args[1];
      return 1;
    }
    if (cmd === "HEXISTS") return Number(Object.hasOwn(values, args[0]));
    if (cmd === "HGET") return values[args[0]] ?? null;
    assert.ok(["SMISMEMBER", "HMGET"].includes(cmd));
    return args.map((id) => values[id] ?? null);
  };
  const db = {
    hscanall: async (key) => h(key),
    pipeline: async (commands) => commands.map((c) => ({ result: run(c) })),
  };
  const invite = (id, days = 1, game = id.slice(2), parent = me) => {
    const at = now - days * day;
    set("referrals:referrer", id, parent);
    set("referrals:at", id, at);
    set("id_to_user", id, "tg_" + id.slice(2));
    if (game) {
      set("pokerplus_user_ids", id, game);
      set("pokerplus_bound_at", id, at + 500);
    }
  };
  set("id_to_user", me, "tg_100000");
  return {
    db,
    set,
    run,
    invite,
    hashes,
    read: (opts = {}) => team(me, { db, now, ...opts }),
  };
}
test("First invitation is atomic, rejects a nonexistent parent and cannot be overwritten", () => {
  const { run, set, hashes } = store();
  const keys = [
    "referrals:referrer",
    "referrals:at",
    "referrals:source",
    "id_to_user",
    "account_redirects",
  ].map((k) => "poker_app:" + k);
  const save = (parent, at, source) =>
    lua(SAVE_INVITE, keys, ["ID200000", parent, at, source], run);
  assert.equal(save("ID300000", "1", "first"), 0);
  assert.equal(save(me, "2", "home"), 1);
  set("id_to_user", "ID300000", "tg_3");
  assert.equal(save("ID300000", "3", "profile"), 0);
  assert.deepEqual(
    keys.slice(0, 3).map((k) => hashes[k].ID200000),
    [me, "2", "home"]
  );
});
test("Only unique, active, linked players count. Other teams and moderation details stay private", async () => {
  const { invite, read, set, hashes } = store();
  invite("ID100001", 35);
  set("referrals:last_active", "ID100001", now - 30 * day);
  invite("ID100002", 32);
  invite("ID100003", 1, "");
  invite("ID100004");
  set("pokerplus_bound_at", "ID100004", now - 2 * day);
  invite("ID100005");
  invite("ID100006", 4, "100005");
  invite("ID100007");
  set("pokerplus_first_pair:v1", "poker21:100007", "ID900000");
  invite("ID100008");
  set("id_to_user", "ID100008", "tg_100000");
  invite("ID100009");
  set("app_blocked_users", "ID100009", 1);
  invite("ID100010");
  set("telegram_login_at", "ID100010", now - 8 * day);
  set("id_to_user", "ID200000", "tg_200000");
  invite("ID200001", 2, "200001", "ID200000");
  const out = await read();
  assert.equal(out.active, 1);
  assert.equal(out.invited.length, 10);
  assert.equal(out.invited.find((x) => x.id === "ID100002").state, "inactive");
  assert.equal(
    out.invited.find((x) => x.id === "ID100003").state,
    "registered"
  );
  assert.equal(out.audit, undefined);
  assert.doesNotMatch(
    JSON.stringify(out),
    /tg_|ID200001|ID900000|fee|rake|balance|email|gameId/
  );
  assert.doesNotMatch(
    Object.keys(hashes).join(","),
    /rake|balance|pokerplus_profiles|deposit/
  );
  assert.equal((await read({ admin: true })).audit.flagged.length, 7);
});
test("MSK week, month and winter boundaries, period rankings, return after inactivity", async () => {
  const { invite, set, read } = store();
  assert.deepEqual(starts(now), {
    week: Date.parse("2026-12-27T21:00Z"),
    month: Date.parse("2026-11-30T21:00Z"),
    season: Date.parse("2026-11-30T21:00Z"),
    all: 0,
  });
  assert.equal(
    starts(Date.parse("2027-01-10T00:00Z")).season,
    starts(now).season
  );
  invite("ID100001", 0.05);
  invite("ID100002", 8);
  invite("ID100003", 45);
  set("chat_last_seen", "tg_100003", now - 1);
  const { ranking: r } = await read();
  assert.deepEqual(
    [r.week[0].score, r.month[0].score, r.all[0].score],
    [1, 2, 3]
  );
});
test("Server refuses locked styles and keeps claimed designs across inactivity", async () => {
  const { invite, read, db } = store();
  assert.equal((await read({ select: 100 })).ok, false);
  assert.equal((await read({ select: -1 })).ok, false);
  for (let i = 1; i <= 3; i++) invite("ID10000" + i);
  assert.equal((await read({ select: 3 })).me.style, 3);
  const later = await read({ now: now + 60 * day });
  assert.equal(later.active, 0);
  assert.equal(later.me.style, 3);
  assert.equal((await read({ select: 0 })).me.style, 0);
  assert.equal((await team("ID100001", { db, now, select: -1 })).me.style, -1);
  assert.equal(
    (await read()).invited.find((r) => r.id === "ID100001").style,
    -1
  );
});
test("Empty team works and partial reads fail closed", async () => {
  const { read, db } = store();
  assert.deepEqual((await read()).invited, []);
  db.pipeline = async () => [];
  await assert.rejects(read(), /Incomplete/);
});

test("Validated Telegram launch takes priority over a different stored link", () => {
  assert.deepEqual(
    referralFromBodyOrInitData(
      { referrerId: "ID111111", referralStartParam: "profile__ref_ID111111" },
      "start_param=daily_poker__ref_ID222222"
    ),
    { routeStartParam: "daily_poker", referrerId: "ID222222" }
  );
});
