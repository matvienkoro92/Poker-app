const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('the results panel has no historical archive loader', () => {
  const source = fs.readFileSync(require.resolve('../app-raffles-completed.js'), 'utf8');
  assert.doesNotMatch(source, /scope=archive|buildCompletedArchiveHtml|data-raffles-archive-month/);
});

test('opening completed requests results even when the recent cache is empty', () => {
  const source = fs.readFileSync(require('node:path').join(__dirname, '../app-raffles.js'), 'utf8');
  const start = source.indexOf('  function setRafflesTab(tab, resultsProvided)');
  const end = source.indexOf('  if (rafflesTabCreate)', source.indexOf('\n  }', start));
  let requests = 0;
  const context = {
    rafflesIsAdmin: false, rafflesCurrentTab: 'active', rafflesArchiveLoaded: false,
    rafflesLastCompleted: [], rafflesCompletedRuntime: null, syncActiveClocks() {}, window: {},
    getRafflesScrollY: () => 0, getRafflesTabsViewportTop: () => 0,
    closeRafflesActiveInfoModal() {}, loadResultsRuntime() {}, renderCompletedRafflesPanel() {},
    restoreRafflesTabScroll() {}, requestRecentResults: () => requests++
  };
  for (const name of ['rafflesTabCreate','rafflesTabActive','rafflesTabCompleted','rafflesTabLeaders','rafflesPanelCreate','rafflesPanelActive','rafflesPanelCompleted','rafflesPanelLeaders','raffleWinnerLeadersEmpty']) context[name] = null;
  vm.createContext(context);
  vm.runInContext(source.slice(start,end),context);
  context.setRafflesTab('completed');
  assert.equal(context.rafflesCurrentTab,'completed');
  assert.equal(requests,1);
});

test('reopening completed refreshes recent rerolls even after archive was loaded', () => {
  const source = fs.readFileSync(require('node:path').join(__dirname, '../app-raffles.js'), 'utf8');
  const start = source.indexOf('  function setRafflesTab(tab, resultsProvided)');
  const end = source.indexOf('  if (rafflesTabCreate)', source.indexOf('\n  }', start));
  assert.match(source.slice(start, end), /isCompleted && tabChanged[\s\S]*skipCache:\s*true[\s\S]*keepCurrentOnLoading:\s*true/);
});

test('completed tab loads recent results and never requests the full archive', () => {
  const source = fs.readFileSync(require.resolve('../app-raffles.js'), 'utf8');
  const start = source.indexOf('  function requestRecentResults()');
  const end = source.indexOf('  function renderStoredCompletedRafflesPanel()', start);
  const requests = [];
  const context = {rafflesArchiveLoaded:false,rafflesArchiveLoading:false,rafflesCurrentTab:'completed',loadRaffles:options=>requests.push(options)};
  vm.createContext(context);
  vm.runInContext(source.slice(start,end),context);
  context.requestRecentResults();
  assert.equal(requests[0].includeArchive,undefined);
  assert.equal(requests[0].recentOnly,true);
  assert.equal(requests[0].switchToCompleted,undefined);
  context.rafflesArchiveLoading=true;
  context.requestRecentResults();
  assert.equal(requests.length,1);
  context.rafflesArchiveLoading=false;
  context.rafflesCurrentTab='leaders';
  context.requestRecentResults();
  assert.equal(requests[1].includeArchive,undefined);
  assert.equal(requests[1].recentOnly,true);
});
