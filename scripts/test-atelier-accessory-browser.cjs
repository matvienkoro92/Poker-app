'use strict';
const {chromium}=require('playwright');
const path=require('node:path');
const assert=require('node:assert/strict');

(async()=>{
 const root=path.resolve(__dirname,'..',process.argv.includes('--built')?'public':'.');
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://closet.test/**',route=>{
   const name=new URL(route.request().url()).pathname.slice(1);
   return name?route.fulfill({path:path.resolve(root,name)}):route.fulfill({contentType:'text/html',body:'<body></body>'});
  });
  await page.goto('https://closet.test/');
  await page.addScriptTag({url:'/app-garage-catalog.js'});
  const count=await page.evaluate(async()=>{
   const G=PokerGarage,sets=[...G.themedOutfits.filter(o=>!o.hidden).sort((a,b)=>b.level-a.level),...Array(10).fill(null),...G.outfitSets];
   const draw=async v=>{
    await G.loadWardrobe(v);
    const c=G.renderCharacter(null,v);
    if(c?.width!==1024||c.height!==1536||!c.motionHands)throw Error('Lost atelier '+v.atelier);
    return c;
   };
   let checked=0;
   for(const [body] of G.bodyTypes)for(const id of [8,14,37,38,49]){
    const v={...G.defaults,...sets[id].pieces,body,hat:'none',glasses:'none',helmet:'none',
      atelier:[26,id,id,id].join(','),gloves:'none',watch:'none',bracelet:'none',ring:'none',belt:'none',carry:'none',necklace:'none'};
    const base=await draw(v);
    const region=(c,y,h)=>c.getContext('2d').getImageData(0,y,1024,h).data;
    const torso=region(base,400,645),face=region(base,0,320);
    for(const obj of [{glasses:'aviatorGold'},{helmet:'club'},{helmet:'ruby',visor:'closed'}]){
     const art=await draw({...v,...obj});
     if(!region(art,0,320).some((n,i)=>n!==face[i]))throw Error('Invisible head gear '+JSON.stringify(obj));
     if(region(art,400,645).some((n,i)=>n!==torso[i]))throw Error('Clothing moved '+id);
    }
    const look={...v,watch:'steelBlue',ring:'rubyLion',bracelet:'braceletGoldChain',belt:'leatherBrown',necklace:'acesPendant'};
    const art=await draw(look);
    const px=art.getContext('2d');
    for(const x of art.motionHands.slice(0,2)){
     const strip=px.getImageData(Math.round(x*1024/342)-10,757,20,60).data;
     for(let row=0;row<60;row++){
      let solid=0;
      for(let j=0;j<20;j++)if(strip[(row*20+j)*4+3]>160)solid++;
      if(solid<12)throw Error('Wrist gap '+[body,id,x,row]);
     }
    }
    const carried=await draw({...v,carry:'chipCase'});
    const edge=carried.getContext('2d').getImageData(0,875,2,350).data;
    if(edge.some((value,j)=>j%4===3&&value>180))throw Error('Clipped case '+body+' '+id);
    for(const slot of ['watch','ring','bracelet']){
     const cv=document.createElement('canvas');
     G.paintHandPreview(cv,look,slot);
     if(cv.width!==880||cv.height!==1120)throw Error('Lost detail view '+slot);
    }
    const cane=await draw({...look,carry:'spadeCane'});
    const chest=region(art,350,240);
    if(region(cane,350,240).some((n,i)=>n!==chest[i]))throw Error('Pendant changed with cane '+[body,id]);
    const glove={...look,gloves:'outfit_space_gloves'};
    const hand=region(await draw(glove),735,310);
    if(region(await draw({...glove,ring:'none'}),735,310).some((n,i)=>n!==hand[i]))throw Error('Ring over glove '+[body,id]);
    checked++;
   }
   return checked;
  });
  assert.equal(count,15);
  assert.deepEqual(errors,[]);
  console.log('PASS accessory placement, head changes and wrist zoom on three builds');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
