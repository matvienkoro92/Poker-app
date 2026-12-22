'use strict';
// Run from the repository root with the approved Redis environment. No live ledger writes.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const db=require('../lib/redis'),store=require('../lib/deposit-store'),v=require('../lib/deposit-ledger-version');
const run=async commands=>(await db.pipeline(commands,{throwOnError:true,context:'deposit.migration',timeoutMs:180000,skipLedgerCache:true})).map(x=>x.result);
const one=async(...cmd)=>(await run([cmd]))[0];
const liveDigest=()=>one('EVAL',"local digest=redis.sha1hex(redis.call('GET',KEYS[1])); if digest~=redis.call('GET',KEYS[2]) then return 'invalid' end return digest",2,v.ledgerKey,v.versionKey);
async function snapshot(previous){
  let raw,digest,version;
  const target=await liveDigest();
  assert.match(target,/^[a-f0-9]{40}$/);
  if(!previous){
    const files=fs.existsSync('backups')?fs.readdirSync('backups').filter(f=>/^ledger-[a-f0-9]{40}\.json$/.test(f)).map(f=>'backups/'+f):[];
    files.sort((a,b)=>fs.statSync(b).mtimeMs-fs.statSync(a).mtimeMs);
    if(files.length){
      const initial=fs.readFileSync(files[0],'utf8');
      previous={raw:initial,digest:v.versionOf(initial)};
    }
  }
  if(previous){
    raw=previous.raw;digest=previous.digest;
    for(let i=0;i<100&&digest!==target;i++){
      const delta=await one('GET',v.ledgerKey+':v2:delta:'+digest);
      if(!delta)break;
      raw=store.apply(raw,JSON.parse(delta.slice(40)).patch);
      digest=delta.slice(0,40);
      assert.equal(v.versionOf(raw),digest);
    }
    version=target;
  }
  if(digest!==target){
    [raw,digest,version]=await one('EVAL',"local s=redis.call('GET',KEYS[1]);return {s,redis.sha1hex(s),redis.call('GET',KEYS[2])}",2,v.ledgerKey,v.versionKey);
  }
  assert.equal(v.versionOf(raw),digest);assert.equal(digest,version);
  const state=JSON.parse(raw);
  assert.ok(state.entries.length&&state.requests.length&&JSON.stringify(state)===raw);
  fs.mkdirSync('backups',{recursive:true,mode:0o700});
  const f='backups/ledger-'+digest+'.json';
  if(!fs.existsSync(f))fs.writeFileSync(f,raw,{flag:'wx',mode:0o600});
  assert.ok(fs.readFileSync(f,'utf8')===raw);
  console.log('Verified backup',f,Buffer.byteLength(raw));
  return {state,raw,digest};
}
const prefix=v.ledgerKey+':v2:g:';
const verifyLua=`
local rows={}
for _,k in ipairs(ARGV) do
 local value=redis.call('HGET',KEYS[1],k)
 if not value then return 'missing' end
 local score=redis.call('ZSCORE',KEYS[2],k)
 rows[#rows+1]=redis.sha1hex(value)..':'..(score and string.format('%.0f',tonumber(score)) or '0')
end
return redis.sha1hex(table.concat(rows,','))`;
async function verify(root,state,exact=true){
  const records=[...store.records(state)],rows=root+':rows',dates=root+':dates';
  const [count,dated]=await run([['HLEN',rows],['ZCARD',dates]]);
  const datedExpected=records.filter(([,a])=>a[1]>0).length;
  assert.ok(exact?count===records.length&&dated===datedExpected:count>=records.length&&dated>=datedExpected);
  const checks=[];
  for(let i=0;i<records.length;i+=160){
    const chunk=records.slice(i,i+160);
    checks.push([['EVAL',verifyLua,2,rows,dates,...chunk.map(([k])=>k)],
      v.versionOf(chunk.map(([,a])=>v.versionOf(a[0])+':'+a[1]).join(','))]);
  }
  for(let i=0;i<checks.length;i+=12){
    const part=checks.slice(i,i+12),actual=await run(part.map(([cmd])=>cmd));
    assert.deepEqual(actual,part.map(([,digest])=>digest));
  }
  console.log('Verified rows',count,'dated',dated);
}
async function stage(root,state){
  const list=[...store.records(state)],rows=root+':rows',dates=root+':dates';
  const batches=[];
  for(let i=0;i<list.length;i+=150){
    const chunk=list.slice(i,i+150),dated=chunk.filter(([,a])=>a[1]>0);
    batches.push(['HSET',rows,...chunk.flatMap(([k,a])=>[k,a[0]])],['EXPIRE',rows,86400]);
    if(dated.length)batches.push(['ZADD',dates,...dated.flatMap(([k,a])=>[a[1],k])],['EXPIRE',dates,86400]);
  }
  for(let i=0;i<batches.length;i+=20)await run(batches.slice(i,i+20));
}
async function audit(root,{state,digest}){
  assert.equal(await one('GET',root+':version'),digest);
  await verify(root,state,false);
  const [m,p]=await run([['GET',root+':meta'],['GET',root+':pending']]);
  const meta=JSON.parse(m);
  assert.ok(m===JSON.stringify(store.metadata(state,meta.day)));
  assert.ok(p===JSON.stringify(store.pending(state)));
  const admin=require('../lib/admin-deposits'),view=admin.view(state);
  for(const key of ['total','paid','remaining'])assert.equal(view.totals[key],meta.totals[key]);
  assert.equal(await one('GET',root+':version'),digest);
  console.log('Verified totals, pending and routing',digest);
}
async function main(){
  const mode=process.argv[2]||'audit',current=await one('GET',store.active);
  if(mode==='disable'){
    assert.ok(current&&current.startsWith(prefix)&&current===process.argv[3]);
    assert.equal(await one('EVAL',"if redis.call('GET',KEYS[1])==ARGV[1] then return redis.call('DEL',KEYS[1]) end return 0",1,store.active,current),1);
    return;
  }
  if(mode==='audit'){
    assert.ok(current?.startsWith(prefix));
    for(let i=0;i<5;i++){
      const latest=await snapshot();
      try{return await audit(current,latest);}
      catch(error){if(await liveDigest()===latest.digest||i===4)throw error;}
    }
  }
  assert.ok(['activate','stage'].includes(mode)&&!current);
  let snap=await snapshot();
  const root=prefix+crypto.randomUUID();
  console.log('Staging',root);
  await stage(root,snap.state);
  for(let attempt=0;attempt<12;attempt++){
    if(await liveDigest()!==snap.digest){
      const newer=await snapshot(snap);
      const delta=store.changes(snap.state,newer.state),commands=[];
      for(const [id,value,date] of delta){
        commands.push(value?['HSET',root+':rows',id,value]:['HDEL',root+':rows',id]);
        commands.push(value&&date?['ZADD',root+':dates',date,id]:['ZREM',root+':dates',id]);
      }
      if(commands.length)await run(commands);
      snap=newer;
      console.log('Caught up',delta.length);
    }
    const {state,digest}=snap;
    await run(['meta','pending','version'].map((k,i)=>['SET',root+':'+k,[JSON.stringify(store.metadata(state)),JSON.stringify(store.pending(state)),digest][i],'EX',86400]));
    await audit(root,snap);
    if(mode!=='activate')return;
  const switchLua=`
if redis.call('EXISTS',KEYS[2])==1 then return 0 end
if redis.sha1hex(redis.call('GET',KEYS[1]))~=ARGV[1] or redis.call('GET',KEYS[1]..':version')~=ARGV[1] then return 0 end
if redis.call('GET',ARGV[2]..':version')~=ARGV[1] then return 0 end
for i=3,#KEYS do if redis.call('EXISTS',KEYS[i])==0 then return 0 end end
for i=3,#KEYS do redis.call('PERSIST',KEYS[i]) end
redis.call('SET',KEYS[2],ARGV[2])
return 1`;
    const switched=await one('EVAL',switchLua,7,v.ledgerKey,store.active,...['rows','dates','meta','pending','version'].map(x=>root+':'+x),digest,root);
    if(switched===1){console.log('Activated',root);return;}
    assert.ok(!await one('GET',store.active));
  }
  throw Error('Active snapshot changed during verification. Staging expires automatically.');
}
main().catch(e=>{console.error(e.code||'migration',e.message.slice(0,120),e.stack?.split('\n').filter(l=>l.includes('migrate.cjs:')).slice(-3));process.exitCode=1;});
