'use strict';
const {chromium,webkit}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const index=fs.readFileSync('index.html','utf8');
const home=index.slice(index.indexOf('<section class="home-daily-poker"'),index.indexOf('<div class="home-daily-shortcuts--lounge"'));
const table=fs.readFileSync('html-fragments/daily-poker.html','utf8');
const card=(rank,suit)=>({rank,suit});
async function check(browser,width){
  const page=await browser.newPage({viewport:{width,height:800}});
  page.setDefaultTimeout(5000);
  const reduced=width===440;
  await page.emulateMedia({reducedMotion:reduced?'reduce':'no-preference'});
  let plays=0;
  const openDetails=width===390;
  const extra=width===430;
  const requests=[];
  await page.clock.install();
  await page.route('http://daily.test/**',r=>{
    const url=new URL(r.request().url());
    if(url.pathname==='/')return r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8"><div id="app"><div class="view view--active" data-view="home">'+home+'</div>'+table+'</div>'});
    if(url.pathname.includes('/daily-poker/')){
      requests.push(url.pathname.split('/').pop());
      if(url.pathname.endsWith('/play'))plays++;
      return r.fulfill({json:{ok:true,success:true,canPlay:extra || !plays || url.pathname.endsWith('/status'),serverTime:new Date().toISOString(),nextFreeAttemptAt:extra || url.pathname.endsWith('/play')?new Date(Date.now()+60000).toISOString():"",attemptsLeft:extra?118-plays:plays && url.pathname.endsWith("/play")?0:1,bonusBalance:420,
        reward:extra?{bonusAmount:300,message:'Вы выиграли 300 бонусов'}:null,
        holeCards:[card('K','clubs'),card('10','diamonds')],handName:'Пара',
        boardCards:['K','2','J','7','5'].map(rank=>card(rank,'hearts'))}});
    }
    const file=path.join(process.cwd(),url.pathname);
    return fs.existsSync(file)&&fs.statSync(file).isFile()?r.fulfill({path:file}):r.fulfill({status:404});
  });
  await page.goto('http://daily.test/');
  for(const css of ['styles-home-daily-poker.css','styles-daily-poker.css'])await page.addStyleTag({url:'http://daily.test/'+css});
  await page.evaluate(()=>{
    window.getApiBase=()=>location.origin;
    window.pokerApiHasCredential=()=>true;
    window.getPokerResolvedTelegramUser=()=>({id:123});
  });
  for(const file of ['app-daily-poker.js','app-home-daily-poker.js'])await page.addScriptTag({path:file});
  await page.waitForFunction(()=>document.querySelector('#dailyPokerAttemptsLeft').textContent.includes('попыт'));
  const hero=page.locator('.home-daily-poker');
  assert.equal(await hero.locator('.deal-meta,.deal-summary').count(),0);
  const board=hero.locator('#dailyPokerBoardCards');
  assert.equal(await board.isVisible(),false);
  const badge=hero.locator("#homeDealStatus");
  assert.equal(await badge.innerText(),"Доступно");
  for(const count of [0,3,4,5]){
    if(count===0){
      const start=await hero.locator('#dailyPokerPlayBtn').evaluate(button=>{
        button.click();
        button.click();
        const hand=document.querySelector('#dailyPokerHoleCards');
        return [hand.classList.contains('is-dealing'),button.disabled,
          getComputedStyle(hand.firstElementChild).animationName];
      });
      assert.deepEqual(start,[true,true,reduced?'none':'deal-warmup']);
    }else{
      await hero.locator('#dailyPokerPlayBtn').click();
    }
    await hero.locator('#dailyPokerHoleCards .daily-poker-card__rank').first().waitFor();
    if(count===0){
      assert.equal(await hero.locator('#dailyPokerResult').innerText(),'Масть Эмиля в моих руках!');
      const cards=hero.locator('#dailyPokerHoleCards .daily-poker-card');
      const styles=await cards.evaluateAll(nodes=>nodes.map(node=>({
        carrier:getComputedStyle(node).animationName,
        face:getComputedStyle(node.querySelector('.daily-poker-card__rank')).animationName,
        dragon:getComputedStyle(node,'::before').animationName,
        angle:Math.round(Math.atan2(new DOMMatrix(getComputedStyle(node).transform).b,new DOMMatrix(getComputedStyle(node).transform).a)*180/Math.PI)
      })));
      assert.deepEqual(styles.map(s=>s.carrier),['none','none']);
      assert.deepEqual(styles.map(s=>s.angle),[-16,9]);
      assert.ok(styles.every(s=>s.face===(reduced?'deal-ink-in':'ace-appear') && s.dragon===(reduced?'deal-ink-out':'ace-vanish')));
    }
    assert.equal(await badge.isVisible(),false);
    assert.deepEqual(await hero.locator('#dailyPokerHoleCards .daily-poker-card__rank').allTextContents(),['K','10']);
    assert.equal(await hero.locator('.deal-scene').getAttribute('data-reaction'),count===5?(extra?'joy':'anger'):null);
    assert.equal(await board.locator('.daily-poker-card__rank').count(),count);
    assert.equal(await hero.locator('#dailyPokerAttemptsLeft').innerText(),extra?'117 попыток':'0 попыток');
    if(count===3 && openDetails){
      await page.evaluate(()=>{
        document.querySelectorAll('.view').forEach(v=>v.classList.toggle('view--active'));
        initDailyPoker();
      });
      assert.equal(await page.locator('[data-view="daily-poker"] #dailyPokerBoardCards .daily-poker-card__rank').count(),3);
      await page.evaluate(()=>document.querySelectorAll('.view').forEach(v=>v.classList.toggle('view--active')));
    }
  }
  assert.equal(plays,1);
  await page.clock.fastForward(6000);
  assert.equal(await board.isVisible(),false);
  assert.equal(await badge.locator('.deal-ready').isVisible(),extra);
  assert.equal(await badge.locator('.deal-clock').isVisible(),!extra);
  if(!extra)assert.match(await badge.innerText(),/00:00:5/);
  await page.clock.fastForward(15000);
  const expected=openDetails?['status','play','winners']:['status','play'];
  assert.deepEqual(requests,expected);
  await page.clock.fastForward(45000);
  await badge.locator('.deal-ready').waitFor();
  assert.deepEqual(requests,extra?expected:expected.concat('status'));
  assert.match(await hero.locator('#dailyPokerResult').innerText(),/Пара/);
  assert.equal(await hero.evaluate(e=>e.scrollWidth<=e.clientWidth),true);
  await hero.locator('#dailyPokerPlayBtn').click();
  assert.equal(await hero.locator('.deal-scene').getAttribute('data-reaction'),null);
  await page.close();
}
(async()=>{
  for(const engine of [chromium,webkit]){
    const browser=await engine.launch();
    try{for(const width of [320,390,430,440])await check(browser,width);}
    finally{await browser.close();}
    console.log(engine.name(),'PASS');
  }
})().catch(err=>{console.error(err);process.exitCode=1;});
