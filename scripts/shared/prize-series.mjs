export const series=[
 ['Mystery','#8734b6','#20122f','#e6c6ff','?'],
 ['Тракторист','#197142','#092b20','#ffce45','⚙'],
 ['Боевой Касарь','#175897','#152339','#b9e8ff','1000'],
 ['Magic','#008986','#072f42','#fbe197','✦'],
 ['Нокаут','#bd2333','#311419','#f2ca78','KO'],
 ['Фаст-трек','#ea6715','#20222b','#ffdd8a','21'],
 ['Боевой Пятак','#bc681d','#4b160e','#ffdd74','5000'],
 ['Royal','#7f2341','#151823','#f4e9cb','♛']
].map(([name,color,base,trim,mark],i)=>({name,color,base,trim,mark,id:'aces-'+i,i}))
export function cueFor(i){
 const p=series[i];return p&&{...p,grip:p.base,metal:p.trim,art:art(`<svg xmlns="http://www.w3.org/2000/svg" width="38" height="1000"><defs><linearGradient id="oak"><stop stop-color="#855332"/><stop offset=".45" stop-color="#ffedbf"/><stop offset="1" stop-color="#986437"/></linearGradient></defs><path fill="url(#oak)" d="M12 0H26L33 690H5Z"/><path fill="${p.base}" d="M5 610L19 450 33 610 38 997H0Z"/><path fill="${p.color}" d="M4 670L19 530 34 670 36 773H2ZM1 940H37V992H1Z"/><path stroke="${p.trim}" stroke-width="7" d="M3 682H35M2 772H36M1 939H37M0 990H38"/><text x="19" y="738" font-family="sans-serif" font-weight="bold" font-size="26" text-anchor="middle" fill="${p.trim}" transform="rotate(-90 19 726)">${p.mark}</text><path stroke="#203041" stroke-width="12" d="M12 6H26"/></svg>`)}
}
export function tableFor(i,original){
 const p=series[i];return p?{...original,...p,felt:p.color,body:p.base,wood:p.base,metal:p.trim,level:50,ornament:4}:original
}
export function counter(p,white){
 const fill=white?p.trim:p.base,stroke=white?p.base:p.trim
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><circle cx="64" cy="64" r="60" fill="'+fill+'" stroke="'+stroke+'" stroke-width="5"/><circle cx="64" cy="64" r="48" stroke="'+p.color+'" stroke-width="5" fill="none"/><text x="64" y="66" text-anchor="middle" dominant-baseline="central" font-family="Arial" font-weight="bold" font-size="'+(p.mark.length>2?28:46)+'" fill="'+stroke+'">'+p.mark+'</text></svg>'
 return 'data:image/svg+xml,'+encodeURIComponent(svg)
}
function art(s){return 'data:image/svg+xml,'+encodeURIComponent(s)}
function cloth(p){return art(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600"><rect width="400" height="600" fill="${p.base}"/><circle cx="200" cy="300" r="68" stroke="${p.trim}" stroke-width="3" opacity=".4" fill="none"/><text x="200" y="320" font-size="48" font-family="sans-serif" text-anchor="middle" fill="${p.trim}" opacity=".6">${p.mark}</text></svg>`)}
export function boardSeries(kit,game){
 const chess=game==='chess',b=series[chess?kit?.chess:kit?.backgammon],c=series[chess?kit?.chess:kit?.checkers]
 return {
 board:b&&{id:b.id,name:b.name,frame:b.base,light:chess?'#f7e6bf':b.trim,dark:b.color,cover:null},
 pieces:c&&{id:c.id,name:c.name,white:c.trim,black:c.base,whiteArt:counter(c,true),blackArt:counter(c,false)},
 inside:b&&{id:b.id,name:b.name,revision:1,accent:b.trim,light:b.trim,dark:b.color,surface:cloth(b),leftSurface:cloth(b),rightSurface:cloth(b)}
 }
}
