'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
(async()=>{const browser=await chromium.launch();try{
 const page=await browser.newPage({viewport:{width:390,height:700}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('http://rings.test/**',route=>{const url=new URL(route.request().url());if(url.pathname==='/')return route.fulfill({contentType:'text/html',body:'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#142020;color:#f6db93"><div class="home-friend-news-modal--club"><p>ПокерМанки</p><span class="home-news-honors-slot" data-club-honors-nick="ПокерМанки"></span><p>FrankL</p><span class="home-news-honors-slot" data-club-honors-nick="FrankL"></span><span class="home-news-honors-slot" data-club-honors-nick="Waaarr"></span><p>Без наград</p><span class="home-news-honors-slot" data-club-honors-nick="Новичок"></span></div>'});const file=path.join(root,url.pathname);return fs.existsSync(file)?route.fulfill({path:file}):route.fulfill({status:404});});
 await page.goto('http://rings.test/');for(const css of ['styles-home-news-modal.css','styles-club-honors.css'])await page.addStyleTag({url:'/'+css});const scripts=fs.readFileSync(path.join(root,'index.html'),'utf8').match(/<script [^>]+>/g)
   .filter(tag=>/data-poker-lazy-domain="[^"]*home-news-modal/.test(tag))
   .map(tag=>tag.match(/src="\.\/(app-rating-core|app-club-honors)\.js/)?.[1]).filter(Boolean);
 assert.deepEqual(scripts,['app-rating-core','app-club-honors']);
 for(const file of ['app-hall-trophies.js','app-tournament-history-data.js',...scripts.map(name=>name+'.js')])await page.addScriptTag({url:'/'+file});
 await page.evaluate(async()=>{
  const winner=nick=>({nick,awards:2,prizes:167850,categories:['Король турниров','Герой дня'],achievements:[{title:'Король турниров',valueText:'3 победы'},{title:'Герой дня',valueText:'2 раза'}]});
  window.pokerSocialRequest=async()=>({ok:true,current:'11.2026',through:'2026-11-12',issues:[{month:'02.2026',final:true,winners:[winner('ПокерМанки')]},{month:'04.2026',final:true,winners:[winner('FrankL')]},{month:'09.2026',final:true,winners:[winner('ПокерМанки')]},{month:'11.2026',final:false,winners:[winner('Новичок')]}],seasons:[]});
  await pokerHydrateClubHonorsBadges(document.body);
 });
 assert.equal(await page.locator('[data-club-honors-nick="ПокерМанки"] .home-news-honor').count(),1);assert.equal(await page.locator('[data-club-honors-nick="FrankL"] .home-news-honor').count(),1);assert.equal(await page.locator('[data-club-honors-nick="Новичок"] .home-news-honor').count(),0);
 assert.equal(await page.locator('[data-club-honors-nick="ПокерМанки"] .home-news-honor b').innerText(),'×2');
 assert.equal(await page.locator('[data-club-honors-nick="ПокерМанки"] .home-week-cup').count(),7);
 assert.equal(await page.locator('[data-club-honors-nick="Новичок"] .home-week-cup.is-unearned').count(),7);
 const waaarr=page.locator('[data-club-honors-nick="Waaarr"]');
 assert.ok(await waaarr.locator('.home-week-cup:not(.is-unearned)').count()>=5);
 assert.ok(await waaarr.locator('[data-week-cup="0"] b').count());
 const rings=page.locator('.home-news-honor');assert.equal(await rings.locator('strong,small').count(),0);
 for(const width of [320,390]){await page.setViewportSize({width,height:700});assert.equal(await rings.first().evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(0, 0, 0, 0)');assert.equal(await rings.first().evaluate(el=>getComputedStyle(el).borderTopWidth),'0px');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}
 await rings.locator('img').evaluateAll(async imgs=>{for(const img of imgs)img.loading='eager';await Promise.all(imgs.map(img=>img.decode()));});
 fs.mkdirSync('output/news-honor-rings',{recursive:true});await page.screenshot({path:'output/news-honor-rings/icons.png'});
 const news=fs.readFileSync(path.join(root,'app-home-friend-news.js'),'utf8');const guard='if(event.target.closest("[data-club-honors-open],[data-honors-award-month],[data-week-cup]"))return;';assert.equal(news.split(guard).length-1,2);
 await page.evaluate(guard=>{window.unwantedProfileOpens=0;const root=document.querySelector('.home-friend-news-modal--club');root.dataset.homeNewsPlayerId='ID123456';root.addEventListener('click',new Function('event',guard+'window.unwantedProfileOpens++;'));},guard);
 await page.locator('[data-club-honors-nick="ПокерМанки"] [data-honors-award-month="09.2026"]').click();await page.locator('.honors-award-mini[open]').waitFor();await page.getByText('Памятный чемпионский перстень').waitFor();const mini=page.locator('.honors-award-mini');const text=await mini.innerText();assert.match(text,/Сентябрь/);assert.match(text,/3 победы/);assert.match(text,/2 раза/);assert.match(text,/167.?850/);assert.equal(await page.locator('.club-honors').count(),0);assert.equal(await page.evaluate(()=>unwantedProfileOpens),0);await page.screenshot({path:'output/news-honor-rings/details.png'});await page.keyboard.press('Escape');assert.equal(await mini.evaluate(d=>d.open),false);for(const nick of ['ПокерМанки','Новичок']){
  await page.locator('[data-club-honors-nick="'+nick+'"] [data-week-cup="1"]').click();
  await mini.getByRole('heading',{name:'Турнир Понедельника'}).waitFor();
  if(nick==='ПокерМанки')assert.equal(await mini.locator('tbody tr').count(),3);
  else await mini.getByText('КУБОК ЗАКРЫТ',{exact:true}).waitFor();
  await mini.getByRole('button',{name:'Закрыть'}).click();
 }
 const tournaments=fs.readFileSync(path.join(root,'app-tournament-day.js'),'utf8');
 await page.addScriptTag({content: tournaments.slice(tournaments.indexOf('function playTournamentCupImage'),tournaments.indexOf('function renderPlayPersonalCups'))});
 await page.evaluate(()=>{
   window.HOME_TOURNAMENT_WEEK_ORDER=[1,2,3,4,5,6,0];
   window.HOME_TOURNAMENT_WEEK_DAY_LABELS=['ВС','ПН','ВТ','СР','ЧТ','ПТ','СБ'];
   const host=document.createElement('section');
   host.id='personal-cups-test';
   host.innerHTML=pokerEveningCupsHtml('ПокерМанки','Ваши кубки',true);
   document.body.prepend(host);
 });
 const shelf=page.locator('#personal-cups-test');
 for(const button of await shelf.locator('[data-week-cup]').all()){
   const earned=await button.evaluate(el=>el.parentElement.classList.contains('evening-cups__item--earned'));
   await button.click();
   if(earned) assert.ok(await mini.locator('tbody tr').count()>0);
   else await mini.getByText('Чтобы открыть кубок, займите первое место в этом турнире.').waitFor();
   await mini.getByRole('button',{name:'Закрыть'}).click();
 }
 await shelf.getByRole('button',{name:/Перстень/}).click();
 await mini.getByText('Памятный чемпионский перстень').waitFor();
 assert.equal(await mini.locator('.honors-award-mini__month').count(),2);
 assert.deepEqual(errors,[]);console.log('PASS: two wins = one counted ring with seven weekly cups, one win = one, provisional leader = none; compact September merits open without journal');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
