# Two Aces · сценарии и развилки

Срез 27643d113. [Правила](TWO_ACES_PROJECT.md) · [Карта](APP_MAP.md) · [Статусы](FEATURE_MATRIX.md). Путь читается слева направо. После действия с записью проверять ответ и актуальную версию. Не нажимать повторно при неизвестном результате списания.

## Вход и восстановление

|№|Цель и исходное состояние|Основной путь|Возврат и исключения|Код|
|---|---|---|---|---|
|01|Первый запуск Telegram|Открыть мини-приложение → проверить данные запуска → разрешить аккаунт → приветствие → войти в клуб → экскурсия|Отклонение уведомлений не равнозначно отказу во входе. Привязка Poker21 отдельно|app-auth.js, app-club-welcome.js, lib/api-handlers/auth-telegram.js|
|02|Повторный вход|Проверить идентичность → восстановить профиль → целевая вкладка|Повтор экскурсии не создаёт второй профиль|app-auth.js, app-club-tour.js|
|03|Посмотреть как гость|Открыть браузер → ознакомиться с главной и публичными карточками → выбрать действие|Для личной операции появляется вход. После завершения проверить исходную цель|app-pwa-auth-entry-screen.js, app-club-tour.js, app-home-deeplinks.js|
|04|Войти по коду|Выбрать Telegram → получить и ввести код → подтверждение сервера → сессия|Неверный или истёкший код → повтор ввода или новый запрос|app-pwa-auth-telegram-code.js, lib/api-handlers/auth-pwa-code.js|
|05|Войти по почте|Открыть форму → ввести данные → серверная проверка → восстановить профиль|Отдельный путь из настроек связывает почту с уже открытым аккаунтом|app-pwa-auth-email-login.js, app-profile-email-auth.js, lib/email-auth.js|
|06|Вернуться в PWA|Восстановить сессию → проверить или продлить → загрузить личные виджеты|Отказ → повторный вход. Сетевой сбой → повтор без вывода об удалении аккаунта|app-pwa-auth-restore.js, app-pwa-auth-session.js, lib/api-handlers/auth-pwa-refresh.js|
|07|Перейти из сообщения|Разобрать ссылку → дождаться нужного домена и входа → открыть цель|Неполная ссылка или завершившееся событие → проверить доступность карточки и маршрут возврата|app-home-deeplinks.js, app-pwa-open-handlers.js, app-chat-push-open.js|
|08|Повторить обучение|Настройки профиля → пройти заново → дальше либо пропустить → главная|Контекстная подсказка и получение ключа имеют собственные условия|app-profile.js, app-club-tour.js, app-club-hints.js|
|09|Сменить пользователя|Настройки входа → выйти → другой способ входа → проверка нового профиля|Не использовать данные прошлой сессии для новой операции|app-pwa-auth-runtime.js, app-profile.js, app-profile-avatar-cache.js|

## Покерный клиент и мобильные действия

|№|Путь|Контроль результата и ветвление|Код|
|---|---|---|---|
|10|Играть → площадка → платформа → установка → скопировать сведения клуба → заявка|Возврат из магазина не подтверждает вступление|app-view-router.js, html-fragments/download.html|
|11|Профиль → Poker21 → указать ключ → подтвердить|Успех обновляет привязку. Конфликт связи или ошибка ключа не даёт дублировать идентичность|app-profile-pokerplus.js, lib/api-handlers/pokerplus-bind.js|
|12|Poker21 → обновить|Сопоставить новый профиль со старым. При таймауте проверить актуальность и повторить запрос чтения|app-profile-pokerplus.js, lib/api-handlers/pokerplus-player.js|
|13|Отвязать → повторно связать|Привязка снимается отдельно от истории первого бонуса. Новый клиент или другое устройство не доказывают право на повтор|lib/api-handlers/pokerplus-unbind.js, lib/welcome-bonus.js|
|14|Приглашение → выбрать площадку → скопировать или поделиться|Отдельно фиксируются генерация, переход и целевое событие|app-referrals-menu.js, app-share-stats.js, app-tracking-links.js|
|15|Профиль → изменить описание, фото или вид → сохранить|Проверить ответ и обновление карточки. Для публичного просмотра не давать действия владельца|app-profile-user-info.js, app-profile-avatar.js, app-profile-appearance.js|
|16|Профиль → поделиться клубной карточкой|Подготовить изображение и данные → системный выбор получателя. Закрытие окна не считается отправкой|app-profile-hero.js, app-profile.js|
|17|Оповещения → выбрать столы или события → сохранить|Проверить отдельно настройки приложения и разрешение устройства. Снятие подписки прекращает выбранный сценарий|app-table-alert-settings.js, app-push.js, lib/table-subscriptions.js|

## Бонусы и раздача

1. **Открыть «Бонус новичка».** `app-welcome-bonus.js` запрашивает состояние. `lib/welcome-bonus.js` определяет доступность всей акции и статусы шагов. Уже выданная награда не должна повторяться при повторном открытии.
2. **Чат или канал.** Нажать на строку → перейти в Telegram → выполнить условие → вернуться к бонусам → проверить подписки. При успехе сверить изменение баланса и числа попыток. При ошибке проверки не считать подписку отсутствующей без ответа. Условия независимы от факта прочтения экскурсии.
3. **Привязка за бонус.** Открыть Poker21 → подтвердить связь → запросить новое состояние. Проверить уровень, историю первой пары и отсутствие повторной выдачи. Если действие уже засчитано, сверять запись журнала, не выдавать вручную по скриншоту.
4. **Раздать без доступа.** Гость → вход. Участник без права бота → запрос Telegram. При отказе остановить проверку. После разрешения проверить привязку и другие ограничения. Канал для этой игры добровольный. См. `lib/api-handlers/promo.js → dailyBotGate` и `lib/telegram-participation-gate.js`.
5. **Раздать с доступом.** Статус → явное нажатие → запрос play → результат → анимация карт → комбинация → награда → обновить баланс, серию и таймер. При неопределённом исходе проверить существующую операцию. См. `app-daily-poker.js`, `lib/daily-poker.js`.
6. **Лимит исчерпан.** Показать следующее доступное время и возможность напоминания. При наличии отдельного запаса решение о списании принимает сервер. `lib/daily-poker-reminders.js`, `lib/api-handlers/daily-poker-reminder.js`.
7. **Результаты.** Победители и общий выигрыш → агрегат за соответствующий период. Не складывать личный баланс и сумму билетов всех игроков. `app-home-daily-total.js`, `lib/daily-poker-lifetime.js`.

## События и соревнования

|№|Сценарий|Результат или альтернативная ветка|Источник|
|---|---|---|---|
|18|Главная → турнир дня → параметры → напомнить / поделиться|Расписание связано с временем события. Проверить часовой пояс и актуальность|app-tournament-day.js, app-tournament-share.js, lib/tournament-reminders.js|
|19|Бесплатный турнир → подробности → подписка|Показ события, уведомление и фактическое место различаются|app-home-club-info-modals.js, lib/api-handlers/freeroll-reminder-subscribe.js|
|20|Розыгрыш → условия → участие|Проверить бота, канал, привязку и уровень. При переходе в Telegram вернуться в эту же карточку, повторить проверку|app-raffles-active-view.js, app-raffles-subscribe.js, lib/api-handlers/raffles.js|
|21|Все условия выполнены → join → подтверждение|Только успешный ответ означает участие. При дубле сверить текущий список. Отмена через leave, если разрешено состоянием|app-raffles.js, lib/raffle-core.js|
|22|Победитель → открыть карточку → «Готов»|Для применимого приза 15 минут. Пропуск → обработка срока и замена по правилам. Посадка и расчёт отдельно|lib/raffle-deadlines.js, lib/api-handlers/cron-raffles.js|
|23|Завершённые → результаты → приз и история|Различать подтверждённый выигрыш, отказ, ожидание и фактическую выдачу|app-raffles-completed.js, lib/raffle-prize-totals.js|
|24|Приватный кеш → условия → заявка → место|Проверять статус посадки и последствия неявки, если применяются|app-private-cash.js, lib/raffle-cash-seating.js, lib/raffle-seating-penalties.js|
|25|Ластлонгер → выбрать турнир → создать событие или сделать ставку|Дождаться подтверждения списания. Закрытие приёма → победитель → выплата либо отмена и возврат|app-tournament-bet.js, lib/api-handlers/tournament-bet.js|
|26|SNG → событие → условия → участие|При наличии оплаты сверять состояние входа и турнира независимо|app-sng-champions.js, lib/sng-entry-payment.js|
|27|Победы клуба → период → результат → карточка игрока|Можно перейти к достижениям, отреагировать или поделиться|app-my-summary.js, app-news-reaction-dialogs.js, app-news-card-export.js|
|28|Зал славы → сезон → лига → период → игрок|Проверить алиасы имени, места и источник расчёта. Назад к прежней таблице|app-rating-view.js, app-rating-core.js, app-rating-data-registry.js|
|29|Кубок отсутствует → проверить историю → открыть «Все кубки»|Сверить cupResults, совпадение игрока и выбранный слот. Не путать пустую полку с отсутствием достижения|scripts/generate-home-tournament-history.js, lib/player-hall.js, app-hall-trophies.js|

## Вилла и кастомизация

|№|Сценарий|Проверка результата|Где|
|---|---|---|---|
|30|Открыть виллу → дождаться данных → забрать ключ, если предложен|Виден зал или сохранённая комната. При ошибке остаётся выход и повтор|app-villa-entry.js, app-player-hall.js|
|31|Полка → выбрать слот → кубок → сохранить|Передать актуальную версию. При конфликте перечитать дом|lib/player-hall.js, lib/api-handlers/player-hall.js|
|32|Столик → предмет или журнал → назад|Восстановить масштаб зала|app-hall-table.js|
|33|Свои → место → выбрать друга → открыть карточку или посетить|У гостя не менять чужой инвентарь|app-player-lounge.js, app-lounge-live.js|
|34|Дом → гараж → стрелки → транспорт → настройка → сохранить|Проверить уровень, совместимость и отделение character от vehicle|app-garage-catalog.js, lib/player-garage.js|
|35|Гараж → награда → условия → все награды|Уровень и прогресс вычисляются по профилю. Закрытый транспорт не становится собственностью от просмотра|app-player-hall.js, app-garage-workshop.js|
|36|Поставить звезду стартовой комнаты → закрыть → открыть виллу|Проверить start-room и доступность сохранённой комнаты|app-player-hall.js, lib/api-handlers/player-hall.js|
|37|Гардероб → коснуться персонажа или категории → подкатегория|Камера выбирает лицо, корпус, ноги, ступни, запястье или рост. Кнопка переключает вручную|app-garage-workshop.js → pickRegion, chooseCategory, paint|
|38|Свайп по индикатору или нажатие → каталог → фильтр → карточка|Развёрнутая сетка прокручивается по вертикали. Убедиться, что выбор сохранил позицию|app-garage-workshop.js → mountDrawer, mountWardrobeFilter|
|39|Примерка причёски или шлема|Предпросмотр волос временно скрывает шапку. Выбор шлема меняет совместимость головного убора|app-garage-workshop.js, app-garage-catalog.js → renderCharacter|
|40|Вещь из набора → «Примерить комплект»|Меняются только поля комплекта, панель сворачивается, персонаж показан целиком. Записи пока нет|app-garage-workshop.js → trySet|
|41|Образы → комплект, тематический вариант или текущий сохранённый вид|Сверить доступ по каждой позиции. Выбор сохранённого состояния восстанавливает черновик|app-garage-workshop.js, app-garage-catalog.js → outfitLoadout|
|42|Закрытая вещь → примерка|Виден порог или достижение. Сохранить нельзя, сервер валидирует независимо|app-garage-workshop.js → blocked, lib/player-garage.js → chooseScoped|
|43|Сброс ↶ или закрытие ×|Сброс возвращает original. При выходе с правками подтвердить потерю или продолжить|app-garage-workshop.js → changed, updateSave|
|44|Сохранить доступную комбинацию|Ответ → новое состояние → событие poker-garage-saved. При отказе не считать макет сохранённым|app-player-hall.js → mountWorkshop, lib/player-hall.js|

## Игра, сеть и зрители

- **Соло.** Гостиная → дисциплина → тренировка за обе стороны или компьютер → настройки → ход → завершить либо начать заново. Возврат учебного хода не означает разрешённый откат в сети. Обработка ввода и расчёта — `app-board-games.js`, `app-board-games-worker.js`.
- **Создатель.** Выбрать дисциплину, параметры времени и серии, при наличии ставку и экипировку → открыть комнату → поделиться кодом или ссылкой → ждать второго игрока. При конфликте активной партии предложить возвращение. `lib/game-admission.js`, `lib/board-games-service.js`, `lib/billiards-service.js`.
- **Соперник.** Войти по коду, ссылке, вызову либо через подбор → проверить допуск и условия → принять → получить снимок создателя → играть. Одно место нельзя занимать дважды. При отказе или истечении вызова не запускать фиктивную партию. `lib/board-games-challenge.js`, `lib/billiards-challenge.js`, `lib/game-challenge-expiry.js`.
- **Зритель.** Открыть активную комнату → получать состояния, наблюдать за участниками → выйти. Не отправлять игровые ходы и не присваивать настройки создателя. `lib/game-viewers.js`, `app-game-participation.js`.
- **Ход и разрыв.** Клиент выбирает действие → сервер сверяет игрока, ход и состояние комнаты → возвращает новую версию. При возобновлении прочитать состояние, сверить таймер и текущую партию. В конце проверить выигрыш, ничью, серию и расчёт только один раз. `lib/game-room-storage.js`, `lib/game-connection-protection.js`, `lib/game-experience.js`.
- **Нарды.** Открывающий бросок → очередной бросок → последовательность разрешённых перемещений → вывод шашек. В длинных и коротких режимах используются разные допустимые позиции. В `lib/nards-jackpot.js` считаются принятые броски самого игрока без открытия, проверяется серия одинаковых дублей кратно трём.
- **Турнир нард.** Список → событие → вход и оплата, если применима → подтверждение явки → сетка → комната конкретной пары → следующий раунд или завершение. При неявке проверять серверный дедлайн. `lib/nards-tournament-attendance.js`, `lib/nards-tournament-runtime.js`, `lib/nards-tournament-notifications.js`.
- **Бильярд.** Выбрать дисциплину, стол и кий → одиночная игра или приглашение → прицел → сила → удар → дождаться остановки и оценки → продолжение, фол или итог. Не отправлять второй удар при проигрывании предыдущего. `app-billiards.js`, `lib/billiards-room.js`. Суперудар проверяется отдельным сервисом.
- **Гонки и полёт.** Старт → получить начальные условия → действия → результат → повтор. Для гонки проверять replay движка. Для полёта сначала подтвердить доступность API в текущем окружении. `app-monkey-race-engine.js`, `app-cooler-flight-engine.js`.
- **Другие режимы.** Промоигра → выбор карты → локальный итог и проверка права на награду. Задача → вариант ответа → объяснение. Сюжет → глава → выполнение условия → следующий эпизод. `app-games.js`, `app-club-tasks.js`, `app-last-buy-in-game.js`.

## Социальные и контентные пути

|№|Путь и развилки|Источники|
|---|---|---|
|45|Найти игрока → профиль → заявка → принять или отклонить → друзья. При удалении пересчитать доступные действия|app-profile-friends.js, app-chat-friend-actions.js, lib/api-handlers/friends.js|
|46|Чат → диалог или контакт → загрузить сообщения → написать → отправить → дождаться подтверждения. При ошибке повторить конкретное сообщение|app-chat-open-peer-hydrate.js, app-chat-composer-send.js, app-chat-reply-retry-glue.js|
|47|Выбрать сообщение → ответить, отреагировать, изменить, удалить или закрепить при наличии права|app-chat-context-menu.js, app-chat-reactions.js, app-chat-edit-delete-ui.js, app-chat-self-pins.js|
|48|Группа → выбрать собеседников → создать → информация → добавить участников или выйти|app-chat-group-create.js, app-chat-group-add-members.js, app-chat-group-info.js|
|49|Вложение → разрешить доступ → выбрать файл или записать голос → отправить. Отказ устройства оставляет текстовый путь|app-chat-attachments.js, app-chat-voice-recording.js, app-chat-voice-media.js|
|50|Новость друга → профиль → визит или сообщение. Возврат к ленте|app-home-friend-news.js, app-friend-affinity.js|
|51|Газета → выпуск → статья → комментарий, реакция, подписка|app-home-gazette-comments.js, lib/api-handlers/gazette-article-comments.js, lib/api-handlers/gazette-subscribe.js|
|52|Клуб → отзывы / выбор клуба → отправить действие → обновить список или результат|app-club-reviews.js, app-club-choice-vote.js|
|53|Обучение → урок → проверить доступ → открыть плеер или предложение доступа → отзыв|app-video-lessons.js, app-video-lessons-modals.js|
|54|Эквилятор → карты и общая доска → вычислить → очистить. Стартовые руки → выборка → позиция → раздачи|app-equilator.js, starting-hands/index.html, lib/api-handlers/starting-hands-runtime.js|
|55|Напоминание или push → разрешение → подтверждение подписки → получение → переход к событию. Отказ разрешения не равен ошибке логина|app-push.js, app-pwa-open-handlers.js, sw.js|

## Операции и сотрудники

|№|Сценарий|Развилка и контроль|Код|
|---|---|---|---|
|56|Переводы → создать заявку → другой участник берёт → отмечает этап → подтверждение получения|Сверять роль, порядок статусов и версию. Отмена и удаление имеют собственные условия|app-transfers.js, lib/api-handlers/transfers.js|
|57|Пополнение → выбрать способ → получить форму → дождаться подтверждения → запись в кассе|Не считать закрытие формы подтверждением. При задержке искать существующий заказ|lib/deposit-payment-forms.js, lib/deposit-link-routing.js, lib/admin-deposits.js|
|58|Вывод → заявка → проверка игрока и лимита → обработка → подтверждение|Различать перевод, возврат, отказ и повторное уведомление|app-cashout.js, lib/api-handlers/poker21-withdrawals.js, lib/telegram-player-withdrawals.js|
|59|Сотрудник → меню → проверка разрешения → поиск → операция с бонусом|Сверить игрока, сумму, остаток и запись журнала. Повторный клик не должен создавать второе начисление|app-admin-bonuses.js, lib/bonus-ledger.js|
|60|Создать розыгрыш → группы призов → время → публикация → список участников → завершение|Дубликат события, ручная корректировка и повторное уведомление являются отдельными ветками|app-raffles-admin-create.js, lib/api-handlers/raffles.js|
|61|CRM → период → фильтры → сегмент → карточка и отчёты|Для кампании проверять разрешение отправки и статус доставки|app-player-crm-runtime.js, app-player-crm-reports.js, app-admin-broadcast-reports.js|
|62|Отчёты → смена → ввод → расчёт → сверка → отправленные|Не путать кассовый итог, межклубные операции и рейкбек. Сверять временной диапазон|app-admin-reports-form.js, app-admin-reports-calculations.js, app-admin-reports-sent.js|
|63|Редактор → план → событие или выпуск → проверка → публикация|Публикация и массовая отправка требуют разных действий|app-home-planner-editor.js, app-home-gazette-tasks.js, lib/api-handlers/gazette-notify.js|
|64|Ссылки → создать или открыть источник → визиты и конверсия|Отличать переход по ссылке, авторизацию, привязку и фактическую операцию|app-tracking-links.js, app-link-stats.js, lib/api-handlers/tracking-link-event.js|
|65|Бот → личное сообщение, разрешённая групповая команда либо callback|Определить чат, вид события, получателя и разрешённость сценария. Посторонние групповые события не порождают автоматический ответ|lib/api-handlers/telegram-bot-webhook.js, lib/telegram-group-policy.js|

## Контрольные ситуации для регрессии

Проверять сценарии с новым и возвращающимся аккаунтом, браузерным гостем, участником без Poker21, с отвязкой, с отказом боту, без канала, на границе уровня, с открытым и закрытым предметом, владельцем и посетителем, сотрудником без нужной роли. Для записи отдельно воспроизводить устаревшую версию, потерянный ответ, возврат из фона, два устройства и повтор события. Для денежных операций использовать изолированные фикстуры. Не проверять рассылки реальными адресатами.

Техническая таблица ниже перечисляет статически найденные обращения, литералы и события. Они сгруппированы по модулю. Столбцы одной строки не задают последовательность вызовов. Динамические URL и действия через переменные проверять в функциях по ссылкам.



## Трассировка клиентских сценариев

|Модуль|Запросы|Литералы действий|События|
|---|---|---|---|
|[app-admin-bonuses.js](app-admin-bonuses.js)|admin|||
|[app-admin-deposits.js](app-admin-deposits.js)|admin-deposits, raffles|list, operation-status, issue-payment-link, poll, raffle-prizes, spin-returns, spin-return, setWinnerFollowup, connected-clubs, save-player-account, archive, tip, transfer, create, reserve, delete, return, void-return, edit-phone, add-amount, void||
|[app-admin-game-stats.js](app-admin-game-stats.js)||welcome-bonus-stats, game-stats||
|[app-admin-menu-password.js](app-admin-menu-password.js)|admin-menu-access|||
|[app-admin-reports-calculations-logic.js](app-admin-reports-calculations-logic.js)|admin-report-shifts, player-crm, promo|||
|[app-admin-reports-form-logic.js](app-admin-reports-form-logic.js)|admin-report-shifts|||
|[app-admin-reports-legacy.js](app-admin-reports-legacy.js)|admin-report-shifts|rakeback_draft_save||
|[app-admin-reports-rakeback.js](app-admin-reports-rakeback.js)|admin-report-shifts|rakeback_cash_statuses, rakeback_draft_save||
|[app-admin-reports-sent.js](app-admin-reports-sent.js)|admin-report-shifts|delete||
|[app-admin-reports.js](app-admin-reports.js)|pokerplus-club-league-data, pokerplus-chip-logs||poker-telegram-auth|
|[app-analytics.js](app-analytics.js)|analytics||poker-telegram-auth|
|[app-api-tracking.js](app-api-tracking.js)|tracking-link-hit, tracking-link-event, share-button-stats, visit|||
|[app-auth.js](app-auth.js)|chat-image||poker:copy-result, poker-admin-access|
|[app-billiards-access.js](app-billiards-access.js)|billiards|access||
|[app-billiards-equipment-sync.js](app-billiards-equipment-sync.js)||equipment||
|[app-billiards.js](app-billiards.js)|billiards, player-hall|equipment, super-shot, room, admission, replay-answer, replay-offer, chat-read, chat-send, reaction, active, participation, ranking, recover-create, watch, create, join, challenge, super-shot-shop, get, cancel, preview|p21-game-volume-change|
|[app-board-games.js](app-board-games.js)|billiards, board-games|room, admission, replay-answer, replay-offer, participation, move, recover-create, challenge, preview, cancel, rematch, access, equipment, ranking, active, chat-read, chat-send, reaction, join, watch, head-to-head|p21-game-volume-change|
|[app-chat-bootstrap-prefetch.js](app-chat-bootstrap-prefetch.js)|chat||poker-chat-home-summary|
|[app-chat-club-access.js](app-chat-club-access.js)|chat|||
|[app-chat-club-gate.js](app-chat-club-gate.js)|chat|clubChatApply||
|[app-chat-contact-swipe-actions.js](app-chat-contact-swipe-actions.js)|friends|cancel||
|[app-chat-contacts-loader.js](app-chat-contacts-loader.js)|chat||poker-auth-changed|
|[app-chat-context-menu.js](app-chat-context-menu.js)|chat|generalPin, generalUnpin||
|[app-chat-dialog-actions.js](app-chat-dialog-actions.js)|users|||
|[app-chat-dialog-preview.js](app-chat-dialog-preview.js)|chat|||
|[app-chat-dialogs.js](app-chat-dialogs.js)|friends|||
|[app-chat-friend-actions.js](app-chat-friend-actions.js)|friends|||
|[app-chat-general-loader.js](app-chat-general-loader.js)|chat|||
|[app-chat-general-sender.js](app-chat-general-sender.js)|chat|edit||
|[app-chat-group-add-members.js](app-chat-group-add-members.js)|users, chat|addGroupMembers||
|[app-chat-group-create.js](app-chat-group-create.js)|users, chat|createGroup||
|[app-chat-group-info.js](app-chat-group-info.js)|chat|updateGroupInfo, updateGroupAvatar, leaveGroup, deleteGroup, clubChatRevoke, removeGroupMember||
|[app-chat-group-pickers.js](app-chat-group-pickers.js)|friends|||
|[app-chat-lifecycle.js](app-chat-lifecycle.js)|chat||poker-telegram-auth|
|[app-chat-message-render-runtime.js](app-chat-message-render-runtime.js)|chat|||
|[app-chat-open-peer-hydrate.js](app-chat-open-peer-hydrate.js)|users|||
|[app-chat-personal-loader.js](app-chat-personal-loader.js)|chat|||
|[app-chat-personal-sender.js](app-chat-personal-sender.js)|chat|edit||
|[app-chat-polling.js](app-chat-polling.js)|chat|||
|[app-chat-prefetch.js](app-chat-prefetch.js)|chat|||
|[app-chat-presence-typing.js](app-chat-presence-typing.js)|chat|dmFocusPing, dmFocusClear, typing||
|[app-chat-reactions.js](app-chat-reactions.js)|chat, users|reaction||
|[app-chat-user-modal.js](app-chat-user-modal.js)|users, profile-wall, profile-event-feedback, chat, raffles, club-choice-vote, respect, friends, referrals, club-guestbook, tournament-bet, achievement-notifications, avatar|list, delete-comment, create, comment, dmBlockStatus, summer-rating, cancel|poker:chat-user-modal-close, poker:chat-user-modal-open|
|[app-chat-view-glue.js](app-chat-view-glue.js)|users, chat|updateGroupAvatar||
|[app-city-game.js](app-city-game.js)|player-hall|get|vinyl-ready, poker-garage-lighting|
|[app-city-launch.js](app-city-launch.js)|city-access||poker-telegram-auth|
|[app-club-choice-vote.js](app-club-choice-vote.js)|club-choice-vote|addCandidate, updateCandidate, start, removeCandidate, newDraft||
|[app-club-hints.js](app-club-hints.js)|||poker:first-play-frame, poker-telegram-auth|
|[app-club-honors.js](app-club-honors.js)|player-hall, club-honors|showcase, equip-ring, get||
|[app-club-reviews.js](app-club-reviews.js)|club-reviews, avatar|activity-play, topic-push-status, topic-push-set, subscribe, back, share, copy, open, list-mode, mine-filter, list-unit, list-unit-cycle, unit, profile, delete-reply, reply-to, page, list, vote, emoji-toggle, emoji, read, get, create, reply, delete|poker-telegram-auth|
|[app-club-social.js](app-club-social.js)|player-hall|showcase||
|[app-club-tasks.js](app-club-tasks.js)||move, delete||
|[app-club-tour.js](app-club-tour.js)|raffle-subscribe||club-tour-ended, poker-daily-hand-finished, poker-daily-hand-failed, poker-raffle-subscription-change|
|[app-club-welcome.js](app-club-welcome.js)|users|club-card, club-wardrobe|poker-telegram-auth|
|[app-cooler-flight.js](app-cooler-flight.js)|cooler-flight|close-result||
|[app-daily-poker.js](app-daily-poker.js)|promo, daily-poker-reminder||daily-deal-return, poker-pokerplus-status-change, poker-guest-entered, poker-welcome-claimed, poker-telegram-auth|
|[app-game-participation.js](app-game-participation.js)|billiards|participation||
|[app-games.js](app-games.js)|pikhanina|||
|[app-garage-3d.js](app-garage-3d.js)|||vinyl-ready, poker-garage-lighting|
|[app-garage-catalog.js](app-garage-catalog.js)|||vinyl-ready|
|[app-garage-showcase.js](app-garage-showcase.js)|player-hall, users|showcase|roster-vehicle-ready, news-vehicle-error, poker-telegram-auth, poker-auth-changed, poker-admin-access, poker-garage-saved|
|[app-hall-fame.js](app-hall-fame.js)|users, public-player-directory, club-calendar-events, club-choice-vote, referrals, billiards, board-games|share, copy, achievements|poker-telegram-auth, poker:hall-fish-close, roster-vehicle-ready, poker:chat-user-modal-open, poker:chat-user-modal-close|
|[app-hall-table.js](app-hall-table.js)|hall-card-pick|glass, chips, prediction, get, choose, restart, inspect, redeem, chest||
|[app-hero-builder.js](app-hero-builder.js)|profile-hero|show-model, retry, get, trade-count, trade-list, set-goal|poker-hero-updated, poker-telegram-auth|
|[app-home-club-info-modals.js](app-home-club-info-modals.js)|profile-event-feedback, club-guestbook|reaction, list, delete, delete-comment, comment, create|poker:chat-user-modal-close, poker-club-guestbook-review-state, poker-club-guestbook-review-created|
|[app-home-cups.js](app-home-cups.js)|player-hall|cups|poker-auth-changed, poker-telegram-auth|
|[app-home-daily-poker.js](app-home-daily-poker.js)|promo|||
|[app-home-daily-total.js](app-home-daily-total.js)|promo|||
|[app-home-deeplinks.js](app-home-deeplinks.js)|users|||
|[app-home-friend-news.js](app-home-friend-news.js)|chat-push-subscribe, friend-news, users, club-cash-replay, profile-event-feedback, promo, club-choice-vote, raffles, profile-wall|day_hero_status, day_hero_set, feed, read, view, admin-news-telegram, list, delete-comment, comment, friend-feed, read-status, club-feed, badge|poker-friend-news-updated, poker:chat-user-modal-open, poker:chat-user-modal-close, poker:hall-fish-close, poker-profile-friends-ready, poker-admin-access, poker-auth-changed, poker-telegram-auth|
|[app-home-gazette-comments.js](app-home-gazette-comments.js)|gazette-article-comments|delete, edit||
|[app-home-gazette-tasks.js](app-home-gazette-tasks.js)|gazette-manual-subscribers, gazette-subscribe, gazette-article-comments, rating-subscribe|||
|[app-home-init.js](app-home-init.js)|users, raffles|enter_club|poker-telegram-auth, poker-pokerplus-status-change|
|[app-home-month.js](app-home-month.js)|club-honors||poker:hall-fish-close|
|[app-home-planner-editor.js](app-home-planner-editor.js)|gazette-editor-planner||poker-telegram-auth|
|[app-home-vpn-proxy-modal.js](app-home-vpn-proxy-modal.js)|gazette-article-comments|||
|[app-home-widgets-bootstrap.js](app-home-widgets-bootstrap.js)|club-choice-vote|||
|[app-html-fragments.js](app-html-fragments.js)|||poker-admin-access, poker-telegram-auth|
|[app-last-buy-in-comic-game.js](app-last-buy-in-comic-game.js)||jump, dodge, attack||
|[app-last-buy-in-game.js](app-last-buy-in-game.js)||up, down, duck||
|[app-last-buy-in-race-3d.js](app-last-buy-in-race-3d.js)|player-hall|get|vinyl-ready, poker-garage-lighting|
|[app-lazy-loader.js](app-lazy-loader.js)|raffles||poker-telegram-auth|
|[app-link-stats.js](app-link-stats.js)|tracking-category-access|||
|[app-living-board-preview.js](app-living-board-preview.js)|||p21-game-volume-change|
|[app-monkey-race.js](app-monkey-race.js)|monkey-race|duck, resume|poker-telegram-auth, poker-garage-saved|
|[app-my-summary.js](app-my-summary.js)|club-reviews|version, list, get, create|poker-telegram-auth, poker-welcome-claimed, poker-friend-news-updated, poker-reviews-updated|
|[app-nards-tournaments.js](app-nards-tournaments.js)|nards-tournaments|list, delete, issue-ticket, get, create||
|[app-network.js](app-network.js)|auth-pwa-refresh|||
|[app-player-crm-runtime-core.js](app-player-crm-runtime-core.js)|admin-report-shifts, tracking-category-access, tracking-links, player-crm, promo|create, set-category, purge_blocked_campaign_subscribers, process_campaign_job, control_campaign_job, save_player, record_event, link_identity, unlink_poker21, revoke|poker-admin-access|
|[app-player-hall-equipment.js](app-player-hall-equipment.js)|billiards|super-shot-shop||
|[app-player-hall.js](app-player-hall.js)|player-hall, board-games|start-room, presence, save, access, public-ranking, ranking, get|poker-garage-lighting, poker-garage-saved, poker-city-access, poker-telegram-auth, poker-admin-access|
|[app-private-cash.js](app-private-cash.js)|private-cash|create, update, manualAdd, setStatus, join, subscribe, cancel, approve, reject, warn, unwarn, remove|poker-telegram-auth|
|[app-profile-appearance.js](app-profile-appearance.js)|profile-appearance|get, save|poker-hero-updated, poker-telegram-auth|
|[app-profile-avatar-cache.js](app-profile-avatar-cache.js)|avatar||poker-profile-avatar-change|
|[app-profile-avatar.js](app-profile-avatar.js)|avatar|||
|[app-profile-email-auth.js](app-profile-email-auth.js)|auth-email-link|request, verify||
|[app-profile-friends.js](app-profile-friends.js)|friends, users||poker-profile-friends-ready, poker-telegram-auth, poker-friend-news-updated|
|[app-profile-pokerplus.js](app-profile-pokerplus.js)|users, pokerplus-player, pokerplus-bind, pokerplus-unbind||poker-pokerplus-status-change|
|[app-profile-user-info.js](app-profile-user-info.js)|users||poker-telegram-auth, poker-raffle-subscription-change|
|[app-profile.js](app-profile.js)|profile-wall, users, raffles, user, respect|list, create|poker-profile-subscriptions, poker-profile-avatar-change, poker-pokerplus-status-change, poker-telegram-auth|
|[app-push.js](app-push.js)|chat-push-subscribe|status, subscribe||
|[app-pwa-auth-email-login.js](app-pwa-auth-email-login.js)|auth-email||poker-telegram-auth|
|[app-pwa-auth-restore.js](app-pwa-auth-restore.js)|||poker-telegram-auth|
|[app-pwa-auth-runtime.js](app-pwa-auth-runtime.js)|auth-telegram, auth-vk-pwa, telegram-bot-info, auth-telegram-login||poker-telegram-auth|
|[app-pwa-auth-telegram-code.js](app-pwa-auth-telegram-code.js)|auth-pwa-code|login, request, verify|poker-telegram-auth|
|[app-pwa-open-handlers.js](app-pwa-open-handlers.js)|||poker-telegram-auth|
|[app-raffles-admin-create.js](app-raffles-admin-create.js)|raffles|create, duplicateLast, duplicateOptions||
|[app-raffles-broadcast.js](app-raffles-broadcast.js)|raffles, raffle-manual-subscribers|||
|[app-raffles-completed.js](app-raffles-completed.js)|raffles|remindWinnerReady, setWinnerFollowup, setWinnerStatus, setWinnerReady, delete||
|[app-raffles-public.js](app-raffles-public.js)|raffles|profile-telegram, leave, join||
|[app-raffles-subscribe.js](app-raffles-subscribe.js)|raffle-subscribe, raffle-tournament-push||poker-raffle-subscription-change, poker-telegram-auth|
|[app-raffles.js](app-raffles.js)|raffles, raffle-manual-subscribers|requirements, locked, check-participation, adminUpsertParticipant, adminRemoveParticipant, complete, updateEndDate|raffle-conditions-return|
|[app-rating-core.js](app-rating-core.js)|deploy-hook|||
|[app-rating-view-adapter.js](app-rating-view-adapter.js)|users|||
|[app-rating-week-tops.js](app-rating-week-tops.js)|rating-manual-subscribers, rating-manual|spring_rating_notify||
|[app-referrals-menu.js](app-referrals-menu.js)|referrals|||
|[app-section-views.js](app-section-views.js)|section-views|||
|[app-share-stats.js](app-share-stats.js)|share-button-stats|||
|[app-sng-champions.js](app-sng-champions.js)|sng-champions|join, updateSettings, open, formPairs, broadcastRoundOnePairs, reset, formTeams, renameTeam, deleteTournament, approve, reject, setReady, setPlaying, remindMatchReady, setMatchScore, setTeamFinalPlayers, setTeamFinalWinner, setTeamRoundWinner, setSinglesPlayers, setTeamSinglesWinner, setWinner, createTournament|poker-auth-changed|
|[app-streams.js](app-streams.js)|cloudflare-stream, livekit-egress, streams-current|||
|[app-table-alert-settings.js](app-table-alert-settings.js)|table-alert-settings|get, search, delete, create|poker-telegram-auth|
|[app-tournament-bet.js](app-tournament-bet.js)|tournament-bet|bet, cancel, close, update_starting_bank, create_player, create, settle|poker-telegram-auth|
|[app-tournament-day.js](app-tournament-day.js)|tournament-reminder, raffles|status|poker-telegram-auth|
|[app-tournament-share.js](app-tournament-share.js)|tournament-share|||
|[app-tracking-links.js](app-tracking-links.js)|tracking-links|||
|[app-transfers.js](app-transfers.js)|transfers|subscribe, create||
|[app-video-lessons-modals.js](app-video-lessons-modals.js)|video-lesson-reviews|delete||
|[app-video-lessons.js](app-video-lessons.js)|yandex-disk-play|||
|[app-view-router.js](app-view-router.js)|analytics, player-hall|get, start-room|poker-telegram-auth, poker:first-play-frame, poker-admin-access|
|[app-villa-darts-online.js](app-villa-darts-online.js)||move, recover-create, challenge, preview, cancel, rematch||
|[app-villa-darts.js](app-villa-darts.js)|board-games|access, equipment, ranking, active||
|[app-visitors-admin.js](app-visitors-admin.js)|player-menu-access, admin-report-shifts, visitors-list||poker-admin-access, poker-telegram-auth|
|[app-visitors-dialogs.js](app-visitors-dialogs.js)|send-bulk, chat-push-admin-send, chat-push-admin-broadcast, visitor-telegram-status, send-to-user|||
|[app-welcome-bonus.js](app-welcome-bonus.js)||check|poker-welcome-claimed, raffle-login, raffle-link, daily-deal-login, daily-deal-link, club-tour-ended, bonus-status-ready, poker-guest-entered, poker-telegram-auth|
