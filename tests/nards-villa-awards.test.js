'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {award, read, backfill} = require('../lib/nards-villa-awards');
const t = {id:'T1', title:'Вечерние нарды', status:'completed', finishedAt:100,
  entries:[{id:'one',accountId:'ID1'},{id:'two',accountId:'ID2'},{id:'three',withdrawn:true}],
  winnerId:'two', paymentPlan:[{key:'prize:two',amount:501}]};

test('only the winning account receives a trophy, with actual prize and attendance',()=>{
  const [key,id,json]=award(t);
  assert.ok(key.endsWith(':ID2'));
  assert.equal(id,t.id);
  assert.deepEqual(JSON.parse(json),{title:t.title,date:100,players:2,amount:501,unit:'chips'});
  for(const changes of [{status:'cancelled'},{status:'running'},{winnerId:null},{winnerId:'three'}])
    assert.equal(award({...t,...changes}),null);
  const ticket=JSON.parse(award({...t,prizeKind:'tickets',prizeAmounts:[1500]})[2]);
  assert.equal(ticket.unit,'ticket');
  assert.equal(ticket.amount,1500);
});

test('import skips expired records, preserves existing trophies and orders wins newest first',async()=>{
  const [key,id,json]=award(t);
  const wins=new Map([[id,json]]);
  let cursor=null;
  const redis=async commands=>commands.map(([cmd,k,a,b])=>{
    switch(cmd){
      case 'GET':return cursor;
      case 'ZCARD':return 3;
      case 'ZRANGE':return ['T1','T2','T3'];
      case 'MGET':return [JSON.stringify({...t,finishedAt:99}),null,JSON.stringify({...t,id:'T3',finishedAt:200})];
      case 'HSETNX':assert.equal(k,key);if(!wins.has(a))wins.set(a,b);return 1;
      case 'SET':cursor=a;return 'OK';
      case 'HVALS':return k===key?[...wins.values()]:[];
      default:throw Error(cmd);
    }
  });
  await backfill(redis);
  await backfill(redis);
  assert.equal(cursor,'done');
  assert.deepEqual((await read('ID2',redis)).map(w=>w.date),[200,100]);
  assert.deepEqual(await read('ID1',redis),[]);
});
