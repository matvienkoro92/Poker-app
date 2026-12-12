const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('node:fs').readFileSync(require.resolve('../app-auth.js'), 'utf8');
test('guest cookie misses expire and never mask login, logout or a provider change', async () => {
  let reads = 0, cookie = '';
  const c = {window:{}, document:{
    get cookie(){ reads++; return cookie; },
    set cookie(v){ cookie = v.split(';')[0]; }
  }, POKER_PWA_AUTH_COOKIE_MAX_AGE_SEC:600};
  vm.runInNewContext(source.slice(source.indexOf('var pokerMissingAuthCookies'),source.indexOf('function pokerParseStoredRecord')), c);
  assert.equal(c.pokerReadAuthCookie('tg'), '');
  assert.equal(c.pokerReadAuthCookie('tg'), '');
  assert.equal(reads, 1);
  c.pokerWriteAuthCookie('tg','first');
  assert.equal(c.pokerReadAuthCookie('tg'), 'first');
  c.pokerClearAuthCookie('tg');
  assert.equal(c.pokerReadAuthCookie('tg'), '');
  assert.equal(c.pokerReadAuthCookie('vk'), '');
  c.pokerWriteAuthCookie('vk','second');
  assert.equal(c.pokerReadAuthCookie('vk'), 'second');
  assert.equal(c.pokerReadAuthCookie('tg'), '');
  await Promise.resolve();
  cookie = 'tg=external';
  assert.equal(c.pokerReadAuthCookie('tg'), 'external');
});
