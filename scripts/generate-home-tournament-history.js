#!/usr/bin/env node
// Keep the seven evening tournament histories in sync with the rating records.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const sources = [
  ["spring-rating-data-march.js", "SPRING_RATING_TOURNAMENTS_MARCH_BY_DATE"],
  ["spring-rating-data-april.js", "SPRING_RATING_TOURNAMENTS_APRIL_BY_DATE"],
  ["spring-rating-data-may.js", "SPRING_RATING_TOURNAMENTS_MAY_BY_DATE"],
  ["summer-rating-data-june.js", "SUMMER_RATING_TOURNAMENTS_JUNE_BY_DATE"],
  ["summer-rating-data-july.js", "SUMMER_RATING_TOURNAMENTS_JULY_BY_DATE"],
  ["summer-rating-data-august.js", "SUMMER_RATING_TOURNAMENTS_AUGUST_BY_DATE"],
  ["summer-rating-data-september.js", "SUMMER_RATING_TOURNAMENTS_SEPTEMBER_BY_DATE"],
  ["summer-rating-data-october.js", "SUMMER_RATING_TOURNAMENTS_OCTOBER_BY_DATE"],
  ["summer-rating-data-november.js", "SUMMER_RATING_TOURNAMENTS_NOVEMBER_BY_DATE"],
  ["summer-rating-data-december.js", "SUMMER_RATING_TOURNAMENTS_DECEMBER_BY_DATE"],
];
const tournaments = {
  saturdayKnockout1000: { buyin: 1000, name: /^(?:Фаст[- ]Трек|Нокаут(?:\s+прогрессив)?)(?:\s*🚀)?$/iu, weekdays: [6] },
  monthly3000: { buyin: 3000, name: /^Турнир Месяца/iu, weekdays: [0, 1, 2, 3, 4, 5, 6], historyDays: "Турнир месяца" },
  sundayMagic5000: { buyin: 5000, name: /^(?:🏆\s*)?(?:М[еэ]джик|Волшебный\s+Пятак|Прогрессив)(?:\s*🏆)?$/iu, weekdays: [0] },
  0: { buyin: 2000, name: /^(?:🏆\s*)?(?:Воскресн[ыи]й турнир(?:\s|$)|(?:Нокаут\s+)?Прогрессив(?:\s*🏆)?$)/iu },
  1: { buyin: 500, name: /^Турнир Понедельника(?:\s|$)/iu },
  2: { buyin: 300, name: /^Турнир (?:Вторника|Тракториста)(?:\s|$)/iu },
  3: { buyin: 1000, name: /^(?:Счастливый Косарь|Прогрессив)$/iu },
  4: { buyin: 300, name: /^(?:Турнир Четверга(?:\s|$)|Четверг МК[ОO](?:\s|$)|Магия Тракториста)/iu },
  5: { buyin: 500, name: /^Пятница Прогрессив$/iu },
  6: { buyin: 5000, name: /Big Boss/iu, weekdays: [3, 6], historyDays: "СР и СБ" },
};

// Each slot follows its weekday's club tournament, including the names used in older reports.
const eveningCupNames = [
  /волшебный пятак|^воскресн[ыи]й турнир/iu,
  /турнир понедельника|понедельник м[еэ]джик/iu,
  /турнир вторника|турнир тракториста|^ребайник$/iu,
  /(?:счастливый|боевой) косарь|^турнир среды/iu,
  /турнир четверга|четверг мк[oо]|магия тракториста/iu,
  /пятница прогрессив|^нокаут(?: прогрессив)?$/iu,
  /big boss|фаст[- ]трек|^нокаут(?: прогрессив)?/iu,
];
const eveningBuyins = [5000, 500, 300, 1000, 300, 500, 1000];
const eveningCupWinners = eveningCupNames.map(() => new Set());

const context = vm.createContext({});
for (const [file] of sources) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
}

const history = Object.fromEntries(Object.entries(tournaments).map(([day, config]) => [day, {
  buyin: config.buyin,
  ...(config.historyDays ? { historyDays: config.historyDays } : {}),
  results: [],
  cupResults: [],
}]));
for (const [, variable] of sources) {
  for (const [date, entries] of Object.entries(context[variable] || {})) {
    const match = date.match(/^(\d{2})\.(\d{2})\.(2026)$/);
    if (!match || !Array.isArray(entries)) continue;
    const weekday = new Date(Date.UTC(+match[3], +match[2] - 1, +match[1])).getUTCDay();
    for (const entry of entries) {
      let legacyCup = false;
      if (entry && entry.time === "18:00") {
        const name = String(entry.name || "").trim();
        const isMagic = [0, 1, 3, 4].includes(weekday)
          && /^м[еэ]джик$/iu.test(name) && Number(entry.buyin) === eveningBuyins[weekday];
        const isProgressive = [0, 3].includes(weekday)
          && /^прогрессив$/iu.test(name) && Number(entry.buyin) === eveningBuyins[weekday];
        if (isMagic || isProgressive || eveningCupNames[weekday].test(name) ||
            (weekday === 0 && Number(entry.buyin) === tournaments[0].buyin && tournaments[0].name.test(name))) {
          legacyCup = true;
        }
      }
      const target = Object.entries(tournaments).find(([day, config]) =>
        (config.weekdays || [Number(day)]).includes(weekday) &&
        entry && entry.time === "18:00" && Number(entry.buyin) === config.buyin &&
        config.name.test(String(entry.name || "").trim()));
      // Keep tournament statistics strict. Award one cup per result, even if both rules match.
      const cupDay = target && /^\d$/.test(target[0]) ? Number(target[0]) : legacyCup ? weekday : null;
      if (!target && cupDay === null) continue;
      const podium = (Array.isArray(entry.players) ? entry.players : [])
        .filter((player) => player && Number.isInteger(Number(player.place)) &&
          Number(player.place) >= 1 && Number(player.place) <= 3 &&
          String(player.nick || "").trim() && Number(player.reward) > 0)
        .map((player) => [Number(player.place), String(player.nick).trim(), Number(player.reward)])
        .sort((a, b) => a[0] - b[0]);
      if (cupDay !== null) {
        const winners = podium.filter(([place]) => place === 1);
        if (winners.length) history[cupDay].cupResults.push([date, winners]);
        for (const [, nick] of winners) eveningCupWinners[cupDay].add(nick);
      }
      if (target && podium.length) history[target[0]].results.push([date, podium]);
    }
  }
}

for (const item of Object.values(history)) {
  for (const rows of [item.results, item.cupResults]) rows.sort((a, b) => {
    const dateKey = (value) => value.slice(6) + value.slice(3, 5) + value.slice(0, 2);
    return dateKey(a[0]).localeCompare(dateKey(b[0]));
  });
}

const output = "// Generated by scripts/generate-home-tournament-history.js.\n" +
  "var HOME_TOURNAMENT_HISTORY_BY_WEEKDAY = " + JSON.stringify(history, (key, value) => key === 'cupResults' ? undefined : value, 2) + ";\n" +
  eveningCupWinners.map((_, day) => "HOME_TOURNAMENT_HISTORY_BY_WEEKDAY[" + day + "].cupResults = " + JSON.stringify(history[day].cupResults) + ";\n").join("") +
  "var HOME_EVENING_CUP_WINNERS = " + JSON.stringify(eveningCupWinners.map(winners => [...winners].sort())) + ";\n";
fs.writeFileSync(path.join(root, "app-tournament-history-data.js"), output);
console.log("Evening tournament history: " + Object.entries(history)
  .map(([day, item]) => day + "=" + item.results.length).join(", "));
