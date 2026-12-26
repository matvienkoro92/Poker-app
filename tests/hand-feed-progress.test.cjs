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
  for (const action of ["answer", "publish", "voters", "stats"]) {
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

test("Guests can only list published hands and never read or write player data", async () => {
  const hidden = [...catalog.keys()][0];
  const reads = [];
  const handle = createStore({
    hashPairsToObject: () => ({ [hidden]: "0" }),
    pipeline: async commands => {
      reads.push(...commands);
      return [{ result: [] }];
    },
  });
  for (const uid of [null, "guest_test"]) {
    assert.deepEqual(await handle(uid, false, { action: "list" }), {
      guest: true,
      visible: [...catalog.keys()].filter(id => id !== hidden),
    });
    for (const action of ["answer", "stats", "voters", "publish"])
      assert.equal(await handle(uid, true, { action, id: hidden }), null);
  }
  assert.deepEqual(reads, Array(2).fill(["HGETALL", "poker_app:hands:v1:publication"]));
});

test("Unsigned list requests return only published IDs even with an admin flag", async t => {
  const redis = require("../lib/redis");
  const handler = require("../lib/api-handlers/hand-feed");
  const [hidden, ...visible] = catalog.keys();
  t.mock.method(redis, "isConfigured", () => true);
  t.mock.method(redis, "pipeline", async commands => {
    assert.deepEqual(commands, [["HGETALL", "poker_app:hands:v1:publication"]]);
    return [{ result: [hidden, "0"] }];
  });
  const res = {
    setHeader() {},
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; },
  };
  await handler({ method: "POST", headers: {}, body: { action: "list", admin: true } }, res);
  assert.equal(res.code, 200);
  assert.deepEqual(res.body, { ok: true, guest: true, visible });
});

function prizeProfiles(key, ids, profiles = {}) {
  return {result:ids.map(id => {
    const { linked = true, points = 5500, boundAt = 1 } = profiles[id] || {};
    if (key === "poker_app:pokerplus_user_ids") return linked ? "123456" : null;
    if (key === "poker_app:pokerplus_bound_at") return boundAt;
    if (key === "poker_app:pokerplus_profiles")
      return points == null ? null : JSON.stringify({gameExperience:points});
    if (key === "poker_app:id_to_user") return null;
    throw Error(key);
  })};
}

test("Weekly decisions: Moscow Monday, first answers, ties, guest exclusion and private IDs", async t => {
  const start = Date.parse("2027-01-03T21:00:00Z");
  const end = start + 7 * 86400000;
  let now = end - 1;
  t.mock.method(Date, "now", () => now);
  const hand = (n, at, length = 4) => JSON.stringify({
    answers: Array.from({length}, (_,i) => ({ coach: i < n, at: i === 3 ? at : at - 100 })),
  });
  const records = {
    private1: {a: hand(4, start), b: hand(0, start - 1), c: hand(0, start, 3)},
    private2: {a: hand(3, start), b: hand(3, end - 1)},
    private3: {a: hand(1, start), b: hand(4, end)},
    private4: {a: hand(4, start - 1)},
    private5: {a: hand(2, start), b: hand(4, start)},
    guest_test: {a: hand(4, start)},
  };
  let reads = 0;
  const run = createStore({
    hashPairsToObject: x => x,
    pipeline: async commands => commands.map(([op,key,...ids]) => {
      if (op === "HMGET") return prizeProfiles(key, ids);
      if (op === "ZRANGE") {
        reads++;
        return {result:Object.keys(records)};
      }
      assert.equal(op,"HGETALL");
      return { result: records[key.split(":").at(-1)] };
    }),
  }, async ids => ids.map(() => "Игрок"));
  const body = {action:"leaderboard"};
  assert.equal(await run(null,false,body),null);
  assert.equal(await run("guest_test",false,body),null);
  assert.equal(await run("private1",false,{...body,offset:-1}),null);
  const data = await run("private2",false,body);
  assert.deepEqual(data.week,{start,end});
  assert.deepEqual(data.rows.map(x=>[x.rank,x.points,x.self]),[[1,91.75,false],[2,91.75,true],[3,66.5,false],[4,41.75,false]]);
  assert.equal(data.maxTotal, 8);
  assert.deepEqual(data.mine,{rank:2,hits:6,total:8,points:91.75,ticket:500,gap:0});
  assert.ok(!JSON.stringify(data).includes("private"));
  assert.equal((await run("private4",false,body)).mine,null);
  assert.equal(reads,1);
  now = end;
  assert.equal((await run("private3",false,body)).count,1);
  assert.equal(reads,2);
});

test("Weekly tournament tickets go to four players, accuracy then earlier finish breaks ties", async t => {
  const start = Date.parse("2027-01-03T21:00:00Z");
  let now = start + 50000;
  t.mock.method(Date, "now", () => now);
  const players = ["one","two","three","late","early","accurate"];
  const run = createStore({
    hashPairsToObject: x => x,
    pipeline: async commands => commands.map(([op,key,...ids]) => {
      if (op === "HMGET") return prizeProfiles(key, ids);
      if (op === "ZRANGE") return {result:players};
      const index = players.indexOf(key.split(":").at(-1));
      const hits = [44,42,40,17,17,19][index];
      const at = start + [100,200,300,500,400,600][index];
      return { result: Object.fromEntries(Array.from({length:[11,11,11,7,7,6][index]}, (_,i) =>
        [i, JSON.stringify({answers:Array.from({length:4}, (_,j) => ({at:at+i,coach:4*i+j<hits}))})])) };
    }),
  }, async ids => ids);
  const body = {action:"leaderboard"};
  const live = await run("early",false,body);
  assert.deepEqual(live.rows.map(r => r.name), ["one","two","three","accurate","early","late"]);
  assert.deepEqual(live.rows.slice(3).map(r => r.points),[62.67,62.67,62.67]);
  assert.deepEqual(live.rows.map(r => r.ticket),[1000,500,500,500,0,0]);
  assert.equal(live.mine.gap,0);
  assert.equal(live.mine.ticket,0);
  assert.equal(live.rows.reduce((sum,row) => sum + row.ticket, 0),2500);
  assert.equal(live.final,false);
  now = live.week.end;
  assert.equal((await run("one",false,body)).count,0);
  const last = await run("early",false,{...body,previous:true});
  assert.equal(last.final,true);
  assert.deepEqual(last.rows,live.rows);
  assert.equal(last.mine.ticket,0);
});

test("Launch standings survive Dec 28, close after Jan 3 MSK and remain one previous period", async t => {
  const start = Date.parse("2026-12-21T00:00:00+03:00");
  const middle = Date.parse("2026-12-28T00:00:00+03:00");
  const end = Date.parse("2027-01-04T00:00:00+03:00");
  let now = middle - 1;
  t.mock.method(Date, "now", () => now);
  const hand = at => JSON.stringify({ answers: Array.from({length:4}, () => ({at, coach:true})) });
  const records = { first:hand(start), before:hand(start-1) };
  const run = createStore({
    hashPairsToObject: x => x,
    pipeline: async commands => commands.map(([op,key,...ids]) => op === "HMGET" ? prizeProfiles(key, ids) : {result:op === "ZRANGE" ? ["me"] : records}),
  });
  const get = (previous=false) => run("me",false,{action:"leaderboard",previous});
  assert.deepEqual((await get()).week,{start,end});
  now = middle;
  assert.equal((await get()).mine.total,4);
  assert.equal((await get(true)).week.end,start);
  records.last = hand(end-1);
  records.next = hand(end);
  now = end-1;
  const final = await get();
  assert.equal(final.mine.total,8);
  now = end;
  assert.deepEqual((await get(true)).rows,final.rows);
  assert.deepEqual((await get(true)).week,{start,end});
  assert.deepEqual((await get()).week,{start:end,end:end+7*86400000});
  assert.equal((await get()).mine.total,4);
});

test("Only linked players at level 3+ set the weekly maximum and compete for tickets", async () => {
  const profiles = {
    unlinked: {linked:false,points:10000}, second: {points:5499},
    third: {points:5500}, fourth: {points:8500}, missing: {points:null}
  };
  const hand = JSON.stringify({answers:Array.from({length:4},()=>({coach:true,at:Date.now()}))});
  const run = createStore({
    hashPairsToObject: x => x,
    pipeline: async commands => commands.map(([op,key,...ids]) => {
      if (op === "ZRANGE") return {result:Object.keys(profiles)};
      if (op === "HMGET") return prizeProfiles(key,ids,profiles);
      return {result:key.endsWith(":unlinked") || key.endsWith(":second") ? {a:hand,b:hand} : {a:hand}};
    }),
  }, async ids => ids);
  const get = id => run(id,true,{action:"leaderboard", level:100, linked:true});
  const data = await get("unlinked");
  assert.equal(data.access,"unlinked");
  assert.equal(data.mine,null);
  assert.equal(data.count,2);
  assert.equal(data.maxTotal,4);
  assert.deepEqual(data.rows.map(r=>r.ticket),[1000,500]);
  assert.equal((await get("second")).access,"level");
  assert.equal((await get("missing")).access,"unverified");
  assert.equal((await get("third")).mine.points,100);
  profiles.third.linked = false;
  profiles.second.points = 5500;
  assert.equal((await get("third")).mine,null);
  assert.equal((await get("second")).mine.rank,1);
});
