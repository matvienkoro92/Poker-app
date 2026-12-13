'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {createQueue,LAST,excluded}=require('../lib/raffle-manual-queue');

function fixture(deliver) {
  const keys=new Map(), calls=[];
  let time=1000000;
  const advance=ms=>{time+=ms;};
  const pipeline=async commands=>commands.map(([cmd,...args])=>{
    if(cmd==='GET') return {result:keys.get(args[0])||null};
    assert.equal(cmd,'EVAL');
    const [,count,last,status]=args;
    const idem=count===3?args[4]:null;
    const [expected,value,progress,id]=args.slice(2+count);
    if((keys.get(last)||'')!==expected || keys.has(idem)) return {result:0};
    keys.set(last,value);keys.set(status,progress);
    if(idem)keys.set(idem,id);
    return {result:1};
  });
  const queue=createQueue({pipeline,now:()=>time,sleep:advance,send:async id=>{
    calls.push(id);
    return deliver ? deliver(id) : {ok:true};
  }});
  return {queue,calls,keys,advance,pipeline,last:()=>JSON.parse(keys.get(LAST))};
}
const ids=Array.from({length:347},(_,i)=>String(i+1));
const payload={ids,text:'Розыгрыш',requestKey:'one'};

test('347 recipients, two workers, repeat clicks and continuation after deadline',async()=>{
  const {queue,calls,last,advance}=fixture();
  const job=await queue.enqueue({...payload,ids:[...ids,'42','-100','']});
  assert.equal(job.total,347);
  assert.equal((await queue.enqueue(payload)).replay,true);
  assert.equal((await queue.enqueue({...payload,text:'another',requestKey:'other'})).busy,true);
  await Promise.all([queue.drain(1000),queue.drain(1000)]);
  assert.ok(last().inProgress && last().processed>0 && last().processed<347);
  await queue.drain();
  assert.equal(last().sent,347);
  assert.equal(last().inProgress,false);
  assert.deepEqual(calls,ids);
  assert.equal((await queue.enqueue({...payload,requestKey:'two'})).replay,true);
  advance(601000);
  assert.equal((await queue.enqueue(payload)).replay,true);
  assert.notEqual((await queue.enqueue({...payload,requestKey:'three'})).id,job.id);
});

test('connection reset does not stop delivery, Telegram retry_after delays only rejected recipients',async()=>{
  let limited=true;
  const {queue,calls,last,advance}=fixture(id=>{
    if(id==='1')throw Error('ECONNRESET');
    if(id==='2'&&limited){limited=false;return {retryAfter:10};}
    if(id==='3')return {hint:'user_blocked'};
    if(id==='4')return {hint:'user_deactivated'};
    return {ok:true};
  });
  await queue.enqueue({...payload,ids:ids.slice(0,10)});
  await queue.drain();
  await queue.drain();
  assert.equal(calls.length,8);
  advance(10000);
  await queue.drain();
  assert.equal(calls.length,11);
  assert.equal(last().processed,10);
  assert.equal(last().sent,7);
  assert.deepEqual(last().unknown,['1']);
  assert.deepEqual(excluded(last()),['1','3','4']);
  assert.equal(calls.filter(id=>id==='2').length,2);
});

test('stale reserved batch is not resent after worker interruption',async()=>{
  const {queue,keys,calls,last,advance}=fixture();
  await queue.enqueue({...payload,ids:['1','2']});
  keys.set(LAST,JSON.stringify({...last(),batch:['1'],pending:['2'],resumeAt:1001000}));
  await queue.drain();
  assert.equal(calls.length,0);
  advance(1001);
  await queue.drain();
  assert.deepEqual(calls,['2']);
  assert.deepEqual(last().unknown,['1']);
  assert.equal(last().processed,2);
});

test('manual retry retains prior confirmations and refuses a stale source',async()=>{
  const {queue,keys,last}=fixture(id=>id==='2'?{hint:'failed'}:{ok:true});
  await queue.enqueue({...payload,ids:['1','2']});
  await queue.drain();
  const retry={ids:['2'],text:payload.text,retry:true,source:keys.get(LAST),requestKey:'retry'};
  await queue.enqueue(retry);
  await queue.drain();
  assert.deepEqual(last().successfulChatIds,['1']);
  await assert.rejects(queue.enqueue({...retry,requestKey:'stale'}),/изменился/);
});

test('admin POST accepts before delivery, cron resumes and only confirmed failures can be retried',async()=>{
  const {pipeline,last}=fixture();
  const tasks=[],recipients=[];
  const deps={
    '../redis':{pipeline,isConfigured:()=>true,sscanall:async()=>['11','22','33','44','-100']},
    '../resolve-telegram-auth':{resolveTelegramIdentity:()=>({}),memberIdFromIdentity:()=>123},
    '../api-auth':{isAdminIdentity:()=>true},
    '../raffle-manual-queue':require('../lib/raffle-manual-queue'),
    '@vercel/functions':{waitUntil:p=>tasks.push(p)},
    '../telegram-group-policy':{guardedFetch:async(url,opts)=>{
      const id=JSON.parse(opts.body).chat_id;
      recipients.push(id);
      if(id==='22')throw Error('ECONNRESET');
      if(id==='33')return {status:403,json:async()=>({description:'Forbidden: user is deactivated'})};
      if(id==='44'&&recipients.length===4)return {status:400,json:async()=>({description:'Bad request'})};
      return {ok:true,json:async()=>({ok:true})};
    }}
  };
  const ctx={require:k=>deps[k],module:{},process:{env:{BOT_TOKEN:'test',APP_URL:'mock'}},AbortSignal,console};
  require('node:vm').runInNewContext(require('node:fs').readFileSync(require.resolve('../lib/api-handlers/raffle-manual-subscribers'),'utf8'),ctx);
  const api=ctx.module.exports;
  async function call(body,query={}) {
    let output;
    await api({method:body?'POST':'GET',body,query},{setHeader(){},status(){return this;},json(data){output=data;}});
    return output;
  }
  const start=await call({broadcastIdempotencyKey:'test'});
  assert.equal(start.job.inProgress,true);
  assert.equal(start.job.total,4);
  api.startWorker();
  await Promise.all(tasks);
  assert.deepEqual(recipients,['11','22','33','44']);
  const progress=await call(null,{progress:'1'});
  assert.equal(progress.job.unknown,1);
  assert.equal(progress.job.failuresTotal,2);
  assert.equal(progress.job.inProgress,false);
  await call({retryFailedOnly:true,broadcastIdempotencyKey:'again'});
  await Promise.all(tasks);
  assert.deepEqual(recipients,['11','22','33','44','44']);
  assert.deepEqual(last().successfulChatIds,['11','44']);
  assert.equal((await call({retryFailedOnly:true})).ok,false);
});
