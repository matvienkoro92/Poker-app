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
  page.setDefaultTimeout(4000);
  await page.addStyleTag({path:'styles-salon.css'});
  await page.evaluate(()=>{
   const G=PokerGarage;
   window.saved=[];
   window.mount=level=>pokerMountGarageWorkshop(document.querySelector('main'),{accountId:'user1',stats:{level},loadout:{...G.defaults,suit:'navyBlazer',body:'bodyNormal',villaKit:{vehicle:7,outfit:6}},grants:['6:outfit']},true,look=>{saved.push(look);return {loadout:look}});
   mount(5);
  });
  const click=name=>page.getByText(name,{exact:true}).last().evaluate(el=>el.click());
  const press=selector=>page.locator(selector).first().evaluate(el=>el.click());
  await click('Мои образы');
  assert.ok(await page.locator('dialog[open] progress').count());
  await click('Снять всё');
  await press('.ac-compare');
  await page.waitForFunction(()=>document.querySelectorAll('dialog[open] canvas').length===2&&!document.querySelector('dialog[open] p'));
  await press('dialog[open] .ac-x');
  await click('Мои образы');
  await click('Показать образ');
  await page.getByText('Сохранить картинку').waitFor();
  await press('dialog[open] .ac-x');
  await press('[data-save]');
  const saved=await page.evaluate(()=>window.saved[0]);
  assert.equal(saved.body,'bodyNormal');assert.equal(saved.suit,'none');
  assert.equal(saved.villaKit.vehicle,7);assert.equal(saved.wardrobePrize,null);
  assert.equal(saved.clearWear,true);
  await click('Мои образы');await click('Недавно надевал');
  assert.match(await page.locator('dialog[open]').innerText(),/Шуба/);
  await press('dialog[open] .ac-x');
  await page.addScriptTag({url:'/app-player-hall.js'});
  await page.evaluate(()=>{window.pokerSocialRequest=async(route,body)=>{
   if(body.action==='collection-owners')return {count:1,names:[body.key]};
   return {ok:true};
  }});
  await press('[data-kind=sets]');
  await press('.look-card');
  await page.locator('button.collection-who').click();
  assert.match(await page.locator('.collection-owners li').innerText(),/^set:/);
  await page.keyboard.press('Escape');
  assert.deepEqual(failures,[]);
  console.log('PASS salon actions');
 }finally{await browser.close()}
})();
