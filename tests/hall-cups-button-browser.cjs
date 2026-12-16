'use strict';
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const root=path.resolve(__dirname,'..');
(async()=>{
 const browser=await (process.env.VILLA_WEBKIT ? webkit : chromium).launch();
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('http://villa.test/**',route=>{
   const pathname=new URL(route.request().url()).pathname;
   if(pathname==='/')return route.fulfill({contentType:'text/html',body:'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/styles-player-hall.css"><link rel="stylesheet" href="/styles-player-lounge.css"><style>body{margin:0;background:#10171d;font-family:Arial}</style>'});
   const file=path.join(root,pathname);if(!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.fulfill({status:404,body:''});
   const type={'.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'}[path.extname(file)]||'application/octet-stream';
   return route.fulfill({contentType:type,body:fs.readFileSync(file)});
  });
  await page.goto('http://villa.test/');
  await page.addScriptTag({url:'/app-garage-catalog.js'});
  await page.evaluate(()=>{
   window.__pokerTelegramAuth={status:'verified'};
   window.testAccount='ID100001';window.testRooms={};window.testFailSave=false;
   window.pokerSocialRequest=async(name,body)=>{
    if(body.action==='start-room'){
     if(body.room!==undefined){if(window.testFailSave)throw Error('Offline');window.testRooms[window.testAccount]=body.room;}
     return {ok:true,room:window.testRooms[window.testAccount]||'hall'};
    }
    const self=!body.targetId||body.targetId===window.testAccount;
    return {hall:{self,accountId:body.targetId||window.testAccount,name:'Игрок',wins:0,items:window.testCups,featured:window.testCups.slice(0,5).map(i=>i.id),theme:'walnut',goal:'wins',themes:[],goals:[],achievementProgress:[],levelProgress:{level:10,xp:0,target:3000},character:'monkey',selectedTransport:'kart',billiardsAccess:true,livingAccess:true,garage:{stats:{level:10},loadout:{...window.PokerGarage.defaults}},lounge:{available:false,friends:[],seats:[]}}};
   };
  });
  await page.evaluate(items=>window.testCups=items,require('../lib/home-cups').cups({accountId:'ID100001',nick:'ПокерМанки',bound:true},require('../lib/player-hall-tournament-results.json')));
  await page.addScriptTag({url:'/app-hall-trophies.js'});
  await page.addStyleTag({url:'/styles-club-welcome.css'});
  await page.addScriptTag({url:'/app-club-hints.js'});
  await page.evaluate(()=>window.__pokerTelegramAuth.user={memberId:window.testAccount});
  await page.addScriptTag({url:'/app-player-hall.js'});
  // A hidden welcome card must never leave the villa behind a click shield.
  const hide=await page.addStyleTag({content:'.villa-key-intro{display:none!important}'});
  await page.evaluate(()=>pokerOpenPlayerHall());
  await page.waitForSelector('.player-hall__room');
  await page.waitForFunction(()=>!document.querySelector('.villa-key-layer'));
  await page.locator('.player-hall__space-arrow--right').first().click({trial:true,timeout:2500});
  await hide.evaluate(el=>el.remove());
  await page.evaluate(()=>pokerOpenPlayerHall());
  const intro=page.locator('.villa-key-intro[open]');
  await intro.waitFor({timeout:5000});
  assert.equal(await page.locator('dialog:modal').count(),1);
  await page.locator('.villa-key-intro.has-banner').waitFor();
  await page.locator('.villa-key-layer').click({position:{x:2,y:2}});
  assert.equal(await intro.count(),0);
  await page.evaluate(()=>pokerOpenPlayerHall());
  await page.locator('.villa-key-intro.has-banner').waitFor();
  assert.equal(await page.locator('.villa-hall-hint').count(),0);
  for(const [width,height] of [[320,568],[390,844]]){
   await page.setViewportSize({width,height});
   await page.waitForTimeout(180);
   assert.ok(await intro.evaluate(el=>el.scrollWidth<=el.clientWidth));
   await page.screenshot({path:'tmp/villa-key-'+width+'.png'});
  }
  await intro.getByText('Забрать ключ').click();
  const hint=page.locator('.villa-hall-hint');
  await hint.waitFor({timeout:2500});
  for(const [width,height] of [[320,568],[390,844]]){
   await page.setViewportSize({width,height});
   await page.waitForTimeout(520);
   const frames=await page.locator('.club-focus > i').evaluateAll(items=>items.map(i=>i.getBoundingClientRect().toJSON()));
   assert.equal(frames.length,2);
   const box=await hint.boundingBox();
   assert.ok(box.y>=0 && box.x>=0 && box.x+box.width<=width);
   for(const selector of ['.player-hall__lounge-arrow','.player-hall__space-arrow--right']){
    const arrow=await page.locator(selector).first().boundingBox();
    assert.ok(arrow && box.y+box.height<arrow.y);
    assert.ok(frames.some(f=>Math.abs(f.x-arrow.x+3)<1 && Math.abs(f.y-arrow.y+3)<1));
   }
   if(width===390)await page.screenshot({path:'tmp/villa-hint-preview.png'});
  }
  await hint.getByText('Понятно').click();
  assert.equal(await page.locator('.club-focus').count(),0);
  assert.equal(await hint.count(),0);
  await page.evaluate(()=>pokerOpenPlayerHall());
  assert.equal(await hint.count(),0);
  assert.equal(await intro.count(),0);
  for(const width of [320,390,1000]){
   await page.setViewportSize({width,height:844});
   const positions=await page.evaluate(()=>{const shelf=document.querySelector('.player-hall__display-shelf--museum');return {button:shelf.querySelector('.hall-cups-view-all').getBoundingClientRect().toJSON(),labels:[...shelf.querySelectorAll('.player-hall__slot-title')].slice(0,3).map(e=>e.getBoundingClientRect().toJSON())};});
   assert.ok(positions.button.top>Math.max(...positions.labels.map(r=>r.bottom)),'Button below captions');
   fs.mkdirSync('output/cups-button-below',{recursive:true});await page.screenshot({path:'output/cups-button-below/'+width+'.png'});
  }
  await page.setViewportSize({width:390,height:844});
  await page.click('.player-hall__space-arrow--right',{timeout:2500});
  const garage=page.locator('[data-hint="garage"]');
  await garage.waitFor({timeout:3000});
  await page.waitForTimeout(350);
  await page.screenshot({path:'tmp/villa-garage-hint.png'});
  await garage.getByText('Понятно').click({timeout:2000});
  assert.deepEqual(errors,[]);console.log('PASS button below captions at 320, 390, 1000px');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
