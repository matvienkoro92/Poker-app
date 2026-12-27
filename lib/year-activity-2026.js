"use strict";
const raffle = require("./raffle-prize-totals");
const daily = require("./daily-poker-player-totals");
const { TOTALS } = require("./game-experience");
function timestamp(value) {
  const t = /^\d+$/.test(String(value))
    ? Number(value) * (String(value).length === 10 ? 1000 : 1)
    : Date.parse(value);
  return Number.isFinite(t) && t >= Date.UTC(2020, 0, 1) ? t : 0;
}
function timeline(values, now) {
  const stamps = values.map(timestamp).filter((t) => t && t <= now);
  if (!stamps.length) return null;
  const first = Math.min(...stamps),
    day = (t) => Math.floor((t + 10800000) / 86400000);
  return { first, days: day(now) - day(first) + 1 };
}
async function activity(
  c,
  commands = require("./club-social").redis,
  now = Date.now()
) {
  const id = c.accountId,
    ids = [...new Set([id, c.memberId].filter(Boolean))];
  const [seen, login, email, linked, friends, xp, awards, played, spin] =
    await commands([
      ["HMGET", "poker_app:visitor_first_seen", ...ids],
      ["HMGET", "poker_app:telegram_login_at", ...ids],
      ["HMGET", "poker_app:email_linked_at", ...ids],
      ["HMGET", "poker_app:pokerplus_bound_at", ...ids],
      ["SCARD", "poker_app:friendships:" + id],
      ["HGET", TOTALS, id],
      raffle.playerRead(id, c.memberId),
      ["HGET", "poker_app:daily_poker_played_count", id],
      ["HMGET", daily.PREFIX + id, "ready", "count", "ticket", "bonus"],
    ]);
  const count = Number(played || 0);
  const deal = { count };
  if (spin?.[0] === "1" && Number(spin[1]) === count) {
    deal.ticket = Number(spin[2] || 0);
    deal.bonus = Number(spin[3] || 0);
  }
  return {
    ok: true,
    journey: timeline([seen, login, email, linked].flat(), now),
    friends: Number(friends || 0),
    xp: Number(xp || 0),
    raffle: raffle.playerSummary({ result: awards }),
    deal,
  };
}
module.exports = { activity, timeline };
