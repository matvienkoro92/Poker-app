'use strict';
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
(async()=>{
 const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:320,height:568},isMobile:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('http://villa.test/**',route=>{
   const pathname=new URL(route.request().url()).pathname;
   if(pathname==='/')return route.fulfill({contentType:'text/html',body:'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/styles-player-hall.css"><link rel="stylesheet" href="/styles-player-lounge.css"><style>body{margin:0;background:#10171d;font-family:Arial}</style>'});
   const file=path.join(root,pathname);if(!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.fulfill({status:404,body:''});
   const type={'.js':'application/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml'}[path.extname(file)]||'application/octet-stream';
   return route.fulfill({contentType:type,body:fs.readFileSync(file)});
  });
  await page.goto('http://villa.test/');
  for(let f of ['club-social','bicycle-catalog','scooter-catalog','garage-catalog'])await page.addScriptTag({url:'/app-'+f+'.js'});
  await page.evaluate(()=>{
   window.__pokerTelegramAuth={status:'verified',adminAccess:false};
   window.testAccount='ID100001';
   window.pokerSocialRequest=async(name,body)=>{
    if(body.action==='level-road')return window.levelData;
    if(body.action==='start-room')return {room:'hall'};
    if(body.action==='villa-feedback')return {feedback:{visitors:[]}};
    if(body.action==='save'){
      if(!window.attempt++)throw Error('Нет сети');
      if(body.garageScope!=='character')throw Error('Неверный раздел');
      window.look=body.garage;
    }
    const self=true;
    return {hall:{self,linked:true,accountId:body.targetId||window.testAccount,name:'Игрок',wins:0,items:[],featured:[],theme:'walnut',goal:'wins',themes:[],goals:[],achievementProgress:[],levelProgress:{level:37,xp:0,target:3000},character:'monkey',selectedTransport:window.testTransport||'bicycle',adminGameAccess:false,billiardsAccess:true,livingAccess:true,garage:{stats:{level:37},loadout:{...window.PokerGarage.defaults,...(self?window.look:{suit:"cableKnit"})}},lounge:{available:false,friends:[],seats:[]}}};
   };
  });
  await page.addScriptTag({url:'/app-player-hall.js'});
for(let f of ['garage-showcase','garage-technical-menu'])await page.addStyleTag({url:'/styles-'+f+'.css'})
for(let f of ['weekly-motors','garage-showcase','garage-workshop','garage-radio','player-lounge','hall-table','bicycle-workshop'])await page.addScriptTag({url:'/app-'+f+'.js'})
page.setDefaultTimeout(12000)
const p=page,click=s=>p.locator(s).first().click();
const shot=async name=>{
 if(process.env.VILLA_SHOTS)await p.screenshot({path:path.join(process.env.VILLA_SHOTS,name+'.png')});
};
const levelData={inventory:require('../lib/villa-level-inventory')(100),bands:require('../lib/chat-profile-status').POKER_PROFILE_LEVEL_BANDS}
await p.evaluate(({levelData})=>{window.levelData=levelData;for(const k of ['key','hall-hint'])localStorage.setItem('twoaces:villa:'+k+':v1:'+window.testAccount,'1');return pokerOpenPlayerHall()},{levelData})
await click('[data-road]')
assert.ok(await p.locator('.road-scene.fishing').count());
assert.match(await p.locator('.road-scene').innerText(),/45\s000 XP/);
await p.locator('[data-art="38"] canvas').waitFor();
assert.equal(await p.locator('.reward-road [data-level]').count(),100);
await shot('track')
await click('.road-scene');
await p.locator('[data-level="40"][open] section').waitFor();
await click('[data-jump="100"]')
await p.locator('[data-art="100"] canvas').first().waitFor();
await shot('top')
await p.evaluate(()=>document.querySelectorAll('.reward-road [data-level]').forEach(d=>d.open=true))
const specials=p.locator('.reward-road button[data-reward]').filter({hasText:/Открыть|Условия/})
await p.waitForFunction(()=>document.querySelectorAll('.reward-road [data-level] section').length===100)
assert.equal(await specials.count(),16)
await specials.filter({hasText:'Именной ошейник'}).first().evaluate(b=>b.click())
assert.match(await p.locator('.villa-sheet:not(.reward-road) main').innerText(),/Осталось/)
await p.keyboard.press('Escape')
await specials.filter({hasText:'Рыжий котёнок'}).first().evaluate(b=>b.click())
await p.locator('.study-selector[open] [data-mode=pet]').waitFor()
await p.keyboard.press('Escape')
await p.locator('.reward-road').waitFor({state:'hidden'});
await p.evaluate(async()=>{
 window.attempt=0;
 const {hall}=await pokerSocialRequest('player-hall',{action:'get'});
 hall.garage.stats.level=100;
 hall.garage.catalog=PokerGarage.catalog({level:100});
 hall.linked=true;
 hall.collections={levelInventory:window.levelData.inventory,milestones:[],counts:Array(8).fill(0),wins:0,seen:{milestones:[],months:[],counts:Array(8).fill(0),wins:0,level:99}};
 window.pokerPresentNewPrizes(hall)
})
await p.locator('.gift-art img').waitFor()
await p.locator('.gift-art img').evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)));
assert.equal(await p.locator('.gift-grid>div').count(),7);
await shot('gift')
await click('.gift-wear')
await p.getByText('Нет сети',{exact:true}).waitFor()
await click('.gift-wear')
await p.getByText('Образ сохранён',{exact:true}).waitFor()
assert.equal(await p.evaluate(()=>window.look.suit),'club_acesLegend')
assert.equal(await p.evaluate(()=>window.look.hat),'final_acesLegend_hat')
assert.equal(await p.evaluate(()=>window.look.atelier),undefined)
assert.ok(await p.evaluate(()=>performance.getEntriesByType('resource').some(r=>r.name.endsWith('/atelier/0-0-5.webp'))))
assert.ok(await p.evaluate(async()=>{
 const G=window.PokerGarage;
 const garage={stats:{level:100},loadout:window.look};
 const current=await pokerPrepareHallCharacter(garage);
 const oldSave={...G.defaults,suit:'club_acesLegend',pants:'charcoalBusinessPants',shoes:'blackOxford'};
 const restored=await pokerPrepareHallCharacter({...garage,loadout:oldSave});
 return current===restored&&current===document.querySelector('.gift-art img').src;
}),'The reward, saved look and pre-Salon save must share the fitted portrait');
assert.equal(await p.locator('.gift-dialog header span').count(),0);
const requested=await p.evaluate(()=>performance.getEntriesByType('resource').map(e=>e.name.split('/gift-scenes/')[1]).filter(x=>x&&!x.startsWith('villa-')&&x!=='frame.webp'));
assert.deepEqual([...new Set(requested)],['acesLegend.webp']);
assert.ok(await p.locator('.gift-dialog figure').evaluate(el=>getComputedStyle(el).backgroundImage.includes('acesLegend.webp')));
await click('.gift-action:last-child')
await p.locator('.gift-dialog').waitFor({state:'detached'})
const themes=await p.evaluate(()=>Object.fromEntries([
 ...PokerGarage.themedOutfits.filter(o=>!o.hidden).map(o=>[o.level,o.id]),
 ...PokerGarage.roadLooks.map(o=>[o.level,'look-'+o.level])
]));
for(const level of new Set([2,3,7,12,37,39,99,...Object.keys(themes).map(Number).filter(n=>n<100)])){
 await p.evaluate(async level=>{
   const {hall}=await pokerSocialRequest('player-hall',{action:'get'});
   hall.garage.stats.level=level;
   hall.garage.catalog=PokerGarage.catalog({level});
   hall.accountId='test-level-'+level;
   hall.linked=true;
   hall.collections={levelInventory:window.levelData.inventory,milestones:[],counts:Array(8).fill(0),wins:0,seen:{milestones:[],months:[],counts:Array(8).fill(0),wins:0,level:level-1}};
   window.pokerPresentNewPrizes(hall)
 },level)
 await p.locator('.gift-dialog[open] .gift-art :is(img,canvas)').waitFor();
 assert.equal(await p.locator('.gift-dialog[open] h2').innerText(),'Уровень '+level);
 assert.ok(await p.locator('.gift-dialog[open] .gift-grid>div').count());
 const scene=(themes[level]||'terrace')+'.webp';
 const background=await p.locator('.gift-dialog[open] figure').evaluate(el=>getComputedStyle(el).backgroundImage);
 assert.ok(background.includes('/gift-scenes/'+scene),background);
 assert.ok(fs.existsSync(path.join(root,'assets/gift-scenes',scene)));
 if(level===40)await p.locator('.gift-grid img[src$="villa-40.webp"]').evaluate(img=>img.decode());
 if(level===37)assert.equal(await p.locator('.gift-wear').count(),0);
 if(level===40||level===99)assert.equal(await p.locator('.gift-wear').count(),1);
 if(process.env.VILLA_SHOTS){await p.waitForTimeout(1000);await shot('level-'+level)}
 await click('.gift-dialog[open] header button')
 await p.locator('.gift-dialog').waitFor({state:'detached'})
}
assert.deepEqual(errors,[])
console.log('PASS',await p.evaluate(()=>window.look.suit))
}finally{await browser.close()}})()
