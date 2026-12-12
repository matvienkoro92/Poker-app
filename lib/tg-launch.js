"use strict";
const platforms = new Set(["android", "android_x", "ios", "macos", "tdesktop", "web", "weba", "webk"]);
const keyFor = day => "poker_app:tg_launch:v1:" + day;
function commands(body, day) {
  const platform = platforms.has(body.platform) ? body.platform : "other";
  const values = body.timings;
  if (!values || typeof values !== "object" || Array.isArray(values)) return [];
  const key = keyFor(day);
  const rows = [];
  for (const metric of ["ready", "ttfb", "play", "interrupted"]) {
    const ms = values[metric];
    if (!Number.isInteger(ms) || ms < 1 || ms > 120000) continue;
    if (metric === "interrupted" && (ms !== 1 || values.ready)) continue;
    if (metric === "ttfb" && (!rows.length || ms > values.ready)) continue;
    const step = metric === "play" ? 10 : 100;
    const bucket = metric === "interrupted" ? 1 : Math.ceil(ms / step) * step;
    rows.push(["HINCRBY", key, [platform, metric, bucket].join(":"), "1"]);
  }
  if (rows.length) rows.push(["EXPIRE", key, String(31 * 86400)]);
  return rows;
}
module.exports = {commands, keyFor};
