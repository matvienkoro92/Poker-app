'use strict'
// Standalone mobile integration test. Serve the repository locally and stub
// the account and API only. No credentials, real accounts or external traffic.
const {webkit}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path')
const rows=require('../lib/villa-level-inventory')(100)
const games=require('../lib/level-game-rewards').gameLevelRewards()
const index=fs.readFileSync('index.html','utf8')
const tags=index.match(/<script[^>]+app-(?:garage-catalog|garage-workshop|news-portrait-catalog|player-hall|scooter-catalog|bicycle-catalog)\.js[^>]*><\/script>/g).join('\n')

async function run(){
 const browser=await webkit.launch()
 try{
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('**/*',r=>{
   const u=new URL(r.request().url()),f=path.join(process.cwd(),u.pathname.replace('panorama-v5-hd','panorama-v6-mobile'))
   if(u.hostname!=='test.local')return r.abort()
   if(u.pathname==='/')return r.fulfill({contentType:'text/html',body:'<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+tags+'</head><body data-view="home"><div id="profileActivity"></div></body></html>'})
   return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f,...(f.endsWith('.mjs')?{contentType:'text/javascript'}:{})}):r.fulfill({status:404,body:''})
 })
 await page.goto('https://test.local/')
 for(let name of ['styles-base.css','styles-player-hall.css','styles-player-lounge.css','styles-garage-technical-menu.css','styles-profile-layout.css'])await page.addStyleTag({path:name})
 await page.addScriptTag({path:'app-lazy-loader.js'})
 await page.evaluate(async rows=>{
  window.seenActions=[];window.pokerSocialRequest=async(k,p)=>{seenActions.push(p);return {ok:true}}
  await window.pokerEnsureScriptDomains(['prize-presentation','reward-catalogs'])
  let account=0
  window.testHall=(level,from=level-1)=>{
    const snap=n=>({level:n,milestones:[],counts:Array(8).fill(0),wins:0,months:[],absolute:false})
    return {accountId:'test'+(++account),nick:'Проверка',self:true,linked:true,garage:{stats:{level},catalog:PokerGarage.catalog({level}),loadout:{...PokerGarage.defaults,body:'bodyNormal',ring:'none',bracelet:'none'}},collections:{...snap(level),levelInventory:rows.filter(r=>r.level<=level),seen:snap(from),grants:[]}}
  }
  window.delay=t=>new Promise(r=>setTimeout(r,t))
 },rows)
 await page.addStyleTag({content:'body{margin:0;min-height:100dvh;background:#09211d url(./assets/player-hall/friends-hall-garage-panorama-v6-mobile.webp) left center / auto 100% no-repeat;font-family:Inter,Arial,sans-serif} dialog{box-sizing:border-box}'})
 await page.evaluate(()=>{
  window.episode=(n,from=n-1)=>{
    const hall=window.currentHall={...testHall(n,from),featured:[],shelves:{cups:[],achievements:[]},items:[],goals:[],themes:[],wins:0,version:1,theme:'walnut',lounge:{available:false},selectedTransport:'kart',achievementProgress:[],levelProgress:{level:n,xp:50,target:100}}
    Object.assign(hall.collections,{kit:{},equipped:{arms:[[],[]],ring:null},levelVehicles:PokerGarage.levelVehicles.filter(i=>i.level<=n)})
    Object.assign(hall.garage.loadout,{suit:n<26?'stussyBasicTee':'charcoalBusiness',pants:'blackDenim',shoes:'blackOxford'})
    window.__pokerTelegramAuth={status:'verified'}
    window.pokerSocialRequest=async(k,p)=>{seenActions.push(p);return {ok:true,hall}}
    return pokerPresentNewPrizes(hall)
  }
 })

 const cold=await page.evaluate(()=>typeof window.pokerPrepareHallCharacter)
 assert.equal(cold,'undefined')
 await page.addScriptTag({path:'app-profile.js'})
 for (const [width,height] of [[320,568],[390,844],[440,956]]){
   await page.setViewportSize({width,height})
   await page.evaluate(()=>episode(15))
   await page.locator('.level-art-player').waitFor({timeout:15000})
   const checkButtons=async()=>page.evaluate(()=>{
     const d=document.querySelector('.level-celebration[open]')
     const buttons=[...d.querySelectorAll('footer button')]
     return buttons.length===2&&buttons.every(button=>{
       const b=button.getBoundingClientRect()
       return b.height>0&&b.top>=0&&b.bottom<=innerHeight+1&&b.right<=innerWidth+1&&b.left>=0&&
         button.contains(document.elementFromPoint(b.left+b.width/2,b.top+b.height/2))
     })
   })
   assert.ok(await checkButtons(),'cold footer '+width)
   await page.locator('.level-inventory>summary').click()
   await page.locator('.level-inventory [data-level-pack="game-Нарды"] summary').first().click()
   await page.locator('.level-inventory [data-part="Поля"] summary').click()
   await page.locator('.level-sheet').evaluate(el=>{el.scrollTop=el.scrollHeight})
   assert.ok(await checkButtons(),'expanded footer '+width)
   await page.locator('.level-dismiss').click()
   const scrolling=await page.evaluate(async games=>{
     document.querySelector('#profileLevelRewards')?.remove()
     profileLevelRewardsSelected=0
     profileLevelRewardsGameItems=games
     profileLevelRewardsRaffles=[]
     profilePublicShowcaseStatus={level:14}
     profileRenderLevelRewards(profilePublicShowcaseStatus)
     document.querySelector('[data-level-rewards-open]').click()
     await delay(80)
     let d=document.querySelector('#profileLevelRewards dialog[open]')
     d.querySelector('[data-level-pack="game-Нарды"] summary').click()
     d.querySelector('[data-part="Поля"] summary').click()
     await delay(80)
     d.scrollTop=370
     await delay(80)
     const before=d.scrollTop
     profileLevelRewardsRaffles=[{accessLevel:15,title:'test'}]
     profileRenderLevelRewards(profilePublicShowcaseStatus)
     d=document.querySelector('#profileLevelRewards dialog[open]')
     await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(done))))
     const state=[before,d.scrollTop,d.querySelectorAll('details[open]').length]
     d.close()
     return state
   },games)
   assert.ok(scrolling[0]>0)
   assert.deepEqual(scrolling,[scrolling[0],scrolling[0],2])
   await page.evaluate(()=>episode(17))
   assert.match(await page.locator('.level-brief').innerText(),/Оникс/)
   assert.equal(await page.locator('.level-celebration[open]').count(),0)
   await page.evaluate(()=>document.querySelector('.level-brief').remove())
   for(const n of [30,100]){
     await page.evaluate(n=>episode(n),n)
     const selector=n===30?'.level-art-jewel.is-ready':'.level-art-player'
     await page.locator(selector).waitFor({timeout:15000})
     if(n===100)await page.locator('.level-art-model.is-ready').waitFor({timeout:15000})
     assert.ok(await checkButtons(),'footer '+width+' at '+n)
     await page.locator('.level-dismiss').click()
     assert.equal(await page.evaluate(()=>pokerPresentNewPrizes(currentHall)),false)
   }
   console.log('PASS',width,'cold launch, rewards, buttons and scroll',scrolling)
 }
 assert.equal(await page.evaluate(()=>seenActions.filter(a=>a.action==='prizes-seen').length),12)
 for(const [n,choice,suit] of [
   [3,'watch:goldClassic'],[30,'bracelet:braceletMarina'],
   [33,'carry:whisky'],[58,'carry:havana'],[83,'carry:chipCase'],[94,'carry:spadeCane'],
   [85,'outfits:emir','club_emir'],[95,'outfits:don','club_don'],
   [65,'ring:malachiteOval','club_skipper'],[90,'ring:meteoriteBlue','club_miami'],
   [100,'outfits:acesLegend','club_acesLegend']
 ]){
   await page.evaluate(n=>{seenActions.length=0;episode(n)},n)
   if(n===3)await page.waitForFunction(()=>document.querySelector('canvas.level-art-jewel')?.width===512)
   if(n===30)await page.locator('[data-prize-index="1"]').click()
   await page.locator('.level-primary').click()
   await page.locator('[data-choice="'+choice+'"][aria-pressed=true]').waitFor({timeout:20000})
   assert.equal(await page.evaluate(()=>seenActions.some(a=>a.action==='save')),false)
   await page.locator('[data-garage-workshop] [data-save]').click()
   const saves=await page.evaluate(()=>seenActions.filter(a=>a.action==='save'))
   assert.equal(saves.length,1)
   const [slot,id]=choice.split(':')
   if(slot!=='outfits')assert.equal(saves[0].garage[slot],id)
   if(suit)assert.equal(saves[0].garage.suit,suit)
   await page.evaluate(()=>pokerVillaDialog.close())
   await page.waitForTimeout(100)
   console.log('PASS',n,choice,'fitted before save')
 }
 await require('./smoke-study-rewards.cjs')(page)
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
