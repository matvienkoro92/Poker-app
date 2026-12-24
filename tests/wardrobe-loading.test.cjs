const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('each fitted tank ships a compact WebP preview', () => {
  const dir = 'assets/player-hall/wardrobe/summer';
  const tanks = fs.readdirSync(dir).filter(name => name.endsWith('-fitted-v4.webp'));
  assert.ok(tanks.length >= 10);
  for (const name of tanks) {
    const preview = fs.readFileSync(dir + '/previews/' + name);
    assert.equal(preview.toString('ascii', 8, 12), 'WEBP');
    assert.ok(preview.length < fs.statSync(dir + '/' + name).size / 4, name);
  }
});

test('simultaneous portrait requests share decoding but keep separate fallbacks', async () => {
  const src = fs.readFileSync('app-garage-workshop.js', 'utf8');
  const code = src.slice(src.indexOf('async function restoreOrRender'), src.indexOf('function persistFrame'));
  let reads = 0;
  const frameReads = new Map();
  const restore = vm.runInNewContext(code + '\nrestoreOrRender', {
    frameReads, setTimeout, clearTimeout,
    diskFrame: async key => { reads++; return key === 'hit' ? 'portrait' : undefined; }
  });
  const pair = key => Promise.all([restore(key, () => 'villa'), restore(key, () => 'wardrobe')]);
  assert.deepEqual(await pair('hit'), ['portrait', 'portrait']);
  assert.deepEqual(await pair('miss'), ['villa', 'wardrobe']);
  assert.equal(reads, 2);
  assert.equal(frameReads.size, 0);
});
