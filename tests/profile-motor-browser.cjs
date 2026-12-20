const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('app-garage-showcase.js','utf8');
(async()=>{
 for(const engine of ['webkit','chromium']){
  const browser=await require('playwright')[engine].launch();
  try{
   for(const model of ['kart','mustang-gt500','bmw-e60','fallback']){
   const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:375,height:812}});
   page.setDefaultTimeout(5000);
   await page.route('http://localhost/**',r=>new URL(r.request().url()).pathname.endsWith('.mp3')
    ?r.fulfill({path:new URL(r.request().url()).pathname.endsWith('profile-v8-pops.mp3')?'assets/player-hall/profile-v8-pops.mp3':'assets/player-hall/profile-motor.mp3',contentType:'audio/mpeg'})
    :r.fulfill({contentType:'text/html',body:`<meta name="viewport" content="width=device-width">
    <div id="profileView" class="view--active"><div id="profilePublicShowcase"><div class="profile-header-tools"></div>
    <div id="profilePublicHero"><div class="club-vehicle" data-model="${model==="fallback"?"kart":model}"></div>
    <div data-level-state="ready"><p role="button" id="profilePublicLevelText">81</p></div></div></div></div>`}));
   if(model==='fallback')await page.route('**/profile-v8-pops.mp3*',r=>r.abort());
   await page.goto('http://localhost/');
   await page.evaluate(()=>{
    window.engines=[];
    const create=AudioContext.prototype.createBufferSource;
    AudioContext.prototype.createBufferSource=function(){
     const node=create.call(this);
     const connect=node.connect.bind(node);
     node.connect=dest=>{node.output=dest;return connect(dest)};
     engines.push(node);
     return node;
    };
   });
   await page.addScriptTag({content:src.slice(src.indexOf('let profileVisit;'),src.indexOf('function profileJewelry'))+
    'prepareProfileIgnition(document.querySelector(".club-vehicle"));'});
   const chip=page.locator('#profilePublicLevelText'),off=page.locator('.profile-motor-off');
   if(model==='kart'||model==='fallback'){
    await chip.tap();
    await page.waitForFunction(()=>engines.some(e=>e.loop&&e.playbackRate.value>1.45));
    if(model==='kart')assert.equal(await page.evaluate(()=>performance.getEntriesByType('resource').some(r=>r.name.includes('profile-v8-pops'))),false);
    await page.waitForTimeout(1100);
    assert.deepEqual(await page.evaluate(()=>engines.map(e=>e.playbackRate.value)),[1]);
    console.log(engine,model,'PASS');
    await page.close();
    continue;
   }
   await chip.tap();
   await page.waitForFunction(()=>!engines.at(-1).loop&&engines.at(-1).buffer.duration>3&&engines.at(-1).buffer.duration<3.4&&engines.at(-2).loop);
   await chip.tap();
   await page.waitForFunction(()=>engines.slice(-2).every(e=>!e.loop&&e.buffer.duration<3.4));
   await page.waitForTimeout(1250);
   assert.ok(await page.evaluate(()=>Math.abs(engines.at(-1).output.gain.value-1.04)<.001));
   assert.equal(await page.evaluate(()=>engines.filter(e=>e.loop).at(-1).playbackRate.value),1);
   await off.tap();
   assert.match(await off.innerText(),/Завести/);
   await chip.tap();
   await page.waitForFunction(()=>engines.filter(e=>e.loop).length===2&&engines.at(-1).buffer.duration<3.4);
   assert.match(await off.innerText(),/Заглушить/);
   await page.close();
   console.log(engine,model,'PASS');
   }

  }finally{await browser.close()}
 }
})().catch(err=>{console.error(err);process.exitCode=1});
