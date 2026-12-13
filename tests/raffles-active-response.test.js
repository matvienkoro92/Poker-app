const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('active cards return without calling Telegram or weekly accounting', async () => {
  const source = fs.readFileSync(require.resolve('../lib/api-handlers/raffles'), 'utf8');
  const start = source.indexOf('  if (req.method === "GET" && raffleActiveScopeRequested(req)) {');
  const end = source.indexOf('\n  // POST:', start);
  let body;
  const context = {
    req: { method: 'GET', query: { results: 'deferred' } }, admin: true,
    raffleActiveScopeRequested: () => true,
    bypassRafflePublicListCacheRequested: () => false,
    loadRaffleActiveOnlyPayload: async () => ({ activeRaffles: [{ id: 'one' }] }),
    getRaffleSubscriptionGateForViewer: () => { throw Error('must be deferred'); },
    loadCurrentWeekRaffleIssueTotals: () => { throw Error('must be deferred'); },
    res: { status: () => ({ json: value => { body = value; } }) }
  };
  await vm.runInNewContext('(async function () {' + source.slice(start, end) + '})()', context);
  assert.equal(body.activeRaffles[0].id, 'one');
  assert.equal(body.viewerDetailsDeferred, true);
});

test('active list defers results, completed requests one copy, old clients keep both fields', async () => {
  const source = fs.readFileSync(require.resolve('../lib/api-handlers/raffles'), 'utf8');
  const start = source.indexOf('  if (req.method === "GET" && raffleActiveScopeRequested(req)) {');
  const end = source.indexOf('\n  // POST:', start);
  for (const results of ['deferred', 'recent', undefined]) {
    let reads = 0;
    const context = {
      req: {method: 'GET', query: {results}}, admin: false,
      raffleActiveScopeRequested: () => true, bypassRafflePublicListCacheRequested: () => false,
      RAFFLE_PUBLIC_LIST_CACHE_TTL_SECONDS: 20, setPublicSMaxAge() {},
      RAFFLE_RECENT_COMPLETED_LIMIT: 2,
      loadRaffleActiveOnlyPayload: async () => ({activeRaffles: [{id:'a'}], raffles:[{id:'old'}], recentCompletedRaffles:[{id:'old'}]}),
      loadRecentCompletedRafflesFromRedis: async () => { reads++; return [{id:'b', private:true}]; },
      sanitizeRafflesForViewer: rows => rows.map(({id}) => ({id})),
      res: {status: () => ({json: value => value})}
    };
    const body = await vm.runInNewContext('(async function () {' + source.slice(start,end) + '})()', context);
    assert.equal(reads, results === 'deferred' ? 0 : 1);
    assert.equal(body.recentCompletedRaffles.length, reads);
    assert.equal(body.raffles.length, results ? 0 : 1);
    if (reads) assert.deepEqual(body.recentCompletedRaffles[0], {id:'b'});
  }
});

test('active rows and their participant lists use one ordered Redis batch', async () => {
  const source = fs.readFileSync(require.resolve('../lib/api-handlers/raffles'), 'utf8');
  const start = source.indexOf('async function raffleDataPipeline(');
  const end = source.indexOf('const redisPipeline = raffleDataPipeline;', start);
  let calls = 0;
  const pipeline = vm.runInNewContext(source.slice(start,end) + '\nraffleDataPipeline', {
    RAFFLE_PREFIX: 'r:', RAFFLE_PARTICIPANTS_DATA_PREFIX: 'p:',
    require: () => ({prepare: async commands => ({commands})}),
    inferRafflePrizeKind: () => 'ticket',
    rawRedisPipeline: async commands => {
      calls++;
      assert.equal(commands.map(cmd => cmd[1]).join(','), 'r:a,r:b,p:a,p:b');
      return [{id:'a'}, {id:'b'}, ['alice'], ['bob']].map(value => ({result:JSON.stringify(value)}));
    }
  });
  const rows = await pipeline([['GET','r:a'],['GET','r:b']], {context:'raffles.activeOnly.rows'});
  assert.equal(calls,1);
  assert.equal(rows.length,2);
  assert.deepEqual(rows.map(row => JSON.parse(row.result).participants), [['alice'], ['bob']]);
});
