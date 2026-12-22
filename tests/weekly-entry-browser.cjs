const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
for(const engine of [chromium,webkit]){
 const b=await engine.launch();
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
 p.setDefaultTimeout(9000);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 let releaseRing;
 const ringReady=new Promise(resolve=>{releaseRing=resolve});
 const assets=[];
 await p.route('http://weekly.test/**',async r=>{
  const f=new URL(r.request().url()).pathname.slice(1);
  if(f.startsWith('villa-collections/'))assets.push(f);
  if(f==='villa-collections/previews/4-9.webp')await ringReady;
  return f?r.fulfill({path:f,...(f.endsWith('.js')?{contentType:'text/javascript; charset=utf-8'}:{})}).catch(()=>r.abort()):r.fulfill({contentType:'text/html; charset=utf-8',body:'<meta charset="utf-8"><body data-view="home"></body>'});
 });
 await p.goto('http://weekly.test/');
 for(const file of ['app-garage-catalog.js','app-garage-showcase.js','app-home-cups.js'])await p.addScriptTag({url:'/'+file});
 await p.evaluate(()=>{
  window.pokerApiAuthJsonBody=()=>({pwaSession:'test'});
  window.seen=[];
  const hall={accountId:'test',self:true,version:4,linked:true,garage:{loadout:{...PokerGarage.defaults,villaKit:{outfit:4,platinum:4}}},collections:{counts:[1,0,2,0,3,0,0],kit:{outfit:4,platinum:4},equipped:{ring:null,arms:[[],[]]}}};
  window.pokerSocialRequest=async(_,body)=>{
   if(body.action==='prizes-entry')return {accountId:'test',pending:false,weeklyAwards:[1,2,3].filter(tier=>!seen.includes(tier)).map(tier=>({tier,series:4}))};
   if(body.action==='weekly-seen'){seen.push(body.tier);return {ok:true}}
   if(body.action==='save'){hall.collections.kit=body.villaKit;hall.collections.equipped=body.jewels;window.saved=body.villaKit}
   return {hall};
  };
 });
 await p.addScriptTag({url:'/app-villa-entry.js'});
 for(const [i,title] of ['Первая победа','Вторая победа','Третья победа'].entries()){
  await p.locator('.award[open] .award-kicker').filter({hasText:title}).waitFor();
  assert.equal(await p.locator('.award[open] .medals figure').count(),2+i);
  if(i===0){
   await p.waitForTimeout(3000);
   assert.deepEqual(await p.evaluate(()=>seen),[]);
   assert.ok(!assets.some(f=>f.includes('weekly-')||f.endsWith('-0.webp')));
   releaseRing();
   await p.waitForFunction(()=>seen.length===1);
  }
  if(i<2)await p.locator('.award[open] .next').tap();
 }
 await p.locator('.award[open] .award-more').tap();
 assert.deepEqual(await p.evaluate(()=>seen),[1,2,3]);
 assert.equal(await p.locator('.active [data-piece]').count(),5);
 const images=p.locator('.car img,.active .step img');
 assert.equal(await images.count(),12);
 await images.evaluateAll(nodes=>Promise.all(nodes.map(img=>img.decode())));
 await p.locator('.active [data-fit]').tap();
 await p.locator('.fitting[open] canvas').waitFor();
 await p.locator('.fitting[open] .head button').tap();
 for(const j of [16,17]){
  await p.locator('.active [data-piece="'+j+'"]').tap();
  await p.locator('.fitting[open] .try').tap();
  await p.locator('.fitting[open] canvas').waitFor();
  await p.locator('.fitting[open] .head button').tap();
 }
 await p.locator('.active .wear-weekly').tap();
 await p.getByText('Коллекция надета').waitFor();
 assert.deepEqual(await p.evaluate(()=>[saved.seriesBand,saved.seriesChain]),[4,4]);
 for(const [i,locked] of [[0,2],[2,1],[1,5]]){
  await p.locator('.series .row').nth(i).tap();
  assert.equal(await p.locator('.active .locked').count(),locked);
  await p.locator('.active [data-piece="17"]').tap();
  assert.equal(await p.locator('.fitting[open] .apply').count(),0);
  await p.locator('.fitting[open] .head button').tap();
 }
 assert.deepEqual(errors,[]);
 console.log(engine.name(),'weekly rewards and fitting passed');
 }finally{await b.close()}
}
})().catch(err=>{console.error(err);process.exitCode=1});
