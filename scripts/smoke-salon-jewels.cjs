'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--enable-unsafe-swiftshader']});try{const p=await b.newPage({viewport:{width:390,height:844},isMobile:true});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://wardrobe.test/**',r=>{const f=path.join(process.cwd(),new URL(r.request().url()).pathname);return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({contentType:'text/html',body:'<body></body>'});});await p.goto('https://wardrobe.test/');await p.setContent('<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;background:#10191e;font-family:Arial}dialog.player-hall-dialog{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0}.player-hall__section-panel{position:absolute!important;inset:0!important;max-height:none!important;margin:0!important;padding:0!important}</style><dialog class="player-hall-dialog"><section class="player-hall__section-panel"><div class="garage-workshop" data-focus="suit"></div></section></dialog>');for(const file of ['styles-base.css','styles-player-hall.css','styles-player-lounge.css','styles-garage-technical-menu.css','styles-salon.css'])await p.addStyleTag({path:file});for(const file of ['app-garage-catalog.js','app-garage-workshop.js'])await p.addScriptTag({path:file});await p.evaluate(()=>document.querySelector('dialog').showModal());
p.setDefaultTimeout(5000);
for(const [kind,id] of [['watch','rolexDayDate'],['ring','monthChampion']]){
 await p.evaluate(({kind,id})=>{
  const G=PokerGarage,old=document.querySelector('.garage-workshop'),root=old.cloneNode(false);
  old.replaceWith(root);root.dataset.focus=kind;
  const sets=G.themedOutfits.filter(o=>!o.hidden).sort((a,b)=>b.level-a.level);
  const index=sets.findIndex(o=>o.id==='agent');
  const look={...G.defaults,...sets[index].pieces,atelier:Array(4).fill(index).join(','),gloves:'none',watch:'rolexDayDate'};
  if(!G.atelierIds(look))throw Error('Atelier preview required');
  pokerMountGarageWorkshop(root,{stats:{level:100},loadout:look},true,async()=>{throw Error('Unexpected save')});
 },{kind,id});
 await p.locator('[data-choice="'+kind+':'+id+'"]').click();
 const gallery=p.locator('[data-salon] .garage-jewel-open');
 await gallery.waitFor();
 await p.waitForTimeout(800);
 await p.screenshot({path:'output/wardrobe-audit/mobile/'+id+'-salon.png'});
 await gallery.click();
 const modal=p.locator('dialog.garage-jewel');
 await modal.locator('canvas').waitFor();
 await modal.screenshot({path:'output/wardrobe-audit/mobile/'+id+'-3d.png'});
 await modal.getByLabel('Увеличить').click();
 await p.mouse.move(160,400);await p.mouse.down();await p.mouse.move(210,410,{steps:5});await p.mouse.up();
 await p.keyboard.press('Escape');
 await modal.waitFor({state:'detached'});
 assert.equal(await p.locator('dialog.player-hall-dialog[open]').count(),1);
 await p.locator('[data-watch-back]').click();await p.waitForTimeout(1000);
 await p.screenshot({path:'output/wardrobe-audit/mobile/'+id+'-full.png'});
}
await p.evaluate(async()=>{
 const G=PokerGarage,base=new Image();
 base.src=G.characterBasePath;
 await base.decode();
 const sets=G.themedOutfits.filter(o=>!o.hidden).sort((a,b)=>b.level-a.level);
 const i=sets.findIndex(o=>o.id==='agent');
 for(const body of ['bodySlim','bodyNormal','bodyBelly']){
  for(const necklace of ['goldPendant','acesPendant','spadeDiamond','crownPendant']){
   const look={...G.defaults,...sets[i].pieces,body,necklace,carry:'none',atelier:Array(4).fill(i).join(',')};
   await G.loadWardrobe(look);
   const plate=G.renderCharacter(base,look);
   const label=body+' '+necklace;
   if(!plate.pendant)throw Error('Missing pendant layer '+label);
   const {paint,left,top}=plate.pendant;
   const patch=paint(0);
   if(left<0||top<0||left+patch.width>plate.width||top+patch.height>plate.height)throw Error('Clipped pendant '+label);
   const center=patch.toDataURL();
   if(paint(.06).toDataURL()===center)throw Error('Static pendant '+label);
   if(paint(0).toDataURL()!==center)throw Error('Pendant leaves a trail '+label);
  }
 }
});
assert.deepEqual(errors,[]);
console.log('PASS Salon jewelry');
}finally{await b.close()}})()
