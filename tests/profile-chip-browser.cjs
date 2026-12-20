const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('app-profile.js','utf8');
(async()=>{
 for(const engine of ['webkit','chromium']){
  const browser=await require('playwright')[engine].launch();
  try{
   const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:375,height:812}});
   await page.setContent('<meta name="viewport" content="width=device-width"><section data-level-state="ready"><p role="button" style="width:72px;height:72px"><span>81</span></p></section>');
   await page.addScriptTag({content:src.slice(src.indexOf('function bindProfileLevelChip'),src.indexOf('function profilePublicShowcaseApplyStatusContent'))});
   const chip=page.locator('p');
   await chip.evaluate(el=>{bindProfileLevelChip(el);bindProfileLevelChip(el)});
   for(const motion of ['no-preference','reduce']){
    await page.emulateMedia({reducedMotion:motion});
    await chip.tap();
    await page.waitForTimeout(70);
    assert.equal(await chip.evaluate(el=>el.getAnimations().length),1);
    assert.notEqual(await chip.evaluate(el=>getComputedStyle(el).transform),'none');
   }
   console.log(engine,'PASS');
  }finally{await browser.close()}
 }
})().catch(err=>{console.error(err);process.exitCode=1});
