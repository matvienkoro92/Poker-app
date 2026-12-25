'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
(async()=>{
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:375,height:740}});
  const failures=[];
  page.on('pageerror',err=>failures.push(err.message));
  await page.route('http://salon.test/**',route=>{
   const url=new URL(route.request().url());
   if(url.pathname==='/')return route.fulfill({contentType:'text/html',body:'<meta charset="utf-8"><main data-focus="outfits"></main>'});
   if(/^\/villa-collections\/(look-\d+|royal|knockout-500)\.webp$/.test(url.pathname))failures.push(url.pathname);
   return route.fulfill({path:path.join(root,url.pathname)});
  });
  await page.goto('http://salon.test/');
  for(const name of ['bicycle-catalog','scooter-catalog','garage-catalog','garage-workshop'])
   await page.addScriptTag({url:'/app-'+name+'.js'});
  await page.evaluate(async()=>{
   const G=window.PokerGarage;
   for(const body of ['bodySlim','bodyNormal','bodyBelly']){
    for(let outfit=0;outfit<=8;outfit++){
     const look={...G.defaults,body,villaKit:{outfit},carry:outfit===6?'spadeCane':'none'};
     const saved=JSON.stringify(look);
     await G.loadWardrobe(look);
     const art=G.renderCharacter(null,look);
     if(!art.motionHands||!G.royalPortrait(look)||JSON.stringify(look)!==saved)throw Error(body+' '+outfit);
    }
   }
   pokerMountGarageWorkshop(document.querySelector('main'),{stats:{level:1},loadout:G.defaults},true,()=>{});
  });
  await page.locator('[data-kind=cups]').first().evaluate(el=>el.click());
  await page.locator('[title=Шуба]').evaluate(el=>el.click());
  assert.equal(await page.locator('.ac-lock').textContent(),'Шуба · Победа · Вс');
  assert.deepEqual(failures,[]);
  console.log('PASS 27 prize portraits and locked Sunday outfit');
 }finally{await browser.close()}
})();
