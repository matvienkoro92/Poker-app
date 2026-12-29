'use strict';
const redis = require('./redis');
const prefix = 'poker_app:track_links:';
const owners = prefix+'first_visit:owners';
const migrated = prefix+'first_visit:indexed';
const bucket = prefix+'first_visit:link:';

// The first 24 characters are a UTC ISO timestamp, followed by the owning slug.
// Unknown historical dates predate the new counters and only count in lifetime statistics.
const indexFunctions = `
local unknown='!!!!!!!!!!!!!!!!!!!!!!!!'
local function claim(visitor,date,slug)
 local candidate=date..slug
 local old=redis.call('HGET',KEYS[1],visitor)
 if old and old<=candidate then return end
 if old then redis.call('ZREM',ARGV[2]..string.sub(old,25),string.sub(old,1,24)..visitor) end
 redis.call('HSET',KEYS[1],visitor,candidate)
 redis.call('ZADD',ARGV[2]..slug,0,date..visitor)
end
local function indexLink(slug)
 if redis.call('SISMEMBER',KEYS[2],slug)==1 then return end
 local dates={}
 for _,raw in ipairs(redis.call('LRANGE',KEYS[4],0,-1)) do
  local ok,v=pcall(cjson.decode,raw)
  if ok and type(v)=='table' and type(v.visitorId)=='string' and type(v.t)=='string' and #v.t==24 then
   if not dates[v.visitorId] or v.t<dates[v.visitorId] then dates[v.visitorId]=v.t end
  end
 end
 for _,visitor in ipairs(redis.call('SMEMBERS',KEYS[3])) do claim(visitor,dates[visitor] or unknown,slug) end
 redis.call('SADD',KEYS[2],slug)
end
indexLink(ARGV[1])
`;
function indexKeys(slug) {
  return [owners,migrated,prefix+'users:'+slug,prefix+'log:'+slug];
}
function indexCommand(slug) {
  return ['EVAL',indexFunctions+'return 1',4,...indexKeys(slug),slug,bucket];
}
// A visit token survives sign-in and retries, but is scoped to one link.
// Redis serializes the promotion with incoming navigation events. Never move
// activity from a signed-in user to a different account.
const resumeVisit = `
local previous=redis.call('GET',KEYS[8])
local visitor=ARGV[3]
if previous then
 if previous==visitor then return 1 end
 if (previous~=ARGV[6] and previous~=ARGV[8]) or ARGV[7]~='verified' then return -2 end
 local function details(id)
  local raw=redis.call('HGET',KEYS[10],id)
  if not raw then return {counts={},total=0,samples={}} end
  return cjson.decode(raw)
 end
 local guest=details(previous)
 if guest.total>0 then
  local member=details(visitor)
  for action,n in pairs(guest.counts) do member.counts[action]=(member.counts[action] or 0)+n end
  member.total=member.total+guest.total
  if (guest.lastAt or '')>(member.lastAt or '') then member.lastAt=guest.lastAt end
  for _,sample in ipairs(guest.samples or {}) do table.insert(member.samples,sample) end
  table.sort(member.samples,function(a,b) return a.t<b.t end)
  while #member.samples>25 do table.remove(member.samples,1) end
  redis.call('HSET',KEYS[10],visitor,cjson.encode(member))
  redis.call('HDEL',KEYS[10],previous)
  redis.call('SREM',KEYS[9],previous)
  redis.call('SADD',KEYS[9],visitor)
 end
 local first=redis.call('HGET',KEYS[1],previous)
 if first then
  redis.call('ZREM',ARGV[2]..string.sub(first,25),string.sub(first,1,24)..previous)
  redis.call('HDEL',KEYS[1],previous)
  claim(visitor,string.sub(first,1,24),string.sub(first,25))
 end
 for i,raw in ipairs(redis.call('LRANGE',KEYS[4],0,499)) do
  local ok,v=pcall(cjson.decode,raw)
  if ok and type(v)=='table' and v.visitorId==previous then
   v.visitorId=visitor
   redis.call('LSET',KEYS[4],i-1,cjson.encode(v))
  end
 end
 redis.call('SREM',KEYS[3],previous)
 redis.call('SADD',KEYS[3],visitor)
 redis.call('HSET',KEYS[7],ARGV[1],redis.call('SCARD',KEYS[3]))
 redis.call('SETEX',KEYS[8],86400,visitor)
 return 1
end
`;
function visitKey(slug,token) {
  return prefix+'visit:'+slug+':'+token;
}
function hitCommand(slug,visitor,date,entry,visit) {
  const keys=[...indexKeys(slug),prefix+'meta',prefix+'totals',prefix+'unique'];
  const args=[slug,bucket,visitor,date,entry];
  if(visit){
    keys.push(visitKey(slug,visit.token),prefix+'ev_u:'+slug,prefix+'vd:'+slug);
    args.push(visit.installation,visit.verified?'verified':'guest',visit.member||'');
  }
  const script = `if redis.call('HEXISTS',KEYS[5],ARGV[1])==0 then return 0 end
${indexFunctions}
${visit ? resumeVisit : ''}
claim(ARGV[3],ARGV[4],ARGV[1])
${visit ? "redis.call('SETEX',KEYS[8],86400,ARGV[3])" : ''}
local KEYS={KEYS[5],KEYS[6],KEYS[7],KEYS[3],KEYS[4]}
local ARGV={ARGV[1],ARGV[3],ARGV[5]}
${require('./tracking-link-counters').HIT}`;
  return ['EVAL',script,keys.length,...keys,...args];
}
async function read(commands) {
  const result=await redis.pipeline(commands);
  if (!result || result.length!==commands.length || result.some(row=>!row || row.error)) throw Error('first_visits_unavailable');
  return result.map(row=>row.result);
}
async function counts(slugs,period) {
  if (!slugs.length) return new Map();
  const [existing,done]=await read([['HKEYS',prefix+'totals'],['SMEMBERS',migrated]]);
  const indexed=new Set(done);
  const pending=existing.filter(id=>!indexed.has(id));
  for(let i=0;i<pending.length;i+=40) await read(pending.slice(i,i+40).map(id=>indexCommand(id)));
  const values=await read(slugs.map(id=>period?['ZLEXCOUNT',bucket+id,'['+period.from,'('+period.until]:['ZCARD',bucket+id]));
  return new Map(slugs.map((id,i)=>[id,Number(values[i])]));
}
module.exports={counts,hitCommand,visitKey};
