'use strict';
// Run after build:static. Both shells share storage and the same wardrobe bundle.
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const path = require('node:path');
const root = path.resolve('public');

async function verify(engine) {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 500, height: 745 }, isMobile: true });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('https://salon.test/**', route => {
      const file = new URL(route.request().url()).pathname;
      if (file === '/') return route.fulfill({ contentType: 'text/html', body:
        '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><dialog class="player-hall-dialog"><section class="player-hall__section-panel player-hall__garage-panel player-hall__garage-panel--workshop"><div data-garage-workshop data-focus="body"></div></section></dialog>' });
      return route.fulfill({ path: path.join(root, file) });
    });
    for (const missing of [true, false]) {
      await page.goto('https://salon.test/');
      for (const name of ['base', 'player-hall', 'player-lounge', 'garage-technical-menu', ...(missing ? [] : ['salon'])]) {
        await page.addStyleTag({url:'/styles-' + name + '.css'});
      }
      for (const module of ['catalog', 'workshop']) await page.addScriptTag({url:'/app-garage-' + module + '.js'});
      await page.evaluate(() => {
        document.querySelector('dialog').showModal();
        pokerMountGarageWorkshop(document.querySelector('[data-garage-workshop]'),
          {stats:{level:81},loadout:{...PokerGarage.defaults,body:'bodyNormal'}}, true, async () => ({}));
      });
      await page.locator('[data-choice="body:bodyBelly"]').click({timeout:5000});
      assert.equal(await page.locator('#poker-salon-recovery').count(), Number(missing));
      assert.equal(await page.locator('.ac-tools').evaluate(el => getComputedStyle(el).position), 'absolute');
      assert.match(await page.locator('.garage-character-stage').evaluate(el => getComputedStyle(el).backgroundImage), /salons.webp/);
      assert.ok(await page.locator('.ac-star').first().isVisible());
      assert.ok(await page.locator('.garage-option-action.is-worn').evaluate(el => el.scrollWidth <= el.clientWidth + 1));
      assert.deepEqual(errors, []);
      console.log(engine.name(), missing ? 'recovered' : 'regular');
    }
  } finally { await browser.close(); }
}
(async () => { for (const engine of [chromium, webkit]) await verify(engine); })();
