'use strict';
// Run from the project root. Exercise the real Canvas layers and the mobile textures.
const {webkit}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');

async function checkFit(body){
  const G=window.PokerGarage;
  const image=G.wardrobeImage('body',body);
  const base={...G.defaults,body,suit:'none',pants:'blackDenim',gloves:'none',watch:'none',ring:'none',bracelet:'none'};
  const shirts=G.items.filter(it=>it.kind==='suit'&&G.curatedWardrobeItem(it));
  const detailLoads=()=>performance.getEntriesByType('resource').filter(e=>e.name.endsWith('/summer/hand-detail-v3.webp')).length;
  const problems=[];
  if(!G.compactHallArt)throw Error('Mobile assets were not selected');
  await G.loadWardrobe(base);
  await image.decode();
  const anchors=[0,1].map(side=>Math.round(G.characterJewelryFit(body,side,'bracelet').x));
  const strip=(canvas,x)=>canvas.getContext('2d').getImageData(x-64,679,128,126).data;
  const bare=G.renderCharacter(image,base);
  const reference=anchors.map(x=>strip(bare,x));
  for(const {id:suit} of shirts){
    const look={...base,suit};
    await G.loadWardrobe(look);
    const art=G.renderCharacter(image,look);
    if(art.width!==1024||art.height!==1536)throw Error('Invalid full portrait size');
    for(const [side,x] of anchors.entries()){
      const pixels=strip(art,x);
      let narrowest=128,outside=0;
      for(let y=0;y<126;y++){
        let worn=0;
        for(let i=(y*128)*4+3;i<((y+1)*128)*4;i+=4){
          if(pixels[i]>128)worn++;
          // The garment ends above the palm. No second wrist may project beyond it.
          if(y+679>=764&&pixels[i]>128&&reference[side][i]<32)outside++;
        }
        narrowest=Math.min(narrowest,worn);
      }
      if(narrowest<36||outside>4)problems.push({suit,side,narrowest,outside});
    }
  }
  if(detailLoads()!==1)throw Error('Stage 7 requires one shared full-resolution hand plate');
  const fisherman=G.outfitLoadout(base,'fisherman');
  const preview=async(look,slot)=>{
    const canvas=document.createElement('canvas');
    const config={...look,detailHand:true};
    await G.loadWardrobe(config);
    G.paintHandPreview(canvas,config,slot);
    const w=slot==='bracelet'?720:660,h=slot==='bracelet'?960:slot==='ring'?750:990;
    if(canvas.width!==w||canvas.height!==h)throw Error('Wrong preview size for '+slot);
    return canvas.getContext('2d').getImageData(0,0,w,h).data;
  };
  const clean={...fisherman,ring:'malachiteOval',gloves:'none'};
  const hand=await preview(clean,'ring');
  const changed=await preview({...clean,pants:'blackDenim'},'ring');
  if(hand.some((v,i)=>v!==changed[i]))throw Error('Trousers affected the ring close-up');
  const wearing={...base,suit:'charcoalBusiness'};
  const watches=G.items.filter(it=>it.kind==='watch'&&it.id!=='none'&&G.curatedWardrobeItem(it)).map(it=>it.id);
  for(const [slot,ids] of Object.entries({
    ring:['onyxLine','redJasper','malachiteOval','meteoriteBlue','polaris'],
    bracelet:['braceletCircuit','braceletMarina','braceletLagoon'],watch:watches
  })){
    const empty=await preview(wearing,slot);
    for(const id of ids){
      const worn=await preview({...wearing,[slot]:id},slot);
      let visible=0;
      for(let i=0;i<worn.length;i+=4){
        if(Math.abs(worn[i]-empty[i])+Math.abs(worn[i+1]-empty[i+1])+Math.abs(worn[i+2]-empty[i+2])>40)visible++;
      }
      if(visible<500)problems.push({id,visible});
    }
  }
  const platinum=await preview({...wearing,watch:'diamondRoyal'},'watch');
  const champion=await preview({...wearing,villaKit:{watch:7}},'watch');
  let distinct=0;
  for(let i=0;i<platinum.length;i+=4){
    if(Math.abs(platinum[i]-champion[i])+Math.abs(platinum[i+1]-champion[i+1])+Math.abs(platinum[i+2]-champion[i+2])>40)distinct++;
  }
  if(distinct<500)problems.push({id:'royalMonth',distinct});
  if(detailLoads()!==1)throw Error('The detail texture should load once on demand');
  return {count:shirts.length,watchCount:watches.length,problems};
}

(async()=>{
  const browser=await webkit.launch();
  try{
    for(const body of ['bodySlim','bodyNormal','bodyBelly']){
      const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.route('https://wardrobe.test/**',r=>{
        const url=new URL(r.request().url());
        if(url.pathname==='/')return r.fulfill({contentType:'text/html',body:'<meta name="viewport" content="width=device-width,initial-scale=1"><body></body>'});
        const f=path.join(process.cwd(),url.pathname);
        return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:404,body:''});
      });
      await page.goto('https://wardrobe.test/');
      await page.addScriptTag({path:'app-garage-catalog.js'});
      const {count,watchCount,problems}=await page.evaluate(checkFit,body);
      assert.ok(count>0);
      assert.deepEqual(errors,[]);
      assert.deepEqual(problems,[]);
      console.log('PASS',body,count,'tops,',watchCount,'watches, both wrists, hand layers, accessories and texture loading');
      await page.close();
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
