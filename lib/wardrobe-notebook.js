'use strict';
const G=require('../app-garage-catalog');
const Garage=require('./player-garage');
const key=id=>'poker_app:wardrobe:v1:'+id;
function check(ok){
 if(!ok)throw Object.assign(Error('Проверьте доступность предметов и название образа.'),{status:400});
}
function validate(next,stats,previous){
 check([0,1,2].includes(next?.room)&&Array.isArray(next.stars)&&Array.isArray(next.looks)&&next.looks.length<=200);
 const keys=new Set(G.items.filter(i=>G.characterFields.includes(i.kind)).map(i=>i.key));
 check(next.stars.length<=keys.size&&next.stars.every(k=>keys.has(k)));
 const names=new Set();
 const looks=next.looks.map(entry=>{
  const {name,pieces}=entry||{};
  check(typeof name==='string'&&name.trim()===name&&name.length&&name.length<=32&&!names.has(name));
  names.add(name);
  check(pieces&&Object.keys(pieces).every(k=>G.characterFields.includes(k)&&typeof pieces[k]==='string'));
  const old=previous?.looks.find(l=>l.name===name);
  if(old&&old.prize===entry.prize&&JSON.stringify(old.pieces)===JSON.stringify(pieces))return old;
  if(entry.prize!==undefined)check(Number.isInteger(entry.prize)&&stats.grants?.includes(entry.prize+":outfit"));
  const saved=Garage.chooseScoped(pieces,{stats},{},'character');
  check(Object.keys(pieces).every(k=>pieces[k]===(saved[k]??'')));
  return {name,...(entry.prize!==undefined?{prize:entry.prize}:{}),pieces:Object.fromEntries(G.characterFields.map(k=>[k,saved[k]??'']))};
 });
 return {room:next.room,stars:[...new Set(next.stars)],looks};
}
async function sync(id,body,redis,getStats){
 check(body.owner===id);
 const [raw]=await redis([['GET',key(id)]]);
 const current=JSON.parse(raw||'null');
 if(!body.notebook||body.version!==(current?.version||0))return {ok:true,notebook:current,conflict:!!body.notebook};
 const value={...validate(body.notebook,body.notebook.looks?.length?await getStats():{},current),version:body.version+1};
 const [written]=await redis([['EVAL',"if (redis.call('GET',KEYS[1]) or '') ~= ARGV[1] then return 0 end redis.call('SET',KEYS[1],ARGV[2]) return 1",1,key(id),raw||'',JSON.stringify(value)]]);
 if(!Number(written))return {...await sync(id,{owner:id},redis,getStats),conflict:true};
 return {ok:true,notebook:value};
}
module.exports={sync,validate};
