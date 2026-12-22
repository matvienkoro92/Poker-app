const test = require('node:test');
const assert = require('node:assert/strict');
const redis = require('../lib/redis');
process.env.UPSTASH_REDIS_REST_URL='https://invalid.invalid';
process.env.UPSTASH_REDIS_REST_TOKEN='test';
for (const [status, commands, calls] of [
  [503,[['GET','k']],2], [400,[['GET','k']],1],
  [503,[['GET','k'],['SET','k','v']],1], [502,[['EVAL','script',0]],1]
]) test('support '+status+' '+commands.map(c=>c[0]),async t=>{
  let count=0;
  t.mock.method(global,'fetch',async()=>++count===1?
    new Response('quota exceeded private-value',{status}):Response.json([{result:'ok'}]));
  const result=redis.pipeline(commands,{context:'support.read',throwOnError:true});
  if(calls===2) assert.equal((await result)[0].result,'ok');
  else await assert.rejects(result,e=>e.message==='Redis HTTP request failed '+status+' quota');
  assert.equal(count,calls);
});
