const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const vm = require('node:vm');
const source = readFileSync(require.resolve('../app-club-tour.js'), 'utf8');

function setup(store = new Map(), allow = false) {
  const requests = [];
  const window = {
    addEventListener(){}, dispatchEvent(){},
    Telegram: {WebApp: {initData:'test', requestWriteAccess(cb){cb(allow);}}}
  };
  vm.runInNewContext(source, {
    window, document:{body:{dataset:{view:'home'}, classList:{remove(){}}}},
    localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},
    sessionStorage:new Map(), queueMicrotask, setTimeout, clearTimeout, AbortSignal,
    CustomEvent:class {}, getApiBase:()=>'', pokerApiAuthJsonBody:v=>v,
    fetch:async(path,{body})=>{
      requests.push([path,JSON.parse(body)]);
      return {ok:true,json:async()=>({ok:true,subscribed:true})};
    }
  });
  return {tour:window.clubTour,requests};
}

const first = {verified:true,newAccount:true,user:{memberId:'demo',first_name:'Алекс'}};
test('First name without username, resume per member and no replay after completion',()=>{
  const store = new Map();
  const {tour, requests} = setup(store);
  assert.equal(tour.auth(first).name,'Алекс');
  tour.enter('map',{room:3});
  const restored = setup(store).tour;
  assert.equal(restored.auth({...first,newAccount:false,user:{memberId:'other'}}).step,'entrance');
  assert.equal(restored.auth({...first,newAccount:false}).room,3);
  restored.finish('complete');
  assert.equal(setup(store).tour.auth(first),undefined);
  assert.deepEqual(requests,[]);
});
test('Refusing Telegram permission does not send a subscription request',async()=>{
  const {tour,requests} = setup();
  assert.equal(await tour.subscribe(),false);
  assert.deepEqual(requests,[]);
});
test('Consent only sends the subscription request',async()=>{
  const {tour,requests} = setup(new Map(),true);
  await tour.subscribe();
  assert.deepEqual(requests,[['/api/raffle-subscribe',{clubWelcome:true,unsubscribe:false}]]);
});

test('Mini App automatically registers a verified Telegram user once', async()=>{
  const path=require.resolve('../lib/api-handlers/auth-telegram');
  const local=require('node:module').createRequire(path);
  const mod={exports:{}};
  const writes=[];
  let id=null;
  const mocks={
    '../resolve-telegram-auth':{validateMiniAppInitData:data=>data==='fixture'?{id:123,first_name:'Саша'}:null},
    '../redis':{pipeline:async()=>{writes.push('login');return [{result:1}]}},
    '../account-id':{getDtIdByUserId:async()=>id,ensureDtIdForUserId:async()=>{writes.push('create');return id='ID123456'},linkUserIdToDtId:async()=>writes.push('link')},
    '../account-link-guard':{resolveTrustedAuthDtId:async()=>({dtId:id})},
    '../club-insights':{recordLogin:()=>writes.push('event')},
    '../referrals':{applyReferralForAccount:async()=>writes.push('referral')},
    '../session-revocation':{issuePwaSession:async()=>{writes.push('session');return 'test'}}
  };
  vm.runInNewContext(readFileSync(path,'utf8'),{module:mod,process:{env:{TELEGRAM_BOT_TOKEN:'test'}},require:k=>mocks[k]||local(k),console,URLSearchParams});
  const login=(initData='fixture',status=200)=>mod.exports({method:'POST',body:{initData,wantPwaSession:true}},
    {setHeader(){},status(code){assert.equal(code,status);return this},json(data){return data}});
  await login('invalid',401);
  assert.deepEqual(writes,[]);
  const first=await login();
  assert.equal(first.newAccount,true);
  assert.equal(first.pwaSession,'test');
  const returning=await login();
  assert.equal(returning.dtId,id);
  assert.equal(returning.newAccount,false);
  assert.equal(writes.filter(x=>x==='create').length,1);
  assert.equal(writes.filter(x=>x==='referral').length,1);
});

test('Telegram entrance leads to resumable home tips, independent from browser onboarding',()=>{
  const store=new Map();
  const {tour}=setup(store);
  assert.equal(tour.auth(first).step,'entrance');
  assert.equal(setup().tour.auth({...first,pwa:true}).step,'entrance');
  tour.enter('intro2');
  const next=setup(store).tour;
  const returning={...first,newAccount:false};
  assert.equal(next.auth(returning).step,'intro2');
  next.finish('skip');
  assert.equal(setup(store).tour.auth(returning),undefined);
});

test('existing members see the release tour once even after completing the old tour',()=>{
  const store=new Map([['two-aces:tour:v2:demo',JSON.stringify({ended:'complete'})]]);
  const returning={...first,newAccount:false};
  const {tour}=setup(store);
  assert.equal(tour.auth(returning).step,'entrance');
  assert.equal(tour.auth(returning),false);
  tour.defer();
  assert.equal(tour.auth(returning).step,'entrance');
  tour.finish('complete');
  assert.equal(setup(store).tour.auth(returning),undefined);
  assert.equal(setup(store).tour.auth({...returning,verified:false}),undefined);
});
