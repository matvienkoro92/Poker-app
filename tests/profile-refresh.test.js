const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');

// Exercise the real initializer and real profile markup, with delayed API replies.
test('both profile refresh buttons share requests across repeated initialization', async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.route('http://profile.test/**', route => route.fulfill({body: '<html></html>', contentType: 'text/html'}));
    await page.goto('http://profile.test/');
    await page.setContent(fs.readFileSync('html-fragments/profile.html', 'utf8'));
    await page.evaluate(() => {
      window.__pokerTelegramAuth = {status: 'verified'};
      window.getApiBase = () => 'http://profile.test';
      window.pokerApiAuthJsonBody = extra => ({...extra, pwaSession: 'test-session'});
      window.updateProfileHeroPokerPlusId = () => {};
      window.requests = [];
      window.replies = [];
      window.fetch = (url, options) => new Promise(resolve => {
        requests.push(JSON.parse(options.body));
        replies.push(profile => resolve({status: 200, json: async () => ({ok: true, linked: true, accountId: 'ID1', profile})}));
      });
      window.reply = nickname => replies.shift()({nickname, activity:{at:Date.now(),xp30:3210}, pokerPlusUserId: '21', syncedAt: Date.now(), totalCounter: {fee: 100}});
    });
    await page.addScriptTag({path: 'app-profile-pokerplus.js'});
    await page.evaluate(() => { initProfilePokerPlus(); initProfilePokerPlus(); initProfilePokerPlus(); });
    assert.equal(await page.evaluate(() => requests.length), 1);
    await page.evaluate(() => reply('Before'));
    await page.waitForFunction(() => document.getElementById('profilePokerPlusLinkedValue').textContent.includes('Before'));
    assert.match(await page.locator('#profileActivity').textContent(),/Неактивный игрок/);
    assert.match(await page.locator('#profileActivityValue').textContent(),/3\s210 XP/);
    await page.evaluate(() => {
      document.getElementById('profileActivityRefresh').click();
      document.getElementById('profileStatusRefreshBtn').click();
      initProfilePokerPlus();
    });
    await page.waitForFunction(() => requests.length === 2);
    assert.equal(await page.evaluate(() => requests[1].refresh), '1');
    assert.equal(await page.evaluate(() => document.getElementById('profileStatusRefreshBtn').disabled), true);
    assert.equal(await page.evaluate(() => document.getElementById('profilePokerPlusRefreshBtn').disabled), true);
    await page.evaluate(() => reply('First update'));
    await page.waitForFunction(() => !document.getElementById('profileStatusRefreshBtn').disabled);
    assert.match(await page.locator('#profilePokerPlusLinkedValue').textContent(), /First update/);
    await page.evaluate(() => document.getElementById('profilePokerPlusRefreshBtn').click());
    await page.waitForFunction(() => requests.length === 3);
    await page.evaluate(() => reply('Second update'));
    await page.waitForFunction(() => !document.getElementById('profilePokerPlusRefreshBtn').disabled);
    assert.match(await page.locator('#profilePokerPlusLinkedValue').textContent(), /Second update/);
    assert.equal(await page.evaluate(() => requests.filter(r => r.refresh).length), 2);

    // A timed-out refresh can still finish on the server. Polling must not
    // replace the displayed data with an older cached response in the meantime.
    await page.evaluate(() => {
      const originalSetTimeout = window.setTimeout;
      window.setTimeout = (fn, delay, ...args) => originalSetTimeout(fn,
        delay === 15000 ? 50 : [1200, 3500, 8000, 14000, 22000].includes(delay) ? delay / 4 : delay, ...args);
      document.getElementById('profileStatusRefreshBtn').click();
    });
    await page.waitForFunction(() => requests.length === 4);
    await page.evaluate(() => replies.shift()); // Ignore the aborted request.
    await page.waitForFunction(() => document.getElementById('profileStatusRefreshBtn').textContent === 'Обновляем данные…');
    await page.waitForFunction(() => requests.length === 5);
    await page.evaluate(() => replies.shift()({nickname: 'Stale', pokerPlusUserId: '21', syncedAt: 1}));
    assert.match(await page.locator('#profilePokerPlusLinkedValue').textContent(), /Second update/);
    await page.waitForFunction(() => requests.length === 6);
    await page.evaluate(() => replies.shift()({nickname:'Late update',pokerPlusUserId:'21',syncedAt:Date.now(),syncRequestId:requests[3].syncRequestId}));
    await page.waitForFunction(() => document.getElementById('profilePokerPlusLinkedValue').textContent.includes('Late update'));
    assert.equal(await page.locator('#profileStatusRefreshBtn').textContent(), 'Обновлено');
    assert.equal(await page.evaluate(() => JSON.parse(sessionStorage.getItem('poker_profile_pokerplus_last_linked_v1')).profile.nickname), 'Late update');
  } finally { await browser.close(); }
});

test('club tab loads the linked account activity without opening Poker21', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({viewport:{width:390,height:844}});
    await page.route('http://profile.test/**', route => route.fulfill({body:'<html></html>',contentType:'text/html'}));
    await page.goto('http://profile.test/');
    await page.setContent(fs.readFileSync('html-fragments/profile.html','utf8'));
    const src = fs.readFileSync('app-profile.js','utf8');
    await page.addScriptTag({content:src.slice(0,src.indexOf('var profileOwnWallState'))});
    await page.addScriptTag({path:'app-profile-pokerplus.js'});
    await page.evaluate(()=>{
      window.__pokerTelegramAuth={status:'verified'};
      window.getApiBase=()=>location.origin;
      window.pokerApiAuthJsonBody=extra=>({...extra,pwaSession:'test'});
      window.refreshProfileOwnWall=()=>{};
      window.updateProfileHeroPokerPlusId=()=>{};
      window.pokerEnsureLazyDomains=async domains=>{window.domains=domains;};
      window.fetch=async()=>({status:200,json:async()=>({ok:true,linked:true,accountId:'ID123456',
        profile:{nickname:'Player',pokerPlusUserId:'21',syncedAt:Date.now(),totalCounter:{fee:100},
          activity:{at:Date.now(),xp30:5100,days:24,partial:true}}})});
      setProfileTab('club');
    });
    await page.locator('#profileActivity').waitFor({state:'visible',timeout:3000});
    assert.deepEqual(await page.evaluate(()=>window.domains),['profile-pokerplus']);
    assert.equal(await page.locator('#profileView').getAttribute('data-profile-active-tab'),'club');
    assert.match(await page.locator('#profileActivityValue').textContent(),/5\s100 XP за 24 дня/);
    await page.evaluate(()=>{
      window.checks=[];
      window.fetch=async(_,options)=>{
        window.checks.push(JSON.parse(options.body));
        return {status:200,json:async()=>({ok:true,linked:true,accountId:'ID123456',
          profile:{nickname:'Player',pokerPlusUserId:'21',syncedAt:Date.now(),totalCounter:{fee:7000},
            activity:{at:Date.now(),xp30:7000,days:30}}})};
      };
      for(const accountId of ['ID654321','ID123456'])
        window.dispatchEvent(new CustomEvent('poker21-stats-updated',{detail:{accountId}}));
    });
    await page.waitForFunction(()=>/7\s000 XP за 30 дней/.test(document.querySelector('#profileActivityValue').textContent),null,{timeout:3000});
    assert.deepEqual(await page.evaluate(()=>window.checks.map(b=>!!b.refresh)),[false]);
    await page.evaluate(()=>{
      window.fetch=async()=>({status:200,json:async()=>({ok:true,linked:true,accountId:'ID123456',
        profile:{nickname:'Player',pokerPlusUserId:'21',syncedAt:Date.now(),totalCounter:{fee:7000},
          activity:{at:Date.now(),xp30:6631,days:30,partial:true,source:'reports'}}})});
      window.dispatchEvent(new CustomEvent('poker21-stats-updated',{detail:{accountId:'ID123456'}}));
    });
    await page.waitForFunction(()=>/≥ 6\s631 XP за 30 дней/.test(document.querySelector('#profileActivityValue').textContent),null,{timeout:3000});
    assert.equal(await page.locator('#profileActivity .activity-check').count(),1);
    assert.match(await page.locator('#activityGuide .activity-summary').textContent(),/не менее/);
    await page.evaluate(()=>{
      window.fetch=async()=>({status:200,json:async()=>({ok:true,linked:true,accountId:'ID123456',
        profile:{nickname:'Player',pokerPlusUserId:'21',syncedAt:Date.now(),totalCounter:{fee:7000},
          activity:{at:Date.now()-27*3600000,xp30:5100}}})});
      window.dispatchEvent(new CustomEvent('poker21-stats-updated',{detail:{accountId:'ID123456'}}));
    });
    await page.waitForFunction(()=>document.querySelector('#profileActivityValue').textContent.includes('Нужно обновить'),null,{timeout:3000});
    assert.match(await page.locator('#profileActivityValue small').innerText(),/МСК/);

  } finally { await browser.close(); }
});
