const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const src=fs.readFileSync('lib/pokerplus.js','utf8'),fn=src.slice(src.indexOf('async function refreshMiniAppPlayerBySavedKey('),src.indexOf('async function refreshMiniAppPlayer(',src.indexOf('async function refreshMiniAppPlayerBySavedKey(')));
async function run(mode){let fallback=0,saved=0;const result={data:{Id:'player1'},matchedUserAppId:'123',matchedEmail:'email',matchedKeyField:'key'};const ctx={readPokerPlusCiphertext:async()=>mode==='missing-key'?'':'stored-key',requestPokerPlusSavedKeyFastPath:async()=>{if(mode==='stale'){throw Error('binding failed')}if(mode==='auth'){throw Error('unauthorized')}return mode==='missing-meta'?null:result;},isPokerPlusBindRetryableError:e=>e.message==='binding failed',requestPokerPlusKeyBindVariants:async(ids,key,email)=>{fallback++;assert.ok(ids.includes('DT1'));assert.equal(key,'stored-key');return result;},savePokerPlusTelegramValue:async()=>{},savePokerPlusKeyField:async()=>{},saveBoundPokerPlusUserId:async(id,p,options)=>assert.equal(options.recordBoundAt,false),savePokerPlusEmail:async()=>{},normalizePlayerProfile:(data,id)=>({id}),pokerPlusResponseEmail:()=>'',pokerPlusReplacePlaceholderStats:async(_,p)=>p,savePokerPlusProfile:async()=>saved++};vm.createContext(ctx);vm.runInContext(fn,ctx);try{return {profile:await ctx.refreshMiniAppPlayerBySavedKey('DT1',['123'],'email'),fallback,saved};}catch(error){return {error,fallback,saved}}}
test('missing or stale metadata recovers with stored key and persists profile',async()=>{for(const mode of ['missing-meta','stale']){const r=await run(mode);assert.equal(r.fallback,1);assert.equal(r.saved,1);assert.equal(r.profile.id,'player1')}});
test('healthy fast path does not issue fallback',async()=>{const r=await run('healthy');assert.equal(r.fallback,0);assert.equal(r.saved,1)});
test('missing key and unauthorized upstream do not claim success',async()=>{for(const mode of ['missing-key','auth']){const r=await run(mode);assert.ok(r.error);assert.equal(r.fallback,0);assert.equal(r.saved,0)}});
test('profile status shows the actual error and clears it on successful refresh',()=>{const client=fs.readFileSync('app-profile-pokerplus.js','utf8');const status={textContent:'',dataset:{}},ctx={pokerPlusKeyRequired:false,pokerPlusRefreshErrorText:'Poker21 не принял ключ.',refreshBtn:null,statusRefreshBtn:null,pokerPlusLocale:()=> 'ru',document:{getElementById:()=>status}};vm.createContext(ctx);vm.runInContext(client.slice(client.indexOf('  function setPokerPlusRefreshButtonsState('),client.indexOf('  function setPokerPlusRefreshButtonsDisabled(')),ctx);ctx.setPokerPlusRefreshButtonsState('failed');assert.equal(status.textContent,'Poker21 не принял ключ.');ctx.setPokerPlusRefreshButtonsState('done');assert.equal(status.textContent,'Обновлено');ctx.setPokerPlusRefreshButtonsState('');assert.equal(status.hidden,true);});

test('missing key action opens Poker21 instructions from level feedback', () => {
  const client = fs.readFileSync('app-profile-pokerplus.js', 'utf8');
  const steps = [];
  const status = {dataset:{}, appendChild(button){ this.button = button; }};
  const ctx = {
    pokerPlusProfileLinked:true, pokerPlusLocale:()=> 'ru', feedback:null,
    refreshBtn:null, statusRefreshBtn:null, input:{hidden:false},
    document:{
      getElementById:()=>status,
      createElement:()=>({addEventListener(event, handler){ this[event] = handler; }})
    },
    setProfileTab:tab=>steps.push(tab), setProfilePoker21Tab:tab=>steps.push(tab),
    section:{querySelector:selector=>({scrollIntoView:()=>steps.push(selector)})}
  };
  vm.createContext(ctx);
  vm.runInContext(client.slice(client.indexOf('  var pokerPlusRefreshErrorText'),client.indexOf('  function pokerPlusRunFinally(')) +
    client.slice(client.indexOf('  function setPokerPlusRefreshButtonsState('),client.indexOf('  function setPokerPlusRefreshButtonsDisabled(')),ctx);
  ctx.setFeedback('Для обновления нужен ключ Poker21.', 'warn', true);
  ctx.setPokerPlusRefreshButtonsState('failed');
  assert.equal(status.button.textContent, 'Ввести ключ');
  status.button.click();
  assert.deepEqual(steps, ['poker21','stats','.profile-pokerplus-key-guide']);
});
