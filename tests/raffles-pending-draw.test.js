const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

test('pending draw refreshes only while visible, backs off and stops on results', () => {
  const source = fs.readFileSync(require.resolve('../app-raffles-completed'), 'utf8');
  let calls = 0, visible = true, now = 10000, html = '';
  const c = {
    Date: class extends Date { static now() { return now; } },
    escapeHtml: String, rafflesIsAdmin: false, raffleWinnerIsReroll: () => false,
    raffleCompletedRerollPlacement: () => ({}), nearestRaffleReadyTimerInfo: () => null,
    raffleCompletedBurnedSummaryHtml: () => '', raffleCompletedWinnerGroupsHtml: (_, rows) => rows.map(w=>w.name).join(),
    raffleCompletedTimerRefreshMarks: {}, raffleCompletedTimerRefreshAfter: 0,
    raffleCompletedTimersInterval: null, raffleServerNow: () => now,
    setTimeout: fn => fn(), loadRaffles(_, opts) { assert.ok(opts.skipCache); calls++; },
    document: {body:{dataset:{view:'raffles'}},querySelectorAll: () =>
      html.includes('data-raffle-draw-pending') ? [{getClientRects:()=>visible?[1]:[],getAttribute:()=> 'r1'}] : []}
  };
  for (const name of ['buildCompletedRaffleCardHtml','raffleCompletedDate','requestRaffleTimerRefresh','completedTimersVisible','updateRaffleCompletedTimers']) {
    const start = source.indexOf('  function '+name+'(');
    vm.runInNewContext(source.slice(start,source.indexOf('\n  }',start)+4), c);
  }
  const r = {id:'r1',status:'active',endDate:new Date(now).toISOString(),winners:[]};
  html = c.buildCompletedRaffleCardHtml(r);
  assert.match(html,/Определяем победителей/);
  assert.doesNotMatch(html,/Завершён/);
  c.updateRaffleCompletedTimers();
  c.updateRaffleCompletedTimers();
  assert.equal(calls,1);
  now += 8000;
  visible = false;
  c.updateRaffleCompletedTimers();
  assert.equal(calls,1);
  visible = true;
  c.updateRaffleCompletedTimers();
  assert.equal(calls,2);
  r.status = 'drawn';
  assert.match(c.buildCompletedRaffleCardHtml(r),/Нет победителей/);
  r.winners.push({name:'Winner'});
  html = c.buildCompletedRaffleCardHtml(r);
  assert.match(html,/Winner/);
  assert.doesNotMatch(html,/Определяем победителей/);
  now += 60000;
  c.updateRaffleCompletedTimers();
  assert.equal(calls,2);
});
