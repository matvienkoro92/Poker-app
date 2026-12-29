"use strict";
const raffle = require("./raffle-prize-totals");
const daily = require("./daily-poker-player-totals");
async function activity(c, commands = require("./club-social").redis) {
  const id = c.accountId;
  const [friends, awards, played, spin] = await commands([
    ["SCARD", "poker_app:friendships:" + id],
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
    friends: Number(friends || 0),
    raffle: raffle.playerSummary({ result: awards }),
    deal,
  };
}
module.exports = { activity };
