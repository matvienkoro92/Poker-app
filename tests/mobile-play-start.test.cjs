const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('tournament clock rolls over at Moscow midnight on phones in other zones', () => {
  const source = fs.readFileSync('app-tournament-day.js', 'utf8');
  const context = vm.createContext({});
  for (const name of ['pokerTournamentMskClock', 'pokerGetMskDowAndMinutes', 'pokerGetMskDatePartsAt']) {
    const start = source.indexOf('function ' + name + '(');
    assert.ok(start >= 0);
    vm.runInContext(source.slice(start, source.indexOf('\n}', start) + 2), context);
  }
  for (const [iso, dow, minutes, y, m, d] of [
    ['2026-12-31T20:59Z', 4, 1439, 2026, 11, 31],
    ['2026-12-31T21:00Z', 5, 0, 2027, 0, 1],
    ['2026-12-12T21:01Z', 0, 1, 2026, 11, 13],
  ]) {
    const instant = new Date(iso);
    assert.deepEqual({...context.pokerGetMskDowAndMinutes(instant)}, {dow, minutes});
    assert.deepEqual({...context.pokerGetMskDatePartsAt(instant)}, {y, m, d});
  }
});

test('Play shares styles with deposits but does not request the shift manager', () => {
  const loader = fs.readFileSync('app-lazy-loader.js', 'utf8');
  const html = fs.readFileSync('index.html', 'utf8');
  assert.match(loader, /"download": \["cashout"\]/);
  assert.match(loader, /"cashout": \["cashout", "deposit-manager"\]/);
  assert.match(html, /data-poker-lazy-domain="deposit-manager" src="\.\/app-cashout\.js/);
  assert.doesNotMatch(fs.readFileSync('html-fragments/download.html','utf8'), /cashout-manager-block|cashout-now-subtitle/);
});
