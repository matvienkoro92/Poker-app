(function(root){
 'use strict'
 // IDs 0–7 belong to tournament sets. Higher IDs identify milestone rewards within each slot.
 const definitions=[
  ['wins',5,'shades',8,'Очки «Авиатор»','shades'],
  ['wins',10,'outfit',8,'Кожаная куртка','look-8'],
  ['wins',25,'vehicle',8,'Спорткар Rosso','rosso'],
  ['wins',50,'vehicle',9,'Гиперкар Cobalt','cobalt'],
  ['wins',100,'vehicle',10,'Black Diamond','diamond'],
  ['wins',250,'air',8,'Вертолёт','air'],
  ['wins',500,'water',9,'Суперъяхта','yacht'],
  ['sets',2,'chain',8,'Цепь «Пика»','chain'],
  ['sets',3,'watch',8,'Часы «Изумруд»','time'],
  ['sets',4,'interior',8,'Гараж Sunset','sunset'],
  ['sets',5,'vehicle',11,'Лимузин Ivory','ivory'],
  ['sets',6,'water',8,'Катер Riviera','boat'],
  ['sets',7,'crown',8,'Золотая корона','crown'],
  ['sets',8,null,null,'Вилла Absolute','absolute']
 ]
 function progress(wins,counts){
  const sets=counts.slice(0,8).filter(n=>n>0).length
  return definitions.map(([metric,target,slot,id,title,art])=>{
   const current=metric==='wins'?wins:sets
   return {metric,target,current,slot,id,title,art,open:current>=target}
  })
 }
 if(typeof module==='object'&&module.exports)module.exports=progress
 else root.acesProgress=progress
})(globalThis)
