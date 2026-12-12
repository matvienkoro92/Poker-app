"use strict";
const { keyFor } = require("../lib/tg-launch");
const { mskDateKeyFromMs } = require("../lib/player-crm-utils");
const redis = require("../lib/redis");

function summarize(hash) {
  const groups = new Map();
  for (const [field, raw] of Object.entries(hash || {})) {
    const [platform, metric, ms] = field.split(":");
    const count = Number(raw);
    if (!Number.isSafeInteger(count) || count <= 0 || !Number.isInteger(Number(ms))) continue;
    const name = platform + " " + metric;
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push([Number(ms), count]);
  }
  return Array.from(groups, ([name, rows]) => {
    rows.sort((a,b) => a[0] - b[0]);
    const total = rows.reduce((sum, row) => sum + row[1], 0);
    if (name.endsWith(" interrupted")) return {name, total};
    function percentile(q) {
      let left = Math.ceil(total * q);
      for (const [ms, n] of rows) if ((left -= n) <= 0) return ms;
    }
    const result = {name, total, p50:percentile(0.5), p95:percentile(0.95)};
    if (name.endsWith(" ready")) result.over4s = rows.reduce((sum,[ms,n]) => sum + (ms > 4000 ? n : 0), 0);
    return result;
  });
}

async function main() {
  const day = process.argv[2] || mskDateKeyFromMs(Date.now());
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw Error("Укажите дату ГГГГ-ММ-ДД");
  if (!redis.isConfigured()) throw Error("Redis не настроен");
  const rows = summarize(await redis.hgetall(keyFor(day)));
  console.log(day, "с 06:00 МСК. Время в мс по верхней границе интервала.");
  if (rows.length) console.table(rows);
  else console.log("Нет замеров за этот день");
}
if (require.main === module) main().catch(e => { console.error(e.message); process.exitCode = 1; });
module.exports = {summarize};
