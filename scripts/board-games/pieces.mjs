import {series} from '../shared/prize-series.mjs';
import {memePiece} from './meme-pieces.mjs';
import {referencePiece} from './reference-pieces.mjs';
import {detailedPiece} from './detailed-pieces.mjs';
import {collectionPiece} from './collection-pieces.mjs';
const shapes={p:'<circle cx="30" cy="16" r="8"/><path d="M25 24h10l3 19H22zM19 44h22l3 7H16z"/>',r:'<path d="M16 8h7v7h5V8h5v7h5V8h7v15l-7 5 2 16H21l2-16-7-5zM17 45h27v7H17z"/>',n:'<path d="M20 44c2-13 17-12 13-24l-9 10-10-4 9-14 7-5 4 7c14 4 15 20 12 30zM17 45h30v7H17z"/><circle cx="29" cy="20" r="1.4"/>',b:'<path d="M30 5c-7 6-15 12-11 21l7 7-5 11h19l-6-11 7-7C45 18 36 10 30 5zM17 45h27v7H17z"/><line x1="31" y1="11" x2="24" y2="22"/>',q:'<path d="M14 19l7 6 9-13 9 13 8-6-6 23H20zM17 45h27v7H17z"/><circle cx="13" cy="15" r="3"/><circle cx="30" cy="8" r="3"/><circle cx="48" cy="15" r="3"/>',k:'<path d="M26 5h8v6h6v7h-6v6c13-5 15 8 7 13l-3 7H23l-3-7c-9-6-5-18 6-13v-6h-6v-7h6zM17 45h27v7H17z"/>'};
// Two six-piece rows in a single transparent Blender render per collection.
function tournamentPiece(type,color,p){
 const x=Math.max(0,'kqbnrp'.indexOf(type))*256,y=color==='b'?256:0
 return `<svg viewBox="${x} ${y} 256 256" style="overflow:hidden!important" class="piece luxury sculpted tournament-piece${y?' black':''}" aria-hidden="true"><image width="1536" height="512" href="./villa-collections/chess-${p.i}.webp"/></svg>`
}
export function pieceSVG(type,color,style='classic'){const prize=series.find(s=>s.id===style)
 if(prize?.i===7)return collectionPiece(type,color,'regalia')
 if(prize)return tournamentPiece(type,color,prize)
 if(style==='meme-reactions')return memePiece(type,color);const reference=referencePiece(type,color,style);if(reference)return reference;const luxury=collectionPiece(type,color,style);if(luxury)return luxury;if(style==='minimal')return '<svg viewBox="0 0 60 60" class="piece flat '+(color==='b'?'black ':'')+style+'" aria-hidden="true">'+(shapes[type]||shapes.p)+'</svg>';const detailed=detailedPiece(type,color,style);if(detailed)return detailed;return '<svg viewBox="0 0 60 60" class="piece '+(color==='b'?'black ':'')+style+'" aria-hidden="true">'+(shapes[type]||shapes.p)+'</svg>';}
export const pieceNames={p:'пешка',r:'ладья',n:'конь',b:'слон',q:'ферзь',k:'король'};
