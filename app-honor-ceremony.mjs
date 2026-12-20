import {audioControl,css,hall,stone,pause} from './app-cup-ceremony.mjs?v=6'
const series=['monday','tuesday','wednesday','thursday','friday','saturday','sunday']
const names=['Mystery','Тракторист','Боевой Касарь','Magic','Нокаут','Фаст-трек','Боевой Пятак']
const request=body=>window.pokerSocialRequest('player-hall',body)
const monthLabel=month=>{
 const [m,y]=month.split('.')
 const text=new Date(+y,+m-1,1).toLocaleString('ru-RU',{month:'long'})
 return text[0].toUpperCase()+text.slice(1)+' '+y
}
const style=`
.aces-note{min-height:1.3em;font-size:13px;color:#edce9b;margin-top:6px;max-width:92%}
.stage{width:min(92%,460px)}
.plinth{--x:50%;--w:76%;--h:20%;--i:0}
.cup{display:flex;align-items:end;justify-content:center}
.cup img,.cup i{position:absolute;inset:0}
.cup canvas{height:100%;width:100%;object-fit:contain;object-position:center bottom}
.cup i{mask:var(--art) center bottom/contain no-repeat;animation:glint 1.5s 2s both}
.cup:not(.change){width:122%;left:-11%}
.cup.change{animation:rise .65s both}
.cup.change i{animation-delay:.4s}
.group{position:absolute;inset:4% -4% 19%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center}
.group div{height:49%;display:flex;justify-content:center;align-items:end;width:100%}
.group img{width:24%;height:100%;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 4px 8px #000b);animation:rise .82s calc(.9s + var(--j)*.39s) both}
.group div:first-child img{width:30%}
.title{width:min(94%,560px)}
.title .caption{margin-bottom:9px}
h1{font-size:clamp(29px,8.6vw,52px)}
.nick{color:#fff3d3;font-size:clamp(20px,3.2dvh,29px)}
h2{font:normal clamp(20px,5.6vw,28px) Georgia;color:#ffdd97;max-width:96%}
.controls{width:min(88%,390px);display:grid;gap:4px;margin-top:8px}
.controls button{width:100%;margin:0}
.controls .done{animation:none}
.controls button:not(.done){color:#f5d399}
.controls .links{display:flex;justify-content:center}
.controls button:disabled{opacity:.55}
[hidden]{display:none!important}
@media(max-height:650px){.controls{gap:0;margin-top:3px}.controls button{min-height:38px}.title{margin-top:0}.stage{margin-bottom:0}.aces-note{margin-top:2px}}
@media(prefers-reduced-motion:reduce){.group img,.cup.change,.cup.change i{animation:none}}
`
async function image(src){
 const im=new Image()
 im.src=src;await im.decode()
 return im
}
export async function openHonor(event,accountId,valid,blocked,replay=false){
 const grand=event.kind==='grand'
 await window.pokerEnsureScriptDomains(grand?['garage']:['honor-details'])
 if(!valid()||blocked())return
 const d=document.createElement('dialog')
 d.className='aces-honor'
 d.style.cssText='padding:0;border:0;width:100%;max-width:none;height:100dvh;max-height:none;background:#010605;color:#fff4d9;margin:auto;overscroll-behavior:contain'
 const host=document.createElement('div'),guard=document.createElement('style')
 guard.textContent='.aces-honor[open]>#pokerAppUpdateButton{display:none!important}'
 d.append(host,guard)
 const root=host.attachShadow({mode:'open'}),q=s=>root.querySelector(s)
 const title=grand?'Гранд-слэм':'Игрок месяца'
 d.setAttribute('aria-label',title)
 root.innerHTML=`<style>${css}${style}</style><main tabindex="-1" style="outline:none">
 ${hall()}<div class="floor"></div><div class="light"></div><div class="light right"></div><div class="dust"></div><div class="veil"></div>
 <header><button class="sound"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 9H7L12 5V19L7 15H3Z"/><path/></svg></button><span class="brand">TWO ACES</span><button class="skip">Пропустить</button></header>
 <div class="title"><div class="ornament">♠</div><p class="caption"></p><h1>${title}</h1><p class="nick"></p></div>
 <div class="stage"><div class="plinth"><div class="marble"></div><div class="cup"></div></div></div>
 <h2 class="result" aria-live="polite"></h2><p class="aces-note" role="status"></p>
 <div class="controls"><button class="done"></button><div class="links"><button class="back" hidden>К перстню</button><button class="collection" hidden>К коллекциям</button><button class="finish">Готово</button></div></div>
 </main>`
 const primary=q('.done'),back=q('.back'),finish=q('.finish'),collection=q('.collection'),cup=q('.cup'),note=q('.aces-note')
 q('.nick').textContent=event.nick
 q('.caption').textContent=grand?'7 ИЗ 7 · ВСЕ СЕРИИ':monthLabel(event.month)
 q('.stage').style.setProperty('--stone',stone())
 for(let i=0;i<38;i++){
  const p=document.createElement('i')
  p.style.cssText='left:'+Math.random()*100+'%;top:'+(18+Math.random()*70)+'%;animation-delay:-'+Math.random()*5+'s'
  q('.dust').append(p)
 }
 const attempt=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
 const receipt=async action=>replay||!!(await request({action,event:event.id,attempt})).accepted
 let step=0,loaded=false,closing=false,renew,stop,started=false,equipped=false,saving=false
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let character,ring,bracelet,group
 function jewel(img){
  cup.replaceChildren(img,document.createElement('i'))
  cup.style.setProperty('--art','url("'+img.src+'")')
 }
 function draw(page){
  step=page
  if(group)group.hidden=page!==0
  cup.hidden=grand&&page===0
  cup.classList.toggle('change',page>0)
  if(page>0)cup.getAnimations().forEach(a=>{a.currentTime=0;a.play()})
  if(page===3)cup.replaceChildren(character)
  else if(!grand||page)jewel(page===2?bracelet:ring)
  q('h2').textContent=grand?['Семь турнирных кубков','Эксклюзивный перстень','Эксклюзивный браслет','Обладатель Гранд-слэма'][page]:'Именной перстень'
  primary.textContent=grand?['Посмотреть перстень','Посмотреть браслет','Примерить комплект','Надеть комплект'][page]:'Надеть'
  back.hidden=page!==2
  finish.hidden=grand&&page!==3
  collection.hidden=page!==3
 }
 if(grand){
  group=document.createElement('div');group.className='group';group.innerHTML='<div></div><div></div>'
  const cups=await Promise.all(series.map(id=>image(window.PokerHallTrophies.assets[id])))
  cups.forEach((im,i)=>{im.alt=names[i];im.style.setProperty('--j',i);group.children[i<3?0:1].append(im)})
  q('.stage').append(group)
 }else{
  ring=await image(window.pokerMonthHonorArt(event.nick,event.month))
  ring.alt='Именной перстень · '+event.nick
 }
 draw(0)
 const missing=grand&&(!window.PokerGarage.grandArt.ring||!window.PokerGarage.grandArt.bracelet)
 if(missing){
  primary.hidden=true;finish.hidden=false
  note.textContent='Перстень и браслет VII в инвентаре. Изображения комплекта пока недоступны.'
 }
 if(!valid()||blocked()||document.querySelector('.aces-honor[open]'))return
 if(!await receipt('honor-start'))return
 if(!valid()||blocked())return
 if(!replay)renew=setInterval(async()=>{
  if(!valid()){d.close();return}
  try{if(!await receipt('honor-renew'))d.close()}catch{}
 },12000)
 async function close(action){
  if(closing||saving)return
  closing=true
  try{
   if(!valid()){d.close();return}
   if(!await receipt('honor-seen')){d.close();return}
   clearInterval(renew);stop();q('main').classList.add('exit')
   if(!reduced)await pause(340)
   d.close(action)
  }catch{
   closing=false;note.textContent='Нет связи. Награда сохранена. Повторите или закройте.'
   q('.skip').textContent='Закрыть';q('.skip').onclick=()=>d.close()
  }
 }
 async function loadKit(){
  const G=window.PokerGarage
  const [{hall:player},r,b]=await Promise.all([request({action:'get'}),image(G.grandArt.ring),image(G.grandArt.bracelet)])
  if(!valid()||player.accountId!==accountId||!d.open)return
  ring=r;bracelet=b;ring.alt='Grand Slam VII · Перстень';bracelet.alt='Grand Slam VII · Браслет'
  const original=player.garage.loadout
  const look={...original,honorGear:{...original.honorGear,ring:true,bracelet:true}}
  const im=G.portraitBodyImage?.(look)||await image(G.characterBasePath)
  await Promise.all([G.loadWardrobe(look),im.decode()])
  character=G.renderCharacter(im,look)
  loaded=true
 }
 async function advance(){
  if(saving||closing||!started||!valid())return
  saving=true;primary.disabled=true
  try{
   if(grand&&step<3){
    if(!loaded){note.textContent='Загружаем комплект…';await loadKit()}
    if(loaded&&d.open){draw(step+1);note.textContent=''}
    return
   }
   note.textContent='Сохраняем…'
   const {hall:player}=await request({action:'get'})
   if(!valid()||!d.open||player.accountId!==accountId)return
   const {version,featured,theme,goal,shelves}=player
   const {hall:updated}=await request({action:'save',version,featured,theme,goal,shelves,honorWear:grand?{ring:true,bracelet:true}:{month:event.month}})
   if(!valid()||updated.accountId!==accountId)return
   for(const name of ['honor-equipped','weekly-kit-saved'])window.dispatchEvent(new CustomEvent(name,{detail:updated}))
   note.textContent=grand?'Комплект надет':'Перстень надет, можете посмотреть в гардеробе на Вилле'
   equipped=true;primary.textContent='Надето'
  }catch{note.textContent=grand&&step===0?'Не удалось загрузить комплект. Повторите позже.':'Не удалось сохранить. Повторите попытку.'}
  finally{saving=false;primary.disabled=equipped}
 }
 primary.onclick=advance;back.onclick=()=>draw(1)
 finish.onclick=()=>close('done');collection.onclick=()=>close('collections');q('.skip').onclick=()=>close('skip')
 d.oncancel=e=>{e.preventDefault();close('skip')}
 d.onclose=()=>{
  clearInterval(renew);stop?.()
  const update=d.querySelector('#pokerAppUpdateButton')
  if(update)document.body.append(update)
  d.remove()
 }
 document.body.append(d);d.showModal();q('main').focus({preventScroll:true})
 stop=audioControl(q('.sound'),d)
 primary.disabled=true
 setTimeout(()=>{started=true;primary.disabled=false},reduced?0:4500)
 return d
}
