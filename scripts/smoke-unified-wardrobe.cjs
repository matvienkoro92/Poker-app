'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{webkit:chromium}=require('playwright');
(async()=>{const b=await chromium.launch();try{const p=await b.newPage({viewport:{width:390,height:844},isMobile:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://wardrobe.test/**',r=>{const f=path.join(process.cwd(),new URL(r.request().url()).pathname);return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({contentType:'text/html',body:'<body></body>'});});await p.goto('https://wardrobe.test/');await p.setContent('<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;background:#10191e;font-family:Arial}dialog.player-hall-dialog{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0}.player-hall__section-panel{position:absolute!important;inset:0!important;max-height:none!important;margin:0!important;padding:0!important}</style><dialog class="player-hall-dialog"><section class="player-hall__section-panel"><div class="garage-workshop" data-focus="suit"></div></section></dialog>');for(const file of ['styles-base.css','styles-player-hall.css','styles-player-lounge.css','styles-garage-technical-menu.css','styles-salon.css'])await p.addStyleTag({path:file});for(const file of ['app-garage-catalog.js','app-garage-workshop.js'])await p.addScriptTag({path:file});await p.evaluate(()=>document.querySelector('dialog').showModal());
p.setDefaultTimeout(5000);
p.on('pageerror',e=>console.error(e.message));
await p.evaluate(()=>{
 const root=document.querySelector('.garage-workshop');
 root.dataset.focus='outfits';
 window.writes=[];
 pokerMountGarageWorkshop(root,{stats:{level:100},grants:['0:outfit'],loadout:{...PokerGarage.defaults,villaKit:{vehicle:3}}},true,async value=>{
  writes.push(value);return {loadout:value};
 });
});
const family=id=>p.locator('[data-wardrobe-family="'+id+'"]').click();
const tab=id=>p.locator('.wardrobe-subtabs [data-kind="'+id+'"]').click();
const cards=p.locator('.look-card');
const save=p.locator('[data-save]');
assert.equal(await p.locator('[data-atelier]').count(),0);
assert.equal(await cards.count(),16);
for(const width of [320,390,440]){
 await p.setViewportSize({width,height:width===320?568:844});
 const first=cards.first();
 assert.ok(await first.locator('small').isVisible());
 assert.ok(await first.evaluate(el=>el.scrollHeight<=el.clientHeight+1));
 assert.ok(await p.locator('.wardrobe-subtabs').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
}
await tab('sets');
assert.equal(await cards.count(),61);
assert.deepEqual(await cards.locator('b').allTextContents(),await p.evaluate(()=>PokerGarage.outfitSets.map(o=>o.title)));
await cards.first().locator('img').evaluate(i=>i.decode());
assert.ok(await p.locator('.look-card img[src]').count()<10);
await cards.first().click();
await save.click();
assert.equal(await p.evaluate(()=>writes[0].suit),'collection_tropical');
assert.ok(await p.evaluate(()=>PokerGarage.atelierIds(writes[0])));
await family('rewards');
for(const id of ['levels','unique','royal','cups']){
 await tab(id);assert.ok(await cards.count()>0,id);
}
await cards.nth(1).click();
assert.ok(await save.isDisabled());
await cards.first().click();
await save.click();
assert.deepEqual(await p.evaluate(()=>writes.at(-1).villaKit),{vehicle:3,outfit:0});
assert.equal(await p.evaluate(()=>writes.at(-1).wardrobePrize),0);
await p.getByText('Мои образы',{exact:true}).click();
await p.getByPlaceholder('Название образа').fill('Чемпион');
await p.getByText('+ Запомнить текущий образ',{exact:true}).click();
await p.locator('.ac-panel').getByText('Чемпион',{exact:true}).waitFor();
await p.locator('.ac-panel[open]').evaluate(el=>el.close());
await family('outfits');
await tab('saved');
assert.equal(await cards.count(),2);
await tab('outfits');
await p.locator('[data-choice="outfits:tourist"]').click();
await save.click();
assert.equal(await p.evaluate(()=>writes.at(-1).wardrobePrize),null);
await tab('saved');
await cards.nth(1).click();
await save.click();
assert.equal(await p.evaluate(()=>writes.at(-1).wardrobePrize),0);
assert.deepEqual(errors,[]);
console.log('PASS unified wardrobe, lazy previews, unlocks, mixing and named looks');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
