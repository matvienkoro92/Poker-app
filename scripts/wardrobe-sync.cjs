'use strict';
// Two independent devices, authenticated API boundary and a CAS-compatible in-memory store.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {sync}=require('../lib/wardrobe-notebook');
const {readFile}=require('node:fs/promises');
const store=new Map();
async function redis([[op,key,_,id,prev,next]]){
 if(op==='GET')return [store.get(key)];
 assert.equal(op,'EVAL');
 if((store.get(id)||'')!==prev)return [0];
 store.set(id,next);return [1];
}
(async()=>{
 const browser=await chromium.launch();
 try{
  const errors=[];
  async function device(){
   const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
   page.on('pageerror',e=>errors.push(e.message));
   page.setDefaultTimeout(10000);
   await page.route('https://local.test/**',async route=>{
    const f=new URL(route.request().url()).pathname;
    if(f==='/')return route.fulfill({contentType:'text/html',body:'<meta name="viewport" content="width=device-width,initial-scale=1"><body></body>'});
    if(!f.startsWith('/assets/')||f.includes('..'))return route.abort();
    return route.fulfill({body:await readFile('.'+f),contentType:f.endsWith('.json')?'application/json':'image/webp'});
   });
   await page.goto('https://local.test/');
   await page.addStyleTag({path:'styles-salon.css'});
   for(const path of ['app-garage-catalog.js','app-garage-workshop.js'])await page.addScriptTag({path});
   await page.exposeFunction('pokerSocialRequest',(endpoint,payload)=>sync(payload.owner,payload,redis,async()=>({level:100})));
   return page;
  }
  async function mount(p,accountId,seed=false){
   await p.evaluate(({accountId,seed})=>{
    if(seed)localStorage.setItem('twoaces.closet.v1.123',JSON.stringify({room:1,stars:['suit:navyBusiness'],looks:[]}));
    window.__pokerTelegramAuth={user:{id:accountId==='ID1'?123:456}};
    document.body.innerHTML='<div class="garage-workshop" data-focus="suit"></div>';
    pokerMountGarageWorkshop(document.querySelector('div'),{accountId,stats:{level:100},loadout:PokerGarage.defaults},true,async()=>{});
   },{accountId,seed});
  }
  const a=await device(),b=await device();
  const version=(p,v)=>p.waitForFunction(v=>JSON.parse(localStorage.getItem('twoaces.closet.v1.ID1.remote'))?.version>=v,v);
  await mount(a,'ID1',true);await version(a,1);
  await mount(b,'ID1');await version(b,1);
  await a.locator('.ac-room').evaluate(el=>el.click());
  await a.locator('.ac-backdrop').nth(2).evaluate(el=>el.click());
  await version(a,2);
  await b.getByText('Мои образы',{exact:true}).evaluate(el=>el.click());
  await b.locator('.ac-panel input').fill('Клубный');
  await b.locator('.ac-add').click();await version(b,3);
  await mount(a,'ID1');await version(a,3);
  const state=await a.evaluate(()=>JSON.parse(localStorage.getItem('twoaces.closet.v1.ID1')));
  assert.equal(state.room,2);assert.equal(state.looks[0].name,'Клубный');assert.deepEqual(state.stars,['suit:navyBusiness']);
  await mount(a,'ID2');
  await a.waitForFunction(()=>localStorage.getItem('twoaces.closet.v1.ID2.remote'));
  assert.deepEqual(await a.evaluate(()=>JSON.parse(localStorage.getItem('twoaces.closet.v1.ID2'))),{room:0,stars:[],looks:[]});
  assert.deepEqual(errors,[]);
  console.log('PASS migration, stale write merge, device reload, account isolation');
 }finally{await browser.close()}
})()
