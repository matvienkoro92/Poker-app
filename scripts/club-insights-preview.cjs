'use strict';
const fs = require('node:fs'),
  assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { report } = require('../lib/club-insights-report');
process.env.CLUB_INSIGHTS_ENABLED = '1';
function sample(span, source) {
  const data = {
    visitor_dt_ids: {},
    id_to_user: {},
    account_redirects: {},
    pokerplus_user_ids: {},
    visitors: [],
    gazette_subscribers: [],
    rating_subscribers: [],
    raffle_subscribers: [],
    tournament_bet_subscribers: [],
    private_cash_subscribers: [],
    tables_subscribers: [],
    raffle_account_subscribers: [],
    registry: {},
    bot_subscribed_at: {},
    bot_unsubscribed_at: {},
    'tracking:bot_access': {},
  };
  for (let i = 0; i < 480; i++) {
    const id = 'ID' + (100000 + i),
      person = String(1000 + i);
    data.id_to_user[id] = 'tg_' + person;
    if (i < 470) data.visitor_dt_ids['tg_' + person] = id;
    if (i < 3) data.visitor_dt_ids['tg_' + (8000 + i)] = id;
    if (i < 150) data.pokerplus_user_ids[id] = String(i < 8 ? Math.floor(i / 2) : i);
    if (i < 319) data.visitors.push('tg_' + person);
    for (const [index, k] of [
      'gazette',
      'rating',
      'raffle',
      'tournament_bet',
      'private_cash',
      'tables',
    ].entries())
      if (i % [7, 12, 4, 17, 42, 19][index] === 0) data[k + '_subscribers'].push(person);
    if (i < 93) data.raffle_account_subscribers.push(id);
    if (i < 357) data.registry[person + ':access'] = { value: i % 13 === 0 ? 'blocked' : 'allowed', at: 1 };
    if (i % 3 === 0) data.registry[person + ':consent'] = { value: i % 21 ? 'granted' : 'revoked', at: 2 };
    if (i % 35 === 0) data.bot_unsubscribed_at[person] = '3';
  }
  const byDay = {};
  for (let i = 30 - span; i < 30; i++) {
    const a = (byDay[new Date(Date.UTC(2026, 10, 15 + i)).toISOString().slice(0, 10)] = []);
    for (let j = 0; j < 90 + ((i * 17) % 47); j++) {
      const src = ['miniapp', 'web', 'pwa'][j % 3],
        account = 'ID' + (100000 + ((i * 13 + j) % 450));
      a.push({
        type: 'visit',
        installation: 'test' + (i * 30 + j),
        account: j % 3 ? account : '',
        source: src,
      });
      if (j < 5 + ((i * 7) % 13))
        a.push({ type: 'registration_completed', account, source: j % 4 ? 'miniapp' : 'email' });
      else if (j < 32 + ((i * 13) % 29))
        a.push({ type: 'login', account, source: j % 4 ? 'miniapp' : 'bot_code' });
      if (j < 8) a.push({ type: 'start', person: String(1000 + i * 8 + j), source: 'telegram' });
      if (j < 3) a.push({ type: 'consent', value: 'granted', source: 'telegram' });
      if (j < 18) a.push({ type: 'delivery', value: j ? 'sent' : 'failed', source: 'crm' });
    }
  }
  const result = report(data, byDay, source);
  const { activity } = require('../lib/club-activity');
  const { actions, stages } = require('../lib/club-insights');
  const days = Array.from({ length: 61 }, (_, i) => {
    const day = new Date(Date.UTC(2026, 9, 15 + i)).toISOString().slice(0, 10);
    const list = [];
    for (let j = 0; j < 480; j++) {
      const age = i - (j % 59);
      if (age < 0) continue;
      const account = 'ID' + (100000 + j);
      const emit = (type, name, mode = 'manual') =>
        list.push({ type, account, name, mode, source: ['web', 'miniapp', 'pwa'][j % 3] });
      if (!age) emit('registration_completed');
      if (age && (j * 17 + i * 41) % 100 >= Math.floor(110 / (1 + age ** 0.6))) continue;
      emit('visit');
      ['home', 'profile', 'raffles', 'download', 'club-players', 'chat'].forEach((key, k) => {
        if ((i + j) % (k + 1) === 0) emit('activity', 'section:' + key, k === 0 ? 'auto' : 'manual');
      });
      Array.from(actions).forEach((key, k) => {
        if ((j * 11 + i) % (k + 2) === 0) emit('activity', key, j % 7 === 0 && k < 8 ? 'auto' : 'manual');
      });
      if (!age)
        for (const [k, step] of stages.entries()) {
          emit('activity', 'tour_seen_' + step, 'auto');
          if ((j * 5 + k) % 13 === 0) {
            emit('activity', 'tour_skip_' + step);
            break;
          }
          emit('activity', 'tour_done_' + step);
        }
    }
    return [day, list];
  });
  result.fullSince = days[0][0];
  result.percent = 100;
  result.activity = activity(days, span, source, (x) => x, result.fullSince);
  return result;
}
(async () => {
  const browser = await chromium.launch({
    args: ['--disable-background-networking', '--host-resolver-rules=MAP * ~NOTFOUND'],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5 });
    const errors = [];
    page.on('pageerror', (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    page.setDefaultTimeout(3500);
    let fail = false,
      empty = false;
    const local = 'tmp/ci-final/empty.json';
    await page.route('**/*', async (route) => {
      const u = new URL(route.request().url());
      if (u.pathname === '/api/player-crm' && u.searchParams.get('mode') === 'club-insights') {
        if (empty) return route.fulfill({ json: JSON.parse(fs.readFileSync(local, 'utf8')) });
        if (fail) return route.fulfill({ status: 503, json: { ok: false } });
        return route.fulfill({ json: sample(+u.searchParams.get('span'), u.searchParams.get('source')) });
      }
      if (u.pathname === '/')
        return route.fulfill({
          contentType: 'text/html',
          body:
            '<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}body{background:#080f1c;color:white;--text:#f5f7fb;margin:0;font:14px Arial}button,select{font:inherit}</style><div style="color:#ffc96e;text-align:center;padding-top:10px">ДЕМО · ТЕСТОВЫЕ ДАННЫЕ</div>' +
            fs.readFileSync('html-fragments/player-crm.html', 'utf8'),
        });
      return route.fulfill({ json: { ok: true, players: [], summary: {}, permissions: { role: 'owner' } } });
    });
    await page.goto('https://local.invalid/');
    await page.addStyleTag({ path: 'styles-player-crm.css' });
    await page.evaluate(() => {
      window.getApiBase = () => location.origin;
      window.pokerAdminMenuAccessToken = () => 'demo';
    });
    for (const name of [
      'formatters',
      'periods',
      'stats',
      'reports',
      'registrations',
      'viewport-shell',
      'runtime-core',
    ])
      await page.addScriptTag({ path: 'app-player-crm-' + name + '.js' });
    await page.evaluate(() => window.pokerInitPlayerCrm());
    await page.click('[data-crm-tab=insights]');
    const panel = page.locator('[data-crm-panel=insights]');
    await panel.locator('.ci-plot').waitFor();
    fs.mkdirSync('tmp/ci-final/demo', { recursive: true });
    const shot = (name) => page.screenshot({ path: 'tmp/ci-final/demo/' + name + '.png' });
    await shot('overview');
    for (const [i, name] of [
      [2, 'audience'],
      [4, 'diagnostic'],
    ]) {
      await panel
        .locator('article')
        .nth(i)
        .evaluate((el) => el.scrollIntoView({ block: 'start' }));
      await shot(name);
    }
    await page.selectOption('[data-ci-source]', 'miniapp');
    await page.selectOption('[data-ci-span]', '14');
    await page.waitForFunction(() => document.querySelectorAll('.ci-plot>div').length === 14);
    await page.setViewportSize({ width: 1060, height: 900 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.click('.ci summary');
    await shot('daily');
    for (const width of [320, 390, 768, 1060]) {
      await page.setViewportSize({ width, height: 844 });
      const overflow = await panel.evaluate((el) => el.scrollWidth - el.clientWidth);
      assert.ok(overflow <= 1, 'overflow ' + width + ' ' + overflow);
    }
    fail = true;
    await page.click('.ci-heading button');
    await page.getByText('Повторить', { exact: true }).first().waitFor();
    fail = false;
    await page.click('[data-ci-result] [data-ci-refresh]');
    await panel.locator('.ci-plot').waitFor();
    await page.selectOption('[data-ci-source]', 'all');
    await page.selectOption('[data-ci-span]', '30');
    await page.setViewportSize({ width: 780, height: 980 });
    await page.click('[data-ci-tab=activity]');
    await panel.locator('.ci-product').waitFor();
    const shots = 'tmp/ci-final';
    fs.mkdirSync(shots, { recursive: true });
    for (const width of [320, 390, 768, 1060]) {
      await page.setViewportSize({ width, height: 900 });
      assert(await panel.evaluate((el) => el.scrollWidth - el.clientWidth <= 1), 'overflow ' + width);
    }
    await page.setViewportSize({ width: 780, height: 980 });
    await page.evaluate(() => window.scrollTo(0, 0));
    const capture = async (name) => page.screenshot({ path: shots + '/' + name + '.png' });
    await page.addStyleTag({
      content:
        'body>div:first-child{position:fixed;z-index:2000;bottom:0;left:0;right:0;background:#091221;padding:6px;font-size:11px}body{padding-bottom:35px}',
    });
    await capture('activity');
    for (const [n, id] of [
      [1, 'frequency'],
      [2, 'rooms'],
      [4, 'tour'],
    ]) {
      await panel
        .locator('.ci-product article')
        .nth(n)
        .evaluate((el) => el.scrollIntoView({ block: 'start' }));
      await capture(id);
    }
    if (fs.existsSync(local)) {
      empty = true;
      await page.evaluate(() => {
        window.scrollTo(0, 0);
        document.body.firstElementChild.textContent = 'ЛОКАЛЬНАЯ КОПИЯ · СБОР НЕ ВКЛЮЧЁН';
      });
      await page.selectOption('[data-ci-span]', '7');
      await page.click('[data-ci-tab=main]');
      await panel.locator('.ci-warning').first().waitFor();
      assert.equal(await panel.locator('.ci-grid strong').first().innerText(), '—');
      await capture('empty');
      await page.click('[data-ci-tab=activity]');
      await panel.locator('.ci-product').waitFor();
      assert.equal(await panel.locator('.ci-grid strong').first().innerText(), '—');
      await capture('empty-activity');
    }
    assert.deepEqual(errors, []);
    console.log('PASS: CRM navigation, responsive layouts, source, period, retry');
  } finally {
    await browser.close();
  }
})();
