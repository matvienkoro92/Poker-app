const {chromium,webkit}=require('playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const script=fs.readFileSync('app-shell-bootstrap.js','utf8').split('(function recoverClubArt()')[1];
const files=fs.readdirSync('assets').filter(f=>/^achievement-trophy-.*-240\.webp$/.test(f))
  .concat('player-hall/standing-monkey-underwear-v1-384.webp','draw-emerald.webp','draw-violet.webp');
const markup=files.map(f=>'<div class="'+(f.startsWith('draw')?'draw-chest':f.startsWith('player')?'month-podium__portrait':'club-award-art')+'"><img src="/assets/'+f+'"></div>').join('');
(async()=>{
 for(const engine of [chromium,webkit]){
  const browser=await engine.launch();
  try{
   const page=await browser.newPage({viewport:{width:390,height:844}});
   let requests=0;
   page.setDefaultTimeout(5000);
   await page.route('http://club.test/**',r=>{
    const url=new URL(r.request().url());
    if(url.pathname==='/')return r.fulfill({contentType:'text/html',body:'<body></body>'});
    if(!url.pathname.startsWith('/assets/'))return r.fulfill({contentType:'text/css',body:''});
    requests++;
    if(url.searchParams.get('artRetry')!=='2'||url.pathname.includes('missing'))return r.abort();
    return r.fulfill({path:'.'+url.pathname});
   });
   await page.goto('http://club.test/');
   await page.addScriptTag({content:'(function recoverClubArt()'+script});
   for(const path of ['styles-hall-main-players.css','styles-raffles.css'])await page.addStyleTag({path});
   await page.evaluate(html=>document.body.innerHTML=html,markup+'<div class="draw-chest"><img src="/assets/missing.webp"></div>');
   await page.waitForFunction(()=>Array.from(document.images).every(i=>i.dataset.artState==='loading'));
   assert.ok(await page.evaluate(()=>Array.from(document.images).every(i=>getComputedStyle(i).visibility==='hidden')));
   await page.waitForFunction(()=>Array.from(document.images).every(i=>i.src.includes('missing')?i.dataset.artState==='failed':i.naturalWidth&&!i.dataset.artState));
   assert.equal(requests,3*(files.length+1));
   console.log(engine.name(),files.length,'recovered, permanent failure stopped');
  }finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
