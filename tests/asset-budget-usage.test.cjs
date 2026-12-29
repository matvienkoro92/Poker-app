const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { measureBuild } = require('../scripts/asset-budget-usage');
const config = require('../asset-budgets.json');

test('each shipped byte is counted once, including nested downloads and seasonal thumbnails', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'build-usage-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  function put(file, size) {
    const target = path.join(dir, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, '');
    fs.truncateSync(target, size);
  }
  put('downloads/app.apk', 50);
  put('assets/downloads/image.webp', 7);
  put('assets/rating-thumbnails/rating-01-12-2026.webp', 11);
  put('villa-collections/ring.webp', 13);
  put('index.html', 17);
  const usage = measureBuild(dir, config);
  assert.equal(usage.total, 48);
  assert.equal(usage.totals.autumn, 11);
  assert.equal(usage.totals.core, 7);
  assert.equal(usage.totals.villaCollections, 13);
  assert.equal(Object.values(usage.totals).reduce((a,b) => a+b), usage.total);

  const MiB = 1024 ** 2;
  put('assets/garage/models/car.glb', 8 * MiB);
  put('assets/garage/models/car.webp', 2 * MiB + 1);
  put('assets/garage/music.glb', 2 * MiB + 1);
  put('assets/garage/models/large.glb', 8 * MiB + 1);
  const over = measureBuild(dir, {...config, sectionBudgetsMiB: {...config.sectionBudgetsMiB, garage: 20}});
  assert.equal(over.oversized.length, 3);
  assert.ok(!over.oversized.some(message => message.includes('car.glb')));
  assert.equal(over.violations.length, 1);
  assert.match(over.violations[0], /^garage /);
});
