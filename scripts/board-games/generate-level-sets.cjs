'use strict';
// Draw once during the board build. The mobile renderer reuses one atlas.
const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp');
const base=path.join(__dirname,'../../assets/board-games');
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const gradient=(id,colors)=>`<linearGradient id="${id}" x2="1" y2=".22">${colors.split(' ').map((color,i,all)=>`<stop offset="${i/(all.length-1)}" stop-color="#${color}"/>`).join('')}</linearGradient>`;
const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
<defs>${gradient('gold','82562b fce7a4 b98537 fff4ba c99341 805121')}
${gradient('jade','032823 0d6357 064038 166c55 03221d')}
${gradient('pearl','8ca2bc f9ffff d0dce8 ffffff 889ebb')}
${gradient('night','020b23 285993 051938 18427a 01051d')}
${gradient('ice','849dc0 e6f5ff a9c0da f5fbff b2cbe8')}
</defs>${body}</svg>`;
const rotate=(n,body)=>repeat(n,i=>`<g transform="rotate(${360*i/n})">${body}</g>`);
const star=(x,y,r,p='ice')=>`<g transform="translate(${x} ${y}) scale(${r/100})" fill="url(#${p})">${rotate(4,'<path d="M0 -100L11 -17L50 -50L19 -8L0 0L-14 -12Z"/><path d="M0 -100L0 0L-14 -12Z" fill="#ffffff" opacity=".42"/>')}</g>`;
function medallion(x,y,r,light=false){
 const stone=light?'pearl':'jade';
 return `<g transform="translate(${x} ${y}) scale(${r/100})">
 <circle r="99" fill="url(#${stone})" stroke="#181714" stroke-width="2"/>
 <circle r="95" fill="none" stroke="url(#gold)" stroke-width="5"/><circle r="82" fill="none" stroke="url(#gold)" stroke-width="2"/>
 ${rotate(12,'<path d="M0 -78Q-28 -48 0 -18Q28 -48 0 -78Z" fill="none" stroke="'+(light?'#73511b':'#f1cd83')+'" stroke-width="2.5"/><circle cy="-88" r="2" fill="#edc26b"/>')}
 <circle r="34" fill="url(#gold)"/><circle r="30" fill="url(#${stone})"/>
 <path d="M0 -23C-4 -15 -19 -8 -19 2C-19 13 -7 15 -3 8Q-4 18 -10 20H10Q4 18 3 8C7 15 19 13 19 2C19 -8 4 -15 0 -23Z" fill="${light?'#886127':'#f7d890'}"/></g>`;
}
function jadePanel(cover){
 return `<rect width="600" height="1000" fill="url(#jade)"/>
 <g stroke="#cdeed5" fill="none" opacity=".13">${repeat(75,i=>`<path d="M-20 ${18*i-140}q${130+i%7*3} ${-114+i%4*6} 300 -2T640 ${i*18-174}"/>`)}</g>
 <g fill="none" stroke="url(#gold)" opacity="${cover?1:.48}"><rect x="10" y="10" width="580" height="980" rx="19" stroke-width="6"/>
 <path d="M88 26H512L574 88V912L512 974H88L26 912V88Z" stroke-width="3"/>
 <path d="M300 180L552 500L300 820L48 500Z M300 195L540 500L300 805L60 500Z" stroke-width="2"/>
 ${repeat(4,i=>`<g transform="translate(${i%2?600:0} ${i>1?1000:0}) scale(${i%2?-1:1} ${i>1?-1:1})"><path d="M36 116V36H116M36 325L165 160V121H122V165H151M50 294L98 230Q75 114 230 96L290 39" stroke-width="4"/>${star(60,60,24,'gold')}</g>`)}</g>
 <g opacity="${cover?1:.42}">${medallion(300,500,cover?209:115)}${[135,865].map(y=>star(300,y,45,'gold')).join('')}</g>`;
}
function chessBoard(){
 const squares=repeat(64,i=>`<rect x="${64+i%8*112}" y="${64+Math.floor(i/8)*112}" width="112" height="112" fill="${(i+Math.floor(i/8))%2?'#294564':'#deebf1'}"/>`);
 return svg(1024,1024,`<rect width="1024" height="1024" rx="21" fill="url(#night)"/>
 <rect x="9" y="9" width="1006" height="1006" rx="16" stroke="url(#ice)" stroke-width="6" fill="none"/>
 <rect x="58" y="58" width="908" height="908" stroke="url(#ice)" stroke-width="5" fill="none"/>
 ${squares}<path fill="none" stroke="#bfdaf9" stroke-width="3" opacity=".14" d="M64 480Q156 319 422 332T960 134M64 809Q288 514 550 639T960 431M64 817Q288 517 550 648T960 466"/>
 <g transform="translate(512 512)">${rotate(4,`<g transform="translate(-512 -512)">${star(37,37,33)}${repeat(8,i=>`<g transform="translate(${120+112*i} 34)"><path d="M-50 0L-20 -4L-13 0L-20 4Z M50 0L20 -4L13 0L20 4Z" fill="#93b9dd"/>${star(0,0,20)}</g>`)}</g>`)}</g>`);
}
const heads={
 k:'M87 7H105V21H120V35H104V49Q157 28 136 77L126 99H66L56 77Q35 28 88 49V35H72V21H87Z',
 q:'M64 100L44 46L74 68L69 32L90 63L96 23L104 63L123 32L118 68L148 46L128 100Z',
 b:'M96 22C112 40 127 61 125 76Q124 90 114 99H78Q48 82 96 22Z',
 n:'M55 114Q53 76 86 55L89 23L104 36Q147 48 147 130H60Q111 86 102 73L70 96L48 85Z',
 r:'M51 40H71V58H85V40H107V58H121V40H141V81L125 98H67L51 81Z',
 p:'M81 107A29 29 0 1 1 111 107Z'
};
function chessman(type,black){
 const stone=black?'night':'pearl',edge=black?'#bedfff':'#233e60',metal=black?'ice':'night';
 const finish=`fill="url(#${stone})" stroke="${edge}" stroke-width="3" stroke-linejoin="round"`;
 return `<ellipse cx="96" cy="176" rx="66" ry="11" fill="#060815" opacity=".36"/>
 <g transform="translate(96 178) scale(${type==='p'?.8:1} 1) translate(-96 -178)">
 <path d="M74 93Q81 126 55 145V154H137V145Q111 126 118 93Z" ${finish}/>
 <path d="${heads[type]}" ${finish}/>
 ${type==='q'?[[44,46],[69,32],[96,23],[123,32],[148,46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" ${finish}/>`).join(''):''}
 ${type==='b'?`<path d="M111 41L91 72" stroke="${edge}" stroke-width="7"/><circle cx="96" cy="24" r="9" ${finish}/>`:''}
 ${type==='n'?`<path d="M105 44Q133 58 137 117M115 53L131 58M116 71L139 80M118 89L142 102" fill="none" stroke="${edge}" stroke-width="3"/><circle cx="87" cy="62" r="5" fill="${edge}"/>`:''}
 <rect x="55" y="${type==='n'?125:type==='p'?102:95}" width="82" height="10" rx="5" fill="url(#${metal})"/>
 ${star(type==='n'?114:96,type==='n'?104:type==='p'?79:76,14,metal)}
 <path d="M52 142H140L153 159H39Z" ${finish}/><rect x="38" y="155" width="116" height="12" rx="5" fill="url(#${metal})"/>
 <path d="M44 165H148Q161 165 159 176H33Q31 165 44 165Z" ${finish}/></g>`;
}
async function generate(){
 for(const dir of ['nards','chess','previews'])fs.mkdirSync(path.join(base,dir),{recursive:true});
 const source=(file,art)=>fs.writeFileSync(path.join(base,file),art+'\n');
 const webp=(file,art,width)=>sharp(Buffer.from(art)).resize({width}).webp({quality:90,effort:6}).toFile(path.join(base,file+'.webp'));
 const panel=jadePanel(false),cover=svg(600,1000,jadePanel(true)),board=chessBoard();
 source('chess/polar-star-board.svg',board);
 for(const side of ['black','white'])source('nards/jade-'+side+'.svg',svg(200,200,medallion(100,100,99,side==='white')));
 const atlas=svg(1152,384,repeat(12,i=>`<g transform="translate(${i%6*192} ${i>=6?192:0})">${chessman('kqbnrp'[i%6],i>=6)}</g>`));
 await Promise.all([webp('chess/polar-star',atlas,1152),webp('nards/jade-palace',cover,600),
  webp('nards/jade-panel',svg(600,1000,panel),600),
  webp('nards/jade-mosaic',svg(1200,1000,panel+'<g transform="translate(600 0)">'+panel+'</g>'),720)]);
}
if(require.main===module)generate().catch(e=>{console.error(e);process.exitCode=1;});
module.exports=generate;
