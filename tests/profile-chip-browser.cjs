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
    const angles=await chip.evaluate(el=>{
     const spin=el.getAnimations()[0];
     spin.pause();
     const timing=spin.effect.getTiming();
     const end=spin.effect.getKeyframes().at(-1).transform;
     spin.currentTime=timing.duration/2;
     const mid=new DOMMatrix(getComputedStyle(el).transform);
     spin.finish();
     return {end,mid:mid.a};
    });
    assert.equal(angles.end,motion==='reduce'?'rotate(360deg)':'rotate(720deg)');
    if(motion==='reduce')assert.ok(angles.mid<-.99);
    await chip.tap();
    assert.equal(await chip.evaluate(el=>el.getAnimations().length),1);
   }
   console.log(engine,'PASS');
  }finally{await browser.close()}
 }
})().catch(err=>{console.error(err);process.exitCode=1});
