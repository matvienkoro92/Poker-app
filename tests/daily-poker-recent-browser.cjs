'use strict';
const {chromium,webkit}=require('playwright'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{for(const engine of [chromium,webkit]){const browser=await engine.launch();try{
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];let tries=0,releaseTop;
 page.setDefaultTimeout(10000);
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('http://daily-spins.test/**',async route=>{
  const url=new URL(route.request().url());
  if(url.pathname.includes('/api/promo/daily-poker/')){
   if(url.searchParams.has('leaderboard')){
     await new Promise(resolve=>{releaseTop=resolve});
     return route.fulfill({json:{ok:true,totalPrizeRubles:900200,totalSpins:32141,totalUniquePlayers:645,winners:[{displayName:"Лидер",totalPrizeAmount:10000}]}});
   }
   if(url.searchParams.has('recent')){
     if(!tries++)return route.abort();
     return route.fulfill({json:{ok:true,recent:Array.from({length:5},(_,i)=>({displayName:"Игрок "+i,wonAt:"2026-12-18T12:15:00Z",handName:"Стрит",prize:"+50 бонусов"}))}});
   }
   return route.fulfill({json:{ok:true,canPlay:true,attemptsLeft:4,bonusBalance:0,serverTime:new Date().toISOString()}});
  }
  if(url.pathname==='/fixture')return route.fulfill({contentType:'text/html',body:'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><div id="app" class="app" style="width:100%">'+fs.readFileSync('html-fragments/daily-poker.html','utf8').replace('class="view"','class="view view--active"')+'</div>'});
  const file=path.join(process.cwd(),url.pathname);return fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.fulfill({status:404});
 });
 await page.goto('http://daily-spins.test/fixture');
 for(const css of ['styles.css','styles-daily-poker.css'])await page.addStyleTag({url:'http://daily-spins.test/'+css});
 await page.evaluate(()=>{window.getApiBase=()=>location.origin;window.pokerApiHasCredential=()=>true;window.testIdentity=123;window.getPokerResolvedTelegramUser=()=>({id:testIdentity});window.POKER_NET_ERR='Ошибка сети';});
 await page.addScriptTag({path:'app-daily-poker.js'});await page.evaluate(()=>initDailyPoker());
 await page.locator('[data-win-retry]').click();
 await page.locator('.daily-poker-winner').first().waitFor();
 assert.equal(await page.locator('.daily-poker-winner').count(),3);

 await page.locator('[data-daily-poker-winners-toggle]').click();
 assert.equal(await page.locator('.daily-poker-winner').count(),5);
 await page.locator('[data-win-mode=top]').click();
 assert.match(await page.locator('#dailyPokerWinnersList').innerText(),/Загружаем/);
 releaseTop();
 await page.getByText('Лидер',{exact:true}).waitFor();
 assert.match(await page.locator('#dailyPokerWinnersList').innerText(),/Лидер/);
 assert.deepEqual(errors,[]); console.log(engine.name(),'PASS');
}finally{await browser.close()}}})()
