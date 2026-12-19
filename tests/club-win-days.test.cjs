const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { chromium } = require("playwright");

test("club results survive calendar gaps and navigate across months", async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({viewport:{width:390,height:844}});
    page.setDefaultTimeout(3000);
    const errors = [];
    page.on("pageerror", e=>errors.push(e.message));
    const requests = [];
    let fail = true;
    await page.route("**/*",route=>{
      const path = new URL(route.request().url()).pathname;
      if (path === "/") return route.fulfill({contentType:"text/html",body:'<div id="homeFriendNewsModal"><div id="homeFriendNewsList"></div></div>'});
      if (path.startsWith("/club-win-days/")) {
        requests.push(path);
        if (fail) { fail=false;return route.fulfill({status:503}); }
        return route.fulfill({path:"."+path});
      }
      return route.abort();
    });
    await page.goto("https://club.test/");
    await page.clock.setFixedTime(new Date("2026-12-19T12:00:00Z"));
    await page.addStyleTag({path:"styles-home-news-modal.css"});
    await page.addScriptTag({path:"club-news-recent.js"});
    // Pin the latest report even after subsequent daily imports.
    await page.evaluate(() => {
      const data = window.POKER_CLUB_NEWS_DATA;
      data.latestDate = "15.12.2026";
      data.winDays = data.winDays.filter(d=>d<="2026-12-15");
      data.rows = [];
    });
    const december = Object.fromEntries(["2026-12-14","2026-12-15"].map(d=>[d,require("../club-win-days/"+d+".json")]));
    await page.evaluate(days=>{
      window.POKER_CLUB_NEWS_DATA.rows = Object.entries(days).flatMap(([date,rows])=>
        rows.map(row=>({...row,date:date+"T12:00:00",dateLabel:date.split("-").reverse().join(".")})));
    },{"2026-12-14":december["2026-12-14"],"2026-12-15":december["2026-12-15"]});
    const js = fs.readFileSync("app-home-friend-news.js","utf8");
    await page.addScriptTag({content:js.slice(0,js.lastIndexOf('  if (document.readyState'))+
      'bind(); newsModalMode="club"; clubEvents=buildClubEventsFromRows([],[]); renderModalList(activeModalEvents());})();'});
    const label=page.locator(".awards-nav div button:nth-child(2)");
    const back=page.locator('[aria-label="Предыдущий день"]');
    const next=page.locator('[aria-label="Следующий день"]');
    const check=async text=>{
      await page.waitForFunction(t=>document.querySelector(".awards-nav div button:nth-child(2)")?.textContent===t,text);
      assert.ok(await page.locator(".home-friend-news-modal__day-events").count());
    };
    await check("15 декабря");
    assert.ok(await next.isDisabled());
    await back.click(); await check("14 декабря");
    assert.deepEqual(requests,[]);
    await back.click(); await check("Повторить");
    await label.click(); await check("13 декабря");
    assert.deepEqual(requests,Array(2).fill("/club-win-days/2026-12-13.json"));
    await next.click();await check("14 декабря");
    await back.click();await check("13 декабря");
    assert.equal(requests.length,2);
    for(let i=12;i>=1;i--){await back.click();await check(i+" декабря");}
    await back.click();await check("30 ноября");
    await next.click();await check("1 декабря");
    await label.click();await check("15 декабря");
    assert.equal(requests.length,15);
    assert.equal(new Set(requests).size,14);
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
});
