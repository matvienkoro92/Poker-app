'use strict';
const { chromium }=require('playwright');
const fs=require('node:fs'), assert=require('node:assert/strict');
const sources=fs.readFileSync('index.html','utf8').match(/<(?:script|link) [^>]*data-poker-lazy-domain="[^"]*(?:home-news-feed|home-news-modal|news-portraits)[^"]*"[^>]*>(?:<\/script>)?/g).join('\n');
(async()=>{
 const b=await chromium.launch();
 try{
  for(const warm of [false,true]){
   const p=await b.newPage({viewport:{width:390,height:844}});
   const errors=[];
   p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack?.slice(0,300))});p.on('console',m=>{if(m.type()==='warning')console.log(m.text().slice(0,180))});
   let release;
   const gate=new Promise(resolve=>{release=resolve;});
   await p.route('**/*',async r=>{
    const path='.'+new URL(r.request().url()).pathname;
    if(path==='./')return r.fulfill({contentType:'text/html',body:'<meta charset="utf-8">'+sources+'<body data-view="home"><script>window.pokerLoadTournamentBetHome=window.pokerLoadPublicLevelRows=()=>new Promise(()=>{})</script><nav class="bottom-nav"><button class="bottom-nav__item" data-club-news-open>Победы клуба</button><button data-view-target="home">Главная</button></nav><script src="/app-lazy-loader.js"></script>'});
    if(path==='./app-garage-showcase.js')await gate;
    return fs.existsSync(path)&&fs.statSync(path).isFile()?r.fulfill({path}):r.abort();
   });
   await p.goto('https://club.test/');
   p.setDefaultTimeout(4000);
   if(warm)await p.evaluate(()=>window.pokerEnsureScriptDomains(['home-news-feed']));
   await p.click('[data-club-news-open]');
   assert.ok(await p.isVisible('#clubNewsOpening'),JSON.stringify(errors));
   release();
   await p.waitForSelector('#homeFriendNewsModal:not([hidden])');
   await p.waitForSelector('#homeFriendNewsList .awards-header');
   assert.equal(await p.isVisible('#clubNewsOpening'),false);
   assert.deepEqual(errors,[]);
   console.log('PASS first click',warm?'badge loaded':'cold');
   await p.close();
  }
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
