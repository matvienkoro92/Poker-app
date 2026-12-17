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
function onyx(white){
 const colors=white?['#fffdf2','#f8eaca','#ad8051']:['#575362','#191921','#06060c']
 return royalArt(144,144,`<defs><radialGradient id="gem" cx=".28" cy=".2" r=".82">${colors.map((c,i)=>'<stop offset="'+[0,.43,1][i]+'" stop-color="'+c+'"/>').join('')}</radialGradient></defs><circle cx="72" cy="72" r="70" fill="url(#gold)"/><circle cx="72" cy="72" r="65" fill="url(#gem)"/><circle cx="72" cy="72" r="53" fill="none" stroke="url(#gold)" stroke-width="3"/><g transform="translate(72 72) scale(1.2)">${crest}</g>`)
}
const felt=['#573579','#116149','#184879','#076365','#802439','#354653','#794622','#631d32']
const inlay=['#d7adff','#ffdb64','#abe4ff','#75f7ec','#ffb96a','#ff8239','#ffda7c','#edcf95']
const motifs=[
 'M-42 -24H42L34 7L15 25L0 14L-15 25L-34 7Z M-31 -11L-6 -5L-15 5L-27 1Z M31 -11L6 -5L15 5L27 1Z',
 'M-14 -39H14L17 -28L31 -31L41 -10L31 0L41 10L31 31L17 28L14 39H-14L-17 28L-31 31L-41 10L-31 0L-41 -10L-31 -31L-17 -28Z M-17 0A17 17 0 1 0 17 0A17 17 0 1 0 -17 0',
 'M0 -40L38 -26L33 13L0 41L-33 13L-38 -26Z M0 -26L-25 -17L-21 6L0 25L21 6L25 -17Z M-14 -9L0 -16L14 -9L0 11Z',
 'M0 -46L9 -12L34 -32L14 -8L45 0L14 8L34 32L9 12L0 46L-9 12L-34 32L-14 8L-45 0L-14 -8L-34 -32L-9 -12Z M0 -14L-9 0L0 14L9 0Z',
 'M-21 16L-34 -2Q-42 -37 -14 -40Q21 -45 23 -20L18 -2Q28 -21 37 -12Q48 1 22 17Z M-21 22H22V37H-21Z',
 'M-44 -30H-23V-10H-44Z M-2 -30H19V-10H-2Z M-23 -10H-2V10H-23Z M19 -10H40V10H19Z M-44 10H-23V30H-44Z M-2 10H19V30H-2Z',
 'M-44 -12L-23 -34H23L44 -12L0 38Z M-28 -9L-6 15L-15 -9Z M-9 -9L0 17L9 -9Z M28 -9L6 15L15 -9Z M-12 -16H12L0 -28Z',
 'M-37 -21L-15 -8L0 -34L15 -8L37 -21L28 17H-28Z M-28 23H28V33H-28Z'
]
function emblem(i,x,y,s,fill){return '<path transform="translate('+x+' '+y+') scale('+s+')" d="'+motifs[i]+'" fill="'+fill+'" fill-rule="evenodd"/>'}
function art(s){return 'data:image/svg+xml,'+encodeURIComponent(s)}
function gradient(id,colors){return '<linearGradient id="'+id+'">'+colors.map((c,k)=>'<stop offset="'+k/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'}
export function cueFor(i){
 const p=series[i];if(!p)return
 const a=inlay[i],metal='url(#metal)'
 const splices=[
 'M4 668L20 408L36 668L20 606Z','M4 674L4 530L20 575L36 530V674L20 627Z','M4 679L4 501L15 459V605H25V459L36 501V679Z','M20 411Q-6 482 19 538T17 681Q48 627 26 545T20 411','M4 680V504L20 537L36 504V680L20 612Z','M4 682L4 472L20 540L36 472V682Z','M20 419L36 548L20 677L4 548Z','M4 680L20 417L36 680L20 617Z']
 const shaft=[0,2,5].includes(i)?['#10101b','#5b6277','#23232a','#090b14']:['#855330','#ffeac5','#fff5dc','#9f6a35']
 const bands=[450,460,684,700,765,923,936,980].map(y=>'<rect y="'+y+'" width="40" height="'+(y===980?14:6)+'" fill="'+metal+'"/>').join('')
 const wrap=Array.from({length:15},(_,j)=>'<path d="M0 '+(775+10*j)+'l40 -9" stroke="'+a+'" opacity=".22" stroke-width="2"/>').join('')
 const shape='M13 0H27L40 994Q20 1004 0 994Z'
 const svg=royalArt(40,1000,`<defs>${gradient('tip',shaft)}${gradient('metal',['#483632',a,'#fff',a,'#654430'])}${gradient('lac',[p.base,p.color,a,p.color,p.base])}<clipPath id="stick"><path d="${shape}"/></clipPath></defs><g clip-path="url(#stick)"><rect width="40" height="1000" fill="url(#tip)"/><path d="M0 0H40V10H0Z" fill="#39617d"/><path d="M0 440L20 375L40 440V1000H0Z" fill="url(#lac)"/><path d="${splices[i]}" fill="${metal}"/><path d="M20 523L26 565L20 603L14 565Z" fill="${p.color}"/><rect y="694" width="40" height="230" fill="${p.base}"/>${wrap}${bands}${emblem(i,20,733,.37,a)}<path d="M11 399L8 990" stroke="#fff" opacity=".23" stroke-width="3"/></g>`)
 return {...p,grip:p.base,metal:a,art:svg}
}
export function tableFor(i,original){
 const p=series[i];return p?{...original,...p,felt:felt[i],body:p.base,wood:p.base,metal:inlay[i],level:50,ornament:5,crestPath:motifs[i],rail:railPattern(p)}:original
}
export function counter(p,white){
 if(p.i===7)return onyx(white)
 const i=p.i,a=inlay[i],face=white?'#fff5de':p.base
 return royalArt(144,144,`<defs>${gradient('rim',[p.base,a,'#fff',a,p.base])}<radialGradient id="stone" cx=".35" cy=".2" r=".85"><stop stop-color="${white?'white':p.color}"/><stop offset=".7" stop-color="${face}"/><stop offset="1" stop-color="${white?'#beab93':'#05040a'}"/></radialGradient></defs><circle cx="72" cy="72" r="70" fill="url(#rim)"/><circle cx="72" cy="72" r="64" fill="url(#stone)"/><circle cx="72" cy="72" r="53" fill="none" stroke="${white?p.color:a}" stroke-width="3"/>${emblem(i,72,72,1.02,white?p.base:a)}`)
}
// A continuous 5:1 strip. Shared between the felt surrounds and the board case.
export function railPattern(p){
 const i=p.i,a=inlay[i],light=p.trim
 const line=(d,stroke,w)=>'<path d="'+d+'" stroke="'+stroke+'" fill="none" stroke-width="'+w+'"/>'
 const tile=[
 '<path fill="'+a+'" d="M0 20L25 3L50 20L25 37ZM50 20L75 3L100 20L75 37Z"/><path fill="'+p.base+'" d="M9 20L25 9L41 20L25 31ZM59 20L75 9L91 20L75 31Z"/>',
 '<path fill="'+a+'" d="M0 6H14L0 34H-14ZM24 6H38L24 34H10ZM48 6H62L48 34H34Z"/>'+emblem(i,80,20,.36,a),
 '<path fill="'+light+'" d="M0 6H26L40 20L26 34H0L14 20ZM36 6H60L74 20L60 34H36L50 20Z"/><circle cx="87" cy="20" r="6" fill="'+a+'"/>',
 line('M0 20Q25 -10 50 20T100 20M0 20Q25 50 50 20T100 20',light,4)+emblem(i,50,20,.42,a),
 '<path fill="'+a+'" d="M0 8H100V14H0ZM0 26H100V32H0Z"/><path fill="'+p.color+'" d="M34 4H66V36H34Z"/><path fill="'+light+'" d="M43 4H57V36H43Z"/>',
 '<path fill="#fff3dc" d="M0 4H16V20H0ZM16 20H32V36H16ZM32 4H48V20H32ZM48 20H64V36H48Z"/><path fill="'+a+'" d="M64 36L81 4H100L83 36Z"/>',
 '<path fill="'+a+'" d="M0 4H14L30 20L14 36H0L16 20ZM100 4H86L70 20L86 36H100L84 20Z"/>'+emblem(i,50,20,.42,a),
 line('M0 13H25L32 20L25 27H0M100 13H75L68 20L75 27H100',a,4)+emblem(7,50,20,.45,a)
 ][i]
 return art('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="80" viewBox="0 0 400 40"><rect width="400" height="40" fill="'+p.base+'"/>'+[0,100,200,300].map(x=>'<g transform="translate('+x+' 0)">'+tile+'</g>').join('')+line('M0 1H400M0 39H400',a,3)+'</svg>')
}
function panel(p,closed=false,right=false){
 const i=p.i,a=inlay[i],name=p.name.toUpperCase()
 const label=right?name:'TWO ACES'
 const seals=['M-115 0L0 -66L115 0L0 66Z','M-69 0A69 69 0 1 0 69 0A69 69 0 1 0 -69 0','M-65 -53H65V15L0 73L-65 15Z','M0 -76L76 0L0 76L-76 0Z','M-60 -60H60V60H-60Z','M-97 42L-57 -42H97L57 42Z','M-95 -13L-52 -56H52L95 -13L0 67Z','M-82 0L0 -62L82 0L0 62Z']
 const emblemArt=right?
  `<path d="M85 259H315M85 342H315" stroke="${a}" stroke-width="2"/><text x="200" y="315" font-family="Arial,sans-serif" font-weight="bold" textLength="${Math.min(211,name.length*28)}" lengthAdjust="spacingAndGlyphs" font-size="${Math.min(41,318/name.length)}" fill="${p.trim}" text-anchor="middle">${label}</text>${emblem(i,200,221,.68,a)}`:
  `<g transform="translate(200 276)" fill="${p.base}" stroke="${a}" stroke-width="3"><path d="${seals[i]}"/><path d="${seals[i]}" fill="none" opacity=".6" transform="scale(1.09)"/></g>${emblem(i,200,276,1.04,a)}<text x="200" y="395" text-anchor="middle" fill="${a}" font-family="serif" font-size="24" letter-spacing="5">TWO ACES</text>`
 const weave=Array.from({length:10},(_,k)=>'<path d="M0 '+(k*22+200)+'L200 '+(k*22+95)+'L400 '+(k*22+200)+'" stroke="'+a+'" stroke-width="2" opacity=".055" fill="none"/>').join('')
 return royalArt(400,600,`<defs>${gradient('panel',[p.base,felt[i],p.base])}</defs><rect width="400" height="600" fill="url(#panel)"/><rect width="400" height="600" fill="#060510" opacity=".47"/>${weave}<path d="M7 5H393V595H7Z M14 12H386V588H14Z" stroke="${a}" fill="none" opacity=".48"/>${emblemArt}`)
}
export function boardSeries(kit,game){
 const chess=game==='chess',b=series[chess?kit?.chess:kit?.backgammon],c=series[chess?kit?.chess:kit?.checkers]
 const surface=b&&!chess?panel(b):null
 return {
 board:b&&{id:b.id,name:b.name,rail:chess?null:railPattern(b),frame:b.base,light:chess?['#ecdcfb','#f1e7c7','#d6e5f4','#cfeae5','#ffe1d1','#e1e4e6','#ffe5ac','#f7e6bf'][b.i]:b.trim,dark:chess?['#61477a','#345d4d','#355677','#206364','#813841','#4a5260','#824b29','#37424a'][b.i]:b.color,cover:chess?null:panel(b,true)},
 pieces:c&&{id:c.id,name:c.name,white:c.trim,black:c.base,whiteArt:counter(c,true),blackArt:counter(c,false)},
 inside:b&&{id:b.id,name:b.name,revision:1,accent:b.trim,light:b.trim,dark:b.color,surface,leftSurface:surface,rightSurface:surface?panel(b,false,true):null}
 }
}
