const {chromium}=require("playwright");
const assert=require("node:assert/strict");
(async()=>{
  const browser=await chromium.launch({channel:"chrome"});
  try {
    const page=await browser.newPage({viewport:{width:390,height:844}});
    const errors=[];
    page.on("pageerror",error=>errors.push(error.message));
    await page.setContent('<body data-view="home"><div class="view view--active" data-view="home"><button class="home-daily-poker">Deal</button></div><section class="hf">Hands</section><section class="home-friend-news-modal--club" hidden>Wins</section></body>');
    await page.addScriptTag({path:"app-club-tour.js"});
    await page.evaluate(()=>{
      clubTour.auth({verified:true,user:{id:42}});
      clubTour.homeIntro();
    });
    const tips=page.locator(".cw-guide");
    await page.mouse.click(100,100);
    await page.waitForTimeout(1400);
    assert.equal(await tips.count(),0);
    await page.evaluate(()=>{
      document.querySelector(".hf").hidden=true;
      document.querySelector(".home-friend-news-modal--club").hidden=false;
    });
    await page.waitForTimeout(1400);
    assert.equal(await tips.count(),0);
    await page.evaluate(()=>document.querySelector(".home-friend-news-modal--club").hidden=true);
    await tips.waitFor({timeout:3000});
    await page.evaluate(()=>document.querySelector(".hf").hidden=false);
    await tips.waitFor({state:"detached",timeout:1000});
    await page.evaluate(()=>document.querySelector(".hf").hidden=true);
    await tips.waitFor({timeout:3000});
    // A native dialog, a custom modal and a regular route can overlap.
    await page.evaluate(()=>{
      const dialog=document.body.appendChild(document.createElement("dialog"));
      dialog.showModal();
    });
    await tips.waitFor({state:"detached",timeout:1000});
    await page.evaluate(()=>{
      document.querySelector("dialog").close();
      document.body.insertAdjacentHTML("beforeend",'<div role="dialog" aria-modal="true">Profile</div>');
    });
    await page.waitForTimeout(1400);
    assert.equal(await tips.count(),0);
    await page.evaluate(()=>{
      document.body.dataset.view="rating";
      document.querySelector('[aria-modal]').hidden=true;
    });
    await page.waitForTimeout(1400);
    assert.equal(await tips.count(),0);
    assert.equal(await page.getAttribute("body","data-view"),"rating");
    await page.evaluate(()=>{document.body.dataset.pokerLoadingView="chat";document.body.dataset.view="home";});
    await page.waitForTimeout(1400);
    assert.equal(await tips.count(),0);
    await page.evaluate(()=>{delete document.body.dataset.pokerLoadingView;});
    await tips.waitFor({timeout:3000});
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})();
