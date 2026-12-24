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
        for (const hat of [false, true]) {
          async function portrait(hair) {
            const look = { ...G.defaults, ...(hat ? winter : don).pieces, body, hair, hat: 'none',
              atelier: hat ? '86,86,86,86' : '26,1,1,1' };
            await G.loadWardrobe(look);
            const canvas = G.renderCharacter(null, look);
            return canvas.getContext('2d').getImageData(320, 0, 384, 370).data;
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
