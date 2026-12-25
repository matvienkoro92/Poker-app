'use strict';
const garage=require('../app-garage-catalog');
const progress=require('../villa-collections/milestones');
const weekdays=['понедельника','вторника','среды','четверга','пятницы','субботы','воскресенья','месяца'];
module.exports=function fleet(ent,owned,admin){
 const keys=new Set(owned.map(x=>x.key)),rows=[];
 const milestones=progress(ent.wins,ent.counts);
 for(const {id,title,level} of garage.roadVehicles){
   const special=garage.adminTransport(id);
   if(special&&!admin)continue;
   const milestone=milestones.find(m=>m.slot==='vehicle'&&m.id===id);
   const group=level!=null?'level':milestone?'award':special?'special':'cup';
   const condition=special?'Для администратора':level!=null?'Уровень '+level:
     milestone?milestone.target+(milestone.metric==='wins'?' побед в турнирах':' коллекций')+' · '+milestone.current+'/'+milestone.target:
     'Кубок '+weekdays[id];
   const add=(key,category,name,rule)=>rows.push({key,group:category,title:name,condition:rule,owned:keys.has(key)});
   add(typeof id==='string'?id:id+':vehicle',group,title,condition);
   if(group==='cup'){
     add(id+':paint','special',title+' · Окраска',id===7?'2 кубка месяца':condition);
     add(id+':'+(id===7?'royalCoupe':'edition'),'special',title+(id===7?' · Купе':' · Спецверсия'),id===7?'3 кубка месяца':condition);
   }
 }
 return rows;
};
