(function () {
  'use strict';
  var dialog,detail,data,selection,busy=false,generation=0,request=0,tab='room',filter='all',camera='wide',space='hall',garageFocus='',garageVehicle=0,editingShelf=null,loungeFocus='',loungeDraft=null,hallReturn=null,loungeLive=null;
  var labels={cups:'Кубки',achievements:'Достижения',seasons:'Сезоны'};
  var startRoomPending = false, startRoomValue = null;
  function startRoomControl(garage = false) {
    if (!data || !data.self || data.guest || tab !== 'room') return '';
    const goal=data.collections?.prestige?.goals?.[0]
    const shortcut=goal?'<button type="button" data-villa-collections data-prize-path>'+
      (garage?'Мои цели ↗<small>'+esc(goal.title)+' · ещё&nbsp;'+goal.remaining+'</small>':'Мои цели · '+esc(goal.title)+' · осталось '+goal.remaining)+'</button>':''
    const status='<span data-villa-start-room-status role="status"></span>';
    const label=garage?'<span data-start-label></span>'+status:'Открывать виллу здесь';
    return '<div class="villa-start-room"><button type="button" data-villa-start-room aria-pressed="false">'+label+'</button>'+shortcut+(garage?'':status)+'</div>';
  }
  function syncStartRoomControl() {
    if (!dialog || !data) return;
    dialog.querySelectorAll('[data-villa-start-room]').forEach(function(button){
      var selected = startRoomValue === space;
      button.setAttribute('aria-pressed', String(selected));
      button.disabled = startRoomPending;
      const label=button.querySelector('[data-start-label]');
      if (label) {
        label.textContent = (selected ? '★ ' : '☆ ') + 'Старт в гараже';
        button.setAttribute('aria-label','Открывать виллу с гаража');
      } else {
        button.textContent = space === 'garage' ? (selected ? '★ ' : '☆ ') + 'Открывать виллу с гаража' : (selected ? '✓ ' : '') + 'Открывать виллу здесь';
      }
      button.title = selected ? 'Нажмите, чтобы снова открывать виллу у персонажа' : 'Начинать посещение виллы с этой комнаты';
    });
  }
  async function saveStartRoom(button) {
    if (!data || !data.self || data.guest || startRoomPending) return;
    var hall = data, gen = generation, req = request;
    var next = startRoomValue === space ? 'hall' : space;
    startRoomPending = true;
    syncStartRoomControl();
    var statusNode = button.parentElement.querySelector('[data-villa-start-room-status]');
    if (statusNode) statusNode.textContent = 'Сохраняем…';
    try {
      var result = await pokerSocialRequest('player-hall', {action:'start-room', room:next});
      if (!data || data.accountId !== hall.accountId || gen !== generation || req !== request) return;
      startRoomValue = result.room;
      if (statusNode) statusNode.textContent = next === 'hall' ? 'Вход — у персонажа' : 'Стартовая комната сохранена';
    } catch (error) {
      if (data && data.accountId === hall.accountId && gen === generation && req === request) {
        if (statusNode) statusNode.textContent = 'Не удалось сохранить. Нажмите ещё раз.';
      }
    } finally {
      if (data && data.accountId === hall.accountId && gen === generation && req === request) {
        startRoomPending = false;
        syncStartRoomControl();
      }
    }
  }
  function guestMode(){var auth=window.__pokerTelegramAuth;if(auth&&(auth.adminAccess===true||auth.status==='verified'||auth.status==='dev_skip'))return false;try{if(typeof pokerApiAuthJsonBody==='function'){var credentials=pokerApiAuthJsonBody({});if(credentials&&(credentials.pwaSession||credentials.pwaVkSession||credentials.initData))return false;}if(typeof pokerReadEmailPwaSessionToken==='function'&&pokerReadEmailPwaSessionToken())return false;if(typeof pokerReadPwaTgSessionToken==='function'&&pokerReadPwaTgSessionToken()||typeof pokerReadPwaVkSessionToken==='function'&&pokerReadPwaVkSessionToken())return false;if(window.Telegram&&window.Telegram.WebApp&&window.Telegram.WebApp.initData)return false;}catch(e){}return !!(auth&&['guest','no_telegram','no_init_data','invalid'].includes(auth.status));}
  function guestHall(){return {guest:true,self:false,name:'Гость',wins:0,items:[],featured:[],theme:'walnut',goal:'wins',themes:[],goals:[],achievementProgress:[],levelProgress:{level:0,xp:0,target:1},character:'monkey',selectedTransport:'kart',billiardsAccess:true,livingAccess:true,garage:{stats:{level:0},loadout:Object.assign({},window.PokerGarage?.defaults)},lounge:{available:true,friends:[],seats:[]}};}
  function requireGuestRegistration(){if(!detail){detail=document.createElement('dialog');document.body.appendChild(detail);}detail.className='player-hall-detail';detail.innerHTML='<button data-hall-detail-close class="player-hall__detail-close" aria-label="Закрыть">✕</button><h2>Войдите</h2><p>Чтобы играть и улучшать героя или транспорт, войдите в аккаунт.</p><button class="player-hall__primary" data-hall-register>Войти</button>';detail.showModal();}
  function registerGuest(){if(detail&&detail.open)detail.close();if(dialog&&dialog.open)dialog.close();if(window.__pokerOpenLogin)window.__pokerOpenLogin({forceOverlay:true});}

  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function money(n){return Number(n).toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽';}
  var trophyArt={
    cup:'./assets/player-hall/award-cup-v3.webp?v=3',
    medal:'./assets/player-hall/award-medal-v3.webp?v=3',
    plaque:'./assets/player-hall/award-plaque-v3.webp?v=3',
    memory:'./assets/player-hall/award-memory-v3.webp?v=3'
  };
  function objectType(item){if(item.id==='year26-participant')return 'medal';if(String(item.id).startsWith('year26-'))return 'cup';if(item.kind==='seasons'||item.kind==='achievements')return 'plaque';var own=item.history&&item.history.results&&item.history.results[0];return own&&own.place!==1?'medal':'cup';}
  function objectTitle(item){var own=item.history&&item.history.results&&item.history.results[0];return item.kind==='cups'&&own&&own.place>1?(own.place<=3?'Медаль призёра':'Памятная медаль'):item.title;}
  var achievementArt={'super-shot-golden-ball':'./assets/player-hall/trophy-super-shot-gold.svg','super-shot-master':'./assets/player-hall/trophy-super-shot-gold.svg','billiards-golden-finish':'./assets/player-hall/trophy-super-shot-gold.svg','tournament-king':'./assets/achievement-trophy-king-v1.webp','day-hero':'./assets/achievement-trophy-day-hero-v1.webp','millionaire':'./assets/player-hall/achievement-millionaire-v1.webp','win-50':'./assets/achievement-trophy-big50-v1.webp','win-100':'./assets/achievement-trophy-big100-v1.webp','month-champion':'./assets/achievement-trophy-month-v1.webp','vice-champion':'./assets/achievement-trophy-vice-month-v1.webp','club-choice':'./assets/achievement-trophy-choice-v1.webp','top-win-2026':'./assets/chat-profile-achievement-top-win-2026.webp','rating-top10':'./assets/chat-profile-achievement-top10.webp','offline-win':'./assets/chat-profile-achievement-offline-win.webp','poker21-leaderboard':'./assets/chat-profile-achievement-poker21-leaderboard-v2.jpg','sng-champion':'./assets/achievement-trophy-sng-v1.webp'};
  function achievementMetric(item){var m=item.metric;if(!m||!Number.isFinite(Number(m.value)))return '';return m.unit==='rub'?money(m.value):(m.label?m.label+': ':'')+Number(m.value).toLocaleString('ru-RU');}
  function art(item){var unique=window.pokerYear26Cup?.(item.yearCup)||(item.kind==='achievements'&&achievementArt[item.id]),cup=window.PokerHallTrophies&&window.PokerHallTrophies.forItem(item),src=cup||(unique?unique+'?v=20261011':trophyArt[objectType(item)]);return '<img data-hall-art data-hall-object="'+objectType(item)+'" src="'+src+'" alt="" decoding="async"><span class="hall-award-reflection" aria-hidden="true" style="--award-mask:url(&quot;'+esc(src)+'&quot;)"></span>';}

  function objectCaption(item){return item.history?item.history.tournament:item.title;}
  function objectStamp(item){return item.history?item.history.date.slice(0,10).split('-').reverse().join('.'):(item.season?'Лига '+item.league+' · '+item.place+'-е место':'Клубное достижение');}
  document.addEventListener('error',function(e){var img=e.target;if(!img||!img.hasAttribute||!img.hasAttribute('data-hall-art'))return;if(!img.dataset.hallRetry){img.dataset.hallRetry='1';img.src=img.getAttribute('src')+(img.getAttribute('src').indexOf('?')>=0?'&':'?')+'retry=1';return;}var fallback=document.createElement('span');fallback.className='player-hall__art-fallback';fallback.setAttribute('aria-hidden','true');fallback.textContent='♜';img.replaceWith(fallback);},true);
  function trophy(item){return '<button class="player-hall__trophy" data-hall-item="'+esc(item.id)+'" aria-label="'+esc(objectTitle(item)+' · '+item.origin)+'">'+art(item)+'<span>'+esc(objectTitle(item))+'</span></button>';}
  function selectedItems(){return selection.featured.map(function(id){return data.items.find(function(i){return i.id===id;});}).filter(Boolean);}
  function count(kind){var n=data.items.filter(function(i){return i.kind===kind;}).length;return kind==='achievements'?n+' из '+(data.achievementProgress||[]).length:n;}
  function hotspot(kind,position,plan){if(kind==='achievements')return '<button class="player-hall__hotspot player-hall__hotspot--'+position+'" data-hall-camera="'+plan+'" data-hall-section="achievements"><span>Ачивки <b>↗</b></span></button>';if(kind==='cups')return '<button class="player-hall__hotspot player-hall__hotspot--'+position+'" data-hall-camera="'+plan+'" data-hall-section="cups"><span>Кубки <b>↗</b></span></button>';return '<button class="player-hall__hotspot player-hall__hotspot--'+position+'" data-hall-camera="'+plan+'" data-hall-section="'+kind+'"><span>'+labels[kind]+' · '+count(kind)+' <b>↗</b><small>'+({cups:'',seasons:'Итоги рейтингов',achievements:'Ачивки и условия получения'})[kind]+'</small></span></button>';}
  function applyPresence(value){if(!data||!data.lounge)return;var live=value&&value.presence||value||{},states=Array.isArray(live.friends)?live.friends:[],fresh=Number(live.checkedAt)>0&&Date.now()-Number(live.checkedAt)<60000&&Date.now()>=Number(live.checkedAt)-5000;data.lounge.liveAvailable=live.available===true&&fresh;data.lounge.friends.forEach(function(f){var state=states.find(function(s){return s.accountId===f.accountId;});f.presence=state&&fresh?state:{status:'unknown',tables:[],characterId:'pokermanki'};});if(window.PokerLounge&&window.PokerLounge.preloadCharacters)window.PokerLounge.preloadCharacters(data.lounge);var roomEl=dialog.querySelector('.player-hall__room');if(!roomEl)return;var layer=roomEl.querySelector('.player-hall__space-view--lounge');if(layer&&window.PokerLounge)layer.innerHTML=window.PokerLounge.scene(data.lounge,data.self);var panel=roomEl.querySelector('.player-hall__lounge-panel');if(panel&&loungeFocus&&loungeFocus.indexOf('choose:')!==0){var y=panel.scrollTop;panel.outerHTML=window.PokerLounge.panel(data.lounge,loungeFocus,data.self,loungeDraft);roomEl.querySelector('.player-hall__lounge-panel').scrollTop=y;}}
  function syncLive(){if(data&&data.guest){if(loungeLive)loungeLive.stop();return;}if(window.pokerSyncGarageRadio)window.pokerSyncGarageRadio(!!(data&&dialog&&dialog.open&&tab==='room'&&space==='garage'));if(!window.pokerCreateLoungeLive)return;if(!loungeLive)loungeLive=window.pokerCreateLoungeLive({active:function(){return !!(data&&dialog&&dialog.open&&tab==='room'&&space!=='garage'&&space!=='billiards'&&space!=='living');},request:function(){return pokerSocialRequest('player-hall',{action:'presence',targetId:dialog._target||undefined,seatIds:data.lounge.seats});},update:applyPresence});if(data&&dialog.open&&tab==='room'&&space!=='garage'&&space!=='billiards'&&space!=='living')loungeLive.start();else loungeLive.stop();}
  function sectionPanel(){if(space==='billiards')return '';if(space==='lounge')return loungeFocus&&window.PokerLounge?window.PokerLounge.panel(data.lounge,loungeFocus,data.self,loungeDraft):'';if(space==='garage'||(space==='hall'&&garageFocus))return garagePanel();if(camera==='wide'||camera==='table')return '';return '<section class="player-hall__section-panel"><header><h3>'+labels[filter]+' <small>'+count(filter)+'</small></h3><button data-hall-tab="collection">Все награды ↗</button></header>'+awardSections(filter)+'</section>';}
  function normalizeShelves(){var shelves={};['cups','achievements'].forEach(function(kind){var saved=selection.shelves&&selection.shelves[kind];shelves[kind]=Array.isArray(saved)?saved.slice(0,5).map(function(id){return selection.featured.indexOf(id)>=0&&data.items.some(function(i){return i.id===id&&i.kind===kind;})?id:null;}):selectedItems().filter(function(i){return i.kind===kind;}).slice(0,5).map(function(i){return i.id;});while(shelves[kind].length<5)shelves[kind].push(null);});selection.shelves=shelves;}
  function nardsShelf(){
    if(data.guest)return '';
    var wins=data.nardsWins||[];
    return '<button class="villa-nards-shelf" data-nards-awards aria-label="Кубки за турниры по нардам">'+
      '<span aria-hidden="true">🎲</span><span>Нарды · <b>'+(data.nardsWins===null?'—':wins.length)+'</b></span><i>›</i></button>';
  }
  function openNardsAwards(){
    if(!detail){detail=document.createElement('dialog');document.body.appendChild(detail);}
    detail.className='player-hall-detail villa-nards-awards';
    detail.setAttribute('aria-labelledby','hallDetailTitle');
    var wins=data.nardsWins||[];
    detail.innerHTML='<button data-hall-detail-close class="player-hall__detail-close" aria-label="Закрыть">✕</button>'+
      '<h2 id="hallDetailTitle">Кубки за нарды</h2>'+
      (wins.length?'<p>Побед в турнирах · '+wins.length+'</p>':data.nardsWins===null?'<p>Не удалось загрузить награды</p>':'<p>Здесь появится кубок за каждую победу в турнире по нардам.</p>')+
      wins.map(function(win){
        var date=new Date(win.date).toLocaleDateString('ru-RU',{timeZone:'Europe/Moscow'});
        var value=Number(win.amount).toLocaleString('ru-RU');
        var prize=win.unit==='ticket'?'Билет на '+value+' ₽':win.unit==='bonus'?'Бонусы · '+value:'Фишки · '+value;
        return '<article><img src="./assets/player-hall/nards-tournament-trophy-v1.webp" alt=""><div><strong>'+esc(win.title||'Турнир по нардам')+'</strong><small>'+esc(date)+' · Участников '+Number(win.players)+'</small><b>1 место'+(win.amount?' · '+prize:'')+'</b></div></article>';
      }).join('');
    detail.showModal();
    detail.scrollTop=0;
  }
  function studyCaption(item){
    if(item.id==='win-50')return 'Занос 50–100к';
    return String(objectCaption(item)).replace(/\p{Extended_Pictographic}|\uFE0F/gu,'').trim();
  }
  function studyMetric(item){
    if((item.id==='win-50'||item.id==='win-100')&&item.metric){
      var count=Number(item.metric.value);
      return count+(count%10>=2&&count%10<=4&&!(count%100>=12&&count%100<=14)?' раза':' раз');
    }
    return achievementMetric(item);
  }
  function shelf(kind){var ids=selection.shelves[kind].slice(0,kind==='achievements'?3:5);return '<section class="player-hall__display-shelf player-hall__display-shelf--'+kind+(kind==='cups'?' player-hall__display-shelf--museum':'')+'"><h3><button class="player-hall__shelf-label" data-hall-camera="'+(kind==='cups'?'cabinet':'shelves')+'" data-hall-section="'+kind+'">'+(kind==='cups'?'Кубки':'Достижения')+'</button></h3><div>'+ids.map(function(id,n){var item=data.items.find(function(i){return i.id===id;});return '<article class="player-hall__display-slot player-hall__display-slot--'+n+'">'+(item?'<button class="player-hall__cabinet-object" '+(data.self?'data-hall-edit="'+kind+'" data-slot="'+n+'"':'data-hall-item="'+esc(id)+'"')+' aria-label="'+(data.self?'Редактировать: ':'')+esc(item.title)+'">'+art(item)+'</button>':(data.self?'<button class="player-hall__slot-add" data-hall-edit="'+kind+'" data-slot="'+n+'" aria-label="Добавить '+labels[kind]+', место '+(n+1)+'"><span aria-hidden="true">+</span></button>':'<span class="player-hall__slot-empty">'+(n+1)+'</span>'))+'<span class="player-hall__slot-title">'+(item?'<span>'+esc(studyCaption(item))+'</span>'+(kind==='cups'?'<strong class="player-hall__slot-prize">'+esc(money(prize(item)))+'</strong>':kind==='achievements'&&achievementMetric(item)?'<strong class="player-hall__achievement-metric">'+esc(studyMetric(item))+'</strong>':''):(data.self?(kind==='cups'?'Поставить кубок':'Добавить награду'):''))+'</span>'+(data.self&&item?'<button class="player-hall__slot-edit" data-hall-edit="'+kind+'" data-slot="'+n+'" aria-label="Редактировать '+labels[kind]+', место '+(n+1)+'">✎</button>':'')+'</article>';}).join('')+'</div>'+(kind==='cups'?'<button type="button" class="hall-cups-view-all" data-hall-shelf="cups"><span>Все кубки ·</span><span class="hall-cups-view-all__count">'+data.items.filter(function(item){return item.kind==='cups';}).length+' <span aria-hidden="true">›</span></span></button>':'')+'</section>';}
  function shelfPicker(kind,n){editingShelf={kind:kind,slot:n,before:JSON.parse(JSON.stringify(selection))};tab='edit';dialog.scrollTop=0;render();}
  function picker(){var edit=editingShelf,ids=selection.shelves[edit.kind];return '<h3>'+labels[edit.kind]+' · Место '+(edit.slot+1)+'</h3><p class="player-hall__hint">Выберите полученную награду для этого места. Соседние места сохранятся.</p><button data-hall-pick="">Оставить место пустым</button><div class="player-hall__collection">'+categoryItems(edit.kind).map(function(i){return '<article><button class="player-hall__trophy" data-hall-pick="'+esc(i.id)+'" aria-pressed="'+(ids[edit.slot]===i.id)+'">'+art(i)+'<span>'+esc(objectCaption(i))+'</span></button><p>'+esc(i.kind==='achievements'&&i.condition?i.condition:i.origin)+'</p></article>';}).join('')+(edit.kind==='achievements'?(data.achievementProgress||[]).filter(function(i){return !i.unlocked;}).map(lockedCard).join(''):'')+'</div><footer class="player-hall__picker-actions"><p role="status" id="playerHallStatus"></p><div><button data-hall-picker-back>← Назад</button><button class="player-hall__primary" data-hall-save>Применить</button></div></footer>';}
  var hallCharacters={monkey:{src:'./assets/player-hall/salon-regular-768.webp',alt:'Манки в выбранной одежде'}};
  var neonPrefs={lamps:140,garage:150};
  try{var savedNeon=JSON.parse(localStorage.getItem('poker-hall-neon-v1'));['lamps','garage'].forEach(function(k){if(savedNeon&&Number.isFinite(savedNeon[k]))neonPrefs[k]=Math.max(0,Math.min(200,savedNeon[k]));});}catch(e){}
  window.pokerGarageNeonBrightness=function(){return neonPrefs.garage/100;};
  function applyNeon(){var room=dialog&&dialog.querySelector('.player-hall__room');if(room){room.style.setProperty('--hall-neon-brightness',neonPrefs.lamps/100);room.style.setProperty('--hall-neon-opacity',Math.min(1,neonPrefs.lamps/100));}window.dispatchEvent(new CustomEvent('poker-garage-lighting'));}
  function neonControl(k){return '<label class="hall-light-slider hall-scene-neon hall-scene-neon--'+k+'">'+(k==='lamps'?'Неоновые лампы':'Неон машины')+'<output id="hallNeonValue-'+k+'">'+neonPrefs[k]+'%</output><input aria-label="'+(k==='lamps'?'Яркость неоновых ламп':'Яркость неона машины')+'" type="range" min="0" max="200" step="5" value="'+neonPrefs[k]+'" data-hall-neon="'+k+'"></label>';}
  var neonPaintTimer;
  document.addEventListener('input',function(e){var k=e.target.dataset.hallNeon;if(!['lamps','garage'].includes(k))return;neonPrefs[k]=Math.max(0,Math.min(200,Number(e.target.value)));dialog.querySelector('#hallNeonValue-'+k).textContent=neonPrefs[k]+'%';try{localStorage.setItem('poker-hall-neon-v1',JSON.stringify(neonPrefs));}catch(err){}applyNeon();if(k==='garage'){clearTimeout(neonPaintTimer);neonPaintTimer=setTimeout(function(){if(dialog&&dialog.open&&data)applyLight();},180);}});
  function lightLabel(){return selection.theme==='midnight'?'Включить тёплый свет':'Включить ночной режим';}
  function applyLight(){var room=dialog.querySelector('.player-hall__room'),buttons=dialog.querySelectorAll('[data-hall-light]');if(room)room.dataset.theme=selection.theme;applyNeon();window.dispatchEvent(new CustomEvent('poker-garage-lighting'));if(space==='garage'&&room&&window.pokerPaintGarageRoom)window.pokerPaintGarageRoom(room.querySelector('.player-hall__spaces'),data.garage);buttons.forEach(function(button){button.title=lightLabel();button.setAttribute('aria-label',lightLabel());button.setAttribute('aria-pressed',String(selection.theme==='midnight'));});}
  async function saveLight(){
    if(!data.self||busy)return;
    busy=true;var gen=generation,req=request;
    try{var sent;do{sent=selection.theme;var lightSelection=Object.assign({action:'save',version:data.version},selection);delete lightSelection.garage;var saved=await pokerSocialRequest('player-hall',lightSelection);if(gen!==generation||req!==request)return;data=saved.hall;}while(sent!==selection.theme);}
    catch(err){if(gen===generation&&req===request){selection.theme=data.theme==='midnight'?'midnight':'walnut';applyLight();status('Не удалось сохранить освещение: '+err.message);}}
    finally{if(gen===generation&&req===request)busy=false;}
  }
  function neonLighting(){var strips=[[.7,17.1,4.5,'#ed91b5'],[.7,25.8,4.5,'#ed91b5'],[.7,34.2,4.5,'#ed91b5'],[.7,42.8,4.5,'#ed91b5'],[8.8,25.3,15.7,'#a28aff'],[36.2,22.8,14.5,'#a28aff'],[34,35.4,17.4,'#a28aff'],[52.2,25.9,6,'#64cde7'],[52.2,46.4,6,'#64cde7'],[76.5,22.55,18.2,'#6ddce9',2.65],[76.5,33.75,18.2,'#8aa4ff',1.05],[76.5,42.85,18.2,'#c88bea',.12]];return '<div class="hall-neon-lighting" aria-hidden="true">'+strips.map(function(v){return '<i style="left:'+v[0]+'%;top:'+v[1]+'%;width:'+v[2]+'%;--neon:'+v[3]+';'+(v[4]?'height:'+v[4]+'%;background:none;box-shadow:none;':'')+'">'+(v[4]?'<svg class="hall-neon-shelf-line" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 1 L100 99"/></svg>':'')+'</i>';}).join('')+'<b class="hall-neon-sconce hall-neon-sconce--left"></b><b class="hall-neon-sconce hall-neon-sconce--right"></b></div>';}
  function wallSwitch(){return '<button type="button" class="hall-wall-switch" data-hall-light aria-pressed="'+(selection.theme==='midnight')+'" aria-label="'+lightLabel()+'" title="'+lightLabel()+'"><span class="hall-wall-switch__rocker"><i></i></span></button>';}
  function openHouseMap(){if(!detail){detail=document.createElement('dialog');document.body.appendChild(detail);}detail.className='player-hall-detail player-hall-map-dialog';detail.innerHTML='<button data-hall-detail-close class="player-hall__detail-close" aria-label="Закрыть карту">✕</button><h2 id="hallMapTitle">Дом у океана</h2><button data-hall-map-zoom aria-pressed="false">Увеличить карту</button><div class="player-hall-map-scroll" tabindex="0" aria-label="План дома, прокрутите для просмотра"><img src="./assets/player-hall/coastal-house-map-v8.webp" alt="План дома: открытый зал, покерная, гараж на две машины; через дверь за гаражом — бильярдный стол, развёрнутый вдоль комнаты, лаунж и бар. Гостиная: прямой длинный игровой стол с шахматами и нардами, два кресла напротив на ковре, кухня, проход справа к бильярдной, кроссфит, баня, купель, бассейн и пляж с причалом."></div><p>Из гаража проход ведёт в бильярдную. Слева от неё — гостиная с кухней и баром; за комнатами — терраса и бассейн.</p>';detail.setAttribute('aria-labelledby','hallMapTitle');detail.showModal();}
  function showEntryFrame(){
    const frame=data._entryFrame;
    const image=dialog.querySelector('.player-hall__character');
    if(!frame||!image)return;
    delete data._entryFrame;
    const canvas=document.createElement('canvas');
    canvas.width=frame.width;canvas.height=frame.height;
    canvas.className=image.className;
    canvas.dataset.hallCharacter=image.dataset.hallCharacter;
    canvas.setAttribute('aria-hidden','true');
    canvas.style.pointerEvents='none';
    canvas.getContext('2d').drawImage(frame,0,0);
    canvas.style.opacity="1";
    image.after(canvas);
    const owner=data;
    image.onload=()=>{
      if(!image.naturalWidth)return;
      if(data===owner&&image.isConnected)owner._characterArt=image.src;
      canvas.remove();image.onload=null;
    };
  }
  function characterLayer(){var key=data.character&&hallCharacters[data.character]?data.character:'monkey',character=hallCharacters[key];return '<img class="player-hall__character player-hall__character--wardrobe" style="opacity:'+(data._characterArt?'1':'0')+'" data-hall-character="'+key+'" '+(data._entryFrame?'':'src="'+(data._characterArt||character.src)+'"')+' alt="'+character.alt+'" decoding="async">';}
  function garageFinish(){
    const stats=data.garage?.stats;
    return data.linked&&!data.guest&&stats?window.PokerGarage?.garageInterior?.(stats.levelStyle,stats.level)||'':'';
  }
  function interiorButton(slot){
    if(!data.self||!data.linked||data.guest||!data.garage?.stats||!window.PokerGarage?.villaInteriors)return '';
    return `<button type="button" class="villa-interior" data-study-tab="${slot}" aria-haspopup="dialog">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="16" height="7" rx="2"/><path d="M18 6h4v7L11 15v2"/><rect x="9" y="16" width="4" height="6" rx="1"/>
      </svg>Интерьер</button>`;
  }
  function studyStyle(){
    const G=window.PokerGarage,stats=data.garage?.stats;
    if(!G?.levelStyles||!data.linked||data.guest||!stats)return '';
    const style=G.earnedStyle(stats.levelStyle,stats.level);
    const pet=G.levelStyles.find(s=>s.slot==='pet'&&s.id===style.pet);
    const title=G.levelStyles.find(s=>s.slot==='title'&&s.id===style.title);
    const paw=`<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
      <ellipse cx="9" cy="21" rx="4.3" ry="6.5" transform="rotate(-22 9 21)"/><ellipse cx="18" cy="12" rx="4.5" ry="6.6"/>
      <ellipse cx="30" cy="12" rx="4.5" ry="6.6"/><ellipse cx="39" cy="21" rx="4.3" ry="6.5" transform="rotate(22 39 21)"/>
      <path d="M24 21C17 21 9 31 10 36Q11 43 20 40Q24 38 28 40Q37 43 38 36C39 31 31 21 24 21Z"/></svg>`;
    const petName=pet&&style.petNames?.[pet.id];
    const portrait=pet?`<picture class="pet-motion" data-pet="${pet.id}" data-name="${esc(petName||'')}">
      <source media="(prefers-reduced-motion: no-preference)" srcset="${esc(pet.poses)}">
      <img src="${esc(pet.image)}" alt="${esc(petName||pet.title)}" draggable="false">
     </picture>${petName?`<b class="pet-tag">${esc(petName)}</b>`:''}`:`<span>${paw}</span>`;
    const companion=data.self?`<button type="button" class="study-pet" data-study-tab="pet" aria-label="${pet?esc(petName||pet.title)+' · Сменить питомца':'Питомцы и награды за уровни'}">${portrait}</button>`:
      pet?`<span class="study-pet">${portrait}</span>`:'';
    const name=esc(data.nick||data.name||'');
    const plate=title?`<span class="study-title"><b>♠︎</b> ${esc(title.title)} <b>♠︎</b></span>`:'';
    return `<div class="study-style" data-finish="${style.finish||''}">${companion}${plate}${interiorButton('finish')}
      ${style.finish?`<span class="study-sign" dir="auto">${name}</span>`:''}</div>`;
  }
  function openLevelCue(id){
    if(!data?.self||!data.billiardsAccess){status('Кий получен. Он появится в бильярдной, когда откроется доступ.');return;}
    space='billiards';camera='wide';garageFocus='';syncRoom();
    window.pokerOpenBilliardsEquipment?.('cues',data,()=>{billiardsArtReady=null;syncRoom();},id);
  }
  function showStudy(tab='pet'){
    const owner=data,gen=generation,req=request,G=window.PokerGarage;
    if(!dialog?.open||!owner?.self||!owner.linked||owner.guest||!G?.levelStyles||busy)return;
    const stats=owner.garage.stats,level=stats.level,d=document.createElement('dialog');
    const selected=()=>G.earnedStyle(stats.levelStyle,level);
    const nickname=Array.from(String(owner.nick||owner.name||'Игрок')).slice(0,20).join('');
    const engraving={suit:'Вышивка на груди',paint:'Именная полоса на кузове',cue:'Гравировка на кие'};
    const naming=tab==='collar',garageMode=tab==='garageFinish';
    const trigger=garageMode?'[data-study-tab=garageFinish]':tab==='finish'?'[data-study-tab=finish]':'.study-pet';
    if(naming)tab='pet';
    const current=()=>dialog.open&&owner===data&&gen===generation&&req===request;
    const unclaimed=G.levelPicks.filter(p=>level>=p.level&&!selected()[p.slot]).length;
    const tabs={pet:'Питомцы',finish:'Зал',title:'Титул',gift:'Подарки'+(unclaimed?' · '+unclaimed:'')};
    const hints={pet:'Выбери, кто будет встречать тебя у кресла. Нажми на питомца в зале, чтобы сменить его.',
      finish:selected().garageFinish?'Меняешь только зал. Для гаража выбран отдельный интерьер.':'Этот стиль появится и в гараже. Там можно выбрать другой через «Интерьер».',
      garageFinish:'«Как в зале» меняет обе комнаты вместе. Остальные варианты меняют только гараж.',
      title:'Подпись у кресла видна друзьям, которые заглянут на виллу.',
      gift:'Выбери по одной вещи с твоим ником за каждый уровень. Если вещь уже открыта, она получит именное оформление.'};
    const giftSlot=tab.startsWith('gift')?tab:'';
    if(giftSlot)tab='gift';
    let pending=null,sending=false;
    d.className='study-selector';
    d.setAttribute('aria-labelledby','study-heading');
    d.innerHTML=`<header><div><small>TWO ACES　 /　 ${esc(level)} УР.</small><h2 id="study-heading">${garageMode?'Интерьер гаража':'Мои награды'}</h2></div>
     <button type="button" data-dismiss aria-label="Закрыть">×</button></header>
     <nav aria-label="Награды за уровни">${Object.entries(tabs).map(([key,label])=>`<button type="button" data-page="${key}">${label}</button>`).join('')}</nav>
     <p data-hint></p><section></section><p role="status"></p>`;
    if(garageMode)d.querySelector('nav').remove();
    const body=d.querySelector('section'),message=d.querySelector('[role=status]');
    function renderStyle(){
      message.textContent='';
      d.querySelector('[data-hint]').textContent=hints[tab];
      for(const b of d.querySelectorAll('[data-page]'))b.setAttribute('aria-pressed',String(tab===b.dataset.page));
      body.dataset.mode=tab;
      const style=selected();
      if(garageMode){
        const auto=!style.garageFinish,classic=style.garageFinish==='classic';
        const hall=G.villaInteriors.find(i=>i.id===style.finish);
        body.innerHTML=`<button type="button" data-clear="garageFinish" aria-pressed="${auto}" ${auto?'disabled':''}>
          Как в зале<small>${esc(hall?.title||'Исходный зал')}</small></button>
          <button type="button" data-slot="garageFinish" data-value="classic" aria-pressed="${classic}" ${classic?'disabled':''}>
          Исходный гараж<small>Отдельно от зала</small></button>`+
          G.villaInteriors.map(i=>{
            const active=style.garageFinish===i.id,locked=level<i.level;
            const label=active?'Выбрано':locked?'С '+i.level+' уровня':auto&&hall===i?'Сейчас в зале':'Выбрать';
            return `<button type="button" data-slot="garageFinish" data-value="${i.id}" aria-pressed="${active}" ${active||locked?'disabled':''}>
              <img src="${i.garagePreview}" alt="" decoding="async">
              <span>${esc(i.title)}</span><small>${label}</small></button>`;
          }).join('');
        return;
      }
      if(tab==='gift'){
        body.innerHTML=G.levelPicks.slice().sort((a,b)=>Number(b.slot===giftSlot)-Number(a.slot===giftSlot)).map(p=>{
          const granted=p.options.find(o=>style[p.slot]===o.id);
          const prompt=granted?'Твой выбор':level<p.level?'Откроется позже':'Выбери один';
          return `<h3>${p.level} уровень <span>${prompt}</span></h3>`+p.options.map(o=>{
            const active=granted===o,available=o.target<=level,canPick=!granted&&level>=p.level;
            const kind=active?engraving[o.kind]+' · '+nickname:canPick?engraving[o.kind]+(available?'':' · досрочно'):(available?'Открыто':'Обычная версия с '+o.target+' ур.');
            const icon=o.kind==='cue'?`<img alt="" src="${esc(o.image)}">`:o.kind==='suit'?'♣':'◆';
            return `<button type="button" class="study-row" data-slot="${p.slot}" data-value="${o.id}" aria-pressed="${active}" ${canPick?'':'disabled'}>
              <i class="study-token" style="--token:${o.color||'#203d35'}">${icon}</i><span>${esc(o.title)}<small>${esc(kind)}</small></span>
              <b>${active?'Выбрано':canPick?'Выбрать':available?'Открыто':o.target+' ур.'}</b></button>`;
          }).join('');
        }).join('');
        return;
      }
      const isPet=tab==='pet',rows=G.levelStyles.filter(s=>s.slot===tab);
      body.innerHTML=rows.map(s=>{
        const active=style[tab]===s.id,locked=level<s.level;
        const icon=isPet?`<img src="${esc(s.image)}" alt="">`:tab==='finish'?`<i class="study-sample" data-finish="${s.id}"></i>`:'<i class="study-token">♠</i>';
        return `<button type="button" class="study-row" data-slot="${tab}" data-value="${s.id}" aria-pressed="${active}" ${active||locked?'disabled':''}>
          ${icon}<span>${esc(isPet&&style.petNames?.[s.id]||s.title)}<small>${s.level} уровень</small></span>
          <b>${locked?'С '+s.level+' ур.':active?isPet?'Рядом':'Выбрано':isPet?'Позвать':'Выбрать'}</b></button>`;
      }).join('')+(style[tab]?`<button type="button" data-clear="${tab}">${{pet:'Отпустить питомца',finish:'Вернуть исходный зал',title:'Снять титул'}[tab]}</button>`:'');
      if(isPet){
        if(level<G.collarReward.level||!style.pet){
          body.insertAdjacentHTML('beforeend',`<small class="collar-note">${level<G.collarReward.level?'Именной ошейник откроется на 39-м уровне.':'Позови питомца, чтобы дать ему кличку.'}</small>`);
          return;
        }
        const name=style.petNames?.[style.pet]||'';
        body.insertAdjacentHTML('beforeend',`<form class="pet-naming">
         <label for="pet-nick">Именной ошейник</label>
         <div class="pet-engraving"><img src="${G.collarReward.image}" alt=""><b dir="auto">${esc(name||'Кличка')}</b></div>
         <div><input id="pet-nick" aria-label="Кличка" maxlength="12" value="${esc(name)}" placeholder="Кличка" autocomplete="off" enterkeyhint="done">
         <button data-name-save type="submit" disabled>Сохранить</button></div>
         <small>До 12 букв или цифр. Можно добавить пробел или дефис.</small>
         ${name?'<button type="button" data-clear="petName">Снять именной ошейник</button>':''}</form>`);
        const form=body.querySelector('form'),input=form.querySelector('input'),save=form.querySelector('[data-name-save]');
        input.oninput=()=>{
          const clean=G.petName(input.value);
          form.querySelector('b').textContent=clean||'Кличка';
          save.disabled=!clean||clean===name;
          input.setAttribute('aria-invalid',String(!!input.value&&!clean));
        };
        form.onsubmit=e=>{e.preventDefault();if(!save.disabled)apply('petName',G.petName(input.value));};
      }
    }
    // A close-up of the actual inscription before the irreversible choice.
    async function paintGiftPreview(canvas,option){
      const ctx=canvas.getContext('2d'),id=option.id.split(':')[1];
      const look={...G.defaults,body:owner.garage.loadout?.body||'bodyNormal',
        [option.kind]:id,giftKeys:[option.id],ownerNickname:nickname};
      if(option.kind==='suit'){
        const image=G.wardrobeImage('body',look.body);
        await Promise.all([image.decode(),G.loadWardrobe(look)]);
        if(!canvas.isConnected)return;
        const art=G.renderCharacter(image,look),x=art.width/1024,y=art.height/1536;
        ctx.drawImage(art,380*x,303*y,360*x,180*y,0,0,640,320);
      }else if(option.kind==='paint'){
        const art=G.sideVinylCanvas({...look,vinyl:'none'});
        ctx.fillStyle=option.color;ctx.fillRect(0,0,640,320);
        ctx.drawImage(art,0,111,640,98);
      }else{
        const cue=new Image();cue.src=option.image;await cue.decode();
        if(!canvas.isConnected)return;
        ctx.save();ctx.translate(0,160);ctx.rotate(-Math.PI/2);
        ctx.drawImage(cue,-59,-1860,118,2500);ctx.restore();
        const gold=ctx.createLinearGradient(0,134,0,186);
        gold.addColorStop(0,'#b68645');gold.addColorStop(.4,'#ffe5a0');gold.addColorStop(1,'#c09353');
        ctx.fillStyle=gold;ctx.beginPath();ctx.roundRect(122,134,396,52,10);ctx.fill();
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 34px Arial';
        ctx.fillStyle='#261807';ctx.fillText('♠ '+nickname+' ♠',320,161,370);
      }
      canvas.hidden=false;
    }
    function close(){if(d.open)d.close();}
    async function apply(slot,id){
      if(sending||busy||!current())return;
      sending=true;busy=true;message.textContent='Сохраняем…';
      d.setAttribute('aria-busy','true');
      try{
        if(garageMode){
          const finish=G.garageInterior({...selected(),garageFinish:id},level);
          try{await garageImage(finish);}catch{throw Error('Не удалось загрузить интерьер. Попробуй ещё раз.');}
          if(!current())return;
        }
        const r=await pokerSocialRequest('player-hall',{action:'level-style',slot,id,version:owner.version});
        if(!current())return;
        if(!r?.ok||!r.levelStyle||r.version!==owner.version+1)throw Error(r?.error||'Не удалось сохранить выбор.');
        owner.version=r.version;
        stats.levelStyle=r.levelStyle;
        stats.ownerNickname=nickname;
        owner.garage.catalog=G.catalog(stats);
        const keys=G.earlyKeys(stats.levelStyle,level);
        Object.assign(owner.garage.loadout,{giftKeys:keys,ownerNickname:nickname});
        if(slot.startsWith('gift'))window.dispatchEvent(new CustomEvent('poker-gift-chosen',{detail:{accountId:owner.accountId,gifts:{gift27:stats.levelStyle.gift27,gift68:stats.levelStyle.gift68}}}));
        const old=dialog.querySelector('.study-style');
        if(old&&!garageMode)old.outerHTML=studyStyle();
        const room=dialog.querySelector('.player-hall__room');
        if(room)room.dataset.garageFinish=garageFinish();
        if(naming&&slot==='pet'&&id){renderStyle();body.querySelector('input')?.focus();return;}
        close();
        if(slot.startsWith('gift')){
          const [kind]=id.split(':');
          if(kind==='cue')openLevelCue(id.slice(4));
          else{
            if(kind==='paint')garageVehicle=0;
            space=kind==='paint'?'garage':'hall';camera='wide';garageFocus=kind;syncRoom();
            const wearable=owner.garage.catalog.find(i=>i.key===id);
            requestAnimationFrame(()=>{
              if(current())dialog.querySelector('[data-garage-workshop]')?.previewLevelReward?.({wearable,focus:kind});
            });
          }
        }
      }catch(e){if(current())message.textContent=e.message||'Не удалось сохранить выбор.';}
      finally{sending=false;busy=false;d.removeAttribute('aria-busy');}
    }
    d.onclick=e=>{
      const b=e.target.closest('button');
      if(!b||b.disabled||sending)return;
      if(b.hasAttribute('data-dismiss'))return close();
      if(b.dataset.page||b.hasAttribute('data-back')){tab=b.dataset.page||tab;pending=null;renderStyle();return;}
      if(b.hasAttribute('data-confirm')&&pending)return apply(pending.slot,pending.id);
      if(b.dataset.clear)return apply(b.dataset.clear,null);
      const {slot,value}=b.dataset;
      if(!slot)return;
      if(tab==='gift'){
        const option=G.levelPicks.find(p=>p.slot===slot)?.options.find(o=>o.id===value);
        if(!option)return;
        pending={slot,id:value};
        d.querySelector('[data-hint]').textContent='Именной подарок за '+slot.slice(4)+'-й уровень';
        body.innerHTML=`<h3>${esc(option.title)}</h3><canvas class="gift-detail" width="640" height="320" hidden aria-hidden="true"></canvas><p>${esc(engraving[option.kind])} · <strong dir="auto">${esc(nickname)}</strong></p><p>${level<option.target?'Откроется сейчас, до '+option.target+'-го уровня. ':'Вещь уже открыта. Добавится именное оформление. '}После подтверждения сменить подарок нельзя.</p>
         <button type="button" data-confirm>Забрать подарок</button><button type="button" data-back>К вариантам</button>`;
        const preview=body.querySelector('.gift-detail');
        paintGiftPreview(preview,option).catch(()=>preview.remove());
        d.scrollTop=0;body.querySelector('[data-back]').focus({preventScroll:true});return;
      }
      apply(slot,value);
    };
    d.oncancel=e=>{if(sending)e.preventDefault();};
    dialog.addEventListener('close',close);
    d.onclose=()=>{dialog.removeEventListener('close',close);d.remove();if(current())dialog.querySelector(trigger)?.focus({preventScroll:true});};
    document.body.append(d);renderStyle();d.showModal();
  }

  function studyPlayerLabel(){
    var p=data.levelProgress||{}, xp=Number(p.xp), target=Number(p.target);
    var level=data.garage?.stats?.level??p.level??0;
    var meter='';
    if(!data.guest&&p.xp!=null&&Number.isFinite(xp)&&xp>=0&&Number.isFinite(target)&&target>0){
      var percent=Math.min(100,Math.floor(xp*100/target));
      meter='<span class="study-percent">'+percent+'%</span><span class="study-xp" style="--progress:'+percent+'%" aria-hidden="true"></span>'+
        '<span class="study-points">'+xp.toLocaleString('ru-RU')+' / '+target.toLocaleString('ru-RU')+' XP</span>';
    }
    return '<button type="button" class="player-hall__character-label" data-hall-garage="hair">'+
      '<span class="study-name">'+esc(data.nick||data.name||'Персонаж')+'</span><small>'+esc(String(level))+' ур.</small>'+meter+'</button>';
  }
  function room(){
    garageVehicle=garageSlot(garageChoice());
    var items=selectedItems(),slots=shelf('cups')+shelf('achievements')+nardsShelf();
    return '<div class="player-hall__room" data-garage-finish="'+garageFinish()+'" data-level-progress="'+(data.levelProgress?.target>0?Math.max(0,Math.min(100,Math.floor(100*Number(data.levelProgress.xp||0)/data.levelProgress.target))):0)+'" data-garage-vehicle="'+garageVehicle+'" data-preview-vehicle="'+esc(garagePreviewKey||'')+'" data-admin-garage="'+adminGarage()+'" data-camera="'+camera+'" data-space="'+space+'" data-lounge-focus="'+loungeFocus+'" data-garage-focus="'+garageCameraFocus()+'" data-theme="'+esc(selection.theme)+'"><div class="player-hall__spaces"><div class="hall-trophy-wallpaper" aria-hidden="true"></div><div class="hall-cabinet-surface" aria-hidden="true"></div><div class="house-passage-art" aria-hidden="true"></div>'+neonLighting()+wallSwitch()+'<div class="player-hall__space-view player-hall__space-view--lounge"'+(space==='lounge'?'':' inert')+'>'+(window.PokerLounge?window.PokerLounge.scene(data.lounge,data.self):'')+'</div><div class="player-hall__space-view player-hall__space-view--hall"><div class="player-hall__scene">'+characterLayer()+(data.guest?'<section class="player-hall__guest-banner"><span>Уровень 0</span><strong>Гостевая вилла · базовый герой</strong><button type="button" data-hall-register>Войти</button></section>':'')+'<button type="button" class="player-hall__character-hit" data-hall-garage="hair" aria-label="Апгрейд персонажа"></button>'+studyPlayerLabel()+studyStyle()+(window.pokerHallTableHtml?window.pokerHallTableHtml(data):'')+'<div class="player-hall__character-foreground" aria-hidden="true"></div><div class="player-hall__featured">'+slots+'</div>'+'</div></div><div class="player-hall__space-view player-hall__space-view--garage">'+garageScene()+'</div><canvas class="player-hall__parked-kart" aria-hidden="true"></canvas></div>'+billiardsScene()+livingScene()+'<button class="player-hall__lounge-arrow" data-hall-space="lounge" aria-label="Влево к друзьям"><b>←</b><span>Свои</span></button><button class="player-hall__lounge-return" data-hall-space="hall" aria-label="Вправо домой"><b>→</b><span>Дом</span></button><button class="player-hall__space-arrow player-hall__space-arrow--right" data-hall-space="garage" aria-label="Вправо в гараж"><b>→</b><span>Гараж</span></button><button class="player-hall__space-arrow player-hall__space-arrow--left" data-hall-space="hall" aria-label="Дом"><b>←</b><span>Дом</span></button><div class="player-hall__camera-ui">'+(cameraUI())+'</div>'+(!data.guest?'<button type="button" class="garage-car-label" data-hall-garage="menu"><span>↖ Ваш транспорт</span><strong>Уровень '+esc(String(data.garage?.stats?.level??0))+'</strong></button>':'')+(window.pokerGarageRadioHtml?window.pokerGarageRadioHtml():'')+neonControl('lamps')+neonControl('garage')+sectionPanel()+levelTrim()+(data.guest?'':'<div class="villa-actions">'+(data.self?'<button data-road>Дорога наград</button><button data-fleet>Мой гараж</button>':'')+'<button data-visits>'+visitLabel()+'</button></div>')+(items.length?'':'<p class="player-hall__empty">Здесь появятся ваши первые трофеи</p>')+'</div>';
  }
  var garageItems={
    kart:{title:'Ваш транспорт',text:'Покерный стол на колёсах из игры «Манки». Зелёное сукно, фишки и турбина — транспорт из гоночной игры.',action:'На старт →'},
    helmet:{title:'Гоночный шлем',text:'Один тап — прыжок. Два пальца удерживайте на экране, чтобы пригнуться. Свайп вверх или вниз меняет дорожку.',action:'Попробовать в гонке →'},
    chips:{title:'Фишки и ускорение',text:'Каждая собранная фишка приносит 5 очков. Три фишки заряжают ускорение: в гонке нажмите кнопку ускорения.',action:'Собирать фишки →'},
    tools:{title:'Подготовка к заезду',text:'Перепрыгивайте низкие преграды, пригибайтесь под верхними и объезжайте высокие. После каждых шести препятствий скорость растёт.',action:'Проверить себя →'}
  };
  var garageTransportIds={0:'kart',1:'mustang-gt500',2:'bmw-e60',5:'bicycle',6:'scooter',7:'hoverboard'};
  var garageVehicleNames={0:'МанкиCar Two ACES',1:'Mustang Shelby GT500',2:'BMW M5 E60',5:'Велосипед',6:'Самокат',7:'Skyboard · Летающий скейт'};
  var garagePreviewKey;
  function adminGarage(){return data.self===true&&data.adminGameAccess===true;}
  function equippedVehicle(){
    const kit=data.garage?.loadout?.villaKit||{};
    if(kit.vehicle==null)return data.selectedTransport||'kart';
    const style=['paint','edition','royalCoupe'].find(k=>kit[k]===kit.vehicle)||'vehicle';
    return kit.vehicle+':'+style;
  }
  function garageChoices(){
    const G=window.PokerGarage,selected=equippedVehicle(),models=new Map();
    if(!data.self&&!data.guest)return [{key:selected,transport:data.selectedTransport||'kart',vehicle:data.garage?.loadout?.villaKit?.vehicle}];
    const options=data.profileVehicles||['bicycle','scooter','hoverboard','kart',...(adminGarage()?['bmw-e60','mustang-gt500']:[])].filter(t=>
      t==='bicycle'||data.garage?.stats?.level>=G.transportLevel(t,adminGarage())).map(key=>({key,transport:key}));
    for(const choice of options){
      const id=choice.vehicle;
      if(id==null){
        if(!G.adminTransport(choice.transport)||(adminGarage()&&choice.key===selected))models.set(choice.key,choice);
      }else if(id<7||G.levelVehicles?.some(v=>v.id===id)||choice.key===selected){
        if(choice.key===selected||(choice.style==='vehicle'&&!models.has(id)))models.set(id,choice);
      }
    }
    return [...models.values()];
  }
  function garageChoice(){
    const options=garageChoices();
    return options.find(o=>o.key===garagePreviewKey)||options.find(o=>o.key===equippedVehicle())||options[0];
  }
  function garageSlot(choice){
    return Number(Object.keys(garageTransportIds).find(k=>garageTransportIds[k]===choice?.transport)||0);
  }
  function garageVehicleSwitcher(){
    const options=garageChoices(),choice=garageChoice();
    if(!choice)return '';
    const selected=choice.key===equippedVehicle();
    const title=choice.vehicle==null?garageVehicleNames[garageSlot(choice)]:
      window.PokerGarage.roadSetup({transport:'kart',villaKit:{vehicle:choice.vehicle}},data.garage.stats.level)?.title||choice.source;
    const disabled=options.length<2?' disabled':'';
    return '<nav class="garage-vehicle-switch" aria-label="Выбор транспорта"><button type="button" data-garage-vehicle="prev" aria-label="Предыдущий транспорт"'+disabled+'>‹</button><span aria-live="polite">'+esc(title)+'<small>Транспорт '+(options.findIndex(o=>o.key===choice.key)+1)+' из '+options.length+'</small></span><button type="button" data-garage-vehicle="next" aria-label="Следующий транспорт"'+disabled+'>›</button>'+
      (data.self?'<button type="button" class="garage-vehicle-use" data-garage-use'+(selected?' disabled':'')+' aria-label="Выбрать этот транспорт" aria-pressed="'+selected+'"><span aria-hidden="true">✓</span></button>':'')+
      (data.guest?'<button type="button" class="garage-guest-login" data-hall-register>Войти для улучшений</button>':'')+'</nav>';
  }
  function paintBilliardsCue(stage){if(!stage||!window.PokerBilliardsCues)return;var id='maple';try{if(data&&data.accountId)id=localStorage.getItem('p21:billiards:cue:v1:'+data.accountId)||'maple';}catch{}var level=Number(data&&data.garage&&data.garage.stats&&data.garage.stats.level),keys=window.PokerGarage?.earlyKeys?.(data?.garage?.stats?.levelStyle,level),C=window.PokerBilliardsCues;
    const cue=window.PokerLivingBoardPreview?.cueFor?.(data?.collections?.kit?.cue)||C.personalized(C.available(id,level,data?.superShot?.wins||0,keys),keys);window.PokerBilliardsCues.paintPreview(stage,cue,data&&data.nick||'');}
  function billiardsSkinArt(){var id='classic';try{if(data&&data.accountId)id=window.PokerBilliardsEquipmentSync?.cached(data.accountId)||localStorage.getItem('p21:billiards:table:v1:'+data.accountId)||'classic';}catch{}var level=Number(data&&data.garage&&data.garage.stats&&data.garage.stats.level);return window.PokerBilliardsTables?window.PokerBilliardsTables.available(id,level).image:'./assets/player-hall/billiards-table-classic-v4.webp';}
  function billiardsScene(){return '<section class="villa-billiards-stage"'+(space==='billiards'?' style="--billiards-table-art:url('+billiardsSkinArt()+')"':' inert')+' aria-label="Бильярдная с видом на бассейн и океан"><div class="villa-billiards-heading"><small>TWO ACES · ЗАДНЯЯ ТЕРРАСА</small><strong>Бильярдная</strong></div><button class="villa-billiards-return" data-hall-space="garage" aria-label="По диагонали вниз-влево в гараж">↙<span>Гараж</span></button>'+(data.livingAccess===true?'<button class="villa-billiards-living" data-hall-space="living" aria-label="Влево в гостиную">←<span>Гостиная</span></button>':'')+'<button class="villa-billiards-table" data-billiards-play="lobby" aria-label="Сыграть в бильярд"><span>Сыграть</span></button><button type="button" class="villa-billiards-share" data-billiards-copy-link>Скопировать ссылку</button><button class="villa-billiards-skins" data-billiards-play="tables"><span>Выбрать стол ↗</span></button><button class="villa-billiards-cues" data-billiards-play="cues" aria-label="Выбрать кий на стойке справа"><span>Выбрать кий ↗</span></button></section>';}
  var livingEquipment=null,livingEquipmentAccount='';
  // The room already includes both open boards. Show equipment in the focused view only.
  function paintLivingEquipment(){repaintLivingFocus();}
  async function loadLivingEquipment(){if(!data||data.guest||data.livingAccess!==true)return;var account=data.accountId,gen=generation;try{var d=await pokerSocialRequest('board-games',{action:'access'});if(data&&data.accountId===account&&gen===generation){livingEquipment={...d.equipment,villaKit:data.collections?.kit};livingEquipmentAccount=account;paintLivingEquipment();}}catch(e){if(data&&data.accountId===account&&livingEquipmentAccount!==account){livingEquipment=null;livingEquipmentAccount=account;paintLivingEquipment();}}}
  // Top-layer game frames do not inherit the app shell's padding.
  // A single coordinate system for the artwork, while controls keep their safe-area layout.
  var backdropImages=new Map();
  function continueBackdrop(owner, surface, pseudo, frameRect){
    var style=getComputedStyle(surface,pseudo||null),rect=surface.getBoundingClientRect(),box=owner.getBoundingClientRect();
    if(frameRect)rect={left:rect.left+frameRect.left,top:rect.top+frameRect.top,width:rect.width,height:rect.height};
    var image=style.backgroundImage,color=style.backgroundColor;
    if(image==='none'&&color==='rgba(0, 0, 0, 0)')return;
    function put(el,key,value){if(el.style.getPropertyValue(key)!==value)el.style.setProperty(key,value);}
    put(owner,'background-image',image);put(owner,'background-color',color);
    var size=box.width+'px '+box.height+'px',matches=Array.from(image.matchAll(/url\(["']?([^"')]+)["']?\)/g));
    if(matches.length){var url=matches[matches.length-1][1],art=backdropImages.get(url);if(!art){art=new Image();backdropImages.set(url,art);art.onload=function(){if(owner.isConnected&&surface.isConnected)continueBackdrop(owner,surface,pseudo,frameRect);};art.src=url;}if(art.naturalWidth){var scale=Math.max(box.width/art.naturalWidth,box.height/art.naturalHeight);size=art.naturalWidth*scale+'px '+art.naturalHeight*scale+'px';if(surface.matches('.living-board-focus--table[data-game=nards]')){var imageHeight=art.naturalHeight*scale*1.55,imageTop=box.top-rect.top+(box.height-imageHeight)/2,tableTop=Math.max(12,imageTop+imageHeight*.25),tableHeight=Math.max(350,Math.min(imageHeight*.415,rect.height-tableTop-124));size=art.naturalWidth*scale+'px '+imageHeight+'px';put(surface,'--living-tabletop-top',tableTop+'px');put(surface,'--living-tabletop-height',tableHeight+'px');put(surface,'--living-board-top',(tableTop+168)+'px');put(surface,'--living-board-height',Math.max(180,tableHeight-168)+'px');}}}
    put(owner,'background-size',size);put(owner,'background-position','center center');
    put(surface,'--continuous-backdrop-size',size);
    put(surface,'--continuous-backdrop-position','calc(50% + '+(box.left-rect.left+(box.width-rect.width)/2)+'px) calc(50% + '+(box.top-rect.top+(box.height-rect.height)/2)+'px)');
    if(frameRect){['size','position'].forEach(function(part){var property='background-'+part,value=surface.style.getPropertyValue('--continuous-backdrop-'+part);if(surface.style.getPropertyValue(property)!==value||surface.style.getPropertyPriority(property)!=='important')surface.style.setProperty(property,value,'important');});}
    var marker=pseudo?'has-continuous-backdrop-pseudo':'has-continuous-backdrop';if(!surface.classList.contains(marker))surface.classList.add(marker);
  }
  var backdropFrame=0;
  function syncVillaBackdrop(){
    backdropFrame=0;if(!dialog||!dialog.open)return;
    var focus=dialog.querySelector('.living-board-focus--table'),surface=focus||dialog.querySelector('.player-hall__room[data-space="living"] .villa-living-stage')||dialog.querySelector('.player-hall__room[data-space="billiards"] .villa-billiards-stage');
    if(surface)continueBackdrop(dialog,surface,focus?'::before':null);
    else{
      var room=dialog.querySelector('.player-hall__room'),world=room&&room.querySelector(room.dataset.space==='garage'?'.player-hall__garage-scene':room.dataset.space==='lounge'?'.player-hall__lounge-scene':'.player-hall__scene');
      if(world){var css=getComputedStyle(world),r=world.getBoundingClientRect(),bounds=dialog.getBoundingClientRect(),parts=(world.dataset.backdropOriginalSize||(world.dataset.backdropOriginalSize=css.backgroundSize)).split(' '),width=r.width*(parseFloat(parts[0])||100)/100,height=Math.max(bounds.height,r.height*(parseFloat(parts[1])||100)/100),x=css.backgroundPositionX==='100%'?r.width-width:css.backgroundPositionX==='0%'?0:(r.width-width)/2;dialog.style.backgroundImage=css.backgroundImage;dialog.style.backgroundSize=width+'px '+height+'px';dialog.style.backgroundPosition=(r.left-bounds.left+x)+'px 0px';world.style.setProperty('--continuous-backdrop-size',width+'px '+height+'px');world.style.setProperty('--continuous-backdrop-position',x+'px '+(bounds.top-r.top)+'px');if(!world.classList.contains('has-continuous-backdrop'))world.classList.add('has-continuous-backdrop');}
    }
  }
  new MutationObserver(function(records){if(records.some(function(r){return r.type==='childList'||r.attributeName==='data-space'||r.attributeName==='open'||r.attributeName==='data-camera'||r.attributeName==='data-garage-focus';})&&!backdropFrame)backdropFrame=requestAnimationFrame(syncVillaBackdrop);}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['data-space','open','data-camera','data-garage-focus']});
  document.addEventListener('transitionend',function(e){if(e.target.closest&&e.target.closest('.player-hall__room'))syncVillaBackdrop();});
  window.addEventListener('resize',function(){if(!backdropFrame)backdropFrame=requestAnimationFrame(syncVillaBackdrop);});
  function fitTelegramGameShell(shell){
    var tg=window.Telegram&&window.Telegram.WebApp;
    function fit(){
      var platform=String(tg&&tg.platform||'').toLowerCase();
      var telegram=!!(tg&&(tg.initData||tg.initDataUnsafe&&(tg.initDataUnsafe.user||tg.initDataUnsafe.start_param)||platform&&platform!=='unknown'));
      if(!telegram)return;
      var mobile=['ios','android','android_x'].includes(platform)||!['tdesktop','macos','windows','linux'].includes(platform)&&window.matchMedia('(pointer: coarse)').matches;
      var safe=tg.safeAreaInset||{},content=tg.contentSafeAreaInset||{},top=Math.ceil((Number(safe.top)||0)+(Number(content.top)>0?Number(content.top):mobile?52:0)+(mobile?8:0)),bottom=Math.max(Number(safe.bottom)||0,Number(content.bottom)||0);
      shell.style.top='0px';shell.style.bottom='0px';shell.style.left='0px';shell.style.right='0px';shell.style.width='100%';shell.style.boxSizing='border-box';shell.style.padding=top+'px '+Math.max(Number(safe.right)||0,Number(content.right)||0)+'px '+bottom+'px '+Math.max(Number(safe.left)||0,Number(content.left)||0)+'px';shell.style.height=Math.max(1,Math.min(innerHeight,window.visualViewport?.height||innerHeight))+'px';syncFrame();
    }
    var frame=shell.querySelector('iframe'),observer;
    function syncFrame(){try{var body=frame&&frame.contentDocument&&frame.contentDocument.body;if(!body)return;var style=getComputedStyle(body);if(style.backgroundImage==='none'&&style.backgroundColor==='rgba(0, 0, 0, 0)'){shell.style.background='transparent';return;}shell.style.removeProperty('background');continueBackdrop(shell,body,null,frame.getBoundingClientRect());if(!frame.contentDocument.getElementById('continuousBackdropStyle')){var css=frame.contentDocument.createElement('style');css.id='continuousBackdropStyle';css.textContent='body.has-continuous-backdrop{background-size:var(--continuous-backdrop-size)!important;background-position:var(--continuous-backdrop-position)!important;background-attachment:scroll!important}';frame.contentDocument.head.appendChild(css);}}catch(e){}}
    function loaded(){observer&&observer.disconnect();try{var body=frame.contentDocument.body;observer=new MutationObserver(function(records){if(records.some(function(r){return r.target===body||r.target.id==='game';}))syncFrame();});observer.observe(body,{subtree:true,attributes:true,attributeFilter:['data-game-background','class','style','hidden']});syncFrame();}catch(e){}}
    frame&&frame.addEventListener('load',loaded);loaded();
    shell.addEventListener('close',function(){observer&&observer.disconnect();frame&&frame.removeEventListener('load',loaded);},{once:true});
    fit();var events=['safeAreaChanged','contentSafeAreaChanged','viewportChanged','fullscreenChanged'];events.forEach(function(event){try{tg&&tg.onEvent&&tg.onEvent(event,fit);}catch{}});window.addEventListener('resize',fit);window.visualViewport?.addEventListener?.('resize',fit);
    shell.addEventListener('close',function(){window.removeEventListener('resize',fit);window.visualViewport?.removeEventListener?.('resize',fit);events.forEach(function(event){try{tg&&tg.offEvent&&tg.offEvent(event,fit);}catch{}});},{once:true});
  }
  function adminGames(){return !!data&&!data.guest&&data.adminGameAccess===true;}
  function livingGameTable(){
    return '<div class="living-table-artframe"><button type="button" class="living-game-case living-game-case--chess" data-living-menu="chess" aria-label="Меню шахмат" aria-controls="livingChessMenu"><span>Шахматы ↓</span></button><button type="button" class="living-game-case living-game-case--backgammon" data-living-menu="nards" aria-label="Меню нард" aria-controls="livingNardsMenu"><span>Нарды ↓</span></button><button type="button" class="living-tournament-dice" data-nards-tournaments aria-label="Турниры по нардам"><img src="./assets/player-hall/nards-tournament-trophy-v1.webp" width="320" height="320" alt="" aria-hidden="true" decoding="async"><span>Турниры</span></button></div><div class="living-game-menus"><section id="livingChessMenu" class="living-game-menu living-game-menu--chess" aria-label="Меню шахмат"><h3>Шахматы</h3><p>Пуля · блиц · рапид · классика</p><button type="button" data-living-game="chess">Выбрать режим ↗</button><button type="button" class="living-equipment-entry" data-living-equipment="chess">Доска и фигуры ✦</button></section><section id="livingNardsMenu" class="living-game-menu living-game-menu--nards" aria-label="Меню нард"><h3>Нарды</h3><p>Выберите вариант игры</p><button type="button" data-living-game="short">Короткие ↗</button><button type="button" data-living-game="long">Длинные ↗</button><button type="button" class="living-equipment-entry" data-living-equipment="nards">Доска и фишки ✦</button></section></div>';
  }
  var livingPreviewReady=null,livingFocusRequest=0;
  function ensureLivingPreview(){
    if(window.PokerLivingBoardPreview)return Promise.resolve();
    if(!livingPreviewReady)livingPreviewReady=new Promise(function(resolve,reject){var script=document.createElement('script');script.src='./app-living-board-preview.js?v=two-aces-series-1';script.onload=resolve;script.onerror=function(){livingPreviewReady=null;script.remove();reject(Error('Не удалось загрузить игровой набор. Попробуйте ещё раз.'));};document.head.appendChild(script);});
    return livingPreviewReady;
  }
  function repaintLivingFocus(){
    var focus=dialog&&dialog.querySelector('.living-board-focus');if(!focus||!window.PokerLivingBoardPreview)return;
    var v=!data.guest&&livingEquipmentAccount===data.accountId?livingEquipment||{}:{},names=window.PokerLivingBoardPreview.paint(focus.querySelector('.living-top-board'),focus.dataset.game,v);
    focus.querySelector('[data-living-set-name]').textContent=names.board+' · '+names.pieces;var equipmentButton=focus.querySelector('[data-living-equipment]');if(equipmentButton)equipmentButton.title=names.board+' · '+names.pieces;
  }
  function livingRatingTablet(){
    return '<section class="living-rating-tablet" aria-label="Рейтинг игроков в нарды" data-rating-kind="long" data-rating-mode="paid"><div class="living-rating-screen"><header class="living-rating-heading"><strong class="living-rating-title">РЕЙТИНГ КЛУБА</strong><button data-living-rating-close aria-label="Отдалить планшет">×</button></header><nav class="living-rating-tabs" aria-label="Дисциплина"><button data-living-rating-kind="long" aria-pressed="true">Длинные</button><button data-living-rating-kind="short" aria-pressed="false">Короткие</button></nav><nav class="living-rating-tabs" aria-label="Режим игры"><button data-living-rating-mode="paid" aria-pressed="true">На фишки</button><button data-living-rating-mode="free" aria-pressed="false">Бесплатно</button></nav><div class="living-rating-columns"><span>#</span><span>Игрок</span><span>Игр: Win/loose</span><span>Очки</span></div><div class="living-rating-leaders" aria-live="polite">Загрузка…</div><p class="living-rating-method">Игр: Win/loose — игры, победы, поражения. Очки = 100 × (победы + ½ ничьих)² / (все игры + 10). Учитываются победы, ничьи и количество сыгранных партий.</p><button class="living-rating-footer" data-living-ranking><span data-living-rating-self>Ваше место: —</span><span>Приблизить →</span></button></div><button class="living-rating-peek" data-living-rating-zoom aria-expanded="false" aria-label="Приблизить планшет и открыть полный рейтинг"></button></section><button class="living-rating-backdrop" data-living-rating-close hidden aria-label="Закрыть полный рейтинг"></button>';
  }
  function paintLivingRating(tablet,result){
    tablet._result=result;
    var rows=Array.isArray(result.ranking)?result.ranking:[];if(!tablet.classList.contains('is-expanded'))rows=rows.slice(0,3);
    function games(row){return row.played==null?(Number(row.wins)||0)+(Number(row.losses)||0)+(Number(row.draws)||0):row.played;}
    tablet.querySelector('.living-rating-leaders').innerHTML=rows.length?rows.map(function(row,i){return '<div class="living-rating-row'+(row.self?' is-self':'')+'"><b>'+esc(row.rank||i+1)+'</b><span>'+esc(row.name||'Игрок')+'</span><strong>'+games(row)+':'+(row.wins||0)+'/'+(row.losses||0)+'</strong><em>'+Number(row.ratingScore||0).toFixed(1)+'</em></div>';}).join(''):'<span class="living-rating-empty">Завершённых партий пока нет</span>';
    var own=result.self||{};tablet.querySelector('[data-living-rating-self]').textContent=own.rank?'Вы: №'+own.rank+' · '+games(own)+':'+(own.wins||0)+'/'+(own.losses||0)+' · Очки '+Number(own.ratingScore||0).toFixed(1):result.guest?'Войдите, чтобы участвовать':'Вы: пока без места';
    tablet.querySelector('.living-rating-footer>span:last-child').textContent=tablet.classList.contains('is-expanded')?'Отдалить ↙':'Приблизить →';
  }
  function setLivingRatingZoom(focus,expanded){
    var tablet=focus.querySelector('.living-rating-tablet');tablet.classList.toggle('is-expanded',expanded);focus.classList.toggle('has-rating-zoom',expanded);focus.querySelector('.living-rating-backdrop').hidden=!expanded;
    tablet.setAttribute('role',expanded?'dialog':'region');if(expanded)tablet.setAttribute('aria-modal','true');else tablet.removeAttribute('aria-modal');
    tablet.querySelector('[data-living-rating-zoom]').setAttribute('aria-expanded',String(expanded));
    focus.querySelector('.living-top-table').inert=expanded;focus.querySelector(':scope>header').inert=expanded;
    if(tablet._result)paintLivingRating(tablet,tablet._result);
    tablet.querySelector(expanded?'[data-living-rating-close]':'[data-living-rating-zoom]').focus({preventScroll:true});
  }
  async function refreshLivingGame(focus){
    var button=focus?.querySelector('[data-living-game]');
    if(!button||!data||data.guest)return;
    var request=button.gameRequest=(button.gameRequest||0)+1;
    var original=button.dataset.playLabel ||= button.textContent;
    var active;
    try{active=(await pokerSocialRequest('board-games',{action:'active'})).active;}
    catch{active=null;}
    if(!button.isConnected||request!==button.gameRequest)return;
    if(active&&['long','short','chess'].includes(active.discipline)&&/^[A-HJ-NP-Z2-9]{10}$/.test(active.roomId)){
      button.dataset.resumeRoom=active.roomId;
      button.dataset.resumeGame=active.discipline;
      button.textContent=active.discipline==='chess'?'Вернуться к шахматам':focus.dataset.game==='chess'?'Вернуться к нардам':'Вернуться в текущую партию';
    }else{
      delete button.dataset.resumeRoom;
      delete button.dataset.resumeGame;
      button.textContent=original;
    }
  }
  async function loadLivingRating(focus){
    var tablet=focus.querySelector('.living-rating-tablet');if(!tablet)return;
    var kind=tablet.dataset.ratingKind,mode=tablet.dataset.ratingMode,job=(tablet._request||0)+1,gen=generation;tablet._request=job;tablet._result=null;
    tablet.querySelectorAll('[data-living-rating-kind]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.livingRatingKind===kind));});
    tablet.querySelectorAll('[data-living-rating-mode]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.livingRatingMode===mode));});
    var leaders=tablet.querySelector('.living-rating-leaders'),self=tablet.querySelector('[data-living-rating-self]');leaders.textContent='Загрузка…';self.textContent='Ваше место: —';tablet.setAttribute('aria-busy','true');
    try{
      var result;
      if(data&&data.guest){
        var response=await fetch((typeof getApiBase==='function'?getApiBase():location.origin)+'/api/board-games',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify({action:'public-ranking',discipline:kind,ratingMode:mode}),signal:AbortSignal.timeout(15000)});
        result=await response.json();
      }else result=await pokerSocialRequest('board-games',{action:'ranking',discipline:kind,ratingMode:mode});
      if(!tablet.isConnected||tablet._request!==job||gen!==generation)return;
      if(result.ok===false)throw Error(result.error||'Рейтинг недоступен');
      paintLivingRating(tablet,result);
    }catch(error){if(tablet.isConnected&&tablet._request===job&&gen===generation){leaders.innerHTML='<button data-living-rating-retry>Не удалось загрузить · повторить ↻</button>';self.textContent='Ваше место: —';}}
    finally{if(tablet.isConnected&&tablet._request===job)tablet.removeAttribute('aria-busy');}
  }
  async function focusLivingGame(game){
    var stage=dialog.querySelector('.villa-living-stage'),source=stage.querySelector('[data-living-menu="'+game+'"]'),request=++livingFocusRequest,gen=generation;
    if(!source||source.disabled)return;
    var label=source.lastElementChild,originalLabel=label.textContent;source.disabled=true;source.setAttribute('aria-busy','true');label.setAttribute('aria-live','polite');label.textContent='Загрузка…';
    try{
    await Promise.all([ensureLivingPreview(),loadLivingEquipment()]);
    await window.PokerLivingBoardPreview.preload(game,livingEquipmentAccount===data.accountId?livingEquipment||{}:{});
    if(request!==livingFocusRequest||gen!==generation||space!=='living'||!dialog.open)return;
    var old=stage.querySelector('.living-board-focus');if(old)old.remove();
    var chess=game==='chess';
    var tools='<div class="living-focus-tools">'+(chess?'<button data-living-board-flip aria-pressed="false">↻ Перевернуть</button>':'<button data-living-board-toggle aria-expanded="true">Закрыть доску</button>')+'<button data-living-equipment="'+game+'">'+(chess?'Доска и фигуры':'Доска и фишки')+'</button></div>';
    var play='<div class="living-focus-play">'+(chess?'<button data-living-game="chess">Сыграть в шахматы ↗</button><button type="button" data-chess-copy-link>Скопировать ссылку</button>':'<button type="button" class="living-focus-nards-play" data-living-game="long">Сыграть партию</button><button type="button" class="living-focus-tournament-dice" data-nards-tournaments><img src="./assets/player-hall/nards-tournament-trophy-v1.webp" width="36" height="36" alt="" aria-hidden="true"><span>Турниры</span></button>')+'</div>';
    stage.insertAdjacentHTML('beforeend','<section class="living-board-focus living-board-focus--table" data-game="'+game+'" aria-label="'+(chess?'Шахматы':'Нарды')+' · вид сверху"><header><button data-living-focus-close aria-label="Вернуться в гостиную">'+(chess?'← В гостиную':'←')+'</button>'+(chess?'<div class="living-focus-heading"><h2>Шахматы</h2></div>':'')+'</header>'+(chess?'':livingRatingTablet())+'<p class="living-focus-set" data-living-set-name></p><div class="living-top-table">'+(chess?'<div class="living-chess-table-stack">':'<div class="living-nards-table-stack">')+'<div class="living-top-board" role="img"></div>'+(chess?'<div class="living-chess-actions">'+play+tools+'</div>':'<div class="living-nards-actions">'+play+tools+'</div>')+'</div></div>'+'</section>');
    repaintLivingFocus();var focus=stage.querySelector('.living-board-focus'),table=focus.querySelector('.living-top-table');if(!chess)loadLivingRating(focus);refreshLivingGame(focus);
    if(source&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var from=source.getBoundingClientRect(),to=table.getBoundingClientRect();table.animate([{transform:'translate('+(from.x+from.width/2-to.x-to.width/2)+'px,'+(from.y+from.height/2-to.y-to.height/2)+'px) scale('+Math.max(.15,from.width/to.width)+') perspective(800px) rotateX(35deg)',opacity:.4},{transform:'none',opacity:1}],{duration:650,easing:'cubic-bezier(.2,.7,.2,1)'});}
    focus.querySelector('[data-living-focus-close]').focus({preventScroll:true});
    }catch(e){if(request===livingFocusRequest&&gen===generation){status(e.message);source.title=e.message;originalLabel='Повторить ↻';}}finally{source.disabled=false;source.removeAttribute('aria-busy');label.textContent=originalLabel;}
  }
  function livingScene(){if(data.livingAccess!==true)return '';return '<section class="villa-living-stage"'+(space==='living'?'':' inert')+' aria-label="Гостиная: длинный игровой стол, кресла напротив друг друга, шахматы и нарды"><div class="villa-billiards-heading"><small>TWO ACES · ДОМ У ОКЕАНА</small><strong>Гостиная</strong>'+(adminGames()?'<button type="button" class="villa-living-admin-stats" data-admin-game-stats>Статистика</button>':'')+'<div class="villa-living-navigation">'+startRoomControl()+'</div></div>'+livingGameTable()+'<div class="villa-living-share-actions"><button type="button" class="villa-living-invite" data-living-invite>Позвать друга</button><button type="button" class="villa-living-copy" data-living-copy-link aria-label="Скопировать ссылку" title="Скопировать ссылку"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg></button></div><button type="button" class="living-darts-wall" data-villa-darts'+(adminGames()?' aria-label="Играть в дартс"':' disabled title="Дартс временно закрыт" aria-label="Дартс временно закрыт"')+'><i aria-hidden="true"></i><span>'+(adminGames()?'Дартс':'🔒 Дартс')+'</span></button><button class="villa-living-return" data-hall-space="billiards" aria-label="Вправо в бильярдную">→<span>Бильярдная</span></button></section>';}
  async function travelLiving(entering){
    if(data.livingAccess!==true)return;
    var roomEl=dialog.querySelector('.player-hall__room');
    if(!roomEl||roomEl._cancelPassage)return;
    var source=roomEl.querySelector(entering?'.villa-billiards-stage':'.villa-living-stage'),destination=roomEl.querySelector(entering?'.villa-living-stage':'.villa-billiards-stage');
    var animations=[],cancelled=false,gen=generation,req=request;
    function cleanup(){if(cancelled)return;cancelled=true;animations.forEach(function(a){a.cancel();});delete roomEl.dataset.livingTransition;delete roomEl._cancelPassage;roomEl.inert=false;dialog.removeEventListener('close',cleanup);}
    function current(){return !cancelled&&roomEl.isConnected&&dialog.open&&gen===generation&&req===request;}
    roomEl._cancelPassage=cleanup;roomEl.inert=true;dialog.addEventListener('close',cleanup);
    try{
      if(entering){
        var image=new Image();image.src="./assets/player-hall/living-ocean-v1.webp?v=terrace2";
        await Promise.all([image.decode(),loadLivingEquipment()]);
      }else await prepareBilliardsArt();
      if(!current())return;
      if(!entering)destination.style.setProperty('--billiards-table-art','url("'+billiardsSkinArt()+'")');
      if(source.animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        roomEl.dataset.livingTransition='true';
        // Measure the destination before animating, using the same viewport as
        // the settled room. Scaling these surfaces changed backdrop coordinates.
        continueBackdrop(dialog,destination,null);
        var options={duration:350,easing:'ease-in-out',fill:'both'};
        animations.push(source.animate([{opacity:1},{opacity:0}],options));
        animations.push(destination.animate([{opacity:0},{opacity:1}],options));
        await Promise.all(animations.map(function(a){return a.finished;}));
      }
      if(current()){animations.forEach(function(a){a.cancel();});animations=[];space=entering?'living':'billiards';camera='wide';syncRoom();syncVillaBackdrop();}
    }catch(error){if(current())status('Не удалось открыть комнату. Попробуйте ещё раз.');}finally{cleanup();}
  }
  function garageScene(){return '<div class="player-hall__garage-scene"'+(space==='garage'?'':' inert')+'>'+(window.pokerGarageRadioObjectHtml?window.pokerGarageRadioObjectHtml():'')+'<button class="player-hall__garage-object player-hall__garage-object--kart" data-hall-garage="menu" aria-label="Открыть меню транспорта"><span>Ваш транспорт <b>↗</b><small>Уровень '+esc(String(data.garage?.stats?.level??1))+'</small></span></button><nav class="garage-game-passages" aria-label="Комнаты и интерьер">'+(data.livingAccess===true?'<button type="button" class="garage-games-hall" data-hall-space="living" aria-label="Войти в зал"><span class="garage-lock" aria-hidden="true">↖</span><strong>Зал</strong></button>':'')+'<button type="button" class="garage-house-passage" data-house-passage aria-label="Войти в бильярдную"><span class="garage-lock" aria-hidden="true">↗</span><strong>Бильярдная</strong><small role="status"></small></button>'+interiorButton('garageFinish')+'</nav><section class="garage-shelf-inventory" aria-label="Награды за уровни">'+(window.pokerGarageShelf?window.pokerGarageShelf(data.garage):'')+'</section></div>';}
  function roomSaveValues(){var values=Object.assign({},selection);delete values.garage;return values;}
  function mountWorkshop(){var root=dialog&&dialog.querySelector('[data-garage-workshop]');if(!root||!window.pokerMountGarageWorkshop)return;var gen=generation,req=request;window.pokerMountGarageWorkshop(root,{...data.garage,grants:data.collections?.grants},data.self,async function(look,scope){if(busy)throw Error('Дождитесь сохранения');busy=true;try{var saved=await pokerSocialRequest('player-hall',Object.assign({action:'save',version:data.version},selection,{garage:look,garageScope:scope,...(scope==='character'&&look.honorGear?{honorWear:{ring:look.honorGear.ring,bracelet:look.honorGear.bracelet}}:{})}));if(gen!==generation||req!==request)throw Error('Аккаунт изменился');if(scope==='character'){
 const changed=k=>data.garage?.loadout?.[k]!==saved.hall.garage?.loadout?.[k];
 if(tourStep==='dress'&&saved.hall.garage.loadout.suit!=='none'){
   setTimeout(()=>{
     if(req!==request||gen!==generation||!dialog.open||tourStep!=='dress')return;
     garageFocus='';syncRoom();tour('garage');
   },0);
 }
 if(['body','hair'].some(changed))window.pokerClubActivity?.('appearance','manual');
 if(window.PokerGarage.characterFields.some(k=>!['body','hair'].includes(k)&&changed(k)))window.pokerClubActivity?.('clothes','manual');
}
data=saved.hall;selection.garage=data.garage.loadout;if(window.pokerCaptureCityGarage)window.pokerCaptureCityGarage(data);window.dispatchEvent(new CustomEvent('poker-garage-saved',{detail:{loadout:data.garage.loadout}}));if(window.pokerPaintGarageRoom)window.pokerPaintGarageRoom(dialog.querySelector('.player-hall__spaces'),data.garage);return data.garage;}finally{busy=false;}});}
  function mountBicycleWorkshop(){var root=dialog&&dialog.querySelector('[data-bicycle-workshop]');if(!root||!window.pokerMountBicycleWorkshop)return;var gen=generation,req=request;window.pokerMountBicycleWorkshop(root,data.garage.bicycle||window.PokerBicycle.view(null,data.garage.stats.level),data.self,async function(look){if(busy)throw Error('Дождитесь сохранения');busy=true;try{var saved=await pokerSocialRequest('player-hall',Object.assign({action:'save',version:data.version},roomSaveValues(),{bicycle:look}));if(gen!==generation||req!==request)throw Error('Аккаунт изменился');data=saved.hall;selection.garage=data.garage.loadout;window.dispatchEvent(new CustomEvent('poker-garage-saved',{detail:{bicycle:data.garage.bicycle.loadout}}));if(window.pokerPaintGarageRoom)window.pokerPaintGarageRoom(dialog.querySelector('.player-hall__spaces'),data.garage);return data.garage.bicycle;}finally{busy=false;}});}
  function mountScooterWorkshop(){var root=dialog&&dialog.querySelector('[data-scooter-workshop]');if(!root||!window.pokerMountScooterWorkshop)return;var gen=generation,req=request;window.pokerMountScooterWorkshop(root,data.garage.scooter||window.PokerScooter.view(null,data.garage.stats.level),data.self,async function(look){if(busy)throw Error('Дождитесь сохранения');busy=true;try{var saved=await pokerSocialRequest('player-hall',Object.assign({action:'save',version:data.version},roomSaveValues(),{scooter:look}));if(gen!==generation||req!==request)throw Error('Аккаунт изменился');data=saved.hall;selection.garage=data.garage.loadout;window.dispatchEvent(new CustomEvent('poker-garage-saved',{detail:{scooter:data.garage.scooter.loadout}}));if(window.pokerPaintGarageRoom)window.pokerPaintGarageRoom(dialog.querySelector('.player-hall__spaces'),data.garage);return data.garage.scooter;}finally{busy=false;}});}
  function importedCarPanel(){
    var transport=garageTransportIds[garageVehicle];
    var source=transport==='bmw-e60'?['2009-bmw-m5-e60-3f8cf1cdc3d941dfbfd1c730229da3f3','Galaxy Car Showroom']:['ford-mustang-shelby-gt500-0eaa7a16796540f29461ddae05ecdeb3','Jiaxing'];
    requestAnimationFrame(function(){
      var root=dialog.querySelector('[data-imported-car-workshop="'+transport+'"]');
      if(!root||root._mounted)return;
      root._mounted=true;
      var gen=generation,req=request;
      window.pokerMountGarageWorkshop(root,data.garage,data.self,async function(upgrades){
        if(busy)throw Error('Дождитесь сохранения');
        busy=true;
        try{
          var result=await pokerSocialRequest('player-hall',Object.assign({action:'save',version:data.version},roomSaveValues(),{importedCar:{transport,upgrades}}));
          if(gen!==generation||req!==request)throw Error('Аккаунт изменился');
          data=result.hall;
          window.dispatchEvent(new CustomEvent('poker-garage-saved'));
          window.pokerPaintGarageRoom(dialog.querySelector('.player-hall__spaces'),data.garage);
          return {loadout:data.garage.importedCars?.[transport]||upgrades};
        }finally{if(gen===generation&&req===request)busy=false;}
      },{transport,title:garageVehicleNames[garageVehicle],source});
    });
    return '<section class="player-hall__section-panel player-hall__garage-panel player-hall__garage-panel--workshop"><button type="button" data-hall-garage="" hidden aria-label="Закрыть настройки"></button><div data-imported-car-workshop="'+transport+'" data-focus="kart"></div></section>';
  }
  function roadPanel(){
    const G=window.PokerGarage,level=data.garage.stats.level,grants=data.collections?.grants||[]
    const selected=garageModel()?.id
    const rows=G.roadVehicles.filter(v=>!G.adminTransport(v.id)||adminGarage())
    const cards=rows.sort((a,b)=>Number(b.id===selected)-Number(a.id===selected)).map(v=>{
      const owned=v.level?level>=v.level:G.adminTransport(v.id)||grants.includes(v.id+':vehicle')
      const unlock=v.level?'Уровень '+v.level:G.adminTransport(v.id)?'Для администратора':v.id<7?'Победа в турнире недели':v.id===7?'Победа в турнире месяца':['25 побед','50 побед','100 побед','5 коллекций'][v.id-8]
      const s=G.roadStats(v.id,level),next=s.next&&G.roadStats(v.id,s.next)
      const stages=v.steps.map(n=>'<span style="padding:4px 6px;border-radius:6px;background:'+(n<=level?'#23604c':'#303b40')+'">'+n+'</span>').join(' ')
      return '<details style="padding:12px;background:#152423;color:#f5f2e8;border-radius:12px;margin:6px 0" '+(selected===v.id?'open':'')+'><summary style="cursor:pointer"><b>'+v.title+'</b> · '+s.speed+' км/ч<br><small style="color:#e6c58e">'+(selected===v.id?'Выбрано':owned?'Открыто':'Закрыто · '+unlock)+' · '+(v.steps.length?s.stage+'/5':'Максимум')+'</small></summary>'+
        '<p>Разгон '+s.accel.toFixed(1)+' м/с²<br>Управляемость '+s.turn+'/100<br>Тормоза '+s.brake+'/100</p>'+
        (stages?'<p>Уровни улучшений</p>'+stages:'')+'<p>'+(next?'На ур. '+s.next+' → '+next.speed+' км/ч · максимум '+v.top+' км/ч':'Максимальная комплектация')+'</p></details>'
    })
    return '<section class="player-hall__section-panel garage-car-menu" style="overflow-y:auto;max-height:70dvh"><header><h3>Динамика · ур. '+level+'</h3><button data-hall-garage="menu">Назад</button></header><p>Каждая ступень автоматически повышает скорость, разгон на 0,6 м/с², управляемость и тормоза на 2 балла. Для закрытых моделей показаны параметры на твоём уровне.</p>'+cards.join('')+'<p>Катер, яхта и вертолёт — выставочные награды.</p></section>'
  }
  function garageCameraFocus(){
    return garageFocus==='menu'||garageFocus==='road'?'':garageFocus;
  }
  function garageModel(){
    const choice=garageChoice();
    if(!choice)return null;
    return window.PokerGarage.roadSetup({transport:choice.transport,villaKit:{vehicle:choice.vehicle}},data.garage.stats.level);
  }
  function transportMenu(){
    const model=garageModel(),choice=garageChoice();
    const title=choice?.vehicle!=null?model?.title:garageVehicleNames[garageVehicle];
    const city=adminGarage()&&window.pokerCityAdminAllowed===true;
    const link=(attr,label)=>'<button type="button" '+attr+'>'+label+'<span aria-hidden="true">›</span></button>';
    return '<section class="player-hall__section-panel garage-car-menu garage-sheet" aria-label="Меню транспорта">'+
      '<button class="garage-sheet-shade" data-hall-garage="" tabindex="-1" aria-hidden="true"></button>'+
      '<div class="garage-sheet-body"><header><h3>'+esc(title||'Транспорт')+'</h3><button data-hall-garage="" aria-label="Закрыть меню">×</button></header>'+
      '<div class="garage-sheet-main">'+link('data-hall-garage="kart"',garageVehicle===7?'Осмотр в 3D':'Апгрейд')+
      link('data-hall-garage="road"','Характеристики')+'</div>'+
      '<div class="garage-sheet-links">'+(choice?.vehicle===7?link('data-royal-inspect','Осмотр Royal в 3D'):'')+
      (data.self?link('data-fleet','Мой гараж'):'')+(city?link('data-villa-city','В город'):'')+link('data-villa-story','Предпоследний бай-ин')+'</div></div></section>';
  }
  function garagePanel(){if(!garageFocus||garageFocus==='radio')return '';if(garageFocus==='road')return roadPanel();if(garageFocus==='menu')return transportMenu();if(space==='garage'&&garageVehicle===6){if(Number(data.garage?.stats?.level)<3)return '<section class="player-hall__section-panel garage-car-menu"><header><h3>Самокат · с 3-го уровня</h3><button data-hall-garage="">×</button></header><p>С 3-го уровня — городской самокат. Улучшения до Hyper — к 12-му.</p></section>';requestAnimationFrame(mountScooterWorkshop);return '<section class="player-hall__section-panel player-hall__garage-panel player-hall__garage-panel--bicycle"><button data-hall-garage="" hidden></button><div data-scooter-workshop></div></section>';}if(space==='garage'&&garageVehicle===7){requestAnimationFrame(()=>{const root=dialog.querySelector('[data-hoverboard-preview]');if(root)window.pokerMountHoverboardPreview?.(root);});return '<section class="player-hall__section-panel player-hall__garage-panel player-hall__garage-panel--bicycle"><button data-hall-garage="" hidden></button><div data-hoverboard-preview></div></section>';}if(space==='garage'&&garageVehicle===5){requestAnimationFrame(mountBicycleWorkshop);return '<section class="player-hall__section-panel player-hall__garage-panel player-hall__garage-panel--bicycle"><button data-hall-garage="" hidden aria-label="Закрыть настройки"></button><div data-bicycle-workshop></div></section>';}if(space==='garage'&&adminGarage()&&window.PokerGarage.adminTransport(garageTransportIds[garageVehicle]))return importedCarPanel();if(space==='garage'&&garageVehicle===0&&Number(data.garage?.stats?.level)<window.PokerGarage.CAR_UNLOCK_LEVEL)return '<section class="player-hall__section-panel garage-car-menu"><header><h3>Машина · с 12-го уровня</h3><button data-hall-garage="" aria-label="Закрыть меню">×</button></header><p>До 12-го уровня доступны велосипед и самокат.</p></section>';if(space==='garage'&&garageVehicle>=5&&['menu','kart'].includes(garageFocus))return '<section class="player-hall__section-panel garage-car-menu"><header><h3>'+garageVehicleNames[garageVehicle]+'</h3><button data-hall-garage="" aria-label="Закрыть меню">×</button></header><p>Базовая модель · доступна</p></section>'; requestAnimationFrame(mountWorkshop);return '<section class="player-hall__section-panel player-hall__garage-panel player-hall__garage-panel--workshop"><button data-hall-garage="" hidden aria-label="Закрыть настройки"></button><div data-garage-workshop data-focus="'+esc(garageFocus)+'"></div></section>';}
  function cameraUI(){if(space==='billiards')return '';if(space==='lounge')return '';if(space==='garage')return garageCameraFocus()?'<button data-hall-garage="" aria-label="Общий план гаража">← В гараж</button>':garageVehicleSwitcher()+startRoomControl(true);return camera==='wide'?'<button class="hall-table-camera" data-hall-camera="table" aria-label="Столик"></button>':camera==='table'?'<button type="button" class="hall-table-camera hall-table-camera--back" data-hall-camera="wide" aria-label="Вернуться домой">← Домой</button>':'<button data-hall-camera="wide" aria-label="Вернуться в комнату">←</button>';}
  var billiardsArtReady;
  function prepareBilliardsArt(){
    if(!billiardsArtReady)billiardsArtReady=new Promise(function(resolve,reject){
      var image=new Image();
      image.onload=function(){resolve();};
      image.onerror=function(){billiardsArtReady=null;reject(new Error('Не удалось загрузить комнату'));};
      image.src="./assets/player-hall/billiards-ocean-v1.webp?v=terrace2";
    });
    var table=new Image();table.src=billiardsSkinArt();
    return Promise.all([billiardsArtReady,table.decode()]);
  }
  async function travelBilliards(entering){
    var roomEl=dialog.querySelector('.player-hall__room');
    if(!roomEl||roomEl._cancelPassage)return;
    var world=roomEl.querySelector('.player-hall__spaces'),stage=roomEl.querySelector('.villa-billiards-stage');
    var animations=[],cameraLayer=null,cancelled=false,gen=generation,req=request;
    function cleanup(){
      if(cancelled)return;
      cancelled=true;
      animations.forEach(function(animation){animation.cancel();});
      if(cameraLayer){cameraLayer.replaceWith(world);cameraLayer=null;}
      delete roomEl.dataset.passageTransition;
      delete roomEl._cancelPassage;
      roomEl.inert=false;
      dialog.removeEventListener('close',cleanup);
    }
    function current(){return !cancelled&&gen===generation&&req===request&&roomEl.isConnected&&dialog.open;}
    function selectRoom(){space=entering?'billiards':'garage';camera='wide';garageFocus='';loungeFocus='';loungeDraft=null;syncRoom();}
    roomEl._cancelPassage=cleanup;
    roomEl.inert=true;
    dialog.addEventListener('close',cleanup);
    try{
      if(entering)await prepareBilliardsArt();
      if(!current())return;
      roomEl.querySelector('[data-house-passage] small').textContent='';
      stage.style.setProperty('--billiards-table-art','url("'+billiardsSkinArt()+'")');
      if(!world.animate||window.matchMedia('(prefers-reduced-motion: reduce)').matches){selectRoom();return;}
      // Finish any panorama move before measuring the doorway in screen coordinates.
      world.getAnimations().forEach(function(animation){animation.finish();});
      if(!entering)selectRoom();
      var roomRect=roomEl.getBoundingClientRect(),door=roomEl.querySelector('[data-house-passage]').getBoundingClientRect();
      var x=door.left+door.width/2-roomRect.left,y=door.top+door.height/2-roomRect.top;
      var zoom=Math.min(3.2,Math.max(1.8,roomRect.width/Math.max(1,door.width),roomRect.height/Math.max(1,door.height*1.5)));
      cameraLayer=document.createElement('div');
      cameraLayer.className='player-hall__passage-camera';
      cameraLayer.style.transformOrigin=x+'px '+y+'px';
      world.before(cameraLayer);cameraLayer.appendChild(world);
      roomEl.dataset.passageTransition=entering?'entering':'leaving';
      var options={duration:1200,easing:'cubic-bezier(.4,0,.2,1)',fill:'both',direction:entering?'normal':'reverse'};
      animations.push(cameraLayer.animate([
        {transform:'translate(0,0) scale(1)'},
        {transform:'translate('+(roomRect.width/2-x)+'px,'+(roomRect.height/2-y)+'px) scale('+zoom+')'}
      ],options));
      animations.push(stage.animate([
        {opacity:0,clipPath:'inset(12% 28% 12% 28%)',transform:'scale(.94)',offset:0},
        {opacity:0,clipPath:'inset(12% 28% 12% 28%)',transform:'scale(.94)',offset:.4},
        {opacity:1,clipPath:'inset(0% 0% 0% 0%)',transform:'scale(1)',offset:.9},
        {opacity:1,clipPath:'inset(0% 0% 0% 0%)',transform:'scale(1)',offset:1}
      ],options));
      Array.from(stage.children).forEach(function(control){animations.push(control.animate([{opacity:0,offset:0},{opacity:0,offset:.8},{opacity:1,offset:1}],options));});
      await Promise.all(animations.map(function(animation){return animation.finished;}));
      if(current()&&entering)selectRoom();
    }catch(error){
      if(current()&&entering){var notice=roomEl.querySelector('[data-house-passage] small');if(notice)notice.textContent='Не удалось открыть комнату. Нажмите ещё раз.';}
    }finally{cleanup();}
  }
  // Decode CSS backgrounds before revealing the room. Keep failed requests retryable.
  const sceneImages=new Map();
  function sceneImage(file){
    if(!sceneImages.has(file)){
      const image=new Image();
      image.src=file.startsWith('./')?file:'./assets/player-hall/'+file;
      sceneImages.set(file,image.decode().then(()=>image).catch(e=>{sceneImages.delete(file);throw e;}));
    }
    return sceneImages.get(file);
  }
  function garageImage(id){
    const item=window.PokerGarage?.villaInteriors?.find(i=>i.id===id);
    return sceneImage(item?.garageImage||'garage-study-empty-lite.webp');
  }
  function revealRoom(){
    dialog._cancelScene?.();
    const room=dialog.querySelector('.player-hall__room');
    const garage=space==='garage';
    if(!room||tab!=='room'||garageFocus||camera!=='wide'||(!garage&&space!=='hall'))return;
    if(room.dataset.readySpace===space)return;
    const name=space,cover=document.createElement('div');
    cover.className='villa-scene-wait';
    cover.innerHTML='<span role="status">'+(garage?'Загружаем гараж…':'Загружаем виллу…')+'</span><button type="button" data-hall-close aria-label="Закрыть">×</button>';
    const back=document.createElement('button');
    back.type='button';back.dataset.hallSpace=garage?'hall':'garage';
    back.textContent=garage?'Вернуться на виллу':'Перейти в гараж';
    cover.append(back);
    dialog.append(cover);
    room.inert=true;
    let observer,done=false;
    const timer=setTimeout(fail,12000);
    function stop(){
      clearTimeout(timer);
      observer?.disconnect();
      done=true;
    }
    function cancel(){
      stop();cover.remove();room.inert=false;dialog._cancelScene=null;
    }
    dialog._cancelScene=cancel;
    function fail(){
      if(done||!cover.isConnected)return;
      stop();
      cover.querySelector('span').textContent=garage?'Не удалось загрузить гараж':'Не удалось загрузить виллу';
      const retry=document.createElement('button');
      retry.type='button';retry.textContent='Попробовать ещё раз';
      retry.onclick=()=>{cancel();render();};
      cover.append(retry);
    }
    const finish=room.querySelector('.study-style')?.dataset.finish;
    const assets=[];
    if(garage){
      const id=room.dataset.garageFinish=garageFinish();
      assets.push(garageImage(id).catch(error=>{
        if(!id||id==='classic'||done)throw error;
        // A missing theme must never block the vehicle controls. Retry on the next visit.
        room.dataset.garageFinish='classic';
        return garageImage('classic');
      }));
    }else assets.push(sceneImage(finish?'study-'+finish+'.webp':'awards-study-lite.webp'));
    if(!garage)assets.push(sceneImage('study-awards.svg'));
    const visibleImages=garage?'.garage-radio-face img':'.player-hall__character,.player-hall__display-slot img';
    for(const image of room.querySelectorAll(visibleImages)){
      if(image.src&&image.getClientRects().length)assets.push(image.decode().catch(()=>{if(!image.naturalWidth)throw Error();}));
    }
    if(garage){
      const canvas=room.querySelector('.player-hall__parked-kart');
      assets.push(new Promise((resolve,reject)=>{
        function check(){
          if(room.querySelector('.garage-vehicle-loading[data-state=error], [data-wall-ready=error]'))return reject();
          if(!room.querySelector('[data-wall-ready=yes]'))return;
          if(canvas?.dataset.fallback==='error')return reject();
          if(canvas&&getComputedStyle(canvas).visibility==='visible'&&
            (canvas.getAttribute('aria-busy')==='true'||!['basic','3d'].includes(canvas.dataset.vehicleRenderer)))return;
          resolve();
        }
        observer=new MutationObserver(check);
        observer.observe(room,{subtree:true,attributes:true,attributeFilter:['data-wall-ready','data-vehicle-renderer','data-state','aria-busy','data-fallback']});
        check();
      }));
    }
    Promise.all(assets).then(()=>requestAnimationFrame(()=>{
      if(done||!cover.isConnected)return;
      room.dataset.readySpace=name;
      cancel();
      if(dialog.open && dialog._welcomePending){dialog._welcomePending=false;welcomeToVilla();}
    }),fail);
  }
  function syncRoom(){var roomEl=dialog.querySelector('.player-hall__room'),world=roomEl.querySelector('.player-hall__spaces'),previousSpace=roomEl.dataset.space,from=getComputedStyle(world).transform,origin=getComputedStyle(world).transformOrigin;world.getAnimations().forEach(function(a){a.cancel();});roomEl.dataset.camera=camera;roomEl.dataset.space=space;
    if(previousSpace!==space && space!=='hall')showRoomHint();
    if(previousSpace!==space&&!data.guest)window.pokerClubActivity?.('room_'+space,'manual');
    world.inert=space==='billiards'||space==='living';var livingStage=roomEl.querySelector('.villa-living-stage');if(livingStage){livingStage.inert=space!=='living';paintLivingEquipment();}var billiardsStage=roomEl.querySelector('.villa-billiards-stage');if(billiardsStage){billiardsStage.inert=space!=='billiards';paintBilliardsCue(billiardsStage);if(space==='billiards')billiardsStage.style.backgroundImage='url("'+billiardsSkinArt()+'")';}roomEl.dataset.garageFocus=garageCameraFocus();if(garageFocus==='radio'&&window.pokerFrameGarageRadio)window.pokerFrameGarageRadio(roomEl,world);if(space==='garage'){world.querySelectorAll('[data-garage-src]').forEach(function(img){img.src=img.dataset.garageSrc;img.removeAttribute('data-garage-src');});if(window.pokerPaintGarageRoom)window.pokerPaintGarageRoom(world,data.garage);}roomEl.dataset.loungeFocus=loungeFocus;roomEl.querySelector('.player-hall__scene').inert=space!=='hall';var lounge=roomEl.querySelector('.player-hall__space-view--lounge');if(lounge)lounge.inert=space!=='lounge';roomEl.querySelector('.player-hall__garage-scene').inert=space!=='garage';roomEl.querySelector('.player-hall__camera-ui').innerHTML=cameraUI();syncStartRoomControl();var panel=roomEl.querySelector('.player-hall__section-panel');if(panel)panel.remove();roomEl.insertAdjacentHTML('beforeend',sectionPanel());dialog.querySelector('#playerHallTitle').textContent=space==='billiards'?'Бильярдная':space==='living'?'Гостиная · кухня · бар':space==='lounge'?'Свои · Two Aces':space==='garage'?'Гараж Манки':data.self?'Дом':'Дом игрока';var target=getComputedStyle(world);if(previousSpace!==space)delete roomEl.dataset.readySpace;if(space!=='garage'&&space!=='hall'&&previousSpace!=='living'&&space!=='living'&&previousSpace!=='billiards'&&space!=='billiards'&&from!==target.transform&&world.animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)world.animate([{transform:from,transformOrigin:origin},{transform:target.transform,transformOrigin:target.transformOrigin}],{duration:1050,easing:'cubic-bezier(.22,.7,.16,1)'});if(previousSpace!==space){delete roomEl.dataset.readySpace;revealRoom();}syncLive();}
  function goal(){var g=data.goals.find(function(x){return x.id===selection.goal;})||data.goals[0];return '<section class="player-hall__goal"><span class="player-hall__kicker">Мой следующий трофей</span><strong>'+esc(g.title)+'</strong><progress max="'+g.target+'" value="'+g.value+'"></progress><span>'+g.value+' / '+g.target+(g.id==='wins'?' побед':' наград')+'</span>'+(data.self?'<label>Выбрать цель<select data-hall-goal>'+data.goals.map(function(x){return '<option value="'+x.id+'"'+(x.id===selection.goal?' selected':'')+'>'+esc(x.title)+'</option>';}).join('')+'</select></label>':'')+'</section>';}
  function prize(item){var own=item.history&&item.history.results&&item.history.results[0];return Number(own&&own.reward)||0;}
  function categoryItems(kind){var list=data.items.filter(function(i){return i.kind===kind;});return kind==='cups'?list.sort(function(a,b){return prize(b)-prize(a)||String(b.history&&b.history.date||'').localeCompare(String(a.history&&a.history.date||''))||a.id.localeCompare(b.id);}):list;}
  function awardCard(i){return '<article'+(i.kind==='achievements'?' class="player-hall__achievement-card" data-achievement="'+esc(i.id)+'"':'')+'>'+trophy(i)+(i.history?'<strong class="player-hall__collection-title">'+esc(objectCaption(i))+'</strong>':'')+'<p>'+esc(i.kind==='achievements'&&i.condition?i.condition:i.origin)+'</p>'+ (i.kind==='achievements'&&achievementMetric(i)?'<strong class="player-hall__achievement-metric">'+esc(achievementMetric(i))+'</strong>':'')+(i.kind==='cups'?'<p class="player-hall__prize">'+money(prize(i))+'</p>':'')+(selection.featured.indexOf(i.id)>=0?'<span class="player-hall__kicker">В витрине</span>':'')+'</article>';}
  function lockedCard(i){return '<article class="player-hall__locked player-hall__achievement-card"><button class="player-hall__trophy" data-hall-locked="'+i.id+'">'+art(i)+'<span>'+esc(i.title)+'</span></button><p>'+esc(i.condition)+'</p><progress max="'+i.target+'" value="'+Math.min(i.value,i.target)+'"></progress><small>'+(i.metric&&i.metric.unit==='rub'?money(i.value):i.value.toLocaleString('ru-RU',{maximumFractionDigits:0}))+' / '+(i.metric&&i.metric.unit==='rub'?money(i.target):i.target.toLocaleString('ru-RU'))+'</small></article>';}
  window.pokerOpenPrizeCollection=async function(){
    await open(undefined,'hall')
    if(dialog?.open&&data?.self&&data.collections)showVillaCollection()
  }
  function showVillaCollection(openPath=false){
    if(!data?.collections)return;
    const d=document.createElement('dialog'),f=document.createElement('iframe'),close=document.createElement('button')
    const gen=generation,initial=data,owner=!!data.self&&!!data.linked
    d.style.cssText='padding:0;border:1px solid #576d61;border-radius:20px;background:#091311;width:min(1020px,98vw);height:94dvh;max-width:98vw;max-height:96dvh;overflow:hidden'
    f.style.cssText='width:100%;height:100%;border:0;display:block'
    close.style.cssText='position:absolute;top:10px;right:16px;border:1px solid #fff3;border-radius:22px;background:#172522;color:white;padding:9px 14px;cursor:pointer'
    close.textContent='К вилле ×';close.onclick=()=>d.close()
    f.title='Коллекции Two Aces'
    function send(payload){if(d.open)f.contentWindow.postMessage(payload,location.origin)}
    f.onload=()=>send({type:'aces-villa',openPath,motorLevel:initial.linked?initial.garage.stats.level:0,prestige:initial.collections.prestige,frequency:initial.collections.frequency,p:[initial.nick||initial.name,initial.collections.wins,...initial.collections.counts],owner,look:initial.garage.loadout,kit:initial.collections.kit,equipped:initial.collections.equipped})
    let version=initial.version
    async function receive(e){
      if(e.origin===location.origin&&e.source===f.contentWindow&&owner&&d.open&&gen===generation&&e.data?.type==='aces-review'){
        const events=firstPresentation(prizeSnapshot(data))
        if(events.length){d.close();celebrate(events)}
        return
      }
      if(e.origin===location.origin&&e.source===f.contentWindow&&owner&&d.open&&e.data?.type==='aces-replay'&&gen===generation){
        const i=e.data.i
        if(!Number.isInteger(i)||i<0||i>7||!data.collections.counts[i])return
        const now=prizeSnapshot(data),previous={...now,counts:now.counts.slice(),wins:now.wins-now.counts[i],absolute:false}
        previous.counts[i]=0;d.close();celebrate(prizeEvents(now,previous));return
      }
      if(e.origin!==location.origin||e.source!==f.contentWindow||!owner||e.data?.type!=='aces-save'||!d.open)return
      if(busy||gen!==generation||!dialog.open||version!==data.version||initial.accountId!==data.accountId)return send({error:'Откройте коллекции заново'})
      busy=true
      try{
        const result=await pokerSocialRequest('player-hall',Object.assign({},roomSaveValues(),{version,action:'save',jewels:e.data.jewels,villaKit:e.data.kit}))
        if(gen!==generation||!dialog.open)return d.close()
        data=result.hall;version=data.version;selection.garage=data.garage.loadout
        if(data.automaticVehicle)delete selection.selectedTransport;else selection.selectedTransport=data.selectedTransport
        if(livingEquipment)livingEquipment.villaKit=data.collections.kit
        if(data.collections.kit.vehicle!=null)garageVehicle=0
        window.pokerCaptureCityGarage?.(data)
        const response={ok:true,kit:data.collections.kit,equipped:data.collections.equipped}
        window.dispatchEvent(new CustomEvent('poker-garage-saved',{detail:{loadout:selection.garage}}))
        if(window.pokerPrepareHallCharacter)data._characterArt=await window.pokerPrepareHallCharacter(data.garage).catch(()=>null)
        if(gen===generation&&dialog.open)render()
        send(response)
      }catch(err){send({error:err.message||'Ошибка сохранения'})}finally{busy=false}
    }
    f.src='./villa-collections/index.html?v=salon-6'
    d.append(f,close);document.body.append(d);window.addEventListener('message',receive)
    d.addEventListener('close',()=>{window.removeEventListener('message',receive);d.remove()},{once:true});d.showModal()
  }
function villaGoals(){
 const g=data.collections?.prestige
 if(!g||!data.self||!g.goals.length)return ''
 const next=g.goals[0]
 return '<button data-villa-collections data-prize-path style="width:100%;padding:12px;border-radius:12px;border:1px solid #806944;color:#f5dcad;background:#132621">Мои цели · '+esc(next.title)+' · '+(next.unit==='wins'?'побед':'коллекций')+' до цели — '+next.remaining+' ↗</button>'
}
function honorHistory(kind){
 if(!data.self||!['all','achievements'].includes(kind)||!data.honorEvents?.length)return ''
 return '<section class="player-hall__award-section"><h3>Звания и награды</h3>'+data.honorEvents.map((e,i)=>
  '<button type="button" data-honor-replay="'+i+'" style="width:100%;padding:12px;border:1px solid #b79558;border-radius:12px;background:#102e24;color:#ffdf99;margin-bottom:7px">'+esc(e.title)+(e.month?' · '+esc(e.month):'')+'<br><small>Повторить церемонию</small></button>').join('')+'</section>'
}
function awardSections(kind){return honorHistory(kind)+villaGoals()+(data.collections?'<button type="button" style="display:block;width:100%;padding:14px;background:#132d26;color:#f5d399;border:1px solid #ad9257;border-radius:14px;margin:10px 0;font-weight:700" data-villa-collections>♠　Коллекции и браслеты　↗</button>':'')+Object.keys(labels).filter(function(k){return kind==='all'||k===kind;}).map(function(k){var list=categoryItems(k),locked=k==='achievements'?(data.achievementProgress||[]).filter(function(i){return !i.unlocked;}):[];return '<section class="player-hall__award-section"><h3>'+labels[k]+' <small>'+count(k)+'</small></h3><div class="player-hall__collection">'+list.map(awardCard).join('')+locked.map(lockedCard).join('')+'</div>'+(!list.length&&!locked.length?'<p class="player-hall__hint">'+(k==='seasons'?'Здесь появятся награды за итоговые места в рейтингах.':'Здесь появятся награды после публикации ваших результатов.')+'</p>':'')+'</section>';}).join('');}
  function collection(){return '<div class="player-hall__filters">'+['all'].concat(Object.keys(labels)).map(function(k){return '<button data-hall-filter="'+k+'" aria-pressed="'+(filter===k)+'">'+(labels[k]||'Все')+'</button>';}).join('')+'</div><p class="player-hall__hint">Полученные награды можно поставить в витрину. Силуэты показывают следующие достижения.</p>'+awardSections(filter)+(!data.linked?'<p class="player-hall__blank">Привяжите Poker21 в профиле, чтобы увидеть свои результаты.</p>':'');}
  window.addEventListener('poker-city-access',function(){if(data&&dialog.open)render();});
  function render(){var previousRoom=dialog.querySelector('.player-hall__room');if(previousRoom&&previousRoom._cancelPassage)previousRoom._cancelPassage();dialog.classList.remove('player-hall-dialog--pending');dialog.classList.toggle('player-hall-dialog--guest',!!data.guest);var y=dialog.scrollTop;dialog.classList.toggle('player-hall-dialog--immersive',tab==='room');dialog.classList.toggle('player-hall-dialog--picker',tab==='edit');dialog.innerHTML='<header class="player-hall__header">'+(tab!=='room'?'<button class="player-hall__back" '+(tab==='edit'?'data-hall-picker-back':'data-hall-tab="room"')+' aria-label="Вернуться в комнату">←</button>':'')+(hallReturn!==null&&tab==='room'?'<button data-hall-owner aria-label="Вернуться в предыдущий дом">←</button>':'')+'<div><span class="player-hall__kicker">ДВА ТУЗА · ИСТОРИЯ ИГРОКА</span><h2 id="playerHallTitle">'+(data.guest?'Вилла':data.self?'Дом':'Дом игрока')+'</h2>'+(tab==='room'?'<p class="player-hall__identity"><strong>'+esc(data.name)+'</strong><span>'+data.wins+' побед · '+data.items.length+' наград</span></p>':'')+'</div><button data-hall-close aria-label="Закрыть дом">✕</button></header>'+startRoomControl()+(tab==='room'?room():tab==='collection'?collection():tab==='edit'?picker():goal())+(data.self&&tab==='settings'?'<section class="player-hall__settings"><h3>Свет в кабинете</h3><div class="player-hall__themes">'+data.themes.map(function(t){return '<button data-hall-theme="'+t.id+'" aria-pressed="'+(selection.theme===t.id)+'"'+(!t.unlocked?' disabled':'')+'>'+esc(t.title)+(!t.unlocked?'<small>Откроется за '+t.min+' побед</small>':'')+'</button>';}).join('')+'</div><p>До пяти кубков и пяти достижений на отдельных полках. Их порядок можно менять стрелками.</p><div class="player-hall__order">'+selectedItems().map(function(i,n){return '<div><span>'+esc(objectTitle(i))+'</span><button data-hall-move="'+n+'" data-step="-1" aria-label="Переместить '+esc(i.title)+' левее"'+(!n?' disabled':'')+'>←</button><button data-hall-move="'+n+'" data-step="1" aria-label="Переместить '+esc(i.title)+' правее"'+(n===selection.featured.length-1?' disabled':'')+'>→</button></div>';}).join('')+'</div></section><footer class="player-hall__footer"><p role="status" id="playerHallStatus"></p><button class="player-hall__primary" data-hall-save>Сохранить дом</button></footer>':'');const kit=data.collections?.kit,prizeRoom=dialog.querySelector('.player-hall__room')
 if(prizeRoom)finishResidence(prizeRoom,kit)
 if(prizeRoom&&kit?.throne===7&&space==='living')prizeRoom.insertAdjacentHTML('beforeend','<svg aria-label="Трон Royal" viewBox="0 0 120 180" style="position:absolute;pointer-events:none;bottom:10%;left:5%;width:17%;z-index:3;filter:drop-shadow(0 6px 6px #0008)"><g stroke="#ddb967" stroke-width="5" fill="#501529"><path d="M22 135L15 25 36 36 60 7 84 36 105 25 98 135Z"/><path d="M20 169V124H100V169M8 106L23 129H97L112 106V143H8Z"/><path fill="#a83654" d="M25 121L34 103H86L95 121Z"/></g><text x="60" y="78" text-anchor="middle" fill="#ffdb86" font-size="38">♛</text></svg>')
 dialog.scrollTop=y;paintBilliardsCue(dialog.querySelector('.villa-billiards-stage'));applyNeon();syncStartRoomControl();if(tab==='room'&&window.pokerPaintGarageRoom)window.pokerPaintGarageRoom(dialog.querySelector('.player-hall__spaces'),data.garage);if(data._entryFrame)showEntryFrame();revealRoom();syncLive();}
  function status(message){var el=dialog.querySelector('#playerHallStatus');if(el)el.textContent=message;}
  function openItem(id){var source=dialog.querySelector('[data-hall-item="'+id+'"] img');var sourceRect=source&&source.getBoundingClientRect();var i=data.items.find(function(x){return x.id===id;});if(!i)return;if(!detail){detail=document.createElement('dialog');detail.className='player-hall-detail';detail.setAttribute('aria-labelledby','hallDetailTitle');document.body.appendChild(detail);}detail.className='player-hall-detail';detail.setAttribute('aria-labelledby','hallDetailTitle');var history=i.history,achievement=(data.achievementProgress||[]).find(function(a){return a.id===i.id;});detail.innerHTML='<button class="player-hall__detail-close" data-hall-detail-close aria-label="Закрыть награду">✕</button><div class="player-hall__enlarged">'+art(i)+'</div><span class="player-hall__kicker">'+esc(labels[i.kind])+'</span><h2 id="hallDetailTitle">'+esc(objectTitle(i))+'</h2><p>'+esc(i.kind==='achievements'&&i.condition?i.condition:i.origin)+'</p>'+(i.kind==='achievements'&&achievementMetric(i)?'<strong class="player-hall__achievement-metric">'+esc(achievementMetric(i))+'</strong>':'')+(achievement?'<p>Получено · '+esc(achievement.condition)+'</p>':'')+(history?'<div class="player-hall__result"><strong>'+esc(history.tournament)+'</strong><time>'+esc(history.date.slice(0,10).split('-').reverse().join('.'))+'</time>'+history.results.map(function(r){return '<p><span>'+esc(r.nick)+'</span><b>'+r.place+'-е место · '+money(r.reward)+'</b></p>';}).join('')+'</div><small>Опубликованные результаты клуба · призовые</small>':'')+(data.self?'<button class="player-hall__primary" data-hall-toggle="'+esc(id)+'">'+(selection.featured.indexOf(id)>=0?'Убрать из витрины':'Поставить в витрину')+'</button>':'')+((history||i.season)?'<button data-hall-result>Открыть '+(i.season?'рейтинг сезона':'результаты')+'</button>':'')+'<p id="hallDetailStatus" role="status"></p>';detail._item=i;detail.showModal();var enlarged=detail.querySelector('.player-hall__enlarged img');if(sourceRect&&enlarged&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var target=enlarged.getBoundingClientRect();enlarged.animate([{transform:'translate('+(sourceRect.left+sourceRect.width/2-target.left-target.width/2)+'px,'+(sourceRect.top+sourceRect.height/2-target.top-target.height/2)+'px) scale('+(sourceRect.width/target.width)+')',opacity:.4},{transform:'translate(0,0) scale(1)',opacity:1}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'});}}
  function updateEntry(){if(!data||!data.self)return;var entry=document.querySelector('[data-hall-entry]');if(!entry)return;var text=entry.querySelector('span span');if(text)text.textContent=data.items.length+' наград · '+data.wins+' побед · Ваша витрина';}
  function error(message){dialog.classList.add('player-hall-dialog--pending');dialog.classList.remove('player-hall-dialog--immersive','player-hall-dialog--picker');dialog.innerHTML='<header class="player-hall__header"><h2 id="playerHallTitle">Дом игрока</h2><button data-hall-close aria-label="Закрыть">✕</button></header><p role="alert">'+esc(message)+'</p><button data-hall-retry>Попробовать ещё раз</button>';}
  function warmRoomArt(){
    if(warmRoomArt.ready)return warmRoomArt.ready;
    warmRoomArt.ready=new Promise(function(resolve,reject){
      var image=dialog._roomImage||new Image();
      dialog._roomImage=image;
      function failed(){
        if(image.parentNode && image.parentNode.tagName==='PICTURE'){
          // Retry the mobile WebP if the selected AVIF could not be decoded.
          image.parentNode.removeChild(image);
          image.src=image.src;
          return;
        }
        if(image.src.endsWith('-mobile.webp')){
          image.src='./assets/player-hall/friends-hall-garage-panorama-v5-hd.webp';
          return;
        }
        dialog._roomImage=null;
        reject(Error('Не удалось загрузить интерьер виллы. Попробуйте ещё раз.'));
      }
      function loaded(){
        (image.decode?image.decode():Promise.resolve()).then(function(){
          dialog.style.setProperty('--villa-room-art','url("'+(image.currentSrc||image.src)+'")');
          resolve();
        },failed);
      }
      image.onload=loaded;
      image.onerror=failed;
      if(!image.src)image.src='./assets/player-hall/friends-hall-garage-panorama-v5-hd.webp';
      else if(image.complete){if(image.naturalWidth)loaded();else failed();}
    }).catch(function(error){warmRoomArt.ready=null;throw error;});
    return warmRoomArt.ready;
  }
  function villaLoadingMarkup(){
    return window.pokerVillaLoadingMarkup?window.pokerVillaLoadingMarkup():'<header class="player-hall__header"><h2 id="playerHallTitle">Вилла</h2><button data-hall-close aria-label="Закрыть">✕</button></header><p role="status">Загружаем виллу…</p>';
  }
  const shownHallHints = new Set();
  function finishResidence(room,kit){
    const absolute=data.collections?.absolute===true
    const level=data.guest?0:Number(data.garage?.stats?.level||0)
    const royal=kit?.villa===7
    if(!absolute&&!royal&&level<20)return
    const panel=document.createElement('div')
    panel.setAttribute('aria-hidden','true')
    panel.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:4;overflow:hidden;border-radius:inherit'
    const edge=absolute?'#f6d991':royal?'#edcf83':'#ae8958'
    const shadows=['inset 0 0 44px '+(absolute?'#054936a8':royal?'#570522':'#ffd78b26')]
    if(level>=40||absolute||royal)shadows.push('inset 0 0 0 2px '+edge)
    if(level>=60||absolute)shadows.push('inset 0 0 0 5px #160e08aa','inset 0 0 0 6px '+edge)
    panel.style.boxShadow=shadows.join(',')
    if(level>=80||absolute)panel.style.background='radial-gradient(ellipse 32% 14% at 50% 0%,#ffe8a72e,transparent),radial-gradient(ellipse 32% 10% at 50% 100%,#ffdb8d26,transparent)'
    if(level>=100||absolute)for(const y of ['top','bottom'])for(const x of ['left','right']){
      const corner=document.createElement('i')
      corner.style.cssText='position:absolute;'+x+':8px;'+y+':8px;width:25px;height:25px;border-'+x+':2px solid '+edge+';border-'+y+':2px solid '+edge
      panel.append(corner)
    }
    if(absolute)panel.innerHTML+='<svg viewBox="0 0 180 22" width="148" style="position:absolute;bottom:0;left:50%;transform:translateX(-50%)"><path fill="#092d25" stroke="#f6d991" d="M0 22L22 1H158L180 22Z"/><text x="90" y="15" font-size="11" letter-spacing="2" fill="#ffe4a3" text-anchor="middle">ABSOLUTE · 8/8</text></svg>'
    room.append(panel)
  }
  const prizeNames=['Mystery','Тракторист','Боевой Касарь','Magic','Нокаут','Фаст-трек','Боевой Пятак','Royal']
  const cupDays=['monday','tuesday','wednesday','thursday','friday','saturday','sunday','month']
  function prizeSnapshot(h){
    const c=h.collections
    return {milestones:(c.milestones||[]).map(x=>x.art),wins:c.wins,counts:c.counts,absolute:c.absolute===true,months:(h.garage?.stats?.earnedHonors||[]).filter(s=>/^month:\d\d\.\d{4}$/.test(s)).sort(),level:h.garage?.stats?.level||1}
  }
  function prizeEvents(now,old,source=data){
    const list=[]
    now.counts.forEach((count,i)=>{
      const added=count-old.counts[i]
      if(added<=0)return
      const first=!old.counts[i],gold=i===7&&old.counts[i]<2&&count>=2
      list.push({i,title:prizeNames[i],cup:cupDays[i],caption:'Побед в серии · '+count,
        text:i<7?(count>=3?'Открыты все 5 наград. На костюме появилась новая звезда.':count===2?'Открыт браслет серии.':'Открыты перстень, костюм и машина серии V.'):[first?'Открыты машина, образ, перстень и игровой комплект.':'',i===7&&first?'Также доступны часы, трон и оформление Royal.':'',gold?'Открыты золотая окраска и золотой перстень.':'',old.counts[i]<3&&count>=3?(i===7?'Открыто купе Royal.':'Открыт платиновый образ.'):'',old.counts[i]<5&&count>=5?(i===7?'Открыта яхта Royal.':'Открыт автомобиль серии V.'):'',!first&&!gold?'Победа добавлена в коллекцию.':''].filter(Boolean).join(' '),
        car:first||gold||(i===7&&count>=5),bracelets:added,previous:old.counts[i],count})
    })
    // Ordinary wins have their own per-tournament entry receipts.
    if(Array.isArray(old.milestones)){
      const prizes=(source.collections.milestones||[]).filter(x=>x.slot&&!old.milestones.includes(x.art))
      if(prizes.length)list.push({title:'Новые награды',path:true,caption:'Открыто · '+prizes.length,cup:'champion',text:prizes.map(x=>x.title).join(' · ')})
    }
    if(now.absolute&&!old.absolute)list.push({title:'Абсолютный чемпион',caption:'Все восемь коллекций',cup:'month',text:'Вилла Absolute открыта. На фасаде появилась золотая корона, а у входа — дорожка с восемью ромбами.'})
    if(now.level>old.level){
      const items=(source.garage.catalog||window.PokerGarage.catalog(source.garage.stats)).filter(x=>x.target>old.level&&x.target<=now.level&&window.PokerGarage?.visibleReward(x))
      const looks=(window.PokerGarage?.themedOutfits||[]).filter(o=>!o.hidden&&o.level>old.level&&o.level<=now.level&&items.some(x=>x.outfit===o.id))
      const gates=[[3,'Самокат'],[7,'Ховерборд'],[12,'Первая машина'],[20,'Номера с двумя нулями в конце'],[30,'Номера с тремя одинаковыми буквами'],[50,'Номера с тремя одинаковыми цифрами'],[75,'Особые серии номеров'],[100,'Номера 777 с тремя одинаковыми буквами']]
      const access=gates.filter(([n])=>old.level<n&&n<=now.level).map(([,name])=>name)
      const G=window.PokerGarage
      const preset=G.roadLooks.filter(o=>o.level>old.level&&o.level<=now.level).at(-1)
      const look=looks.at(-1)
      const wearable=items.filter(i=>G.characterFields.includes(i.kind)&&i.key!=='patch:name').sort((a,b)=>b.target-a.target)[0]
      const vehicle=G.roadVehicles.filter(v=>v.level>old.level&&v.level<=now.level).at(-1)
      const gift=[
        look&&{outfit:look.id,title:look.title,n:look.level,major:true},
        preset&&{preset:preset.level,title:preset.title,n:preset.level,major:true},
        vehicle&&{vehicle:vehicle.id,title:vehicle.title,n:vehicle.level,major:true},
        wearable&&{key:wearable.key,title:wearable.title,n:wearable.target},
        ...items.map(i=>({key:i.key,title:i.title,n:i.target}))
      ].filter(Boolean).sort((a,b)=>b.n-a.n)[0]
      if(gift)gift.rarity=G.rarityFor(gift.n,gift.major)
      const equipment=(source.collections.levelInventory||[]).filter(row=>row.level>old.level&&row.level<=now.level)
      for(const v of window.PokerGarage?.roadVehicles||[]){
        if(v.level==null&&!source.collections.grants?.includes(v.id+':vehicle')&&!(source.adminGameAccess&&window.PokerGarage.adminTransport(v.id)))continue
        const n=v.steps.filter(n=>old.level<n&&n<=now.level).at(-1)
        if(n)equipment.push({title:v.title,vehicle:v.id,names:['До '+window.PokerGarage.roadStats(v.id,n).speed+' км/ч']})
      }
      const earned=n=>old.level<n&&n<=now.level
      const specials=G.allLevelRewards(source.garage.stats).filter(i=>i.kind==='special'&&earned(i.target))
      const cards=[
        ...specials.map(i=>({title:i.title,group:i.caption,preview:i.image,special:i.slot})),
        ...G.levelVehicles.filter(v=>earned(v.level)).map(v=>({title:v.title,group:'Гараж',vehicle:v.id})),
        ...villaUpgrades.filter(([n])=>earned(n)).map(([level,title])=>({title,group:'Вилла в городе',icon:'villa',level})),
        ...G.rankStyles.filter(v=>earned(v.level)).map(v=>({title:v.title,group:'Оформление',icon:'frame'})),
        ...looks.map(o=>({title:o.title,group:'Образ',outfit:o.id})),
        ...G.roadLooks.filter(v=>earned(v.level)).map(v=>({title:v.title,group:'Комплект',preset:v.level})),
        ...access.map(title=>({title,group:'Доступ',icon:title.startsWith('Номера')?'plate':'access',vehicle:({Самокат:'scooter',Ховерборд:'hoverboard','Первая машина':'kart'})[title]})),
        ...items.filter(i=>!looks.some(o=>o.id===i.outfit)).map(i=>({title:i.title,key:i.key,group:G.groups[i.kind]})),
        ...equipment.flatMap(row=>row.names.map((title,i)=>({title,group:row.title,preview:row.previews?.[i],vehicle:row.vehicle})))
      ]
      if(cards.length&&now.level===old.level+1)list.push({title:'Уровень '+now.level,gift:gift||cards.find(c=>c.preview||c.vehicle!=null||c.icon),rewardLevel:now.level,caption:gift?.title||'Новые награды',level:true,look:gift?.outfit,cards})
      else {
      const garage=window.PokerGarage
      const summary=garage.levelSummary(old.level,now.level,source.collections.levelInventory,{
        catalog:source.garage.catalog,levelStyle:source.garage.stats?.levelStyle,grants:source.collections.grants,admin:source.adminGameAccess
      })
      const plan=garage.levelPresentation(old.level,now.level,summary)
      if(plan.extra?.slot==='cue')plan.cueName=source.nick||source.name
      list.push({level:true,summary,plan})
      }
    }
    return list
  }
  function levelChip(){
    return '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true">'+
      '<circle cx="50" cy="50" r="44" stroke-width="7" stroke-dasharray="14 20.56" stroke-dashoffset="7"/>'+
      '<circle cx="50" cy="50" r="37" stroke-width="1.5"/></svg>'
  }
  function showLevelProgress(plan,host){
    if(!host?.append)return
    host.querySelector?.('.level-brief')?.remove()
    const brief=document.createElement('aside')
    brief.className='level-brief'
    brief.setAttribute('role','status')
    const {next,count}=plan
    const unit=count%10===1&&count%100!==11?'улучшение':
      count%10>=2&&count%10<=4&&(count%100<12||count%100>14)?'улучшения':'улучшений'
    const image=next&&window.PokerGarage.levelImage(next)
    brief.innerHTML=`<div class="level-badge">${levelChip()}<b>${plan.level}</b></div>
      <div class="level-brief-copy"><strong>Новый уровень</strong><span>${count} ${unit} в мастерской</span></div>
      ${next?`<div class="level-coming">${image?`<img src="${esc(image)}" alt="">`:''}<span>${next.target} ур.</span><b>${esc(next.title)}</b></div>`:''}
      <i aria-hidden="true"></i>`
    host.append(brief)
    setTimeout(()=>brief.remove(),4600)
  }
  function levelSparkles(){
    return Array.from({length:32},(_,i)=>`<i style="left:${(i*67+11)%100}%;top:${(i*37+7)%95}%;animation-delay:-${(i*13)%31/10}s;--size:${i%4+2}px"></i>`).join('')
  }
  function levelStage(plan){
    const special=plan.variant==='milestone'
    const arches=Array.from({length:5},(_,i)=>`<path d="M${13+i*11} 300V189Q${13+i*11} ${54+i*7} 210 ${10+i*8}Q${407-i*11} ${54+i*7} ${407-i*11} 189V300" opacity="${.75-i*.115}"/>`).join('')
    const rays=Array.from({length:31},(_,i)=>`<path d="M210 297L${Math.round(210+350*Math.cos(i*Math.PI/30))} ${Math.round(297-350*Math.sin(i*Math.PI/30))}" />`).join('')
    return `<div class="level-scene ${special?'level-grand':''}">
      <svg class="level-vault" viewBox="0 0 420 340" preserveAspectRatio="none" aria-hidden="true">
        <g stroke="currentColor" fill="none" stroke-width=".8"><g opacity=".26">${rays}</g>${arches}
        <path d="M0 292H420M0 298H420" opacity=".6"/></g>
      </svg><div class="level-sparks" aria-hidden="true">${levelSparkles()}</div>
      <div class="level-plinth"></div><div class="level-art"></div>
    </div>`
  }
  function levelArt(stage,plan,garage){
    const G=window.PokerGarage
    const jewel=plan.wearable&&['ring','bracelet'].includes(plan.wearable.kind)
    const car=plan.model
    const modelFirst=plan.variant==='milestone'||!plan.focus
    const withModel=!!car&&(modelFirst||!!plan.outfit)
    stage.classList.toggle('has-model',withModel)
    stage.classList.toggle('has-look',!!plan.outfit)
    const add=(name,src)=>{
      const img=document.createElement('img')
      img.className='level-art-'+name;img.alt=''
      img.onerror=()=>{img.remove();stage.classList.add('art-unavailable')}
      img.onload=()=>img.classList.add('is-ready')
      stage.append(img);img.src=src
      if(img.complete&&img.naturalWidth)img.classList.add('is-ready')
    }
    if(plan.extra){
      const gift=plan.extra;
      stage.dataset.special=gift.slot;
      if(gift.options){
        const set=document.createElement('div');set.className='level-early-choice';
        for(const row of gift.options){
          const token=document.createElement('span');
          token.style.setProperty('--token',row.color||'#1b443d');
          token.innerHTML=({suit:'<svg viewBox="0 0 64 64"><path d="M22 9Q32 21 42 9L55 16L61 32L49 37L46 29V55H18V29L15 37L3 32L9 16Z"/><path d="M32 17V55M22 41L27 37M42 41L37 37"/></svg>',
            paint:'<svg viewBox="0 0 64 64"><path d="M32 5C28 15 13 29 13 40A19 19 0 0 0 51 40C51 29 36 15 32 5Z"/><path d="M21 39Q21 49 32 51"/></svg>',
            cue:'<svg viewBox="0 0 64 64"><circle cx="18" cy="21" r="10"/><path d="M7 53L54 6L58 10L10 57ZM38 22L42 26"/></svg>'})[row.kind];
          const label=document.createElement('small');label.textContent={suit:'Одежда',paint:'Авто',cue:'Кий'}[row.kind];
          token.append(label);set.append(token);
        }
        stage.append(set);
      }else{
        add('special',gift.image);
        if(gift.slot==='cue'&&plan.cueName){
          const name=document.createElement('span');name.className='level-cue-signature';
          name.textContent=plan.cueName;stage.append(name);
        }
      }
      return;
    }
    const modelImage=car&&G.levelImage(car)
    if(withModel&&modelImage)add('model',modelImage)
    if(jewel)add(plan.outfit?'inset':'jewel',G.levelImage(plan.wearable))
    // Use the already loaded catalogue, including on a cold launch before
    // app-garage-workshop has been requested. This never changes the saved look.
    if(plan.outfit||(!jewel&&plan.wearable)){
      const clean={...G.defaults,...garage.loadout,villaKit:undefined,villaJewels:undefined,honorGear:undefined}
      const look=G.previewLevelReward(clean,garage.stats,plan)
      const slot=plan.wearable?.kind
      // Small accessories disappear at character scale. Reuse the wardrobe
      // artwork at display size, keeping full-body previews for outfits.
      if(!plan.outfit&&!withModel&&['watch','necklace','shoes','hat','carry','helmet','hair'].includes(slot)){
        if(slot==='helmet'){
          const helmet=G.loadHelmet(true,look.visor,true,look.helmet)
          if(helmet?.src){add('jewel',helmet.src);return}
        }else{
          const canvas=document.createElement('canvas')
          canvas.className='level-art-jewel is-ready'
          stage.append(canvas)
          const unavailable=()=>{
            canvas.remove()
            stage.classList.add('art-unavailable')
          }
          if(G.paintWardrobePreview(canvas,slot,look,unavailable))return
          canvas.remove()
        }
      }
      const image=G.wardrobeImage('body',look.body)
      Promise.all([G.loadWardrobe(look),image.decode(),
        look.helmet!=='none'?G.loadHelmet(true,look.visor,true,look.helmet)?.decode():null]).then(()=>{
        if(!stage.isConnected)return
        const art=G.renderCharacter(image,look)
        const canvas=document.createElement('canvas')
        canvas.width=art.width;canvas.height=art.height
        canvas.getContext('2d').drawImage(art,0,0)
        canvas.className='level-art-player'
        stage.append(canvas)
      }).catch(()=>{if(stage.isConnected)stage.classList.add('art-unavailable')})
    }
    if(withModel&&!modelImage){
      const canvas=document.createElement('canvas')
      canvas.className='level-art-model'
      stage.append(canvas)
      const render=()=>{
        if(!canvas.isConnected)return
        const look=G.fitChassisParts({...G.defaults,chassis:car.kind==='chassis'?car.id:G.defaults.chassis})
        window.pokerPaintSavedGarageVehicle?.(canvas,look,{trim:true,night:false})
      }
      if(window.pokerPaintSavedGarageVehicle)render()
      else Promise.resolve(window.pokerEnsureScriptDomains?.(['news-vehicles'])).then(render).catch(()=>canvas.remove())
    }
  }
  function presentLevelPage(d,root,a,garage,onClose,onTry){
    const plan=a.plan,special=plan.variant==='milestone'
    const label=plan.from+1===plan.level?'Уровень '+plan.level:'Уровни '+(plan.from+1)+'–'+plan.level
    const tag=plan.level===100?'Вершина клуба':special?'Юбилейный уровень':'Новая награда'
    const title=plan.primary?.title||a.summary.cards[0].title
    const sound=`<button type="button" class="level-sound" aria-label="Музыка"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 9H7L12 5V19L7 15H3Z"/><path d="M15 8Q19 12 15 16M18 5Q25 12 18 19"/></svg></button>`
    const sub=plan.extra?plan.extra.caption:plan.outfit&&plan.primary!==plan.outfit?plan.outfit.title:
     plan.primary?.kind==='ring'?'Кольцо':plan.primary?.kind==='bracelet'?'Браслет':plan.outfit?'Новый образ':''
    const choices=plan.choices.length>1?`<div class="level-options" aria-label="Выбор украшения">${plan.choices.map((item,k)=>
      `<button type="button" data-prize-index="${k}" aria-pressed="${k===0}">${esc(item.title)}</button>`).join('')}</div>`:''
    d.classList.add('level-celebration')
    d.dataset.variant=plan.variant
    d.setAttribute('aria-labelledby','level-title')
    d.scrollTop=0
    root.innerHTML=`<header class="level-heading">
      <div class="level-brand">♠︎　TWO ACES　♠︎</div>
      <div class="level-tag">${tag}</div>
      <h2 tabindex="-1" id="level-title" autofocus>${esc(label)}</h2>
      ${special?'<div class="level-audio">'+sound+'</div>':''}
    </header>
    <div class="level-sheet">
      ${levelStage(plan)}
      <div class="level-caption"><span>${esc(sub)}</span><h3>${esc(title)}</h3></div>
      ${choices}
      ${special?'<button type="button" class="level-finish">Выбрать интерьер и титул　›</button>':''}
      <details class="level-inventory"><summary>Все награды<span aria-hidden="true"></span></summary>
        ${window.PokerGarage.levelCardsHtml(a.summary)}
      </details>
    </div>
    <footer><button type="button" class="level-primary">${plan.extra?plan.extra.action:plan.focus?'Примерить':'Посмотреть в гараже'}</button>
      <button type="button" class="level-dismiss">Закрыть</button></footer>`
    const sheet=root.querySelector('.level-sheet')
    const stage=root.querySelector('.level-art')
    const details=root.querySelector('.level-inventory')
    details.ontoggle=()=>{
      if(!sheet.isConnected)return
      sheet.scrollTop=details.open?sheet.scrollTop+details.getBoundingClientRect().top-sheet.getBoundingClientRect().top:0
    }
    for(const button of root.querySelectorAll('[data-prize-index]')){
      button.onclick=()=>{
        const choice=plan.choices[Number(button.dataset.prizeIndex)]
        plan.wearable=choice;plan.focus=choice.kind
        for(const other of root.querySelectorAll('[data-prize-index]'))other.setAttribute('aria-pressed',String(other===button))
        const image=stage.querySelector('.level-art-jewel,.level-art-inset')
        if(image)image.src=window.PokerGarage.levelImage(choice)
        if(plan.primary.kind===choice.kind)root.querySelector('h3').textContent=choice.title
      }
    }
    root.querySelector('.level-primary').onclick=onTry
    const finish=root.querySelector('.level-finish')
    if(finish)finish.onclick=()=>{plan.extra={slot:'finish'};onTry()}
    root.querySelector('.level-dismiss').onclick=onClose
    if(d.open)root.querySelector('h2').focus({preventScroll:true})
    levelArt(stage,plan,garage)
    if(special){
      const button=root.querySelector('.level-sound')
      import('./app-cup-ceremony.mjs?v=10').then(({audioControl})=>{
        if(button.isConnected&&d.open)audioControl(button,d)
      }).catch(()=>button.remove())
    }
  }

  async function tryLevelReward(plan,owner,startup){
    const target=plan.extra?.slot
    const room=target||plan.focus?'hall':'garage',focus=target?'':plan.focus||'menu'
    if(startup){
      await window.pokerEnsureLazyDomains(['villa','garage'],{scripts:true,styles:true})
      await open(undefined,room,focus)
    }else if(dialog?.open&&owner===data?.accountId){
      space=room;camera='wide';garageFocus=focus;syncRoom()
    }
    if(target&&dialog?.open&&owner===data?.accountId){
      if(target==='cue')openLevelCue('sovereign')
      else showStudy(target)
      return
    }
    if(!plan.focus)return
    requestAnimationFrame(()=>{
      if(!dialog?.open||owner!==data?.accountId||garageFocus!==focus)return
      dialog.querySelector('[data-garage-workshop]')?.previewLevelReward?.(plan)
    })
  }
  function firstPresentation(now,source=data){
    const before={...now,wins:0,counts:Array(8).fill(0),months:now.months,absolute:false,milestones:[]}
    return prizeEvents(now,before,source)
  }
  window.addEventListener('honor-equipped',e=>{
    if(dialog?.open&&data?.self&&data.accountId===e.detail.accountId){
      data=e.detail
      render()
    }
  })
  window.pokerPresentNewPrizes=hall=>checkPrizes(hall,true)
  function checkPrizes(source=data,startup=false){
    if(document.querySelector('.aces-celebrate[open],.aces-honor[open],.aces-entry-cups[open]'))return false
    const data=source
    if(!data.self||data.guest||!data.accountId||!data.collections||!data.linked)return false
    const c=data.collections,key='aces:prizes:v2:'+JSON.stringify([data.accountId,data.nick]),now=prizeSnapshot(data)
    let local
    try{local=JSON.parse(localStorage.getItem(key)||'null')}catch{}
    const old=JSON.stringify(local)===JSON.stringify(now)?local:c.seen||local
    const returning=Array.isArray(old?.counts)&&old.counts.length===8&&Array.isArray(old.months)
    // The dedicated weekly ceremony has its own server receipts.
    // Never consume an unrendered award while the lazy catalogue is loading.
    if(returning&&now.level>old.level&&!window.PokerGarage?.levelPresentation)return false
    const list=returning?prizeEvents(now,old,data).filter(a=>!(a.i<7&&a.count<=3)):[]
    // A non-modal progress message must not displace a cup or a Royal win.
    const progress=list.findIndex(a=>a.plan?.variant==='progress')
    const brief=progress<0?null:list.splice(progress,1)[0].plan
    const save=()=>{
      if(brief)showLevelProgress(brief,dialog?.open?dialog:document.body)
      c.seen=now
      try{localStorage.setItem(key,JSON.stringify(now))}catch{}
      if(typeof pokerSocialRequest==='function')pokerSocialRequest('player-hall',{action:'prizes-seen',snapshot:now}).catch(()=>{})
    }
    if(!list.length){if(JSON.stringify(c.seen)!==JSON.stringify(now))save();return false}
    celebrate(list,save,data,startup)
    return true
  }
  function celebrate(list,onSeen,source=data,startup=false){
    const data=source
    const d=document.createElement('dialog'),owner=data.accountId
    d.className='aces-celebrate'
    d.style.cssText='padding:0;color:#ffefcf;border:1px solid #aa8749;border-radius:22px;width:min(410px,94vw);max-height:92dvh;background:#0a1716;text-align:center;overflow:auto'
    d.innerHTML=`<style>
    .aces-celebrate::backdrop{background:#010809d9}
    .aces-celebrate article{outline:none;padding:24px 18px;background:radial-gradient(ellipse at 50% 28%,#4e4934,transparent 58%)}
    .aces-celebrate small{letter-spacing:2px;color:#edce8f;font:12px system-ui}
    .aces-celebrate h2{overflow-wrap:anywhere;font:30px Georgia;margin:9px auto}
    .aces-celebrate p{white-space:pre-line;font:15px/1.45 system-ui;color:#eee8d8;margin:14px 0}
    .aces-celebrate button{cursor:pointer;padding:12px 16px;border:0;border-radius:24px;background:#edd197;color:#201707;font:bold 15px system-ui}
    .aces-celebrate button+button{background:transparent;color:#decda9}
    .aces-celebrate figure{height:min(36dvh,278px);position:relative;margin:0 -18px;overflow:hidden}
    .aces-celebrate figure>*{position:absolute;object-fit:contain;filter:drop-shadow(0 8px 8px #0008)}
    .aces-celebrate .cup{width:50%;height:72%;top:5%;left:25%;animation:acesRise .68s ease-out both}
    .aces-celebrate .ride{width:75%;height:53%;bottom:0;right:0;animation:acesRide 1s .85s both}
    .aces-celebrate .winner{height:94%;width:48%;left:-1%;bottom:0;animation:acesRise .55s .45s both}
    .aces-celebrate .group .cup{left:36%;height:55%}
    dialog.gift-dialog{width:min(100vw,450px)!important;max-width:100vw;max-height:100dvh!important;border:0!important;scrollbar-width:none;container-type:inline-size}
    .aces-celebrate .level-gift{padding:5px 7px 15px;font:700 14px/1.2 system-ui;background:#001d17;color:#fff0d4}
    .level-gift header,.gift-brand,.level-gift h3,.level-gift .gift-grade{display:flex;align-items:center;gap:12px}
    .level-gift header{padding:0 6px;font-size:13px;color:#ffe1a0}
    .gift-brand{margin-right:auto;gap:0;letter-spacing:2px;color:#ffce6b}
    .gift-brand i{font:800 11px Georgia;border:2px solid;border-radius:4px;padding:3px;height:22px;transform:rotate(-16deg)}
    .gift-brand i+i{transform:rotate(14deg);margin-left:-6px;background:#00241d}
    .gift-brand b{border-left:1px solid #cbad6b99;padding-left:10px;margin-left:12px;font-size:15px}
    .gift-brand b small{display:block;font:700 8px system-ui}
    .aces-celebrate .level-gift header button{background:#00251d;border:1px solid #edba58;border-radius:50%;width:34px;height:34px;padding:0;font:22px system-ui;color:#ffd675}
    .level-gift h2{margin:4px auto 0;font:900 8.6cqw/1.08 system-ui;background:linear-gradient(#fffac4 15%,#ffdd77 48%,#ce8714 78%,#ffe47d);background-clip:text;color:transparent;filter:drop-shadow(0 2px 6px #f3982444)}
    .level-gift h2:before,.level-gift h2:after{content:'';display:inline-block;width:9cqw;height:9cqw;background:url('./assets/player-hall/profile-laurel.svg') center/contain no-repeat;vertical-align:middle;transform:rotate(16deg);margin:0 2cqw}
    .level-gift h2:after{transform:scaleX(-1) rotate(16deg)}
    .level-gift h2+small{font:800 min(4.5cqw,20px)/1.2 system-ui;color:inherit;letter-spacing:0}
    .level-gift .gift-grade{justify-content:center;color:var(--glow);font:800 13px/1.4 system-ui;letter-spacing:1.6px;margin:3px 14% 0;text-transform:uppercase}
    .level-gift h3{margin:10px 6px 7px;font-size:min(4.6cqw,20px)}
    .level-gift h3:before,.level-gift h3:after,.gift-grade:before,.gift-grade:after{content:'';flex:1;height:1px;background:linear-gradient(90deg,transparent,#ffc355)}
    .level-gift h3:after,.gift-grade:after{transform:scaleX(-1)}
    .aces-celebrate .level-gift figure{height:min(75cqw,39dvh);margin:0 -7px;isolation:isolate;background:linear-gradient(#001d17,transparent 24%,#00100e18 64%,#001d17),var(--scene) center 60%/cover}
    .level-gift figure:before,.level-gift figure:after{content:'';position:absolute;left:50%;top:43%;translate:-50% -50%;height:92%;aspect-ratio:1;border-radius:50%;pointer-events:none;background:radial-gradient(closest-side,color-mix(in srgb,var(--glow) 33%,#13112a77),#20163933 56%,color-mix(in srgb,var(--glow) 60%,transparent) 70%,transparent 93%);filter:blur(7px)}
    .level-gift figure:after{height:67%;background:conic-gradient(transparent 5%,var(--glow),#fff 22%,transparent 34%,var(--glow) 54%,transparent 68%,#fff 81%,var(--glow),transparent);mask-image:radial-gradient(closest-side,transparent 72%,#000 89%,transparent 100%);filter:blur(3px);animation:giftSun 14s linear infinite}
    .level-gift .gift-base{inset:76% 18% 2%;background:url('./assets/gift-stage.svg') center/100% 100% no-repeat;filter:drop-shadow(0 6px 6px #000b) drop-shadow(0 0 7px var(--glow));z-index:1}
    .gift-base:after{content:'';position:absolute;inset:6% 23% 45%;background:radial-gradient(ellipse closest-side,#000d,transparent);filter:blur(2px)}
    .gift-base.feet:after{background:radial-gradient(ellipse 20% 27% at 29% 56%,#000 24%,transparent),radial-gradient(ellipse 20% 27% at 71% 56%,#000 24%,transparent),radial-gradient(ellipse closest-side,#000b,transparent)}
    .level-gift .gift-art{inset:0 0 15%;z-index:2;display:grid;place-items:center;font-size:72px;color:var(--glow);filter:none}
    .level-gift .gift-art>*{width:88%;height:100%;min-height:0;object-fit:contain;animation:giftReveal .75s cubic-bezier(.15,.83,.26,1.24) both;filter:drop-shadow(0 0 2px #e4caff) drop-shadow(0 0 6px #963cffab) drop-shadow(0 5px 5px #0007)}
    .level-gift .gift-art.part>*{height:78%}
    .aces-celebrate button.gift-wear{width:76%;padding:10px 5px;background:linear-gradient(#fff4bd,#f3c561 60%,#d2922c);border:1px solid #ffe990;color:#211805;font-size:min(4.5cqw,19px);box-shadow:0 0 17px #e2a33050,inset 0 0 0 2px #c38939}
    .gift-wear:not(:disabled):before{content:'♠　│　'}
    .level-gift [role=status]:not(:empty){font:600 14px system-ui;color:var(--glow);margin-top:8px}
    .gift-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:0 1px 9px}
    .gift-grid>div{display:grid;grid-template-columns:46% 1fr;align-items:center;min-height:clamp(62px,15cqw,72px);border-radius:13px;border:1px solid #34725a;background:linear-gradient(145deg,#144338,#03251e 75%);box-shadow:inset 0 1px #fff1,0 3px 6px #0004;overflow:hidden}
    .gift-grid>div:only-child{grid-column:1/-1;width:80%;justify-self:center}
    .gift-grid span{text-wrap:balance;hyphens:manual;text-align:left;padding:6px 5px 6px 7px;font-size:clamp(11px,2.95cqw,14px);overflow-wrap:anywhere}
    .gift-grid span small{display:block;font:600 10px/1.2 system-ui;letter-spacing:0;margin-bottom:3px}
    .gift-grid em{display:grid;place-items:center;height:100%;overflow:hidden;background:radial-gradient(ellipse at 50% 34%,#f8db8c45,transparent 69%),radial-gradient(ellipse 45% 7% at 50% 86%,#000a,transparent);color:#ffd579;font:30px Georgia}
    .gift-grid em>*{width:100%;height:clamp(56px,14cqw,66px);object-fit:contain;filter:drop-shadow(0 4px 3px #0009)}
    .gift-grid em img{max-width:96%}
    .gift-grid em.gift-portrait img{transform-origin:50% 0;transform:scale(2.15)}
    .gift-grid em .gift-icon{mix-blend-mode:screen;filter:brightness(1.13)}
    .gift-grid em b{width:auto;height:auto;font:800 2.6cqw system-ui;border:2px solid #e7ae54;border-radius:4px;padding:4px 2px;background:#061b18}
    .level-gift button.gift-action,.level-gift button.gift-more{width:48%;margin:4px 1%;background:transparent;color:inherit;border:1px solid #f1bd61;padding:10px 3px}
    .level-gift button.gift-more{display:block;margin:4px auto 8px}
    @keyframes giftSun{to{transform:rotate(360deg)}}
    @keyframes giftReveal{from{opacity:0;scale:.52;translate:0 18px}}
    @media(prefers-reduced-motion:reduce){.level-gift figure:before,.level-gift figure:after,.level-gift .gift-art>*{animation:none}}
    @keyframes acesRise{from{opacity:0;transform:translateY(25px) scale(.8)}}
    @keyframes acesRide{from{opacity:0;transform:translateX(100%)}}
    @media(prefers-reduced-motion:reduce){.aces-celebrate figure>*{animation:none!important}}
    </style><article></article>`
    document.body.append(d)
    const mark=()=>{if(onSeen){onSeen();onSeen=null}}
    const close=()=>{mark();d.close()}
    const leave=()=>d.close()
    d.addEventListener('cancel',mark)
    // A closed villa can still have a queued close event from a previous visit.
    if(dialog?.open)dialog.addEventListener('close',leave)
    d.onclose=()=>{dialog?.removeEventListener('close',leave);d.remove()}
    let stopMusic,currentPage
    function page(n){
      stopMusic?.()
      currentPage=n
      const a=list[n],root=d.querySelector('article')
      // Level receipts are last. Keep the existing win pages and acknowledge
      // the entire snapshot exactly once, on dismissal or explicit fitting.
      if(a.level&&a.plan){
        presentLevelPage(d,root,a,data.garage,close,()=>{
          close()
          tryLevelReward(a.plan,owner,startup).catch(()=>window.pokerOpenPlayerHall?.())
        })
        return
      }
      root.innerHTML='<small>TWO ACES　 /　 '+(n+1)+' из '+list.length+'</small><h2>'+esc(a.title)+'</h2><small>'+esc(a.caption)+'</small><figure></figure><p>'+esc(a.text)+'</p><button type="button">'+(n+1<list.length?'Дальше':a.look?'В гардероб':a.level||a.ring?'К вилле':'К коллекциям')+'</button><button type="button">' +(list.length>1?'Пропустить':'Закрыть')+'</button>'
      const primary=root.querySelector('button')
      const stage=root.querySelector('figure')
      root.classList.toggle('level-gift',!!a.level);
      d.classList.toggle('gift-dialog',!!a.level);
      if(a.level){
        const G=window.PokerGarage,entry=a.gift;
        d.scrollTop=0;
        const scene=entry?.outfit||(entry?.preset?'look-'+entry.preset:'terrace');
        stage.style.setProperty('--scene','url("./assets/gift-scenes/'+scene+'.webp")');
        const base=document.createElement('div');
        base.className='gift-base'+(entry?.outfit||entry?.preset?' feet':'');
        stage.append(base);
        const top=document.createElement('header');
        top.innerHTML='<div class="gift-brand"><i>A♠</i><i>A♦</i><b>TWO ACES<small>POKER CLUB</small></b></div>'+(list.length>1?'<span>'+(n+1)+' из '+list.length+'</span>':'')+'<button aria-label="Закрыть">×</button>';
        top.querySelector('button').onclick=close;
        root.firstElementChild.replaceWith(top);
        const grid=document.createElement('section');
        grid.className='gift-grid';grid.lang='ru';
        const images={
          frame:'./assets/gift-scenes/frame.webp',
          acesLegend:'./assets/player-hall/wardrobe/summer/final_acesLegend_hat.webp',
          'watch:diamondRoyal':'./assets/player-hall/wardrobe/summer/worn-watch-diamondRoyal-isolated-v3.webp',
          'Велосипед':'./assets/player-hall/bicycle-basic-v2.webp',
          'Самокат':'./assets/player-hall/scooter-basic-v1.webp'
        };
        const addCard=card=>{
          const cell=document.createElement('div');
          const name=card.icon==='plate'&&card.title.includes('777')?'777 · три одинаковые буквы':card.title;
          cell.innerHTML='<em>♠</em><span><small>'+esc(card.group||'Награда')+'</small>'+esc(name)+'</span>';
          if(card.special){
            const use=()=>{close();tryLevelReward({extra:{slot:card.special}},owner,startup).catch(()=>window.pokerOpenPlayerHall?.())};
            cell.tabIndex=0;cell.setAttribute('role','button');cell.onclick=use;
            cell.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();use()}};
          }
          grid.append(cell);
          const thumb=cell.firstChild;
          const path=card.icon==='villa'?'./assets/gift-scenes/villa-'+card.level+'.webp':card.preview||images[card.icon||card.outfit||card.key||card.group];
          const symbol=card.group==='Шахматные фигуры'?'♞':card.group?.startsWith('Нарды')?'⚄':'♠';
          thumb.textContent=symbol;
          if(!path&&(card.outfit||card.preset))thumb.className='gift-portrait';
          if(path){
            const img=new Image();img.alt='';img.src=path;img.onerror=()=>thumb.textContent=symbol;
            thumb.replaceChildren(img);
            if(card.icon==='villa'||card.icon==='frame')img.className='gift-icon';
            if(card.group==='Кии')img.style.transform='rotate(63deg) scale(1.45)';
          }
          else if(card.icon==='plate')thumb.innerHTML='<b>'+ (card.title.includes('777')?'А777АА':'ABC')+'</b>';
          else if(card.key||card.vehicle!=null||card.outfit||card.preset)giftArt(thumb,card,data.garage).catch(()=>{thumb.textContent='♠'});
        };
        root.querySelector('p').replaceWith(grid);
        grid.insertAdjacentHTML('beforebegin','<h3>Награды уровня</h3>');
        let shown=0;
        const more=document.createElement('button');
        more.className='gift-more';
        grid.after(more);
        more.onclick=()=>{
          a.cards.slice(shown,shown+8).forEach(addCard);
          shown+=8;
          if(shown>=a.cards.length)more.remove();
          else more.textContent='Ещё награды ('+(a.cards.length-shown)+')';
        };
        more.onclick();
        primary.className=root.lastElementChild.className='gift-action';

        const tier=entry?.rarity??G.rarityFor(a.rewardLevel);
        root.style.setProperty('--glow',G.rarityColors[tier]);
        const label=document.createElement('strong');
        label.className='gift-grade';label.textContent='◆ '+G.rarityNames[tier];
        stage.before(label);
        const art=document.createElement('div');
        art.className='gift-art'+(entry?.outfit||entry?.preset?'':' part');art.textContent='♠';
        stage.append(art);
        const loadout=entry&&giftLook(G,data.garage,entry);
        if(loadout&&n+1===list.length)primary.textContent='В гардероб';
        giftArt(art,entry,data.garage).catch(()=>{art.textContent='♠';});
        if(loadout){
          const wear=document.createElement('button'),status=document.createElement('div');
          wear.type='button';wear.className='gift-wear';wear.textContent='Надеть сейчас';
          status.setAttribute('role','status');
          stage.after(wear,status);
          wear.onclick=async()=>{
            if(wear.disabled)return;
            wear.disabled=true;wear.textContent='Сохраняем…';
            const actions=Array.from(root.querySelectorAll('button')).filter(b=>b!==wear);
            actions.forEach(b=>b.disabled=true);
            try{
              await wearGift(data,loadout);
              wear.textContent='✓ Надето';
              status.textContent='Образ сохранён';
            }catch(err){
              wear.disabled=false;wear.textContent='Надеть сейчас';
              status.textContent=err.message||'Не удалось сохранить. Попробуй ещё раз.';
            }finally{actions.forEach(b=>b.disabled=false);}
          };
        }
      }
      else {
        const cup=new Image();cup.className='cup';cup.alt=a.title
        cup.src=a.ring?'./assets/player-hall/honors/ring-v1.webp':window.PokerHallTrophies?.assets[a.cup]||'./assets/player-hall/trophy-champion-v3.webp'
        stage.append(cup)
      }
      if(a.details?.length){
        const panel=document.createElement('details')
        panel.style.cssText='text-align:left;margin:12px 0 18px;font:14px/1.45 system-ui'
        const summary=document.createElement('summary')
        summary.style.cssText='cursor:pointer;color:#f5d399;padding:10px;background:#ffffff0d;border-radius:10px'
        summary.textContent='Ещё награды за уровень'
        panel.append(summary)
        for(const text of a.details){
          const line=document.createElement('div')
          line.style.cssText='padding:8px 4px;border-bottom:1px solid #ffffff20'
          line.textContent=text
          panel.append(line)
        }
        primary.before(panel)
      }
      if(a.i>=0&&a.i<7){
        const strip=document.createElement('div')
        strip.style.cssText='display:flex;justify-content:center;flex-wrap:wrap;margin-bottom:12px'
        for(const [tier,slot,title] of [[2,'seriesBand','Браслет'],[3,'seriesChain','Цепь чемпиона']]){
          if(a.count<tier||a.previous>=tier)continue
          const image=new Image()
          image.src='./villa-collections/'+slot+'-'+a.i+'.webp'
          image.alt=title;image.style.cssText='width:56px;height:56px;object-fit:contain';strip.append(image)
        }
        ;[[9,'Золотой перстень'],[11,'Платиновый образ'],[12,'Машина серии V']].forEach(([j,name])=>{
          if(a.previous>0)return
          const item=document.createElement('span')
          item.setAttribute('role','img');item.setAttribute('aria-label',name)
          item.style.cssText=`width:56px;height:56px;background:url("./villa-collections/weekly-${a.i}.webp") ${j%4*100/3}% ${Math.floor(j/4)*100/3}%/400% 400% no-repeat`
          if(a.i>=0&&a.i<7&&(j===2||j===9))item.style.background=`url("./villa-collections/weekly-hd-rings.webp") ${a.i%4*100/3}% ${(Math.floor(a.i/4)+(j===2?2:0))*100/3}%/400% 400% no-repeat`
          if(a.i>=0&&a.i<7&&[0,10,12].includes(j))item.style.background=`center/contain no-repeat url("./villa-collections/fleet-${a.i}-${j}.webp")`
          if(a.i===4&&(j===1||j===11))item.style.background=`center/contain no-repeat url("./villa-collections/knockout-500-${j}.webp")`
          strip.append(item)
        })
        if(strip.childElementCount)root.querySelector('button').before(strip)
      }
      if(a.bracelets){
        const line=document.createElement('p');line.textContent='Браслеты за победы　+'+a.bracelets;line.style.color='#f1cb80';stage.after(line)
        const studio=window.PokerGarage
        if(studio){
          const look={...data.garage.loadout,villaJewels:{arms:[[1],[]],ring:a.i??null,gold:a.i<7||data.collections.counts[a.i]>=2}}
          if(a.i!=null)look.villaKit={...look.villaKit,outfit:a.i,...(a.i<7?{platinum:a.i}:{})}
          if(a.i<7&&a.count>=2)look.villaKit.seriesBand=a.i
          if(a.i<7&&a.count>=3)look.villaKit.seriesChain=a.i
          Promise.all([look.villaKit?.outfit!=null?studio.loadWardrobe(look):null,a.car?studio.prizeCar(a.i,data.garage.stats.level,a.i<7||a.count>=5,a.i===7&&a.count===2):null]).then(async ([,car])=>{
            if(!stage.isConnected)return
            const dressed=look.villaKit?.outfit!=null
            let art=dressed?studio.royalPortrait(look,1):data._characterArt
            if(!dressed&&window.pokerPrepareHallCharacter){
              art=await window.pokerPrepareHallCharacter({...data.garage,loadout:look}).catch(()=>art)
            }
            if(typeof art==='string'){
              const img=new Image()
              img.src=art
              await img.decode()
              art=img
            }
            if(!stage.isConnected)return
            if(!art?.width)return
            const hero=document.createElement('canvas');hero.width=art.width;hero.height=art.height
            hero.getContext('2d').drawImage(art,0,0);hero.className='winner';stage.classList.add('group');stage.append(hero)
            if(dressed&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
              const bare=studio.royalPortrait({...look,villaJewels:{...look.villaJewels,arms:[[],[]]}},1)
              const ctx=hero.getContext('2d')
              ctx.clearRect(0,0,hero.width,hero.height);ctx.drawImage(bare,0,0)
              setTimeout(()=>{
                if(!hero.isConnected)return
                ctx.clearRect(0,0,hero.width,hero.height);ctx.drawImage(art,0,0)
                hero.animate([{filter:'brightness(1.35)'},{filter:'brightness(1)'}],{duration:420})
              },940)
            }
            if(car){car.className='ride';stage.append(car)}
          }).catch(()=>{})
        }
      }
      primary.onclick=()=>{

        if(n+1<list.length)return page(n+1)
        close()
        const focus=a.look?'outfits':a.gift?.preset?'suit':a.gift?.key?.split(':')[0];
        const wardrobe=window.PokerGarage?.characterFields.includes(focus)||focus==='outfits';
        if(startup&&a.level){
          const enter=()=>open(undefined,'hall',wardrobe?focus:'');
          if(window.pokerEnsureLazyDomains)window.pokerEnsureLazyDomains(['villa','garage'],{scripts:true,styles:true}).then(enter).catch(()=>window.pokerOpenPlayerHall());
          else enter();
          return
        }
        if(startup){
          window.pokerEnsureLazyDomains(['villa','garage'],{scripts:true,styles:true}).then(()=>
            window.pokerOpenPrizeCollection()).catch(()=>window.pokerOpenPlayerHall())
          return
        }
        if(a.level&&wardrobe&&dialog?.open&&owner===data.accountId){
          space='hall';camera='wide';garageFocus=focus;syncRoom()
          if(!a.look)return
          requestAnimationFrame(()=>{
          if(!dialog?.open||data?.accountId!==owner||garageFocus!=='outfits')return
          const button=dialog.querySelector('[data-choice="outfits:'+a.look+'"]')
          button?.click()
          dialog.querySelector('[data-choice="outfits:'+a.look+'"]')?.scrollIntoView({block:'nearest',inline:'center'})
          })
        }
        if(!a.level&&!a.ring&&dialog?.open&&owner===data.accountId)showVillaCollection(!!a.path)
      }
      root.lastElementChild.onclick=close
      d.scrollTop=0;root.tabIndex=-1;root.focus({preventScroll:true})
      if(cupDays.includes(a.cup))import('./app-cup-ceremony.mjs?v=6').then(({audioControl})=>{
        if(!d.open||currentPage!==n)return
        const bar=document.createElement('div')
        bar.style.cssText='position:relative;height:34px;margin:-10px 0 2px;text-align:left'
        bar.innerHTML='<button type="button" style="padding:6px;background:#061813;color:#edce8f;border:1px solid #977545;display:inline-flex"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 9H7L12 5V19L7 15H3Z"/><path/></svg></button>'
        root.prepend(bar)
        stopMusic=audioControl(bar.firstElementChild,d,a.cup)
      }).catch(()=>{})
    }
    page(0);d.showModal()
  }
  let tourStep='',feedback=null,feedbackSeq=0;
  function tour(step){
    const room=dialog.querySelector('.player-hall__room');
    room?.querySelector('.villa-tour')?.remove();
    tourStep=step;
    if(!step||!room)return;
    const hint=document.createElement('aside');
    hint.className='villa-hall-hint villa-tour';
    hint.dataset.step=step;
    const reward=window.PokerGarage.rewardShelfSlots({...data.garage,loadout:{}})[0]?.selected;
    const steps={
      home:['Ты дома!','Слева собираются свои, справа — гараж. Начнём с гардероба? Выбери верх и сохрани образ.','В гардероб'],
      garage:['Вот это стиль!','Теперь заглянем в гараж. Велосипед уже твой. Главное — не проиграй и его!','В гараж'],
      reward:['Твой велосипед',reward?'На уровне '+reward.target+' откроется «'+reward.title+'». Нажми на витрину, чтобы рассмотреть награду.':'Ты открыл все награды за уровни. Загляни в «Мой гараж» за турнирными моделями.','Понятно']
    };
    const [title,copy,button]=steps[step];
    hint.innerHTML='<strong>'+esc(title)+'</strong><p>'+esc(copy)+'</p><div>'+
      (step==='reward'?'':'<button data-skip>Пропустить</button>')+'<button data-next>'+button+'</button></div>';
    hint.onclick=e=>{
      if(!e.target.closest('button'))return;
      tour('');
      if(!e.target.hasAttribute('data-next'))return;
      if(step==='home'){tourStep='dress';garageFocus='suit';syncRoom();}
      if(step==='garage'){space='garage';garageVehicle=5;syncRoom();tour('reward');}
    };
    room.append(hint);
  }
  function sheet(title){
    const panel=document.createElement('dialog');
    panel.className='villa-sheet';
    panel.innerHTML='<header><h2>'+esc(title)+'</h2><button aria-label="Закрыть">×</button></header><main></main><p role="status"></p>';
    panel.querySelector('button').onclick=()=>panel.close();
    dialog.append(panel);
    panel.addEventListener('close',()=>panel.remove(),{once:true});
    panel.showModal();
    return panel;
  }
  function selectedCar(){
    const kit=data.collections?.kit||{},id=kit.vehicle;
    if(id==null)return data.selectedTransport;
    return id+':'+(['royalCoupe','edition','paint'].find(k=>kit[k]===id)||'vehicle');
  }
  function levelTrim(){
    const G=window.PokerGarage,level=data.garage?.stats?.level||0;
    const style=G?.rankStyles?.filter(s=>s.level<=level&&s.level<=(data.rankFrame??level)).at(-1);
    if(!style)return '';
    return '<div class="villa-trim" data-tier="'+(style.level%25===0?'collection':style.level%10===0?'major':'standard')+'" style="--metal:'+style.color+'"><span>♠　'+esc(style.title)+'　♠</span></div>';
  }
  let roadCache;
  const villaUpgrades=[
    [5,'Табличка с ником'],[10,'Подсветка парадного входа'],[15,'Гостиная «Клуб»'],
    [20,'Отделка домашнего бара'],[25,'Панорамный камин'],[30,'Подсветка бассейна'],
    [35,'Пергола над террасой'],[40,'Рифовый аквариум'],[45,'Киноэкран в гостиной'],
    [50,'Каменные карнизы и латунь'],[60,'Дизайнерский диван'],[70,'Контурный свет в гараже'],
    [80,'Водные панели'],[90,'Парадный фасад'],[100,'Знак резиденции Legend']
  ]
  function giftLook(G,garage,gift){
    const base={...garage.loadout,villaKit:undefined};
    if(gift.outfit)return G.outfitLoadout(base,gift.outfit);
    if(gift.preset)return {...base,helmet:'none',hat:'none',...G.roadLooks.find(o=>o.level===gift.preset).pieces};
    const item=G.items.find(i=>i.key===gift.key);
    if(!item||!G.characterFields.includes(item.kind)||item.key==='patch:name')return null;
    if(['hair','hat','glasses'].includes(item.kind))base.helmet='none';
    if(item.kind==='helmet')base.hat='none';
    if(item.kind==='ring')base.gloves='none';
    return {...base,[item.kind]:item.id};
  }
  async function giftArt(host,entry,garage){
    const G=window.PokerGarage;
    if(!host.isConnected||!entry)return;
    if(!window.pokerPrepareHallCharacter&&window.pokerEnsureScriptDomains){
      await window.pokerEnsureScriptDomains(['garage']);
      if(!host.isConnected)return;
    }
    const add=el=>{if(host.isConnected)host.replaceChildren(el);};
    const picture=async src=>{
      const img=new Image();img.alt='';img.src=src;await img.decode();add(img);
    };
    if(entry.preview)return picture(entry.preview);
    if(typeof entry.vehicle==='number')return add(await G.prizeCar(entry.vehicle,garage.stats.level));
    const file={bicycle:'bicycle-basic-v2',scooter:'scooter-basic-v1',kart:'garage-kart-two-aces-v2',hoverboard:'wardrobe/vehicles/hoverboard'}[entry.vehicle];
    if(file)return picture('./assets/player-hall/'+file+'.webp');
    if(entry.outfit||entry.preset){
      const loadout=giftLook(G,garage,entry);
      return picture(await window.pokerPrepareHallCharacter({...garage,loadout}));
    }
    const item=G.items.find(i=>i.key===entry.key);
    if(item&&window.pokerPaintRoadPart){
      const canvas=document.createElement('canvas');
      canvas.width=canvas.height=512;add(canvas);
      window.pokerPaintRoadPart(host,canvas,item,garage);
    }else if(entry.frame){
      host.textContent='♠ '+entry.frame;
    }
  }
  function roadHighlight(row){
    return row.entries.find(e=>e.vehicle!=null)||row.entries.find(e=>e.outfit||e.preset)||
      row.entries.find(e=>e.key)||row.entries.find(e=>e.frame)||row.entries[0];
  }
  function observeRoadArt(panel,levels,garage){
    const queue=new Set();
    let painting=false;
    async function paint(){
      if(painting)return;
      painting=true;
      while(queue.size&&panel.open){
        const host=queue.values().next().value;
        queue.delete(host);
        const row=levels[Number(host.dataset.art)-1];
        const entry=host.dataset.index==null?roadHighlight(row):row.entries[Number(host.dataset.index)];
        try{await giftArt(host,entry,garage);}catch{host.textContent='♠';}
        await new Promise(resolve=>requestAnimationFrame(resolve));
      }
      painting=false;
    }
    const observer=new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries){
        if(!isIntersecting){
          queue.delete(target);
          // Keep the 100-stop path from retaining every full-size portrait and canvas.
          if(target.childElementCount)target.textContent='♠';
          continue;
        }
        if(target.childElementCount)continue;
        queue.add(target);
      }
      paint();
    },{root:panel,rootMargin:'140px'});
    panel.addEventListener('close',()=>{observer.disconnect();queue.clear();},{once:true});
    return root=>root.querySelectorAll('[data-art]').forEach(node=>observer.observe(node));
  }
  async function wearGift(source,loadout){
    const saved=await pokerSocialRequest('player-hall',{action:'save',version:source.version,
      featured:source.featured,theme:source.theme,goal:source.goal,shelves:source.shelves,
      garage:loadout,garageScope:'character'});
    if(saved.hall?.accountId!==source.accountId||!saved.hall.self)throw Error('Аккаунт изменился');
    if(data?.self&&data.accountId===source.accountId&&dialog?.open){
      data=saved.hall;selection.garage=data.garage.loadout;
      window.pokerPaintGarageRoom?.(dialog.querySelector('.player-hall__spaces'),data.garage);
    }
    window.pokerCaptureCityGarage?.(saved.hall);
    window.dispatchEvent(new CustomEvent('poker-garage-saved',{detail:{loadout:saved.hall.garage.loadout}}));
  }
  function showRoad(){
    const panel=sheet('Дорога наград'),main=panel.querySelector('main'),note=panel.querySelector('p');
    panel.classList.add('reward-road');
    const req=request,gen=generation,G=window.PokerGarage;
    const level=Math.max(1,Math.min(100,data.garage.stats.level)),xp=Number(data.levelProgress?.xp)||0;
    const fmt=n=>n.toLocaleString('ru-RU');
    const valid=()=>panel.open&&req===request&&gen===generation;
    let levels,observe;
    const rarity=n=>'<small style="color:'+G.rarityColors[n]+'">◆ '+G.rarityNames[n]+'</small>';
    function showEntries(d){
      if(!d.open||d.querySelector('section'))return;
      const row=levels[Number(d.dataset.level)-1];
      const section=document.createElement('section');
      section.innerHTML=row.entries.map((entry,i)=>{
        const wearable=entry.preset||entry.outfit||entry.key&&G.characterFields.includes(entry.key.split(':')[0]);
        const label=entry.special?(row.level<=level?'Открыть':'Условия'):entry.frame?(row.level<=level?'Применить':'Посмотреть'):wearable?'Примерить':entry.vehicle!=null?'Смотреть':entry.key?'Смотреть':'';
        const tag=label?'button':'div';
        const art=label?'<em class="road-art" data-art="'+row.level+'" data-index="'+i+'">♠</em>':'';
        return '<'+tag+' class="villa-row" data-reward="'+i+'">'+art+'<span>'+esc(entry.title)+'<small>'+esc(entry.group)+'</small>'+rarity(entry.rarity)+'</span><b>'+label+'</b></'+tag+'>';
      }).join('');
      d.append(section);observe(section);
    }
    function jump(n){
      const d=main.querySelector('[data-level="'+n+'"]');
      if(!d)return;
      d.open=true;showEntries(d);
      const path=d.parentElement;
      path.scrollTop+=d.getBoundingClientRect().top-path.getBoundingClientRect().top-6;
      if(path.getBoundingClientRect().top>innerHeight*.6)path.scrollIntoView({block:'end'});
      main.querySelectorAll('.road-stops button').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.jump)===n&&(n!==level||b.textContent==='Мой уровень')));
    }
    function draw(){
      const now=levels[level-1],next=levels[level],max=level===100;
      const upcoming=levels.find(r=>r.level>level&&r.level%5===0);

      const size=max?0:next.start-now.start;
      const pct=max?100:Math.min(100,Math.floor(xp*100/size));
      const goal=upcoming||now;
      const look=goal.entries.find(x=>x.outfit||x.preset);
      const car=goal.entries.find(x=>x.vehicle!=null);
      const feature=car||look||roadHighlight(goal);
      const fishing=look?.outfit==='fisherman'&&car;
      const left=look||feature;
      const forms=new Intl.PluralRules('ru');
      const remaining=row=>fmt(Math.max(0,row.start-now.start-xp))+' XP';
      const badge='<div class="road-brand"><i>А♠</i><i>А♦</i><span>TWO ACES<small>POKER CLUB</small></span></div>';
      panel.querySelector('h2').insertAdjacentHTML('beforebegin',badge);
      main.innerHTML='<nav class="road-tabs"><strong>По уровням</strong><button data-cups>🏆 За победы</button></nav>'+
        '<div class="road-now"><b>'+level+'</b><strong>Мой уровень</strong><span>'+(max?'Максимум':fmt(xp)+' / '+fmt(size)+' XP')+'</span><progress aria-label="Прогресс уровня" value="'+pct+'" max="100"></progress></div>'+
        '<button class="road-scene'+(fishing?' fishing':'')+'" data-jump="'+goal.level+'"><span>Уровень '+goal.level+'<small>'+(max?'Открыто':'Ещё '+remaining(goal))+'</small></span>'+
        (fishing?'':'<em data-art="'+goal.level+'" data-index="'+goal.entries.indexOf(feature)+'"></em>')+
        '<footer><strong>'+esc(left.title)+'</strong>'+(car&&car!==left?'<strong>'+esc(car.title)+'</strong>':'')+'</footer></button>'+
        '<nav class="road-stops">'+[1,25,0,50,75,100].map(n=>'<button data-jump="'+(n||level)+'" aria-pressed="'+(!n)+'">'+(n||'Мой уровень')+'</button>').join('')+'</nav>'+
        '<div class="road-path">'+levels.map(row=>{
          const n=row.level,featured=roadHighlight(row);
          const cls=(n===level?'current':n<level?'earned':'locked');
          const count=row.entries.length;
          const unit={one:'награда',few:'награды',many:'наград'}[forms.select(count)];
          const title=n===level?'Текущий уровень':count>1?count+' '+unit:featured.title;
          return '<details data-level="'+n+'" class="'+cls+'" style="--tone:'+G.rarityColors[featured.rarity]+'"><summary><b>'+n+'</b><span>'+
            esc(title)+(n===level?'':'<small>'+(n<level?'Открыто':remaining(row))+'</small>')+'</span><em class="road-art" data-art="'+n+'">♠</em><i>'+(n<=level?'✓':'🔒')+'</i></summary></details>';
        }).join('')+'</div>'+
        '<details class="road-guide"><summary>Редкость и оформление</summary>'+G.rarityNames.map((_,n)=>rarity(n)).join('')+
        '<p>Каждые 5 уровней открывается оформление виллы. На 25, 50, 75 и 100 — коллекционное. Кубки и чемпионские вещи выдаются только за достижения.</p><button data-frame="0">Снять оформление</button></details>';
      observe=observeRoadArt(panel,levels,data.garage);observe(main);
      main.querySelectorAll('[data-level]').forEach(d=>d.ontoggle=()=>showEntries(d));

      panel.scrollTop=0;
      const path=main.querySelector('.road-path');
      path.scrollTop=path.querySelector('.current').offsetTop-3;
    }
    async function applyFrame(n){
      if(busy)return;
      busy=true;note.textContent='Сохраняем оформление…';
      try{
        const saved=await pokerSocialRequest('player-hall',{action:'save',rankFrame:n,version:data.version});
        if(req!==request||gen!==generation||!dialog.open)return;
        data.version=saved.hall.version;data.rankFrame=saved.hall.rankFrame;
        panel.close();
        const room=dialog.querySelector('.player-hall__room');
        room.querySelector('.villa-trim')?.remove();room.insertAdjacentHTML('beforeend',levelTrim());
      }catch(err){note.textContent=err.message||'Не удалось сохранить. Повтори выбор.';}
      finally{if(req===request&&gen===generation)busy=false;}
    }
    async function preview(entry,row){
      if(entry.special&&level>=row.level&&data.linked&&!data.guest&&
          (entry.special!=='cue'||data.billiardsAccess&&window.pokerOpenBilliardsEquipment)){
        panel.close();
        await tryLevelReward({extra:{slot:entry.special}},data.accountId,false);
        return;
      }
      if(typeof entry.vehicle==='string'){panel.close();fleet('level');return;}
      if(entry.frame&&level>=row.level)return applyFrame(entry.frame);
      const card=sheet(entry.title),area=card.querySelector('main');
      area.innerHTML=rarity(entry.rarity)+'<p>Уровень '+row.level+' · '+fmt(row.start)+' XP</p>';
      if(entry.special){
        const info=document.createElement('p');
        info.textContent=entry.group+' · '+(level<row.level?'Осталось '+fmt(Math.max(0,row.start-levels[level-1].start-xp))+' XP':
          !data.linked?'Привяжи игровой аккаунт':'Кий получен. Он появится в бильярдной, когда откроется доступ.');
        area.append(info);
        if(entry.preview){const img=new Image();img.src=entry.preview;img.alt=entry.title;img.className='villa-fitting';area.prepend(img);}
        return;
      }
      if(typeof entry.vehicle==='number'){
        const status=card.querySelector('[role=status]');
        status.textContent='Загружаем транспорт…';
        try{
          const image=await G.prizeCar(entry.vehicle,row.level);
          if(!card.open)return;
          image.className='road-vehicle';area.append(image);
          status.textContent='';
          area.insertAdjacentHTML('beforeend','<button>Мой гараж</button>');
          area.querySelector('button').onclick=()=>{card.close();panel.close();fleet('level');};
        }catch{status.innerHTML='<button>Повторить загрузку</button>';status.firstChild.onclick=()=>{card.close();preview(entry,row);};}
        return;
      }
      if(entry.frame){
        const style=G.rankStyles.find(x=>x.level===entry.frame);
        area.insertAdjacentHTML('beforeend','<div class="road-sample" style="--metal:'+style.color+'">♠　'+esc(style.title)+'　♠</div>');
        return;
      }
      const item=G.items.find(i=>i.key===entry.key);
      const preset=G.roadLooks.find(o=>o.level===entry.preset);
      if(!entry.outfit&&!item&&!preset)return;
      if(item&&!G.characterFields.includes(item.kind)){
        const canvas=document.createElement('canvas');
        canvas.width=canvas.height=512;canvas.className='villa-fitting';area.append(canvas);
        window.pokerPaintRoadPart(area,canvas,item,data.garage);
        return;
      }
      const status=card.querySelector('p[role=status]');
      status.textContent='Загружаем примерку…';
      try{
        const look={...data.garage.loadout,villaKit:undefined,helmet:'none',hat:'none'};
        const loadout=preset?{...look,...preset.pieces}:entry.outfit?G.outfitLoadout(look,entry.outfit):{...look,[item.kind]:item.id};
        const src=await window.pokerPrepareHallCharacter({...data.garage,loadout});
        if(!card.open)return;
        status.textContent='';
        area.insertAdjacentHTML('beforeend','<img class="villa-fitting" alt="Примерка"><button>Открыть в гардеробе</button>');
        area.querySelector('img').src=src;
        area.querySelector('button').onclick=()=>{
          card.close();panel.close();
          space='hall';camera='wide';garageFocus=preset?'suit':entry.outfit?'outfits':item.kind;syncRoom();
          requestAnimationFrame(()=>{
            if(preset){
              dialog.querySelector('[data-garage-workshop]')?.dispatchEvent(new CustomEvent('villa-preset',{detail:preset.level}));
              return;
            }
            const key=entry.outfit?'outfits:'+entry.outfit:entry.key;
            const find=()=>Array.from(dialog.querySelectorAll('[data-choice]')).find(el=>el.dataset.choice===key);
            if(find()?.getAttribute('aria-pressed')==='false')find().click();
            find()?.scrollIntoView({block:'nearest',inline:'center'});
          });
        };
      }catch{status.innerHTML='<button>Повторить примерку</button>';status.firstChild.onclick=()=>{card.close();preview(entry,row);};}
    }
    async function load(){
      main.textContent='Загружаем награды…';
      try{
        if(!roadCache){
          const res=await pokerSocialRequest('player-hall',{action:'level-road'});
          roadCache=G.levelRoad(res.inventory,res.bands,villaUpgrades);
        }
        if(!valid())return;
        levels=roadCache;draw();
      }catch{roadCache=null;main.innerHTML='<p>Не удалось загрузить награды.</p><button data-reload>Повторить</button>';}
    }
    main.onclick=e=>{
      const b=e.target.closest('button');
      if(!b||busy)return;
      if(b.hasAttribute('data-reload'))return load();
      if(b.dataset.jump)return jump(Number(b.dataset.jump));
      if(b.dataset.frame)return applyFrame(Number(b.dataset.frame));
      if(b.hasAttribute('data-cups')){panel.close();showVillaCollection();return;}
      const row=levels[Number(b.closest('[data-level]')?.dataset.level)-1];
      if(row)preview(row.entries[Number(b.dataset.reward)],row);
    };
    load();
  }
  window.pokerCollectionOwners=function(key,title){
    const box=document.createElement('dialog');
    box.className='collection-owners';
    box.innerHTML='<form method="dialog"><button aria-label="Закрыть">×</button></form><strong></strong><p role="status"></p><ol></ol><button type="button" hidden></button>';
    box.querySelector('strong').textContent=title;
    const status=box.querySelector('p'),list=box.querySelector('ol'),more=box.lastElementChild;
    document.body.append(box);
    box.onclose=()=>box.remove();
    box.showModal();
    let page=0;
    async function load(){
      more.hidden=true;
      status.textContent='Загружаем владельцев…';
      try{
        const result=await pokerSocialRequest('player-hall',{action:'collection-owners',key,page});
        if(!box.open)return;
        if(!Array.isArray(result.names))throw Error();
        status.textContent=result.count?'Владельцев в клубе · '+result.count:'Пока ни у кого в клубе';
        for(const name of result.names){
          const li=document.createElement('li');li.textContent=name;list.append(li);
        }
        page++;
        more.textContent='Показать ещё';
        more.hidden=list.children.length>=result.count;
      }catch(e){
        status.textContent='Не удалось загрузить владельцев';
        more.textContent='Повторить';more.hidden=false;
      }
    }
    more.onclick=load;load();
  };
  function fleet(initial='mine'){
    const panel=sheet('Мой гараж'),main=panel.querySelector('main'),note=panel.querySelector('p');
    const req=request,gen=generation;
    const categories={mine:'Мой транспорт',level:'За уровни',cup:'За турниры',award:'За достижения',special:'Особые коллекции'};
    function progress(rows,title){
      const count=rows.filter(v=>v.owned).length;
      if(!rows.length)return '';
      return '<label class="fleet-progress">'+esc(title)+'<b>'+count+' из '+rows.length+' · '+Math.floor(100*count/rows.length)+'%</b>'+
        '<progress max="'+rows.length+'" value="'+count+'"></progress></label>';
    }
    function list(group){
      const fleet=data.fleet||[];
      const rows=fleet.filter(v=>group==='mine'?v.owned:v.group===group);
      const variants=v=>/:(paint|edition|royalCoupe)$/.test(v.key);
      const summary=group==='mine'?progress(fleet.filter(v=>!variants(v)),'Модели')+
        progress(fleet.filter(variants),'Особые версии'):progress(rows,categories[group]);
      main.innerHTML=summary+'<nav>'+Object.entries(categories).map(([id,title])=>'<button data-group="'+id+'" aria-pressed="'+(id===group)+'">'+title+'</button>').join('')+'</nav><section>'+
        (rows.map(v=>{
          const active=selectedCar()===v.key;
          return '<button class="villa-row" data-vehicle-key="'+esc(v.key)+'" '+(!v.owned||active?'disabled':'')+'><span>'+esc(v.title)+'<small>'+esc(v.condition)+(v.key.includes(':')&&Number(v.key.split(':')[0])<8?' · Турнирный эксклюзив':'')+'</small></span><b>'+(active?'✓ Выбран':v.owned?'Выбрать':'🔒')+'</b></button><button class="collection-who" data-owners="'+esc(v.key)+'">У кого есть?</button>';
        }).join('')||'<p>Здесь появится твой первый транспорт. Посмотри условия во вкладке «За уровни».</p>')+'</section>';
    }
    list(initial);
    main.onclick=async e=>{
      const btn=e.target.closest('button');
      if(!btn||busy)return;
      if(btn.dataset.group)return list(btn.dataset.group);
      if(btn.dataset.owners){
        const vehicle=data.fleet.find(v=>v.key===btn.dataset.owners);
        return window.pokerCollectionOwners('vehicle:'+vehicle.key,vehicle.title);
      }
      const key=btn.dataset.vehicleKey;
      if(!key)return;
      busy=true;btn.disabled=true;note.textContent='Сохраняем…';
      try{
        const saved=await pokerSocialRequest('player-hall',{action:'save',version:data.version,profileVehicle:key});
        if(gen!==generation||req!==request)return;
        data=saved.hall;
        selection.selectedTransport=data.selectedTransport;
        selection.garage=data.garage.loadout;
        garageVehicle=Number(Object.keys(garageTransportIds).find(i=>garageTransportIds[i]===data.selectedTransport)||0);
        garageFocus='';panel.close();
        window.pokerCaptureCityGarage?.(data);
        window.pokerClubActivity?.('vehicle','manual');
        render();
        window.dispatchEvent(new CustomEvent('poker-garage-saved',{detail:{selectedTransport:data.selectedTransport,loadout:selection.garage}}));
      }catch(err){btn.disabled=false;note.textContent=err.message||'Не удалось сохранить. Повтори выбор.';}
      finally{if(gen===generation&&req===request)busy=false;}
    };
  }
  function visitStamp(){return 'twoaces:last-visit:'+data.accountId;}
  function visitLabel(){
    if(!data.self)return 'Оценить · Примерить';
    let seen=0;
    try{seen=Number(localStorage.getItem(visitStamp()))||0;}catch{}
    const count=feedback?.visitors?.filter(v=>v.at>seen).length;
    return 'Гости'+(count?' · '+count:'');
  }
  async function loadFeedback(changes={}){
    const owner=data.accountId,req=request,gen=generation,seq=++feedbackSeq;
    const result=await pokerSocialRequest('player-hall',{action:'villa-feedback',targetId:owner,...changes});
    if(req!==request||gen!==generation||!dialog.open||feedbackSeq!==seq)return;
    if(!result.feedback)throw Error('Нет данных о гостях');
    feedback=result.feedback;
    const button=dialog.querySelector('[data-visits]');
    if(button)button.textContent=visitLabel();
    return feedback;
  }
  function visitPanel(){
    const self=data.self, panel=sheet(self?'Гости виллы':data.nick||data.name);
    const main=panel.querySelector('main'),note=panel.querySelector('p');
    const G=window.PokerGarage;
        // Collection grants live outside the normal wardrobe. Preview only the
    // selected decoration over the visitor's own clothes, never write it back.
    const specials=[];
    const kit=data.collections?.kit||{},days=['понедельника','вторника','среды','четверга','пятницы','субботы','воскресенья','месяца'];
    const parts={outfit:['Образ','10 побед'],shades:['Очки «Авиатор»','5 побед'],watch:['Часы','3 коллекции'],chain:['Цепь «Пика»','2 коллекции'],crown:['Золотая корона','7 коллекций'],seriesBand:['Браслет серии',''],seriesChain:['Цепь серии','']};
    for(const [slot,[name,rule]] of Object.entries(parts)){
      const id=kit[slot];
      if(id==null)continue;
      const title=id<8?name+' · '+G.roadVehicles.find(v=>v.id===id)?.title:name;
      const condition=id>=8?rule:(slot==='seriesChain'?'3 кубка ':slot==='seriesBand'?'2 кубка ':'Кубок ')+days[id];
      const preview={[slot]:id};
      if(slot==='outfit'&&kit.platinum===id)preview.platinum=id;
      specials.push({title,condition,preview});
    }
    async function previewSpecial(item){
      const preview=sheet(item.title),area=preview.querySelector('main');
      area.innerHTML='<p>Загружаем примерку…</p>';
      try{
        const {hall}=await pokerSocialRequest('player-hall',{action:'get'});
        if(!hall.self||!preview.open)return;
        const loadout={...hall.garage.loadout,villaKit:item.preview};
        const src=await window.pokerPrepareHallCharacter({...hall.garage,loadout});
        if(!preview.open)return;
        area.innerHTML='<img class="villa-fitting" alt="Примерка на своём персонаже"><p>'+esc(item.condition)+' · Только примерка</p>';
        area.querySelector('img').src=src;
      }catch{
        area.innerHTML='<button>Повторить примерку</button>';
        area.querySelector('button').onclick=()=>{preview.close();previewSpecial(item);};
      }
    }
    const worn=G.catalog(data.garage.stats).filter(i=>G.characterFields.includes(i.kind)&&
      i.id===data.garage.loadout[i.kind]&&i.id!=='none'&&G.curatedWardrobeItem(i)&&
      !(kit.outfit!=null&&['suit','pants','shoes','hat'].includes(i.kind))).sort((a,b)=>Number(a.id===G.defaults[a.kind])-Number(b.id===G.defaults[b.kind]));
    let pending=false;
    async function paint(change){
      pending=true;note.textContent=change?'Сохраняем…':'Загружаем…';
      try{
        const f=await loadFeedback(change);
        if(!panel.open||!f)return;
        note.textContent='';
        const totals='★ '+(f.votes?f.rating+' из 5 · оценок '+f.votes:'Пока без оценок');
        if(self){
          main.innerHTML='<h3>'+totals+'</h3><p>♥ Образ · '+f.look+'　🔥 Транспорт · '+f.car+'</p><h3>Последние посетители</h3>'+
            (f.visitors.map(v=>'<div class="villa-row">'+esc(v.name)+'<small>'+new Date(v.at).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+'</small></div>').join('')||'<p>Здесь появятся гости твоей виллы.</p>');
          if(f.visitors.length)try{localStorage.setItem(visitStamp(),String(f.visitors[0].at));}catch{}
          const btn=dialog.querySelector('[data-visits]');if(btn)btn.textContent=visitLabel();
          return;
        }
        main.innerHTML='<h3>Вилла · '+totals+'</h3><nav>'+[1,2,3,4,5].map(n=>'<button aria-label="Оценка '+n+'" data-field="stars" data-value="'+n+'" aria-pressed="'+(n<=f.myStars)+'">★</button>').join('')+'</nav><nav>'+
          [['look','♥ Образ',f.myLook],['car','🔥 Транспорт',f.myCar]].map(([k,label,on])=>'<button data-field="'+k+'" data-value="'+(on?0:1)+'" aria-pressed="'+!!on+'">'+label+' · '+f[k]+'</button>').join('')+'</nav><h3>Гардероб игрока</h3><p>Примерка откроется на твоей вилле.</p>'+
          specials.map((i,n)=>'<button class="villa-row" data-special="'+n+'"><span>'+esc(i.title)+'<small>'+esc(i.condition)+'</small></span><b>Примерить</b></button>').join('')+
          worn.map(i=>'<button class="villa-row" data-try="'+esc(i.key)+'"><span>'+esc(i.title)+'<small>'+esc(i.metric==='level'?(i.target?'Уровень '+i.target:'Доступно сразу'):i.condition)+'</small></span><b>Примерить</b></button>').join('');
      }catch(err){note.textContent=err.message;main.innerHTML='<button data-reload>Повторить</button>';}
      finally{pending=false;}
    }
    main.onclick=async e=>{
      const b=e.target.closest('button');
      if(!b||pending)return;
      if(b.hasAttribute('data-reload'))return paint();
      if(b.dataset.field)return paint({field:b.dataset.field,value:Number(b.dataset.value)});
      if(b.hasAttribute('data-special'))return previewSpecial(specials[Number(b.dataset.special)]);
      const item=worn.find(i=>i.key===b.dataset.try);
      if(!item)return;
      panel.close();hallReturn=null;
      await open(null,'hall',item.kind);
      if(!data?.self||garageFocus!==item.kind)return;
      requestAnimationFrame(()=>{
        if(!data?.self||garageFocus!==item.kind||!dialog.open)return;
        const choice=Array.from(dialog.querySelectorAll('[data-choice]')).find(el=>el.dataset.choice===item.key);
        if(!choice)return;
        if(choice.getAttribute('aria-pressed')!=='true')choice.click();
        requestAnimationFrame(()=>Array.from(dialog.querySelectorAll('[data-choice]')).find(el=>el.dataset.choice===item.key)?.scrollIntoView({block:'nearest',inline:'center'}));
      });
    };
    paint();
  }
  function welcomeToVilla() {
    if (!data.self || data.guest || !data.accountId || tab !== 'room') return;
    if(checkPrizes())return;
    const key = 'twoaces:villa:key:v1:' + data.accountId;
    if (shownHallHints.has(key)) return showRoomHint();
    try { if (localStorage.getItem(key)) return showRoomHint(); } catch {}
    // The villa already owns the modal top layer. Keep the card and its
    // shade together so a re-render cannot leave a blocking backdrop.
    const layer = document.createElement('div');
    layer.className = 'villa-key-layer';
    const intro = document.createElement('div');
    intro.setAttribute('role','dialog');
    intro.setAttribute('open','');
    intro.className = 'villa-key-intro';
    intro.setAttribute('aria-labelledby','villa-key-title');
    intro.innerHTML = `
      <div class="villa-key-frame"><img class="villa-key-art" alt="ПокерМанки вручает ключ от виллы" width="941" height="1672"></div>
      <section>
        <h2 tabindex="-1" autofocus id="villa-key-title">Эта вилла теперь твоя!</h2>
        <p>Слушай, дистанция мне так ничего и не вернула… Придётся расстаться с виллой. Она теперь твоя.</p>
        <p>Меняй образы, собирай машины, расставляй кубки и приглашай друзей поиграть в нарды и бильярд.</p>
        <strong>Только не проиграй её обратно!</strong>
      </section>
      <button type="button">Забрать ключ</button>`;
    const art = intro.querySelector('img');
    const button = intro.querySelector('button');
    function cleanup() {
      layer.remove();
      dialog.removeEventListener('cancel',cancel);
      dialog.removeEventListener('close',cleanup);
      observer.disconnect();
    }
    function cancel(event) {
      if (layer.isConnected) event.preventDefault();
      cleanup();
    }
    const observer = new MutationObserver(() => {
      if (!layer.isConnected) cleanup();
    });
    function checkCard() {
      if (!layer.isConnected) return;
      const rect = intro.getBoundingClientRect();
      if (rect.width < 80 || rect.height < 60 || rect.bottom <= 0 || rect.top >= innerHeight ||
          getComputedStyle(intro).visibility === 'hidden' || getComputedStyle(intro).opacity === '0') {
        cleanup();
      }
    }
    button.onclick = () => {
      cleanup();
      shownHallHints.add(key);
      try { localStorage.setItem(key,'1'); } catch {}
      if(space==='hall'){
        try{localStorage.setItem('twoaces:villa:hall-hint:v1:'+data.accountId,'1');}catch{}
        tour('home');
      }else showRoomHint();
    };
    layer.onclick = event => { if (event.target === layer) cleanup(); };
    dialog.addEventListener('close',cleanup,{once:true});
    dialog.addEventListener('cancel',cancel);
    observer.observe(dialog,{childList:true});
    layer.append(intro);
    dialog.append(layer);
    button.focus({preventScroll:true});
    requestAnimationFrame(checkCard);
    art.onload = () => {
      if (!layer.isConnected || !art.naturalWidth) return;
      intro.classList.add('has-banner');
      requestAnimationFrame(checkCard);
    };
    art.src = './assets/villa-key-entry.webp';
  }
  function showRoomHint() {
    if (!data?.self || data.guest || tab !== 'room' || garageFocus || camera !== 'wide') return;
    if (space === 'hall') return showHallHint();
    if (!['garage','living','billiards'].includes(space)) return;
    const room = dialog.querySelector('.player-hall__room');
    const name = space === 'garage' && data.garage?.stats?.level >= 12 ? 'cars' : space;
    window.pokerClubHint?.(name,room,1100);
  }
  function showHallHint() {
    if (!data.self || data.guest || !data.accountId || space !== 'hall' || tab !== 'room' || camera !== 'wide') return;
    const room = dialog.querySelector('.player-hall__room');
    if (!room || !room.querySelector('.player-hall__lounge-arrow') || !room.querySelector('[data-hall-space="garage"]')) return;
    const key = 'twoaces:villa:hall-hint:v1:' + data.accountId;
    if (shownHallHints.has(key)) return;
    try { if (localStorage.getItem(key)) return; } catch {}
    const hint = document.createElement('aside');
    hint.className = 'villa-hall-hint';
    hint.setAttribute('aria-label','Подсказка ПокерМанки');
    hint.innerHTML = '<strong>Ты дома!</strong><p>Слева собираются свои, справа — гараж. Осмотрись, я пока никуда не спешу.</p><button type="button">Понятно</button>';
    room.append(hint);
    window.pokerHallSpotlight?.(room,hint);
    shownHallHints.add(key);
    try { localStorage.setItem(key,'1'); } catch {}
    room.addEventListener('click',()=>hint.remove(),{capture:true,once:true});
  }
  async function open(target,initialSpace,initialFocus,entry){
    tourStep='';feedback=null;
    const initialSpaceOverride=initialSpace;
    const entryMode=entry?.ciMode||window.pokerActivityMode?.()||'unknown';
if(window.pokerSyncGarageRadio)window.pokerSyncGarageRadio(false);if(loungeLive)loungeLive.stop();if(!dialog){dialog=window.pokerVillaDialog||document.createElement('dialog');window.pokerVillaDialog=dialog;dialog.className='player-hall-dialog';dialog.setAttribute('aria-labelledby','playerHallTitle');/* Keep the arrival dialog in the top layer when adopting it. */if(!dialog.isConnected)document.body.appendChild(dialog);dialog.addEventListener('close',function(){if(window.pokerSyncGarageRadio)window.pokerSyncGarageRadio(false);if(loungeLive)loungeLive.stop();});}if(detail&&detail.open)detail.close();var current=++request,gen=generation;dialog.classList.remove('player-hall-dialog--immersive','player-hall-dialog--picker');dialog.classList.add('player-hall-dialog--pending');dialog.dataset.entrySpace=initialSpace||'hall';dialog._target=target||'';tab='room';filter='all';camera='wide';space='hall';garageFocus='';garageVehicle=0;loungeFocus='';loungeDraft=null;data=null;busy=false;startRoomPending=false;dialog.innerHTML=villaLoadingMarkup();if(!dialog.open)dialog.showModal();try{var artReady=warmRoomArt();
      if(target||!entry||entry.auth!==window.__pokerTelegramAuth)entry=null;
      var ready=await Promise.all([window.pokerEnsureLazyDomains?window.pokerEnsureLazyDomains(['villa'],{styles:true,scripts:false}):Promise.resolve(),guestMode()?Promise.resolve({hall:guestHall()}):entry?entry.hall:pokerSocialRequest('player-hall',{action:'get',targetId:target||undefined}),artReady,guestMode()?Promise.resolve(null):entry?entry.room:pokerSocialRequest('player-hall',{action:'start-room'}).catch(function(){return null;})]);var d=ready[1];if(current!==request||gen!==generation||!dialog.open)return;data=d.hall;startRoomValue=data.self&&ready[3]?ready[3].room:null;if(!initialSpace&&!target&&data.self){var preferred=startRoomValue;if(['hall','lounge','garage','living','billiards'].indexOf(preferred)>=0&&(preferred!=='living'||data.livingAccess===true)&&(preferred!=='billiards'||data.billiardsAccess===true))initialSpace=preferred;}if(initialSpace==='living'&&data.livingAccess!==true)throw Error('Зал с играми временно недоступен.');data.selectedTransport=data.collections?.kit?.vehicle!=null?"kart":window.PokerGarage.availableTransport(data.selectedTransport,data.garage?.stats?.level,adminGarage());garagePreviewKey=null;garageVehicle=({kart:0,'mustang-gt500':1,'bmw-e60':2,bicycle:5,scooter:6,hoverboard:7})[data.selectedTransport]||0;if(data.self&&window.pokerCaptureCityGarage)window.pokerCaptureCityGarage(data);selection={...(data.automaticVehicle?{}:{selectedTransport:data.selectedTransport||'kart'}),featured:data.featured.slice(),theme:data.theme==='midnight'?'midnight':'walnut',goal:data.goal,shelves:data.shelves,garage:data.garage&&data.garage.loadout,loungeSeats:data.lounge&&data.lounge.available?data.lounge.seats.slice():undefined};normalizeShelves();if(initialSpace==='hall'){garageFocus=initialFocus||'';}if(initialSpace==='lounge'){space='lounge';}if(initialSpace==='garage'){space='garage';garageFocus=initialFocus||'';}else if(initialSpace==='billiards'){space='billiards';}else if(initialSpace==='living'&&data.livingAccess===true){space='living';}
      var prepared = await Promise.all([
        window.pokerPrepareHallCharacter ? window.pokerPrepareHallCharacter(data.garage,true) : null,
        data.self && window.PokerBilliardsEquipmentSync ? window.PokerBilliardsEquipmentSync.load(data.accountId,window.pokerSocialRequest) : null
      ]);
      if(current!==request||gen!==generation||!dialog.open)return;
      if(prepared[0]?.tagName==="CANVAS")data._entryFrame=prepared[0];
      else if(prepared[0])data._characterArt=prepared[0];
      dialog._welcomePending=!target&&!initialFocus&&!initialSpaceOverride;
      render();
      if(dialog._welcomePending&&!dialog._cancelScene){dialog._welcomePending=false;welcomeToVilla();}
      if(space==='living'){paintLivingEquipment();loadLivingEquipment();}updateEntry();
      if(!data.guest){
        if(data.accountId)loadFeedback().catch(()=>{});
        window.pokerClubActivity?.(data.self?'villa':'foreign_villa',entryMode);
        window.pokerClubActivity?.('room_'+space,initialSpace?entryMode:'auto');
      }}catch(e){if(current===request&&gen===generation&&dialog.open)error(e.message);}}
  function mountEntry(){document.querySelectorAll('[data-player-hall-open]').forEach(function(el){el.hidden=false;});var root=document.getElementById('profileAchievementsShowcase');if(!root||root.querySelector('[data-hall-entry]'))return;var b=document.createElement('button');b.type='button';b.className='player-hall-entry';b.dataset.hallEntry='1';b.dataset.playerHallOpen='';b.innerHTML='<span class="player-hall-entry__art" aria-hidden="true"></span><span><small>ВАША ЛИЧНАЯ ИСТОРИЯ</small><strong>Дом</strong><span>Кубки, достижения и любимые победы</span></span><b aria-hidden="true">›</b>';root.prepend(b);};
  async function copyBilliardsRoomLink(button,section){
    button.disabled=true;
    var iconButton=button.classList.contains('villa-living-copy'),originalMarkup=button.innerHTML;
    try{
      var copied=await pokerCopyTextToClipboard('https://t.me/Poker_dvatuza_bot/DvaTuza?startapp='+(section||'billiards'));
      button.textContent=iconButton?(copied?'✓':'!'):(copied?'✓ Ссылка скопирована':'Не удалось скопировать');
      if(iconButton)button.setAttribute('aria-label',copied?'Ссылка скопирована':'Не удалось скопировать');
      clearTimeout(button._copyResetTimer);
      button._copyResetTimer=setTimeout(function(){if(iconButton){button.innerHTML=originalMarkup;button.setAttribute('aria-label','Скопировать ссылку');}else button.textContent='Скопировать ссылку';},2500);
    }catch(e){if(iconButton){button.innerHTML=originalMarkup;button.setAttribute('aria-label','Не удалось скопировать. Попробуйте ещё раз');}else button.textContent='Попробуйте ещё раз';}
    finally{button.disabled=false;}
  }
  document.addEventListener('click',async function(e){var el=e.target.closest('button');if(!el)return;if(el.hasAttribute('data-royal-inspect')){window.pokerInspectRoyal(data.garage.stats.level);return;}if(el.hasAttribute('data-villa-collections')){showVillaCollection(el.hasAttribute('data-motors')?'motors':el.hasAttribute('data-prize-path'));return;}if(el.hasAttribute('data-player-hall-open')){hallReturn=null;open(el.dataset.playerHallOpen);return;}if(el.hasAttribute('data-hall-close')){if(dialog&&dialog.open)dialog.close();return;}if(el.hasAttribute('data-hall-detail-close')){detail.close();return;}if(el.hasAttribute('data-hall-retry')){open(dialog._target);return;}if(!data)return;
    if(el.closest('.villa-sheet'))return;
    if(el.hasAttribute('data-road')&&data.self){showRoad();return;}
    if(el.hasAttribute('data-visits')){visitPanel();return;}
    if(el.hasAttribute('data-fleet')&&data.self){fleet();return;}
    if(el.hasAttribute('data-villa-start-room')){await saveStartRoom(el);return;}
    if(el.hasAttribute('data-chess-copy-link')){await copyBilliardsRoomLink(el,'games_chess');return;}
    if(el.hasAttribute('data-living-invite')){
      var inviteUrl='https://t.me/share/url?url='+encodeURIComponent('https://t.me/Poker_dvatuza_bot/DvaTuza?startapp=games_hall')+'&text='+encodeURIComponent('Заходи в гостиную «Два туза» — сыграем в нарды или шахматы!');
      var telegram=window.Telegram&&window.Telegram.WebApp;
      if(telegram&&typeof telegram.openTelegramLink==='function')telegram.openTelegramLink(inviteUrl);
      else window.open(inviteUrl,'_blank','noopener,noreferrer');
      return;
    }
    if(el.hasAttribute('data-living-copy-link')){await copyBilliardsRoomLink(el,'games_hall');return;}
    if(el.hasAttribute('data-billiards-copy-link')){await copyBilliardsRoomLink(el);return;}
    if(el.hasAttribute('data-villa-story')){
      el.disabled=true;
      try{
        if(!await (await import('./app-game-participation.js')).ensureGameParticipation())return;
        window.pokerCaptureCityGarage?.(data);
        const back=new URL(location.href);back.searchParams.set('startapp','profile');back.searchParams.set('cityVilla','1');
        try{sessionStorage.setItem('poker-story-return',JSON.stringify({url:back.href,view:'profile',windowY:window.scrollY,panelY:0,pending:false,capturedAt:Date.now()}));}catch(_){}
        location.assign(new URL('last-buy-in.html',location.href).href);
      }finally{el.disabled=false;}
      return;
    }
    if(data.guest&&el.hasAttribute('data-villa-city')){requireGuestRegistration();return;}
    if(el.hasAttribute('data-villa-city')){
      if(!adminGarage()||data.guest||busy||!window.pokerLaunchCityFromVilla)return;
      const hall=data;
      el.disabled=true;
      try{
        if(await window.pokerCheckCityAccess?.()&&data===hall)await window.pokerLaunchCityFromVilla(hall);
        else if(data===hall)status('Не удалось подтвердить доступ к городу. Попробуйте ещё раз.');
      }finally{el.disabled=false;}
      return;
    }

    if(el.hasAttribute('data-hall-register')){registerGuest();return;}
    if(data.guest&&['data-hall-garage','data-hall-save','data-hall-edit','data-lounge-add','data-lounge-choose','data-lounge-save','data-billiards-play','data-living-game','data-living-equipment','data-villa-darts','data-villa-city','data-garage-use','data-garage-locked'].some(function(attr){return el.hasAttribute(attr);})){requireGuestRegistration();return;}
    if(el.hasAttribute('data-hall-map-zoom')){var zoom=el.getAttribute('aria-pressed')!=='true';el.setAttribute('aria-pressed',String(zoom));el.textContent=zoom?'Показать целиком':'Увеличить карту';detail.querySelector('.player-hall-map-scroll').classList.toggle('is-zoomed',zoom);return;}
    if(el.hasAttribute('data-hall-map')){openHouseMap();return;}
    if(el.hasAttribute('data-hall-picker-back')&&!busy){if(editingShelf&&editingShelf.before)selection=editingShelf.before;editingShelf=null;tab='room';dialog.scrollTop=0;render();syncRoom();return;}
    if(el.hasAttribute('data-hall-owner')){var back=hallReturn;hallReturn=null;await open(back);if(data){space='lounge';render();syncRoom();}return;}
    if(el.hasAttribute('data-lounge-refresh')){if(loungeLive)loungeLive.refresh();return;}
    if(el.hasAttribute('data-lounge-add')){dialog.close();if(typeof setView==='function')setView('profile');var friendsTab=document.querySelector('[data-profile-tab="friends"]');if(friendsTab)friendsTab.click();return;}
    if(el.hasAttribute('data-lounge-retry')){var retry=dialog._target;await open(retry);if(data){space='lounge';loungeFocus='friends';render();syncRoom();}return;}
    if(el.hasAttribute('data-lounge-visit')){hallReturn=dialog._target||'';open(el.dataset.loungeVisit);return;}
    if(el.hasAttribute('data-lounge-focus')&&!busy){loungeFocus=el.dataset.loungeFocus;loungeDraft=loungeFocus.indexOf('choose:')===0?(data.lounge.seats||[]).slice():null;syncRoom();return;}
    if(el.hasAttribute('data-lounge-choose')&&data.self&&!busy&&loungeDraft){var place=Number(loungeFocus.split(':')[1]),friend=el.dataset.loungeChoose||null;loungeDraft=loungeDraft.map(function(id){return id===friend?null:id;});loungeDraft[place]=friend;syncRoom();dialog.querySelector('#loungeStatus').textContent=friend?'Друг выбран. Нажмите «Применить».':'Кресло будет свободным. Нажмите «Применить».';return;}
    if(el.hasAttribute('data-lounge-save')&&data.self&&!busy&&loungeDraft){busy=true;var loungeGen=generation,loungeReq=request;dialog.querySelectorAll('button').forEach(function(b){b.disabled=true;});try{var updated=await pokerSocialRequest('player-hall',Object.assign({action:'save',version:data.version},roomSaveValues(),{loungeSeats:loungeDraft}));if(loungeGen!==generation||loungeReq!==request)return;data=updated.hall;selection.loungeSeats=data.lounge.seats.slice();if(loungeLive)loungeLive.stop();loungeDraft=null;loungeFocus='';render();syncRoom();}catch(err){if(loungeGen!==generation||loungeReq!==request)return;syncRoom();var message=dialog.querySelector('#loungeStatus');if(message)message.textContent=err.message;}finally{if(loungeGen===generation&&loungeReq===request){busy=false;dialog.querySelectorAll('button').forEach(function(b){b.disabled=false;});}}return;}
    if(el.hasAttribute('data-garage-use')&&data.self&&!busy){const choice=garageChoice();if(!choice)return;var current=request,gen=generation;busy=true;el.disabled=true;el.textContent='Сохраняем…';try{var saved=await pokerSocialRequest('player-hall',data.profileVehicles?{action:'save',version:data.version,profileVehicle:choice.key}:{...roomSaveValues(),action:'save',version:data.version,selectedTransport:choice.transport});if(gen!==generation||current!==request)return;garagePreviewKey=null;if(choice.key!==equippedVehicle())window.pokerClubActivity?.('vehicle','manual');data=saved.hall;selection.selectedTransport=data.selectedTransport;render();window.dispatchEvent(new CustomEvent('poker-garage-saved',{detail:{selectedTransport:data.selectedTransport}}));}catch(err){if(gen===generation&&current===request){el.disabled=false;el.textContent='Повторить выбор';status(err.message);}}finally{if(gen===generation&&current===request)busy=false;}return;}
    if(el.matches('button[data-garage-vehicle]')){
      const room=el.closest('.player-hall__room');
      const world=room.querySelector('.player-hall__spaces');
      const step=el.dataset.garageVehicle==='prev'?-1:1;
      if(busy)return;
      const options=garageChoices();
      const index=options.findIndex(o=>o.key===garageChoice()?.key);
      const nextChoice=options[(index+step+options.length)%options.length];
      if(!nextChoice)return;
      room.dataset.previewVehicle=garagePreviewKey=nextChoice.key;
      garageVehicle=garageSlot(nextChoice);
      room.dataset.garageVehicle=garageVehicle;
      room.querySelector('.garage-vehicle-loading')?.remove();
      // Detach the previous render target so late frames cannot replace the new selection.
      const canvas=world.querySelector('.player-hall__parked-kart');
      clearTimeout(canvas._vehicleTimer);
      const next=document.createElement('canvas');
      next.className=canvas.className;
      next.setAttribute('aria-hidden','true');
      canvas.replaceWith(next);
      room.querySelector('.garage-vehicle-switch').outerHTML=garageVehicleSwitcher();
      window.pokerPaintGarageRoom?.(world,data.garage);
      return;
    }
    if(el.hasAttribute('data-living-rating-zoom')||el.hasAttribute('data-living-rating-close')){setLivingRatingZoom(el.closest('.living-board-focus'),el.hasAttribute('data-living-rating-zoom'));return;}
    if(el.hasAttribute('data-living-rating-kind')||el.hasAttribute('data-living-rating-mode')||el.hasAttribute('data-living-rating-retry')){var ratingFocus=el.closest('.living-board-focus'),tablet=el.closest('.living-rating-tablet');if(el.dataset.livingRatingKind)tablet.dataset.ratingKind=el.dataset.livingRatingKind;if(el.dataset.livingRatingMode)tablet.dataset.ratingMode=el.dataset.livingRatingMode;loadLivingRating(ratingFocus);return;}
    if(el.hasAttribute('data-living-ranking')){var focus=el.closest('.living-board-focus'),tablet=el.closest('.living-rating-tablet');if(tablet){setLivingRatingZoom(focus,!tablet.classList.contains('is-expanded'));return;}window.pokerOpenBoardGames('long',undefined,false,undefined,true);return;}
    if(el.hasAttribute('data-admin-game-stats')){if(!adminGames())return;try{await import('./app-admin-game-stats.js?v=20261029-villa-month-1');await window.PokerAdminGameStats.open(body=>pokerSocialRequest('player-hall',body),{period:'month',hidePeriod:true,hideRake:true});}catch(e){status('Не удалось открыть статистику. '+e.message);}return;}
    if(el.hasAttribute('data-villa-darts')){if(!adminGames()){status('Дартс временно закрыт.');return;}try{if(!window.PokerDarts)await import('./app-villa-darts.js?v=20261027-menu-online-ci2');await window.PokerDarts.open();}catch(e){status('Не удалось открыть дартс. Попробуйте ещё раз.');}return;}
    if(el.hasAttribute('data-nards-tournaments')){if(data.livingAccess!==true||space!=='living')return;window.pokerOpenNardsTournaments();return;}
    if(el.hasAttribute('data-living-equipment')){if(data.livingAccess!==true||space!=='living')return;window.pokerOpenBoardGames(el.dataset.livingEquipment==='chess'?'chess':'long',null,false,true);return;}
    if(el.hasAttribute('data-living-focus-close')){
      livingFocusRequest++;
      var focus=el.closest('.living-board-focus');if(!focus||focus.dataset.closing)return;
      var game=focus.dataset.game,source=dialog.querySelector('[data-living-menu="'+game+'"]');
      focus.dataset.closing='true';
      try{
        var board=focus.querySelector('.living-top-table');
        if(board&&source&&typeof board.animate==='function'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
          var from=board.getBoundingClientRect(),to=source.getBoundingClientRect();
          board.animate([{transform:'none'},{transform:'translate('+(to.x+to.width/2-from.x-from.width/2)+'px,'+(to.y+to.height/2-from.y-from.height/2)+'px) scale('+Math.max(.15,to.width/Math.max(1,from.width))+') perspective(800px) rotateX(35deg)'}],{duration:300,easing:'ease-in',fill:'forwards'});
          await focus.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).finished.catch(function(){});
        }
      }finally{focus.remove();if(source)source.focus({preventScroll:true});}
      return;
    }
    if(el.hasAttribute('data-living-board-toggle')){var board=el.closest('.living-board-focus').querySelector('.living-top-board'),closed=!board.classList.contains('is-closed');window.PokerLivingBoardPreview.setClosed(board,closed);el.textContent=closed?'Открыть доску':'Закрыть доску';el.setAttribute('aria-expanded',String(!closed));return;}
    if(el.hasAttribute('data-living-board-flip')){var board=el.closest('.living-board-focus').querySelector('.living-top-board'),flipped=board.classList.toggle('is-flipped');el.setAttribute('aria-pressed',String(flipped));return;}
    if(el.hasAttribute('data-living-menu')){if(data.livingAccess!==true||space!=='living')return;focusLivingGame(el.dataset.livingMenu);return;}
    if(el.hasAttribute('data-living-game')){if(data.livingAccess!==true||space!=='living')return;if(el.dataset.resumeRoom){window.pokerOpenBoardGames(el.dataset.resumeGame,el.dataset.resumeRoom);return;}var game=el.dataset.livingGame;if(['chess','short','long'].includes(game))window.pokerOpenBoardGames(game);return;}
    if(el.hasAttribute('data-hall-space')){if(tourStep)tour('');if(el.dataset.hallSpace==='living'&&data.livingAccess!==true)return;if(space==='billiards'&&el.dataset.hallSpace==='living'){travelLiving(true);return;}if(space==='living'&&el.dataset.hallSpace==='billiards'){travelLiving(false);return;}if(space==='billiards'&&el.dataset.hallSpace==='garage'){travelBilliards(false);return;}space=el.dataset.hallSpace;camera='wide';garageFocus='';loungeFocus='';loungeDraft=null;syncRoom();return;}
    if(el.hasAttribute('data-house-passage')){travelBilliards(true);return;}
    if(el.hasAttribute('data-billiards-play')){if(['tables','cues'].includes(el.dataset.billiardsPlay)&&window.pokerOpenBilliardsEquipment){window.pokerOpenBilliardsEquipment(el.dataset.billiardsPlay,data,function(){billiardsArtReady=null;syncRoom();});return;}if(window.pokerSyncGarageRadio)window.pokerSyncGarageRadio(false);var poolDialog=document.createElement('dialog');poolDialog.className='billiards-shell billiards-shell--overlay';poolDialog.setAttribute('aria-label','Бильярдная Two Aces');var frame=document.createElement('iframe');frame.title='Бильярдная с видом на бассейн и океан';var billiardsEntry=['tables','cues','lobby'].includes(el.dataset.billiardsPlay)?el.dataset.billiardsPlay:'lobby';frame.dataset.billiardsEntry=billiardsEntry;frame.src='billiards-play.html?overlay=villa&mode='+encodeURIComponent(billiardsEntry);frame.allow='clipboard-write';poolDialog.appendChild(frame);document.body.appendChild(poolDialog);var closePool=function(event){if(event.origin!==location.origin||event.source!==frame.contentWindow)return;if(event.data?.type==='p21-billiards-table-view')poolDialog.classList.toggle('billiards-shell--playing',event.data.active===true);if(event.data?.type==='p21-billiards-ready')frame.contentWindow.postMessage({type:'p21-billiards-open-entry',entry:billiardsEntry},location.origin);if(event.data?.type==='p21-billiards-cue-saved')paintBilliardsCue(dialog.querySelector('.villa-billiards-stage'));if(event.data?.type==='p21-billiards-table-saved'){billiardsArtReady=null;syncRoom();}if(event.data?.type==='p21-billiards-close')poolDialog.close();};window.addEventListener('message',closePool);poolDialog.addEventListener('cancel',function(e){if(!frame.contentWindow?.PokerBilliards)return;e.preventDefault();frame.contentWindow.postMessage({type:'p21-billiards-request-close'},location.origin);});poolDialog.addEventListener('close',function(){window.removeEventListener('message',closePool);frame.src='about:blank';poolDialog.remove();},{once:true});fitTelegramGameShell(poolDialog);poolDialog.showModal();return;}
    if(el.hasAttribute('data-garage-locked')){var lock=el.querySelector('.garage-lock');lock.classList.remove('is-shaking');void lock.offsetWidth;lock.classList.add('is-shaking');return;}
    if(el.hasAttribute('data-hall-garage')){
      if(tourStep)tour('');const next=el.dataset.hallGarage;
      if(space==='garage'&&!garageCameraFocus()&&['','menu','road'].includes(next)){
        const room=el.closest('.player-hall__room');
        garageFocus=next;
        room.querySelector('.player-hall__section-panel')?.remove();
        room.insertAdjacentHTML('beforeend',garagePanel());
        return;
      }
      garageFocus=next;syncRoom();return;
    }
    if(el.hasAttribute('data-hall-camera')){camera=el.dataset.hallCamera;if(el.dataset.hallSection)filter=el.dataset.hallSection;syncRoom();return;}
    if(el.hasAttribute('data-hall-locked')){var locked=(data.achievementProgress||[]).find(function(i){return i.id===el.dataset.hallLocked;});if(!locked)return;if(!detail){detail=document.createElement('dialog');detail.className='player-hall-detail';document.body.appendChild(detail);}detail.className='player-hall-detail';detail.innerHTML='<button data-hall-detail-close class="player-hall__detail-close" aria-label="Закрыть награду">✕</button><div class="player-hall__enlarged player-hall__locked">'+art(locked)+'</div><h2 id="hallDetailTitle">'+esc(locked.title)+'</h2><p>'+esc(locked.condition)+'</p><progress max="'+locked.target+'" value="'+locked.value+'"></progress><p>'+locked.value.toLocaleString('ru-RU')+' / '+locked.target.toLocaleString('ru-RU')+'</p>';detail.setAttribute('aria-labelledby','hallDetailTitle');detail.showModal();return;}
    if(el.hasAttribute('data-hall-edit')&&data.self&&!busy){shelfPicker(el.dataset.hallEdit,Number(el.dataset.slot));return;}
    if(el.hasAttribute('data-hall-pick')&&data.self&&!busy){var edit=editingShelf,slots=selection.shelves[edit.kind],id=el.dataset.hallPick||null;slots=slots.map(function(value){return value===id?null:value;});slots[edit.slot]=id;selection.shelves[edit.kind]=slots;selection.featured=selectedItems().filter(function(i){return i.kind!==edit.kind;}).map(function(i){return i.id;}).concat(slots.filter(Boolean));render();status('Место изменено. Сохраните полки.');return;}
    if(el.hasAttribute('data-nards-awards')){openNardsAwards();return;}
    if(el.hasAttribute('data-study-tab')){showStudy(el.dataset.studyTab);return;}
    if(el.hasAttribute('data-hall-item')){openItem(el.dataset.hallItem);return;}
    if(el.hasAttribute('data-hall-result')){var i=detail._item;detail.close();dialog.close();if(i.season==='summer')window.__pokerSummerArchive=true;if(typeof setView==='function')setView(i.season==='winter'?'winter-rating':i.season==='spring'?'spring-rating':'summer-rating');if(i.history){var date=i.history.date.slice(0,10),month=Number(date.slice(5,7)),season=month<3?'winter':month<6?'spring':'summer';window.__pokerSummerArchive=month>=6&&month<=8;try{if(window.pokerEnsureLazyDomains)await window.pokerEnsureLazyDomains(['rating'],{styles:true,scripts:true});if(window.pokerOpenTournamentRatingPlayer)window.pokerOpenTournamentRatingPlayer(data.nick,{season:season,onlyDates:[date.split('-').reverse().join('.')],skipGazetteStyle:true});}catch(err){open(dialog._target);}}return;}
    if(el.hasAttribute('data-hall-light')){selection.theme=selection.theme==='midnight'?'walnut':'midnight';applyLight();saveLight();return;}
    if(el.hasAttribute('data-hall-light-toggle')){selection.theme=selection.theme==='midnight'?'walnut':'midnight';applyLight();el.textContent=selection.theme==='midnight'?'Включить свет':'Выключить свет';el.setAttribute('aria-pressed',String(selection.theme!=='midnight'));saveLight();return;}
    if(busy)return;
    if(el.hasAttribute('data-hall-toggle')&&data.self){var id=el.dataset.hallToggle,n=selection.featured.indexOf(id);var item=data.items.find(function(i){return i.id===id;});if(n<0&&selectedItems().filter(function(i){return i.kind===item.kind;}).length>=5){detail.querySelector('#hallDetailStatus').textContent='В витрине пять наград. Сначала уберите одну.';return;}if(n>=0)selection.featured.splice(n,1);else selection.featured.push(id);if(selection.shelves[item.kind]){var row=selection.shelves[item.kind];if(n>=0)row[row.indexOf(id)]=null;else row[row.indexOf(null)]=id;}detail.close();render();status('Витрина изменена. Сохраните свой зал.');return;}

    if(el.hasAttribute('data-hall-tab')){tab=el.dataset.hallTab;if(tab==='collection')filter='all';dialog.scrollTop=0;render();if(tab==='room')syncRoom();return;}if(el.hasAttribute('data-hall-shelf')){tab='collection';filter=el.dataset.hallShelf;render();dialog.scrollTop=0;return;}if(el.hasAttribute('data-honor-replay')){
 const event=data.honorEvents?.[Number(el.dataset.honorReplay)]
 if(data.self&&event){
  el.disabled=true
  try{
   const action=await window.pokerReplayHonor(event,data.accountId)
   if(action==='collections'&&dialog?.open)showVillaCollection()
  }catch{el.textContent='Не удалось открыть. Повторить'}finally{el.disabled=false}
 }
 return
}if(el.hasAttribute('data-hall-filter')){filter=el.dataset.hallFilter;render();return;}
    if(el.hasAttribute('data-hall-theme')&&data.self){selection.theme=el.dataset.hallTheme;render();status('Оформление изменено. Сохраните свой зал.');return;}
    if(el.hasAttribute('data-hall-move')&&data.self){var from=Number(el.dataset.hallMove),to=from+Number(el.dataset.step);if(to>=0&&to<selection.featured.length){var moved=selection.featured.splice(from,1)[0];selection.featured.splice(to,0,moved);selection.shelves=null;normalizeShelves();render();status('Порядок изменён. Сохраните свой зал.');}return;}
    if(el.hasAttribute('data-hall-save')&&data.self){busy=true;var gen=generation,current=request;dialog.querySelectorAll('button,select').forEach(function(b){b.disabled=true;});status('Сохраняем…');try{var saved=await pokerSocialRequest('player-hall',Object.assign({action:'save',version:data.version},roomSaveValues()));if(gen!==generation||current!==request)return;data=saved.hall;if(tab==='edit'){editingShelf=null;tab='room';dialog.scrollTop=0;}render();updateEntry();status('Ваш дом сохранён. Игроки увидят эту витрину.');if(window.pokerTrackEngagement)window.pokerTrackEngagement('player_hall_saved',{source:'profile',count:selection.featured.length});}catch(err){if(gen!==generation||current!==request)return;render();status(err.message);}finally{if(gen===generation&&current===request)busy=false;}}
  });
  document.addEventListener('change',function(e){if(e.target.hasAttribute('data-hall-goal')&&data&&data.self&&!busy){selection.goal=e.target.value;render();status('Цель изменена. Сохраните свой зал.');}});
  document.addEventListener('keydown',function(event){
    var tablet=dialog&&dialog.open&&dialog.querySelector('.living-rating-tablet.is-expanded');if(!tablet)return;
    if(event.key==='Escape'){event.preventDefault();event.stopPropagation();setLivingRatingZoom(tablet.closest('.living-board-focus'),false);}
    if(event.key==='Tab'){var buttons=[...tablet.querySelectorAll('button')].filter(b=>b.offsetWidth&&!b.hidden),first=buttons[0],last=buttons[buttons.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}
  });
  window.addEventListener('poker-telegram-auth',function(){generation++;request++;if(loungeLive)loungeLive.stop();data=null;selection=null;busy=false;if(detail)detail.close();if(dialog)dialog.close();mountEntry();});
  window.addEventListener('poker-admin-access',mountEntry);
  window.pokerOpenDarts=function(code,watch){if(code&&!/^[A-HJ-NP-Z2-9]{10}$/.test(code))return false;import('./app-villa-darts.js?v=20261027-menu-online-ci2').then(function(){return window.PokerDarts.open({code:code,watch:watch});}).catch(function(){status('Не удалось открыть дартс. Попробуйте ещё раз.');});return true;};
  window.pokerOpenNardsTournaments=function(id,room){
    if(id&&!/^[A-HJ-NP-Z2-9]{10}$/.test(id)||room&&(!id||!/^[A-HJ-NP-Z2-9]{10}$/.test(room)))return false;
    var d=document.createElement('dialog'),f=document.createElement('iframe');d.className='billiards-shell board-games-shell';d.setAttribute('aria-label','Турниры по нардам');f.title='Турниры по нардам';f.allow='clipboard-write';f.src='nards-tournaments.html'+(id?'?id='+encodeURIComponent(id)+(room?'&room='+encodeURIComponent(room):''):'');d.appendChild(f);document.body.appendChild(d);
    var loading=document.createElement('div');loading.style.cssText='position:absolute;inset:0;z-index:1;display:grid;place-content:center;gap:16px;text-align:center;background:#142622;color:#f6e9cf;font:16px system-ui';var label=document.createElement('p');label.textContent='Загружаем турниры по нардам…';var back=document.createElement('button');back.textContent='← Назад';back.style.cssText='padding:12px 18px;border:1px solid #c6a26366;border-radius:12px;background:#1b2a23;color:inherit;font:inherit';back.onclick=function(){d.close();};loading.append(label,back);d.append(loading);f.addEventListener('load',function(){loading.remove();},{once:true});
    var receive=function(e){if(e.origin===location.origin&&e.source===f.contentWindow&&e.data?.type==='p21-nards-tournaments-close')d.close();};window.addEventListener('message',receive);
    d.addEventListener('cancel',function(e){e.preventDefault();d.close();});d.addEventListener('close',function(){window.removeEventListener('message',receive);f.src='about:blank';d.remove();},{once:true});fitTelegramGameShell(d);d.showModal();return true;
  };
  window.pokerOpenBoardGames=function(game,code,watch,editor,ranking=false,create=false,rankingMode='free'){if(code&&!/^[A-HJ-NP-Z2-9]{10}$/.test(code))return false;var d=document.createElement('dialog'),f=document.createElement('iframe');var villaOverlay=!!(dialog&&dialog.open&&space==='living');d.className='billiards-shell board-games-shell'+(villaOverlay?' billiards-shell--overlay':'');d.setAttribute('aria-label',(game==='chess'?'Шахматы':'Нарды')+' Two Aces');f.title=(game==='chess'?'Шахматы':'Нарды')+' Two Aces';f.allow='clipboard-write';f.src='board-games-play.html?game='+encodeURIComponent(['chess','short','long'].includes(game)?game:'chess')+(code?'&'+(watch?'watch=':'room=')+encodeURIComponent(code):'&family='+(game==='chess'?'chess':'nards'))+(editor?'&equipment=1'+(typeof editor==='string'&&['outside','inside','pieces','dice'].includes(editor)?'&tab='+encodeURIComponent(editor):''):'')+(ranking?'&ranking=1&rankMode='+(rankingMode==='paid'?'paid':'free'):'')+(create?'&create=1':'')+(villaOverlay?'&overlay=villa':'');d.appendChild(f);document.body.appendChild(d);function close(e){if(e.origin!==location.origin||e.source!==f.contentWindow)return;if(e.data?.type==='p21-board-games-close')d.close();if(e.data?.type==='p21-board-games-equipment'&&data){livingEquipment=e.data.equipment;livingEquipmentAccount=data.accountId;paintLivingEquipment();}}window.addEventListener('message',close);d.addEventListener('cancel',function(e){e.preventDefault();if(!f.contentWindow?.PokerBoardGames){d.close();return;}f.contentWindow.postMessage({type:'p21-board-games-request-close'},location.origin);});d.addEventListener('close',function(){window.removeEventListener('message',close);f.src='about:blank';d.remove();if(villaOverlay)refreshLivingGame(dialog?.querySelector('.living-board-focus'));},{once:true});fitTelegramGameShell(d);d.showModal();return true;};
  window.pokerOpenBilliardsInvite=function(code,watch,create=false){if(!create&&!/^[A-HJ-NP-Z2-9]{10}$/.test(code))return false;var d=document.createElement('dialog'),f=document.createElement('iframe');d.className='billiards-shell';d.setAttribute('aria-label','Приглашение в бильярд');f.title='Бильярд Two Aces';f.src=create?'billiards-play.html?create=1':'billiards-play.html?'+(watch?'watch=':'room=')+encodeURIComponent(code);d.appendChild(f);document.body.appendChild(d);function close(e){if(e.origin===location.origin&&e.source===f.contentWindow&&e.data?.type==='p21-billiards-close')d.close();}window.addEventListener('message',close);d.addEventListener('cancel',function(e){if(!f.contentWindow?.PokerBilliards)return;e.preventDefault();f.contentWindow.postMessage({type:'p21-billiards-request-close'},location.origin);});d.addEventListener('close',function(){window.removeEventListener('message',close);f.src='about:blank';d.remove();},{once:true});fitTelegramGameShell(d);d.showModal();return true;};
  window.pokerOpenLevelGifts=async function(){
    hallReturn=null;
    await open(undefined,'hall');
    if(dialog?.open&&data?.self&&space==='hall'&&dialog.querySelector('.study-style'))showStudy('gift');
  };
  window.pokerOpenPlayerHall=function(target,entry){hallReturn=null;return open(target,undefined,undefined,entry);};
  window.pokerOpenPlayerWardrobe=function(kind){return open(undefined,'hall',kind==='belt'?'belt':'ring');};
  window.pokerOpenPlayerGarage=function(target,focus){return open(target,'garage',focus);};
  window.pokerOpenBilliardsRoom=function(){return open(undefined,'billiards');};
  window.pokerOpenVillaGameRoom=function(game,focusBoard=false){if(!['billiards','nards','chess'].includes(game))return false;var opening=open(undefined,game==='billiards'?'billiards':'living');if(game==='chess'||(game==='nards'&&focusBoard))return opening.then(function(){if(data&&space==='living'&&dialog.open)return focusLivingGame(game);});return opening;};
  function restoreCityVilla(){try{if(sessionStorage.getItem('poker21-city:restore-villa')!=='1')return;sessionStorage.removeItem('poker21-city:restore-villa');const url=new URL(location.href);url.searchParams.delete('cityVilla');history.replaceState(history.state,'',url.href);window.pokerOpenPlayerHall();}catch(_){}}
  window.addEventListener('poker-telegram-auth',restoreCityVilla);
  setTimeout(restoreCityVilla,0);
  mountEntry();
})();
