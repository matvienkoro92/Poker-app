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
  const weekly = Array.from({length:7}, (_,id)=>[0,10,12].map(style=>'villa-collections/fleet-'+id+'-'+style+'.webp')).flat();
  for (const file of [...cups, ...vehicles, ...weekly, 'assets/player-hall/garage-kart-two-aces-v2.webp', 'assets/player-hall/wardrobe/vehicles/kart-classic-v1.webp', 'assets/play-card/month-champion-ring.webp',
    'app-rating-core.js', 'app-tournament-history-data.js', 'app-garage-3d.js',
    'assets/player-hall/level-bay-graphite.webp', 'assets/tournament-bet-start.jpg',
    'html-fragments/schedule.html']) assert.ok(packed.has(file), 'Missing: ' + file);
});

test('API includes current billiards artwork without obsolete full-size table renders', () => {
  const packed = new Set(fs.globSync(includeFiles, { cwd: require('node:path').resolve(__dirname, '..') }));
  const files = [
    ...require('../app-billiards-tables').skins.map(s => s.image),
    ...require('../app-billiards-cues').cues.map(c => c.art),
    './assets/player-hall/billiards-club-slippers-v3.webp',
  ];
  for (const file of files) assert.ok(packed.has(file.slice(2)), file);
  assert.ok(![...packed].some(file => /billiards-table-.*-v[23]\.webp$/.test(file)));
});

test('club photos include prize vehicles, outfit layers, jewelry and mobile models', () => {
  const packed = new Set(fs.globSync(includeFiles, { cwd: require('node:path').resolve(__dirname, '..') }));
  const villa = ['hands', 'metal', 'insignia', 'royal', 'weekly-hd-rings', 'knockout-500',
    'knockout-glove', 'fast-track-hd-0', 'fast-track-hd-10', 'fast-track-hd-12', 'car-7', 'motors', ...require('../app-garage-catalog').levelVehicles.map(v => 'level-' + v.id)];
  for (const id of [0, 1, 2, 3, 5, 6, 8]) villa.push('look-' + id);
  for (let id = 0; id < 7; id++) villa.push('seriesBand-' + id, 'seriesChain-' + id);
  const models = ['bicycle-v1', 'scooter-v1', 'skyboard-v1', 'bmw-m5-e60-v5-mobile', 'mustang-shelby-gt500-v1-mobile'];
  for (const file of [...villa.map(name => 'villa-collections/' + name + '.webp'),
    'assets/player-hall/atelier/catalog.json', 'assets/player-hall/atelier/55-1-0.webp', 'assets/player-hall/atelier/sleeves.webp', ...models.map(name => 'assets/garage/models/' + name + '.glb'),
    'assets/player-hall/wardrobe/summer/bodyBaseSlim-v4.webp']) assert.ok(packed.has(file), 'Missing: ' + file);
});
