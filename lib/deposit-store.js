'use strict';
// V2 stores individual rows and date indexes alongside a byte-exact V1 rollback snapshot.
// Never re-encode financial records with Lua cjson (empty arrays and large IDs can change).
const {ledgerKey,versionOf,writeLedger}=require('./deposit-ledger-version');
const {grossTotals,issuePaymentLink}=require('./deposit-link-routing');
const {paymentForms}=require('./deposit-payment-forms');
const bytes=Buffer.byteLength, json=JSON.stringify;
const collections=['entries','requests','channelOperations','paymentFormPayments','paymentLinkIssues','tips','tipCashouts'];
const active=ledgerKey+':v2:active';
function field(name,row){
  if(row.id==null)throw Error('Missing ledger row id');
  return name+':'+(name==='paymentFormPayments'?row.providerId+':':'')+row.id;
}
function records(state){
  const rows=new Map();
  for(const name of collections)for(const row of state[name]||[]){
    const id=field(name,row);
    if(rows.has(id))throw Error('Duplicate ledger row id');
    rows.set(id,[json(row),row.confirmedAt||row.createdAt||0]);
  }
  // The parent snapshot retains the exact order. Index each payout and return by its own date.
  for(const entry of state.entries||[])for(const name of ['payments','returns','reservations','changes']){
    for(const [index,row] of (entry[name]||[]).entries()){
      const id=name+':'+json([entry.id,row.id??index]);
      if(rows.has(id))throw Error('Duplicate nested ledger row');
      rows.set(id,[json(row),row.createdAt||row.at||0]);
    }
  }
  return rows;
}
function changes(before,after){
  const old=records(before),out=[];
  for(const [key,[value,date]] of records(after)){
    if(old.get(key)?.[0]!==value)out.push([key,value,date]);
    old.delete(key);
  }
  // Issuance history is append-only, including rows aged out of the legacy 200-item window.
  for(const key of old.keys())if(!key.startsWith('paymentLinkIssues:'))out.push([key,'',0]);
  return out;
}
function totals(state){
  const out={total:0,paid:0,returned:0,remaining:0};
  for(const e of state.entries||[])if(!e.deletedAt&&!e.archived){
    out.total+=e.total;
    for(const p of e.payments||[])if(!p.voidedAt)out.paid+=p.amount;
    for(const r of e.returns||[])if(!r.voidedAt)out.returned+=r.amount;
  }
  out.remaining=out.total-out.paid-out.returned;
  return out;
}
// Byte offsets, never UTF-16 indices. Each span excludes its following comma.
function layout(state){
  let cursor=1;
  const spans={};
  for(const [name,value] of Object.entries(state)){
    const start=cursor+bytes(json(name))+1,end=start+bytes(json(value));
    spans[name]=[start,end];
    cursor=end+1;
  }
  return spans;
}
function pending(state){
  const admin=require('./admin-deposits');
  return Object.fromEntries(['Prodamus','Mandarin','Cashera','Robokassa'].map(name=>[
    'pending'+name+'Payments', admin['pending'+name+'PaymentViews'](state)
  ]));
}
function metadata(state,now=Date.now()){
  const period=paymentForms(now).period,spans=layout(state);
  return {day:period.start,gross:grossTotals(state,period),totals:totals(state),
    revision:state.revision,routing:state.paymentLinkRouting,
    orders:(state.paymentLinkOrders||[]).map(o=>o.requestId),
    sizes:(state.paymentLinkIssues||[]).map(row=>bytes(json(row))),
    spans:[spans.revision,spans.paymentLinkRouting,spans.paymentLinkIssues]};
}
// Reuse common runs of unchanged rows. JSON boundaries keep Unicode code points intact.
function diff(before,after,raw,next){
  if(json(before)!==raw||json(after)!==next)throw Error('Noncanonical ledger');
  const spans=layout(before),keys=Object.keys(before),newKeys=Object.keys(after),patch=[];
  if(keys.some((k,i)=>newKeys[i]!==k))return [[0,bytes(raw),next]];
  for(const key of keys){
    let [start,end]=spans[key],a=before[key],b=after[key];
    if(json(a)===json(b))continue;
    if(Array.isArray(a)&&Array.isArray(b)&&a.length&&b.length){
      let i=0,j=0;
      while(i<Math.min(a.length,b.length)-1&&json(a[i])===json(b[i]))start+=bytes(json(a[i++]))+1;
      while(j<Math.min(a.length,b.length)-i-1&&json(a.at(-1-j))===json(b.at(-1-j))){
        end-=bytes(json(a.at(-1-j)))+1;
        j++;
      }
      patch.push([start+1,end-1,b.slice(i,b.length-j).map(x=>json(x)).join(',')]);
    }else patch.push([start,end,json(b)]);
  }
  if(newKeys.length>keys.length)patch.push([bytes(raw)-1,bytes(raw)-1,newKeys.slice(keys.length).map(k=>','+json(k)+':'+json(after[k])).join('')]);
  return patch;
}
function apply(raw,patch){
  const input=Buffer.from(raw),out=[];let cursor=0;
  for(const [start,end,value] of patch){
    if(start<cursor||end<start||end>input.length)throw Error('Invalid ledger patch');
    out.push(input.subarray(cursor,start),Buffer.from(value));cursor=end;
  }
  return Buffer.concat([...out,input.subarray(cursor)]).toString();
}
const prepareLua=`
local oldRaw=redis.call('GET',KEYS[1]) or ''
if redis.sha1hex(oldRaw)~=ARGV[1] then return 0 end
local payload=cjson.decode(ARGV[2])
local parts={}
local cursor=0
for _,p in ipairs(payload.patch) do
  if p[1]<cursor or p[2]<p[1] or p[2]>#oldRaw then return 0 end
  parts[#parts+1]=string.sub(oldRaw,cursor+1,p[1])
  parts[#parts+1]=p[3]
  cursor=p[2]
end
parts[#parts+1]=string.sub(oldRaw,cursor+1)
local updated=table.concat(parts)
local digest=redis.sha1hex(updated)
if payload.expected and digest~=payload.expected then return 0 end
local root=redis.call('GET',KEYS[1]..':v2:active')
local synced=root and redis.call('GET',root..':version')==ARGV[1]
if payload.root then
  if not synced or root~=payload.root then return 0 end
  local m=cjson.decode(redis.call('GET',root..':meta'))
  local a,b,c=m.spans[1],m.spans[2],m.spans[3]
  if tonumber(string.sub(oldRaw,a[1]+1,a[2]))~=m.revision or string.sub(oldRaw,c[1]+1,c[1]+1)~='[' or string.sub(oldRaw,c[2],c[2])~=']' then return 0 end
  local updatedMeta=cjson.decode(payload.meta)
  local range=updatedMeta.spans[3]
  local issues=cjson.decode(string.sub(updated,range[1]+1,range[2]))
  if #issues~=#updatedMeta.sizes or 'paymentLinkIssues:'..issues[#issues].id~=payload.rows[1][1] then return 0 end
end

`;
const commitLua=`
if #ARGV[2]<262144 and digest~=ARGV[1] then
  redis.call('SET',KEYS[1]..':v2:delta:'..ARGV[1],digest..ARGV[2],'EX',600)
end
if synced then
  redis.call('DEL',root..':version')
  for _,row in ipairs(payload.rows) do
    if row[2]=='' then
      redis.call('HDEL',root..':rows',row[1])
      redis.call('ZREM',root..':dates',row[1])
    else
      redis.call('HSET',root..':rows',row[1],row[2])
      if row[3]>0 then redis.call('ZADD',root..':dates',row[3],row[1]) else redis.call('ZREM',root..':dates',row[1]) end
    end
  end
  if payload.pending then redis.call('SET',root..':pending',payload.pending) end
  redis.call('MSET',root..':meta',payload.meta,root..':version',digest)
end
redis.call('MSET',KEYS[1],updated,KEYS[1]..':version',digest)
`;
function compact(command,raw){
  const pos=3+command[2],next=command[pos+1];
  const before=JSON.parse(raw),after=JSON.parse(next),patch=diff(before,after,raw,next);
  if(apply(raw,patch)!==next)throw Error('Ledger patch mismatch');
  const payload={patch,rows:changes(before,after),meta:json(metadata(after)),pending:json(pending(after)),expected:versionOf(next)};
  const script=command[1].replace(writeLedger,commitLua);
  if(script===command[1])throw Error('Unknown ledger writer');
  const result=command.slice();
  result[1]=prepareLua+script;
  result[pos]=versionOf(raw);
  result[pos+1]=json(payload);
  return result;
}
const guard=`
local root=redis.call('GET',KEYS[1]..':v2:active')
if not root then return {} end
local v=redis.call('GET',root..':version')
if not v or redis.call('GET',KEYS[1]..':version')~=v or redis.sha1hex(redis.call('GET',KEYS[1]) or '')~=v then return {} end
`;
const lookupLua=guard+`return {root,v,redis.call('GET',root..':meta'),redis.call('HGET',root..':rows',ARGV[1]) or ''}
`;
function linkPatch(meta,row,state){
  const spans=meta.spans.map(s=>s.slice()),patch=[],value=json(row);
  const sizes=meta.sizes.slice(),cut=sizes.length===200?sizes.shift()+1:0;
  let shift=0;
  function replace(index,text){
    const [start,end]=meta.spans[index];
    patch.push([start,end,text]);
    spans[index]=[start+shift,start+shift+bytes(text)];
    shift+=bytes(text)-(end-start);
  }
  replace(0,json(state.revision));replace(1,json(state.paymentLinkRouting));
  const [start,end]=meta.spans[2];
  if(cut)patch.push([start+1,start+1+cut,'']);
  const tail=(sizes.length?',':'')+value;
  patch.push([end-1,end-1,tail]);
  spans[2]=[start+shift,end+shift+bytes(tail)-cut];
  sizes.push(bytes(value));
  return {patch,meta:json({...meta,revision:state.revision,routing:state.paymentLinkRouting,sizes,spans}),
    rows:[[field('paymentLinkIssues',row),value,row.createdAt]]};
}
function ready(meta,now){
  if(meta.day!==paymentForms(now).period.start||!Number.isSafeInteger(meta.revision)||meta.sizes.length>200)return false;
  const [a,b,c]=meta.spans;
  return a&&b&&c&&a[1]<=b[0]&&b[1]<=c[0]&&c[1]-c[0]===2+meta.sizes.reduce((n,x)=>n+x,0)+Math.max(0,meta.sizes.length-1);
}
async function issue(redis,body,actor,allowCashera=false){
  const run=async cmd=>(await redis.pipeline([cmd],{throwOnError:true,context:'deposit.issue'}))[0].result;
  for(let i=0;i<8;i++){
    const [root,version,data,prior]=await run(['EVAL',lookupLua,1,ledgerKey,'paymentLinkIssues:'+body.requestId]);
    const now=Date.now(),meta=data&&JSON.parse(data);
    if(!root||!meta||(!prior&&!ready(meta,now)))return null;
    const state={revision:meta.revision,paymentLinkRouting:meta.routing,paymentLinkIssues:prior?[JSON.parse(prior)]:[],
      paymentLinkOrders:meta.orders.map(requestId=>({requestId}))};
    const issued=issuePaymentLink(state,body,actor,now,allowCashera,meta.gross);
    if(issued.duplicate)return issued.link;
    const payload=linkPatch(meta,state.paymentLinkIssues.at(-1),state);
    payload.root=root;
    const ok=await run(['EVAL',prepareLua+commitLua+' return 1',1,ledgerKey,version,json(payload)]);
    if(Number(ok)===1)return issued.link;
  }
  throw Error('Concurrent link issuance');
}
module.exports={active,pending,readPending,history,readStatus,readCached,records,metadata,changes,layout,diff,apply,compact,issue,linkPatch,lookupLua,prepareLua,commitLua};
async function query(redis,lua,...args){
  const [row]=await redis.pipeline([['EVAL',guard+lua,1,ledgerKey,...args]],{throwOnError:true,context:'deposit.index'});
  return row.result;
}
async function readPending(redis,version){
  const [v,meta,data]=await query(redis,`
if v==ARGV[1] then return {v} end
return {v,redis.call('GET',root..':meta'),redis.call('GET',root..':pending')}`,version||'');
  if(!v)return null;
  if(version===v)return {ok:true,unchanged:true,version:v};
  if(meta&&data)return {ok:true,version:v,revision:JSON.parse(meta).revision,...JSON.parse(data)};
  return null;
}
async function readStatus(redis,id,actor,channel){
  const [v,r,c]=await query(redis,`
return {v,redis.call('HGET',root..':rows','requests:'..ARGV[1]) or '',
redis.call('HEXISTS',root..':rows','channelOperations:'..ARGV[1])}`,id);
  if(!v)return null;
  return !!r&&JSON.parse(r).actor===actor&&(!channel||Number(c)===1);
}
// Half-open millisecond intervals; callers must restart pagination on a version change.
async function history(redis,start,end,offset=0,version){
  if(![start,end,offset].every(Number.isSafeInteger)||start>=end||offset<0)throw Error('Invalid ledger range');
  const [v,...rows]=await query(redis,`
local ids=redis.call('ZRANGEBYSCORE',root..':dates',ARGV[1],ARGV[2],'LIMIT',ARGV[3],100)
local out={v}
for _,id in ipairs(ids) do out[#out+1]={id,redis.call('HGET',root..':rows',id)} end
return out`,start,end-1,offset);
  if(!v||version&&v!==version)throw Error('Ledger index changed or unavailable');
  return {version:v,rows:rows.map(([key,value])=>({key,value:JSON.parse(value)}))};
}
// Only a verified, current snapshot may escape this cache. Replay short chains locally.
// Long gaps and cold starts use the compatibility snapshot.
let cached;
async function readCached(pipeline,opts){
  const prior=cached;
  if(prior){
    const [row]=await pipeline([['EVAL',guard+`
local out={v}
local cursor=ARGV[1]
local size=0
for i=1,16 do
  if cursor==v then return out end
  local entry=redis.call('GET',KEYS[1]..':v2:delta:'..cursor)
  if not entry then return {} end
  size=size+#entry
  if size>524288 then return {} end
  out[#out+1]=entry
  cursor=string.sub(entry,1,40)
end
return {}`,1,ledgerKey,prior.version]],opts)||[];
    if(row?.result?.length){
      const [version,...deltas]=row.result;
      try{
        let raw=prior.raw;
        for(const entry of deltas)raw=apply(raw,JSON.parse(entry.slice(40)).patch);
        if(versionOf(raw)===version){cached={raw,version};return [{result:raw}];}
      }catch{ /* discard unusable cached deltas */ }
    }
  }
  const result=await pipeline([['GET',ledgerKey]],{...opts,skipLedgerCache:true});
  const raw=result?.[0]?.result;
  cached=raw?{raw,version:versionOf(raw)}:null;
  return result;
}
