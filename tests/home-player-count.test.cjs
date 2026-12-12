const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

test('home count omits player records and ignores players without a positive level', async () => {
  const src = fs.readFileSync('lib/public-player-directory.js', 'utf8');
  const respond = vm.runInNewContext(src.slice(src.indexOf('async function respond('), src.lastIndexOf('module.exports')) + '\nrespond', {
    rateLimit: () => false, setShortPublicCacheHeaders() {}, CRM_PUBLIC_LEVELS_CACHE_TTL_MS: 60000,
    buildCachedPublicPokerLevelRows: async () => [{ level: 1, accountId: 'private' }, { level: 0 }, {}, { level: '2' }]
  });
  const result = await respond({ method: 'GET' }, {
    status(code) { assert.equal(code, 200); return this; },
    json(data) { return JSON.stringify(data); }
  }, { publicLevels: '1', countOnly: '1' });
  assert.deepEqual(JSON.parse(result), { ok: true, count: 2 });
});
