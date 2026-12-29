const test = require("node:test");
const assert = require("node:assert/strict");
const year = require("../lib/year-2026");

const G = require("../app-garage-catalog");
const appearance = require("../lib/profile-appearance");
const ctx = (action, candidate) => ({
  accountId: "ID1",
  body: { action: "year-" + action, candidate },
});
test("No unlock from level, client nick or unbound profile", async () => {
  assert.deepEqual(year.prizes({ nick: "Waaar", bound: false }), []);
  assert.throws(() => G.normalize({ suit: "gala26" }, { level: 100 }, true));
  assert.throws(() => appearance.validate({ frame: "year26" }, []));
  assert.equal(
    G.normalize({ suit: "gala26" }, { level: 1, year26: true }, true).suit,
    "gala26"
  );
  assert.equal(G.savedLoadout({ suit: "gala26" }, {}).suit, "gala26");
  await assert.rejects(
    year.gifts(
      ctx("claim"),
      async () => [null, null],
      async () => ({ bound: false, nick: "Waaar" })
    ),
    { status: 403 }
  );
  await assert.rejects(
    year.gifts(ctx("frame"), async () => [null, null]),
    { status: 403 }
  );
});
test("Collect once, retain previous frame and portrait", async () => {
  let raw,
    saved = JSON.stringify({ frame: "ice", portrait: "avatar" });
  const db = async ([cmd]) => {
    if (cmd[0] === "HGET") return [raw, saved];
    if (cmd[3] === year.claims) raw = cmd.at(-1);
    else saved = cmd.at(-1);
    return [1];
  };
  const run = (a) =>
    year.gifts(ctx(a), db, async () => ({ bound: true, nick: "ПокерМанки" }));
  const result = await run("claim");
  assert.deepEqual(result.owned, ["Участник 2026"]);
  assert.deepEqual((await run("claim")).owned, result.owned);
  assert.equal((await run("gifts")).available, false);
  assert.equal((await run("frame")).frame, true);
  assert.equal((await run("unframe")).frame, false);
  assert.deepEqual(JSON.parse(saved), { frame: "ice", portrait: "avatar" });
});
const { activity } = require("../lib/year-activity-2026");
test("Activity reads only session identities and skips stale hand totals", async () => {
  const a = await activity(
    {
      accountId: "ID123456",
      memberId: "tg_123",
      body: { accountId: "ID999999" },
    },
    async (commands) => {
      assert(!JSON.stringify(commands).includes("ID999999"));
      assert.equal(commands.length, 4);
      assert.doesNotMatch(JSON.stringify(commands), /first_seen|login_at|linked_at|bound_at/);
      return [
        3,
        ["1", 1, 5000, 2, 10000],
        12,
        ["1", 11, 80, 40],
      ];
    }
  );
  assert.deepEqual(a.raffle, { wins: 3, amount: 150 });
  assert.deepEqual(a.deal, { count: 12 });
  assert.equal(a.friends, 3);
  assert.ok(!("xp" in a));
  assert.ok(!("journey" in a));
});
test("Retired nominations are omitted from legacy claims and hall trophies", async () => {
  const legacy = ["Участник 2026", "Терминатор", "Миллионеры"];
  const result = await year.gifts(
    ctx("gifts"),
    async () => [JSON.stringify(legacy), null],
    async () => ({ bound: true, nick: "ПокерМанки" })
  );
  assert.equal(result.available, false);
  assert.deepEqual(result.owned, ["Участник 2026"]);
  assert.deepEqual(year.trophies(legacy).map((t) => t.id), ["year26-participant"]);
  assert.deepEqual(year.trophies([]), []);
});
test("Archive eligibility preview has no writes", async () => {
  const profile = { bound: true, nick: "ПокерМанки" };
  assert.deepEqual(year.prizes(profile), ["Участник 2026"]);
  const result = await year.gifts(
    ctx("gifts"),
    async (cmds) => {
      assert.deepEqual(
        cmds.map((c) => c[0]),
        ["HGET", "GET"]
      );
      return [null, null];
    },
    async () => profile
  );
  assert.equal(result.available, true);
});
test("Personal calendar matches best month after rounding once", () => {
  for (const p of require("../year-2026.json").players) {
    const m = p.months.indexOf(Math.max(...p.months));
    const lastDay = new Date(Date.UTC(2026, m + 1, 0)).getUTCDate();
    const days = p.bestDays.map(([day]) => day);
    assert.equal(new Set(days).size, days.length);
    assert(days.every((day) => day >= 1 && day <= lastDay));
    const cents = p.bestDays.reduce((n, [, v]) => n + Math.round(v * 100), 0);
    assert.equal(Math.round(cents / 100), p.months[m], p.nick);
  }
});
const buildYear = require("../scripts/generate-year-2026.cjs");
function result(day, time, nick, place, reward) {
  const dateLabel = day + ".05.2026";
  return {
    date: "2026-05-" + day,
    dateLabel,
    tournamentId: [dateLabel, time, "Test"].join("|"),
    tournament: "Test",
    nick,
    place,
    reward,
  };
}
test("First prize day groups paid results by tournament date and player, never profile age", () => {
  const { players } = buildYear([
    result("17", "22:30", "Waaar", 1, 120),
    result("02", "18:00", "Waaar", 7, 0),
    result("03", "19:00", "Bravo", 3, 10),
    result("04", "22:30", "Waaarr", 2, 20.25),
    result("04", "17:00", "Waaar", 3, 50.10),
    result("05", "17:00", "Charlie", 8, 0),
  ]);
  assert.deepEqual(players.find(p => p.id === "waaar").firstPrizeDay, {
    date: "04.05.2026", amount: 70.35,
  });
  assert.ok(players.filter(p => p.id !== "waaar").every(p => !p.firstPrizeDay));
});
test("Rival counts unique top pairs, ignores missing and ambiguous places and merges aliases", () => {
  const results = [];
  function pair(day, a, b) {
    results.push(
      result(day, "20:00", a, 1, 100),
      result(day, "20:00", b, 2, 0)
    );
  }
  pair("01", "Waaar", "Bravo");
  pair("02", "Bravo", "Waaarr");
  pair("03", "Waaar", "Charlie");
  pair("04", "Waaar", "Charlie");
  pair("05", "Waaar", "Charlie");
  results.push(result("05", "20:00", "Delta", 2, 20));
  pair("06", "Waaar", "Waaarr");
  results.push(result("07", "20:00", "Delta", 1, 10));
  const players = new Map(buildYear(results).players.map((p) => [p.id, p]));
  assert.deepEqual(players.get("waaar").rival, {
    id: "bravo",
    wins: 1,
    losses: 1,
  });
  assert.deepEqual(players.get("charlie").rival, {
    id: "waaar",
    wins: 0,
    losses: 2,
  });
  assert.equal(players.get("delta").rival, undefined);
});
test("Busiest day uses positive finishes, then total in cents, with no repeat for a single cash", () => {
  const rows = [
    result("01", "19:00", "Bravo", 1, 2000),
    result("02", "18:00", "Bravo", 2, 100.26),
    result("02", "21:00", "Bravo", 3, 100.25),
    result("03", "19:00", "Bravo", 1, 100.11),
    result("03", "20:00", "Bravo", 3, 100.33),
    result("03", "21:00", "Bravo", 4, 0),
    result("03", "23:00", "Delta", 4, 55),
  ];
  const [p, q] = buildYear(rows).players;
  assert.equal(p.prizeDays, 3);
  assert.deepEqual(p.busiest, ["02.05.2026", 2, 201]);
  assert.equal(q.busiest, undefined);
  assert.equal(q.bestPlace, 4);
  assert.equal(q.bestStart, "23:00");
});
test("Favourite compares every winner of the same tournament, merging aliases, excluding other events", () => {
  const rows = [];
  const add = (nick, name, n) => {
    for (let i = 0; i < n; i++) {
      const row = result(
        "01",
        String(rows.length + 1).padStart(2, "0") + ":00",
        nick,
        1,
        100 + rows.length
      );
      rows.push({
        ...row,
        tournament: name,
        tournamentId: row.tournamentId.replace("Test", name),
      });
    }
  };
  add("Waaar", "DV Rebuy", 2);
  add("Waaarr", "dv rebuy ", 1);
  add("Bravo", "DV Rebuy", 3);
  add("Bravo", "Other", 4);
  add("Delta", "DV Rebuy", 1);
  rows.push(result("02", "19:00", "Waaar", 2, 1000));
  const players = new Map(buildYear(rows).players.map((p) => [p.id, p]));
  const waaar = players.get("waaar");
  assert.deepEqual(waaar.favorite, [3, "DV Rebuy"]);
  assert.deepEqual(waaar.favoriteRivals, [
    ["bravo", 3],
    ["delta", 1],
  ]);
  assert.equal(waaar.bestWin, 102);
  assert.equal(waaar.bestPlace, 2);
  assert.deepEqual(players.get("bravo").favoriteRivals, []);
});
test("Rival captions distinguish alternating wins, comebacks and same-day exchanges", () => {
  function series(pattern, days) {
    const rows = [...pattern].flatMap((winner, i) => {
      const day = days?.[i] || String(i + 1).padStart(2, "0");
      return ["A", "B"].map((id) =>
        result(day, 10 + i + ":00", id, winner === id ? 1 : 2, 100)
      );
    });
    return buildYear(rows.reverse()).players.find((p) => p.nick === "A").rival;
  }
  assert.equal(series("AABABA").alternating, 5);
  assert.equal(series("BBAAA").comeback, true);
  assert.equal(series("BBAA").comeback, true);
  assert.equal(series("ABBAA").comeback, undefined);
  assert.equal(series("AB", ["03", "03"]).swapDate, "03.05.2026");
  assert.equal(series("BBAA", ["01", "01", "02", "03"]).comeback, undefined);
  assert.deepEqual(series("ABA", ["01", "01", "01"]), {
    id: "b",
    wins: 2,
    losses: 1,
  });
});
test("Daily highlights use only the results from the selected cash day", () => {
  const results = [1, 3, 2, 4, 1].map((place, i) =>
    result("03", 12 + i + ":00", "Bravo", place, 10)
  );
  results.push(
    result("03", "22:00", "Bravo", 2, 0),
    result("04", "16:00", "Bravo", 1, 1000)
  );
  const [player] = buildYear(results).players;
  assert.deepEqual(player.busiest, ["03.05.2026", 5, 50]);
  assert.deepEqual(player.busiestPlaces, [1, 1, 2, 3, 4]);
});
test("Non-cash stories count distinct tournaments, separate missing places and use the best known finish", () => {
  const rows = [
    result("01", "20:00", "Alpha", 0, 0),
    result("02", "19:00", "Alpha", 6, 0),
    result("03", "18:00", "Alpha", 3, 0),
    result("04", "14:00", "Beta", 0, 0),
    result("05", "16:00", "Gamma", 1, 100),
  ];
  const players = new Map(
    buildYear([...rows, rows[0]]).players.map((p) => [p.id, p])
  );
  assert.deepEqual(players.get("alpha").archive, {
    events: 3,
    place: 3,
    title: "Test",
    date: "03.05.2026",
    start: "18:00",
  });
  assert.equal(players.get("beta").archive.place, null);
  assert.equal(players.get("gamma").archive, undefined);
});
test("All annual profiles have either a genuine cash result or an archive event", () => {
  const data = require("../year-2026.json");
  const source = require("../lib/player-hall-tournament-results.json").filter(
    (r) => r.date.startsWith("2026-") && r.tournamentId
  );
  const byPlayer = Object.groupBy(source, (r) => appearance.nickKey(r.nick));
  for (const p of data.players) {
    assert(byPlayer[p.id], p.id);
    if (p.paid) {
      assert(!p.archive && p.best, p.nick);
    } else {
      const results = byPlayer[p.id];
      assert.equal(
        p.archive.events,
        new Set(results.map((r) => r.tournamentId)).size
      );
      const places = results.map((r) => r.place).filter((n) => n > 0);
      assert.equal(
        p.archive.place,
        places.length ? Math.min(...places) : null,
        p.nick
      );
    }
  }
});
