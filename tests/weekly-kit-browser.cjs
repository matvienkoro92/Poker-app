const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
  page.setDefaultTimeout(4500);
  await page.setContent('<section id="homeMyCups"></section>');
  await page.evaluate(()=>{
   window.pokerApiAuthJsonBody=()=>({pwaSession:'test'});
   const hall={accountId:'test',self:true,version:4,linked:true,collections:{counts:[1,0,0,0,0,0,0],kit:{vehicle:0,paint:0,watch:7,cue:7,frame:7},equipped:{ring:null,arms:[[1],[]]}}};
   window.pokerSocialRequest=async(_,body)=>{
    if(body.action==='weekly-seen')return {ok:true};
    if(body.action==='cups')return {canViewCupBonuses:true,items:[]};
    if(body.action==='save'){
     window.request=body;
     if(!body.removeWeekly){
      hall.collections.kit=body.villaKit;
      hall.collections.equipped=body.jewels;
      hall.selectedTransport='kart';
      return {hall};
     }
     hall.collections.equipped.ring=null;
     hall.collections.kit={};
     hall.selectedTransport='bicycle';
    }
    return {hall};
   };
   window.addEventListener('weekly-kit-saved',e=>window.transport=e.detail.selectedTransport);
  });
  await page.addScriptTag({path:'app-home-cups.js'});
  await page.getByText('Бонусы за кубки').first().tap();
  await page.locator('.series').last().waitFor();
  assert.equal(await page.locator('.series').count(),7);
  assert.equal(await page.locator('dialog[open] main > .entry').count(),0);
  await page.getByText('Тракторист',{exact:false}).first().tap();
  assert.equal(await page.getByRole('button',{name:'Надеть коллекцию'}).count(),0);
  await page.getByText('Mystery',{exact:false}).first().tap();
  await page.getByRole('button',{name:'Вручение коллекции'}).tap();
  await page.locator('.award .award-more').tap();
  await page.locator('.active .extras').waitFor();
  assert.deepEqual(await page.locator('.active [data-piece]').evaluateAll(nodes=>nodes.map(n=>n.dataset.piece)),['9','11','12','16','17']);
  assert.equal(await page.locator('.active details').count(),0);
  assert.equal(await page.getByText('Открыто 3 из 5').count(),1);
  await page.locator('[data-replay]').tap();
  await page.locator('.award .apply').tap();
  await page.getByText('Коллекция надета').waitFor();
  await page.getByText('Mystery',{exact:false}).first().tap();
  await page.locator('.series.equipped .row[aria-expanded="false"] small').filter({hasText:'✓ Надета'}).waitFor();
  const saved=await page.evaluate(()=>window.request);
  assert.deepEqual(saved.villaKit,{vehicle:0,watch:7,edition:0,outfit:0,platinum:0,cue:7,frame:7});
  assert.deepEqual(saved.jewels,{ring:0,gold:true,arms:[[1],[]]});
  const button=page.getByRole('button',{name:'Снять коллекцию'});
  await button.tap();
  await button.waitFor({state:'hidden'});
  assert.equal(await page.evaluate(()=>window.request.appearanceOnly),true);
  assert.deepEqual(await page.evaluate(()=>[window.request.removeWeekly,window.request.version,window.transport]),[true,4,'bicycle']);
  assert.equal(await page.locator('.series.equipped').count(),0);
  console.log('Weekly collection equip and removal passed');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
