import {series} from '../shared/prize-series.mjs';
import {memePiece} from './meme-pieces.mjs';
import {referencePiece} from './reference-pieces.mjs';
import {detailedPiece} from './detailed-pieces.mjs';
import {collectionPiece} from './collection-pieces.mjs';
const shapes={p:'<circle cx="30" cy="16" r="8"/><path d="M25 24h10l3 19H22zM19 44h22l3 7H16z"/>',r:'<path d="M16 8h7v7h5V8h5v7h5V8h7v15l-7 5 2 16H21l2-16-7-5zM17 45h27v7H17z"/>',n:'<path d="M20 44c2-13 17-12 13-24l-9 10-10-4 9-14 7-5 4 7c14 4 15 20 12 30zM17 45h30v7H17z"/><circle cx="29" cy="20" r="1.4"/>',b:'<path d="M30 5c-7 6-15 12-11 21l7 7-5 11h19l-6-11 7-7C45 18 36 10 30 5zM17 45h27v7H17z"/><line x1="31" y1="11" x2="24" y2="22"/>',q:'<path d="M14 19l7 6 9-13 9 13 8-6-6 23H20zM17 45h27v7H17z"/><circle cx="13" cy="15" r="3"/><circle cx="30" cy="8" r="3"/><circle cx="48" cy="15" r="3"/>',k:'<path d="M26 5h8v6h6v7h-6v6c13-5 15 8 7 13l-3 7H23l-3-7c-9-6-5-18 6-13v-6h-6v-7h6zM17 45h27v7H17z"/>'};
// The upper contours identify the piece. Each house has its own body and crest.
const crests=[
 'M30 30L36 36L30 43L24 36Z',
 'M22 32L30 36L38 32V36L30 41L22 36Z',
 'M23 31H37V37L30 42L23 37Z',
 'M30 28L32 34L39 36L32 38L30 44L28 38L21 36L28 34Z',
 'M22 34L26 30H34L38 34V38L34 42H26L22 38Z',
 'M21 39L27 32H31L25 39ZM29 39L35 32H39L33 39Z',
 'M30 29C28 33 21 35 24 39Q27 42 30 38L27 43H33L30 38Q33 42 36 39C39 35 32 33 30 29Z',
 'M22 32L27 35L30 29L33 35L38 32L36 41H24Z'
]
const bodies=[
 'M15 22Q30 11 45 22L39 30L46 46H14L21 30Z',
 'M16 24H44L41 40H45V46H15V40H19Z',
 'M16 23H44L47 31L40 46H20L13 31Z',
 'M14 22H46Q31 34 47 46H13Q29 34 14 22Z',
 'M12 25Q30 17 48 25L40 37L43 46H17L20 37Z',
 'M12 23L23 24H37L48 23L39 34L45 46H15L21 34Z',
 'M16 24Q30 17 44 24L39 34Q39 42 46 46H14Q21 42 21 34Z',
 'M13 21H47L38 31Q39 42 46 46H14Q21 42 22 31Z'
]
const heads={
 p:'M20 21A10 10 0 1 1 40 21A10 10 0 1 1 20 21Z',
 r:'M13 8H21V15H26V8H34V15H39V8H47V22L41 27H19L13 22Z',
 n:'M17 28L9 25L14 17L25 11L24 4L34 10Q46 11 46 32L37 29L31 21L26 22Z',
 b:'M30 4Q13 17 21 26L30 30L39 26Q47 17 30 4Z',
 q:'M12 12L23 20L30 7L37 20L48 12L42 27H18Z',
 k:'M27 3H33V9H39V15H33V20Q49 15 42 28H18Q11 15 27 20V15H21V9H27Z'
}
let serial=0
function tournamentPiece(type,color,p){
 const i=p.i,white=color==='w',edge=white?'#161222':'#fff0c8',fill=white?'#fff5dc':p.base,ink=white?p.base:p.trim
 let detail=''
 if(type==='b')detail='<path d="M37 10L29 20" style="fill:none;stroke-width:3"/>'
 if(type==='q')detail='<circle cx="12" cy="11" r="3"/><circle cx="48" cy="11" r="3"/><circle cx="30" cy="6" r="3"/>'
 if(type==='n')detail='<circle cx="24" cy="16" r="1.7" fill="'+edge+'"/>'
 if(i===3&&type==='n')detail+='<path d="M36 13L45 4L42 17M39 19L52 14L44 25Z"/>'
 if(i===2&&type==='p')detail='<rect x="22" y="17" width="16" height="7" rx="2" style="fill:'+ink+'"/>'
 if(i===0&&type==='p')detail='<path d="M18 22Q30 -5 42 22L37 28H23Z"/><path style="fill:'+ink+'" d="M24 21Q30 13 36 21L34 25H26Z"/>'
 if(i===1&&type==='p')detail='<path d="M14 20H46L39 17L36 10H24L21 17Z"/>'
 if(i===4&&type==='p')detail='<path d="M20 25L17 17Q15 7 28 8L35 10L38 16Q46 13 41 22L36 27Z"/>'
 if(i===5&&type==='p')detail='<path d="M19 18H39L36 24H19Z" style="fill:'+ink+'"/>'
 const id='aces-metal-'+(++serial),material=white?['#937653','#f3d9aa','#fffdf7','#ffefcc','#a88761']:[p.base,p.color,'#625f74',p.base,'#080810']
 const stops=material.map((c,k)=>'<stop offset="'+k/4+'" stop-color="'+c+'"/>').join('')
 const accent=white?p.color:p.trim
 if(type==='n')detail+='<path d="M37 15Q42 22 42 27M33 16L38 24" style="fill:none;stroke:'+accent+';stroke-width:2"/>'
 if(i===6&&type==='p')detail='<path d="M19 11L30 19L41 11L38 8H22Z"/><path d="M22 30L30 39L38 30L30 33Z" style="fill:'+accent+'"/>'
 if(i===2&&type==='p')detail+='<path d="M25 20H35" style="stroke:'+p.color+';stroke-width:2"/>'
 if(i===4&&type==='p')detail+='<path d="M22 25H38V29H22Z" style="fill:'+accent+'"/>'
 const figure=type==='p'?'translate(6 10) scale(.8)':'translate(0 0)'
 return `<svg viewBox="0 0 60 60" class="piece tournament-piece${white?'':' black'}" style="--piece-fill:url(#${id});--piece-stroke:${edge}" aria-hidden="true"><defs><linearGradient id="${id}">${stops}</linearGradient></defs><g transform="${figure}" style="fill:url(#${id});stroke:${edge};stroke-width:1.55;stroke-linejoin:round;stroke-linecap:round"><path d="${bodies[i]}"/><path d="${heads[type]}"/>${detail}<path d="M18 29H42L40 32H20Z" style="fill:${accent};stroke-width:1"/><path d="M15 45H45L49 51V55Q30 59 11 55V51Z"/><path d="M13 51Q30 54 47 51" style="fill:none;stroke:${accent};stroke-width:3"/><path d="M30 33L34 38L30 43L26 38Z" style="fill:${accent};stroke-width:.7"/></g></svg>`
}
export function pieceSVG(type,color,style='classic'){const prize=series.find(s=>s.id===style)
 if(prize?.i===7)return collectionPiece(type,color,'regalia')
 if(prize)return tournamentPiece(type,color,prize)
 if(style==='meme-reactions')return memePiece(type,color);const reference=referencePiece(type,color,style);if(reference)return reference;const luxury=collectionPiece(type,color,style);if(luxury)return luxury;if(style==='minimal')return '<svg viewBox="0 0 60 60" class="piece flat '+(color==='b'?'black ':'')+style+'" aria-hidden="true">'+(shapes[type]||shapes.p)+'</svg>';const detailed=detailedPiece(type,color,style);if(detailed)return detailed;return '<svg viewBox="0 0 60 60" class="piece '+(color==='b'?'black ':'')+style+'" aria-hidden="true">'+(shapes[type]||shapes.p)+'</svg>';}
export const pieceNames={p:'пешка',r:'ладья',n:'конь',b:'слон',q:'ферзь',k:'король'};
