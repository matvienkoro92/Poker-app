const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('node:fs').readFileSync(require.resolve('../app-raffles.js'), 'utf8');
const code = source.slice(source.indexOf('  function loadRaffles('), source.indexOf('  function applyRafflesData('));
const tick = () => new Promise(resolve => setImmediate(resolve));
const target = {id:'abc', completedNumber:589, winners:[{name:'Player'}]};
const response = data => ({status:200,json:async()=>({ok:true,...data})});
function fixture() {
  const requests = {};
  const c = {
    window:{},base:'https://example.test',rafflesCurrentTab:'active',rafflesLoadSeq:0,rafflesAccountingLoadSeq:0,
    rafflesRoot:null, raffleEmpty:null, raffleCurrent:null, setRaffleActiveActionsVisible(){},
    pokerRafflesApiQueryLeading:()=>'?initData=test', readPendingCompletedRaffleId:()=> '589',
    readPendingActiveRaffleId:()=>'',setRafflesTab(tab){ c.rafflesCurrentTab=tab; },
    renderCompletedRafflesPanel(){},renderStoredCompletedRafflesPanel(){c.visible=c.rafflesLastCompleted[0];},
    syncRaffleClock:r=>r,setTimeout(){},clearTimeout(){},
    fetch:url=>new Promise((resolve,reject)=>{requests[url.includes('completed-one')?'one':'list']={resolve,reject};}),
    applyRafflesData(data,tab,options){c.applied={data,options};}
  };
  vm.runInNewContext(code,c);
  c.loadRaffles();
  assert.equal(c.rafflesCurrentTab,'completed');
  return {c,requests};
}
test('winner link renders before list and stays available if list fails',async()=>{
  const {c,requests}=fixture();
  requests.one.resolve(response({raffle:target}));
  await tick();
  assert.equal(c.visible,target);
  assert.equal(c.applied,undefined);
  requests.list.reject(Error('offline'));
  await tick();
  assert.equal(c.visible,target);
});
test('recent list can satisfy link before individual response',async()=>{
  const {c,requests}=fixture();
  requests.list.resolve(response({recentCompletedRaffles:[target]}));
  await tick();
  assert.equal(c.applied.options.winnerLink,'589');
  requests.one.resolve(response({raffle:target}));
  await tick();
  assert.equal(c.visible,undefined);
});
test('older linked result survives list merge',async()=>{
  const {c,requests}=fixture();
  requests.one.resolve(response({raffle:target}));
  requests.list.resolve(response({recentCompletedRaffles:[{id:'later'},{id:'latest'}]}));
  await tick();
  assert.equal(c.applied.data.recentCompletedRaffles[0],target);
});
