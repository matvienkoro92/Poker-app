'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{webkit:chromium}=require('playwright');
(async()=>{const b=await chromium.launch();try{const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://wardrobe.test/**',r=>{const f=path.join(process.cwd(),new URL(r.request().url()).pathname);return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({contentType:'text/html',body:'<body></body>'});});await p.goto('https://wardrobe.test/');await p.setContent('<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;background:#10191e;font-family:Arial}dialog.player-hall-dialog{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0}.player-hall__section-panel{position:absolute!important;inset:0!important;max-height:none!important;margin:0!important;padding:0!important}</style><dialog class="player-hall-dialog"><section class="player-hall__section-panel"><div class="garage-workshop" data-focus="suit"></div></section></dialog>');for(const file of ['styles-base.css','styles-player-hall.css','styles-player-lounge.css','styles-garage-technical-menu.css','styles-salon.css'])await p.addStyleTag({path:file});for(const file of ['app-garage-catalog.js','app-garage-workshop.js'])await p.addScriptTag({path:file});await p.evaluate(()=>document.querySelector('dialog').showModal());fs.mkdirSync('output/wardrobe-audit/mobile',{recursive:true});let checks=0;
for(const [width,height]of [[320,568],[390,844],[440,956]]){await p.setViewportSize({width,height});for(const body of ['bodySlim','bodyNormal','bodyBelly']){await p.evaluate(body=>{window.braceletSaved=null;const old=document.querySelector('.garage-workshop'),root=old.cloneNode(false);old.replaceWith(root);pokerMountGarageWorkshop(root,{stats:{level:100,legacyJewelry:PokerGarage.legacyJewelry.map(i=>i.key)},loadout:{...PokerGarage.defaults,body,suit:'stussyBasicTee',pants:'blackDenim',shoes:'blackOxford',watch:'roseDress',ring:'clubSignet',bracelet:'braceletGoldChain'}},true,async value=>{window.braceletSaved=value;return {};});},body);await p.waitForFunction(()=>document.querySelector('.garage-character-photo').height>1000);// Salon opens in full length. Verify both transitions before checking the canvas.
assert.equal(await p.locator('.garage-workshop').getAttribute('data-portrait'),'false');
await p.locator('[data-watch-back]').click();
await p.waitForFunction(()=>document.querySelector('.garage-character-stage').dataset.focus==='chest');
await p.locator('[data-watch-back]').click();
await p.waitForFunction(()=>document.querySelector('.garage-workshop').dataset.portrait==='false'&&document.querySelector('.garage-character-photo').height>1000);
await p.waitForTimeout(150);const geometry=await p.locator('.garage-workshop').evaluate(root=>{const c=root.querySelector('.garage-character-photo').getBoundingClientRect(),stage=root.querySelector('.garage-character-stage').getBoundingClientRect(),footer=root.querySelector('.garage-workshop__footer').getBoundingClientRect();return{overflow:root.scrollWidth>root.clientWidth+1,canvas:c.toJSON(),stage:stage.toJSON(),footer:footer.toJSON()};});assert.equal(geometry.overflow,false);assert.ok(geometry.canvas.top>=geometry.stage.top-1&&geometry.canvas.bottom<=geometry.stage.bottom+1);assert.ok(geometry.footer.bottom<=height+1);await p.screenshot({path:'output/wardrobe-audit/mobile/'+width+'-'+body+'.png'});checks++;

if(width===390){
  const archive=p.locator('[data-wardrobe-archive]');
  const tab=name=>p.locator('.wardrobe-subtabs').getByRole('button',{name,exact:true});
  const option=(kind,id)=>p.locator('[data-choice="'+kind+':'+id+'"]');
  async function tryItem(kind,id){
    await option(kind,id).click();
    assert.equal(await option(kind,id).getAttribute('aria-pressed'),'true');
  }
  await p.locator('[data-wardrobe-family="jewelry"]').click();
  await tab('Правая рука').click();
  await p.waitForFunction(()=>document.querySelector('.garage-character-photo').width===720);
  assert.match(await p.locator('.garage-character-photo').getAttribute('aria-label'),/крупным планом/);
  // The installed old chain is visible even before the archive opens.
  assert.equal(await option('bracelet','braceletGoldChain').getAttribute('aria-pressed'),'true');
  assert.equal(await option('bracelet','braceletGoldCuff').count(),0);
  await archive.click();
  assert.equal(await option('bracelet','braceletCircuit').count(),0);
  for(const id of ['braceletGoldCuff','braceletGoldChain'])await tryItem('bracelet',id);
  await archive.click();
  for(const id of ['braceletCircuit','braceletMarina','braceletSilverCuff','braceletSilverChain'])await tryItem('bracelet',id);
  await p.locator('[data-save]').click();
  await p.waitForFunction(()=>window.braceletSaved?.bracelet==='braceletSilverChain');
  assert.equal(await option('bracelet','braceletGoldChain').count(),0);
  await p.locator('[data-watch-back]').click();
  await p.waitForFunction(()=>document.querySelector('.garage-character-photo').width===1024);
  await tryItem('bracelet','braceletMarina');
  await tab('Кольца').click();
  await archive.click();
  for(const id of ['goldAces','rubyLion','emeraldCrown','diamondKing'])await tryItem('ring',id);
  await archive.click();
  for(const id of ['onyxLine','redJasper','malachiteOval','meteoriteBlue'])await tryItem('ring',id);
  await p.locator('[data-save]').click();
  await p.waitForFunction(()=>window.braceletSaved?.bracelet==='braceletMarina'&&window.braceletSaved.ring==='meteoriteBlue');
  await p.waitForFunction(()=>document.querySelector('.garage-character-photo').getAttribute('aria-label')?.includes('перстнем'));
  await p.screenshot({path:'output/wardrobe-audit/mobile/'+body+'-ring.png'});
  await tab('Правая рука').click();
  await p.waitForFunction(()=>document.querySelector('.garage-character-photo').getAttribute('aria-label')?.includes('браслетом'));
  await p.screenshot({path:'output/wardrobe-audit/mobile/'+body+'-bracelet.png'});
  assert.equal(await p.evaluate(()=>performance.getEntriesByType('resource').filter(e=>e.name.endsWith('/summer/hand-detail-v3.webp')).length),1);
  await p.locator('[data-wardrobe-family="jewelry"]').click();
  await tab('Перчатки').click();
  await tryItem('gloves','outfit_fisherman_gloves');
  await p.locator('[data-wardrobe-family="jewelry"]').click();
  await tab('Кольца').click();
  await p.locator('.garage-glove-hint button').click();
  await p.waitForFunction(()=>document.querySelector('.garage-character-photo').getAttribute('aria-label')?.includes('перстнем'));
  assert.equal(await p.locator('.garage-glove-hint').count(),0);
  assert.equal(await option('ring','meteoriteBlue').getAttribute('aria-pressed'),'true');
  await p.locator('[data-wardrobe-family="clothes"]').click();
  await tab('Низ').click();
  assert.equal(await option('pants','oliveCargo').count(),0);
  await archive.click();
  await tryItem('pants','oliveCargo');
  await archive.click();
  assert.equal(await option('pants','oliveCargo').getAttribute('aria-pressed'),'true');
  checks++;
}
}}
assert.deepEqual(errors,[]);console.log('PASS '+checks+' mobile checks: three bodies, three sizes, archived and new accessories, alternate trousers, save, wrist zoom and return, no clipping or browser errors');}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
