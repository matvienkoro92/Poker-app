'use strict';
const envPath=process.argv.find(arg=>arg.startsWith('--env='))?.slice(6);if(envPath)process.loadEnvFile(envPath);
async function main(){
 const redis=require('../lib/redis'),index=require('../lib/raffle-prize-totals');
 const pipeline=(commands,options)=>redis.pipeline(commands,{...options,throwOnError:true,timeoutMs:15000,context:'raffle.prize-totals.rebuild'});
 const run=async commands=>(await pipeline(commands)).map(row=>{if(row.error)throw Error(row.error);return row.result;});
 const history=process.argv.includes('--with-history');
 const records=await require('../lib/raffle-card-snapshot').read(run);
 console.log(JSON.stringify({raffles:records.length,apply:process.argv.includes('--apply')}));
 if(history) {
  const expected=new Map();
  for(const record of records){
   for(const [field,value] of Object.entries(index.playerFields(record))){
    expected.set(field,(expected.get(field)||0)+value);
   }
  }
  const fields=[...expected.keys()];
  const sum=prefix=>fields.filter(f=>f.startsWith(prefix)).reduce((n,f)=>n+expected.get(f),0);
  console.log(JSON.stringify({identities:fields.length/2,wins:sum('wins:'),issuedRubles:sum('issued:')/100}));
  if(!records.length || !fields.length)throw Error('Empty archive or no issued prizes');
  if(!process.argv.includes('--apply'))return;
  // Reconcile only the two history fields. Retain support totals and readiness.
  let changed=0;
  for(let i=0;i<records.length;i+=20){
   const batch=records.slice(i,i+20);
   const counts=await run(batch.map(record=>[...index.reconcileCommand(record,{}),'history']));
   changed+=counts.reduce((a,b)=>a+Number(b),0);
  }
  for(let i=0;i<fields.length;i+=150){
   const batch=fields.slice(i,i+150);
   const [saved]=await run([['HMGET',index.TOTALS,...batch]]);
   if(!Array.isArray(saved)||saved.length!==batch.length||batch.some((field,j)=>Number(saved[j])!==expected.get(field)))throw Error('History mismatch');
  }
  await run([['HSET',index.TOTALS,index.PLAYER_READY,'1']]);
  const [ready]=await run([['HGET',index.TOTALS,index.PLAYER_READY]]);
  if(ready!=='1')throw Error('Missing history readiness marker');
  console.log(JSON.stringify({ready:true,changed,verified:fields.length,raffles:records.length}));
  return;
 }
 if(!process.argv.includes('--apply'))return;
 const maps=await index.contributions(records,pipeline);
 for(let i=0;i<records.length;i+=25){
  const commands=records.slice(i,i+25).map((r,j)=>index.reconcileCommand(r,maps[i+j]));
  await run(commands);console.log(JSON.stringify({indexed:Math.min(i+25,records.length),total:records.length}));
 }
 await run([['EVAL',index.MARK_READY,3,'poker_app:raffle_ids',index.DIGESTS,index.READY]]);
 console.log(JSON.stringify({ready:true,indexed:records.length}));
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
