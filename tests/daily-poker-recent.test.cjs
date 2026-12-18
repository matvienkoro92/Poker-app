const test=require('node:test'),assert=require('node:assert/strict');
const {indexCommands,latest}=require('../lib/daily-poker-recent');
test('recent prize index is bounded and orders by time instead of value',()=>{
 const games=Array.from({length:105},(_,i)=>({id:String(i),created_at:new Date(i*1000).toISOString()}));
 const [add,trim]=indexCommands(games);
 assert.equal(add.length,202);
 assert.deepEqual(add.slice(2,4),['104000','104']);
 assert.equal(trim[3],'-101');
});
test('recent prizes keep repeated hands and exclude admins and private profile fields',async()=>{
 const games=['a','admin','a'].map((user_id,i)=>({user_id,created_at:String(3-i)}));
 const rows=await latest({pipeline:async()=>[{result:['3','2','1']}],readGames:async()=>games.map(g=>({result:JSON.stringify(g)})),profilesFor:async()=>({a:{displayName:'Игрок',telegramUsername:'secret'},admin:{isAdmin:true}}),count:50,prizeFor:()=>'+50 бонусов'});
 assert.deepEqual(rows.map(r=>r.wonAt),['3','1']);
 assert.equal(JSON.stringify(rows).includes('secret'),false);
});
test('first opening reads only the newest batch when it contains enough wins',async()=>{
 const {bootstrap}=require('../lib/daily-poker-recent');
 let ready=false,reads=0;
 const source={usersKey:'players',listPrefix:'hands:',hasPrize:()=>true,
  pipeline:async commands=>commands.map(([cmd])=>{
   if(cmd==='GET')return {result:ready?'1':null};
   if(cmd==='SET')ready=true;
   if(cmd==='SMEMBERS')return {result:['a']};
   if(cmd==='LRANGE')return {result:Array.from({length:500},(_,i)=>'dpg_'+(1700000000000+i)+'_test')};
   return {result:1};
  }),
  readGames:async ids=>{
   reads++;assert.equal(ids.length,250);assert.equal(ids[0],'dpg_1700000000499_test');
   return ids.map(id=>({result:JSON.stringify({id,created_at:new Date(Number(id.split('_')[1])).toISOString()})}));
  }};
 await bootstrap(source);await bootstrap(source);
 assert.equal(reads,1);
});
