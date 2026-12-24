'use strict';
// Regression: the garage used to include two locked motorcycle placeholders.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const hall=require('../lib/player-hall');
const rewards=require('../lib/villa-rewards');
const profile={accountId:'test',bound:true,level:81,nick:'Luck_is_Suck',name:'Test'};
let saved={selectedTransport:'kart'};
const read=()=>hall.view({profile,saved,items:[],stats:{},garage:{stats:{level:81}},lounge:{friends:[],available:false}},true,true);
(async()=>{
 const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>{
   const url=new URL(r.request().url());
   if(url.host!=='garage.test')return r.abort();
   if(url.pathname==='/')return r.fulfill({contentType:'text/html',body:'<meta name="viewport" content="width=device-width"><body></body>'});
   const file=path.join(process.cwd(),url.pathname);return require('node:fs').existsSync(file)?r.fulfill({path:file}):r.fulfill({status:404});
  });
  await p.goto('https://garage.test/');
  for(const name of ['base','player-hall','player-lounge','garage-technical-menu'])await p.addStyleTag({path:'styles-'+name+'.css'});
  for(const name of ['bicycle-catalog','scooter-catalog','garage-catalog','garage-workshop','player-hall'])await p.addScriptTag({path:'app-'+name+'.js'});
  await p.exposeFunction('requestHall',body=>{
   if(body.action==='save')saved=hall.withProfileVehicle(saved,rewards.account(profile,0,saved),81,true,body.profileVehicle,profile.nick.toLowerCase());
   return {hall:{...read(),adminGameAccess:true}};
  });
  await p.evaluate(()=>{
   window.__pokerTelegramAuth={status:'verified'};
   window.pokerPrepareHallCharacter=async()=>null;
   window.pokerEnsureLazyDomains=async()=>{};
   window.pokerSocialRequest=(_,body)=>requestHall(body);
   return pokerOpenPlayerGarage();
  });
  const button=p.locator('[data-garage-vehicle=next]');
  const ready=()=>p.waitForSelector('.player-hall__parked-kart[data-vehicle-renderer="3d"]');
  await ready();
  const counter=p.locator('.garage-vehicle-switch small');
  const total=Number((await counter.innerText()).split(' ').at(-1));
  assert.ok(total>4);
  const keys=[];
  for(let i=0;i<total;i++){
   if(i===0)await button.click();else await button.evaluate(b=>b.click());
   const key=await p.locator('.player-hall__room').getAttribute('data-preview-vehicle');
   keys.push(key);
   if(i===0){
    await ready();
    assert.ok((await p.locator('.player-hall__parked-kart').getAttribute('data-vehicle-loadout')).includes('"vehicle":'+key.split(':')[0]));
    await p.locator('[data-garage-use]').click();
    await p.waitForSelector('[data-garage-use][aria-pressed=true]',{state:'attached'});
    assert.equal(saved.villaKit.vehicle,Number(key.split(':')[0]));
   }
  }
  assert.equal(new Set(keys).size,total);
  assert.equal(keys.at(-1),'kart');
  assert.equal(await p.locator('.garage-locked-vehicle').count(),0);
  await p.locator('[data-garage-vehicle=prev]').click();
  await ready();
  assert.equal(await p.locator('.player-hall__room').getAttribute('data-preview-vehicle'),'hoverboard');
  assert.deepEqual(errors,[]);
  console.log('PASS',keys);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
