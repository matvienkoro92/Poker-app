const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { thumbnailForTournament } = require('../app-hall-trophies');
const { includeFiles } = require('../vercel.json').functions['api/[[...slug]].js'];

test('Vercel accepts the API includeFiles length', () => {
  assert.ok(includeFiles.length <= 256, 'includeFiles length: ' + includeFiles.length);
});

test('club Telegram photo includes every evening cup and monthly ring', () => {
  const packed = new Set(fs.globSync(includeFiles, { cwd: require('node:path').resolve(__dirname, '..') }));
  const days = ['Турнир Понедельника', 'Турнир Вторника', 'Счастливый Косарь',
    'Турнир Четверга', 'Пятница Прогрессив', 'Big Boss', 'Нокаут Прогрессив'];
  const cups = days.map(name => new URL(thumbnailForTournament(name), 'https://test.invalid/').pathname.slice(1));
  assert.equal(new Set(cups).size, 7);
  const vehicles = ['bicycle','scooter','hoverboard','bmw-e60','mustang-gt500']
    .map(model => 'assets/player-hall/wardrobe/vehicles/' + model + '.webp');
  for (const file of [...cups, ...vehicles, 'assets/player-hall/garage-kart-two-aces-v2.webp', 'assets/player-hall/wardrobe/vehicles/kart-classic-v1.webp', 'assets/play-card/month-champion-ring.webp',
    'app-rating-core.js', 'app-tournament-history-data.js', 'app-garage-3d.js',
    'assets/player-hall/level-bay-graphite.webp', 'assets/tournament-bet-start.jpg',
    'html-fragments/schedule.html']) assert.ok(packed.has(file), 'Missing: ' + file);
});
