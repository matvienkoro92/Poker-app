const fs=require('node:fs'),assert=require('node:assert/strict');
const motors=fs.readFileSync('app-weekly-motors.js','utf8');
const src=fs.readFileSync('app-garage-showcase.js','utf8');
(async()=>{
 for(const engine of ['webkit','chromium']){
  const browser=await require('playwright')[engine].launch();
  try{
   for(const model of ['kart','mustang-gt500','bmw-e60','fallback',0,1,2,3,4,5,6]){
   const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:375,height:812}});
   page.setDefaultTimeout(5000);
   await page.route('http://localhost/**',r=>new URL(r.request().url()).pathname.endsWith('.mp3')
    ?r.fulfill({path:new URL(r.request().url()).pathname.endsWith('profile-v8-pops.mp3')?'assets/player-hall/profile-v8-pops.mp3':'assets/player-hall/profile-motor.mp3',contentType:'audio/mpeg'})
    :r.fulfill({contentType:'text/html',body:`<meta name="viewport" content="width=device-width">
    <div id="pokerSectionLoadingOverlay" style="position:fixed;inset:0;pointer-events:none;transition:opacity .35s"></div>
    <div id="profileView" class="view--active"><div id="profilePublicShowcase"><div class="profile-header-tools"></div>
    <div id="profilePublicHero"><div class="club-vehicle" style="height:100px" data-model="${Number.isInteger(model)?"kart":model==="fallback"?"mustang-gt500":model}"></div>
    <div data-level-state="ready"><p role="button" id="profilePublicLevelText">81</p></div></div></div></div>`}));
   if(model==='fallback')await page.route('**/profile-v8-pops.mp3*',async r=>{await new Promise(resolve=>setTimeout(resolve,3000));await r.abort()});
   await page.goto('http://localhost/');
   await page.evaluate(()=>{
    window.engines=[];
    document.addEventListener('click',()=>window.tapped=performance.now(),true);
    const start=AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start=function(...args){
     if(!this.loop&&this.buffer.duration<3.4)window.revDelay=performance.now()-window.tapped;
     return start.apply(this,args);
    };
    const create=AudioContext.prototype.createBufferSource;
    AudioContext.prototype.createBufferSource=function(){
     const node=create.call(this);
     const connect=node.connect.bind(node);
     node.connect=dest=>{node.output=dest;return connect(dest)};
     engines.push(node);
     return node;
    };
   });
   await page.addScriptTag({content:motors});
   await page.addScriptTag({content:src.slice(src.indexOf('let profileVisit;'),src.indexOf('function profileJewelry'))+
    `const vehicle=document.querySelector(".club-vehicle");
     vehicle.dataset.engine=profileEngineKey(vehicle.dataset.model,${JSON.stringify(model)});
     warmVehicleAudio(vehicle.dataset.model,vehicle.dataset.engine);
     prepareProfileIgnition(vehicle);`});
   const stage=page.locator('.club-vehicle');
   const uncover=async(offscreen=false)=>{
    await page.waitForTimeout(150);
    const before=await page.evaluate(()=>engines.length);
    assert.ok(await stage.evaluate(el=>el.classList.contains('ignition-wait')));
    await page.evaluate(()=>document.querySelector('#pokerSectionLoadingOverlay').style.opacity='0');
    await page.waitForTimeout(120);
    assert.equal(await page.evaluate(()=>engines.length),before);
    assert.ok(await stage.evaluate(el=>el.classList.contains('ignition-wait')));
    if(offscreen){
     await page.waitForTimeout(420);
     assert.equal(await page.evaluate(()=>engines.length),before);
     await stage.evaluate(el=>el.style.transform='none');
    }
    await page.waitForFunction(()=>!document.querySelector('.club-vehicle').classList.contains('ignition-wait'));
   };
   await page.waitForTimeout(150);
   assert.equal(await page.evaluate(()=>engines.length),0);
   await uncover();

   const chip=page.locator('#profilePublicLevelText'),off=page.locator('.profile-motor-off');
   if(model==='kart'||model==='fallback'){
    await chip.tap();
    await page.waitForFunction(()=>engines.some(e=>e.loop&&e.playbackRate.value>1.45));
    assert.ok(await page.evaluate(()=>performance.now()-window.tapped<1000));
    if(model==='kart')assert.equal(await page.evaluate(()=>performance.getEntriesByType('resource').some(r=>r.name.includes('profile-v8-pops'))),false);
    await page.waitForTimeout(1100);
    assert.deepEqual(await page.evaluate(()=>engines.map(e=>e.playbackRate.value)),[1]);
    console.log(engine,model,'PASS');
    await page.close();
    continue;
   }
   await chip.tap();
   await page.waitForFunction(()=>engines.length>=2&&!engines.at(-1).loop&&engines.at(-1).buffer.duration>3&&engines.at(-1).buffer.duration<3.4&&engines.at(-2).loop);
   if(Number.isInteger(model)){
    assert.equal(await page.evaluate(id=>engines[0].buffer===profileAudio['cup'+id]&&engines[1].buffer===profileAudio['cup'+id+'Rev'],model),true);
   }
   const delay=await page.evaluate(()=>window.revDelay);
   console.log(model,'tap to audio start (ms)',delay);
   assert.ok(delay<150);
   await chip.tap();
   await page.waitForFunction(()=>engines.slice(-2).every(e=>!e.loop&&e.buffer.duration<3.4));
   await page.waitForTimeout(1250);
   assert.ok(await page.evaluate(target=>Math.abs(engines.at(-1).output.gain.value-target)<.001,Number.isInteger(model)?.89:1.04));
   assert.equal(await page.evaluate(()=>engines.filter(e=>e.loop).at(-1).playbackRate.value),1);
   await off.tap();
   assert.match(await off.innerText(),/Завести/);
   await chip.tap();
   await page.waitForFunction(()=>engines.filter(e=>e.loop).length===2&&engines.at(-1).buffer.duration<3.4);
   assert.match(await off.innerText(),/Заглушить/);
   await page.evaluate(()=>{
    document.querySelector('.club-vehicle').style.transform='translateY(1200px)';
    document.querySelector('#profileView').classList.remove('view--active');
    document.querySelector('#pokerSectionLoadingOverlay').style.opacity='1';
   });
   await page.waitForTimeout(380);
   await page.evaluate(()=>document.querySelector('#profileView').classList.add('view--active'));
   await uncover(true);
   await page.waitForFunction(()=>engines.filter(e=>e.loop).length===3);
   await page.close();
   console.log(engine,model,'PASS');
   }

  }finally{await browser.close()}
 }
})().catch(err=>{console.error(err);process.exitCode=1});
