'use strict';
// Check the seams of garments and complete outfits on all three bodies.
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
    const result = await page.evaluate(async (galaOnly) => {
      const G = window.PokerGarage;
      const looks = G.catalog({ level: 100, year26: true })
        .filter(item => ['suit', 'pants', 'gloves'].includes(item.kind))
        .map(({ key, kind, id }) => ({ id: key, pieces: { [kind]: id } }))
        .concat(G.outfitSets, G.themedOutfits);
      if(galaOnly){
        const gala=looks.find(l=>l.id==='suit:gala26');
        if(!gala)throw Error('Missing 2026 jacket')
        looks.splice(0,looks.length,gala);
      }
      const failures = [];
      const seams = [
        // region, x, width, first row, exclusive end, minimum visible width
        ['waist', 436, 152, 510, 810, 110],
        ['neck', 466, 92, 186, 336, 50],
        ['left wrist', 85, 192, 615, 845, 25],
        ['right wrist', 748, 192, 615, 845, 25],
        ['left leg', 180, 310, 1000, 1480, 26],
        ['right leg', 534, 310, 1000, 1480, 26]
      ];
      for (const [body] of G.bodyTypes) {
        const source = window.pokerProfileLayerImage(G.wardrobeSourceFor('body', body).slice(7));
        await source.decode();
        for (const { id, pieces } of looks) {
          const look = { ...G.defaults, body, ...pieces };
          await G.loadWardrobe(look);
          const art = G.renderCharacter(source, look);
          const pixels = art.getContext('2d').getImageData(0, art.height - 1536, 1024, 1536).data;
          for (const [region, start, span, first, end, min] of seams) {
            // Fitted sleeves are narrower than the generic body silhouette.
            const wrist = art.motionHands && region.endsWith('wrist');
            const center = wrist && art.motionHands[region === 'left wrist' ? 0 : 1] * 1024 / 342;
            const left = wrist ? Math.round(center) - 65 : start;
            const width = wrist ? 130 : span;
            let gap = 0;
            for (let y = first; y < end; y++) {
              let visible = 0;
              for (let x = left; x < left + width; x++) {
                if (pixels[(y * 1024 + x) * 4 + 3] > 115) visible++;
              }
              gap = visible < min ? gap + 1 : 0;
              if (gap >= 3) {
                failures.push({ body, id, region, y });
                break;
              }
            }
          }
        }
      }
      return { checked: looks.length * G.bodyTypes.length, failures };
    },process.env.GALA_ONLY==='1');
    assert.ok(result.checked > 0);
    assert.deepEqual(result.failures, []);
    console.log('Garment and outfit fits checked', result.checked);
  } finally {
    await browser.close();
  }
})();
