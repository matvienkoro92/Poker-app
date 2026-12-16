const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const source = require('node:fs').readFileSync('app-raffles.js','utf8');
const code = source.slice(source.indexOf('  function openRaffleConditions('),source.indexOf('  function restoreActiveChooserActionButton('));
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({viewport:{width:375,height:700}});
    await page.setContent('<body style="background:#00120c;font-family:Arial"><div id="app"><div class="view" data-view="raffles" style="container-type:inline-size"><div id="rafflesActiveChooser" class="draw-grid"><article class="draw-card draw-card--sapphire"><h3>Кеш-приз</h3><strong class="draw-sum">10 000 ₽</strong><button class="draw-join">Участвовать</button></article></div></div></div>');
    await page.route('https://test.local/raffle-participation.webp', route => route.fulfill({path:'assets/raffle-participation.webp'}));
    await page.route("https://test.local/raffle-joined.webp", route => route.fulfill({path:"assets/raffle-joined.webp"}));
    await page.addStyleTag({content:require('node:fs').readFileSync('styles-raffles.css','utf8').replaceAll('./assets/','https://test.local/')});
    await page.addScriptTag({content:`
      const rafflesActiveChooser=document.querySelector('.draw-grid'), base='', getRaffleDeviceId=()=>'test';
      let guest=true, checks=0, joins=0, next, route;
      const getRafflesActiveById=()=>({}), raffleLevelRules=()=>[{min:0}], rafflesViewerNeedsLoginForParticipation=()=>guest;
      const pokerGuestOrAuthedPostBody=b=>b,parseRaffleActionResponse=d=>d;
      const fetch=async (_,opts)=>JSON.parse(opts.body).action==='check-participation'?(checks++,next):null;
      const handleRafflesActiveChooserAction=btn=>{joins++;btn.closest("dialog").showJoined({endDate:"2026-12-16T17:30:00Z"})};
      for(const type of ['raffle-login','raffle-link']) window.addEventListener(type,e=>route=e.type+e.detail);
      ${code}
      function openPanel(){openRaffleConditions(document.querySelector('.draw-join'),'42')}
      openPanel();
    `});
    const panel=page.locator('.draw-checklist[open]');
    assert.doesNotMatch(await panel.innerText(),/Poker21/);
    await page.getByText('Войти в аккаунт').click();
    assert.equal(await page.evaluate(()=>route),'raffle-login42');
    await page.evaluate(()=>{
      guest=false; window.tg={initData:'test',requestWriteAccess:cb=>cb(false),openTelegramLink:url=>window.opened=url};
      next={ok:true,needsBinding:true,gate:{ok:false,missing:['bot']}};
      openPanel();
    });
    const primary = panel.locator('.draw-steps > button:not(.draw-rule)');
    assert.equal(await primary.innerText(),'Разрешить уведомления');
    assert.equal(await panel.locator('.is-met').count(),1);
    await primary.click();
    assert.match(await panel.innerText(),/Для участия разреши/);
    assert.equal(await page.evaluate(()=>checks),1);
    await page.evaluate(()=>{
      tg.requestWriteAccess=cb=>cb(true);
      next={ok:true,needsBinding:true,gate:{ok:false,missing:['channel'],channelUrl:'https://t.me/example'}};
    });
    await primary.click();
    assert.equal(await primary.innerText(),'Подписаться на канал');
    if(process.env.ART) await panel.screenshot({path:'tmp/channel-first.png'});
    await primary.click();
    assert.equal(await page.evaluate(()=>window.opened),'https://t.me/example');
    assert.equal(await primary.innerText(),'Проверить условия');
    await primary.click();
    assert.equal(await primary.innerText(),'Подписаться на канал');
    await primary.click();
    await page.evaluate(()=>next.gate={ok:true});
    await primary.click();
    assert.equal(await primary.innerText(),'Привязать Poker21');
    if(process.env.ART) await panel.screenshot({path:'tmp/conditions.png'});
    await page.getByText(/Привязать Poker21/ ).click();
    assert.equal(await page.evaluate(()=>route),'raffle-link42');
    await page.evaluate(()=>{Object.assign(next,{levels:[{min:5}],linked:true,currentLevel:3,gate:{ok:false,missing:['channel'],channelUrl:'https://t.me/example'}});openPanel()});
    await primary.click();
    await page.evaluate(()=>next.gate={ok:true});
    await page.getByText('Проверить условия').click();
    assert.match(await panel.innerText(),/Уровень 5\+ · У тебя 3/);
    assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth));
    if(process.env.RAFFLE_SCREENSHOT) await page.screenshot({path:process.env.RAFFLE_SCREENSHOT});
    await page.evaluate(()=>Object.assign(next,{levels:[{min:0}],needsBinding:false,linked:false,currentLevel:0,levelOk:true,gate:{ok:true}}));
    await page.getByText('Проверить условия').click();
    assert.doesNotMatch(await panel.innerText(),/Poker21/);
    if(process.env.RAFFLE_ZERO_SCREENSHOT) await page.screenshot({path:process.env.RAFFLE_ZERO_SCREENSHOT});
    assert.equal(await page.evaluate(()=>joins),0);
    await page.getByText('Подтвердить участие').click();
    assert.equal(await page.evaluate(()=>joins),1);
    assert.match(await panel.innerText(),/Ты в игре!/);
    assert.match(await panel.innerText(),/Итоги 16 декабря в 20:30 МСК/);
    assert.match(await panel.innerText(),/15 минут/);
    assert.match(await panel.innerText(),/Не забывай, что это беккинг и профит пилим пополам с клубом/);
    if(process.env.ART) await panel.screenshot({path:'tmp/joined.png'});
    await panel.evaluate(el=>el.showJoined({endDate:'2026-12-16T17:30:00Z'},{wins:0,amount:0}));
    assert.equal(await panel.locator(".draw-personal").count(),0);
    await panel.evaluate(el=>el.showJoined({endDate:'2026-12-16T17:30:00Z'},{wins:8,amount:42500}));
    assert.doesNotMatch(await panel.innerText(),/Участий|й розыгрыш/);
    assert.match(await panel.innerText(),/Побед: 8 · Выиграно 42.500 ₽/);
    await page.getByText("К розыгрышам").click();
    assert.equal(await panel.count(),0);
  } finally {await browser.close()}
})();
