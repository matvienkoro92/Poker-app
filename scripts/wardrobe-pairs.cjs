const Garage=require(process.cwd()+'/lib/player-garage')
const g=require(process.cwd()+'/app-garage-catalog'),stats={level:100,legacyJewelry:g.catalog({level:100}).filter(i=>i.legacy).map(i=>i.key),earnedHonors:['month:01.2026','year:2026']},a=g.catalog(stats),fields=g.characterFields.filter(x=>!['patchText','body','atelier'].includes(x))
const values=fields.map(k=>k==='visor'?['open','closed']:a.filter(x=>x.kind===k).map(x=>x.id))
let pairs=0,total=1n
for(let i=0;i<fields.length;i++){total*=BigInt(values[i].length);for(let j=0;j<i;j++)pairs+=values[i].length*values[j].length}
console.log({pairs,total})
for(let body of ['bodySlim','bodyNormal','bodyBelly']){
let seen=new Set(),normal=new Set(),count=0,errs=0,changes={}
for(let x=0;x<79;x++)for(let y=0;y<79;y++){
const v={...g.defaults,body,patchText:'ACES'}
fields.forEach((k,i)=>v[k]=values[i][((x+i*y)%79)%values[i].length])
try{
const selected=Garage.chooseScoped(v,{stats},g.defaults,'character');const z=g.savedLoadout(selected,stats);count++
if(z.body!==body)throw Error('wrong body')
for(let i=0;i<fields.length;i++){
 const k=fields[i];if(z[k]!==v[k])changes[k]=(changes[k]||0)+1
 for(let j=0;j<i;j++){
 const h=fields[j];seen.add(k+':'+v[k]+'|'+h+':'+v[h]);normal.add(k+':'+z[k]+'|'+h+':'+z[h])
 }
}
}catch(e){errs++;if(errs<2)console.log(e.message)}
}
console.log(body,{cases:count,pairs:seen.size,normalized:normal.size,changes,errs})
if(errs||seen.size!==pairs||normal.size!==pairs||Object.keys(changes).length)throw Error('Wardrobe pair coverage failed')
}
