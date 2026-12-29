const test=require('node:test'),assert=require('node:assert/strict'),{lua,lauxlib,lualib,to_luastring,to_jsstring}=require('fengari'),scripts=require('../lib/tracking-link-counters');
// Execute the actual production Lua, with Redis commands backed by isolated in-memory tables.
const harness=`
local hashes,sets,lists,ints={},{},{},{}
local function copy(v) if type(v)~='table' then return v end local out={} for k,x in pairs(v) do out[k]=copy(x) end return out end
local json,n={},0
cjson={encode=function(v) n=n+1;local key='json'..n;json[key]=copy(v);return key end,decode=function(v) assert(json[v],'invalid JSON');return copy(json[v]) end}
redis={call=function(cmd,k,...)
 local a={...}
 if cmd=='HEXISTS' then return hashes[k] and hashes[k][a[1]] and 1 or 0
 elseif cmd=='HVALS' then local out={} for _,value in pairs(hashes[k] or {}) do table.insert(out,value) end return out
 elseif cmd=='GET' then return ints[k] or false
 elseif cmd=='SETEX' then ints[k]=a[2];return 'OK'
 elseif cmd=='SREM' then if sets[k] then sets[k][a[1]]=nil end;return 1
 elseif cmd=='HDEL' then if hashes[k] then hashes[k][a[1]]=nil end;return 1
 elseif cmd=='LSET' then lists[k][a[1]+1]=a[2];return 'OK'
 elseif cmd=='HGET' then return hashes[k] and hashes[k][a[1]] or false
 elseif cmd=='HSET' then hashes[k]=hashes[k] or {};hashes[k][a[1]]=a[2];return 1
 elseif cmd=='HINCRBY' then hashes[k]=hashes[k] or {};hashes[k][a[1]]=(tonumber(hashes[k][a[1]]) or 0)+tonumber(a[2]);return hashes[k][a[1]]
 elseif cmd=='SADD' then sets[k]=sets[k] or {};local added=sets[k][a[1]] and 0 or 1;sets[k][a[1]]=true;return added
 elseif cmd=='SISMEMBER' then return sets[k] and sets[k][a[1]] and 1 or 0
 elseif cmd=='SCARD' then local n=0;for _ in pairs(sets[k] or {}) do n=n+1 end return n
 elseif cmd=='SINTER' then local out={};for id in pairs(sets[k] or {}) do if sets[a[1]] and sets[a[1]][id] then table.insert(out,id) end end return out
 elseif cmd=='SMEMBERS' then local out={} for id in pairs(sets[k] or {}) do table.insert(out,id) end return out
 elseif cmd=='LRANGE' then return lists[k] or {}
 elseif cmd=='ZADD' then sets[k]=sets[k] or {};sets[k][a[2]]=true;return 1
 elseif cmd=='ZREM' then sets[k][a[1]]=nil;return 1
 elseif cmd=='LPUSH' then lists[k]=lists[k] or {};table.insert(lists[k],1,a[1]);return #lists[k]
 elseif cmd=='LTRIM' then local out={};for i=a[1]+1,math.min(a[2]+1,#(lists[k] or {})) do table.insert(out,lists[k][i]) end lists[k]=out;return 'OK'
 elseif cmd=='INCR' then ints[k]=(ints[k] or 0)+1;return ints[k]
 else error('Unsupported Redis command '..cmd) end
end}
local function execute(script,keys,args) KEYS=keys;ARGV=args;return assert(load(script))() end
local HIT,EVENT,SUMMARY=${JSON.stringify(scripts.HIT)},${JSON.stringify(scripts.EVENT)},${JSON.stringify(scripts.SUMMARY)}
local hitKeys={'meta','totals','unique','users','log'}
local eventKeys={'meta','users','events','active','by','details'}
local summaryKeys={'users','active','details'}
hashes.meta={abc='metadata'}
`;
function run(code){const L=lauxlib.luaL_newstate();lualib.luaL_openlibs(L);try{const status=lauxlib.luaL_dostring(L,to_luastring(harness+code));assert.equal(status,lua.LUA_OK,status===lua.LUA_OK?'':to_jsstring(lua.lua_tostring(L,-1)));}finally{lua.lua_close(L);}}
test('historical active identities outside registered visitors are excluded with their events; stale unique cache is ignored',()=>run(`
for i=1,32 do redis.call('SADD','users','u'..i);redis.call('SADD','active','u'..i);redis.call('HSET','details','u'..i,cjson.encode({total=i==1 and 184 or 2,counts={['view:home']=1,['view:rating']=1}})) end
for i=33,34 do redis.call('SADD','active','u'..i);redis.call('HSET','details','u'..i,cjson.encode({total=100})) end
hashes.unique={abc=7}
local s=execute(SUMMARY,summaryKeys,{})
assert(s[1]==32 and s[2]==32 and s[3]==246)
`));
test('unique count is repaired from visitor membership while repeated hits retain one visitor',()=>run(`
assert(execute(HIT,hitKeys,{'abc','u1','entry'})==1)
hashes.unique.abc=0
assert(execute(HIT,hitKeys,{'abc','u1','entry2'})==1)
assert(hashes.totals.abc==2 and hashes.unique.abc==1)
assert(execute(HIT,hitKeys,{'abc','u2','entry3'})==1)
assert(hashes.totals.abc==3 and hashes.unique.abc==2)
`));
test('unregistered activity is rejected; repeated registered actions update all counters and cap samples',()=>run(`
assert(execute(EVENT,eventKeys,{'abc','unknown','open:home','now',''})==-1)
assert(ints.events==nil and sets.active==nil)
execute(HIT,hitKeys,{'abc','u1','entry'})
for i=1,100 do assert(execute(EVENT,eventKeys,{'abc','u1','open:home','now','detail'})==1) end
local s=execute(SUMMARY,summaryKeys,{})
assert(s[1]==1 and s[2]==0 and s[3]==100)
local d=cjson.decode(hashes.details.u1)
assert(d.counts['open:home']==100 and #d.samples==25 and d.lastAt=='now')
assert(ints.events==100 and hashes.by['open:home']==100)
`));
test('deleted links and missing/corrupt activity cannot manufacture visitors or actions',()=>run(`
hashes.meta.abc=nil
assert(execute(HIT,hitKeys,{'abc','u1','entry'})==0)
assert(execute(EVENT,eventKeys,{'abc','u1','open:home','now',''})==0)
redis.call('SADD','users','u1');redis.call('SADD','active','u1');redis.call('HSET','details','u1','bad-json')
local s=execute(SUMMARY,summaryKeys,{})
assert(s[1]==1 and s[2]==0 and s[3]==0)
`));

test('active visitors must open two distinct sections; landing and click events cannot count as a second section',()=>run(`
execute(HIT,hitKeys,{'abc','u1','entry'})
for _,action in ipairs({'landing:home','open:home','view:home','view:home','open:rating','deep:vl_reviews_nikolay','view:unknown'}) do
 execute(EVENT,eventKeys,{'abc','u1',action,'now',''})
end
local s=execute(SUMMARY,summaryKeys,{})
assert(s[1]==1 and s[2]==0 and s[3]==7)
execute(EVENT,eventKeys,{'abc','u1','view:rating','now',''})
s=execute(SUMMARY,summaryKeys,{})
assert(s[1]==1 and s[2]==1 and s[3]==8)
execute(HIT,hitKeys,{'abc','u2','entry'})
execute(EVENT,eventKeys,{'abc','u2','view:daily-poker','now',''})
execute(EVENT,eventKeys,{'abc','u2','view:daily_poker','now',''})
s=execute(SUMMARY,summaryKeys,{})
assert(s[1]==2 and s[2]==1 and s[3]==10)
execute(EVENT,eventKeys,{'abc','u2','view:profile','now',''})
s=execute(SUMMARY,summaryKeys,{})
assert(s[2]==2 and s[3]==11)
`));

test('a visitor who returns via another link adds a click but no second unique',()=> {
 const script=require('../lib/tracking-first-visits').hitCommand('abc','guest','','')[1];
 run(`
 local script=${JSON.stringify(script)}
 local first='2026-11-01T10:00:00.000Z'
 local later='2026-11-23T10:00:00.000Z'
 hashes.meta.def='metadata'
 sets.oldusers={guest=true}
 lists.oldlog={cjson.encode({visitorId='guest',t=first})}
 local function hit(slug,users,log,t)
   execute(script,{'owners','indexed',users,log,'meta','totals','unique'},
     {slug,'bucket:', 'guest',t,cjson.encode({visitorId='guest',t=t})})
 end
 hit('def','newusers','newlog',later)
 hit('abc','oldusers','oldlog',later)
 hit('def','newusers','newlog',later)
 assert(hashes.owners.guest==first..'abc')
 assert(redis.call('SCARD','bucket:abc')==1 and redis.call('SCARD','bucket:def')==0)
 assert(hashes.totals.def==2)
 `);
});

test('browser to account and Telegram: merge actions, clicks, first visit and active sections once',()=>{
 const script=require('../lib/tracking-first-visits').hitCommand('abc','guest','','',{token:'token',installation:'guest'})[1];
 run(`
 local script=${JSON.stringify(script)}
 local first='2026-12-27T01:00:00.000Z'
 local later='2026-12-27T02:00:00.000Z'
 local function hit(token,id,t,auth)
  return execute(script,{'owners','indexed','users','log','meta','totals','unique',token,'active','details'},
   {'abc','bucket',id,t,cjson.encode({visitorId=id,t=t}),'guest',auth and 'verified' or 'guest','tg_42'})
 end
 local function event(token,action,t)
  eventKeys[7]=token;eventKeys[8]=token..action
  return execute(EVENT,eventKeys,{'abc','untrusted',action,t,''})
 end
 assert(hit('web','guest',first,false)==1)
 assert(hit('web','guest',first,false)==1 and hashes.totals.abc==1)
 assert(event('web','view:hands',first)==1)
 assert(event('web','view:hands',first)==1) -- response lost and retried
 assert(hit('tg','ID123456',later,true)==1)
 assert(event('tg','view:profile',later)==1)
 assert(hit('web','ID123456',later,true)==1)
 assert(hit('web','ID123456',later,true)==1)
 assert(hit('web','ID999999',later,true)==-2)
 assert(hit('web','guest',later,false)==-2)
 assert(event('web','view:club-news',later)==1)
 assert(event('unknown','view:profile',later)==-1)
 local s=execute(SUMMARY,summaryKeys,{})
 assert(s[1]==1 and s[2]==1 and s[3]==3)
 assert(hashes.unique.abc==1 and hashes.totals.abc==2)
 assert(hashes.owners.ID123456==first..'abc' and not hashes.owners.guest)
 assert(redis.call('SCARD','bucketabc')==1)
 assert(not hashes.details.guest and not sets.active.guest)
 assert(cjson.decode(lists.log[2]).visitorId=='ID123456')
 local period=execute(${JSON.stringify(scripts.PERIOD)},{'log','totals','details','events'},{first,'2026-12-28T00:00:00.000Z','abc'})
 assert(period[1]==2 and period[2]==1 and period[3]==1 and period[4]==3)
 `);
});
