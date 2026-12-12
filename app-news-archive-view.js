window.pokerCreateNewsArchiveView = function (esc, clubProfileForNick, eventDateLabel) {
  "use strict";
  function clubSngWinnerPosts(rows) {
    return (Array.isArray(rows) ? rows : []).map(function (tournament) {
      var date = String(tournament && tournament.completedAt || "");
      if (!Number.isFinite(Date.parse(date))) return null;
      var winners = (Array.isArray(tournament.winners) ? tournament.winners : []).filter(function (winner) {
        return Number(winner && winner.place) === 1;
      });
      if (!winners.length) return null;
      function name(winner) {
        return String(winner.pokerPlusNickname || winner.nick || winner.displayName || "Игрок");
      }
      var championNames = winners.map(name).join(" и ");
      var podium = (tournament.winners || []).filter(function (winner) {
        return Number(winner.place) >= 1 && Number(winner.place) <= 3;
      }).sort(function (a, b) { return Number(a.place) - Number(b.place); });
      var title = String(tournament.title || "СНГ-турнир");
      var winnerCard = typeof window.pokerRenderSngArchivedWinner === "function" ? window.pokerRenderSngArchivedWinner({
        title: title,
        winnerName: championNames,
        winnerMembers: winners.length > 1 ? winners : [],
      }) : "<h3>" + esc(title) + "</h3><strong>" + esc(championNames) + "</strong>";
      return { date: date, html: '<article class="home-news-sng-archive" data-club-sng-winner="' + esc(date + ":" + title) + '">' +
        winnerCard + '<ol class="home-news-achievement__list">' + podium.map(function (winner) {
          return '<li value="' + Number(winner.place) + '"><b>' + esc(name(winner)) + '</b></li>';
        }).join("") + '</ol>' + (winners.length === 1 && typeof window.pokerGarageNewsShowcaseHtml === 'function' ? window.pokerGarageNewsShowcaseHtml({type:'achievement'}, (clubProfileForNick(name(winners[0])) || {}).id) : '') + '</article>' };
    }).filter(Boolean);
  }

  function clubAchievementPosts() {
    var newsArt = { first: "news-category-first-poker21-v2.webp", personal: "news-category-personal-poker21-v2.webp", milestone: "news-category-milestone-poker21-v2.webp", big: "news-category-big-poker21-v2.webp", record: "news-category-record-poker21-v2.webp", series: "news-category-series-poker21-v2.webp", weekly: "news-category-weekly-poker21-v2.webp" };
    var titles = { record: "Рекорд недели", first: "Первые победы", series: "Серия побед", big: "Крупные заносы дня", personal: "Новые личные рекорды", milestone: "Рубеж по призовым", weekly: "Итоги турнирной недели" };
    function rub(n) { return Number(n || 0).toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " ₽"; }
    function period(item) { return item.start.split('-').reverse().join('.') + ' — ' + item.end.split('-').reverse().join('.'); }
    return ((window.pokerClubNewsArchive || {}).achievementNews || []).map(function (post) {
      var items = post.items || [], first = items[0];
      if (!first || !titles[post.kind]) return null;
      return { date: post.date, render: function () {
        var lead, detail;
        if (post.kind === "weekly" || post.kind === "record") {
          lead = post.kind === "weekly" ? rub(first.total) + ' призовых · ' + first.first + ' побед' : first.top[0].nick + ' — ' + rub(first.top[0].reward);
          detail = '<p>' + esc(period(first) + ' · ' + first.paid + ' попаданий в деньги · ' + first.players + ' игроков') + '</p>' +
            '<p>' + esc('Заносов 50–99 тыс. ₽: ' + first.big50 + ' · 100 тыс. ₽+: ' + first.big100) + '</p><ol class="home-news-achievement__list">' + first.top.map(function (r) {
              return '<li><b>' + esc(r.nick + ' — ' + rub(r.reward)) + '</b><small>' + esc(r.date + ' · ' + r.tournament + ' · ' + r.place + '-е место') + '</small></li>';
            }).join('') + '</ol>';
        } else {
          lead = post.kind === "series" ? first.nick + ' · ' + first.wins + ' первых мест за неделю' :
            post.kind === "milestone" ? first.nick + ' · ' + rub(first.threshold) + ' суммарных призовых' : first.nick + ' — ' + rub(first.reward);
          if (items.length > 1) lead += ' · ещё ' + (items.length - 1);
          detail = '<ul class="home-news-achievement__list">' + items.map(function (r) {
            var result = post.kind === 'series' ? r.wins + ' побед · ' + rub(r.reward) : post.kind === 'milestone' ? 'Рубеж ' + rub(r.threshold) + ' · всего ' + rub(r.total) : rub(r.reward);
            var context = post.kind === 'series' ? period(r) : r.date + ' · ' + r.tournament + ' · ' + r.place + '-е место';
            if (post.kind === 'personal') context += ' · прежний рекорд ' + rub(r.previous);
            return '<li><b>' + esc(r.nick + ' — ' + result) + '</b><small>' + esc(context) + '</small></li>';
          }).join('') + '</ul>';
        }
        var leadNick = post.kind === "record" || post.kind === "weekly" ? first.top[0].nick : first.nick;
        var prominentNick = post.kind !== 'weekly' ? leadNick : '';
        if (prominentNick && lead.indexOf(prominentNick) === 0) lead = lead.slice(prominentNick.length).replace(/^\s*[—·]\s*/, '');
        var profile = clubProfileForNick(leadNick);
        var playerHtml = typeof window.pokerGarageNewsShowcaseHtml === 'function'
          ? window.pokerGarageNewsShowcaseHtml({type:'achievement'}, profile && profile.id, {inline:true,nick:leadNick}) : '';
        var label = post.kind === 'weekly' || post.kind === 'record' ? period(first) : 'Турнирные достижения';
        return '<article class="home-friend-news-modal__editorial home-news-achievement" data-club-achievement="' + esc(post.id) + '"><div class="home-news-achievement__preview"><div class="home-news-achievement__copy"><small>' + esc(label) + '</small>' + (prominentNick ? '<div class="home-news-achievement__nick">' + esc(prominentNick) + '</div>' : '') + '<h3>' + esc(titles[post.kind]) + '</h3><p class="home-news-achievement__lead">' + esc(lead) + '</p></div>' + playerHtml + '</div>' +
          '<details data-month-ranking="' + esc(post.id) + '"><summary>' + (post.kind === 'record' ? 'Топ-5 недели' : 'Посмотреть результаты') + '<span aria-hidden="true">⌄</span></summary>' + detail +
          '</details></article>';
      } };
    }).filter(Boolean);
  }

  var clubRankingsMonth = "";
  document.addEventListener("change", function (event) {
    if (!event.target.matches("[data-club-rankings-month]")) return;
    clubRankingsMonth = event.target.value;
    var card = event.target.closest(".home-news-pinned-rankings");
    if (card) card.outerHTML = clubPinnedRankingsHtml();
  });

  function clubPinnedRankingsHtml() {
    var news = window.POKER_CLUB_NEWS_DATA || {};
    var months = (window.pokerClubNewsArchive || {}).monthlySummaries || {};
    if (clubRankingsMonth && !months[clubRankingsMonth]) clubRankingsMonth = "";
    var data = clubRankingsMonth ? months[clubRankingsMonth] : news.allTimeSummary;
    function monthLabel(month) { return new Date(month + "-02T12:00:00").toLocaleDateString("ru-RU", { month: "long", year: "numeric" }); }
    var filter = '<label class="home-news-rankings-filter">Период <select data-club-rankings-month aria-label="Месяц рейтинга"><option value="">За всё время</option>' + Object.keys(months).sort().reverse().map(function (month) {
      return '<option value="' + esc(month) + '"' + (month === clubRankingsMonth ? ' selected' : '') + '>' + esc(monthLabel(month)) + '</option>';
    }).join('') + '</select></label>';

    if (!data || !data.topTotals || !data.topTotals.length) return "";
    function ranking(title, rows, single) {
      return '<details data-month-ranking="all-time-' + (single ? 'wins' : 'totals') + '"><summary>' + title + '<span aria-hidden="true">⌄</span></summary><ol class="home-news-achievement__list">' + rows.map(function (row) {
        return '<li><b>' + esc(row.nick + ' — ' + Number(row.reward).toLocaleString('ru-RU', { maximumFractionDigits: 2 }) + ' ₽') + '</b>' +
          (single ? '<small>' + esc(row.date + ' · ' + row.tournament + ' · ' + row.place + '-е место') + '</small>' : '') + '</li>';
      }).join('') + '</ol></details>';
    }
    return '<aside class="home-friend-news-modal__editorial home-news-achievement home-news-pinned-rankings" aria-label="Закреплённая статистика клуба"><small>📌 ЗАКРЕПЛЕНО · ' + esc(clubRankingsMonth ? monthLabel(clubRankingsMonth) : data.from + ' — ' + data.to) + '</small><h3>Топ-10 заносов клуба</h3><p class="home-news-achievement__lead">' + esc(clubRankingsMonth ? 'Результаты за ' + monthLabel(clubRankingsMonth) : 'За весь доступный период турнирных отчётов') + '</p>' + filter +
      ranking('Топ-10 по общей сумме призовых', data.topTotals, false) +
      ranking('Топ-10 разовых заносов', data.topWins, true) + '</aside>';
  }

  function clubSeptemberResultsHtml(monthKey, monthLabel) {
    var summary = (window.pokerClubNewsArchive || {}).monthlySummaries;
    var data = summary && summary[monthKey || "2026-09"];
    if (!data) return "";
    function rub(value) { return Number(value || 0).toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " ₽"; }
    function metric(value, label) { return '<div><strong>' + esc(value) + '</strong><span>' + esc(label) + '</span></div>'; }
    function leadersPreview() {
      var art = { "Em13!!": "sticker-previews/league1/em13-kubok-moy.webp", "ПокерМанки": "summer-rating-player-pokermanki-v3.webp", "Ваар": "summer-rating-player-waaar.webp", "Luck_is_Suck": "club-news-personal/luck-is-suck-personal-cutout.webp" };
      return '<div class="home-news-month-results__leaders"><small>ТОП-3 ПО СУММЕ ПРИЗОВЫХ</small><div class="home-news-month-results__podium">' + data.topTotals.slice(0, 3).map(function (player, index) {
        return '<div class="home-news-month-results__leader"><span class="home-news-month-results__place">' + (index + 1) + '</span>' +
          (art[player.nick] ? '<img src="./assets/' + art[player.nick] + '" alt="" aria-hidden="true" loading="lazy">' : '') +
          '<b>' + esc(player.nick) + '</b><strong>' + esc(rub(player.reward)) + '</strong></div>';
      }).join('') + '</div><div class="home-news-month-results__best"><img src="./assets/achievement-trophy-big100-v1.webp?v=20261001-news" alt="" aria-hidden="true" onerror="this.onerror=null;this.src=\'./assets/home-tournament-trophy-button-v1.webp?v=20261001-news\'"><div><small>КРУПНЕЙШИЙ ЗАНОС</small><b>' + esc(data.topWins[0].nick) + '<strong>' + esc(rub(data.topWins[0].reward)) + '</strong></b></div></div></div>';
    }
    return '<article class="home-friend-news-modal__editorial home-news-month-results">' +
      '<h3>Итоги ' + esc(monthLabel || 'сентября') + '</h3><div class="home-news-month-results__total"><strong>' + esc(rub(data.totalReward)) + '</strong><span>Общий выигрыш в турнирах</span></div>' +
      '<p class="home-news-month-results__highlights">' + esc(data.firstPlaces) + ' побед · ' + esc(data.paidFinishes) + ' призовых финиша</p>' +
      leadersPreview() +
      '<div class="home-news-month-results__metrics">' + metric(data.big50, 'Заносов 50–99 тыс. ₽') + metric(data.big100, 'Заносов 100 тыс. ₽+') +
        metric(data.firstPlaces, 'Первых мест') + metric(data.podiums, 'Финишей в топ-3') + metric(data.paidFinishes, 'Попаданий в деньги') + metric(data.players, 'Игроков с призовыми') + '</div>' +
      '</article>';
  }

  return function renderArchive(clubSngNewsRows, limit) {
    // Tournament winner posts are loaded from completed SNG results.
    var editorialPosts = [
      { date: "2026-11-01T13:00:00", html: clubSeptemberResultsHtml("2026-10", "октября") },
      { date: "2026-10-01T13:00:00", html: clubSeptemberResultsHtml() },
      { date: "2026-10-01T12:00:00", html: '<aside class="home-friend-news-modal__hero-month-result" aria-label="Итоги Героя дня за сентябрь">' +
      '<img src="./assets/summer-rating-player-pokermanki-v3.webp" alt="ПокерМанки">' +
      '<div><small>ИТОГИ СЕНТЯБРЯ · ГЕРОЙ ДНЯ</small><h3>ПокерМанки</h3>' +
      '<strong>Приз 25 000 ₽</strong><p>Герой дня 3 раза · выигрыши 400 238,45 ₽</p>' +
      '<span>Октябрь уже запущен · новый приз <b>35 000 ₽</b></span></div></aside>' },
      { date: "2026-09-28T12:00:00", html:
        '<article class="home-friend-news-modal__editorial"><small>POKER21 · МТТ · ДВЕ ЛИГИ</small>' +
        '<h3 class="home-news-mtt-title">Стартовал МТТ-лидерборд на 700 000 ₽</h3>' +
        '<p>На Poker21 запущен новый МТТ-лидерборд на три месяца. Игроки соревнуются по лигам за общий призовой фонд 700 000 ₽.</p>' +
        '<img src="./assets/home-mtt-leaderboard-winners.webp" alt="Победители прошлого МТТ-лидерборда Poker21">' +
        '<p>Победители прошлого лидерборда Poker21: <b>ПокерМанки — 250 000 ₽</b>, <b>Ваар — 150 000 ₽</b>, <b>Кулер — 100 000 ₽</b>. Поздравляем чемпионов и желаем удачи участникам нового сезона!</p></article>' }
    ];
    editorialPosts = editorialPosts.concat(clubAchievementPosts(), clubSngWinnerPosts(clubSngNewsRows)).sort(function (a, b) { return b.date.localeCompare(a.date); });
    return clubPinnedRankingsHtml() + editorialPosts.slice(0, limit).map(function (post) {
      return '<section class="home-friend-news-modal__day-group"><div class="home-friend-news-modal__date"><span>' +
        esc(eventDateLabel(post.date, true)) + '</span></div>' + (post.render ? post.render() : post.html) + '</section>';
    }).join('') + (editorialPosts.length > limit ? '<button type="button" data-archive-more>Показать ещё</button>' : '');
  };
};
