const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const client = fs.readFileSync(require.resolve('../app-profile-pokerplus.js'), 'utf8');
const id = 'a'.repeat(32);
const noop = () => {};
function simulate(reply) {
  let reads = 0;
  const events = [];
  const state = () => ({isVerified:true});
  const ctx = {
    owner:'Alice', pokerPlusOwner:()=>ctx.owner, pokerPlusAccountId:'A',
    pokerPlusPostTimeoutCheckSeq:0, pokerPlusProfileLinked:true,
    pokerPlusBinding:false, pokerPlusButtonRefreshPromise:null, pokerPlusButtonResetTimer:null,
    auth:state, syncVisibility:state, getApiBase:()=>'/test',
    pokerPlusAuthBody:()=>({}), pokerPlusAuthBodyHasCredential:()=>true,
    newPokerPlusRequestId:()=>id, normalizePokerPlusKeyInput:s=>s,
    input:{value:'test-key'}, bindBtn:{}, unbindBtn:{},
    pokerPlusRunFinally:(promise,cleanup)=>promise.finally(cleanup),
    isPokerPlusAbortError:err=>err.name==='AbortError',
    setTimeout:fn=>fn(), setFeedback:noop, setPokerPlusRefreshButtonsDisabled:noop,
    setPokerPlusRefreshButtonsState:value=>value && events.push(value),
    renderProfile:()=>events.push('render'), notifyPokerPlusStatusChange:noop,
    writePokerPlusProfileSessionCache:noop, removePokerPlusRefreshKeyInlineForm:noop,
    markPokerPlusKeySaved:()=>events.push('saved'), returnToParticipation:()=>events.push('return'),
    pokerPlusFetchJsonWithTimeout:async (url,options)=>{
      if (url.endsWith('-bind')) {
        assert.equal(JSON.parse(options.body).syncRequestId,id);
        throw Object.assign(Error(),{name:'AbortError'});
      }
      return {ok:true,linked:true,accountId:'A',...reply(++reads,ctx)};
    }
  };
  const bind = client.indexOf('  function bindPokerPlus(');
  vm.runInNewContext(client.slice(client.indexOf('  function readPokerPlusCachedProfile('),
    client.indexOf('  function refreshPokerPlusStatsAfterKeyBind(')) +
    client.slice(bind,client.indexOf('\n  }',bind)+4),ctx);
  return {ctx,events,reads:()=>reads};
}
test('re-entering a key cannot be confirmed by old or unrelated writes', async ()=>{
  const run = simulate(n=>({profile:{syncedAt:n+100,syncRequestId:'b'.repeat(32)}}));
  await run.ctx.bindPokerPlus();
  assert.equal(run.reads(),5);
  assert.deepEqual(run.events,['failed']);
  assert.equal(run.ctx.input.value,'test-key');
  assert.equal(run.ctx.pokerPlusBinding,false);
});
test('late write confirms only the submitted request once', async ()=>{
  const run = simulate(n=>({profile:{syncedAt:200,syncRequestId:n===2?id:null}}));
  const first = run.ctx.bindPokerPlus();
  run.ctx.bindPokerPlus();
  await first;
  assert.equal(run.reads(),2);
  assert.deepEqual(run.events,['render','saved','return','done']);
  assert.equal(run.ctx.input.value,'');
});
test('account change while awaiting a reply cancels confirmation',async ()=>{
  const run = simulate((n,ctx)=>{
    ctx.owner='Bob';
    return {profile:{syncedAt:200,syncRequestId:id}};
  });
  await run.ctx.bindPokerPlus();
  assert.deepEqual(run.events,[]);
  assert.equal(run.reads(),1);
});
test('only valid local request IDs persist with the profile',async ()=>{
  const server = fs.readFileSync(require.resolve('../lib/pokerplus.js'),'utf8');
  let stored;
  const ctx = {canonicalAccountId:x=>x,require:()=>({}),PROFILE_HASH_KEY:'p',PROFILE_SYNC_AT_HASH_KEY:'t',
    pokerPlusProfileNickname:()=>'',pokerPlusSnapshotHashKey:()=>'history',
    pokerPlusStatsSnapshotFromProfile:()=>({date:'2026-12-19'}),parseStatsSnapshots:noop,
    redisPipeline:async cmds=>{
      assert.equal(cmds.at(-2)[0],'HSET');
      assert.equal(cmds.at(-2)[1],'history');
      assert.equal(cmds.at(-1)[0],'HGETALL');
      stored=JSON.parse(cmds[0].at(-1));return cmds.map(()=>({result:0}));
    }};
  vm.runInNewContext(server.slice(server.indexOf('async function savePokerPlusProfile('),
    server.indexOf('function pokerPlusProfileNickname(')),ctx);
  await ctx.savePokerPlusProfile('A',{},id);
  assert.equal(stored.syncRequestId,id);
  assert.ok(stored.syncedAt);
  await ctx.savePokerPlusProfile('A',{syncRequestId:id},'invalid');
  assert.equal(stored.syncRequestId,undefined);
});
test('manual refresh uses server key and waits for its own write after timeout',async ()=>{
  const {ctx,events,reads} = simulate(n=>({profile:{syncedAt:200,syncRequestId:n===2?id:null}}));
  let request;
  Object.assign(ctx,{
    pokerPlusActiveLoadPromise:null, input:{value:''}, document:{querySelector:()=>null},
    section:{dataset:{}}, setProfileStatusLoading:noop, setPokerPlusInitialLoading:noop,
    pokerPlusFetchRefreshWithRetry:async (_,options)=>{
      request=JSON.parse(options.body);
      throw Object.assign(Error(),{name:'AbortError'});
    }
  });
  const start = client.indexOf('  function loadProfile(refresh, options)');
  vm.runInNewContext(client.slice(start,client.indexOf('  function maybeAutoRefreshPokerPlus(',start)),ctx);
  const result = await ctx.loadProfile(true);
  assert.deepEqual(request,{refresh:'1',syncRequestId:id});
  assert.equal(result.refreshStatus,'done');
  assert.equal(reads(),2);
  assert.deepEqual(events,['render','done']);
});
