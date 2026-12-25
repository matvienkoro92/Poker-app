'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch();
 try {
  const page=await browser.newPage({viewport:{width:390,height:790}});
  let lookups=0;
  const assets=[];
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',async r=>{
    const url=new URL(r.request().url());
    if(url.pathname==='/')return r.fulfill({contentType:'text/html',body:'<main id="homeFriendNewsList"></main>'});
    if(['/assets/player-hall/wardrobe/vehicles/kart-podium.webp','/villa-collections/previews/0-0.webp','/villa-collections/fleet-1-10.webp','/villa-collections/fleet-2-12.webp'].includes(url.pathname)){
      assets.push(url.pathname);
      return r.fulfill({path:'.'+url.pathname});
    }
    if(url.pathname==='/api/users'){
      lookups++;
      await new Promise(resolve=>setTimeout(resolve,240));
      return r.fulfill({json:{ok:true,userId:'ID7'}});
    }
    return r.abort();
  });
  await page.goto('http://news.test/');
  await page.addStyleTag({path:'styles-garage-showcase.css'});
  await page.addStyleTag({path:'styles-home-news-modal.css'});
  await page.evaluate(()=>{
    window.__pokerTelegramAuth={status:'verified'};
    window.calls=[];
    window.PokerGarage={canAccessHall:()=>true,adminTransport:()=>false,characterFields:[],defaults:{}};
    window.pokerSocialRequest=async (_,body)=>{
      calls.push(body.targetId);
      return {showcase:{accountId:body.targetId,garage:{loadout:{}},selectedTransport:'kart'}};
    };
  });
  await page.addScriptTag({path:'app-garage-showcase.js'});
  await page.evaluate(()=>{
    window.attempts=0;
    window.pokerGaragePreviewCache={read:async()=>document.createElement('canvas')};
    window.pokerPaintSavedGarageVehicle=c=>{
      if(!attempts++)c.dispatchEvent(new Event('news-vehicle-error'));
      else c.dataset.ready='1';
    };
    window.render=()=>{
      homeFriendNewsList.innerHTML=['','', 'ID8'].map((id,i)=>'<div data-day-rank="'+(i+1)+'" style="height:140px"><div class="home-friend-news-modal__icon home-friend-news-modal__icon--showcase" style="width:160px;height:135px">'+pokerGarageNewsShowcaseHtml({},id,{inline:true,nick:id||'Player'})+'<img class="home-news-stock-character"></div></div>').join('');
      pokerHydrateGarageNews(homeFriendNewsList);
    };
    render();
  });
  const ready=()=>page.waitForFunction(()=>document.querySelectorAll('.garage-showcase--character-ready').length===3 && document.querySelectorAll('[data-ready]').length===3,null,{timeout:5000});
  await ready();
  assert.equal(lookups,1);
  assert.deepEqual(await page.evaluate(()=>calls),['ID8','ID7']);
  assert.equal(await page.evaluate(()=>attempts),4);
  await page.evaluate(()=>render());
  await ready();
  assert.equal(lookups,1);
  assert.equal(await page.evaluate(()=>calls.length),2);
  await page.evaluate(()=>dispatchEvent(new Event('poker-auth-changed')));
  await ready();
  assert.equal(await page.evaluate(()=>calls.length),4);
  await page.evaluate(()=>{
    PokerGarage.defaults={chassis:'classic',number:'А217КМ',paint:'classic',badges:[]};
    const variants=[{}, {villaKit:{vehicle:0}}, {villaKit:{vehicle:1,paint:1}}, {villaKit:{vehicle:2,edition:2}}, {number:'А777АА'}];
    window.pokerSocialRequest=async (_,body)=>({showcase:{accountId:body.targetId,garage:{loadout:{...PokerGarage.defaults,...variants[+body.targetId.slice(2)]}},selectedTransport:'kart'}});
    window.full=[];
    window.pokerPaintSavedGarageVehicle=(c,look)=>{full.push(look.number);c.dataset.vehicleRenderer='3d'};
    homeFriendNewsList.innerHTML=variants.map((_,i)=>'<div data-day-rank="'+(i+1)+'" style="height:140px"><div style="width:160px;height:135px">'+pokerGarageNewsShowcaseHtml({},'ID'+i,{inline:true})+'</div></div>').join('');
    pokerHydrateGarageNews(homeFriendNewsList);
  });
  await page.waitForFunction(()=>document.querySelectorAll('[data-vehicle-renderer]').length===5,null,{timeout:5000});
  assert.deepEqual(await page.evaluate(()=>full),['А777АА']);
  assert.equal(assets.length,4);
  assert.equal(await page.locator('[data-news-vehicle="ready"][data-vehicle-renderer="preview"]').count(),4);
  assert.deepEqual(errors,[]);
  console.log('OK: delayed identities, duplicate players, retry, reopen, auth refresh');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
