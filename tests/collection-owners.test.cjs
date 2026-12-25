const test=require('node:test');
const assert=require('node:assert/strict');
const owners=require('../lib/collection-owners');
test('club and themed space suits have independent owners',()=>{
 const keys=owners.keys({level:60},{grants:['6:outfit','6:vehicle','6:paint']});
 assert.ok(keys.has('theme:space'));
 assert.ok(!keys.has('set:space'));
 for(const k of ['cup:6','vehicle:6:vehicle','vehicle:6:paint','vehicle:bicycle'])assert.ok(keys.has(k));
 assert.ok(!keys.has('vehicle:6:edition'));
});
test('paginated public nicks only, deduplicated by linked account',async()=>{
 const ids=Array.from({length:32},(_,i)=>['ID'+i,String(9900000+Math.min(i,30))]);
 const redis=async commands=>commands[0][0]==='HGETALL'?[ids.flat(),0,0]:
 [ids.map((_,i)=>JSON.stringify({nickname:'Nick'+i,email:'private'})),...Array(5).fill([]),...ids.map(()=>[])];
 const a=await owners.read(redis,'set:tropical',0),b=await owners.read(redis,'set:tropical',1);
 assert.equal(a.count,31);assert.equal(a.names.length,30);assert.equal(b.names.length,1);
 assert.ok([...a.names,...b.names].every(s=>/^Nick\d+$/.test(s)));
 assert.equal((await owners.read(redis,'theme:space')).count,0);
});
