export const series=[
 ['Mystery','#8734b6','#20122f','#e6c6ff','?'],
 ['Тракторист','#197142','#092b20','#ffce45','⚙'],
 ['Боевой Касарь','#175897','#152339','#b9e8ff','1000'],
 ['Magic','#008986','#072f42','#fbe197','✦'],
 ['Нокаут','#bd2333','#311419','#f2ca78','KO'],
 ['Фаст-трек','#ea6715','#20222b','#ffdd8a','21'],
 ['Боевой Пятак','#bc681d','#4b160e','#ffdd74','5000'],
 ['Royal','#631d32','#17151d','#edcf95','♛']
].map(([name,color,base,trim,mark],i)=>({name,color,base,trim,mark,id:'aces-'+i,i}))
const royalGold='<linearGradient id="gold"><stop stop-color="#885621"/><stop offset=".35" stop-color="#ffebae"/><stop offset=".6" stop-color="#e6b76b"/><stop offset="1" stop-color="#885943"/></linearGradient>'
const crest='<path d="M-31 -14L-15 -3 0 -24 15 -3 31 -14 23 12H-23Z M-23 18H23V23H-23Z" fill="url(#gold)"/><circle r="4" fill="#921f37"/>'
function royalArt(w,h,parts){
 return art(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${royalGold}<linearGradient id="wood" x2=".95" y2=".24"><stop stop-color="#100f13"/><stop offset=".38" stop-color="#362129"/><stop offset=".6" stop-color="#160f16"/><stop offset="1" stop-color="#29161a"/></linearGradient></defs>${parts}</svg>`)
}
function royalPanel(closed=false){
 const scale=closed?2.45:1.03
 return royalArt(400,600,`<rect width="400" height="600" fill="url(#wood)"/><path d="M8 8H392V592H8Z M17 17H383V583H17Z" fill="none" stroke="url(#gold)" stroke-width="2"/><g transform="translate(200 300) scale(${scale})"><path d="M0 -63L75 0 0 63 -75 0Z M0 -54L64 0 0 54 -64 0Z" fill="#28141b" stroke="url(#gold)" stroke-width="1.5"/>${crest}</g>`)
}
function onyx(white){
 const colors=white?['#fffdf2','#f8eaca','#ad8051']:['#575362','#191921','#06060c']
 return royalArt(144,144,`<defs><radialGradient id="gem" cx=".28" cy=".2" r=".82">${colors.map((c,i)=>'<stop offset="'+[0,.43,1][i]+'" stop-color="'+c+'"/>').join('')}</radialGradient></defs><circle cx="72" cy="72" r="70" fill="url(#gold)"/><circle cx="72" cy="72" r="65" fill="url(#gem)"/><circle cx="72" cy="72" r="53" fill="none" stroke="url(#gold)" stroke-width="3"/><g transform="translate(72 72) scale(1.2)">${crest}</g>`)
}
function ivoryCue(){
 return royalArt(40,1000,`<defs><linearGradient id="shaft"><stop stop-color="#856347"/><stop offset=".44" stop-color="#fff5ce"/><stop offset="1" stop-color="#986d38"/></linearGradient></defs><path d="M13 0H27L35 725H5Z" fill="url(#shaft)"/><path d="M5 670L20 444L35 670L40 994H0Z" fill="url(#wood)"/><path d="M6 680L20 501L34 680L20 628Z M3 766H37V914H3Z" fill="#6a162c"/><path d="M20 585L16 635L20 696L24 635Z M5 695H35V705H5Z M5 749H35V758H5Z M3 912H37V921H3Z M0 977H40V995H0Z" fill="url(#gold)"/><g transform="translate(20 727) scale(.43)">${crest}</g><path stroke="#262633" stroke-width="12" d="M13 6H27"/>`)
}
export function cueFor(i){
 const p=series[i];return p&&{...p,grip:p.base,metal:p.trim,art:i===7?ivoryCue():art(`<svg xmlns="http://www.w3.org/2000/svg" width="38" height="1000"><defs><linearGradient id="oak"><stop stop-color="#855332"/><stop offset=".45" stop-color="#ffedbf"/><stop offset="1" stop-color="#986437"/></linearGradient></defs><path fill="url(#oak)" d="M12 0H26L33 690H5Z"/><path fill="${p.base}" d="M5 610L19 450 33 610 38 997H0Z"/><path fill="${p.color}" d="M4 670L19 530 34 670 36 773H2ZM1 940H37V992H1Z"/><path stroke="${p.trim}" stroke-width="7" d="M3 682H35M2 772H36M1 939H37M0 990H38"/><text x="19" y="738" font-family="sans-serif" font-weight="bold" font-size="26" text-anchor="middle" fill="${p.trim}" transform="rotate(-90 19 726)">${p.mark}</text><path stroke="#203041" stroke-width="12" d="M12 6H26"/></svg>`)}
}
export function tableFor(i,original){
 const p=series[i];return p?{...original,...p,felt:p.color,body:p.base,wood:p.base,metal:p.trim,level:50,ornament:4}:original
}
export function counter(p,white){
 if(p.i===7)return onyx(white)
 const fill=white?p.trim:p.base,stroke=white?p.base:p.trim
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><circle cx="64" cy="64" r="60" fill="'+fill+'" stroke="'+stroke+'" stroke-width="5"/><circle cx="64" cy="64" r="48" stroke="'+p.color+'" stroke-width="5" fill="none"/><text x="64" y="66" text-anchor="middle" dominant-baseline="central" font-family="Arial" font-weight="bold" font-size="'+(p.mark.length>2?28:46)+'" fill="'+stroke+'">'+p.mark+'</text></svg>'
 return 'data:image/svg+xml,'+encodeURIComponent(svg)
}
function art(s){return 'data:image/svg+xml,'+encodeURIComponent(s)}
function cloth(p){if(p.i===7)return royalPanel();return art(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600"><rect width="400" height="600" fill="${p.base}"/><circle cx="200" cy="300" r="68" stroke="${p.trim}" stroke-width="3" opacity=".4" fill="none"/><text x="200" y="320" font-size="48" font-family="sans-serif" text-anchor="middle" fill="${p.trim}" opacity=".6">${p.mark}</text></svg>`)}
export function boardSeries(kit,game){
 const chess=game==='chess',b=series[chess?kit?.chess:kit?.backgammon],c=series[chess?kit?.chess:kit?.checkers]
 return {
 board:b&&{id:b.id,name:b.name,frame:b.base,light:chess?'#f7e6bf':b.trim,dark:b.i===7&&chess?"#37424a":b.color,cover:!chess&&b.i===7?royalPanel(true):null},
 pieces:c&&{id:c.id,name:c.name,white:c.trim,black:c.base,whiteArt:counter(c,true),blackArt:counter(c,false)},
 inside:b&&{id:b.id,name:b.name,revision:1,accent:b.trim,light:b.trim,dark:b.color,surface:cloth(b),leftSurface:cloth(b),rightSurface:cloth(b)}
 }
}
