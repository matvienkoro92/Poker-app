const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const sources = [
  "winter-rating-data.js",
  "spring-rating-data-march.js",
  "spring-rating-data-april.js",
  "spring-rating-data-may.js",
  "summer-rating-data-june.js",
  "summer-rating-data-july.js",
  "summer-rating-data-august.js",
  "summer-rating-data-september.js",
  "summer-rating-data-october.js",
  "summer-rating-data-november.js",
  "summer-rating-data-december.js",
];
const birthdays = [
  { date: "2026-08-03", nick: "Baldendi" },
];
const context = vm.createContext({ window: {}, console, isFinite });
sources.forEach((file) => {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
});

function dateStamp(label) {
  const match = String(label || "").match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  return match ? Number(match[3] + match[2] + match[1]) : 0;
}

function isoLocal(label) {
  const match = String(label || "").match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  return match ? match[3] + "-" + match[2] + "-" + match[1] + "T12:00:00" : "";
}

const maps = [
  context.WINTER_RATING_TOURNAMENTS_BY_DATE,
  context.SPRING_RATING_TOURNAMENTS_MARCH_BY_DATE,
  context.SPRING_RATING_TOURNAMENTS_APRIL_BY_DATE,
  context.SPRING_RATING_TOURNAMENTS_MAY_BY_DATE,
  context.SUMMER_RATING_TOURNAMENTS_JUNE_BY_DATE,
  context.SUMMER_RATING_TOURNAMENTS_JULY_BY_DATE,
  context.SUMMER_RATING_TOURNAMENTS_AUGUST_BY_DATE,
  context.SUMMER_RATING_TOURNAMENTS_SEPTEMBER_BY_DATE,
  context.SUMMER_RATING_TOURNAMENTS_OCTOBER_BY_DATE,
  context.SUMMER_RATING_TOURNAMENTS_NOVEMBER_BY_DATE,
  context.SUMMER_RATING_TOURNAMENTS_DECEMBER_BY_DATE,
];
const dated = [];
maps.forEach((map) => {
  Object.keys(map || {}).forEach((label) => {
    (map[label] || []).forEach((tournament, tournamentIndex) => {
      (Array.isArray(tournament && tournament.players) ? tournament.players : []).forEach((player) => {
        dated.push({
          ...(typeof tournament.blue === "boolean" ? {blue: tournament.blue} : {}),
          tournamentId: [label, String(tournament && tournament.time || ""), String(tournament && tournament.name || ""), tournamentIndex].join("|"),
          stamp: dateStamp(label),
          dateLabel: label,
          date: isoLocal(label),
          nick: String(player && player.nick || "").trim(),
          place: Math.max(0, Number(player && player.place) || 0),
          reward: Math.max(0, Number(player && player.reward) || 0),
          tournament: String(tournament && (tournament.name || tournament.time) || "").trim(),
        });
      });
    });
  });
});
Object.keys(context.WINTER_RATING_BY_DATE || {}).forEach((label) => {
  if (Array.isArray(context.WINTER_RATING_TOURNAMENTS_BY_DATE && context.WINTER_RATING_TOURNAMENTS_BY_DATE[label]) && context.WINTER_RATING_TOURNAMENTS_BY_DATE[label].length) return;
  const rows = Array.isArray(context.WINTER_RATING_BY_DATE[label]) ? context.WINTER_RATING_BY_DATE[label].slice() : [];
  rows.filter((player) => (Number(player && player.reward) || 0) > 0)
    .sort((a, b) => (Number(b && b.reward) || 0) - (Number(a && a.reward) || 0))
    .forEach((player, index) => {
      dated.push({
        stamp: dateStamp(label),
        dateLabel: label,
        date: isoLocal(label),
        nick: String(player && player.nick || "").trim(),
        place: index + 1,
        reward: Math.max(0, Number(player && player.reward) || 0),
        tournament: "Дневной итог",
      });
    });
});
dated.sort((a, b) => a.stamp - b.stamp);
// Match the hall without changing the original nick or the keys used by news links.
vm.runInContext(fs.readFileSync(path.join(root, "app-rating-core.js"), "utf8"), context);
const counters = new Map();
dated.forEach((row) => {
  const key = row.nick.toLocaleLowerCase("ru").replace(/\s+/g, "");
  const player = context.normalizeWinterNick(row.nick);
  if (!counters.has(player)) counters.set(player, { first: 0, big50: 0, big100: 0, total: 0 });
  const state = counters.get(player);
  // A daily aggregate has no tournament place or individual tournament prize.
  if (row.tournamentId) {
    if (row.place === 1) state.first += 1;
    if (row.reward >= 100000) state.big100 += 1;
    else if (row.reward >= 50000) state.big50 += 1;
  }
  state.total += row.reward;
  row.nickKey = key;
  row.firstPlacesCount = state.first;
  row.bigWins50Count = state.big50;
  row.bigWins100Count = state.big100;
  row.totalReward = state.total;
  delete row.stamp;
});
const latest = dated.length ? dated[dated.length - 1].dateLabel : "";
const recentDates = [...new Set(dated.map((row) => row.dateLabel).filter(Boolean))].slice(-2);
const rows = dated.filter((row) => recentDates.includes(row.dateLabel));
const dailyBestWins = Object.create(null);
dated.forEach((row) => {
  if (!row.dateLabel || !row.nickKey || row.reward <= 0) return;
  const day = dailyBestWins[row.dateLabel] || (dailyBestWins[row.dateLabel] = Object.create(null));
  const current = day[row.nickKey];
  if (!current || row.reward > current.reward) {
    day[row.nickKey] = { nick: row.nick, nickKey: row.nickKey, reward: row.reward, tournament: row.tournament };
  }
});
const dayHeroes = Object.create(null);
const disqualifications = require("../lib/news-disqualifications.json");
Object.keys(dailyBestWins).forEach((dateLabel) => {
  const hero = Object.values(dailyBestWins[dateLabel]).filter((row) => !(disqualifications[dateLabel] || []).includes(row.nickKey)).sort((a, b) => b.reward - a.reward || a.nick.localeCompare(b.nick, "ru"))[0];
  if (hero) dayHeroes[dateLabel] = hero;
});
// Server-owned eligibility for the profile showcase; no client-supplied awards.
const appearanceNickKey = require("../lib/profile-appearance").nickKey;
const achievementCatalog = Object.create(null);
dated.forEach((row) => {
  const key = appearanceNickKey(row.nick);
  const stat = achievementCatalog[key] || (achievementCatalog[key] = { first: 0, total: 0, big50: 0, big100: 0, heroes: 0 });
  if (row.place === 1) stat.first++;
  stat.total += row.reward;
  if (row.reward >= 100000) stat.big100++;
  else if (row.reward >= 50000) stat.big50++;
});
Object.values(dayHeroes).forEach((hero) => { const stat = achievementCatalog[appearanceNickKey(hero.nick)]; if (stat) stat.heroes++; });
// Monthly awards use the same sum-of-prizes ordering as the achievement board.
const monthlyAwards = new Map();
for (const row of dated) {
 const month = String(row.dateLabel).slice(3);
 if (!monthlyAwards.has(month)) monthlyAwards.set(month, new Map());
 const totals = monthlyAwards.get(month), key = appearanceNickKey(row.nick);
 totals.set(key, (totals.get(key) || 0) + row.reward);
}
for (const totals of monthlyAwards.values()) {
 [...totals].filter(([,sum])=>sum>0).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0], 'ru')).slice(0,2).forEach(([key],n)=>{
  const field=n===0?'monthChampion':'viceChampion'; achievementCatalog[key][field]=(achievementCatalog[key][field]||0)+1;
 });
}
vm.runInContext(fs.readFileSync(path.join(root,'club-choice-achievements.js'),'utf8'),context);
for (const month of context.window.POKER_CLUB_CHOICE_ACHIEVEMENTS || []) for (const winner of month.winners || []) {
 const key=appearanceNickKey(winner.nick); const stat=achievementCatalog[key]||(achievementCatalog[key]={});
 (stat.clubChoiceMonths||(stat.clubChoiceMonths=[])).push(month.month);
 stat.clubChoice=stat.clubChoiceMonths.length;
}
fs.writeFileSync(path.join(root, "lib", "profile-achievement-catalog.json"), JSON.stringify(achievementCatalog));
const newsData = { latestDate: latest, allTimeSummary: { ...require("../lib/club-monthly-summary").buildMonthlySummary(dated, dayHeroes, null), from: (dated.find(row => row.tournamentId) || {}).dateLabel || "", to: latest }, rows, dayHeroes, disqualifications, birthdays, achievementNews: require("../lib/club-achievement-news").buildAchievementNews(dated), monthlySummaries: Object.fromEntries([...new Set(dated.filter(row => row.tournamentId).map(row => String(row.date).slice(0, 7)))].sort().map(month => [month, require("../lib/club-monthly-summary").buildMonthlySummary(dated, dayHeroes, month)])) };
// The feed carries dates only for older results. Publish each day independently.
const winsByDate = new Map();
for (const row of dated) {
  if (!row.nick || !(row.reward > 0)) continue;
  const date = row.date.slice(0,10);
  if (!winsByDate.has(date)) winsByDate.set(date, []);
  const {nick,place,reward,tournament,firstPlacesCount,bigWins50Count,bigWins100Count} = row;
  winsByDate.get(date).push({nick,place,reward,tournament,firstPlacesCount,bigWins50Count,bigWins100Count});
}
const winDays = [...winsByDate.keys()];
fs.mkdirSync(path.join(root,"club-win-days"),{recursive:true});
for (const [date,results] of winsByDate) {
  fs.writeFileSync(path.join(root,"club-win-days",date+".json"), JSON.stringify(results)+"\n");
}
require("./split-club-news-data").writeClubNewsParts(root, {...newsData,winDays});
const output = "/* Generated by scripts/generate-club-news-data.js. */\nwindow.POKER_CLUB_NEWS_DATA = " + JSON.stringify(newsData) + ";\n";
fs.writeFileSync(path.join(root, "club-news-data.js"), output);
// The personal hall keeps lifetime tournament awards, independently of friend-news retention.
fs.writeFileSync(path.join(root, "lib", "player-hall-tournament-results.json"), JSON.stringify(dated.filter((row) => row.tournamentId)));
// Authoritative history for shared friend results; daily aggregate rows have no tournamentId.
fs.writeFileSync(path.join(root, "lib", "friend-tournament-results.json"), JSON.stringify(dated.filter((row) => row.tournamentId && Date.parse(isoLocal(latest) + "+03:00") - Date.parse(row.date + "+03:00") <= 60 * 86400000)));
console.log("Generated club-news-data.js with", rows.length, "recent player results");

async function notifyLatestDayHero() {
  if (process.env.DAY_HERO_PUSH_SKIP === "1") return;
  if (String(process.env.VERCEL_ENV || "").trim() !== "production" && process.env.DAY_HERO_PUSH_ALLOW_LOCAL !== "1") return;
  const latestHero = latest && dayHeroes[latest];
  if (!latestHero) return;
  try {
    const { notifyNewDayHero } = require("../lib/day-hero-notifications");
    const correction = latest === "13.10.2026" && (disqualifications[latest] || []).length
      ? { body: "AliPetuhov дисквалифицирован. Звание «Герой дня» передано " + latestHero.nick + ". Выигрыш 26 035 ₽." }
      : {};
    const result = await notifyNewDayHero(Object.assign({ date: latest }, latestHero), correction);
    console.log("Day hero push:", { status: result.status || result.skipped || (result.duplicate ? "duplicate" : "unknown"), acceptedAccounts: Array.isArray(result.acceptedAccounts) ? result.acceptedAccounts.length : 0, acceptedDevices: result.acceptedDevices || 0, failedAccounts: Array.isArray(result.failedAccounts) ? result.failedAccounts.length : 0 });
  } catch (error) {
    console.error("Day hero push failed:", error && error.message ? error.message : error);
  }
}

notifyLatestDayHero();
