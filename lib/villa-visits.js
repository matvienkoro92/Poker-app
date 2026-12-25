'use strict';
// A single vote per visitor and category. Only the owner sees visitor names.
const update = `
local key=KEYS[1]
local id=ARGV[1]
local field=ARGV[2]
local value=tonumber(ARGV[3])
local old=tonumber(redis.call('HGET',key,field..':'..id) or '0')
if field~='visit' and old~=value then
 redis.call('HSET',key,field..':'..id,value)
 redis.call('HINCRBY',key,field,value-old)
 if field=='stars' and old==0 then redis.call('HINCRBY',key,'votes',1) end
end
redis.call('HSET',key,'name:'..id,ARGV[4])
redis.call('ZADD',KEYS[2],ARGV[5],id)
local stale=redis.call('ZRANGE',KEYS[2],0,-31)
for _,visitor in ipairs(stale) do redis.call('HDEL',key,'name:'..visitor) end
redis.call('ZREMRANGEBYRANK',KEYS[2],0,-31)
return 1`;

async function activity(owner,viewer,body,{redis,memberProfile}){
 const self=owner===viewer;
 const field=body.field??'visit',value=body.value??0;
 if(!Number.isInteger(value)||!['visit','look','car','stars'].includes(field)||
    (field==='stars'?value<1||value>5:value<0||value>1)||self&&field!=='visit')
   throw Object.assign(Error('Недопустимая оценка'),{status:400});
 const key='poker_app:villa:feedback:'+owner,list=key+':recent';
 const commands=[];
 if(!self){
   const profile=await memberProfile(viewer);
   commands.push(['EVAL',update,2,key,list,viewer,field,value,profile.nick||profile.name,Date.now()]);
 }
 const fields=['look','car','stars','votes'];
 const read=['HMGET',key,...fields,...fields.slice(0,3).map(k=>k+':'+viewer)];
 commands.push(read);
 if(self)commands.push(['ZREVRANGE',list,0,29,'WITHSCORES']);
 const result=await redis(commands);
 const [look,car,stars,votes,myLook,myCar,myStars]=result[self?0:1].map(Number);
 const summary={look,car,rating:votes?Math.round(stars*10/votes)/10:0,votes,myLook,myCar,myStars};
 if(self){
   const rows=result[1],ids=rows.filter((_,i)=>i%2===0);
   const names=ids.length?(await redis([['HMGET',key,...ids.map(id=>'name:'+id)]]))[0]:[];
   summary.visitors=ids.map((id,i)=>({name:names[i]||'Игрок',at:Number(rows[i*2+1])}));
 }
 return summary;
}
module.exports={activity};
