// Home needs only the public monthly leaders. Load the ranking engine for details or recovery.
function homeRewardEscape(value) {
  return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function homeRewardLoadHall() {
  return Promise.resolve(window.pokerEnsureLazyDomains(["hall"]));
}

function homeRetryCupImage(event) {
  var image = event.target;
  if (!image.matches?.('.reward-ace__cup img, .home-cup-leaders__cup img')) return;
  var url = new URL(image.src);
  var attempt = Number(url.searchParams.get('cupRetry') || 0);
  if (attempt >= 2) {
    var fallback = document.createElement('span');
    fallback.textContent = '🏆';
    if (image.alt) fallback.setAttribute('aria-label', image.alt);
    image.replaceWith(fallback);
    return;
  }
  url.searchParams.set('cupRetry', String(attempt + 1));
  setTimeout(function () {
    if (image.isConnected && !image.naturalWidth) image.src = url.href;
  }, attempt ? 1500 : 250);
}

function hallFishRenderHomePlayerMonth(data, summary) {
  var root = document.getElementById('homePlayerMonth');
  if (!root || !data) return;
  if (document.getElementById('hallFishRatingModal')?.hidden === false) {
    // Only the latest update matters while the home rail is behind the hall.
    if (!root.pendingMonthRender) {
      document.addEventListener('poker:hall-fish-close', function () {
        var render = root.pendingMonthRender;
        delete root.pendingMonthRender;
        if (root.isConnected) render();
      }, {once:true});
    }
    root.pendingMonthRender = function () { hallFishRenderHomePlayerMonth(data, summary); };
    return;
  }
  root.addEventListener?.('error', homeRetryCupImage, true);
  var month = summary ? summary.month : hallFishCurrentAchievementMonth();
  var monthName = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'][Number(month.split('.')[0])-1];
  var player, hero;
  if (summary) {
    player = summary.player && {nick: summary.player, art: summary.playerArt};
    hero = summary.hero && {nick: summary.hero, art: summary.heroArt};
  } else {
    player = hallFishPlayerMonthSpec(data, month).rows[0];
    var heroSpec = hallFishAchievementSpecs(data).find(function(spec){return spec.key === 'dayHero';});
    hero = heroSpec && hallFishAchievementRowsForMonth(heroSpec, month)[0];
  }
  var rewards = [
    {key:'playerMonth',title:'Игрок месяца',bonus:hallFishPlayerMonthPrize(month),suit:'♠',leader:player,description:'Бонус за звание «Игрок месяца».'},
    {key:'dayHero',title:'Герой дня',bonus:'30 000',suit:'♥',leader:hero,description:'Больше всего званий «Герой дня» за месяц.'},
    {key:'threeRebuys',title:'Выиграть 3 турнира DV-ребай подряд',bonus:'25 000',suit:'♣',condition:'Три победы. Одна серия.',description:'Выиграть 3 турнира DV-ребай подряд. Бонус — 25 000 ₽.'},
    {key:'pokermankiKnockout',title:'Выбить ПокерМанки',bonus:'3 000',suit:'♦',description:'Выбей ПокерМанки после окончания регистрации в любом турнире вечера. Награда — билет за 3 000 ₽.'},
    {key:'collectSevenCups',title:'Собери все 7 кубков',bonus:'50 000',suit:'♠',condition:'По одному кубку за каждый день недели',description:'Займи первое место в турнире вечера каждого дня недели, с понедельника по воскресенье. Собери все 7 кубков первым и получи 50 000 ₽.'}
  ];
  var monthLabel = ['январе','феврале','марте','апреле','мае','июне','июле','августе','сентябре','октябре','ноябре','декабре'][Number(month.split('.')[0])-1];
  var heading = 'Награды клуба в ' + monthLabel;
  root.innerHTML = '<section class="home-reward-table" aria-label="'+heading+'"><header class="home-reward-table__heading"><span>Награды клуба</span><small>'+new Intl.DateTimeFormat('ru-RU', {month:'long'}).format(new Date(2000, Number(month.split('.')[0])-1, 1))+'</small></header><div class="home-reward-table__cards" tabindex="0" aria-label="Карты наград, прокрутка по горизонтали">'+rewards.map(function(reward,index){
    var knockout = reward.key === 'pokermankiKnockout';
    var hasConditions = knockout || Boolean(reward.condition);
    var heroSrc = reward.leader && (window.pokerGetClubNewsPersonalArt?.(reward.leader.nick) || reward.leader.art);
    var fallback = {src:'./assets/player-hall/standing-monkey-underwear-v1-240.webp',kind:'art'};
    var image = heroSrc ? {src:heroSrc,kind:'art'} : reward.leader ?
      (typeof hallFishLevelPlayerImage === 'function' ? hallFishLevelPlayerImage(reward.leader, fallback) : fallback) : null;
    var art = knockout ? '<span class="reward-ace__knockout-art"><img fetchpriority="low" src="./assets/reward-stage-boxing.webp" width="340" height="227" alt="ПокерМанки уворачивается от боксёрской перчатки" decoding="async"></span>' : image ? '<span class="reward-ace__hologram'+(image.kind==='avatar'?' reward-ace__hologram--avatar':'')+'"><img src="'+homeRewardEscape(image.src)+'" alt="Голограмма '+homeRewardEscape(reward.leader.nick)+'" decoding="async"></span>' : '<span class="reward-ace__symbol" aria-hidden="true">'+reward.suit+'</span>';
    if (reward.key === 'threeRebuys') {
      art = '<span class="reward-ace__knockout-art reward-ace__three-wins"><img fetchpriority="low" src="./assets/reward-stage-cups.webp" width="236" height="236" alt="Три кубка" decoding="async"></span>';
    }
    if (reward.key === 'collectSevenCups') {
      art = '<span class="reward-ace__cups" aria-hidden="true">' + HOME_TOURNAMENT_WEEK_ORDER.map(function(weekday) {
        return '<span class="reward-ace__cup"><img fetchpriority="low" src="' + playTournamentCupImage(weekday) + '" alt="" width="48" height="55" decoding="async"></span>';
      }).join('') + '</span>';
    }
    return '<button type="button" class="reward-ace'+(/[♥♦]/.test(reward.suit)?' reward-ace--red':'')+'" '+(hasConditions?'data-home-month-achievement="'+reward.key+'"':'data-home-reward-tab="'+reward.key+'"')+' title="'+homeRewardEscape(reward.title)+'" data-description="'+homeRewardEscape(reward.description)+'" aria-haspopup="dialog">'+
      '<span class="reward-ace__corner" aria-hidden="true">A<b>'+reward.suit+'</b></span><h3>'+(reward.key === 'threeRebuys' ? 'Три победы' : reward.title)+'</h3><span class="reward-divider" aria-hidden="true">◇</span>'+
      '<span class="reward-ace__bonus"><small>'+(knockout?'Билет за':'Бонус')+'</small><strong>'+reward.bonus+' <span>₽</span></strong></span>'+art+
      (knockout?'<span class="reward-ace__condition reward-ace__condition--knockout">В любом турнире вечера<br>после конца регистрации</span>':reward.condition?'<span class="reward-ace__condition">'+homeRewardEscape(reward.condition)+'</span>':'<span class="reward-ace__leader"><small>Лидер '+homeRewardEscape(monthName)+'</small><strong>'+(reward.leader?homeRewardEscape(reward.leader.nick):'Пока не определён')+'</strong></span>')+
      '<span class="reward-ace__action">'+(hasConditions?'Условия':'Рейтинг')+' <span aria-hidden="true">›</span></span></button>';
  }).join('')+'</div></section>'+
    '<dialog class="home-month-award-dialog" aria-labelledby="homeMonthAwardTitle"><form method="dialog"><button aria-label="Закрыть" autofocus>×</button></form><div class="home-month-award-dialog__art"></div><h2 id="homeMonthAwardTitle"></h2><p></p><section class="home-cup-leaders" hidden></section></dialog>';

}

function homeCupLeaders(history) {
  var players = new Map();
  HOME_TOURNAMENT_WEEK_ORDER.forEach(function (day) {
    (history?.[day]?.results || []).forEach(function ([, entries]) {
      entries.forEach(function ([place, nick]) {
        if (place !== 1) return;
        var name = normalizeWinterNick(nick);
        var key = name.normalize('NFKC').toLowerCase();
        if (!key) return;
        if (!players.has(key)) players.set(key, {name: name, days: new Set(), wins: 0});
        var player = players.get(key);
        player.days.add(day);
        player.wins++;
      });
    });
  });
  return Array.from(players.values()).sort(function (a, b) {
    return b.days.size - a.days.size || b.wins - a.wins || a.name.localeCompare(b.name, 'ru');
  }).slice(0, 10);
}

document.addEventListener('click', function(event) {
  var button = event.target.closest?.('#homePlayerMonth :is(.home-player-month__watch,[data-home-month-achievement],[data-home-reward-tab])');
  if (!button) return;
  if (button.dataset.homeMonthAchievement) {
    var dialog = document.querySelector('#homePlayerMonth .home-month-award-dialog');
    var art = button.querySelector('.reward-ace__three-wins, .reward-ace__knockout-art, .hall-fish-trophy-art');
    dialog.querySelector('.home-month-award-dialog__art').replaceChildren(...(art ? [art.cloneNode(true)] : []));
    dialog.querySelector('h2').textContent = button.title;
    dialog.querySelector('p').textContent = button.dataset.description;
    var leaders = dialog.querySelector('.home-cup-leaders');
    leaders.hidden = button.dataset.homeMonthAchievement !== 'collectSevenCups';
    if (!leaders.hidden) {
      dialog.querySelector('h2').innerHTML = '<strong>50 000 ₽</strong> за семь кубков';
      dialog.querySelector('p').textContent = 'Первым выиграй по одному турниру вечера за каждый день недели. При равном числе кубков выше игрок с большим числом побед.';
      var plural = new Intl.PluralRules('ru');
      var winLabels = {one: 'победа', few: 'победы', many: 'побед'};
      var rows = homeCupLeaders(window.HOME_TOURNAMENT_HISTORY_BY_WEEKDAY);
      leaders.innerHTML = '<h3>Топ-10 по кубкам</h3>' + (rows.length ? '<ol>' + rows.map(function (row, index) {
        var cups = HOME_TOURNAMENT_WEEK_ORDER.map(function (day) {
          var earned = row.days.has(day);
          var label = HOME_TOURNAMENT_WEEK_DAY_LABELS[day];
          return '<span class="home-cup-leaders__cup' + (earned ? ' is-earned' : '') + '"><img src="' +
            playTournamentCupImage(day) + '" alt="' + (earned ? 'Кубок получен' : 'Кубок не получен') + '"><small>' + label + '</small></span>';
        }).join('');
        return '<li><div class="home-cup-leaders__player"><span class="home-cup-leaders__rank">' + (index + 1) +
          '</span><b>' + homeRewardEscape(row.name) + '<small>' + row.wins + ' ' + winLabels[plural.select(row.wins)] + '</small></b><strong>' +
          row.days.size + ' / 7</strong></div><div class="home-cup-leaders__shelf">' + cups + '</div></li>';
      }).join('') + '</ol>' : '<p>Пока нет данных о победителях</p>');
    }
    dialog.showModal();
    return;
  }
  if (button.disabled) return;
  button.disabled = true;
  homeRewardLoadHall().then(function () {
    if (document.body.dataset.view !== 'home') return;
    hallFishActiveDayHeroMonth = hallFishCurrentAchievementMonth();
    var key = button.dataset.homeRewardTab;
    if (!key || key === 'playerMonth') window.openHallFishAchievementsModal();
    else window.openHallFishAchievementsModal(key);
  }).catch(function () {
    button.querySelector('.reward-ace__action').textContent = 'Повторить';
  }).finally(function () { button.disabled = false; });
});
function hallFishRefreshHomePlayerMonth() {
  var root = document.getElementById('homePlayerMonth');
  if (!root) return;
  if (typeof hallFishAchievementRowsCache !== "undefined" && hallFishAchievementRowsCache && !hallFishAchievementRowsCache.pendingExtras) {
    hallFishRenderHomePlayerMonth(hallFishAchievementRowsCache);
    return;
  }
  var url = (typeof getApiBase === 'function' ? getApiBase() : '') + '/api/club-honors?scope=home-month';
  var options = { credentials: 'omit' };
  return (typeof pokerFetchWithTimeout === 'function' ? pokerFetchWithTimeout(url, options, 4500) : fetch(url, options))
    .then(function(response) {
      if (!response.ok) throw Error('Monthly summary unavailable');
      return response.json();
    }).then(function(summary) {
      if (!summary?.ok || !/^\d{2}\.\d{4}$/.test(summary.month) ||
          typeof summary.player !== 'string' || typeof summary.hero !== 'string') throw Error('Invalid monthly summary');
      if (typeof hallFishAchievementRowsCache === "undefined" || !hallFishAchievementRowsCache || hallFishAchievementRowsCache.pendingExtras) {
        hallFishRenderHomePlayerMonth({}, summary);
      }
    }).catch(function() {
      return homeRewardLoadHall().then(function () { return hallFishLoadAchievementRows(); }).then(hallFishRenderHomePlayerMonth);
    }).catch(function() {
    var status = root.querySelector('[role="status"] .hall-fish-player-month__status');
    if (status) status.textContent = 'Лидер временно недоступен. Нажмите «Смотреть»';
  });
}
function homeRewardStart() {
  window.homeRewardRailStarted = true;
  window.addEventListener('online', hallFishRefreshHomePlayerMonth);
  return hallFishRefreshHomePlayerMonth();
}



function hallFishPlayerMonthPrize(month) {
  return month === "12.2026" || month === "all" ? "30 000" : "25 000";
}
