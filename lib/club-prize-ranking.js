"use strict";

const { nickKey } = require("./profile-appearance");

// Keep money in kopecks until display. No names or dates of non-cashing players.
function buildPrizeRanking(results) {
  const players = new Map();
  const seen = new Set();
  let latest = "";
  for (const { date, nick, reward, place, tournament } of results) {
    const key = nickKey(nick);
    if (!key || !(reward > 0)) continue;
    const amount = Math.round(reward * 100);
    // The identical 12:00 DV Rebuy appears in both leagues on this date.
    if (date === "2026-04-13" && tournament === "DV Rebuy") {
      const signature = JSON.stringify([key, place, amount]);
      if (seen.has(signature)) continue;
      seen.add(signature);
    }
    const day = date.slice(0, 10);
    if (day > latest) latest = day;
    const player = players.get(key) || { nick, key, aliases: new Set(), months: {} };
    player.aliases.add(nick.trim().toLowerCase());
    const totals = player.months[day.slice(0, 7)] ||= [0, 0, 0, 0];
    totals[0] += amount;
    // A daily aggregate has no individual tournament finish.
    if (tournament !== "Дневной итог" && place >= 1 && place <= 3) totals[place]++;
    players.set(key, player);
  }
  return { latest, players: Array.from(players.values(), p => ({
    ...p, aliases: [...p.aliases].filter(alias => alias !== p.key)
  })) };
}

module.exports = { buildPrizeRanking };
