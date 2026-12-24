'use strict';
const {chromium,webkit}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
(async()=>{fs.mkdirSync('output/villa-art-ready',{recursive:true});for(const engine of [chromium,webkit]){const b=await engine.launch();try{for(const mode of ['slow','missing','study','retry-study','icons']){const p=await b.newPage({viewport:{width:440,height:956}});let release,studyOffline=true;const gate=new Promise(r=>{release=r;});let fail=mode==='missing',requests=0,avifRequests=0;const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('http://villa-art.test/**',async r=>{const u=new URL(r.request().url());if(u.pathname.endsWith('awards-study-lite.webp')){
   if(mode==='study')await gate;
   if(mode==='retry-study'&&studyOffline){return r.fulfill({status:503});}
 }
 if(mode==='icons'&&u.pathname.endsWith('study-awards.svg'))await gate;
 if(u.pathname.endsWith('.avif')){avifRequests++;return r.abort();}if(u.pathname.endsWith('friends-hall-garage-panorama-v5-hd.webp')){requests++;if(mode==='slow')await gate;if(fail)return r.fulfill({status:503});}const f=path.join(process.cwd(),u.pathname);return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({contentType:'text/html',body:'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body></body>'});});
 await p.goto('http://villa-art.test/');for(const css of ['styles.css','styles-player-hall.css','styles-player-lounge.css'])await p.addStyleTag({url:'http://villa-art.test/'+css});await p.addScriptTag({path:'app-garage-catalog.js'});
 await p.evaluate(()=>{document.documentElement.classList.add('app--telegram-miniapp');document.documentElement.style.setProperty('--tg-ui-top-clearance','112px');document.documentElement.style.setProperty('--tg-safe-area-inset-bottom','34px');window.__pokerTelegramAuth={status:'verified'};window.pokerEnsureLazyDomains=()=>Promise.resolve();window.pokerSocialRequest=async()=>({hall:{accountId:'me',self:true,name:'Игрок',wins:0,items:[],featured:[],themes:[],goals:[],theme:'walnut',achievementProgress:[],garage:{stats:{level:77},loadout:{...PokerGarage.defaults}},lounge:{available:false,seats:[],friends:[]}}});});
 if(mode==='study')await p.evaluate(()=>{
  const encode=HTMLCanvasElement.prototype.toBlob;
  const gate=new Promise(resolve=>{window.allowCharacterPNG=resolve});
  HTMLCanvasElement.prototype.toBlob=function(...args){
   if(this.width===1024&&this.height>=1536)gate.then(()=>encode.apply(this,args));
   else encode.apply(this,args);
  };
 });
 for(const file of ['app-villa-entry.js','app-garage-workshop.js','app-player-hall.js'])await p.addScriptTag({path:file});await p.evaluate(()=>{void pokerOpenPlayerHall();});
 if(mode==='slow'){await p.waitForTimeout(150);assert.ok(requests>0);assert.equal(await p.locator('.player-hall__room').count(),0,'room shown before background ready');assert.ok(await p.locator('.villa-loading').isVisible());release();}else if(mode==='missing'){await p.locator('[data-hall-retry]').waitFor();assert.equal(await p.locator('.player-hall__room').count(),0,'broken room shown after failed background');fail=false;await p.locator('[data-hall-retry]').click();}
 const cover=p.locator('.villa-scene-wait');
 p.setDefaultTimeout(7500);
 if(mode==='study'||mode==='icons'){
   await cover.waitFor();
   await p.waitForTimeout(300);
   assert.ok(await cover.isVisible());
   assert.ok(await p.locator('.player-hall__room').evaluate(e=>e.inert));
   release();
 }
 if(mode==='retry-study'){
   const retry=cover.getByText('Попробовать ещё раз');
   await retry.waitFor();
   studyOffline=false;
   await retry.click();
 }
 await p.waitForSelector('.player-hall__room[data-ready-space=hall]:not([inert])');
 assert.equal(await cover.count(),0);
 if(mode==='study'){
  const frame=p.locator('canvas.player-hall__character');
  assert.ok(await frame.isVisible());
  assert.ok(await frame.evaluate(c=>c.width===1024&&c.height>=1536&&c.getContext('2d').getImageData(512,700,1,1).data[3]>0));
  await p.evaluate(()=>allowCharacterPNG());
  await frame.waitFor({state:'detached'});
 }
 await p.locator('.player-hall__room').waitFor();await p.waitForFunction(()=>{const c=document.querySelector('.player-hall__character');return c&&c.naturalWidth>0&&getComputedStyle(c).opacity==='1';});assert.equal(avifRequests,0);const bg=await p.locator('.player-hall__spaces').evaluate(e=>getComputedStyle(e,'::before').backgroundImage);assert.match(bg,/\.webp/);assert.doesNotMatch(bg,/avif|image-set/);assert.match(await p.locator('.player-hall__character').getAttribute('src'),/^data:image/);assert.deepEqual(errors,[]);await p.screenshot({path:`output/villa-art-ready/${engine.name()}-${mode}.png`});console.log(engine.name()+' '+mode+': PASS ready WebP background, ready character, retry, no AVIF dependency');await p.close();}}finally{await b.close();}}})().catch(e=>{console.error(e);process.exitCode=1});
