'use strict';
const { chromium } = require('playwright-core');
const path = require('node:path');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
    await page.route('http://club.test/**', route => {
      const file = new URL(route.request().url()).pathname.slice(1);
      return file ? route.fulfill({ path: path.resolve(__dirname, '..', file) })
        : route.fulfill({ contentType: 'text/html', body: '<html></html>' });
    });
    await page.goto('http://club.test/');
    for (const name of ['bicycle-catalog', 'scooter-catalog', 'garage-catalog']) {
      await page.addScriptTag({ url: '/app-' + name + '.js' });
    }
    const checks = await page.evaluate(async () => {
      const G = window.PokerGarage;
      const don = G.themedOutfits.find(o => o.pieces.suit === 'club_don');
      const winter = G.outfitSets.find(o => o.id === 'new_sovietWinter');
      const results = [];
      for (const body of ['bodySlim', 'bodyNormal', 'bodyBelly']) {
        // Compare both lenses against the same bare face at native portrait resolution.
        async function eyes(glasses) {
          const heads = G.themedOutfits.filter(o => !o.hidden).sort((a,b) => b.level - a.level);
          const id = glasses === 'none' ? 37 : heads.findIndex(o => o.pieces.glasses === glasses);
          const hat = heads[id]?.pieces.hat || 'none';
          const look = { ...G.defaults, ...G.outfitSets[11].pieces, body, glasses, hat, atelier: id + ',37,37,37' };
          await G.loadWardrobe(look);
          const canvas = G.renderCharacter(null, look);
          const {x,y}=canvas.headAnchor;
          return canvas.getContext('2d').getImageData(435+Math.round(x*1024/342),115+Math.round(y*1536/522),160,110).data;
        }
        const bare = await eyes('none');
        const fitted = await eyes('aviatorGold');
        for (const pupil of [50, 110]) {
          const rows = [];
          for (let y = 0; y < 110; y++) {
            const i = (160 * y + pupil) * 4;
            if (Math.abs(bare[i] - fitted[i]) > 25) rows.push(y + 115);
          }
          // The cap also changes pixels above the eyes. Measure only the lower rim.
          const rim = rows.at(-1);
          if (!(Math.abs(rim - 195) <= 5)) throw Error(JSON.stringify({ body, pupil, rim }));
        }
        for (const hat of [false, true]) {
          async function portrait(hair) {
            const look = { ...G.defaults, ...(hat ? winter : don).pieces, body, hair, hat: 'none',
              atelier: hat ? '86,86,86,86' : '26,1,1,1' };
            await G.loadWardrobe(look);
            const canvas = G.renderCharacter(null, look);
            return canvas.getContext('2d').getImageData(320, Math.round(canvas.headAnchor.y*1536/522), 384, 370).data;
          }
          const original = await portrait('hairNatural');
          const shaved = await portrait('hairBald');
          let crown = 0, face = 0;
          for (let i = 0; i < original.length; i++) {
            if (original[i] === shaved[i]) continue;
            if (i < 384 * 4 * 122) crown++;
            else face++;
          }
          results.push({ body, hat, crown, face });
        }
      }
      return results;
    });
    for (const result of checks) {
      assert.equal(result.face, 0, JSON.stringify(result));
      assert.equal(result.crown > 0, !result.hat, JSON.stringify(result));
    }
  } finally {
    await browser.close();
  }
})();
