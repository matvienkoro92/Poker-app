'use strict';
// Run with progress updates paused, immediately before deploying the new catalogue.
// A staging hash is never used for authorization. Publish it atomically, once.
const {randomUUID}=require('node:crypto');
const archive=require('../lib/level-jewelry');
const publish=`
if redis.call("EXISTS",KEYS[2])~=0 then return 0 end
if redis.call("HLEN",KEYS[1])~=tonumber(ARGV[1])+1 then return -1 end
redis.call("PERSIST",KEYS[1])
redis.call("RENAME",KEYS[1],KEYS[2])
return 1`;
async function freeze({redis,memberProfile,hashes,apply=false,wardrobe=false}){
  const {key,beforeSwitch}=wardrobe?archive.wardrobe:archive;
  if(Number((await redis([['EXISTS',key]]))[0]))return {state:'already-frozen'};
  const sources=await redis(hashes.map(hash=>['HKEYS',hash]));
  if(sources.length!==hashes.length||sources.some(list=>!Array.isArray(list)))throw Error('Incomplete account index');
  const ids=new Set(sources.flat().filter(id=>id&&id!=='_snapshot'));
  if(!ids.size)throw Error('Empty account index');
  // Include accounts that no longer have a linked profile but kept a saved selection.
  for(const prefix of ['poker_app:player_hall:','poker_app:villa:prizes:v2:']){
    let cursor='0';
    const visited=new Set(),deadline=Date.now()+120000;
    do{
      if(visited.has(cursor)||visited.size>=10000||Date.now()>deadline)throw Error('Incomplete archive scan');
      visited.add(cursor);
      const [[next,keys]]=await redis([['SCAN',cursor,'MATCH',prefix+'*','COUNT',500]]);
      if(!/^\d+$/.test(String(next))||!Array.isArray(keys))throw Error('Invalid archive scan');
      for(const name of keys)if(/^(?:ID|tg_)?\d+$/.test(name.slice(prefix.length)))ids.add(name.slice(prefix.length));
      cursor=String(next);
    }while(cursor!=='0');
  }
  const accounts=[...ids],owners=[],totals={};
  for(let offset=0;offset<accounts.length;offset+=12){
    const group=accounts.slice(offset,offset+12);
    const profiles=await Promise.all(group.map(id=>memberProfile(id,{tournamentIdentity:true})));
    const history=await redis(group.flatMap(id=>[['GET','poker_app:player_hall:'+id],['GET','poker_app:villa:prizes:v2:'+id]]));
    if(history.length!==group.length*2)throw Error('Incomplete saved history');
    for(const [index,id] of group.entries()){
      const profile=profiles[index];
      if(!Number.isInteger(profile?.level)||(profile.nick&&profile.levelProgress===null)){
        throw Error('Could not resolve a player level');
      }
      const saved=JSON.parse(history[2*index]||'{}');
      const previous=JSON.parse(history[2*index+1]||'{}').snapshot?.level||0;
      const level=Math.max(profile.level,previous);
      if(!Number.isInteger(level)||level<0||level>100)throw Error('Unexpected level in archive input');
      const keys=beforeSwitch(level,saved.garage);
      if(!keys.length)continue;
      owners.push([id,keys.join(',')]);
      for(const k of keys)totals[k]=(totals[k]||0)+1;
    }
  }
  const result={accounts:ids.size,owners:owners.length,totals};
  if(!apply)return {state:'dry-run',...result};
  const temp=key+':stage:'+randomUUID();
  await redis([['HSET',temp,'_snapshot',JSON.stringify({createdAt:new Date().toISOString(),...result})],['EXPIRE',temp,3600]]);
  for(let i=0;i<owners.length;i+=100){
    await redis([['HSET',temp,...owners.slice(i,i+100).flat()]]);
  }
  const [ok]=await redis([['EVAL',publish,2,temp,key,owners.length]]);
  if(Number(ok)!==1)throw Error('Archive was not published. Check existing snapshot and staged row count.');
  return {state:'frozen',...result};
}
if(require.main===module){
  const {PROFILE_HASH_KEY,BIND_HASH_KEY}=require('../lib/pokerplus');
  const {redis,memberProfile}=require('../lib/club-social');
  freeze({redis,memberProfile,hashes:[PROFILE_HASH_KEY,BIND_HASH_KEY,require('../lib/game-experience').TOTALS],
    wardrobe:process.argv.includes('--wardrobe'),
    apply:['--apply','--wardrobe --apply'].includes(process.argv.slice(2).join(' '))})
    .then(summary=>console.log(JSON.stringify(summary)))
    .catch(e=>{console.error('Could not freeze level jewelry:',e.message);process.exitCode=1});
}
module.exports={freeze};
