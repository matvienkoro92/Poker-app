'use strict'
// Project the authoritative game catalogues for the level ceremony. No grants here.
const chess=require('./chess-equipment')
const nards=require('./nards-equipment')
const groups=[
 ['Кии',require('../app-billiards-cues').cues.filter(x=>!x.superShotWins)],
 ['Столы',require('../app-billiards-tables').skins],
 ['Шахматные доски',chess.BOARDS],['Шахматные фигуры',chess.PIECES],
 ['Нарды · доски',nards.NARDS_BOARDS],['Нарды · поля',nards.NARDS_INTERIORS],
 ['Нарды · кости',nards.NARDS_DICE],['Нарды · шашки',[...nards.LUXURY_CHECKERS,...nards.DESIGN_CHECKERS]],
 ['Велосипед',require('../app-bicycle-catalog').catalog(100).filter(x=>x.level>1)],
 ['Самокат',require('../app-scooter-catalog').catalog(100).filter(x=>x.level>3)]
]
const inventory=[]
for(const [title,entries] of groups){
 const levels=new Map()
 for(const entry of entries){
  if(!(entry.level>1))continue
  if(!levels.has(entry.level))levels.set(entry.level,[])
  levels.get(entry.level).push(entry)
 }
 for(const [level,items] of levels){
  const names=items.map(item=>item.name||item.title)
  const previews=items.map(item=>[item.thumbnail,item.preview,item.image,item.cover,item.whiteArt,item.art,item.surface].find(path=>typeof path==='string'&&path.startsWith('./assets/'))||null)
  inventory.push({level,title,names,...(previews.some(Boolean)?{previews}:{})})
 }
}
inventory.sort((a,b)=>a.level-b.level)
module.exports=level=>inventory.filter(row=>row.level<=level)
