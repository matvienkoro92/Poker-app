const test = require('node:test');
const assert = require('node:assert/strict');
const {planReadBatches, unpackReadBatches} = require('../lib/redis-read-batches');

test('restores mixed hash and string reads, duplicates, chunks and missing values', async () => {
  const input = [['HGET','a','x'],['GET','k'],['HGET','b','f'],['HGET','a','x'],['GET','missing'],['HGET','a','z']];
  const batches = planReadBatches(input, 2);
  assert.deepEqual(batches.map(b => b.command), [['HMGET','a','x','x'],['HGET','a','z'],['MGET','k','missing'],['HGET','b','f']]);
  const rows = [['1','1'],null,['2',null],'3'].map(result => ({result}));
  const output = await unpackReadBatches(batches, rows, async c => {
    assert.deepEqual(c, [['GET','missing']]); return [{result:null}];
  });
  assert.deepEqual(output.map(r => r.result), ['1','2','3','1',null,null]);
  await assert.rejects(unpackReadBatches(batches, rows, async () => { throw Error('WRONGTYPE'); }), /WRONGTYPE/);
  await assert.rejects(unpackReadBatches(batches,[{result:[]}], async () => []), /Incomplete/);
});
test('preserves pipelines with side effects and single-field hashes', () => {
  assert.equal(planReadBatches([['GET','a'],['SET','a','v'],['GET','a']],500), null);
  assert.equal(planReadBatches([['HGET','a','x'],['HGET','b','x']],500), null);
});
test('checks sparse optional keys in chunks and raises a wrong-type error', async () => {
  const commands = ['a','b','c','d'].map(key => ['GET',key]);
  const batches = planReadBatches(commands,2);
  const rows = batches.map(() => ({result:[null,null]}));
  const result = await unpackReadBatches(batches, rows, async probes => {
    assert.deepEqual(probes,[['EXISTS','a','b'],['EXISTS','c','d']]);
    return [{result:0},{result:0}];
  },2);
  assert.deepEqual(result, commands.map(() => ({result:null})));
  await assert.rejects(unpackReadBatches(batches, rows, async list => {
    if (list[0][0] === 'EXISTS') return [{result:0},{result:1}];
    assert.deepEqual(list,[['GET','c'],['GET','d']]);
    throw Error('WRONGTYPE');
  },2), /WRONGTYPE/);
});
test('shared client sends compact commands and preserves nested multi-read results', async t => {
  const redis = require('../lib/redis');
  t.mock.method(redis,'isConfigured',() => true);
  const old = {...process.env};
  process.env.UPSTASH_REDIS_REST_URL = 'https://unit.invalid';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'fixture';
  t.after(() => {
    for (const key of ['UPSTASH_REDIS_REST_URL','UPSTASH_REDIS_REST_TOKEN']) {
      if (old[key] === undefined) delete process.env[key]; else process.env[key] = old[key];
    }
  });
  const calls = [];
  t.mock.method(global,'fetch',async (_, {body}) => {
    const cmds = JSON.parse(body);
    calls.push(cmds);
    return {ok:true,json:async () => cmds.map(c => ({result:c.slice(c[0] === 'MGET' ? 1 : 2)}))};
  });
  const keys = Array.from({length:80}, (_,i) => 'k' + i);
  const result = await redis.pipeline([...keys.map(key => ['GET',key]), ['HMGET','h','a','b']], {throwOnError:true});
  assert.deepEqual(result.map(r => r.result), [...keys,['a','b']]);
  assert.equal(calls.length,1);
  assert.deepEqual(calls[0],[['HMGET','h','a','b'],['MGET',...keys]]);
});
