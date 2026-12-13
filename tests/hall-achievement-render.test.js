const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('achievement rows render for every tab with populated tournament data', () => {
  const context = { console, URLSearchParams, URL, window: { addEventListener() {} }, document: {
    getElementById() { return null; }, querySelector() { return null; }, querySelectorAll() { return []; }, addEventListener() {}
  }, setTimeout() {}, clearTimeout() {}, localStorage: { getItem() { return null; } }, location: { search: '' } };
  vm.createContext(context);
  for (const file of ['app-rating-view-adapter.js', 'app-home-month.js', 'app-hall-fame.js', 'club-news-data.js']) {
    vm.runInContext(fs.readFileSync(require.resolve('../' + file), 'utf8'), context, { filename: file });
  }
  const data = context.hallFishAggregateTournamentAchievements([]);
  assert.ok(data.dayHero.length > 0);
  for (const spec of context.hallFishAchievementSpecs(data)) {
    const html = context.hallFishAchievementSectionHtml(spec.sectionTitle, data.dayHero.slice(0, 2), spec.description, spec.key, spec.awardText);
    assert.match(html, /hall-fish-achievement-row/);
  }
  context.hallFishActiveDayHeroMonth='12.2026';
  const rewardRoot = {};
  context.document.getElementById = id => id === 'homePlayerMonth' ? rewardRoot : null;
  context.hallFishCurrentAchievementMonth = () => '12.2026';
  context.HOME_TOURNAMENT_WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];
  context.playTournamentCupImage = () => 'cup.webp';
  context.hallFishRenderHomePlayerMonth(data);
  const playerCard = rewardRoot.innerHTML.match(/data-home-reward-tab="playerMonth"[^]*?<\/button>/)[0];
  assert.match(playerCard, /Бонус<\/small><strong>30 000 <span>₽<\/span>/);
  const december = context.hallFishRenderAchievementRows(data);
  assert.match(december, /Игрок месяца<strong>30 000 ₽/);
  assert.match(december, /standing-monkey-underwear-v1-384\.webp/);
  assert.equal((december.match(/achievement-trophy-[\w-]+-240\.webp/g) || []).length, 8);
  assert.match(december, /hall-fish-trophy-prize" aria-hidden="true">30 000 ₽/);
  assert.match(december, /<strong>\+30 000 ₽<\/strong><span>лидеру ачивки/);
  context.hallFishActiveDayHeroMonth='09.2026';
  const html = context.hallFishRenderAchievementRows(data);
  assert.match(html, /25 000 ₽/);
  assert.match(html, /hall-fish-achievement-preview/);
  assert.doesNotMatch(html, /class="hall-fish-achievement-section"/);
  context.hallFishAchievementDetailsOpen=true;
  assert.match(context.hallFishRenderAchievementRows(data), /hall-fish-achievement-row/);
  const heroHtml = context.hallFishAchievementSectionHtml('Герой дня · Сентябрь', [
    { nick: 'Em13', telegram: '@Emil013', extraText: '54 149 ₽', value: 1, rank: 1 },
    { nick: 'FrankL', telegram: '@Drops2010', extraText: '42 830 ₽', value: 1, rank: 2 },
  ], '', 'dayHero', '');
  assert.match(heroHtml, /54 149 ₽/);
  assert.match(heroHtml, /42 830 ₽/);
  assert.doesNotMatch(heroHtml, /@Emil013|@Drops2010/);
});
