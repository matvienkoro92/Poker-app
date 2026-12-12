"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const tournamentBet = require("../lib/api-handlers/tournament-bet");

test("tournament bet money accepts formatted ruble amounts", function () {
  assert.equal(tournamentBet.money("10 000 ₽"), 10000);
  assert.equal(tournamentBet.money("500р"), 500);
  assert.equal(tournamentBet.money("-20"), 20);
  assert.equal(tournamentBet.money(""), 0);
});

test("tournament bet bank is starting bank plus every confirmed stake", function () {
  assert.equal(tournamentBet.bankFor({ startingBank: 10000, stakePrice: 500, entries: [] }), 10000);
  assert.equal(tournamentBet.bankFor({ startingBank: 10000, stakePrice: 500, entries: [{}, {}, {}] }), 11500);
});

test("tournament bet keeps the selected evening tournament and safe banner", function () {
  assert.equal(tournamentBet.assetFile("home-tournament-card-friday-9x10.webp"), "home-tournament-card-friday-9x10.webp");
  assert.equal(tournamentBet.assetFile("https://example.com/banner.webp"), "");
  const state = tournamentBet.publicState({
    id: "tb_1",
    status: "open",
    title: "Нокаут Прогрессив",
    tournamentId: "weekly-5",
    tournamentBanner: "home-tournament-card-friday-9x10.webp",
    tournamentBannerWidth: 640,
    tournamentBannerHeight: 915,
    tournamentBuyin: "500₽",
    tournamentGuarantee: "170 000₽",
    startingBank: 10000,
    stakePrice: 500,
    entries: [],
  }, {});
  assert.equal(state.tournamentId, "weekly-5");
  assert.equal(state.tournamentBanner, "home-tournament-card-friday-9x10.webp");
  assert.equal(state.title, "Нокаут Прогрессив");
  assert.equal(state.entries.length, 0);
});

test("tournament bet participant exposes the SNG-style player data", function () {
  const state = tournamentBet.publicState({
    id: "tb_players",
    status: "open",
    startingBank: 10000,
    stakePrice: 500,
    entries: [{
      accountId: "ID1",
      poker21Id: "777",
      name: "ПокерМанки",
      avatar: "./assets/avatar-monkey.jpg",
      level: 70,
      profileCity: "Москва",
      stake: 500,
      joinedAt: "2026-09-03T17:00:00.000Z",
    }],
  }, { isAdmin: true, accountId: "ID1" });
  assert.deepEqual(state.entries[0], {
    accountId: "ID1",
    poker21Id: "777",
    name: "ПокерМанки",
    avatar: "./assets/avatar-monkey.jpg",
    level: 70,
    profileCity: "Москва",
    stake: 500,
    joinedAt: "2026-09-03T17:00:00.000Z",
    mine: true,
    winner: false,
  });
});

test("home widget loader can open the tournament bet modal", function () {
  const root = path.join(__dirname, "..");
  const bootstrap = fs.readFileSync(path.join(root, "app-home-widgets-bootstrap.js"), "utf8");
  const client = fs.readFileSync(path.join(root, "app-tournament-bet.js"), "utf8");
  assert.match(bootstrap, /selector:\s*"\[data-tournament-bet-open\]"/);
  assert.match(bootstrap, /opener:\s*"openTournamentBetModal"/);
  assert.match(client, /window\.openTournamentBetModal\s*=\s*open/);
});

test("tournament bet client loads through the click bootstrap", function () {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.match(html, /data-poker-lazy-domain="tournament-bet" src="\.\/app-tournament-bet\.js/);
  const loader = fs.readFileSync(path.join(__dirname, "..", "app-home-widgets-bootstrap.js"), "utf8");
  assert.match(loader, /selector: "\[data-tournament-bet-open\]"[\s\S]*?domain: "tournament-bet"/);
});

test("tournament bet admin create form selects an evening tournament and previews its banner", function () {
  const root = path.join(__dirname, "..");
  const client = fs.readFileSync(path.join(root, "app-tournament-bet.js"), "utf8");
  const schedule = fs.readFileSync(path.join(root, "app-tournament-day.js"), "utf8");
  assert.match(schedule, /window\.pokerGetEveningTournamentOptions\s*=\s*pokerGetEveningTournamentOptions/);
  assert.match(client, /name="tournamentId" data-tournament-bet-tournament/);
  assert.match(client, /tournamentBannerHtml\(first, true\)/);
});

test("bet action is a single horizontal half-text half-art card", function () {
  const root = path.join(__dirname, "..");
  const client = fs.readFileSync(path.join(root, "app-tournament-bet.js"), "utf8");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const css = fs.readFileSync(path.join(root, "styles-tournament-bet.css"), "utf8");
  assert.match(client, /tournament-bet-modal__offer/);
  assert.match(client, /tournament-bet-modal__feature-art/);
  assert.match(client, /tournament-bet-self-hero-v2\.jpg/);
  assert.match(html, /<link type="application\/poker-lazy-style" data-poker-lazy-domain="tournament-bet" href="\.\/styles-tournament-bet\.css\?v=[^"]+"/);
  assert.match(css, /\.tournament-bet-modal__offer \.tournament-bet-modal__bet/);
  assert.match(css, /\.tournament-bet-modal__feature\s*\{[^}]*grid-template-columns:\s*repeat\(2,/s);
  assert.match(client, /id="tournamentBetTitle">Ставка на себя<\/h2>/);
  assert.match(client, /Пройдите в турнире дальше тех, кто сделал ставку на себя, и заберите весь банк\./);
  assert.match(client, /ID Poker21/);
  assert.match(client, /tournament-bet-modal__entry-stake/);
  assert.match(css, /Participant cards mirror the data-rich SNG battle list/);
  assert.match(client, /pokerGetSummerRatingPlayerArt/);
  assert.match(client, /tournament-bet-modal__participants-grid/);
  assert.match(css, /\.tournament-bet-modal__participants-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2,/s);
  assert.match(client, /sng-champions-modal__entry-avatar-img--art/);
});

test("tournament bet hydrates the level from the same cached Poker21 profile as SNG", function () {
  const server = fs.readFileSync(path.join(__dirname, "..", "lib/api-handlers/tournament-bet.js"), "utf8");
  assert.match(server, /PROFILE_HASH_KEY/);
  assert.match(server, /pokerProfileStatusFromCachedProfile\(profile, \{ pokerPlusLinked: true \}\)/);
  assert.match(server, /\[entry\.poker21Id, entry\.accountId, entry\.memberId\]/);
});

test("tournament bet refreshes a saved participant nickname even when the level already exists", function () {
  const server = fs.readFileSync(path.join(__dirname, "..", "lib/api-handlers/tournament-bet.js"), "utf8");
  const hydrateBlock = server.slice(server.indexOf("async function hydrateEntryProfiles"), server.indexOf("async function linkedPoker21Id"));
  assert.match(hydrateBlock, /if \(entry\.poker21Id\) \{/);
  assert.match(hydrateBlock, /getGroupMemberData\(\{ userId: entry\.poker21Id \}\)/);
  assert.doesNotMatch(hydrateBlock, /if \(entry\.level == null && entry\.poker21Id\)/);
});

test("bettor rating aggregates participation, wins, stakes, prizes and net result", function () {
  const settled = {
    id: "old", status: "settled", startingBank: 10000, stakePrice: 500,
    winnerAccountId: "A", winnerPaidAmount: 11000,
    entries: [
      { accountId: "A", name: "Альфа", stake: 500 },
      { accountId: "B", name: "Бета", stake: 500 },
    ],
  };
  const current = {
    id: "new", status: "open", startingBank: 10000, stakePrice: 500,
    entries: [{ accountId: "A", name: "Альфа", stake: 500 }],
  };
  const rating = tournamentBet.ratingFor([settled], current, { accountId: "A" });
  assert.equal(rating[0].name, "Альфа");
  assert.equal(rating[0].participations, 2);
  assert.equal(rating[0].wins, 1);
  assert.equal(rating[0].totalStaked, 1000);
  assert.equal(rating[0].totalWon, 11000);
  assert.equal(rating[0].net, 10000);
  assert.equal(rating[0].winRate, 1100);
  assert.equal(rating[1].winRate, 0);
  assert.equal(rating[0].mine, true);
});

test("bettor rating does not count the current settled event twice", function () {
  const event = { id: "same", status: "settled", stakePrice: 500, winnerAccountId: "A", winnerPaidAmount: 1500, entries: [{ accountId: "A", name: "Альфа", stake: 500 }] };
  const rating = tournamentBet.ratingFor([event], event, {});
  assert.equal(rating[0].participations, 1);
  assert.equal(rating[0].wins, 1);
});

test("tournament bet has a separate bettor rating tab with full stats", function () {
  const root = path.join(__dirname, "..");
  const client = fs.readFileSync(path.join(root, "app-tournament-bet.js"), "utf8");
  const css = fs.readFileSync(path.join(root, "styles-tournament-bet.css"), "utf8");
  assert.match(client, /data-tournament-bet-tab="rating"/);
  assert.match(client, /Рейтинг ставочников/);
  assert.match(client, /Участий/);
  assert.match(client, /Внесено/);
  assert.match(client, /Выиграно/);
  assert.match(client, /Результат/);
  assert.match(client, /Винрейт/);
  assert.match(css, /\.tournament-bet-modal__rating-row/);
  assert.match(css, /\.tournament-bet-modal__rating-avatar \.sng-champions-modal__entry-avatar-img\s*\{[^}]*position:\s*static\s*!important[^}]*max-width:\s*100%\s*!important[^}]*transform:\s*none\s*!important/s);
});

test("players can create a zero-starting-bank bet from tournaments costing at least 300 rubles", function () {
  const root = path.join(__dirname, "..");
  const client = fs.readFileSync(path.join(root, "app-tournament-bet.js"), "utf8");
  const schedule = fs.readFileSync(path.join(root, "app-tournament-day.js"), "utf8");
  const server = fs.readFileSync(path.join(root, "lib/api-handlers/tournament-bet.js"), "utf8");
  assert.match(schedule, /function pokerGetStakeTournamentOptions/);
  assert.match(schedule, /buyin >= 300/);
  assert.match(schedule, /category\.indexOf\("сателлит"\) >= 0/);
  assert.match(schedule, /!isSatellite/);
  assert.match(schedule, /if \(item && item\.repeat === "daily"\) return 0/);
  assert.match(schedule, /return dow === 0 \? 7 : dow >= 1 && dow <= 6 \? dow : 8/);
  assert.match(schedule, /dayOrder\(a\) - dayOrder\(b\)/);
  assert.doesNotMatch(client, /data-tournament-bet-tab="create"/);
  assert.match(client, /Выберите турнир, в котором хотите поставить на себя/);
  assert.match(client, /<h3>Создать персональную ставку<\/h3>/);
  assert.match(client, /action: "create_player"/);
  assert.match(client, /type="text" inputmode="numeric" pattern="\[0-9 \]\*"/);
  assert.match(client, /silent && \(activeTab === "create" \|\| activeField \|\| adminForm\)/);
  assert.match(server, /action === "create_player"/);
  assert.match(server, /startingBank: 0/);
  assert.match(server, /createdByPlayer: true/);
  assert.match(client, /tournament-bet-modal__feature/);
  assert.match(server, /PERSONAL_EVENTS_KEY/);
  assert.match(server, /savePersonalState\(state\)/);
  assert.match(client, /data-tournament-bet-event/);
  assert.doesNotMatch(client, /data\.id && data\.status !== "settled"[^\n]+disabled/);
});

test("every settled self-bet win contributes to a profile achievement", function () {
  const root = path.join(__dirname, "..");
  const server = fs.readFileSync(path.join(root, "lib/api-handlers/tournament-bet.js"), "utf8");
  const profile = fs.readFileSync(path.join(root, "app-chat-user-modal.js"), "utf8");
  assert.match(server, /mode === "achievements"/);
  assert.match(profile, /\/api\/tournament-bet\?mode=achievements/);
  assert.match(profile, /Победитель ставки на себя/);
  assert.match(profile, /value: metrics\.selfBetWins \|\| 0/);
  assert.match(profile, /За каждую победу среди участников события/);
});

test("latest Poker21 leaderboard top three receive profile achievements", function () {
  const profile = fs.readFileSync(path.join(__dirname, "..", "app-chat-user-modal.js"), "utf8");
  assert.match(profile, /title: "МТТ-лидерборд Poker21"/);
  assert.match(profile, /group: "wins"/);
  assert.match(profile, /chat-profile-achievement-poker21-leaderboard-v2\.jpg/);
  assert.match(profile, /\["ПокерМанки", "Манки", "Pokermanki"\], place: 1, reward: 250000/);
  assert.match(profile, /\["Waaarr", "Waaarrr", "Waaar", "Ваар"\], place: 2, reward: 150000/);
  assert.match(profile, /\["Coo1er91", "NeCoo1er91", "Кулер"\], place: 3, reward: 100000/);
  assert.match(profile, /Ачивка за попадание в топ-3 лидерборда Poker21/);
  assert.match(profile, /group: "wins"/);
  assert.match(profile, /manualWinsHtml \+/);
  assert.match(profile, /chat-profile-achievement-poker21-leaderboard-v2\.jpg/);
});

test("admin can change the starting bank of any active bet", function () {
  const root = path.join(__dirname, "..");
  const client = fs.readFileSync(path.join(root, "app-tournament-bet.js"), "utf8");
  const server = fs.readFileSync(path.join(root, "lib/api-handlers/tournament-bet.js"), "utf8");
  assert.match(client, /data-tournament-bet-starting-bank/);
  assert.match(client, /Изменить стартовый банк/);
  assert.match(client, /action: "update_starting_bank"/);
  assert.match(server, /action === "update_starting_bank"/);
  assert.match(server, /if \(!auth\.isAdmin\)/);
  assert.match(server, /state\.startingBank = money\(body\.startingBank\)/);
  assert.match(server, /saveSelectedState\(state\)/);
});

test("Poker21 balance errors render visibly directly above the bet button", function () {
  const root = path.join(__dirname, "..");
  const client = fs.readFileSync(path.join(root, "app-tournament-bet.js"), "utf8");
  const css = fs.readFileSync(path.join(root, "styles-tournament-bet.css"), "utf8");
  assert.match(client, /data-tournament-bet-inline-status/);
  assert.match(client, /inline\.dataset\.tone = tone/);
  assert.match(css, /\.tournament-bet-modal__inline-status\[data-tone="error"\]/);
});

test("parallel personal bets use independent server locks", function () {
  assert.equal(tournamentBet.scopedLockKey("tb_one"), "poker_app:tournament_bet:lock:tb_one");
  assert.equal(tournamentBet.scopedLockKey("tb_two"), "poker_app:tournament_bet:lock:tb_two");
  assert.notEqual(tournamentBet.scopedLockKey("tb_one"), tournamentBet.scopedLockKey("tb_two"));
  const server = fs.readFileSync(path.join(__dirname, "..", "lib/api-handlers/tournament-bet.js"), "utf8");
  assert.match(server, /action === "create_player" \? "create:" \+ accountId/);
  assert.match(server, /releaseLock\(lockToken, lockScope\)/);
});

test("personal bets stay in the create tab and never replace the main event", function () {
  const client = fs.readFileSync(path.join(__dirname, "..", "app-tournament-bet.js"), "utf8");
  const server = fs.readFileSync(path.join(__dirname, "..", "lib/api-handlers/tournament-bet.js"), "utf8");
  assert.match(client, /data-tournament-bet-personal-event/);
  assert.match(client, /if \(activeTab === "event"\) \{ selectedEventId = ""; load\(false\); \}/);
  assert.match(client, /if \(result\) \{ activeTab = "create"; render\(\); \}/);
  assert.doesNotMatch(client, /localStorage\.setItem\("pokerTournamentBetEventId"/);
  assert.match(server, /: mainState \|\| null;/);
});

test("personal bet tab lists offers before the creation form with accept and decline actions", function () {
  const client = fs.readFileSync(path.join(__dirname, "..", "app-tournament-bet.js"), "utf8");
  const server = fs.readFileSync(path.join(__dirname, "..", "lib/api-handlers/tournament-bet.js"), "utf8");
  assert.doesNotMatch(client, />Личная ставка<\/button>/);
  assert.match(client, /return personalList \+ '<form/);
  assert.match(client, /data-tournament-bet-personal-accept/);
  assert.match(client, /data-tournament-bet-personal-decline/);
  assert.match(server, /createdByPlayer: !!item\.createdByPlayer, joined:/);
});

test("every tournament bet can be copied, shared and opened by deep link", function () {
  const client = fs.readFileSync(path.join(__dirname, "..", "app-tournament-bet.js"), "utf8");
  assert.match(client, /data-tournament-bet-copy>Скопировать ссылку/);
  assert.match(client, /data-tournament-bet-share>Поделиться/);
  assert.match(client, /"tournament_bet_" \+ String\(id \|\| ""\)/);
  assert.match(client, /\^tournament_bet_\(tb_/);
  const initialLoad = client.match(/function initialLoad\(\) \{[\s\S]*?\n  \}/);
  assert.ok(initialLoad, "startup routing is present");
  const vm = require("node:vm");
  for (const [eventId, section, expected] of [["tb_123", false, "open"], ["", true, "open"], ["", false, "summary"]]) {
    const calls = [];
    vm.runInNewContext(initialLoad[0] + "; initialLoad();", {
      deepLinkEventId: eventId, deepLinkSection: section,
      open: () => calls.push("open"), loading: false, modal: null, updateHomeButton() {},
      window: { pokerLoadTournamentBetHome() { calls.push("summary"); return Promise.resolve({ok:true}); } },
    });
    assert.deepEqual(calls, [expected]);
  }
});

test("club news has compact synchronous first-paint geometry", function () {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
  assert.match(html, /\.app\.app--view-home \.home-club-news__ticker \{[\s\S]*?height: 112px;[\s\S]*?max-height: 112px;/);
  assert.match(html, /\.home-club-news__ticker \.home-friend-news__viewport \{[\s\S]*?height: 90px;[\s\S]*?max-height: 90px;/);
  assert.match(css, /\.home-club-news__ticker \{[\s\S]*?height: 112px;[\s\S]*?max-height: 112px;/);
});

test("main bet action stays pinned to the bottom of the section", function () {
  const client = fs.readFileSync(path.join(__dirname, "..", "app-tournament-bet.js"), "utf8");
  const css = fs.readFileSync(path.join(__dirname, "..", "styles-tournament-bet.css"), "utf8");
  assert.match(client, /tournament-bet-modal__sticky-action/);
  assert.match(client, /sticky-action"><div class="tournament-bet-modal__inline-status"/);
  assert.match(css, /\.tournament-bet-modal__sticky-action \{[\s\S]*?position: sticky;[\s\S]*?bottom: -1px;/);
});


test("bettor win rate measures payouts as a percentage of stakes", function () {
  for (const [stake, payout, expected] of [[1000, 11500, 1150], [500, 6500, 1300], [500, 500, 100], [300, 500, 166.7], [0, 500, 0]]) {
    const event = { id: "percentage", status: "settled", stakePrice: stake, winnerAccountId: "A", winnerPaidAmount: payout, entries: [{ accountId: "A", stake }] };
    const rating = tournamentBet.ratingFor([event], null, {});
    assert.equal(rating[0].winRate, expected);
  }
});


test("completed history is deduplicated and preserves winner without exposing player IDs", function () {
  const old = { id: "old", status: "settled", title: "Magic MKO", createdAt: "2026-09-01T12:00:00Z", winnerPaidAt: "2026-09-02T01:00:00Z", winnerAccountId: "private", entries: [{ accountId: "private", poker21Id: "123456", name: "Winner", stake: 500 }], winnerPaidAmount: 9000 };
  const current = { id: "current", status: "settled", entries: [] };
  const result = tournamentBet.publicState(current, { isAdmin: false }, [current, old, old, { ...old, id: "open", status: "open" }]);
  assert.equal(result.completedEvents.length, 1);
  const event = result.completedEvents[0];
  assert.equal(event.createdAt, old.createdAt);
  assert.equal(event.entries[0].winner, true);
  assert.equal(event.entries[0].name, "Winner");
  assert.equal(event.entries[0].accountId, "");
  assert.equal(event.entries[0].poker21Id, "");
  assert.equal(event.winnerPaidAmount, 9000);
  assert.equal(tournamentBet.publicState(null, {}, [old]).completedEvents.length, 1);
});
