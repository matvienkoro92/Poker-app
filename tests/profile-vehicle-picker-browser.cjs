const fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await require('playwright').chromium.launch();
 try{
 const page=await browser.newPage({viewport:{width:375,height:812},hasTouch:true});
 page.setDefaultTimeout(4000);
 page.on('pageerror',e=>console.log(e.message));
 await page.setContent('<div id="app">'+fs.readFileSync('html-fragments/profile.html','utf8')+'</div>');
 await page.addStyleTag({path:'styles-profile-layout.css'});
 await page.addStyleTag({content:'body{margin:0;background:#111}*{box-sizing:border-box} #profilePublicShowcase{container-type:inline-size}#profilePublicStatusSection{display:grid} #profilePublicStatusXp{margin:0} #profilePublicHero{position:relative}'});
 await page.evaluate(()=>{
  profileView.className='view view--active';
  app.replaceChildren(profileView);profileView.replaceChildren(profilePublicShowcase);
  profilePublicShowcase.replaceChildren(profilePublicHero);
  profilePublicStatusSection.dataset.levelState='ready';
  for(const n of [profilePublicShowcase,profilePublicStatusSection,profileStatusRefreshBtn,profilePublicStatusXp])n.hidden=false;
  profilePublicStatusXp.textContent='74 460 / 100 000 XP';
  window.PokerGarage={canAccessHall:()=>true,adminTransport:()=>false,activeOutfit:()=>({title:'test'}),item:()=>({title:'test'})};
  window.pokerPaintSavedGarageVehicle=async c=>c.dispatchEvent(new Event('roster-vehicle-ready'));
  window.calls=[];
  const data={self:true,version:4,selectedTransport:'kart',vehicleSource:'Уровень 12',garage:{loadout:{}},profileVehicles:['bicycle','scooter','hoverboard','kart'].map(key=>({key,source:key==="bicycle"?"Уровень 1":"Уровень 7",transport:key}))};
  data.profileVehicles.splice(1,1,{key:'13:vehicle',vehicle:13,style:'vehicle',transport:'kart',source:'Уровень 40'});
  window.PokerGarage.prizeCar=async()=>document.createElement('canvas');
  window.pokerSocialRequest=async(route,body)=>{
   if(body.action==='showcase')return {showcase:data};
   calls.push(body);
   await new Promise(resolve=>setTimeout(resolve,600));
   return {hall:{...data,version:body.version+1,selectedTransport:body.profileVehicle}};
  };
 });
 await page.addScriptTag({path:'app-garage-showcase.js'});
 await page.evaluate(()=>pokerMountGarageShowcase(profilePublicShowcase,''));
 const next=page.locator('[data-step="1"]'),prev=page.locator('[data-step="-1"]');
 await next.waitFor();
 for(const width of [320,375,430]){
  await page.setViewportSize({width,height:812});
  const b=await next.boundingBox(),a=await prev.boundingBox(),xp=await page.locator('#profilePublicStatusXp').boundingBox();
  console.log(width,a,b,xp);
  assert.ok(a.x>=xp.x+xp.width-1&&b.x+b.width<=width&&a.x+a.width<=b.x);
  const refresh=await page.locator('#profileStatusRefreshBtn').boundingBox();
  assert.ok(refresh&&refresh.x>=b.x+b.width-1&&refresh.x+refresh.width<=width);
 }
 assert.equal(await page.locator('.club-vehicle').getAttribute('data-source'),'Уровень 12');
 const light=page.locator('.club-vehicle .profile-headlights');
 await light.waitFor();
 await page.addStyleTag({content:'.profile-headlights{transition:none!important}'});
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('.profile-headlights')).opacity==='1');
 await page.locator('.profile-motor-off').evaluate(button=>button.click());
 assert.equal(await light.evaluate(el=>getComputedStyle(el).opacity),'0');
 assert.equal(await page.locator('.profile-lamp-dimmer').count(),0);
 await page.locator('.profile-motor-off').evaluate(button=>button.click());
 assert.equal(await light.evaluate(el=>getComputedStyle(el).opacity),'1');
 await next.tap();await next.tap();await prev.tap();
 await page.waitForFunction(()=>calls.length===1);
 assert.equal(await page.locator('.compact-vehicle').evaluate(el=>getComputedStyle(el).scale),'0.76');
 assert.equal(await page.locator('.compact-vehicle').getAttribute('data-source'),'Уровень 1');
 await prev.tap();await prev.tap();
 await page.waitForFunction(()=>calls.length===2);
 await page.waitForTimeout(700);
 assert.deepEqual(await page.evaluate(()=>calls.map(c=>[c.profileVehicle,c.version])),[['bicycle',4],['hoverboard',5]]);
 assert.equal(await page.locator('.club-vehicle').getAttribute('data-model'),'hoverboard');
 await prev.tap();
 await page.locator('.compact-vehicle[data-source="Уровень 40"]').waitFor();
 assert.equal(await page.locator('.compact-vehicle').evaluate(el=>getComputedStyle(el).scale),'0.76');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
