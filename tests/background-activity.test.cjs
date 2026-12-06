'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = file => fs.readFileSync(require.resolve('../' + file), 'utf8');

test('a stale planner device cannot reseed a deliberately empty list', async () => {
  let stored = null;
  const pipeline = async ([command]) => {
    if (command[0] === 'GET') return [{ result: stored }];
    if (command.includes('NX') && stored !== null) return [{ result: null }];
    stored = command[2];
    return [{ result: 'OK' }];
  };
  const dependencies = {
    '../redis': { pipeline, isConfigured: () => true },
    '../resolve-telegram-auth': { resolveTelegramIdentity: () => ({ id: 1 }) },
    '../gazette-planner-access': { isGazettePlannerEditor: () => true, getGazettePlannerRedisKey: () => 'fixture' }
  };
  const ctx = { module: {}, require: key => dependencies[key], process: { env: { BOT_TOKEN: 'fixture' } } };
  vm.runInNewContext(source('lib/api-handlers/gazette-editor-planner.js'), ctx);
  async function request(method, body) {
    return ctx.module.exports({ method, body }, { setHeader() {}, status(code) { assert.equal(code, 200); return this; }, json: data => data });
  }
  assert.equal((await request('GET')).initialized, false);
  const seed = { initializeOnly: true, tasks: [{ id: 'old', t: 'old task' }] };
  assert.equal((await request('POST', seed)).tasks.length, 1);
  await request('POST', { tasks: [] });
  assert.equal((await request('GET')).initialized, true);
  assert.equal((await request('POST', seed)).tasks.length, 0);
  assert.equal(stored, '[]');
});

test('a raffle expiring outside its section refreshes only on return', () => {
  const js = source('app-raffles.js');
  const clocks = js.slice(js.indexOf('  function activeClocksVisible'), js.indexOf('  /**', js.indexOf('  function updateRaffleEndText')));
  let loads = 0, ticks = 0;
  const ctx = {
    document: { hidden: false, body: { dataset: { view: 'profile' } } }, rafflesCurrentTab: 'active',
    raffleEnd: {}, currentRaffleEndDate: new Date(1), raffleTimerInterval: null, rafflesDeadlineRefreshInFlight: false,
    rafflesActiveChooser: null, setInterval() { ticks++; return 1; }, clearInterval() {}, stopRafflesActiveChooserTimer() {},
    formatRaffleCountdown: () => 'Завершён', setRaffleEndStatusText() {}, clearRafflesCache() {}, loadRaffles() { loads++; }
  };
  vm.runInNewContext(clocks, ctx);
  ctx.syncActiveClocks();
  ctx.updateRaffleEndText();
  assert.deepEqual([loads, ticks], [0, 0]);
  ctx.document.body.dataset.view = 'raffles';
  ctx.syncActiveClocks();
  ctx.syncActiveClocks();
  assert.deepEqual([loads, ticks], [1, 1]);
});

test('planner live polling stops in a hidden tab and resumes only with the planner open', () => {
  const js = source('app-home-planner-runtime.js');
  let running = false, pulls = 0, visible = true, handler;
  const ctx = {
    document: { hidden: false, addEventListener(event, callback) { if (event === 'visibilitychange') handler = callback; } },
    romanPlannerLiveSyncInterval: null, plannerModal: { getAttribute: () => visible ? 'false' : 'true' },
    romanPlannerApiOk: () => true, romanPlannerPullAmbient() { pulls++; },
    setInterval(fn, ms) { assert.equal(ms, 18000); running = true; return 1; }, clearInterval() { running = false; }
  };
  vm.runInNewContext(js.slice(js.indexOf('    function romanPlannerStopLiveSync'), js.indexOf('    function mergeRomanPlannerArraysFromKeys')), ctx);
  const start = js.indexOf('      document.addEventListener("visibilitychange"');
  vm.runInNewContext(js.slice(start, js.indexOf('    } catch (eVis)', start)), ctx);
  ctx.romanPlannerStartLiveSync();
  assert.equal(running, true);
  ctx.document.hidden = true; handler();
  assert.equal(running, false);
  ctx.document.hidden = false; handler();
  assert.deepEqual([running, pulls], [true, 1]);
  ctx.document.hidden = true; handler(); visible = false;
  ctx.document.hidden = false; handler();
  assert.deepEqual([running, pulls], [false, 1]);
});
