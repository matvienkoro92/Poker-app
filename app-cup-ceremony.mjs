// Loaded only for pending ordinary trophies. No player data or award logic here.
const fmt=new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2})
const soundKey='two-aces:cup-sound'
const ns='http://www.w3.org/2000/svg'
const dateOf=item=>item.history.date.slice(0,10).split('-').reverse().join('.')
function wreath(n){
 const leaves=Array.from({length:8},(_,i)=>`<path transform="rotate(${i*10-6} 65 34)" d="M17 33q-8-4-7-13 8 4 7 13m0 0q1-9 9-11-2 8-9 11"/>`).join('')
 return `<div class="wreath"><svg viewBox="0 0 130 90" aria-hidden="true">
 <defs><linearGradient id="leaf" x2="0" y2="1"><stop stop-color="#fbe8ab"/><stop offset="1" stop-color="#ac7737"/></linearGradient></defs>
 <g fill="url(#leaf)" transform="translate(0 82) scale(1 -1)"><g id="branch"><path d="M17 41Q14 -4 64 -11" stroke="#dab575" fill="none" transform="translate(0 7)"/>${leaves}</g><use href="#branch" transform="translate(130 0) scale(-1 1)"/></g></svg>
 <b>${n}</b><span>${n===5?'кубков':'кубка'}</span></div>`
}
function stone(){
 const canvas=document.createElement('canvas')
 canvas.width=360;canvas.height=192
 const c=canvas.getContext('2d')
 let seed=903
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<32;i++){
  let x=rand()*520-80
  c.beginPath();c.moveTo(x,0)
  for(let y=0;y<196;y+=2){
   x+=Math.sin(i+y/22)*2+rand()*5-3
   c.lineTo(x,y)
  }
  c.strokeStyle='rgba(243,221,174,'+rand()*.28+')'
  c.lineWidth=.4+rand()*1.8;c.stroke()
 }
 return 'url('+canvas.toDataURL()+')'
}
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))

// Original score used to render ceremony-fanfare.mp3 offline.
export function fanfare(ctx,output){
 const t=ctx.currentTime+.035
 const echo=ctx.createDelay(),returnGain=ctx.createGain(),bus=ctx.createGain()
 bus.gain.value=.64
 echo.delayTime.value=.193;returnGain.gain.value=.19
 bus.connect(output);bus.connect(echo);echo.connect(returnGain);returnGain.connect(output);returnGain.connect(echo)
 function tone(note,at,len,volume,type='sine',attack=.02,bend=0){
  const osc=ctx.createOscillator(),gain=ctx.createGain(),start=t+at
  osc.type=type
  osc.frequency.setValueAtTime(440*2**((note-69)/12),start)
  if(bend)osc.frequency.exponentialRampToValueAtTime(bend,start+len)
  gain.gain.setValueAtTime(.0001,start)
  gain.gain.exponentialRampToValueAtTime(volume,start+attack)
  gain.gain.exponentialRampToValueAtTime(.0001,start+len)
  osc.connect(gain);gain.connect(bus);osc.start(start);osc.stop(start+len+.02)
 }
 const chords=[[38,50,53,57,62],[34,46,53,58,62],[36,48,55,60,64],[41,48,53,57,65]]
 chords.forEach((notes,k)=>{
  const at=[0,1.08,2.1,3.18][k]
  notes.forEach((n,j)=>tone(n,at, k===3?3.7:2.4,j?.12:.29,'triangle',.24))
  tone(45,at,.8,.42,'sine',.018,32)
  for(let i=0;i<6;i++)tone(notes[1+i%4]+12,at+i*.16,.86,.066,'triangle')
 })
 for(const [n,at] of [[69,.58],[74,.96],[77,1.46],[76,2.05],[79,2.58],[81,3.17]]){
  tone(n,at,1.55,.105,'triangle',.047)
  tone(n+12,at,1.2,.038);tone(n+19,at,.64,.018)
 }
 for(let j=0;j<12;j++)tone([77,81,84,89][j%4]+12,3.18+j*.088,1.4,.032)
}
function audioControl(button,dialog,cup){
 const fallback='./assets/player-hall/ceremony-fanfare.mp3'
 let url=cup&&Object.hasOwn(window.PokerHallTrophies?.assets||{},cup)
  ?'./assets/player-hall/cup-music/'+cup+'.mp3':fallback
 let enabled=true,closed=false,waiting=false,ended=false,attempt=0
 try{enabled=localStorage.getItem(soundKey)!=='off'}catch{}
 const track=new Audio()
 track.preload='none'
 const hint=document.createElement('button')
 hint.type='button'
 hint.textContent='Со звуком ▶'
 hint.hidden=true
 hint.style.cssText='position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;background:#061813ed;border:1px solid #ad8c52;color:#ffe4ae;border-radius:20px;padding:8px 12px;font:600 12px system-ui;z-index:5'
 button.parentElement.style.position='relative'
 button.parentElement.append(hint)
 function label(){
  const playing=enabled&&!waiting&&!ended&&!track.paused
  hint.hidden=!waiting||!enabled||closed
  button.setAttribute('aria-label',playing?'Выключить звук':ended?'Повторить музыку':'Включить звук')
  button.setAttribute('aria-pressed',String(playing))
  button.querySelector('path:last-child').setAttribute('d',playing?'M15 8Q19 12 15 16M18 5Q25 12 18 19':ended?'M19 11A7 7 0 1 1 14 5M14 2V6H18':'M16 9L22 15M22 9L16 15')
 }
 let timer
 function start(){
  if(!enabled||closed||!dialog.open)return
  const token=++attempt
  const blocked=()=>{
   if(token!==attempt||closed||!enabled)return
   waiting=true;label()
  }
  clearTimeout(timer)
  timer=setTimeout(blocked,900)
  try{
   if(!track.src||track.error)track.src=url
   if(ended)track.currentTime=0
   ended=false
   track.play()?.catch(blocked)
  }catch{blocked()}
 }
 track.onerror=()=>{
  if(!closed&&enabled&&url!==fallback){url=fallback;start()}
 }
 track.onplaying=()=>{clearTimeout(timer);waiting=false;label()}
 track.onended=()=>{ended=true;waiting=false;label()}
 track.onpause=()=>{if(!closed&&enabled&&!track.ended){waiting=true;label()}}
 hint.onclick=start
 const unlock=e=>{
  if(waiting&&e.target!==hint&&!button.contains(e.target))start()
 }
 button.onclick=()=>{
  enabled=!enabled||waiting||ended||track.paused
  try{localStorage.setItem(soundKey,enabled?'on':'off')}catch{}
  if(enabled)start()
  else{attempt++;track.pause();label()}
 }
 const root=button.getRootNode()
 for(const type of ['click','keydown'])root.addEventListener(type,unlock,true)
 label();start()
 function stop(){
  if(closed)return
  closed=true;attempt++;clearTimeout(timer);hint.hidden=true
  track.pause()
  for(const type of ['click','keydown'])root.removeEventListener(type,unlock,true)
  hint.remove()
  dialog.removeEventListener('close',stop)
 }
 dialog.addEventListener('close',stop,{once:true})
 return stop
}
function hall(){
 const arch='M25 645V278Q25 122 210 42Q395 122 395 278V645'
 const ribs=Array.from({length:11},(_,i)=>`<use href="#arc" transform="translate(${i*5.25} ${i*11}) scale(${1-i*.025} 1)" stroke="${i%5?'#b98b43':'url(#brass)'}" stroke-width="${i%5?.7:3}" opacity="${i%5?.33:.95}"/>`).join('')
 const pillars=Array.from({length:8},(_,i)=>`<path d="M${3+i*6} 305v325" stroke="url(#edge)" stroke-width="${i%3?1:3}"/>`).join('')
 return `<svg class="hall" viewBox="0 0 420 710" preserveAspectRatio="none" xmlns="${ns}" aria-hidden="true">
 <defs>
 <linearGradient id="brass"><stop stop-color="#533217"/><stop offset=".18" stop-color="#fac674"/><stop offset=".4" stop-color="#8d632f"/><stop offset=".51" stop-color="#ffebb0"/><stop offset=".78" stop-color="#956029"/><stop offset="1" stop-color="#ffe2a1"/></linearGradient>
 <linearGradient id="edge" x2="0" y2="1"><stop stop-color="#ad8042"/><stop offset=".28" stop-color="#ffe0a2"/><stop offset=".78" stop-color="#795225"/><stop offset="1" stop-color="#2e2418"/></linearGradient>
 <path id="arc" d="${arch}"/>
 <g id="pillar"><rect width="47" y="302" height="321" fill="#021510"/>${pillars}
 <path d="M0 302H51L43 318H0M0 312H45M0 567H47L52 592H0M0 579H49" fill="#0b1814" stroke="url(#brass)" stroke-width="2"/>
 <path d="M23 334l7 32-7 32-7-32zM23 398v134" fill="none" stroke="#ad8647"/></g>
 </defs><g fill="none">${ribs}
 <path d="M0 225Q8 107 162 25L210 0L258 25Q412 107 420 225M0 167L63 76L152 16M420 167L357 76L268 16" stroke="url(#brass)" stroke-width="1.2"/>
 <path d="M210 20l10 23-10 21-10-21z" fill="url(#brass)"/>
 </g><use href="#pillar"/><use href="#pillar" transform="translate(420) scale(-1 1)"/>
 </svg>`
}
function pedestal(count,index){
 // The latest win is always central, earlier wins alternate left/right.
 const layout=[[],[[50,68,17]],[[29,44,16],[71,44,16]],[[50,41,20],[19,31,11],[81,31,11]],
 [[37,30,20],[63,30,20],[13,24,10],[87,24,10]],
 [[50,30,27],[29,24,18],[71,24,18],[10,20,10],[90,20,10]]][count]
 const [x,w,h]=layout[index]
 return `<div class="plinth" style="--x:${x}%;--w:${w}%;--h:${h}%;--i:${index};z-index:${7-index}"><div class="marble"></div><div class="cup"><img><i></i></div></div>`
}
const css=`
*{box-sizing:border-box}
main{position:relative;isolation:isolate;overflow:hidden;height:100vh;height:100dvh;min-height:480px;background:radial-gradient(ellipse at 50% 42%,#125745,#052820 43%,#010c0a 78%);color:#fff3d3;font:15px/1.26 system-ui;text-align:center;display:flex;flex-direction:column;align-items:center;padding:max(10px,env(safe-area-inset-top),var(--tg-content-safe-area-inset-top,0px),var(--app-top-from-tg,0px)) 0 max(16px,env(safe-area-inset-bottom),var(--tg-content-safe-area-inset-bottom,0px))}
.hall,.floor,.light,.dust,.veil{position:absolute;pointer-events:none}
.hall{width:min(122%,720px);height:93%;top:8%;z-index:-5;opacity:.82;mask-image:linear-gradient(#0003,#0005 16%,#000 37%)}
.floor{inset:67% 0 0;background:linear-gradient(transparent,#010c09 72%),radial-gradient(ellipse at 50% 25%,#edcb7952,transparent 58%),repeating-conic-gradient(from 89deg at 50% 0,#e5b77244 0deg,transparent .4deg 16deg),#05231c;mask-image:linear-gradient(transparent,#000 22%);z-index:-3}
.light{top:-3%;width:61%;height:78%;left:-1%;background:linear-gradient(110deg,#ffedb950,#ffeab318 55%,transparent 86%);clip-path:polygon(5% 0,10% 0,100% 100%,26% 100%);mask-image:linear-gradient(transparent,#000 26%,#000 78%,transparent);z-index:-4;animation:light 1.65s .35s both}
.light.right{transform:scaleX(-1);left:auto;right:-1%;animation-delay:.63s}
.veil{inset:0;background:#010605;animation:light 1.25s reverse both;z-index:10}
header{width:min(92%,520px);display:flex;align-items:center;justify-content:space-between}
button{color:inherit;cursor:pointer;background:none;border:0;font:600 14px system-ui;min-height:44px;padding:0 10px;touch-action:manipulation}
button:active{transform:scale(.97)}
.sound{border-radius:50%;width:44px;border:1px solid #e6bf7860;background:#00140d99;display:grid;place-items:center}
.brand{font:600 12px Georgia;letter-spacing:3.3px;color:#ffdb93;position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap}
.skip{color:#f5e5c4;background:#03130fb3;border-radius:22px;font-size:13px}
.title{z-index:1;max-width:min(96%,600px);margin-top:clamp(8px,4vh,58px);text-shadow:0 2px 6px #000,0 0 14px #000;animation:rise .75s .64s both}
h1,h2,p{margin:0}
h1{font:normal clamp(27px,min(7.9vw,5dvh),48px)/1.12 Georgia,serif;color:#ffdf99;letter-spacing:-.7px}
h2{font-size:clamp(15px,2.4dvh,23px);line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;margin:8px auto 0;max-width:90%}
.nick{font-weight:550;font-size:clamp(15px,2.15dvh,21px);margin:8px auto 0;overflow-wrap:anywhere;max-width:90%;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ornament{display:flex;align-items:center;justify-content:center;gap:10px;color:#ffe4a3;margin:0 auto 6px;font-size:19px}
.ornament:before,.ornament:after{content:'';height:1px;width:68px;background:linear-gradient(90deg,transparent,#e0ae58)}
.ornament:after{transform:scaleX(-1)}
.stage{width:min(96%,590px);position:relative;flex:1;min-height:0;margin:0 auto 1.4vh}
.stage:before{content:'';position:absolute;inset:0 -4% -4%;background:radial-gradient(ellipse at 50% 65%,#f6c46644,transparent 63%);animation:light 1.8s .8s both}
.plinth{position:absolute;bottom:2%;left:var(--x);width:var(--w);height:100%;transform:translateX(-50%)}
.marble,.marble:before,.marble:after{position:absolute;border-radius:50% / 15%}
.marble{bottom:0;height:var(--h);width:101%;background:linear-gradient(95deg,#060908,#fff2 17%,#05070666 38%,#fff1 77%,#020504),var(--stone) center/cover,#101412;border-bottom:3px solid #c99747;box-shadow:0 6px 12px #0009,inset 0 -4px #0e100e,inset 0 -5px #92632f;animation:rise .9s .6s both}
.marble:before,.marble:after{content:'';width:100%;left:0;height:29%;border-radius:50%;top:0;background:linear-gradient(100deg,#754515,#fff4bf 25%,#bd8b36 41%,#ffe4a2 68%,#70451f 90%,#ffda82);box-shadow:0 2px 0 #976327,0 4px 0 #130c06,0 5px 0 #efc370}
.marble:after{background:radial-gradient(ellipse,#151714 15%,#665338 79%,#fdd677);inset:1% 2% auto;width:96%;height:24%;box-shadow:none}
.cup{position:absolute;bottom:calc(var(--h)*.86);width:100%;height:calc(96% - var(--h)*.86);filter:drop-shadow(0 5px 4px #000a) drop-shadow(0 0 10px #ffcf7838);animation:rise 1.34s cubic-bezier(.15,.78,.28,1) calc(1.05s + var(--i)*.16s) both}
.cup img,.cup i{width:100%;height:100%;object-fit:contain;object-position:center bottom;display:block}
.cup i{position:absolute;inset:0;background:linear-gradient(110deg,transparent 41%,#ffefbb55 47%,#fffde5e0 50%,transparent 55%) 125% 0/400% 100%;mask:var(--art) center bottom/contain no-repeat;animation:glint 1.4s calc(2.15s + var(--i)*.12s) both}
.dust{inset:0;z-index:-1;overflow:hidden}
.dust i{position:absolute;border-radius:50%;width:3px;height:3px;background:#ffe0a1;box-shadow:0 0 6px #ffb539;animation:dust 5s infinite linear}
.wreath{position:absolute;left:50%;top:clamp(7px,calc((70% - min(31vw,180px) - 12dvh)*.57),28%);margin-left:calc(min(36vw,17dvh)*-.5);width:min(36vw,17dvh);aspect-ratio:13/9;display:grid;align-content:center;color:#ffdf92;text-shadow:0 2px 6px #000;animation:rise .75s 1.15s both}
.wreath svg{overflow:visible;position:absolute;inset:0;width:100%}
.wreath b{font:normal min(10vw,5dvh)/1 Georgia}
.wreath span{font-size:min(3vw,1.35dvh);letter-spacing:1px;text-transform:uppercase}
.sound:focus-visible{outline:2px solid #ffdc92}
.result{animation:rise .7s 2.45s both;text-shadow:0 2px 6px #000}
.caption{font:600 12px system-ui;color:#ebd3a8;letter-spacing:1.4px;text-transform:uppercase}
.amount{font:normal clamp(31px,min(10vw,6dvh),55px)/1.2 Georgia;margin:4px auto;color:#ffdf91;font-variant-numeric:tabular-nums}
.info{font-size:14px;color:#f6e9cd}
.done{border-radius:100px;margin-top:clamp(12px,3.8vh,42px);width:min(82%,356px);height:clamp(46px,6.7vh,60px);background:linear-gradient(#fff0ba,#e4b25c);border:1px solid #ffd879;color:#241705;font-size:17px;box-shadow:0 0 25px #e4ab4225,inset 0 2px #fff3cc;animation:rise .55s 3.95s both}
.done:disabled{pointer-events:none}
main>.skip{flex:none;width:min(82%,356px);height:clamp(46px,6.7vh,60px);margin-top:clamp(6px,1vh,12px);border-radius:100px;border:1px solid #b69156;background:linear-gradient(#102c24,#051510);color:#ffe5af;font-size:17px;box-shadow:inset 0 1px #ffffff12,0 4px 12px #0004}
main>.skip:disabled{opacity:.55}
main>.done{flex:none;margin-top:clamp(10px,2vh,22px)}
.exit{animation:leave .34s both}
@keyframes rise{from{opacity:0;transform:translateY(17px) scale(.91)}}
@keyframes light{from{opacity:0}to{opacity:1}}
@keyframes glint{from{background-position:120% 0}to{background-position:-20% 0}}
@keyframes dust{from{opacity:0;transform:translateY(60px)}40%{opacity:.9}to{opacity:0;transform:translate(18px,-150px)}}
@keyframes leave{to{opacity:0;transform:translateY(-8px)}}
@media(max-height:650px){.title{margin-top:6px}.ornament{font-size:14px;margin-bottom:3px}.nick,h2{margin-top:5px}.done{margin-top:12px}.stage{margin-bottom:4px}}
@media(max-width:355px){.brand{letter-spacing:1.6px;font-size:10px}.skip{font-size:12px;padding:0 5px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.veil,.cup i,.dust{display:none}}
`
export async function prepare({kind,items},index,total){
 const history=kind==='history',n=items.length,h=items[0].history
 const sum=items.reduce((a,x)=>a+Math.round(x.history.results[0].reward*100),0)/100
 let d=document.createElement('dialog')
 d.className='aces-entry-cups'
 d.style.cssText='padding:0;border:none;width:100%;max-width:none;height:100%;height:100dvh;max-height:none;background:#010605;color:#fff4d9;margin:auto;overscroll-behavior:contain'
 const title=history?'Последние 5 кубков':'Победа · 1 место'
 d.setAttribute('aria-label',title)
 const host=document.createElement('div')
 host.dataset.cupScene='';d.append(host)
 // app-push moves its update button into the topmost dialog. Keep it
 // available after dismissal without covering the sound control.
 const scope=document.createElement('style')
 scope.textContent='.aces-entry-cups[open] > #pokerAppUpdateButton{display:none!important}'
 d.append(scope)
 const root=host.attachShadow({mode:'open'})
 root.innerHTML=`<style>${css}</style><main>
 ${hall()}<div class="floor"></div><div class="light"></div><div class="light right"></div><div class="dust"></div><div class="veil"></div>
 <header><button class="sound"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 9H7L12 5V19L7 15H3Z"/><path/></svg></button><span class="brand">TWO ACES</span></header>
 <div class="title"><div class="ornament">♠</div><h1>${title}</h1>${history?'':'<h2></h2>'}<p class="nick"></p></div>
 <div class="stage">${n>=4?wreath(n):''}${items.map((_,i)=>pedestal(n,i)).join('')}</div>
 <div class="result"><p class="caption">${history?'Сумма выигрышей':'Выигрыш'}</p><p class="amount">0 ₽</p><p class="info"></p></div>
 <button class="done" disabled>${history?'Смотреть по одному':index<total?'Следующий кубок':'Готово'}</button>
 <button class="skip">Пропустить</button></main>`
 const q=s=>root.querySelector(s)
 if(!history)q('h2').textContent=h.tournament
 q('.nick').textContent=h.results[0].nick
 q('.stage').style.setProperty('--stone',stone())
 const first=dateOf(items[n-1]),last=dateOf(items[0])
 q('.info').textContent=n>=4?(first===last?last:first+' — '+last):history?n+' '+(n===1?'кубок':n===5?'кубков':'кубка')+' в подборке':
 h.date.slice(0,10).split('-').reverse().join('.')+(total>1?'   ·   '+index+' из '+total:'')
 const dust=q('.dust')
 for(let i=0;i<42;i++){
  const p=document.createElement('i')
  p.style.cssText='left:'+Math.random()*100+'%;top:'+(18+Math.random()*70)+'%;animation-delay:-'+Math.random()*5+'s'
  dust.append(p)
 }
 await Promise.all(Array.from(root.querySelectorAll('img'),async(img,i)=>{
  const item=items[i]
  img.alt='Кубок · '+item.history.tournament
  img.src=window.PokerHallTrophies.forItem(item)
  await img.decode()
  img.parentElement.style.setProperty('--art','url("'+img.src+'")')
 }))
 return function show(previous){
  if(previous){
   d=previous
   d.setAttribute('aria-label',title)
   q('.veil').remove()
   d.querySelector('[data-cup-scene]').replaceWith(host)
  }else{
   document.body.append(d);d.showModal()
   d.addEventListener('close',()=>{
    const update=d.querySelector('#pokerAppUpdateButton')
    if(update)document.body.append(update)
    d.remove()
   },{once:true})
  }
  q('main').tabIndex=-1;q('main').style.outline='none';q('main').focus({preventScroll:true})
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const art=window.PokerHallTrophies.forItem(items[0]).split('?')[0]
  const cup=Object.keys(window.PokerHallTrophies.assets||{}).find(key=>window.PokerHallTrophies.assets[key]===art)
  const stop=audioControl(q('.sound'),d,cup)
  const amount=q('.amount'),done=q('.done'),start=performance.now()
  let closing=false,frame,reported=false
  function reportVisible(){
   if(reported||!d.open||!host.isConnected||document.hidden||!d.getClientRects().length)return
   reported=true
   d.dispatchEvent(new Event('cup-visible'))
  }
  function animate(now){
   const elapsed=reduced?4500:now-start
   // The veil has lifted and the trophy has risen. Allow a painted frame first.
   if(!reported&&elapsed>=2400)requestAnimationFrame(reportVisible)
   if(elapsed>=2520){
    const t=Math.min(1,(elapsed-2520)/1810)
    amount.textContent=fmt.format(t===1?sum:Math.floor(sum*(1-(1-t)**3)))+' ₽'
   }
   if(elapsed<4500)frame=requestAnimationFrame(animate)
   else done.disabled=false
  }
  animate(start)
  async function finish(action){
   if(closing)return
   reportVisible() // Explicit Skip also acknowledges this cup only.
   closing=true;stop();cancelAnimationFrame(frame)
   if(index<total){
    done.disabled=true
    done.textContent='Загружаем кубок…'
    q('.skip').disabled=true
    q('.sound').disabled=true
    d.dispatchEvent(new Event('cup-next'))
    return
   }
   q('main').classList.add('exit')
   if(!reduced)await pause(340)
   if(d.open)d.close(action)
  }
  q('.skip').onclick=()=>finish('skip')
  done.onclick=()=>finish('done')
  d.oncancel=e=>{e.preventDefault();finish('skip')}
  return d
 }
}

export {audioControl,css,hall,stone,pause}
