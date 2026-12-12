'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..', process.env.SMOKE_ROOT || '.');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 650 }, serviceWorkers: 'block' });
    // The wins tab offers yesterday and the day before. Exercise a real row
    // even when the local tournament snapshot is older than the test run.
    const snapshot = fs.readFileSync(path.join(root, 'club-news-recent.js'), 'utf8');
    const [, day, month, year] = snapshot.match(/"?latestDate"?\s*:\s*"(\d{2})\.(\d{2})\.(\d{4})"/);
    const fixtureDate = new Date(Date.UTC(+year, +month - 1, +day + 1, 12));
    await page.clock.setFixedTime(fixtureDate);
    const files = [], api = [], errors = [];
    let adminSession = false;
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.pathname.startsWith('/api/')) {
        const body = route.request().postDataJSON() || {};
        api.push({ path: url.pathname, query: url.search, body });
        if (url.pathname === '/api/admin-report-shifts' && url.searchParams.get('access') === '1') {
          return route.fulfill({json: {ok: true, allowed: adminSession}});
        }
        if (url.pathname === '/api/profile-event-feedback' && body.action === 'reaction') {
          return route.fulfill({ json: { ok: true, feedback: {
            reactions: { '👍': 2 }, myReaction: '👍', reactors: [], commentCount: 1, viewCount: 3,
            ...(body.summary ? { commentsLoaded: false } : { commentsLoaded: true, comments: [] }),
          } } });
        }
        const feedback = {};
        for (const id of body.eventIds || []) feedback[id] = {
          reactions: { '👍': 1 }, reactors: [], commentCount: 1, viewCount: 3,
          ...(body.summary ? { commentsLoaded: false } : { commentsLoaded: true,
            comments: [{ id: 'comment-fixture', text: 'Проверка загрузки обсуждения', author: 'Игрок', at: new Date().toISOString() }] }),
        };
        return route.fulfill({ json: { ok: true, levelRows: [], winners: [], rows: [], posts: [],
          friends: [], events: [], entries: [], feedback } });
      }
      if (url.hostname !== 'network.test') return route.abort();
      const file = path.resolve(root, '.' + (url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname)));
      if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return route.fulfill({ status: 404, body: '' });
      files.push(url.pathname);
      return route.fulfill({ path: file });
    });
    await page.addInitScript(() => {
      sessionStorage.setItem('poker_pwa_guest_session', '1');
      const decode = HTMLImageElement.prototype.decode;
      const heroReady = new Promise(resolve => { window.releaseHomeHero = resolve; });
      HTMLImageElement.prototype.decode = function () {
        const ready = decode.call(this);
        return this.matches('.home-daily-poker .deal-scene img') ? Promise.all([ready, heroReady]) : ready;
      };
    });
    await page.goto('http://network.test/', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof window.pokerOpenClubNewsModal === 'function');
    assert.deepEqual(files.filter(file => /^\/(club-news-recent|app-home-friend-news|app-profile)\.js$/.test(file)), [], 'Secondary downloads wait for the home hero');
    await page.evaluate(() => window.releaseHomeHero());
    await page.waitForFunction(() => document.querySelector('script[data-poker-lazy-domain="home-news-feed"][src*="app-home-friend-news"]')?.dataset.pokerLoaded === '1');

    const deferred = () => files.filter(file => /app-(?:garage-workshop|bicycle-workshop|admin-deposits)/.test(file));
    assert.deepEqual(deferred(), [], 'Closed workshops and deposits must not download at startup');
    assert.equal(files.filter(file => file === '/club-news-recent.js').length, 1, 'Reuse the embedded news snapshot');
    assert.equal(api.filter(call => call.path === '/api/profile-wall' && call.body.action === 'club-feed').length, 0);
    const fullSng = () => api.filter(call => {
      const params = new URLSearchParams(call.query);
      return call.path === '/api/sng-champions' && !params.has('summary') && !params.has('mode');
    });
    assert.equal(fullSng().length, 0, 'Closed SNG panel must not read the tournament archive');
    assert.deepEqual(files.filter(file => /styles-(home-tournament-scene|hall-main-players)\.css|last-longer-chip-transparent/.test(file)), []);
    assert.ok(!api.some(call => call.path === '/api/player-crm'));
    assert.deepEqual(files.filter(file => /(?:app-|styles-|fragments\/)player-crm/.test(file)), []);
    assert.ok(!files.includes('/club-news-archive.json'), 'Home warmup must leave the archive unloaded');
    await page.evaluate(() => window.pokerOpenClubNewsModal());
    await page.waitForSelector('#homeFriendNewsModal:not([hidden]) [data-home-news-reaction-users]');
    await page.waitForFunction(() => Array.isArray(window.pokerClubNewsArchive?.achievementNews));
    assert.equal(files.filter(file => file === '/club-news-archive.json').length, 1);
    assert.ok(!files.includes('/app-news-archive-view.js'), 'Wins only warms archive data');
    assert.ok(!files.includes('/club-news-data.js'), 'Current clients must not fetch the legacy full snapshot');
    const exportScript = '/app-news-card-export.js';
    const reactionsScript = '/app-news-reaction-dialogs.js';
    assert.ok(!files.includes(exportScript) && !files.includes(reactionsScript));
    await page.locator('#homeFriendNewsModal [data-home-news-share-image]').first().evaluate(button => button.click());
    await page.waitForFunction(() => document.querySelector('dialog.news-share-preview[open] img')?.naturalWidth > 0);
    assert.equal(files.filter(file => file === exportScript).length, 1);
    assert.ok(!files.includes(reactionsScript));
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'canShare', { configurable: true, value: () => true });
      Object.defineProperty(navigator, 'share', { configurable: true, value: async ({ files: [file] }) => {
        window.newsShareTestFile = { name: file.name, type: file.type, size: file.size };
      } });
    });
    await page.locator('dialog.news-share-preview [data-send]').click();
    await page.waitForFunction(() => window.newsShareTestFile?.size > 0 && document.querySelector('dialog.news-share-preview[open]'));
    assert.deepEqual(await page.evaluate(() => [newsShareTestFile.name, newsShareTestFile.type]), ['poker21-news.png', 'image/png']);
    await page.locator('dialog.news-share-preview [data-close]').click();
    await page.evaluate(() => window.pokerOpenProfileReactionPicker(() => {}));
    await page.locator('.profile-reaction-picker [data-picker-reaction]').first().click();
    await page.evaluate(() => window.pokerShowProfileReactionUsers({reactors: []}, '👍'));
    await page.locator('.profile-reaction-users__close').click();
    assert.equal(files.filter(file => file === reactionsScript).length, 1);
    assert.deepEqual(files.filter(file => /^\/app-(?:garage|bicycle|scooter)-catalog\.js$/.test(file)), [], 'Reading news must not download vehicle catalogs');
    assert.equal(api.filter(call => call.path === '/api/profile-event-feedback' && call.body.action === 'list').length, 0, 'Closed discussions do not fetch details');
    await page.locator('#homeFriendNewsModal .chat-user-modal__news-reaction').first().evaluate(button => button.click());
    await page.waitForSelector('#homeFriendNewsModal .chat-user-modal__news-reaction--mine');
    const reaction = api.find(call => call.path === '/api/profile-event-feedback' && call.body.action === 'reaction');
    assert.equal(reaction.body.summary, true, 'A card reaction must not load a closed discussion');
    assert.equal(api.filter(call => call.path === '/api/profile-event-feedback' && call.body.action === 'list').length, 0);
    const comment = page.locator('#homeFriendNewsModal [data-home-news-reaction-users]').first();
    await comment.click();
    await page.waitForFunction(() => document.getElementById('homeFriendNewsModal').textContent.includes('Проверка загрузки обсуждения'));
    const detailRequests = api.filter(call => call.path === '/api/profile-event-feedback' && call.body.action === 'list');
    assert.equal(detailRequests.length, 1);
    assert.equal(detailRequests[0].body.eventIds.length, 1);
    assert.equal(files.filter(file => file === '/club-news-recent.js').length, 1);
    assert.equal(api.filter(call => call.path === '/api/profile-wall' && call.body.action === 'club-feed').length, 0);
    await page.locator('[data-club-news-tab="news"]').evaluate(button => button.click());
    const months = page.locator('[data-club-rankings-month]');
    await months.selectOption('2026-09');
    assert.equal(await months.inputValue(), '2026-09');
    const publications = page.locator('#homeFriendNewsList .home-friend-news-modal__day-group');
    assert.equal(await publications.count(), 10);
    const firstPost = await publications.first().textContent();
    await page.locator('[data-archive-more]').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelectorAll('#homeFriendNewsList .home-friend-news-modal__day-group').length === 20);
    assert.equal(await publications.first().textContent(), firstPost);
    assert.equal(await months.inputValue(), '2026-09');
    assert.equal(files.filter(file => file === '/app-news-archive-view.js').length, 1);
    assert.deepEqual(api.filter(call => call.path === '/api/sng-champions'), []);
    assert.deepEqual(files.filter(file => /app-sng-champions|spring-rating-data|app-rating-spring-season/.test(file)), []);
    adminSession = true;
    await page.evaluate(async () => {
      await window.pokerEnsureGlobalModalsHtml?.();
      sessionStorage.removeItem('poker_pwa_guest_session');
      window.pokerReadPwaGuestMode = () => false;
      window.pokerApiHasCredential = () => true;
      window.__pokerTelegramAuth = { adminAccess: true, status: 'authenticated' };
      const report = document.getElementById('adminReportBtn');
      if (report) { report.hidden = false; report.disabled = false; }
      document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
      document.querySelector('#homeFriendNewsModal [data-home-friend-news-close]').click();
      localStorage.setItem('poker_admin_menu_access_deposits', JSON.stringify({ token: 'local-fixture', expiresAt: Date.now() + 60000 }));
      const target = document.getElementById('headerDepositsShortcutBtn');
      target.hidden = false;
      target.disabled = false;
      target.click();
    });
    await page.waitForSelector('dialog.deposits[open]', {timeout:10000}).catch(async error => {
      console.log(JSON.stringify({errors, deposits:files.filter(f=>/deposits/.test(f)), state:await page.evaluate(()=>({button:document.getElementById('headerDepositsShortcutBtn').outerHTML,access:window.pokerHasAdminMenuAccess?.('deposits'),dialogs:[...document.querySelectorAll('dialog')].map(d=>d.outerHTML.slice(0,400))}))},null,2)); throw error;
    });
    assert.equal(files.filter(file => file === '/app-admin-deposits.js').length, 1);
    assert.equal(files.filter(file => file === '/app-admin-deposits-parser.js').length, 1);
    assert.equal(files.filter(file => file === '/styles-admin-deposits.css').length, 1);
    await page.evaluate(() => document.querySelector('dialog.deposits').close());
    await page.evaluate(async () => {
      await window.pokerEnsureViewScripts('profile');
      setView('profile');
    });
    assert.equal(files.filter(file => file === '/app-garage-catalog.js').length, 0, 'Opening the profile must not initialize the workshop');
    const voteCalls = () => api.filter(call => call.path === '/api/club-choice-vote' && call.query === '?summary=1').length;
    const beforeProfileIdle = voteCalls();
    await page.clock.install({ time: fixtureDate });
    await page.clock.fastForward(46000);
    assert.equal(voteCalls(), beforeProfileIdle, 'The home badge must not poll from Profile');
    const returnHomeVote = page.waitForRequest(request => request.url().includes('/api/club-choice-vote?summary=1'), { timeout: 10000 });
    await page.evaluate(() => {
      // The current home has no vote button. A fixture also verifies that the
      // guarded loader resumes if that supported widget is present again.
      if (!document.getElementById('clubChoiceVoteOpen')) {
        const button = document.createElement('button');
        button.id = 'clubChoiceVoteOpen';
        button.innerHTML = '<span data-club-choice-round-badge></span>';
        document.body.append(button);
      }
      document.body.setAttribute('data-view', 'home');
    });
    await page.clock.runFor(1000);
    await returnHomeVote.catch(async error => { console.log(JSON.stringify({ state: await page.evaluate(() => ({view:document.body.getAttribute('data-view'),hidden:document.hidden,now:Date.now(),button:!!document.getElementById('clubChoiceVoteOpen')})), voteCalls:voteCalls(),errors })); throw error; });
    await page.evaluate(() => Promise.resolve());
    const beforeHidden = voteCalls();
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await page.clock.fastForward(46000);
    assert.equal(voteCalls(), beforeHidden, 'A hidden app must not poll the home badge');
    const fullBeforeResume = fullSng().length;
    const resumeVote = page.waitForRequest(request => request.url().includes('/api/club-choice-vote?summary=1'));
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await resumeVote;
    assert.equal(fullSng().length, fullBeforeResume);
    await page.evaluate(() => setView('download'));
    await page.locator('.play-card-layout').waitFor({ state: 'visible' });
    assert.ok(files.includes('/styles-download.css'));
    assert.ok(!files.includes('/styles-home-tournament-scene.css'));
    await page.evaluate(() => setView('home'));
    await page.locator('#homePlayerMonth').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => [...document.styleSheets].some(sheet => sheet.href?.includes('styles-hall-main-players.css')));
    assert.ok(files.includes('/styles-garage-showcase.css'));
    assert.ok(files.includes('/styles-club-honors.css'));
    await page.evaluate(async () => {
      for (const view of ['chat', 'player-crm']) {
        const target = document.createElement('button');
        target.dataset.viewTarget = view;
        document.body.append(target);
        for (const type of ['pointerover', 'focusin', 'touchstart']) {
          target.dispatchEvent(type === "touchstart" ? new TouchEvent(type, { bubbles: true }) : new Event(type, { bubbles: true }));
        }
        target.remove();
      }
      await window.pokerEnsureViewStyles('chat');
      await window.pokerEnsureViewScripts('chat');
      window.pokerApiHasCredential = () => true;
      await window.pokerEnsureLazyDomains(['public-player']);
      await window.pokerOpenChatUserModalSafe('fixture-player', 'Игрок', '');
    });
    await page.waitForFunction(() => document.getElementById('chatUserModal')?.classList.contains('chat-user-modal--open'));
    assert.equal(await page.locator('#chatUserModalWriteBtn').isVisible(), false);
    assert.deepEqual(files.filter(file => /app-(?:chat-(?:bundle|lifecycle|polling)|player-crm)|styles-chat\.css|html-fragments\/chat\.html/.test(file)), []);
    assert.equal(await page.locator('#chatUserModalBlockBtn').isVisible(), false);
    assert.deepEqual(api.filter(call => call.path === '/api/chat'), []);
    await page.evaluate(() => window.pokerCloseChatUserModal());
    assert.deepEqual(api.filter(call => call.path === '/api/sng-champions'), []);
    await page.evaluate(() => setView('raffles'));
    await page.waitForFunction(() => document.body.dataset.view === 'raffles' && document.querySelector('#rafflesTabActive'));
    await page.evaluate(() => setView('home'));
    await page.waitForFunction(() => document.body.dataset.view === 'home');
    const raffleScopes = api.filter(call => call.path === '/api/raffles').map(call => new URLSearchParams(call.query).get('scope'));
    assert.ok(raffleScopes.includes('active'), 'Opening raffles requests the active list');
    assert.ok(!raffleScopes.some(scope => /archive|completed/.test(scope)), 'Normal transitions must not read historical results');
    await page.evaluate(() => setView('profile'));
    await page.waitForFunction(() => document.body.dataset.view === 'profile');
    const profileResult = await page.evaluate(async () => {
      await ensureProfileAchievementsBuilder();
      const nick = window.pokerAchievementHistory.leagues[0][0].nick;
      await refreshProfileAchievementsShowcase({ ok: true, ratingNick: nick });
      const card = await window.pokerBuildProfileAchievements({ ratingNick: nick });
      return { nick, spring: card.results[1], ranks: document.querySelector("#profileSeasonRanks")?.textContent || card.ranksHtml };
    });
    assert.ok(profileResult.spring.some(row => row.league === 1 && row.place === 1));
    assert.ok(profileResult.ranks);
    await page.evaluate(() => setView('hall-of-fame'));
    await page.waitForFunction(() => document.body.dataset.view === 'hall-of-fame');
    await page.evaluate(() => openHallFishAchievementTab());
    await page.waitForFunction(() => !document.getElementById('hallFishRatingModal')?.hidden && hallFishAchievementRowsCache);
    assert.deepEqual(files.filter(file => /spring-rating-(?:data|images|meta)|app-rating-spring-season/.test(file)), []);
    // Now open the original tables solely as an independent reference for the same results.
    const comparison = await page.evaluate(async nick => {
      const snapshot = () => JSON.stringify({
        hall: hallFishAggregateTournamentAchievements([]),
        player: pokerGetTournamentAchievementStats(nick),
        prizes: getWinterRatingPlayerSummary(nick, { season: 'summer' }),
        rows: pokerRatingAchievementTournamentRowsForSeason('spring'),
        leagues: [1, 2].map(league => getTournamentRatingOverallByLeagueForSeason('spring', league))
      });
      const before = snapshot();
      await window.pokerEnsureScriptDomains(['rating-spring']);
      return typeof SPRING_RATING_TOURNAMENTS_BY_DATE !== 'undefined' && before === snapshot();
    }, profileResult.nick);
    assert.ok(comparison, 'Historical achievements and league standings must match the original tables');
    const friendActions = () => api.filter(call => call.path === '/api/friend-news').map(call => call.body.action);
    const start = friendActions().length;
    const badgeRequest = page.waitForRequest(req => req.url().includes('/api/friend-news') && req.postDataJSON()?.action === 'badge');
    await page.evaluate(() => {
      window.pokerApiAuthQuery = () => '?pwaSession=fixture';
      window.dispatchEvent(new Event('poker-auth-changed'));
    });
    await badgeRequest;
    assert.ok(!friendActions().slice(start).includes('feed'));
    const feedRequest = page.waitForRequest(req => req.url().includes('/api/friend-news') && req.postDataJSON()?.action === 'feed');
    await page.evaluate(() => window.pokerOpenFriendNews());
    await feedRequest;
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ startupNewsDownloads: 1, startupFeatureDownloads: 0,
      discussionDetailRequests: detailRequests.length, backgroundWallRequests: 0, errors }));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
