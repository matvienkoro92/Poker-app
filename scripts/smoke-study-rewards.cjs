'use strict'
// Invoked by smoke-level-ceremonies.cjs in its isolated mobile WebKit account.
const assert=require('node:assert/strict')
const {select}=require('../lib/level-style')
module.exports=async page=>{
 await page.exposeFunction('studyChoice',select)
 for(const path of ['app-billiards-cues.js','app-player-hall-equipment.js','app-garage-radio.js'])await page.addScriptTag({path})
 const episode=async n=>page.evaluate(n=>{
  seenActions.length=0
  window.episode(n)
  const hall=currentHall
  hall.billiardsAccess=hall.livingAccess=true
  window.pokerSocialRequest=async(k,p)=>{
   seenActions.push(p)
   if(p.action==='level-style'){
    const s=hall.garage.stats
    if(window.rejectStudy)throw Error('Повтори попытку')
    return {ok:true,version:p.version+1,levelStyle:await studyChoice(s.levelStyle,s.level,p.slot,p.id)}
   }
   return {ok:true,hall,room:'hall'}
  }
 },n)
 const closeHall=async()=>{
  await page.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close()})
  await page.waitForTimeout(140)
 }
 const click=s=>page.locator(s).click({timeout:22000})
 const popup=page.locator('.study-selector[open]')
 for(const [width,height] of [[320,568],[390,844],[440,956]]){
  await page.setViewportSize({width,height})
  await episode(10)
  await page.locator('.level-art-special.is-ready').waitFor({timeout:22000})
  await click('.level-primary')
  await popup.waitFor({timeout:30000})
  assert.ok(await popup.locator('[data-value=shiba]').isDisabled())
  assert.ok(await popup.locator('[data-value=raccoon]').isDisabled())
  assert.ok(await popup.evaluate(d=>d.scrollWidth<=d.clientWidth+1))
  if(width===320){
   await page.evaluate(()=>window.rejectStudy=true)
   await click('[data-value=kitten]')
   assert.match(await popup.locator('[role=status]').innerText(),/Повтори/)
   assert.equal(await page.locator('.study-pet img').count(),0)
   await page.evaluate(()=>window.rejectStudy=false)
  }
  await click('[data-value=kitten]')
  await page.locator('.study-pet img').waitFor({timeout:6000})
  assert.ok(await page.locator('.study-pet').evaluate(b=>{
   const r=b.getBoundingClientRect()
   return r.x>=0&&r.right<=innerWidth&&r.bottom<=innerHeight+1&&r.width>=44&&
    b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
  }))
  await click('.study-pet')
  await click('[data-clear=pet]')
  await popup.waitFor({state:'hidden',timeout:6000})
  assert.equal(await page.locator('.study-pet img').count(),0)
  await closeHall()
  console.log('PASS',width,'pet lock, summon, hit area and release')
 }
 await page.setViewportSize({width:390,height:844})
 await episode(39)
 await click('.level-primary')
 await click('[data-value=kitten]')
 await popup.locator('#pet-nick').fill('Мила')
 await click('[data-name-save]')
 await popup.waitFor({state:'hidden'})
 assert.equal(await page.locator('.pet-tag').innerText(),'Мила')
 await closeHall()
 await episode(67)
 await click('.level-primary')
 await click('[data-value=raccoon]')
 await popup.waitFor({state:'hidden'})
 assert.equal(await page.locator('.pet-motion').getAttribute('data-pet'),'raccoon')
 assert.ok((await page.locator('.study-pet img').evaluate(i=>i.currentSrc)).endsWith('study-raccoon.webp'))
 await closeHall()
 console.log('PASS collar, nickname and raccoon with reduced motion')
 await episode(100)
 await click('.level-finish')
 await click('[data-value=onyx]')
 await click('.study-pet')
 await click('[data-page=title]')
 await click('[data-value=legend]')
 await click('.study-pet')
 await click('[data-value=shiba]')
 await popup.waitFor({state:'hidden'})
 assert.deepEqual(await page.evaluate(()=>currentHall.garage.stats.levelStyle),{pet:'shiba',finish:'onyx',title:'legend'})
 assert.match(await page.locator('.study-title').innerText(),/Легенда клуба/)
 assert.equal(await page.locator('.study-style').getAttribute('data-finish'),'onyx')
 const room=page.locator('.player-hall__room')
 const interior=async id=>assert.equal(await room.getAttribute('data-garage-finish'),id)
 const garageButton='[data-study-tab=garageFinish]'
 await interior('onyx')
 await page.evaluate(()=>{currentHall.garage.loadout.villaKit={vehicle:16}})
 await click('[aria-label="Вправо в гараж"]')
 await page.locator('.villa-scene-wait').waitFor({state:'hidden',timeout:33000})
 assert.equal(await page.locator('.garage-display [data-reward-slot]').count(),3)
 assert.match(await page.locator('.garage-vehicle-switch').innerText(),/Formula Legend/)
 await click('.garage-display [data-all-rewards]')
 await page.locator('.garage-collection [data-shelf-key="special:finish:onyx"]').evaluate(b=>{b.closest('details').open=true})
 await click('.garage-collection [data-shelf-key="special:finish:onyx"]')
 assert.equal(await page.locator('.garage-interior-pair img').count(),2)
 await page.locator('.garage-interior-pair img').evaluateAll(images=>Promise.all(images.map(i=>i.decode())))
 await click('.garage-reward-dialog:not(.garage-collection)>button')
 await click('.garage-collection>button')
 await click(garageButton)
 await popup.waitFor()
 assert.equal(await popup.locator('img').count(),4)
 assert.ok(await popup.evaluate(d=>d.scrollWidth<=d.clientWidth+1))
 await page.evaluate(()=>window.rejectStudy=true)
 await click('[data-value=jade]')
 await popup.getByText('Повтори попытку').waitFor()
 await interior('onyx')
 await page.evaluate(()=>window.rejectStudy=false)
 for(const id of ['jade','sapphire','classic','claret']){
  await click('[data-value='+id+']')
  await popup.waitFor({state:'hidden'})
  await interior(id)
  const file=id==='classic'?'garage-study-empty-lite.webp':'garage-'+id+'.webp'
  assert.ok(await page.locator('.player-hall__garage-scene').evaluate((el,file)=>getComputedStyle(el).backgroundImage.includes(file),file))
  assert.equal(await page.locator('.study-style').getAttribute('data-finish'),'onyx')
  await click(garageButton)
 }
 await click('[data-clear=garageFinish]')
 await popup.waitFor({state:'hidden'})
 await interior('onyx')
 await click(garageButton)
 await click('[data-value=jade]')
 await popup.waitFor({state:'hidden'})
 await closeHall()
 await page.evaluate(async()=>{currentHall.self=false;await pokerOpenPlayerHall(currentHall.accountId)})
 await interior('jade')
 assert.equal(await page.locator('button.villa-interior').count(),0)
 assert.equal(await page.locator('button.study-pet').count(),0)
 assert.equal(await page.locator('span.study-pet img').count(),1)
 await closeHall()
 console.log('PASS linked and independent garage interiors, reset, titles and visitor view')
 for(const [n,id] of [[27,'suit:stoneOvershirt'],[68,'paint:royal'],[27,'cue:ocean']]){
  await episode(n)
  await click('.level-primary')
  await click('[data-value="'+id+'"]')
  assert.equal(await page.evaluate(()=>seenActions.some(a=>a.action==='level-style')),false)
  await click('[data-confirm]')
  const selector=id.startsWith('cue:')?'.hall-equipment [data-item=ocean]:enabled':'[data-choice="'+id+'"][aria-pressed=true]'
  await page.locator(selector).waitFor({timeout:30000})
  assert.equal(await page.evaluate(()=>seenActions.filter(a=>a.action==='level-style').length),1)
  await closeHall()
  console.log('PASS early gift',id)
 }
 await episode(100)
 await click('.level-dismiss')
 await page.evaluate(()=>{
  profileLevelGifts={}
  profilePublicShowcaseStatus={level:100}
  profileRenderLevelRewards(profilePublicShowcaseStatus)
 })
 await click('[data-level-gifts]')
 await popup.waitFor({timeout:30000})
 assert.equal(await popup.locator('[data-page=gift]').getAttribute('aria-pressed'),'true')
 for(const option of await popup.locator('[data-slot^=gift]').all()){
  await option.click()
  await popup.locator('canvas.gift-detail:visible').waitFor({timeout:7500})
  assert.ok(await popup.evaluate(d=>d.scrollWidth<=d.clientWidth+1))
  await click('[data-back]')
 }
 assert.equal(await page.evaluate(()=>seenActions.some(a=>a.action==='level-style')),false)
 await click('[data-value="cue:signature"]')
 await click('[data-confirm]')
 await page.locator('.hall-equipment [data-item=signature]:enabled').waitFor({timeout:30000})
 assert.equal(await page.evaluate(()=>currentHall.garage.stats.levelStyle.gift68),'cue:signature')
 assert.equal(await page.locator('#profileLevelRewards [data-level-gifts]').innerText(),'Выбрать подарок →')
 await closeHall()
 console.log('PASS personal gift on an existing level 100 account')
}
