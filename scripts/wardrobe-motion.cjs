const {chromium}=require("playwright"),fs=require('fs'),path=require('path');
(async()=>{let b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});try{
let p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
p.on('pageerror',e=>{throw e})
await p.route('https://test.local/**',r=>{let u=new URL(r.request().url()),f=path.join(process.cwd(),u.pathname);if(u.pathname==='/')return r.fulfill({contentType:'text/html',body:'<meta name="viewport" content="width=device-width,initial-scale=1"><body></body>'});if(!fs.existsSync(f)){console.log('missing',u.pathname);return r.fulfill({status:404})}return r.fulfill({path:f})})
await p.route('**/api/users*',r=>r.fulfill({json:{ok:true,userId:'test'}}));await p.goto('https://test.local/');await p.addScriptTag({path:'app-garage-catalog.js'})
for(const file of ['styles-base.css','styles.css','styles-player-hall.css','styles-player-lounge.css'])await p.addStyleTag({content:fs.readFileSync(file,'utf8').replace(/@import[^;]+;/g,'')})
await p.addScriptTag({path:'app-garage-workshop.js'})
p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,400))});await p.addScriptTag({content:fs.readFileSync('app-garage-showcase.js','utf8').replaceAll('.catch(()=>{','.catch(e=>{console.error(e.stack);')})
const G=require(process.cwd()+'/app-garage-catalog'),P=require(process.cwd()+'/lib/player-garage')
await p.exposeFunction('storeLook',v=>G.savedLoadout(JSON.parse(JSON.stringify(P.chooseScoped(v,{stats:{level:100}},G.defaults,'character'))),{level:100}))
await p.evaluate(()=>{window.__pokerTelegramAuth={status:'verified'};document.body.innerHTML='<div class="player-hall-dialog player-hall" style="position:fixed;inset:0;display:block;width:390px;height:844px"><div class="player-hall__section-panel" style="position:absolute;inset:0;height:844px;max-height:844px;width:390px;padding:0"><div class="garage-workshop garage-workshop--wardrobe" style="height:844px;width:390px" data-focus="suit"></div></div></div>';pokerMountGarageWorkshop(document.querySelector('.garage-workshop'),{stats:{level:100},loadout:{...PokerGarage.defaults,body:'bodyNormal',...PokerGarage.outfitSets[11].pieces,atelier:'37,37,37,37',ring:'malachiteOval',watch:'rolexDaytona',bracelet:'braceletSilverChain'}},true,async v=>{window.saved=await storeLook(v);return {loadout:window.saved,stats:{level:100}}})})
const assert=require('node:assert/strict')
await p.waitForFunction(()=>document.querySelector('.garage-character-photo')?.stopFitting)
const sample=()=>p.locator('.garage-character-photo').evaluate(c=>{
 const dst=document.createElement('canvas');dst.width=342;dst.height=522
 const ctx=dst.getContext('2d')
 function zones(image){
  ctx.clearRect(0,0,342,522);ctx.drawImage(image,0,0,342,522)
  return [[0,0,342,110],[0,110,342,134],[0,245,342,86],[0,460,342,62]].map(r=>{
   const data=ctx.getImageData(...r).data
   return data.reduce((a,v)=>Math.imul(a^v,16777619),2166136261)
  })
 }
 return {live:zones(c),still:zones(c.fittingSource)}
})
await p.waitForTimeout(500)
const a=await sample()
await p.waitForTimeout(770)
const b2=await sample()
assert.deepEqual(a.still,b2.still)
assert.equal(a.live[3],b2.live[3],'shoe contact shifted')
for(let i=0;i<3;i++)assert.notEqual(a.live[i],b2.live[i],'no motion in region '+i)
await p.emulateMedia({reducedMotion:'reduce'})
await p.waitForFunction(()=>!document.querySelector('.garage-character-photo').stopFitting)
await p.waitForTimeout(250)
const rest=await sample()
assert.deepEqual(rest.live,rest.still)
console.log('Motion, fixed feet, source integrity and reduced motion OK')
}finally{await b.close()}})()
