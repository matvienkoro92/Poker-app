'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const {bySlug,directSlug}=require('../app-link-routes');
const client=fs.readFileSync('app-api-tracking.js','utf8');

test('every public CRM destination has a stable direct route with no private parameters',()=>{
  const text=fs.readFileSync('app-player-crm-runtime-core.js','utf8').split('var CRM_LINK_TARGETS = [')[1].split('];')[0];
  const routes=[...text.matchAll(/startapp: "([^"]+)"/g)].map(m=>m[1]);
  assert(routes.length>=50);
  for(const name of routes)assert.equal(bySlug.get(directSlug(name))?.route,name);
  for(const [id,entry] of bySlug)assert.equal(directSlug(entry.route),id);
  for(const [raw,section] of [['hand_key_'+'a'.repeat(32),'hands'],['r_331','raffles'],['club_chat_dm_ID000001','club_chat'],['player_profile_ID111111','profile'],['news_152','news'],['schedule__ref_ID123456','schedule']]){
    assert.equal(directSlug(raw),directSlug(section));
  }
  for(const invalid of ['','link_stats_'+'b'.repeat(64),'admin_deposits','unregistered','ref_00ab12cd'])assert(!directSlug(invalid));
});

function fixture(start) {
  const values=new Map(), listeners={},calls=[],routes=[];
  const scope={location:{search:start,hostname:'example.test'},URLSearchParams,crypto:require('node:crypto').webcrypto,
    sessionStorage:{getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)},
    getInstallationId:()=> 'ins_browser1234',getVisitorId:()=>scope.actor||'w_guest123456',
    document:{getElementById:()=>null,addEventListener(){}},addEventListener:(name,fn)=>listeners[name]=fn,
    getApiBase:()=>'/mock',pokerDirectLinkSlug:directSlug,setTimeout:fn=>fn(),
    __pokerApplyStartAppDeepLink:name=>routes.push(name),
    pokerApiAuthJsonBody:body=>scope.actor?{...body,pwaSession:'test'}:body,
    fetch:async(url,opts)=>{
      calls.push({url,body:JSON.parse(opts.body)});
      return {status:200,json:async()=>({recorded:true,link:{params:{target_startapp:'hands'}}})};
    }};
  scope.window=scope;
  vm.runInNewContext(client,scope);
  return {scope,listeners,calls,routes};
}
const flush=()=>new Promise(r=>setImmediate(r));
test('explicit campaign wins over ordinary route; Telegram suffix, PWA and push handling',()=>{
  const {scope}=fixture('?startapp=hands&ref=ref_aa11bb22');
  assert.equal(scope.getPokerTrackingRefFromEnv(),'ref_aa11bb22');
  scope.location.search='?startapp=hands&_push_open=sometoken';
  assert.equal(scope.getPokerTrackingRefFromEnv(),'');
  scope.location.search='';
  scope.Telegram={WebApp:{initDataUnsafe:{start_param:'ref_aa11bb22__ref_ID123456'}}};
  assert.equal(scope.getPokerTrackingRefFromEnv(),'ref_aa11bb22');
  scope.Telegram.WebApp.initDataUnsafe.start_param='club_feed';
  assert.equal(scope.getPokerTrackingRefFromEnv(),'ref_'+directSlug('club_news'));
});
test('signing in while the hit is pending never drops the first action or repeats the landing',async()=>{
  const {scope,listeners,calls,routes}=fixture('?startapp=ref_cafebabe');
  scope.updateVisitorCounter();
  scope.trackLinkSessionEvent('view:hands');
  scope.actor='ID123456';
  listeners['poker-telegram-auth']();
  scope.trackLinkSessionEvent('view:profile');
  await flush();
  const hits=calls.filter(c=>c.url.endsWith('-hit'));
  assert.equal(hits.length,2);
  assert.equal(hits[1].body.pwaSession,'test');
  assert.equal(new Set(calls.map(c=>c.body.visit_id)).size,1);
  assert.deepEqual(routes,['hands']);
  assert.deepEqual(calls.filter(c=>c.body.action?.startsWith('view:')).map(c=>c.body.action).sort(),['view:hands','view:profile']);
});
test('lost responses retry each write with the original identifier',async()=>{
  const {scope,calls}=fixture('?startapp=hands');
  const original=scope.fetch,seen=new Set();
  scope.fetch=async (url,opts)=>{
    const response=await original(url,opts);
    if(!seen.has(url)){seen.add(url);throw Error('response lost');}
    return response;
  };
  scope.updateVisitorCounter();
  scope.trackLinkSessionEvent('view:hands');
  await flush();
  assert.equal(calls.length,4);
  assert.deepEqual(calls[0],calls[1]);
  assert.deepEqual(calls[2],calls[3]);
  assert.match(calls[2].body.event_id,/^[a-f0-9]{32}$/);
});

test('hit endpoint selects only a verified canonical account and creates only catalog links',async()=>{
  const commands=[];
  const file=require.resolve('../lib/api-handlers/tracking-link-hit');
  const localRequire=require('node:module').createRequire(file);
  const scope={module:{exports:{}},process:{env:{}},require(name){
    if(name==='../redis')return {isConfigured:()=>true,pipeline:async ([cmd])=>{
      commands.push(cmd);
      if(cmd[0]==='HGET')return [{result:null}];
      return [{result:cmd[2]===2 ? cmd[6] : 1}];
    }};
    if(name==='../resolve-telegram-auth')return {
      resolveTelegramIdentity:(_,body)=>body.pwaSession==='verified'||body.initData==='verified'?{id:42}:null,
      memberIdFromIdentity:id=>id?'tg_42':''
    };
    if(name==='../analytics-tracking')return {resolveAnalyticsAccount:async id=>id==='tg_42'?'ID123456':''};
    return localRequire(name);
  }};
  vm.runInNewContext(fs.readFileSync(file,'utf8'),scope);
  const call=async extra=>{
    const body={ref:'ref_'+directSlug('hands'),direct:true,visitor_id:'ID999999',installation_id:'ins_guest12345678',visit_id:'a'.repeat(32),...extra};
    return scope.module.exports({headers:{},method:'POST',body},{setHeader(){},status(){return this},json(d){return d}});
  };
  for (const [extra,expected] of [[{},'ins_guest12345678'],[{pwaSession:'verified'},'ID123456'],[{initData:'verified'},'ID123456']]){
    const result=await call(extra);
    assert(result.recorded);
    assert.equal(result.link.params.category,'Прямые ссылки');
    assert.equal(result.link.params.target_startapp,'hands');
    const cmd=commands.at(-1),args=cmd.slice(3+cmd[2]);
    assert.equal(args[2],expected);
    assert.equal(JSON.parse(args[4]).visitorId,expected);
    assert(!JSON.stringify(cmd).includes('ID999999'));
  }
  assert.equal((await call({ref:'ref_fedc1234'})).recorded,false);
  assert.equal(commands.at(-1)[0],'HGET');
});
