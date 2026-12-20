'use strict'
// Playwright smoke tests. Only local files and real, published tournament rows.
// Run from repo root after build. No live credentials or external requests.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {chromium,webkit}=require('playwright')
const {ordinary}=require('../lib/entry-cups')
const home=require('../lib/home-cups')
const rows=require('../lib/player-hall-tournament-results.json')
const wins=ordinary(home.cups({accountId:'qa',nick:'ПокерМанки',bound:true},rows))
const out='output/cup-entry'
fs.mkdirSync(out,{recursive:true})
const html=`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">
<body data-view="profile" class="cw-guiding"><script src="/app-hall-trophies.js"></script>
<script>
window.cred={}
window.calls=[]
window.pending={history:[],wins:[]}
window.pokerApiAuthJsonBody=()=>cred
window.Telegram={WebApp:{onEvent:(name,fn)=>window.activate=fn}}
window.pokerSocialRequest=async(endpoint,payload)=>{
 calls.push(payload)
 if(window.offline)throw Error('offline')
 if(payload.action==='prizes-entry')return {accountId:'qa',cups:pending,pending:window.weekly}
 if(payload.action==='cups-seen')return {claimed:true}
 return {hall:{accountId:'qa'}}
}
window.pokerEnsureScriptDomains=async()=>{}
window.pokerPresentNewPrizes=()=>{
 const el=document.createElement('dialog');el.className='aces-celebrate';document.body.append(el);el.showModal();return true
}
</script><script src="/app-villa-entry.js"></script>`
async function test(browser,engine){
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 let loads=0
 await p.route('**/*',route=>{
  const u=new URL(route.request().url())
  if(u.hostname!=='localhost')return route.abort()
  if(u.pathname==='/')return route.fulfill({contentType:'text/html',body:html})
  if(u.pathname.endsWith('.mjs'))loads++
  const file=path.resolve('public','.'+u.pathname)
  if(!file.startsWith(path.resolve('public')+path.sep)||!fs.existsSync(file))return route.abort()
  return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})})
 })
 await p.goto('http://localhost/')
 await p.waitForTimeout(1400)
 assert.equal(await p.evaluate(()=>calls.length),0)
 await p.evaluate(()=>{cred={initData:'telegram'};window.dispatchEvent(new Event('poker-telegram-auth'))})
 await p.waitForTimeout(1500)
 assert.equal(await p.evaluate(()=>calls.length),0)
 await p.evaluate(()=>{document.body.className='pwa-auth-gated'})
 await p.waitForTimeout(1050)
 assert.equal(await p.evaluate(()=>calls.length),0)
 await p.evaluate(()=>{document.body.className=''})
 await p.waitForFunction(()=>calls.length>0)
 assert.equal(loads,0)
 await p.evaluate(items=>{pending.wins=items;window.offline=true;activate()},wins.slice(0,2))
 await p.waitForFunction(()=>calls.length>=2)
 assert.equal(loads,0)
 await p.evaluate(()=>{window.offline=false;window.weekly=true;dispatchEvent(new Event('online'))})
 const dialog=p.locator('.aces-entry-cups[open]')
 await p.locator('.aces-celebrate[open]').waitFor()
 assert.equal(await dialog.count(),0)
 await p.evaluate(()=>{window.weekly=false;document.querySelector('.aces-celebrate').close()})
 await dialog.waitFor()
 assert.equal(await dialog.locator('h2').innerText(),wins[0].history.tournament)
 await dialog.locator('.sound').click()
 if(await p.evaluate(()=>localStorage.getItem('two-aces:cup-sound')!=='off'))await dialog.locator('.sound').click()
 await p.screenshot({path:out+'/'+engine+'-queue.png'})
 await dialog.locator('.skip').click()
 await p.waitForFunction(()=>calls.filter(x=>x.action==='cups-seen').length===2)
 await dialog.waitFor()
 assert.equal(await dialog.locator('.sound').getAttribute('aria-pressed'),'false')
 assert.equal(await dialog.locator('h2').textContent(),wins[1].history.tournament)
 await dialog.locator('.done').click()
 await dialog.waitFor({state:'detached'})
 assert.equal(await dialog.count(),0)
 await p.evaluate(items=>{
  window.weekly=false;cred={pwaSession:'pwa'};pending={history:items,wins:[]}
  dispatchEvent(new Event('poker-auth-changed'))
 },wins.slice(0,5))
 await dialog.waitFor()
 for(let i=0;i<5;i++){
  await dialog.locator('.info').filter({hasText:(i+1)+' из 5'}).waitFor()
  assert.equal(await dialog.locator('img').count(),1)
  assert.equal(await dialog.locator('.done').innerText(),i===4?'Готово':'Следующий кубок')
  if(i<4)await dialog.locator('.done').click()
 }
 assert.equal(await p.locator('.aces-celebrate[open]').count(),0)
 await p.evaluate(()=>{cred={};dispatchEvent(new Event('poker-auth-changed'))})
 await dialog.waitFor({state:'detached'})
 assert.equal(await p.evaluate(()=>document.body.dataset.view),'profile')
 assert.deepEqual(errors,[])
 console.log(engine,'guest, tutorial, gate, empty, offline, retry, queue, skip, mute, weekly handoff, auth switch passed')
 await p.close()
}
;(async()=>{
 for(const [name,engine] of [['chromium',chromium],['webkit',webkit]]){
  const b=await engine.launch()
  try{await test(b,name)}finally{await b.close()}
 }
})().catch(err=>{console.error(err);process.exitCode=1})
