/* Mount the existing game on home; keep one table and one server play handler. */
(function () {
  'use strict';
  var pending=null, ready=false, dialog=null;
  function activeHome(){return !!document.querySelector('[data-view="home"].view--active');}
  // Start the first authenticated check while the table assets are still loading.
  var firstStatus=null;
  function startStatus(){
    if(firstStatus || window.initDailyPoker || typeof pokerApiHasCredential!=='function' ||
       !pokerApiHasCredential() || typeof getApiBase!=='function' ||
       typeof pokerRafflesApiQueryLeading!=='function')return;
    var base=getApiBase();
    if(!base)return;
    var url=base+'/api/promo/daily-poker/status'+pokerRafflesApiQueryLeading();
    var entry={url:url,at:Date.now()};
    entry.promise=fetch(url,{cache:'no-store'}).then(function(response){
      entry.receivedAt=Date.now();
      return response;
    });
    // The consumer attaches after lazy loading, possibly after a network error.
    entry.promise.catch(function(){});
    firstStatus=entry;
  }
  window.pokerTakeFirstDealStatus=function(url){
    var entry=firstStatus;
    firstStatus=null;
    return entry && entry.url===url && Date.now()-entry.at<30000 ? entry : null;
  };
  function mount(){
    var host=document.querySelector('[data-home-daily-mount]');
    if(!host||!activeHome())return Promise.resolve();
    if(pending)return pending;
    if(ready){host.setAttribute('aria-busy','false');window.pokerMountDailyPokerTable(host);window.initDailyPoker();return Promise.resolve();}
    var loading=document.getElementById('homeDealLoading');
    if(loading&&host.querySelector('[data-home-daily-retry]'))loading.hidden=false;
    startStatus();
    pending=Promise.all([
      window.pokerEnsureViewHtml?window.pokerEnsureViewHtml('daily-poker'):Promise.resolve(),
      window.pokerEnsureViewStyles?window.pokerEnsureViewStyles('daily-poker'):Promise.resolve(),
      window.pokerEnsureViewScripts?window.pokerEnsureViewScripts('daily-poker'):Promise.resolve()
    ]).then(function(){
      if(typeof window.pokerMountDailyPokerTable!=='function')throw Error('Игра пока недоступна');
      ready=true;
      if(!activeHome())return;
      window.pokerMountDailyPokerTable(host);
      host.setAttribute('aria-busy','false');
      window.initDailyPoker();
    }).catch(function(){
      firstStatus=null;
      if(loading)loading.hidden=true;
      host.setAttribute('aria-busy','false');
      host.innerHTML='<p class="home-daily-poker__loading">Не удалось подготовить стол.</p><button type="button" data-home-daily-retry>Попробовать ещё раз</button>';
    }).finally(function(){pending=null;});
    return pending;
  }
  function rules(){
    if(!dialog){dialog=document.createElement('dialog');dialog.className='home-daily-rules';dialog.setAttribute('aria-label','Правила раздачи дня');document.body.appendChild(dialog);}
    // Use the live prize list as the source, so home never invents different rewards.
    var prizes=document.querySelector('[data-view="daily-poker"] .daily-poker__prizes');
    var rows=prizes?Array.from(prizes.children).map(function(li){var row=document.createElement('li');row.textContent=li.getAttribute('aria-label')||li.textContent;return row;}):[];
    dialog.classList.remove('has-prize-art');
    dialog.innerHTML='<div class="daily-prize-sheet"><div class="daily-prize-copy"><h2 tabindex="-1" autofocus>Раздача дня</h2><p>Бесплатная попытка раз в 24 часа</p><ul></ul><p>Карманная карта должна собрать или усилить комбинацию. Одного кикера недостаточно.</p><p>1 бонус = 1 ₽. Обмен через менеджера на билеты от 300 ₽.</p></div><button type="button" data-home-daily-close aria-label="Закрыть правила">×</button><a href="#daily-poker" data-view-target="daily-poker" data-home-daily-details>Победители и подробности →</a></div>';
    var list=dialog.querySelector('ul');
    rows.forEach(function(row){list.appendChild(row);});
    if(!rows.length)list.textContent='Не удалось загрузить список призов. Откройте подробности.';
    // The supplied artwork includes the prize amounts. Prefer live text if they change.
    var pictured=[
      "Роял-флеш, билет за 10 000 рублей",
      "Стрит-флеш, билет за 3 000 рублей",
      "Каре, билет за 800 рублей",
      "Фулл-хаус, билет за 300 рублей",
      "Флеш или стрит, 50 рублей бонус и дополнительная попытка",
      "Сет, дополнительная попытка"
];
    if(rows.length===pictured.length && rows.every(function(row,i){return row.textContent===pictured[i];})){
      var sheet=dialog.querySelector('.daily-prize-sheet');
      var image=new Image();
      image.alt='';
      image.hidden=true;
      image.onload=function(){
        if(!sheet.isConnected)return;
        image.hidden=false;
        dialog.classList.add('has-prize-art');
        dialog.scrollTop=0;
      };
      sheet.prepend(image);
      image.src='./assets/home-daily-prizes-velvet-mobile.webp';
    }
    if(!dialog.open)dialog.showModal();
  }
  document.addEventListener('click',function(e){
    if(e.target.closest('[data-home-daily-retry]'))mount();
    if(e.target.closest('[data-home-daily-rules]')){mount().then(rules);}
    if(e.target.closest('[data-home-daily-close],[data-home-daily-details]')&&dialog)dialog.close();
  });
  window.pokerMountHomeDailyPoker=mount;
  function start(){
    var home=document.querySelector('.view[data-view="home"]');if(!home)return;
    new MutationObserver(function(){if(activeHome())mount();}).observe(home,{attributes:true,attributeFilter:['class']});
    mount();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
