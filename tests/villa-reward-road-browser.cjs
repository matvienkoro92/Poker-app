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
    return {hall:{self,accountId:body.targetId||window.testAccount,name:'Игрок',wins:0,items:[],featured:[],theme:'walnut',goal:'wins',themes:[],goals:[],achievementProgress:[],levelProgress:{level:37,xp:0,target:3000},character:'monkey',selectedTransport:window.testTransport||'bicycle',adminGameAccess:false,billiardsAccess:true,livingAccess:true,garage:{stats:{level:37},loadout:{...window.PokerGarage.defaults,...(self?window.look:{suit:"cableKnit"})}},lounge:{available:false,friends:[],seats:[]}}};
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
await p.locator('[data-art="1"] img').waitFor();
assert.equal(await p.locator('.reward-road [data-level]').count(),100);
await shot('track')
await click('[data-jump="100"]')
await p.locator('[data-art="100"] canvas').first().waitFor();
await shot('top')
await p.keyboard.press('Escape')
await p.locator('.reward-road').waitFor({state:'hidden'});
await p.evaluate(async()=>{
 window.attempt=0;
 const {hall}=await pokerSocialRequest('player-hall',{action:'get'});
 hall.garage.stats.level=100;
 hall.garage.catalog=PokerGarage.catalog({level:100});
 hall.linked=true;
 hall.collections={milestones:[],counts:Array(8).fill(0),wins:0,seen:{milestones:[],months:[],counts:Array(8).fill(0),wins:0,level:99}};
 window.pokerPresentNewPrizes(hall)
})
await p.locator('.gift-art img').waitFor()
await p.locator('.gift-art img').evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)));
await shot('gift')
await click('.gift-wear')
await p.getByText('Нет сети',{exact:true}).waitFor()
await click('.gift-wear')
await p.getByText('Образ сохранён',{exact:true}).waitFor()
assert.equal(await p.evaluate(()=>window.look.suit),'club_acesLegend')
assert.deepEqual(errors,[])
console.log('PASS',await p.evaluate(()=>window.look.suit))
}finally{await browser.close()}})()
