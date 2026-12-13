const fs = require('node:fs');
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const { raffleRangeError } = require('../lib/raffle-core');
const src = fs.readFileSync('app-raffles.js','utf8');
const slice = (a,b) => src.slice(src.indexOf('function '+a+'('),src.indexOf('function '+b+'('));
const code = slice('clearRaffleJoinError','openRaffleTelegramLinkingFlow') +
  slice('parseRaffleActionResponse','replaceRaffleInArray') +
  slice('restoreActiveChooserActionButton','handleRafflesActiveChooserInfoToggle');
(async()=>{
  for(const engine of [chromium,webkit]){
    const browser = await engine.launch();
    try {
      const page = await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
      await page.setContent('<button data-raffle-active-id="t" data-raffle-active-action="join">Участвовать</button>'+
        fs.readFileSync('html-fragments/raffles.html','utf8'));
      await page.addStyleTag({content:fs.readFileSync('styles-raffles.css','utf8').replace(/@import.*;/g,'')+
        '.raffle-current--hidden{display:none}'});
      await page.addScriptTag({content:`
        const tg={showAlert(){}},base='https://local.test',raffleJoinError=document.querySelector('#raffleJoinError');
        const rafflesViewerIsGuestOnly=()=>false,rafflesViewerApiReady=()=>true,getRaffleDeviceId=()=>'',pokerGuestOrAuthedPostBody=b=>b;
        window.fetch=async()=>new Response(JSON.stringify(window.reply),{status:403});
        ${code}
        document.querySelector('button').onclick=e=>handleRafflesActiveChooserAction(e.currentTarget);
      `});
      for (const level of [25,9]) {
        const response=raffleRangeError({accessLevel:10,maxAccessLevel:19},level);
        await page.evaluate(r=>window.reply=r,response);
        const button=page.locator('[data-raffle-active-action=join]').first();
        await button.tap();
        await page.waitForFunction(()=>!document.querySelector('button').disabled);
        assert.equal(await button.textContent(),'Участвовать');
        const modal=page.locator('dialog[open].raffle-level-notice');
        assert.ok(await modal.isVisible(),'No visible level notice after 403');
        assert.ok((await modal.innerText()).includes('Ваш уровень — '+level));
        assert.ok((await modal.innerText()).includes('10–19'));
        await modal.locator('button').tap();
        assert.equal(await modal.count(),0);
      }
      console.log(engine.name(),'passed');
    } finally {await browser.close();}
  }
})();
