'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch();try{
 const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('https://tour-hall.test/**',r=>{const u=new URL(r.request().url());if(u.pathname==='/api/nards-tournaments')return r.fulfill({json:{ok:true,isAdmin:false,serverNow:Date.now(),tournaments:[]}});if(u.pathname.startsWith('/api/'))return r.fulfill({json:{ok:true}});const f=path.join(process.cwd(),u.pathname);return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body></body>'});});
 await p.goto('https://tour-hall.test/fixture');for(const css of ['styles-base.css','styles-player-hall.css','styles-player-lounge.css'])await p.addStyleTag({url:'https://tour-hall.test/'+css});for(const js of ['app-garage-catalog.js','app-billiards-tables.js','app-billiards-cues.js','app-player-hall-equipment.js'])await p.addScriptTag({url:'https://tour-hall.test/'+js});
 await p.evaluate(()=>{window.__pokerTelegramAuth={status:'verified',id:'123456789'};window.pokerEnsureLazyDomains=async()=>{};window.pokerSocialRequest=async(resource)=>resource==='board-games'?{ok:true,equipment:{},ranking:[],self:{}}:{hall:{accountId:'room-owner',name:'Игрок',nick:'Игрок',self:true,billiardsAccess:true,livingAccess:true,adminGameAccess:false,featured:[],items:[],themes:[],goals:[],achievementProgress:[],wins:3,theme:'walnut',garage:{stats:{level:80},loadout:{...PokerGarage.defaults}},levelProgress:{xp:100,target:200}}};});
 await p.addScriptTag({url:'https://tour-hall.test/app-player-hall.js'});await p.evaluate(()=>pokerOpenVillaGameRoom('nards'));await p.waitForSelector('.player-hall__room[data-space=living]');
 const cube=p.locator('.living-tournament-dice');

 await cube.waitFor({state:'visible'});
 for(const width of [320,390,490,768]){
  await p.setViewportSize({width,height:844});
  const box=await cube.boundingBox(), board=await p.locator('.living-game-case--backgammon').boundingBox();
  assert.ok(box.x>=0&&box.x+box.width<=width&&box.width>=44,'the trophy fits the mobile room');
  assert.ok(board.x+board.width<box.x,'the backgammon case leaves space for the trophy');
  const frame=await p.locator('.living-table-artframe').boundingBox();
  for(const [x,y,selector] of [[.31,.56,'[data-living-menu=chess]'],[.49,.58,'[data-living-menu=nards]'],[.75,.58,'[data-living-menu=nards]'],[.84,.55,'[data-nards-tournaments]']]){
   const hit=await p.evaluate(([x,y,selector])=>!!document.elementFromPoint(x,y)?.closest(selector),[frame.x+x*frame.width,frame.y+y*frame.height,selector]);
   assert.ok(hit,selector+' at '+width);
  }
  assert.equal(await p.locator('.living-table-artframe .living-case-art:visible,.living-table-artframe .living-chess-case-art:visible').count(),0);
  await p.locator('[data-living-menu=chess]').click();
  await p.locator('.living-board-focus[data-game=chess]').waitFor();
  await p.locator('[data-living-focus-close]').click();
  await p.locator('.living-board-focus').waitFor({state:'detached'});
 }

 fs.mkdirSync('output/nards-tournaments',{recursive:true});await p.screenshot({path:'output/nards-tournaments/living-room-dice.png'});
 await cube.click();await p.frameLocator('.board-games-shell iframe').locator('#tourList').waitFor();assert.equal(await p.frameLocator('.board-games-shell iframe').locator('#tourCreate').isVisible(),false);
 await p.frameLocator('.board-games-shell iframe').locator('#closeTournament').click();await p.waitForFunction(()=>!document.querySelector('.board-games-shell'));assert.equal(await p.locator('.player-hall-dialog').evaluate(d=>d.open),true);
 await p.locator('[data-living-menu=nards]').click();await p.locator('.living-focus-tournament-dice').waitFor();await p.locator('.living-focus-tournament-dice').click();await p.frameLocator('.board-games-shell iframe').locator('#tourList').waitFor();
 assert.deepEqual(errors,[]);console.log('PASS visible dice beside nards, non-admin tournament list, closing back to room, entry beside open board');
 }finally{await b.close();}})().catch(e=>{console.error(e);process.exit(1)});
