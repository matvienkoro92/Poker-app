'use strict'
// Run after npm run build. All requests are intercepted and storage stays in memory.
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict')
const social=require('../lib/club-social'),store=new Map(),id='ID000001'
social.memberProfile=async()=>({bound:true,nick:'ПокерМанки',level:81,accountId:id})
social.redis=async commands=>commands.map(([cmd,k,a,b,c,d])=>{
 if(cmd==='SET'){store.set(k,a);return 'OK'}
 if(cmd==='EVAL'&&b==='poker_app:player_hall:'+id){assert.equal(store.get(b)||'',c);store.set(b,d);return 1}
 if(cmd==='SMEMBERS')return []
 return store.get(k)||null
})
fs.mkdirSync('output',{recursive:true})
const h=require('../lib/player-hall')
;(async()=>{const b=await require('playwright').chromium.launch()
try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true})
 p.setDefaultTimeout(24000)
 p.on('pageerror',e=>console.log('error',e.message.slice(0,100)))
 await p.route('**/*',async r=>{
  const u=new URL(r.request().url())
  if(u.hostname!=='localhost')return r.abort()
  if(u.pathname==='/api/player-hall'){
   const body=r.request().postDataJSON();console.log(body.action)
   const result=body.action==='cups'?{items:require('../lib/home-cups').cups(await social.memberProfile(),require('../lib/player-hall-tournament-results.json')),linked:true,collections:(await h.read(id,true)).collections}:body.action==='prizes-entry'?{accountId:id,...await h.prizeStatus(id),cups:{history:[],wins:[]}}:body.action==='prizes-seen'?await h.acknowledge(id,body.snapshot):body.action==='showcase'?{showcase:await h.showcase(id,true)}:{hall:body.action==='save'?await h.save(id,body):await h.read(id,true)}
   console.log('done',body.action,result.hall?.version);return r.fulfill({json:{ok:true,...result}})
  }
  const f=path.resolve('public','.'+(u.pathname==='/'?'/index.html':u.pathname))
  return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.abort()
 })
 await p.goto('http://localhost/')
 await p.waitForTimeout(1000)
 await p.evaluate(()=>{window.pokerApiAuthJsonBody=a=>({...a,initData:'test'});window.getApiBase=()=>location.origin;window.__pokerTelegramAuth={status:'verified',user:{id:123456,first_name:'Test'}};window.pokerApiHasCredential=()=>true;window.__pokerHomeAuthResolved=true;window.dispatchEvent(new Event('poker-auth-changed'))})
 await p.locator('.aces-celebrate').waitFor()
 await p.waitForTimeout(900)
 await p.locator('.aces-celebrate').screenshot({path:'output/aces-history.png'})
 await p.locator('.aces-celebrate button').last().click()
 await p.waitForTimeout(500)
 assert.equal((await h.prizeStatus(id)).pending,false)
 await p.locator('[data-view-target="profile"]').first().evaluate(el=>el.click())
 await p.locator('#homeMyCups .entry').first().click()
 await p.locator('#homeMyCups .row').first().click()
 await p.locator('#homeMyCups summary').click()
 await p.locator('.piece[data-piece="8"]').click()
 await p.locator('.apply').click()
 await p.locator('.fitting [role=status]').filter({hasText:'Выбор сохранён'}).waitFor()
 assert.equal((await h.showcase(id,false)).garage.loadout.villaKit.frame,0)
 await p.locator('.fitting .head button').click()
 await p.locator('#homeMyCups .entry').filter({hasText:'Royal'}).click()
 await p.frameLocator('iframe[title="Коллекции Two Aces"]').locator('.card[data-id="7"]').waitFor()
 await p.screenshot({path:'output/aces-villa.png'})
 const pane=p.frameLocator('iframe[title="Коллекции Two Aces"]')
 await pane.locator('.card[data-id="7"]').click()
 await p.waitForTimeout(600)
 await p.screenshot({path:'output/aces-royal.png'})
 await pane.getByText('Браслеты',{exact:true}).first().click()
 await p.waitForTimeout(500)
 await p.screenshot({path:'output/aces-bands.png'})
}finally{await b.close()}})()
