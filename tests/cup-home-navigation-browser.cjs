const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');

async function check(browser,delay,count=3){
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true, reducedMotion:count===4?'reduce':'no-preference'});
 page.setDefaultTimeout(10000);
 const errors=[];
 page.on('pageerror',err=>errors.push(err.message));
 await page.route('**/*',route=>{
  const path=new URL(route.request().url()).pathname;
  if(path==='/')return route.fulfill({contentType:'text/html',body:'<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><body data-view="home"></body>'});
  if(path==='/app-cup-ceremony.mjs')return route.fulfill({path:'app-cup-ceremony.mjs',contentType:'text/javascript'});
  return route.abort();
 });
 await page.goto('http://localhost/');
 await page.evaluate(({delay,count})=>{
  window.pokerApiAuthJsonBody=()=>({pwaSession:'session'});
  window.PokerHallTrophies={forItem:()=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"/>')};
  window.claims=0;
  window.pokerEnsureScriptDomains=async()=>{};
  window.pokerSocialRequest=async(_,payload)=>{
   if(payload.action==='get')throw Error('villa unavailable');
   if(payload.action==='cups-seen'){
    const scene=document.querySelector('.aces-entry-cups[open] [data-cup-scene]')?.shadowRoot;
    if(scene?.querySelector('h2')?.textContent!=='Test '+payload.ids[0])window.wrongScene=true;
    window.claims++;
   }
   if(payload.action===delay&&!window.release)await new Promise(r=>window.release=r);
   if(payload.action==='cups-seen'){
    if(count===3&&window.claims===2)await new Promise(r=>window.nextReady=r);
    return {claimed:true};
   }
   return {accountId:'a',pending:count===4,cups:{history:[],wins:[],[count===4?'history':'wins']:Array.from({length:count},(_,i)=>({history:{tournamentId:String(i+1),tournament:'Test '+(i+1),date:'2026-01-0'+(i+1),results:[{nick:'Test',reward:i+1}]}}))}};
  };
 },{delay,count});
 await page.addScriptTag({path:'app-villa-entry.js'});
 if(count===4){
  const dialog=page.locator('.aces-entry-cups[open]');
  for(let i=1;i<=4;i++){
   await dialog.locator('h2',{hasText:'Test '+i}).waitFor();
   await page.waitForFunction(n=>claims===n,i);
   await dialog.locator('.skip').tap();
  }
  await dialog.waitFor({state:'hidden'});
  assert.deepEqual(errors,[]);assert.ok(!await page.evaluate(()=>window.wrongScene));
  await page.close();
  return;
 }
 if(count>=5){
  const dialog=page.locator('.aces-entry-cups[open]');
  await dialog.locator('.done:enabled').waitFor();
  assert.equal(await dialog.locator('.stage img').count(),5);
  assert.equal(await dialog.locator('.amount').textContent(),(count*5-10)+' ₽');
  assert.equal(await page.evaluate(()=>claims),0);
  await dialog.locator('.done').tap();
  await dialog.locator('h2').waitFor();
  assert.match(await dialog.locator('.info').textContent(),new RegExp('1 из '+count));
  await page.waitForFunction(()=>claims===1);
  assert.deepEqual(errors,[]);assert.ok(!await page.evaluate(()=>window.wrongScene));
  await page.close();
  return;
 }
 if(delay==='early-close'){
  await page.locator('.aces-entry-cups[open]').waitFor();
  await page.evaluate(()=>{window.release=()=>{};document.querySelector('.aces-entry-cups').close()});
 }else await page.waitForFunction(()=>!!window.release);
 await page.evaluate(()=>{document.body.dataset.view='profile';window.release()});
 await page.waitForTimeout(1700);
 const cup=page.locator('.aces-entry-cups[open]');
 assert.equal(await cup.count(),0);
 assert.equal(await page.evaluate(()=>claims),0);
 await page.evaluate(()=>{document.body.dataset.view='home';document.body.dataset.pokerLoadingView='home'});
 await page.waitForTimeout(450);
 assert.equal(await cup.count(),0);
 await page.evaluate(()=>delete document.body.dataset.pokerLoadingView);
 await cup.waitFor();
 await page.waitForFunction(()=>claims===1);
 await cup.evaluate(d=>{
  window.firstDialog=d;
  window.openChanges=0;
  new MutationObserver(()=>window.openChanges++).observe(d,{attributes:true,attributeFilter:['open']});
 });
 await cup.locator('.done').tap();
 await page.waitForFunction(()=>!!window.nextReady);
 await page.waitForTimeout(500);
 assert.equal(await cup.locator('h2').textContent(),'Test 2');
 await page.evaluate(()=>window.nextReady());
 await cup.locator('h2',{hasText:'Test 2'}).waitFor();
 assert.equal(await cup.locator('.veil').count(),0);
 await cup.locator('.skip').tap();
 await cup.locator('h2',{hasText:'Test 3'}).waitFor();
 assert.equal(await cup.evaluate(d=>d===window.firstDialog&&window.openChanges===0),true);
 await page.waitForFunction(()=>claims===3);
 await cup.locator('.done').tap();
 await cup.waitFor({state:'hidden'});
 assert.deepEqual(errors,[]);assert.ok(!await page.evaluate(()=>window.wrongScene));
 await page.close();
}
(async()=>{
 for(const engine of [chromium,webkit]){
  const browser=await engine.launch();
  try{for(const count of [4,5,6])await check(browser,'preview',count);
  for(const delay of ['prizes-entry','early-close'])await check(browser,delay)}
  finally{await browser.close()}
  console.log(engine.name(),'PASS');
 }
})().catch(err=>{console.error(err);process.exitCode=1});
