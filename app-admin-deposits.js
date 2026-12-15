(function() {
  'use strict';
  var parser = window.pokerDepositParser, dialog, host, editor, status, opener, editorPopup, popupOpener;
  var data = {entries:[], totals:{total:0,paid:0,remaining:0}}, loaded = false, busy = false;
  var statisticsPeriod={preset:'today'}, disclosureState=new Map(), paymentManager='all';
  var rafflePrizes=null,rafflePrizeTab='ticket',rafflePrizeQuery='',spinReturns=null,popupVersion=0,reservationConfirmation=null;
  var statisticsOpen=false,gameStatisticsContainer=null;
  var closedVisibleCount=10;
  var filter = 'active', query = '', pending = null, editing = false, ageTimer, prodamusTimer, prodamusInFlight=false, generation = 0;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function money(n) { return (Number(n || 0)/100).toLocaleString('ru-RU',{maximumFractionDigits:2}) + ' ₽'; }
  var usdtRateKey = 'poker21:deposits:usdt-rate';
  function parseUsdtRate(value) {
    var text = String(value || '').trim().replace(',', '.');
    var rate = Number(text);
    return /^\d+(?:\.\d{1,4})?$/.test(text) && Number.isFinite(rate) && rate > 0 ? rate : null;
  }
  var usdtRate = 88;
  try { usdtRate = parseUsdtRate(localStorage.getItem(usdtRateKey)) || usdtRate; } catch (_) {}
  function usdtDollars(amount) {
    return (Number(amount || 0)/100/usdtRate).toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2}) + ' $';
  }
  function usdtAvailableRate(entry) {
    if (entry.paymentType !== 'usdt' && !/^USDT$/i.test(String(entry.bank || '').trim())) return '';
    return '<small class="deposits__usdt-rate"><label>По курсу <input type="text" inputmode="decimal" data-usdt-rate aria-label="Курс USDT в рублях" value="'+esc(inputRate())+'"> ₽</label> = <output data-usdt-amount="'+esc(entry.available)+'">'+usdtDollars(entry.available)+'</output></small>';
  }
  function usdtReservedRate(entry) {
    if (entry.paymentType !== 'usdt' && !/^USDT$/i.test(String(entry.bank || '').trim())) return '';
    return '<small class="deposits__usdt-rate">По курсу <output data-usdt-amount="' + esc(entry.reserved) + '">' + usdtDollars(entry.reserved) + '</output></small>';
  }
  function inputRate() { return String(usdtRate).replace('.', ','); }
  function updateUsdtRate(input) {
    var rate = parseUsdtRate(input.value);
    input.setAttribute('aria-invalid', String(rate === null));
    if (rate === null) return;
    usdtRate = rate;
    try { localStorage.setItem(usdtRateKey, String(rate)); } catch (_) {}
    dialog.querySelectorAll('[data-usdt-rate]').forEach(function(field) {
      if (field !== input) field.value = inputRate();
    });
    dialog.querySelectorAll('[data-usdt-amount]').forEach(function(output) {
      output.textContent = usdtDollars(output.dataset.usdtAmount);
    });
  }
  function inputMoney(n) { return n ? String(n/100).replace('.',',') : ''; }
  function date(n) { return new Date(n).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}); }
  function uid() { return window.crypto && crypto.randomUUID ? crypto.randomUUID() : 'dep_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2); }
  function tell(message, error) { status.textContent = message; status.classList.toggle('is-error',!!error);if(editing){var messageHost=editorPopup&&editorPopup.open?editorPopup:editor;var popupStatus=messageHost.querySelector('.deposits__popup-status');if(!popupStatus){popupStatus=document.createElement('p');popupStatus.className='deposits__status deposits__popup-status';popupStatus.setAttribute('role','status');messageHost.appendChild(popupStatus);}popupStatus.textContent=message;popupStatus.classList.toggle('is-error',!!error);} }
  function icon(name) {
    var paths = {stats:'<path d="M4 20h16M6 16v-5m6 5V4m6 12V8"/>',tea:'<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM17 10h2a3 3 0 0 1 0 6h-2M2 22h19M7 2v4m4-5v5m4-4v4"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18"/>',wallet:'<path d="M3 6h17v15H3zM3 6l14-3v3M16 12h5v5h-5z"/>',copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V3H3v13h5"/>',plus:'<path d="M12 4v16M4 12h16"/>',arrow:'<path d="M5 12h14m-5-5 5 5-5 5"/>',check:'<path d="m5 12 4 4L19 6"/>',gift:'<path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C5 8 5 2 8 3c2 0 4 5 4 5Zm0 0c7 0 7-6 4-5-2 0-4 5-4 5Z"/>',refresh:'<path d="M20 7v5h-5M4 17v-5h5M5 7a8 8 0 0 1 14 1M19 17a8 8 0 0 1-14-1"/>'};
    return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(paths[name] || paths.wallet)+'</svg>';
  }
  function ensure() {
    if (dialog) return;
    dialog = document.createElement('dialog'); dialog.className='deposits'; dialog.setAttribute('aria-labelledby','depositsTitle');
    dialog.innerHTML='<div class="deposits__shell"><header class="deposits__header"><div class="deposits__header-tools"><button type="button" class="deposits__brand" data-dep="new" aria-label="Создать вывод"><span class="deposits__create-icons"><b aria-hidden="true">+</b>'+icon('wallet')+'</span><span class="deposits__create-caption">Вывод</span></button><button type="button" class="deposits__refresh" data-dep="refresh" aria-label="Обновить данные">'+icon('refresh')+'</button></div><div class="deposits__heading"><p class="deposits__eyebrow">КАССА КЛУБА · ДЛЯ АДМИНОВ</p><h2 id="depositsTitle">Депозиты и выводы</h2><p class="deposits__status deposits__header-status" role="status" aria-live="polite"></p></div><button type="button" class="deposits__close" data-dep="close" aria-label="Закрыть">×</button></header><div class="deposits__toolbar"></div><div class="deposits__retry" hidden><span>Результат сохранения пока неизвестен. Повторите ту же операцию — сумма учтётся один раз.</span><button type="button" data-dep="retry">Проверить и повторить</button></div><main class="deposits__content"></main><section class="deposits__editor" hidden aria-labelledby="depositEditorTitle"></section><footer class="deposits__footer">Общий журнал администраторов · суммы фиксируются вручную</footer></div>';
    document.body.appendChild(dialog); host=dialog.querySelector('main'); editor=dialog.querySelector('.deposits__editor'); status=dialog.querySelector('[role="status"]');
    dialog.addEventListener('click',onClick); dialog.addEventListener('submit',onSubmit);
    dialog.addEventListener('input',function(e){
      if(e.target.matches('[data-usdt-rate]')){updateUsdtRate(e.target);return;}
      if(e.target.matches('[data-tip-search]')){filterTipRows(e.target);return;}
      if(e.target.matches('[data-day-player-search]')){renderDayPlayerOperations(e.target.value);return;}
      if(e.target.matches('[data-raffle-prize-search]')){rafflePrizeQuery=e.target.value;filterRafflePrizeRows();return;}
      if(e.target.matches('[data-player-query]')){delete e.target.closest('[data-player-picker]').dataset.profileKey;delete e.target.closest('[data-player-picker]').dataset.playerId;syncTransferAccounts(e.target.closest('form'));renderPlayerChoices(e.target.closest('[data-player-picker]'));return;}
      if(e.target.matches('[name^="playerId"],[name^="depositorId"]')){var part=e.target.closest('[data-allocation]');if(part){var picker=part.querySelector('[data-player-picker]');picker.querySelector('[data-player-caption]').textContent='ID введён вручную. Можно сохранить за выбранным игроком.';}}
      if(e.target.closest('[data-form="create"]'))syncCreateValidity();
      if (e.target.matches('[data-dep-search]')) { query=e.target.value; closedVisibleCount=10; renderCards(); }
    });
    dialog.addEventListener('focusout',function(e){if(e.target.matches('[data-usdt-rate]')){e.target.value=inputRate();e.target.removeAttribute('aria-invalid');return;}if(e.target.matches('[data-form="create"] [name="phone"][type="tel"]')){var normalized=parser.normalizePhone(e.target.value);if(normalized)e.target.value=normalized;syncCreateValidity();}});
    dialog.addEventListener('change',function(e){if(e.target.matches('input[type="radio"][name="counterparty"]')){var fallback=e.target.closest('form').querySelector('[data-counterparty-fallback]');if(fallback)fallback.remove();return;}if(e.target.matches('[name="paymentSource"]')){syncOwnerPaymentSource(e.target.closest('form'));return;}if(e.target.matches('[data-payment-period]')){var trigger=document.createElement('button');trigger.dataset.dep='statistics-period';trigger.dataset.period=e.target.value;onClick({target:trigger});e.target.value=statisticsPeriod.preset;return;}if(e.target.matches('[data-payment-manager]')){paymentManager=e.target.value;render();return;}if(e.target.matches('[name="fromRoom"],[name="toRoom"],[name="transferRecipient"]'))syncTransferAccounts(e.target.closest('form'));if(e.target.matches('input[type="radio"]'))syncAllocationAccount(e.target);if(e.target.closest('[data-form="create"]'))syncCreateValidity();});
    dialog.addEventListener('cancel',function(e){ if (busy) {e.preventDefault();return;} if(editing){e.preventDefault();closeEditor();} });
    dialog.addEventListener('close',function(event){if(event.target!==dialog)return;clearInterval(ageTimer);clearInterval(prodamusTimer);document.body.classList.remove('deposits-open');generation++;gameStatisticsContainer=null;if(opener)opener.focus();});
  }
  function setBusy(value) {
    busy=value; dialog.setAttribute('aria-busy',String(value));
    dialog.querySelectorAll('button,select').forEach(function(b){ b.disabled=value || b.dataset.unavailable==='true'; });
    var retry=dialog.querySelector('.deposits__retry'); retry.hidden=!pending;if(pending){var pendingEntry=(data.entries||[]).find(function(e){return e.id===pending.entryId;});retry.querySelector('span').textContent='Результат предыдущей операции неизвестен'+(pending.amount?' · '+money(pending.amount):'')+(pendingEntry?' · '+(pendingEntry.recipient||pendingEntry.bank)+' · '+pendingEntry.room+' ID '+pendingEntry.playerId:'')+'. Повтор относится только к этой операции.';}syncCreateValidity();
  }
  async function api(body) {
    var payload=typeof pokerGuestOrAuthedPostBody === 'function' ? pokerGuestOrAuthedPostBody(body) : body;
    payload.statisticsPeriod=statisticsPeriod;
    payload.includeReturns=statisticsOpen;
    payload.accessToken=window.pokerAdminMenuAccessToken('deposits');
    var controller=new AbortController(), timeout=setTimeout(function(){controller.abort();},15000);
    try {
      var response=await fetch((typeof getApiBase==='function'?getApiBase():'')+'/api/admin-deposits',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal});
      var result=await response.json();
      if(!response.ok || !result.ok){var error=new Error(result.error || 'Не удалось выполнить операцию');error.status=response.status;error.code=result.code;throw error;}
      return result;
    } finally {clearTimeout(timeout);}
  }
  function handleError(error) {
    if(error.code==='password_required') {
      try {localStorage.removeItem('poker_admin_menu_access_deposits');}catch(e){}
      tell('Доступ истёк. Разблокируйте раздел, затем повторите операцию.',true);
      if(!dialog.querySelector('[data-dep="unlock"]')) status.insertAdjacentHTML('beforeend',' <button type="button" data-dep="unlock">Ввести пароль</button>');
    } else tell(error.name==='AbortError'?'Ответ не получен. Проверьте соединение и повторите.':error.message || 'Нет соединения. Повторите попытку.',true);
  }
  async function refresh(silent) {
    if(busy || (silent && (editing || statisticsOpen)) || !dialog.open)return;
    setBusy(true); var stamp=generation;
    if(!silent)tell('Обновляем общий журнал…');
    try {var result=await api({action:'list'});if(stamp!==generation)return;data=result;loaded=true;render();if(!silent)tell('Данные обновлены · '+date(Date.now()));}
    catch(e){if(stamp===generation){handleError(e);if(!loaded)host.innerHTML='<div class="deposits__empty"><h3>Не удалось загрузить реквизиты</h3><p>Проверьте соединение и повторите загрузку.</p><button type="button" data-dep="refresh">Повторить</button></div>';}}
    finally{setBusy(false);if(stamp!==generation && dialog.open)await refresh(false);}
  }
  async function save(operation) {
    if(busy)return;
    if(pending && operation!==pending){tell('Сначала проверьте предыдущую операцию.',true);return;}
    var retrying=operation===pending, stamp=generation;
    operation.requestId=operation.requestId || uid(); pending=operation;setBusy(true);tell('Сохраняем…');
    try {
      var result;
      try {
        result=await api(Object.assign({},operation,{receiptOnly:true}));
      } catch(error) {
        if(error.status && error.status<500 && !retrying)throw error;
        tell('Проверяем, записалась ли операция…');
        var check=await api({action:'operation-status',requestId:operation.requestId}).catch(function(){return null;});
        if(!check || !check.saved || check.requestId!==operation.requestId){
          if(check && check.saved===false && error.status===400)pending=null;
          throw error;
        }
        result=check;
      }
      if(result.saved===true && result.requestId===operation.requestId){
        pending=null;
        if(stamp!==generation)return;
        if(editing)closeEditor();
        tell('Операция записана. Обновляем журнал…');
        try {result=await api({action:'list'});}
        catch(refreshError){
          if(stamp!==generation)return;
          loaded=false;
          host.innerHTML='<button type="button" data-dep="refresh">Обновить журнал</button>';
          tell('Операция записана. Журнал не обновился. Обновите список, повторять операцию не нужно.',true);
          return;
        }
      }
      if(stamp!==generation){pending=null;return;}
      data=result;loaded=true;pending=null;if(editing)closeEditor();render();if(['tip','void-tip','tip-cashout','void-tip-cashout'].includes(operation.action))openTips();if(operation.action==='transfer')openChannel('transfer');if(operation.action==='channel-operation'||operation.action==='void-channel-operation'||operation.action==='edit-channel-operation')openChannel(operation.channelId);if(operation.action==='reserve'&&operation.reservationChannel!=='exchip'){var reservedEntry=data.entries.find(function(e){return e.id===operation.entryId;});showPopup('Реквизит зарезервирован','<div data-entry="'+esc(operation.entryId)+'"><p class="deposits__intro">'+money(operation.amount)+' заморожено до подтверждения оплаты менеджером.</p><div class="deposits__recipient-preview"><h4>'+esc(reservedEntry.recipient)+'</h4><p>'+esc([reservedEntry.bank,reservedEntry.wallet,reservedEntry.network,reservedEntry.card,reservedEntry.phone].filter(Boolean).join(' · '))+'</p></div><button type="button" class="deposits__primary deposits__wide" data-dep="copy-reserved" data-reservation="'+esc(operation.requestId)+'">Скопировать реквизиты</button><button type="button" class="deposits__text-button" data-dep="editor-close">Вернуться к карточкам</button></div>');}tell(operation.action==='payment'?'Депозит проведён. Остаток обновлён.':operation.action==='void'?'Операция отменена. Сумма возвращена в остаток.':'Сохранено в общем журнале.');}
    catch(e){if(e.status && e.status<500 && !retrying)pending=null;if(stamp===generation)handleError(e);}
    finally{setBusy(false);if(stamp!==generation && dialog.open)await refresh(false);}
  }
  async function open(target) {
    if(!window.pokerHasAdminMenuAccess('deposits'))return;
    ensure(); if(dialog.open)return;dialog.classList.remove('deposits--form-open'); opener=target;editing=false;editor.hidden=true;host.hidden=false;dialog.querySelector('.deposits__toolbar').hidden=false;
    disclosureState.clear();statisticsOpen=false;gameStatisticsContainer=null;setStatisticsPeriod({preset:'today'});loaded=false; data={entries:[],totals:{total:0,paid:0,remaining:0}};
    dialog.showModal();document.body.classList.add('deposits-open');render();
    if(busy)tell('Предыдущий запрос ещё выполняется. Дождитесь ответа.');
    else await refresh(false);
    if(!dialog.open)return;
    clearInterval(prodamusTimer);
    prodamusTimer=setInterval(refreshPendingProdamus,15000);
    clearInterval(ageTimer);ageTimer=setInterval(function(){if(document.visibilityState==='visible')updateCardTimers();},1000);
  }
  function disclosureKey(el){var card=el.closest('[data-entry]');return (card?'entry:'+card.dataset.entry:'report')+':'+(el.className||el.querySelector('summary')?.textContent||'details');}
  function rememberDisclosures(){host.querySelectorAll('details').forEach(function(el){disclosureState.set(disclosureKey(el),el.open);});}
  function restoreDisclosures(){host.querySelectorAll('details').forEach(function(el){var key=disclosureKey(el);if(disclosureState.has(key))el.open=disclosureState.get(key);});}
  function render() {
    rememberDisclosures();var scrollState=[dialog,host,dialog.querySelector('.deposits__shell')].map(function(el){return {el:el,top:el.scrollTop};});
    var counts={active:0,done:0,archive:0};data.entries.forEach(function(e){counts[e.archived?'archive':e.remaining>0?'active':'done']++;});
    host.innerHTML=(filter==='active'?paymentFormsHtml():'')+'<div class="deposits__filters"><nav aria-label="Состояние выводов">'+[['active','Выводы в работе'],['done','Закрытые'],['archive','Архив']].map(function(t){return '<button type="button" data-dep="filter" data-filter="'+t[0]+'" aria-pressed="'+(filter===t[0])+'">'+t[1]+' <span>'+counts[t[0]]+'</span>'+'</button>';}).join('')+'</nav><label class="deposits__search"><span class="deposits__sr">Поиск по получателю, банку или номеру</span><input data-dep-search type="search" placeholder="Имя, банк или номер…" value="'+esc(query)+'"></label></div><div class="deposits__cards"></div>';
    renderCards();
    if(statisticsOpen&&data.permissions&&data.permissions.canDelete){host.innerHTML='<button type="button" class="deposits__secondary" data-dep="statistics-close">← К платёжкам</button>'+statisticsHtml();if(!gameStatisticsContainer){gameStatisticsContainer=document.createElement('section');gameStatisticsContainer.setAttribute('data-games-statistics','');host.appendChild(gameStatisticsContainer);loadGameStatistics(gameStatisticsContainer);}else host.appendChild(gameStatisticsContainer);}
    restoreDisclosures();scrollState.forEach(function(s){s.el.scrollTop=s.top;});
  }
  function matchesPaymentManager(row){return paymentManager==='all'||String(row.createdBy||'').replace(/^tg_/,'')===paymentManager;}
  function filteredPaymentForms(){var forms=data.paymentForms;if(!forms||paymentManager==='all')return forms;return Object.assign({},forms,{providers:forms.providers.map(function(p){var rows=(data.channelOperations||[]).filter(function(r){return r.channelId===p.id&&!r.voidedAt&&matchesPaymentManager(r)&&r.createdAt>=forms.period.start&&r.createdAt<forms.period.end;});return Object.assign({},p,{total:rows.filter(function(r){return r.direction==='income'||p.id==='bonuses';}).reduce(function(sum,r){return sum+(r.direction==='outgoing'?-r.amount:r.amount);},0),outgoing:rows.filter(function(r){return r.direction==='outgoing';}).reduce(function(sum,r){return sum+r.amount;},0)+(p.id==='exchip'?(data.entries||[]).reduce(function(total,e){return total+(e.payments||[]).filter(function(r){if(r.voidedAt||r.channelId!=='exchip'||r.createdAt<forms.period.start||r.createdAt>=forms.period.end)return false;var reservation=r.reservationId&&(e.reservations||[]).find(function(x){return x.id===r.reservationId;});return matchesPaymentManager(reservation||r);}).reduce(function(sum,r){return sum+r.amount;},0);},0):0)});})});}
  function isAllFriendsOperation(row){return row.channelId==='all-friends'||row.channelId==='allfriends'||row.channelId==='other'&&(row.counterparty==='allfriends'||!row.counterparty&&/all[\s_-]*friends|олл?[\s-]*фр[еиэ]ндс/i.test(row.note||''));}
  function counterpartyLabel(value){return {allfriends:'All friends',sergeyMarina:'Сергей/Марина',romaPpc:'Рома PPC',owner:'Владельцу',zp:'ЗП'}[value]||'';}
  function allFriendsField(id,value){if(id!=='other')return '';var choices=[['allfriends','All friends'],['sergeyMarina','Сергей/Марина'],['romaPpc','Рома PPC'],['owner','Владельцу']];return '<fieldset class="deposits__rooms deposits__destinations"><legend>Куда отправляем</legend>'+choices.map(function(item){return '<label><input type="radio" name="counterparty" value="'+item[0]+'"'+(value===item[0]?' checked':'')+'><span>'+item[1]+'</span></label>';}).join('')+(!choices.some(function(item){return item[0]===value;})?'<input type="hidden" name="counterparty" value="'+(value==='zp'?'zp':'other')+'" data-counterparty-fallback>':'')+'</fieldset>';}
  function paymentFormsTotals(forms){
    var clubs=new Map(), hasPoker21Deals=Array.isArray(data.poker21ClubDeals);
    function settlement(id,name,currency){
      id=String(id);currency=currency||'rub';
      var key=id+':'+currency;
      if(!clubs.has(key))clubs.set(key,{name:(data.clubNames||{})[id]||'Клуб '+id,currency:currency,received:0,sent:0});
      var item=clubs.get(key);
      if(name)item.name=name;
      return item;
    }
    var sources={player:0,owner:0,allfriends:0,sergeyMarina:0,romaPpc:0};
    (data.entries||[]).forEach(function(entry){(entry.payments||[]).forEach(function(p){
      if(p.voidedAt||p.channelId==='exchip'||p.createdAt<forms.period.start||p.createdAt>=forms.period.end)return;
      var reservation=p.reservationId&&(entry.reservations||[]).find(function(r){return r.id===p.reservationId;});
      if(p.channelId==='poker21'&&reservation&&reservation.poker21Club){
        if(matchesPaymentManager(p))settlement(reservation.poker21Club).received+=p.amount;
        return;
      }
      if(!matchesPaymentManager(reservation||p))return;
      var source=Object.prototype.hasOwnProperty.call(sources,p.paymentSource)?p.paymentSource:'player';
      sources[source]+=p.amount;
    });});
    var withdrawals=Object.values(sources).reduce(function(sum,n){return sum+n;},0);
    clubs.forEach(function(item){withdrawals+=item.received;});
    var tipDeposits=(data.tipCashouts||[]).filter(function(r){return !r.voidedAt&&r.createdAt>=forms.period.start&&r.createdAt<forms.period.end&&matchesPaymentManager({createdBy:r.managerId});}).reduce(function(n,r){return n+r.amount;},0);
    var settlements={};
    ['owner','allfriends','sergeyMarina','romaPpc'].forEach(function(key){settlements[key]={received:sources[key],sent:0};});
    (data.channelOperations||[]).forEach(function(r){
      if(r.voidedAt||r.createdAt<forms.period.start||r.createdAt>=forms.period.end||!matchesPaymentManager(r))return;
      if(r.channelId==='clubs'&&r.clubId&&r.direction==='income'){
        if(!hasPoker21Deals)settlement(r.clubId,r.clubName).sent+=r.amount;
        return;
      }
      var key=isAllFriendsOperation(r)?'allfriends':r.channelId==='other'?r.counterparty:'';
      if(!settlements[key])return;
      if(r.direction==='income')settlements[key].received+=r.amount;
      else if(r.direction==='outgoing')settlements[key].sent+=r.amount;
    });
    (data.poker21ClubDeals||[]).forEach(function(deal){
      if(deal.at<forms.period.start||deal.at>=forms.period.end||!matchesPaymentManager({createdBy:deal.actorId}))return;
      if(deal.direction!=='received'&&deal.direction!=='sent')return;
      settlement(deal.clubId,deal.clubName,deal.currency)[deal.direction]+=deal.amount;
    });
    var af=settlements.allfriends;
    return {clubs:Array.from(clubs.values()),allfriendsSent:af.sent,allfriendsReceived:af.received,allfriendsBalance:af.received-af.sent,settlements:settlements,withdrawals:withdrawals,sources:sources,deposits:tipDeposits+sources.player+forms.providers.filter(function(p){return p.id!=='transfer'&&p.id!=='bonuses';}).reduce(function(sum,p){return sum+(p.total||0);},0)};
  }
  function paymentFormsTotalsHtml(forms){
    var totals=paymentFormsTotals(forms),format=new Intl.DateTimeFormat('ru-RU',{timeZone:forms.period.timeZone||'Europe/Moscow',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}),periodLabel=format.format(forms.period.start)+' — '+format.format(forms.period.end);
    var sources='<span><span>От игроков</span><b>'+money(totals.sources.player)+'</b></span>';
    var settlements=[['owner','Владелец'],['allfriends','AllFriends'],['sergeyMarina','Сергей/Марина'],['romaPpc','Рома PPC']].map(function(row){
      return Object.assign({name:row[1],owner:row[0]==='owner'},totals.settlements[row[0]]);
    }).concat(totals.clubs);
    function signedAmount(value,formatAmount){
      return (value<0?'−':value>0?'+':'')+formatAmount(Math.abs(value));
    }
    sources+=settlements.map(function(item){
      if(!item.received&&!item.sent)return '';
      var formatAmount=item.currency==='usd'?function(value){return money(value).replace('₽','$');}:money;
      return '<div class="deposits__allfriends"><span><span>'+esc(item.name)+'</span><b>'+signedAmount(-item.received,formatAmount)+'</b></span><span class="deposits__allfriends-out"><span>Уход им</span><b>'+signedAmount(item.sent,formatAmount)+'</b></span><span class="deposits__allfriends-total"><span>Итого</span><b>'+signedAmount(item.sent-item.received,formatAmount)+'</b></span></div>';
    }).join('');
    var clubNet={rub:0,usd:0},hasUsd=false;
    settlements.forEach(function(item){
      if(item.owner)return;
      var currency=item.currency==='usd'?'usd':'rub';
      clubNet[currency]+=item.sent-item.received;
      if(currency==='usd'&&(item.received||item.sent))hasUsd=true;
    });
    sources+='<div class="deposits__allfriends deposits__club-total"><span><span>Итого по клубам</span><b>'+signedAmount(clubNet.rub,money)+
      (hasUsd?' · '+signedAmount(clubNet.usd,money).replace('₽','$'):'')+'</b></span></div>';
    if(data.poker21ClubDeals===null)sources+='<small>Сводка Poker21 недоступна. Показаны операции из «Депозитов».</small>';
    return '<dl class="deposits__payment-summary"><div><dt>Итого депозитов за '+esc(periodLabel)+'</dt><dd>'+money(totals.deposits)+'</dd></div><div><dt>Пришло на выводы</dt><dd>'+money(totals.withdrawals)+'<div class="deposits__payment-sources" aria-label="Состав поступлений на выводы">'+sources+'</div></dd></div></dl>';
  }

  function prodamusProviderHtml(p){return '<div class="deposits__payment-provider"><div class="deposits__payment-form deposits__prodamus-main" data-dep="prodamus-income" data-provider="prodamus"><button type="button" class="deposits__prodamus-title" data-dep="payment-form" data-provider="prodamus"><strong>'+esc(p.name)+'</strong></button><span>'+(p.total===null?'Нет данных':money(p.total))+'</span></div></div>';}
  function onlineProvidersHtml(forms){return '<div class="deposits__online-providers">'+['prodamus','robokassa','mandarin','cashera'].map(function(id){var p=forms.providers.find(function(row){return row.id===id;});if(!p)return '';return '<button type="button" class="deposits__payment-form deposits__online-provider" data-dep="payment-form" data-provider="'+id+'"><strong>'+esc(p.name)+'</strong><span>'+(p.total===null?'Нет данных':money(p.total))+'</span></button>';}).join('')+'<button type="button" class="deposits__primary deposits__issue-link" data-dep="payment-link-picker">Выдать ссылку</button></div>';}
  function openPaymentLinkPicker(){showPopup('Выдать ссылку','<p class="deposits__intro">На сколько пополнить игрока?</p><div class="deposits__payment-options">'+[100000,200000].map(function(amount){return '<button type="button" class="deposits__primary" data-dep="issue-payment-link" data-amount="'+amount+'">'+money(amount)+'</button>';}).join('')+'</div>');}
  async function issuePaymentLink(button){
    if(busy)return;
    button.dataset.requestId=button.dataset.requestId||uid();
    setBusy(true);
    try{
      var result=await api({action:'issue-payment-link',amount:Number(button.dataset.amount),requestId:button.dataset.requestId}),link=result.link;
      showPopup('Ссылка на пополнение','<p class="deposits__intro">Пополнение игроку: <strong>'+money(link.amount)+'</strong></p><p>'+esc(link.providerName)+' · к оплате <strong>'+money(link.chargeAmount)+'</strong></p><input class="deposits__issued-link" readonly aria-label="Ссылка на оплату" value="'+esc(link.url)+'"><button type="button" class="deposits__primary deposits__wide" data-dep="copy-issued-link">Скопировать ссылку</button><button type="button" class="deposits__text-button" data-dep="payment-link-picker">Выдать другую ссылку</button>');
    }catch(e){handleError(e);}finally{setBusy(false);}
  }
  function runexProviderHtml(p){return '<div class="deposits__payment-provider"><div class="deposits__payment-form deposits__prodamus-main" data-dep="runex-income"><button type="button" class="deposits__prodamus-title" data-dep="payment-form" data-provider="runex"><strong>'+esc(p.name)+'</strong></button><span>Приход '+money(p.total)+'<br>Мы отправили '+money(p.outgoing)+'</span></div></div>';}
  function dayPlayerOperations(search,allTime){
    var terms=String(search||'').toLocaleLowerCase('ru-RU').replace(/ё/g,'е').replace(/@/g,'').trim().split(/\s+/).filter(Boolean);
    if(!terms.length)return [];
    var period=data.statistics&&data.statistics.period||{},rows=[];
    function add(record,label,identity,display){
      if(record.voidedAt)return;
      var at=typeof record.createdAt==='number'?record.createdAt:Date.parse(record.createdAt);
      if(!Number.isFinite(at)||!allTime&&((period.start!=null&&at<period.start)||(period.end!=null&&at>=period.end)))return;
      var text=identity.toLocaleLowerCase('ru-RU').replace(/ё/g,'е').replace(/@/g,'');
      if(terms.every(function(term){return text.indexOf(term)!==-1;}))rows.push({label:label,identity:display||identity,amount:record.amount||record.total||0,at:at});
    }
    function identity(record){
      var ids=[record.playerId,record.depositorId].concat((record.allocations||[]).map(function(a){return a.depositorId||a.playerId;})).filter(Boolean).map(String);
      var aliases=(data.playerDirectory||[]).filter(function(p){return ids.includes(String(p.playerId))||record.profileKey&&p.profileKey===record.profileKey;});
      return [record.playerName,record.nick,record.name,record.recipient,record.depositorId,record.playerId].concat(aliases.map(function(p){return [p.name,p.nick,p.playerName,p.playerId].concat(p.aliases||[]).filter(Boolean).join(' ');})).filter(Boolean).join(' · ');
    }
    function accountLabel(room,id){
      var player=(data.playerDirectory||[]).find(function(p){return p.room===room&&String(p.playerId)===String(id);}),name=player&&((player.aliases||[]).find(function(a){return /[а-яё]/i.test(a);})||player.nick||player.name),roomName=({P21:'Покер21',X:'Хпокер',PP:'PPpoker',Supr:'Супрема'})[room]||room||'';
      return [name,roomName,id?'ID '+id:''].filter(Boolean).join(' · ');
    }
    function display(record){
      return (record.allocations||[{room:record.depositorRoom||record.room,playerId:record.depositorId||record.playerId}]).map(function(a){return accountLabel(a.depositorRoom||a.room,a.depositorId||a.playerId);}).filter(Boolean).join('; ');
    }
    (data.channelOperations||[]).forEach(function(r){add(r,(r.direction==='outgoing'?'Мы отправили':'Приход')+' · '+((channelInfo(r.channelId)||{}).name||r.channelId),identity(r),display(r));});
    (data.entries||[]).forEach(function(e){
      var who=identity(e),recipient=display(e);add(e,'Заявка на вывод',who,'Получатель: '+recipient);
      (e.payments||[]).forEach(function(r){var payer=display(r);add(r,'Выплата · '+(r.channelId||'касса'),who+' · '+identity(r),'Получатель: '+recipient+(payer?' / Депозит внёс: '+payer:''));});
      (e.returns||[]).forEach(function(r){add(r,'Возврат в кассу',who+' · '+identity(r),'Получатель: '+recipient);});
      (e.reservations||[]).filter(function(r){return !r.confirmedAt&&!r.releasedAt;}).forEach(function(r){var payer=display(r);add(r,'Резерв',who+' · '+identity(r),'Получатель: '+recipient+(payer?' / Депозит вносит: '+payer:''));});
    });
    (data.tips||[]).forEach(function(r){add(r,'Чаевые · вывод',identity(r),display(r));});
    (data.tipCashouts||[]).forEach(function(r){add(r,'Обналичены чаевые · депозит',identity(r),display(r));});
    return rows.sort(function(a,b){return b.at-a.at;});
  }
  function renderDayPlayerOperations(search){
    var host=editorPopup&&editorPopup.querySelector('[data-day-player-results]');if(!host)return;
    if(!String(search||'').trim()){host.innerHTML='<p class="deposits__hint">Введите имя, ник или ID игрока.</p>';return;}
    var rows=dayPlayerOperations(search),outsidePeriod=false;
    if(!rows.length){rows=dayPlayerOperations(search,true);outsidePeriod=rows.length>0;}
    host.innerHTML=(outsidePeriod?'<p class="deposits__hint">За выбранный период операций нет. Ниже — найденные операции за всё время.</p>':'')+'<p class="deposits__hint" role="status">Найдено операций: '+rows.length+'</p>'+rows.map(function(r){return '<article class="deposits__prize-row"><strong>'+esc(r.label)+' · '+money(r.amount)+'</strong><span>'+esc(r.identity)+'</span><small>'+esc(new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(r.at))+' · МСК</small></article>';}).join('');
  }
  function openDayPlayerSearch(){
    var period=data.statistics&&data.statistics.period||{},moscowDate=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
    showPopup('Операции игрока','<p class="deposits__hint">'+(period.start?esc(moscowDate.format(period.start))+' — '+esc(moscowDate.format(period.end)):'За всё время')+' · Москва</p><input type="search" class="deposits__prize-search" data-day-player-search placeholder="Имя, ник или ID игрока" aria-label="Поиск операций игрока" autocomplete="off"><div data-day-player-results></div>');
    renderDayPlayerOperations('');editorPopup.querySelector('[data-day-player-search]').focus();
  }
  function paymentPeriodSelect(){return '<select data-payment-period aria-label="Период платёжек">'+[['today','Сегодня'],['yesterday','Вчера'],['week','Текущая неделя'],['previous-week','Предыдущая неделя'],['custom','Выбрать период']].map(function(item){return '<option value="'+item[0]+'"'+(statisticsPeriod.preset===item[0]?' selected':'')+'>'+item[1]+'</option>';}).join('')+'</select>';}
  async function refreshPendingProdamus(){
    if(!dialog||!dialog.open||!loaded||busy||prodamusInFlight||document.visibilityState!=='visible')return;
    var stamp=generation, snapshot=data;prodamusInFlight=true;
    try{
      var pendingOnly=!!(editing||statisticsOpen||pending);
      var expired=!pendingOnly && data.entries.some(function(entry){return (entry.reservations||[]).some(function(r){
        return r.poker21ExpiresAt&&!r.poker21Paid&&!r.confirmedAt&&!r.releasedAt&&r.poker21ExpiresAt<=Date.now();
      });});
      var result=await api({action:'poll',pendingOnly:pendingOnly,
        version:expired?'':(pendingOnly && data.pendingVersion || data.version || '')});
      if(stamp!==generation||snapshot!==data||busy||!dialog.open||result.unchanged)return;
      if(!pendingOnly&&!editing&&!statisticsOpen&&!pending){
        data=result;render();return;
      }
      data.pendingVersion=result.version;
      if(JSON.stringify([data.pendingProdamusPayments,data.pendingRobokassaPayments,data.pendingMandarinPayments,data.pendingCasheraPayments])===JSON.stringify([result.pendingProdamusPayments,result.pendingRobokassaPayments,result.pendingMandarinPayments,result.pendingCasheraPayments]))return;
      data.pendingProdamusPayments=result.pendingProdamusPayments;
      data.pendingRobokassaPayments=result.pendingRobokassaPayments;
      data.pendingMandarinPayments=result.pendingMandarinPayments;data.pendingCasheraPayments=result.pendingCasheraPayments;
      var grid=host.querySelector('.deposits__payment-form-grid');
      if(!grid)return;
      var previous=host.querySelector('.deposits__pending-payments');
      if(previous)previous.remove();
      grid.insertAdjacentHTML('beforebegin',pendingProdamusHtml());
    }catch(e){/* The regular refresh reports connectivity and access errors. */}
    finally{prodamusInFlight=false;}
  }
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')refreshPendingProdamus();});
  window.addEventListener('focus',refreshPendingProdamus);
  function pendingProdamusHtml(){
    var payments=(data.pendingProdamusPayments||[]).map(function(p){return Object.assign({},p,{providerId:'prodamus',providerName:'Продамус'});}).concat((data.pendingRobokassaPayments||[]).map(function(p){return Object.assign({},p,{providerId:'robokassa',providerName:'Робокасса'});})).concat((data.pendingMandarinPayments||[]).map(function(p){return Object.assign({},p,{providerId:'mandarin',providerName:'Мандарин'});})).concat((data.pendingCasheraPayments||[]).map(function(p){return Object.assign({},p,{providerId:'cashera',providerName:'Кэшера'});}));
    if(!payments.length)return '';
    var time=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
    return '<div class="deposits__pending-payments" aria-label="Неразобранные оплаты">'+payments.map(function(payment){
      return '<div class="deposits__pending-payment"><span>'+esc(payment.providerName)+' · <strong>'+money(payment.displayAmount ?? payment.amount)+'</strong> · '+esc(time.format(payment.confirmedAt))+' МСК'+(payment.paymentLinkOrderId?'<br>Заявка №'+esc(payment.paymentLinkOrderId)+' · '+esc(payment.room)+' · ID '+esc(payment.playerId)+' · клуб '+esc(payment.clubId)+' · зачислить '+money(payment.creditAmount):'')+(payment.orderReviewReason?'<br>Нужна сверка: '+esc(payment.orderReviewReason):'')+'</span><button type="button" class="deposits__secondary" data-dep="'+payment.providerId+'-confirm" data-payment="'+esc(payment.id)+'" aria-label="Записать приход '+esc(payment.providerName)+'">✓</button></div>';
    }).join('')+'</div>';
  }
  function paymentFormsHtml(){var forms=filteredPaymentForms();if(!forms)return '';var format=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});return '<section class="deposits__payment-forms" aria-label="Платёжки"><div class="deposits__payment-heading"><h3>Платёжки</h3><div class="deposits__payment-actions"><button type="button" class="deposits__refresh" data-dep="tips" title="Чаевые" aria-label="Чаевые">'+icon('tea')+'</button><button type="button" class="deposits__refresh" data-dep="raffle-prizes" title="Розыгрыши (отдельно)" aria-label="Розыгрыши (отдельно)">'+icon('gift')+'</button><select data-payment-manager aria-label="Операции администратора">'+[['all','Все'],['2144406710','Аня'],['1897001087','Вика']].map(function(m){return '<option value="'+m[0]+'"'+(paymentManager===m[0]?' selected':'')+'>'+m[1]+'</option>';}).join('')+'</select>'+paymentPeriodSelect()+'<button type="button" class="deposits__secondary" data-dep="day-player-search" aria-label="Поиск операций игрока" title="Поиск операций игрока">'+icon('search')+'</button>'+(data.permissions&&data.permissions.canDelete?'<button type="button" class="deposits__refresh" data-dep="statistics-open" title="Статистика" aria-label="Статистика">'+icon('stats')+'</button>':'')+'</div></div><p>'+esc(format.format(forms.period.start))+' — '+esc(format.format(forms.period.end))+' · Москва</p>'+pendingProdamusHtml()+'<div class="deposits__payment-form-grid">'+forms.providers.filter(function(p){return p.id!=='bonuses'&&p.id!=='robokassa'&&p.id!=='mandarin'&&p.id!=='cashera';}).map(function(p){if(p.id==='prodamus')return onlineProvidersHtml(forms);if(p.id==='runex')return runexProviderHtml(p);if(p.id==='clubs')return '<div class="deposits__payment-provider"><button type="button" class="deposits__payment-form" data-dep="payment-form" data-provider="clubs"><strong>Клубам</strong><span>Приход '+money(p.total)+'</span></button></div>';var html='<div class="deposits__payment-provider'+(p.manualEntry?' deposits__payment-provider--grouped':'')+(p.id==='prodamus'?' deposits__payment-provider--prodamus':'')+'"><button type="button" class="deposits__payment-form'+(p.id==='transfer'?' deposits__payment-form--transfer':'')+'" data-dep="payment-form" data-provider="'+esc(p.id)+'"><strong>'+esc(p.name)+'</strong>'+'<span>'+(p.id==='transfer'?'<span>Приход</span><span>'+money(p.total)+'</span><span>Мы отправили</span><span>'+money(p.outgoing)+'</span>':p.manual?'Приход '+money(p.total)+'<br>Мы отправили '+money(p.outgoing):p.total===null?'Нет данных':money(p.total))+'</span></button>'+(p.manualEntry&&p.id!=='prodamus'?'<button type="button" class="deposits__provider-income" data-dep="channel-new" data-channel="'+esc(p.id)+'" data-direction="income">+ Приход</button>':'')+'</div>';if(p.id==='transfer'){var bonus=forms.providers.find(function(row){return row.id==='bonuses';});return '<div class="deposits__payment-provider--pair">'+html+'<div class="deposits__payment-provider"><button type="button" class="deposits__payment-form" data-dep="payment-form" data-provider="bonuses"><strong>Бонусы</strong><span>'+(bonus&&bonus.outgoing?'Итого ':'Начислено ')+money(bonus&&bonus.total||0)+'</span></button></div></div>';}return html;}).join('')+'</div>'+paymentFormsTotalsHtml(forms)+'</section>';}
  function canManageTips(id){return !!(data.permissions&&data.permissions.canDelete)||String(id).replace(/^tg_/,'')===String(data.currentActor).replace(/^tg_/,'');}
  function tipManagerMatches(id){return paymentManager==='all'||String(id).replace(/^tg_/,'')===paymentManager;}
  function openTips(){
    var received=(data.tips||[]).filter(function(r){return tipManagerMatches(r.createdBy);}),cashed=(data.tipCashouts||[]).filter(function(r){return tipManagerMatches(r.managerId);}),accounts=(data.tipAccounts||[]).filter(function(r){return tipManagerMatches(r.managerId);});
    var rows=received.map(function(r){return Object.assign({},r,{tipKind:'received'});}).concat(cashed.map(function(r){return Object.assign({},r,{tipKind:'cashed'});})).sort(function(a,b){return b.createdAt-a.createdAt;});
    function total(list){return money(list.filter(function(r){return !r.voidedAt;}).reduce(function(n,r){return n+r.amount;},0));}
    showPopup('Чаевые','<div class="deposits__payment-options"><button type="button" class="deposits__confirm" data-dep="tip-new">Получены чаевые</button><button type="button" class="deposits__secondary" data-dep="tip-cashout-new">Обналичены чаевые</button></div><p class="deposits__hint">За выбранный период: получены (выводы игроков) '+total(received)+' · обналичены (депозиты игроков) '+total(cashed)+'</p><h4>Остаток чаевых за всё время</h4>'+accounts.map(function(r){return '<article class="deposits__prize-row"><strong>'+esc(r.managerName)+' · '+esc(r.room)+' · '+money(r.balance)+'</strong><small>Получено '+money(r.received)+' · Обналичено '+money(r.cashedOut)+'</small></article>';}).join('')+'<label>Найти чаевые<input type="search" data-tip-search placeholder="ID, имя или ник" autocomplete="off"></label><p data-tip-empty class="deposits__hint" hidden>Совпадений нет.</p>'+rows.map(function(r){var cashed=r.tipKind==='cashed',linked=data.entries.find(function(e){return e.id===r.entryId;});return '<article class="deposits__prize-row" data-tip-search-text="'+esc([r.playerName,r.room,r.playerId].concat((data.playerDirectory||[]).filter(function(p){return p.room===r.room&&p.playerId===r.playerId;}).map(function(p){return [p.nick,p.name].concat(p.aliases||[]).join(' ');})).filter(Boolean).join(' '))+'"><strong>'+esc(r.playerName||'ID '+r.playerId)+' · '+money(r.amount)+(r.voidedAt?' · Отменено':'')+'</strong><small>'+esc(r.room+' · ID '+r.playerId+' · '+(r.managerName||r.createdByName))+' · '+esc(date(r.createdAt))+'</small><p>'+(cashed?'Обналичены чаевые · '+esc(r.tipRoom)+' → депозит '+esc(r.room):'Получены чаевые · вывод игрока')+(linked?' · Игроку '+money(linked.total)+' · Всего снято '+money(linked.total+(linked.tipAmount||0)):'')+'</p><p>'+esc(r.note)+'</p>'+(!r.voidedAt&&canManageTips(r.managerId||r.createdBy)?'<button type="button" class="deposits__secondary" data-dep="'+(cashed?'tip-cashout-void':'tip-void')+'" data-operation="'+esc(r.id)+'">Отменить запись</button>':'')+'</article>';}).join(''));
  }
  function filterTipRows(input){var words=input.value.trim().split(/\s+/).map(playerSearchKey).filter(Boolean),popup=input.closest('dialog')||editorPopup,count=0;popup.querySelectorAll('[data-tip-search-text]').forEach(function(row){var text=playerSearchKey(row.dataset.tipSearchText),matches=words.every(function(word){return text.includes(word);});row.hidden=!matches;if(matches)count++;});popup.querySelector('[data-tip-empty]').hidden=count>0;}
  function newTip(cashout){var accounts=(data.tipAccounts||[]).filter(function(r){return r.balance>0&&canManageTips(r.managerId);});showPopup(cashout?'Обналичены чаевые':'Получены чаевые','<form data-form="'+(cashout?'tip-cashout':'tip')+'">'+(cashout?'<label>Чьи чаевые обналичиваем<select name="tipAccount" required><option value="">Выберите менеджера и рум</option>'+accounts.map(function(r){return '<option value="'+esc(r.managerId+'|'+r.room)+'">'+esc(r.managerName+' · '+r.room)+' · Остаток '+money(r.balance)+'</option>';}).join('')+'</select></label>':'')+playerPickerHtml({label:cashout?'Игрок, который депает':'Игрок, который дал чаевые',hideSave:true})+field('Имя / ник · необязательно','playerName','','maxlength="180"')+'<label>'+(cashout?'Рум депозита':'Рум чаевых')+'<select name="room">'+['P21','X','Supr','PP'].map(function(r){return '<option>'+r+'</option>';}).join('')+'</select></label>'+field('ID игрока','playerId','','required maxlength="64"')+field(cashout?'Сумма депозита, ₽':'Получены чаевые, ₽','amount','','required inputmode="decimal"')+(cashout?'':'<label>Снятие фишек<select name="entryId"><option value="">Отдельно</option>'+data.entries.filter(function(e){return !e.archived;}).map(function(e){return '<option value="'+esc(e.id)+'">Вместе с выводом · '+esc(e.room+' / '+e.playerId+' · '+e.recipient)+' · '+money(e.total)+'</option>';}).join('')+'</select></label>')+'<p class="deposits__hint">'+(cashout?'Подтверждайте после получения денег менеджером и передачи фишек игроку. Это депозит игрока. Остаток чаевых уменьшится; деньги в кассу клуба не поступают.':'Это вывод фишек игрока в пользу менеджера. Остаток чаевых увеличится. Если чаевые вместе с выводом, сумма вывода указывается без чаевых.')+'</p>'+field('Комментарий','note','','maxlength="300"')+'<button type="submit" class="deposits__primary deposits__wide">'+(cashout?'Подтвердить обналичивание':'Сохранить чаевые')+'</button></form>');}
  function rafflePrizeRows(rows,readOnly,offset){return rows.map(function(r,i){var noSeat=readOnly||r.seatStatus==='not_seated',editable=!readOnly&&r.editable!==false,status=readOnly?'Не сел · возврат '+money(r.amount):r.seatStatus==='not_seated'?'Не сел':r.seatStatus===''?'Посадка не отмечена':'Сел',prize=readOnly?money(r.issueAmount):r.prize||'Приз';return '<article data-prize-search-text="'+esc([r.name,r.playerId,r.title,r.prize].filter(Boolean).join(' '))+'" class="deposits__prize-row deposits__prize-row--compact '+(noSeat?'deposits__prize-row--not-seated':'deposits__prize-row--seated')+'"><div class="deposits__prize-line"><strong title="'+esc(r.name||r.playerId)+'">'+(i+1+(offset||0))+'. '+esc(r.name||r.playerId)+'</strong>'+(editable?'<button type="button" class="deposits__secondary" data-dep="raffle-prize-edit" data-prize-key="'+esc(r.key)+'" aria-label="'+(r.outcome?'Изменить':'Указать')+' выигрыш '+esc(r.name)+'">'+(r.outcome?money(r.amount):'Указать')+'</button>':'')+'</div><small title="'+esc(r.title+' · '+prize)+'">'+(r.playerId?'ID '+esc(r.playerId)+' · ':'')+esc(prize)+' · '+esc(status)+(readOnly?'':r.outcome?' · Возврат '+money(r.amount):'')+'</small></article>';}).join('')||'<p class="deposits__hint">За выбранный период записей нет.</p>';}

  function filterRafflePrizeRows(){
    if(!editorPopup)return;
    var terms=rafflePrizeQuery.toLocaleLowerCase('ru-RU').replace(/ё/g,'е').trim().split(/\s+/).filter(Boolean),visible=0;
    editorPopup.querySelectorAll('[data-prize-search-text]').forEach(function(row){var text=row.dataset.prizeSearchText.toLocaleLowerCase('ru-RU').replace(/ё/g,'е');row.hidden=!terms.every(function(term){return text.indexOf(term)!==-1;});if(!row.hidden)visible++;});
    var empty=editorPopup.querySelector('[data-prize-search-empty]');if(empty)empty.hidden=!terms.length||visible>0;
  }
  function renderRafflePrizes(){if(rafflePrizeTab==='spins'){renderSpinReturns();return;}var s=rafflePrizes||{rows:[],operations:[]};showPopup('Розыгрыши (отдельно)','<button type="button" class="deposits__secondary" data-dep="raffle-prizes">Обновить</button><p class="deposits__hint">Выбранный период отчёта · 06:00–06:00 МСК. Отметки сохраняются в исходных розыгрышах.</p><nav class="deposits__prize-tabs">'+[['ticket','Билетеры'],['cash','Кеш · 1 000 ₽'],['cash_5_10','Кеш 5/10 · дневной'],['spins','Крутки']].map(function(tab){return '<button type="button" class="deposits__secondary" data-dep="raffle-prize-tab" data-tab="'+tab[0]+'" aria-pressed="'+(rafflePrizeTab===tab[0])+'">'+tab[1]+'</button>';}).join('')+'</nav><input type="search" class="deposits__prize-search" data-raffle-prize-search aria-label="Поиск по имени, нику или ID" placeholder="Имя, ник или ID игрока" value="'+esc(rafflePrizeQuery)+'" autocomplete="off"><p class="deposits__hint" data-prize-search-empty hidden>Ничего не найдено.</p><section data-prize-active>'+rafflePrizeRows(s.rows.filter(function(r){return r.kind===rafflePrizeTab;}),false)+'</section><h4>Выдача / возврат · не сели</h4><section data-prize-operations>'+rafflePrizeRows((s.operations||[]).filter(function(r){return r.kind===rafflePrizeTab;}),true,s.rows.filter(function(r){return r.kind===rafflePrizeTab;}).length)+'</section>');filterRafflePrizeRows();}
  async function openRafflePrizes(){
    rafflePrizeQuery='';if(rafflePrizeTab==='spins'){await openSpinReturns();return;}
    showPopup('Розыгрыши (отдельно)','<p class="deposits__hint">Загрузка…</p>');var version=popupVersion,stamp=generation;
    try{var result=await api({action:'raffle-prizes'});if(!popupRequestCurrent(version,stamp))return;rafflePrizes=result;renderRafflePrizes();}
    catch(e){if(popupRequestCurrent(version,stamp))showPopup('Розыгрыши (отдельно)','<p class="deposits__hint">'+esc(e.message)+'</p><button type="button" class="deposits__secondary" data-dep="raffle-prizes">Повторить загрузку</button>');}
  }
  function renderSpinReturns(){
    var s=spinReturns||{rows:[],returns:[]},fmt=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
    var rows=s.rows.filter(function(r){return paymentManager==='all'||String(r.issueManager).replace(/^tg_/,'')===paymentManager||String(r.createdBy).replace(/^tg_/,'')===paymentManager;});
    var returned=(s.returns||[]).filter(function(r){return paymentManager==='all'||String(r.createdBy).replace(/^tg_/,'')===paymentManager;}).reduce(function(sum,r){return sum+r.amount;},0);
    var html='<button type="button" class="deposits__secondary" data-dep="spin-returns">Обновить</button><p class="deposits__hint">Выбранный период · 06:00–06:00 МСК. '+(s.period&&s.period.start!==null?esc(fmt.format(s.period.start)+' — '+fmt.format(s.period.end)):'Все даты')+'</p><nav class="deposits__prize-tabs">';
    html+=[['ticket','Билетеры'],['cash','Кеш · 1 000 ₽'],['cash_5_10','Кеш 5/10 · дневной'],['spins','Крутки']].map(function(tab){return '<button type="button" class="deposits__secondary" data-dep="raffle-prize-tab" data-tab="'+tab[0]+'" aria-pressed="'+(tab[0]==='spins')+'">'+tab[1]+'</button>';}).join('');
    html+='</nav><p class="deposits__intro">Возвраты за период: <strong>'+money(returned)+'</strong></p><p class="deposits__hint">Выдачи бонусов для круток и их возвраты. Укажите сумму, которую игрок уже вернул в кассу. Изменение заменяет предыдущую отметку.</p><input type="search" class="deposits__prize-search" data-raffle-prize-search aria-label="Поиск по имени, нику или ID" placeholder="Имя, ник или ID игрока" value="'+esc(rafflePrizeQuery)+'"><p data-prize-search-empty class="deposits__hint" hidden>Ничего не найдено.</p><section>';
    html+=rows.map(function(r){return '<article class="deposits__prize-row deposits__prize-row--compact" data-prize-search-text="'+esc([r.name,r.playerId,r.title].join(' '))+'"><div class="deposits__prize-line"><strong>'+esc(r.name||r.playerId)+'</strong><button type="button" class="deposits__secondary" data-dep="spin-return-edit" data-spin-key="'+esc(r.key)+'">'+(r.outcome?'Изменить возврат':'Указать возврат')+'</button></div><small>'+esc(r.playerId?'ID '+r.playerId+' · ':'')+esc(r.title)+' · Выдано '+money(r.issuedAmount)+' · '+esc(fmt.format(new Date(r.issuedAt)))+'</small><small>'+(r.outcome?'Возврат '+money(r.amount)+(r.returnedAt?' · '+esc(fmt.format(new Date(r.returnedAt))):''):'Возврат не отмечен')+'</small></article>';}).join('');
    html+=(rows.length?'':'<p class="deposits__hint">За выбранный период записей нет.</p>')+'</section>';showPopup('Розыгрыши (отдельно)',html);filterRafflePrizeRows();
  }
  async function openSpinReturns(){
    showPopup('Крутки','<p class="deposits__hint">Загрузка…</p>');var version=popupVersion,stamp=generation;
    try{var result=await api({action:'spin-returns'});if(!popupRequestCurrent(version,stamp))return;spinReturns=result;renderSpinReturns();}
    catch(e){if(popupRequestCurrent(version,stamp))showPopup('Крутки','<p class="deposits__hint">'+esc(e.name==='AbortError'?'Загрузка заняла слишком много времени. Повторите попытку.':e.message)+'</p><button type="button" class="deposits__secondary" data-dep="spin-returns">Повторить</button>');}
  }
  function editSpinReturn(key){var r=spinReturns&&spinReturns.rows.find(function(r){return r.key===key;});if(!r)return;showPopup('Возврат за крутку','<form data-form="spin-return" data-spin-key="'+esc(key)+'"><p>'+esc(r.name)+' · '+esc(r.playerId?'ID '+r.playerId:'')+'</p><p>'+esc(r.title)+' · Выдано '+money(r.issuedAmount)+'</p>'+field('Уже вернул в кассу, ₽','amount',r.outcome?String(r.amount/100):'','required inputmode="decimal" placeholder="0"')+'<p class="deposits__hint">0 — возврата нет. Сумма заменит предыдущую отметку и попадёт в возвраты отчёта. Это не новый депозит.</p><button type="submit" class="deposits__primary deposits__wide">Сохранить возврат</button><button type="button" class="deposits__text-button" data-dep="spin-returns">Назад к круткам</button></form>');}
  async function saveSpinReturn(form,values){
    var r=spinReturns&&spinReturns.rows.find(function(r){return r.key===form.dataset.spinKey;}),raw=String(values.amount||'').replace(/\s/g,'').replace(',','.'),amount=Number(raw)===0&&raw!==''?0:parser.money(raw);
    if(!r||!Number.isSafeInteger(amount)||amount<0||amount>10000000000||raw===''){tell('Укажите корректную сумму возврата.',true);return;}
    var saved=false;
    setBusy(true);try{await api({action:'spin-return',operationId:r.key,amount:amount,reviewVersion:r.reviewVersion});saved=true;data=await api({action:'list'});render();await openSpinReturns();tell('Возврат за крутку сохранён.');}catch(e){if(saved)closeEditor();tell(saved?'Возврат записан. Не удалось обновить отчёт. Откройте раздел заново.':e.status&&e.status<500?e.message:'Ответ не получен. Проверьте возврат в разделе круток перед повтором.',true);}finally{setBusy(false);}
  }
  function editRafflePrize(key){var r=rafflePrizes&&rafflePrizes.rows.find(function(r){return r.key===key;});if(!r||r.editable===false)return;showPopup('Выигрыш · '+r.name,'<form data-form="raffle-prize-return" data-prize-key="'+esc(key)+'"><p>'+esc(r.title)+' · '+esc(r.playerId)+'</p>'+field('Сколько выиграл / вернул в кассу, ₽','amount',inputMoney(r.amount),'required inputmode="numeric"')+'<p class="deposits__hint">0 — ничего не забрал. После подтверждения сумма попадёт в возвраты. Отметка в розыгрыше обновится, вторая операция не создаётся.</p><button type="submit" class="deposits__primary deposits__wide">Подтвердить возврат</button></form>');}
  async function saveRafflePrize(form,values){var r=rafflePrizes&&rafflePrizes.rows.find(function(r){return r.key===form.dataset.prizeKey;}),amount=Number(String(values.amount).replace(/\s+/g,'').replace(',','.'));if(!String(values.amount??'').trim()||!r||!Number.isSafeInteger(amount)||amount<0||amount>100000000){tell('Укажите целую сумму от 0 до 100 000 000 ₽.',true);return;}setBusy(true);var controller=new AbortController(),timeout=setTimeout(function(){controller.abort();},15000);var saved=false;try{var payload={action:'setWinnerFollowup',raffleId:r.raffleId,winnerUserId:r.winnerUserId,winnerSlotId:r.winnerSlotId,kind:'outcome',value:amount?'plus':'minus',amount:amount,fromDeposits:true};if(typeof pokerGuestOrAuthedPostBody==='function')payload=pokerGuestOrAuthedPostBody(payload);var response=await fetch((typeof getApiBase==='function'?getApiBase():'')+'/api/raffles',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal}),result=await response.json();if(!response.ok||!result.ok)throw Object.assign(Error(result.error||'Не удалось сохранить'),{status:response.status});saved=true;data=await api({action:'list'});render();rafflePrizes=await api({action:'raffle-prizes'});renderRafflePrizes();tell('Возврат сохранён в розыгрыше и учтён в отчёте.');}catch(e){if(saved)closeEditor();tell(saved?'Возврат записан. Обновите отчёт без повторной записи.':e.status&&e.status<500?e.message:'Ответ не получен. Проверьте результат розыгрыша перед повтором.',true);}finally{clearTimeout(timeout);setBusy(false);}}
  function openPaymentForm(id){var forms=filteredPaymentForms(),provider=forms&&forms.providers.find(function(p){return p.id===id;});if(!provider)return;if(id==='prodamus'||id==='robokassa'||id==='mandarin'||id==='cashera'||id==='runex'){channelEditor(id,'income');return;}if(id==='bonuses'){openBonuses();return;}if(id==='clubs'){channelEditor(id,'income');return;}if(id==='transfer'){transferEditor();return;}if(provider.manual){openChannel(id);return;}showPopup(provider.name,'<p class="deposits__intro">Выберите сумму, чтобы скопировать платёжную ссылку.</p><div class="deposits__payment-options">'+provider.options.map(function(option,n){return '<button type="button" class="deposits__primary" data-dep="copy-payment-link" data-provider="'+esc(provider.id)+'" data-option="'+n+'">'+money(option.amount)+' '+icon('copy')+'</button>';}).join('')+'</div><h4>Операции за выбранный период</h4>'+channelHistoryHtml(id));}
  function openBonuses(){var forms=filteredPaymentForms(),bonus=(forms.providers||[]).find(function(p){return p.id==='bonuses';}),net=bonus&&bonus.total||0,debits=bonus&&bonus.outgoing||0;showPopup('Бонусы','<p class="deposits__hint">Начисления и списания бонусов. Денежные депозиты и выводы не увеличиваются.</p><div class="deposits__channel-totals"><span>Начислено за период <b>'+money(net+debits)+'</b></span><span>Списано <b>'+money(debits)+'</b></span><span>Итого <b>'+money(net)+'</b></span></div><div class="deposits__payment-options"><button type="button" class="deposits__primary" data-dep="bonus-new" data-direction="income">+ Начисление</button><button type="button" class="deposits__secondary" data-dep="bonus-new" data-direction="outgoing">− Списание</button></div><h4>История операций</h4>'+channelHistoryHtml('bonuses'));}
  function bonusEditor(direction){var debit=direction==='outgoing';showPopup(debit?'Списание бонусов':'Учесть начисленные бонусы','<form data-form="channel-operation" data-channel="bonuses" data-direction="'+(debit?'outgoing':'income')+'">'+field('Сумма бонусов, ₽','amount','','required inputmode="decimal"')+roomFields({room:''},'room','Рум игрока')+field('ID игрока','playerId','','required maxlength="64" pattern="[a-zA-Z0-9_-]{1,64}"')+field('Комментарий · необязательно','note','','maxlength="300" placeholder="'+(debit?'На розыгрыш за свой счёт':'')+'"')+'<p class="deposits__hint">'+(debit?'Учёт суммы, списанной у игрока на розыгрыш за его счёт. Уменьшает итог бонусов, без денежного депозита или вывода.':'Запись для отчёта о начисленных бонусах.')+'</p><button type="submit" class="deposits__primary deposits__wide">'+(debit?'Записать списание':'Записать начисление')+'</button></form>');}
  function transferEditor(){showPopup('Перевод','<form data-form="transfer"><label>Кому перевод<select name="transferRecipient"><option value="auto">По указанным ID · себе или другому</option><option value="self">Себе · свои аккаунты</option><option value="other">Другому игроку</option></select></label>'+playerPickerHtml({label:'Игрок',name:'playerName',side:'from',hideSave:true})+'<div class="deposits__transfer-route"><section><h4>Откуда</h4>'+roomFields({room:''},'fromRoom','Рум отправителя')+field('ID отправителя','fromPlayerId','','required maxlength="64" pattern="[a-zA-Z0-9_-]{1,64}"')+'<button type="button" class="deposits__text-button" data-dep="save-transfer-from-account">Сохранить ID</button>'+'</section><span class="deposits__transfer-arrow" aria-hidden="true">→</span><section><h4>Куда</h4><div data-transfer-recipient hidden><div>'+playerPickerHtml({label:'Игрок-получатель',name:'toPlayerName',side:'to'})+'</div></div>'+roomFields({room:''},'toRoom','Рум получателя')+field('ID игрока в этом руме','toPlayerId','','required maxlength="64" pattern="[a-zA-Z0-9_-]{1,64}"')+'<button type="button" class="deposits__text-button" data-dep="save-transfer-account">Сохранить ID</button>'+'</section></div>'+field('Сумма, ₽','amount','','required inputmode="decimal"')+field('Комментарий · необязательно','note','','maxlength="300"')+'<p class="deposits__hint">Можно переводить между своими аккаунтами или другому игроку. Если ID ещё не сохранён, укажите его и сохраните за выбранным игроком.</p><button type="submit" class="deposits__primary deposits__wide">Учесть перевод</button><button type="button" class="deposits__text-button" data-dep="transfer-history">Журнал переводов</button></form>');}
  function syncTransferAccounts(form){
    if(!form||form.dataset.form!=='transfer')return;
    var picker=form.querySelector('[data-player-picker]');
    var from=form.querySelector('[name="fromRoom"]:checked'),mode=form.querySelector('[name="transferRecipient"]').value,other=mode!=='self';
    form.querySelectorAll('[name="toRoom"]').forEach(function(r){var excluded=!!from&&r.value===from.value&&!other&&from.value!=='X';r.disabled=excluded;r.closest('label').hidden=excluded;if(excluded)r.checked=false;});
    var recipient=form.querySelector('[data-transfer-recipient]');recipient.hidden=mode!=='other';recipient.querySelectorAll('input').forEach(function(i){i.disabled=mode!=='other';});form.querySelector('[data-dep="save-transfer-account"]').hidden=mode==='other';
    ['from','to'].forEach(function(side){
      var room=form.querySelector('[name="'+side+'Room"]:checked'),input=form.querySelector('[name="'+side+'PlayerId"]'),sidePicker=side==='to'&&mode==='other'?recipient.querySelector('[data-player-picker]'):picker;
      var sideKey=sidePicker.dataset.profileKey||'',context=(room?room.value:'')+'|'+sideKey+'|'+(side==='to'?mode:''),found=room&&(data.playerDirectory||[]).filter(function(p){return p.profileKey===sideKey&&p.room===room.value;});
      if(input.dataset.accountContext!==context){input.value=found&&found.length===1?found[0].playerId:'';input.dataset.accountContext=context;}
    });
  }
  function channelInfo(id){var forms=filteredPaymentForms();return forms&&forms.providers.find(function(p){return p.id===id&&(p.manual||p.manualEntry);});}
  function transferHistoryRowHtml(row,rows){
    var pair=rows.filter(function(r){return r.transferId===row.transferId;}),from=pair.find(function(r){return r.direction==='outgoing';}),to=pair.find(function(r){return r.direction==='income';}),voided=pair.some(function(r){return !!r.voidedAt;});
    function account(r){if(!r)return 'Аккаунт не найден';var room=depositRooms.find(function(item){return item[0]===r.room;});return esc(room?room[1]:r.room)+' · ID '+esc(r.playerId);}
    var operation=from||to||row;
    return '<article class="deposits__channel-row'+(voided?' is-void':'')+'"><strong>Перевод '+money(operation.amount)+'</strong><p>'+(operation.playerName?esc(operation.playerName)+' · ':'')+account(from)+' → '+account(to)+'</p><small>'+date(operation.createdAt)+' · '+esc(entryAuthor(operation))+(voided?' · отменено':'')+'</small>'+(operation.note?'<p>'+esc(operation.note)+'</p>':'')+(!voided?'<button type="button" class="deposits__text-button" data-dep="channel-void" data-operation="'+esc(operation.id)+'">Отменить перевод</button>':'')+'</article>';
  }
  function matchesPaymentPeriod(row){var period=data.paymentForms&&data.paymentForms.period||data.statistics&&data.statistics.period;return !!period&&(period.start===null||(row.createdAt>=period.start&&row.createdAt<period.end));}
  function canEditChannel(row){
    if(!row||row.voidedAt||row.transferId)return false;
    if(data.permissions&&data.permissions.canDelete)return true;
    var actor=String(data.currentActor||'').replace(/^tg_/,'');
    return !!actor&&actor===String(row.createdBy||'').replace(/^tg_/,'');
  }
  function channelHistoryHtml(id){var rows=(data.channelOperations||[]).filter(function(r){return r.channelId===id&&matchesPaymentManager(r)&&matchesPaymentPeriod(r);}).slice().reverse(),seen=new Set();return '<div class="deposits__channel-history">'+(rows.map(function(r){if(r.transferId){if(seen.has(r.transferId))return '';seen.add(r.transferId);return transferHistoryRowHtml(r,rows);}var room=depositRooms.find(function(item){return item[0]===r.room;});return '<article class="deposits__channel-row'+(r.voidedAt?' is-void':'')+'"><strong>'+(r.channelId==='bonuses'?(r.direction==='outgoing'?'Списание бонусов −':'Бонусы +'):r.direction==='income'?'Приход +':'Мы отправили −')+money(r.amount)+'</strong><p>'+(r.clubId?esc(r.clubName)+' · '+esc(r.clubId)+'<br>':'')+(r.playerName?esc(r.playerName)+' · ':'')+(r.allocations?esc(depositorLabel(r)):esc(room?room[1]:r.room)+' · ID '+esc(r.playerId))+'</p><small>'+date(r.createdAt)+' · '+esc(entryAuthor(r))+(r.voidedAt?' · отменено':'')+'</small>'+(r.channelId==='other'&&counterpartyLabel(r.counterparty)?'<p>Куда отправляем: '+esc(counterpartyLabel(r.counterparty))+'</p>':'')+(r.note?'<p class="deposits__channel-note">'+esc(r.note)+'</p>':'')+channelEditsHtml(r)+(!r.transferId?'<button type="button" class="deposits__text-button" data-dep="channel-repeat" data-operation="'+esc(r.id)+'">Повторить</button>':'')+(canEditChannel(r)?'<button type="button" class="deposits__text-button" data-dep="channel-edit" data-operation="'+esc(r.id)+'">Изменить</button>':'')+(!r.voidedAt?'<button type="button" class="deposits__text-button" data-dep="channel-void" data-operation="'+esc(r.id)+'">Отменить операцию</button>':'')+'</article>';}).join('')||'<p class="deposits__hint">За выбранный период операций нет.</p>')+'</div>';}
  function openChannel(id){if(id==='bonuses'){openBonuses();return;}var channel=channelInfo(id);if(!channel)return;var rows=(data.channelOperations||[]).filter(function(r){return r.channelId===id;}).slice().reverse();showPopup(channel.name,'<p class="deposits__hint">Итоги за выбранный период · 06:00–06:00 МСК · ручной учёт фактических операций</p><div class="deposits__channel-totals"><span>Приход <b>'+money(channel.total||0)+'</b></span><span>Мы отправили <b>'+money(channel.outgoing)+'</b></span></div><div class="deposits__payment-options"><button type="button" class="deposits__confirm" data-dep="channel-new" data-channel="'+esc(id)+'" data-direction="income">+ Приход</button>'+(!channel.manualEntry&&id!=='clubs'?'<button type="button" class="deposits__cancel" data-dep="channel-new" data-channel="'+esc(id)+'" data-direction="outgoing">− Мы отправили</button>':'')+'</div><h4>Журнал операций</h4>'+channelHistoryHtml(id));}
  function channelEditsHtml(row){return (row.edits||[]).length?'<details><summary>История изменений · '+row.edits.length+'</summary>'+row.edits.map(function(e){var old=e.before;return '<p>'+date(e.at)+' · '+esc(e.byName)+'<br>До изменения: '+money(old.amount)+' · '+esc(old.allocations?depositorLabel(old):old.room+' · ID '+old.playerId)+(old.note?' · '+esc(old.note):'')+'</p>';}).join('')+'</details>':'';}
  function editChannel(row){
    var parts=row.allocations||[{depositorRoom:row.room,depositorId:row.playerId,amount:row.amount}];
    showPopup('Изменить операцию','<form data-form="edit-channel-operation" data-direction="'+esc(row.direction)+'" data-operation="'+esc(row.id)+'" data-channel="'+esc(row.channelId)+'" data-version="'+(row.edits||[]).length+'">'+field('Сумма, ₽','amount',String(row.amount/100),'required inputmode="decimal"')+'<div data-allocations>'+parts.map(function(part,n){return allocationRow(n,{channel:true,depositorRoom:part.depositorRoom,depositorId:part.depositorId});}).join('')+'</div>'+allFriendsField(row.channelId,isAllFriendsOperation(row)?'allfriends':row.counterparty||'other')+channelNoteField(row.channelId,row.direction,row.note)+'<p class="deposits__hint">Отчёт пересчитается. Прежние значения сохранятся в истории.</p><button type="submit" class="deposits__primary deposits__wide">Сохранить изменения</button></form>');
    if(parts.length>1)editor.querySelectorAll('[data-allocation]').forEach(function(el,n){el.querySelector('[data-split-amount]').hidden=false;var input=el.querySelector('[name^="allocationAmount"]');input.disabled=false;input.value=String(parts[n].amount/100);});
  }
  async function fillClubSelector(select){
    try{
      const result=await api({action:'connected-clubs'});
      select.replaceChildren(new Option(result.clubs.length?'Выберите клуб':'Нет подключённых клубов',''));
      for(const club of result.clubs)select.add(new Option(club.name+' · '+club.id,club.id));
      if(select.dataset.preferred)select.value=select.dataset.preferred;
    }catch(e){select.replaceChildren(new Option('Не удалось загрузить клубы',''));handleError(e);}
  }
  function requiresChannelNote(id,direction){
    return id==='other' && direction==='income' && !(data.permissions && data.permissions.canDelete);
  }
  function channelNoteField(id,direction,note){
    var required=requiresChannelNote(id,direction);
    return field(required?'Комментарий · обязательно':'Комментарий · необязательно','note',note||'','maxlength="300"'+(required?' required':''));
  }
  function channelEditor(id,direction,payment){
    var channel=channelInfo(id);if(!channel)return;
    showPopup((direction==='income'?'Приход · ':'Мы отправили · ')+channel.name,(['prodamus','robokassa','mandarin','cashera','runex','clubs'].includes(id)?'<button type="button" class="deposits__text-button" data-dep="'+esc(id)+'-history">Журнал операций</button>':'')+'<form data-form="channel-operation" data-channel="'+esc(id)+'" data-direction="'+esc(direction)+'"'+(payment?' data-provider-payment="'+esc(payment.id)+'"':'')+'>'+(id==='clubs'?'<label>Подключённый клуб<select required name="clubId"><option value="">Загружаем клубы…</option></select></label>':'')+field('Сумма, ₽','amount',payment?String((payment.displayAmount ?? payment.amount)/100):'','required inputmode="decimal"'+(payment?' readonly':''))+(direction==='income'?allocationEditor({channel:true}):roomFields({room:''},'room','Рум игрока')+field('ID игрока','playerId','','required maxlength="64" pattern="[a-zA-Z0-9_-]{1,64}"'))+allFriendsField(id,'other')+channelNoteField(id,direction,'')+'<p class="deposits__hint">Записывайте только фактически полученные или выплаченные деньги.</p><button type="submit" class="deposits__primary deposits__wide">Записать '+(direction==='income'?'приход':'отправку')+'</button></form>');if(id==='clubs'){fillClubSelector(editor.querySelector('[name=clubId]'));}var picker=editor.querySelector('[data-player-picker]');if(picker){picker.after(editor.querySelector('[name="amount"]').closest('label'));picker.querySelector('[data-player-query]').focus();}else editor.querySelector('[name="amount"]').focus();}
  function reportManagers(rows){var known=[['tg_2144406710','Аня'],['tg_1897001087','Вика']];return known.map(function(pair){var found=rows.find(function(m){return String(m.id).replace(/^tg_/,'')===pair[0].slice(3);});return Object.assign({id:pair[0],deposits:0,returned:0,reserved:0,outgoing:0,destinations:[]},found||{},{name:pair[1]});}).concat(rows.filter(function(m){return !known.some(function(pair){return String(m.id).replace(/^tg_/,'')===pair[0].slice(3);})&&(m.deposits||m.returned||m.reserved||m.tipsReceived);}));}
  function managerAmounts(managers,key,destination){return '<div class="deposits__manager-split">'+managers.map(function(m){var d=destination&&(m.destinations||[]).find(function(row){return row.id===destination;}),value=destination?(d?d.amount:null):m[key];return '<span data-manager="'+esc(m.id)+'"><span>'+esc(m.name)+'</span><b>'+(value===null?'—':money(value))+'</b></span>';}).join('')+'</div>';}
  function statisticsControls(){return '<div class="deposits__periods">'+[['today','Сегодня'],['week','Текущая неделя'],['previous-week','Прошлая неделя'],['custom','По датам']].map(function(item){return '<button type="button" data-dep="statistics-period" data-period="'+item[0]+'" aria-pressed="'+(statisticsPeriod.preset===item[0])+'">'+(item[0]==='custom'?icon('calendar'):'')+item[1]+'</button>';}).join('')+'</div>';}
  function roomStatisticsHtml(players){var rooms=depositRooms.map(function(room){return {id:room[0],title:room[1],deposits:0,withdrawals:0};});players.forEach(function(p){var room=rooms.find(function(r){return r.id===p.room;});if(!room){room={id:p.room,title:p.room||'Рум не указан',deposits:0,withdrawals:0};rooms.push(room);}room.deposits+=p.deposits;room.withdrawals+=p.withdrawals;});return '<section class="deposits__rooms-report"><h4>По румам</h4><table><thead><tr><th>Рум</th><th>Депозиты</th><th>Выводы</th></tr></thead><tbody>'+rooms.map(function(room){return '<tr><th scope="row">'+esc(room.title)+'</th><td>'+money(room.deposits)+'</td><td>'+money(room.withdrawals)+'</td></tr>';}).join('')+'</tbody></table></section>';}
  function playerStatisticsHtml(players){return '<details class="deposits__players-report"><summary><span>По игрокам</span></summary>'+roomStatisticsHtml(players)+'<p>Подтверждённые оплаты за выбранный период. Выводы — фактически оплаченные.</p>'+(players.length?'<div class="deposits__players-scroll"><table><thead><tr><th>Игрок / рум</th><th>Депозиты</th><th>Выводы</th></tr></thead><tbody class="deposits__players-total"><tr><th>Итого</th><td>'+money(players.reduce(function(s,p){return s+p.deposits;},0))+'</td><td>'+money(players.reduce(function(s,p){return s+p.withdrawals;},0))+'</td></tr></tbody><tbody>'+players.map(function(p){var room=depositRooms.find(function(r){return r[0]===p.room;});return '<tr><th scope="row">'+(p.nick?'<b>'+esc(p.nick)+'</b>':'')+'<span>'+esc(room?room[1]:p.room||'Рум не указан')+'</span><small>'+(p.playerId?'ID '+esc(p.playerId):'ID не указан')+'</small></th><td>'+money(p.deposits)+'</td><td>'+money(p.withdrawals)+'</td></tr>';}).join('')+'</tbody></table></div>':'<p>Операций за этот период нет.</p>')+'</details>';}
  function reportCopyText(stats){
    var period=stats.period||{},rows=stats.destinations||[];
    function amount(id){var row=rows.find(function(d){return d.id===id;});return row&&row.amount||0;}
    var separate=['withdrawals','payment-links','runex','exchip','clubs','r-crypto','other','transfer','manager-tips'];
    var providers=rows.filter(function(d){return separate.indexOf(d.id)<0&&d.amount!==null;});
    var lines=['Отчёт',period.from?period.from+' — '+period.to+' · 06:00–06:00 · Москва · включая архив':'За всё время · включая архив','','Вся детализация отчёта:','Депозит: '+money(stats.deposits),'На выводы: '+money(amount('withdrawals')),'В платёжки: '+money(providers.reduce(function(sum,d){return sum+d.amount;},0))];
    providers.forEach(function(d){lines.push('  - '+d.title+': '+money(d.amount));});
    if(stats.tipsCashedOut)lines.push('Обналичены чаевые (депозиты): '+money(stats.tipsCashedOut));
    lines.push('Рунекс: '+money(amount('runex')),'Эксчип бот: '+money(amount('exchip')),...(amount('clubs')?['Клубам: '+money(amount('clubs'))]:[]),'Роман Крипта: '+money(amount('r-crypto')),'Другое: '+money(amount('other')));
    (stats.otherCategories||[]).forEach(function(d){lines.push('  - '+d.title.replace(/\s+/g,' ')+': '+money(d.amount));});
    lines.push('Перевод: '+money(amount('transfer')),'','Выводы Эксчип: '+money(stats.exchipWithdrawals),...(stats.allfriendsPaid?['Вывели в Олфрендс: '+money(stats.allfriendsPaid)]:[]),...(stats.ownerPaid?['Выплачено владельцем: '+money(stats.ownerPaid)]:[]),...(stats.romaPpcPaid?['Рома PPC: '+money(stats.romaPpcPaid)]:[]),...(stats.sergeyMarinaPaid?['Сергей/Марина: '+money(stats.sergeyMarinaPaid)]:[]),'Вывод снятия с кассы: '+money(stats.cashWithdrawals),'Чаевые: '+money(stats.tips),'Всего снято с чаевыми: '+money((stats.cashWithdrawals||0)+(stats.tips||0)),'Возвраты в кассу: '+money(stats.returned),'Бонусы: '+money(stats.bonuses),'Заморожено: '+money((stats.managers||[]).reduce(function(sum,m){return sum+(m.reserved||0);},0)));
    if(stats.spinReturnsAvailable===false)lines.push('Возвраты круток не загружены — итог возвратов неполный.');
    if(stats.raffleReturnsAvailable===false)lines.push('Возвраты розыгрышей не загружены — итог возвратов неполный.');
    return lines.join('\n');
  }
  async function loadGameStatistics(container){try{await import('./app-admin-game-stats.js?v=20261105-current-week');if(container.isConnected)await window.PokerAdminGameStats.open(function(body){return api(body);},{container:container,showWelcomeStats:true});}catch(error){if(container.isConnected)container.textContent='Не удалось загрузить статистику игр.';}}
  function statisticsHtml(){
    var stats=data.statistics||{deposits:0,returned:0,destinations:[],managers:[]},managers=reportManagers(stats.managers||[]),period=stats.period||{},periodLabel=period.from?period.from+' — '+period.to+' · 06:00–06:00 · Москва':'За всё время';
    function destination(id){return (stats.destinations||[]).find(function(d){return d.id===id;})||{amount:null};}
    function row(label,value,split){return '<div class="deposits__report-row"><span>'+esc(label)+'</span><strong>'+(value===null?'—':money(value||0))+'</strong></div>'+(split||'');}
    function group(title,style,html){return '<section class="deposits__report-group deposits__report-group--'+style+'"><h4>'+esc(title)+'</h4>'+html+'</section>';}
    var runex=destination('runex').amount||0,exchip=destination('exchip').amount||0,exchipOut=stats.exchipWithdrawals||0;
    return '<section class="deposits__statistics deposits__crm-report" aria-label="Статистика депозитов">'+statisticsControls()+'<header class="deposits__report-head"><h3>Отчёт</h3><div><button type="button" data-dep="report-copy" aria-label="Скопировать отчёт">'+icon('copy')+'</button><button type="button" data-dep="refresh">Обновить</button></div></header><p>'+esc(periodLabel)+' · включая архив</p><div data-report-body>'+
      '<details class="deposits__report-all-details"><summary><span>Вся детализация отчёта</span></summary><div class="deposits__report-group"><details class="deposits__report-deposit"><summary><span>Депозит</span><strong>'+money(stats.deposits)+'</strong></summary><div class="deposits__report-managers">'+managers.map(function(m){return '<section data-manager="'+esc(m.id)+'"><h4>'+esc(m.name)+'</h4>'+row('Итого',m.deposits)+'</section>';}).join('')+'</div></details><details class="deposits__report-detail"><summary><span>Детализация депозитов</span><strong>'+money(stats.deposits)+'</strong></summary><dl>'+stats.destinations.map(function(d){return '<div class="deposits__stat-row"><dt>'+esc(d.title)+'</dt><dd>'+(d.amount===null?'Не подключено':money(d.amount))+'</dd>'+managerAmounts(managers,null,d.id)+'</div>';}).join('')+'</dl></details></div>'+
      '<details class="deposits__report-group deposits__report-group--calc"><summary><span>Рунекс и Эксчип</span><strong>Итого '+money(runex+exchip-exchipOut)+'</strong></summary>'+row('Итого Рунекс',runex)+row('Приход Эксчип',exchip)+row('Выводы Эксчип',exchipOut)+row('Итого Эксчип',exchip-exchipOut)+'</details>'+
      group('Платёжки','payments',row('Продамус',destination('prodamus').amount,managerAmounts(managers,null,'prodamus'))+row('Робокасса',destination('robokassa').amount,managerAmounts(managers,null,'robokassa'))+row('Мандарин',destination('mandarin').amount,managerAmounts(managers,null,'mandarin'))+row('Кэшера',destination('cashera').amount,managerAmounts(managers,null,'cashera'))+row('В платёжки',destination('payment-links').amount))+
      group('Другие поступления','other',(stats.tipsCashedOut?row('Обналичены чаевые (депозиты)',stats.tipsCashedOut):'')+row('Роман Крипта',destination('r-crypto').amount)+row('Другое',destination('other').amount)+row('Ол френдс',destination('all-friends').amount))+
      group('Выводы','withdrawals',row('Вывод снятия с кассы',stats.cashWithdrawals)+row('Чаевые',stats.tips)+row('Всего снято с чаевыми',(stats.cashWithdrawals||0)+(stats.tips||0))+row('Выводы Эксчип',exchipOut))+
      group('Бонусы','bonuses',row(stats.bonusDebits?'Бонусы · итого':'Начислено бонусов',stats.bonuses)+(stats.bonusDebits?row('Начислено',stats.bonuses+stats.bonusDebits)+row('Списано на розыгрыши',stats.bonusDebits):''))+
      (stats.allfriendsPaid?'<p class="deposits__hint">Вывели в Олфрендс: '+money(stats.allfriendsPaid)+'</p>':'')+(stats.ownerPaid?'<p class="deposits__hint">Выплачено владельцем: '+money(stats.ownerPaid)+'</p>':'')+(['romaPpc','sergeyMarina'].map(function(key){return stats[key+'Paid']?'<p class="deposits__hint">'+esc(counterpartyLabel(key))+': '+money(stats[key+'Paid'])+'</p>':'';}).join(''))+group('Возвраты и резерв','returns',row('Возвраты в кассу',(data.raffleReturnsAvailable===false||stats.spinReturnsAvailable===false)?null:stats.returned,managerAmounts(managers,'returned'))+(data.raffleReturnsAvailable===false?'<p class="deposits__hint">Возвраты розыгрышей не загрузились. Обновите отчёт: общий итог пока неполный.</p>':stats.raffleReturned?row('В том числе из розыгрышей',stats.raffleReturned):'')+(stats.spinReturned?row('В том числе за крутки',stats.spinReturned):'')+(stats.spinReturnsAvailable===false?'<p class="deposits__hint">Возвраты круток не загрузились. Итог возвратов неполный.</p>':'')+row('Заморожено',managers.reduce(function(sum,m){return sum+m.reserved;},0),managerAmounts(managers,'reserved')))+'</details>'+playerStatisticsHtml(stats.players||[])+'</div></section>';
  }

  function returnsHtml(e){return (e.returns||[]).length?'<details class="deposits__history deposits__returns"><summary>Возвраты · '+money(e.returned)+'</summary>'+e.returns.slice().reverse().map(function(r){return '<div class="deposits__transaction '+(r.voidedAt?'is-void':'')+'"><div><strong>'+money(r.amount)+'</strong><small>'+date(r.createdAt)+' · '+esc(r.createdByName||'Администратор')+(r.voidedAt?' · отменён':'')+'</small>'+(r.note?'<p>'+esc(r.note)+'</p>':'')+'</div>'+(!r.voidedAt?'<button type="button" data-dep="void-return" data-return="'+esc(r.id)+'">Отменить возврат</button>':'')+'</div>';}).join('')+'</details>':'';}
  function isCryptoWithdrawal(entry){return !!String(entry.wallet||'').trim()||/^(USDT|USDC|BTC|ETH)$/i.test(String(entry.bank||'').trim());}
  function renderCards() {
    var list=data.entries.filter(function(e){return (filter==='archive'?e.archived:!e.archived&&(filter==='active'?e.remaining>0:e.remaining===0))&&(!query || [e.recipient,e.bank,e.card,e.phone,e.note].join(' ').toLowerCase().includes(query.toLowerCase()));});
    list.sort(function(a,b){if(filter==='done')return (Number(b.closedAt)||0)-(Number(a.closedAt)||0)||(Number(b.createdAt)||0)-(Number(a.createdAt)||0);return Number(isCryptoWithdrawal(a))-Number(isCryptoWithdrawal(b))||(Number(a.createdAt)||0)-(Number(b.createdAt)||0);});
    var container=host.querySelector('.deposits__cards');if(!container)return;
    var paginated=filter==='done'||filter==='archive',visible=paginated?list.slice(0,closedVisibleCount):list;
    container.innerHTML=visible.map(card).join('') || '<div class="deposits__empty"><span>'+icon('wallet')+'</span><h3>'+(query?'Ничего не найдено':filter==='active'?'Все выплаты закрыты':'Здесь пока пусто')+'</h3><p>'+(query?'Попробуйте другое имя, банк или последние цифры номера.':'Вставьте сообщение с реквизитами — подготовим карточку для работы.')+'</p>'+(!query&&filter==='active'?'<button type="button" class="deposits__primary" data-dep="new">'+icon('plus')+' Добавить вывод</button>':'')+'</div>';
    if(paginated&&list.length>visible.length)container.insertAdjacentHTML('beforeend','<button type="button" class="deposits__secondary deposits__load-more" data-dep="withdrawals-more">Показать ещё '+Math.min(10,list.length-visible.length)+' · показано '+visible.length+' из '+list.length+'</button>');
  }
  function bankStyle(bank){var name=String(bank||'').toLowerCase().replace(/[\s-]/g,'');var banks=[[/^(?:usdt|юсдт|усдт)$/,'usdt'],[/^(?:тбанк|тинькофф)$/,'tbank'],[/^сбер(?:банк)?$/,'sber'],[/^альфа(?:банк)?$/,'alfa'],[/^втб$/,'vtb'],[/^газпромбанк$/,'gazprom'],[/^райффайзен(?:банк)?$/,'raiffeisen'],[/^(?:озон|ozon)банк$/,'ozon'],[/^яндексбанк$/,'yandex'],[/^совкомбанк$/,'sovcom'],[/^россельхозбанк$/,'rshb'],[/^псб$/,'psb'],[/^мтсбанк$/,'mts']];var found=banks.find(function(b){return b[0].test(name);});return found?' deposits__bank--'+found[1]:'';}
  function elapsedText(start,end){var seconds=Math.max(0,Math.floor((end-start)/1000)),days=Math.floor(seconds/86400),hours=Math.floor(seconds/3600)%24,minutes=Math.floor(seconds/60)%60;return (days?days+' д ':'')+String(hours).padStart(2,'0')+':'+String(minutes).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');}
  function cardAge(e){var end=Date.now();if(!e.remaining){end=Math.max.apply(null,[e.createdAt].concat(e.payments,e.returns||[],e.changes||[]).filter(function(o){return typeof o==='number'||!o.voidedAt;}).map(function(o){return typeof o==='number'?o:Number(o.createdAt)||0;}));}return elapsedText(Number(e.createdAt)||end,end);}
  function updateCardTimers(){if(!dialog||!dialog.open)return;dialog.querySelectorAll('[data-dep-age]').forEach(function(node){var entry=data.entries.find(function(e){return e.id===node.dataset.depAge;});if(entry)node.textContent=cardAge(entry);});}
  function entryAuthor(entry){var id=String(entry.createdBy||'').replace(/^tg_/,'');if(id==='2144406710')return 'Аня';if(id==='1897001087')return 'Вика';var name=String(entry.createdByName||'').trim();if(/^(?:аня|анна)(?:\s|$)/i.test(name))return 'Аня';if(/^(?:вика|виктория)(?:\s|$)/i.test(name))return 'Вика';return name||'Автор не указан';}
  function entryPlayerNick(entry){var player=(data.playerDirectory||[]).find(function(p){return p.room===entry.room&&String(p.playerId)===String(entry.playerId);});return String(player&&(player.nick||player.name)||entry.playerName||'Ник не указан').trim();}
  function card(e) {
    var progress=Math.min(100,Math.round((e.paid+e.returned)/e.total*100)),frozen=!e.archived&&e.remaining>0&&e.available===0&&e.reserved>0,active=!e.archived&&e.available>0;
    var poker21Hold=(e.reservations||[]).find(function(r){return r.poker21OfferId&&!r.confirmedAt&&!r.releasedAt;});
    var lockCopy=frozen&&poker21Hold?' disabled data-unavailable="true"':'';
    var holdText=poker21Hold?(poker21Hold.poker21Paid?'Poker21 · ожидает подтверждения оплаты':'Забронировано в Poker21')+' · '+money(poker21Hold.amount):'';
    return '<article class="deposits__card'+(isCryptoWithdrawal(e)?' deposits__card--crypto':'')+(frozen?' deposits__card--frozen':active?' deposits__card--active':'')+'" data-entry="'+esc(e.id)+'"><div class="deposits__card-head"><span class="deposits__bank'+bankStyle(e.bank)+'">'+icon('wallet')+esc(e.bank||'Платёжная ссылка')+'</span><span class="deposits__age" title="'+(e.remaining?'В работе с ':'Длительность работы с ')+date(e.createdAt)+'" aria-label="'+(e.remaining?'В работе':'Закрыт за')+'"><span class="deposits__age-clock"><span aria-hidden="true">◷</span> <time data-dep-age="'+esc(e.id)+'">'+cardAge(e)+'</time></span><small class="deposits__entry-author">'+esc(entryPlayerNick(e))+'</small></span>'+(e.archived||!e.remaining?'<span class="deposits__badge '+(!e.remaining?'is-done':'')+'">'+(e.archived?'Архив':e.returned?'Закрыто':'Выплачено')+'</span>':'')+'</div>'+(holdText?'<div class="deposits__frozen-status" role="status">'+esc(holdText)+'</div>':frozen?'<div class="deposits__frozen-status">Заморожено · весь остаток на брони</div>':'')+'<h3>'+esc(e.recipient)+'</h3>'+(e.room?'<p class="deposits__room-identity">'+esc((depositRooms.find(function(r){return r[0]===e.room;})||[e.room,e.room])[1])+' · ID '+esc(e.playerId)+'</p>':'')+'<div class="deposits__numbers">'+(e.wallet?'<button type="button" data-dep="copy-wallet" title="Скопировать кошелёк">'+esc(e.wallet)+icon('copy')+'</button><span class="deposits__room-identity">USDT · '+esc(e.network)+'</span>':'')+(e.card?'<button type="button" data-dep="copy-card"'+lockCopy+' title="Скопировать карту">'+esc(e.card.replace(/(.{4})/g,'$1 ').trim())+icon('copy')+'</button>':'')+(e.phone?'<button type="button" data-dep="copy-phone"'+lockCopy+' title="Скопировать телефон">'+esc(e.phone)+icon('copy')+'</button>':'')+'</div>'+(e.remaining===0&&e.closedAt?'<p class="deposits__note">Закрыт '+esc(new Date(e.closedAt).toLocaleString('ru-RU',{timeZone:'Europe/Moscow',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}))+' МСК</p>':'')+(e.note?'<p class="deposits__note">'+esc(e.note)+'</p>':'')+'<div class="deposits__balances'+(e.reserved?' deposits__balances--reserved':'')+'"><div class="deposits__remaining"><span>Доступно</span><strong>'+money(e.available)+'</strong>'+usdtAvailableRate(e)+'</div><div class="deposits__reservation-summary">'+(e.reserved?'<div class="deposits__frozen"><span>Еще заморожено</span><strong>'+money(e.reserved)+'</strong>'+usdtReservedRate(e)+'</div>':'')+(e.returned?'<span>Возвращено в кассу '+money(e.returned)+'</span>':'')+'</div></div>' +reservationRows(e)+'<div class="deposits__progress" role="progressbar" aria-label="Закрыто по выводу" aria-valuenow="'+progress+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+progress+'%"></i></div><div class="deposits__paid"><span>Проведено <b>'+money(e.paid)+'</b> из '+money(e.total)+'</span></div><div class="deposits__card-actions"><button type="button" data-dep="reserve" class="deposits__primary"'+(!e.available||e.archived?' disabled data-unavailable="true"':'')+'>'+icon('copy')+' Взять реквизит</button><button type="button" data-dep="reserve-exchip" class="deposits__secondary"'+(!e.available||e.archived?' disabled data-unavailable="true"':'')+'>Бронь в Эксчип</button>'+'</div>'+(e.paymentLink&&!lockCopy?'<a class="deposits__link" href="'+esc(parser.safeLink(e.paymentLink))+'" target="_blank" rel="noopener noreferrer">Открыть платёжку ↗ <span>Проведено '+money(e.paid)+'</span></a>':'')+'<details class="deposits__history"><summary>История · '+e.payments.filter(function(p){return !p.voidedAt;}).length+' операций</summary><p>Добавлен '+date(e.createdAt)+' · '+esc(e.createdByName||'Администратор')+'</p>'+e.payments.slice().reverse().map(function(p){return '<div class="deposits__transaction '+(p.voidedAt?'is-void':'')+'"><div><strong>'+money(p.amount)+'</strong><small>'+date(p.createdAt)+' · '+esc(p.createdByName||'Администратор')+(p.voidedAt?' · отменено':'')+'</small>'+(p.paymentSource==='allfriends'?'<p>Вывели в Олфрендс</p>':p.paymentSource==='owner'?'<p>Выплачено владельцем</p>':['sergeyMarina','romaPpc'].includes(p.paymentSource)?'<p>'+esc(counterpartyLabel(p.paymentSource))+'</p>':'')+(p.depositorId||p.allocations?'<p>'+esc(depositorLabel(p))+'</p>':'')+(p.note?'<p class="deposits__note">'+esc(p.note)+'</p>':'')+'</div>'+(!p.voidedAt?'<button type="button" data-dep="void" data-payment="'+esc(p.id)+'">Отменить</button>':'')+'</div>';}).join('')+(e.phoneChanges||[]).map(function(c){return '<p>'+date(c.createdAt)+' · '+esc(c.createdByName||'Администратор')+'<br>Телефон: '+esc(c.before||'не указан')+' → '+esc(c.after)+'</p>';}).join('')+e.changes.map(function(c){return '<p>'+date(c.createdAt)+' · Сумма '+money(c.before)+' → '+money(c.after)+'<br>'+esc(c.reason)+'</p>';}).join('')+(e.rawText?'<details><summary>Исходное сообщение</summary><p class="deposits__raw">'+esc(e.rawText)+'</p></details>':'')+'</details>'+returnsHtml(e)+'<div class="deposits__card-foot">'+(data.permissions&&data.permissions.canDelete?'<button type="button" class="deposits__delete" data-dep="delete">Удалить вывод</button>':'')+(!e.archived?'<div class="deposits__withdrawal-actions">'+(e.available?'<button type="button" data-dep="return">Вернуть в кассу</button>':'')+((e.paymentType||'bank')==='bank'?'<button type="button" data-dep="edit-phone">Изменить номер</button>':'')+'<button type="button" data-dep="add-amount">Добавить сумму</button></div>':'')+(!e.archived&&!e.remaining?'<button type="button" data-dep="archive">В архив</button>':'')+'</div></article>';
  }
  function readPaymentAllocations(form,total){var rows=form.querySelectorAll('[data-allocation]');if(rows.length<2)return undefined;var parts=Array.from(rows).map(function(row){return {amount:parser.money(row.querySelector('[name^="allocationAmount"]').value),depositorId:row.querySelector('[name^="depositorId"],[name^="playerId"]').value.trim(),depositorRoom:(row.querySelector('input[type="radio"]:checked')||{}).value};});if(parts.some(function(r){return !r.amount;})||parts.reduce(function(sum,r){return sum+r.amount;},0)!==total){tell('Сумма частей должна совпадать с суммой оплаты.',true);return null;}return parts;}
  function playerChoices(query,roomFilter){
    var raw=String(query||'').trim().toLocaleLowerCase('ru-RU'),q=playerSearchKey(raw);if(!raw)return (data.recentPlayers||[]).filter(function(p){return !roomFilter||p.room===roomFilter;}).slice(0,6);var recent=data.recentPlayers||[];
    return (data.playerDirectory||[]).filter(function(p){return !roomFilter||p.room===roomFilter;}).map(function(p){var rank=3;if(!raw)return {player:p,rank:p.lastUsedAt>0?0:9};
      [p.playerId,p.nick,p.name].concat(p.aliases||[]).forEach(function(value){var text=String(value||'').toLocaleLowerCase('ru-RU'),key=playerSearchKey(text);if(text===raw||(q&&key===q))rank=Math.min(rank,0);else if(text.startsWith(raw)||(q&&key.startsWith(q)))rank=Math.min(rank,1);else if(text.includes(raw)||(q&&key.includes(q)))rank=Math.min(rank,2);});return {player:p,rank:rank};
    }).filter(function(row){return row.rank<3;}).sort(function(a,b){return a.rank-b.rank||((recent.find(function(p){return p.room===b.player.room&&p.playerId===b.player.playerId;})||{}).lastUsedAt||0)-((recent.find(function(p){return p.room===a.player.room&&p.playerId===a.player.playerId;})||{}).lastUsedAt||0);}).slice(0,6).map(function(row){return row.player;});
  }
  function playerSearchKey(value){var letters={'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'e','ж':'zh','з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'h','ц':'ts','ч':'ch','ш':'sh','щ':'sch','ъ':'','ы':'y','ь':'','э':'e','ю':'yu','я':'ya'};return String(value||'').normalize('NFKC').toLowerCase().replace(/[а-яё]/g,function(c){return letters[c];}).replace(/[^a-z0-9]/g,'');}
  function playerChoicesHtml(query,roomFilter){var rows=playerChoices(query,roomFilter);return rows.map(function(p){var room=depositRooms.find(function(r){return r[0]===p.room;});return '<button type="button" data-dep="pick-player" data-player-room="'+esc(p.room)+'" data-player-id="'+esc(p.playerId)+'" data-profile-key="'+esc(p.profileKey||p.room+'|'+p.playerId)+'"><b>'+esc((!/[а-яё]/i.test(p.nick||'')&&(p.aliases||[]).some(function(a){return /[а-яё]/i.test(a);})?(p.aliases||[]).find(function(a){return /[а-яё]/i.test(a);})+' · ':'')+(p.nick||p.name||p.playerId))+'</b><small>'+esc(room?room[1]:p.room)+' · ID '+esc(p.playerId)+'</small></button>';}).join('')||'<small class="deposits__hint">'+(query?'Совпадений нет. Укажите рум и ID ниже.':'Недавних игроков пока нет. Найдите по нику или ID либо введите вручную.')+'</small>';}
  function accountChoicesHtml(key,roomFilter){return (data.playerDirectory||[]).filter(function(p){return p.profileKey===key&&(!roomFilter||p.room===roomFilter);}).map(function(p){return '<button type="button" data-dep="pick-player" data-player-room="'+esc(p.room)+'" data-player-id="'+esc(p.playerId)+'" data-profile-key="'+esc(p.profileKey)+'"><b>'+esc(p.nick||p.name||p.playerId)+'</b><small>'+esc(p.room)+' · ID '+esc(p.playerId)+'</small></button>';}).join('');}
  function fillChannelDraft(record){
    if(record.channelId==='bonuses')bonusEditor(record.direction);else channelEditor(record.channelId,record.direction||'income');
    var form=editor.querySelector('[data-form="channel-operation"]');if(!form)return;
    if(record.clubId&&form.elements.clubId)form.elements.clubId.dataset.preferred=record.clubId;
    form.querySelector('[name="amount"]').value=inputMoney(record.amount);form.querySelector('[name="note"]').value=record.note||'';var destination=form.querySelector('.deposits__destinations');if(destination)destination.outerHTML=allFriendsField(record.channelId,isAllFriendsOperation(record)?'allfriends':record.counterparty||'other');
    var parts=record.allocations||[{depositorRoom:record.room,depositorId:record.playerId}];
    var area=form.querySelector('[data-allocations]');if(area){var amountLabel=form.querySelector('[name="amount"]').closest('label');amountLabel.remove();area.innerHTML=parts.map(function(p,n){return allocationRow(n,{channel:true,depositorRoom:p.depositorRoom,depositorId:p.depositorId});}).join('');area.dataset.next=parts.length;area.querySelector('[data-player-picker]').after(amountLabel);if(parts.length>1)Array.from(area.querySelectorAll('[data-split-amount]')).forEach(function(el,n){el.hidden=false;el.querySelector('input').disabled=false;el.querySelector('input').value=inputMoney(parts[n].amount);});}
    else {var radio=Array.from(form.querySelectorAll('[name="room"]')).find(function(r){return r.value===record.room;});if(radio)radio.checked=true;form.querySelector('[name="playerId"]').value=record.playerId||'';}
    form.querySelectorAll('[data-allocation]').forEach(function(scope,n){var part=parts[n],p=(data.playerDirectory||[]).find(function(p){return p.room===part.depositorRoom&&p.playerId===part.depositorId;});if(!p)return;var picker=scope.querySelector('[data-player-picker]');picker.dataset.profileKey=p.profileKey;picker.querySelector('[data-player-query]').value=p.nick||p.name||p.playerId;picker.querySelector('[data-player-caption]').textContent='Проверьте игрока, рум и сумму';picker.querySelector('[data-player-choices]').innerHTML=accountChoicesHtml(p.profileKey);});
  }
  function quickIncome(text){var draft=window.pokerDepositQuickInput.parse(text,data.playerDirectory);if(draft.error){tell(draft.error,true);return;}if(draft.matches.length===1){var p=draft.matches[0];fillChannelDraft({channelId:draft.channelId,direction:'income',amount:draft.amount,room:p.room,playerId:p.playerId});}else{channelEditor(draft.channelId,'income');editor.querySelector('[name="amount"]').value=inputMoney(draft.amount);var picker=editor.querySelector('[data-player-picker]');picker.querySelector('[data-player-query]').value=draft.query;renderPlayerChoices(picker);tell('Найдено несколько аккаунтов. Выберите игрока и проверьте рум.',true);}}
  function playerPickerHtml(options){options=options||{};return '<div class="deposits__player-picker" data-player-picker'+(options.side?' data-transfer-side="'+esc(options.side)+'"':'')+'><label>'+esc(options.label||'Найти игрока')+'<input type="search" data-player-query'+(options.name?' name="'+esc(options.name)+'"':'')+' placeholder="Ник, имя или часть ID" autocomplete="off" maxlength="180"></label><small class="deposits__hint" data-player-caption>Недавние игроки</small><div class="deposits__player-choices" data-player-choices>'+playerChoicesHtml('','')+'</div>'+(options.hideSave?'':'<button type="button" class="deposits__text-button" data-dep="save-player-account">Сохранить рум и ID за игроком</button>')+'</div>';}
  function renderPlayerChoices(picker){picker.classList.add('is-searching');var query=picker.querySelector('[data-player-query]').value;picker.querySelector('[data-player-caption]').textContent=query?'Результаты поиска':'Недавние игроки';picker.querySelector('[data-player-choices]').innerHTML=playerChoicesHtml(query,'');}
  function syncAllocationAccount(room) {
    var scope=room.closest('[data-allocation]');
    if(!scope)return;
    var picker=scope.querySelector('[data-player-picker]'),input=scope.querySelector('[name^="depositorId"],[name^="playerId"]');
    if(!input)return;
    var key=picker&&picker.dataset.profileKey;
    var accounts=key?(data.playerDirectory||[]).filter(function(p){return p.profileKey===key&&p.room===room.value;}):[];
    input.value=accounts.length===1?accounts[0].playerId:'';
    if(picker){var caption=picker.querySelector('[data-player-caption]');if(caption)caption.textContent=accounts.length===1?'Выбрано: '+room.value+' · ID '+input.value:'Для этого рума ID не сохранён · введите вручную';}
  }
  function allocationRow(n,record){var suffix=n?'_'+n:'';return '<section class="deposits__allocation" data-allocation>'+playerPickerHtml({hideSave:true})+'<div data-split-amount hidden>'+field('Сумма части, ₽','allocationAmount'+suffix,'','disabled required inputmode="decimal"')+'</div>'+roomFields({room:record.depositorRoom||''},(record.channel?'room':'depositorRoom')+suffix,'Куда депает')+'<div class="deposits__account-save">'+field('ID кто депает',(record.channel?'playerId':'depositorId')+suffix,record.depositorId||'','required maxlength="64" pattern="[a-zA-Z0-9_-]{1,64}"')+'<button type="button" class="deposits__text-button" data-dep="save-player-account">Сохранить рум и ID за игроком</button></div>'+(n?'<button type="button" class="deposits__text-button" data-dep="split-remove">Убрать часть</button>':'')+'</section>';}
  function allocationEditor(record){return '<div data-allocations>'+allocationRow(0,record)+'</div><button type="button" class="deposits__secondary" data-dep="split-add">Дробление суммы · добавить ID</button>';}
  function depositorLabel(record){if(record.allocations)return record.allocations.map(function(r){return depositorLabel(r)+' · '+money(r.amount);}).join(' / ');var room=depositRooms.find(function(r){return r[0]===record.depositorRoom;});return (room?room[1]+' · ':'')+'ID кто депает: '+record.depositorId;}
  function ownerPaymentFields(reservation){return '<label class="deposits__field">Источник оплаты<select name="paymentSource"><option value="player">Депозит игрока</option><option value="owner">Выплачено владельцем</option><option value="allfriends">Вывели в Олфрендс</option><option value="sergeyMarina">Сергей/Марина</option><option value="romaPpc">Рома PPC</option></select></label><fieldset data-owner-player-fields style="border:0;padding:0;margin:0">'+allocationEditor(reservation)+'</fieldset>';}
  function syncOwnerPaymentSource(form){var allfriends=form.elements.paymentSource.value==='allfriends',external=['sergeyMarina','romaPpc'].includes(form.elements.paymentSource.value),owner=allfriends||external||form.elements.paymentSource.value==='owner',fields=form.querySelector('[data-owner-player-fields]');fields.hidden=owner;fields.disabled=owner;var hint=form.querySelector('[data-owner-payment-hint]');if(hint)hint.textContent=external?'Выплата через '+counterpartyLabel(form.elements.paymentSource.value)+'. Остаток вывода уменьшится; депозит игрока не создаётся.':allfriends?'Вывод проведён в Олфрендс. Остаток уменьшится; депозит игрока не создаётся.':owner?'Владелец уже выплатил деньги получателю. Остаток вывода уменьшится; депозит игрока не создаётся.':'Подтверждайте только после фактического поступления денег. Сумма перейдёт из резерва в проведённые депозиты.';form.querySelector('[type="submit"]').textContent=external?'Подтвердить выплату':allfriends?'Подтвердить вывод в Олфрендс':owner?'Подтвердить выплату владельцем':'Оплата получена';}
  function reservationRows(e){return (e.reservations||[]).filter(function(r){return !r.confirmedAt&&!r.releasedAt;}).map(function(r){return '<div class="deposits__reservation"><strong>'+(r.channelId==='exchip'?'Эксчип · ':'')+money(r.amount)+'</strong><small>'+esc(r.createdByName||'Администратор')+' · '+date(r.createdAt)+(r.poker21Paid?' · Плательщик отметил оплату':'')+'</small>'+(r.depositorId?'<small>'+esc(depositorLabel(r))+'</small>':'')+(r.hasPoker21Receipt?'<button type="button" data-dep="withdrawal-receipt" data-reservation="'+esc(r.id)+'">Открыть чек</button>':'')+'<div class="deposits__reservation-actions"><button type="button" class="deposits__confirm" data-dep="confirm-reservation" data-reservation="'+esc(r.id)+'">'+(r.channelId==='exchip'?'Подтвердить выплату':'Подтвердить оплату')+'</button>'+(r.poker21Paid?'':'<button type="button" class="deposits__cancel" data-dep="release-reservation" data-reservation="'+esc(r.id)+'">Отменить резерв</button>')+'</div></div>';}).join('');}
  function reserveEditor(e,exchip){showPopup(exchip?'Бронь в Эксчип':'На какую сумму?','<form data-form="reserve"'+(exchip?' data-reservation-channel="exchip"':'')+' data-entry="'+esc(e.id)+'"><p class="deposits__intro">'+esc(e.recipient)+' · '+esc(e.bank)+'<br>Доступно '+money(e.available)+'</p>'+field('Сумма брони, ₽','amount','','required inputmode="decimal" placeholder="0"')+'<p class="deposits__hint">'+(exchip?'Укажите часть вывода, размещённую в Эксчип. Она будет заморожена до подтверждения выплаты или отмены брони.':'Сумма будет заморожена в общем журнале. После фактической оплаты менеджер подтвердит её в карточке. Если платёж не состоялся, резерв можно снять.')+'</p><button type="submit" class="deposits__primary deposits__wide">'+(exchip?'Забронировать в Эксчип':'Взять реквизит')+'</button></form>');editor.querySelector('[name="amount"]').focus();}
  function setStatisticsPeriod(period){statisticsPeriod=period;rafflePrizes=null;spinReturns=null;popupVersion++;}
  function popupRequestCurrent(version,stamp){return version===popupVersion&&stamp===generation&&dialog.open&&editorPopup&&editorPopup.open;}
  function showPopup(title,body){showEditor(title,body,true);}
  function showEditor(title, body, compact) {
    popupVersion++;reservationConfirmation=null;editing=true;editor.hidden=false;dialog.classList.toggle('deposits--form-open',!compact);
    editor.innerHTML='<div class="deposits__editor-top"><div><p class="deposits__eyebrow">БЫСТРАЯ ОПЕРАЦИЯ</p><h3 id="depositEditorTitle">'+esc(title)+'</h3></div><button type="button" data-dep="editor-close" aria-label="Закрыть форму">×</button></div>'+body;
    if(compact){
      popupOpener=document.activeElement;
      if(!editorPopup){editorPopup=document.createElement('dialog');editorPopup.className='deposits__popup';editorPopup.setAttribute('aria-labelledby','depositEditorTitle');dialog.appendChild(editorPopup);editorPopup.addEventListener('cancel',function(event){event.preventDefault();event.stopPropagation();if(!busy)closeEditor();});editorPopup.addEventListener('click',function(event){if(event.target===editorPopup&&!busy){var rect=editorPopup.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeEditor();}});}
      var previousStatus=editorPopup.querySelector('.deposits__popup-status');if(previousStatus)previousStatus.remove();editorPopup.appendChild(editor);editorPopup.appendChild(dialog.querySelector('.deposits__retry'));host.hidden=false;dialog.querySelector('.deposits__toolbar').hidden=false;if(!editorPopup.open)editorPopup.showModal();
    }else{host.hidden=true;dialog.querySelector('.deposits__toolbar').hidden=true;editor.scrollIntoView({block:'start'});}
    syncCreateValidity();var focus=editor.querySelector('textarea,input,button');if(focus)focus.focus();
  }
  function closeEditor() {popupVersion++;reservationConfirmation=null;dialog.classList.remove('deposits--form-open');var wasPopup=editorPopup&&editorPopup.open;if(wasPopup){editorPopup.close();dialog.querySelector('.deposits__shell').appendChild(editor);dialog.querySelector('.deposits__shell').insertBefore(dialog.querySelector('.deposits__retry'),host);}editing=false;editor.hidden=true;editor.replaceChildren();host.hidden=false;dialog.querySelector('.deposits__toolbar').hidden=false;if(!wasPopup)dialog.scrollTop=0;else if(popupOpener&&popupOpener.isConnected)popupOpener.focus({preventScroll:true});refreshPendingProdamus();}
  function newEntry() {
    if(pending){tell('Сначала проверьте предыдущую операцию.',true);return;}
    showEditor('Добавить вывод','<form data-form="parse"><p class="deposits__intro">Вставьте реквизиты как вам прислали. Найдём карту, телефон, банк, получателя и сумму. Перед сохранением всё можно исправить.</p><label>Сообщение с реквизитами<textarea name="raw" rows="7" maxlength="5000" placeholder="Иван Петров\nСбербанк\n+7 999 123-45-67\nСумма: 15 000 ₽" required></textarea></label><button type="submit" class="deposits__primary deposits__wide">Распознать реквизиты '+icon('arrow')+'</button><button type="button" class="deposits__text-button" data-dep="manual">Заполнить вручную</button></form>');
  }
  function field(label,name,value,extra) {return '<label>'+label+'<input name="'+name+'" value="'+esc(value)+'" '+(extra||'')+'></label>';}
  var depositRooms=[['P21','Покер21'],['X','Хпокер'],['Supr','Супрема'],['PP','PPpoker']];
  function syncCreateValidity(){var form=editor&&editor.querySelector('[data-form="create"]');if(!form)return;var room=form.querySelector('[name="room"]:checked'),id=form.querySelector('[name="playerId"]'),submit=form.querySelector('[type="submit"]');var phone=form.querySelector('[name="phone"][type="tel"]');if(phone){var error=parser.phoneError(phone.value);phone.setCustomValidity(error);phone.setAttribute('aria-invalid',String(!!error));var hint=form.querySelector('[data-phone-hint]');if(hint){hint.textContent=error||'Можно +7, 7, 8 или 10 цифр с 9. Пробелы, скобки и дефисы уберём сами.';hint.classList.toggle('is-error',!!error);}}if(submit)submit.disabled=busy||!room||!id||!/^[a-zA-Z0-9_-]{1,64}$/.test(id.value.trim());}
  function roomFields(parsed,name,title){var rooms=name==='fromRoom'||name==='toRoom'?[['P21','P21'],['X','X'],['PP','PP'],['Supr','Supr']]:depositRooms;return '<fieldset class="deposits__rooms"><legend>'+esc(title||'Рум')+'</legend>'+rooms.map(function(r){return '<label><input type="radio" name="'+esc(name||'room')+'" value="'+r[0]+'" required'+(parsed.room===r[0]?' checked':'')+'><span>'+r[1]+'</span></label>';}).join('')+'</fieldset>';}
  function review(parsed) {
    showEditor('Проверьте реквизиты','<form data-form="create"><p class="deposits__intro">Это сумма вывода. Проведённые на эти реквизиты депозиты будут уменьшать остаток.</p>'+(parsed.warnings.length?'<div class="deposits__warning">'+parsed.warnings.map(esc).join('<br>')+'</div>':'<div class="deposits__recognized">'+icon('check')+' Данные распознаны. Проверьте перед сохранением.</div>')+'<input type="hidden" name="paymentType" value="'+(parsed.paymentType==='usdt'?'usdt':'bank')+'"><div class="deposits__form-grid">'+(parsed.paymentType==='usdt'?field('Телефон / СБП · USDT-кошелёк','phone',parsed.wallet||'','required maxlength="100" autocomplete="off"')+field('Сеть USDT','network',parsed.network||'','required placeholder="TRC20" maxlength="20"')+field('Получатель · необязательно','recipient',parsed.recipient||'','maxlength="180"'):field('Получатель · необязательно','recipient',parsed.recipient,'maxlength="180" autocomplete="off"')+field('Банк','bank',parsed.bank,'maxlength="180" autocomplete="off"')+field('Номер карты','card',parsed.card,'inputmode="numeric" maxlength="32" autocomplete="off"')+field('Телефон / СБП','phone',parsed.phone,'type="tel" inputmode="tel" maxlength="64" autocomplete="tel" placeholder="+7 (999) 123-45-67" aria-describedby="depositPhoneHint"').replace('</label>','<span id="depositPhoneHint" class="deposits__hint" data-phone-hint aria-live="polite"></span></label>'))+'</div><div data-allocation data-withdrawal-player>'+playerPickerHtml({label:'Выбрать игрока'})+'<div class="deposits__form-grid">'+field('Сумма к выплате, ₽','total',inputMoney(parsed.amount),'required inputmode="decimal" autocomplete="off"')+field('ID игрока в руме','playerId',parsed.playerId||'','required maxlength="64" autocomplete="off" pattern="[a-zA-Z0-9_-]{1,64}"')+'</div>'+roomFields(parsed)+field('ID Poker21 для связи · если аккаунты ещё не связаны','linkPoker21Id','','maxlength="64" placeholder="Например, 208238"')+'<label class="deposits__link-confirm"><input type="checkbox" name="confirmAccountLink"> Проверено: выбранный игрок, ID Poker21 и ID в руме принадлежат одному человеку</label></div>'+field('Заметка · необязательно','note','','maxlength="500" placeholder="Например, ник игрока"')+'<input name="rawText" type="hidden" value="'+esc(parsed.rawText)+'"><div class="deposits__form-actions"><button type="button" class="deposits__secondary" data-dep="back-parse">Назад к сообщению</button><button type="submit" class="deposits__primary">Создать карточку '+icon('check')+'</button></div></form>');
    var form=editor.querySelector('[data-form="create"]'),known=(data.playerDirectory||[]).find(function(p){return p.room===parsed.room&&p.playerId===String(parsed.playerId||'');});if(known){var picker=form.querySelector('[data-player-picker]');picker.dataset.profileKey=known.profileKey;picker.querySelector('[data-player-query]').value=known.nick||known.name||known.playerId;picker.querySelector('[data-player-caption]').textContent='Выбрано: '+known.room+' · ID '+known.playerId;picker.querySelector('[data-player-choices]').innerHTML=accountChoicesHtml(known.profileKey);}
  }
  function withdrawalPlayerLink(form,values){
    var picker=form.querySelector('[data-player-picker]'),key=picker&&picker.dataset.profileKey;
    if(!key)return true;
    values.selectedProfileKey=key;
    var target=(data.playerDirectory||[]).find(function(p){return p.room===values.room&&p.playerId===values.playerId;});
    if(!target||target.profileKey!==key){
      if(!form.querySelector('[name="confirmAccountLink"]').checked){tell('Подтвердите, что выбранный игрок и ID в руме принадлежат одному человеку.',true);return false;}
      values.confirmAccountLink=true;
    }
    return true;
  }
  function reservedCopyText(entry,reservation){if(entry.paymentType==='usdt'||/^USDT$/i.test(String(entry.bank||'').trim()))return String(entry.wallet||'').trim();var name=String(entry.recipient||'').trim();if(/^(?:нет|не указан[ао]?|получатель не указан|[-—]|ID\s+\S+)$/i.test(name))name='';return [money(reservation.amount),name,entry.bank,entry.wallet,entry.network,entry.card,entry.phone,entry.paymentLink].filter(Boolean).join('\n');}
  async function copy(value,quiet) {
    try {
      if(navigator.clipboard && navigator.clipboard.writeText)await navigator.clipboard.writeText(value);
      else {var area=document.createElement('textarea');area.value=value;dialog.appendChild(area);area.select();if(!document.execCommand('copy'))throw new Error();area.remove();}
      if(!quiet)tell('Скопировано. Можно отправить реквизиты.');
      return true;
    }catch(e){tell('Не удалось скопировать. Выделите номер в карточке вручную.',true);}
  }
  async function savePlayerAccount(picker,overrideSide,confirmedSignature){
    var side=overrideSide||picker.dataset.transferSide,scope=picker.closest('[data-allocation]')||picker.closest('form');
    var id=scope.querySelector(side?'[name="'+side+'PlayerId"]':'[name^="depositorId"],[name^="playerId"]');
    var room=Array.from(scope.querySelectorAll('input[type="radio"]')).find(function(r){return r.checked&&(!side||r.name===side+'Room');});
    var query=picker.querySelector('[data-player-query]').value.trim(),base=(data.playerDirectory||[]).find(function(p){return p.profileKey===picker.dataset.profileKey;});
    if(!id||!room||!id.value.trim()||(!base&&!query)){tell('Выберите игрока или укажите ник, рум и ID.',true);return;}
    if(!base&&playerChoices(query).length){tell('Сначала выберите нужного игрока из результатов поиска.',true);return;}
    var createForm=picker.closest('[data-form="create"]'),linkInput=createForm&&createForm.querySelector('[name="linkPoker21Id"]');
    if(linkInput&&linkInput.value.trim()){
      var anchor=(data.playerDirectory||[]).find(function(p){return p.room==='P21'&&p.playerId===linkInput.value.trim();});
      if(!anchor){tell('ID Poker21 не найден. Выберите существующего игрока.',true);return;}
      if(!createForm.querySelector('[name="confirmAccountLink"]').checked){tell('Подтвердите принадлежность аккаунтов одному игроку.',true);return;}
      base=anchor;picker.dataset.profileKey=anchor.profileKey;
    }
    var operation={action:'save-player-account',requestId:picker.dataset.saveRequest||uid(),profileKey:picker.dataset.profileKey||'',room:room.value,playerId:id.value.trim(),nick:base&&(base.nick||base.name)||query};
    var target=(data.playerDirectory||[]).find(function(p){return p.room===operation.room&&p.playerId===operation.playerId;}),confirmation=JSON.stringify({profileKey:operation.profileKey,room:operation.room,playerId:operation.playerId});
    if(target&&base&&target.profileKey!==base.profileKey){if(confirmedSignature!==confirmation){var box=picker.querySelector('[data-account-link-confirm]');if(!box){box=document.createElement('div');box.setAttribute('data-account-link-confirm','');picker.appendChild(box);}box.innerHTML='<p class="deposits__hint">'+esc(target.nick||target.name)+' · '+esc(target.room)+' · ID '+esc(target.playerId)+' и '+esc(base.nick||base.name)+' — аккаунты одного игрока? Подтвердите связь только после проверки.</p><button type="button" class="deposits__secondary" data-dep="confirm-account-link" data-side="'+esc(side||'')+'" data-signature="'+esc(confirmation)+'">Да, это один игрок · сохранить связь</button>';return;}operation.confirmSamePlayer=true;}
    var signature=JSON.stringify(Object.assign({},operation,{requestId:''}));if(picker.dataset.saveSignature!==signature){operation.requestId=uid();picker.dataset.saveSignature=signature;picker.dataset.saveRequest=operation.requestId;}
    setBusy(true);try{data=await api(operation);var saved=(data.playerDirectory||[]).find(function(p){return p.room===operation.room&&p.playerId===operation.playerId;});if(saved){picker.dataset.profileKey=saved.profileKey;if(side==='to')picker.dataset.playerId=saved.playerId;}var confirmationBox=picker.querySelector('[data-account-link-confirm]');if(confirmationBox)confirmationBox.remove();if(scope.dataset.form==='transfer')syncTransferAccounts(scope);picker.querySelector('[data-player-caption]').textContent='Сохранено: '+operation.room+' · ID '+operation.playerId;tell('Аккаунт игрока сохранён. Теперь доступен в поиске.');}catch(error){handleError(error);}finally{setBusy(false);}
  }
  async function onClick(event) {
    var b=event.target.closest('[data-dep]');if(!b||busy)return;
    var action=b.dataset.dep, cardNode=b.closest('[data-entry]');
    if(pending&&!['retry','close','editor-close','unlock'].includes(action)){tell('Сначала проверьте результат предыдущей операции кнопкой «Проверить и повторить». Другую оплату пока открыть нельзя.',true);return;}
    var e=cardNode?data.entries.find(function(e){return e.id===cardNode.dataset.entry;}):null;
    if(action==='game-statistics-open'){if(gameStatisticsContainer){gameStatisticsContainer.textContent='Загрузка статистики игр…';await loadGameStatistics(gameStatisticsContainer);}return;}
    if(action==='statistics-open'){if(data.permissions&&data.permissions.canDelete){statisticsOpen=true;await refresh(false);}return;}
    if(action==='statistics-close'){statisticsOpen=false;gameStatisticsContainer=null;render();refreshPendingProdamus();return;}
    if(action==='close')dialog.close();
    else if(action==='editor-close')closeEditor();
    else if(action==='transfer-history')openChannel('transfer');
    else if(action==='save-transfer-from-account')await savePlayerAccount(b.closest('form').querySelector('[data-player-picker]'),'from');
    else if(action==='save-transfer-account')await savePlayerAccount(b.closest('form').querySelector('[data-player-picker]'),'to');
    else if(action==='confirm-account-link')await savePlayerAccount(b.closest('[data-player-picker]'),b.dataset.side||undefined,b.dataset.signature);
    else if(action==='save-player-account')await savePlayerAccount(b.closest('[data-player-picker]')||b.closest('[data-allocation]').querySelector('[data-player-picker]'));
    else if(action==='pick-player'){
      var picker=b.closest('[data-player-picker]'),allocation=b.closest('[data-allocation]'),side=picker.dataset.transferSide,scope=allocation||b.closest('form');
      if(scope.dataset.form==='tip'){var player=(data.playerDirectory||[]).find(function(p){return p.room===b.dataset.playerRoom&&p.playerId===b.dataset.playerId;});scope.elements.room.value=b.dataset.playerRoom;scope.elements.playerId.value=b.dataset.playerId;scope.elements.playerName.value=player&&(player.nick||player.name)||'';picker.querySelector('[data-player-query]').value=b.querySelector('b').textContent;picker.querySelector('[data-player-caption]').textContent='Выбрано: '+b.querySelector('small').textContent;picker.querySelector('[data-player-choices]').innerHTML='';return;}
      var idInput=scope.querySelector(side?'[name="'+side+'PlayerId"]':'[name^="depositorId"],[name^="playerId"]');
      var roomInput=Array.from(scope.querySelectorAll('input[type="radio"]')).find(function(r){return r.value===b.dataset.playerRoom&&(!side||r.name===side+'Room');});
      if(roomInput&&idInput){picker.classList.remove('is-searching');picker.dataset.playerId=b.dataset.playerId;picker.dataset.profileKey=b.dataset.profileKey;roomInput.checked=true;idInput.value=b.dataset.playerId;picker.querySelector('[data-player-query]').value=b.querySelector('b').textContent;picker.querySelector('[data-player-caption]').textContent=(side==='from'?'Откуда: ':side==='to'?'Куда: ':'Выбрано: ')+b.querySelector('small').textContent;picker.querySelector('[data-player-choices]').innerHTML=accountChoicesHtml(picker.dataset.profileKey,'');if(scope.dataset.form==='transfer'){syncTransferAccounts(scope);if(document.activeElement&&picker.contains(document.activeElement))document.activeElement.blur();}if(scope.closest('[data-form="create"]'))syncCreateValidity();}
    }
    else if(action==='split-add'){var area=editor.querySelector('[data-allocations]');if(area.children.length>=20){tell('Можно добавить до 20 частей.',true);return;}var n=Number(area.dataset.next||1);area.dataset.next=n+1;area.insertAdjacentHTML('beforeend',allocationRow(n,{channel:!!b.closest('[data-form="channel-operation"]')}));area.querySelectorAll('[data-split-amount]').forEach(function(el){el.hidden=false;el.querySelector('input').disabled=false;});}
    else if(action==='split-remove'){b.closest('[data-allocation]').remove();var area=editor.querySelector('[data-allocations]');if(area.children.length===1){var part=area.querySelector('[data-split-amount]');part.hidden=true;part.querySelector('input').disabled=true;}}
    else if(action==='channel-repeat'){var repeated=(data.channelOperations||[]).find(function(r){return r.id===b.dataset.operation;});if(repeated&&!repeated.transferId)fillChannelDraft(repeated);}
    else if(action==='mandarin-confirm'){var mandarinPayment=(data.pendingMandarinPayments||[]).find(function(row){return row.id===b.dataset.payment;});if(mandarinPayment)channelEditor('mandarin','income',mandarinPayment);}
    else if(action==='cashera-confirm'){var casheraPayment=(data.pendingCasheraPayments||[]).find(function(row){return row.id===b.dataset.payment;});if(casheraPayment)channelEditor('cashera','income',casheraPayment);}
    else if(action==='mandarin-history')showPopup('Мандарин · Журнал операций',channelHistoryHtml('mandarin'));
    else if(action==='cashera-history')showPopup('Кэшера · Журнал операций',channelHistoryHtml('cashera'));
    else if(action==='robokassa-confirm'){var roboPayment=(data.pendingRobokassaPayments||[]).find(function(row){return row.id===b.dataset.payment;});if(roboPayment)channelEditor('robokassa','income',roboPayment);}
    else if(action==='robokassa-history')showPopup('Робокасса · Журнал операций',channelHistoryHtml('robokassa'));
    else if(action==='prodamus-confirm'){var payment=(data.pendingProdamusPayments||[]).find(function(row){return row.id===b.dataset.payment;});if(payment)channelEditor('prodamus','income',payment);}
    else if(action==='channel-new'){if(b.dataset.channel==='transfer')transferEditor();else channelEditor(b.dataset.channel,b.dataset.direction);}
    else if(action==='channel-void'){var row=(data.channelOperations||[]).find(function(r){return r.id===b.dataset.operation;});if(row)showPopup('Отменить операцию?','<form data-form="void-channel-operation" data-operation="'+esc(row.id)+'" data-channel="'+esc(row.channelId)+'"><p class="deposits__intro">'+money(row.amount)+' · ID '+esc(row.playerId)+'</p><p class="deposits__hint">'+(row.transferId?'Будет отменён весь перевод: списание и зачисление.':'Сумма будет исключена из показателей.')+' Запись останется в журнале.</p><button type="submit" class="deposits__primary deposits__wide">Отменить операцию</button></form>');}
    else if(action==='runex-income')channelEditor('runex','income');
    else if(action==='clubs-history')openChannel('clubs');
    else if(action==='runex-history')openChannel('runex');
    else if(action==='prodamus-income')channelEditor('prodamus','income');
    else if(action==='prodamus-history')showPopup('Продамус · Журнал операций',channelHistoryHtml('prodamus'));
    else if(action==='day-player-search')openDayPlayerSearch();
    else if(action==='tips')openTips();
    else if(e&&action==='withdrawal-receipt'){
      try{
        var file=await api({action:action,entryId:e.id,reservationId:b.dataset.reservation});
        if(file.receipt.startsWith('data:image/'))showPopup('Чек по брони','<img alt="Чек по брони" style="max-width:100%" src="'+esc(file.receipt)+'">');
        else showPopup('Чек по брони','<a download="receipt.pdf" href="'+esc(file.receipt)+'">Скачать чек PDF</a>');
      }catch(error){handleError(error);}
    }
    else if(action==='tip-new')newTip();
    else if(action==='tip-cashout-new')newTip(true);
    else if(action==='tip-cashout-void')showPopup('Отменить обналичивание','<form data-form="void-tip-cashout" data-operation="'+esc(b.dataset.operation)+'"><p>Депозит будет отменён в учёте, фишки вернутся в остаток чаевых менеджера. Подтверждайте после фактической отмены передачи.</p><button type="submit" class="deposits__primary">Отменить обналичивание</button></form>');
    else if(action==='tip-void')showPopup('Отменить чаевые','<form data-form="void-tip" data-operation="'+esc(b.dataset.operation)+'"><p>Запись сохранится в истории.</p><button type="submit" class="deposits__primary deposits__wide">Подтвердить отмену</button></form>');
    else if(action==='raffle-prizes')await openRafflePrizes();
    else if(action==='raffle-prize-tab'){rafflePrizeTab=b.dataset.tab;if(rafflePrizeTab==='spins')await openSpinReturns();else if(!rafflePrizes)await openRafflePrizes();else renderRafflePrizes();}
    else if(action==='spin-returns')await openSpinReturns();
    else if(action==='spin-return-edit')editSpinReturn(b.dataset.spinKey);
    else if(action==='raffle-prize-edit')editRafflePrize(b.dataset.prizeKey);
    else if(action==='payment-form')openPaymentForm(b.dataset.provider);
    else if(action==='payment-link-picker')openPaymentLinkPicker();
    else if(action==='issue-payment-link')await issuePaymentLink(b);
    else if(action==='copy-issued-link'){var input=editorPopup.querySelector('.deposits__issued-link');if(input&&await copy(input.value,true)){b.textContent='✓ Скопировано';}}
    else if(action==='copy-payment-link'){var provider=data.paymentForms&&data.paymentForms.providers.find(function(p){return p.id===b.dataset.provider;}),option=provider&&provider.options[Number(b.dataset.option)];if(option&&await copy(option.url,true)){if(!b.dataset.copyLabel)b.dataset.copyLabel=b.textContent;clearTimeout(b.copyResetTimer);b.textContent='✓ Скопировано';b.classList.add('is-copied');b.copyResetTimer=setTimeout(function(){b.textContent=b.dataset.copyLabel;b.classList.remove('is-copied');},2000);}}
    else if(action==='new')newEntry();
    else if(action==='statistics-period'){
      if(b.dataset.period==='custom'){var period=data.statistics&&data.statistics.period||{},today=new Date(Date.now()-3*3600000).toISOString().slice(0,10);showPopup('Период статистики','<form data-form="statistics-period"><div class="deposits__date-range">'+field('С даты','from',period.from||today,'type="date" required')+field('По дату включительно','to',period.to||today,'type="date" required')+'</div><p class="deposits__hint">С 06:00 первого дня до 06:00 дня после последней даты · Москва</p><button type="submit" class="deposits__primary deposits__wide">Показать</button></form>');}
      else {setStatisticsPeriod({preset:b.dataset.period});await refresh(false);}
    }
    else if(action==='bonus-new')bonusEditor(b.dataset.direction);
    else if(action==='channel-edit'){
      var editRow=(data.channelOperations||[]).find(function(r){return r.id===b.dataset.operation;});
      if(!editRow||editRow.voidedAt||editRow.transferId){
        tell('Операция недоступна для изменения. Обновите журнал.',true);
        return;
      }
      if(!canEditChannel(editRow)){tell('Можно изменять только свои операции.',true);return;}
      editChannel(editRow);
    }
    else if(action==='report-copy')await copy(reportCopyText(data.statistics||{}));
    else if(action==='refresh'){gameStatisticsContainer=null;await refresh(false);}
    else if(action==='retry'&&pending)await save(pending);
    else if(action==='unlock'){dialog.close();document.getElementById('headerDepositsShortcutBtn').click();}
    else if(action==='withdrawals-more'){closedVisibleCount+=10;renderCards();}
    else if(action==='filter'){closedVisibleCount=10;filter=b.dataset.filter;render();refreshPendingProdamus();}
    else if(action==='manual')review(parser.parse(''));
    else if(action==='back-parse'){var raw=editor.querySelector('[name="rawText"]').value;newEntry();editor.querySelector('[name="raw"]').value=raw;}
    else if(e&&action==='reserve-exchip')reserveEditor(e,true);
    else if(e&&action==='reserve')reserveEditor(e);
    else if(e&&action==='copy-reserved'){var reserved=(e.reservations||[]).find(function(r){return r.id===b.dataset.reservation;});if(!reserved){tell('Резерв не найден. Обновите карточку.',true);return;}await copy(reservedCopyText(e,reserved));}
    else if(e&&action==='copy-wallet')await copy(e.wallet);
    else if(e&&action==='copy-card')await copy(e.card);
    else if(e&&action==='copy-phone')await copy(e.phone);
    else if(e&&(action==='confirm-reservation'||action==='release-reservation')){var reservation=(e.reservations||[]).find(function(r){return r.id===b.dataset.reservation;});if(!reservation)return;showPopup(action==='confirm-reservation'?(reservation.channelId==='exchip'?'Подтвердить выплату в Эксчип':'Подтвердить оплату'):'Отменить резерв','<form data-form="'+action+'" data-entry="'+esc(e.id)+'" data-reservation="'+esc(reservation.id)+'"><p class="deposits__intro">'+esc(e.recipient||'Получатель не указан')+' · '+esc(e.bank)+'<br>'+esc(e.room||'')+' · ID '+esc(e.playerId||'')+'<br>Бронь: '+money(reservation.amount)+'</p>'+(action==='confirm-reservation'&&reservation.channelId==='exchip'?field('Сумма выплаты, ₽','amount',inputMoney(reservation.amount),'required inputmode="decimal"')+'<p class="deposits__hint">Можно подтвердить часть суммы. Остаток останется в брони.</p>':'')+(action==='confirm-reservation'&&reservation.channelId!=='exchip'&&!reservation.poker21OfferId?ownerPaymentFields(reservation):'')+'<p class="deposits__hint" data-owner-payment-hint>'+ (action==='confirm-reservation'?reservation.poker21OfferId?'Подтверждайте только после фактической выплаты через Poker21.':reservation.channelId==='exchip'?'Подтверждайте только после фактической выплаты через Эксчип. Депозиты не увеличиваются.':'Подтверждайте только после фактического поступления денег. Сумма перейдёт из резерва в проведённые депозиты.':'Сумма снова станет доступна другим администраторам. Отменяйте резерв, только если платёж не состоялся.')+'</p><button type="submit" class="deposits__primary deposits__wide">'+(action==='confirm-reservation'?(reservation.channelId==='exchip'?'Выплачено через Эксчип':'Оплата получена'):'Отменить резерв')+'</button></form>');if(action==='confirm-reservation')reservationConfirmation=Object.freeze({form:editor.querySelector('form'),entryId:e.id,reservationId:reservation.id,amount:reservation.amount,version:popupVersion,generation:generation});}
    else if(e&&action==='delete'&&data.permissions&&data.permissions.canDelete)showPopup('Удалить вывод?','<form data-form="delete" data-entry="'+esc(e.id)+'"><p class="deposits__intro">'+esc(e.recipient)+' · '+money(e.total)+'</p><p class="deposits__hint">Карточка исчезнет из списка, её суммы и резервы будут исключены из показателей. Запись об удалении сохранится в журнале.</p><button type="submit" class="deposits__primary deposits__wide">Удалить вывод</button></form>');
    else if(e&&action==='return')showEditor('Вернуть в кассу','<form data-form="return" data-entry="'+esc(e.id)+'"><p class="deposits__intro">'+esc(e.recipient)+' · доступно '+money(e.available)+'</p>'+field('Сумма возврата, ₽','amount','','required inputmode="decimal" placeholder="0"')+field('Комментарий · необязательно','note','','maxlength="300"')+'<p class="deposits__hint">Получатель попросил вернуть часть своего вывода в кассу. Сумма уменьшит остаток вывода и попадёт в возвраты. Это не новый депозит.</p><button type="submit" class="deposits__primary deposits__wide">Подтвердить возврат</button></form>');
    else if(e&&action==='void-return'){var returned=e.returns.find(function(r){return r.id===b.dataset.return;});if(!returned)return;showEditor('Отменить возврат','<form data-form="void-return" data-entry="'+esc(e.id)+'" data-return="'+esc(returned.id)+'"><p class="deposits__intro">'+money(returned.amount)+' вернётся в остаток вывода. Запись сохранится в истории.</p><button type="submit" class="deposits__primary deposits__wide">Отменить возврат</button></form>');}
    else if(e&&action==='edit-phone')showEditor('Изменить номер вывода','<form data-form="edit-phone" data-entry="'+esc(e.id)+'" data-previous-phone="'+esc(e.phone||'')+'"><p class="deposits__intro">'+esc(e.recipient||'')+' · '+esc(e.bank)+'<br>Текущий номер: '+esc(e.phone||'не указан')+'</p>'+field('Новый телефон / СБП','phone',e.phone||'','required type="tel" inputmode="tel" autocomplete="off" maxlength="64"')+'<p class="deposits__hint">Изменение сохранится в истории. Если есть действующие брони, сначала завершите или отмените их.</p><button type="submit" class="deposits__primary deposits__wide">Сохранить номер</button></form>');
    else if(e&&action==='add-amount')showEditor('Добавить сумму вывода','<form data-form="add-amount" data-entry="'+esc(e.id)+'"><p class="deposits__intro">'+esc(e.recipient)+' · общая сумма '+money(e.total)+' · доступно '+money(e.available)+'. Укажите только дополнительную сумму.</p>'+field('Добавить к выводу, ₽','amount','','required inputmode="decimal"')+field('Комментарий','reason','','maxlength="300"')+'<button type="submit" class="deposits__primary deposits__wide">Добавить сумму</button></form>');
    else if(e&&action==='archive')await save({action:'archive',entryId:e.id});
    else if(e&&action==='void'){
      var p=e.payments.find(function(p){return p.id===b.dataset.payment;});if(!p)return;
      showEditor('Отменить ошибочный депозит','<form data-form="void" data-entry="'+esc(e.id)+'" data-payment="'+esc(p.id)+'"><p class="deposits__intro">'+esc(e.recipient)+'</p><div class="deposits__recipient-preview"><strong>'+money(p.amount)+'</strong><p>Вернётся в остаток к выплате. Запись сохранится в истории.</p></div><button type="submit" class="deposits__primary deposits__wide">Подтвердить отмену</button><button type="button" class="deposits__text-button" data-dep="editor-close">Оставить как есть</button></form>');
    }
  }
  async function onSubmit(event) {
    var form=event.target.closest('[data-form]');if(!form)return;event.preventDefault();if(busy)return;
    if(pending){tell('Сначала проверьте предыдущую операцию.',true);return;}
    var values=Object.fromEntries(new FormData(form).entries()), type=form.dataset.form;
    var checkedCounterparty=form.querySelector('input[type="radio"][name="counterparty"]:checked');
    if(checkedCounterparty)values.counterparty=checkedCounterparty.value;
    if(type==='tip'){var tipAmount=parser.money(values.amount);if(!tipAmount){tell('Укажите корректную сумму.',true);return;}await save({action:'tip',amount:tipAmount,playerName:values.playerName,room:values.room,playerId:values.playerId,entryId:values.entryId,note:values.note});return;}
    if(type==='tip-cashout'){var cashoutAmount=parser.money(values.amount),tipAccount=String(values.tipAccount||'').split('|');if(!cashoutAmount||tipAccount.length!==2){tell('Выберите остаток чаевых и укажите сумму.',true);return;}await save({action:type,amount:cashoutAmount,managerId:tipAccount[0],tipRoom:tipAccount[1],room:values.room,playerId:values.playerId,playerName:values.playerName,note:values.note});return;}
    if(type==='void-tip-cashout'){await save({action:type,operationId:form.dataset.operation});return;}
    if(type==='void-tip'){await save({action:type,operationId:form.dataset.operation});return;}
    if(type==='raffle-prize-return'){await saveRafflePrize(form,values);return;}
    if(type==='quick-income'){quickIncome(values.quickText);return;}
    if(type==='spin-return'){await saveSpinReturn(form,values);return;}
    if(type==='statistics-period'){if(values.from>values.to){tell('Проверьте порядок дат.',true);return;}setStatisticsPeriod({preset:'custom',from:values.from,to:values.to});closeEditor();await refresh(false);return;}
    if(type==='transfer'){var accountSides=['from','to'].map(function(side){return (data.playerDirectory||[]).find(function(p){return p.room===values[side+'Room']&&p.playerId===String(values[side+'PlayerId']||'').trim();});});if(accountSides.some(function(p){return !p;})){tell('Сначала сохраните ID '+(!accountSides[0]?'отправителя в блоке «Откуда»':'получателя в блоке «Куда»')+' за выбранным игроком.',true);return;}if(values.transferRecipient==='auto')values.transferRecipient=accountSides[0].profileKey!==accountSides[1].profileKey||values.fromRoom===values.toRoom?'other':'self';if(values.transferRecipient!=='other'&&!(values.fromRoom==='X'&&values.toRoom==='X')&&accountSides[0].profileKey!==accountSides[1].profileKey){tell('Выбран перевод себе, но ID принадлежат разным игрокам. Выберите «По указанным ID» или «Другому игроку».',true);return;}var selectedPicker=form.querySelector('[data-transfer-side="from"]'),selectedKey=selectedPicker.dataset.profileKey,selectedPlayer=(data.playerDirectory||[]).find(function(p){return p.room+'|'+p.playerId===selectedKey||p.profileKey===selectedKey;});if(!selectedKey)selectedPicker.dataset.profileKey=accountSides[0].profileKey;else if(selectedPlayer&&selectedPlayer.profileKey===accountSides[0].profileKey)selectedPicker.dataset.profileKey=selectedPlayer.profileKey;else{tell('ID отправителя относится к другому игроку. Выберите отправителя заново по ID '+values.fromPlayerId+'.',true);return;}var transferAmount=parser.money(values.amount);if(!transferAmount){tell('Укажите корректную сумму.',true);return;}await save({action:'transfer',recipientMode:values.transferRecipient,profileKey:form.querySelector('[data-player-picker]').dataset.profileKey||'',playerName:values.playerName,amount:transferAmount,fromRoom:values.fromRoom,toRoom:values.toRoom,fromPlayerId:values.fromPlayerId,toPlayerId:values.toPlayerId,note:values.note});return;}
    if(type==='channel-operation'||type==='edit-channel-operation'){
      if(requiresChannelNote(form.dataset.channel,form.dataset.direction) && !String(values.note||'').trim()){
        tell('Укажите комментарий к приходу в разделе «Другое».',true);
        form.elements.note.focus();
        return;
      }
    }
    if(type==='edit-channel-operation'){var editAmount=parser.money(values.amount);if(!editAmount){tell('Укажите корректную сумму.',true);return;}var editParts=readPaymentAllocations(form,editAmount);if(editParts===null)return;await save({action:type,operationId:form.dataset.operation,channelId:form.dataset.channel,editVersion:Number(form.dataset.version),amount:editAmount,room:values.room,playerId:values.playerId,note:values.note,...(form.dataset.channel==='other'?{counterparty:values.counterparty}:{}),...(editParts?{allocations:editParts}:{})});return;}
    if(type==='channel-operation'){
      var channelAmount=parser.money(values.amount);if(!channelAmount){tell('Укажите корректную сумму.',true);return;}var channelParts=readPaymentAllocations(form,channelAmount);if(channelParts===null)return;await save({action:type,channelId:form.dataset.channel,direction:form.dataset.direction,amount:channelAmount,...(form.dataset.channel==='clubs'?{clubId:values.clubId}:{}),...(form.dataset.providerPayment?(form.dataset.channel==='mandarin'?{mandarinPaymentId:form.dataset.providerPayment}:form.dataset.channel==='cashera'?{casheraPaymentId:form.dataset.providerPayment}:form.dataset.channel==='robokassa'?{robokassaPaymentId:form.dataset.providerPayment}:{prodamusPaymentId:form.dataset.providerPayment}):{}),room:values.room,playerId:values.playerId,note:values.note,...(form.dataset.channel==='other'?{counterparty:values.counterparty}:{}),...(channelParts?{allocations:channelParts}:{})});return;}
    if(type==='void-channel-operation'){await save({action:type,operationId:form.dataset.operation,channelId:form.dataset.channel});return;}
    if(type==='parse'){review(parser.parse(values.raw));return;}
    if(type==='create'){
      if(values.paymentType==='usdt'){var walletWarning=parser.walletError(values.phone);if(walletWarning){tell(walletWarning,true);return;}values.wallet=values.phone.trim();values.phone='';}
      if(!['P21','X','Supr','PP'].includes(values.room)||!/^[a-zA-Z0-9_-]{1,64}$/.test(String(values.playerId||'').trim())){tell('Выберите рум и укажите ID игрока.',true);return;}
      if(values.paymentType!=='usdt'){var phoneWarning=parser.phoneError(values.phone);if(phoneWarning){tell(phoneWarning,true);return;}values.phone=parser.normalizePhone(values.phone);}
      values.playerId=values.playerId.trim();
      var total=parser.money(values.total);if(!total){tell('Укажите корректную сумму к выплате.',true);return;}
      if(values.linkPoker21Id){if(!form.querySelector('[name="confirmAccountLink"]').checked){tell('Подтвердите принадлежность аккаунтов одному игроку.',true);return;}values.confirmAccountLink=true;}
      if(!withdrawalPlayerLink(form,values))return;
      values.total=total;await save({action:'create',entry:values});
    }else if(type==='confirm-reservation'||type==='release-reservation'){var confirmedAmount;if(type==='confirm-reservation'){if(!editing||editor.hidden||!editor.contains(form)){tell('Форма подтверждения закрыта. Откройте нужную бронь заново.',true);return;}var confirmingEntry=data.entries.find(function(e){return e.id===form.dataset.entry;}),confirmingReservation=confirmingEntry&&(confirmingEntry.reservations||[]).find(function(r){return r.id===form.dataset.reservation;});var bound=reservationConfirmation;if(!bound||bound.form!==form||bound.version!==popupVersion||bound.generation!==generation||bound.entryId!==form.dataset.entry||bound.reservationId!==form.dataset.reservation||!confirmingReservation||confirmingReservation.confirmedAt||confirmingReservation.releasedAt||bound.amount!==confirmingReservation.amount){tell('Форма брони устарела. Откройте нужную бронь заново.',true);return;}confirmedAmount=confirmingReservation.channelId==='exchip'?parser.money(values.amount):bound.amount;if(!Number.isSafeInteger(confirmedAmount)||confirmedAmount<=0||confirmedAmount>bound.amount){tell('Укажите сумму выплаты больше нуля и не больше остатка брони.',true);return;}}if(type==='confirm-reservation'&&['owner','allfriends','sergeyMarina','romaPpc'].includes(values.paymentSource)){await save({action:type,entryId:form.dataset.entry,reservationId:form.dataset.reservation,amount:confirmedAmount,paymentSource:values.paymentSource});return;}var allocations;var rows=form.querySelectorAll('[data-allocation]');if(type==='confirm-reservation'&&rows.length>1){allocations=Array.from(rows).map(function(row){return {amount:parser.money(row.querySelector('[name^="allocationAmount"]').value),depositorId:row.querySelector('[name^="depositorId"]').value.trim(),depositorRoom:(row.querySelector('input[type="radio"]:checked')||{}).value};});var reservedEntry=data.entries.find(function(e){return e.id===form.dataset.entry;}),reserved=reservedEntry&&(reservedEntry.reservations||[]).find(function(r){return r.id===form.dataset.reservation;});if(allocations.some(function(r){return !r.amount;})||!reserved||allocations.reduce(function(sum,r){return sum+r.amount;},0)!==reserved.amount){tell('Сумма частей должна совпадать с суммой оплаты.',true);return;}}await save({action:type,entryId:form.dataset.entry,reservationId:form.dataset.reservation,...(type==='confirm-reservation'?{amount:confirmedAmount,...(confirmingReservation.channelId==='exchip'?{expectedReservationAmount:bound.amount}:{})}:{}),...(type==='confirm-reservation'?allocations?{allocations}:{depositorId:values.depositorId,depositorRoom:values.depositorRoom}:{})});
    }else if(type==='reserve'){var reservedAmount=parser.money(values.amount),reserveEntry=data.entries.find(function(e){return e.id===form.dataset.entry;});if(!reservedAmount||!reserveEntry||reservedAmount>reserveEntry.available){tell('Укажите сумму в пределах доступного остатка.',true);return;}await save({action:'reserve',entryId:reserveEntry.id,amount:reservedAmount,...(form.dataset.reservationChannel?{reservationChannel:form.dataset.reservationChannel}:{})});
    }else if(type==='delete'){await save({action:'delete',entryId:form.dataset.entry});
    }else if(type==='return'){var returnAmount=parser.money(values.amount),returnEntry=data.entries.find(function(e){return e.id===form.dataset.entry;});if(!returnAmount||!returnEntry||returnAmount>returnEntry.available){tell('Укажите возврат в пределах доступного остатка.',true);return;}await save({action:'return',entryId:returnEntry.id,amount:returnAmount,note:values.note});
    }else if(type==='void-return'){await save({action:'void-return',entryId:form.dataset.entry,returnId:form.dataset.return});
    }else if(type==='edit-phone'){
      var phoneError=parser.phoneError(values.phone),newPhone=parser.normalizePhone(values.phone);
      if(phoneError||!newPhone){tell(phoneError||'Укажите корректный телефон.',true);return;}
      await save({action:'edit-phone',entryId:form.dataset.entry,previousPhone:form.dataset.previousPhone,phone:newPhone});
    }else if(type==='add-amount'){
      var sum=parser.money(values.amount);if(!sum){tell('Проверьте добавляемую сумму.',true);return;}
      await save({action:'add-amount',entryId:form.dataset.entry,amount:sum,reason:values.reason});
    }else if(type==='void')await save({action:'void',entryId:form.dataset.entry,paymentId:form.dataset.payment});
  }
  window.pokerOpenDepositsDeepLink=function(){var target=document.getElementById('headerDepositsShortcutBtn');if(!target||target.hidden||target.disabled)return false;target.click();return true;};
  document.addEventListener('click',function(event){var target=event.target.closest('#headerDepositsShortcutBtn');if(target&&!target.hidden&&!target.disabled)open(target);});
})();
