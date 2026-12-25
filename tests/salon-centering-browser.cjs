'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
(async()=>{
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:375,height:740}});
  const failures=[];
  page.on('pageerror',err=>failures.push(err.message));
  await page.route('http://salon.test/**',route=>{
   const url=new URL(route.request().url());
   if(url.pathname==='/')return route.fulfill({contentType:'text/html',body:'<meta charset="utf-8"><main data-focus="outfits"></main>'});
   if(/^\/villa-collections\/(look-\d+|royal|knockout-500)\.webp$/.test(url.pathname))failures.push(url.pathname);
   return route.fulfill({path:path.join(root,url.pathname)});
  });
  await page.goto('http://salon.test/');
  for(const name of ['bicycle-catalog','scooter-catalog','garage-catalog','garage-workshop'])
   await page.addScriptTag({url:'/app-'+name+'.js'});
  const result=await page.evaluate(async()=>{
   const G=PokerGarage,rows=await (await fetch('/assets/player-hall/atelier/catalog.json')).json();
   const recipes=[...G.themedOutfits.filter(o=>!o.hidden).sort((a,b)=>b.level-a.level),...Array(10).fill(null),...G.outfitSets];
   const image=new Image();image.src=G.characterBasePath;await image.decode();
   const errors=[];let count=0;
   for(const [id,row] of rows.entries()){
    if(id===16)continue;
    for(const [body] of G.bodyTypes){
     const v={...G.defaults,body};
     if(id>=17&&id<=25)v.villaKit={outfit:id-17};
     else Object.assign(v,recipes[id].pieces,{atelier:Array(4).fill(id).join(',')});
     await G.loadWardrobe(v);
     const art=G.renderCharacter(image,v);
     if(id<16||id>=26){
      const stale={...v,atelier:id===0?'1,1,1,1':'0,0,0,0'};
      await G.loadWardrobe(stale);
      const restored=G.renderCharacter(image,stale);
      if(!restored.headAnchor||restored.headAnchor.x!==art.headAnchor?.x)throw Error('Stale outfit '+row[1]+' '+body);
     }
     if(!art.headAnchor)throw Error('Missing anchor '+row[1]+' '+body);
     const center=Math.round((171+art.headAnchor.x)*1024/342);
     const a=art.getContext('2d').getImageData(0,170,1024,215).data;
     let gap=0;
     for(let y=0;y<215;y++){
      let width=0;
      for(let x=center-37;x<center+37;x++)if(a[(y*1024+x)*4+3]>100)width++;
      if(width<36)gap++;
     }
     const mid=[];
     for(let y=162;y<215;y++){
      let l=0,r=1023;
      while(l<1024&&a[(y*1024+l)*4+3]<120)l++;
      while(r>l&&a[(y*1024+r)*4+3]<120)r--;
      mid.push((l+r)/2);
     }
     const drift=Math.abs(mid.sort((a,b)=>a-b)[26]-center);
     if(gap||drift>12)errors.push([row[1],body,gap,drift]);
     count++;
    }
   }
   const fish=G.themedOutfits.find(o=>o.level===40);
   const v={...G.defaults,...fish.pieces,atelier:'0,0,0,0'};
   await G.loadWardrobe(v);
   if(!G.renderCharacter(image,v).headAnchor)throw Error('stale atelier');
   return {count,errors};
  });
  assert.deepEqual(result.errors,[]);
  assert.deepEqual(failures,[]);
  console.log('Checked',result.count,'portraits');
 }finally{await browser.close()}
})();
