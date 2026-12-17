'use strict';
// Run with node tests/garage-footwear-browser.cjs after changing body or footwear art.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
    const origin = 'http://garage.test';
    const scripts = ['app-club-social.js', 'app-bicycle-catalog.js', 'app-scooter-catalog.js', 'app-garage-catalog.js'];
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) return route.abort();
      const file = url.pathname.slice(1);
      if (!file) return route.fulfill({ contentType: 'text/html', body: '<meta charset="utf-8">' });
      if (!scripts.includes(file) && !file.startsWith('assets/player-hall/')) return route.abort();
      return route.fulfill({ path: file }).catch(() => route.abort());
    });
    await page.goto(origin);
    for (const file of scripts) await page.addScriptTag({ url: '/' + file });
    const result = await page.evaluate(async () => {
      const G = window.PokerGarage;
      const shoes = G.catalog({ level: 100 }).filter(item => item.kind === 'shoes');
      const failures = [];
      let checked = 0;
      for (const [body] of G.bodyTypes) {
        const source = window.pokerProfileLayerImage(G.wardrobeSourceFor('body', body).slice(7));
        await source.decode();
        for (const pants of ['boxers', 'sandShorts', 'oceanShorts', 'flamingoShorts', 'indigoJeans']) {
          for (const { id } of shoes) {
            const look = { ...G.defaults, body, pants, shoes: id };
            await G.loadWardrobe(look);
            const art = G.renderCharacter(source, look);
            const pixels = art.getContext('2d').getImageData(0, 1020, 1024, 478).data;
            // Each leg must remain continuous through the ankle and onto the shoe.
            for (const side of [0, 1]) {
              // The rear lining of the white low-tops must not cover the exposed ankle.
              if (pants !== 'indigoJeans' && ['classic', 'ivoryLow', 'ice'].includes(id)) {
                const ankle = side ? 678 : 346;
                let red = 0;
                for (let y = 1321; y < 1329; y++) {
                  for (let x = ankle - 7; x < ankle + 7; x++) {
                    red += pixels[((y - 1020) * 1024 + x) * 4];
                  }
                }
                if (red / 112 > 90) failures.push({ body, pants, id, side, error: 'visible lining' });
              }
              for (let y = 0; y < 478; y++) {
                let width = 0;
                for (let x = side * 512; x < (side + 1) * 512; x++) {
                  if (pixels[(y * 1024 + x) * 4 + 3] > 110) width++;
                }
                if (width < 19) {
                  failures.push({ body, pants, id, side, y: y + 1020, width });
                  break;
                }
              }
            }
            checked++;
          }
        }
      }
      return { checked, failures };
    });
    assert.ok(result.checked > 0);
    assert.deepEqual(result.failures, []);
    console.log('Footwear combinations checked', result.checked);
  } finally {
    await browser.close();
  }
})();
