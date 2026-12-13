const fs = require('node:fs');
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const router = fs.readFileSync('app-view-router.js','utf8');
const fragment = fs.readFileSync('html-fragments/raffles.html','utf8');
const handlers = router.slice(router.indexOf('const viewBackSelector'),router.indexOf('const footer =')) +
  router.slice(router.indexOf('var viewHandledInTouchend'), router.indexOf('document.addEventListener("click", handleViewLinkClick);')) +
  'document.addEventListener("click", handleViewLinkClick);';
(async () => {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage({ viewport:{width:390,height:844}, hasTouch:true });
      await page.setContent('<body data-view="raffles"><main></main></body>');
      await page.addStyleTag({content:fs.readFileSync('styles-raffles.css','utf8').replace(/@import.*;/g,'')});
      await page.addScriptTag({content:'window.calls=[]; function setView(...args){calls.push(args)}\n'+handlers});
      for (const action of ['click','tap']) {
        await page.evaluate(html => {
          window.calls=[];
          document.querySelector('main').innerHTML=html;
          document.querySelector('[data-view="raffles"].view').classList.add('view--active');
        },fragment);
        await page.locator('.draw-hero > [data-view-target="home"]')[action]({timeout:3000});
        assert.deepEqual(await page.evaluate(()=>window.calls),[['home',{fromBack:true}]]);
      }
      console.log(engine.name(),'click and tap PASS');
    } finally { await browser.close(); }
  }
})().catch(err=>{console.error(err);process.exitCode=1});
