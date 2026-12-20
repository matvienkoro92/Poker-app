const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('profile renders cached identity before a delayed account response', async () => {
  const source = fs.readFileSync('app-profile.js', 'utf8');
  const body = source.slice(source.indexOf('function loadProfilePublicShowcaseInitial()'), source.indexOf('function initProfilePublicShowcase()'));
  const renders = [], loading = [];
  let reply;
  const ctx = vm.createContext({
    document: { getElementById: () => null },
    pokerReadProfileUserInfoSessionCache: () => ({ok: true, userName: 'Saved'}),
    refreshProfilePublicShowcase: data => renders.push(data),
    setProfilePublicShowcaseLoading: value => loading.push(value),
    loadCurrentProfileUserInfo: () => new Promise(resolve => { reply = resolve; })
  });
  vm.runInContext(body + '\nloadProfilePublicShowcaseInitial();', ctx);
  assert.equal(renders[0].userName, 'Saved');
  assert.deepEqual(loading, [false]);
  reply({ok: true, userName: 'Updated'});
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(renders.at(-1).userName, 'Updated');
});

test('hung profile request times out even when fetch does not settle', async () => {
  const source = fs.readFileSync('app-profile-user-info.js', 'utf8');
  const body = source.slice(source.indexOf('function pokerFetchProfileUserInfo('), source.indexOf('function loadCurrentProfileUserInfo()'));
  let timeout, aborted = false;
  const ctx = vm.createContext({
    fetch: () => new Promise(() => {}),
    AbortController: class { abort() { aborted = true; } },
    setTimeout: fn => { timeout = fn; return 1; }, clearTimeout: () => {}
  });
  vm.runInContext(body, ctx);
  const request = ctx.pokerFetchProfileUserInfo('/api/users');
  timeout();
  await assert.rejects(request, /timed out/);
  assert.equal(aborted, true);
});

test('club profile waits for the first scene together, skips warm visits and bounds missing content', () => {
  const source = fs.readFileSync('app-view-router.js', 'utf8');
  const body = source.slice(source.indexOf('function profileClubSceneReady('), source.indexOf('function bindProfileWhenReady('));
  let now=0, next, visible=false, character=true;
  const image={complete:false};
  const root={querySelector(selector){
    if(selector==='#profilePublicStatusSection')return {dataset:{levelState:'ready'}};
    if(selector==='#homeMyCups')return {querySelector:()=>null,querySelectorAll:()=>[image]};
    if(selector.includes('ActivityValue'))return {textContent:'42'};
    if(selector.includes('character-ready'))return character;
    if(selector.includes('club-vehicle'))throw Error('Vehicle must not block profile');
    return null;
  }};
  const ctx=vm.createContext({
    root,document:{body:{dataset:{view:'profile'}},getElementById:()=>({dataset:{loadingView:'profile'}})},
    Date:{now:()=>now},setTimeout(fn,delay){next=()=>{now+=delay;fn()};},clearTimeout(){next=null},
    pokerShowSectionLoadingOverlay(){visible=true},
    pokerHideSectionLoadingOverlay(){visible=false;ctx.pokerSectionLoadingStopWaiting()}
  });
  vm.runInContext(body,ctx);
  ctx.waitForProfileClubScene(root);
  assert.equal(visible,true);

  next();
  assert.equal(now,1000);
  assert.equal(visible,true);
  image.complete=true;
  next();
  assert.equal(visible,false);
  ctx.waitForProfileClubScene(root);
  assert.equal(visible,false);
  character=false;
  ctx.waitForProfileClubScene(root);
  now+=2500;
  next();
  assert.equal(visible,false);
});
