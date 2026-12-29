"use strict";
const fs = require("node:fs");
const topWins2026 = require("../lib/top-wins-2026");
const { nickKey } = require("../lib/profile-appearance");
const dq = require("../lib/news-disqualifications.json");
const names = {
  waaar: "Waaar",
  frankl: "FrankL",
  "em13!!": "Em13!!",
  coo1er91: "Coo1er91",
};
const group = (rows, key) => Object.values(Object.groupBy(rows, key));
const byDay = (r) => r.dateLabel,
  byMonth = (r) => Number(r.dateLabel.slice(3, 5)),
  key = (r) => nickKey(r.nick);
const kopecks = (rows) =>
  rows.reduce((s, r) => s + Math.round(r.reward * 100), 0);
const sum = (rows) => Math.round(kopecks(rows) / 100);
const wins = (rows) => rows.filter((r) => r.place === 1);
const tournamentName = (r) => r.tournament?.trim().toLowerCase() || "";
const most = (rows, score) => (rows.length ? Math.max(...rows.map(score)) : 0);
function streak(rows) {
  let best = 0,
    last = -2,
    count = 0,
    end;
  for (const r of rows) {
    const day = Date.parse(r.date.slice(0, 10)) / 86400000;
    if (day === last) continue;
    count = day === last + 1 ? count + 1 : 1;
    last = day;
    if (count > best) {
      best = count;
      end = r.dateLabel;
    }
  }
  return [best, end];
}
// These are published 1st/2nd places, not a reconstruction of heads-up hands.
function finalPairs(rows) {
  const pairs = new Map();
  function record(a, b, win, date) {
    if (!pairs.has(a)) pairs.set(a, new Map());
    const results = pairs.get(a);
    if (!results.has(b))
      results.set(b, { id: b, wins: 0, losses: 0, meetings: [] });
    const score = results.get(b);
    score.meetings.push({ date, win });
    if (win) score.wins++;
    else score.losses++;
  }
  for (const field of group(rows, (r) => r.tournamentId)) {
    const first = wins(field),
      second = field.filter((r) => r.place === 2);
    if (first.length !== 1 || second.length !== 1) continue;
    const a = key(first[0]),
      b = key(second[0]);
    if (a === b) continue;
    record(a, b, true, byDay(first[0]));
    record(b, a, false, byDay(first[0]));
  }
  return (id) => {
    const total = (r) => r.wins + r.losses;
    // In a tie, prefer the closer score, then the first encounter.
    const rival = [...(pairs.get(id)?.values() || [])]
      .filter((r) => total(r) >= 2)
      .sort(
        (a, b) =>
          total(b) - total(a) ||
          Math.abs(a.wins - a.losses) - Math.abs(b.wins - b.losses)
      )[0];
    if (!rival) return;
    const { meetings, ...score } = rival;
    // The archive gives start times, not the order of finishes on the same day.
    const dates = group(meetings, (m) => m.date);
    const swap = dates.findLast(
      (day) => day.length === 2 && day[0].win !== day[1].win
    );
    if (swap) return { ...score, swapDate: swap[0].date };
    if (dates.length !== meetings.length) return score;
    let alternating = 1;
    for (
      let i = meetings.length - 1;
      i > 0 && meetings[i].win !== meetings[i - 1].win;
      i--
    )
      alternating++;
    if (alternating >= 4) return { ...score, alternating };
    if (
      score.losses >= 2 &&
      score.wins >= score.losses &&
      meetings.slice(score.losses).every((m) => m.win)
    )
      return { ...score, comeback: true };
    return score;
  };
}
function archiveHighlight(rows) {
  const placed = rows.filter((r) => Number.isInteger(r.place) && r.place > 0);
  const hasTitle = (r) =>
    tournamentName(r) && !/^\d+:\d+$/.test(tournamentName(r));
  const event =
    placed.sort((a, b) => a.place - b.place)[0] ||
    rows.find(hasTitle) ||
    rows[0];
  const name = event.tournament?.trim();
  const start = event.tournamentId.split("|")[1];
  return {
    events: new Set(rows.map((r) => r.tournamentId)).size,
    place: placed.length ? event.place : null,
    date: event.dateLabel,
    title: hasTitle(event) ? name : undefined,
    start: /^([01]?\d|2[0-3]):[0-5]\d$/.test(start) ? start : undefined,
  };
}
function build(source) {
  const all = source
    .filter((r) => r.date.startsWith("2026-") && r.tournamentId && key(r))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (!all.length) throw Error("Нет результатов 2026");
  const paid = all.filter((r) => r.reward > 0),
    days = group(paid, byDay);
  const heroes = days
    .map(
      (day) =>
        day
          .filter((r) => !dq[r.dateLabel]?.includes(r.nickKey))
          .sort(
            (a, b) => b.reward - a.reward || a.nick.localeCompare(b.nick, "ru")
          )[0]
    )
    .filter(Boolean);
  const pairFor = finalPairs(all);
  // Compare all winners of this event, including players whose favourite is elsewhere.
  const leaders = new Map();
  for (const event of group(wins(all), tournamentName)) {
    const standings = group(event, key)
      .map((rows) => [key(rows[0]), rows.length])
      .sort((a, b) => b[1] - a[1]);
    leaders.set(tournamentName(event[0]), standings);
  }
  const players = group(all, key)
    .map((rows) => {
      const id = key(rows[0]),
        cash = rows.filter((r) => r.reward > 0),
        first = wins(rows);
      const prizeDays = group(cash, byDay);
      const busiest = prizeDays
        .slice()
        .sort((a, b) => b.length - a.length || kopecks(b) - kopecks(a))[0];
      const best = cash.slice().sort((a, b) => b.reward - a.reward)[0];
      // Some results have a recorded finish but no cash prize. Place 0 is unknown.
      const archive = cash.length ? undefined : archiveHighlight(rows);
      const months = Array.from({ length: 12 }, (_, i) =>
        sum(cash.filter((r) => byMonth(r) === i + 1))
      );
      const bestMonth = months.indexOf(Math.max(...months)) + 1;
      const bestDays = group(
        cash.filter((r) => byMonth(r) === bestMonth),
        byDay
      ).map((day) => [
        Number(day[0].dateLabel.slice(0, 2)),
        kopecks(day) / 100,
      ]);
      const hour = (r) => parseInt(r.tournamentId.split("|")[1], 10);
      const named = group(
        first.filter(
          (r) => tournamentName(r) && !/^\d+:\d+$/.test(tournamentName(r))
        ),
        tournamentName
      ).sort((a, b) => b.length - a.length)[0];
      return {
        id,
        nick: names[id] || rows.at(-1).nick,
        aliases: [...new Set(rows.map((r) => r.nick.toLowerCase().trim()))],
        seasons: (require("../lib/player-hall-seasons.json")[id] || []).map(
          (r) => [r.title, r.league, r.place]
        ),
        total: sum(cash),
        paid: cash.length,
        archive,
        prizeDays: prizeDays.length,
        firstPrizeDay: prizeDays.length > 1
          ? { date: cash[0].dateLabel, amount: kopecks(prizeDays[0]) / 100 }
          : undefined,
        busiest:
          busiest?.length > 1
            ? [busiest[0].dateLabel, busiest.length, sum(busiest)]
            : undefined,
        busiestPlaces:
          busiest?.length > 1 && busiest.every((r) => r.place > 0)
            ? busiest.map((r) => r.place).sort((a, b) => a - b)
            : undefined,
        rival: pairFor(id),
        bestPlace: best?.place,
        bestWin: first.length
          ? Math.round(most(first, (r) => r.reward))
          : undefined,
        bestStart: best?.tournamentId
          .split("|")[1]
          ?.match(/^([01]?\d|2[0-3]):[0-5]\d$/)?.[0],
        big50: cash.filter((r) => r.reward >= 50000 && r.reward < 100000)
          .length,
        months,
        bestDays,
        first: first.length,
        second: rows.filter((r) => r.place === 2).length,
        third: rows.filter((r) => r.place === 3).length,
        best: best && [
          Math.round(best.reward),
          best.tournament,
          best.dateLabel,
        ],
        heroes: heroes.filter((r) => key(r) === id).length,
        big: cash.filter((r) => r.reward >= 100000).length,
        series: streak(cash),
        run: streak(first),
        daily: most(group(first, byDay), (g) => g.length),
        regular: group(first, byMonth).length,
        night: first.filter((r) => hour(r) >= 22 || hour(r) < 6).length,
        morning: first.filter((r) => hour(r) >= 6 && hour(r) < 12).length,
        favorite: named && [named.length, named[0].tournament],
        favoriteRivals:
          named?.length > 1
            ? leaders
                .get(tournamentName(named[0]))
                .filter(([other]) => other !== id)
                .slice(0, 2)
            : undefined,
        rise: Math.max(
          0,
          ...months.slice(1).map((v, i) => (months[i] ? v - months[i] : 0))
        ),
      };
    })
    .sort((a, b) => b.total - a.total);
  // Count each participant once per milestone, with the same monthly totals used by the race.
  const monthly = Array.from({ length: 12 }, (_, i) =>
    players
      .filter((p) => p.months[i] > 0)
      .sort(
        (a, b) => b.months[i] - a.months[i] || a.id.localeCompare(b.id, "ru")
      )
      .slice(0, 2)
  );
  const top = new Set(topWins2026(paid).map(key));
  const criteria = {
    "Король турниров": (p) => p.first,
    "Герой дня": (p) => p.heroes,
    "Миллионер клуба": (p) => p.total >= 1000000,
    "Занос от 50 до 100 тыс. ₽": (p) => p.big50,
    "Занос от 100 тыс. ₽": (p) => p.big,
    "Чемпион месяца": (p) => monthly.some((m) => m[0] === p),
    "Вице-чемпион месяца": (p) => monthly.some((m) => m[1] === p),
    "Топ-15 заносов": (p) => top.has(p.id),
    "Топ-10 сезона": (p) =>
      p.seasons.some(([, league, place]) => place >= 1 && place <= 10),
  };
  const milestones = Object.entries(criteria)
    .map(([title, test]) => ({
      title,
      ids: players.filter(test).map((p) => p.id),
    }))
    .sort((a, b) => a.ids.length - b.ids.length);
  const sweep = group(
    all.filter((r) => r.place >= 1 && r.place <= 3),
    (r) => r.tournamentId
  ).filter(
    (g) =>
      new Set(g.map((r) => r.place)).size === 3 &&
      new Set(g.map(key)).size === 3
  ).length;
  return {
    milestones,
    through: all.at(-1).dateLabel,
    players,
    awards: [], // Older cached story clients still read this array.
    sweep,
    total: sum(paid),
    paid: paid.length,
    first: wins(all).length,
    events: group(all, (r) => r.tournamentId).length,
    days: days.map((g) => [byDay(g[0]), sum(g)]),
    months: Array.from({ length: 12 }, (_, i) => {
      const r = all.filter((x) => byMonth(x) === i + 1);
      return [sum(r), wins(r).length];
    }),
  };
}
function refreshHallTop(rows, players) {
  const file = require("path").join(__dirname, "../html-fragments/hall-of-fame.html");
  const html = fs.readFileSync(file, "utf8");
  const names = new Map(players.map(p => [p.id, p.nick]));
  const top = topWins2026(rows);
  const block = /(<ul [^>]*id="hallFameSingleTopList"[^>]*>)[\s\S]*?(\n *<\/ul>)/;
  if (!block.test(html)) throw Error("Не найден список топ-15 в Зале славы");
  const items = top.map((r, i) => {
    const nick = (names.get(key(r)) || r.nick).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    const amount = Math.round(r.reward).toLocaleString("ru-RU").replaceAll("\u00a0", " ");
    return `                      <li class="winter-rating__single-top-item" data-hall-top2026-fast-row="1"><span class="winter-rating__single-top-static"><span class="winter-rating__single-top-rank">${i+1}.</span><span class="winter-rating__single-top-nick">${nick}</span><span class="winter-rating__single-top-separator">—</span><span class="winter-rating__single-top-amount">${amount} ₽</span></span></li>`;
  });
  const updated = html.replace(block, (_, start, end) => start + "\n" + items.join("\n") + end);
  if (updated !== html) fs.writeFileSync(file, updated);
}
if (require.main === module) {
  const rows = require("../lib/player-hall-tournament-results.json");
  const data = build(rows);
  refreshHallTop(rows, data.players);
  fs.writeFileSync(
    require("path").join(__dirname, "../year-2026.json"),
    JSON.stringify(data) + "\n"
  );
  console.log(
    "Итоги 2026",
    data.through,
    data.total,
    data.first,
    data.players.length
  );
}
module.exports = build;
