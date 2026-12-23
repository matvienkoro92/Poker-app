import {boardSeries} from '../shared/prize-series.mjs';
import {createNardsBoardEffects} from './nards-board-effects.mjs';
import {showNardsJackpot,announceNardsJackpot,verifiedNardsJackpot} from './jackpot-dialog.mjs';
import {nardsShowPoints} from './catalog.mjs';
import {gameFetch} from '../shared/game-request-diagnostics.mjs';
import {recoverGameCreate} from '../shared/game-create-recovery.mjs';
import {playVictoryConfetti} from '../shared/victory-confetti.mjs';
import {createNardsFlair} from './nards-flair.mjs';
import {mountResultProgress} from '../shared/result-progress.mjs';
import {gameExperiencePreview,paintGameExperience} from '../shared/game-experience.mjs';
import {mountRematchPrompt} from '../shared/rematch-prompt.mjs';
import {mountGameViewers} from '../shared/game-viewers.mjs';
import {mountGameRatingExplanation} from '../shared/game-rating-explanation.mjs';
import {gameSpinRewardText,paintGameSpinReward} from '../shared/game-spin-reward.mjs';
import {paintChessSquares,retainChessSelection} from './chess-input.mjs';
import {prepareGameJoin,retryGameAdmission,recoverGameJoin} from '../shared/game-admission.mjs';
import {createClockSync} from './clock-sync.mjs';
const clockSync=createClockSync();
import {mountGameBackground} from './backgrounds.mjs';
import {loadNearbyCardImages} from '../shared/card-images.mjs';
import {mountMemeAnimation} from './meme-animation.mjs';
import {mountGameChat} from '../shared/game-chat.mjs';
import {gameEntryRead} from '../shared/game-entry-read.mjs';
import {createReactionSquarePicker} from './reaction-square-picker.mjs';
import {mountGameReactions} from '../shared/game-reactions.mjs';
import {createAutoRollController} from './auto-roll.mjs';
import {paintRivalries} from '../shared/rivalries-view.mjs';
import {paintRemainingDice} from './remaining-dice.mjs';
import {mountSoundSettings} from '../shared/sound-settings.mjs';
import {mountTurnStartSound} from '../shared/turn-start-sound.mjs';
import {createCheckerMoveSound,createDiceRollSound} from './move-sound.mjs';
import {paintEditorBoard} from './editor-preview.mjs';
import {mountConnectionNotice} from '../shared/connection-notice.mjs';
import {mountGameResume} from '../shared/game-resume.mjs';
import {mountTurnWarning} from '../shared/turn-warning.mjs';
import turnLimitSeconds from '../../lib/nards-turn-clock.js';
import {ensureGameVersion,gameWorkerURL} from '../shared/game-version.mjs';
import {createPointBlade,createSurfaceHalf,paintStorage,layoutNardsHomes,decorateCenterSpine,NARDS_RAILS,nardsRail,paintNardsRails} from './nards-carving.mjs';
import {mountReplayOffers} from './replay-offers.mjs';
import {showInsufficientChips} from '../shared/insufficient-chips.mjs';
import {mountBoardLobby} from './lobby.mjs';
import {ensureGameParticipation} from '../shared/game-participation.mjs';
import {canUndoBackgammon,backgammonDestinations,backgammonRollHistory,backgammonPipTotals,unsportingActions,checkerCount} from './backgammon.mjs';
import {createDiceView,isOpeningThrow} from './dice-view.mjs';
import TC from '../../lib/chess-time-controls.js';
import {Chess} from 'chess.js';
import {premoveTargets} from './chess-premove.mjs';
let premove=null;
import {action,createGame,legalMoves,expireTurn} from './engine.mjs';
import {claimable,canClaimMove,chessPGN} from './chess.mjs';
import {createMatch,recordWin,nextMatch} from '../billiards/match.mjs';
import {pieceSVG,pieceNames} from './pieces.mjs';
import {BOARDS,PIECES,CHECKERS,NARDS_BOARDS,NARDS_INTERIORS,NARDS_DICE,NARDS_HOMES} from './catalog.mjs';
const $=id=>document.getElementById(id),labels={chess:'Шахматы',short:'Короткие нарды',long:'Длинные нарды'};
const ratingNote=$('ranking').querySelector('p');ratingNote.textContent='Отдельные рейтинги бесплатных партий и игр на фишки. Р — баллы рейтинга: учитываются победы, ничьи и количество партий.';mountGameRatingExplanation(ratingNote);
const initialParams=new URLSearchParams(location.search),defaultKind=initialParams.get('family')==='nards'?'long':'chess';let kind=initialParams.get('game')||defaultKind;if(!labels[kind])kind=defaultKind;
let heroNick='Вы';
let mode=null,state=null,series=createMatch(),player=0,profiles=['Вы','Соперник'],roomId='',revision=-1,ready=false,spectator=false,selected=null,flipped=false,busy=false,generation=0,pollTimer=0,clockTimer=0,deadline=null,clockOffset=0,bot=null,botJob=0,botPending=false,botTimer=0,checkpoint=null,rankKind=kind,rankMode='free',rankGeneration=0,offerShown='',lastAnimationKey='',errorCount=0,onlineTurnSeconds=60;
let resultSummaryKey='',pollInFlight=null;
if(initialParams.has('tournament'))document.documentElement.classList.add('board-tournament-embed');
let tournamentRoom=null,incomingResignation=null;
function tournamentBlocked(){return !!tournamentRoom&&(tournamentRoom.cancelled||tournamentRoom.startsAt==null||!tournamentRoom.active||tournamentRoom.startsAt>Date.now()+clockOffset);}

const resultProgress=mountResultProgress($('resultSummary'),request);
const viewers=mountGameViewers({anchor:$('game').querySelector('.game-toolbar'),request,context:()=>({spectator})});
let optimisticRevision=null,pendingChessMove=false,replayUI=null,boardAnimationEpoch=0,animatedPiece=null;
let rematchReady=[false,false];
let wager=null,chosenStake=0,leaving=false,challengeNotice='';
const CREATE_KEY='board-games-wager-create',CHALLENGE_CREATE_KEY=CREATE_KEY+'-challenge';
function pendingCreate(){try{return sessionStorage.getItem(CREATE_KEY)||'';}catch{return '';}}
function createRequest(){let id=pendingCreate();if(!id){id=crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint8Array(20)),b=>b.toString(16).padStart(2,'0')).join('');sessionStorage.setItem(CREATE_KEY,id);}return id;}
function clearCreateRequest(){try{sessionStorage.removeItem(CREATE_KEY);sessionStorage.removeItem(CHALLENGE_CREATE_KEY);}catch{}paintPendingCreate();}
const pendingPanel=document.createElement('section');pendingPanel.className='pending-game-create';pendingPanel.hidden=true;const pendingTitle=document.createElement('strong');pendingTitle.textContent='Проверка создания игры';pendingPanel.append(pendingTitle);$('lobby').append(pendingPanel);
const pendingButton=document.createElement('button');pendingButton.id='cancelPendingWager';pendingButton.textContent='Отменить незавершённое создание';pendingPanel.append(pendingButton);
function paintPendingCreate(){pendingPanel.hidden=!pendingCreate();pendingButton.hidden=!pendingCreate();const recovery=document.getElementById('recoverPendingWager');if(recovery)recovery.hidden=!pendingCreate();}
pendingButton.onclick=async()=>{pendingButton.disabled=true;try{await request({action:'cancel',requestId:pendingCreate()});clearCreateRequest();error('Создание отменено. Зарезервированные фишки возвращены.');}catch(e){error(e.message);}finally{pendingButton.disabled=false;}};
const recoverButton=document.createElement('button');recoverButton.id='recoverPendingWager';recoverButton.textContent='Восстановить созданную игру';pendingButton.before(recoverButton);
async function recoverPendingCreate(challengeOverride=false,expectedKind=kind){if(!pendingCreate())return false;recoverButton.disabled=true;try{const d=await recoverGameCreate(request,pendingCreate());if(d.pending){error('Комната ещё создаётся. Дождитесь завершения и нажмите «Восстановить» — повторное списание не требуется.');return false;}if(d.cancelled){clearCreateRequest();error('Создание отменено. Ставка возвращена.');return true;}if(expectedKind&&d.state?.discipline!==expectedKind){error('Найдена незавершённая игра «'+(labels[d.state?.discipline]||'другая игра')+'». Вызов не отправлен. Можно отдельно восстановить её кнопкой ниже.');return true;}const challenge=!!expectedKind&&(challengeOverride===true||sessionStorage.getItem(CHALLENGE_CREATE_KEY)===pendingCreate()),gen=generation;mode='online';adopt(d);if(challenge&&!d.ready)await sendRoomChallenge(gen);if(gen===generation)schedulePoll(0);return true;}catch(e){error(e.message);return true;}finally{recoverButton.disabled=false;paintPendingCreate();}}
recoverButton.onclick=()=>recoverPendingCreate(false,null);
const waitingWager=document.createElement('p');waitingWager.className='board-wager-notice';waitingWager.setAttribute('role','status');$('waitingNote').after(waitingWager);
const settlementPanel=document.createElement('section');settlementPanel.id='boardSettlement';settlementPanel.hidden=true;$('matchup').before(settlementPanel);
const gameWager=document.createElement('p');gameWager.id='gameWagerNotice';gameWager.className='board-wager-notice';gameWager.setAttribute('role','status');$('game').querySelector('.game-toolbar').after(gameWager);
function paintWager(){let text=!wager?'':wager.status==='paid'?'Матч завершён. Победителю выплачено '+wager.payout.toLocaleString('ru-RU')+' фишек; комиссия '+wager.fee.toLocaleString('ru-RU')+' фишек.':wager.status==='refunded'?'Ставки возвращены на баланс Poker21 без комиссии.':'Ставка каждого: '+wager.stake.toLocaleString('ru-RU')+' фишек'+(['short','long'].includes(kind)?' · резерв каждого '+(wager.reservedStake??wager.stake)+' · марс ×'+(wager.marsMultiplier??1)+' · кокс ×'+(wager.koksMultiplier??1):'')+' · банк '+wager.bank.toLocaleString('ru-RU')+' · комиссия '+(wager?.feePercent??5)+'% · победителю '+wager.payout.toLocaleString('ru-RU')+' фишек.';const spinReward=gameSpinRewardText(wager);if(spinReward&&!['paid','refunded'].includes(wager?.status))text+=' '+spinReward;const nards=['short','long'].includes(kind),anchor=$('game').querySelector(nards?'.turn-line':'.game-toolbar');const settled=!!wager&&['paid','refunded'].includes(wager.status);settlementPanel.hidden=!settled;if(settled){if(gameWager.parentElement!==settlementPanel)settlementPanel.append(gameWager);if(replayUI?.element&&replayUI.element.parentElement!==settlementPanel)settlementPanel.append(replayUI.element);}else{if(gameWager.previousElementSibling!==anchor)anchor.after(gameWager);if(replayUI?.element&&replayUI.element.previousElementSibling!==gameWager)gameWager.after(replayUI.element);}for(const el of [waitingWager,gameWager]){el.hidden=!wager;if(el===gameWager&&wager?.status==='paid'){const key=wager.payout+':'+wager.fee;if(el.dataset.summaryKey!==key||!el.querySelector('.settlement-result')){el.innerHTML='<div class="settlement-result"><span class="settlement-result__icon" aria-hidden="true">✓</span><div><small>МАТЧ ЗАВЕРШЁН</small><h2>Выплата победителю</h2></div></div><div class="settlement-payout"><strong>'+Number(wager.payout).toLocaleString('ru-RU')+'</strong><span>фишек</span></div><p class="settlement-fee">Комиссия · '+Number(wager.fee).toLocaleString('ru-RU')+' фишек</p>';el.dataset.summaryKey=key;}el.classList.remove('board-wager-notice--compact');}else if(el===gameWager&&nards&&wager&&!['paid','refunded'].includes(wager.status)){const number=n=>Number(n).toLocaleString('ru-RU'),lines=['Ставка '+number(wager.stake)+' · резерв '+number(wager.reservedStake??wager.stake)+' · марс ×'+number(wager.marsMultiplier??1)+' · кокс ×'+number(wager.koksMultiplier??1),'Банк '+number(wager.bank)+' · комиссия '+number(wager.feePercent??5)+'% · победителю '+number(wager.payout)];if(spinReward)lines.push(spinReward);if(el.textContent!==lines.join(''))el.replaceChildren(...lines.map(text=>{const row=document.createElement('span');row.textContent=text;return row;}));el.classList.add('board-wager-notice--compact');}else{if(el.textContent!==text)el.textContent=text;el.classList.remove('board-wager-notice--compact');}const status=wager?.status||'';if(el.dataset.status!==status)el.dataset.status=status;}replayUI?.render();}
paintPendingCreate();paintWager();
const connectionNotice=mountConnectionNotice($('gameControls'));
const clockWarning=mountTurnWarning($('clock'));
const checkerMoveSound=createCheckerMoveSound();
const diceRollSound=createDiceRollSound();
const turnStartSound=mountTurnStartSound();
const brightnessInput=$('nardsBrightness');
const pointBrightnessInput=$('nardsPointBrightness');
const brightnessButton=$('nardsBrightnessButton');
const brightnessControl=$('nardsBrightnessControl');
function toggleNardsBrightness(open){
 brightnessControl.hidden=!open;
 brightnessButton.setAttribute('aria-expanded',String(open));
}
brightnessButton.addEventListener('click',()=>{
 toggleNardsBrightness(brightnessControl.hidden);
 if(!brightnessControl.hidden)brightnessInput.focus({preventScroll:true});
});
document.addEventListener('pointerdown',event=>{
 if(!brightnessControl.hidden&&!brightnessControl.contains(event.target)&&!brightnessButton.contains(event.target))toggleNardsBrightness(false);
});
brightnessControl.addEventListener('keydown',event=>{
 if(event.key!=='Escape')return;
 event.stopPropagation();
 toggleNardsBrightness(false);
 brightnessButton.focus();
});
for(const [input,output,key,property] of [
 [brightnessInput,$('nardsBrightnessValue'),'p21-nards-background-brightness','--nards-field-brightness'],
 [pointBrightnessInput,$('nardsPointBrightnessValue'),'p21-nards-point-brightness','--nards-point-opacity']
]){
 try{
  const saved=localStorage.getItem(key);
  if(saved!==null&&Number(saved)>=Number(input.min)&&Number(saved)<=Number(input.max))input.value=saved;
 }catch{}
 const paint=()=>{
  const percent=input.valueAsNumber;
  $('nardsBoard').style.setProperty(property,String(percent/100));
  output.value=percent+'%';
 };
 input.addEventListener('input',()=>{
  paint();
  try{localStorage.setItem(key,input.value);}catch{}
 });
 paint();
}
let autoRollEnabled=true;try{autoRollEnabled=localStorage.getItem('p21-nards-auto-roll')!=='0';}catch{}
const reserveAutoRollDelay=5000;
const autoRollController=createAutoRollController(()=>send({type:'roll'}));
function paintAutoRoll(){const button=$('autoRoll');button.setAttribute('aria-pressed',String(autoRollEnabled));button.title=button.ariaLabel='Авто-бросок '+(autoRollEnabled?'включён':'выключен');}
$('autoRoll').onclick=()=>{autoRollEnabled=!autoRollEnabled;try{localStorage.setItem('p21-nards-auto-roll',autoRollEnabled?'1':'0');}catch{}autoRollController.reset();paintAutoRoll();renderControls();};paintAutoRoll();
mountSoundSettings([document.querySelector('#game .game-toolbar'),document.querySelector('#lobby>header')]);
const reactionSquarePicker=createReactionSquarePicker({board:()=>$('chessBoard'),key:()=>[roomId,mode,kind,state?.ply,state?.winner].join(':')});
const gameBackgroundButton=mountGameBackground();
const memeAnimator=mountMemeAnimation($('chessBoard'));
const gameChat=mountGameChat({container:$('boardActionIcons'),request});
const gameReactions=mountGameReactions({container:$('boardActionIcons'),request,anchor:()=>kind==='chess'?$('chessBoard'):$('nardsBoard'),chooseTarget:()=>kind==='chess'?reactionSquarePicker.pick():Promise.resolve({}),projectTarget:event=>{if(kind!=='chess'||!/^[a-h][1-8]$/.test(event?.square||''))return null;const cell=$('chessBoard').querySelector('[data-square="'+event.square+'"]');if(!cell)return null;const r=cell.getBoundingClientRect();return {cell:true,x:r.x+r.width/2,y:r.y+r.height/2,width:r.width,height:r.height};},context:()=>({active:!!mode&&!!state&&state.winner===null&&['chess','short','long'].includes(kind),online:mode==='online',spectator,roomId,player,playerNames:mode==='online'?profiles:mode==='training'?[heroNick,heroNick]:player===0?[heroNick,'Компьютер']:['Компьютер',heroNick]})});
const reactionButton=$('boardActionIcons').querySelector('[data-game-reactions]');reactionButton.innerHTML='<span aria-hidden="true">🎃</span><small>Реакции</small>';reactionButton.setAttribute('aria-label','Реакции');$('autoRoll').before(reactionButton);
const actionIcon=paths=>'<svg class="board-action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths+'</svg>';
brightnessButton.insertAdjacentHTML('afterbegin',actionIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>'));
reactionButton.innerHTML='<span class="reaction-pumpkin" aria-hidden="true">🎃</span><small>Реакции</small>';
$('autoRoll').innerHTML=actionIcon('<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 10h.01M14 14h.01M14 10h.01M10 14h.01M3 10a9 9 0 0 1 15-5M18 2v3h-3M21 14a9 9 0 0 1-15 5M6 22v-3h3"/>')+'<small>Авто</small>';
$('undoStep').innerHTML=actionIcon('<path d="m9 4-5 5 5 5M4 9h10a6 6 0 0 1 0 12h-3"/>')+'<small>Назад</small>';

const nardsStorage=p=>$(p===0?(flipped?'nardsStoreLeft':'nardsStoreRight'):(flipped?'nardsStoreRight':'nardsStoreLeft'));
const nardsEffects=createNardsBoardEffects($('boardArea'),$('nardsBoard'),nardsStorage);
const nardsFlair=createNardsFlair($('boardArea'),$('nardsBoard'),nardsStorage,()=>{if(state&&state.winner!==null){$('result').hidden=false;showResultSummary(true);}});
const boardDice=createDiceView($('boardArea'),()=>{if(!state||!mode)return;renderBoard();renderControls();renderClock();scheduleBot();},()=>diceRollSound.play());
boardDice.element.onclick=()=>{if(!$('roll').hidden&&!$('roll').disabled)$('roll').click();};

let heroLevel=1;
let timeControl=null,clockRemaining=null;
for(const c of TC.controls){const o=document.createElement('option');o.value=c.id;o.textContent=c.label;o.selected=c.id==='rapid-10';$('chessTime').append(o);}
let equipment={board:'walnut',pieces:'classic',nardsBoard:'classic',nardsInterior:'manki-villa',nardsDice:'classic',nardsDiceSize:'standard',checkers:'classic'},personalEquipment={...equipment},roomEquipment=null,roomEquipmentKey='',draftEquipment={...equipment};
let source=window;try{if(parent!==window&&parent.location.origin===location.origin)source=parent;}catch{}
async function request(body,signal){body=viewers.requestBody(body);if(['create','join','matchmake','rematch','replay-offer','replay-answer'].includes(body.action)&&!await ensureGameVersion({roomId:body.roomId}))throw Error('Обновляем игру. Повторите вход после обновления.');const auth=source.pokerApiAuthJsonBody?.({})||{},base=source.getApiBase?.()||location.origin,sent=Date.now();const response=await gameFetch(base+'/api/board-games',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',cache:'no-store',body:JSON.stringify({...auth,...body}),signal:signal||AbortSignal.timeout(['create','join','matchmake','recover-create','challenge','rematch','replay-answer'].includes(body.action)?30000:10000)},'board-games:'+body.action),data=await response.json(),received=Date.now();if(signal?.aborted)throw Error('Запрос отменён');if(!response.ok||!data.ok){const error=Error(data.error||'Не удалось связаться с сервером');error.status=response.status;error.code=data.code;error.conflict=data.conflict;throw error;}if(data.ready&&!ready&&!await ensureGameVersion({roomId:data.roomId,watch:data.spectator===true}))throw Error('Обновляем игру.');const offset=clockSync.update(data,sent,received);if(offset!==null)clockOffset=offset;return data;}
function setText(id,text){const node=$(id),value=text==null?'':String(text);if(node.textContent!==value)node.textContent=value;}
function error(text){showInsufficientChips(text);setText(mode?'connection':'lobbyError',text||'');if(!$('waiting').hidden&&text)setText('waitingNote',text);}
function settings(){const variant=kind==='long'?$('nardsVariant')?.value||'classic':'classic';return {discipline:kind,variant,...(variant==='sprint'?{sprintCheckers:Number($('sprintCheckers').value)}:{}),...(kind==='chess'?{timeControl:$('chessTime').value,side:$('side').value}:{}),turnSeconds:kind==='chess'?60:Number($('turnSeconds').value),...(['short','long'].includes(kind)?{allowUndo:$('allowUndo').value==='yes',marsMultiplier:$('marsEnabled').value==='yes'?Number($('marsMultiplier').value):1,koksMultiplier:$('koksEnabled').value==='yes'?Number($('koksMultiplier').value):1}:{}),raceTo:Number($('raceTo').value),equipment:personalEquipment};}
function settleMoveAnimation(){const layer=$('moveAnimation');boardAnimationEpoch++;for(const animation of layer.getAnimations())animation.cancel();layer.replaceChildren();if(animatedPiece)animatedPiece.style.visibility='';animatedPiece=null;return boardAnimationEpoch;}
function stop(){trickControls.hidden=true;pendingJackpotId=null;tournamentRoom=null;incomingResignation?.close();incomingResignation=null;nardsFlair.reset();nardsEffects.reset();viewers.reset();pendingChessMove=false;clockSync.reset();clockOffset=0;rematchReady=[false,false];premove=null;memeAnimator.reset();gameChat.reset();reactionSquarePicker.cancel();gameReactions.reset();if(pollInFlight){pollInFlight.cancelled=true;pollInFlight.controller.abort();pollInFlight=null;}challengeNotice='';headToHead=null;headToHeadKey='';autoRollController.reset();turnStartSound.reset();resultSummaryKey='';settleMoveAnimation();optimisticRevision=null;const restorePersonal=!!roomEquipment;roomEquipment=null;roomEquipmentKey='';for(const b of document.querySelectorAll('[data-equipment]')){b.disabled=false;b.hidden=false;b.title='';}boardDice.reset();generation++;clearTimeout(pollTimer);clearTimeout(botTimer);bot?.terminate();bot=null;botPending=false;busy=false;mode=null;state=null;gameExperience=null;if(restorePersonal){equipment={...personalEquipment};applyEquipment(personalEquipment,false,false);}wager=null;chosenStake=0;paintWager();ready=false;spectator=false;roomId='';revision=-1;selected=null;deadline=null;checkpoint=null;offerShown='';lastAnimationKey='';$('waiting').hidden=true;$('game').hidden=true;$('lobby').hidden=false;for(const d of document.querySelectorAll('dialog[open]'))d.close();setText('connection','');setText('lobbyError','');chooseKind(kind);boardLobby?.reset();}
async function exit(){
 if(leaving)return;
 const leave=()=>{try{stop();}finally{if(parent!==window)parent.postMessage({type:'p21-board-games-close'},location.origin);else location.assign('./');}};
 // Leaving setup does not require cancelling an unrelated pending creation.
 // Keep its request id so it remains recoverable when the game is reopened.
 if(mode!=='online'&&!roomId){leave();return;}
 const finishLeave=async(resignMove={type:'resign'})=>{leaving=true;try{if(pendingCreate()){await request({action:'cancel',requestId:pendingCreate()});clearCreateRequest();}if(mode==='online'&&!spectator){if(!ready){await request({action:'cancel',roomId});}else if(wager?.status==='playing'||state?.winner===null){if(!await send(resignMove))throw Error('Не удалось подтвердить сдачу. Попробуйте ещё раз.');if(wager&&!['paid','refunded'].includes(wager.status))throw Error('Расчёт фишек ещё продолжается. Дождитесь подтверждения.');}}leave();}catch(e){error(e.message);if(roomId)schedulePoll(0);}finally{leaving=false;}};
 if(mode==='online'&&ready&&!spectator&&(state?.winner===null||wager?.status==='playing')&&hasNardsResignChoices()){chooseNardsResignation(finishLeave,true);return;}
 if(mode==='online'&&ready&&!spectator&&(state?.winner===null||wager?.status==='playing'))confirmAction('Выйти из партии?',wager?'Вы сдадите весь матч на фишки. '+(['short','long'].includes(kind)?'Сдача считается коксом: ставка рассчитывается по коэффициенту кокса. ':'')+'Победитель получит банк за вычетом комиссии '+(wager?.feePercent??5)+'%.':'При выходе из начатой онлайн-партии будет засчитана сдача.','Выйти и сдаться',finishLeave);else await finishLeave();
}
for(const b of document.querySelectorAll('[data-exit]'))b.onclick=exit;
function confirmAction(title,text,yes,callback){const d=$('confirm');d.querySelector('h2').textContent=title;d.querySelector('p').textContent=text;d.querySelector('[data-yes]').textContent=yes;d.querySelector('[data-yes]').onclick=()=>{d.close();callback();};d.querySelector('[data-no]').textContent='\u041e\u0442\u043c\u0435\u043d\u0430';d.querySelector('[data-no]').onclick=()=>d.close();if(!d.open)d.showModal();}
function chooseKind(next){kind=next;$('turnTimeLabel').hidden=kind==='chess';$('chessTimeLabel').hidden=kind!=='chess';$('disciplines').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kind===kind)));setText('previewTitle',labels[kind]);setText('previewNote',kind==='chess'?'Мат, рокировка, превращение пешек — настоящая шахматная партия.':kind==='short'?'Взятия, бар, дубли и гонка за выводом 15 шашек.':'Круговой маршрут без взятий. Постройте позицию и первым выведите 15 шашек.');$('sideLabel').firstChild.textContent=kind==='chess'?'Ваш цвет':'Ваши шашки';}
const family=new URLSearchParams(location.search).get('family');
for(const b of document.querySelectorAll('[data-kind]')){b.hidden=family==='chess'?b.dataset.kind!=='chess':family==='nards'?b.dataset.kind==='chess':false;b.onclick=()=>chooseKind(b.dataset.kind);}
let prizeKit={},prizeChess;
function applyEquipment(v,remember=true,paint=true,localKit=prizeKit){equipment={...equipment,...v};if(remember)personalEquipment={...equipment};const ns=boardSeries(localKit,"long"),cs=boardSeries(localKit,"chess");prizeChess=cs.pieces?.id;const inside=ns.inside||NARDS_INTERIORS.find(b=>b.id===equipment.nardsInterior)||NARDS_INTERIORS[0],dice=NARDS_DICE.find(b=>b.id===equipment.nardsDice)||NARDS_DICE[0];const live=$('nardsBoard');pointBrightnessInput.disabled=Boolean(inside.bakedPoints);$('nardsPointBrightnessHint').hidden=!inside.bakedPoints;live.dataset.interior=inside.id;live.dataset.checkers=equipment.checkers;live.dataset.wells=String(equipment.nardsWells===true);live.dataset.mural=String(!(nardsShowPoints(inside,equipment.nardsPoints,equipment.nardsPointsFor)));live.dataset.pointMat=String(!inside.bakedPoints&&equipment.nardsPoints!=null&&inside.revision>=2);live.style.setProperty('--nards-surface','url("'+inside.surface+'")');live.style.setProperty('--nards-left-surface','url("'+inside.leftSurface+'")');live.style.setProperty('--nards-right-surface','url("'+inside.rightSurface+'")');for(const [key,value]of Object.entries({light:inside.light,dark:inside.dark,accent:inside.accent}))live.style.setProperty('--inside-'+key,value);for(const [key,value]of Object.entries({face:dice.face,edge:dice.edge,pip:dice.pip}))document.body.style.setProperty('--nards-die-'+key,value);document.body.dataset.nardsDice=dice.id;document.body.style.setProperty('--nards-die-material',dice.material||'plain');document.body.dataset.nardsDiceSize=equipment.nardsDiceSize||'standard';document.body.style.setProperty('--nards-die-surface',dice.surface||'linear-gradient('+dice.face+','+dice.face+')');const board=cs.board||BOARDS.find(b=>b.id===equipment.board)||BOARDS[0],checkers=ns.pieces||CHECKERS.find(c=>c.id===equipment.checkers)||CHECKERS[0],nards=ns.board||NARDS_BOARDS.find(b=>b.id===equipment.nardsBoard)||NARDS_BOARDS[0];for(const [name,value]of Object.entries({light:board.light,dark:board.dark,frame:board.frame,'checker-white':checkers.white,'checker-black':checkers.black}))document.body.style.setProperty('--'+name,value);const table=$('nardsBoard');paintNardsRails(table.parentElement,equipment,ns.board);table.dataset.skin=nards.id;for(const [key,value]of Object.entries({'nards-light':nards.light,'nards-dark':nards.dark,'nards-frame':nards.frame,'nards-carving':nards.cover?'url("'+nards.cover+'")':'none'})){table.style.setProperty('--'+key,value);table.parentElement.style.setProperty('--'+key,value);}table.parentElement.dataset.skin=nards.id;for(const [key,path]of [['checker-white-art',checkers.whiteArt],['checker-black-art',checkers.blackArt]])document.body.style.setProperty('--'+key,path?'url("'+path+'")':'none');const chess=$('chessBoard');chess.dataset.collection=String(!!board.image);chess.dataset.material=board.id;chess.style.setProperty('--chess-frame-slice',(board.frameSlice||6.25)+'%');chess.style.setProperty('--chess-frame-size',board.frameSlice?'clamp(24px,9vw,44px)':'12px');chess.style.setProperty('--chess-art',board.image?'url("'+board.image+'")':'none');if(paint&&state){renderBoard();renderControls();}}
let nardsEditorTab='inside';

let nardsInsideTab='inside';
function selectNardsTab(tab){
 const inner=['inside','carving','home'].includes(tab);if(inner)nardsInsideTab=tab;
 $('nardsInsideTabs').hidden=!inner;
 nardsEditorTab=tab;
 for(const button of document.querySelectorAll('[data-nards-tab]')){const active=button.dataset.nardsTab===(inner?'inside':tab);button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;$(button.getAttribute('aria-controls')).hidden=!active;}
 for(const button of document.querySelectorAll('[data-nards-inner-tab]')){const active=button.dataset.nardsInnerTab===nardsInsideTab;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;$(button.getAttribute('aria-controls')).hidden=!active;}
 if(kind!=='chess')renderNardsPreview();
}
for(const selector of ['[data-nards-tab]','[data-nards-inner-tab]']){
 const tabs=[...document.querySelectorAll(selector)];
 const activate=button=>selectNardsTab(button.dataset.nardsInnerTab||(button.dataset.nardsTab==='inside'?nardsInsideTab:button.dataset.nardsTab));
 for(const [i,button]of tabs.entries()){button.onclick=()=>activate(button);button.onkeydown=e=>{let next;if(e.key==='ArrowRight')next=(i+1)%tabs.length;else if(e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();tabs[next].focus();activate(tabs[next]);};}
}
function makeDiceSample(item,size){const sample=document.createElement('span');sample.className='nards-dice-sample';sample.dataset.size=size||'standard';sample.style.cssText='--sample-face:'+item.face+';--sample-edge:'+item.edge+';--sample-pip:'+item.pip+';--sample-surface:'+(item.surface||'linear-gradient('+item.face+','+item.face+')');for(const spots of [[1,3,5,7,9],[1,5,9]]){const face=document.createElement('i');for(const position of spots){const pip=document.createElement('b');pip.style.gridArea=Math.ceil(position/3)+' / '+((position-1)%3+1);face.append(pip);}sample.append(face);}return sample;}
for(const button of document.querySelectorAll('[data-nards-dice-size]'))button.onclick=()=>{draftEquipment.nardsDiceSize=button.dataset.nardsDiceSize;renderEquipment();};
function selectChessTab(tab){for(const b of document.querySelectorAll('[data-chess-tab]')){const active=b.dataset.chessTab===tab;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;$(b.getAttribute('aria-controls')).hidden=!active;}}
const chessTabs=[...document.querySelectorAll('[data-chess-tab]')];for(const [i,b]of chessTabs.entries()){b.onclick=()=>selectChessTab(b.dataset.chessTab);b.onkeydown=e=>{const step=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!step)return;e.preventDefault();const next=chessTabs[(i+step+chessTabs.length)%chessTabs.length];selectChessTab(next.dataset.chessTab);next.focus();};}
for(const b of document.querySelectorAll('[data-chess-scroll]'))b.onclick=()=>{const list=b.closest('[role="tabpanel"]').querySelector('.collection');list.scrollBy({left:Number(b.dataset.chessScroll)*list.clientWidth*.85,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
function nardsBoardCategory(board) {
  return board.category || (/^(club-|manki-|villa-)|^(waaar-master|cooler-tears|emil-respect)$/.test(board.id) ? 'aces' : 'general');
}
const nardsCollections = { nardsBoards: 'aces', nardsInteriors: 'aces' };
const nardsCollectionButtons = document.querySelectorAll('[data-nards-collection]');
for (const button of nardsCollectionButtons) {
  button.onclick = () => {
    const listId = button.getAttribute('aria-controls');
    nardsCollections[listId] = button.dataset.nardsCollection;
    $(listId).scrollLeft = 0;
    renderEquipment();
  };
}
// Only seed a personal, unsaved draft from a reward. In-room equipment is
// the host snapshot and cannot be changed through this link.
function levelSetPreview(){
 if(initialParams.get('levelSet')!=='1'||roomEquipment)return;
 const chess=kind==='chess',id=chess?'polar-star':'jade-palace';
 const board=(chess?BOARDS:NARDS_BOARDS).find(b=>b.id===id);
 if(!board||heroLevel<board.level)return;
 Object.assign(draftEquipment,chess?{board:id,pieces:id}:{
  nardsBoard:id,nardsInterior:id,nardsDice:id,checkers:id,nardsPoints:true,nardsPointsFor:id
 });
 setText('equipmentLevel',board.name+' · Предпросмотр. Нажми «Сохранить», чтобы применить комплект.');
}
function openEquipment(requestedTab){if(roomEquipment){error('В этой комнате используется инвентарь хозяина.');return;}$('equipment').dataset.kind=kind;selectChessTab(requestedTab==='pieces'?'pieces':'boards');$('equipment').querySelector('h2').textContent=kind==='chess'?'Оформление шахмат':'Редактор нард';$('chessEquipment').hidden=kind!=='chess';$('nardsEquipment').hidden=kind==='chess';setText('equipmentLevel','Уровень героя: '+heroLevel+' · оформление не влияет на силу игры');draftEquipment={...equipment};levelSetPreview();nardsCollections.nardsBoards=nardsBoardCategory(NARDS_BOARDS.find(board=>board.id===draftEquipment.nardsBoard)||NARDS_BOARDS[0]);nardsCollections.nardsInteriors=nardsBoardCategory(NARDS_INTERIORS.find(board=>board.id===draftEquipment.nardsInterior)||NARDS_INTERIORS[0]);selectNardsTab(['outside','inside','pieces','dice','carving','home'].includes(requestedTab)?requestedTab:'inside');renderEquipment();$('equipment').showModal();}
function mountCollectionArrows(){for(const id of ['nardsBoards','nardsInteriors','checkers','nardsDice','nardsRailTop','nardsRailBottom']){const list=$(id),frame=document.createElement('div'),controls=document.createElement('div');frame.className='collection-carousel';controls.className='collection-carousel-arrows';list.before(frame);frame.append(controls,list);const previous=document.createElement('button'),next=document.createElement('button');previous.type=next.type='button';previous.textContent='‹';next.textContent='›';previous.setAttribute('aria-label','Предыдущие варианты');next.setAttribute('aria-label','Следующие варианты');previous.setAttribute('aria-controls',id);next.setAttribute('aria-controls',id);controls.append(previous,next);const paint=()=>{previous.disabled=list.scrollLeft<=1;next.disabled=list.scrollLeft+list.clientWidth>=list.scrollWidth-2;};const scroll=direction=>list.scrollBy({left:direction*Math.max(110,list.clientWidth*.8),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});previous.onclick=()=>scroll(-1);next.onclick=()=>scroll(1);list.addEventListener('scroll',paint,{passive:true});new ResizeObserver(paint).observe(list);new MutationObserver(paint).observe(list,{childList:true});paint();}}
mountCollectionArrows();
function renderEquipment(){for(const button of nardsCollectionButtons)button.setAttribute('aria-pressed',String(button.dataset.nardsCollection===nardsCollections[button.getAttribute('aria-controls')]));for(const [id,items,field]of [['boards',BOARDS,'board'],['pieces',PIECES,'pieces'],['nardsBoards',NARDS_BOARDS,'nardsBoard'],['checkers',CHECKERS,'checkers'],['nardsInteriors',NARDS_INTERIORS,'nardsInterior'],['nardsDice',NARDS_DICE,'nardsDice']]){const scrollPosition=$(id).scrollLeft;$(id).replaceChildren();for(const item of (['checkers','nardsBoard','nardsInterior','nardsDice'].includes(field)?items.slice().sort((a,b)=>(a.level||1)-(b.level||1)):items)){if(field==='checkers'&&['pearl','jade','ruby','carbon'].includes(item.id))continue;if(field==='nardsBoard'&&!item.id.startsWith('sport-')&&!['cedar','imperial','compass','wolves','club-aces','club-night'].includes(item.id))continue;if(nardsCollections[id]&&nardsBoardCategory(item)!==nardsCollections[id])continue;const b=document.createElement('button');b.setAttribute('aria-pressed',String(draftEquipment[field]===item.id));const locked=(item.level||1)>heroLevel;b.disabled=locked;b.dataset.item=item.id;if(field==='nardsInterior'){const img=document.createElement('img');img.dataset.cardSrc=item.preview;img.alt=item.name;img.loading='lazy';b.append(img);}else if(field==='nardsDice'){b.append(makeDiceSample(item,draftEquipment.nardsDiceSize));}else if(field==='nardsBoard'){if(item.cover){const img=document.createElement('img');img.dataset.cardSrc=item.thumbnail||item.cover;img.alt=item.name;img.loading='lazy';b.append(exteriorImageFrame(img,item.id));}else{const sample=document.createElement('span');sample.className='sample-nards-classic';sample.textContent='◁ ▷';b.append(sample);}}else if(field==='board'&&item.image){const img=document.createElement('img');img.dataset.cardSrc=item.thumbnail||item.image;img.alt=item.name;img.loading='lazy';b.append(img);}else if(field==='board'){const sample=document.createElement('span');sample.className='sample-board';sample.style.setProperty('--light',item.light);sample.style.setProperty('--dark',item.dark);sample.style.setProperty('--frame',item.frame);b.append(sample);}else if(field==='pieces'){const sample=document.createElement('div');sample.className='piece-set-sample';sample.innerHTML=pieceSVG(item.thematic?'k':'n','w',item.id)+pieceSVG('k','b',item.id);b.append(sample);}else{const sample=document.createElement('span');sample.className='checker black';sample.style.setProperty('--checker-black',item.black);sample.style.setProperty('--checker-black-art',item.blackArt?'url("'+item.blackArt+'")':'none');b.append(sample);const light=document.createElement('span');light.className='checker';light.style.setProperty('--checker-white',item.white);light.style.setProperty('--checker-white-art',item.whiteArt?'url("'+item.whiteArt+'")':'none');b.append(light);}const itemName=document.createElement('span');itemName.className='equipment-item-name';itemName.textContent=item.name;b.append(itemName);if(item.level){const badge=document.createElement('small');badge.textContent=locked?'🔒 С уровня '+item.level:'✓ Уровень '+item.level;b.append(badge);}b.onclick=()=>{if(locked)return;draftEquipment[field]=item.id;if(field==='nardsInterior'){draftEquipment.nardsPoints=null;draftEquipment.nardsPointsFor=item.id;}renderEquipment();};$(id).append(b);}$(id).scrollLeft=scrollPosition;loadNearbyCardImages($(id));}for(const b of document.querySelectorAll('[data-nards-dice-size]'))b.setAttribute('aria-pressed',String((draftEquipment.nardsDiceSize||'standard')===b.dataset.nardsDiceSize));if(kind==='chess')renderChessPreview();else renderNardsPreview();}
function exteriorImageFrame(img,id){if(!['club-aces','club-night'].includes(id))return img;const frame=document.createElement('span');frame.className='nards-cover-joint';frame.append(img);return frame;}
$('nardsPoints').onchange=()=>{draftEquipment.nardsPoints=$('nardsPoints').checked;draftEquipment.nardsPointsFor=draftEquipment.nardsInterior;renderNardsPreview();};
for(const field of ['nardsRailTop','nardsRailBottom']){
 for(const rail of NARDS_RAILS){
  const card=document.createElement('button'),sample=document.createElement('span');
  card.type='button';
  card.dataset.item=rail.id;
  sample.style.backgroundImage='url("'+rail.image+'")';
  card.append(sample,document.createTextNode(rail.name));
  card.onclick=()=>{draftEquipment[field]=rail.id;renderNardsPreview();};
  $(field).append(card);
 }
}
for(const [id,name] of Object.entries(NARDS_HOMES).filter(([id])=>id!=='none'))$('nardsHome').add(new Option(name,id));
$('nardsHome').onchange=()=>{draftEquipment.nardsHome=$('nardsHome').value;renderNardsPreview();};
$('nardsRailsHide').onclick=()=>{draftEquipment.nardsRailsHidden=draftEquipment.nardsRailsHidden!==true;renderNardsPreview();};
let visibleNardsHome='round';
$('nardsHomeHide').onclick=()=>{if(draftEquipment.nardsHome==='none')draftEquipment.nardsHome=visibleNardsHome;else{visibleNardsHome=draftEquipment.nardsHome||'round';draftEquipment.nardsHome='none';}renderNardsPreview();};
$('nardsHomePreview').onchange=renderNardsPreview;
$('nardsHomeFull').onchange=()=>{draftEquipment.nardsHomeFull=$('nardsHomeFull').checked;renderNardsPreview();};
function renderNardsPreview(){
 const railsHidden=draftEquipment.nardsRailsHidden===true;$('nardsRailsHide').setAttribute('aria-pressed',String(railsHidden));$('nardsRailsHide').textContent=railsHidden?'Вернуть планки':'Убрать планки';
 const homeHidden=draftEquipment.nardsHome==='none';$('nardsHomeHide').setAttribute('aria-pressed',String(homeHidden));$('nardsHomeHide').textContent=homeHidden?'Вернуть дом':'Убрать дом';$('nardsHomeHideHint').hidden=!homeHidden;$('nardsHomeFull').disabled=homeHidden;$('nardsHome').disabled=homeHidden;
 $('nardsHomeFull').checked=draftEquipment.nardsHomeFull===true;
 $('nardsHome').value=draftEquipment.nardsHome||'round';

 for(const field of ['nardsRailTop','nardsRailBottom']){
  const selected=nardsRail(draftEquipment[field]).id;
  for(const card of $(field).children)card.setAttribute('aria-pressed',String(card.dataset.item===selected));
 }
const n=NARDS_BOARDS.find(b=>b.id===draftEquipment.nardsBoard)||NARDS_BOARDS[0],inside=NARDS_INTERIORS.find(b=>b.id===draftEquipment.nardsInterior)||NARDS_INTERIORS[0],c=CHECKERS.find(c=>c.id===draftEquipment.checkers)||CHECKERS[0],dice=NARDS_DICE.find(b=>b.id===draftEquipment.nardsDice)||NARDS_DICE[0],root=$('nardsPreview');$('nardsPoints').checked=nardsShowPoints(inside,draftEquipment.nardsPoints,draftEquipment.nardsPointsFor);$('nardsPoints').disabled=!!inside.bakedPoints;$('nardsPoints').closest('label').title=inside.bakedPoints?'Треугольники уже нарисованы на фоне':'';root.replaceChildren();root.classList.remove('has-live-board');if(nardsEditorTab!=='outside'){paintEditorBoard(root,{board:n,inside,checkers:c,dice,size:draftEquipment.nardsDiceSize,points:draftEquipment.nardsPoints,rails:draftEquipment,wells:draftEquipment.nardsWells,home:draftEquipment.nardsHome,homeFull:draftEquipment.nardsHomeFull,storageFilled:nardsEditorTab==='home'&&$('nardsHomePreview').value==='filled',kind});return;}const exterior=nardsEditorTab==='outside',art=exterior?n.cover:inside.preview;if(art){const img=document.createElement('img');img.src=art;img.alt=exterior?n.name:inside.name;root.append(exterior?exteriorImageFrame(img,n.id):img);}else{const sample=document.createElement('span');sample.className='sample-nards-classic nards-preview-classic';sample.textContent='◁ ▷';root.append(sample);}const info=document.createElement('div'),title=document.createElement('strong'),note=document.createElement('p');title.textContent=exterior?n.name:inside.name;note.textContent=exterior?n.note:inside.note;info.append(title,note);for(const side of ['white','black']){const coin=document.createElement('span');coin.className='checker'+(side==='black'?' black':'');coin.style.setProperty('--checker-'+side,c[side]);coin.style.setProperty('--checker-'+side+'-art',c[side+'Art']?'url("'+c[side+'Art']+'")':'none');info.append(coin);}const caption=document.createElement('p');caption.textContent='Фишки: '+c.name+' · Зарики: '+dice.name+' · '+(draftEquipment.nardsDiceSize==='small'?'Маленькие':'Обычные');info.append(caption);if(nardsEditorTab==='dice'){info.append(makeDiceSample(dice,draftEquipment.nardsDiceSize));}root.append(info);}
function renderChessPreview(){const b=BOARDS.find(b=>b.id===draftEquipment.board)||BOARDS[0],p=PIECES.find(p=>p.id===draftEquipment.pieces)||PIECES[0],root=$('chessPreview');root.replaceChildren();const board=document.createElement('div');board.className='chess-preview-board';board.dataset.board=b.id;board.dataset.pieces=p.id;board.setAttribute('aria-label',b.name+' · '+p.name);board.style.setProperty('--light',b.light);board.style.setProperty('--dark',b.dark);board.style.setProperty('--frame',b.frame);if(b.image){board.style.backgroundImage='url("'+b.image+'")';board.dataset.collection='true';board.style.setProperty('--chess-preview-inset',(b.frameSlice||6.25)+'%');}const grid=document.createElement('div');grid.className='chess-preview-position';for(let row=0;row<8;row++)for(let col=0;col<8;col++){const cell=document.createElement('span');cell.className='chess-preview-cell'+((row+col)%2?' is-dark':'');cell.dataset.square='abcdefgh'[col]+(8-row);const type=row===0||row===7?'rnbqkbnr'[col]:row===1||row===6?'p':null;if(type)cell.innerHTML=pieceSVG(type,row<2?'b':'w',p.id);grid.append(cell);}board.append(grid);const info=document.createElement('div'),title=document.createElement('strong'),note=document.createElement('p'),figures=document.createElement('p');title.textContent=b.name;note.textContent=b.note||b.name;figures.textContent=p.name+(p.note?' · '+p.note:'');info.append(title,note,figures);root.append(board,info);}
for(const b of document.querySelectorAll('[data-equipment]'))b.onclick=openEquipment;
$('saveEquipment').onclick=async()=>{$('saveEquipment').disabled=true;setText('equipmentStatus','Сохраняем…');try{const d=await request({action:'equipment',equipment:draftEquipment});applyEquipment(d.equipment);if(parent!==window)parent.postMessage({type:'p21-board-games-equipment',equipment},location.origin);setText('equipmentStatus','Сохранено');$('equipment').close();}catch(e){setText('equipmentStatus',e.message);}finally{$('saveEquipment').disabled=false;}};
const rules={chess:'<h3>Шахматы</h3><p>Белые ходят первыми. Выберите свою фигуру и подсвеченное поле. Король не может оставаться под шахом. Реализованы рокировки, взятие на проходе и выбор фигуры при превращении пешки.</p><p>Мат завершает партию победой. Пат и недостаток материала — ничья. После трёх повторений позиции или 50 ходов каждой стороны без взятий и движения пешек доступна кнопка «Заявить ничью». Пять повторений или 75 ходов завершают партию автоматически.</p><p>Историю партии можно скачать в PGN. У каждого игрока отдельный запас времени на партию. В режимах с добавлением секунды начисляются после сделанного хода. Истечение времени означает поражение. Тренировка проходит без часов. Если соперник не имеет материала для мата, при истечении времени засчитывается ничья.</p><p><a href="https://handbook.fide.com/chapter/e012023" target="_blank" rel="noopener">Правила FIDE</a>. Физические требования к турнирам (касание фигуры, запись на бланке) к интерфейсу не применяются.</p>',short:'<h3>Короткие нарды</h3><p>У каждого 15 шашек. Двигайтесь в противоположных направлениях, соберите все шашки в своём доме и выведите их. Для первого хода бросается по одной кости: больший результат определяет игрока, оба значения используются для его первого хода. При равенстве бросок повторяется.</p><p>Каждое число — отдельное перемещение. Дубль даёт четыре перемещения. Вы обязаны использовать максимум доступных костей. Если можно использовать только одну из двух — используется большее число, когда оно доступно.</p><p>На пункт с двумя и более шашками соперника идти нельзя. Одиночная шашка соперника сбивается на бар. Пока есть шашки на баре, сначала введите их в дом соперника. Подсветка показывает только законные продолжения.</p><p>Вывод доступен, когда все ваши шашки в доме. Большее число позволяет вывести с самого дальнего занятого пункта, если дальше шашек нет.</p><p><a href="https://usbgf.org/wp-content/uploads/2022/11/Beginners-Guide-to-Backgammon.pdf" target="_blank" rel="noopener">Правила коротких нард · USBGF</a>.</p>',long:'<h3>Длинные нарды</h3><p>Все 15 шашек начинают на голове. Оба игрока движутся в одном направлении; дом — последние 6 пунктов личного маршрута. Шашки не сбиваются, и на любой пункт соперника идти нельзя.</p><p>С головы снимается одна шашка за ход. При первом ходе игрока с дублем 3–3, 4–4 или 6–6 разрешается снять две. Первый ход определяется разными стартовыми костями, поэтому исключение на первом дубле относится к игроку, который ещё не ходил.</p><p>Нельзя выстроить шесть занятых пунктов подряд, запирающих все шашки соперника, даже промежуточным перемещением. Все кости по возможности разыгрываются; дубль — четыре перемещения.</p><p>Сначала соберите все шашки в доме, затем выводите их по точному числу; если более дальних шашек нет, разрешён вывод с ближайшего занятого пункта по большему числу.</p><p>Первый бросок и максимальное использование костей устроены так же, как в коротких нардах.</p>'};
function openRules(){const options=state||settings(),sprint=options.variant==='sprint',total=checkerCount(options);setText('rulesText','');$('rulesText').innerHTML=(sprint?'<h3>Спринт-нарды · клубный вариант</h3><p>'+((!state||state.sprintShortRules)?'У каждого по одной шашке на пунктах '+(total===3?'22–24':'20–24')+' дома соперника. Шашку соперника сбивают при остановке на её пункте, если она там одна. Победитель жеребьёвки играет оба выпавших зара.':'Все шашки на голове. С головы снимают по одной, даже при первом куше. Одиночные шашки соперника сбиваются на пути и в точке остановки.')+' Сначала введите все шашки с бара. Побеждает тот, кто первым выведет все свои шашки.</p>':rules[state?.discipline||kind])+'<h3>Матч Two Aces</h3><p>'+((state?.discipline||kind)==='chess'?'Одна партия или серия до 3 побед.':'Одна партия или матч до 3 очков. Обычная победа — 1 очко, марс — 2, кокс — 3. Чтобы победить, нужно первым вывести все '+total+' шашки. Обычная победа — если соперник уже вывел хотя бы одну. Марс: соперник не вывел ни одной шашки и условий кокса нет. Кокс в коротких и спринте: при этом у соперника есть шашка на баре или в доме победителя. Кокс в длинных: хотя бы одна шашка соперника осталась в его начальной четверти. Если соперник вывел хотя бы одну шашку, победа обычная. Сдача в нардах считается коксом: 3 очка, расчёт ставки по коэффициенту кокса. Куб удвоения не применяется. Матч заканчивается при 3 очках или больше. Пример: при счёте 1:0 марс приносит ещё 2 очка — итог 3:0, матч завершён. Очки не умножают денежную ставку.')+' Онлайн-ходы и случайные кости проверяются сервером. В нардах по истечении времени игра автоматически бросает кости, если нужно, и доигрывает оставшиеся допустимые перемещения. Автоход выполняется самой передней по направлению движения шашкой, у которой есть допустимый ход. Пропуск возможен только при отсутствии допустимых ходов. Компьютер и тренировка не влияют на рейтинг. Сдаться и предложить ничью можно через верхнее меню; соперник должен подтвердить ничью. На каждую партию доступно одно предложение ничьей от каждого игрока.</p><p>Нарды доступны зарегистрированным игрокам, включая приглашения и просмотр. Рейтинг и история ведутся отдельно для шахмат, коротких и длинных нард.</p>';$('rules').showModal();}
for(const b of document.querySelectorAll('[data-rules]'))b.onclick=openRules;for(const b of document.querySelectorAll('[data-close]'))b.onclick=()=>b.closest('dialog').close();
function localDice(){const a=new Uint32Array(2);for(let i=0;i<2;i++){do{crypto.getRandomValues(a.subarray(i,i+1));}while(a[i]>=4294967292);}return Array.from(a,n=>n%6+1);}
async function localStart(nextMode){if(!await ensureGameParticipation())return;stop();mode=nextMode;player=$('side').value==='random'?localDice()[0]%2:Number($('side').value);flipped=player===1;state=createGame(kind,settings());series=createMatch(Number($('raceTo').value));profiles=mode==='training'?['Белые','Чёрные']:player===0?['Вы','Компьютер']:['Компьютер','Вы'];ready=true;resetLocalClock();$('lobby').hidden=true;$('game').hidden=false;render();scheduleBot();return true;}
async function sendRoomChallenge(gen,expectedKind=kind){if(state?.discipline!==expectedKind){error('Игра изменилась. Вызов не отправлен.');return;}challengeNotice='Отправляем вызов в чат…';setText('waitingNote',challengeNotice);try{await request({action:'challenge',roomId,discipline:expectedKind});if(gen===generation){challengeNotice='Вызов отправлен в чат игроков';setText('waitingNote',challengeNotice);}}catch(e){if(gen===generation){challengeNotice='Вызов не подтверждён: '+e.message;setText('waitingNote',challengeNotice);}}}
async function launchOnline(action,challenge=false,stake=0){const selected=structuredClone(settings()),selectedKind=selected.discipline;if(family==='nards'&&!['short','long'].includes(selectedKind)||family==='chess'&&selectedKind!=='chess'){error('Выбранная игра не соответствует открытому меню. Откройте нужную игру заново.');return;}if(!await ensureGameParticipation())return;chooseKind(selectedKind);stop();chosenStake=stake;const gen=generation,hadPending=!!pendingCreate();busy=true;try{const requestId=stake?createRequest():null;if(requestId){if(challenge)sessionStorage.setItem(CHALLENGE_CREATE_KEY,requestId);else sessionStorage.removeItem(CHALLENGE_CREATE_KEY);}const d=await request({action,...selected,...(challenge?{challenge:true}:{}),...(stake?{stake,requestId}:{})});if(gen!==generation)return;if(d.state?.discipline!==selectedKind)throw Error('Сервер вернул другую игру. Вызов не отправлен. Восстановите комнату и проверьте её тип.');mode='online';adopt(d);if(challenge)await sendRoomChallenge(gen,selectedKind);if(gen===generation){schedulePoll();return true;}}catch(e){if(gen===generation){error(e.message);if(stake&&!hadPending&&['GAME_ADMISSION_BUSY','ACTIVE_GAME_EXISTS','ACTIVE_GAME_STARTED'].includes(e.code)){clearCreateRequest();return;}if(stake&&pendingCreate()&&(!e.status||e.status>=500||e.code==='GAME_ADMISSION_BUSY')){boardLobby?.loading('Проверяем, создана ли комната и зарезервирована ли ставка…');setText('lobbyError','Проверяем создание комнаты и списание ставки…');await recoverPendingCreate(challenge,selectedKind);}}}finally{paintPendingCreate();if(gen===generation){busy=false;if(state){renderBoard();renderControls();}}}}
replayUI=mountReplayOffers({after:gameWager,newChallenge:async()=>{if(busy)return;const stake=wager?.stake||0;boardLobby.loading('Создаём новый вызов в чат…');try{await launchOnline('create',true,stake);}finally{boardLobby.loading(null);}},context:()=>({roomId,wager,state,mode,spectator,player,clockOffset}),request,update:d=>{adopt(d);schedulePoll(0);},confirm:confirmAction,error,openRoom:async(code,previous)=>{if(roomId!==previous||mode!=='online'||spectator)return;stop();const gen=generation;busy=true;try{const data=await request({action:'join',roomId:code});if(gen!==generation)return;mode='online';adopt(data);schedulePoll();}finally{if(gen===generation){busy=false;render();}}}});
const boardLobby=mountBoardLobby({getKind:()=>kind,onKind:chooseKind,back:exit,join,launch:async(type,stake)=>{if(busy)return;if(['solo','training'].includes(type))return localStart(type);return launchOnline(type==='find'?'matchmake':'create',type==='challenge',['friend','challenge'].includes(type)?stake:0);}});
$('lobby').querySelector('.lobby-wizard__footer').prepend(pendingPanel);$('lobby').querySelector('.lobby-wizard__footer').append($('lobbyError'));
let gameExperience=null;
let pendingJackpotId=null;
function adopt(d){viewers.update(d);gameChat.observe(d);gameReactions.observe(d);connectionNotice.update(d.connection,d.player);if(d.roomId===roomId&&optimisticRevision!==null){if(d.revision<=optimisticRevision)return;optimisticRevision=null;}if(d.roomId===roomId&&d.revision<revision)return;gameExperience=d.gameExperience||null;if(d.cancelled){stop();clearCreateRequest();error('Игра отменена. Ставки возвращены на баланс Poker21.');return;}wager=d.wager||null;paintWager();if(wager)clearCreateRequest();if(d.roomId===roomId&&d.revision<revision)return;tournamentRoom=d.tournament||null;rematchReady=d.rematchReady||[false,false];onlineTurnSeconds=d.turnSeconds||60;timeControl=d.timeControl||null;clockRemaining=d.clockRemaining||null;const prior=state,changed=revision!==d.revision,keepSelection=d.roomId===roomId&&retainChessSelection({prior,next:d.state,square:selected,player:d.player,Chess});if(prior&&d.state.ply<prior.ply)premove=null;const sameRoom=d.roomId===roomId;const incomingJackpot=d.state.jackpot;
if(!sameRoom||pendingJackpotId!==incomingJackpot?.id)pendingJackpotId=null;
if(sameRoom&&prior&&incomingJackpot?.id&&incomingJackpot.id!==prior.jackpot?.id&&incomingJackpot.rollCount===d.state.rollCount&&d.state.rollCount>prior.rollCount&&verifiedNardsJackpot(d.state))pendingJackpotId=incomingJackpot.id;
roomId=d.roomId;revision=d.revision;player=d.player;spectator=d.spectator===true;ready=d.ready;deadline=d.turnDeadline;state=d.state;series=d.match;kind=state.discipline;if(d.equipment){const key=JSON.stringify([d.equipment,d.villaKit]);roomEquipment=d.equipment;if(key!==roomEquipmentKey){roomEquipmentKey=key;applyEquipment(roomEquipment,false,false,d.villaKit||{});}}profiles=d.playerProfiles.map((p,i)=>p?.name||'Ждём соперника');if(!prior)flipped=!spectator&&(kind==='chess'?player!==(state.whitePlayer??0):player===1);$('lobby').hidden=true;$('waiting').hidden=ready||spectator||!!tournamentRoom;$('game').hidden=!ready&&!spectator&&!tournamentRoom;setText('roomCode',roomId);$('inviteLink').value=inviteURL();setText('waitingNote',challengeNotice||(d.searching?'Ищем игрока с такой же дисциплиной. Поиск активен 2 минуты. Можно также передать ссылку другу.':'Передайте ссылку другу или код комнаты.'));if(changed){if(prior&&!busy&&kind!=='chess'&&state.moves.length>prior.moves.length)checkerMoveSound.play();if(!keepSelection)selected=null;render(d.transition);}else renderClock();}
function inviteURL(watch=false){return 'https://t.me/Poker_dvatuza_bot/DvaTuza?startapp=board_'+(watch?'watch_':'')+roomId;}
function resumeOnline(){if(mode!=='online')return;const flight=pollInFlight;if(flight){flight.cancelled=true;flight.controller.abort();pollInFlight=null;}renderClock();schedulePoll(0);}
function schedulePoll(delay=1000){clearTimeout(pollTimer);const gen=generation,paidPoll=wager?.status==='paid';pollTimer=setTimeout(async()=>{if(pollInFlight?.generation===gen){schedulePoll(250);return;}const flight={generation:gen,controller:new AbortController(),cancelled:false};const timeout=setTimeout(()=>flight.controller.abort(),10000);pollInFlight=flight;try{const d=await request({action:spectator?'watch':'room',roomId,sinceRevision:revision},flight.controller.signal);if(gen!==generation||flight.cancelled)return;if(d.roomId===roomId&&(d.revision<revision||optimisticRevision!==null&&d.revision<=optimisticRevision)){schedulePoll();return;}errorCount=0;error('');if(d.unchanged){viewers.update(d);gameReactions.observe(d);connectionNotice.update(d.connection,player);deadline=d.turnDeadline;if(d.wager){const changed=JSON.stringify(wager)!==JSON.stringify(d.wager);wager=d.wager;if(changed){paintWager();render();}}replayUI?.render();}else adopt(d);}catch(e){if(flight.cancelled||gen!==generation||wager?.status==='paid'&&!paidPoll)return;errorCount++;error(e.message+(e.status===404?' · выйдите и создайте новую комнату.':' · переподключаемся…'));if([401,403,404].includes(e.status))return;}finally{clearTimeout(timeout);if(pollInFlight===flight)pollInFlight=null;}if(gen===generation&&!flight.cancelled)schedulePoll(document.hidden?(spectator?8000:2000):wager&&['paid','refunded'].includes(wager.status)?2000:Math.min(5000,(kind==='chess'&&ready&&!spectator&&state?.winner===null&&state.turn!==player?500:1000)+errorCount*500));},delay);}
async function watchRoom(code){
 stop();const gen=generation;busy=true;$('lobby').hidden=true;$('access').hidden=false;
 $('access').querySelector('h1').textContent='Открываем партию';
 $('access').querySelector('p').textContent='Подключаемся к просмотру…';
 try{
  if(!/^[A-HJ-NP-Z2-9]{10}$/.test(code))throw Error('Неверный код партии.');
  const d=await gameEntryRead(request,{action:'watch',roomId:code});
  if(gen!==generation)return;mode='online';adopt(d);$('access').hidden=true;schedulePoll();
 }catch(e){if(gen===generation){$('access').querySelector('h1').textContent='Не удалось открыть партию';$('access').querySelector('p').textContent=e.message;}}
 finally{if(gen===generation){busy=false;if(state){renderBoard();renderControls();}}}
}
async function join(code,watch=false){code=String(code).trim().toUpperCase();if(watch)return watchRoom(code);if(!/^[A-HJ-NP-Z2-9]{10}$/.test(code)){error('Введите код из 10 символов.');return;}const gen=generation;try{const info=await gameEntryRead(request,{action:'preview',roomId:code});if(gen!==generation)return;if(info.full&&!watch)throw Error('Место соперника уже занято.');if(!info.participant&&!await ensureGameParticipation())return;const admission=info.participant?{}:await prepareGameJoin({request,roomId:code});if(gen!==generation||!admission)return;const enter=async()=>{stop();const ownGen=generation;busy=true;$('lobby').hidden=true;$('access').hidden=false;$('access').querySelector('h1').textContent='Подключаемся к партии…';$('access').querySelector('p').textContent='Подтверждаем вход. Дождитесь открытия стола.';try{const d=await retryGameAdmission(request,{action:watch?'watch':'join',roomId:code,...admission},{active:()=>ownGen===generation});if(ownGen!==generation)return;mode='online';adopt(d);schedulePoll();}catch(e){if(ownGen===generation){if(!e.status||e.status>=500){try{const recovered=await recoverGameJoin(request,code,{active:()=>ownGen===generation});if(ownGen===generation){mode='online';adopt(recovered);schedulePoll();}return;}catch{}}error(e.message);}}finally{if(ownGen===generation){busy=false;$('access').hidden=true;if(state){renderBoard();renderControls();}else $('lobby').hidden=false;}}};if(watch||info.participant)await enter();else confirmAction(info.wager?'Игра на '+info.wager.stake+' фишек':'Приглашение: '+labels[info.discipline],(info.wager?'Вы согласны сыграть? ':'')+info.caller+(info.variant==='crazy'?' приглашает в бешеные нарды: куши до 6:6, невозможные ходы сгорают.':info.variant==='six-one'?' приглашает в длинные нарды 6:1 (Кафтар).':info.variant==='unsporting'?' приглашает в неспортивные длинные нарды.':info.variant==='sprint'?' приглашает в Спринт-нарды · по '+checkerCount(info)+(checkerCount(info)===3?' шашки.':' шашек.'):' приглашает сыграть.')+' '+(['short','long'].includes(info.discipline)?'Отмена хода: '+(info.allowUndo===false?'нет':'да')+'. ':'')+(info.timeControl?info.timeControl.label:info.turnSeconds+' сек. на ход')+' · '+(info.raceTo===3?(info.discipline==='chess'?'до 3 побед':'до 3 очков'):'одна партия')+'.'+(info.discipline==='chess'?' Вы играете '+(info.hostColor==='black'?'белыми':'чёрными')+' фигурами.':'')+(info.wager?' Ставка каждого — '+info.wager.stake+' фишек.'+(['short','long'].includes(info.discipline)?' Резерв каждого — '+(info.wager.reservedStake??info.wager.stake)+'. Марс ×'+(info.wager.marsMultiplier??1)+', кокс ×'+(info.wager.koksMultiplier??1)+'. Остаток резерва возвращается. При сдаче можно выбрать обычную ставку, марс или кокс.':'')+' Банк — '+info.wager.bank+', комиссия '+(info.wager.feePercent??5)+'%, победителю — '+info.wager.payout+'. При подтверждении спишется '+(['short','long'].includes(info.discipline)?'резерв':'ставка')+' с Poker21.':' Вход 0.')+' '+gameExperiencePreview(info.wager?.stake||0),info.wager?'Согласен, играть':'Принять',enter);}catch(e){if(gen===generation)error(e.message);}}
$('join').onclick=()=>join($('roomInput').value);$('roomInput').onkeydown=e=>{if(e.key==='Enter')$('join').click();};
$('copyInvite').onclick=async()=>{try{await navigator.clipboard.writeText(inviteURL());setText('waitingNote','Ссылка скопирована');}catch{$('inviteLink').select();setText('waitingNote','Скопируйте выделенную ссылку');}};
$('shareInvite').onclick=async()=>{try{if(navigator.share)await navigator.share({title:labels[kind]+' · Two Aces',text:'Приглашаю сыграть в '+labels[kind].toLowerCase(),url:inviteURL()});else $('copyInvite').click();}catch{}};
$('cancelWaiting').onclick=async()=>{if(busy)return;busy=true;try{await request({action:'cancel',roomId});stop();}catch(e){busy=false;setText('waitingNote',e.message);schedulePoll(0);}};
async function send(m){if(boardDice.busy&&['roll','move','undo-step'].includes(m.type))return false;if(!state||state.winner!==null&&!(['resign','resign-offer','resign-accept','resign-decline'].includes(m.type)&&wager?.status==='playing')||spectator||busy||!ready)return false;if(m.type==='move'){try{window.parent.pokerClubActivity?.(kind==='chess'?'chess':'nards','manual')}catch{}}
if(m.type==='undo-step')settleMoveAnimation();if(mode==='online'){busy=true;clearTimeout(pollTimer);const gen=generation,baseRevision=revision,confirmed=structuredClone(state),confirmedClock=clockRemaining?.slice()||null,confirmedDeadline=deadline;const moveRequest={action:'move',roomId,revision:baseRevision,move:m};const pendingRequest=kind==='chess'&&m.type==='move'?request(moveRequest):null;if(m.type==='move'){const predicted=structuredClone(state);if(action(predicted,player,m)){optimisticRevision=baseRevision;if(kind==='chess')pendingChessMove=true;if(kind==='chess'&&timeControl&&clockRemaining&&deadline&&predicted.turn!==confirmed.turn){clockRemaining=clockRemaining.slice();deadline=TC.advanceClock(clockRemaining,deadline,confirmed.turn,timeControl,Date.now()+clockOffset);}state=predicted;selected=null;renderClock();renderBoard({lastMove:state.lastMove,revision:baseRevision+1});}}renderControls();try{const d=await (pendingRequest||request(moveRequest));if(gen!==generation)return false;adopt(d);if(m.type==='move'&&kind!=='chess'&&state.moves.length>confirmed.moves.length)checkerMoveSound.play();return true;}catch(e){if(gen===generation){if(optimisticRevision===baseRevision&&revision===baseRevision){state=confirmed;clockRemaining=confirmedClock;deadline=confirmedDeadline;optimisticRevision=null;premove=null;selected=null;render();}error(e.message);}return false;}finally{if(gen===generation){pendingChessMove=false;busy=false;renderBoard();renderControls();schedulePoll(0);}}}
 renderClock();if(state.winner!==null)return false;const before=structuredClone(state),dice=m.type==='roll'?localDice():undefined,who=mode==='training'?state.turn:player;if(!action(state,who,m,dice))return false;
 if(m.type==='undo-step')checkpoint=null;if(mode==='training'&&['move','roll'].includes(m.type))checkpoint={before,beforeSeries:structuredClone(series),move:{...m},dice};if(mode==='solo'&&m.type==='draw-offer')action(state,1-player,{type:'draw-accept'});afterLocal(before);return true;}
function resetLocalClock(){timeControl=kind==='chess'?TC.find($('chessTime').value):null;clockRemaining=timeControl?TC.resetClock(timeControl):null;deadline=mode==='training'?null:timeControl?(timeControl.seconds?Date.now()+timeControl.seconds*1000:null):Date.now()+turnLimitSeconds(state,Number($('turnSeconds').value))*1000;}
function settleLocalClock(before){if(timeControl){if(deadline)deadline=TC.advanceClock(clockRemaining,deadline,before.turn,timeControl,Date.now());}else deadline=Date.now()+turnLimitSeconds(state,Number($('turnSeconds').value))*1000;}
function afterLocal(before){if(kind!=='chess'&&state.moves.length>before.moves.length)checkerMoveSound.play();selected=null;if(mode!=='training'&&state.winner===null&&(state.turn!==before.turn||state.phase==='moving'&&!state.reserveTurn&&before.phase!==state.phase))settleLocalClock(before);if(state.winner!==null){recordWin(series,state.winner,state.scores?.[state.winner]||1);deadline=null;}render(state.lastMove!==before.lastMove?{lastMove:state.lastMove}:null);scheduleBot();}
function scheduleBot(){clearTimeout(botTimer);if(boardDice.busy||mode!=='solo'||!state||state.winner!==null||state.turn===player||botPending)return;const gen=generation;botTimer=setTimeout(()=>{if(gen!==generation||mode!=='solo'||state.turn===player)return;if(!bot){bot=new Worker(gameWorkerURL('./app-board-games-worker.js?v=20261121-sprint-rules'));bot.onmessage=({data})=>{if(data.id!==botJob||gen!==generation||mode!=='solo')return;botPending=false;renderClock();if(state.winner!==null)return;if(!data.move){error('Компьютер не смог выбрать ход. Попробуйте новую партию.');return;}const before=structuredClone(state);if(action(state,1-player,data.move,data.move.type==='roll'?localDice():undefined))afterLocal(before);};bot.onerror=()=>{botPending=false;error('Не удалось загрузить компьютер. Попробуйте открыть игру снова.');};}botPending=true;bot.postMessage({id:++botJob,state,level:$('difficulty').value});},state.discipline==='chess'?450:state.phase==='opening'&&state.roll?.length===2?1500:300);}
function canPremove(){return kind==='chess'&&state&&ready&&!spectator&&(!busy||mode==='online'&&pendingChessMove)&&state.winner===null&&['online','solo'].includes(mode)&&(state.turn!==player||mode==='online'&&busy&&pendingChessMove);}
function ownChessColor(){return player===(state.whitePlayer??0)?'w':'b';}
function runPremove(){
 if(!premove)return;
 if(!state||state.winner!==null||spectator){premove=null;return;}
 if(!canMove())return;
 const queued=premove;premove=null;selected=null;
 const move=legalMoves(state).find(m=>m.from===queued.from&&m.to===queued.to&&(m.promotion||'')===(queued.promotion||''));
 if(move)send({type:'move',from:move.from,to:move.to,...(move.promotion?{promotion:move.promotion}:{})});
 else{renderBoard();renderControls();}
}
function canMove(){return !tournamentBlocked()&&state&&ready&&!spectator&&!busy&&!boardDice.busy&&state.winner===null&&(mode==='training'||state.turn===player);}
const rematchPrompt=mountRematchPrompt({context:()=>({online:mode==='online'&&!tournamentRoom,spectator,finished:!!state&&state.winner!==null,wager,ready:rematchReady,player,key:[roomId,series.number,series.round].join(':')}),accept:()=>$('again').onclick()});
function render(transition){if(state?.winner!==null)premove=null;gameReactions.refresh();if(!state)return;renderPlayers();$('chessBoard').hidden=kind!=='chess';$('nardsBoard').hidden=kind==='chess';$('nardsFrame').hidden=kind==='chess';renderControls(true);renderBoard(transition);renderClock();const finished=state.winner!==null;$('result').hidden=!finished||nardsFlair.finishing;if(finished){const h=$('result').querySelector('h2'),p=$('result').querySelector('p');h.textContent=state.endReason==='double-no-show'?'Оба игрока исключены':state.winner==='draw'?'Ничья':profiles[state.winner]+' — победа';p.textContent=({checkmate:'Мат',stalemate:'Пат',material:'Недостаточно материала',resign:(['short','long'].includes(kind)?(state.winKind==='mars'?'Марс · 2 очка · ':state.winKind==='single'?'Обычная ставка · 1 очко · ':'Кокс · 3 очка · '):'')+(spectator?profiles[1-state.winner]+' сдался':state.winner===player?'Соперник сдался':'Вы сдались'),timeout:'Время вышло','timeout-skips':'Кокс · 3 очка · три пропуска хода подряд','double-no-show':'Оба не явились и не сделали ни одного хода','timeout-material':'Время вышло: у соперника нет материала для мата',agreement:'Ничья по соглашению',claim:'Ничья по заявлению',repetition:'Пятикратное повторение','75-moves':'75 ходов без взятий и движения пешек','borne-off':state.winKind==='koks'?'Кокс · 3 очка':state.winKind==='mars'?'Марс · 2 очка':'Все шашки выведены · 1 очко'}[state.endReason]||'Партия завершена')+(series.winner!==null?' · серия завершена':'');$('again').hidden=spectator||mode==='online'&&player!==0&&!['short','long','chess'].includes(kind)||!!(wager&&wager.status!=='playing');$('again').textContent=series.winner!==null?'Новый матч':series.target===3?'Следующая партия':'Новая партия';if(mode==='online'&&['short','long','chess'].includes(kind)){$('again').textContent=rematchReady[player]?'Ждём согласия соперника':rematchReady[1-player]?'Принять новую партию':'Предложить новую партию';}}if(tournamentRoom)$('again').hidden=true;showResultSummary(finished);rematchPrompt.render();checkDrawOffer();checkTournamentResignation();}
function showResultSummary(finished){
 if(finished&&nardsFlair.finishing)return;
 const dialog=$('resultSummary');
 if(!finished){resultProgress.reset();if(dialog.open)dialog.close();return;}
 const key=JSON.stringify([roomId,series.number,series.round,state.winner,state.endReason]);
 dialog.querySelector('h2').textContent=$('result').querySelector('h2').textContent;
 dialog.querySelector('p').textContent=$('result').querySelector('p').textContent+(!wager?.freeSpinReward?.granted&&gameSpinRewardText(wager)?' '+gameSpinRewardText(wager):'');paintGameSpinReward(dialog.querySelector('[data-result-spin]'),spectator?null:wager,roomId+':'+series.number+':'+player);resultProgress.render({key,event:roomId+':'+series.number+':'+series.round,discipline:kind,paid:!!wager,online:mode==='online'&&!spectator,draw:state.winner==='draw',matchPending:series.target>1&&series.winner===null,player,reward:mode==='online'&&!spectator?gameExperience:null});
 if(key!==resultSummaryKey){resultSummaryKey=key;if(tournamentRoom&&!spectator&&series.winner===player&&parent!==window)parent.postMessage({type:'p21-tournament-match-won'},location.origin);if(!dialog.open)dialog.showModal();if(!spectator&&mode!=='training'&&state.winner===player)playVictoryConfetti(dialog);}
}
let headToHead=null,headToHeadKey='';
function paintHeadToHead(){const el=$('matchup').querySelector(':scope>b');if(!el)return;if(mode!=='online'){el.classList.remove('head-to-head');el.textContent='VS';return;}el.classList.add('head-to-head');el.replaceChildren();const score=document.createElement('strong');score.textContent=headToHead?(headToHead.complete?'':'≈ ')+headToHead.wins.join(' : '):'— : —';el.append(score);const gamesLabel=document.createElement('small');gamesLabel.textContent='Партии';el.prepend(gamesLabel);const points=document.createElement('small');points.textContent='Очки '+(headToHead?(headToHead.points||headToHead.wins).join(' : '):'— : —');el.append(points);el.title='Общий счёт встреч · '+labels[kind]+' · бесплатные и на фишки';el.setAttribute('aria-label',headToHead?'Счёт личных встреч: '+headToHead.wins.join(' — ')+(headToHead.draws?', ничьих '+headToHead.draws:''):'Счёт личных встреч загружается');if(headToHead?.draws){const draws=document.createElement('small');draws.textContent='Ничьи: '+headToHead.draws;el.append(draws);}if(headToHead&&!headToHead.complete)el.title+=' · прежняя история уточняется';}
function updateHeadToHead(){
 if(mode!=='online'||!ready){headToHead=null;headToHeadKey='';paintHeadToHead();return;}
 const key=[roomId,kind,series.number,series.round,state.winner].join(':');if(key===headToHeadKey)return;headToHeadKey=key;const gen=generation;
 request({action:'head-to-head',roomId}).then(d=>{if(gen!==generation||headToHeadKey!==key)return;headToHead=d.headToHead||null;paintHeadToHead();}).catch(()=>{if(gen===generation&&headToHeadKey===key){headToHead=null;paintHeadToHead();}});
 paintHeadToHead();
}
function renderSeries(){
 const target=series.target;
 const hasPoints=kind!=='chess'&&(target>1||tournamentRoom);
 const unit=target%10===1&&target%100!==11?'очка':'очков';
 setText('seriesLabel',(spectator?'Просмотр · ':'')+(state?.variant==='sprint'?'Спринт-нарды · '+checkerCount(state):labels[kind]+(state?.variant==='unsporting'?' · Неспортивные':''))+' · ');
 setText('seriesTarget',hasPoints?'До '+target+' '+unit:'');
 setText('seriesScore',target>1?(hasPoints?' · ':'До '+target+' побед · ')+series.wins.join(' : ')+' · партия '+series.round:hasPoints?'':'Одна партия');
}
function renderPlayers(){const actionsParent=kind==='chess'?$('gameControls').querySelector('nav'):$('game').querySelector('.turn-line');let moveActions=$('nardsMoveActions');if(!moveActions){moveActions=document.createElement('div');moveActions.id='nardsMoveActions';$('game').querySelector('.turn-line').append(moveActions);}if(kind==='chess'){actionsParent.append($('clearSelection'),$('bearOff'));}else{moveActions.append($('clearSelection'),$('bearOff'));}updateHeadToHead();const opening=state.phase==='opening';$('game').dataset.kind=kind;brightnessButton.hidden=kind==='chess';if(brightnessButton.hidden)toggleNardsBrightness(false);$('game').dataset.spectator=String(spectator);const soundButton=document.querySelector('#game [data-sound-settings]'),soundParent=$('boardActionIcons');if(soundButton.parentElement!==soundParent){if(kind==='chess')soundParent.append(soundButton);else $('autoRoll').before(soundButton);}if(kind==='chess'){$('flip').before(gameBackgroundButton);gameBackgroundButton.before(reactionButton);reactionButton.after(soundButton);}else{const icons=$('boardActionIcons'),chatButton=icons.querySelector('[data-game-chat]');$('autoRoll').before(reactionButton);reactionButton.before($('undoStep'));if(chatButton)reactionButton.after(chatButton);icons.append(soundButton,gameBackgroundButton,brightnessButton);}const clockParent=$('boardClock'),turnParent=kind==='chess'?clockParent:$('remainingDice').parentElement;if($('turnText').parentElement!==turnParent){if(kind==='chess')turnParent.append($('turnText'));else turnParent.prepend($('turnText'));}if($('clock').parentElement!==clockParent)clockParent.prepend($('clock'));renderSeries();for(const card of $('matchup').querySelectorAll('[data-player]')){const i=Number(card.dataset.player),name=profiles[i];card.classList.toggle('active',!opening&&state.winner===null&&state.turn===i);card.classList.toggle('my-turn',!opening&&state.winner===null&&ready&&!spectator&&mode!=='training'&&i===player&&state.turn===i);card.querySelector('strong').textContent=name;let total=card.querySelector('.player-roll-total');if(kind!=='chess'){if(!total){total=document.createElement('span');total.className='player-roll-total';card.append(total);}const pips=backgammonPipTotals(state,i);total.textContent='⚄ '+pips.rolled+' ('+pips.moved+')';total.title='Выпало (использовано ходами) · дубль считается четырежды';total.setAttribute('aria-label','Выпало: '+pips.rolled+', использовано ходами: '+pips.moved);}else total?.remove();const badge=card.querySelector('i');
 badge.classList.toggle('player-checker',kind!=='chess');
 if(kind==='chess'){
  badge.textContent=Array.from(name)[0]||'?';
 }else if(!badge.firstElementChild){
  const checker=document.createElement('span');
  checker.className=i===0?'checker':'checker black';
  checker.setAttribute('aria-hidden','true');
  badge.replaceChildren(checker);
 }
 card.querySelector('small').textContent=(!spectator&&mode!=='training'&&i===player?'Вы · ':'')+(i===(kind==='chess'?(state.whitePlayer??0):0)?'Белые':'Чёрные')+(opening?' · розыгрыш первого хода':state.winner===null&&state.turn===i?(!spectator&&mode!=='training'&&i===player?' · Ваш ход':' · ходит'):'')+(state.missedTurns?.[i]?' · Пропуски: '+state.missedTurns[i]+'/3':'');if(spectator&&kind!=='chess')card.querySelector('small').textContent=i===0?'Белые':'Чёрные';}}
function renderPlayerClocks(){
 const nards=kind!=='chess',timed=nards?!!deadline&&ready&&state.winner===null:!!timeControl&&!!clockRemaining&&timeControl.seconds>0;
 const now=(mode==='online'?clockSync.now():Date.now());
 for(const card of $('matchup').querySelectorAll('[data-player]')){
  const i=Number(card.dataset.player);let el=card.querySelector('.player-clock');
  if(!el){el=document.createElement('span');el.className='player-clock';card.querySelector('strong').parentElement.append(el);}
  if(el.hidden===timed)el.hidden=!timed;el.classList.toggle('is-waiting',nards&&state.turn!==i);if(!timed)continue;
  const seconds=Math.max(0,Math.ceil((nards?deadline-now:ready&&state.winner===null&&deadline&&state.turn===i&&optimisticRevision===null?Math.min(clockRemaining[i],deadline-now):clockRemaining[i])/1000));
  const warning=nards&&state.turn===i?(seconds<=5?'urgent':seconds<=10?'warning':''):'';
  if(el.dataset.timeWarning!==warning)el.dataset.timeWarning=warning;
  const value=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  if(el.textContent!==value)el.textContent=value;
  const label='Время игрока: '+value;if(el.getAttribute('aria-label')!==label)el.setAttribute('aria-label',label);el.classList.toggle('is-running',ready&&state.winner===null&&state.turn===i);
 }
}
let tournamentReadyState=null;
const tournamentReadyButton=document.createElement('button');
tournamentReadyButton.type='button';
tournamentReadyButton.className='tournament-room-ready';
tournamentReadyButton.hidden=true;
$('boardClock').append(tournamentReadyButton);
window.addEventListener('message',event=>{
 if(event.origin!==location.origin||event.source!==parent||parent===window||event.data?.type!=='p21-tournament-ready-state')return;
 tournamentReadyState=event.data;
 renderClock();
});
tournamentReadyButton.onclick=()=>{
 if(tournamentReadyButton.hidden||tournamentReadyButton.disabled||!tournamentReadyState?.action)return;
 const {action,matchId}=tournamentReadyState;
 parent.postMessage({type:'p21-tournament-ready-action',action,matchId},location.origin);
};
function renderTournamentStartClock(){
 const waiting=tournamentBlocked()||!!tournamentRoom?.nextGameAt;
 const clock=$('clock');
 $('boardClock').classList.toggle('is-tournament-waiting',waiting);
 const readyAction=tournamentReadyState?.matchId===tournamentRoom?.matchId?tournamentReadyState:null;
 tournamentReadyButton.hidden=!waiting||spectator||!readyAction?.action;
 if(!tournamentReadyButton.hidden){
  tournamentReadyButton.disabled=readyAction.disabled;
  tournamentReadyButton.textContent=readyAction.voted?'Ждём готовности соперника':'Я готов';
 }
 if(!waiting)return false;
 const {cancelled,startsAt,nextGameAt,round}=tournamentRoom;
 const start=nextGameAt??startsAt;
 const seconds=start==null?0:Math.max(0,Math.ceil((start-Date.now()-clockOffset)/1000));
 let label='Ждём запуска партии сервером';
 if(cancelled)label='Турнир отменён';
 else if(start==null)label='Ждём, пока определится соперник';
 else if(seconds>0){
  if(nextGameAt!=null||series.round>1)label='До следующей партии';
  else if(round>1)label='Перерыв перед новым раундом';
  else label='До старта первой партии';
 }
 $('turnText').dataset.mine='false';
 setText('turnText',label);
 clock.hidden=cancelled||start==null||seconds===0;
 if(!clock.hidden)setText('clock',Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'));
 return true;
}
function renderClock(){if(document.hidden||!state||!mode)return;if(renderTournamentStartClock())return;renderPlayerClocks();const opening=state.phase==='opening',openingTie=opening&&state.roll?.length===2;const mine=!opening&&state.winner===null&&ready&&!spectator&&(mode==='training'||state.turn===player);turnStartSound.update({context:[roomId,mode,series.number,series.round,kind].join(':'),active:ready&&state.winner===null&&mode!=='training'&&!spectator,mine});if($('turnText').dataset.mine!==String(mine))$('turnText').dataset.mine=String(mine);setText('turnText',state.winner!==null?'Партия завершена':!ready?'Ждём соперника':opening?(boardDice.busy?'Розыгрыш первого хода…':openingTie?'Равные зары — переброс':'Кто ходит первым?'):spectator?'Ход: '+profiles[state.turn]:mine?'Ваш ход':'Ход: '+profiles[state.turn]);const clockHidden=!deadline||state.winner!==null||!ready;const hideClock=clockHidden||kind!=='chess';if($('clock').hidden!==hideClock)$('clock').hidden=hideClock;clockWarning.update({seconds:deadline?Math.max(0,Math.ceil((deadline-((mode==='online'?clockSync.now():Date.now())))/1000)):null,active:!clockHidden,sound:mine,key:[roomId,series.number,series.round,state.ply,state.turn].join(':')});if(deadline&&state.winner===null&&ready){const left=Math.max(0,Math.ceil((deadline-((mode==='online'?clockSync.now():Date.now())))/1000));if(timeControl){setText('clock',timeControl.label);}else setText('clock',Math.floor(left/60)+':'+String(left%60).padStart(2,'0'));if(left===0&&mode==='solo'){expireTurn(state);recordWin(series,state.winner,state.scores?.[state.winner]||1);deadline=state.winner===null?Date.now()+turnLimitSeconds(state,Number($('turnSeconds').value))*1000:null;selected=null;render();scheduleBot();}}}
const trickControls=document.createElement('section');
trickControls.className='nards-trick-controls';
trickControls.hidden=true;
trickControls.setAttribute('aria-label','Правила текущего куша');
$('boardArea').after(trickControls);
const trickLabels={
 backward:'Дай заднюю · свои шашки на 1 назад',
 opponent:'Я за тебя · шашки соперника на 2 вперёд',
 return:'Возврат отправителю · первой тройкой можно вернуть чужую одиночную шашку',
 rewind:'Не было такого · выберите, как сыграть четвёрки',
 swap:'Поменялись · можно обменять одиночные шашки на расстоянии 5 пунктов',
 stash:'Заначка · шестёрки можно сыграть или сохранить'
};
function renderTrickControls(){
 const show=state?.variant==='unsporting'&&state.winner===null;
 trickControls.hidden=!show;
 if(!show){trickControls.dataset.key='';return;}
 const options=canMove()?unsportingActions(state):[];
 const label=trickLabels[state.trick]||(state.reserveTurn&&state.phase==='moving'?'В ходу шестёрки из заначки':'');
 const reserve=state.sixReserve;
 const waitingForReserve=autoRollEnabled&&options.some(move=>move.type==='use-sixes');
 const key=JSON.stringify([label,reserve,options,waitingForReserve]);
 if(key===trickControls.dataset.key)return;
 trickControls.dataset.key=key;
 trickControls.toggleAttribute('data-actionable',options.length>0);
 const name=document.createElement('strong');
 name.textContent=label||'Заначка шестёрок';
 const count=document.createElement('small');
 count.textContent='⚅ Белые: '+reserve[0]+' · Чёрные: '+reserve[1];
 trickControls.replaceChildren(name,count);
 if(!options.length)return;
 const actions=document.createElement('div');
 for(const move of options){
  const button=document.createElement('button');button.type='button';
  button.textContent=({ 'stash-six':'Спрятать одну ⚅','rewind-turn':'Отменить ход соперника','keep-fours':'Сыграть четвёрки' })[move.type]||'Сыграть '+move.count+' ⚅ до броска';
  button.onclick=()=>send(move);
  actions.append(button);
 }
 trickControls.append(actions);
 if(waitingForReserve){
  const hint=document.createElement('small');
  hint.textContent='Автобросок через '+(reserveAutoRollDelay/1000)+' сек.';
  trickControls.append(hint);
 }
}
function renderControls(deferBoard=false){$('again').disabled=busy||mode==='online'&&['short','long','chess'].includes(kind)&&rematchReady[player];if(premove)queueMicrotask(runPremove);reactionSquarePicker.update();if(!state)return;replayUI?.render();for(const b of document.querySelectorAll('[data-equipment]')){b.disabled=!!roomEquipment;b.hidden=!!roomEquipment;b.title=roomEquipment?'В этой комнате используется инвентарь хозяина':'';}if(kind!=='chess'&&boardDice.update(state,{context:roomId+':'+series.number+':'+series.round+':'+kind,flipped,size:equipment.nardsDiceSize})&&!deferBoard)renderBoard();const can=canMove(),nards=kind!=='chess';$('flip').hidden=nards;const resignButton=document.querySelector('[data-resign]');const resignLabel=state.resignOffer?.player===player?'Сдача предложена':'Сдаться';if(resignButton.textContent!==resignLabel)resignButton.textContent=resignLabel;resignButton.hidden=spectator||mode==='training';document.querySelector('[data-draw]').hidden=!!tournamentRoom||spectator||mode==='training';document.querySelector('[data-resign]').disabled=busy||state.winner!==null&&wager?.status!=='playing';document.querySelector('[data-draw]').disabled=busy||state.winner!==null||state.drawUsed[player]||state.drawOffer!==null;$('roll').hidden=!nards||!['opening','roll'].includes(state.phase)||state.winner!==null||spectator;$('roll').disabled=tournamentBlocked()||boardDice.busy||busy||!ready||mode==='solo'&&state.turn!==player||mode!=='training'&&state.phase!=='opening'&&state.turn!==player;boardDice.element.dataset.canRoll=String(!$('roll').hidden&&!$('roll').disabled);setText('roll',state.phase==='opening'?(state.roll?.length===2?'Перебросить зары':'Разыграть первый ход'):'Бросить кубики');autoRollController.update({delay:state.phase==='opening'?1500:unsportingActions(state).some(move=>move.type==='use-sixes')?reserveAutoRollDelay:250,enabled:autoRollEnabled&&nards&&!spectator,canRoll:!$('roll').hidden&&!$('roll').disabled&&(mode==='training'||state.turn===player),key:[generation,roomId,series.number,series.round,kind,state.ply,state.turn,state.rollCount,state.phase].join(':')});$('clearSelection').hidden=selected===null&&!premove||!(can||canPremove());if($('boardActionIcons').hidden)$('boardActionIcons').hidden=false;$('autoRoll').hidden=!nards;$('chessHistory').hidden=true;$('autoRoll').disabled=tournamentBlocked()||state.winner!==null||!ready;$('undoStep').hidden=!nards||spectator||state.allowUndo===false;$('undoStep').disabled=!can||!canUndoBackgammon(state);$('fromBar').hidden=!nards||!can||!state.bar?.[state.turn];$('fromBar').setAttribute('aria-pressed',String(selected===-1));if(nards&&state.bar?.[state.turn])$('fromBar').textContent='\u0412\u0432\u0435\u0441\u0442\u0438 \u0441 \u0431\u0430\u0440\u0430 \u00b7 '+state.bar[state.turn];$('bearOff').hidden=!nards||!can||selected===null||!backgammonDestinations(state).some(m=>m.from===selected&&m.to===24);$('claimDraw').hidden=kind!=='chess'||!can||!claimable(state);$('undo').hidden=$('repeat').hidden=mode!=='training';$('undo').disabled=$('repeat').disabled=boardDice.busy||!checkpoint;$('exportPgn').hidden=true;setText('hint',premove?'Предход: '+premove.from+' → '+premove.to+' · нажмите поле или кнопку отмены':canPremove()?'Можно выбрать предход: фигуру и поле назначения':busy?'Подтверждаем ход…':spectator?'Просмотр партии · вы не занимаете место игрока':state.winner!==null?'Партия завершена':mode==='solo'&&state.turn!==player?'Компьютер выбирает ход…':nards?state.message+(state.off?' · выведено '+state.off.join(':'):''):selected&&!legalMoves(state).some(m=>m.from===selected)?'У выбранной фигуры сейчас нет допустимых ходов':state.message+' · выберите фигуру и поле');
 const jackpotNotice=$('game').querySelector('[data-nards-jackpot]');
 if(jackpotNotice)jackpotNotice.hidden=!(nards&&mode==='online');
 if(nards&&mode==='online'){
  let notice=$('game').querySelector('[data-nards-jackpot]');
  if(!notice){notice=document.createElement('button');notice.type='button';notice.dataset.nardsJackpot='';$('hint').after(notice);}
  const award=verifiedNardsJackpot(state);
  notice.onclick=()=>showNardsJackpot();
  if(!boardDice.busy&&award&&award.id===pendingJackpotId&&award.rollCount===state.rollCount)announceNardsJackpot(award,{player,spectator});
  notice.textContent=award?'🎰 '+(profiles[award.player]||'Игрок')+' · '+award.face+':'+award.face+' три раза подряд!'+(award.amount?' Билет на покерный турнир за 1000 ₽ зачислен.':' Джекпот!'):'🎰 Правила джекпота';
 }
 renderTrickControls();
 paintRemainingDice($('remainingDice'),state,boardDice.busy);$('dice').replaceChildren();if(nards&&state.roll.length===2){const summary=document.createElement('span');summary.className='dice-summary'+(boardDice.busy?' is-casting':'');summary.textContent=boardDice.busy?'Кости летят…':state.roll.join(' + ')+(state.dice.length?' · осталось ходов: '+state.dice.length:'');if(!boardDice.busy&&isOpeningThrow(state))summary.textContent='Первый ход · белые: '+state.roll[0]+' · чёрные: '+state.roll[1]+(state.roll[0]===state.roll[1]?' · переброс':state.turn===0?' · начинают белые':' · начинают чёрные');if(state.reserveTurn&&state.phase==='moving')summary.textContent='Из заначки · осталось: '+state.dice.length;else if(!boardDice.busy&&state.roll[0]===state.roll[1]&&state.phase!=='opening')summary.textContent='Дубль '+state.roll[0]+' · осталось ходов: '+state.dice.length;$('dice').append(summary);}

 renderHistory();}
function renderHistory(){setTextInHistoryTitle();if(!state||!$('history').open)return;const history=$('history').querySelector('div'),text=kind==='chess'?state.moves.map((m,i)=>(i%2===0?Math.floor(i/2+1)+'. ':'')+m.san+(i%2?'\n':' ')).join(''):backgammonRollHistory(state).map((r,i)=>{if(r.opening)return(i+1)+'. Первый бросок · Белые: '+r.dice[0]+' · Чёрные: '+r.dice[1]+(r.dice[0]===r.dice[1]?' · переброс':'');const color=r.player===0?'Белые':'Чёрные',name=profiles[r.player]||color;return(i+1)+'. '+name+(name===color?'':' ('+color.toLowerCase()+')')+': '+r.dice.join(' и ')+(r.dice[0]===r.dice[1]?' · дубль':'');}).join('\n');if(history.textContent===text)return;const follow=history.scrollHeight-history.scrollTop-history.clientHeight<24;history.textContent=text;if(follow)history.scrollTop=history.scrollHeight;}
function setTextInHistoryTitle(){const summary=$('history').querySelector('summary'),text=kind==='chess'?'История ходов':'История бросков';if(summary.textContent!==text)summary.textContent=text;}
$('history').addEventListener('toggle',()=>{renderHistory();$('chessHistory').setAttribute('aria-expanded',String($('history').open));});
$('chessHistory').onclick=()=>{$('history').open=!$('history').open;};
function renderBoard(transition){if(!state)return;const flairOrigin=nardsFlair.capture(state);const animationEpoch=settleMoveAnimation(),transitionRevision=Number.isInteger(transition?.revision)?transition.revision:revision,animateKey=transition?roomId+':'+transitionRevision+':'+JSON.stringify(transition.lastMove):'',animate=transition?.lastMove&&animateKey!==lastAnimationKey&&!document.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches;let origin=null,markup='';if(animate){const m=transition.lastMove,el=kind==='chess'?$('chessBoard').querySelector('[data-square="'+m.from+'"] .piece'):[...$('nardsBoard').querySelectorAll('[data-point="'+m.from+'"] .checker')].at(-1);if(el){origin=el.getBoundingClientRect();markup=el.outerHTML;}}
 const effectMove=animate?transition.lastMove:null,capturedEffects=nardsEffects.capture(state,effectMove);
 $('chessBoard').hidden=kind!=='chess';$('nardsBoard').hidden=kind==='chess';$('nardsFrame').hidden=kind==='chess';const legal=canMove()?(kind==='chess'?legalMoves(state):backgammonDestinations(state)):[];
 if(kind==='chess')paintChessSquares({container:$('chessBoard'),chess:new Chess(state.fen),flipped,selected,premove,lastMove:state.lastMove,legal,enabled:canMove()||canPremove(),style:prizeChess||equipment.pieces,pieceSVG,pieceNames,onSquare:chessClick});
 else{for(const [side,id]of [[0,'nardsStoreLeft'],[1,'nardsStoreRight']]){const who=side===0?(flipped?0:1):(flipped?1:0),count=state.off?.[who]||0,store=$(id);paintStorage(store,who,count,equipment.nardsHome,equipment.nardsHomeFull,checkerCount(state));}layoutNardsHomes($('nardsFrame'),$('nardsStoreLeft'),$('nardsStoreRight'),equipment.nardsHome==='none');const container=$('nardsBoard');container.replaceChildren();container.append(createSurfaceHalf('left'),createSurfaceHalf('right'));for(let row=0;row<2;row++)for(let col=0;col<12;col++){const boardRow=flipped?1-row:row,boardCol=flipped&&!state.sprintShortRules?11-col:col;const point=boardRow===0?11-boardCol:12+boardCol,n=state.points[point],b=document.createElement('button');b.className='point'+(row?' bottom':'')+(col%2?' light-point':'');b.dataset.point=point;b.style.gridRow=row+1;b.style.gridColumn=col+1+(col>=6?1:0);b.style.setProperty('--nards-tip-gap',[50.3,54.5,60.1,60.1,54.5,50.3][col%6]+'%');b.style.setProperty('--stack-steps',Math.max(1,Math.abs(n)-1));b.style.setProperty('--stack-space','100cqh');b.classList.toggle('has-stack',Math.abs(n)>1);b.append(createPointBlade());b.disabled=!canMove();b.classList.toggle('selected',selected===point);b.classList.toggle('legal',legal.some(m=>m.from===selected&&m.to===point));b.setAttribute('aria-pressed',String(selected===point));b.classList.toggle('last-from',state.lastMove?.from===point);b.classList.toggle('last-to',state.lastMove?.to===point);const targets=legal.filter(m=>m.from===selected&&m.to===point);b.setAttribute('aria-label','Пункт '+(point+1)+(n?' · '+(n>0?'белых ':'чёрных ')+Math.abs(n):' · пусто'));const number=document.createElement('span');number.className='number';number.textContent=point+1;b.append(number);for(let i=0;i<Math.abs(n);i++){const checker=document.createElement('span');checker.className='checker'+(n<0?' black':'');checker.style.setProperty('--stack-index',i);if(i===Math.abs(n)-1){checker.classList.toggle('is-movable',canMove()&&legal.some(m=>m.from===point));checker.classList.toggle('is-picked',selected===point);checker.classList.toggle('is-last',state.lastMove?.to===point);}b.append(checker);}if(targets.length){const target=document.createElement('span');target.className='move-target';target.setAttribute('aria-hidden','true');target.textContent=[...new Set(targets.map(m=>m.die))].join('/');b.append(target);b.setAttribute('aria-label',b.getAttribute('aria-label')+' \u00b7 \u043a\u043e\u0441\u0442\u044c '+target.textContent);}b.onclick=()=>nardsClick(point);container.append(b);}const bar=document.createElement('div');bar.className='bar';decorateCenterSpine(bar);for(let p=0;p<2;p++){const b=document.createElement('button');const disc=document.createElement('span');disc.className='checker nards-bar-checker'+(p===1?' black':'');disc.setAttribute('aria-hidden','true');b.append(disc);if(state.bar[p]>1){const count=document.createElement('small');count.className='nards-bar-count';count.textContent=state.bar[p];b.append(count);}b.dataset.count=state.bar[p];b.dataset.color=p===0?'white':'black';b.setAttribute('aria-pressed',String(selected===-1&&state.turn===p));b.title=(p===0?'Белые':'Чёрные')+' · бар';b.setAttribute('aria-label',b.title+' '+state.bar[p]);b.disabled=!canMove()||state.turn!==p||!state.bar[p];b.classList.toggle('selected',selected===-1&&state.turn===p);b.onclick=()=>{selected=selected===-1?null:-1;renderBoard();renderControls();};bar.append(b);}container.append(bar);}
 nardsFlair.paint(state,{room:roomId||mode+':'+kind,origin:flairOrigin});
 nardsEffects.paint(state,{context:[roomId,mode,kind,series.number,series.round].join(':'),move:effectMove,captured:capturedEffects,rolling:boardDice.busy});
 memeAnimator.update(state,equipment.pieces);
 if(animate){lastAnimationKey=animateKey;if(origin){const m=transition.lastMove,target=kind==='chess'?$('chessBoard').querySelector('[data-square="'+m.to+'"]'):$('nardsBoard').querySelector('[data-point="'+m.to+'"]');if(target){const to=target.getBoundingClientRect(),area=$('boardArea').getBoundingClientRect(),layer=$('moveAnimation');layer.replaceChildren();layer.style.cssText='left:'+(origin.x-area.x)+'px;top:'+(origin.y-area.y)+'px;width:'+origin.width+'px;height:'+origin.height+'px';layer.innerHTML=markup;const animation=layer.animate([{transform:'translate(0,0)',opacity:1},{transform:'translate('+(to.x-origin.x)+'px,'+(to.y-origin.y)+'px)',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.7,.2,1)'});const finalPiece=kind==='chess'?target.querySelector('.piece'):[...target.querySelectorAll('.checker')].at(-1);animatedPiece=finalPiece;if(finalPiece)finalPiece.style.visibility='hidden';animation.onfinish=()=>{if(animationEpoch!==boardAnimationEpoch)return;layer.replaceChildren();if(finalPiece)finalPiece.style.visibility='';animatedPiece=null;};}}}
}
function chooseMove(moves,callback){if(moves.length===1){callback(moves[0]);return;}const d=$('promotion');d.querySelector('h2').textContent=kind==='chess'?'Превращение пешки':'Выберите кость';d.querySelector('p').textContent=kind==='chess'?'Во что превратить пешку?':'Оба значения позволяют это перемещение';const box=d.querySelector('div');box.replaceChildren();for(const move of moves){const b=document.createElement('button');if(kind==='chess'){b.innerHTML=pieceSVG(move.promotion,canPremove()?ownChessColor():state.turn===(state.whitePlayer??0)?'w':'b',prizeChess||equipment.pieces);b.setAttribute('aria-label',pieceNames[move.promotion]);}else b.textContent=move.path?move.path.map(m=>m.die).join(' + '):String(move.die);b.onclick=()=>{d.close();callback(move);};box.append(b);}d.showModal();}
function commitChessMove(m){const move={type:'move',from:m.from,to:m.to,...(m.promotion?{promotion:m.promotion}:{})};if(!claimable(state)&&canClaimMove(state,m)){confirmAction('Можно заявить ничью','Этот ход создаёт третье повторение позиции или завершает 50 ходов без взятий и движения пешек.','Заявить ничью',()=>send({type:'draw-claim',move}));$('confirm').querySelector('[data-no]').textContent='Сделать ход';$('confirm').querySelector('[data-no]').onclick=()=>{$('confirm').close();send(move);};}else send(move);}
function chessClick(square){if(canPremove()){
 const chess=new Chess(state.fen),piece=chess.get(square),color=ownChessColor();
 if(selected&&premoveTargets(chess,selected,color).includes(square)){
 const from=selected,pawn=chess.get(from),gen=generation,fen=state.fen;
 const save=move=>{if(gen!==generation||state?.fen!==fen||!canPremove())return;premove=move;selected=null;renderBoard();renderControls();};
 if(pawn.type==='p'&&[1,8].includes(Number(square[1])))chooseMove(['q','r','b','n'].map(promotion=>({from,to:square,promotion})),save);
 else save({from,to:square});return;
 }
 premove=null;selected=piece?.color===color&&selected!==square?square:null;renderBoard();renderControls();return;
 }if(!canMove())return;const legal=legalMoves(state),options=legal.filter(m=>m.from===selected&&m.to===square);if(options.length){chooseMove(options,commitChessMove);return;}const piece=new Chess(state.fen).get(square),color=state.turn===(state.whitePlayer??0)?'w':'b';selected=selected===square?null:piece?.color===color?square:null;renderBoard();renderControls();}
function nardsClick(point){if(!canMove())return;const legal=backgammonDestinations(state),options=legal.filter(m=>m.from===selected&&m.to===point);if(options.length){chooseMove(options,m=>send({type:'move',...m}));return;}selected=selected===point?null:legal.some(m=>m.from===point)?point:null;renderBoard();renderControls();}
function clearBoardSelection(){if(selected===null&&!premove)return;premove=null;selected=null;renderBoard();renderControls();}
$('clearSelection').onclick=clearBoardSelection;$('fromBar').onclick=()=>{if(!canMove()||!state.bar?.[state.turn])return;selected=selected===-1?null:-1;renderBoard();renderControls();};$('undoStep').onclick=()=>send({type:'undo-step'});
$('boardArea').addEventListener('click',e=>{if(!e.target.closest('.point,.square,.bar,button'))clearBoardSelection();});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||document.querySelector('dialog[open]'))return;if(selected!==null||premove){e.preventDefault();clearBoardSelection();}else if(parent!==window){e.preventDefault();exit();}});
$('bearOff').onclick=()=>chooseMove(backgammonDestinations(state).filter(m=>m.from===selected&&m.to===24),m=>send({type:'move',...m}));$('roll').onclick=()=>send({type:'roll'});$('flip').onclick=()=>{flipped=!flipped;renderBoard();renderControls();};$('claimDraw').onclick=()=>send({type:'draw-claim'});
$('undo').onclick=()=>{if(mode!=='training'||!checkpoint||boardDice.busy)return;boardDice.reset();state=structuredClone(checkpoint.before);if(checkpoint.beforeSeries)series=structuredClone(checkpoint.beforeSeries);selected=null;render();};$('repeat').onclick=()=>{if(mode!=='training'||!checkpoint||boardDice.busy)return;if(checkpoint.move.type==='roll')boardDice.replay();state=structuredClone(checkpoint.before);if(checkpoint.beforeSeries)series=structuredClone(checkpoint.beforeSeries);action(state,state.turn,checkpoint.move,checkpoint.dice);if(state.winner!==null)recordWin(series,state.winner,state.scores?.[state.winner]||1);selected=null;render();};
$('exportPgn').onclick=()=>{if(kind!=='chess'||!state)return;const url=URL.createObjectURL(new Blob([chessPGN(state,profiles)],{type:'application/x-chess-pgn;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='two-aces-'+(roomId||'chess')+'.pgn';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
function hasNardsResignChoices(){return ['short','long'].includes(kind)&&wager?.status==='playing'&&Math.max(wager.marsMultiplier??1,wager.koksMultiplier??1)>1;}
function chooseNardsResignation(callback=move=>send(move),leave=false){
 const d=document.createElement('dialog');d.className='nards-resign-dialog';d.setAttribute('aria-label','Выберите вариант сдачи');
 const heading=document.createElement('h2');heading.textContent=leave?'Выйти и сдаться?':'Сдаться?';
 const note=document.createElement('p');note.textContent='За 1 или 2 очка нужно согласие соперника; до ответа оставайтесь в игре. За 3 очка сдача немедленная. После сдачи матч завершится; неиспользованный резерв вернётся. Комиссия — '+(wager.feePercent??5)+'% фактического банка.';
 d.append(heading,note);const gen=generation;
 for(const [resignKind,label,multiplier,points]of [['single','По обычной ставке',1,1],['mars','С марсом',wager.marsMultiplier??1,2],['koks','С коксом',wager.koksMultiplier??1,3]]){
  const stake=Math.ceil(wager.stake*Math.round(multiplier*100)/100),button=document.createElement('button');button.type='button';button.dataset.resignKind=resignKind;
  button.textContent=label+' · '+stake.toLocaleString('ru-RU')+' фишек (×'+multiplier+') · '+points+' '+(points===1?'очко':'очка');
  button.disabled=points<3&&!!state?.resignOffer;
  button.onclick=()=>{d.close();if(gen!==generation)return;if(points<3)send({type:'resign-offer',points});else callback({type:'resign',resignKind});};d.append(button);
 }
 const cancel=document.createElement('button');cancel.type='button';cancel.textContent='Продолжить игру';cancel.onclick=()=>d.close();d.append(cancel);d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);d.showModal();cancel.focus();
}
function tournamentResignDialog(title,text,choices){
 const dialog=document.createElement('dialog');
 dialog.className='nards-resign-dialog';
 dialog.setAttribute('aria-label',title);
 dialog.append(cell('h2',title),cell('p',text));
 for(const [label,callback] of choices){
  const button=cell('button',label);
  button.type='button';
  button.onclick=()=>{dialog.close();callback?.();};
  dialog.append(button);
 }
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 document.body.append(dialog);
 dialog.showModal();
 return dialog;
}
function checkTournamentResignation(){
 const offer=mode==='online'&&!spectator&&(state?.winner===null||wager?.status==='playing')?state?.resignOffer:null;
 if(!offer||offer.player===player){
  incomingResignation?.close();
  incomingResignation=null;
  return;
 }
 if(incomingResignation?.open)return;
 const points=offer.points;
 incomingResignation=tournamentResignDialog('Соперник предлагает сдаться',
  'Если принять, вы получите '+points+' '+(points===1?'очко':'очка')+'.',
  [['Принять',()=>send({type:'resign-accept',points})],['Отклонить',()=>send({type:'resign-decline',points})]]);
 incomingResignation.addEventListener('cancel',event=>event.preventDefault());
}
document.querySelector('[data-resign]').onclick=()=>{
 if(mode==='online'&&['short','long'].includes(kind)){
  if(hasNardsResignChoices()){chooseNardsResignation();return;}
  const pending=state?.resignOffer?.player===player;
  tournamentResignDialog('Сдаться в партии?',pending
   ?'Предложение отправлено. Можно дождаться ответа или закончить партию сразу.'
   :'Сдача за 3 очка завершает партию сразу. Для сдачи за 1 или 2 очка нужно согласие соперника.',[
   ['Сдаться сразу · 3 очка',()=>send({type:'resign'})],
   ...(!pending?[1,2].map(points=>['Предложить '+points+' '+(points===1?'очко':'очка'),()=>send({type:'resign-offer',points})]):[]),
   ['Закрыть']
  ]);
  return;
 }
 if(hasNardsResignChoices()){chooseNardsResignation();return;}confirmAction('Сдаться?',(['short','long'].includes(kind)?'Сопернику будет засчитан кокс — 3 очка.'+(wager?' Матч завершится, ставка рассчитывается по коэффициенту кокса ×'+(wager.koksMultiplier??1)+'.':''):'Сопернику будет засчитана победа в этой партии.'),'Сдаться',()=>send({type:'resign'}));};document.querySelector('[data-draw]').onclick=()=>confirmAction('Предложить ничью?','Партия завершится вничью, только если соперник согласится.','Предложить',()=>send({type:'draw-offer'}));
function checkDrawOffer(){if(!state||spectator||state.winner!==null||state.drawOffer===null||state.drawOffer===player||mode==='training'){if(offerShown){if($('confirm').open)$('confirm').close();offerShown='';}return;}const key=roomId+':'+series.number+':'+series.round+':'+state.drawOffer;if(key===offerShown)return;offerShown=key;confirmAction('Соперник предлагает ничью',profiles[state.drawOffer]+' предлагает завершить партию без победителя.','Принять ничью',()=>send({type:'draw-accept'}));$('confirm').querySelector('[data-no]').textContent='Продолжить игру';$('confirm').querySelector('[data-no]').onclick=()=>{$('confirm').close();send({type:'draw-decline'});};}
$('again').onclick=async()=>{if(tournamentRoom)return;if(busy||spectator||wager&&wager.status!=='playing')return;if(!await ensureGameParticipation())return;if(mode==='online'){busy=true;const gen=generation;try{const d=await request({action:'rematch',roomId,revision});if(gen===generation)adopt(d);}catch(e){if(gen===generation)error(e.message);}finally{if(gen===generation){busy=false;renderBoard();renderControls();}}}else{boardDice.reset();clearTimeout(botTimer);bot?.terminate();bot=null;botPending=false;botJob++;series=nextMatch(series);state=createGame(kind,{variant:state.variant,sprintCheckers:state.sprintCheckers,allowUndo:state.allowUndo!==false});resetLocalClock();selected=null;checkpoint=null;offerShown='';render();scheduleBot();}};
function cell(tag,text){const e=document.createElement(tag);e.textContent=text;return e;}
async function loadRanking(){const gen=++rankGeneration;document.querySelectorAll('[data-rank-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rankMode===rankMode)));document.querySelectorAll('[data-rank-kind]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rankKind===rankKind)));setText('rankingStatus','Загружаем…');$('rankRetry').hidden=true;for(const id of ['ownStats','rankRivals','rankList','rankHistory'])$(id).replaceChildren();try{const d=await request({action:'ranking',discipline:rankKind,ratingMode:rankMode});if(gen!==rankGeneration||!$('ranking').open)return;setText('rankingStatus',d.legacyUnresolved?'Не удалось распределить часть прежних результатов: '+d.legacyUnresolved+'. Новые партии учитываются раздельно.':'');setText('ownStats','Моя статистика · '+(rankMode==='paid'?'на фишки':'бесплатные')+(d.self.rank?' · место '+d.self.rank:'')+': '+d.self.wins+' побед · '+d.self.losses+' поражений · '+(d.self.wins+d.self.losses?Math.round(d.self.wins/(d.self.wins+d.self.losses)*100):0)+'% побед · Р '+Number(d.self.ratingScore||0).toFixed(2));paintRivalries($('rankRivals'),d);const head=document.createElement('div');head.className='rank-row';['#','Игрок','И','П','Пор','Р'].forEach(s=>head.append(cell('b',s)));$('rankList').append(head);for(const row of d.ranking){const el=document.createElement('div');el.className='rank-row'+(row.self?' self':'');[row.rank,row.name+(row.self?' · Вы':''),row.wins+row.losses,row.wins,row.losses,Number(row.ratingScore||0).toFixed(1)].forEach(s=>el.append(cell('span',s)));$('rankList').append(el);}if(!d.ranking.length)$('rankList').append(cell('p',rankMode==='paid'?'Пока нет завершённых партий на фишки.':'Пока нет завершённых бесплатных партий.'));for(const h of d.history.filter(h=>h.result!=='draw'))$('rankHistory').append(cell('p',new Date(h.finishedAt).toLocaleDateString('ru-RU')+' · '+h.opponent+' · '+({win:'Победа',loss:'Поражение',draw:'Ничья'}[h.result])+' · '+h.score.join(' : ')));if(!d.history.some(h=>h.result!=='draw'))$('rankHistory').append(cell('p','Здесь появятся ваши партии с другими игроками.'));}catch(e){if(gen===rankGeneration){setText('rankingStatus',e.message);$('rankRetry').hidden=false;}}}
for(const b of document.querySelectorAll('[data-rank]'))b.onclick=()=>{rankKind=kind;rankMode=wager?'paid':'free';if(!$('ranking').open)$('ranking').showModal();loadRanking();};for(const b of document.querySelectorAll('[data-rank-kind]'))b.onclick=()=>{rankKind=b.dataset.rankKind;loadRanking();};for(const b of document.querySelectorAll('[data-rank-mode]'))b.onclick=()=>{rankMode=b.dataset.rankMode;loadRanking();};$('rankRetry').onclick=loadRanking;$('ranking').addEventListener('close',()=>{rankGeneration++;if(parent!==window&&new URLSearchParams(location.search).get('ranking')==='1')parent.postMessage({type:'p21-board-games-close'},location.origin);});
chooseKind(kind);applyEquipment(equipment);
async function initialize(){try{if(!await ensureGameVersion())return;const d=await gameEntryRead(request,{action:'access'});if(!d.allowed)throw Error('Доступ закрыт');try{prizeKit=(await parent.pokerSocialRequest('player-hall',{action:'get'})).hall.collections?.kit||{}}catch{}heroLevel=Number.isFinite(d.level)?d.level:1;heroNick=String(d.nick||'Вы').trim()||'Вы';if(d.equipment)applyEquipment(d.equipment);clockTimer=setInterval(renderClock,1000);if(initialParams.get('watch')){await join(initialParams.get('watch'),true);return;}$('access').hidden=true;if(initialParams.get('equipment')==='1'){
 $('equipment').addEventListener('close',exit,{once:true});
 openEquipment(initialParams.get('tab'));
 return;
}
$('lobby').hidden=false;mountGameResume({container:$('boardSetupMode').parentElement,request,resume:async code=>{if(!await ensureGameVersion({roomId:code}))return;stop();const gen=generation;const data=await request({action:'room',roomId:code});if(gen!==generation)return;mode='online';adopt(data);schedulePoll(0);}});const params=new URLSearchParams(location.search);if(!params.get('watch')&&!params.get('room')&&pendingCreate()){await recoverPendingCreate();return;}if(params.get('watch'))join(params.get('watch'),true);else if(params.get('room'))join(params.get('room'));else if(params.get('ranking')==='1'){rankKind=kind;rankMode=params.get('rankMode')==='paid'?'paid':'free';$('ranking').showModal();loadRanking();}}catch(e){$('access').querySelector('h1').textContent='Игровой стол пока закрыт';$('access').querySelector('p').textContent=e.message;}}
initialize();
window.PokerBoardGames={inspect:()=>({mode,kind,player,spectator,ready,roomId,revision,state:state?structuredClone(state):null,series:structuredClone(series),tournament:tournamentRoom?{...tournamentRoom}:null,equipment:{...equipment},personalEquipment:{...personalEquipment},roomEquipment:roomEquipment?{...roomEquipment}:null,wager:wager?{...wager}:null,busy})};
window.addEventListener('message',e=>{if(parent!==window&&e.source===parent&&e.origin===location.origin&&e.data?.type==='p21-board-games-request-close')exit();});
window.addEventListener('pagehide',event=>{if(event.persisted){clearTimeout(pollTimer);if(pollInFlight){pollInFlight.cancelled=true;pollInFlight.controller.abort();pollInFlight=null;}boardDice.reset();return;}stop();nardsFlair.dispose();gameReactions.dispose();gameChat.dispose();memeAnimator.dispose();clearInterval(clockTimer);});window.addEventListener('pageshow',event=>{if(event.persisted){if(state)render();resumeOnline();}});window.addEventListener('online',resumeOnline);document.addEventListener('visibilitychange',()=>{if(document.hidden)boardDice.settle();else resumeOnline();});
