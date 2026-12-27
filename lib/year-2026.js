"use strict";
const { nickKey } = require("./profile-appearance");

const { redis, memberProfile } = require("./club-social");
const data = require("../year-2026.json");
const players = new Map(data.players.map((p) => [p.id, p]));
const claims = "poker_app:year:2026:claims";
function fail(message, status = 400) {
  throw Object.assign(Error(message), { status });
}
function prizes(profile) {
  const id = nickKey(profile.nick);
  if (!profile.bound || !players.has(id)) return [];
  const awards = data.awards.filter((a) => a.rows.some((row) => row[0] === id));
  return ["Участник 2026", ...awards.map((a) => a.title)];
}
function trophies(list) {
  return list.map((title, i) => ({
    id:
      "year26-" +
      (i ? encodeURIComponent(title).replace(/%/g, "") : "participant"),
    kind: "achievements",
    title: i ? title + " · 2026" : title,
    yearCup: i ? data.awards.findIndex((a) => a.title === title) : null,
    art: i ? 4 : 7,
    origin: i ? "Премия «Два туза» · 2026" : "Турнирная коллекция 2026",
  }));
}
async function gifts(c, commands = redis, lookup = memberProfile) {
  const id = c.accountId;
  const appearance = "poker_app:profile_appearance:" + id;
  const [raw, saved] = await commands([
    ["HGET", claims, id],
    ["GET", appearance],
  ]);
  const selected = JSON.parse(saved || "{}");
  if (["year-frame", "year-unframe"].includes(c.body.action)) {
    if (!raw) fail("Сначала получи коллекцию", 403);
    const equip = c.body.action === "year-frame";
    if (equip && selected.frame !== "year26") {
      selected.beforeYear26 = selected.frame || "none";
      selected.frame = "year26";
    }
    if (!equip && selected.frame === "year26") {
      selected.frame = selected.beforeYear26 || "none";
      delete selected.beforeYear26;
    }
    const [ok] = await commands([
      [
        "EVAL",
        "if (redis.call('GET',KEYS[1]) or '')~=ARGV[1] then return 0 end redis.call('SET',KEYS[1],ARGV[2]);return 1",
        1,
        appearance,
        saved || "",
        JSON.stringify(selected),
      ],
    ]);
    if (!ok) fail("Оформление изменилось. Обнови коллекцию", 409);
  }
  const profile = await lookup(id, { tournamentIdentity: true });
  const earned = prizes(profile);
  const owned = raw ? JSON.parse(raw) : [];
  const merged = [...new Set([...owned, ...earned])];
  if (c.body.action === "year-claim") {
    if (!merged.length)
      fail("Нет результатов в архиве турниров за 2026 год", 403);
    const [ok] = await commands([
      [
        "EVAL",
        "if (redis.call('HGET',KEYS[1],ARGV[1]) or '')~=ARGV[2] then return 0 end redis.call('HSET',KEYS[1],ARGV[1],ARGV[3]);return 1",
        1,
        claims,
        id,
        raw || "",
        JSON.stringify(merged),
      ],
    ]);
    if (!ok) fail("Коллекция обновилась. Открой её ещё раз.", 409);
    return {
      ok: true,
      frame: selected.frame === "year26",

      owned: merged,
      available: false,
    };
  }
  return {
    ok: true,
    frame: selected.frame === "year26",

    owned,
    available: merged.length > owned.length,
    eligible: merged.length > 0,
  };
}
async function handle(c) {
  switch (c.body.action) {
    case "year-activity":
      return require("./year-activity-2026").activity(c);
    case "year-achievements":
      return {
        ok: true,
        ...(await require("./player-hall").yearAchievements(c.accountId)),
      };
    case "year-frame":
    case "year-unframe":
    case "year-claim":
    case "year-gifts":
      return gifts(c);
    default:
      fail("Неизвестный запрос");
  }
}
module.exports = { handle, claims, prizes, trophies, gifts };
