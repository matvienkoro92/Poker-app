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
   const hall={accountId:'test',self:true,version:4,linked:true,collections:{counts:[1,0,0,0,0,0,0],kit:{vehicle:0},equipped:{ring:null}}};
   window.pokerSocialRequest=async(_,body)=>{
    if(body.action==='cups')return {canViewCupBonuses:true,items:[]};
    if(body.action==='save'){
     window.request=body;
     hall.collections.kit={};
     hall.selectedTransport='bicycle';
    }
    return {hall};
   };
   window.addEventListener('weekly-kit-saved',e=>window.transport=e.detail.selectedTransport);
  });
  await page.addScriptTag({path:'app-home-cups.js'});
  await page.getByText('Бонусы за кубки').first().tap();
  const button=page.getByRole('button',{name:'Снять коллекцию'});
  await button.tap();
  await button.waitFor({state:'hidden'});
  assert.deepEqual(await page.evaluate(()=>[window.request.removeWeekly,window.request.version,window.transport]),[true,4,'bicycle']);
  console.log('Weekly removal passed');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
