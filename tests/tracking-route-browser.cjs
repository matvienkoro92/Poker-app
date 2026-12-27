'use strict';
// No third-party traffic: Chrome requests are fulfilled from this fixture.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {directSlug}=require('../app-link-routes');
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844}});
    const errors=[],hits=[],events=[],analytics=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',async route=>{
      const req=route.request();
      if(req.isNavigationRequest())return route.fulfill({contentType:'text/html',body:`<body data-view="home">
          <section class="hf">Hands</section><div id="homeFriendNewsModal" hidden class="home-friend-news-modal--club">Wins</div>
          <dialog class="player-hall-dialog"><div data-space="hall" class="player-hall__room">Villa</div></dialog>
          <div class="tournament-bet-modal" hidden>Bet</div><div id="clubGuestbook" hidden>Reviews</div></body>`});
      if(req.method()!=='POST')return route.abort();
      const body=req.postDataJSON();
      if(req.url().endsWith('/tracking-link-hit')){
        hits.push(body);
        return route.fulfill({json:{ok:true,recorded:true,link:{params:{target_startapp:'hands'}}}});
      }
      if(req.url().endsWith('/tracking-link-event'))events.push(body);
      if(req.url().endsWith('/analytics'))analytics.push(body);
      return route.fulfill({json:{ok:true,recorded:true}});
    });
    await page.goto('https://club.test/?startapp=hand_round7_0123456789abcdef0123456789abcdef');
    await page.evaluate(()=>{
      window.landings=[];
      window.__pokerApplyStartAppDeepLink=route=>landings.push(route);
      window.getApiBase=()=>location.origin;
      window.getVisitorId=()=>window.signed?'ID123456':'w_guest_123456';
      window.getInstallationId=()=>'ins_stable123456';
      window.pokerApiAuthJsonBody=body=>window.signed?{...body,pwaSession:'fixture'}:body;
      window.pokerGuestOrAuthedPostBody=window.pokerApiAuthJsonBody;
    });
    for(const path of ['app-link-routes.js','app-api-tracking.js','app-analytics.js'])await page.addScriptTag({path:(process.env.TRACKING_ROOT||'.')+'/'+path});
    await page.evaluate(()=>updateVisitorCounter());
    await page.addScriptTag({path:(process.env.TRACKING_ROOT||'.')+'/app-section-views.js'});
    await page.waitForTimeout(800);
    assert.deepEqual(events.map(e=>e.action),['view:hands']);
    assert.equal(hits[0].ref,'ref_'+directSlug('hands'));
    assert.equal(hits[0].direct,true);
    assert.deepEqual(await page.evaluate(()=>landings),[]);
    assert(!JSON.stringify([hits,events,analytics]).includes('round7'));
    await page.evaluate(()=>{
      window.signed=true;
      window.dispatchEvent(new CustomEvent('poker-telegram-auth',{detail:{verified:true}}));
      document.querySelector('.hf').hidden=true;
      document.querySelector('#homeFriendNewsModal').hidden=false;
    });
    await page.waitForTimeout(180);
    assert.equal(hits.length,2);
    assert.equal(hits[1].pwaSession,'fixture');
    assert.equal(hits[0].visit_id,hits[1].visit_id);
    for(const expr of [
      "document.getElementById('homeFriendNewsModal').hidden=true;document.querySelector('dialog').showModal()",
      "document.querySelector('[data-space]').dataset.space='garage'",
      "document.querySelector('dialog').close();document.querySelector('.tournament-bet-modal').hidden=false",
      "document.querySelector('.tournament-bet-modal').hidden=true;document.querySelector('#clubGuestbook').hidden=false",
      "document.querySelector('#clubGuestbook').hidden=true;document.body.dataset.view='schedule';pokerRecordSectionViewOpen('schedule')"
    ]){
      await page.evaluate(expr);
      await page.waitForTimeout(120);
    }
    const names=['hands','club-news','villa','garage','tournament-bet','club-guestbook','schedule'];
    assert.deepEqual(events.map(e=>e.action),names.map(n=>'view:'+n));
    assert.deepEqual(analytics.filter(e=>e.type==='section_opened').map(e=>e.section),names);
    assert(events.every(e=>e.visit_id===hits[0].visit_id));
    assert.deepEqual(errors,[]);
    console.log('OK: direct hand → sign in → wins → villa → garage → bet → guestbook → schedule');
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
