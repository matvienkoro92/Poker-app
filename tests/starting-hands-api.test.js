const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const zlib=require('node:zlib');
async function call(body,linked='208238',authorized=true,storedValue){
 const commands=[];const res={setHeader(){},status(n){this.statusCode=n;return this;},json(d){this.data=d;return this;}};
 const module={exports:{}};
 vm.runInNewContext(fs.readFileSync('lib/api-handlers/starting-hands-runtime.js','utf8'),{module,Buffer,require(name){
 if(name==='../hand-opponents')return require('../lib/hand-opponents');
 if(name==='node:zlib')return zlib;
 if(name==='../../starting-hands/insights')return require('../starting-hands/insights');
 if(name==='../pokerplus')return {readBoundPokerPlusUserId:async()=>linked,NICKNAME_REVERSE_HASH_KEY:'nick-reverse',BIND_HASH_KEY:'bind',normalizePokerPlusNicknameKey:value=>String(value).trim().toLowerCase().replace(/ё/g,'е')};
 if(name==='../club-social')return {context:async()=>authorized?{accountId:'owner',body}:(res.status(401).json({ok:false}),null),redis:async cmds=>{commands.push(...cmds);const read=c=>c[0]==='GET'?'v1':body.action==='opponent-lookup'?(c[1]==='nick-reverse'?'ID1':'464311'):storedValue!==undefined?storedValue:zlib.gzipSync(JSON.stringify(c[2]==='list'?{playerId:linked,rows:[]}:{events:[],stacks:[{actor:'Вы',amount:12.5}]})).toString('base64');return cmds.map(c=>c[0]==='HMGET'?c.slice(2).map(id=>read(['HGET',c[1],id])):read(c));}};
 throw Error(name);
 }});await module.exports({method:'POST'},res);return {res,commands};
}
test('rejects unauthenticated reads without storage access',async()=>{const {res,commands}=await call({},'208238',false);assert.equal(res.statusCode,401);assert.equal(commands.length,0);});
test('ignores requested player ID and scopes list and replay to binding',async()=>{for(const action of ['list','replay']){const {res,commands}=await call({action,playerId:'208238',handId:'123'},'999');assert.equal(res.statusCode,200);assert.ok(commands.every(c=>c[1].startsWith('poker_app:starting-hands:999:')));}});
test('unbound account does not read imported history',async()=>{const {res,commands}=await call({},'');assert.equal(res.data.rows.length,0);assert.equal(commands.length,0);});
test('version check reads only active history pointer',async()=>{const {res,commands}=await call({action:'version'},'999');assert.equal(res.statusCode,200);assert.equal(res.data.version,'v1');assert.equal(res.data.playerId,'999');assert.equal(commands.length,1);assert.equal(commands[0][0],'GET');});
test('invalid hand identifiers are rejected',async()=>{const {res}=await call({action:'replay',handId:'../list'});assert.equal(res.statusCode,400);});

test('insights batch is bounded and uses only bound owner keys',async()=>{
 for(const handIds of [[],['../list'],Array(101).fill('1')])assert.equal((await call({action:'insights',handIds})).res.statusCode,400);
 const {res,commands}=await call({action:'insights',handIds:['123','456'],playerId:'208238'},'999');
 assert.equal(commands.length,2);assert.equal(commands[1][0],'HMGET');assert.equal(res.statusCode,200);assert.deepEqual(Object.keys(res.data.signals),['123','456']);
 assert.ok(commands.every(c=>c[1].startsWith('poker_app:starting-hands:999:')));
 assert.ok(!JSON.stringify(res.data).includes('events'));
});
test('stack batch returns only the bound hero stack in minor units',async()=>{
 const {res,commands}=await call({action:'stacks',handIds:['123','456'],playerId:'208238'},'999');
 assert.equal(res.statusCode,200);assert.equal(res.data.stacks['123'],1250);assert.equal(res.data.stacks['456'],1250);
 assert.ok(commands.every(c=>c[1].startsWith('poker_app:starting-hands:999:')));
 assert.ok(!JSON.stringify(res.data).includes('events'));
});
test('opponent batches are bounded, owner-scoped and return only IDs',async()=>{
 for(const handIds of [[],['../list'],Array(101).fill('1')])assert.equal((await call({action:'opponents',handIds})).res.statusCode,400);
 const {res,commands}=await call({action:'opponents',handIds:['123'],playerId:'208238'},'999');
 assert.equal(res.statusCode,200);assert.deepEqual(res.data.signals['123'],[]);
 assert.ok(commands.every(c=>c[1].startsWith('poker_app:starting-hands:999:')));
 assert.ok(!JSON.stringify(res.data).includes('events'));
});
test('one unreadable replay does not fail the whole opponent search batch',async()=>{
 const {res}=await call({action:'opponents',handIds:['123']},'999',true,'not-a-gzip-replay');
 assert.equal(res.statusCode,200);assert.equal(res.data.signals['123'],null);
});
test('opponent nickname lookup resolves a Poker21 player ID',async()=>{
 const {res,commands}=await call({action:'opponent-lookup',query:'Мажор'},'999');
 assert.equal(res.statusCode,200);assert.deepEqual(Array.from(res.data.playerIds),['464311']);
 assert.equal(JSON.stringify(commands.slice(1)),JSON.stringify([['HGET','nick-reverse','мажор'],['HGET','bind','ID1']]));
});

test('export is private, bounded and pinned to the displayed history version',async()=>{
 for(const handIds of [[],['../list'],['1','1'],Array.from({length:51},(_,i)=>String(i))])assert.equal((await call({action:'export',handIds,version:'v1'})).res.statusCode,400);
 const denied=await call({action:'export',handIds:['123'],version:'v1'},'999',false);assert.equal(denied.res.statusCode,401);assert.equal(denied.commands.length,0);
 for(const version of [undefined,'old']){const mismatch=await call({action:'export',handIds:['123'],version});assert.equal(mismatch.res.statusCode,409);assert.equal(mismatch.commands.length,1);}
 const {res,commands}=await call({action:'export',handIds:['123','456'],version:'v1',playerId:'other'},'999');
 assert.equal(res.statusCode,200);assert.equal(res.data.playerId,'999');assert.equal(res.data.version,'v1');assert.equal(res.data.hands.length,2);assert.equal(res.data.hands[0].handId,'123');assert.ok(res.data.hands[0].replay.events);
 assert.ok(commands.every(c=>c[1].startsWith('poker_app:starting-hands:999:')));
 assert.equal((await call({action:'export',handIds:['123'],version:'v1'},'999',true,null)).res.statusCode,404);
});

test('paused endpoint returns before loading the history runtime', () => {
 const handler = require('../lib/api-handlers/starting-hands');
 const res = {setHeader(){}, status(code){this.code=code;return this;}, end(){}, json(body){this.body=body;}};
 handler({method:'OPTIONS'},res);
 assert.equal(res.code,200);
 handler({method:'POST'},res);
 assert.equal(res.code,503);
 assert.equal(res.body.code,'starting_hands_paused');
 assert.equal(require.cache[require.resolve('../lib/api-handlers/starting-hands-runtime')],undefined);
});
