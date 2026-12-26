const test = require("node:test");
const assert = require("node:assert/strict");
const {
  validate,
  catalog,
  coach,
  createStore,
} = require("../lib/hand-feed-store");
const { hands, order } = require("../hand-feed-catalog");
test("Each published hand has four playable decisions and legal coach choices", () => {
  assert.equal(order.length, hands.length);
  assert.equal(catalog.size, hands.length);
  for (const [id, defs] of catalog) {
    assert.equal(defs.length, 4);
    defs.forEach((d, phase) => {
      assert.equal(d.phase, phase);
      for (const bit of coach[id][phase]) assert.ok(d.options[+bit]);
      d.options.forEach((pick, bit) => {
        const sized = ["Рейз", "Ставка"].includes(pick);
        const a = { phase, bit, size: sized ? d.min : null, ms: 33 };
        assert.equal(validate(id, a).pick, pick);
        assert.equal(
          validate(id, a).coach,
          coach[id][phase].includes(String(bit))
        );
        assert.equal(
          validate(id, { ...a, size: sized ? d.min - 1 : 123 }),
          null
        );
        if (sized) {
          assert.equal(validate(id, { ...a, size: d.max }).size, d.max);
          assert.equal(validate(id, { ...a, size: d.max + 1 }), null);
        }
      });
    });
  }
});
test("Invalid and out-of-turn input cannot supply player stats", () => {
  const a = { phase: 0, bit: 1, size: null, ms: 11, coach: true, at: 0 };
  assert.equal(validate("no-hand", a), null);
  for (const bad of [
    { phase: -1 },
    { phase: 4 },
    { bit: 3 },
    { ms: -1 },
    { size: 10 },
  ]) {
    assert.equal(validate("pick2906", { ...a, ...bad }), null);
  }
  const value = validate("pick2906", a);
  assert.equal(value.coach, false);
  assert.ok(value.at > 0);
});
test("Only admins may change publication. Removing a hand preserves records", async () => {
  const state = {};
  const events = [];
  const run = createStore({
    hashPairsToObject: (r) => r,
    pipeline: async (cmds) =>
      cmds.map(([cmd, k, id, val]) => {
        events.push(cmd);
        if (cmd === "HSET") state[id] = val;
        return { result: state };
      }),
  });
  const id = "pick2906";
  assert.equal(
    await run("player", false, { action: "publish", enabled: false, id }),
    null
  );
  assert.ok(!events.includes("HSET"));
  await run("owner", true, { action: "publish", enabled: false, id });
  assert.equal(await run("player", false, { action: "stats", id }), null);
  assert.ok(!events.includes("DEL"));
});
test("Hidden hands retain the owner's progress for immediate republication", async () => {
  const id = "pick2906";
  const record = { answers: [{ bit: 1 }] };
  const run = createStore({
    hashPairsToObject: (r) => r,
    pipeline: async (cmds) => cmds.map(([cmd, key]) => {
      if (key.endsWith(":publication")) return { result: { [id]: "0" } };
      if (cmd === "HGETALL" && key.includes(":user:"))
        return { result: { [id]: JSON.stringify(record) } };
      return { result: null };
    }),
  });
  for (const admin of [false, true]) {
    const data = await run("test", admin, { action: "list" });
    assert.ok(!data.visible.includes(id));
    assert.deepEqual(data.records[id], admin ? record : undefined);
  }
});

test("The feed endpoint rejects unsigned answers and publication requests", async () => {
  const handler = require("../lib/api-handlers/hand-feed");
  for (const action of ["answer", "publish", "list", "stats"]) {
    const req = { method: "POST", headers: {}, body: { action, admin: true, id: "pick2906" } };
    const res = {
      setHeader() {},
      status(code) { this.code = code; return this; },
      json(body) { this.body = body; },
    };
    await handler(req, res);
    assert.equal(res.code, 401);
    assert.equal(res.body.ok, false);
  }
});

test("Poker21 archive numbers follow Moscow start times, newest shown first", () => {
  const timeline = order.map(i => hands[i]);
  assert.equal(new Set(timeline.map(h => h.number)).size, timeline.length);
  timeline.forEach((h, i) => {
    assert.match(h.startedAt, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\+03:00$/);
    assert.equal(h.time, h.startedAt.slice(11, 16));
    assert.ok(Number.isInteger(h.number) && h.number > 0);
    if (i) {
      assert.ok(Date.parse(h.startedAt) <= Date.parse(timeline[i-1].startedAt));
      assert.ok(h.number < timeline[i-1].number);
    }
  });
});

test("Only finishers can see the selected branch, in pages of 20 public names", async () => {
  const members = Array.from({ length: 21 }, (_, i) => "account" + i);
  const id = "pick2906";
  const run = createStore({
    hashPairsToObject: () => ({}),
    pipeline: async commands => commands.map(([cmd, key, a, end]) => {
      if (cmd === "HGETALL") return { result: [] };
      if (cmd === "HGET")
        return { result: key.endsWith(":account0") ? '{"token":"complete"}' : null };
      assert.equal(cmd, "LRANGE");
      assert.ok(key.endsWith(":paths:pick2906:voters:12"));
      return { result: members.slice(a, end + 1) };
    }),
  }, async ids => ids.map(uid => "Ник" + members.indexOf(uid)));
  const query = { action: "voters", id, path: "12" };
  assert.equal(await run("unfinished", false, query), null);
  for (const bad of [{path:""}, {path:"10x"}, {path:"11111"}, {offset:-1}])
    assert.equal(await run("account0", false, {...query, ...bad}), null);
  const page = await run("account0", false, query);
  assert.equal(page.voters.length, 20);
  assert.equal(page.next, 20);
  assert.deepEqual(page.voters[0], { self:true, name:"Ник0" });
  assert.ok(!JSON.stringify(page).includes("account"));
  const last = await run("account0", false, { ...query, offset:page.next });
  assert.deepEqual(last, { voters:[{ self:false, name:"Ник20" }], next:null });
});
