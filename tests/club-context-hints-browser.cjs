const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
  const browser=await chromium.launch();
  try {
    const page=await browser.newPage({viewport:{width:390,height:844}});
    page.setDefaultTimeout(3500);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',route=>{
      const pathname=new URL(route.request().url()).pathname;
      if(pathname==='/')return route.fulfill({contentType:'text/html',body:`<!doctype html><meta charset="utf-8">
      <link rel="stylesheet" href="/styles-club-welcome.css"><body data-view="home">
      <div class="view" data-view="profile"></div><div class="view" data-view="home">
      <div style="height:950px"></div><section class="home-free-tournament-cards" style="height:200px"></section>
      <div style="height:700px"></div><section class="home-jackpot-guide" style="height:260px"></section>
      <div style="height:1000px"></div></div><dialog id="room"></dialog></body>`});
      const file=path.join(process.cwd(),pathname);
      if(!fs.existsSync(file))return route.abort();
      return route.fulfill({path:file});
    });
    await page.goto('http://test.local/');
    await page.evaluate(()=>{
      window.__pokerTelegramAuth={status:'verified',user:{memberId:'tg_test'}};
      window.getApiBase=()=>'';
      window.pokerApiAuthJsonBody=b=>b;
      window.fetch=async()=>({ok:true,json:async()=>({ok:true,accountId:'test',card:{level:1,number:42,name:'Алекс',joined:'2026-12-15'}})});
    });
    for(const script of ['app-club-hints','app-club-welcome'])await page.addScriptTag({url:'/'+script+'.js'});
    const tip=page.locator('.club-context-tip');
    async function expectTip(name){
      await page.locator('[data-hint="'+name+'"]').waitFor();
      if(['profile','free','jackpot'].includes(name)){
        const rim=page.locator('.club-focus > i').first();
        assert.ok(await rim.isVisible());
        assert.equal(await rim.evaluate(el=>getComputedStyle(el,'::after').animationName),'club-focus-shine');
        if(name==='profile'){await page.waitForTimeout(450);await page.screenshot({path:'tmp/club-profile-highlight.png'});}
      }
      const rect=await tip.boundingBox();
      assert.ok(rect.x>=0 && rect.y>=0 && rect.x+rect.width<=390 && rect.y+rect.height<=844);
      await tip.locator('button').click();
    }
    await page.evaluate(()=>document.body.dataset.view='profile');
    await page.evaluate(()=>document.querySelector('.view[data-view="profile"]').outerHTML='<div class="view" data-view="profile"><div id="profileTabs" style="height:50px">В клубе · Друзья · Poker21</div></div>');
    await expectTip('profile');
    await page.evaluate(()=>document.body.dataset.view='home');
    await page.evaluate(()=>document.body.dataset.view='profile');
    await page.waitForTimeout(600);
    assert.equal(await tip.count(),0);
    await page.evaluate(()=>document.body.dataset.view='home');
    for(const [name,top] of [['free',800],['jackpot',1700]]){
      await page.evaluate(y=>scrollTo(0,y),top);
      await expectTip(name);
    }
    await page.setViewportSize({width:390,height:455});
    await page.evaluate(()=>{
      window.__pokerTelegramAuth.user.memberId='short-screen';
      document.querySelector('.home-jackpot-guide').style.height='500px';
      document.body.insertAdjacentHTML('beforeend','<nav class="bottom-nav" style="position:fixed;bottom:0;height:68px;width:100%"></nav>');
    });
    for(const name of ['free','jackpot']){
      const selector=name==='free'?'.home-free-tournament-cards':'.home-jackpot-guide';
      await page.locator(selector).evaluate(el=>scrollBy(0,el.getBoundingClientRect().top-126));
      await expectTip(name);
    }
    await page.evaluate(()=>{room.showModal();room.dataset.space='garage';pokerClubHint('garage',room);room.dataset.space='hall'});
    await page.waitForTimeout(380);
    assert.equal(await tip.count(),0);
    for(const id of ['garage','living','billiards','wardrobe','wins']){
      await page.evaluate(name=>pokerClubHint(name,room),id);
      await expectTip(id);
    }
    await page.evaluate(()=>pokerClubHint('cars',room));
    await page.waitForTimeout(400);
    assert.equal(await tip.count(),0);
    assert.deepEqual(errors,[]);
  } finally {await browser.close()}
})();
