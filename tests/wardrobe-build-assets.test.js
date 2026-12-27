const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const garage = require('../app-garage-catalog');
const retired = require('../scripts/retired-wardrobe-assets');

test('wardrobe discovery retains runtime layers across builds and close-ups', async t => {
  const sources = new Set();
  const prefix = 'player-hall/wardrobe/summer/';
  global.window = {};
  global.Image = class {
    complete = true;
    naturalWidth = 1024;
    set src(url) { this.url = url; sources.add(url.split('?')[0]); }
    get src() { return this.url; }
    decode() { return Promise.resolve(); }
  };
  t.after(() => { delete global.Image; delete global.window; });
  for (const [body] of garage.bodyTypes) {
    for (const {kind, id} of garage.items) {
      if (!['suit','pants','shoes','hair','glasses','watch','ring','hat','bracelet','gloves','necklace','carry','belt'].includes(kind)) continue;
      if (kind === 'suit' && id === 'gala26') {
        // This suit uses fitted canvas layers. garage-fit-browser.cjs checks the composed image.
        const b = ['bodySlim', 'bodyNormal', 'bodyBelly'].indexOf(body);
        const layers = ['catalog.json', `14-${b}-0.webp`, ...[0, 5, 6, 7].map(slot => `0-${b}-${slot}.webp`)];
        for (const layer of layers) {
          const asset = 'player-hall/atelier/' + layer;
          assert.equal(retired(asset), false, asset);
          assert.ok(fs.existsSync(path.resolve(__dirname, '../assets', asset)), asset);
        }
        continue;
      }
      await garage.loadWardrobe({...garage.defaults, body, [kind]: id, detailHand: true, detailBody: true});
    }
    const base = garage.wardrobeSourceFor('body', body).slice(7);
    for (const suffix of ['.webp', '.avif', '-mobile.avif']) {
      sources.add('./assets/' + prefix + 'portrait/' + base + suffix);
    }
  }
  const summer = [...sources].filter(url => url.startsWith('./assets/' + prefix));
  assert.ok(summer.length > 100);
  for (const url of summer) {
    assert.equal(retired(url.slice('./assets/'.length)), false, url);
    assert.ok(fs.existsSync(path.resolve(__dirname, '..', url)), url);
  }
  assert.ok(retired(prefix + 'bodyBaseNormal-v3.webp'));
  assert.ok(retired(prefix + 'worn-watch-rolexDayDate-v2.webp'));
  assert.equal(retired(prefix + 'worn-watch-outfit_space_watch-isolated-v1.webp'), false);
  assert.equal(retired(prefix + 'previews/palmTank-fitted-v4.webp'), false);
});
