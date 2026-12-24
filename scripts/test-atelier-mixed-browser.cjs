'use strict';
// Exercise the real wardrobe loader and its cache, including adjacent sizes.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('https://closet.test/**', route => {
      const file = new URL(route.request().url()).pathname.slice(1);
      return file ? route.fulfill({ path: path.resolve(__dirname, '..', file) })
        : route.fulfill({ contentType: 'text/html', body: '<body></body>' });
    });
    await page.goto('https://closet.test/');
    await page.addScriptTag({ url: '/app-garage-catalog.js' });
    const issues = await page.evaluate(async () => {
      const G = window.PokerGarage;
      const outfits = [...G.themedOutfits.filter(o => !o.hidden).sort((a,b) => b.level-a.level),
        ...Array(10).fill(null), ...G.outfitSets];
      const base = new Image();
      base.src = G.characterBasePath;
      await base.decode();
      const failures = [];
      // Empty robe trousers, separate slippers, attached sneaker tongues,
      // mirrored work trousers, high boots, and a return to the original.
      const cases = [[14,14,14], [73,3,40], [14,3,3], [46,63,3], [53,70,10],
        [80,10,47], [55,72,12], [57,74,14], [2,29,55], [14,14,14]];
      const first = new Map();
      for (const [top, bottom, shoes] of cases) {
        for (const [body] of G.bodyTypes) {
          const look = { ...G.defaults, ...outfits[top].pieces, body,
            pants: outfits[bottom].pieces.pants, shoes: outfits[shoes].pieces.shoes,
            atelier: [top,top,bottom,shoes].join(',') };
          if (!G.atelierIds(look)) throw Error('Invalid outfit '+look.atelier);
          await G.loadWardrobe(look);
          const canvas = G.renderCharacter(base,look);
          const pixels = canvas.getContext('2d').getImageData(0,980,1024,450).data;
          // Each side must have a continuous silhouette down to the shoe.
          // Ignore translucent contact shadows.
          for (let side=0; side<2; side++) {
            for (let y=0; y<450; y++) {
              let n=0;
              for (let x=side*512; x<(side+1)*512; x++) {
                if (pixels[4*(1024*y+x)+3]>160) n++;
              }
              if (n<12) {
                failures.push({ body, outfit:look.atelier, side, row:y+980 });
                break;
              }
            }
          }
          if (top===14 && bottom===14) {
            const before=first.get(body);
            if (before && pixels.some((v,i)=>v!==before[i])) failures.push({body, cache:true});
            first.set(body,pixels);
          }
        }
      }
      return failures;
    });
    assert.deepEqual([...errors,...issues],[]);
    console.log('PASS mixed outfit leg continuity and restoration on all three builds');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode=1; });
