// Stable IDs for untagged launch destinations. Never store invite codes or private URL arguments.
(function () {
  const destinations = [
    ["d1ec0001", "home", "Главная"],
    ["d1ec0002", "hands", "Раздачи"],
    ["d1ec0003", "villa", "Вилла"],
    ["d1ec0004", "garage", "Гараж"],
    ["d1ec0005", "news", "Новости"],
    ["d1ec0006", "club_news", "Новости клуба"],
    ["d1ec0007", "friend_news", "Новости друзей"],
    ["d1ec0008", "profile_friends", "Друзья"],
    ["d1ec0009", "raffles", "Розыгрыши"],
    ["d1ec000a", "tournament_bet", "Ставка на себя"],
    ["d1ec000b", "club_guestbook_reviews", "Отзывы"],
    ["d1ec000c", "club_guestbook_complaints", "Книга жалоб"],
    ["d1ec000d", "club_guestbook_suggestions", "Предложения"],
    ["d1ec000e", "daily_poker", "Раздача дня"],
    ["d1ec000f", "daily_prediction", "Прогноз дня"],
    ["d1ec0010", "private_cash", "Приватный кеш"],
    ["d1ec0011", "sng_champions", "СНГ"],
    ["d1ec0012", "club_charter", "Устав клуба"],
    ["d1ec0013", "club_choice_vote", "Голосование клуба"],
    ["d1ec0014", "vpn_proxy", "VPN и прокси"],
    ["d1ec0015", "gazette", "Газета"],
    ["d1ec0016", "video_lessons", "Видеоуроки"],
    ["d1ec0017", "vl_reviews_nikolay", "Отзывы учеников"],
    ["d1ec0018", "learn_play_hub", "Научиться играть"],
    ["d1ec0019", "poker_task_mtt", "Покерные задачи"],
    ["d1ec001a", "club_tasks", "Задания клуба"],
    ["d1ec001b", "equilator", "Эквилятор"],
    ["d1ec001c", "winter_rating", "Зимний рейтинг"],
    ["d1ec001d", "spring_rating", "Весенний рейтинг"],
    ["d1ec001e", "spring_rating_league_1", "Весенний рейтинг · Лига 1"],
    ["d1ec001f", "spring_rating_league_2", "Весенний рейтинг · Лига 2"],
    ["d1ec0020", "summer_rating", "Летний рейтинг"],
    ["d1ec0021", "summer_rating_league_1", "Летний рейтинг · Лига 1"],
    ["d1ec0022", "summer_rating_league_2", "Летний рейтинг · Лига 2"],
    ["d1ec0023", "hall_fame_top2026", "Зал славы"],
    ["d1ec0024", "hall_fame_legends", "Зал славы · Легенды"],
    ["d1ec0025", "hall_fame_cups", "Зал славы · Кубки"],
    ["d1ec0026", "hall_fame_photos", "Зал славы · Фото"],
    ["d1ec0027", "hall_fame_achievements", "Зал славы · Достижения"],
    ["d1ec0028", "hall_fame_shame", "Зал славы · Доска позора"],
    ["d1ec0029", "streams", "Стримы"],
    ["d1ec002a", "streams_delayed", "Стримы · отложенные"],
    ["d1ec002b", "download", "Скачать PWA"],
    ["d1ec002c", "download_poker21", "Скачать Poker21"],
    ["d1ec002d", "download_xpoker", "Скачать Xpoker"],
    ["d1ec002e", "download_pppoker", "Скачать PPPoker"],
    ["d1ec002f", "download_supremapoker", "Скачать Supremapoker"],
    ["d1ec0030", "cashout", "Касса"],
    ["d1ec0031", "transfers", "Переводы"],
    ["d1ec0032", "profile", "Профиль"],
    ["d1ec0033", "schedule", "Расписание"],
    ["d1ec0034", "bonus_game", "Игра · Найди туза"],
    ["d1ec0035", "plasterer_game", "Игра · Переедь Штукатура"],
    ["d1ec0036", "cooler_game", "Игра · Кулер"],
    ["d1ec0037", "club_chat", "Чат клуба"],
    ["d1ec0038", "club_reviews", "Отзывы клуба"],
    ["d1ec0039", "chess", "Шахматы"],
    ["d1ec003a", "nards", "Нарды"],
    ["d1ec003b", "billiards", "Бильярд"],
    ["d1ec003c", "games_hall", "Игровой зал"],
    ["d1ec003d", "games_chess", "Игровая комната"],
    ["d1ec003e", "cooler_flight", "Вылет Кулера"],
    ["d1ec003f", "table_alerts_game", "Настройки уведомлений об играх"],
    ["d1ec0040", "table_alerts_player", "Настройки уведомлений об игроках"],
  ];
  const bySlug = new Map(), byRoute = new Map();
  for (const [slug, route, label] of destinations) {
    bySlug.set(slug, {route, label});
    byRoute.set(route, slug);
  }
  function directSlug(raw) {
    const route = String(raw || "").trim().replace(/__ref_ID\d{6}$/i, "").toLowerCase();
    if (byRoute.has(route)) return byRoute.get(route);
    const groups = [
      [/^player_profile_/, "profile"], [/^cooler_duel_/, "cooler_flight"],
      [/^(?:rating_|winter_rating_)/, "winter_rating"], [/^stream$|^\d{6}$/, "streams"],
      [/^hall_fame$|^(?:hall|blog)_top15$/, "hall_fame_top2026"], [/^vl_reviews_/, "vl_reviews_nikolay"],
      [/^hand_/, "hands"], [/^(?:club_feed|club_news)(?:_|$)/, "club_news"],
      [/^news_/, "news"], [/^review_/, "club_reviews"], [/^club_chat_dm/, "club_chat"],
      [/^(?:r_|raffle_|raffles_)/, "raffles"], [/^streams?_/, "streams"],
      [/^tournament_bet_/, "tournament_bet"], [/^poker_task_/, "poker_task_mtt"],
      [/^hall_fame_/, "hall_fame_top2026"], [/^billiards_|^create_billiards$/, "billiards"],
      [/^(?:nards_|create_short|create_long)/, "nards"], [/^create_chess$/, "chess"],
      [/^board_/, "games_hall"], [/^vpn_proxy_/, "vpn_proxy"], [/^club_choice_vote_/, "club_choice_vote"],
      [/^summer_rating_/, "summer_rating"], [/^spring_rating_/, "spring_rating"],
      [/^download_/, "download"], [/^video_lessons_/, "video_lessons"]
    ];
    for (const [pattern, target] of groups) if (pattern.test(route)) return byRoute.get(target);
    return "";
  }
  if (typeof module !== "undefined" && module.exports) module.exports = {bySlug, directSlug};
  else window.pokerDirectLinkSlug = directSlug;
})();
