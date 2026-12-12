const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { mobileEntryPreloads } = require('../scripts/mobile-entry-preloads');
const html = mobileEntryPreloads(fs.readFileSync('index.html', 'utf8'));

test('secondary scripts have one lazy owner and no unconditional preload', () => {
  for (const [file, domains] of Object.entries({
    'app-home-planner-editor': ['editor-planner'],
    'app-my-summary': ['summary'],
    'rating-player-totals': ['profile-core'],
    'app-table-alert-settings': ['table-alerts'],
    'app-billiards-cues': ['villa', 'chat'],
    'app-billiards-tables': ['villa', 'chat'],
    'app-billiards-equipment-sync': ['villa', 'chat'],
    'app-player-hall-equipment': ['villa', 'chat']
  })) {
    const tags = html.match(/<(?:script|link)\b[^>]*>/g).filter(tag => tag.includes('./' + file + '.js'));
    assert.equal(tags.length, 1, file);
    assert.match(tags[0], /type="application\/poker-lazy"/);
    const actual = tags[0].match(/data-poker-lazy-domain="([^"]+)"/)[1].split(' ');
    for (const domain of domains) assert.ok(actual.includes(domain), file + ': ' + domain);
  }
  assert.ok(html.indexOf('./rating-player-totals.js') < html.indexOf('./app-profile.js'));
  assert.ok(html.indexOf('./app-billiards-tables.js') < html.indexOf('./app-player-hall.js'));
});

test('the header keeps alert button styles while dialog CSS waits for first open', () => {
  assert.match(fs.readFileSync('styles.css', 'utf8'), /\.home-alerts__button\s*\{/);
  assert.match(html, /<link type="application\/poker-lazy-style" data-poker-lazy-domain="table-alerts"[^>]+styles-table-alert-settings\.css/);
});

test('Play can resolve the API endpoint before tracking executes', () => {
  const vm = require('node:vm');
  const network = html.indexOf('<script defer src="./app-network.js');
  const profile = html.indexOf('<script defer src="./app-profile-user-info.js');
  assert.ok(network >= 0 && network < profile);
  const scope = {
    window: { location: { origin: 'https://club.example' } },
    document: { getElementById: () => null }
  };
  vm.runInNewContext(fs.readFileSync('app-network.js', 'utf8'), scope);
  assert.equal(scope.getApiBase(), 'https://club.example');
  scope.document.getElementById = () => ({ getAttribute: () => 'https://api.example/' });
  assert.equal(scope.getApiBase(), 'https://api.example');
});
