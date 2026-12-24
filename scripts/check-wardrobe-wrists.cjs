'use strict';
// Check the actual composite, including bare wrists after removing gloves.
// Jewelry would hide gaps, so leave it off for these checks.
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true});
  const failures=[];
  page.on('pageerror',e=>failures.push(e.message));
  await page.route('https://fit.test/**',r=>{
   const name=new URL(r.request().url()).pathname;
   if(name==='/')return r.fulfill({contentType:'text/html',body:'<body></body>'});
   const file=path.join(process.cwd(),name);
   if(fs.existsSync(file))return r.fulfill({path:file});
   failures.push(name);return r.fulfill({status:404});
  });
  await page.goto('https://fit.test/');
  await page.addScriptTag({path:'app-garage-catalog.js'});
  const results=await page.evaluate(async()=>{
   const G=PokerGarage,source=new Image();
   source.src=G.characterBasePath;
   await source.decode();
   const themes=G.themedOutfits.filter(o=>!o.hidden).sort((a,b)=>b.level-a.level);
   const sets=[...themes,...Array(10).fill(null),...G.outfitSets];
   const options=new Set(['none',...themes.map(o=>o.pieces.gloves).filter(Boolean)]);
   const issues=[];
   let renders=0;
   for(const [index,set] of sets.entries()){
    if(!set)continue;
    for(const [b,[body]] of G.bodyTypes.entries()){
     for(const gloves of options){
      const look={...G.defaults,...set.pieces,body,gloves,watch:'none',bracelet:'none',carry:'none',atelier:Array(4).fill(index).join(',')};
      await G.loadWardrobe(look);
      const art=G.renderCharacter(source,look);
      if(art.width!==1024||art.height!==1536)throw Error('Unexpected dimensions for '+set.id);
      renders++;
      const pixels=art.getContext('2d').getImageData(0,717,1024,120).data;
      // The wrist centre moves with body type. A thin transparent
      // horizontal cut, even one row high, fails this measurement.
      for(const side of [0,1]){
       const mid=[108,88,64][b]*3;
       for(let y=0;y<120;y++){
        let opaque=0;
        for(let x=mid-52;x<mid+52;x++){
         if(pixels[(y*1024+(side?1023-x:x))*4+3]>120)opaque++;
        }
        if(opaque<16){issues.push({set:set.id,body,gloves,side,y:y+717,opaque});break}
       }
      }
     }
    }
   }
   return {issues,renders};
  });
  assert.deepEqual([...failures,...results.issues],[]);
  console.log('PASS',results.renders,'outfit/body/glove renders, both wrists');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
