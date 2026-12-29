# Two Aces · карта экранов и переходов

Срез 27643d113. [Обзор](TWO_ACES_PROJECT.md) · [Статусы](FEATURE_MATRIX.md) · [Пути игрока](USER_FLOWS.md)

## Дерево входов

```text
Telegram / браузер / установленная PWA / ссылка из уведомления
  ├─ проверка сессии → действующая → целевой экран
  ├─ знакомство → гостевой просмотр → запрос входа при действии
  └─ авторизация → разрешение аккаунта → восстановление цели / главная
       ├─ Главная (home) → карточки, меню, календарь и уведомления
       ├─ Играть (download) → турнир вечера, установка, обучение, доски
       ├─ Вилла (диалог) → сохранённая комната / Дом
       ├─ Победы клуба (my-summary) → игрок, достижение, рейтинг
       └─ Профиль (profile) → друзья, Poker21, настройки, приложения
```

Вход не обязательно проходит через home. Для deep link сначала проверить `app-home-deeplinks.js`, `app-pwa-open-handlers.js`, `app-chat-push-open.js`, затем `app-view-router.js`. «Назад» внутри подстраницы и закрытие полноэкранного диалога имеют разную область действия. Переключение внутренних вкладок может не менять URL.

## Полная таблица ключей представлений

|Ключ|Вход и действия|Куда ведёт или как вернуться|Основные обработчики|
|---|---|---|---|
|home|Нижняя навигация, возврат, старт. Карточка дня, крутка, бонусы, розыгрыши, новости, бесплатные турниры, награды, оповещения|Целевой раздел, подробности в окне, меню, чат или внешний переход|app-home-init.js, app-home-widgets-bootstrap.js, app-home-club-info-modals.js|
|download|«Играть». Вечер, площадки, информация об установке и клубе|Внутренние data-download-page, переход в приложение, копирование и приглашение, обучение и игры|app-view-router.js → setDownloadPage, app-play-flow.js|
|profile|Нижняя навигация. Свой профиль, вкладки, настройки, аватар и поделиться|Вилла, профиль друга, Poker21, информация, учётная запись, дополнительные приложения|app-profile.js, app-profile-detail-modals.js|
|my-summary|«Победы клуба». Сводка и лента|Карточка результата, реакции, статистика, игрок и переход к рейтингу|app-my-summary.js, app-news-reaction-dialogs.js|
|chat|Чат, уведомление, контакт|Общий, личный или групповой диалог → контекстное меню или профиль → список|app-chat-bootstrap.js, app-chat-open-shell.js|
|raffles|Блок розыгрышей или ссылка|Активные, завершённые, условия, подтверждение, приз и администрирование|app-raffles.js, app-raffles-active-view.js, app-raffles-completed.js|
|daily-poker|«Раздать», ссылка или напоминание|Требования → стол → результат → повтор, поделиться, победители, напоминание, назад|app-home-daily-poker.js, app-daily-poker.js|
|schedule|Расписание|Выбор события → подробности, напоминание, поделиться|html-fragments/schedule.html, app-tournament-day.js|
|hall-of-fame|Зал славы|Архив и сезонные рейтинги, карточки достижений|app-hall-fame.js, app-hall-trophies.js|
|winter-rating|История зимнего сезона|Период, таблица и статистика → назад|app-rating-winter-runtime.js|
|spring-rating|Архив весны|Месяц и лига → строка рейтинга → карточка|app-rating-spring-runtime.js, app-rating-spring-season.js|
|summer-rating|Летняя система рейтинга и подключённые месяцы|Лига, период, топ, подробности|app-rating-summer-runtime.js, app-rating-summer-season.js|
|learn-play-hub|«Научиться играть»|Уроки, задачи и вспомогательные инструменты|html-fragments/learn-play-hub.html, app-view-router.js|
|poker-tasks|Выбор задачи|Решение → разбор → следующая задача|app-home-tasks.js, app-club-tasks.js|
|video-lessons|Список уроков|Глава → доступ, покупка или плеер → отзыв|app-video-lessons.js, app-video-lessons-modals.js|
|equilator|Инструмент профиля|Ввод карт → результат → очистить / вернуться|app-equilator.js|
|streams|Карточка приложения или отдельный вход|Список и плеер, режим просмотра, выход|app-streams.js|
|club-reviews|Отзывы|Список, создание и действия с доступной записью|app-club-reviews.js|
|bonus-game|Карточная промоигра|Выбор карты, результат, остаток попыток|app-games.js → initBonusGame|
|cooler-game|Карточный «Кулер»|Открыть карту → результат|app-games.js → initCoolerGame|
|plasterer-game|Карточная тренировка|Сдать руки → показать улицы и шансы → вскрыть / повторить|app-games.js → initPlastererGame|
|cooler-flight|Сцена полёта|Старт, полёт, результат, просмотр, дуэль|app-cooler-flight.js|
|monkey-race|Гоночная сцена|Заезд, кампания, результат, переход к настройкам|app-monkey-race.js|
|cashout|Финансовое меню|Инструкции, выбор сценария вывода, переход к обслуживанию|app-cashout.js|
|transfers|Переводы|Активные, мои, закрытые → карточка заявки → действие по статусу|app-transfers.js|
|admin-bonuses|Служебное меню|Поиск, баланс, выдача, журнал|app-admin-bonuses.js|
|player-crm|Служебное меню|Период → сегмент → игрок → отчёт и коммуникация|app-player-crm.js, app-player-crm-runtime.js|
|keyboard-lab|Диагностический экран|Проверка виртуальной клавиатуры и видимой области|index.html, app-webview-keyboard.js|

## Вилла и вложенные пространства

```text
Свои (lounge) ⇄ Дом и достижения (hall) ⇄ Гараж (garage)
                         │                     ├→ Гостиная (living)
                         ├→ столик             └⇄ Бильярдная (billiards)
                         ├→ гардероб                     ⇅
                         └→ витрина кубков           Гостиная
```

Диаграмма показывает пользовательские связи, не координаты изображений. См. `app-player-hall.js`, функции с data-hall-space и data-hall-garage. Не путать lounge со столами living, а hall — со страницей hall-of-fame.

|Контекст|Действие и результат|Логика|
|---|---|---|
|Вход|Ожидание стилей и данных, заставка, при первом визите ключ, ошибка и повтор либо запрос входа|app-villa-entry.js, app-player-hall.js, lib/api-handlers/player-hall.js|
|Дом|«Свои» влево, «Гараж» вправо. Выбор кубка показывает подробности или смену экспозиции владельца. «Все кубки» и «Нарды» дают разные выборки|app-player-hall.js, app-hall-trophies.js|
|Столик|Увеличение, нажатие предметов, журнал, предсказание → домой|app-hall-table.js, app-games.js|
|Свои|Места и присутствие, карточка игрока и действия с другом → назад в зал|app-player-lounge.js, app-lounge-live.js|
|Гараж|Стрелки смены транспорта, условия, награды, настройка, радио, стартовая комната. «Дом» возвращает в зал|app-player-hall.js, app-garage-showcase.js, app-garage-radio.js|
|Редактор|Категория → деталь → примерка → сброс или сохранение → закрыть|app-garage-workshop.js, app-bicycle-workshop.js, app-scooter-catalog.js|
|Гостиная|Шахматы, нарды, турнирная сетка, статистика, друг, ссылка и переход направо в бильярдную. Дартс закрыт|app-player-hall.js, app-living-board-preview.js, app-villa-darts-menu.js|
|Бильярдная|Выбор стола или кия, сыграть, скопировать ссылку, влево в гостиную при допуске, назад в гараж|app-billiards-overlay.js, app-player-hall-equipment.js|
|Визит|Чужая расстановка и внешний вид, социальные действия, возврат к своей вилле. Не использовать чужую загрузку как личную|app-player-hall.js, lib/player-hall.js|

## Окна без отдельного data-view

|Группа|Последовательность|Источники|
|---|---|---|
|Вход|Приветствие → способ входа → код или почта → проверка → закрытие. Отдельно запрос Telegram и окно привязки Poker21|app-pwa-auth-overlay.js, app-profile-email-auth.js, app-profile-pokerplus.js|
|Главная|Правила, фрироллы, детали дня, джекпот, VPN, новости, газета и комментарии|app-home-club-info-modals.js, app-home-jackpot-guide.js, app-home-vpn-proxy-modal.js, app-home-gazette-comments.js|
|События|Ластлонгер, регистрация, напоминание, состояние банка, подтверждение результата, приватный кеш|app-tournament-bet.js, app-private-cash.js|
|Статистика|Разбор места, список кубков, реакции, экспорт картинки, отзывы|app-rating-view.js, app-news-card-export.js, app-news-reaction-dialogs.js, app-club-reviews.js|
|Социальные|Карточка собеседника, выбор участников, инфо группы, контекст сообщения, медиа, согласие на push|app-chat-user-modal.js, app-chat-group-pickers.js, app-chat-context-menu.js, app-chat-attachments.js|
|Сотрудники|Вход в меню, отчёт, правка записи, платёжная форма, журнал рассылки, создание розыгрыша|html-fragments/global-modals-admin.html, app-admin-reports.js, app-admin-deposits.js, app-raffles-admin-create.js|

## Отдельные HTML-точки

`board-games-play.html`, `billiards-play.html`, `monkey-race-play.html`, `cooler-flight-play.html`, `nards-tournaments.html`, `city-play.html` и `last-buy-in.html` — отдельные оболочки игровых режимов. Проверять открытие внутри приложения и напрямую. `daily-poker-invite.html` — приглашение. `link-stats.html` — аналитика ссылок. `starting-hands/index.html` — отдельный инструмент. `preview-iphone.html`, `welcome-stats-preview.html`, `bonus-block-variants.html` — демонстрационные материалы. Фрагменты сами по себе не страницы с готовой авторизацией.

## Как читать реестр

Покрытие статического обхода — 43 HTML-файла, 51 объявление представлений, 66 явных переходов и 1 475 вхождений управляющих элементов, включая поля, ссылки и повторные шаблоны. Отдельный список окон содержит также контейнеры и оверлеи. Условные диалоги, генерируемые исключительно JS, искать по open, show, mount и data-атрибутам в таблице динамических элементов. Совпадение ID в модуле — кандидат на обработку, а не доказанный вызов. Ссылки на строки относятся к указанному срезу. Многословные или чувствительные подписи заменены типом элемента.



## Точки входа представлений

|data-view|Объявление|
|---|---|
|admin-bonuses|[html-fragments/admin-bonuses.html:1](html-fragments/admin-bonuses.html#L1)|
|bonus-game|[html-fragments/bonus-game.html:1](html-fragments/bonus-game.html#L1)|
|cashout|[html-fragments/cashout.html:1](html-fragments/cashout.html#L1)|
|chat|[html-fragments/chat.html:2](html-fragments/chat.html#L2)|
|cooler-flight|[html-fragments/cooler-flight.html:1](html-fragments/cooler-flight.html#L1)|
|cooler-game|[html-fragments/cooler-game.html:1](html-fragments/cooler-game.html#L1)|
|daily-poker|[html-fragments/daily-poker.html:1](html-fragments/daily-poker.html#L1)|
|download|[html-fragments/download.html:1](html-fragments/download.html#L1)|
|equilator|[html-fragments/equilator.html:1](html-fragments/equilator.html#L1)|
|hall-of-fame|[html-fragments/hall-of-fame.html:2](html-fragments/hall-of-fame.html#L2)|
|learn-play-hub|[html-fragments/learn-play-hub.html:1](html-fragments/learn-play-hub.html#L1)|
|monkey-race|[html-fragments/monkey-race.html:1](html-fragments/monkey-race.html#L1)|
|plasterer-game|[html-fragments/plasterer-game.html:1](html-fragments/plasterer-game.html#L1)|
|player-crm|[html-fragments/player-crm.html:1](html-fragments/player-crm.html#L1)|
|poker-tasks|[html-fragments/poker-tasks.html:1](html-fragments/poker-tasks.html#L1)|
|profile|[html-fragments/profile.html:2](html-fragments/profile.html#L2)|
|raffles|[html-fragments/raffles.html:1](html-fragments/raffles.html#L1)|
|schedule|[html-fragments/schedule.html:1](html-fragments/schedule.html#L1)|
|streams|[html-fragments/streams.html:1](html-fragments/streams.html#L1)|
|transfers|[html-fragments/transfers.html:2](html-fragments/transfers.html#L2)|
|video-lessons|[html-fragments/video-lessons.html:2](html-fragments/video-lessons.html#L2)|
|winter-rating|[html-fragments/winter-rating.html:2](html-fragments/winter-rating.html#L2)|
|home|[index.html:1100](index.html#L1100)|
|winter-rating|[index.html:1454](index.html#L1454)|
|spring-rating|[index.html:1455](index.html#L1455)|
|summer-rating|[index.html:1460](index.html#L1460)|
|keyboard-lab|[index.html:1472](index.html#L1472)|
|chat|[index.html:1492](index.html#L1492)|
|download|[index.html:1493](index.html#L1493)|
|bonus-game|[index.html:1494](index.html#L1494)|
|daily-poker|[index.html:1495](index.html#L1495)|
|monkey-race|[index.html:1589](index.html#L1589)|
|cooler-game|[index.html:1590](index.html#L1590)|
|plasterer-game|[index.html:1591](index.html#L1591)|
|raffles|[index.html:1592](index.html#L1592)|
|learn-play-hub|[index.html:1616](index.html#L1616)|
|poker-tasks|[index.html:1634](index.html#L1634)|
|video-lessons|[index.html:1635](index.html#L1635)|
|hall-of-fame|[index.html:1636](index.html#L1636)|
|cashout|[index.html:1637](index.html#L1637)|
|transfers|[index.html:1638](index.html#L1638)|
|club-reviews|[index.html:1639](index.html#L1639)|
|my-summary|[index.html:1640](index.html#L1640)|
|profile|[index.html:1641](index.html#L1641)|
|admin-bonuses|[index.html:1642](index.html#L1642)|
|player-crm|[index.html:1643](index.html#L1643)|
|streams|[index.html:1645](index.html#L1645)|
|schedule|[index.html:1713](index.html#L1713)|
|equilator|[index.html:1714](index.html#L1714)|
|monkey-race|[monkey-race-play.html:1](monkey-race-play.html#L1)|
|monkey-race|[monkey-race-play.html:1](monkey-race-play.html#L1)|


## Переходы с явным data-view-target

|Источник|Команда|Цель|Где|
|---|---|---|---|
|admin-bonuses|На главную|`home`|[html-fragments/admin-bonuses.html:4](html-fragments/admin-bonuses.html#L4)|
|bonus-game|На главную|`home`|[html-fragments/bonus-game.html:2](html-fragments/bonus-game.html#L2)|
|chat|Играть|`download`|[html-fragments/chat.html:3](html-fragments/chat.html#L3)|
|chat|Чаты|`chat`|[html-fragments/chat.html:3](html-fragments/chat.html#L3)|
|cooler-flight|Вернуться в профиль|`profile`|[html-fragments/cooler-flight.html:4](html-fragments/cooler-flight.html#L4)|
|cooler-game|На главную|`home`|[html-fragments/cooler-game.html:2](html-fragments/cooler-game.html#L2)|
|daily-poker|Вернуться к игре|`home`|[html-fragments/daily-poker.html:4](html-fragments/daily-poker.html#L4)|
|download|На главную|`home`|[html-fragments/download.html:45](html-fragments/download.html#L45)|
|equilator|На главную|`home`|[html-fragments/equilator.html:2](html-fragments/equilator.html#L2)|
|gazetteModal|рейтинг весны|`spring-rating`|[html-fragments/global-modals-home.html:340](html-fragments/global-modals-home.html#L340)|
|gazetteModal|рейтинг весны|`spring-rating`|[html-fragments/global-modals-home.html:396](html-fragments/global-modals-home.html#L396)|
|gazetteModal|Зале славы|`hall-of-fame`|[html-fragments/global-modals-home.html:428](html-fragments/global-modals-home.html#L428)|
|gazetteModal|hall-of-fame|`hall-of-fame`|[html-fragments/global-modals-home.html:468](html-fragments/global-modals-home.html#L468)|
|gazetteModal|Зале славы|`hall-of-fame`|[html-fragments/global-modals-home.html:495](html-fragments/global-modals-home.html#L495)|
|gazetteModal|hall-of-fame|`hall-of-fame`|[html-fragments/global-modals-home.html:501](html-fragments/global-modals-home.html#L501)|
|gazetteModal|Рейтинг весны|`spring-rating`|[html-fragments/global-modals-home.html:521](html-fragments/global-modals-home.html#L521)|
|gazetteModal|spring-rating|`spring-rating`|[html-fragments/global-modals-home.html:543](html-fragments/global-modals-home.html#L543)|
|gazetteModal|spring-rating|`spring-rating`|[html-fragments/global-modals-home.html:603](html-fragments/global-modals-home.html#L603)|
|gazetteModal|spring-rating|`spring-rating`|[html-fragments/global-modals-home.html:622](html-fragments/global-modals-home.html#L622)|
|gazetteModal|spring-rating|`spring-rating`|[html-fragments/global-modals-home.html:650](html-fragments/global-modals-home.html#L650)|
|gazetteModal|winter-rating|`winter-rating`|[html-fragments/global-modals-home.html:674](html-fragments/global-modals-home.html#L674)|
|gazetteModal|winter-rating|`winter-rating`|[html-fragments/global-modals-home.html:715](html-fragments/global-modals-home.html#L715)|
|gazetteModal|winter-rating|`winter-rating`|[html-fragments/global-modals-home.html:733](html-fragments/global-modals-home.html#L733)|
|hall-of-fame|На главную|`home`|[html-fragments/hall-of-fame.html:5](html-fragments/hall-of-fame.html#L5)|
|hall-of-fame|spring-rating|`spring-rating`|[html-fragments/hall-of-fame.html:39](html-fragments/hall-of-fame.html#L39)|
|hall-of-fame|winter-rating|`winter-rating`|[html-fragments/hall-of-fame.html:50](html-fragments/hall-of-fame.html#L50)|
|learn-play-hub|На главную|`home`|[html-fragments/learn-play-hub.html:2](html-fragments/learn-play-hub.html#L2)|
|learn-play-hub|video-lessons|`video-lessons`|[html-fragments/learn-play-hub.html:6](html-fragments/learn-play-hub.html#L6)|
|plasterer-game|На главную|`home`|[html-fragments/plasterer-game.html:2](html-fragments/plasterer-game.html#L2)|
|poker-tasks|learn-play-hub|`learn-play-hub`|[html-fragments/poker-tasks.html:3](html-fragments/poker-tasks.html#L3)|
|poker-tasks|learn-play-hub|`learn-play-hub`|[html-fragments/poker-tasks.html:114](html-fragments/poker-tasks.html#L114)|
|profile|Эквилятор|`equilator`|[html-fragments/profile.html:556](html-fragments/profile.html#L556)|
|profile|learn-play-hub|`learn-play-hub`|[html-fragments/profile.html:560](html-fragments/profile.html#L560)|
|profile|Стримы|`streams`|[html-fragments/profile.html:564](html-fragments/profile.html#L564)|
|profile|bonus-game|`bonus-game`|[html-fragments/profile.html:568](html-fragments/profile.html#L568)|
|profile|plasterer-game|`plasterer-game`|[html-fragments/profile.html:574](html-fragments/profile.html#L574)|
|profile|monkey-race|`monkey-race`|[html-fragments/profile.html:607](html-fragments/profile.html#L607)|
|raffles|На главную|`home`|[html-fragments/raffles.html:8](html-fragments/raffles.html#L8)|
|schedule|На главную|`home`|[html-fragments/schedule.html:2](html-fragments/schedule.html#L2)|
|streams|На главную|`home`|[html-fragments/streams.html:2](html-fragments/streams.html#L2)|
|transfers|На главную|`home`|[html-fragments/transfers.html:5](html-fragments/transfers.html#L5)|
|video-lessons|Назад|`learn-play-hub`|[html-fragments/video-lessons.html:4](html-fragments/video-lessons.html#L4)|
|winter-rating|На главную|`home`|[html-fragments/winter-rating.html:3](html-fragments/winter-rating.html#L3)|
|index.html|Бонусные балансы|`admin-bonuses`|[index.html:987](index.html#L987)|
|home|Раздача дня|`daily-poker`|[index.html:1111](index.html#L1111)|
|home|Розыгрыши. Билеты и кеш|`raffles`|[index.html:1138](index.html#L1138)|
|home|download|`download`|[index.html:1159](index.html#L1159)|
|home|hall-of-fame|`hall-of-fame`|[index.html:1278](index.html#L1278)|
|home|hall-of-fame|`hall-of-fame`|[index.html:1291](index.html#L1291)|
|home|Смотреть все ›|`download`|[index.html:1307](index.html#L1307)|
|home|hall-of-fame|`hall-of-fame`|[index.html:1401](index.html#L1401)|
|home|spring-rating|`spring-rating`|[index.html:1420](index.html#L1420)|
|home|Keyboard Lab|`keyboard-lab`|[index.html:1445](index.html#L1445)|
|spring-rating|На главную|`home`|[index.html:1456](index.html#L1456)|
|summer-rating|На главную|`home`|[index.html:1461](index.html#L1461)|
|keyboard-lab|На главную|`home`|[index.html:1473](index.html#L1473)|
|daily-poker|Вернуться к игре|`home`|[index.html:1498](index.html#L1498)|
|learn-play-hub|На главную|`home`|[index.html:1617](index.html#L1617)|
|learn-play-hub|video-lessons|`video-lessons`|[index.html:1621](index.html#L1621)|
|my-summary|← Главная|`home`|[index.html:1640](index.html#L1640)|
|streams|На главную|`home`|[index.html:1646](index.html#L1646)|
|equilator|На главную|`home`|[index.html:1715](index.html#L1715)|
|index.html|Главная|`home`|[index.html:1844](index.html#L1844)|
|index.html|Играть|`download`|[index.html:1850](index.html#L1850)|
|index.html|A Раздачи|`my-summary`|[index.html:1856](index.html#L1856)|
|index.html|Профиль|`profile`|[index.html:1873](index.html#L1873)|


## Окна, диалоги и перекрывающие слои

|Локатор|Разметка|Кто ссылается на ID|
|---|---|---|
|`spinDialog`|[billiards-play.html:1](billiards-play.html#L1)|app-billiards.js|
|`decisionDialog`|[billiards-play.html:1](billiards-play.html#L1)|app-billiards.js|
|`cueDialog`|[billiards-play.html:1](billiards-play.html#L1)|app-billiards.js|
|`rules`|[billiards-play.html:1](billiards-play.html#L1)|app-billiards.js, app-board-games.js, app-daily-poker.js, app-garage-catalog.js, app-hall-table.js|
|`resultSummary`|[board-games-play.html:1](board-games-play.html#L1)|app-board-games.js|
|`confirm`|[board-games-play.html:1](board-games-play.html#L1)|app-admin-bonuses.js, app-admin-deposits.js, app-admin-reports-rakeback.js, app-admin-reports-sent.js, app-admin-reports.js|
|`promotion`|[board-games-play.html:1](board-games-play.html#L1)|app-board-games-worker.js, app-board-games.js|
|`rules`|[board-games-play.html:1](board-games-play.html#L1)|app-billiards.js, app-board-games.js, app-daily-poker.js, app-garage-catalog.js, app-hall-table.js|
|`equipment`|[board-games-play.html:1](board-games-play.html#L1)|app-billiards-equipment-sync.js, app-billiards.js, app-board-games.js, app-garage-catalog.js, app-player-hall.js|
|`ranking`|[board-games-play.html:1](board-games-play.html#L1)|app-billiards.js, app-board-games.js, app-hall-fame.js, app-home-month.js, app-news-archive-view.js|
|`cityPauseDialog`|[city-play.html:12](city-play.html#L12)|app-city-game.js|
|`cityResult`|[city-play.html:13](city-play.html#L13)|app-city-game.js|
|`cityMapDialog`|[city-play.html:14](city-play.html#L14)|app-city-game.js|
|`adminBonusesOperationModal`|[html-fragments/admin-bonuses.html:80](html-fragments/admin-bonuses.html#L80)|app-admin-bonuses.js|
|`chatIosComposeOverlay`|[html-fragments/chat.html:248](html-fragments/chat.html#L248)|app-chat-keyboard-overlay.js, app-chat-lifecycle.js|
|`chatReactionPicker`|[html-fragments/chat.html:265](html-fragments/chat.html#L265)|app-chat-lifecycle.js, app-chat-reactions.js|
|`chatEmojiPicker`|[html-fragments/chat.html:319](html-fragments/chat.html#L319)|app-chat-emoji-picker.js, app-chat-keyboard-dock-lifecycle.js, app-chat-lifecycle.js|
|`chatCreateGroupModal`|[html-fragments/chat.html:322](html-fragments/chat.html#L322)|app-chat-dialogs.js, app-chat-group-create.js|
|`chatGroupAddMembersModal`|[html-fragments/chat.html:373](html-fragments/chat.html#L373)|app-chat-dialogs.js, app-chat-group-add-members.js|
|`chatGroupInfoModal`|[html-fragments/chat.html:428](html-fragments/chat.html#L428)|app-chat-group-add-members.js, app-chat-group-info.js|
|`coolerFlightOverlay`|[html-fragments/cooler-flight.html:17](html-fragments/cooler-flight.html#L17)|app-cooler-flight.js|
|`homeFreerollModal`|[html-fragments/global-modals-access.html:1](html-fragments/global-modals-access.html#L1)|app-tournament-day.js|
|`home-freeroll-modal__panel`|[html-fragments/global-modals-access.html:3](html-fragments/global-modals-access.html#L3)||
|`homeFreerollsListModal`|[html-fragments/global-modals-access.html:15](html-fragments/global-modals-access.html#L15)|app-tournament-day.js|
|`home-freerolls-list-modal__panel`|[html-fragments/global-modals-access.html:17](html-fragments/global-modals-access.html#L17)||
|`homeTournamentBonusModal`|[html-fragments/global-modals-access.html:25](html-fragments/global-modals-access.html#L25)|app-tournament-day.js|
|`home-bonus-modal__panel`|[html-fragments/global-modals-access.html:27](html-fragments/global-modals-access.html#L27)||
|`homeTournamentBubbleModal`|[html-fragments/global-modals-access.html:59](html-fragments/global-modals-access.html#L59)|app-tournament-day.js|
|`home-bonus-modal__panel`|[html-fragments/global-modals-access.html:61](html-fragments/global-modals-access.html#L61)||
|`homeTournamentLeagueTopModal`|[html-fragments/global-modals-access.html:81](html-fragments/global-modals-access.html#L81)|app-tournament-day.js|
|`home-league-top-modal__panel`|[html-fragments/global-modals-access.html:83](html-fragments/global-modals-access.html#L83)||
|`chatClubAccessModal`|[html-fragments/global-modals-access.html:92](html-fragments/global-modals-access.html#L92)|app-chat-club-access.js|
|`chat-club-access-modal__panel`|[html-fragments/global-modals-access.html:94](html-fragments/global-modals-access.html#L94)||
|`visitorsAdminModal`|[html-fragments/global-modals-admin.html:2](html-fragments/global-modals-admin.html#L2)|app-html-fragments.js, app-visitors-dialogs.js|
|`visitorsBroadcastModal`|[html-fragments/global-modals-admin.html:44](html-fragments/global-modals-admin.html#L44)|app-html-fragments.js, app-visitors-dialogs.js|
|`adminPushBroadcastModal`|[html-fragments/global-modals-admin.html:63](html-fragments/global-modals-admin.html#L63)|app-html-fragments.js, app-visitors-dialogs.js|
|`adminChatPushAllModal`|[html-fragments/global-modals-admin.html:80](html-fragments/global-modals-admin.html#L80)|app-html-fragments.js, app-visitors-dialogs.js|
|`adminAuthDebugModal`|[html-fragments/global-modals-admin.html:125](html-fragments/global-modals-admin.html#L125)|app-auth-debug.js, app-html-fragments.js|
|`shareStatsAdminModal`|[html-fragments/global-modals-admin.html:139](html-fragments/global-modals-admin.html#L139)|app-html-fragments.js, app-share-stats.js|
|`trackingLinksAdminModal`|[html-fragments/global-modals-admin.html:159](html-fragments/global-modals-admin.html#L159)|app-api-tracking.js, app-html-fragments.js, app-tracking-links.js|
|`trackingLinksVisitorsModal`|[html-fragments/global-modals-admin.html:208](html-fragments/global-modals-admin.html#L208)|app-api-tracking.js, app-html-fragments.js, app-tracking-links.js|
|`adminReportModal`|[html-fragments/global-modals-admin.html:234](html-fragments/global-modals-admin.html#L234)|app-admin-reports-calculations.js, app-admin-reports-form.js, app-admin-reports-rakeback.js, app-admin-reports.js, app-html-fragments.js|
|`adminReportRakebackTotalsModal`|[html-fragments/global-modals-admin.html:362](html-fragments/global-modals-admin.html#L362)|app-admin-reports-calculations.js, app-admin-reports-rakeback.js, app-admin-reports.js, app-view-router.js|
|`broadcastReportsModal`|[html-fragments/global-modals-admin.html:681](html-fragments/global-modals-admin.html#L681)|app-admin-broadcast-reports.js, app-admin-reports.js, app-html-fragments.js|
|`winterRatingWeekTopModal`|[html-fragments/global-modals-chat-rating.html:1](html-fragments/global-modals-chat-rating.html#L1)|app-rating-week-tops.js|
|`winterRatingDateModal`|[html-fragments/global-modals-chat-rating.html:15](html-fragments/global-modals-chat-rating.html#L15)|app-rating-view-adapter.js|
|`chatUserModal`|[html-fragments/global-modals-chat-rating.html:28](html-fragments/global-modals-chat-rating.html#L28)|app-chat-user-modal.js, app-garage-showcase.js, app-hall-fame.js, app-profile-appearance.js|
|`chat-user-modal__news-panel`|[html-fragments/global-modals-chat-rating.html:133](html-fragments/global-modals-chat-rating.html#L133)||
|`profileSuperpowerModal`|[html-fragments/global-modals-chat-rating.html:165](html-fragments/global-modals-chat-rating.html#L165)|app-chat-user-modal.js|
|`chatDialogPreviewModal`|[html-fragments/global-modals-chat-rating.html:186](html-fragments/global-modals-chat-rating.html#L186)|app-chat-dialog-preview.js, app-chat-friend-actions.js|
|`chatTemplatesModal`|[html-fragments/global-modals-chat-rating.html:211](html-fragments/global-modals-chat-rating.html#L211)|app-chat-composer-send.js, app-chat-templates.js|
|`respectVotersModal`|[html-fragments/global-modals-chat-rating.html:241](html-fragments/global-modals-chat-rating.html#L241)|app-chat-user-modal.js|
|`friendsListModal`|[html-fragments/global-modals-chat-rating.html:261](html-fragments/global-modals-chat-rating.html#L261)|app-profile-friends.js|
|`winterRatingPlayerModal`|[html-fragments/global-modals-chat-rating.html:269](html-fragments/global-modals-chat-rating.html#L269)|app-rating-view-adapter.js|
|`dailyPredictionModal`|[html-fragments/global-modals-chat-rating.html:312](html-fragments/global-modals-chat-rating.html#L312)|app-games.js|
|`springRating2024Modal`|[html-fragments/global-modals-chat-rating.html:325](html-fragments/global-modals-chat-rating.html#L325)|app-rating.js|
|`summerRating2024Modal`|[html-fragments/global-modals-chat-rating.html:348](html-fragments/global-modals-chat-rating.html#L348)|app-rating.js|
|`summerRating2025Modal`|[html-fragments/global-modals-chat-rating.html:368](html-fragments/global-modals-chat-rating.html#L368)|app-rating.js|
|`autumnRating2025Modal`|[html-fragments/global-modals-chat-rating.html:435](html-fragments/global-modals-chat-rating.html#L435)|app-rating.js|
|`springRatingInfoModal`|[html-fragments/global-modals-chat-rating.html:547](html-fragments/global-modals-chat-rating.html#L547)|app-rating-spring-runtime.js|
|`winterRatingLightbox`|[html-fragments/global-modals-chat-rating.html:596](html-fragments/global-modals-chat-rating.html#L596)|app-rating-view-adapter.js|
|`partnershipModal`|[html-fragments/global-modals-home.html:2](html-fragments/global-modals-home.html#L2)|app-home-tasks.js, app-html-fragments.js|
|`clubWelcomeModal`|[html-fragments/global-modals-home.html:76](html-fragments/global-modals-home.html#L76)|app-home-club-info-modals.js|
|`clubCharterModal`|[html-fragments/global-modals-home.html:94](html-fragments/global-modals-home.html#L94)|app-home-club-info-modals.js|
|`vpnProxyModal`|[html-fragments/global-modals-home.html:153](html-fragments/global-modals-home.html#L153)|app-home-gazette-comments.js, app-home-vpn-proxy-modal.js|
|`siteHomeInstructionModal`|[html-fragments/global-modals-home.html:169](html-fragments/global-modals-home.html#L169)|app-pwa-auth-runtime.js, app-shell-layout.js|
|`gazetteModal`|[html-fragments/global-modals-home.html:208](html-fragments/global-modals-home.html#L208)|app-home-gazette-tasks.js, app-home-media.js|
|`…`|[html-fragments/global-modals-home.html:836](html-fragments/global-modals-home.html#L836)|app-home-planner-runtime.js|
|`imageLightbox`|[html-fragments/global-modals-media.html:2](html-fragments/global-modals-media.html#L2)|app-home-media.js|
|`pdfViewer`|[html-fragments/global-modals-media.html:15](html-fragments/global-modals-media.html#L15)|app-home-media.js|
|`hallTop2026QuoteModal`|[html-fragments/hall-of-fame.html:128](html-fragments/hall-of-fame.html#L128)|app-hall-fame.js|
|`raceOverlay`|[html-fragments/monkey-race.html:4](html-fragments/monkey-race.html#L4)|app-monkey-race.js|
|`playerCrmManagerDialogModal`|[html-fragments/player-crm.html:360](html-fragments/player-crm.html#L360)|app-player-crm-runtime-core.js|
|`player-crm__dialog-modal-panel`|[html-fragments/player-crm.html:362](html-fragments/player-crm.html#L362)|app-player-crm-runtime-core.js|
|`playerCrmRegistrationModal`|[html-fragments/player-crm.html:374](html-fragments/player-crm.html#L374)|app-player-crm-registrations.js|
|`player-crm__dialog-modal-panel`|[html-fragments/player-crm.html:376](html-fragments/player-crm.html#L376)|app-player-crm-runtime-core.js|
|`playerCrmPokerPlusModal`|[html-fragments/player-crm.html:388](html-fragments/player-crm.html#L388)|app-player-crm-registrations.js|
|`player-crm__dialog-modal-panel`|[html-fragments/player-crm.html:390](html-fragments/player-crm.html#L390)|app-player-crm-runtime-core.js|
|`playerCrmGeneralMessagesModal`|[html-fragments/player-crm.html:402](html-fragments/player-crm.html#L402)|app-player-crm-runtime-core.js|
|`player-crm__dialog-modal-panel`|[html-fragments/player-crm.html:404](html-fragments/player-crm.html#L404)|app-player-crm-runtime-core.js|
|`playerCrmVisitsModal`|[html-fragments/player-crm.html:416](html-fragments/player-crm.html#L416)|app-player-crm-registrations.js|
|`player-crm__dialog-modal-panel`|[html-fragments/player-crm.html:418](html-fragments/player-crm.html#L418)|app-player-crm-runtime-core.js|
|`playerCrmPushModal`|[html-fragments/player-crm.html:430](html-fragments/player-crm.html#L430)|app-player-crm-runtime-core.js|
|`player-crm__dialog-modal-panel`|[html-fragments/player-crm.html:432](html-fragments/player-crm.html#L432)|app-player-crm-runtime-core.js|
|`playerCrmDailyPokerModal`|[html-fragments/player-crm.html:444](html-fragments/player-crm.html#L444)|app-player-crm-runtime-core.js|
|`player-crm__dialog-modal-panel`|[html-fragments/player-crm.html:446](html-fragments/player-crm.html#L446)|app-player-crm-runtime-core.js|
|`playerCrmRafflesModal`|[html-fragments/player-crm.html:457](html-fragments/player-crm.html#L457)|app-player-crm-runtime-core.js|
|`player-crm__dialog-modal-panel`|[html-fragments/player-crm.html:459](html-fragments/player-crm.html#L459)|app-player-crm-runtime-core.js|
|`playerCrmBotModal`|[html-fragments/player-crm.html:465](html-fragments/player-crm.html#L465)|app-player-crm-runtime-core.js|
|`player-crm__dialog-modal-panel`|[html-fragments/player-crm.html:467](html-fragments/player-crm.html#L467)|app-player-crm-runtime-core.js|
|`playerCrmLinkDetailsModal`|[html-fragments/player-crm.html:479](html-fragments/player-crm.html#L479)|app-player-crm-runtime-core.js|
|`player-crm__dialog-modal-panel`|[html-fragments/player-crm.html:481](html-fragments/player-crm.html#L481)|app-player-crm-runtime-core.js|
|`playerCrmPlayerModal`|[html-fragments/player-crm.html:493](html-fragments/player-crm.html#L493)|app-player-crm-runtime-core.js|
|`player-crm__dialog-modal-panel`|[html-fragments/player-crm.html:495](html-fragments/player-crm.html#L495)|app-player-crm-runtime-core.js|
|`clubAccountSettings`|[html-fragments/profile.html:232](html-fragments/profile.html#L232)|app-profile.js|
|`key-large`|[html-fragments/profile.html:382](html-fragments/profile.html#L382)|app-profile-pokerplus.js|
|`rafflesHelpModal`|[html-fragments/raffles.html:189](html-fragments/raffles.html#L189)|app-raffles.js|
|`raffleActiveInfoModal`|[html-fragments/raffles.html:380](html-fragments/raffles.html#L380)|app-raffles.js|
|`videoLessonsCoachModal`|[html-fragments/video-lessons.html:657](html-fragments/video-lessons.html#L657)|app-video-lessons-modals.js|
|`videoLessonsReviewsModal`|[html-fragments/video-lessons.html:933](html-fragments/video-lessons.html#L933)|app-video-lessons-modals.js|
|`appBootOverlay`|[index.html:710](index.html#L710)|app-shared-helpers.js, app-view-router.js|
|`bonusJoin`|[index.html:1177](index.html#L1177)|app-welcome-bonus.js|
|`welcomePokerChoice`|[index.html:1188](index.html#L1188)|app-welcome-bonus.js|
|`homeWelcomeBonusDialog`|[index.html:1207](index.html#L1207)|app-welcome-bonus.js|
|`playerStickersModal`|[index.html:1320](index.html#L1320)|app-tournament-day.js|
|`player-stickers-modal__panel`|[index.html:1322](index.html#L1322)||
|`homeTournamentNotifyModal`|[index.html:1343](index.html#L1343)|app-tournament-day.js|
|`home-tournament-notify-modal__dialog`|[index.html:1345](index.html#L1345)||
|`partnershipModal`|[index.html:1773](index.html#L1773)|app-home-tasks.js, app-html-fragments.js|
|`raceOverlay`|[monkey-race-play.html:4](monkey-race-play.html#L4)|app-monkey-race.js|


## Динамические элементы и обработчики

|Исходник|Маркеры разметки|Функции перехода и управления|
|---|---|---|
|[app-admin-bonuses.js](app-admin-bonuses.js)|data-user-id, data-admin-bonus-history, data-admin-bonus-credit, data-admin-bonus-debit, data-admin-bonus-issue-review, data-admin-bonus-issue-review-status, data-admin-bonus-issue-review-amount, data-admin-bonus-issues-more, data-admin-bonuses-tab, data-admin-bonuses-panel|openOperation, closeOperation, showOperationSuccess, submitOperation, bind|
|[app-admin-broadcast-reports.js](app-admin-broadcast-reports.js)||closeModal, openModal|
|[app-admin-deposits.js](app-admin-deposits.js)|data-usdt-rate, data-usdt-amount, data-dep, data-tip-search, data-day-player-search, data-raffle-prize-search, data-player-query, data-player-picker, data-allocation, data-player-caption, data-form, data-dep-search, data-counterparty-fallback, data-payment-period, data-payment-manager, data-entry, data-reservation, data-filter, data-games-statistics, data-provider, data-amount, data-day-player-results, data-payment, data-channel, data-direction, data-tip-empty, data-tip-search-text, data-operation, data-prize-search-text, data-prize-key, data-prize-search-empty, data-tab, data-prize-active, data-prize-operations, data-spin-key, data-option, data-transfer-recipient, data-version, data-allocations, data-split-amount, data-provider-payment, data-manager, data-period, data-report-body, data-return, data-dep-age, data-unavailable, data-player-room, data-player-id, data-profile-key, data-player-choices, data-transfer-side, data-owner-player-fields, data-owner-payment-hint, data-reservation-channel, data-phone-hint, data-withdrawal-player, data-account-link-confirm, data-side, data-signature, data-previous-phone|save, open, openPaymentLinkPicker, openDayPlayerSearch, openTips, openRafflePrizes, openSpinReturns, saveSpinReturn, saveRafflePrize, openPaymentForm, openBonuses, openChannel, showPopup, showEditor, closeEditor, savePlayerAccount|
|[app-admin-game-stats.js](app-admin-game-stats.js)|data-close, data-period, data-date-field, data-from, data-to, data-refresh, data-progress, data-total, data-notice, data-welcome-summary|openAdminGameStats|
|[app-admin-menu-password.js](app-admin-menu-password.js)|data-crm-open, data-admin-report-tab||
|[app-admin-reports-calculations-logic.js](app-admin-reports-calculations-logic.js)|data-admin-report-figures-extra-amount, data-admin-report-figures-extra-rake, data-admin-report-figures-extra-percent, data-admin-report-figures-multiplier, data-admin-report-figures-rate, data-match, data-admin-report-figures-return-auto, data-manual-rake, data-admin-report-calculation-archive-deferred, data-view, data-auto-rake, data-admin-report-figures-extra-name, data-admin-report-calc-status, data-tone, data-admin-report-calc-cash, data-admin-report-figures-rake, data-admin-report-calc-winloss, data-admin-report-calc-save, data-admin-report-calc-edit|bindCalculationArchiveDeferredLoader, bindFiguresExtraInputs, saveCalculationsDraftQuiet, saveServerCalculationDraft, saveCalculationsDraft, saveFiguresDraft|
|[app-admin-reports-calculations.js](app-admin-reports-calculations.js)|data-admin-calc-date-nav, data-admin-calc-date-close, data-admin-calc-date, data-admin-report-panel, data-admin-report-open-rakeback, data-admin-report-rakeback-overlay-close, data-auto-rake, data-manual-rake, data-admin-report-calc-save, data-admin-report-calc-edit, data-tone|openRakebackTotalsFromCalculations, closeDateCalendar, bindList, bind, openRakebackOverlay, open|
|[app-admin-reports-form-logic.js](app-admin-reports-form-logic.js)||submitAdminReport|
|[app-admin-reports-form.js](app-admin-reports-form.js)||bind|
|[app-admin-reports-legacy.js](app-admin-reports-legacy.js)|data-rakeback-rake, data-rakeback-group, data-rakeback-row, data-rakeback-color-value, data-rakeback-color-selected, data-rakeback-color-menu, data-rakeback-cell-selected, data-rakeback-cell-copied, data-rakeback-row-color, data-rakeback-kind, data-rakeback-owner, data-rakeback-created-at, data-rakeback-standard-at, data-rakeback-explicit-zero-rake, data-rakeback-carry-forward, data-rakeback-entry-added-at, data-rakeback-accounted, data-rakeback-reported-at, data-rakeback-report-id, data-rakeback-reported-amount, data-rakeback-room, data-rakeback-row-number, data-rakeback-player-id, data-rakeback-rest, data-rakeback-percent, data-rakeback-discount15, data-rakeback-amount, data-rakeback-save, data-rakeback-edit, data-rakeback-add-addon, data-rakeback-remove, data-rakeback-color-toggle, data-rakeback-room-current, data-rakeback-player-id-current, data-rakeback-saved, data-rakeback-date-separator, data-rakeback-week-separator, data-rakeback-week-room-tabs, data-rakeback-week-hidden, data-rakeback-template-toggle, data-rakeback-week-toggle, data-rakeback-week-room-toggle, data-rakeback-template-row, data-rakeback-template-collapsed, data-rakeback-search-order, data-rakeback-room-tab, data-rakeback-total-row, data-app-version, data-admin-report-tab, data-admin-report-panel|openRakebackTotalsModal, closeRakebackTotalsModal, closeRakebackColorMenus, saveRakebackSortMode, showRakebackStatus, showRakebackStatusBriefly, showRakebackAlert, saveLocalRakebackDraftRows, saveRakebackDraftRowsNow, saveRakebackDraftRows|
|[app-admin-reports-rakeback.js](app-admin-reports-rakeback.js)|data-rakeback-color-value, data-rakeback-color-selected, data-rakeback-color-menu, data-rakeback-row, data-rakeback-row-color, data-rakeback-generated, data-rakeback-template-toggle, data-rakeback-entry-date-separator, data-rakeback-kind, data-rakeback-group, data-rakeback-shared-row, data-rakeback-standard-at, data-rakeback-created-at, data-rakeback-entry-added-at, data-rakeback-rake, data-rakeback-room, data-rakeback-percent, data-rakeback-discount15, data-rakeback-amount, data-rakeback-rest, data-rakeback-base-rake, data-rakeback-room-amount, data-rakeback-amount-value, data-rakeback-saved, data-rakeback-save, data-rakeback-edit, data-rakeback-add-addon, data-rakeback-remove, data-rakeback-color-toggle, data-rakeback-persisted, data-rakeback-player-id, data-rakeback-date-badge, data-rakeback-date-label, data-rakeback-entry-date, data-rakeback-entry-date-visible, data-rakeback-cash-pay, data-rakeback-owner, data-rakeback-report-id, data-rakeback-reported-at, data-rakeback-accounted, data-rakeback-row-number, data-rakeback-addon-parent, data-rakeback-copy-addon-id, data-rakeback-addon-parent-id, data-rakeback-addon-index, data-rakeback-addon-previous-rake, data-rakeback-history-ghost, data-rakeback-template-row, data-rakeback-carry-forward, data-rakeback-room-current, data-rakeback-player-id-current, data-rakeback-template-default-saved, data-rakeback-template-default-percent, data-rakeback-template-default-discount, data-rakeback-template-default-color, data-rakeback-template-collapsed, data-rakeback-period, data-rakeback-room-tab, data-rakeback-filter, data-rakeback-template-default-dirty, data-rakeback-filter-hidden, data-rakeback-filter-count, data-rakeback-duplicate, data-rakeback-template-default-saving, data-rakeback-week-toggle, data-rakeback-week-room-toggle, data-rakeback-archive-row, data-rakeback-archive-week, data-rakeback-archive-room-tab, data-rakeback-archive-room-panel, data-rakeback-archive-week-summary, data-rakeback-group-color|saveRakebackTemplateSpoilerOpen, closeSharedRowColorMenus, showCashPayout, confirmUnsavedLeave, openRakebackTotalsModal, closeRakebackTotalsModal, startTemplateLoadStatusTicker, confirmSharedRowDelete, saveSharedDraftNow, open, bind, saveTemplateRowDefaults, saveTemplateRowAsShared|
|[app-admin-reports-sent.js](app-admin-reports-sent.js)|data-admin-report-cache-bound, data-admin-report-sent-tab, data-admin-report-sent-panel, data-admin-report-sent-archive, data-admin-report-sent-months, data-admin-report-sent-view, data-admin-report-tab-bound, data-report-id, data-week-id, data-admin-report-bound, data-admin-report-months-built, data-admin-report-archive-built|bindCachedSentReportToggles, bindSentReportsTabShell, bindSentReportControls|
|[app-admin-reports-tabs.js](app-admin-reports-tabs.js)|data-admin-report-tab, data-admin-report-panel|open, bind|
|[app-admin-reports.js](app-admin-reports.js)|data-rakeback-room-tab, data-admin-report-calc-save, data-admin-report-calc-edit, data-admin-report-calc-status, data-admin-report-calc-cash, data-admin-report-calc-winloss, data-admin-report-figures-rake, data-admin-report-figures-percent, data-admin-report-open-rakeback, data-admin-report-panel, data-admin-report-rakeback-overlay-close, data-rakeback-period, data-admin-report-figures-return, data-admin-report-tab, data-tone, data-rakeback-row, data-rakeback-saved, data-admin-report-cash-history-more, data-admin-report-sent-view, data-admin-report-sent-tab, data-admin-report-sent-panel, data-admin-report-sent-archive, data-admin-report-sent-months, data-rakeback-generated, data-rakeback-player-id, data-rakeback-room, data-rakeback-percent, data-rakeback-discount15, data-rakeback-template-toggle, data-rakeback-week-toggle, data-rakeback-week-room-toggle, data-rakeback-color-toggle, data-rakeback-color-value, data-rakeback-color-menu, data-rakeback-save, data-rakeback-rake, data-rakeback-edit, data-rakeback-add-addon, data-rakeback-remove, data-rakeback-remove-confirmed, data-rakeback-group, data-rakeback-kind, data-app-version, data-admin-report-module, data-admin-report-loaded|closeRakebackOverlay, openRakebackOverlay, openRakebackTotalsInPlace, saveRakebackTemplateSpoilerOpen, bindAdminReportSubmitShellFallback, openLazyRakebackModule, openCalculationsReports, showAdminReportEditorError, openSentReportEditor, openRakebackTotalsModal, closeRakebackTotalsModal, closeRakebackColorMenus, saveRakebackSortMode, showRakebackStatus, showRakebackStatusBriefly, showRakebackAlert, saveLocalRakebackDraftRows, saveRakebackDraftRowsNow, saveRakebackDraftRows, bindFiguresExtraInputs, saveCalculationsDraftQuiet, saveCalculationsDraft, saveFiguresDraft, closeModal, openModal, submitAdminReport|
|[app-api-tracking.js](app-api-tracking.js)|data-view-target, data-api-base||
|[app-auth-debug.js](app-auth-debug.js)|data-app-version|bind|
|[app-auth.js](app-auth.js)|data-api-base|startParamFromQueryChunk|
|[app-bicycle-workshop.js](app-bicycle-workshop.js)|data-bike-close, data-category, data-bike-reset, data-transport-preset, data-bike-save, data-micro-kind, data-bike-kind, data-bike-item, data-hall-garage|mountTransport|
|[app-billiards.js](app-billiards.js)|data-hero, data-cash, data-spins, data-trophy, data-goal, data-replay-new, data-replay-same, data-replay-raise, data-replay-accept, data-terms, data-yes, data-no, data-later, data-offer, data-cancel, data-accept, data-chat-close, data-sound-close, data-sound-mute, data-reaction-clips, data-reactions-toggle, data-close, data-clip, data-rank-close, data-rank-kind, data-rank-status, data-rank-self, data-rank-rivals, data-rank-retry, data-side, data-resign, data-draw, data-confirm, data-engine, data-card-src, data-error, data-save, data-penalty-selected, data-penalty-play, data-penalty-pass, data-penalty-rerack, data-penalty-rerack-self, data-penalty-rerack-opponent, data-penalty-cancel, data-decision, data-spin-caption, data-mode, data-wager, data-format, data-sound-settings, data-game-reactions, data-game-chat, data-invite-info||
|[app-board-games.js](app-board-games.js)|data-sound-close, data-sound-mute, data-replay-new, data-replay-same, data-replay-raise, data-replay-accept, data-terms, data-yes, data-no, data-later, data-offer, data-cancel, data-setup-back, data-setup-step, data-setup-title, data-setup-page, data-mode, data-wager, data-stake, data-room-code, data-format, data-setting, data-solo-setting, data-time-note, data-training-note, data-setup-error, data-resume, data-recover, data-cancel-pending, data-setup-back-footer, data-setup-next, data-menu-equipment, data-menu-sound, data-menu-rules, data-menu-stats, data-darts-close, data-darts-player, data-darts-round, data-darts-feedback, data-darts-status, data-darts-throw, data-darts-menu, data-darts-resign, data-darts-rules, data-darts-stats, data-darts-equipment, data-darts-sound, data-wait-note, data-invite, data-copy-invite, data-share-invite, data-cancel-wait, data-wait-error, data-equip-board, data-equip-dart, data-draw-answer, data-point, data-color, data-result-stage, data-progress-stage, data-result-experience, data-result-ranking, data-result-next, data-accept, data-card-src, data-meme, data-square, data-chat-close, data-reaction-clips, data-reactions-toggle, data-close, data-clip, data-loading-message, data-variant-rules, data-koks-explanation, data-rank, data-game-reactions, data-equipment, data-exit, data-kind, data-nards-tab, data-nards-inner-tab, data-nards-dice-size, data-chess-tab, data-chess-scroll, data-nards-collection, data-rules, data-result-spin, data-sound-settings, data-game-chat, data-player, data-actionable, data-resign, data-draw, data-nards-jackpot, data-rank-mode, data-rank-kind||
|[app-cashout.js](app-cashout.js)|data-view, data-src||
|[app-chat-attachments.js](app-chat-attachments.js)|data-action, data-user-id, data-user-name|closeGeneralAttachDropdown, closePersonalAttachDropdown|
|[app-chat-auth-guard.js](app-chat-auth-guard.js)|data-poker-chat-msg-src||
|[app-chat-bootstrap-prefetch.js](app-chat-bootstrap-prefetch.js)|data-view||
|[app-chat-bootstrap.js](app-chat-bootstrap.js)|data-shift-start, data-shift-end, data-view, data-invite-bound, data-copy-bound||
|[app-chat-club-access.js](app-chat-club-access.js)|data-delegation-bound, data-club-profile, data-club-uid, data-club-uname, data-chat-club-modal-close, data-club-act|closeChatClubAccessModal, bindChatClubAccessModalDelegation, openChatClubAccessModal|
|[app-chat-club-gate.js](app-chat-club-gate.js)|data-view|openClubChat, submitClubChatApplication|
|[app-chat-composer-core.js](app-chat-composer-core.js)||mountChatComposer|
|[app-chat-composer-send.js](app-chat-composer-send.js)||bindChatSendTap, bindChatComposerInputEvents, bindInitialComposerInputEvents, bindPersonalTouchSendFallback|
|[app-chat-contact-swipe-actions.js](app-chat-contact-swipe-actions.js)|data-chat-swipe-cancel-friend, data-chat-swipe-add-friend, data-chat-friend-pending, data-chat-name, data-chat-friend, data-chat-group|closeOtherSwipePanels|
|[app-chat-contacts-loader.js](app-chat-contacts-loader.js)|data-view, data-poker-login-action||
|[app-chat-contacts-render.js](app-chat-contacts-render.js)|data-status-fish-level, data-chat-status-level, data-chat-friend-pending, data-chat-specialty, data-chat-name, data-chat-friend, data-chat-group, data-chat-verified, data-chat-id, data-chat-initial, data-chat-online, data-chat-swipe-pin, data-chat-swipe-remove-friend, data-chat-swipe-cancel-friend, data-chat-swipe-add-friend||
|[app-chat-context-menu.js](app-chat-context-menu.js)|data-action, data-msg-id|showMenu, startTimer, closeIfOutside, bindMenuButton|
|[app-chat-conversation-shell.js](app-chat-conversation-shell.js)||showList, showConv|
|[app-chat-dialog-actions.js](app-chat-dialog-actions.js)|data-chat-user-id, data-chat-group, data-chat-user-name, data-user-id, data-user-name|openDialogsViewItem, bindClubChatAdminLongPress, startPress, openFromSuggestItem, showSuggest|
|[app-chat-dialog-preview.js](app-chat-dialog-preview.js)|data-pm-avatar, data-pm-id, data-pm-name|closeChatDialogPreviewModal, openChatDialogPreviewModal, bindChatDialogPreviewModalOnce|
|[app-chat-dialogs-meta.js](app-chat-dialogs-meta.js)|data-dialog-unread-for||
|[app-chat-dialogs.js](app-chat-dialogs.js)|data-filter||
|[app-chat-edit-delete-ui.js](app-chat-edit-delete-ui.js)|data-msg-id|startChatEdit|
|[app-chat-emoji-picker.js](app-chat-emoji-picker.js)|data-view|bindEmojiButton, toggleEmojiPicker, startLongPress|
|[app-chat-general-loader.js](app-chat-general-loader.js)|data-view||
|[app-chat-general-sender.js](app-chat-general-sender.js)|data-optimistic||
|[app-chat-group-add-members.js](app-chat-group-add-members.js)|data-pick-id, data-pick-name, data-remove-id, data-group-add-tab|closeModalAmFn|
|[app-chat-group-create.js](app-chat-group-create.js)|data-remove-id, data-pick-id, data-pick-name, data-create-group-tab|closeModal, openModal|
|[app-chat-group-info.js](app-chat-group-info.js)|data-gi-user-id, data-gi-user-name, data-gi-kick|closeModal, showGroupInfoSaveOkFeedback|
|[app-chat-group-pickers.js](app-chat-group-pickers.js)|data-chat-user-id, data-chat-user-name, data-chat-id, data-chat-group, data-chat-name, data-chat-online||
|[app-chat-guest-gate.js](app-chat-guest-gate.js)||bindGuestAuthButton|
|[app-chat-header-avatar.js](app-chat-header-avatar.js)|data-status-fish-level, data-status-level||
|[app-chat-identity-formatters.js](app-chat-identity-formatters.js)|data-app-id||
|[app-chat-keyboard-debug.js](app-chat-keyboard-debug.js)|data-view, data-app-version||
|[app-chat-keyboard-dock-composer-layout.js](app-chat-keyboard-dock-composer-layout.js)|data-view, data-debug-owned||
|[app-chat-keyboard-dock-foundation.js](app-chat-keyboard-dock-foundation.js)|data-view||
|[app-chat-keyboard-dock-lifecycle.js](app-chat-keyboard-dock-lifecycle.js)|data-view||
|[app-chat-keyboard-dock-viewport-events.js](app-chat-keyboard-dock-viewport-events.js)|data-view|bindChatComposerKeyboardEvents|
|[app-chat-keyboard-overlay.js](app-chat-keyboard-overlay.js)||closeTelegramIosComposeOverlay, openTelegramIosComposeOverlay, submitTelegramIosComposeOverlay, bindTelegramIosComposeOverlayGate|
|[app-chat-keyboard.js](app-chat-keyboard.js)|data-view||
|[app-chat-lifecycle.js](app-chat-lifecycle.js)|data-chat-overlay-mode, data-view, data-chat-load-older, data-document-name, data-chat-pdf-download, data-chat-pdf-share, data-chat-user-id|bindChatComposerInputEvents, bindChatComposerAreaDirectFocus, closeSwitcherDropdown, saveChatLastViewed, bindChatMsgNameProfileButtons, openUserModal|
|[app-chat-message-builders.js](app-chat-message-builders.js)|data-msg-id, data-msg-own, data-msg-text, data-msg-from, data-msg-from-name, data-optimistic, data-user-id, data-user-name, data-pm-avatar, data-pm-id, data-pm-name, data-emoji, data-source, data-with, data-chat-load-older||
|[app-chat-message-render-helpers.js](app-chat-message-render-helpers.js)|data-optimistic||
|[app-chat-message-render-runtime.js](app-chat-message-render-runtime.js)|data-chat-load-older, data-user-id||
|[app-chat-open-shell.js](app-chat-open-shell.js)||openClubChat, openClubChatShell, openPushDmImmediate, openConvFromDialogs|
|[app-chat-outgoing-helpers.js](app-chat-outgoing-helpers.js)|data-chat-retry, data-send-failed, data-optimistic||
|[app-chat-overscroll-debug.js](app-chat-overscroll-debug.js)|data-view||
|[app-chat-personal-loader.js](app-chat-personal-loader.js)|data-view||
|[app-chat-personal-sender.js](app-chat-personal-sender.js)|data-optimistic, data-view||
|[app-chat-polling.js](app-chat-polling.js)|data-view||
|[app-chat-presence-typing.js](app-chat-presence-typing.js)|data-view||
|[app-chat-push-open.js](app-chat-push-open.js)|data-view||
|[app-chat-reactions.js](app-chat-reactions.js)|data-with, data-msg-id, data-emoji, data-source, data-view|showReactionPicker, closePicker|
|[app-chat-reply-retry-glue.js](app-chat-reply-retry-glue.js)|data-chat-retry||
|[app-chat-self-pins.js](app-chat-self-pins.js)|data-msg-id, data-msg-from-name, data-msg-text|bindChatPinnedBarNavigate|
|[app-chat-tab-dialog-shell.js](app-chat-tab-dialog-shell.js)|data-view|showDialogs|
|[app-chat-templates.js](app-chat-templates.js)|data-template-index, data-action|saveTemplates, openTemplatesModal, closeTemplatesModal, showTemplatesMenu|
|[app-chat-unread.js](app-chat-unread.js)|data-poker-unread-display||
|[app-chat-user-modal.js](app-chat-user-modal.js)|data-user-id, data-chat-user-profile-panel, data-chat-user-profile-tab, data-target-user-id, data-open-user-id, data-profile-event-reaction, data-profile-event-reaction-users, data-profile-comment-reaction, data-comment-id, data-profile-comment-reaction-users, data-profile-comment-id, data-profile-event-author, data-user-name, data-user-avatar, data-profile-comment-delete, data-wall-edit, data-wall-pin, data-profile-event-id, data-profile-event-comments, data-chat-user-wall-personal-count, data-wall-tab, data-profile-rating-total, data-chat-sng-champion-open, data-app-version, data-chat-achievement-info, data-chat-achievement-title, data-chat-achievement-value, data-chat-achievement-state, data-chat-achievement-rule, data-chat-achievement-progress, data-chat-achievement-levels, data-chat-achievement-action, data-chat-achievement-action-label, data-chat-achievement-info-close, data-chat-achievement-info-action, data-view-target, data-chat-user-friend-pending, data-rv-action, data-status-fish-level, data-review-activity-profile, data-profile-superpower-close, data-chat-user-news-close|startChatUserModalAchievementsLoad, closeChatUserSuperpowerModal, openChatUserSuperpowerModal, closeChatUserModal, showChatUserModalNewsLoading, openChatUserModalNews, closeChatUserModalNews, showChatUserModalRatingAvatarFallback, showInitial, closeChatUserAchievementInfoModal, openChatUserAchievementInfoModal, openChatUserModalById, showCopiedMessage, openChatUserModalSummerRatingFromAchievement, openChatUserRespectVoters, showChatUserFriendAlert, closeRespectVotersModal|
|[app-chat-view-glue.js](app-chat-view-glue.js)|data-chat-user-id||
|[app-chat-voice-media.js](app-chat-voice-media.js)|data-voice-rate|bindChatVoicePlaybackSpeed|
|[app-chat-voice-recording.js](app-chat-voice-recording.js)||startVoiceTimer, startRecording|
|[app-city-game.js](app-city-game.js)|data-engine, data-award-summary, data-award-description, data-award-facts, data-award-counter, data-award-prev, data-award-next, data-award-close, data-held, data-city-radio-close, data-hall-garage, data-city-villa-return||
|[app-city-launch.js](app-city-launch.js)|data-city-admin-entry||
|[app-click-sound.js](app-click-sound.js)|data-view-target, data-nav-target, data-menu-item, data-hall-fish-open, data-private-cash-open, data-sng-open, data-click-sound, data-private-cash-subscribe, data-view||
|[app-club-choice-vote.js](app-club-choice-vote.js)|data-club-choice-copy, data-club-choice-copy-feedback, data-club-choice-profile-nick, data-club-choice-rating-nick, data-club-choice-profile-id, data-club-choice-close, data-club-choice-share, data-club-choice-round-badge, data-club-choice-loading-label, data-club-choice-candidate-view, data-club-choice-edit, data-club-choice-remove, data-club-choice-form, data-club-choice-candidate-form, data-club-choice-cancel-edit, data-club-choice-profile, data-club-choice-vote, data-club-choice-candidate, data-club-choice-tab, data-club-choice-tab-panel, data-club-choice-votes-round, data-club-choice-countdown, data-club-choice-pause, data-club-choice-new-draft|showAlert, openTelegramShare, openCandidateProfile, openProfileOverlay, openModal, closeModal, mountInline, startHomePlaqueTimer, startTimer, bind|
|[app-club-hints.js](app-club-hints.js)|data-view, data-play-panel|close, show|
|[app-club-honors.js](app-club-honors.js)|data-honors-close, data-honors-step, data-honors-hologram, data-honors-ring-month, data-honors-equip-ring, data-honors-wardrobe, data-honors-retry, data-award-mini-close, data-evening-cups-nick, data-club-honors-nick, data-honors-award-month, data-week-cup, data-evening-ring, data-club-honors-open, data-honors-award-nick, data-level-honors-nick, data-home-honor-rings, data-honors-section, data-honors-issue, data-home-rings-retry|selectRingMonth, open, openAwardMini|
|[app-club-reviews.js](app-club-reviews.js)|data-review-action, data-view, data-review-back, data-id, data-review-avatar-fallback, data-name, data-review-read-id, data-review-emoji-picker, data-type, data-view-target|openingPotContext, open|
|[app-club-tasks.js](app-club-tasks.js)|data-task-action, data-task-id, data-task-status, data-tasks-status|saveClubTasksPlannerItems, saveClubTasksPlannerDomOrder, startClubTasksPlannerDrag, bindClubTasksPlannerDrag|
|[app-club-tour.js](app-club-tour.js)|data-view-target, data-view, data-profile-tabs-bound, data-download-panel|save, enter|
|[app-club-welcome.js](app-club-welcome.js)||leave, close, showEntrance, saveAppearance|
|[app-cooler-flight.js](app-cooler-flight.js)|data-flight-countdown, data-view, data-flight-action, data-flight-mode|saveBest, startSolo, submit, joinRoom, showTop|
|[app-daily-poker.js](app-daily-poker.js)|data-view, data-poker-login-action, data-daily-poker-winners-toggle, data-home-daily-rules, data-close, data-text, data-copy, data-daily-poker-status-retry, data-daily-poker-spins-info|showLoginRequiredMessage, toggleWinnersExpanded, showSpinsHelp, showHandEffect, openingHandLine, showMessage, openDailyPokerRequirementLink, openDailyPokerInvite, openTelegramShare, toggleDailyPokerReminder, startDealFire, bind|
|[app-equilator.js](app-equilator.js)|data-equilator-range-preset, data-equilator-range-target, data-equilator-range-label, data-equilator-range-panel-dock, data-equilator-range-toggle, data-equilator-range-panel, data-view, data-equilator-slot, data-rank, data-suit|closeRangePanel, openPicker, closePicker|
|[app-game-touch-guard.js](app-game-touch-guard.js)|data-input, data-hold||
|[app-games.js](app-games.js)|data-download-app, data-download-back, data-download-page, data-rank, data-suit|saveDailyPredictionStorage, startDailyPredictionTimer, openDailyPredictionModal, closeDailyPredictionModal, showPlastererBoard|
|[app-garage-3d.js](app-garage-3d.js)|data-engine||
|[app-garage-catalog.js](app-garage-catalog.js)||savedLoadout, switchChassis|
|[app-garage-radio.js](app-garage-radio.js)|data-garage-music-toggle, data-garage-radio, data-radio-toggle, data-radio-track, data-radio-status, data-radio-volume, data-radio-volume-label, data-radio-prev, data-hall-garage, data-radio-next, data-space, data-garage-focus|save, toggleMusic|
|[app-garage-showcase.js](app-garage-showcase.js)|data-showcase-badge, data-hall-showcase, data-showcase-detail, data-showcase-tab, data-showcase-focus, data-showcase-open, data-showcase-hall, data-chat-user-profile-panel, data-showcase-news, data-showcase-nick, data-profile-avatar, data-showcase-view, data-rating-look|openLook|
|[app-garage-workshop.js](app-garage-workshop.js)|data-shelf-art, data-shelf-key, data-reward-slot, data-all-rewards, data-day-rank, data-wardrobe-family, data-save, data-reset, data-patch-text, data-garage-close, data-watch-back, data-garage-defaults, data-choice, data-car-family, data-plate-example, data-target, data-garage-icon-fallback, data-garage-wardrobe-icon, data-option-art, data-outfit-remove, data-category, data-kind, data-car-zoom, data-car-zoom-value, data-visor, data-options-scroll, data-wheel-color, data-wheel-hex, data-wheel-color-reset, data-vinyl-text, data-patch-count, data-plate-number, data-plate-region, data-plate-feedback, data-hall-garage|showRewards, mountCollection, mountDrawer, toggle, selected, mountWardrobeFilter|
|[app-hall-card-pick.js](app-hall-card-pick.js)||save|
|[app-hall-fame.js](app-hall-fame.js)|data-view, data-hall-section, data-quote-bound, data-hall-top2026-place, data-hall-top2026-fixed-name, data-hall-top2026-fixed-amount, data-hall-top2026-plaque-bound, data-hall-panel, data-telegram-app-url, data-hall-fame-share, data-hall-fame-action, data-hall-fish-close, data-roster-find, data-roster-total, data-hall-fish-tab, data-hall-fish-achievement-detail-close, data-hall-fish-achievement-details, data-user-name, data-hall-fish-achievement-title, data-hall-fish-calendar-detail-close, data-hall-fish-calendar-add-date, data-roster-pending, data-user-id, data-user-level, data-digits, data-level-honors-id, data-level-honors-nick, data-hall-fish-level-more, data-hall-fish-level-search, data-hall-fish-level-search-count, data-hall-fish-level-results, data-hall-fish-achievement-share-row, data-hall-fish-achievement-share, data-hall-fish-achievement-action, data-hall-fish-achievement-text, data-hall-fish-day-hero-month, data-hall-fish-achievement-month, data-hall-fish-period-copy, data-hall-fish-achievement-tab, data-leader-id, data-leader-nick, data-hall-fish-achievement-back, data-hall-fish-calendar-date, data-hall-fish-calendar-details, data-hall-fish-birthday-edit, data-hall-fish-birthday-name, data-hall-fish-birthday-value, data-hall-fish-upcoming-more, data-hall-fish-calendar-month, data-hall-fish-upcoming-filter, data-hall-profile-loading, data-hall-profile-bound, data-roster-vehicle, data-vehicle-renderer, data-hall-fish-open|showHallOfFamePanel, navigateToHallFameSection, navigateToHallFameBlogTop15, openHallFishVoteTab, openHallFishSngFinalistsTab, openHallFishAchievementTab, openHallFishBirthdaysTab, openHallFishRatingModal, openProfile|
|[app-hall-table.js](app-hall-table.js)|data-card-effect, data-table-level, data-table-xp, data-table-target, data-table-action, data-club-honors-open, data-phase, data-pick-card, data-coupon-code, data-coupon-redeem, data-coupon-status, data-card-replay|openChest, showFace|
|[app-hero-builder.js](app-hero-builder.js)|data-worn-slot, data-worn-item, data-chat-user-profile-panel, data-hero-inspect, data-profile-hero-open, data-hero-action, data-outfit, data-model, data-hero-select, data-item, data-style, data-enabled, data-hero-zoom, data-hero-detail-focus, data-hero-compare, data-selection, data-character, data-wardrobe-mode, data-hero-ownership, data-hero-collection, data-hero-filter, data-hero-search, data-hero-favorites, data-trade-partner, data-offer, data-inspect-zoom, data-inspect-focus, data-look, data-award, data-choice-id, data-choice, data-hero-tab, data-slot|selectedItem, savedLooks, showSelection|
|[app-home-club-info-modals.js](app-home-club-info-modals.js)|data-guestbook-close, data-guestbook-tab, data-guestbook-copy, data-guestbook-emoji-toggle, data-guestbook-emoji-picker, data-guestbook-emoji, data-guestbook-avatar-fallback, data-guestbook-bind, data-view-target, data-guestbook-profile, data-profile-name, data-profile-avatar, data-guestbook-delete-comment, data-post-id, data-guestbook-comment, data-guestbook-reaction, data-emoji, data-guestbook-reaction-users, data-guestbook-delete-post, data-guestbook-post|openCharter, closeCharter, openWelcome, closeWelcome, bindWelcomeOpen, bindingGateHtml, openPoker21Binding, confirmDelete, openReactionPicker, open, close, openAuthorProfile, submitPost|
|[app-home-cups.js](app-home-cups.js)|data-cups-close, data-all-cup, data-cup-close, data-cups-all, data-cups-step, data-cup-index|showAll, show|
|[app-home-daily-poker.js](app-home-daily-poker.js)|data-view, data-home-daily-mount, data-home-daily-retry, data-home-daily-close, data-view-target, data-home-daily-details, data-home-daily-rules|startStatus, mount, start|
|[app-home-daily-total.js](app-home-daily-total.js)|data-api-base|start|
|[app-home-deeplinks.js](app-home-deeplinks.js)|data-view, data-profile-event-id, data-profile-event-comments, data-confirm-telegram-chat|openViewThen, openHomeModalDeepLink|
|[app-home-friend-news.js](app-home-friend-news.js)|data-day-hero-push, data-news-image-fallback, data-view-target, data-home-news-event-id, data-home-news-read-id, data-profile-friends-panel, data-friends-src, data-home-friend-news-close, data-club-wins-day, data-club-cash-replay-body, data-cash-unit, data-cash-panel, data-club-cash-retry, data-cash-category, data-cash-player, data-cash-hand, data-home-news-reaction, data-home-news-reaction-users, data-home-comment-reaction, data-comment-id, data-home-comment-reaction-users, data-home-comment-id, data-home-news-comment-author, data-user-id, data-user-name, data-user-avatar, data-home-comment-delete, data-home-news-add-reaction, data-home-comment-reply, data-home-comment-reply-cancel, data-home-comment-emoji, data-home-news-copy-event, data-home-news-share-image, data-club-honors-nick, data-home-news-comments, data-home-news-comment-form, data-home-comment-emoji-toggle, data-profile-avatar, data-home-news-player-id, data-home-news-player-name, data-home-news-player-avatar, data-news-admin-telegram, data-day-rank, data-home-news-target, data-news-type, data-showcase-news, data-showcase-nick, data-month-ranking, data-home-news-achievements-open, data-club-news-write, data-club-news-open, data-profile-wall-tab, data-club-honors-open, data-honors-award-month, data-week-cup|saveFriendReadCache, openNewsPlayerProfile, saveGeneratedEvents, showReactionUsers, openReactionPicker, showIndex, startRotation, showClubIndex, showResult, openModal, openClubModal, closeModal, bind, mountWhenProfileReady|
|[app-home-gazette-comments.js](app-home-gazette-comments.js)|data-gazette-comment-member-id, data-gazette-comment-display-name, data-gazette-comment-delete, data-gazette-comment-article, data-gazette-text-enc||
|[app-home-gazette-tasks.js](app-home-gazette-tasks.js)|data-gazette-article, data-gazette-draft, data-reveal-draft, data-gazette-open, data-close-gazette, data-view-target, data-hall-shame, data-gazette-article-link, data-api-base, data-gazette-article-comments-article-id, data-gazette-comments-injected, data-poker-login-action, data-gazette-article-actions, data-gazette-comment-member-id, data-gazette-comment-display-name, data-spring-league|showGazetteView, openGazette, closeGazette, bindGazetteOpenTrigger, bindSubscribeClick, bindGazetteCommentsDelegated, bindGazetteCommentKeyboardRepair|
|[app-home-init.js](app-home-init.js)|data-theme, data-home-scroll-target, data-view, data-header-menu-close, data-header-copy-home-label, data-status-fish-level, data-cashout-chat-user-id, data-cashout-chat-user-name, data-home-free-countdown|showHallFishLoadError, openHeaderFishRatingModal, bindHeaderStatusOpen, start|
|[app-home-jackpot-guide.js](app-home-jackpot-guide.js)|data-jackpot-guide-zoom, data-jackpot-guide-close, data-home-image, data-jackpot-guide-open, data-jackpot-monkey|openGuide|
|[app-home-media.js](app-home-media.js)|data-avatar-full, data-gazette-article-link, data-chat-pdf-download, data-document-name, data-chat-pdf-share|showGallerySlide, openSingle, openGallery, openGalleryFromNodeList, closeLightbox, openPdfViewer, closePdfViewer|
|[app-home-month.js](app-home-month.js)|data-home-month-achievement, data-home-reward-tab, data-description||
|[app-home-planner-editor.js](app-home-planner-editor.js)|…, …, …, …, …, …, …, …, …, …, …, …, …, …, data-planner-access, …, …, …|saveTasks, openPlannerModal, closePlannerModal, bindPlannerModalKeyboardRepair|
|[app-home-planner-runtime.js](app-home-planner-runtime.js)|data-planner-access|closeHeaderMoreMenu|
|[app-home-tasks.js](app-home-tasks.js)|data-view|openPartnership, closePartnership, saveMttProgress, showTask, bindOptions|
|[app-home-vpn-proxy-modal.js](app-home-vpn-proxy-modal.js)|data-vpn-proxy-linkify, data-gazette-article-comments-article-id, data-vpn-proxy-open, data-vpn-trial-analytics-bound, data-vpn-proxy-share-bound, data-gazette-comment-member-id, data-gazette-comment-display-name|openModal, closeModal, bindVpnProxyKbRepair|
|[app-home-widgets-bootstrap.js](app-home-widgets-bootstrap.js)|data-private-cash-open, data-sng-open, data-tournament-bet-open, data-hall-fish-achievements-open, data-hall-fish-open, data-club-choice-round-badge, data-view, data-hall-fish-close, data-roster-find, data-roster-total, data-hall-fish-tab|openHallFishSkeleton, closeHallFishSkeleton, showLoadError, openWidget|
|[app-html-fragments.js](app-html-fragments.js)|data-poker-fragment-skeleton, data-view, data-html-fragment-view, data-html-fragment, data-gazette-open, data-global-modal-fragment, data-chat-pdf-download, data-chat-pdf-share, data-open-image-lightbox, data-open-pdf-viewer, data-admin-report-tab, data-admin-report-panel, data-app-version, data-admin-report-module, data-admin-report-loaded, data-admin-report-sent-archive, data-rakeback-room-tab, data-rakeback-generated, data-rakeback-shell-placeholder, data-rakeback-template-toggle, data-rakeback-shell-placeholder-toggle, data-rakeback-row|startPublicQueues, start, openAdminReportSentShell, bindAdminReportRakebackShellPlaceholder, openAdminReportRakebackShell, closeAdminReportShellModal, bindAdminReportShellModal, openAdminReportShellModal, openAdminReportShellWhenReady, openPrewarmedGlobalModalTarget|
|[app-last-buy-in-campaign-game.js](app-last-buy-in-campaign-game.js)|data-start, data-input, data-bet, data-booth-leave, data-booth-answer, data-complete, data-retry-art|openBooth, showPause|
|[app-last-buy-in-comic-game.js](app-last-buy-in-comic-game.js)|data-action, data-select, data-helper, data-start, data-resume||
|[app-last-buy-in-engine.js](app-last-buy-in-engine.js)||enterRomaRoom|
|[app-last-buy-in-game.js](app-last-buy-in-game.js)|data-hold, data-brothers-next, data-resume, data-retry, data-done, data-bet|showBrothersIntro, toggle|
|[app-last-buy-in-gucci-game.js](app-last-buy-in-gucci-game.js)|data-time, data-walls, data-breath, data-start, data-complete||
|[app-last-buy-in-hidden-game.js](app-last-buy-in-hidden-game.js)|data-counter, data-zoom, data-hint, data-group, data-count, data-start, data-item, data-next, data-complete, data-resume||
|[app-last-buy-in-lunapark.js](app-last-buy-in-lunapark.js)|data-luna-enter, data-luna-close||
|[app-last-buy-in-park-game.js](app-last-buy-in-park-game.js)|data-park, data-tab, data-tool|save|
|[app-last-buy-in-race-3d.js](app-last-buy-in-race-3d.js)|data-engine, data-map-zone, data-map-progress, data-place, data-lap, data-pause, data-rpm-needle, data-speed, data-gear, data-key, data-loading, data-start, data-restart, data-camera, data-nitro-ring, data-held||
|[app-last-buy-in-story.js](app-last-buy-in-story.js)|data-mission-start, data-mission-cancel, data-map-chapter, data-city-admin-entry, data-chapter, data-preboss, data-boss, data-test-resume, data-test-menu|startMusic, saveRun, selectMapChapter, startChapter, enterStory, closeStoryGame, toggleCinemaPause|
|[app-last-buy-in-td-engine.js](app-last-buy-in-td-engine.js)||start|
|[app-last-buy-in-td-game.js](app-last-buy-in-td-game.js)|data-pause, data-sector, data-overview, data-speed, data-builder, data-tower, data-wave, data-sell, data-hero, data-help, data-governor, data-difficulty, data-shared, data-blitz, data-resume, data-begin, data-continue, data-settings, data-give, data-repair, data-close, data-cede, data-research, data-move, data-spell, data-train|save, closeModal|
|[app-lazy-loader.js](app-lazy-loader.js)|data-poker-lazy-domain, data-poker-loaded, data-poker-lazy-loaded-from, data-news-preloaded, data-poker-lazy-position, data-view-target, data-club-news-open, data-profile-hero-open, data-table-alerts-open, data-last-longer-strip, data-view|showNewsButton, openWhenReady, openAlerts|
|[app-link-stats.js](app-link-stats.js)|data-count, data-cost-label, data-partial, data-lifetime-cost, data-budget-amount-label, data-link-id, data-subgroup-budget, data-budget-gap, data-budget-record-link, data-budget-edit, data-budget-delete, data-summary, data-body, data-players, data-restore-link, data-link-details, data-hide-link, data-summary-field, data-matrix-link-details, data-close-link-details|showBudgetPanel, showBudgetStatistics, saveHiddenLinks, showSubgroups, saveOrder|
|[app-living-board-preview.js](app-living-board-preview.js)|data-meme, data-closed||
|[app-lounge-live.js](app-lounge-live.js)||start|
|[app-monkey-race-campaign.js](app-monkey-race-campaign.js)||enterBoss|
|[app-monkey-race.js](app-monkey-race.js)|data-race-action, data-view|start, join, submit, showBossDialogue|
|[app-my-summary.js](app-my-summary.js)|data-chart-unread, data-summary-tab, data-view-target, data-summary-friends, data-summary-schedule-tab, data-download-page, data-close, data-send, data-save, data-summary-share-results, data-summary-pin, data-summary-catalog-status, data-summary-progress, data-chat-achievement-, data-chat-achievement-title, data-starting-hands-open, data-profile-hero-open, data-view, data-summary-review, data-summary-refresh|showHeaderBonus, closeStartingHands, openStartingHands|
|[app-nards-tournaments.js](app-nards-tournaments.js)|data-tour-tab, data-prize-amount, data-tour-back||
|[app-navigation-scroll.js](app-navigation-scroll.js)|data-view, data-profile-scroll-key|bindPanelScrollIntent|
|[app-network.js](app-network.js)|data-api-base|leave|
|[app-news-archive-view.js](app-news-archive-view.js)|data-club-sng-winner, data-club-achievement, data-month-ranking, data-club-rankings-month, data-archive-more||
|[app-news-card-export.js](app-news-card-export.js)|data-home-news-read-id, data-home-news-event-id, data-news-image-fallback, data-news-admin-telegram, data-close, data-send, data-download||
|[app-news-reaction-dialogs.js](app-news-reaction-dialogs.js)|data-reaction-profile-id, data-reaction-profile-name, data-reaction-profile-avatar, data-picker-reaction|showReactionUsers, openReactionPicker|
|[app-play-flow.js](app-play-flow.js)|data-download-page, data-play-flow, data-play-panel-target, data-tournament-character, data-view-target, data-play-next, data-play-prev, data-evening-villa-game, data-villa-game-description, data-villa-game-error, data-villa-game-confirm, data-villa-game-cancel|show|
|[app-player-crm-charts.js](app-player-crm-charts.js)|data-crm-chart-point, data-crm-chart-series|showChartTooltip|
|[app-player-crm-formatters.js](app-player-crm-formatters.js)|data-crm-sort-scope, data-crm-sort-field||
|[app-player-crm-periods.js](app-player-crm-periods.js)|data-crm-modal-period, data-crm-modal-date-from, data-crm-modal-date-picker, data-crm-modal-date-to|selectedPeriodRange|
|[app-player-crm-registrations.js](app-player-crm-registrations.js)|data-crm-sort-scope, data-crm-sort-field, data-crm-show-all-registrations, data-crm-export-registrations, data-crm-open-player|closeRegistrationModal, closePokerPlusModal, closeVisitsModal|
|[app-player-crm-runtime-core.js](app-player-crm-runtime-core.js)|data-crm-copy-week-report, data-crm-refresh-week-report, data-crm-manager-dialog-id, data-crm-filter, data-crm-retry-players, data-crm-player, data-crm-open-player, data-crm-unblock-id, data-crm-edit-player, data-crm-show-all-general-messages, data-crm-use-segment, data-crm-broadcast-segment, data-crm-broadcast-channel, data-crm-broadcast-format, data-crm-broadcast-emoji, data-crm-bot-only, data-crm-push-only, data-crm-metric-help, data-crm-metric-label, data-crm-layout-move, data-crm-layout-visibility, data-crm-layout-id, data-crm-link-preview, data-crm-links-tab, data-crm-category-access-open, data-crm-links-more, data-crm-link-details, data-crm-link-card-metric, data-crm-link-card-deposit, data-crm-link-category-value, data-crm-link-category-save, data-crm-link-category-status, data-crm-link-calculation-status, data-crm-link-view, data-crm-link-report-refresh, data-crm-link-preview-body, data-crm-link-players-body, data-crm-link-copy, data-crm-link-delete, data-access-category, data-access-create-hint, data-crm-category-access-create, data-access-list, data-crm-category-access-revoke, data-access-result, data-crm-inline-players-more, data-crm-links-refresh, data-crm-participants-more, data-ci-result, data-ci-span, data-ci-source, data-ci-refresh, data-ci-tab, data-crm-panel, data-crm-tab, data-crm-nav-level, data-crm-stats-subtabs, data-crm-shared-period-toolbar, data-admin-report-panel, data-crm-daily-poker-tab, data-crm-daily-debits-sort, data-crm-raffles-tab, data-crm-raffles-sort, data-crm-open, data-crm-refresh-broadcast-report, data-crm-purge-blocked-subscribers, data-crm-resume-job, data-crm-pause-job, data-crm-cancel-job, data-crm-resume-broadcast, data-crm-retry-failed-broadcast, data-crm-broadcast-preview-close, data-crm-range-nav, data-crm-range-close, data-crm-range-day, data-crm-period-tab, data-crm-chart-period-tab, data-crm-refresh-stats, data-crm-refresh-blocked, data-crm-send-section, data-crm-links-create-toggle, data-crm-close-link-details-modal, data-crm-sort-field, data-crm-sort-scope, data-crm-close-player-modal, data-crm-close-dialog-modal, data-crm-close-registration-modal, data-crm-close-pokerplus-modal, data-crm-close-general-messages-modal, data-crm-close-visits-modal, data-crm-close-bot-modal, data-crm-close-push-modal, data-crm-close-daily-poker-modal, data-crm-close-raffles-modal, data-crm-general-messages-modal, data-crm-visits-modal, data-crm-visits-sections-modal, data-crm-bot-modal, data-crm-push-modal, data-crm-daily-poker-modal, data-crm-raffles-modal, data-crm-pokerplus-modal, data-crm-registrations-modal, data-crm-show-all-registrations, data-crm-export-registrations, data-crm-manager-dialogs, data-crm-date-range, data-crm-date-picker, data-crm-modal-date-picker, data-crm-modal-date-to, data-crm-modal-date-from, data-crm-date-range-popover, data-crm-modal-period, data-crm-chart-series, data-crm-chart-point, data-view|closeManagerDialogModal, selectedPlayer, closePlayerModal, closeGeneralMessagesModal, closeBotModal, closePushModal, selectBroadcastChannel, showCrmLinkMetricHelp, saveCrmLinkLayout, bindCrmLinkOrder, saveCrmLinkCategory, openCrmLinkDetails, closeCrmLinkDetailsModal, showChatModalLoading, mountClubInsights, openCrmCalculations, closeDailyPokerModal, closeRafflesModal, showCrmLoading, selectedStatsAuxiliaryKey, startBroadcastProgressPolling, closeBroadcastPreview, showBroadcastPreview, saveSelectedPlayer, closeCrmDateRangePicker, openCrmDateRangePicker, toggleCrmDateRangePicker, openDatePicker, bindOnce|
|[app-player-crm-runtime.js](app-player-crm-runtime.js)|data-app-version||
|[app-player-crm-stats.js](app-player-crm-stats.js)|data-crm-registrations-modal, data-crm-pokerplus-modal, data-crm-bot-modal, data-crm-push-modal, data-crm-daily-poker-modal, data-crm-raffles-modal||
|[app-player-crm-viewport-shell.js](app-player-crm-viewport-shell.js)|data-view||
|[app-player-hall-equipment.js](app-player-hall-equipment.js)|data-close, data-level, data-status, data-save||
|[app-player-hall.js](app-player-hall.js)|data-villa-start-room, data-villa-start-room-status, data-hall-detail-close, data-hall-register, data-hall-art, data-hall-object, data-hall-item, data-hall-camera, data-hall-section, data-hall-tab, data-nards-awards, data-hall-edit, data-slot, data-hall-shelf, data-hall-pick, data-hall-picker-back, data-hall-save, data-hall-neon, data-hall-light, data-hall-map-zoom, data-hall-character, data-hall-garage, data-level-progress, data-garage-vehicle, data-admin-garage, data-camera, data-space, data-lounge-focus, data-garage-focus, data-theme, data-hall-space, data-garage-use, data-billiards-play, data-billiards-copy-link, data-game, data-game-background, data-living-menu, data-nards-tournaments, data-living-game, data-living-equipment, data-living-set-name, data-rating-kind, data-rating-mode, data-living-rating-close, data-living-rating-kind, data-living-rating-mode, data-living-ranking, data-living-rating-self, data-living-rating-zoom, data-living-rating-retry, data-living-board-flip, data-living-board-toggle, data-chess-copy-link, data-living-focus-close, data-admin-game-stats, data-living-invite, data-living-copy-link, data-villa-darts, data-garage-src, data-garage-locked, data-house-passage, data-garage-workshop, data-bicycle-workshop, data-scooter-workshop, data-imported-car-workshop, data-focus, data-villa-story, data-villa-city, data-hoverboard-preview, data-hall-close, data-state, data-wall-ready, data-vehicle-renderer, data-hall-goal, data-achievement, data-hall-locked, data-hall-filter, data-hall-owner, data-hall-theme, data-hall-move, data-step, data-hall-toggle, data-hall-result, data-hall-entry, data-hall-retry, data-player-hall-open, data-lounge-add, data-lounge-choose, data-lounge-save, data-hall-map, data-lounge-refresh, data-profile-tab, data-lounge-retry, data-lounge-visit, data-hall-light-toggle|startRoomControl, saveStartRoom, selectedItems, openNardsAwards, saveLight, openHouseMap, mountWorkshop, mountBicycleWorkshop, mountScooterWorkshop, selectRoom, openItem, showRoomHint, showHallHint, open, mountEntry, close|
|[app-player-lounge.js](app-player-lounge.js)|data-lounge-focus, data-hall-map, data-live-state, data-lounge-refresh, data-lounge-choose, data-lounge-visit, data-lounge-retry, data-lounge-add, data-lounge-save||
|[app-private-cash.js](app-private-cash.js)|data-private-cash-loading-label, data-private-cash-bonus-remove, data-private-cash-bonus-preview, data-private-cash-bonus-index, data-private-cash-bonus, data-private-cash-bonus-amount, data-private-cash-bonus-condition, data-private-cash-bonus-add, data-private-cash-close, data-private-cash-open, data-private-cash-manual-suggestions, data-private-cash-manual-pick, data-private-cash-manual-label, data-private-cash-manual-query, data-private-cash-form, data-private-cash-edit-cancel, data-private-cash-set-status, data-private-cash-event, data-private-cash-share, data-private-cash-copy, data-private-cash-subscribe, data-seat-index, data-private-cash-profile, data-private-cash-profile-name, data-private-cash-cancel, data-private-cash-join, data-private-cash-approve, data-private-cash-reject, data-private-cash-warn, data-private-cash-unwarn, data-private-cash-remove, data-private-cash-edit, data-private-cash-tab, data-private-cash-archive-id, data-private-cash-active-tab|showAlert, openTelegramShare, openModal, closeModal, bind|
|[app-profile-appearance.js](app-profile-appearance.js)|data-player-hall-open, data-appearance-frame-choice, data-profile-hero-open, data-appearance-frame, data-profile-appearance-open|mountIdentity, mountCard, open|
|[app-profile-avatar.js](app-profile-avatar.js)|data-poker-avatar-bound, data-avatar-close, data-avatar-upload, data-avatar-id|showAvatarFeedback, openProfileAvatarChoiceModal, closeProfileAvatarChoiceModal, savePresetAvatar, openProfileAvatarFilePicker|
|[app-profile-detail-modals.js](app-profile-detail-modals.js)|data-profile-month-story-close, data-profile-month-story-content, data-profile-fish-collection-close, data-profile-points-info-close|closeProfileMonthStory, openProfileMonthStory, closeProfileFishCollectionModal, openProfileFishCollectionModal, closeProfilePointsInfoModal, openProfilePointsInfoModal|
|[app-profile-friends.js](app-profile-friends.js)|data-section, data-user-id, data-chat-user-id, data-view-target, data-friends-unread, data-profile-search-suggestion, data-find-friend-user-id, data-find-friend-user-name, data-find-friend-avatar, data-fallback-src, data-hall-fish-open, data-user-name, data-avatar-url, data-friends-section, data-friend-alerts-all, data-delete-kind|openFoundProfile, closeFriendsModal|
|[app-profile-hero.js](app-profile-hero.js)||closeProfileNameEditor, openProfileNameEditor|
|[app-profile-pokerplus.js](app-profile-pokerplus.js)|data-profile-pokerplus-stats-tab, data-profile-pokerplus-stats-period, data-profile-pokerplus-stats-kind, data-profile-pokerplus-stats-visible, data-profile-pokerplus-stats-state, data-profile-pokerplus-stats-visibility-kind, data-profile-pokerplus-stats-title, data-profile-pokerplus-refresh-key, data-register-date, data-key-join, data-view-target, data-download-panel, data-key-back, data-key-paste, data-profile-pokerplus-stats-date|savePokerPlusStatsVisible, bindPokerPlus|
|[app-profile-shows.js](app-profile-shows.js)|data-poker-show||
|[app-profile-user-info.js](app-profile-user-info.js)|data-profile-telegram-visible, data-profile-specialty||
|[app-profile.js](app-profile.js)|data-profile-card-src, data-profile-tab, data-friends-src, data-profile-wall-edit, data-profile-wall-pin, data-profile-scroll-key, data-profile-wall-tab, data-profile-wall-image-remove, data-profile-poker21-tab, data-profile-poker21-tab-panel, data-profile-gender, data-level-rewards-open, data-level-rewards-close, data-level-rewards-select, data-review-activity-profile, data-account-settings, data-profile-prize-details, data-showcase-detail, data-close, data-send, data-profile-rating-total, data-profile-prize-share, data-profile-month-summary, data-poker-lazy-domain, data-poker-loaded, data-poker-lazy-loaded-from, data-chat-achievement-info, data-profile-month-story, data-profile-specialty, data-profile-preference-kind, data-profile-preference, data-fish-collection-bound, data-profile-points-info-bound, data-status-tip, data-respect-voters-bound, data-profile-appearance-open|openProfileDetail, showProfileOwnWallError, submitProfileOwnWall, openProfilePublicCard, saveProfileHeroGender, openProfilePassport, close, saveP21Id, togglePlatform, savePersonal, showDetailsFeedback, showSpecialtyFeedback, showCityFeedback, showPreferenceFeedback|
|[app-push.js](app-push.js)|data-release-id, data-app-version, data-build||
|[app-pwa-auth-email-login.js](app-pwa-auth-email-login.js)||saveLastEmail, exit, start, submit, submitOnEnter, mountDigits|
|[app-pwa-auth-entry-screen.js](app-pwa-auth-entry-screen.js)|data-pwa-enter-mounted, data-miniapp-auth-enter-mounted, data-pwa-widget-mounted|mountPwaEmailLogin, mountPwaUsernameCodeLogin, mountAuthEnterButtons, mountPwaStandaloneEnterButton, mountMiniAppAuthEnterButtons, showPwaStandaloneEntryScreen|
|[app-pwa-auth-keyboard-lift.js](app-pwa-auth-keyboard-lift.js)|data-scene||
|[app-pwa-auth-language-ui.js](app-pwa-auth-language-ui.js)|data-pwa-auth-lang-bound|bindLocaleButton|
|[app-pwa-auth-mode.js](app-pwa-auth-mode.js)|data-vk-app-id, data-telegram-bot-id||
|[app-pwa-auth-overlay.js](app-pwa-auth-overlay.js)|data-scene, data-auth-mode|showPwaAuthScreen, showIdentifyingMini, openOverlayAuthEntryScreen|
|[app-pwa-auth-runtime.js](app-pwa-auth-runtime.js)|data-telegram-app-url, data-telegram-bot-id, data-tg-popup-fetch-started, data-view, data-gazette-open, data-pwa-enter-mounted, data-poker-login-action, data-api-base, data-onauth, data-pwa-widget-mounted, data-telegram-login, data-size, data-radius, data-userpic|mountTelegramExternalBrowserEscapeBtn, mountTelegramLoginPopupButton, mountVkLoginForPwa, mountPwaUsernameCodeLogin, mountPwaStandaloneEnterButton, mountMiniAppAuthEnterButtons, showPwaStandaloneEntryScreen, mountPwaEmailLogin, showAuthorized, showUnauthorized, openHeaderPoker21Levels, openWhenReady, closeHeaderMoreMenuFromAction, openHeaderPoker21Profile, bindSharedAccountAuthTriggers, openModal, closeModal, openSharedAccountAuthFlow, bindSharedLoginActionButtons, mountTelegramLoginWidgetForPwa, bind|
|[app-pwa-auth-session.js](app-pwa-auth-session.js)|data-api-base|closeOnce|
|[app-pwa-auth-telegram-code.js](app-pwa-auth-telegram-code.js)|data-auth-mode|mountTelegramSteps, save, showCodeSentToBotHint, saveLastUsername|
|[app-pwa-open-handlers.js](app-pwa-open-handlers.js)|data-view|showMsg|
|[app-raffles-active-view.js](app-raffles-active-view.js)|data-raffle-action||
|[app-raffles-admin-create.js](app-raffles-admin-create.js)|data-price, data-name, data-tournament-day, data-group-index, data-raffle-duplicate-source|switchRaffleCreatePanel|
|[app-raffles-broadcast.js](app-raffles-broadcast.js)||submitBroadcast|
|[app-raffles-completed.js](app-raffles-completed.js)|data-raffle-winner-tabs-key, data-raffle-id, data-raffle-number, data-raffle-winner-tab, data-raffle-winner-panel, data-raffle-ready-deadline, data-raffle-ready-start, data-raffle-ready-refresh-key, data-raffle-ready-timer-mode, data-raffle-ready-timer-label, data-raffle-draw-pending, data-view, data-raffle-private-cash-open, data-winner-user-id, data-winner-slot-id, data-user-id, data-user-name, data-raffle-winner-remind, data-raffle-winner-followup, data-followup-value, data-followup-current-amount, data-raffles-list-retry, data-raffle-batch-index, data-raffles-recent-tab, data-raffles-recent-tabs, data-raffles-recent-key, data-raffles-recent-panel|openRafflePrivateCashSection, openRaffleWinnerLeadersModal, closeRaffleWinnerLeadersModal, bindRaffleWinnerStatusButtons|
|[app-raffles-formatters.js](app-raffles-formatters.js)|data-raffle-participant-remove, data-user-id, data-account-id, data-p21-id, data-telegram-username, data-participant-name, data-participant-label, data-user-name||
|[app-raffles-public.js](app-raffles-public.js)|data-raffle-auth-action, data-raffle-telegram-link, data-raffle-action, data-view, data-user-id, data-user-name|openRaffleRequirementLink, bindRaffleParticipantProfileOpens|
|[app-raffles-share.js](app-raffles-share.js)|data-share-bound|showRafflesCopyFeedback, showRafflesCopyResult, bindRafflesCopyButton|
|[app-raffles-subscribe.js](app-raffles-subscribe.js)|data-raffle-subscribe-bound|openRaffleSubscribeBotLink|
|[app-raffles.js](app-raffles.js)|data-view, data-raffle-auth-action, data-raffle-requirement, data-raffle-active-timer, data-raffle-active-countdown, data-raffle-active-batch-countdown, data-raffle-batch-hours, data-raffle-batch-minutes, data-raffle-batch-seconds, data-raffle-countdown-hours, data-raffle-countdown-minutes, data-raffle-countdown-seconds, data-raffle-active-action, data-raffle-active-id, data-raffle-training-profile, data-raffle-active-copy-id, data-raffle-active-copy-link, data-raffle-referrals-open, data-raffle-active-info-id, data-raffles-help-open, data-art-state, data-raffle-participants-open, data-raffle-training-lessons, data-user-id, data-account-id, data-p21-id, data-telegram-username, data-participant-name, data-participant-label, data-raffle-participant-remove, data-raffle-id, data-raffle-number, data-raffles-list-retry, data-poker-login-action|showRaffleFeedback, showRaffleJoinError, openRaffleTelegramLinkingFlow, mountRaffleModalAtDocumentRoot, closeRafflesHelpModal, closeRafflesActiveInfoModal, confirmRaffleAdminAction, openRafflesReferralPromo, openRaffleConditions, showActiveChooserActionError, showRafflesLoading, showRafflesError, startFetch, submitRaffleAddPrizes|
|[app-rating-data-registry.js](app-rating-data-registry.js)|data-view||
|[app-rating-spring-runtime.js](app-rating-spring-runtime.js)|data-rating-week-share-row, data-spring-rating-week-share, data-rating-share-mode, data-rating-share-text, data-spring-rating-week-share-bound, data-spring-rating-week-more-bound, data-spring-rating-week-more, data-inited, data-view|showWeekShareFeedback, bindSpringRatingWeekShareButtons, bindSpringRatingWeekMoreButtons, openSpringRatingInfoModal, closeSpringRatingInfoModal, startRangeHold|
|[app-rating-summer-runtime.js](app-rating-summer-runtime.js)|data-view||
|[app-rating-view-adapter.js](app-rating-view-adapter.js)|data-inited, data-nick, data-close, data-copy, data-view, data-season-title, data-rating-date, data-summer-filter, data-spring-league, data-rating-date-share-bound, data-spring-league-share-bound, data-rating-share-mode, data-spring-top3-inited, data-rating-inited, data-league, data-rating-full-src, data-rating-season, data-rating-screens-filled, data-rating-image-file, data-spring-filled, data-tabs-bound, data-rating-toggle-bound, data-rating-date-nav-bound, data-rating-date-close-bound|openWinterRatingLightbox, closeWinterRatingLightbox, openRatingFallback, openUnified, openWinterRatingPlayerModal, openWinterRatingPlayerModalReady, openReadyModal, closeWinterRatingPlayerModal, showPlayerSharePreview, switchSpringRatingMainTab, showSpringLeagueCopyFeedback, bindDateModalNavButton, openDateModalByDate, openDateModal, closeDateModal, bindDateModalCloseControls|
|[app-rating-view.js](app-rating-view.js)|data-league||
|[app-rating-week-tops.js](app-rating-week-tops.js)|data-lightbox-override, data-lightbox-league, data-lightbox-winter, data-lightbox-date, data-lightbox-index, data-backed, data-hall-top2026-fast-row, data-hall-top2026-fast-list, data-rating-notify-bound, data-rating-subs-notify-bound, data-nick, data-rating-week-top-bound|openModal, closeModal|
|[app-rating.js](app-rating.js)|data-view, data-inited|openAutumnRating2025Modal, closeAutumnRating2025Modal, openSpringRating2024Modal, closeSpringRating2024Modal, openSummerRating2024Modal, closeSummerRating2024Modal, openSummerRating2025Modal, closeSummerRating2025Modal|
|[app-referrals-menu.js](app-referrals-menu.js)|data-api-base, data-referrals-close, data-referrals-return-raffles, data-referrals-tab, data-referrals-panel, data-referral-copy, data-referral-share, data-referral-share-title, data-referral-share-text|closeHeaderMoreMenu, switchTab, openModal, closeModal|
|[app-section-views.js](app-section-views.js)|data-app-version, data-view, data-admin-section, data-api-base||
|[app-share-stats.js](app-share-stats.js)||closeShareStatsModal, openShareStatsModal, openShareStatsModalChecked|
|[app-shared-helpers.js](app-shared-helpers.js)|data-view||
|[app-shell-bootstrap.js](app-shell-bootstrap.js)|data-art-state||
|[app-shell-layout.js](app-shell-layout.js)|data-view, data-kb-vv-bound, data-theme||
|[app-sng-champions.js](app-sng-champions.js)|data-sng-close, data-sng-share, data-sng-copy, data-sng-join-error, data-sng-profile, data-sng-profile-name, data-sng-profile-avatar, data-sng-score-editor, data-sng-score-first, data-sng-score-second, data-sng-save-score, data-sng-tab, data-sng-tournament-back, data-sng-tab-panel, data-sng-tournament, data-sng-create-tournament-form, data-sng-payout-builder, data-sng-payout-total, data-sng-payout-left, data-sng-knockout-stage, data-sng-create-tournament-cancel, data-sng-create-tournament, data-sng-delete-tournament, data-sng-delete-title, data-sng-tournament-signup, data-sng-action, data-sng-description, data-sng-buy-in, data-sng-prize1, data-sng-prize2, data-sng-approve, data-sng-reject, data-sng-winner, data-sng-player, data-sng-ready, data-sng-playing, data-sng-final-winner, data-sng-game, data-sng-final-singles-editor, data-sng-singles-first, data-sng-singles-second, data-sng-save-final-singles, data-sng-team-round-winner, data-sng-singles-winner, data-sng-singles-editor, data-sng-save-singles, data-sng-remind, data-sng-map-match, data-sng-map-round, data-sng-stage-index, data-sng-bracket-map, data-sng-bracket-map-fit, data-sng-loser-stage-index, data-sng-loser-stage, data-sng-stage, data-sng-bracket-view-panel, data-sng-bracket-view, data-sng-rename-team, data-sng-team-name, data-sng-home-banner, data-sng-home-banner-ready, data-sng-home-completed, data-sng-open, data-sng-home-cta, data-sng-home-buyin, data-sng-home-players, data-sng-home-percent, data-sng-home-progress, data-sng-home-prize, data-sng-home-stage, data-sng-tournament-participants, data-sng-profile-tournament, data-view-target, data-profile-tab|showAlert, openTelegramShare, openModal, closeModal, startBracketTimerRefresh, selectedBracketMapMatch, bind|
|[app-streams.js](app-streams.js)|data-streams-tab-target, data-streams-tab-panel, data-streams-broadcast-mode|showAlert, exitFullscreen, toggleFullscreen|
|[app-table-alert-settings.js](app-table-alert-settings.js)|data-alert-status, data-alert-list, data-alert-delete, data-alert-close, data-alert-tab, data-alert-copy-link, data-alert-copy-status, data-alert-bot-start, data-alert-login, data-alert-player, data-alert-results, data-alert-min-players, data-alert-player-help, data-alert-enable, data-alert-retry, data-alert-player-id, data-alert-nick, data-table-alerts-open|open, switchTab, bind|
|[app-tournament-bet.js](app-tournament-bet.js)|data-tournament-bet-inline-status, data-tournament-bet-close, data-tournament-bet-status, data-tournament-bet-body, data-tournament-bet-personal-accept, data-stake-price, data-tournament-bet-personal-event, data-tournament-bet-personal-decline, data-tournament-bet-player-create, data-tournament-bet-subscribe, data-tournament-bet-restore, data-result-id, data-tournament-bet-result-share, data-tournament-bet-dismiss, data-tournament-bet-copy, data-tournament-bet-share, data-tournament-bet-archive, data-tournament-bet-archive-retry, data-tournament-bet-more, data-tournament-bet-action, data-tournament-bet-personal-back, data-tournament-bet-create, data-tournament-bet-tournament, data-tournament-bet-banner-preview, data-tournament-bet-starting-bank, data-tournament-bet-settle, data-tournament-bet-tab, data-last-longer-countdown, data-tournament-bet-home-bank, data-tournament-bet-open, data-last-longer-strip, data-src, data-last-longer-strip-bank, data-last-longer-strip-players, data-last-longer-strip-stake, data-tournament-bet-home-players, data-tournament-bet-home-stake, data-tournament-bet-home-players-label, data-close, data-send, data-save, data-tournament-bet-event|showAlert, openTelegramEventShare, closedEventHtml, startStripTimer, open, close|
|[app-tournament-day.js](app-tournament-day.js)|data-home-tournament-retry-src, data-home-tournament-fallback-used, data-home-tournament-banner-src, data-home-tournament-notify-close, data-play-flow, data-home-tournament-bonus, data-home-tournament-league-top, data-home-tournament-bubble-amount, data-home-tournament-bubble-count, data-home-tournament-bonus-info, data-home-pokermanki-reward, data-tournament-character, data-home-bonus-close, data-home-tournament-bubble-bonus, data-home-bubble-close, data-raffle-id, data-home-league-top-close, data-home-freerolls-list-close, data-home-freeroll-close, data-home-freerolls-open, data-player-stickers-open, data-player-stickers-close, data-week-cup, data-evening-cups-nick, data-evening-ring, data-play-personal-cups, data-month-ranking, data-month-, data-weekday, data-view, data-play-trophy-shelf, data-compact, data-play-month, data-home-tournament-history-label, data-home-ticket-time, data-tournament-gallery-extra|bindHomeTournamentImageRecovery, closeHomeTournamentNotifyModal, openHomeTournamentNotifyModal, saveHomeTournamentNotifySelection, selectTournament, closeHomeTournamentBonusModal, openHomeTournamentBonusModal, show, closeHomeTournamentBubbleModal, openHomeTournamentBubbleModal, closeHomeTournamentLeagueTopModal, openHomeTournamentLeagueTopModal, openHomeFreerollsListModal, closeHomeFreerollsListModal, openHomeFreerollModal, closeHomeFreerollModal, openPlayerStickersModal, closePlayerStickersModal, showMonth|
|[app-tournament-history.js](app-tournament-history.js)||showDate, openHistory, showTournament|
|[app-tournament-share.js](app-tournament-share.js)|data-close, data-caption, data-send, data-save, data-copy||
|[app-tracking-links.js](app-tracking-links.js)|data-telegram-app-url, data-tracking-id, data-url, data-tracking-who, data-journey-actor|closeVisitorsModal, closeMainModal, openMainModal, openMainModalChecked, openVisitorsForId|
|[app-transfers.js](app-transfers.js)|data-transfers-kind, data-transfers-action, data-transfer-id, data-transfers-share, data-transfers-take-details, data-transfer-card, data-transfer-expires-at, data-transfers-filter, data-transfers-comment-emoji, data-transfers-share-section, data-view|toggleSubscription, bind, bindKeyboardRestore, bindBodyObserver, startTicker, startPolling|
|[app-video-lessons-modals.js](app-video-lessons-modals.js)|data-share-bound, data-vl-scroll-lock-top, data-coach-modal-bound, data-video-lessons-coach-close, data-vl-coach-student, data-vl-coach-panel, data-reviews-modal-bound, data-video-lessons-reviews-close, data-vl-review-avatar-fallback, data-vl-review-delete, data-vl-review-id, data-vl-review-profile, data-vl-review-profile-name, data-vl-review-profile-avatar, data-review-profile-bound, data-vl-review-delete-bound|openModal, closeModal, closeCoachIfOpen, showReviewsCopyHint|
|[app-video-lessons.js](app-video-lessons.js)|data-disk-public, data-video-coach-profile, data-video-url, data-view, data-video-src, data-poker-login-action, data-vl-saved-disk, data-vl-saved-iframe-src, data-vl-saved-href|bind|
|[app-view-router.js](app-view-router.js)|data-view-target, data-download-page, data-view, data-crm-close, data-crm-tab, data-crm-panel, data-html-fragment, data-poker-section-loader-title, data-loading-view, data-poker-fragment-skeleton, data-poker-loading-view, data-download-page-target, data-crm-open, data-menu-item, data-download-back, data-hall-top15, data-hall-section, data-play-club-id-copy, data-download-ref-copy, data-download-ref-share, data-download-app|bindProfileWhenReady, bindPlayerCrmFastOpen, closeHeaderMenuForCrmButton, bindPlayerCrmStandaloneClose, bindChatTabFastOpen, bindGlobalClickSound|
|[app-villa-darts-menu.js](app-villa-darts-menu.js)|data-setup-back, data-setup-step, data-setup-title, data-setup-page, data-mode, data-wager, data-stake, data-room-code, data-format, data-setting, data-solo-setting, data-time-note, data-training-note, data-setup-error, data-resume, data-recover, data-cancel-pending, data-setup-back-footer, data-setup-next, data-menu-equipment, data-menu-sound, data-menu-rules, data-menu-stats|mountDartsMenu|
|[app-villa-darts-online.js](app-villa-darts-online.js)||launch, join, leave|
|[app-villa-darts.js](app-villa-darts.js)|data-darts-close, data-darts-player, data-darts-round, data-darts-feedback, data-darts-status, data-darts-throw, data-darts-menu, data-darts-resign, data-darts-rules, data-darts-stats, data-darts-equipment, data-darts-sound, data-wait-note, data-room-code, data-invite, data-copy-invite, data-share-invite, data-cancel-wait, data-wait-error, data-equip-board, data-equip-dart, data-draw-answer, data-resume|open, launch, startCharge, showEquipment, showSound, showRules, showStats, startGame, enterRoom, enter|
|[app-villa-entry.js](app-villa-entry.js)|data-hall-close, data-villa-load-retry, data-view-target||
|[app-visitors-admin.js](app-visitors-admin.js)|data-owner-game-entry, data-app-version, data-crm-open|showKeyboardLabOnly, showReportUi, showBonusAdminUi, showAdminUi|
|[app-visitors-dialogs.js](app-visitors-dialogs.js)|data-user-id|openVisitorsModal, closeVisitorsModal, openBroadcastModal, closeBroadcastModal, openAdminPushModal, closeAdminPushModal, closeAdminPushAllModal, toggleAdminPushAllSubs, openAdminPushAllModal, bindVisitorsDialogs|
|[app-webview-keyboard.js](app-webview-keyboard.js)|data-view||
|[app-welcome-bonus.js](app-welcome-bonus.js)|data-welcome-steps, data-welcome-poker, data-welcome-register, data-welcome-check, data-welcome-message, data-join, data-choice, data-view-target, data-download-panel, data-view, data-profile-tabs-bound|openTab|

## Реестр элементов в HTML

Локатор и строка ведут к месту объявления. Название берётся из доступной подписи или короткого текста. Если текст зависит от игрока, ориентиром служит локатор. Кнопка может быть скрыта до проверки прав. Адреса внешних ссылок и значения полей намеренно опущены.

### [billiards-play.html](billiards-play.html) · 57

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|1 · —|button|`#back`||
|1 · —|Сыграть|`#view`||
|1 · —|Назад|`#setupBack`|app-billiards.js|
|1 · —|button|`data-mode=challenge`|app-billiards.js, app-board-games.js, app-villa-darts-menu.js|
|1 · —|button|`data-mode=create`|app-billiards.js, app-board-games.js, app-villa-darts-menu.js|
|1 · —|button|`data-mode=join`|app-billiards.js, app-board-games.js, app-villa-darts-menu.js|
|1 · —|Против компьютера|`data-mode=solo`|app-billiards.js, app-board-games.js, app-villa-darts-menu.js|
|1 · —|Тренировка|`data-mode=training`|app-billiards.js, app-board-games.js, app-villa-darts-menu.js|
|1 · —|select|`#discipline`||
|1 · —|select|`#ballSet`|app-billiards.js|
|1 · —|select|`#raceTo`|app-billiards.js, app-board-games.js, app-villa-darts-menu.js, app-villa-darts-online.js, app-villa-darts.js|
|1 · —|Одна партия|`data-format`|app-billiards.js, app-board-games.js, app-villa-darts-menu.js|
|1 · —|До 3 побед|`data-format`|app-billiards.js, app-board-games.js, app-villa-darts-menu.js|
|1 · —|select|`#turnSeconds`|app-billiards.js, app-board-games.js, app-nards-tournaments.js, app-villa-darts-online.js, app-villa-darts.js|
|1 · —|input|`#code`||
|1 · —|Пригласительная ссылка|`#inviteLink`|app-billiards.js, app-board-games.js, app-transfers.js|
|1 · —|Скопировать ссылку|`#copyInvite`|app-billiards.js, app-board-games.js|
|1 · —|Отправить другу ↗|`#shareInvite`|app-billiards.js, app-board-games.js|
|1 · —|Копировать код|`#copy`||
|1 · —|Далее →|`#setupNext`|app-billiards.js|
|1 · —|button|`#solo`|app-billiards.js, app-board-games.js, app-cooler-flight.js, app-monkey-race.js, app-sng-champions.js, app-villa-darts-menu.js, app-villa-darts.js|
|1 · —|button|`#training`|app-billiards.js, app-board-games.js, app-raffles.js, app-tournament-day.js, app-villa-darts-menu.js, app-villa-darts.js|
|1 · —|button|`#create`||
|1 · —|button|`#challenge`|app-billiards.js, app-board-games.js, app-villa-darts-menu.js, app-villa-darts-online.js|
|1 · —|button|`#join`||
|1 · —|Вернуться к столу →|`#resumeTable`|app-billiards.js|
|1 · —|button|`#placeBreak`|app-billiards.js|
|1 · —|select|`#callBall`|app-billiards-replay-worker.js, app-billiards.js|
|1 · —|select|`#callPocket`|app-billiards-replay-worker.js, app-billiards.js|
|1 · —|input|`#safety`|app-billiards-replay-worker.js, app-billiards.js, app-last-buy-in-campaign-game.js|
|1 · —|Эффект · центр|`#spinButton`|app-billiards.js|
|1 · —|button|`#aimLeft`|app-billiards.js|
|1 · —|button|`#aimRight`|app-billiards.js|
|1 · —|input|`#power`||
|1 · —|Удар|`#shoot`|app-billiards.js, app-last-buy-in-td-engine.js|
|1 · —|Вернуть позицию|`#restoreShot`|app-billiards.js|
|1 · —|📹|`#watchShot`|app-billiards.js|
|1 · —|Повторить удар|`#repeatShot`|app-billiards.js|
|1 · —|Новая партия|`#again`||
|1 · —|Выбрать режим|`#modes`|app-billiards.js, app-club-reviews.js|
|1 · spinDialog|Закрыть вращение|`#spinClose`|app-billiards.js|
|1 · spinDialog|input|`#spinX`|app-billiards.js|
|1 · spinDialog|input|`#spinY`|app-billiards.js|
|1 · spinDialog|Удар в центр|`#spinReset`|app-billiards.js|
|1 · spinDialog|ОК|`#spinOk`|app-billiards.js|
|1 · —|Выбрать продолжение|`#decisionOpen`|app-billiards.js|
|1 · decisionDialog|Закрыть подсказку|`#decisionClose`|app-billiards.js|
|1 · decisionDialog|select|`#penaltyBall`|app-billiards.js|
|1 · decisionDialog|ОК|`#decisionOk`|app-billiards.js|
|1 · —|Выбрать кий|`#cueButton`|app-billiards.js|
|1 · cueDialog|button|`#cueClose`|app-billiards.js|
|1 · cueDialog|Обновить уровень|`#cueRetry`|app-billiards.js|
|1 · cueDialog|Сохранить|`#cueSave`|app-billiards.js|
|1 · —|Правила|`#rulesButton`|app-billiards.js|
|1 · rules|Правила пирамиды · ФБСР|—|ссылка|
|1 · rules|Пул · WPA|—|ссылка|
|1 · rules|Понятно|`#closeRules`|app-billiards.js|

### [board-games-play.html](board-games-play.html) · 86

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|1 · —|← На виллу|`data-exit`|app-board-games.js|
|1 · —|← Вилла|`data-exit`|app-board-games.js|
|1 · —|♟ Шахматы|`data-kind=chess`|app-board-games.js, app-garage-workshop.js|
|1 · —|🎲 Длинные|`data-kind=long`|app-board-games.js, app-garage-workshop.js|
|1 · —|🎲 Короткие|`data-kind=short`|app-board-games.js, app-garage-workshop.js|
|1 · —|select|`#raceTo`|app-billiards.js, app-board-games.js, app-villa-darts-menu.js, app-villa-darts-online.js, app-villa-darts.js|
|1 · —|select|`#turnSeconds`|app-billiards.js, app-board-games.js, app-nards-tournaments.js, app-villa-darts-online.js, app-villa-darts.js|
|1 · —|select|`#chessTime`|app-board-games.js|
|1 · —|select|`#difficulty`|app-billiards.js, app-board-games.js, app-last-buy-in-td-engine.js, app-last-buy-in-td-game.js, app-villa-darts-menu.js, app-villa-darts.js|
|1 · —|select|`#side`||
|1 · —|С компьютером|`data-launch`||
|1 · —|button|`data-launch`||
|1 · —|button|`data-launch`||
|1 · —|Тренировка · обе стороны|`data-launch`||
|1 · —|input|`#roomInput`|app-admin-deposits.js, app-admin-reports-rakeback.js, app-board-games.js, app-streams.js|
|1 · —|Войти|`#join`||
|1 · —|input|`#inviteLink`|app-billiards.js, app-board-games.js, app-transfers.js|
|1 · —|Скопировать|`#copyInvite`|app-billiards.js, app-board-games.js|
|1 · —|Поделиться|`#shareInvite`|app-billiards.js, app-board-games.js|
|1 · —|Отменить ожидание|`#cancelWaiting`|app-board-games.js|
|1 · —|← Вилла|`data-exit`|app-board-games.js|
|1 · —|Сдаться|`data-resign`|app-billiards.js, app-board-games.js|
|1 · —|Ничья|`data-draw`|app-billiards.js, app-board-games.js|
|1 · —|Доска|`data-equipment`|app-board-games.js|
|1 · —|Правила|`data-rules`|app-board-games.js|
|1 · —|Развернуть доску|`#flip`|app-billiards.js, app-board-games.js, app-daily-poker.js, app-garage-catalog.js, app-last-buy-in-game.js, app-last-buy-in-gucci-game.js|
|1 · —|История ходов|`#chessHistory`|app-board-games.js|
|1 · —|Скачать PGN|`#exportPgn`|app-board-games.js|
|1 · —|Авто-бросок включён|`#autoRoll`|app-board-games.js|
|1 · —|Яркость фона|`#nardsBrightnessButton`|app-board-games.js|
|1 · —|button|`#undoStep`|app-board-games.js|
|1 · —|input|`#nardsBrightness`|app-board-games.js|
|1 · —|input|`#nardsPointBrightness`|app-board-games.js|
|1 · —|Следующая партия|`#again`||
|1 · —|Бросить кубики|`#roll`|app-board-games-worker.js, app-board-games.js, app-cooler-flight-engine.js, app-last-buy-in-campaign-engine.js, app-last-buy-in-campaign-game.js, app-last-buy-in-race-3d.js, app-living-board-preview.js, app-monkey-race-engine.js|
|1 · —|Ввести с бара|`#fromBar`|app-board-games.js|
|1 · —|Снять выделение|`#clearSelection`|app-board-games.js|
|1 · —|Вывести шашку|`#bearOff`|app-board-games.js|
|1 · —|Заявить ничью|`#claimDraw`|app-board-games.js|
|1 · —|Вернуть позицию|`#undo`|app-board-games-worker.js, app-board-games.js, app-garage-workshop.js|
|1 · —|Повторить ход|`#repeat`||
|1 · —|История ходов|—|раскрыть / свернуть|
|1 · resultSummary|Далее →|`data-result-next`|app-board-games.js|
|1 · resultSummary|К доске|`data-close`||
|1 · confirm|button|`data-yes`|app-billiards.js, app-board-games.js|
|1 · confirm|Отмена|`data-no`|app-billiards.js, app-board-games.js|
|1 · rules|✕|`data-close`||
|1 · rules|Рейтинг и статистика|`data-rank`|app-board-games.js, app-equilator.js, app-games.js|
|1 · equipment|✕|`data-close`||
|1 · equipment|Доски|`#chessTabBoards data-chess-tab=boards`|app-board-games.js|
|1 · equipment|Фигуры|`#chessTabPieces data-chess-tab=pieces`|app-board-games.js|
|1 · equipment|Предыдущие варианты|`data-chess-scroll`|app-board-games.js|
|1 · equipment|Следующие варианты|`data-chess-scroll`|app-board-games.js|
|1 · equipment|Предыдущие варианты|`data-chess-scroll`|app-board-games.js|
|1 · equipment|Следующие варианты|`data-chess-scroll`|app-board-games.js|
|1 · equipment|Снаружи|`#nardsTabOutside data-nards-tab=outside`|app-board-games.js|
|1 · equipment|Внутри|`#nardsTabInside data-nards-tab=inside`|app-board-games.js|
|1 · equipment|Фишки|`#nardsTabPieces data-nards-tab=pieces`|app-board-games.js|
|1 · equipment|Кубики|`#nardsTabDice data-nards-tab=dice`|app-board-games.js|
|1 · equipment|Рисунок|`#nardsTabDrawing data-nards-inner-tab=inside`|app-board-games.js|
|1 · equipment|Резьба|`#nardsTabCarving data-nards-inner-tab=carving`|app-board-games.js|
|1 · equipment|Дом|`#nardsTabHome data-nards-inner-tab=home`|app-board-games.js|
|1 · equipment|Два туза|`data-nards-collection`|app-board-games.js|
|1 · equipment|Футбол|`data-nards-collection`|app-board-games.js|
|1 · equipment|Хоккей|`data-nards-collection`|app-board-games.js|
|1 · equipment|Общие|`data-nards-collection`|app-board-games.js|
|1 · equipment|input|`#nardsPoints`|app-board-games.js, app-living-board-preview.js|
|1 · equipment|Два туза|`data-nards-collection`|app-board-games.js|
|1 · equipment|Футбол|`data-nards-collection`|app-board-games.js|
|1 · equipment|Хоккей|`data-nards-collection`|app-board-games.js|
|1 · equipment|Общие|`data-nards-collection`|app-board-games.js|
|1 · equipment|Убрать планки|`#nardsRailsHide`|app-board-games.js|
|1 · equipment|Убрать дом|`#nardsHomeHide`|app-board-games.js|
|1 · equipment|input|`#nardsHomeFull`|app-board-games.js, app-living-board-preview.js|
|1 · equipment|select|`#nardsHome`|app-board-games.js, app-living-board-preview.js|
|1 · equipment|select|`#nardsHomePreview`|app-board-games.js|
|1 · equipment|Обычные|`data-nards-dice-size`|app-board-games.js|
|1 · equipment|Маленькие|`data-nards-dice-size`|app-board-games.js|
|1 · equipment|Сохранить|`#saveEquipment`|app-board-games.js|
|1 · ranking|✕|`data-close`||
|1 · ranking|Шахматы|`data-rank-kind=chess`|app-billiards.js, app-board-games.js|
|1 · ranking|Короткие|`data-rank-kind=short`|app-billiards.js, app-board-games.js|
|1 · ranking|Длинные|`data-rank-kind=long`|app-billiards.js, app-board-games.js|
|1 · ranking|Бесплатные партии|`data-rank-mode=free`|app-board-games.js|
|1 · ranking|На фишки|`data-rank-mode=paid`|app-board-games.js|
|1 · ranking|Повторить|`#rankRetry`|app-board-games.js|

### [bonus-block-variants.html](bonus-block-variants.html) · 10

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|1036 · —|Сыграть|`.bonus__cta`|ссылка|
|1055 · —|Сыграть|`.bonus__cta`|ссылка|
|1077 · —|Сыграть|`.bonus__cta`|ссылка|
|1095 · —|Сыграть|`.bonus__cta`|ссылка|
|1114 · —|Сыграть|`.bonus__cta`|ссылка|
|1134 · —|Сыграть|`.bonus__cta`|ссылка|
|1157 · —|Сыграть|`.bonus__cta`|ссылка|
|1181 · —|Сыграть|`.bonus__cta`|ссылка|
|1199 · —|Сыграть|`.bonus__cta`|ссылка|
|1217 · —|Сыграть|`.bonus__cta`|ссылка|

### [city-play.html](city-play.html) · 19

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|5 · —|a|`#cityExit`|ссылка app-city-game.js|
|7 · —|button|`#cityMapButton`|app-city-game.js|
|10 · —|Действие|`#cityAction`|app-city-game.js|
|10 · —|↓Тормоз|`#cityBrake`|app-city-game.js|
|10 · —|↑Бежать|`#cityGas`|app-city-game.js|
|11 · —|Подготавливаем город…|`#cityStart`|app-city-access.js, app-city-game.js|
|12 · cityPauseDialog|Продолжить|`#cityResume`|app-city-game.js|
|12 · cityPauseDialog|button|`#cityRescue`|app-city-game.js|
|12 · cityPauseDialog|button|`#cityRestart`|app-city-game.js|
|12 · cityPauseDialog|Включить звук|`#citySound`|app-city-game.js|
|12 · cityPauseDialog|Графика: стандарт|`#cityQuality`|app-city-game.js|
|12 · cityPauseDialog|На виллу|`data-city-villa-return`|ссылка app-city-game.js|
|13 · cityResult|button|`#cityResultContinue`|app-city-game.js|
|13 · cityResult|Новая доставка|`#cityResultRestart`|app-city-game.js|
|14 · cityMapDialog|select|`#cityDestination`|app-city-game.js|
|14 · cityMapDialog|summary|—|раскрыть / свернуть|
|14 · cityMapDialog|summary|—|раскрыть / свернуть|
|14 · cityMapDialog|Вернуться в город|`#cityMapClose`|app-city-game.js|
|14 · cityMapDialog|Настройки города|`#cityPause`|app-city-game.js|

### [cooler-flight-play.html](cooler-flight-play.html) · 1

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|16 · —|На главную|—|ссылка|

### [daily-poker-invite.html](daily-poker-invite.html) · 1

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|1 · —|Сыграть раздачу|`#open`|ссылка|

### [html-fragments/admin-bonuses.html](html-fragments/admin-bonuses.html) · 15

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|4 · admin-bonuses|На главную|`data-view-target=home`|→ home|
|6 · admin-bonuses|Балансы|`data-admin-bonuses-tab=balances`|app-admin-bonuses.js|
|7 · admin-bonuses|Кому выдано|`data-admin-bonuses-tab=issues`|app-admin-bonuses.js|
|10 · admin-bonuses|Обновить|`#adminBonusesRefreshBtn`|app-admin-bonuses.js|
|14 · admin-bonuses|input|`#adminBonusesSearch`|app-admin-bonuses.js|
|15 · admin-bonuses|input|`#adminBonusesMinBalance`|app-admin-bonuses.js|
|16 · admin-bonuses|input|`#adminBonusesMaxBalance`|app-admin-bonuses.js|
|17 · admin-bonuses|select|`#adminBonusesSort`|app-admin-bonuses.js|
|44 · admin-bonuses|Показать всех|`#adminBonusesShowAllBtn`|app-admin-bonuses.js|
|74 · admin-bonuses|Обновить|`#adminBonusesIssuesRefreshBtn`|app-admin-bonuses.js|
|83 · adminBonusesOperationModal|Закрыть|`#adminBonusesOperationClose`|app-admin-bonuses.js|
|88 · adminBonusesOperationModal|select|`#adminBonusesOperationTournament`|app-admin-bonuses.js|
|94 · adminBonusesOperationModal|input|`#adminBonusesOperationAmount`|app-admin-bonuses.js|
|98 · adminBonusesOperationModal|textarea|`#adminBonusesOperationComment`|app-admin-bonuses.js|
|100 · adminBonusesOperationModal|Подтвердить|`#adminBonusesOperationConfirm`|app-admin-bonuses.js|

### [html-fragments/bonus-game.html](html-fragments/bonus-game.html) · 2

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|2 · bonus-game|На главную|`data-view-target=home`|→ home|
|16 · bonus-game|Играть снова|`#bonusGameRetry`|app-games.js|

### [html-fragments/cashout.html](html-fragments/cashout.html) · 4

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|20 · cashout|Написать здесь|`data-cashout-chat-user-id data-cashout-chat-user-name`|app-home-init.js|
|21 · cashout|Написать в ТГ|`.cashout-manager-btn`|ссылка|
|40 · cashout|Написать здесь|`data-cashout-chat-user-id data-cashout-chat-user-name`|app-home-init.js|
|41 · cashout|Написать в ТГ|`.cashout-manager-btn`|ссылка|

### [html-fragments/chat.html](html-fragments/chat.html) · 169

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|3 · chat|Играть|`data-view-target=download`|→ download|
|3 · chat|Чаты|`#chatNavBtn data-view-target=chat`|→ chat|
|6 · chat|textarea|`#chatSharedComposer`|app-chat-keyboard-dock-foundation.js, app-chat-lifecycle.js, app-view-router.js|
|20 · chat|input|`#chatFindByIdInputDialogs`|app-chat-keyboard-dock-viewport-events.js, app-chat-lifecycle.js, app-chat-tab-dialog-shell.js, app-view-router.js|
|25 · chat|button|`#chatNewGroupBtn`|app-chat-group-create.js, app-chat-guest-gate.js, app-chat-lifecycle.js|
|34 · chat|Все|`#chatContactsFilterAll data-filter=all`|app-admin-deposits.js, app-chat-dialogs.js|
|44 · chat|Друзья|`#chatContactsFilterFriends data-filter=friends`|app-chat-dialogs.js, app-admin-deposits.js|
|56 · chat|Главный чат —|`#chatDialogClub data-chat-type`|app-chat-dialog-actions.js, app-chat-lifecycle.js|
|72 · chat|button|`data-chat-user-id data-chat-user-name data-chat-hours data-shift-start data-shift-end`|app-chat-dialog-actions.js, app-chat-group-pickers.js, app-chat-lifecycle.js, app-chat-view-glue.js, app-profile-friends.js, app-chat-bootstrap.js|
|86 · chat|button|`data-chat-user-id data-chat-user-name data-chat-hours data-shift-start data-shift-end`|app-chat-dialog-actions.js, app-chat-group-pickers.js, app-chat-lifecycle.js, app-chat-view-glue.js, app-profile-friends.js, app-chat-bootstrap.js|
|111 · chat|Назад к чатам|`#chatGeneralBackBtn`|app-chat-bootstrap.js, app-chat-lifecycle.js|
|112 · chat|Главный чат: участники|`#chatGeneralTitleBtn`|app-chat-bootstrap.js|
|118 · chat|button|`#chatGeneralInviteFriendBtn`|app-chat-bootstrap.js|
|123 · chat|button|`#chatGeneralCopyLinkBtn`|app-chat-bootstrap.js|
|143 · chat|Отменить ответ|`.chat-reply-preview__cancel`||
|147 · chat|Остановить|`#chatGeneralVoiceStop`|app-chat-voice-recording.js|
|149 · chat|Убрать|`#chatGeneralVoiceRemove`|app-chat-lifecycle.js|
|150 · chat|Отправить|`#chatGeneralVoiceSend`|app-chat-voice-recording.js|
|154 · chat|input|`#chatGeneralFileInput`|app-chat-attachments.js, app-chat-edit-delete-ui.js|
|155 · chat|input|`#chatGeneralPdfInput`|app-chat-attachments.js, app-chat-edit-delete-ui.js|
|156 · chat|Прикрепить|`#chatGeneralAttachBtn`|app-chat-attachments.js, app-chat-club-gate.js|
|158 · chat|Фото|`data-action=photo`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js|
|159 · chat|PDF файл|`data-action=document`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js|
|163 · chat|Смайлики|`#chatGeneralEmojiBtn`|app-chat-club-gate.js, app-chat-emoji-picker.js|
|165 · chat|button|`#chatGeneralScrollBottomBtn`|app-chat-lifecycle.js, app-chat-scroll-bottom.js|
|166 · chat|Записать голосовое|`#chatGeneralSendBtn`|app-chat-club-gate.js, app-chat-composer-send.js, app-chat-lifecycle.js|
|178 · chat|Назад|`#chatBackBtn`|app-chat-lifecycle.js, app-chat-view-glue.js|
|181 · chat|Профиль собеседника|`#chatConvProfileOpenBtn`|app-chat-conversation-shell.js, app-chat-view-glue.js|
|192 · chat|Добавить участников|`#chatConvGroupAddMembersBtn`|app-chat-lifecycle.js, app-chat-view-glue.js|
|194 · chat|input|`#chatConvGroupAvatarFile`|app-chat-header-avatar.js, app-chat-lifecycle.js|
|214 · chat|Отменить ответ|`.chat-reply-preview__cancel`||
|222 · chat|Остановить|`#chatPersonalVoiceStop`|app-chat-voice-recording.js|
|224 · chat|Убрать|`#chatPersonalVoiceRemove`|app-chat-voice-recording.js|
|225 · chat|Отправить|`#chatPersonalVoiceSend`|app-chat-voice-recording.js|
|229 · chat|input|`#chatPersonalFileInput`|app-chat-attachments.js, app-chat-edit-delete-ui.js|
|230 · chat|input|`#chatPersonalPdfInput`|app-chat-attachments.js, app-chat-edit-delete-ui.js|
|231 · chat|Прикрепить|`#chatPersonalAttachBtn`|app-chat-attachments.js|
|233 · chat|Фото|`data-action=photo`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js|
|234 · chat|PDF файл|`data-action=document`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js|
|238 · chat|Смайлики|`#chatPersonalEmojiBtn`|app-chat-emoji-picker.js|
|240 · chat|button|`#chatPersonalScrollBottomBtn`|app-chat-lifecycle.js, app-chat-scroll-bottom.js|
|241 · chat|Записать голосовое|`#chatSendBtn`|app-chat-lifecycle.js|
|256 · chat|Закрыть|`#chatIosComposeOverlayClose`|app-chat-keyboard-overlay.js, app-chat-lifecycle.js|
|258 · chat|textarea|`#chatIosComposeOverlayTextarea`|app-chat-keyboard-overlay.js, app-chat-lifecycle.js|
|260 · chat|Отмена|`#chatIosComposeOverlayCancel`|app-chat-keyboard-overlay.js, app-chat-lifecycle.js|
|261 · chat|Отправить|`#chatIosComposeOverlaySend`|app-chat-keyboard-overlay.js, app-chat-lifecycle.js|
|269 · chat|🔥|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|270 · chat|✅|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|271 · chat|👍|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|272 · chat|👎|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|273 · chat|❤️|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|274 · chat|😂|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|275 · chat|🤣|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|276 · chat|😮|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|277 · chat|😢|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|278 · chat|🙏|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|279 · chat|😍|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|280 · chat|🥰|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|281 · chat|😊|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|282 · chat|🎉|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|283 · chat|👏|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|284 · chat|🙌|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|285 · chat|💯|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|286 · chat|✨|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|287 · chat|⭐|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|288 · chat|🤔|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|289 · chat|😤|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|290 · chat|🥳|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|291 · chat|🤝|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|292 · chat|💪|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|293 · chat|😉|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|294 · chat|😎|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|295 · chat|🤩|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|296 · chat|😭|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|297 · chat|🤯|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|304 · chat|♠️|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|305 · chat|♥️|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|306 · chat|♦️|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|307 · chat|♣️|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|308 · chat|🃏|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|309 · chat|🎲|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|310 · chat|🎰|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|311 · chat|💰|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|312 · chat|🤑|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|313 · chat|🏆|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|314 · chat|👑|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|315 · chat|🧠|`data-emoji`|app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|325 · chatCreateGroupModal|Закрыть|`#chatCreateGroupModalClose`|app-chat-group-create.js|
|328 · chatCreateGroupModal|input|`#chatCreateGroupAvatarInput`|app-chat-group-create.js|
|329 · chatCreateGroupModal|button|`#chatCreateGroupAvatarBtn`|app-chat-group-create.js|
|335 · chatCreateGroupModal|Убрать фото|`#chatCreateGroupAvatarClear`|app-chat-group-create.js|
|339 · chatCreateGroupModal|input|`#chatCreateGroupTitleInput`|app-chat-group-create.js|
|342 · chatCreateGroupModal|textarea|`#chatCreateGroupDescInput`|app-chat-group-create.js|
|345 · chatCreateGroupModal|Все|`#chatCreateGroupTabAll data-create-group-tab=all`|app-chat-group-create.js|
|346 · chatCreateGroupModal|Друзья|`#chatCreateGroupTabFriends data-create-group-tab=friends`|app-chat-group-create.js|
|347 · chatCreateGroupModal|Вручную|`#chatCreateGroupTabManual data-create-group-tab=manual`|app-chat-group-create.js|
|358 · chatCreateGroupModal|input|`#chatCreateGroupManualInput`|app-chat-group-create.js|
|359 · chatCreateGroupModal|Добавить|`#chatCreateGroupManualAddBtn`|app-chat-group-create.js|
|368 · chatCreateGroupModal|Создать|`#chatCreateGroupSubmitBtn`|app-chat-group-create.js|
|369 · chatCreateGroupModal|Отмена|`#chatCreateGroupCancelBtn`|app-chat-group-create.js|
|383 · chatGroupAddMembersModal|Закрыть|`#chatGroupAddMembersModalClose`|app-chat-group-add-members.js|
|387 · chatGroupAddMembersModal|Все|`#chatGroupAddTabAll data-group-add-tab=all`|app-chat-group-add-members.js|
|397 · chatGroupAddMembersModal|Друзья|`#chatGroupAddTabFriends data-group-add-tab=friends`|app-chat-group-add-members.js|
|400 · chatGroupAddMembersModal|Вручную|`#chatGroupAddTabManual data-group-add-tab=manual`|app-chat-group-add-members.js|
|413 · chatGroupAddMembersModal|input|`#chatGroupAddManualInput`|app-chat-group-add-members.js|
|414 · chatGroupAddMembersModal|Добавить|`#chatGroupAddManualBtn`|app-chat-group-add-members.js|
|423 · chatGroupAddMembersModal|Добавить в группу|`#chatGroupAddSubmitBtn`|app-chat-group-add-members.js|
|424 · chatGroupAddMembersModal|Отмена|`#chatGroupAddCancelBtn`|app-chat-group-add-members.js|
|431 · chatGroupInfoModal|Закрыть|`#chatGroupInfoModalClose`|app-chat-group-info.js|
|434 · chatGroupInfoModal|input|`#chatGroupInfoAvatarFile`|app-chat-group-info.js|
|435 · chatGroupInfoModal|Аватар группы|`#chatGroupInfoAvatarBtn`|app-chat-group-info.js|
|443 · chatGroupInfoModal|input|`#chatGroupInfoTitleInput`|app-chat-group-info.js|
|448 · chatGroupInfoModal|textarea|`#chatGroupInfoDescription`|app-chat-group-info.js|
|455 · chatGroupInfoModal|Сохранить изменения|`#chatGroupInfoSaveProfileBtn`|app-chat-group-info.js|
|460 · chatGroupInfoModal|Добавить участников|`#chatGroupInfoAddMembersBtn`|app-chat-group-info.js|
|464 · chatGroupInfoModal|button|`#chatGroupInfoLeaveBtn`|app-chat-group-info.js|
|467 · chatGroupInfoModal|Удалить группу|`#chatGroupInfoDeleteOpenBtn`|app-chat-group-info.js|
|471 · chatGroupInfoModal|input|`#chatGroupInfoDeleteInput`|app-chat-group-info.js|
|474 · chatGroupInfoModal|Удалить навсегда|`#chatGroupInfoDeleteFinalBtn`|app-chat-group-info.js|
|475 · chatGroupInfoModal|Отмена|`#chatGroupInfoDeleteCancelBtn`|app-chat-group-info.js|
|487 · chat|🔥|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|488 · chat|✅|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|489 · chat|👍|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|490 · chat|👎|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|491 · chat|❤️|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|492 · chat|😂|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|493 · chat|🤣|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|494 · chat|😮|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|495 · chat|😢|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|496 · chat|🙏|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|497 · chat|😍|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|498 · chat|🥰|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|499 · chat|😊|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|500 · chat|🎉|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|501 · chat|👏|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|502 · chat|🙌|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|503 · chat|💯|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|504 · chat|✨|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|505 · chat|⭐|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|506 · chat|🤔|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|507 · chat|😤|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|508 · chat|🥳|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|509 · chat|🤝|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|510 · chat|💪|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|511 · chat|😉|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|512 · chat|😎|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|513 · chat|🤩|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|514 · chat|😭|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|515 · chat|🤯|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|519 · chat|♠️|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|520 · chat|♥️|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|521 · chat|♦️|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|522 · chat|♣️|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|523 · chat|🃏|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|524 · chat|🎲|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|525 · chat|🎰|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|526 · chat|💰|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|527 · chat|🤑|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|528 · chat|🏆|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|529 · chat|👑|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|530 · chat|🧠|`data-action=react data-emoji`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js, app-chat-message-builders.js, app-chat-reactions.js, app-home-club-info-modals.js|
|534 · chat|↩Ответить|`data-action=reply`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js|
|535 · chat|📋Копировать|`data-action=copy`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js|
|536 · chat|📌Закрепить|`data-action=pin`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js|
|537 · chat|button|`data-action=pin-global`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js|
|538 · chat|📍Открепить|`data-action=unpin`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js|
|539 · chat|button|`data-action=unpin-global`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js|
|540 · chat|✎Изменить|`data-action=edit`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js|
|541 · chat|🗑Удалить|`data-action=delete`|app-chat-attachments.js, app-chat-context-menu.js, app-chat-templates.js, app-last-buy-in-comic-game.js|

### [html-fragments/cooler-flight.html](html-fragments/cooler-flight.html) · 6

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|4 · cooler-flight|Вернуться в профиль|`data-view-target=profile`|→ profile|
|6 · cooler-flight|Включить звук|`#coolerFlightSound`|app-cooler-flight.js|
|9 · cooler-flight|На рекорд|`data-flight-mode=solo`|app-cooler-flight.js|
|10 · cooler-flight|Дуэль с другом|`data-flight-mode=duel`|app-cooler-flight.js|
|11 · cooler-flight|Топ клуба|`#coolerFlightTop`|app-cooler-flight.js|
|16 · cooler-flight|Приостановить игру|`#coolerFlightPause`|app-cooler-flight.js|

### [html-fragments/cooler-game.html](html-fragments/cooler-game.html) · 2

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|2 · cooler-game|На главную|`data-view-target=home`|→ home|
|9 · cooler-game|Играть снова|`#coolerGameRetry`|app-games.js|

### [html-fragments/daily-poker.html](html-fragments/daily-poker.html) · 8

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|4 · daily-poker|Вернуться к игре|`data-view-target=home`|→ home|
|23 · daily-poker|Раздать|`#dailyPokerPlayBtn data-click-sound`|app-club-tour.js, app-daily-poker.js, app-click-sound.js|
|24 · daily-poker|Раздать|`#dailyPokerExtraBtn data-click-sound`|app-club-tour.js, app-daily-poker.js, app-click-sound.js|
|25 · daily-poker|button|`data-daily-poker-spins-info`|app-daily-poker.js|
|51 · daily-poker|button|`#dailyPokerNotifyBtn`|app-click-sound.js, app-daily-poker.js|
|59 · daily-poker|Позвать друга|`#dailyPokerInviteBtn`|app-daily-poker.js|
|70 · daily-poker|button|`#dailyPokerCopyLinkBtn`|app-daily-poker.js|
|83 · daily-poker|a|—|ссылка|

### [html-fragments/download.html](html-fragments/download.html) · 37

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|9 · download|Игрок месяца|`data-play-month`|app-tournament-day.js|
|16 · download|Ластлонгер|`data-tournament-bet-open`|app-home-widgets-bootstrap.js, app-tournament-bet.js|
|16 · download|Победители|`#homeTournamentHistoryOpen`|app-tournament-day.js, app-tournament-history.js|
|17 · download|Сыграть турнир|`data-play-next`|app-play-flow.js|
|30 · download|Открыть рейтинг →|`data-month-ranking`|app-home-friend-news.js, app-news-archive-view.js, app-tournament-day.js|
|35 · download|Нарды|`data-evening-villa-game`|app-play-flow.js|
|36 · download|Шахматы|`data-evening-villa-game`|app-play-flow.js|
|37 · download|Бильярд|`data-evening-villa-game`|app-play-flow.js|
|45 · download|На главную|`data-view-target=home`|→ home|
|50 · download|Скачать Poker21 в App Store|—|ссылка|
|51 · download|Скачать Poker21 для Android|—|ссылка|
|56 · download|a|`.play-single__step-link`|ссылка|
|58 · download|Скопировать ID клуба|`data-play-club-id-copy`|app-view-router.js|
|63 · download|button|`data-play-panel-target`|app-play-flow.js|
|64 · download|Вход в Poker21|`data-play-panel-target`|app-play-flow.js|
|71 · download|Назад|`data-download-back`|app-games.js, app-view-router.js|
|73 · download|button|`data-download-ref-copy`|app-view-router.js|
|76 · download|button|`data-download-ref-share`|app-view-router.js|
|84 · download|App Store|`.app-store-btn`|ссылка|
|97 · download|Android|`.android-btn`|ссылка|
|124 · download|a|`.manager-link`|ссылка|
|125 · download|a|`.manager-link`|ссылка|
|131 · download|Назад|`data-download-back`|app-games.js, app-view-router.js|
|133 · download|button|`data-download-ref-copy`|app-view-router.js|
|136 · download|button|`data-download-ref-share`|app-view-router.js|
|144 · download|App Store|`.app-store-btn`|ссылка|
|157 · download|Google Play|`.android-btn`|ссылка|
|170 · download|Скачать|`.download-pppoker-share-btn`|ссылка|
|181 · download|a|`.manager-link`|ссылка|
|182 · download|a|`.manager-link`|ссылка|
|188 · download|Назад|`data-download-back`|app-games.js, app-view-router.js|
|190 · download|button|`data-download-ref-copy`|app-view-router.js|
|193 · download|button|`data-download-ref-share`|app-view-router.js|
|201 · download|App Store|`.app-store-btn`|ссылка|
|214 · download|Google Play|`.android-btn`|ссылка|
|232 · download|a|`.manager-link`|ссылка|
|233 · download|a|`.manager-link`|ссылка|

### [html-fragments/equilator.html](html-fragments/equilator.html) · 19

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|2 · equilator|На главную|`data-view-target=home`|→ home|
|12 · equilator|button|`#equilatorSlotHero1 data-equilator-slot`|app-equilator.js|
|13 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|16 · equilator|button|`#equilatorSlotHero2 data-equilator-slot`|app-equilator.js|
|17 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|28 · equilator|+ Добавить игрока|`#equilatorAddPlayerBtn`|app-equilator.js|
|34 · equilator|Борд карта 1|`#equilatorSlotBoard1 data-equilator-slot`|app-equilator.js|
|34 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|35 · equilator|Борд карта 2|`#equilatorSlotBoard2 data-equilator-slot`|app-equilator.js|
|35 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|36 · equilator|Борд карта 3|`#equilatorSlotBoard3 data-equilator-slot`|app-equilator.js|
|36 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|37 · equilator|Борд карта 4|`#equilatorSlotBoard4 data-equilator-slot`|app-equilator.js|
|37 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|38 · equilator|Борд карта 5|`#equilatorSlotBoard5 data-equilator-slot`|app-equilator.js|
|38 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|42 · equilator|button|`#equilatorPickerCloseIcon`|app-equilator.js|
|45 · equilator|Закрыть|`#equilatorPickerClose`|app-equilator.js|
|47 · equilator|Рассчитать эквити|`#equilatorCalcBtn`|app-equilator.js|

### [html-fragments/global-modals-access.html](html-fragments/global-modals-access.html) · 9

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|4 · homeFreerollModal|Закрыть|`data-home-freeroll-close`|app-tournament-day.js|
|10 · homeFreerollModal|Сыграть|`#homeFreerollModalPlayBtn`|app-tournament-day.js|
|18 · homeFreerollsListModal|Закрыть|`data-home-freerolls-list-close`|app-tournament-day.js|
|28 · homeTournamentBonusModal|Закрыть|`data-home-bonus-close`|app-tournament-day.js|
|50 · homeTournamentBonusModal|a|—|ссылка|
|51 · homeTournamentBonusModal|a|—|ссылка|
|62 · homeTournamentBubbleModal|Закрыть|`data-home-bubble-close`|app-tournament-day.js|
|84 · homeTournamentLeagueTopModal|Закрыть|`data-home-league-top-close`|app-tournament-day.js|
|97 · chatClubAccessModal|Закрыть|`data-chat-club-modal-close`|app-chat-club-access.js|

### [html-fragments/global-modals-admin.html](html-fragments/global-modals-admin.html) · 132

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|5 · visitorsAdminModal|Закрыть|`#visitorsAdminModalClose`|app-visitors-dialogs.js|
|11 · visitorsAdminModal|☐ Уникальных всего: —, визитов: —|`#visitorsAdminGroupVisitors data-group`|app-last-buy-in-hidden-game.js|
|15 · visitorsAdminModal|☐ Подписчики газеты: —|`#visitorsAdminGroupGazette data-group`|app-last-buy-in-hidden-game.js|
|19 · visitorsAdminModal|☐ Подписчики рейтинга: —|`#visitorsAdminGroupRating data-group`|app-last-buy-in-hidden-game.js|
|23 · visitorsAdminModal|☐ Подписчики розыгрышей: —|`#visitorsAdminGroupRaffle data-group`|app-last-buy-in-hidden-game.js|
|29 · visitorsAdminModal|Посмотреть|`#visitorsAdminShowListBtn`|app-visitors-dialogs.js|
|30 · visitorsAdminModal|Отправить рассылку|`#visitorsAdminBroadcastBtn`|app-html-fragments.js, app-lazy-loader.js, app-visitors-dialogs.js|
|32 · visitorsAdminModal|Пуш админам|`#adminPushToAdminsBtn`|app-html-fragments.js, app-lazy-loader.js, app-visitors-dialogs.js|
|33 · visitorsAdminModal|button|`#adminPushToAllChatSubsBtn`|app-html-fragments.js, app-lazy-loader.js, app-visitors-dialogs.js|
|34 · visitorsAdminModal|Auth debug|`#adminAuthDebugBtn`|app-auth-debug.js, app-html-fragments.js, app-lazy-loader.js|
|35 · visitorsAdminModal|Статистика кнопок|`#adminShareStatsBtn`|app-html-fragments.js, app-lazy-loader.js, app-share-stats.js|
|36 · visitorsAdminModal|Создать ссылку|`#adminTrackingLinksBtn`|app-html-fragments.js, app-lazy-loader.js, app-tracking-links.js|
|47 · visitorsBroadcastModal|Закрыть|`#visitorsBroadcastModalClose`|app-visitors-dialogs.js|
|52 · visitorsBroadcastModal|textarea|`#visitorsBroadcastText`|app-visitors-dialogs.js|
|56 · visitorsBroadcastModal|Прикрепить изображение|`#visitorsBroadcastImageFile`|app-visitors-dialogs.js|
|59 · visitorsBroadcastModal|Отправить|`#visitorsBroadcastSendBtn`|app-visitors-dialogs.js|
|66 · adminPushBroadcastModal|Закрыть|`#adminPushBroadcastModalClose`|app-visitors-dialogs.js|
|71 · adminPushBroadcastModal|input|`#adminPushTitleInput`|app-visitors-dialogs.js|
|75 · adminPushBroadcastModal|textarea|`#adminPushBodyInput`|app-visitors-dialogs.js|
|77 · adminPushBroadcastModal|Отправить|`#adminPushSendBtn`|app-visitors-dialogs.js|
|83 · adminChatPushAllModal|Закрыть|`#adminChatPushAllModalClose`|app-visitors-dialogs.js|
|88 · adminChatPushAllModal|Кто подписан|`#adminPushAllShowSubsBtn`|app-visitors-dialogs.js|
|95 · adminChatPushAllModal|input|`#adminPushAllTitleInput`|app-visitors-dialogs.js|
|100 · adminChatPushAllModal|textarea|`#adminPushAllBodyInput`|app-visitors-dialogs.js|
|105 · adminChatPushAllModal|select|`#adminPushAllTargetSelect`|app-visitors-dialogs.js|
|122 · adminChatPushAllModal|Отправить всем|`#adminPushAllSendBtn`|app-visitors-dialogs.js|
|128 · adminAuthDebugModal|Закрыть|`#adminAuthDebugModalClose`|app-auth-debug.js|
|132 · adminAuthDebugModal|Обновить|`#adminAuthDebugRefreshBtn`|app-auth-debug.js|
|133 · adminAuthDebugModal|Копировать|`#adminAuthDebugCopyBtn`|app-auth-debug.js|
|142 · shareStatsAdminModal|Закрыть|`#shareStatsAdminModalClose`|app-share-stats.js|
|162 · trackingLinksAdminModal|Закрыть|`#trackingLinksAdminModalClose`|app-tracking-links.js|
|168 · trackingLinksAdminModal|input|`#trackingLinksLabelInput`|app-tracking-links.js|
|170 · trackingLinksAdminModal|input|`#trackingLinksSourceInput`||
|171 · trackingLinksAdminModal|input|`#trackingLinksMediumInput`||
|172 · trackingLinksAdminModal|input|`#trackingLinksCampaignInput`||
|173 · trackingLinksAdminModal|input|`#trackingLinksContentInput`||
|174 · trackingLinksAdminModal|select|`#trackingLinksLandingInput`|app-tracking-links.js|
|177 · trackingLinksAdminModal|textarea|`#trackingLinksParamsInput`|app-tracking-links.js|
|179 · trackingLinksAdminModal|Создать ссылку|`#trackingLinksCreateBtn`|app-tracking-links.js|
|184 · trackingLinksAdminModal|input|`#trackingLinksNewUrlInput`|app-tracking-links.js|
|185 · trackingLinksAdminModal|Копировать|`#trackingLinksCopyUrlBtn`|app-tracking-links.js|
|211 · trackingLinksVisitorsModal|Закрыть|`#trackingLinksVisitorsModalClose`|app-tracking-links.js|
|212 · trackingLinksVisitorsModal|button|`#trackingLinksVisitorsBackBtn`|app-tracking-links.js|
|216 · trackingLinksVisitorsModal|Ещё посетители|`#trackingLinksJourneyMore`|app-tracking-links.js|
|217 · trackingLinksVisitorsModal|summary|—|раскрыть / свернуть|
|237 · adminReportModal|Закрыть|`#adminReportModalClose`|app-admin-reports.js, app-html-fragments.js|
|240 · adminReportModal|Отчет|`data-admin-report-tab=form`|app-admin-menu-password.js, app-admin-reports-legacy.js, app-admin-reports-tabs.js, app-admin-reports.js, app-html-fragments.js|
|241 · adminReportModal|Отправленные|`data-admin-report-tab=sent`|app-admin-menu-password.js, app-admin-reports-legacy.js, app-admin-reports-tabs.js, app-admin-reports.js, app-html-fragments.js|
|242 · adminReportModal|Рейкбек|`data-admin-report-tab=rakeback`|app-admin-menu-password.js, app-admin-reports-legacy.js, app-admin-reports-tabs.js, app-admin-reports.js, app-html-fragments.js|
|243 · adminReportModal|Расчёты|`data-admin-report-tab=calculations`|app-admin-menu-password.js, app-admin-reports-legacy.js, app-admin-reports-tabs.js, app-admin-reports.js, app-html-fragments.js|
|258 · adminReportModal|input|`#adminReportDeposit`|app-admin-reports-form-logic.js|
|258 · adminReportModal|input|`#adminReportCashout`|app-admin-reports-form-logic.js|
|259 · adminReportModal|input|`#adminReportProdamus`|app-admin-reports-form-logic.js|
|259 · adminReportModal|input|`#adminReportRobokassa`|app-admin-reports-form-logic.js|
|260 · adminReportModal|input|`#adminReportRomaCrypto`|app-admin-reports-form-logic.js|
|260 · adminReportModal|input|`#adminReportBotCryptoDep`|app-admin-reports-form-logic.js|
|261 · adminReportModal|input|`#adminReportBotExchipDep`|app-admin-reports-form-logic.js|
|261 · adminReportModal|input|`#adminReportBotExchipCashout`|app-admin-reports-form-logic.js|
|262 · adminReportModal|input|`#adminReportBonuses`|app-admin-reports-form-logic.js|
|262 · adminReportModal|input|`#adminReportTransfers`|app-admin-reports-form-logic.js|
|263 · adminReportModal|input|`#adminReportReturn`|app-admin-reports-form-logic.js|
|263 · adminReportModal|input|`#…`|app-admin-reports-form-logic.js|
|264 · adminReportModal|input|`.admin-report-input`||
|264 · adminReportModal|input|`.admin-report-input`||
|268 · adminReportModal|Добавить поле|`#adminReportAddExtraBtn`|app-admin-reports-form.js, app-admin-reports.js|
|269 · adminReportModal|Отправить отчёт|`#adminReportSubmitBtn`|app-admin-reports-form.js, app-admin-reports.js|
|273 · adminReportModal|Закрыть рейкбек|`data-admin-report-rakeback-overlay-close`|app-admin-reports-calculations.js, app-admin-reports.js|
|276 · adminReportModal|Сегодня|`data-rakeback-period`|app-admin-reports-rakeback.js, app-admin-reports.js|
|277 · adminReportModal|Вчера|`data-rakeback-period`|app-admin-reports-rakeback.js, app-admin-reports.js|
|278 · adminReportModal|Текущая неделя|`data-rakeback-period`|app-admin-reports-rakeback.js, app-admin-reports.js|
|279 · adminReportModal|Прошлая неделя|`data-rakeback-period`|app-admin-reports-rakeback.js, app-admin-reports.js|
|280 · adminReportModal|button|`data-rakeback-period`|app-admin-reports-rakeback.js, app-admin-reports.js|
|281 · adminReportModal|Период|`data-rakeback-period`|app-admin-reports-rakeback.js, app-admin-reports.js|
|284 · adminReportModal|input|`#adminReportRakebackDateFrom`|app-admin-reports-rakeback.js, app-admin-reports.js|
|285 · adminReportModal|input|`#adminReportRakebackDateTo`|app-admin-reports-rakeback.js, app-admin-reports.js|
|289 · adminReportModal|Покер21|`data-rakeback-room-tab=P21`|app-admin-reports-legacy.js, app-admin-reports-rakeback.js, app-admin-reports.js, app-html-fragments.js|
|290 · adminReportModal|Хпокер|`data-rakeback-room-tab=X`|app-admin-reports-legacy.js, app-admin-reports-rakeback.js, app-admin-reports.js, app-html-fragments.js|
|291 · adminReportModal|Супрема|`data-rakeback-room-tab=Supr`|app-admin-reports-legacy.js, app-admin-reports-rakeback.js, app-admin-reports.js, app-html-fragments.js|
|292 · adminReportModal|PPpoker|`data-rakeback-room-tab=PP`|app-admin-reports-legacy.js, app-admin-reports-rakeback.js, app-admin-reports.js, app-html-fragments.js|
|295 · adminReportModal|Обновить|`#adminReportRakebackRefreshBtn`|app-admin-reports-rakeback.js, app-admin-reports.js, app-html-fragments.js|
|296 · adminReportModal|Добавить строку|`#adminReportRakebackAddBtn`|app-admin-reports-rakeback.js, app-admin-reports.js, app-html-fragments.js|
|298 · adminReportModal|Поиск по ID игрока|`#adminReportRakebackSearch`|app-admin-reports-rakeback.js, app-admin-reports.js, app-html-fragments.js|
|301 · adminReportModal|Сортировка строк|`#adminReportRakebackSort`|app-admin-reports-rakeback.js, app-admin-reports.js, app-html-fragments.js|
|313 · adminReportModal|Все 0|`data-rakeback-filter=all`|app-admin-reports-rakeback.js|
|314 · adminReportModal|С РБ 0|`data-rakeback-filter=with_rb`|app-admin-reports-rakeback.js|
|315 · adminReportModal|Без РБ 0|`data-rakeback-filter=without_rb`|app-admin-reports-rakeback.js|
|316 · adminReportModal|Изменённые 0|`data-rakeback-filter=changed`|app-admin-reports-rakeback.js|
|319 · adminReportModal|Журнал|—|раскрыть / свернуть|
|339 · adminReportModal|button|`data-rakeback-template-toggle data-rakeback-shell-placeholder-toggle`|app-admin-reports-legacy.js, app-admin-reports-rakeback.js, app-admin-reports.js, app-html-fragments.js|
|349 · adminReportModal|Отменить|`#adminReportRakebackUndoBtn`|app-admin-reports-rakeback.js|
|357 · adminReportModal|button|`#adminReportRakebackGrandTotalBtn`|app-admin-reports-rakeback.js, app-admin-reports.js, app-view-router.js|
|365 · adminReportRakebackTotalsModal|Закрыть|`#adminReportRakebackTotalsClose`|app-admin-reports-rakeback.js, app-admin-reports.js|
|395 · adminReportModal|Сохранить кассу|`data-admin-report-calc-save`|app-admin-reports-calculations-logic.js, app-admin-reports-calculations.js, app-admin-reports.js|
|396 · adminReportModal|Редактировать кассу|`data-admin-report-calc-edit`|app-admin-reports-calculations-logic.js, app-admin-reports-calculations.js, app-admin-reports.js|
|402 · adminReportModal|input|`data-admin-report-calc-cash`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|406 · adminReportModal|input|`data-admin-report-calc-cash`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|410 · adminReportModal|input|`data-admin-report-calc-cash`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|414 · adminReportModal|input|`data-admin-report-calc-cash`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|418 · adminReportModal|input|`data-admin-report-calc-cash`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|475 · adminReportModal|input|`#adminReportFiguresDate`|app-admin-reports-calculations.js, app-admin-reports.js|
|478 · adminReportModal|Сохранить рейк, расходы и возвраты|`#adminReportFiguresSaveBtn`|app-admin-reports.js|
|479 · adminReportModal|button|`#adminReportFiguresRefreshBtn`|app-admin-reports-calculations.js|
|480 · adminReportModal|button|`#adminReportFiguresEditBtn`|app-admin-reports.js|
|486 · adminReportModal|input|`data-admin-report-figures-rake data-admin-report-figures-rate data-auto-rake`|app-admin-reports-calculations-logic.js, app-admin-reports.js, app-admin-reports-calculations.js|
|491 · adminReportModal|input|`data-admin-report-figures-rake data-admin-report-figures-rate`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|496 · adminReportModal|input|`data-admin-report-figures-rake data-admin-report-figures-rate data-admin-report-figures-multiplier`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|501 · adminReportModal|input|`data-admin-report-figures-rake data-admin-report-figures-rate data-admin-report-figures-multiplier`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|517 · adminReportModal|Сохранить проиграно/выиграно|`data-admin-report-calc-save`|app-admin-reports-calculations-logic.js, app-admin-reports-calculations.js, app-admin-reports.js|
|518 · adminReportModal|Редактировать проиграно/выиграно|`data-admin-report-calc-edit`|app-admin-reports-calculations-logic.js, app-admin-reports-calculations.js, app-admin-reports.js|
|524 · adminReportModal|input|`data-admin-report-calc-winloss`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|528 · adminReportModal|input|`data-admin-report-calc-winloss`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|532 · adminReportModal|input|`data-admin-report-calc-winloss`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|536 · adminReportModal|input|`data-admin-report-calc-winloss`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|545 · adminReportModal|button|`data-admin-report-open-rakeback`|app-admin-reports-calculations.js, app-admin-reports.js|
|554 · adminReportModal|summary|`.admin-report-calculations__bonus-group-summary`|раскрыть / свернуть|
|570 · adminReportModal|input|`#adminReportFiguresRafflesTicketsReturn data-admin-report-figures-return`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|579 · adminReportModal|input|`#adminReportFiguresRafflesCashReturn data-admin-report-figures-return`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|588 · adminReportModal|input|`#adminReportFiguresBackingReturn data-admin-report-figures-return`|app-admin-reports-calculations-logic.js, app-admin-reports.js|
|615 · adminReportModal|input|`#…`|app-admin-reports.js|
|619 · adminReportModal|input|`#adminReportFiguresWinLoss`|app-admin-reports.js|
|626 · adminReportModal|Ник агента|`data-admin-report-figures-extra-name`|app-admin-reports-calculations-logic.js|
|627 · adminReportModal|input|`data-admin-report-figures-extra-rake`|app-admin-reports-calculations-logic.js|
|628 · adminReportModal|input|`data-admin-report-figures-extra-percent`|app-admin-reports-calculations-logic.js|
|629 · adminReportModal|input|`data-admin-report-figures-extra-amount`|app-admin-reports-calculations-logic.js|
|632 · adminReportModal|Добавить поле|`#adminReportFiguresAddField`|app-admin-reports.js|
|636 · adminReportModal|input|`#adminReportFiguresApproxRakebackEnabled`|app-admin-reports.js|
|640 · adminReportModal|input|—||
|641 · adminReportModal|input|—||
|642 · adminReportModal|input|—||
|643 · adminReportModal|input|—||
|654 · adminReportModal|input|`#…`|app-admin-reports.js|
|684 · broadcastReportsModal|Закрыть|`#broadcastReportsModalClose`|app-admin-broadcast-reports.js|

### [html-fragments/global-modals-chat-rating.html](html-fragments/global-modals-chat-rating.html) · 57

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|4 · winterRatingWeekTopModal|Закрыть|`#winterRatingWeekTopModalClose`|app-rating-week-tops.js|
|11 · winterRatingWeekTopModal|button|`#winterRatingWeekTopShareBtn`|app-rating-week-tops.js|
|18 · winterRatingDateModal|Закрыть|`#winterRatingDateModalClose`|app-rating-view-adapter.js|
|20 · winterRatingDateModal|Предыдущая дата|`#winterRatingDateModalPrev`|app-rating-view-adapter.js|
|22 · winterRatingDateModal|Следующая дата|`#winterRatingDateModalNext`|app-rating-view-adapter.js|
|31 · chatUserModal|Закрыть|`.chat-user-modal__close`||
|48 · chatUserModal|⚡СуперСила|`#chatUserModalSuperpowerBtn`|app-chat-user-modal.js|
|63 · chatUserModal|button|`#chatUserModalRespectOpenVoters`|app-chat-user-modal.js|
|67 · chatUserModal|Поднять уважение|`#chatUserModalRespectUp data-rv-action=up`|app-chat-user-modal.js|
|68 · chatUserModal|Уменьшить уважение|`#chatUserModalRespectDown data-rv-action=down`|app-chat-user-modal.js|
|89 · chatUserModal|button|`#chatUserModalRatingTab`|app-chat-user-modal.js|
|102 · chatUserModal|button|`#chatUserModalCopyProfileBtn`|app-chat-user-modal.js|
|108 · chatUserModal|Добавить|`#chatUserModalAddFriend`|app-chat-user-modal.js|
|109 · chatUserModal|button|`#chatUserModalRemoveFriend`|app-chat-user-modal.js|
|120 · chatUserModal|Турниры|`data-wall-tab=tournaments`|app-chat-user-modal.js|
|121 · chatUserModal|Личные записи (…)|`data-wall-tab=personal`|app-chat-user-modal.js|
|124 · chatUserModal|textarea|`#chatUserModalWallText`|app-chat-user-modal.js|
|125 · chatUserModal|input|`#chatUserModalWallClubShare`|app-chat-user-modal.js|
|126 · chatUserModal|Опубликовать|`#chatUserModalWallPublish`|отправка формы|
|129 · chatUserModal|Посмотреть все ›|`#chatUserModalNewsAll`|app-chat-user-modal.js|
|132 · chatUserModal|button|`data-chat-user-news-close`|app-chat-user-modal.js|
|136 · chatUserModal|Закрыть|`data-chat-user-news-close`|app-chat-user-modal.js|
|139 · chatUserModal|Турниры|`data-wall-tab=tournaments`|app-chat-user-modal.js|
|140 · chatUserModal|Личные записи (…)|`data-wall-tab=personal`|app-chat-user-modal.js|
|168 · profileSuperpowerModal|Закрыть|`data-profile-superpower-close`|app-chat-user-modal.js|
|189 · chatDialogPreviewModal|Закрыть|`#chatDialogPreviewClose`|app-chat-dialog-preview.js|
|205 · chatDialogPreviewModal|В друзья|`#chatDialogPreviewAddFriendBtn`|app-chat-dialog-preview.js, app-chat-friend-actions.js|
|206 · chatDialogPreviewModal|Открыть чат|`#chatDialogPreviewOpenBtn`|app-chat-dialog-preview.js|
|217 · chatTemplatesModal|Добавить шаблон|`#chatTemplatesModalAddBtn`|app-chat-templates.js|
|218 · chatTemplatesModal|Закрыть|`#chatTemplatesModalClose`|app-chat-templates.js|
|226 · chatTemplatesModal|input|`#chatTemplatesModalTitleInput`|app-chat-templates.js|
|230 · chatTemplatesModal|textarea|`#chatTemplatesModalTextInput`|app-chat-templates.js|
|233 · chatTemplatesModal|Отмена|`#chatTemplatesModalCancelBtn`|app-chat-templates.js|
|234 · chatTemplatesModal|Сохранить|`#chatTemplatesModalSaveBtn`|app-chat-templates.js|
|244 · respectVotersModal|Закрыть|`.respect-voters-modal__close`||
|248 · respectVotersModal|Поднять уважение|`#respectVotersModalBtnUp data-rv-action=up`|app-chat-user-modal.js|
|249 · respectVotersModal|Уменьшить уважение|`#respectVotersModalBtnDown data-rv-action=down`|app-chat-user-modal.js|
|264 · friendsListModal|Закрыть|`.friends-list-modal__close`||
|271 · winterRatingPlayerModal|Закрыть|`.winter-rating-player-modal__close`||
|273 · winterRatingPlayerModal|Назад|`#winterRatingPlayerModalBack`|app-rating-view-adapter.js|
|281 · winterRatingPlayerModal|button|`#winterRatingPlayerModalShareBtn`|app-rating-view-adapter.js|
|282 · winterRatingPlayerModal|button|`#winterRatingPlayerModalShareTelegramBtn`|app-rating-view-adapter.js|
|287 · winterRatingPlayerModal|Период|`#winterRatingPlayerModalMonth`|app-rating-view-adapter.js|
|298 · winterRatingPlayerModal|Лига|`#winterRatingPlayerModalLeague`|app-rating-view-adapter.js|
|305 · winterRatingPlayerModal|Сортировать|`#winterRatingPlayerModalSortBy`|app-rating-view-adapter.js|
|306 · winterRatingPlayerModal|Направление сортировки|`#winterRatingPlayerModalSortDir`|app-rating-view-adapter.js|
|315 · dailyPredictionModal|Закрыть|`.daily-prediction-modal__close`||
|320 · dailyPredictionModal|Поделиться|`#dailyPredictionShareBtn`|app-games.js|
|328 · springRating2024Modal|Закрыть|`.spring-rating-2024-modal__close`||
|351 · summerRating2024Modal|Закрыть|`.summer-rating-2024-modal__close`||
|371 · summerRating2025Modal|Закрыть|`.summer-rating-2025-modal__close`||
|438 · autumnRating2025Modal|Закрыть|`.autumn-rating-2025-modal__close`||
|550 · springRatingInfoModal|Закрыть|`.spring-rating-info-modal__close`||
|598 · —|Закрыть|`.winter-rating-lightbox__close`||
|599 · —|Закрыть просмотр|`#winterRatingLightboxBackBtn`||
|600 · —|Предыдущий скрин|`.winter-rating-lightbox__prev`||
|601 · —|Следующий скрин|`.winter-rating-lightbox__next`||

### [html-fragments/global-modals-home.html](html-fragments/global-modals-home.html) · 118

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|5 · partnershipModal|Закрыть|`#partnershipModalClose`|app-home-tasks.js|
|13 · partnershipModal|a|`.partnership-modal__link`|ссылка|
|15 · partnershipModal|Следующая страница|`#partnershipNextBtn`||
|27 · partnershipModal|Предыдущая страница|`.partnership-modal__prev`||
|28 · partnershipModal|Следующая страница|`.partnership-modal__next`||
|40 · partnershipModal|Предыдущая страница|`.partnership-modal__prev`||
|41 · partnershipModal|Следующая страница|`.partnership-modal__next`||
|52 · partnershipModal|Предыдущая страница|`.partnership-modal__prev`||
|53 · partnershipModal|Следующая страница|`.partnership-modal__next`||
|64 · partnershipModal|a|`.partnership-modal__link`|ссылка|
|66 · partnershipModal|Предыдущая страница|`.partnership-modal__prev`||
|79 · clubWelcomeModal|Закрыть|`#clubWelcomeModalClose`|app-home-club-info-modals.js|
|97 · clubCharterModal|Закрыть|`#clubCharterModalClose`|app-home-club-info-modals.js|
|100 · clubCharterModal|Назад|`#clubCharterModalBack`|app-home-club-info-modals.js|
|106 · clubCharterModal|button|`#clubCharterShareBtn`|app-home-club-info-modals.js|
|107 · clubCharterModal|button|`#clubCharterCopyBtn`|app-home-club-info-modals.js|
|110 · clubCharterModal|Розыгрыш|`#clubCharterTabRaffle`|app-home-club-info-modals.js|
|111 · clubCharterModal|Коммуникация|`#clubCharterTabComm`|app-home-club-info-modals.js|
|142 · clubCharterModal|a|—|ссылка|
|142 · clubCharterModal|a|—|ссылка|
|156 · vpnProxyModal|Закрыть|`#vpnProxyModalClose`|app-home-vpn-proxy-modal.js|
|163 · vpnProxyModal|a|`.raffles-hero__share-btn`|ссылка|
|164 · vpnProxyModal|Отправить другу|`#vpnInviteFriendBtn`|app-home-vpn-proxy-modal.js|
|172 · siteHomeInstructionModal|Закрыть|`#siteHomeInstructionModalClose`|app-pwa-auth-runtime.js|
|178 · siteHomeInstructionModal|iPhone|`#siteHomeInstructionTabIphone`|app-pwa-auth-runtime.js|
|179 · siteHomeInstructionModal|Android|`#siteHomeInstructionTabAndroid`|app-pwa-auth-runtime.js|
|184 · siteHomeInstructionModal|poker-app-ebon.vercel.app|—|ссылка|
|195 · siteHomeInstructionModal|poker-app-ebon.vercel.app|—|ссылка|
|214 · gazetteModal|Закрыть|`#gazetteModalClose`|app-home-gazette-tasks.js|
|222 · gazetteModal|На главную|`#gazetteModalBackToHome`|app-home-gazette-tasks.js|
|236 · gazetteModal|a|`data-gazette-article-link`|ссылка app-home-gazette-tasks.js, app-home-media.js|
|258 · gazetteModal|a|`data-gazette-article-link`|ссылка app-home-gazette-tasks.js, app-home-media.js|
|273 · gazetteModal|a|`data-gazette-article-link`|ссылка app-home-gazette-tasks.js, app-home-media.js|
|293 · gazetteModal|button|`#gazetteSubscribeBtn`|app-home-gazette-tasks.js|
|295 · gazetteModal|button|`#gazetteNotifySubsBtn`|app-home-gazette-tasks.js|
|308 · gazetteModal|button|`#gazetteModalBackNews`|app-home-gazette-tasks.js|
|340 · gazetteModal|рейтинг весны|`data-view-target=spring-rating data-close-gazette`|→ spring-rating|
|344 · gazetteModal|Переслать новость|`data-gazette-share`||
|345 · gazetteModal|button|`data-gazette-share`||
|346 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|372 · gazetteModal|Переслать новость|`data-gazette-share`||
|373 · gazetteModal|button|`data-gazette-share`||
|374 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|396 · gazetteModal|рейтинг весны|`data-view-target=spring-rating data-close-gazette`|→ spring-rating|
|400 · gazetteModal|Переслать новость|`data-gazette-share`||
|401 · gazetteModal|button|`data-gazette-share`||
|402 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|428 · gazetteModal|Зале славы|`data-view-target=hall-of-fame data-close-gazette data-hall-shame`|→ hall-of-fame|
|468 · gazetteModal|a|`data-view-target=hall-of-fame data-close-gazette data-hall-shame`|→ hall-of-fame|
|479 · gazetteModal|Переслать новость|`data-gazette-share`||
|480 · gazetteModal|button|`data-gazette-share`||
|481 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|495 · gazetteModal|Зале славы|`data-view-target=hall-of-fame data-close-gazette`|→ hall-of-fame|
|501 · gazetteModal|a|`data-view-target=hall-of-fame data-close-gazette`|→ hall-of-fame|
|505 · gazetteModal|Переслать новость|`data-gazette-share`||
|506 · gazetteModal|button|`data-gazette-share`||
|507 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|521 · gazetteModal|Рейтинг весны|`data-view-target=spring-rating data-close-gazette`|→ spring-rating|
|526 · gazetteModal|Переслать новость|`data-gazette-share`||
|527 · gazetteModal|button|`data-gazette-share`||
|528 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|543 · gazetteModal|a|`data-view-target=spring-rating data-close-gazette`|→ spring-rating|
|547 · gazetteModal|Переслать новость|`data-gazette-share`||
|548 · gazetteModal|button|`data-gazette-share`||
|549 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|583 · gazetteModal|Переслать новость|`data-gazette-share`||
|584 · gazetteModal|button|`data-gazette-share`||
|585 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|603 · gazetteModal|a|`data-view-target=spring-rating data-close-gazette`|→ spring-rating|
|607 · gazetteModal|Переслать новость|`data-gazette-share`||
|608 · gazetteModal|button|`data-gazette-share`||
|609 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|622 · gazetteModal|a|`data-view-target=spring-rating data-close-gazette`|→ spring-rating|
|626 · gazetteModal|Переслать новость|`data-gazette-share`||
|627 · gazetteModal|button|`data-gazette-share`||
|628 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|650 · gazetteModal|a|`data-view-target=spring-rating data-close-gazette`|→ spring-rating|
|654 · gazetteModal|Переслать новость|`data-gazette-share`||
|655 · gazetteModal|button|`data-gazette-share`||
|656 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|674 · gazetteModal|a|`data-view-target=winter-rating data-close-gazette`|→ winter-rating|
|678 · gazetteModal|Переслать новость|`data-gazette-share`||
|679 · gazetteModal|button|`data-gazette-share`||
|680 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|692 · gazetteModal|a|`data-gazette-article-link`|ссылка app-home-gazette-tasks.js, app-home-media.js|
|699 · gazetteModal|Переслать новость|`data-gazette-share`||
|700 · gazetteModal|button|`data-gazette-share`||
|701 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|715 · gazetteModal|a|`data-view-target=winter-rating data-close-gazette`|→ winter-rating|
|719 · gazetteModal|Переслать новость|`data-gazette-share`||
|720 · gazetteModal|button|`data-gazette-share`||
|721 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|733 · gazetteModal|a|`data-view-target=winter-rating data-close-gazette`|→ winter-rating|
|737 · gazetteModal|Переслать новость|`data-gazette-share`||
|738 · gazetteModal|button|`data-gazette-share`||
|739 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|756 · gazetteModal|Переслать новость|`data-gazette-share`||
|757 · gazetteModal|button|`data-gazette-share`||
|758 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|776 · gazetteModal|Переслать новость|`data-gazette-share`||
|777 · gazetteModal|button|`data-gazette-share`||
|778 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|794 · gazetteModal|Переслать новость|`data-gazette-share`||
|795 · gazetteModal|button|`data-gazette-share`||
|796 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|809 · gazetteModal|Переслать новость|`data-gazette-share`||
|810 · gazetteModal|button|`data-gazette-share`||
|811 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|827 · gazetteModal|Переслать новость|`data-gazette-share`||
|828 · gazetteModal|button|`data-gazette-share`||
|829 · gazetteModal|button|`.gazette-modal__subscribe-in-article-btn`||
|846 · …|Закрыть|`#…`|app-home-planner-runtime.js|
|855 · …|Важные (0)|`#…`|app-home-planner-editor.js|
|866 · …|Не важные (0)|`#…`|app-home-planner-editor.js|
|877 · …|Выполненные (0)|`#…`|app-home-planner-editor.js|
|893 · …|textarea|`#…`|app-home-planner-runtime.js|
|903 · …|input|`#…`|app-home-planner-runtime.js|
|906 · …|Добавить|`.…`|отправка формы|

### [html-fragments/global-modals-media.html](html-fragments/global-modals-media.html) · 6

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|3 · —|Закрыть|`.image-lightbox__backdrop`||
|5 · —|Предыдущее фото|`.image-lightbox__prev`||
|10 · —|Следующее фото|`.image-lightbox__next`||
|12 · —|Закрыть|`.image-lightbox__close`||
|16 · —|Закрыть|`.pdf-viewer__backdrop`||
|18 · —|Назад|`.pdf-viewer__close`||

### [html-fragments/global-modals.html](html-fragments/global-modals.html) · 0

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|


### [html-fragments/hall-of-fame.html](html-fragments/hall-of-fame.html) · 57

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|5 · hall-of-fame|На главную|`data-view-target=home`|→ home|
|7 · hall-of-fame|Легенды|`data-hall-section=legends`|app-hall-fame.js, app-player-hall.js, app-view-router.js|
|8 · hall-of-fame|Кубки|`data-hall-section=cups`|app-hall-fame.js, app-player-hall.js, app-view-router.js|
|9 · hall-of-fame|Топ2026|`data-hall-section=top2026`|app-hall-fame.js, app-player-hall.js, app-view-router.js|
|10 · hall-of-fame|Фото|`data-hall-section=photos`|app-hall-fame.js, app-player-hall.js, app-view-router.js|
|11 · hall-of-fame|Доска позора|`data-hall-section=shame`|app-hall-fame.js, app-player-hall.js, app-view-router.js|
|18 · hall-of-fame|button|`data-nick`|app-rating-view-adapter.js, app-rating-week-tops.js|
|19 · hall-of-fame|button|`data-nick`|app-rating-view-adapter.js, app-rating-week-tops.js|
|20 · hall-of-fame|button|`data-nick`|app-rating-view-adapter.js, app-rating-week-tops.js|
|21 · hall-of-fame|button|`data-nick`|app-rating-view-adapter.js, app-rating-week-tops.js|
|22 · hall-of-fame|button|`data-nick`|app-rating-view-adapter.js, app-rating-week-tops.js|
|23 · hall-of-fame|button|`data-nick`|app-rating-view-adapter.js, app-rating-week-tops.js|
|24 · hall-of-fame|button|`data-nick`|app-rating-view-adapter.js, app-rating-week-tops.js|
|25 · hall-of-fame|button|`data-nick`|app-rating-view-adapter.js, app-rating-week-tops.js|
|26 · hall-of-fame|button|`data-nick`|app-rating-view-adapter.js, app-rating-week-tops.js|
|27 · hall-of-fame|button|`data-nick`|app-rating-view-adapter.js, app-rating-week-tops.js|
|28 · hall-of-fame|button|`data-nick`|app-rating-view-adapter.js, app-rating-week-tops.js|
|29 · hall-of-fame|button|`data-nick`|app-rating-view-adapter.js, app-rating-week-tops.js|
|32 · hall-of-fame|Поделиться|`data-hall-fame-share data-hall-fame-action=share`|app-hall-fame.js|
|33 · hall-of-fame|button|`data-hall-fame-share data-hall-fame-action=copy`|app-hall-fame.js|
|39 · hall-of-fame|a|`data-view-target=spring-rating`|→ spring-rating|
|50 · hall-of-fame|a|`data-view-target=winter-rating`|→ winter-rating|
|62 · hall-of-fame|button|`#autumnRating2025InfoBtn`|app-view-router.js|
|74 · hall-of-fame|button|`#summerRating2025InfoBtn`|app-view-router.js|
|86 · hall-of-fame|button|`#summerRating2024InfoBtn`|app-view-router.js|
|107 · hall-of-fame|button|`#springRating2024InfoBtn`|app-view-router.js|
|121 · hall-of-fame|Поделиться|`data-hall-fame-share data-hall-fame-action=share`|app-hall-fame.js|
|122 · hall-of-fame|button|`data-hall-fame-share data-hall-fame-action=copy`|app-hall-fame.js|
|127 · hall-of-fame|Топ цитаты|`#hallTop2026QuotesOpen`|app-hall-fame.js|
|130 · hallTop2026QuoteModal|Закрыть цитаты|`#hallTop2026QuoteClose`|app-hall-fame.js|
|134 · hallTop2026QuoteModal|Предыдущая цитата|`#hallTop2026QuotePrev`|app-hall-fame.js|
|136 · hallTop2026QuoteModal|Следующая цитата|`#hallTop2026QuoteNext`|app-hall-fame.js|
|165 · hall-of-fame|Поделиться|`data-hall-fame-share data-hall-fame-action=share`|app-hall-fame.js|
|166 · hall-of-fame|button|`#hallFameBlogTop15CopyBtn data-hall-fame-share data-hall-fame-action=copy`|app-hall-fame.js|
|186 · hall-of-fame|button|`.hall-photo-album__btn`||
|202 · hall-of-fame|button|`.hall-photo-album__btn`||
|218 · hall-of-fame|button|`.hall-photo-album__btn`||
|234 · hall-of-fame|button|`.hall-photo-album__btn`||
|250 · hall-of-fame|button|`.hall-photo-album__btn`||
|266 · hall-of-fame|button|`.hall-photo-album__btn`||
|282 · hall-of-fame|button|`.hall-photo-album__btn`||
|298 · hall-of-fame|button|`.hall-photo-album__btn`||
|314 · hall-of-fame|button|`.hall-photo-album__btn`||
|330 · hall-of-fame|button|`.hall-photo-album__btn`||
|346 · hall-of-fame|button|`.hall-photo-album__btn`||
|362 · hall-of-fame|button|`.hall-photo-album__btn`||
|378 · hall-of-fame|button|`.hall-photo-album__btn`||
|394 · hall-of-fame|button|`.hall-photo-album__btn`||
|410 · hall-of-fame|button|`.hall-photo-album__btn`||
|425 · hall-of-fame|Поделиться|`data-hall-fame-share data-hall-fame-action=share`|app-hall-fame.js|
|426 · hall-of-fame|button|`data-hall-fame-share data-hall-fame-action=copy`|app-hall-fame.js|
|441 · hall-of-fame|button|`.hall-shame-board__thumb-btn`||
|455 · hall-of-fame|button|`.hall-shame-board__thumb-btn`||
|469 · hall-of-fame|button|`.hall-shame-board__thumb-btn`||
|491 · hall-of-fame|a|`data-gazette-article-link`|ссылка app-home-gazette-tasks.js, app-home-media.js|
|504 · hall-of-fame|Поделиться|`data-hall-fame-share data-hall-fame-action=share`|app-hall-fame.js|
|505 · hall-of-fame|button|`data-hall-fame-share data-hall-fame-action=copy`|app-hall-fame.js|

### [html-fragments/learn-play-hub.html](html-fragments/learn-play-hub.html) · 4

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|2 · learn-play-hub|На главную|`data-view-target=home`|→ home|
|6 · learn-play-hub|a|`data-view-target=video-lessons`|→ video-lessons|
|15 · learn-play-hub|button|`#learnPlayHubInviteFriendBtn`|app-video-lessons-modals.js|
|16 · learn-play-hub|button|`#learnPlayHubCopyLinkBtn`|app-video-lessons-modals.js|

### [html-fragments/monkey-race.html](html-fragments/monkey-race.html) · 9

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|2 · monkey-race|В профиль|`data-race-action=back`|app-monkey-race.js|
|3 · monkey-race|На рекорд|`data-race-action=solo`|app-monkey-race.js|
|3 · monkey-race|Гонка с другом|`data-race-action=duel`|app-monkey-race.js|
|3 · monkey-race|Топ клуба|`data-race-action=top`|app-monkey-race.js|
|5 · monkey-race|Дорожка выше|`data-race-action=up`|app-monkey-race.js|
|5 · monkey-race|Прыжок|`data-race-action=jump`|app-monkey-race.js|
|5 · monkey-race|Пригнуться|`data-race-action=duck`|app-monkey-race.js|
|5 · monkey-race|Ускорение|`data-race-action=boost`|app-monkey-race.js|
|5 · monkey-race|Дорожка ниже|`data-race-action=down`|app-monkey-race.js|

### [html-fragments/plasterer-game.html](html-fragments/plasterer-game.html) · 4

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|2 · plasterer-game|На главную|`data-view-target=home`|→ home|
|32 · plasterer-game|Раздать карты|`#plastererDealBtn`|app-games.js|
|33 · plasterer-game|Крути шарманку|`#plastererSpinBtn`|app-games.js|
|34 · plasterer-game|Играть заново|`#plastererPlayAgainBtn`|app-games.js|

### [html-fragments/play-card-scene.html](html-fragments/play-card-scene.html) · 6

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|4 · —|♠Ластлонгер|`data-tournament-bet-open`|app-home-widgets-bootstrap.js, app-tournament-bet.js|
|4 · —|♛Победители|`#homeTournamentHistoryOpen`|app-tournament-day.js, app-tournament-history.js|
|8 · —|Сыграть турнир|`data-play-next`|app-play-flow.js|
|12 · —|Бильярд|`data-evening-villa-game`|app-play-flow.js|
|13 · —|Нарды|`data-evening-villa-game`|app-play-flow.js|
|14 · —|Шахматы|`data-evening-villa-game`|app-play-flow.js|

### [html-fragments/player-crm.html](html-fragments/player-crm.html) · 96

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|4 · player-crm|На главную|`data-crm-close`|app-view-router.js|
|11 · player-crm|Статистика|`data-crm-tab=stats data-crm-nav-level`|app-player-crm-runtime-core.js, app-view-router.js|
|12 · player-crm|Рассылки|`data-crm-tab=broadcast data-crm-nav-level`|app-player-crm-runtime-core.js, app-view-router.js|
|13 · player-crm|Ссылки|`data-crm-tab=links data-crm-nav-level`|app-player-crm-runtime-core.js, app-view-router.js|
|14 · player-crm|Расчёты|`data-crm-tab=calculations data-crm-nav-level`|app-player-crm-runtime-core.js, app-view-router.js|
|19 · player-crm|Сводка|`data-crm-tab=stats data-crm-nav-level`|app-player-crm-runtime-core.js, app-view-router.js|
|20 · player-crm|Игроки|`data-crm-tab=players data-crm-nav-level`|app-player-crm-runtime-core.js, app-view-router.js|
|21 · player-crm|Вход и Telegram|`data-crm-tab=insights data-crm-nav-level`|app-player-crm-runtime-core.js, app-view-router.js|
|27 · player-crm|Обновить|`data-ci-refresh`|app-player-crm-runtime-core.js|
|28 · player-crm|Вход и Telegram|`data-ci-tab=main`|app-player-crm-runtime-core.js|
|28 · player-crm|Активность игроков|`data-ci-tab=activity`|app-player-crm-runtime-core.js|
|30 · player-crm|Период|`data-ci-span`|app-player-crm-runtime-core.js|
|31 · player-crm|Источник события|`data-ci-source`|app-player-crm-runtime-core.js|
|41 · player-crm|Сегодня|`data-crm-period-tab=today`|app-player-crm-runtime-core.js|
|42 · player-crm|Вчера|`data-crm-period-tab=yesterday`|app-player-crm-runtime-core.js|
|43 · player-crm|Текущая неделя|`data-crm-period-tab=current_week`|app-player-crm-runtime-core.js|
|44 · player-crm|Прошлая неделя|`data-crm-period-tab=last_week`|app-player-crm-runtime-core.js|
|45 · player-crm|Текущий месяц|`data-crm-period-tab=current_month`|app-player-crm-runtime-core.js|
|46 · player-crm|Прошлый месяц|`data-crm-period-tab=last_month`|app-player-crm-runtime-core.js|
|47 · player-crm|button|`data-crm-period-tab=all`|app-player-crm-runtime-core.js|
|48 · player-crm|Период|`data-crm-period-tab=custom`|app-player-crm-runtime-core.js|
|53 · player-crm|input|`#playerCrmDateFrom`|app-player-crm-runtime-core.js|
|54 · player-crm|input|`#playerCrmDateTo`|app-player-crm-runtime-core.js|
|55 · player-crm|Выбрать диапазон|`#playerCrmDateRangeBtn data-crm-date-range`|app-player-crm-runtime-core.js|
|67 · player-crm|Обновить данные|`data-crm-refresh-stats`|app-player-crm-runtime-core.js|
|87 · player-crm|Отправить|`data-crm-send-section=players`|app-player-crm-runtime-core.js|
|92 · player-crm|input|`#playerCrmSearch`|app-player-crm-runtime-core.js|
|95 · player-crm|Отвязать Poker21|—|раскрыть / свернуть|
|97 · player-crm|input|`#playerCrmUnlinkAccountId`|app-player-crm-runtime-core.js|
|98 · player-crm|input|`#playerCrmUnlinkPoker21Id`|app-player-crm-runtime-core.js|
|100 · player-crm|Отвязать|`#playerCrmUnlinkPoker21Btn`|app-player-crm-runtime-core.js|
|115 · player-crm|Отправить|`data-crm-send-section=registrations`|app-player-crm-runtime-core.js|
|120 · player-crm|select|`#playerCrmRegistrationMethod`|app-player-crm-runtime-core.js|
|128 · player-crm|select|`#playerCrmRegistrationSort`|app-player-crm-runtime-core.js|
|145 · player-crm|Отправить|`data-crm-send-section=pokerplus`|app-player-crm-runtime-core.js|
|150 · player-crm|input|`#playerCrmPokerLevelMin`|app-player-crm-runtime-core.js|
|154 · player-crm|input|`#playerCrmPokerLevelMax`|app-player-crm-runtime-core.js|
|158 · player-crm|input|`#playerCrmPokerDateFrom`|app-player-crm-runtime-core.js|
|162 · player-crm|input|`#playerCrmPokerDateTo`|app-player-crm-runtime-core.js|
|174 · player-crm|Отправить|`data-crm-send-section=segments`|app-player-crm-runtime-core.js|
|188 · player-crm|Рассылка в бот|`data-crm-broadcast-channel`|app-player-crm-runtime-core.js|
|189 · player-crm|Push|`data-crm-broadcast-channel`|app-player-crm-runtime-core.js|
|190 · player-crm|input|`#playerCrmBroadcastChannel`|app-player-crm-reports.js, app-player-crm-runtime-core.js|
|193 · player-crm|Прикрепить картинку|`#playerCrmBroadcastImageInput`|app-player-crm-runtime-core.js|
|195 · player-crm|button|`#playerCrmBroadcastLatestPostBtn`|app-player-crm-runtime-core.js|
|196 · player-crm|Прикрепить картинку|`#playerCrmBroadcastImageBtn`|app-player-crm-runtime-core.js|
|197 · player-crm|Убрать|`#playerCrmBroadcastImageRemoveBtn`|app-player-crm-runtime-core.js|
|206 · player-crm|Выделить жирным|`data-crm-broadcast-format`|app-player-crm-runtime-core.js|
|207 · player-crm|Выделить курсивом|`data-crm-broadcast-format`|app-player-crm-runtime-core.js|
|208 · player-crm|Вставить ссылку|`data-crm-broadcast-format`|app-player-crm-runtime-core.js|
|211 · player-crm|textarea|`#playerCrmBroadcastText`|app-player-crm-reports.js, app-player-crm-runtime-core.js|
|212 · player-crm|Открыть смайлы|`#playerCrmBroadcastEmojiToggle`|app-player-crm-runtime-core.js|
|217 · player-crm|input|`#playerCrmBroadcastButtonEnabled`|app-player-crm-runtime-core.js|
|223 · player-crm|input|`#playerCrmBroadcastButtonText`|app-player-crm-runtime-core.js|
|227 · player-crm|select|`#playerCrmBroadcastButtonTarget`|app-player-crm-runtime-core.js|
|231 · player-crm|input|`#playerCrmBroadcastButtonUrl`|app-player-crm-runtime-core.js|
|234 · player-crm|button|`#playerCrmBroadcastAddButton2`|app-player-crm-runtime-core.js|
|240 · player-crm|input|`#playerCrmBroadcastButtonText2`|app-player-crm-runtime-core.js|
|244 · player-crm|select|`#playerCrmBroadcastButtonTarget2`|app-player-crm-runtime-core.js|
|248 · player-crm|input|`#playerCrmBroadcastButtonUrl2`|app-player-crm-runtime-core.js|
|251 · player-crm|button|`#playerCrmBroadcastRemoveButton2`|app-player-crm-runtime-core.js|
|257 · player-crm|select|`#playerCrmBroadcastPushTarget`|app-player-crm-runtime-core.js|
|261 · player-crm|button|`#playerCrmBroadcastSendAllBtn`|app-player-crm-runtime-core.js|
|262 · player-crm|Тест|`#playerCrmBroadcastTestBtn`|app-player-crm-runtime-core.js|
|263 · player-crm|Посмотреть|`#playerCrmBroadcastPreviewBtn`|app-player-crm-runtime-core.js|
|276 · player-crm|Обновить|`data-crm-links-refresh`|app-player-crm-runtime-core.js|
|280 · player-crm|Свои|`data-crm-links-tab=own`|app-player-crm-runtime-core.js|
|281 · player-crm|Рассылки|`data-crm-links-tab=broadcasts`|app-player-crm-runtime-core.js|
|282 · player-crm|Создать ссылку|`data-crm-links-create-toggle`|app-player-crm-runtime-core.js|
|285 · player-crm|button|`data-crm-links-create-toggle`|app-player-crm-runtime-core.js|
|290 · player-crm|select|`#playerCrmLinkType`|app-player-crm-runtime-core.js|
|304 · player-crm|select|`#playerCrmLinkTarget`|app-player-crm-runtime-core.js|
|308 · player-crm|input|`#playerCrmLinkLabel`|app-player-crm-runtime-core.js|
|312 · player-crm|input|`#playerCrmLinkSource`|app-player-crm-runtime-core.js|
|315 · player-crm|input|`#playerCrmLinkCategory`|app-player-crm-runtime-core.js|
|317 · player-crm|Создать ссылку|`#playerCrmCreateLinkBtn`|app-player-crm-runtime-core.js|
|318 · player-crm|Очистить|`#playerCrmClearLinkFormBtn`|app-player-crm-runtime-core.js|
|324 · player-crm|select|`#playerCrmLinksCategory`|app-player-crm-runtime-core.js|
|325 · player-crm|select|`#playerCrmLinksGroup`|app-player-crm-runtime-core.js|
|326 · player-crm|select|`#playerCrmLinksSort`|app-player-crm-runtime-core.js|
|336 · player-crm|Скрытые|`#playerCrmHiddenLinks`|app-player-crm-runtime-core.js|
|337 · player-crm|Доступ к категории|`data-crm-category-access-open`|app-player-crm-runtime-core.js|
|344 · player-crm|input|`#playerCrmCategoryAccessName`|app-player-crm-runtime-core.js|
|345 · player-crm|button|`data-crm-category-access-create`|app-player-crm-runtime-core.js|
|368 · playerCrmManagerDialogModal|Закрыть|`data-crm-close-dialog-modal`|app-player-crm-runtime-core.js|
|382 · playerCrmRegistrationModal|Закрыть|`data-crm-close-registration-modal`|app-player-crm-runtime-core.js|
|396 · playerCrmPokerPlusModal|Закрыть|`data-crm-close-pokerplus-modal`|app-player-crm-runtime-core.js|
|410 · playerCrmGeneralMessagesModal|Закрыть|`data-crm-close-general-messages-modal`|app-player-crm-runtime-core.js|
|424 · playerCrmVisitsModal|Закрыть|`data-crm-close-visits-modal`|app-player-crm-runtime-core.js|
|438 · playerCrmPushModal|Закрыть|`data-crm-close-push-modal`|app-player-crm-runtime-core.js|
|452 · playerCrmDailyPokerModal|Закрыть|`data-crm-close-daily-poker-modal`|app-player-crm-runtime-core.js|
|458 · playerCrmRafflesModal|Закрыть|`data-crm-close-raffles-modal`|app-player-crm-runtime-core.js|
|460 · playerCrmRafflesModal|Закрыть|`data-crm-close-raffles-modal`|app-player-crm-runtime-core.js|
|473 · playerCrmBotModal|Закрыть|`data-crm-close-bot-modal`|app-player-crm-runtime-core.js|
|487 · playerCrmLinkDetailsModal|Закрыть|`data-crm-close-link-details-modal`|app-player-crm-runtime-core.js|
|501 · playerCrmPlayerModal|Закрыть|`data-crm-close-player-modal`|app-player-crm-runtime-core.js|

### [html-fragments/poker-tasks.html](html-fragments/poker-tasks.html) · 9

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|3 · poker-tasks|button|`data-view-target=learn-play-hub`|→ learn-play-hub|
|11 · poker-tasks|Начать задачи|`#pokerTasksStartBtn`|app-home-init.js, app-home-tasks.js|
|31 · poker-tasks|input|`#tasksCreateInput`|app-club-tasks.js|
|40 · poker-tasks|input|`#tasksImportantCheckbox`|app-club-tasks.js|
|43 · poker-tasks|Добавить|`.tasks-create-btn`|отправка формы|
|82 · poker-tasks|Назад|`#pokerStreakBackBtn`|app-home-tasks.js|
|110 · poker-tasks|Следующая|`#pokerStreakNextBtn`|app-home-tasks.js|
|114 · poker-tasks|button|`data-view-target=learn-play-hub`|→ learn-play-hub|
|117 · poker-tasks|Ещё задачи|`#pokerStreakPlayAgainBtn`|app-home-tasks.js|

### [html-fragments/profile.html](html-fragments/profile.html) · 90

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|9 · profile|В клубе|`#profileClubTabBtn data-profile-tab=club`|app-pwa-auth-language-ui.js, app-player-hall.js, app-profile.js, app-sng-champions.js|
|10 · profile|Друзья|`#profileFriendsTabBtn data-profile-tab=friends`|app-home-friend-news.js, app-profile-friends.js, app-player-hall.js, app-profile.js, app-sng-champions.js|
|11 · profile|Poker21|`#profilePoker21TabBtn data-profile-tab=poker21`|app-club-tour.js, app-pwa-auth-language-ui.js, app-welcome-bonus.js, app-player-hall.js, app-profile.js, app-sng-champions.js|
|21 · profile|input|`#profileChatDisplayNameInput`|app-club-welcome.js, app-profile-appearance.js, app-profile-hero.js, app-profile-user-info.js, app-profile.js, app-pwa-auth-language-ui.js, app-pwa-auth-session.js|
|33 · profile|Сохранить|`#profileSaveBtn`|app-profile-hero.js, app-profile.js, app-pwa-auth-language-ui.js|
|40 · profile|М|`data-profile-gender`|app-profile.js|
|41 · profile|Ж|`data-profile-gender`|app-profile.js|
|45 · profile|МТТ|`#profileSpecialtyMttBtn data-profile-specialty`|app-profile-user-info.js, app-profile.js|
|46 · profile|Кеш|`#profileSpecialtyCashBtn data-profile-specialty`|app-profile-user-info.js, app-profile.js|
|54 · profile|Дата рождения|`#profileBirthDateInput`|app-profile-user-info.js, app-profile.js|
|55 · profile|button|`#profileBirthDateSaveBtn`|app-profile-user-info.js, app-profile.js|
|59 · profile|input|`#profileCityInput`|app-profile-user-info.js, app-profile.js, app-shell-layout.js|
|60 · profile|Сохранить город|`#profileCitySaveBtn`|app-profile.js|
|86 · profile|Выбрать аватар|`#profilePublicAvatar`|app-profile-appearance.js, app-profile-avatar.js, app-profile.js|
|87 · profile|Выбрать аватар|`#profilePublicAvatarPlaceholder`|app-profile-avatar.js, app-profile.js|
|95 · profile|Обновить|`#profilePokerPlusRefreshBtn`|app-profile-pokerplus.js, app-profile.js|
|96 · profile|button|`#profileStatusPointsInfoBtn`|app-profile.js|
|100 · profile|button|`#profileRespectOpenVotersBtn`|app-profile.js|
|104 · profile|Настройки профиля|—|раскрыть / свернуть|
|106 · profile|RU|`#profileLangRuBtn`|app-pwa-auth-language-ui.js|
|107 · profile|EN|`#profileLangEnBtn`|app-pwa-auth-language-ui.js|
|109 · profile|Аккаунт и подписки|`data-account-settings`|app-profile.js|
|110 · profile|Уведомления (PWA)|`data-account-settings`|app-profile.js|
|111 · profile|button|`#clubTourReplay`|app-club-welcome.js|
|113 · profile|Войти в аккаунт|`#profileExitBtn`|app-profile-user-info.js, app-pwa-auth-language-ui.js, app-view-router.js|
|115 · profile|button|`#profilePassportOpen`|app-profile.js|
|120 · profile|О себе|`data-profile-appearance-open`|app-profile-appearance.js, app-profile.js|
|124 · profile|Обновить|`#profileStatusRefreshBtn`|app-profile-pokerplus.js, app-profile.js|
|144 · profile|Смотреть все ›|`#profileFriendsBtn`|app-chat-dialogs.js, app-home-deeplinks.js, app-home-friend-news.js, app-lazy-loader.js, app-profile-friends.js, app-pwa-auth-language-ui.js|
|150 · profile|input|`#profileFriendsSearchInput`|app-profile-friends.js, app-shell-layout.js|
|161 · profile|Найти|`#profileFriendsSearchBtn`|отправка формы app-profile-friends.js|
|178 · profile|Найти друга (…) ›|`data-hall-fish-open`|app-click-sound.js, app-hall-fame.js, app-home-widgets-bootstrap.js, app-profile-friends.js|
|181 · profile|Предыдущие игроки|`#profileFindFriendPrev`|app-profile-friends.js|
|189 · profile|Следующие игроки|`#profileFindFriendNext`|app-profile-friends.js|
|202 · profile|Открыть|`#profileOpenPublicCardBtn`|app-profile.js|
|206 · profile|Выбрать аватар|`#profileAvatar`||
|207 · profile|input|`#profileAvatarInput`|app-chat-keyboard-dock-viewport-events.js, app-profile-avatar.js, app-shell-layout.js|
|219 · profile|Статус|`#profileStatusInput`|app-profile.js|
|222 · profile|Прогресс статуса|`.profile-status__fish`||
|234 · clubAccountSettings|Закрыть|—|отправка формы|
|262 · clubAccountSettings|Да|`data-profile-telegram-visible`|app-profile-user-info.js|
|263 · clubAccountSettings|Нет|`data-profile-telegram-visible`|app-profile-user-info.js|
|269 · clubAccountSettings|Отключить звук|`#profileClickSoundToggle data-click-sound`|app-profile-user-info.js, app-click-sound.js|
|273 · clubAccountSettings|a|`#profileBotSubscriptionItem`|ссылка app-profile-user-info.js|
|285 · clubAccountSettings|a|`#profileChannelSubscriptionItem`|ссылка app-profile-user-info.js|
|298 · clubAccountSettings|button|`#clubMessagesOff`|app-club-welcome.js|
|301 · clubAccountSettings|Email для входа|`#profileEmailAuthInput`|app-profile-email-auth.js, app-pwa-auth-language-ui.js|
|310 · clubAccountSettings|Получить код|`#profileEmailAuthSendBtn`|app-profile-email-auth.js, app-pwa-auth-language-ui.js|
|311 · clubAccountSettings|Код подтверждения email|`#profileEmailAuthCodeInput`|app-profile-email-auth.js, app-pwa-auth-language-ui.js|
|321 · clubAccountSettings|Привязать|`#profileEmailAuthVerifyBtn`|app-profile-email-auth.js, app-pwa-auth-language-ui.js|
|331 · clubAccountSettings|Привязать Telegram|`#profileTelegramLinkBtn`|app-profile-email-auth.js, app-pwa-auth-language-ui.js, app-raffles.js|
|339 · clubAccountSettings|a|`#profileReviewInviteBtn`|ссылка app-profile.js|
|344 · clubAccountSettings|input|`#profileChatPushToggle`|app-profile.js, app-push.js|
|349 · clubAccountSettings|Техническая информация|—|раскрыть / свернуть|
|358 · profile|Статистика|`#profilePokerPlusStatsViewTab data-profile-poker21-tab=stats`|app-profile.js|
|364 · profile|Назад|`data-key-back`|app-profile-pokerplus.js|
|369 · profile|Как вступить →|`data-key-join`|app-profile-pokerplus.js|
|371 · profile|button|`.key-zoom`||
|383 · profile|Закрыть|—||
|390 · profile|Ключ из Poker21|`#profilePokerPlusCiphertextInput`|app-profile-pokerplus.js, app-pwa-auth-language-ui.js, app-pwa-auth-runtime.js|
|402 · profile|Вставить|`data-key-paste`|app-profile-pokerplus.js|
|406 · profile|Привязать аккаунт|`#profilePokerPlusBindBtn`|app-profile-pokerplus.js, app-pwa-auth-language-ui.js|
|428 · profile|Показать|`#profilePokerPlusBalanceToggle`|app-profile-pokerplus.js|
|466 · profile|Кеш|`data-profile-pokerplus-stats-tab=cash`|app-profile-pokerplus.js|
|467 · profile|МТТ|`data-profile-pokerplus-stats-tab=mtt`|app-profile-pokerplus.js|
|468 · profile|СНГ|`data-profile-pokerplus-stats-tab=sng`|app-profile-pokerplus.js|
|471 · profile|Неделя|`data-profile-pokerplus-stats-period`|app-profile-pokerplus.js|
|472 · profile|Сегодня|`data-profile-pokerplus-stats-period`|app-profile-pokerplus.js|
|473 · profile|Всего|`data-profile-pokerplus-stats-period`|app-profile-pokerplus.js|
|474 · profile|Период|`data-profile-pokerplus-stats-period`|app-profile-pokerplus.js|
|477 · profile|input|`#profilePokerPlusStatsDateFrom`|app-profile-pokerplus.js|
|478 · profile|input|`#profilePokerPlusStatsDateTo`|app-profile-pokerplus.js|
|481 · profile|Предыдущий месяц|`#profilePokerPlusStatsCalendarPrev`|app-profile-pokerplus.js|
|483 · profile|Следующий месяц|`#profilePokerPlusStatsCalendarNext`|app-profile-pokerplus.js|
|490 · profile|Сбросить период|`#profilePokerPlusStatsDateResetBtn`|app-profile-pokerplus.js|
|503 · profile|Да|`data-profile-pokerplus-stats-kind=cash data-profile-pokerplus-stats-visible`|app-profile-pokerplus.js|
|503 · profile|Нет|`data-profile-pokerplus-stats-kind=cash data-profile-pokerplus-stats-visible`|app-profile-pokerplus.js|
|510 · profile|Отвязать|`#profilePokerPlusUnbindBtn`|app-profile-pokerplus.js, app-pwa-auth-language-ui.js|
|556 · profile|Эквилятор|`data-view-target=equilator`|→ equilator|
|560 · profile|a|`data-view-target=learn-play-hub`|→ learn-play-hub|
|564 · profile|Стримы|`data-view-target=streams`|→ streams|
|568 · profile|a|`data-view-target=bonus-game`|→ bonus-game|
|574 · profile|a|`data-view-target=plasterer-game`|→ plasterer-game|
|580 · profile|Партнёрство|`#partnershipOpenBtn`|app-home-tasks.js, app-html-fragments.js, app-lazy-loader.js|
|586 · profile|button|`data-player-stickers-open`|app-tournament-day.js|
|589 · profile|button|`#vpnProxyOpenBtn`|app-home-vpn-proxy-modal.js, app-html-fragments.js|
|596 · profile|Админу|—|раскрыть / свернуть|
|598 · profile|a|`.cooler-flight-entry`|ссылка|
|604 · profile|a|`.cooler-flight-entry`|ссылка|
|607 · profile|a|`data-view-target=monkey-race`|→ monkey-race|

### [html-fragments/raffles.html](html-fragments/raffles.html) · 59

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|8 · raffles|На главную|`data-view-target=home`|→ home|
|9 · raffles|button|`#rafflesHelpBtn`|app-raffles.js|
|18 · raffles|Позвать друга|`#rafflesInviteFriendBtn`|app-raffles-share.js|
|22 · raffles|Ссылка и подписка|`.draw-tool`|раскрыть / свернуть|
|26 · raffles|Скопировать ссылку|`#rafflesCopyLinkBtn`|app-raffles-share.js|
|27 · raffles|Подписаться|`#rafflesSubscribeBtn`|app-raffles-subscribe.js, app-raffles.js|
|39 · raffles|input|`#raffleTypeTickets`|app-raffles-admin-create.js|
|43 · raffles|input|`#raffleTypePrizes`|app-raffles-admin-create.js|
|47 · raffles|input|`#raffleTypeOther`|app-raffles-admin-create.js|
|56 · raffles|input|`#raffleTicketGroupCount`|app-raffles-admin-create.js|
|61 · raffles|Выберите турнир|`#raffleTicketTournamentSelect`|app-raffles-admin-create.js|
|102 · raffles|input|`#raffleTicketCustomName`|app-raffles-admin-create.js|
|106 · raffles|input|`#raffleTicketCustomPrice`|app-raffles-admin-create.js|
|113 · raffles|input|`#raffleTicketWinnersCount`|app-raffles-admin-create.js|
|117 · raffles|select|`#raffleTicketSingleAccess`|app-raffles-admin-create.js|
|126 · raffles|input|`#raffleEndDate`|app-raffles-admin-create.js|
|137 · raffles|input|`#rafflePhysicalGroupCount`|app-raffles-admin-create.js|
|142 · raffles|input|`#raffleEndDatePrizes`|app-raffles-admin-create.js|
|150 · raffles|input|`#raffleTitle`|app-player-crm-runtime-core.js, app-raffles-admin-create.js|
|153 · raffles|input|`#rafflePrivateCashPrize`|app-raffles-admin-create.js|
|158 · raffles|input|`#raffleGroupCount`|app-raffles-admin-create.js|
|163 · raffles|input|`#raffleEndDateOther`|app-raffles-admin-create.js|
|170 · raffles|select|`#raffleAccessLevel`|app-raffles-active-view.js, app-raffles-admin-create.js, app-raffles.js|
|175 · raffles|input|`#raffleDailyEnabled`|app-raffles-admin-create.js|
|180 · raffles|input|`#raffleDailyStartTime`|app-raffles-admin-create.js|
|184 · raffles|Создать|`#raffleCreateBtn`|app-raffles-admin-create.js|
|192 · rafflesHelpModal|Закрыть|`#rafflesHelpModalClose`|app-raffles.js|
|209 · raffles|Активные · 0|`#rafflesTabActive data-raffle-tab=active`|app-raffles.js|
|210 · raffles|Завершённые|`#rafflesTabCompleted data-raffle-tab=completed`|app-raffles.js|
|211 · raffles|+ Создать|`#rafflesTabCreate data-raffle-tab=create`|app-raffles.js|
|216 · raffles|Уведомления о турнирах|`#rafflesTournamentPushBtn`|app-raffles-subscribe.js|
|240 · raffles|Участвовать|`#raffleJoinToggleBtn data-raffle-action=join`|app-raffles-active-view.js, app-raffles-public.js, app-raffles.js|
|247 · raffles|input|`#raffleAdminTicketP21Id`|app-raffles.js|
|251 · raffles|input|`#raffleAdminTicketName`|app-raffles.js|
|255 · raffles|input|`#raffleAdminTicketTelegram`|app-raffles.js|
|259 · raffles|input|`#raffleAdminTicketCount`|app-raffles.js|
|262 · raffles|Выдать билеты|`.raffle-admin-ticket-form__submit`|отправка формы|
|265 · raffles|i Инфо|`#raffleInfoToggleBtn`|app-raffles-active-view.js, app-raffles.js|
|278 · raffles|a|`data-raffle-telegram-link`|ссылка app-raffles-public.js|
|281 · raffles|a|`data-raffle-telegram-link`|ссылка app-raffles-public.js|
|289 · raffles|Войти в аккаунт|`#raffleGuestLoginBtn data-poker-login-action`|app-raffles.js, app-chat-contacts-loader.js, app-daily-poker.js, app-home-gazette-tasks.js, app-pwa-auth-runtime.js, app-video-lessons.js|
|302 · raffles|Завершить розыгрыш|`#raffleCompleteBtn`|app-raffles-active-view.js, app-raffles.js|
|303 · raffles|Отменить розыгрыш|`#raffleCancelBtn`|app-raffles-active-view.js, app-raffles.js|
|304 · raffles|button|`#raffleUpdateEndBtn`|app-raffles-active-view.js, app-raffles.js|
|305 · raffles|button|`#raffleAddPrizesToggleBtn`|app-raffles.js|
|309 · raffles|input|`#rafflePrizeActionAdd`|app-raffles.js|
|310 · raffles|input|`#rafflePrizeActionReplace`|app-raffles.js|
|314 · raffles|input|`#raffleAddPrizeModeExisting`|app-raffles.js|
|318 · raffles|input|`#raffleAddPrizeModeNew`|app-raffles.js|
|324 · raffles|Группа призов|`#raffleAddPrizeGroupSelect`|app-raffles.js|
|329 · raffles|input|`#raffleAddPrizeCount`|app-raffles.js|
|333 · raffles|input|`#raffleAddPrizeText`|app-raffles.js|
|337 · raffles|select|`#raffleAddPrizeAccess`|app-raffles.js|
|343 · raffles|Добавить|`#raffleAddPrizesSubmit`|отправка формы app-raffles.js|
|348 · raffles|button|`#rafflesNotifySubsBtn`|app-raffles-broadcast.js, app-raffles.js|
|355 · raffles|button|`#rafflesLastBroadcastReportBtn`|app-raffles-broadcast.js, app-raffles.js|
|362 · raffles|button|`#rafflesRetryFailedBroadcastBtn`|app-raffles-broadcast.js, app-raffles.js|
|369 · raffles|Удалить отписавшихся / заблокировавших бота|`#rafflesPurgeBlockedSubsBtn`|app-raffles-broadcast.js, app-raffles.js|
|383 · raffleActiveInfoModal|Закрыть|`#raffleActiveInfoModalClose`|app-raffles.js|

### [html-fragments/schedule.html](html-fragments/schedule.html) · 1

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|2 · schedule|На главную|`data-view-target=home`|→ home|

### [html-fragments/streams.html](html-fragments/streams.html) · 18

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|2 · streams|На главную|`data-view-target=home`|→ home|
|6 · streams|Запустить|`#streamsBroadcastTab data-streams-tab-target`|app-streams.js|
|7 · streams|Смотреть|`#streamsWatchTab data-streams-tab-target`|app-streams.js|
|13 · streams|Код комнаты|`#streamsRoomInput`|app-streams.js|
|14 · streams|Обновить эфир|`#streamsWatchBtn`|app-streams.js|
|18 · streams|Отключиться|`#streamsStopWatchBtn`|app-streams.js|
|19 · streams|button|`#streamsRemoteFullscreenBtn`|app-streams.js|
|31 · streams|Без задержки LiveKit, почти realtime|`data-streams-broadcast-mode=instant`|app-streams.js|
|35 · streams|С задержкой 2 минуты в плеере|`data-streams-broadcast-mode=delayed`|app-streams.js|
|42 · streams|input|`#streamsBroadcastRoomInput`|app-streams.js|
|44 · streams|Запустить трансляцию|`#streamsStartBtn`|app-streams.js|
|50 · streams|input|`#streamsBrowserLinkInput`|app-streams.js|
|51 · streams|Открыть в браузере|`#streamsOpenBrowserBtn`|app-streams.js|
|52 · streams|Копировать|`#streamsCopyBrowserLinkBtn`|app-streams.js|
|59 · streams|input|`#streamsShareLink`|app-streams.js|
|60 · streams|Копировать|`#streamsCopyLinkBtn`|app-streams.js|
|62 · streams|Остановить|`#streamsStopBtn`|app-streams.js|
|64 · streams|button|`#streamsPreviewFullscreenBtn`|app-streams.js|

### [html-fragments/transfers.html](html-fragments/transfers.html) · 24

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|5 · transfers|На главную|`data-view-target=home`|→ home|
|11 · transfers|Подписаться|`#transfersSubscribeBtn`|app-transfers.js|
|12 · transfers|button|`data-transfers-share-section`|app-transfers.js|
|30 · transfers|input|`#transfersAmountInput`|app-transfers.js|
|34 · transfers|input|`#transfersCommentInput`|app-transfers.js|
|35 · transfers|Добавить смайл|`#transfersCommentEmojiToggle`|app-transfers.js|
|37 · transfers|👍|`data-transfers-comment-emoji`|app-transfers.js|
|38 · transfers|🤝|`data-transfers-comment-emoji`|app-transfers.js|
|39 · transfers|😊|`data-transfers-comment-emoji`|app-transfers.js|
|40 · transfers|🔥|`data-transfers-comment-emoji`|app-transfers.js|
|41 · transfers|💰|`data-transfers-comment-emoji`|app-transfers.js|
|42 · transfers|✅|`data-transfers-comment-emoji`|app-transfers.js|
|43 · transfers|🙏|`data-transfers-comment-emoji`|app-transfers.js|
|44 · transfers|🎉|`data-transfers-comment-emoji`|app-transfers.js|
|53 · transfers|input|`#transfersBankInput`|app-transfers.js|
|57 · transfers|input|`#transfersRecipientInput`|app-transfers.js|
|62 · transfers|input|`#transfersPhoneInput`|app-transfers.js|
|67 · transfers|input|`#transfersCardInput`|app-transfers.js|
|72 · transfers|select|`#transfersExpiryInput`|app-transfers.js|
|80 · transfers|Разместить заявку|`#transfersCreateSubmit`|отправка формы app-transfers.js|
|86 · transfers|Активные|`data-transfers-filter=active`|app-transfers.js|
|92 · transfers|Мои|`data-transfers-filter=mine`|app-transfers.js|
|98 · transfers|Закрытые|`data-transfers-filter=completed`|app-transfers.js|
|104 · transfers|Разместить|`data-transfers-filter=create`|app-transfers.js|

### [html-fragments/video-lessons.html](html-fragments/video-lessons.html) · 76

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|4 · video-lessons|Назад|`data-view-target=learn-play-hub`|→ learn-play-hub|
|7 · video-lessons|button|`#videoLessonsInviteFriendBtn`|app-video-lessons-modals.js|
|8 · video-lessons|button|`#videoLessonsCopyLinkBtn`|app-video-lessons-modals.js|
|31 · video-lessons|Подробнее о тренере|`#videoLessonsCoachHintBtn`|app-video-lessons-modals.js|
|41 · video-lessons|button|`#videoLessonsReviewsOpenBtn`|app-video-lessons-modals.js, app-view-router.js|
|72 · video-lessons|button|`data-video-coach-profile`|app-video-lessons.js|
|83 · video-lessons|1 Префлоп-диапазоны ▼|`data-video-url data-lesson-num`|app-video-lessons.js|
|96 · video-lessons|Приложение к обучению (PDF)|`.video-lessons__attachment`|ссылка|
|107 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|108 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|119 · video-lessons|Купить все 17 уроков — 3 000 ₽|`.learn-play-hub__training-btn`|ссылка|
|122 · video-lessons|2 Префлоп-выставления ▼|`data-video-url data-lesson-num`|app-video-lessons.js|
|144 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|145 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|150 · video-lessons|3 Практика префлопа ▼|`data-video-url data-lesson-num`|app-video-lessons.js|
|172 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|173 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|178 · video-lessons|button|`data-video-url data-lesson-num`|app-video-lessons.js|
|200 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|201 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|206 · video-lessons|5 Математика покера ▼|`data-video-url data-lesson-num`|app-video-lessons.js|
|228 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|229 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|234 · video-lessons|button|`data-video-url data-lesson-num`|app-video-lessons.js|
|256 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|257 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|262 · video-lessons|7 Практика флопа ▼|`data-video-url data-lesson-num`|app-video-lessons.js|
|284 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|285 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|290 · video-lessons|button|`data-video-url data-lesson-num`|app-video-lessons.js|
|312 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|313 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|318 · video-lessons|9 Практика тёрна ▼|`data-video-url data-lesson-num`|app-video-lessons.js|
|340 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|341 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|346 · video-lessons|button|`data-video-url data-lesson-num`|app-video-lessons.js|
|368 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|369 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|374 · video-lessons|button|`data-video-url data-lesson-num`|app-video-lessons.js|
|396 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|397 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|402 · video-lessons|12 Практика: ривер и ранние/средние ▼|`data-video-url data-lesson-num`|app-video-lessons.js|
|424 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|425 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|430 · video-lessons|button|`data-video-url data-lesson-num`|app-video-lessons.js|
|452 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|453 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|458 · video-lessons|button|`data-video-url data-lesson-num`|app-video-lessons.js|
|480 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|481 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|486 · video-lessons|button|`data-video-url data-lesson-num`|app-video-lessons.js|
|508 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|509 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|517 · video-lessons|Б1 Бонус: практика №1 ▼|`data-video-url data-lesson-num`|app-video-lessons.js|
|535 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|536 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|541 · video-lessons|Б2 Бонус: практика №2 ▼|`data-video-url data-lesson-num`|app-video-lessons.js|
|559 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|560 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|565 · video-lessons|Б3 Бонус: практика №3 ▼|`data-video-url data-lesson-num`|app-video-lessons.js|
|583 · video-lessons|a|`.video-lessons__open-external`|ссылка|
|584 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|592 · video-lessons|summary|`.video-lessons__mtt-summary`|раскрыть / свернуть|
|637 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|648 · video-lessons|a|`.learn-play-hub__training-btn`|ссылка|
|667 · videoLessonsCoachModal|Закрыть|`data-video-lessons-coach-close`|app-video-lessons-modals.js|
|679 · videoLessonsCoachModal|button|`#vlCoachTabAnzhelika data-vl-coach-student`|app-video-lessons-modals.js|
|690 · videoLessonsCoachModal|button|`#vlCoachTabArtem data-vl-coach-student`|app-video-lessons-modals.js|
|701 · videoLessonsCoachModal|button|`#… data-vl-coach-student`|app-video-lessons-modals.js|
|712 · videoLessonsCoachModal|button|`#vlCoachTabMikhail data-vl-coach-student`|app-video-lessons-modals.js|
|723 · videoLessonsCoachModal|Остальные отзывы|`#vlCoachTabMoreReviews data-vl-coach-student`|app-video-lessons-modals.js|
|943 · videoLessonsReviewsModal|Закрыть|`data-video-lessons-reviews-close`|app-video-lessons-modals.js|
|952 · videoLessonsReviewsModal|button|`#videoLessonsReviewsInviteBtn`|app-video-lessons-modals.js|
|955 · videoLessonsReviewsModal|button|`#videoLessonsReviewsCopyLinkBtn`|app-video-lessons-modals.js|
|962 · videoLessonsReviewsModal|textarea|`#videoLessonsReviewText`|app-video-lessons-modals.js|
|972 · videoLessonsReviewsModal|Написать отзыв|`#videoLessonsReviewSubmitBtn`|отправка формы app-video-lessons-modals.js|

### [html-fragments/winter-rating.html](html-fragments/winter-rating.html) · 23

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|3 · winter-rating|На главную|`data-view-target=home`|→ home|
|20 · winter-rating|Лига 1|`data-spring-main-league`||
|21 · winter-rating|Лига 2|`data-spring-main-league`||
|22 · winter-rating|Условияи призы|`#springRatingConditionsBtn`|app-rating-view-adapter.js|
|25 · winter-rating|button|`#springRatingAchievementsBtn`|app-rating-view-adapter.js|
|26 · winter-rating|Призы рейтинга|`#springRatingPrizesBtn`|app-rating-view-adapter.js|
|27 · winter-rating|button|`#summerRatingSectionCopyBtn data-spring-league data-rating-share-mode=copy`|app-rating-view-adapter.js, app-home-gazette-tasks.js, app-rating-spring-runtime.js|
|79 · winter-rating|Ещё|`data-league`|app-rating-view-adapter.js, app-rating-view.js|
|82 · winter-rating|input|`#winterRatingLeague1SearchInput`||
|85 · winter-rating|button|`#ratingSubscribeBtn data-spring-league`|app-home-gazette-tasks.js, app-rating-view-adapter.js|
|93 · winter-rating|button|`data-spring-league data-rating-share-mode=share`|app-home-gazette-tasks.js, app-rating-view-adapter.js, app-rating-spring-runtime.js|
|100 · winter-rating|button|`data-spring-league data-rating-share-mode=copy`|app-home-gazette-tasks.js, app-rating-view-adapter.js, app-rating-spring-runtime.js|
|135 · winter-rating|Ещё|`data-league`|app-rating-view-adapter.js, app-rating-view.js|
|138 · winter-rating|input|`#winterRatingLeague2SearchInput`||
|141 · winter-rating|button|`#ratingSubscribeBtnLeague2 data-spring-league`|app-home-gazette-tasks.js, app-rating-view-adapter.js|
|149 · winter-rating|button|`data-spring-league data-rating-share-mode=share`|app-home-gazette-tasks.js, app-rating-view-adapter.js, app-rating-spring-runtime.js|
|156 · winter-rating|button|`data-spring-league data-rating-share-mode=copy`|app-home-gazette-tasks.js, app-rating-view-adapter.js, app-rating-spring-runtime.js|
|167 · winter-rating|Ещё|`#winterRatingShowAllBtn`|app-rating-view-adapter.js|
|170 · winter-rating|input|`#winterRatingSearchInput`|app-rating-view-adapter.js|
|182 · winter-rating|summary|`.spring-rating-view-totals__month-summary`|раскрыть / свернуть|
|191 · winter-rating|summary|`.spring-rating-view-totals__month-summary`|раскрыть / свернуть|
|228 · winter-rating|button|`#winterRatingNotifyBtn`|app-rating-week-tops.js|
|229 · winter-rating|button|`#winterRatingNotifySubsBtn`|app-rating-week-tops.js|

### [index.html](index.html) · 144

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|729 · —|Повторить|`#appBootOverlayRetryBtn`|app-pwa-auth-runtime.js|
|858 · —|RU|`#pwaAuthLangRuBtn`|app-pwa-auth-language-ui.js|
|859 · —|EN|`#pwaAuthLangEnBtn`|app-pwa-auth-language-ui.js|
|882 · —|Повторить проверку|`#authBannerRetry`|app-pwa-auth-runtime.js|
|883 · —|Открыть в Telegram|`#authBannerLink`|ссылка app-pwa-auth-runtime.js|
|888 · —|О клубе «Два туза»|`#headerClubWelcomeBtn`|app-home-club-info-modals.js, app-html-fragments.js, app-shell-layout.js|
|914 · —|Открыть нарды|`#headerNardsShortcut`|app-home-init.js|
|925 · —|Открыть ЦРМ|`#headerCrmBtn data-crm-open=player-crm`|app-pwa-auth-runtime.js, app-visitors-admin.js, app-admin-menu-password.js, app-player-crm-runtime-core.js, app-view-router.js|
|938 · —|button|`#headerDepositsShortcutBtn`|app-admin-deposits.js, app-admin-menu-password.js, app-html-fragments.js, app-lazy-loader.js, app-visitors-admin.js|
|942 · —|button|`#headerBalancesShortcutBtn`|app-admin-menu-password.js, app-visitors-admin.js|
|949 · —|Открыть рейкбек|`#headerReportsShortcutBtn`|app-admin-menu-password.js, app-visitors-admin.js|
|956 · —|button|`#headerRafflesShortcutBtn`|app-visitors-admin.js|
|966 · —|Войти в аккаунт|`#headerGreeting`|app-my-summary.js, app-pwa-auth-runtime.js, app-view-router.js|
|977 · —|Открыть меню|`#headerMoreMenuBtn`|app-home-init.js, app-home-planner-runtime.js, app-pwa-auth-runtime.js, app-referrals-menu.js, app-view-router.js|
|987 · —|Бонусные балансы|`#adminBonusBalancesHeaderBtn data-view-target=admin-bonuses data-header-menu-close`|→ admin-bonuses|
|994 · —|Отчёты|`#adminReportBtn data-header-menu-close`|app-admin-menu-password.js, app-admin-reports.js, app-html-fragments.js, app-lazy-loader.js, app-pwa-auth-runtime.js, app-visitors-admin.js, app-home-init.js|
|1001 · —|button|`data-vpn-proxy-open data-header-menu-close`|app-home-vpn-proxy-modal.js, app-home-init.js|
|1007 · —|a|`data-header-menu-close`|ссылка app-home-init.js|
|1023 · —|button|`#headerInviteFriendBtn data-header-menu-close`|app-home-init.js, app-pwa-auth-runtime.js|
|1030 · —|button|`#headerCopyHomeLinkBtn`|app-home-init.js, app-pwa-auth-runtime.js|
|1037 · —|button|`#siteHomeInstructionBtn data-header-menu-close`|app-html-fragments.js, app-pwa-auth-language-ui.js, app-pwa-auth-runtime.js, app-home-init.js|
|1044 · —|Привязать Poker21|`#siteHomePoker21BindBtn data-header-menu-close`|app-pwa-auth-runtime.js, app-home-init.js|
|1051 · —|button|`#clubGuestbookOpenBtn data-header-menu-close`|app-home-club-info-modals.js, app-html-fragments.js, app-pwa-auth-runtime.js, app-home-init.js|
|1058 · —|Войти в аккаунт|`#siteHomeAuthBtn data-header-menu-close`|app-pwa-auth-language-ui.js, app-pwa-auth-runtime.js, app-home-init.js|
|1111 · home|Раздача дня|`data-view-target=daily-poker`|→ daily-poker|
|1112 · home|Правила и призы|`data-home-daily-rules`|app-daily-poker.js, app-home-daily-poker.js|
|1120 · home|Раздать|`.daily-poker__play-btn`||
|1125 · home|Тусовка клуба. Вступить в чат|`data-confirm-telegram-chat`|ссылка app-home-deeplinks.js|
|1138 · home|Розыгрыши. Билеты и кеш|`data-view-target=raffles`|→ raffles|
|1146 · home|button|`data-hall-fish-open`|app-click-sound.js, app-hall-fame.js, app-home-widgets-bootstrap.js, app-profile-friends.js|
|1152 · home|button|`#homeWelcomeBonus`|app-club-tour.js, app-profile-pokerplus.js, app-welcome-bonus.js|
|1159 · home|a|`data-view-target=download data-download-panel`|→ download|
|1165 · home|button|`#homeNardsTournaments`|app-home-init.js|
|1172 · home|button|`data-last-longer-strip`|app-lazy-loader.js, app-tournament-bet.js|
|1180 · bonusJoin|Закрыть|`data-join data-choice`|app-welcome-bonus.js, app-garage-workshop.js, app-hero-builder.js|
|1183 · bonusJoin|Вступить через Telegram|`data-join`|app-welcome-bonus.js|
|1184 · bonusJoin|button|`data-join data-choice`|app-welcome-bonus.js, app-garage-workshop.js, app-hero-builder.js|
|1185 · bonusJoin|Позже|`data-join data-choice`|app-welcome-bonus.js, app-garage-workshop.js, app-hero-builder.js|
|1191 · welcomePokerChoice|Закрыть|`data-choice`|app-garage-workshop.js, app-hero-builder.js, app-welcome-bonus.js|
|1202 · welcomePokerChoice|Да, хочу привязать|`data-choice`|app-garage-workshop.js, app-hero-builder.js, app-welcome-bonus.js|
|1203 · welcomePokerChoice|Нет, хочу создать|`data-choice`|app-garage-workshop.js, app-hero-builder.js, app-welcome-bonus.js|
|1204 · welcomePokerChoice|Позже|`data-choice`|app-garage-workshop.js, app-hero-builder.js, app-welcome-bonus.js|
|1208 · homeWelcomeBonusDialog|Закрыть|—||
|1218 · homeWelcomeBonusDialog|Вступить в клуб|`data-welcome-register`|app-welcome-bonus.js|
|1221 · homeWelcomeBonusDialog|Условия бонуса|—|раскрыть / свернуть|
|1230 · home|button|`data-table-alerts-open=game`|app-lazy-loader.js, app-table-alert-settings.js|
|1234 · home|button|`data-table-alerts-open=player`|app-lazy-loader.js, app-table-alert-settings.js|
|1242 · home|button|`data-jackpot-monkey`|app-home-jackpot-guide.js|
|1263 · home|Суммы выплат ↗|`data-jackpot-guide-open`|app-home-jackpot-guide.js|
|1269 · home|button|`#privateCashSignupOpen`|app-click-sound.js, app-home-widgets-bootstrap.js, app-private-cash.js|
|1278 · home|a|`data-view-target=hall-of-fame`|→ hall-of-fame|
|1291 · home|a|`data-view-target=hall-of-fame`|→ hall-of-fame|
|1307 · home|Смотреть все ›|`data-view-target=download`|→ download|
|1321 · playerStickersModal|button|`data-player-stickers-close`|app-tournament-day.js|
|1323 · playerStickersModal|Закрыть|`data-player-stickers-close`|app-tournament-day.js|
|1340 · playerStickersModal|Добавить стикеры|`.player-stickers-modal__cta`|ссылка|
|1344 · homeTournamentNotifyModal|button|`data-home-tournament-notify-close`|app-tournament-day.js|
|1348 · homeTournamentNotifyModal|Закрыть|`data-home-tournament-notify-close`|app-tournament-day.js|
|1352 · homeTournamentNotifyModal|Сохранить|`#homeTournamentNotifySaveBtn`|app-tournament-day.js|
|1353 · homeTournamentNotifyModal|Отмена|`data-home-tournament-notify-close`|app-tournament-day.js|
|1361 · home|О клубе «Два туза»: добро пожаловать|`#homeWelcomeTitleBtn`|app-home-club-info-modals.js, app-html-fragments.js|
|1373 · home|button|`#gazetteOpenBtn`|app-home-gazette-tasks.js, app-html-fragments.js|
|1388 · home|Дашборд игроков|`#adminCrmBtn data-crm-open=player-crm`|app-admin-menu-password.js, app-player-crm-runtime-core.js, app-view-router.js, app-visitors-admin.js|
|1401 · home|a|`data-view-target=hall-of-fame`|→ hall-of-fame|
|1420 · home|a|`data-view-target=spring-rating`|→ spring-rating|
|1445 · home|Keyboard Lab|`#keyboardLabOpenBtn data-view-target=keyboard-lab`|→ keyboard-lab|
|1456 · spring-rating|На главную|`data-view-target=home`|→ home|
|1457 · spring-rating|Прокрутить рейтинг|`#springRatingViewScrollBtn`|app-rating-spring-runtime.js, app-rating-spring-season.js, app-rating.js|
|1461 · summer-rating|На главную|`data-view-target=home`|→ home|
|1462 · summer-rating|Прокрутить рейтинг|`#summerRatingViewScrollBtn`|app-rating-summer-season.js|
|1473 · keyboard-lab|На главную|`data-view-target=home`|→ home|
|1487 · keyboard-lab|textarea|`#keyboardLabTextarea`|app-webview-keyboard.js|
|1488 · keyboard-lab|↑|`#keyboardLabSendBtn`|app-webview-keyboard.js|
|1498 · daily-poker|Вернуться к игре|`data-view-target=home`|→ home|
|1517 · daily-poker|Раздать|`#dailyPokerPlayBtn data-click-sound`|app-club-tour.js, app-daily-poker.js, app-click-sound.js|
|1518 · daily-poker|Раздать|`#dailyPokerExtraBtn data-click-sound`|app-club-tour.js, app-daily-poker.js, app-click-sound.js|
|1519 · daily-poker|button|`data-daily-poker-spins-info`|app-daily-poker.js|
|1545 · daily-poker|button|`#dailyPokerNotifyBtn`|app-click-sound.js, app-daily-poker.js|
|1553 · daily-poker|Позвать друга|`#dailyPokerInviteBtn`|app-daily-poker.js|
|1564 · daily-poker|button|`#dailyPokerCopyLinkBtn`|app-daily-poker.js|
|1577 · daily-poker|a|—|ссылка|
|1617 · learn-play-hub|На главную|`data-view-target=home`|→ home|
|1621 · learn-play-hub|a|`data-view-target=video-lessons`|→ video-lessons|
|1630 · learn-play-hub|button|`#learnPlayHubInviteFriendBtn`|app-video-lessons-modals.js|
|1631 · learn-play-hub|button|`#learnPlayHubCopyLinkBtn`|app-video-lessons-modals.js|
|1639 · club-reviews|Вернуться назад|`data-review-back`|app-club-reviews.js|
|1640 · my-summary|← Главная|`data-view-target=home`|→ home|
|1640 · my-summary|Обновить|`data-summary-refresh`|app-my-summary.js|
|1640 · my-summary|Играть|`data-summary-tab=play`|app-my-summary.js|
|1640 · my-summary|Прогресс|`data-summary-tab=progress`|app-my-summary.js|
|1640 · my-summary|Расписание|`data-summary-tab=schedule`|app-my-summary.js|
|1646 · streams|На главную|`data-view-target=home`|→ home|
|1650 · streams|Запустить|`#streamsBroadcastTab data-streams-tab-target`|app-streams.js|
|1651 · streams|Смотреть|`#streamsWatchTab data-streams-tab-target`|app-streams.js|
|1657 · streams|Код комнаты|`#streamsRoomInput`|app-streams.js|
|1658 · streams|Обновить эфир|`#streamsWatchBtn`|app-streams.js|
|1662 · streams|Отключиться|`#streamsStopWatchBtn`|app-streams.js|
|1663 · streams|button|`#streamsRemoteFullscreenBtn`|app-streams.js|
|1675 · streams|Без задержки LiveKit, почти realtime|`data-streams-broadcast-mode=instant`|app-streams.js|
|1679 · streams|С задержкой 2 минуты в плеере|`data-streams-broadcast-mode=delayed`|app-streams.js|
|1686 · streams|input|`#streamsBroadcastRoomInput`|app-streams.js|
|1688 · streams|Запустить трансляцию|`#streamsStartBtn`|app-streams.js|
|1694 · streams|input|`#streamsBrowserLinkInput`|app-streams.js|
|1695 · streams|Открыть в браузере|`#streamsOpenBrowserBtn`|app-streams.js|
|1696 · streams|Копировать|`#streamsCopyBrowserLinkBtn`|app-streams.js|
|1703 · streams|input|`#streamsShareLink`|app-streams.js|
|1704 · streams|Копировать|`#streamsCopyLinkBtn`|app-streams.js|
|1706 · streams|Остановить|`#streamsStopBtn`|app-streams.js|
|1708 · streams|button|`#streamsPreviewFullscreenBtn`|app-streams.js|
|1715 · equilator|На главную|`data-view-target=home`|→ home|
|1725 · equilator|button|`#equilatorSlotHero1 data-equilator-slot`|app-equilator.js|
|1726 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|1729 · equilator|button|`#equilatorSlotHero2 data-equilator-slot`|app-equilator.js|
|1730 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|1741 · equilator|+ Добавить игрока|`#equilatorAddPlayerBtn`|app-equilator.js|
|1747 · equilator|Борд карта 1|`#equilatorSlotBoard1 data-equilator-slot`|app-equilator.js|
|1747 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|1748 · equilator|Борд карта 2|`#equilatorSlotBoard2 data-equilator-slot`|app-equilator.js|
|1748 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|1749 · equilator|Борд карта 3|`#equilatorSlotBoard3 data-equilator-slot`|app-equilator.js|
|1749 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|1750 · equilator|Борд карта 4|`#equilatorSlotBoard4 data-equilator-slot`|app-equilator.js|
|1750 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|1751 · equilator|Борд карта 5|`#equilatorSlotBoard5 data-equilator-slot`|app-equilator.js|
|1751 · equilator|Сбросить карту|`data-equilator-slot`|app-equilator.js|
|1755 · equilator|button|`#equilatorPickerCloseIcon`|app-equilator.js|
|1758 · equilator|Закрыть|`#equilatorPickerClose`|app-equilator.js|
|1760 · equilator|Рассчитать эквити|`#equilatorCalcBtn`|app-equilator.js|
|1776 · partnershipModal|Закрыть|`#partnershipModalClose`|app-home-tasks.js|
|1783 · partnershipModal|a|`.partnership-modal__link`|ссылка|
|1785 · partnershipModal|Следующая страница|`#partnershipNextBtn`||
|1796 · partnershipModal|Предыдущая страница|`.partnership-modal__prev`||
|1797 · partnershipModal|Следующая страница|`.partnership-modal__next`||
|1808 · partnershipModal|Предыдущая страница|`.partnership-modal__prev`||
|1809 · partnershipModal|Следующая страница|`.partnership-modal__next`||
|1819 · partnershipModal|Предыдущая страница|`.partnership-modal__prev`||
|1820 · partnershipModal|Следующая страница|`.partnership-modal__next`||
|1830 · partnershipModal|a|`.partnership-modal__link`|ссылка|
|1832 · partnershipModal|Предыдущая страница|`.partnership-modal__prev`||
|1844 · —|Главная|`data-view-target=home`|→ home|
|1850 · —|Играть|`data-view-target=download`|→ download|
|1856 · —|A Раздачи|`data-view-target=my-summary`|→ my-summary|
|1863 · —|Победы клуба|`data-club-news-open`|app-home-friend-news.js, app-lazy-loader.js|
|1873 · —|Профиль|`data-view-target=profile`|→ profile|

### [last-buy-in.html](last-buy-in.html) · 11

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|5 · —|История →|`#entranceStory`|app-last-buy-in-story.js|
|5 · —|button|`#entranceScores`|app-last-buy-in-story.js|
|5 · —|button|`#scoreRace`|app-last-buy-in-story.js|
|5 · —|Назад|`#storyBack`|ссылка app-last-buy-in-game.js, app-last-buy-in-story.js|
|5 · —|Закрыть игру|`#exitGame`|ссылка app-last-buy-in-campaign-game.js, app-last-buy-in-story.js|
|5 · —|Выключить звук|`#storySound`|app-last-buy-in-campaign-game.js, app-last-buy-in-story.js|
|5 · —|К главам|`#skip`|app-club-tour.js, app-club-welcome.js, app-daily-poker.js, app-last-buy-in-story.js, app-player-crm-runtime-core.js, app-tournament-bet.js, app-view-router.js|
|5 · —|← Назад|`#prev`||
|5 · —|Дальше →|`#next`||
|5 · —|button|`#replay`||
|5 · —|← К главам|`#leave`||

### [link-stats.html](link-stats.html) · 23

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|1 · —|Обновить|`#refresh`||
|1 · —|select|`#period`||
|1 · —|select|`#sort`||
|1 · —|Все показатели|`#matrix-full`|app-link-stats.js|
|1 · —|Подгруппы|`#subgroups-toggle`|app-link-stats.js|
|1 · —|Скрытые|`#hidden-links`|app-link-stats.js|
|1 · —|Бюджет|`#budget-toggle`|app-link-stats.js|
|3 · —|select|`#period-month-number`|app-link-stats.js|
|4 · —|input|`#period-year`|app-link-stats.js|
|7 · —|input|`#period-from`|app-link-stats.js|
|8 · —|input|`#period-to`|app-link-stats.js|
|10 · —|Применить|—|отправка формы|
|15 · —|select|`#budget-link`|app-link-stats.js|
|16 · —|input|`#budget-split`|app-link-stats.js|
|18 · —|input|`#budget-undated`|app-link-stats.js|
|19 · —|input|`#budget-from`|app-link-stats.js|
|20 · —|input|`#budget-to`|app-link-stats.js|
|21 · —|input|`#budget-amount`|app-link-stats.js|
|22 · —|Сохранить|—|отправка формы|
|35 · —|select|`#subgroup-select`|app-link-stats.js|
|36 · —|input|`#subgroup-name`|app-link-stats.js|
|37 · —|Сохранить|—|отправка формы|
|38 · —|button|—|отправка формы|

### [monkey-race-play.html](monkey-race-play.html) · 10

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|2 · monkey-race|В профиль|`data-race-action=back`|app-monkey-race.js|
|3 · monkey-race|На рекорд|`data-race-action=solo`|app-monkey-race.js|
|3 · monkey-race|Гонка с другом|`data-race-action=duel`|app-monkey-race.js|
|3 · monkey-race|Топ клуба|`data-race-action=top`|app-monkey-race.js|
|4 · monkey-race|Пауза|`data-race-action=pause`|app-monkey-race.js|
|5 · monkey-race|Дорожка выше|`data-race-action=up`|app-monkey-race.js|
|5 · monkey-race|Прыжок|`data-race-action=jump`|app-monkey-race.js|
|5 · monkey-race|Пригнуться|`data-race-action=duck`|app-monkey-race.js|
|5 · monkey-race|Ускорение|`data-race-action=boost`|app-monkey-race.js|
|5 · monkey-race|Дорожка ниже|`data-race-action=down`|app-monkey-race.js|

### [nards-tournaments.html](nards-tournaments.html) · 26

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|11 · —|← Гостиная|`#closeTournament`|app-nards-tournaments.js|
|14 · —|＋ Создать|`#tourCreate`|app-nards-tournaments.js|
|16 · —|Назад|`data-tour-back`|app-nards-tournaments.js|
|18 · —|input|—||
|19 · —|select|—||
|19 · —|select|—||
|20 · —|select|—||
|20 · —|select|—||
|22 · —|select|—||
|23 · —|input|—||
|27 · —|select|—||
|28 · —|input|—||
|31 · —|select|—||
|32 · —|input|—||
|36 · —|select|—||
|37 · —|select|—||
|38 · —|input|—||
|43 · —|button|`.tour-primary`|отправка формы|
|47 · —|← Все турниры|`#allTours`|app-nards-tournaments.js|
|47 · —|Ссылка ↗|`#copyTourLink`|app-nards-tournaments.js|
|54 · —|Подтвердить готовность|`#tourReady data-tour-action=ready`|app-nards-tournaments.js|
|55 · —|Пропустить перерыв|`#tourSkipBreak`|app-nards-tournaments.js|
|62 · —|Сетка|`data-tour-tab=bracket`|app-nards-tournaments.js|
|62 · —|Моя игра|`data-tour-tab=game`|app-nards-tournaments.js|
|62 · —|Смотрю|`data-tour-tab=watch`|app-nards-tournaments.js|
|71 · —|button|`#returnOwn`|app-nards-tournaments.js|

### [preview-iphone.html](preview-iphone.html) · 0

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|


### [starting-hands/index.html](starting-hands/index.html) · 27

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
|18 · —|Обзор|`data-history-tab=overview`||
|18 · —|Раздачи|`data-history-tab=hands`||
|18 · —|Поиск раздач|`data-history-tab=search`||
|18 · —|Выборка|`data-history-tab=review`||
|21 · —|Кеш|`data-mode=cash`|app-billiards.js, app-board-games.js, app-villa-darts-menu.js|
|22 · —|MTT|`data-mode=mtt`|app-billiards.js, app-board-games.js, app-villa-darts-menu.js|
|24 · —|Показатель: bb. Переключить|`#metric`||
|25 · —|Вид покера|`#game-filter`||
|26 · —|Позиция|`#position`||
|27 · —|summary|—|раскрыть / свернуть|
|27 · —|Дата с|`#date-from`||
|27 · —|Дата по|`#date-to`||
|27 · —|Готово|`#date-close`||
|28 · —|Конкретный турнир MTT|`#tournament-filter`||
|29 · —|select|`#stack-filter`||
|32 · —|input|`#opponent-search`||
|34 · —|Повторить поиск|`#opponent-retry`||
|38 · —|input|`data-profit-line`||
|38 · —|input|`data-profit-line`||
|38 · —|input|`data-profit-line`||
|38 · —|input|`data-profit-line`||
|38 · —|Поделиться графиком|`data-chart-share`||
|38 · —|button|`data-chart-wall`||
|40 · —|По позициям|`data-hand-breakdown`||
|40 · —|button|`data-hand-breakdown`||
|56 · —|select|`#hand-export-format`||
|57 · —|Скачать раздачи|`#hand-export-button`||

### [welcome-stats-preview.html](welcome-stats-preview.html) · 0

|Строка · область|Элемент|ID, класс или data|Цель или кандидаты для поиска обработчика|
|---|---|---|---|
