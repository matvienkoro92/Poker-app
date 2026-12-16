'use strict';
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch();try{for(const width of [320,390,440,1280]){
 const page=await browser.newPage({viewport:{width,height:width===320?568:844}});await page.route('http://play-card.test/**',r=>{const f=path.join(process.cwd(),new URL(r.request().url()).pathname);return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8"><body></body>'});});await page.goto('http://play-card.test/fixture');await page.setContent('<meta charset="utf-8"><style>body{margin:0;background:#05251c}</style>'+fs.readFileSync('html-fragments/download.html','utf8'));await page.addStyleTag({url:'http://play-card.test/styles-play-card.css'});
 await page.evaluate(()=>{document.getElementById('tournamentDayBuyin').textContent='300 ₽';document.getElementById('tournamentDayGuarantee').textContent='100 000 ₽';window.previewActions=[];document.addEventListener('click',e=>{const b=e.target.closest('button');if(b)previewActions.push(b.hasAttribute('data-play-next')?'poker21':b.dataset.eveningVillaGame);});});

 await page.addStyleTag({url:'/styles-club-welcome.css'});
 await page.addStyleTag({content:'.play-flow__panel--poker21{display:none} body{font-family:system-ui;color:#fff}'});
 await page.evaluate(()=>{
   document.body.dataset.view='download';
   document.querySelector('.play-card__art').src='./assets/play-card/evening-'+new Date().getDay()+'.webp';
   document.querySelector('.view').classList.add('view--active');
   window.__pokerTelegramAuth={status:'verified',user:{memberId:'test'}};
 });
 await page.addScriptTag({url:'/app-club-hints.js'});
 const ready=()=>page.evaluate(()=>document.dispatchEvent(new CustomEvent('poker:first-play-frame')));
 await ready();
 const tip=page.locator('[data-hint="play"]');
 await tip.waitFor({timeout:2500});
 await page.waitForTimeout(550);
 const box=await tip.boundingBox(),rim=await page.locator('.club-focus > i').boundingBox();
 assert.ok(box.y+box.height<=page.viewportSize().height && (box.y>=rim.y+rim.height || box.y+box.height<=rim.y),JSON.stringify({box,rim}));
 if(width===390)await page.screenshot({path:'tmp/play-hint.png'});
 assert.equal(await tip.locator('button').innerText(),'×');
 await tip.locator('button').click();
 await ready();await page.waitForTimeout(600);
 assert.equal(await tip.count(),0);
 await page.close();
 }}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
