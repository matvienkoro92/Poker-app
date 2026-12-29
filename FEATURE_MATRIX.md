# Two Aces · функциональная матрица

Срез 27643d113. [Обзор](TWO_ACES_PROJECT.md) · [Навигация](APP_MAP.md) · [Сценарии](USER_FLOWS.md)

**Р** — прослеживается реализация. **У** — есть дополнительное условие, конфигурация, доступ по роли или временное окно. **Ч** — код есть, но публичный путь неполный или не подтверждён. **З** — закрыто. **И** — идея без подтверждённого срока. Статус характеризует код, а не здоровье сервиса и не фактическую выдачу наград. Пути с именем обработчика без каталога в последней колонке относятся к `lib/api-handlers/`, если не указан другой каталог.

## Пользовательские возможности

|Область|Статус|Поведение и ограничения|Клиент|Сервер или источник|
|---|---|---|---|---|
|Запуск и навигация|Р|Вкладки, ленивые фрагменты, история, внешнее открытие|app-shell-bootstrap.js, app-view-router.js|index.html, html-fragments/|
|Telegram|У|Подтверждённая среда, сопоставление клубного аккаунта|app-auth.js|auth-telegram.js, lib/account-id.js|
|Код Telegram|У|Внешний вход, повтор и проверка|app-pwa-auth-telegram-code.js|auth-pwa-code.js, auth-telegram-login.js|
|Почта|У|Вход и привязка текущему аккаунту различны|app-pwa-auth-email-login.js, app-profile-email-auth.js|auth-email.js, auth-email-link.js|
|VK PWA|У|Отдельная среда и сессия|app-pwa-auth-mode.js|auth-vk-pwa.js|
|Восстановление|Р|Проверка сессии, обновление, повторный вход|app-pwa-auth-restore.js, app-pwa-auth-session.js|auth-pwa-refresh.js, lib/session-revocation.js|
|Гость и экскурсия|Р|Демо, подсказки, пропуск, возврат к цели|app-club-welcome.js, app-club-tour.js, app-club-hints.js|app-player-hall.js, app-profile.js|
|Poker21|У|Ключ, сверка, обновление, отвязка, ограничения повторов|app-profile-pokerplus.js|pokerplus-bind.js, pokerplus-player.js, pokerplus-unbind.js|
|Установка приложений|Р|Подстраница по площадке, инструкции, копирование и приглашение|app-view-router.js|html-fragments/download.html|
|Новичок|У|Три задания, окно, уровень, первая связь, выдача по маркерам|app-welcome-bonus.js|lib/welcome-bonus.js|
|Дневная покерная рука|У|Бот, право участия, попытка и идемпотентность|app-daily-poker.js|promo.js, lib/daily-poker.js|
|Выиграно игроками|Р|Агрегат на главной, отдельные личные показатели|app-home-daily-total.js|lib/daily-poker-lifetime.js, promo.js|
|Раздачи без билета|У|Целевая серия и минимальный уровень выплаты|app-daily-poker.js|lib/daily-poker.js|
|Промокарты, предсказание|У|Местные счётчики и отдельные правила акций|app-games.js|html-fragments/bonus-game.html, pikhanina.js|
|Расписание|Р|Выбор, подробности и напоминание|app-tournament-day.js, app-tournament-share.js|html-fragments/schedule.html, tournament-reminder.js|
|Ставка на себя|У|Окно приёма, право участвовать, банк, выплата, возврат|app-tournament-bet.js|tournament-bet.js, pokerplus-chips.js|
|Розыгрыши|У|Просмотр, права на вступление, готовность и история|app-raffles.js, app-raffles-public.js|raffles.js, lib/raffle-core.js|
|Приватный кеш|У|Заявка, контакты, посадка и результат по событию|app-private-cash.js|private-cash.js, lib/raffle-cash-seating.js|
|Фрироллы|У|Расписание, доступ и уведомления|app-home-club-info-modals.js|freeroll-reminder-subscribe.js|
|SNG|У|Чемпионы, регистрационные и платёжные условия|app-sng-champions.js|sng-champions.js, lib/sng-entry-payment.js|
|Рейтинг турниров|Р|Сезон, лига, период, игрок, история|app-rating-view.js, app-rating-week-tops.js|app-rating-data-registry.js, сезонные файлы|
|Клубные награды|Р|Витрина, результаты и критерии номинаций|app-club-honors.js|club-honors.js, scripts/generate-club-honors.js|
|Победы и новости|Р|Результаты, реакции, поделиться|app-my-summary.js, app-news-card-export.js|club-news-data.js, app-news-archive-view.js|
|Газета|У|Публикации, комментарии, подписки и планирование|app-home-gazette-comments.js|gazette-article-comments.js, gazette-subscribe.js|
|Отзывы, голосование|У|Право отвечать и ограничения повтора|app-club-reviews.js, app-club-choice-vote.js|club-reviews.js, club-choice-vote.js|
|Профиль|Р|Личный и публичный виды, данные, аватар и настройки|app-profile.js, app-profile-appearance.js|avatar.js, profile-appearance.js|
|Герой|У|Инвентарь, события и коллекционные модели|app-hero-builder.js|profile-hero.js, lib/hero-experience.js|
|Друзья|Р|Связи, визиты, события и присутствие|app-profile-friends.js, app-home-friend-news.js|friends.js, friend-news.js|
|Чат|У|Клубный допуск, личные диалоги и группы|app-chat-club-access.js, app-chat-dialogs.js|chat.js, chat-runtime.js|
|Медиа чата|У|Выбор и загрузка, разрешение микрофона, воспроизведение|app-chat-attachments.js, app-chat-voice-recording.js|chat-image.js, chat-runtime.js|
|Web Push|У|Согласие браузера, поддержка платформы, подписка|app-push.js, sw.js|chat-push-subscribe.js|
|Оповещения столов|У|Выбор событий, подписка, фоновая сверка|app-table-alert-settings.js|table-alert-settings.js, cron-table-subscriptions.js|
|Вилла|У|Свой дом и визит, версия и права записи|app-player-hall.js|player-hall.js, lib/player-hall.js|
|Столик и полки|Р|Интерактивные предметы и экспозиция|app-hall-table.js, app-hall-trophies.js|lib/player-hall.js|
|Компания и гостиная|У|Присутствие, места, приглашения и доступ к играм|app-player-lounge.js, app-lounge-live.js|lib/player-lounge.js|
|Персонаж и одежда|Р|Слои, примерка, фильтры, ручная и автоматическая камера|app-garage-workshop.js|app-garage-catalog.js, lib/player-garage.js|
|Наборы|У|Смешанная доступность, примерка целиком, сохранение с проверкой|app-garage-workshop.js → mountCollection|app-garage-catalog.js → outfitSets|
|Сохранённые образы|Ч|В текущей панели есть текущий сохранённый образ и тематические варианты. Произвольные именованные слоты не подтверждены|app-garage-workshop.js → mountWardrobeFilter|lib/player-garage.js|
|Гараж|У|Транспорт, совместимость и пороги, отдельный редактор деталей|app-garage-3d.js, app-garage-showcase.js|app-garage-catalog.js|
|Импортные автомобили|У|Проверять административный флаг уровня транспорта|app-player-hall.js|app-garage-catalog.js → adminTransport|
|Шахматы и нарды|У|Обучение, компьютер, сеть, соперник и зрители|app-board-games.js|board-games.js, lib/board-games-service.js|
|Бильярд|У|Две дисциплины, комнаты, специальные удары|app-billiards.js|billiards.js, lib/billiards-service.js|
|Игры со ставкой|У|Допуск, резерв, терминальный результат и расчёт|app-game-participation.js|lib/billiards-wagers.js, lib/board-games-wager-rules.js|
|Турниры нард|У|Регистрация, явка, сетка, матчи, уведомления|app-nards-tournaments.js|nards-tournaments.js, lib/nards-tournaments.js|
|Гонки|У|Старт, ввод, воспроизведение и история|app-monkey-race.js|monkey-race.js|
|Последний бай-ин|Ч|Есть отдельный HTML и движки глав. Доступность каждой главы в основном меню не установлена|app-last-buy-in-game.js|app-last-buy-in-chapters.js|
|Город|У|Административная проверка перед запуском|app-city-access.js|city-access.js|
|Cooler Flight|Ч|Клиент запрашивает /api/cooler-flight, обработчик есть, прямой записи в проверенной карте handlers нет. Сетевой режим требует проверки развёртывания|app-cooler-flight.js|cooler-flight.js, cron-cooler-flight.js|
|Дартс|З|Не считать доступной игрой по наличию ассетов|app-villa-darts-menu.js|app-villa-darts-online.js|
|Вращение персонажа|И|Фронтальная композиция. Полноценная круговая модель не подключена|app-garage-catalog.js → renderCharacter|Отдельного контракта нет|
|Уроки и задачи|У|Разрешение на контент, плеер, отзыв и решения|app-video-lessons.js, app-club-tasks.js|video-lesson-reviews.js, yandex-disk-play.js|
|Эквилятор и стартовые руки|Р|Ввод карт, вероятности, выборка и фильтры|app-equilator.js, starting-hands/index.html|starting-hands.js|
|Стримы|Ч|В профиле маркировка разработки, есть код плеера и сервиса эфира|app-streams.js|streams-current.js, livekit-token.js|
|Переводы|У|Роль в заявке и переход по статусу|app-transfers.js|transfers.js, lib/redis-cas.js|
|Касса и выплаты|У|Доступ, состояние провайдера и сверка|app-cashout.js, app-admin-deposits.js|admin-deposits.js, poker21-withdrawals.js|
|Рефералы и ссылки|У|Ссылка, открытие, атрибуция, отчёт|app-referrals-menu.js, app-tracking-links.js|referrals.js, tracking-links.js|
|CRM и аудит|У|Служебное меню, доступы, периоды, сегменты, экспорт|app-player-crm.js, app-visitors-admin.js|player-crm.js, visitors-list.js|
|Смены и рейкбек|У|Служебная отчётность, проверки, расчёты и история|app-admin-reports.js, app-admin-reports-rakeback.js|admin-report-shifts.js|
|Коммуникации|У|Административная проверка и отдельная политика групп|app-admin-broadcast-reports.js|send-bulk.js, send-to-user.js, lib/telegram-group-policy.js|

## Что означает «запланировано»

Включены явные ограничения и заготовки, наблюдаемые в коде. Публичный запуск города, поддержка произвольного числа сохранённых образов и полноценное вращение не подтверждены обязательствами или датами. Видимость кнопки и готовность серверного процесса проверяются отдельно.

## Условные обозначения технических таблиц

Списки получены статически. Прямые импорты не раскрывают транзитивные проверки. Колонка ветвей содержит также значения mode и case, поэтому не является списком разрешённых запросов. Прочерк или пустая ячейка означают отсутствие извлечённого литерала. Особые случаи — алиасы маршрутов, делегирование внутри chat.js и отдельный серверный файл для webhook. Не делать вывод об открытом доступе по пустой колонке проверок.



## Клиентские модули

|Файл|Прямое упоминание в HTML|API или точки чтения|
|---|---|---|
|[app-admin-bonuses.js](app-admin-bonuses.js)|index.html|admin|
|[app-admin-broadcast-reports.js](app-admin-broadcast-reports.js)|проверить загрузчик / импорт|closeModal, openModal|
|[app-admin-deposits-parser.js](app-admin-deposits-parser.js)|index.html|money, normalizePhone, phoneError, walletError|
|[app-admin-deposits.js](app-admin-deposits.js)|index.html|admin-deposits, raffles|
|[app-admin-game-stats.js](app-admin-game-stats.js)|проверить загрузчик / импорт|openAdminGameStats|
|[app-admin-menu-password.js](app-admin-menu-password.js)|index.html|admin-menu-access|
|[app-admin-reports-calculations-logic.js](app-admin-reports-calculations-logic.js)|проверить загрузчик / импорт|admin-report-shifts, player-crm, promo|
|[app-admin-reports-calculations.js](app-admin-reports-calculations.js)|проверить загрузчик / импорт|openRakebackTotalsFromCalculations, closeDateCalendar, bindList, bind, openRakebackOverlay|
|[app-admin-reports-form-logic.js](app-admin-reports-form-logic.js)|проверить загрузчик / импорт|admin-report-shifts|
|[app-admin-reports-form.js](app-admin-reports-form.js)|проверить загрузчик / импорт|bind|
|[app-admin-reports-legacy.js](app-admin-reports-legacy.js)|проверить загрузчик / импорт|admin-report-shifts|
|[app-admin-reports-rakeback-data.js](app-admin-reports-rakeback-data.js)|проверить загрузчик / импорт|ресурс / инициализация|
|[app-admin-reports-rakeback.js](app-admin-reports-rakeback.js)|проверить загрузчик / импорт|admin-report-shifts|
|[app-admin-reports-sent.js](app-admin-reports-sent.js)|проверить загрузчик / импорт|admin-report-shifts|
|[app-admin-reports-tabs.js](app-admin-reports-tabs.js)|проверить загрузчик / импорт|open, bind|
|[app-admin-reports.js](app-admin-reports.js)|index.html|pokerplus-club-league-data, pokerplus-chip-logs|
|[app-analytics.js](app-analytics.js)|index.html|analytics|
|[app-api-tracking.js](app-api-tracking.js)|index.html|tracking-link-hit, tracking-link-event, share-button-stats, visit|
|[app-auth-debug.js](app-auth-debug.js)|index.html|bind|
|[app-auth.js](app-auth.js)|city-play.html, index.html, last-buy-in.html|chat-image|
|[app-bicycle-catalog.js](app-bicycle-catalog.js)|index.html|level, catalog, normalize, view|
|[app-bicycle-workshop.js](app-bicycle-workshop.js)|index.html|mountTransport|
|[app-billiards-access.js](app-billiards-access.js)|billiards-play.html|billiards|
|[app-billiards-cues.js](app-billiards-cues.js)|index.html|unlocked, available, paintPreview, fit|
|[app-billiards-equipment-sync.js](app-billiards-equipment-sync.js)|index.html|key, cached, remember|
|[app-billiards-overlay.js](app-billiards-overlay.js)|billiards-play.html|fitViewport|
|[app-billiards-replay-worker.js](app-billiards-replay-worker.js)|проверить загрузчик / импорт|Z, N, F, ye|
|[app-billiards-tables.js](app-billiards-tables.js)|index.html|available|
|[app-billiards.js](app-billiards.js)|billiards-play.html|billiards, player-hall|
|[app-board-games-worker.js](app-board-games-worker.js)|проверить загрузчик / импорт|kn, yn, Sn, En|
|[app-board-games.js](app-board-games.js)|board-games-play.html|billiards, board-games|
|[app-cashout.js](app-cashout.js)|index.html|getMskMinutes, updateCashoutManager|
|[app-chat-attachments.js](app-chat-attachments.js)|index.html|closeGeneralAttachDropdown, closePersonalAttachDropdown|
|[app-chat-auth-guard.js](app-chat-auth-guard.js)|index.html|pokerReadChatMessageSoundEnabled, pokerGetChatMessageNotificationAudio, pokerPlayChatMessageNotificationToneFallback, pokerPlayChatMessageNotificationSound|
|[app-chat-bootstrap-prefetch.js](app-chat-bootstrap-prefetch.js)|index.html|chat|
|[app-chat-bootstrap.js](app-chat-bootstrap.js)|index.html|pokerUpdateChatAdminShiftOnline, initChatBootstrap, chatBootstrapIsChatViewActive, updateAdminShiftOnline|
|[app-chat-club-access.js](app-chat-club-access.js)|index.html|chat|
|[app-chat-club-gate.js](app-chat-club-gate.js)|index.html|chat|
|[app-chat-composer-core.js](app-chat-composer-core.js)|index.html|mountChatComposer|
|[app-chat-composer-send.js](app-chat-composer-send.js)|index.html|bindChatSendTap, bindChatComposerInputEvents, bindInitialComposerInputEvents, bindPersonalTouchSendFallback|
|[app-chat-contact-swipe-actions.js](app-chat-contact-swipe-actions.js)|index.html|friends|
|[app-chat-contacts-loader.js](app-chat-contacts-loader.js)|index.html|chat|
|[app-chat-contacts-render.js](app-chat-contacts-render.js)|index.html|chatContactsRenderEscapeHtml, chatContactsNormalizeLegacyLabel, chatContactsStatusFishLevel, chatContactsStatusFishIconHtml|
|[app-chat-context-menu.js](app-chat-context-menu.js)|index.html|chat|
|[app-chat-conversation-shell.js](app-chat-conversation-shell.js)|index.html|showList, showConv|
|[app-chat-dialog-actions.js](app-chat-dialog-actions.js)|index.html|users|
|[app-chat-dialog-preview.js](app-chat-dialog-preview.js)|index.html|chat|
|[app-chat-dialogs-meta.js](app-chat-dialogs-meta.js)|index.html|initChatDialogsMeta, updateClubChatPendingBadge, updateDialogUnreadBadges, updateClubChatPreview|
|[app-chat-dialogs.js](app-chat-dialogs.js)|index.html|friends|
|[app-chat-edit-delete-ui.js](app-chat-edit-delete-ui.js)|index.html|startChatEdit|
|[app-chat-emoji-picker.js](app-chat-emoji-picker.js)|index.html|bindEmojiButton, toggleEmojiPicker, startLongPress|
|[app-chat-friend-actions.js](app-chat-friend-actions.js)|index.html|friends|
|[app-chat-general-loader.js](app-chat-general-loader.js)|index.html|chat|
|[app-chat-general-sender.js](app-chat-general-sender.js)|index.html|chat|
|[app-chat-group-add-members.js](app-chat-group-add-members.js)|index.html|users, chat|
|[app-chat-group-create.js](app-chat-group-create.js)|index.html|users, chat|
|[app-chat-group-info.js](app-chat-group-info.js)|index.html|chat|
|[app-chat-group-pickers.js](app-chat-group-pickers.js)|index.html|friends|
|[app-chat-guest-gate.js](app-chat-guest-gate.js)|index.html|bindGuestAuthButton|
|[app-chat-header-avatar.js](app-chat-header-avatar.js)|index.html|initChatHeaderAvatarRuntime, applyConvGroupDescription, setChatConvTitleFish, syncChatConvTitleMetaVisibility|
|[app-chat-identity-formatters.js](app-chat-identity-formatters.js)|index.html|resolveMyChatMemberId, resolveMyChatDisplayName, escapeHtml, linkTgUsernames|
|[app-chat-keyboard-debug.js](app-chat-keyboard-debug.js)|index.html|initChatKeyboardDebugRuntime, value, getChatActiveTab, getGeneralView|
|[app-chat-keyboard-dock-composer-layout.js](app-chat-keyboard-dock-composer-layout.js)|index.html|initChatKeyboardDockComposerLayout, isChatThreadComposerKeyboardDom, isHardDisabledChatComposerFlowTarget, hardDisableChatComposerViewportLift|
|[app-chat-keyboard-dock-foundation.js](app-chat-keyboard-dock-foundation.js)|index.html|initChatKeyboardDockFoundation, getVisibleMessagesEl, clearChatMessagesKeyboardPad, hardResetTelegramChatMessagesKeyboardPad|
|[app-chat-keyboard-dock-lifecycle.js](app-chat-keyboard-dock-lifecycle.js)|index.html|initChatKeyboardDockLifecycle, isIosPwaChatThreadLifecycleDockActive, suspendIosPwaChatThreadDockForPageLifecycle, resumeIosPwaChatThreadDockAfterPageLifecycle|
|[app-chat-keyboard-dock-math.js](app-chat-keyboard-dock-math.js)|index.html|pokerChatClampNumber, pokerChatVisualViewportMetrics, pokerChatFallbackInsetMetrics, pokerChatViewportCoverMetrics|
|[app-chat-keyboard-dock-viewport-events.js](app-chat-keyboard-dock-viewport-events.js)|index.html|bindChatComposerKeyboardEvents|
|[app-chat-keyboard-dock.js](app-chat-keyboard-dock.js)|index.html|initChatKeyboardDockRuntime, mergeChatKeyboardDockRuntime|
|[app-chat-keyboard-overlay.js](app-chat-keyboard-overlay.js)|index.html|closeTelegramIosComposeOverlay, openTelegramIosComposeOverlay, submitTelegramIosComposeOverlay, bindTelegramIosComposeOverlayGate|
|[app-chat-keyboard.js](app-chat-keyboard.js)|index.html|pokerIsActiveIosPwaChatComposerKeyboard, pokerGetIosPwaChatComposerCandidate, pokerIsIosPwaChatComposerOpeningProtected, pokerRepairClosedChatComposerRestingState|
|[app-chat-lifecycle.js](app-chat-lifecycle.js)|index.html|chat|
|[app-chat-media-layout.js](app-chat-media-layout.js)|index.html|initChatMediaLayoutRuntime, resizeImage, jpegBase64Len, encodeUnderLimit|
|[app-chat-message-builders.js](app-chat-message-builders.js)|index.html|initChatMessageBodyBuilders, buildGeneralMessagesBodyHtml, getPersonalReceiptState, buildPersonalMessagesBodyHtml|
|[app-chat-message-render-helpers.js](app-chat-message-render-helpers.js)|index.html|stableReactionsSignaturePart, generalMessagesSignature, chatMessagesTailSignature, generalRenderSignature|
|[app-chat-message-render-runtime.js](app-chat-message-render-runtime.js)|index.html|chat|
|[app-chat-open-peer-hydrate.js](app-chat-open-peer-hydrate.js)|index.html|users|
|[app-chat-open-shell.js](app-chat-open-shell.js)|index.html|openClubChat, openClubChatShell, openPushDmImmediate, openConvFromDialogs|
|[app-chat-outgoing-helpers.js](app-chat-outgoing-helpers.js)|index.html|initChatOutgoingHelpers, chatCloneRetryPayload, buildChatFailedActionsHtml, attachFailedChatActions|
|[app-chat-overscroll-debug.js](app-chat-overscroll-debug.js)|index.html|initChatOverscrollDebugRuntime, shouldShowChatKeyboardDebugPanelSafe, logChatKeyboardDebugSafe, getDep|
|[app-chat-personal-loader.js](app-chat-personal-loader.js)|index.html|chat|
|[app-chat-personal-sender.js](app-chat-personal-sender.js)|index.html|chat|
|[app-chat-polling.js](app-chat-polling.js)|index.html|chat|
|[app-chat-prefetch.js](app-chat-prefetch.js)|index.html|chat|
|[app-chat-presence-typing.js](app-chat-presence-typing.js)|index.html|chat|
|[app-chat-push-open.js](app-chat-push-open.js)|index.html|initChatPushOpenHandlers|
|[app-chat-reactions.js](app-chat-reactions.js)|index.html|chat, users|
|[app-chat-render-utils.js](app-chat-render-utils.js)|index.html|chatListRowNormalizedName, pokerNormalizeLegacyAccountLabel, chatContactMatchesFriendSet, pokerSanitizeContactsPayloadForUi|
|[app-chat-reply-retry-glue.js](app-chat-reply-retry-glue.js)|index.html|initChatReplyRetryGlue|
|[app-chat-roster-ui.js](app-chat-roster-ui.js)|index.html|syncClubChatRosterUi|
|[app-chat-scroll-bottom.js](app-chat-scroll-bottom.js)|index.html|initChatScrollBottom, getChatActiveTab, isChatPhysicalKeyboardContextSafe, chatMessagesBottomGap|
|[app-chat-self-pins.js](app-chat-self-pins.js)|index.html|bindChatPinnedBarNavigate|
|[app-chat-storage.js](app-chat-storage.js)|index.html|pokerTrimChatDiskMessages, pokerWriteGeneralSnapshotToDisk, pokerTryReadGeneralSnapshotFromDisk, pokerWritePersonalPeerSnapshotToDisk|
|[app-chat-tab-dialog-shell.js](app-chat-tab-dialog-shell.js)|index.html|showDialogs|
|[app-chat-templates.js](app-chat-templates.js)|index.html|saveTemplates, openTemplatesModal, closeTemplatesModal, showTemplatesMenu|
|[app-chat-unread.js](app-chat-unread.js)|index.html|pokerSyncPwaAppIconUnreadBadge, pokerChatUnreadNumber, pokerChatUnreadDisplay, updateChatNavDot|
|[app-chat-user-modal.js](app-chat-user-modal.js)|index.html|users, profile-wall, profile-event-feedback, chat, raffles, club-choice-vote, respect, friends, referrals, club-guestbook, tournament-bet, achievement-notifications, avatar|
|[app-chat-utils.js](app-chat-utils.js)|index.html|normalizePeerIdForChat, pokerChatMessageTimeMs, pokerChatMessageIsNewerThanViewed, peerChatIdsEqual|
|[app-chat-view-glue.js](app-chat-view-glue.js)|index.html|users, chat|
|[app-chat-voice-media.js](app-chat-voice-media.js)|index.html|bindChatVoicePlaybackSpeed|
|[app-chat-voice-recording.js](app-chat-voice-recording.js)|index.html|startVoiceTimer, startRecording|
|[app-city-access.js](app-city-access.js)|city-play.html|ресурс / инициализация|
|[app-city-game.js](app-city-game.js)|проверить загрузчик / импорт|player-hall|
|[app-city-launch.js](app-city-launch.js)|city-play.html, index.html, last-buy-in.html|city-access|
|[app-city-map-routes.js](app-city-map-routes.js)|last-buy-in.html|ресурс / инициализация|
|[app-click-sound.js](app-click-sound.js)|index.html|pokerIsClickSoundMuted, pokerSetClickSoundMuted, isDisabled, clickSoundTarget|
|[app-club-choice-vote.js](app-club-choice-vote.js)|index.html|club-choice-vote|
|[app-club-hints.js](app-club-hints.js)|index.html|close, show|
|[app-club-honors.js](app-club-honors.js)|index.html|player-hall, club-honors|
|[app-club-reviews.js](app-club-reviews.js)|index.html|club-reviews, avatar|
|[app-club-social.js](app-club-social.js)|index.html|player-hall|
|[app-club-tasks.js](app-club-tasks.js)|index.html|saveClubTasksPlannerItems, saveClubTasksPlannerDomOrder, startClubTasksPlannerDrag, bindClubTasksPlannerDrag|
|[app-club-tour.js](app-club-tour.js)|index.html|raffle-subscribe|
|[app-club-welcome.js](app-club-welcome.js)|index.html|users|
|[app-cooler-flight-engine.js](app-cooler-flight-engine.js)|last-buy-in.html|random, create, routeAt, step|
|[app-cooler-flight.js](app-cooler-flight.js)|проверить загрузчик / импорт|cooler-flight|
|[app-daily-poker.js](app-daily-poker.js)|index.html|promo, daily-poker-reminder|
|[app-equilator.js](app-equilator.js)|index.html|closeRangePanel, openPicker, closePicker|
|[app-friend-affinity.js](app-friend-affinity.js)|index.html|accountKey, peerId, read, score|
|[app-game-participation.js](app-game-participation.js)|проверить загрузчик / импорт|billiards|
|[app-game-touch-guard.js](app-game-touch-guard.js)|index.html, last-buy-in.html, monkey-race-play.html|gameTarget, suppress|
|[app-game-viewport.js](app-game-viewport.js)|board-games-play.html|fit|
|[app-games.js](app-games.js)|index.html|pikhanina|
|[app-garage-3d.js](app-garage-3d.js)|проверить загрузчик / импорт|pi, Bt, vc, fa|
|[app-garage-catalog.js](app-garage-catalog.js)|city-play.html, index.html, monkey-race-play.html|savedLoadout, switchChassis|
|[app-garage-radio.js](app-garage-radio.js)|city-play.html, index.html|save, toggleMusic|
|[app-garage-showcase.js](app-garage-showcase.js)|index.html|player-hall, users|
|[app-garage-workshop.js](app-garage-workshop.js)|index.html|showRewards, mountCollection, mountDrawer, toggle, selected|
|[app-hall-card-pick.js](app-hall-card-pick.js)|index.html|save|
|[app-hall-fame.js](app-hall-fame.js)|index.html|users, public-player-directory, club-calendar-events, club-choice-vote, referrals, billiards, board-games|
|[app-hall-table.js](app-hall-table.js)|index.html|hall-card-pick|
|[app-hall-trophies.js](app-hall-trophies.js)|city-play.html, index.html|key, existingFamily, family, forTournament|
|[app-hero-builder.js](app-hero-builder.js)|index.html|profile-hero|
|[app-home-club-info-modals.js](app-home-club-info-modals.js)|index.html|profile-event-feedback, club-guestbook|
|[app-home-cups.js](app-home-cups.js)|index.html|player-hall|
|[app-home-daily-poker.js](app-home-daily-poker.js)|index.html|promo|
|[app-home-daily-total.js](app-home-daily-total.js)|index.html|promo|
|[app-home-deeplinks.js](app-home-deeplinks.js)|index.html|users|
|[app-home-friend-news.js](app-home-friend-news.js)|index.html|chat-push-subscribe, friend-news, users, club-cash-replay, profile-event-feedback, promo, club-choice-vote, raffles, profile-wall|
|[app-home-gazette-comments.js](app-home-gazette-comments.js)|index.html|gazette-article-comments|
|[app-home-gazette-tasks.js](app-home-gazette-tasks.js)|index.html|gazette-manual-subscribers, gazette-subscribe, gazette-article-comments, rating-subscribe|
|[app-home-init.js](app-home-init.js)|index.html|users, raffles|
|[app-home-jackpot-guide.js](app-home-jackpot-guide.js)|index.html|openGuide|
|[app-home-media.js](app-home-media.js)|index.html|showGallerySlide, openSingle, openGallery, openGalleryFromNodeList, closeLightbox|
|[app-home-month.js](app-home-month.js)|index.html|club-honors|
|[app-home-planner-access.js](app-home-planner-access.js)|index.html|initHomePlannerAccessRuntime, getPlannerTelegramUser, plannerAuthUsernameLower, plannerAuthEmailLower|
|[app-home-planner-editor.js](app-home-planner-editor.js)|index.html|gazette-editor-planner|
|[app-home-planner-runtime.js](app-home-planner-runtime.js)|index.html|closeHeaderMoreMenu|
|[app-home-planner.js](app-home-planner.js)|index.html|ресурс / инициализация|
|[app-home-tasks.js](app-home-tasks.js)|index.html|openPartnership, closePartnership, saveMttProgress, showTask, bindOptions|
|[app-home-vpn-proxy-modal.js](app-home-vpn-proxy-modal.js)|index.html|gazette-article-comments|
|[app-home-widgets-bootstrap.js](app-home-widgets-bootstrap.js)|index.html|club-choice-vote|
|[app-html-fragments.js](app-html-fragments.js)|index.html|startPublicQueues, start, openAdminReportSentShell, bindAdminReportRakebackShellPlaceholder, openAdminReportRakebackShell|
|[app-last-buy-in-campaign-engine.js](app-last-buy-in-campaign-engine.js)|last-buy-in.html|clamp, create, sonicFinalRoute, missclickCoastRoute|
|[app-last-buy-in-campaign-game.js](app-last-buy-in-campaign-game.js)|last-buy-in.html|openBooth, showPause|
|[app-last-buy-in-chapters.js](app-last-buy-in-chapters.js)|last-buy-in.html|ресурс / инициализация|
|[app-last-buy-in-comic-engine.js](app-last-buy-in-comic-engine.js)|last-buy-in.html|clamp, panel, create, hit|
|[app-last-buy-in-comic-game.js](app-last-buy-in-comic-game.js)|last-buy-in.html|prepareComicArt, waitForComicImage, finish, failed|
|[app-last-buy-in-engine.js](app-last-buy-in-engine.js)|last-buy-in.html|enterRomaRoom|
|[app-last-buy-in-game.js](app-last-buy-in-game.js)|last-buy-in.html|showBrothersIntro, toggle|
|[app-last-buy-in-gucci-engine.js](app-last-buy-in-gucci-engine.js)|last-buy-in.html|clamp, create, completed, target|
|[app-last-buy-in-gucci-game.js](app-last-buy-in-gucci-game.js)|last-buy-in.html|box, ellipse, text, paint|
|[app-last-buy-in-hidden-engine.js](app-last-buy-in-hidden-engine.js)|last-buy-in.html|create, nextStage, step, hit|
|[app-last-buy-in-hidden-game.js](app-last-buy-in-hidden-game.js)|last-buy-in.html|renderItems, transform, update, frame|
|[app-last-buy-in-lunapark.js](app-last-buy-in-lunapark.js)|last-buy-in.html|persist, cleanup|
|[app-last-buy-in-park-art.js](app-last-buy-in-park-art.js)|last-buy-in.html|surface, noise, painter, P|
|[app-last-buy-in-park-engine.js](app-last-buy-in-park-engine.js)|last-buy-in.html|clamp, create, connected, edges|
|[app-last-buy-in-park-game.js](app-last-buy-in-park-game.js)|last-buy-in.html|save|
|[app-last-buy-in-poker-engine.js](app-last-buy-in-poker-engine.js)|last-buy-in.html|next, init, step|
|[app-last-buy-in-race-3d.js](app-last-buy-in-race-3d.js)|проверить загрузчик / импорт|player-hall|
|[app-last-buy-in-race-engine.js](app-last-buy-in-race-engine.js)|last-buy-in.html|cityDistance, road, riverbank, district|
|[app-last-buy-in-story.js](app-last-buy-in-story.js)|last-buy-in.html|startMusic, saveRun, selectMapChapter, startChapter, enterStory|
|[app-last-buy-in-tanks-engine.js](app-last-buy-in-tanks-engine.js)|last-buy-in.html|random, create, baseCells, stage|
|[app-last-buy-in-td-data.js](app-last-buy-in-td-data.js)|last-buy-in.html|ресурс / инициализация|
|[app-last-buy-in-td-engine.js](app-last-buy-in-td-engine.js)|last-buy-in.html|start|
|[app-last-buy-in-td-game.js](app-last-buy-in-td-game.js)|last-buy-in.html|save, closeModal|
|[app-last-buy-in-victory-scenes.js](app-last-buy-in-victory-scenes.js)|last-buy-in.html|ресурс / инициализация|
|[app-lazy-loader.js](app-lazy-loader.js)|index.html|raffles|
|[app-link-stats.js](app-link-stats.js)|link-stats.html|tracking-category-access|
|[app-living-board-preview.js](app-living-board-preview.js)|проверить загрузчик / импорт|PokerLivingBoardPreview, X, Y, ht|
|[app-lounge-live.js](app-lounge-live.js)|index.html|start|
|[app-monkey-race-campaign.js](app-monkey-race-campaign.js)|monkey-race-play.html|enterBoss|
|[app-monkey-race-engine.js](app-monkey-race-engine.js)|index.html, last-buy-in.html, monkey-race-play.html|random, create, step, replay|
|[app-monkey-race.js](app-monkey-race.js)|index.html, monkey-race-play.html|monkey-race|
|[app-my-summary.js](app-my-summary.js)|index.html|club-reviews|
|[app-nards-tournaments.js](app-nards-tournaments.js)|nards-tournaments.html|nards-tournaments|
|[app-navigation-scroll.js](app-navigation-scroll.js)|index.html|bindPanelScrollIntent|
|[app-network.js](app-network.js)|index.html|auth-pwa-refresh|
|[app-news-archive-view.js](app-news-archive-view.js)|index.html|clubSngWinnerPosts, name, clubAchievementPosts, rub|
|[app-news-card-export.js](app-news-card-export.js)|index.html|fitClubNewsShareText, apply, fits, shareClubNewsCard|
|[app-news-reaction-dialogs.js](app-news-reaction-dialogs.js)|index.html|showReactionUsers, openReactionPicker|
|[app-play-flow.js](app-play-flow.js)|index.html|show|
|[app-player-crm-charts.js](app-player-crm-charts.js)|проверить загрузчик / импорт|showChartTooltip|
|[app-player-crm-formatters.js](app-player-crm-formatters.js)|index.html|pokerPlayerCrmEsc, pokerPlayerCrmMoney, pokerPlayerCrmPct, pokerPlayerCrmIntFmt|
|[app-player-crm-periods.js](app-player-crm-periods.js)|index.html|selectedPeriodRange|
|[app-player-crm-registrations.js](app-player-crm-registrations.js)|index.html|closeRegistrationModal, closePokerPlusModal, closeVisitsModal|
|[app-player-crm-reports.js](app-player-crm-reports.js)|index.html|initPlayerCrmReportsRuntime, channelLabel, copyTextToClipboard, notifyCrmSend|
|[app-player-crm-runtime-core.js](app-player-crm-runtime-core.js)|index.html|admin-report-shifts, tracking-category-access, tracking-links, player-crm, promo|
|[app-player-crm-runtime.js](app-player-crm-runtime.js)|index.html|currentVersion, coreSrc, findCoreScript, isCoreReady|
|[app-player-crm-stats.js](app-player-crm-stats.js)|index.html|initPlayerCrmStatsRuntime, renderStats, hasPeriodDate, currentValue|
|[app-player-crm-viewport-shell.js](app-player-crm-viewport-shell.js)|index.html|initPlayerCrmViewportShellRuntime, stableViewportHeight, add, syncCrmViewportShell|
|[app-player-crm.js](app-player-crm.js)|index.html|ресурс / инициализация|
|[app-player-hall-equipment.js](app-player-hall-equipment.js)|index.html|billiards|
|[app-player-hall.js](app-player-hall.js)|index.html|player-hall, board-games|
|[app-player-lounge.js](app-player-lounge.js)|index.html|roster, avatar, preloadCharacters, liveState|
|[app-popstate-recovery.js](app-popstate-recovery.js)|index.html|ресурс / инициализация|
|[app-portrait-effects.js](app-portrait-effects.js)|index.html|sync, scan, resume|
|[app-private-cash.js](app-private-cash.js)|index.html|private-cash|
|[app-profile-appearance.js](app-profile-appearance.js)|index.html|profile-appearance|
|[app-profile-avatar-cache.js](app-profile-avatar-cache.js)|index.html|avatar|
|[app-profile-avatar.js](app-profile-avatar.js)|index.html|avatar|
|[app-profile-detail-modals.js](app-profile-detail-modals.js)|index.html|closeProfileMonthStory, openProfileMonthStory, closeProfileFishCollectionModal, openProfileFishCollectionModal, closeProfilePointsInfoModal|
|[app-profile-email-auth.js](app-profile-email-auth.js)|index.html|auth-email-link|
|[app-profile-friends.js](app-profile-friends.js)|index.html|friends, users|
|[app-profile-hero.js](app-profile-hero.js)|index.html|closeProfileNameEditor, openProfileNameEditor|
|[app-profile-pokerplus.js](app-profile-pokerplus.js)|index.html|users, pokerplus-player, pokerplus-bind, pokerplus-unbind|
|[app-profile-shows.js](app-profile-shows.js)|index.html|initPokerShowsPlayer|
|[app-profile-user-info.js](app-profile-user-info.js)|index.html|users|
|[app-profile.js](app-profile.js)|index.html|profile-wall, users, raffles, user, respect|
|[app-push.js](app-push.js)|index.html|chat-push-subscribe|
|[app-pwa-auth-email-login.js](app-pwa-auth-email-login.js)|index.html|auth-email|
|[app-pwa-auth-entry-screen.js](app-pwa-auth-entry-screen.js)|index.html|mountPwaEmailLogin, mountPwaUsernameCodeLogin, mountAuthEnterButtons, mountPwaStandaloneEnterButton, mountMiniAppAuthEnterButtons|
|[app-pwa-auth-i18n.js](app-pwa-auth-i18n.js)|index.html|pokerPwaAuthI18nPack, pokerPwaAuthText|
|[app-pwa-auth-keyboard-lift.js](app-pwa-auth-keyboard-lift.js)|index.html|initPwaAuthVisualViewportLift, revealFocusedField, syncPwaAuthVvInset, detachVv|
|[app-pwa-auth-language-ui.js](app-pwa-auth-language-ui.js)|index.html|bindLocaleButton|
|[app-pwa-auth-mode.js](app-pwa-auth-mode.js)|index.html|initPwaAuthModeRuntime, getTelegramWebAppNow, isPwaStandaloneMode, isPwaStandaloneAuth|
|[app-pwa-auth-overlay.js](app-pwa-auth-overlay.js)|index.html|showPwaAuthScreen, showIdentifyingMini, openOverlayAuthEntryScreen|
|[app-pwa-auth-restore.js](app-pwa-auth-restore.js)|index.html|initPwaAuthRestoreRuntime, shouldKeepGuestMode, restoreSavedPwaAuthBeforeGate, attemptPwaSideAuthRestore|
|[app-pwa-auth-runtime.js](app-pwa-auth-runtime.js)|index.html|auth-telegram, auth-vk-pwa, telegram-bot-info, auth-telegram-login|
|[app-pwa-auth-session.js](app-pwa-auth-session.js)|index.html|closeOnce|
|[app-pwa-auth-telegram-code.js](app-pwa-auth-telegram-code.js)|index.html|auth-pwa-code|
|[app-pwa-auth.js](app-pwa-auth.js)|index.html|ресурс / инициализация|
|[app-pwa-open-handlers.js](app-pwa-open-handlers.js)|index.html|showMsg|
|[app-raffles-active-view.js](app-raffles-active-view.js)|index.html|initRafflesActiveViewRuntime, splitRaffleCardHeadingText, setRaffleCardHeadingText, raffleActiveViewIsKnockoutTicketCard|
|[app-raffles-admin-create.js](app-raffles-admin-create.js)|index.html|raffles|
|[app-raffles-broadcast.js](app-raffles-broadcast.js)|index.html|raffles, raffle-manual-subscribers|
|[app-raffles-completed.js](app-raffles-completed.js)|index.html|raffles|
|[app-raffles-formatters.js](app-raffles-formatters.js)|index.html|pokerRafflesFormatCountdown, pokerRafflesEscapeHtml, pokerRafflesNormalizeTelegramLogin, pokerRafflesLooksLikeTelegramLogin|
|[app-raffles-public.js](app-raffles-public.js)|index.html|raffles|
|[app-raffles-share.js](app-raffles-share.js)|index.html|showRafflesCopyFeedback, showRafflesCopyResult, bindRafflesCopyButton|
|[app-raffles-subscribe.js](app-raffles-subscribe.js)|index.html|raffle-subscribe, raffle-tournament-push|
|[app-raffles.js](app-raffles.js)|index.html|raffles, raffle-manual-subscribers|
|[app-rating-core.js](app-rating-core.js)|index.html|deploy-hook|
|[app-rating-data-registry.js](app-rating-data-registry.js)|index.html|pokerRatingGetSpringTournamentsByDate, pokerRatingGetSpringImagesByLeague, pokerIsSeptemberRatingView, pokerRatingGetSeptemberTournamentsByDate|
|[app-rating-spring-runtime.js](app-rating-spring-runtime.js)|index.html|showWeekShareFeedback, bindSpringRatingWeekShareButtons, bindSpringRatingWeekMoreButtons, openSpringRatingInfoModal, closeSpringRatingInfoModal|
|[app-rating-spring-season.js](app-rating-spring-season.js)|index.html|ресурс / инициализация|
|[app-rating-summer-runtime.js](app-rating-summer-runtime.js)|index.html|isSummerRatingMode, getSummerRatingTournamentsByDate, getSummerRatingImagesByLeague|
|[app-rating-summer-season.js](app-rating-summer-season.js)|index.html|ресурс / инициализация|
|[app-rating-view-adapter.js](app-rating-view-adapter.js)|index.html|users|
|[app-rating-view.js](app-rating-view.js)|index.html|initSpringRatingLeagueTabs, updateSpringRatingPromoDateFromVar|
|[app-rating-week-tops.js](app-rating-week-tops.js)|index.html|rating-manual-subscribers, rating-manual|
|[app-rating-winter-runtime.js](app-rating-winter-runtime.js)|index.html|getWinterRatingCounters|
|[app-rating.js](app-rating.js)|index.html|openAutumnRating2025Modal, closeAutumnRating2025Modal, openSpringRating2024Modal, closeSpringRating2024Modal, openSummerRating2024Modal|
|[app-referrals-menu.js](app-referrals-menu.js)|index.html|referrals|
|[app-scooter-catalog.js](app-scooter-catalog.js)|index.html|level, catalog, normalize, view|
|[app-section-views.js](app-section-views.js)|index.html|section-views|
|[app-share-stats.js](app-share-stats.js)|index.html|share-button-stats|
|[app-shared-helpers.js](app-shared-helpers.js)|index.html|pokerPushOpenDebug, pokerPushOpenSetCaller, pokerPushOpenConsumeCaller, pokerPushOpenStateDebug|
|[app-shell-bootstrap.js](app-shell-bootstrap.js)|index.html|tryInitWinterRatingLightboxEarly, pokerRunShellReadyBootstrap, pokerRefreshRaffleBadgeSoon, pokerTrackVisitorOnceWithTelegramIdFix|
|[app-shell-layout.js](app-shell-layout.js)|index.html|pokerTelegramAllowsAutoFullscreen, pokerApplyAppTopPadding, pokerApplyTelegramTopClearance, pokerApplyBottomTabbarPad|
|[app-sng-champions.js](app-sng-champions.js)|index.html|sng-champions|
|[app-streams.js](app-streams.js)|index.html|cloudflare-stream, livekit-egress, streams-current|
|[app-table-alert-settings.js](app-table-alert-settings.js)|index.html|table-alert-settings|
|[app-tournament-bet.js](app-tournament-bet.js)|index.html|tournament-bet|
|[app-tournament-day.js](app-tournament-day.js)|index.html|tournament-reminder, raffles|
|[app-tournament-history.js](app-tournament-history.js)|index.html|showDate, openHistory, showTournament|
|[app-tournament-share.js](app-tournament-share.js)|index.html|tournament-share|
|[app-tracking-links.js](app-tracking-links.js)|index.html|tracking-links|
|[app-transfers.js](app-transfers.js)|index.html|transfers|
|[app-updates.js](app-updates.js)|index.html|initUpdatesBlock, escapeHtml, render|
|[app-video-lessons-modals.js](app-video-lessons-modals.js)|index.html|video-lesson-reviews|
|[app-video-lessons.js](app-video-lessons.js)|index.html|yandex-disk-play|
|[app-view-router.js](app-view-router.js)|index.html|analytics, player-hall|
|[app-villa-darts-menu.js](app-villa-darts-menu.js)|проверить загрузчик / импорт|mountDartsMenu|
|[app-villa-darts-online.js](app-villa-darts-online.js)|проверить загрузчик / импорт|launch, join, leave|
|[app-villa-darts.js](app-villa-darts.js)|проверить загрузчик / импорт|board-games|
|[app-villa-entry.js](app-villa-entry.js)|index.html|ресурс / инициализация|
|[app-visitor-id.js](app-visitor-id.js)|index.html|randomInstallationId, createFallbackInstallationIdRuntime, getInstallationId, createFallbackVisitorIdRuntime|
|[app-visitors-admin.js](app-visitors-admin.js)|index.html|player-menu-access, admin-report-shifts, visitors-list|
|[app-visitors-dialogs.js](app-visitors-dialogs.js)|index.html|send-bulk, chat-push-admin-send, chat-push-admin-broadcast, visitor-telegram-status, send-to-user|
|[app-webview-keyboard.js](app-webview-keyboard.js)|index.html|isTelegramIosKeyboardRootLockCapable, getTelegramIosKeyboardRootLockScrollPorts, getTelegramIosKeyboardRootShiftPx, syncTelegramIosKeyboardRootLockOffsetVar|
|[app-welcome-bonus.js](app-welcome-bonus.js)|index.html|openTab|
|[app.js](app.js)|index.html|ресурс / инициализация|


## Серверные входы и условия

|Маршрут|Обработчик|Ветви action, mode, kind|Проверки в файле|Прямые локальные зависимости|
|---|---|---|---|---|
|`/api/account-debug`|[lib/api-handlers/account-debug.js](lib/api-handlers/account-debug.js)||ensureDtIdForUserId, authRequired|account-id, api-auth, redis|
|`/api/achievement-notifications`|[lib/api-handlers/achievement-notifications.js](lib/api-handlers/achievement-notifications.js)||resolveTelegramIdentity, ensureDtIdForUserId|resolve-telegram-auth, account-id, api-auth, redis, chat-webpush-notify, achievement-notification-message|
|`/api/admin-deposits`|[lib/api-handlers/admin-deposits.js](lib/api-handlers/admin-deposits.js)|delete, welcome-bonus-stats, game-stats, connected-clubs, channel-operation, spin-returns, spin-return, raffle-prizes, poll, channel-operation-status, operation-status, withdrawal-receipt, prodamus-pending, issue-payment-link, list|authRequired|deposit-ledger-version, api-auth, redis, admin-deposits, deposit-player-recents, admin-game-daily-stats, welcome-bonus, board-games-service, deposit-raffle-prizes, deposit-spin-returns, deposit-link-routing, deposit-player-notifications, poker21-credit-delivery|
|`/api/admin-menu-access`|[lib/api-handlers/admin-menu-access.js](lib/api-handlers/admin-menu-access.js)||authRequired|api-auth, api-limits|
|`/api/admin-report-shifts`|[lib/api-handlers/admin-report-shifts.js](lib/api-handlers/admin-report-shifts.js)|addon, rakeback_cash_statuses, rakeback_cash_pay, rakeback_cash_status, calculation_draft_load, calculation_draft_save, delete, rakeback_draft_save, rakeback_restore_report_rows|resolveTelegramIdentity, isAdminReportIdentity, isRakebackRowAccounted, allowAccountedOverwrite, isAdminUser, hasCalculationMenuAccess, allowAccountedRakebackOverwrite|telegram-group-policy, redis, report-transaction, pokerplus, resolve-telegram-auth, admin-report-access, raffle-calculation-summary, api-auth, player-crm, promo, rakeback-cash-payout, calculation-draft|
|`/api/admin`|[lib/api-handlers/admin.js](lib/api-handlers/admin.js)||resolveAccountId, authRequired, isBonusAdminIdentity, resolveTargetAccountId, isAdmin|account-id, api-auth, bonus-admin-access, email-auth, redis, bonus-ledger, review-activity-report, review-activity|
|`/api/analytics`|[lib/api-handlers/analytics.js](lib/api-handlers/analytics.js)||resolveTelegramIdentity, isAdminIdentity, resolveAnalyticsAccount|resolve-telegram-auth, api-auth, api-limits, redis, analytics-tracking, player-crm-utils, business-event-tracking, tg-launch, club-insights, tracking-attribution|
|`/api/auth-email-link`|[lib/api-handlers/auth-email-link.js](lib/api-handlers/auth-email-link.js)|request, verify|rejectAuthAbuse, resolveTelegramIdentity, ensureDtIdForUserId|auth-rate-limit, resolve-telegram-auth, email-auth|
|`/api/auth-email`|[lib/api-handlers/auth-email.js](lib/api-handlers/auth-email.js)|request, login, verify|rejectAuthAbuse, issuePwaSession, isAdmin, isAdminEmail, isAdminUsername, isAdminReportEmail, isAdminReportIdentity, isAdminReportUsername, ensureDtIdForUserId, resolveRepairUserId|auth-rate-limit, session-revocation, gazette-planner-access, api-auth, admin-report-access, email-auth, account-id, referrals, club-insights|
|`/api/auth-pwa-code`|[lib/api-handlers/auth-pwa-code.js](lib/api-handlers/auth-pwa-code.js)|request, login, verify|rejectAuthAbuse, issuePwaSession, resolveTelegramIdentity, isAdmin, isAdminUsername, isAdminReportIdentity, ensureDtIdForUserId, hasCompletedAuthAccount, resolveCodeUserId, resolvedUser|telegram-group-policy, auth-rate-limit, redis, session-revocation, resolve-telegram-auth, gazette-planner-access, api-auth, admin-report-access, account-id, referrals, username-search-index, club-insights|
|`/api/auth-pwa-refresh`|[lib/api-handlers/auth-pwa-refresh.js](lib/api-handlers/auth-pwa-refresh.js)|||poker-pwa-session, poker-pwa-vk-session|
|`/api/auth-telegram-login`|[lib/api-handlers/auth-telegram-login.js](lib/api-handlers/auth-telegram-login.js)||issuePwaSession, isAdmin, isAdminUsername, isAdminReportIdentity, ensureDtIdForUserId, resolveTrustedAuthDtId|redis, session-revocation, gazette-planner-access, api-auth, admin-report-access, account-id, account-link-guard, referrals, username-search-index, club-insights|
|`/api/auth-telegram`|[lib/api-handlers/auth-telegram.js](lib/api-handlers/auth-telegram.js)||issuePwaSession, isAdmin, isAdminUsername, isAdminReportIdentity, ensureDtIdForUserId, resolveTrustedAuthDtId|redis, session-revocation, gazette-planner-access, api-auth, admin-report-access, account-id, account-link-guard, referrals, username-search-index, resolve-telegram-auth, club-insights|
|`/api/auth-vk-pwa`|[lib/api-handlers/auth-vk-pwa.js](lib/api-handlers/auth-vk-pwa.js)||issuePwaVkSession|session-revocation|
|`/api/avatar`|[lib/api-handlers/avatar.js](lib/api-handlers/avatar.js)||resolveTelegramIdentity, ensureDtIdForUserId|resolve-telegram-auth, account-id, api-limits, public-avatar, redis|
|`/api/billiards`|[lib/api-handlers/billiards.js](lib/api-handlers/billiards.js)|join, participation, access, achievements, super-shot-shop, super-shot, equipment, reaction, active, ranking, admission, replay-answer, challenge, cancel|hasBilliardsAccess, authRequired, resolveNewsAccountId|billiards-access, api-auth, redis, billiards-service, game-participation-gate, billiards-achievements, friends, billiards-super-shot-rewards, billiards-super-shot, game-chat, billiards-personal-equipment, club-social, game-reactions, active-game, billiards-stats, game-admission, billiards-challenge, game-challenge-cooldown, game-challenge-expiry, billiards-challenge-accepted, game-accepted-private, game-result-notification, game-viewers|
|`/api/board-games`|[lib/api-handlers/board-games.js](lib/api-handlers/board-games.js)|public-ranking, join, access, equipment, achievements, move, reaction, active, ranking, admission, replay-answer, head-to-head, challenge, matchmake, cancel|authRequired, isAdminIdentity, hasBilliardsAccess, resolveNewsAccountId|api-auth, billiards-access, redis, club-social, board-games-service, public-game-ranking, game-request-time, game-participation-gate, friends, nards-equipment, chess-equipment, board-games-room, nards-achievements, game-chat, game-reactions, active-game, board-games-stats, game-admission, game-head-to-head, board-games-challenge, chess-matchmaking-colors, game-challenge-cooldown, game-challenge-expiry, game-accepted-private, nards-jackpot-notification, game-result-notification, game-viewers|
|`/api/cash-achievement`|[lib/api-handlers/cash-achievement.js](lib/api-handlers/cash-achievement.js)|cash||club-social, pokerplus, starting-hands-enabled|
|`/api/cashera-webhook`|[lib/api-handlers/cashera-webhook.js](lib/api-handlers/cashera-webhook.js)|||cashera-payments, cashera-receipts|
|`/api/chat-image`|[lib/api-handlers/chat-image.js](lib/api-handlers/chat-image.js)||resolveTelegramIdentity, rejectBlockedAppUser|resolve-telegram-auth, chat-media-access, app-user-blocks, chat-media-migration|
|`/api/chat-push-admin-broadcast`|[lib/api-handlers/chat-push-admin-broadcast.js](lib/api-handlers/chat-push-admin-broadcast.js)||authRequired|api-auth, api-limits, chat-webpush-notify|
|`/api/chat-push-admin-send`|[lib/api-handlers/chat-push-admin-send.js](lib/api-handlers/chat-push-admin-send.js)||authRequired|api-auth, api-limits, chat-webpush-notify|
|внутренний / см. роутер|[lib/api-handlers/chat-push-broadcast.js](lib/api-handlers/chat-push-broadcast.js)|||chat-webpush-notify|
|`/api/chat-push-subscribe`|[lib/api-handlers/chat-push-subscribe.js](lib/api-handlers/chat-push-subscribe.js)|day_hero_status, day_hero_set, status, enable, disable, subscribe|resolveTelegramIdentity, ensureDtIdForUserId, rejectBlockedAppUser|resolve-telegram-auth, account-id, app-user-blocks, redis, chat-webpush-notify|
|внутренний / см. роутер|[lib/api-handlers/chat-runtime.js](lib/api-handlers/chat-runtime.js)||resolveTelegramIdentity, isAdminIdentity, isApiAdminIdentity, ensureDtIdForUserId, hasClubGeneralAccess, hasClubGeneralAccessBase, rejectBlockedAppUser, isAdmin|resolve-telegram-auth, api-auth, account-id, pokerplus, chat-display-label, chat-profile-status, chat-profile-lookups, api-limits, chat-access, chat-core, chat-storage, chat-unread, chat-read-receipts, chat-notifications, chat-groups, chat-message-enrichment, chat-pagination, chat-group-members, chat-thread-store, chat-request-router, app-user-blocks, chat-thread-commands, chat-message-actions, chat-route-get, chat-route-post, redis, chat-group-state, chat-media-access|
|`/api/chat`|[lib/api-handlers/chat.js](lib/api-handlers/chat.js)||||
|`/api/city-access`|[lib/api-handlers/city-access.js](lib/api-handlers/city-access.js)||authRequired|api-auth|
|`/api/cloudflare-stream`|[lib/api-handlers/cloudflare-stream.js](lib/api-handlers/cloudflare-stream.js)|||api-auth|
|`/api/club-calendar-events`|[lib/api-handlers/club-calendar-events.js](lib/api-handlers/club-calendar-events.js)||authRequired|api-auth, redis|
|`/api/club-cash-replay`|[lib/api-handlers/club-cash-replay.js](lib/api-handlers/club-cash-replay.js)|||club-social, starting-hands-enabled|
|`/api/club-choice-vote`|[lib/api-handlers/club-choice-vote.js](lib/api-handlers/club-choice-vote.js)|achievements, addCandidate, removeCandidate, updateCandidate, start, newDraft, pause, resume, vote, unvote|authRequired, isAdminIdentity, ensureDtIdForUserId, resolveTelegramIdentity, isAdmin|api-auth, account-id, chat-profile-status, multi-account-guard, pokerplus, resolve-telegram-auth, redis|
|`/api/club-guestbook`|[lib/api-handlers/club-guestbook.js](lib/api-handlers/club-guestbook.js)|list, create, delete|resolveTelegramIdentity, ensureDtIdForUserId, isAdminIdentity, rejectBlockedAppUser, isAdmin|redis, resolve-telegram-auth, account-id, pokerplus, chat-profile-status, api-auth, app-user-blocks, api-limits|
|`/api/club-honors`|[lib/api-handlers/club-honors.js](lib/api-handlers/club-honors.js)|equip-ring||home-month, club-social, honors-equip, club-honors, board-games-service|
|`/api/club-reviews`|[lib/api-handlers/club-reviews.js](lib/api-handlers/club-reviews.js)|topic-push-status, topic-push-set, unread, list, summary, read, get, create, subscribe, reply, vote, delete, delete-reply||club-social, club-reviews, review-activity, chat-webpush-notify, review-topic-push, review-telegram-notify|
|внутренний / см. роутер|[lib/api-handlers/cooler-flight.js](lib/api-handlers/cooler-flight.js)|progress, room, leaderboard, start, create, join, rematch, abandon|authRequired|api-auth, redis, pokerplus, account-canonical, cooler-flight-daily, game-participation-gate, cooler-flight-record-notifications|
|`/api/cron-billiards-wagers`|[lib/api-handlers/cron-billiards-wagers.js](lib/api-handlers/cron-billiards-wagers.js)|||billiards-service, board-games-service, nards-tournament-runtime|
|`/api/cron-bonus-balances-report`|[lib/api-handlers/cron-bonus-balances-report.js](lib/api-handlers/cron-bonus-balances-report.js)|||admin-report-access, account-id, email-auth, redis, bonus-ledger, telegram-bot-send|
|`/api/cron-club-menu-idle`|[lib/api-handlers/cron-club-menu-idle.js](lib/api-handlers/cron-club-menu-idle.js)|||telegram-club-menu-idle, telegram-club-commands, game-challenge-expiry, board-games-service|
|внутренний / см. роутер|[lib/api-handlers/cron-cooler-flight.js](lib/api-handlers/cron-cooler-flight.js)|||redis, cooler-flight-daily, cooler-flight-winner-notifications, cooler-flight-record-notifications|
|`/api/cron-crm-campaigns`|[lib/api-handlers/cron-crm-campaigns.js](lib/api-handlers/cron-crm-campaigns.js)|||player-crm|
|`/api/cron-daily-poker-reminders`|[lib/api-handlers/cron-daily-poker-reminders.js](lib/api-handlers/cron-daily-poker-reminders.js)|||daily-poker-reminders|
|`/api/cron-deposit-notifications`|[lib/api-handlers/cron-deposit-notifications.js](lib/api-handlers/cron-deposit-notifications.js)|||deposit-player-notifications|
|`/api/cron-engagement-automations`|[lib/api-handlers/cron-engagement-automations.js](lib/api-handlers/cron-engagement-automations.js)|||engagement-automations|
|`/api/cron-exchange`|[lib/api-handlers/cron-exchange.js](lib/api-handlers/cron-exchange.js)|||telegram-exchange|
|`/api/cron-friend-news`|[lib/api-handlers/cron-friend-news.js](lib/api-handlers/cron-friend-news.js)|||friend-news|
|`/api/cron-mandarin`|[lib/api-handlers/cron-mandarin.js](lib/api-handlers/cron-mandarin.js)|||redis, mandarin-api-config, mandarin-payments|
|`/api/cron-prodamus-shifts`|[lib/api-handlers/cron-prodamus-shifts.js](lib/api-handlers/cron-prodamus-shifts.js)|||redis, telegram-deposit-withdrawals, deposit-payment-forms|
|`/api/cron-raffle-notifications`|[lib/api-handlers/cron-raffle-notifications.js](lib/api-handlers/cron-raffle-notifications.js)|||raffle-manual-subscribers, raffles, raffle-group-notifications|
|`/api/cron-raffles-cash20`|[lib/api-handlers/cron-raffles.js](lib/api-handlers/cron-raffles.js)|||raffles|
|`/api/cron-reminder-10min`|[lib/api-handlers/cron-reminder-10min.js](lib/api-handlers/cron-reminder-10min.js)||||
|`/api/cron-robokassa`|[lib/api-handlers/cron-robokassa.js](lib/api-handlers/cron-robokassa.js)|||redis, telegram-deposit-withdrawals, deposit-payment-forms, cashera-payments, cashera-notifications, payment-income-topic, robokassa-payments|
|`/api/cron-support-timer`|[lib/api-handlers/cron-support-timer.js](lib/api-handlers/cron-support-timer.js)|||telegram-support|
|`/api/cron-table-subscriptions`|[lib/api-handlers/cron-table-subscriptions.js](lib/api-handlers/cron-table-subscriptions.js)|||raffle-cash-poll, table-subscription-coordinator|
|`/api/cron-tournament-bet-close`|[lib/api-handlers/cron-tournament-bet-close.js](lib/api-handlers/cron-tournament-bet-close.js)|||redis, tournament-bet, tournament-bet-subscriptions, tournament-bet-notification-queue|
|`/api/cron-tournament-reminders`|[lib/api-handlers/cron-tournament-reminders.js](lib/api-handlers/cron-tournament-reminders.js)|||tournament-reminders|
|`/api/daily-poker-reminder`|[lib/api-handlers/daily-poker-reminder.js](lib/api-handlers/daily-poker-reminder.js)||authRequired|api-auth, daily-poker-reminders|
|`/api/deploy-hook`|[lib/api-handlers/deploy-hook.js](lib/api-handlers/deploy-hook.js)||||
|`/api/freeroll-reminder-send`|[lib/api-handlers/freeroll-reminder-send.js](lib/api-handlers/freeroll-reminder-send.js)|||telegram-group-policy, redis, resolve-telegram-auth|
|`/api/freeroll-reminder-subscribe`|[lib/api-handlers/freeroll-reminder-subscribe.js](lib/api-handlers/freeroll-reminder-subscribe.js)|||telegram-group-policy, poker-pwa-session, redis, resolve-telegram-auth|
|`/api/friend-news`|[lib/api-handlers/friend-news.js](lib/api-handlers/friend-news.js)|read-status, read, badge|resolveTelegramIdentity, rejectBlockedAppUser, resolveNewsAccountId|resolve-telegram-auth, app-user-blocks, api-auth, redis, friends, friend-news|
|`/api/friends`|[lib/api-handlers/friends.js](lib/api-handlers/friends.js)|table_alerts_on, table_alerts_off, accept, reject, cancel, incoming, outgoing|resolveTelegramIdentity, ensureDtIdForUserId, resolveAccountId, isAdminIdentity, rejectBlockedAppUser, isAdminViewer, resolveCurrentFriendAccountId, isEmailSession, resolveNewsAccountId|redis, resolve-telegram-auth, account-id, api-auth, app-user-blocks, email-auth, pokerplus, chat-profile-status, chat-profile-lookups, chat-webpush-notify, friend-table-alerts|
|`/api/gazette-article-comments`|[lib/api-handlers/gazette-article-comments.js](lib/api-handlers/gazette-article-comments.js)||resolveTelegramIdentity, resolveAccountId, isAdminIdentity, isAdminFromReq, isAdmin|redis, resolve-telegram-auth, account-id, api-limits, api-auth|
|`/api/gazette-editor-planner`|[lib/api-handlers/gazette-editor-planner.js](lib/api-handlers/gazette-editor-planner.js)||resolveTelegramIdentity|redis, resolve-telegram-auth, gazette-planner-access|
|`/api/gazette-manual-subscribers`|[lib/api-handlers/gazette-manual-subscribers.js](lib/api-handlers/gazette-manual-subscribers.js)||resolveTelegramIdentity, isAdminIdentity|telegram-group-policy, redis, resolve-telegram-auth, chat-webpush-notify, api-auth|
|`/api/gazette-notify-test`|[lib/api-handlers/gazette-notify-test.js](lib/api-handlers/gazette-notify-test.js)|||telegram-group-policy, resolve-telegram-auth|
|`/api/gazette-notify`|[lib/api-handlers/gazette-notify.js](lib/api-handlers/gazette-notify.js)|||redis, telegram-bot-send, chat-webpush-notify, club-insights|
|`/api/gazette-subscribe`|[lib/api-handlers/gazette-subscribe.js](lib/api-handlers/gazette-subscribe.js)|||redis, poker-pwa-session, bot-subscription-events, resolve-telegram-auth, club-insights|
|`/api/hall-card-pick`|[lib/api-handlers/hall-card-pick.js](lib/api-handlers/hall-card-pick.js)|inspect, restart, choose||club-social, hall-card-rewards|
|`/api/livekit-egress`|[lib/api-handlers/livekit-egress.js](lib/api-handlers/livekit-egress.js)|start, stop|isAdminIdentity, resolveTelegramIdentity, checkBroadcastAccess|streams-state, api-auth, guest-member-id, resolve-telegram-auth|
|`/api/livekit-token`|[lib/api-handlers/livekit-token.js](lib/api-handlers/livekit-token.js)||isAdminIdentity, resolveTelegramIdentity, resolveAccountId|streams-state, api-auth, guest-member-id, resolve-telegram-auth, account-id, redis|
|`/api/mandarin-webhook`|[lib/api-handlers/mandarin-webhook.js](lib/api-handlers/mandarin-webhook.js)|||redis, mandarin-payments, mandarin-payment-links, mandarin-api-config|
|`/api/monkey-race`|[lib/api-handlers/monkey-race.js](lib/api-handlers/monkey-race.js)|progress, room, leaderboard, garage, start, create, join, rematch, abandon|authRequired, resolveNewsAccountId|api-auth, redis, pokerplus, account-canonical, friends, club-social|
|`/api/nards-tournaments`|[lib/api-handlers/nards-tournaments.js](lib/api-handlers/nards-tournaments.js)|join|authRequired, hasBilliardsAccess, isAdmin|api-auth, nards-tournament-runtime, board-games-service, avatar, billiards-access, game-participation-gate|
|`/api/pikhanina`|[lib/api-handlers/pikhanina.js](lib/api-handlers/pikhanina.js)|||telegram-group-policy, redis, resolve-telegram-auth|
|`/api/player-crm-push-event`|[lib/api-handlers/player-crm-push-event.js](lib/api-handlers/player-crm-push-event.js)|||api-auth, api-limits, redis|
|`/api/player-crm`|[lib/api-handlers/player-crm.js](lib/api-handlers/player-crm.js)|players, send, chart, core, raffles, raffle-summary, comparison, blocked, cash, ticket, club-insights, calculation_draft_load, calculation_draft_save, save_player, record_event, link_identity, unlink_poker21, prepare_campaign, send_campaign, process_campaign_job, control_campaign_job, purge_blocked_campaign_subscribers, test_campaign, block_player, unblock_player|authRequired, isCrmAllowedIdentity, isAdminReportIdentity, issuedByAdmin, issuedByAdminBreakdown, isAccessProbe|crm-campaign-delivery, public-player-directory, api-auth, app-user-blocks, api-limits, redis, chat-storage, telegram-bot-send, chat-webpush-notify, player-menu-access, referrals, player-crm-chat-stats, admin-report-access, analytics-tracking, player-crm-utils, raffle-stats-index, raffle-calculation-summary, calculation-draft, redis-atomic, account-canonical, pokerplus, club-insights, crm-campaign-worker, club-insights-report, crm-audience-payload|
|`/api/player-hall`|[lib/api-handlers/player-hall.js](lib/api-handlers/player-hall.js)|cups, game-stats, start-room, save, showcase, presence|resolveAccountId|club-social, account-id, player-hall, home-cups, admin-game-daily-stats, board-games-service, villa-start-room, lounge-presence|
|`/api/player-menu-access`|[lib/api-handlers/player-menu-access.js](lib/api-handlers/player-menu-access.js)||authRequired, isCrmAllowedIdentity|api-auth, player-menu-access|
|`/api/poker21-withdrawals`|[lib/api-handlers/poker21-withdrawals.js](lib/api-handlers/poker21-withdrawals.js)|confirmed-withdrawals, poker21-publish, pending-credits, ack-credit, pending-claim-notices, ack-claim-notice, notice-receipt, telegram-confirm, paid, list, take, remove, cancel, split, resume, extend||deposit-ledger-version, redis, admin-deposits, telegram-deposit-withdrawals, api-auth, house-booking-pause, booking-step, deposit-player-notifications, poker21-credit-delivery|
|`/api/pokerplus-bind`|[lib/api-handlers/pokerplus-bind.js](lib/api-handlers/pokerplus-bind.js)||resolveTelegramIdentity, ensureDtIdForUserId|resolve-telegram-auth, account-id, email-auth, pokerplus, pokerplus-identity|
|`/api/pokerplus-chip-logs`|[lib/api-handlers/pokerplus-chip-logs.js](lib/api-handlers/pokerplus-chip-logs.js)||resolveTelegramIdentity, ensureDtIdForUserId, isAdminReportIdentity, isReportAdmin|resolve-telegram-auth, account-id, admin-report-access, email-auth, pokerplus, pokerplus-identity|
|`/api/pokerplus-chips`|[lib/api-handlers/pokerplus-chips.js](lib/api-handlers/pokerplus-chips.js)|agentBalance, orderStatus, player, change, agentTransfer|authRequired, requireExpectedGroupMember|api-auth, redis, pokerplus, pokerplus-transfer-limit, cash-operation-guard|
|`/api/pokerplus-club-league-data`|[lib/api-handlers/pokerplus-club-league-data.js](lib/api-handlers/pokerplus-club-league-data.js)|||pokerplus|
|`/api/pokerplus-competitions`|[lib/api-handlers/pokerplus-competitions.js](lib/api-handlers/pokerplus-competitions.js)|||pokerplus|
|`/api/pokerplus-maintenance`|[lib/api-handlers/pokerplus-maintenance.js](lib/api-handlers/pokerplus-maintenance.js)|||pokerplus|
|внутренний / см. роутер|[lib/api-handlers/pokerplus-payment-webhook.js](lib/api-handlers/pokerplus-payment-webhook.js)|||pokerplus-chips|
|`/api/pokerplus-player`|[lib/api-handlers/pokerplus-player.js](lib/api-handlers/pokerplus-player.js)||resolveTelegramIdentity, ensureDtIdForUserId|resolve-telegram-auth, account-id, email-auth, pokerplus, pokerplus-identity, redis, game-experience|
|`/api/pokerplus-tables`|[lib/api-handlers/pokerplus-tables.js](lib/api-handlers/pokerplus-tables.js)|||pokerplus|
|`/api/pokerplus-unbind`|[lib/api-handlers/pokerplus-unbind.js](lib/api-handlers/pokerplus-unbind.js)||resolveTelegramIdentity, ensureDtIdForUserId|resolve-telegram-auth, account-id, pokerplus|
|`/api/ppc-withdrawals`|[lib/api-handlers/ppc-withdrawals.js](lib/api-handlers/ppc-withdrawals.js)|||redis, telegram-deposit-withdrawals|
|`/api/private-cash`|[lib/api-handlers/private-cash.js](lib/api-handlers/private-cash.js)|account, member, username, subscribe, create, update, setStatus, join, cancel, manualAdd, approve, reject, warn, unwarn, remove|authRequired, ensureDtIdForUserId, resolveSubscriberIdentity, isAdmin|redis-atomic, redis-cas, api-auth, account-id, pokerplus, chat-profile-status, redis, chat-webpush-notify, api-limits, chat-profile-lookups, telegram-participation-gate, telegram-bot-send, bot-subscription-events, club-insights|
|`/api/prodamus-webhook`|[lib/api-handlers/prodamus-webhook.js](lib/api-handlers/prodamus-webhook.js)|||deposit-ledger-version, redis, deposit-payment-forms, telegram-deposit-withdrawals, deposit-unique-links, payment-income-topic|
|`/api/profile-appearance`|[lib/api-handlers/profile-appearance.js](lib/api-handlers/profile-appearance.js)|save|resolveAccountId|club-social, account-id, profile-appearance|
|`/api/profile-event-feedback`|[lib/api-handlers/profile-event-feedback.js](lib/api-handlers/profile-event-feedback.js)|list, view, reaction, comment-reaction, delete-comment, comment|resolveTelegramIdentity, ensureDtIdForUserId, isAdminIdentity, rejectBlockedAppUser|redis, resolve-telegram-auth, account-id, pokerplus, chat-profile-status, api-auth, app-user-blocks, api-limits, profile-comment-notify, redis-atomic, profile-comment-store|
|`/api/profile-hero`|[lib/api-handlers/profile-hero.js](lib/api-handlers/profile-hero.js)|get|resolveAccountId|club-social, profile-hero, account-id, hero-trades|
|`/api/profile-wall`|[lib/api-handlers/profile-wall.js](lib/api-handlers/profile-wall.js)|club-feed, friend-feed, list, create, edit, pin|resolveTelegramIdentity, ensureDtIdForUserId, resolveAccountId, rejectBlockedAppUser, resolveWallAccountId, resolvedTargetAccountId, resolvedTargetUserId|redis-cas, redis, resolve-telegram-auth, account-id, api-auth, app-user-blocks, api-limits, chat-image-blob, profile-wall-notify|
|`/api/promo`|[lib/api-handlers/promo.js](lib/api-handlers/promo.js)||ensureDtIdForUserId, authRequired, isAdmin, isAdminIdentity, isAdminUsername, rejectBlockedAppUser, rejectBlockedParticipation, isAdminReportId, isAdminReportUsername, isBonusAdminUsername, checkTelegramParticipationGate, checkDailyIdentityConflict, …, isDailyPokerWinnersAdminRequest, isDailyPokerAdminProfile, hasSpecialDailyLimit|redis-atomic, review-activity, welcome-spin-access, account-id, api-auth, raffle-player-level-requirements, app-user-blocks, admin-report-access, bonus-admin-access, redis, username-search-index, telegram-participation-gate, daily-poker-reminders, daily-poker-lifetime, chat-profile-status, bonus-ledger, multi-account-guard, daily-poker-device-guard, raffle-core, daily-poker, business-event-tracking, daily-poker-player-totals, daily-poker-win-notification|
|`/api/public-player-directory`|[lib/api-handlers/public-player-directory.js](lib/api-handlers/public-player-directory.js)|||api-auth, public-player-directory|
|`/api/raffle-manual-subscribers`|[lib/api-handlers/raffle-manual-subscribers.js](lib/api-handlers/raffle-manual-subscribers.js)||resolveTelegramIdentity, isAdminIdentity|telegram-group-policy, redis, raffle-manual-queue, resolve-telegram-auth, api-auth|
|`/api/raffle-preview`|[lib/api-handlers/raffle-preview.js](lib/api-handlers/raffle-preview.js)|||redis, referrals|
|`/api/raffle-subscribe`|[lib/api-handlers/raffle-subscribe.js](lib/api-handlers/raffle-subscribe.js)||ensureDtIdForUserId, resolveTelegramChatIdFromAccount|redis, account-id, poker-pwa-session, telegram-participation-gate, bot-subscription-events, resolve-telegram-auth, club-welcome-subscription, redis-atomic, club-insights, raffle-bot-access|
|`/api/raffle-tournament-push`|[lib/api-handlers/raffle-tournament-push.js](lib/api-handlers/raffle-tournament-push.js)|status, enable|resolveTelegramIdentity, ensureDtIdForUserId, rejectBlockedAppUser|resolve-telegram-auth, account-id, app-user-blocks, redis, raffle-tournament-push|
|`/api/raffles`|[lib/api-handlers/raffles.js](lib/api-handlers/raffles.js)|SET, GET, other, admin, manual, admin_tickets, achievements, deferred, recent, create, duplicateOptions, duplicateLast, adminUpsertParticipant, adminRemoveParticipant, complete, cancel, updateEndDate, addPrizeGroups, replacePrizeGroups, setWinnerStatus, remindWinnerReady, setWinnerFollowup, seat, outcome, setWinnerReady, delete, join, check-participation, leave, seated, reconcile, return|resolveTelegramIdentity, ensureDtIdForUserId, isAdmin, isAdminIdentity, rejectBlockedAppUser, rejectBlockedParticipation, checkTelegramParticipationGate, resolveWorkingRaffleAdmin, resolveWinnerNotificationIdentity, hasRaffleReadyAdminNotificationSent, resolveRaffleWinnerPrivateCashAccountId, allowCashAllAccess, resolveRaffleViewerStatusForIdentity, resolveRaffleAccountId, resolveAdminRaffleParticipantProfileByP21, resolveLinkedEmailAccountId, isEmailSession, resolveRaffleTelegramGateMemberId, isCronCreate, isCronTick, isCronRequest, hasGroupAccessLevels|resolve-telegram-auth, guest-member-id, account-id, email-auth, api-auth, app-user-blocks, raffle-player-level-requirements, redis, raffle-stats-index, pokerplus-chips, raffle-deadlines, raffle-cash-seating, raffle-prize-totals, redis-atomic, raffle-cash-poll, chat-webpush-notify, telegram-participation-gate, multi-account-guard, raffle-core, chat-profile-status, raffle-notifications, raffle-group-notifications, raffle-notification-retries, raffle-tournament-push, raffle-broadcast-list, cash-operation-guard, deposit-raffle-prizes, raffle-seating-penalties, business-event-tracking|
|`/api/rating-manual-subscribers`|[lib/api-handlers/rating-manual-subscribers.js](lib/api-handlers/rating-manual-subscribers.js)||resolveTelegramIdentity, isAdminIdentity|telegram-group-policy, redis, resolve-telegram-auth, api-auth|
|`/api/rating-manual`|[lib/api-handlers/rating-manual.js](lib/api-handlers/rating-manual.js)||isAdminIdentity, resolveTelegramIdentity|redis, api-auth, resolve-telegram-auth, chat-webpush-notify|
|`/api/rating-notify`|[lib/api-handlers/rating-notify.js](lib/api-handlers/rating-notify.js)|||telegram-group-policy, redis, chat-webpush-notify, club-insights|
|`/api/rating-subscribe`|[lib/api-handlers/rating-subscribe.js](lib/api-handlers/rating-subscribe.js)|||redis, poker-pwa-session, bot-subscription-events, resolve-telegram-auth, club-insights|
|`/api/referrals`|[lib/api-handlers/referrals.js](lib/api-handlers/referrals.js)|won|ensureDtIdForUserId, resolveTrustedDtIdHintForUserId, authRequired, rejectBlockedAppUser|account-id, account-link-guard, api-auth, app-user-blocks, email-auth, pokerplus, redis, chat-profile-status, referrals, raffle-core|
|`/api/respect`|[lib/api-handlers/respect.js](lib/api-handlers/respect.js)|withdraw|resolveTelegramIdentity, ensureDtIdForUserId, resolveAccountId, rejectBlockedAppUser|resolve-telegram-auth, account-id, api-auth, app-user-blocks, redis, respect-vote|
|`/api/robokassa-webhook`|[lib/api-handlers/robokassa-webhook.js](lib/api-handlers/robokassa-webhook.js)|||redis, robokassa-payments|
|`/api/section-views`|[lib/api-handlers/section-views.js](lib/api-handlers/section-views.js)||resolveTelegramIdentity, isAdminIdentity, isAdmin|redis, player-crm-utils, resolve-telegram-auth, api-auth|
|`/api/send-bulk`|[lib/api-handlers/send-bulk.js](lib/api-handlers/send-bulk.js)||resolveTelegramIdentity, isAdminIdentity|telegram-group-policy, redis, resolve-telegram-auth, api-limits, api-auth|
|`/api/send-to-user`|[lib/api-handlers/send-to-user.js](lib/api-handlers/send-to-user.js)||resolveTelegramIdentity, isAdminIdentity|resolve-telegram-auth, api-limits, api-auth, telegram-bot-send|
|`/api/setup-qstash-reminder`|[lib/api-handlers/setup-qstash-reminder.js](lib/api-handlers/setup-qstash-reminder.js)||||
|`/api/share-button-stats`|[lib/api-handlers/share-button-stats.js](lib/api-handlers/share-button-stats.js)||resolveTelegramIdentity, isAdminIdentity, isAdmin|redis, resolve-telegram-auth, api-auth|
|`/api/sng-champions`|[lib/api-handlers/sng-champions.js](lib/api-handlers/sng-champions.js)|matchStarted, teamRoundStarted, matchAdvancedBroadcast, ongoing-tournaments, my-tournaments, achievements, version, createTournament, deleteTournament, open, updateSettings, join, balancePaid, cancel, approve, reject, requestBalance, formPairs, formTeams, renameTeam, broadcastRoundOnePairs, setReady, setPlaying, remindMatchReady, setTeamFinalPlayers, setTeamFinalWinner, setTeamRoundWinner, setSinglesPlayers, setTeamSinglesWinner, setMatchScore, setWinner, reset|authRequired, isAdminIdentity, ensureDtIdForUserId, resolveTelegramIdentity, isAdmin, isTeamMember|telegram-group-policy, sng-player-art, sng-notification-art, sng-entry-payment, api-auth, account-id, chat-profile-lookups, chat-profile-status, pokerplus, resolve-telegram-auth, redis, telegram-bot-send|
|внутренний / см. роутер|[lib/api-handlers/starting-hands-runtime.js](lib/api-handlers/starting-hands-runtime.js)|version, export, opponent-lookup, insights, opponents, stacks, list, replay||club-social, pokerplus, hand-opponents|
|`/api/starting-hands`|[lib/api-handlers/starting-hands.js](lib/api-handlers/starting-hands.js)|||api-auth, starting-hands-enabled, starting-hands-runtime|
|`/api/streams-current`|[lib/api-handlers/streams-current.js](lib/api-handlers/streams-current.js)|stop, heartbeat, start|isAdminIdentity, resolveTelegramIdentity, checkBroadcastAccess|api-auth, guest-member-id, resolve-telegram-auth, streams-state|
|`/api/table-alert-settings`|[lib/api-handlers/table-alert-settings.js](lib/api-handlers/table-alert-settings.js)|search, create, delete||club-social, account-id, redis, native-table-alerts, club-table-subscriptions, live-table-nicknames, native-table-alert-delivery|
|`/api/telegram-bot-info`|[lib/api-handlers/telegram-bot-info.js](lib/api-handlers/telegram-bot-info.js)|||telegram-group-policy|
|`/api/telegram-bot-webhook`|[lib/api-handlers/telegram-bot-webhook.js](lib/api-handlers/telegram-bot-webhook.js)|start, help|hasUsername|telegram-group-policy, telegram-club-commands, redis, telegram-bot-send, username-search-index, raffle-bot-access, club-insights, telegram-exchange, cash-operation-guard, telegram-support, telegram-player-deposit, club-table-subscriptions, tracking-link-milestones, telegram-raffle-command, telegram-payment-links|
|`/api/tournament-bet`|[lib/api-handlers/tournament-bet.js](lib/api-handlers/tournament-bet.js)|archive, home, achievements, history, rating, subscribe, unsubscribe, create_player, create, bet, close, cancel, update_starting_bank, settle|authRequired, ensureDtIdForUserId, isAdmin|public-avatar, tournament-bet-subscriptions, api-auth, account-id, redis, pokerplus, chat-profile-status, pokerplus-chips, pokerplus-transfer-limit, crm-read-cache|
|`/api/tournament-reminder`|[lib/api-handlers/tournament-reminder.js](lib/api-handlers/tournament-reminder.js)|status, unsubscribe|authRequired|api-auth, tournament-reminders|
|`/api/tournament-share`|[lib/api-handlers/tournament-share.js](lib/api-handlers/tournament-share.js)||rejectBlockedAppUser|resolve-telegram-auth, app-user-blocks, redis|
|`/api/tracking-category-access`|[lib/api-handlers/tracking-category-access.js](lib/api-handlers/tracking-category-access.js)|create, revoke|resolveTelegramIdentity, isAdminIdentity|tracking-category-access, redis, resolve-telegram-auth, api-auth, api-limits, tracking-read-scope, tracking-link-snapshot, tracking-link-milestones, club-social, tracking-link-summary|
|`/api/tracking-link-event`|[lib/api-handlers/tracking-link-event.js](lib/api-handlers/tracking-link-event.js)|||tracking-link-counters, redis, api-limits|
|`/api/tracking-link-hit`|[lib/api-handlers/tracking-link-hit.js](lib/api-handlers/tracking-link-hit.js)|||tracking-first-visits, redis, resolve-telegram-auth|
|`/api/tracking-links`|[lib/api-handlers/tracking-links.js](lib/api-handlers/tracking-links.js)|set-category|resolveTelegramIdentity, isAdminIdentity, isAdmin|tracking-link-counters, redis, resolve-telegram-auth, api-limits, api-auth, tracking-read-scope, tracking-link-kind, tracking-link-summary, tracking-attribution, tracking-link-report-store, tracking-link-snapshot, welcome-bonus, club-social, tracking-link-milestones, tracking-first-visits|
|`/api/transfers`|[lib/api-handlers/transfers.js](lib/api-handlers/transfers.js)|deposit, cashout, subscribe, create, take, sent, transferred, received, cancel, delete|rejectBlockedAppUser, authRequired, ensureDtIdForUserId, ensureActorAccess, isAdmin|app-user-blocks, redis-cas, api-auth, account-id, chat-profile-lookups, pokerplus, chat-profile-status, redis, telegram-bot-send|
|`/api/twitch-viewers`|[lib/api-handlers/twitch-viewers.js](lib/api-handlers/twitch-viewers.js)||||
|`/api/user`|[lib/api-handlers/user.js](lib/api-handlers/user.js)|check|ensureDtIdForUserId, authRequired, rejectBlockedAppUser|account-id, api-auth, app-user-blocks, redis, bonus-ledger, welcome-bonus, level-game-rewards|
|`/api/users`|[lib/api-handlers/users.js](lib/api-handlers/users.js)|admin-news-telegram, club-wardrobe, club-card|resolveTelegramIdentity, ensureDtIdForUserId, resolveTrustedDtIdHintForUserId, isAdminIdentity, isRaffleAccountSubscriber, resolveCurrentAccountId, isEmailSession, resolveProfileTargetAccountId, resolveAccountByRatingNick, isAdminViewer, isAdmin|resolve-telegram-auth, guest-member-id, email-auth, account-id, account-link-guard, api-auth, pokerplus, telegram-participation-gate, redis, chat-profile-status, username-search-index, review-activity, profile-rating-nick, club-card-wardrobe, club-card, api-limits, admin-player-level|
|`/api/video-lesson-reviews`|[lib/api-handlers/video-lesson-reviews.js](lib/api-handlers/video-lesson-reviews.js)||resolveTelegramIdentity, ensureDtIdForUserId, isAdminIdentity, isAdminFromReq, isAdmin|redis, resolve-telegram-auth, account-id, pokerplus, chat-profile-status, api-limits, api-auth|
|`/api/visit`|[lib/api-handlers/visit.js](lib/api-handlers/visit.js)||resolveTelegramIdentity, isAdminIdentity|resolve-telegram-auth, api-auth, redis, player-crm-utils, username-search-index|
|`/api/visitor-telegram-status`|[lib/api-handlers/visitor-telegram-status.js](lib/api-handlers/visitor-telegram-status.js)||resolveTelegramIdentity, isAdminIdentity|telegram-group-policy, resolve-telegram-auth, api-auth|
|`/api/visitors-list`|[lib/api-handlers/visitors-list.js](lib/api-handlers/visitors-list.js)||isAdmin, resolveTelegramIdentity, isAdminIdentity, isCron, checkAdmin|redis, resolve-telegram-auth, api-auth|
|`/api/yandex-disk-play`|[lib/api-handlers/yandex-disk-play.js](lib/api-handlers/yandex-disk-play.js)||||


## Расписания из vercel.json

|Вызов|Cron UTC|
|---|---|
|`/api/cron-exchange`|`* * * * *`|
|`/api/cron-support-timer`|`* * * * *`|
|`/api/cron-tournament-bet-close`|`* * * * *`|
|`/api/cron-billiards-wagers`|`* * * * *`|
|`/api/cron-deposit-notifications`|`* * * * *`|
|`/api/cron-mandarin`|`* * * * *`|
|`/api/cron-robokassa`|`* * * * *`|
|`/api/cron-prodamus-shifts`|`0 15,23 * * *`|
|`/api/cron-table-subscriptions`|`*/3 * * * *`|
|`/api/cron-club-menu-idle`|`* * * * *`|
|`/api/cron-crm-campaigns`|`* * * * *`|
|`/api/cron-raffle-notifications`|`* * * * *`|
|`/api/cron-friend-news`|`23 * * * *`|
|`/api/cron-reminder-10min`|`21 21 * * 0`|
|`/api/cron-daily-poker-reminders`|`*/5 * * * *`|
|`/api/cron-tournament-reminders`|`*/5 * * * *`|
|`/api/cron-raffles`|`31 11 * * *`|
|`/api/cron-raffles-cash20`|`46,49 14 * * *`|
|`/api/cron-raffles`|`1,6,11 16 * * *`|
|`/api/cron-raffles`|`16,21,26 17 * * *`|
|`/api/cron-bonus-balances-report`|`0 13 * * 0`|
|`/api/cron-engagement-automations`|`17 * * * *`|
|`/api/deploy-hook`|`0 12 * * *`|


Каталоги взяты из [app-garage-catalog.js](app-garage-catalog.js) и [lib/level-game-rewards.js](lib/level-game-rewards.js). Порог читается вместе с метрикой. Принадлежность подборке гардероба не определяет доступность в гараже. Окончательное право экипировки проверяет сервер.


## Предметы и детали

|Ключ|Название|Метрика|Порог|Гардероб|
|---|---|---|---|---|
|chassis:classic|Обычный корпус|level|12|в подборке|
|chassis:formula|Formula Monocoque · сужающийся корпус|level|50|в подборке|
|chassis:aeroPrototype|Aero Prototype · обтекаемый болид|level|85|в подборке|
|paint:classic|Клубный зелёный|level|12|в подборке|
|paint:ruby|Красный ривер|level|12|в подборке|
|paint:midnight|Ночной стол|level|12|в подборке|
|paint:pearl|Жемчужный стол|level|16|в подборке|
|paint:champagne|Золотой натс|level|49|в подборке|
|paint:royal|Королевский фиолетовый|level|75|в подборке|
|paint:legend|Легенда клуба|level|100|в подборке|
|wheels:classic|Золотая пика|level|12|в подборке|
|wheels:silver|Серебряный круг|level|14|в подборке|
|wheels:carbon|Карбон 21|level|19|в подборке|
|wheels:onyx|Чёрная пика|level|29|в подборке|
|light:cyan|Лазурь|level|12|в подборке|
|light:amber|Янтарь|level|12|в подборке|
|light:violet|Неоновая ночь|level|16|в подборке|
|light:ice|Ледяной свет|level|38|в подборке|
|light:red|Красный импульс|level|16|в подборке|
|light:emerald|Изумрудный неон|level|17|в подборке|
|light:orange|Огненный оранжевый|level|21|в подборке|
|light:blue|Электрик|level|22|в подборке|
|light:pink|Розовый флеш|level|29|в подборке|
|helmet:none|Без шлема|level|0|в подборке|
|helmet:club|Клубный шлем|level|1|в подборке|
|helmet:night|Кибер · Ночной пилот|level|14|в подборке|
|suit:classic|Клубная форма|level|0|вне подборки|
|suit:ruby|Клубный бомбер · 2 ур.|level|2|вне подборки|
|suit:midnight|Синий пиджак · 10 ур.|level|10|вне подборки|
|shoes:classic|Белая пара|level|0|вне подборки|
|shoes:ruby|Зелёный корт · 2 ур.|level|2|вне подборки|
|shoes:gold|Бордовые броги · 28 ур.|level|28|вне подборки|
|pants:classic|Клубные полосы|level|0|вне подборки|
|pants:ruby|Оливковые карго · 2 ур.|level|2|вне подборки|
|pants:midnight|Брюки в полоску · 10 ур.|level|10|вне подборки|
|pants:onyx|Чёрные джинсы · 4 ур.|level|4|вне подборки|
|trim:classic|Полированное золото|level|12|в подборке|
|trim:chrome|Зеркальный хром|level|17|в подборке|
|trim:copper|Тёплая медь|level|26|в подборке|
|trim:black|Чёрный титан|level|49|в подборке|
|upholstery:classic|Гладкая кожа|level|12|в подборке|
|upholstery:burgundy|Бордовая кожа|level|16|в подборке|
|upholstery:diamond|Ромбовая прострочка|level|29|в подборке|
|upholstery:alcantara|Серая алькантара|level|38|в подборке|
|cards:classic|Карманные тузы|level|80|в подборке|
|cards:kings|Пара королей|level|55|в подборке|
|cards:sevenTwo|Семь — два|level|19|в подборке|
|chips:classic|Клубная классика|level|12|в подборке|
|chips:ceramic|Керамика|level|17|в подборке|
|chips:tournament|Турнирный набор|level|26|в подборке|
|pedals:classic|Клубные педали|level|12|в подборке|
|pedals:aluminium|Алюминий · спорт|level|27|в подборке|
|pedals:formula|Formula · педальный узел|level|55|в подборке|
|steering:classic|Клубный руль|level|12|в подборке|
|steering:sport|Спортивный D-руль|level|23|в подборке|
|steering:formula|Формула 21|level|49|в подборке|
|turbine:classic|Клубная турбина|level|12|в подборке|
|turbine:boost|Турбина Boost|level|29|в подборке|
|turbine:twin|Двойной наддув|level|60|в подборке|
|turbine:twinBig|Две большие турбины|level|75|в подборке|
|exhaust:classic|Клубный выхлоп|level|12|в подборке|
|exhaust:dual|Двойной выхлоп|level|22|в подборке|
|exhaust:titanium|Титановый квартет|level|49|в подборке|
|patch:none|Без нашивки|level|0|в подборке|
|patch:name|Своё слово|level|10|в подборке|
|patch:aces|Карманные тузы|level|2|в подборке|
|patch:sevenTwo|Семь — два|level|7|в подборке|
|suit:none|Без верха|level|0|в подборке|
|pants:boxers|Трусы|level|0|в подборке|
|shoes:none|Босиком|level|0|в подборке|
|wheels:bronzeSix|Шесть спиц · бронза|level|16|в подборке|
|wheels:deepFive|Глубокая полка · пять спиц|level|19|в подборке|
|wheels:crossMesh|Классическая сетка|level|22|в подборке|
|wheels:splitY|Раздвоенные Y-лучи|level|26|в подборке|
|wheels:concaveTen|Вогнутые десять|level|29|в подборке|
|wheels:muscleFive|Muscle · широкие пять|level|34|в подборке|
|wheels:turbofan|Турбо-вентилятор|level|38|в подборке|
|wheels:triBlade|Три лопасти|level|43|в подборке|
|wheels:rallyMulti|Ралли · белые лучи|level|49|в подборке|
|wheels:splitStar|Звезда · десять пар|level|60|в подборке|
|brakes:stock|Штатные тормоза|level|12|в подборке|
|brakes:red|Красные суппорты|level|16|в подборке|
|brakes:gold|Золотые суппорты|level|26|в подборке|
|brakes:ceramic|Карбон-керамика|level|55|в подборке|
|nitrous:none|Без баллона|level|12|в подборке|
|nitrous:blue|Синий баллон|level|22|в подборке|
|nitrous:twin|Два баллона|level|43|в подборке|
|nitrous:triple|Три баллона · N₂O|level|60|в подборке|
|seat:none|Без ковша|level|12|в подборке|
|seat:red|Красное спорткресло|level|21|в подборке|
|seat:carbon|Карбоновое спорткресло|level|38|в подборке|
|seat:emerald|Изумрудный GT · с подлокотниками|level|26|в подборке|
|seat:ivory|Айвори GT · длинная подушка|level|55|в подборке|
|glassTint:original|Заводское стекло|level|12|в подборке|
|glassTint:clear|Прозрачное|level|12|в подборке|
|glassTint:smoke|Лёгкий дым|level|16|в подборке|
|glassTint:dark|Тёмный графит|level|26|в подборке|
|glassTint:black|Чёрная тонировка|level|38|в подборке|
|glassTint:bronze|Бронзовая|level|22|в подборке|
|glassTint:blue|Синяя атермальная|level|29|в подборке|
|glassTint:violet|Фиолетовый хамелеон|level|43|в подборке|
|steering:drift|Drift · глубокий вылет|level|22|в подборке|
|steering:carbonD|Carbon D · алькантара|level|29|в подборке|
|steering:woodHeritage|Heritage · орех и хром|level|19|в подборке|
|steering:rallySuede|Rally · замша и красная метка|level|26|в подборке|
|steering:trackYoke|Track · открытый штурвал|level|49|в подборке|
|steering:luxurySport|Sport Luxury · кожа и металл|level|38|в подборке|
|headlights:bavarianTwin|Bavarian Sport · двойные кольца|level|26|в подборке|
|headlights:bavarianLaser|Bavarian Laser · двойные L|level|55|в подборке|
|headlights:stuttgartArc|Stuttgart Sport · световая дуга|level|34|в подборке|
|headlights:stuttgartPixel|Stuttgart Digital · пиксели|level|60|в подборке|
|headlights:doubleU|Двойные U-скобы|level|29|в подборке|
|headlights:hexEyes|Угловатые двойные глазки|level|49|в подборке|
|headlights:ledBrow|LED-бровь · линза|level|38|в подборке|
|headlights:triBeam|Три луча · LED|level|65|в подборке|
|headlights:angel|Ангельские глазки|level|19|в подборке|
|headlights:doubleLens|Двойные линзы|level|26|в подборке|
|headlights:hexLed|LED-соты|level|34|в подборке|
|headlights:amberCross|Янтарный крест|level|22|в подборке|
|headlights:smoked|Тёмная оптика|level|43|в подборке|
|headlights:laserBar|Тонкие LED-лезвия|level|49|в подборке|
|headlights:rallyQuad|Раллийный квартет|level|55|в подборке|
|headlights:squareRetro|Квадратный ретро-спорт|level|16|в подборке|
|trim:brushedSteel|Шлифованная сталь|level|16|в подборке|
|trim:gunmetal|Матовый ганметал|level|22|в подборке|
|trim:cobalt|Анодированный кобальт|level|26|в подборке|
|trim:anodizedRed|Красный анод|level|29|в подборке|
|trim:champagne|Шампань|level|38|в подборке|
|trim:titaniumBlue|Воронёный титан|level|55|в подборке|
|trim:satinNickel|Сатиновый никель|level|60|в подборке|
|trim:mirrorViolet|Фиолетовый хром|level|75|в подборке|
|upholstery:cognac|Коньячная кожа|level|16|в подборке|
|upholstery:ivory|Кожа айвори|level|19|в подборке|
|upholstery:redDiamond|Красные ромбы|level|26|в подборке|
|upholstery:blueSuede|Синяя замша|level|34|в подборке|
|upholstery:greenSuede|Изумрудная замша|level|43|в подборке|
|upholstery:carbonWeave|Карбоновое плетение|level|49|в подборке|
|upholstery:whiteDiamond|Светлые ромбы|level|60|в подборке|
|upholstery:redStitch|Чёрная кожа · красная строчка|level|70|в подборке|
|frontBumper:streetLow|Передний Street Low|level|22|в подборке|
|frontBumper:driftWide|Передний Drift Wide|level|43|в подборке|
|frontBumper:trackGT|Передний Track GT|level|70|в подборке|
|rearBumper:streetLow|Задний Street Low|level|22|в подборке|
|rearBumper:driftWide|Задний Drift Wide|level|43|в подборке|
|rearBumper:trackGT|Задний Track GT|level|70|в подборке|
|badge:none|Без значков|level|12|в подборке|
|badge:tournament-king|Первая победа|achievement|1|в подборке|
|badge:day-hero|Герой дня|achievement|1|в подборке|
|badge:millionaire|Миллионер|achievement|1|в подборке|
|badge:month-champion|Чемпион месяца|achievement|1|в подборке|
|badge:rating-top10|Топ-10 рейтинга|achievement|1|в подборке|
|badge:sng-champion|Чемпион СНГ|achievement|1|в подборке|
|vinyl:none|Без винила|level|12|в подборке|
|vinyl:stripes|Две полосы|level|13|в подборке|
|vinyl:club|Клубная пика|level|16|в подборке|
|vinyl:checker|Клетка на старте|level|19|в подборке|
|vinyl:river|Ривер не подвёл|level|24|в подборке|
|vinyl:fish|Рыба за рулём|level|32|в подборке|
|vinyl:glitch|Неоновый сбой|level|43|в подборке|
|vinyl:sevenTwo|7–2: верю в чудо|level|56|в подборке|
|vinyl:sakura|Ночной цвет|level|68|в подборке|
|vinyl:topo|Золотой маршрут|level|84|в подборке|
|vinyl:royal|Королевский флеш|level|96|в подборке|
|vinyl:flames|Огненный разгон|level|14|в подборке|
|vinyl:lightning|Разряд|level|14|в подборке|
|vinyl:sunset|Закат в Майами|level|16|в подборке|
|vinyl:carbon|Карбоновый след|level|17|в подборке|
|vinyl:tiger|Тигриный бросок|level|21|в подборке|
|vinyl:camo|Городской камуфляж|level|22|в подборке|
|vinyl:circuit|Цифровая трасса|level|27|в подборке|
|vinyl:waves|Большая волна|level|29|в подборке|
|vinyl:stars|Звёздная ночь|level|35|в подборке|
|vinyl:hex|Соты|level|38|в подборке|
|vinyl:speed|На полной скорости|level|44|в подборке|
|vinyl:lava|Лавовый поток|level|52|в подборке|
|vinyl:ice|Ледяные грани|level|58|в подборке|
|vinyl:confetti|Большая победа|level|64|в подборке|
|vinyl:orbit|Орбита|level|72|в подборке|
|vinyl:name|Своё слово|level|12|в подборке|
|vinyl:mountainPhoto|На фоне гор|level|12|в подборке|
|vinyl:monkeyChampion|ПокерМанки Чемпион!|level|12|в подборке|
|paint:ocean|Глубокий океан|level|14|в подборке|
|paint:graphite|Мокрый асфальт|level|19|в подборке|
|paint:sunset|Закат на трассе|level|28|в подборке|
|paint:mint|Мятный флоп|level|34|в подборке|
|paint:wine|Вишнёвый ривер|level|43|в подборке|
|paint:ice|Ледяной перламутр|level|65|в подборке|
|paint:obsidian|Чёрный бриллиант|level|85|в подборке|
|wheels:copper|Медная сетка|level|23|в подборке|
|wheels:fiveSpoke|Пять лучей|level|34|в подборке|
|wheels:splitSix|Шесть сдвоенных|level|55|в подборке|
|wheels:forged|Кованый веер|level|80|в подборке|
|wheels:legend|Платиновая звезда|level|100|в подборке|
|light:lime|Лаймовый неон|level|43|в подборке|
|light:ultraviolet|Ультрафиолет|level|65|в подборке|
|light:gold|Золотая линия|level|90|в подборке|
|helmet:ruby|Ралли · Грунтовый король|level|7|в подборке|
|helmet:silver|GT · Эндюранс|level|28|в подборке|
|helmet:emerald|Титан · Броня|level|60|в подборке|
|helmet:legend|Королевский туз|level|95|в подборке|
|suit:onyx|Кожаная косуха · 5 ур.|level|5|вне подборки|
|suit:ocean|Синяя джинсовка · 18 ур.|level|18|вне подборки|
|suit:violet|Бордовый бархат · 40 ур.|level|40|вне подборки|
|suit:ivory|Свитер айвори · 70 ур.|level|70|вне подборки|
|suit:legend|Изумрудный бомбер · 100 ур.|level|100|вне подборки|
|pants:ocean|Джинсы индиго · 14 ур.|level|14|вне подборки|
|pants:violet|Табачный вельвет · 34 ур.|level|34|вне подборки|
|pants:ivory|Светлый лён · 65 ур.|level|65|вне подборки|
|pants:legend|Кожаные брюки · 90 ур.|level|90|вне подборки|
|shoes:ocean|Ретро-кроссовки · 9 ур.|level|9|вне подборки|
|shoes:onyx|Высокие ботинки · 6 ур.|level|6|вне подборки|
|shoes:violet|Высокие кеды · 55 ур.|level|55|вне подборки|
|shoes:ice|Кожаные кеды · 75 ур.|level|75|вне подборки|
|shoes:legend|Технологичные кроссовки · 95 ур.|level|95|вне подборки|
|trim:bronze|Сатиновая бронза|level|34|в подборке|
|trim:rose|Розовое золото|level|60|в подборке|
|trim:platinum|Платиновый кант|level|90|в подборке|
|cards:queens|Две дамы|level|34|в подборке|
|cards:jacks|Два валета|level|16|в подборке|
|cards:tens|Пара десяток|level|12|в подборке|
|chips:ocean|Океанический набор|level|34|в подборке|
|chips:ruby|Рубиновый набор|level|49|в подборке|
|chips:noir|Чёрное золото|level|75|в подборке|
|chips:legend|Платиновый набор|level|100|в подборке|
|mirrors:none|Без зеркал|level|12|в подборке|
|mirrors:club|Клубные зеркала|level|16|в подборке|
|mirrors:sport|Спортивные зеркала|level|23|в подборке|
|mirrors:round|Круглые ретро|level|38|в подборке|
|mirrors:aero|Аэрозеркала|level|70|в подборке|
|frontBumper:none|Без бампера|level|12|в подборке|
|frontBumper:club|Клубная дуга|level|17|в подборке|
|frontBumper:sport|Передний спорт|level|28|в подборке|
|frontBumper:rally|Раллийная защита|level|49|в подборке|
|frontBumper:aero|Передний сплиттер|level|85|в подборке|
|rearBumper:none|Без бампера|level|12|в подборке|
|rearBumper:club|Задняя дуга|level|18|в подборке|
|rearBumper:sport|Задний спорт|level|32|в подборке|
|rearBumper:rally|Задняя защита|level|55|в подборке|
|rearBumper:aero|Задний диффузор|level|90|в подборке|
|sideSkirts:none|Без обвесов|level|12|в подборке|
|sideSkirts:club|Клубные пороги|level|19|в подборке|
|sideSkirts:sport|Спортивные пороги|level|34|в подборке|
|sideSkirts:rally|Защитные подножки|level|60|в подборке|
|sideSkirts:aero|Аэропороги|level|80|в подборке|
|suspension:standard|Стандартная высота|level|12|в подборке|
|suspension:raised|Подъём кузова|level|22|в подборке|
|suspension:comfort|Комфортная подвеска|level|29|в подборке|
|suspension:high|Высокая подвеска|level|55|в подборке|
|suspension:rally|Раллийные пружины|level|75|в подборке|
|suspension:extreme|Максимальный подъём|level|100|в подборке|
|windshield:none|Без стекла|level|12|в подборке|
|windshield:deflector|Низкий дефлектор|level|23|в подборке|
|windshield:sport|Спортивное стекло|level|33|в подборке|
|windshield:touring|Панорамное стекло|level|54|в подборке|
|windshield:smoke|Дымчатое стекло|level|74|в подборке|
|windshield:iridium|Иридиевое стекло|level|94|в подборке|
|windshield:highClear|Высокое прозрачное|level|26|в подборке|
|windshield:highSmoke|Высокое дымчатое|level|43|в подборке|
|windshield:grandTour|Гранд-туринг XL|level|65|в подборке|
|windshield:highIridium|Высокое иридиевое|level|80|в подборке|
|headlights:classic|Клубные световые полосы|level|12|в подборке|
|headlights:round|Круглые ретрофары|level|17|в подборке|
|headlights:projector|Линзованные фары|level|32|в подборке|
|headlights:rally|Раллийные фары с защитой|level|58|в подборке|
|headlights:matrix|Матричные LED|level|88|в подборке|
|fenders:none|Без колёсных крыльев|level|12|в подборке|
|fenders:club|Клубные крылья|level|19|в подборке|
|fenders:sport|Спортивные крылья|level|27|в подборке|
|fenders:rally|Раллийные крылья|level|52|в подборке|
|fenders:chrome|Хромированные крылья|level|82|в подборке|
|fenders:aero|Aero · обтекатели колёс|level|85|в подборке|
|spoiler:none|Без спойлера|level|12|в подборке|
|spoiler:lip|Задняя кромка|level|24|в подборке|
|spoiler:sport|Спортивное крыло|level|47|в подборке|
|spoiler:gt|Крыло GT|level|75|в подборке|
|spoiler:double|Двойное крыло|level|100|в подборке|
|wheelSize:standard|16″ · стандарт|level|12|в подборке|
|wheelSize:large|18″ · спорт|level|22|в подборке|
|wheelSize:max|20″ · максимум|level|49|в подборке|
|frontBumper:formula|Formula 21 · двухъярусное крыло|level|55|в подборке|
|frontBumper:formulaPro|Formula Pro · четыре элемента|level|65|в подборке|
|tyreWidth:standard|Штатная ширина|level|12|в подборке|
|tyreWidth:wide|Ширина +25%|level|52|в подборке|
|tyreWidth:ultra|Ширина +45% · Formula|level|72|в подборке|
|tyres:standard|Дорожные шины|level|12|в подборке|
|tyres:semi|Track · полуслики|level|24|в подборке|
|tyres:soft|Formula Soft · красная маркировка|level|55|в подборке|
|tyres:medium|Formula Medium · жёлтая маркировка|level|62|в подборке|
|tyres:hard|Formula Hard · белая маркировка|level|68|в подборке|
|tyres:wet|Formula Wet · дождевые|level|76|в подборке|
|turbine:formula|Formula · закрытый силовой блок|level|60|в подборке|
|frontBumper:formulaElite|Formula Elite · гоночный нос|level|82|в подборке|
|rearBumper:formula|Formula · задний диффузор|level|56|в подборке|
|rearBumper:formulaPro|Formula Pro · гоночный диффузор|level|78|в подборке|
|sideSkirts:formula|Formula · боковые понтоны|level|58|в подборке|
|sideSkirts:formulaPro|Formula Pro · карбоновые понтоны|level|80|в подборке|
|spoiler:formula|Formula · заднее антикрыло|level|60|в подборке|
|spoiler:formulaPro|Formula Pro · высокое антикрыло|level|85|в подборке|
|helmet:formulaCrimson|Formula · Crimson Carbon|level|54|в подборке|
|helmet:formulaGold|Formula · Ivory Gold|level|74|в подборке|
|suit:acesGoldTank|Майка · Два туза · Золото|level|0|в подборке|
|suit:acesIvoryTank|Майка · Два туза · Клубная|level|0|в подборке|
|suit:mankiChampionTank|Майка · ПокерМанки · Чемпион|level|0|в подборке|
|suit:poker21BlackTank|Майка · Poker21 · Black Label|level|0|в подборке|
|suit:poker21RedTank|Майка · Poker21 · Красная серия|level|0|в подборке|
|suit:allInNightTank|Майка · Олл-ин · Ночная игра|level|0|в подборке|
|suit:riverClubTank|Майка · Ривер · На моей стороне|level|0|в подборке|
|suit:palmTank|Майка · Пальмовый ривер|level|0|в подборке|
|suit:flamingoTank|Майка · Фламинго|level|2|вне подборки|
|suit:bananaTank|Майка · Банан на отдыхе|level|4|вне подборки|
|pants:sandShorts|Шорты · Песочный пляж|level|0|в подборке|
|pants:oceanShorts|Шорты · Океанический олл-ин|level|2|в подборке|
|pants:flamingoShorts|Шорты · Розовый фламинго|level|4|вне подборки|
|hat:strawSun|Соломенная шляпа|level|0|в подборке|
|hat:duckBucket|Панама · Утка на голове|level|2|в подборке|
|hat:propellerCap|Кепка · Вертолётный олл-ин|level|4|в подборке|
|bracelet:braceletGoldCuff|Золотой браслет|level|30|в подборке|
|bracelet:braceletSilverCuff|Серебряный браслет|level|0|в подборке|
|bracelet:braceletGoldChain|Золотая цепочка на руку|level|30|в подборке|
|bracelet:braceletSilverChain|Серебряная цепочка на руку|level|0|в подборке|
|watch:rolexSubmariner|Rolex · Submariner|level|30|в подборке|
|watch:rolexGMT|Rolex · GMT-Master II Pepsi|level|45|в подборке|
|watch:rolexDaytona|Rolex · Daytona Panda|level|60|в подборке|
|watch:rolexDayDate|Rolex · Day-Date President|level|75|в подборке|
|watch:royalSkeleton|Скелетон · Royal Mechanics|level|85|в подборке|
|watch:diamondRoyal|Diamond Royal · Платина|level|100|в подборке|
|hat:pokerFlatCap|Poker21 · Прямой козырёк|level|0|в подборке|
|hat:pokerClassicCap|Poker21 · Классическая кепка|level|0|в подборке|
|suit:acesTee|Футболка · Два туза|level|0|скрыт|
|suit:allinTee|Футболка · Олл-ин|level|2|скрыт|
|suit:bananaBluffTee|Футболка · Банановый блеф|level|4|скрыт|
|suit:riverTee|Футболка · Ривер мой|level|7|скрыт|
|hat:italianFedora|Итальянская федора|level|9|в подборке|
|hat:pokerWhiteCap|Poker21 · White & Green|level|1|в подборке|
|hat:pokerBurgundyCap|Poker21 · Burgundy Club|level|3|в подборке|
|hat:papakha|Папаха · Кавказ|level|18|в подборке|
|hat:ushanka|Ушанка · СССР|level|8|в подборке|
|hat:gopnikFlatCap|Кепка · Девяностые|level|2|в подборке|
|hat:furBoyar|Меховая шапка · Боярская|level|28|в подборке|
|suit:sovietShearling|Дублёнка · СССР|level|13|в подборке|
|shoes:valenki|Валенки · СССР|level|10|в подборке|
|suit:navyBusiness|Костюм · Синий дипломат|level|16|в подборке|
|pants:navyBusinessPants|Брюки · Синий дипломат|level|15|в подборке|
|suit:charcoalBusiness|Костюм · Графитовый советник|level|26|в подборке|
|pants:charcoalBusinessPants|Брюки · Графитовый советник|level|24|в подборке|
|suit:stussyBasicTee|Stüssy · Basic Tee|level|2|скрыт|
|suit:jordanBrooklyn|Jordan · Brooklyn Fleece|level|7|в подборке|
|suit:ralphPoloTee|Ralph Lauren · Iconic Polo|level|14|скрыт|
|suit:stoneOvershirt|Stone Island · Overshirt|level|40|в подборке|
|suit:monclerMaya|Moncler · Maya|level|65|в подборке|
|suit:gucciWebCardigan|Gucci · Web Cardigan|level|75|в подборке|
|suit:lvVarsity|Louis Vuitton · Varsity|level|90|в подборке|
|pants:nikeClubJoggers|Nike · Club Joggers|level|4|в подборке|
|pants:stoneCargo|Stone Island · Cargo|level|23|в подборке|
|pants:gucciGGpants|Gucci · GG Gabardine|level|70|в подборке|
|shoes:jordanBlackToe|Jordan 1 · Black Toe|level|18|в подборке|
|shoes:lvTrainer|Louis Vuitton · LV Trainer|level|95|в подборке|
|shoes:nikeAirForceWhite|Nike · Air Force 1 White|level|4|в подборке|
|shoes:nikeDunkPanda|Nike · Dunk Low Panda|level|9|в подборке|
|shoes:jordanChicago|Jordan 1 · Chicago|level|16|в подборке|
|suit:gucciRomaJacket|Gucci · Roma Track Jacket|level|50|в подборке|
|pants:gucciRomaPants|Gucci · Roma Track Pants|level|48|в подборке|
|shoes:gucciAce|Gucci · Ace Web|level|46|в подборке|
|suit:balenciagaUrbanHoodie|Balenciaga · Urban Hoodie|level|65|в подборке|
|pants:balenciagaUrbanPants|Balenciaga · Urban Cargo|level|62|в подборке|
|shoes:balenciagaTrack|Balenciaga · Track|level|60|в подборке|
|suit:pradaReNylonJacket|Prada · Re-Nylon Jacket|level|78|в подборке|
|pants:pradaReNylonPants|Prada · Re-Nylon Pants|level|75|в подборке|
|shoes:pradaAmericaCup|Prada · America's Cup|level|72|в подборке|
|hair:hairNatural|Небрежная классика|level|0|в подборке|
|hair:hairBuzz|Короткий ёжик|level|0|в подборке|
|hair:hairBald|Бритая голова|level|0|в подборке|
|hair:hairPompadour|Помпадур|level|0|в подборке|
|hair:hairCurly|Кудри|level|0|в подборке|
|hair:hairSidePart|Боковой пробор|level|0|в подборке|
|hair:hairMohawk|Ирокез|level|0|в подборке|
|hair:hairSilver|Серебряный зачёс|level|0|в подборке|
|hair:hairRocker|Рокер|level|0|в подборке|
|hair:hairBlond|Светлые шипы|level|0|в подборке|
|hair:hairDreads|Дреды|level|0|в подборке|
|hair:hairAfro|Рыжее афро|level|0|в подборке|
|hair:hairBlue|Синий панк|level|0|в подборке|
|body:bodySlim|Худой|level|0|в подборке|
|body:bodyNormal|Спортивный|level|0|в подборке|
|body:bodyBelly|Толстый|level|0|в подборке|
|hat:none|Без шляпы|level|0|в подборке|
|suit:leatherBiker|Кожаная косуха|level|0|в подборке|
|suit:denimTrucker|Синяя джинсовка|level|0|вне подборки|
|suit:cableKnit|Свитер айвори|level|2|в подборке|
|suit:suedeCamel|Замшевая куртка|level|3|вне подборки|
|suit:navyBlazer|Синий пиджак|level|5|в подборке|
|suit:velvetDinner|Бордовый бархат|level|8|вне подборки|
|suit:utilitySage|Куртка сафари|level|10|вне подборки|
|suit:varsityCream|Клубный бомбер|level|14|в подборке|
|suit:charcoalHoodie|Графитовое худи|level|18|в подборке|
|suit:sandPuffer|Песочный пуховик|level|23|вне подборки|
|suit:corduroyShirt|Вельветовая рубашка|level|28|вне подборки|
|suit:emeraldBomber|Изумрудный бомбер|level|40|вне подборки|
|pants:indigoJeans|Джинсы индиго|level|0|в подборке|
|pants:washedJeans|Светлый деним|level|0|в подборке|
|pants:blackDenim|Чёрные джинсы|level|2|в подборке|
|pants:sandChinos|Песочные чиносы|level|3|в подборке|
|pants:oliveCargo|Оливковые карго|level|5|в подборке|
|pants:woolCharcoal|Шерстяные брюки|level|8|в подборке|
|pants:ivoryLinen|Светлый лён|level|10|в подборке|
|pants:corduroyBrown|Табачный вельвет|level|14|вне подборки|
|pants:graphiteJoggers|Графитовые джоггеры|level|18|в подборке|
|pants:navyPinstripe|Брюки в полоску|level|13|в подборке|
|pants:brownLeather|Кожаные брюки|level|28|вне подборки|
|pants:grayPlaid|Серая клетка|level|26|вне подборки|
|shoes:ivoryLow|Кожаные кеды|level|0|в подборке|
|shoes:suedeChelsea|Замшевые челси|level|0|в подборке|
|shoes:blackOxford|Чёрные оксфорды|level|2|в подборке|
|shoes:retroRunner|Ретро-кроссовки|level|3|в подборке|
|shoes:brownLoafers|Кожаные лоферы|level|5|в подборке|
|shoes:combatBlack|Высокие ботинки|level|3|в подборке|
|shoes:greenCourt|Зелёный корт|level|10|вне подборки|
|shoes:burgundyBrogue|Бордовые броги|level|14|вне подборки|
|shoes:desertSand|Песочные дезерты|level|5|в подборке|
|shoes:silverTech|Технологичные кроссовки|level|23|вне подборки|
|shoes:canvasHigh|Высокие кеды|level|28|в подборке|
|shoes:hikingBrown|Ботинки хайкер|level|18|в подборке|
|shoes:redMoccasins|Красные мокасины|level|1|в подборке|
|glasses:aviatorGold|Золотые авиаторы|level|0|в подборке|
|glasses:wayfarerBlack|Чёрный ацетат|level|0|в подборке|
|glasses:roundGold|Круглая оправа|level|2|в подборке|
|glasses:rimlessSilver|Серебряные без оправы|level|3|в подборке|
|glasses:tortoise|Черепаховая оправа|level|5|в подборке|
|glasses:ovalBlack|Узкие овальные|level|8|в подборке|
|glasses:sportMirror|Зеркальные спортивные|level|10|в подборке|
|glasses:browline|Оправа шампань|level|14|в подборке|
|watch:steelBlue|Сталь · синий циферблат|level|0|в подборке|
|watch:roseDress|Розовое золото|level|0|в подборке|
|watch:carbonChrono|Карбоновый хронограф|level|2|в подборке|
|watch:goldClassic|Золотая классика|level|3|в подборке|
|watch:squareDress|Прямоугольная классика|level|5|в подборке|
|watch:greenDiver|Зелёный дайвер|level|8|в подборке|
|watch:smartBlack|Смарт-часы|level|10|в подборке|
|watch:bronzePilot|Бронзовый пилот|level|14|в подборке|
|necklace:silverChain|Серебряная цепь|level|0|в подборке|
|necklace:goldChain|Золотая цепь|level|0|в подборке|
|necklace:blackBeads|Чёрные бусины|level|2|в подборке|
|necklace:goldPendant|Золотой кулон|level|3|в подборке|
|necklace:silverTag|Серебряный жетон|level|5|в подборке|
|necklace:pearl|Жемчужное ожерелье|level|8|в подборке|
|necklace:acesPendant|Два туза · золото|level|10|в подборке|
|necklace:spadeDiamond|Бриллиантовая пика|level|14|в подборке|
|necklace:crownPendant|Корона чемпиона|level|18|в подборке|
|necklace:poker21Pendant|POKER21 · лёд|level|23|в подборке|
|necklace:nicknameBling|Блинг с вашим ником|level|28|в подборке|
|ring:silverSpade|Перстень · Серебряная пика|level|2|в подборке|
|ring:clubSignet|Печатка · Poker21|level|7|в подборке|
|ring:goldAces|Перстень · Золотые тузы|level|18|в подборке|
|ring:rubyLion|Перстень · Рубиновая корона|level|34|в подборке|
|ring:emeraldCrown|Перстень · Изумрудная корона|level|65|в подборке|
|ring:diamondKing|Перстень · Бриллиантовый король|level|90|в подборке|
|ring:monthChampion|Перстень · Игрок месяца|honor|1|в подборке|
|glasses:none|Без очков|level|0|в подборке|
|watch:none|Без часов|level|0|в подборке|
|necklace:none|Без украшения|level|0|в подборке|
|ring:none|Без перстня|level|0|в подборке|
|bracelet:none|Без браслета|level|0|в подборке|
|suit:collection_tropical|Верх · Тропический ривер|level|0|вне подборки|
|pants:collection_tropical|Брюки · Тропический ривер|level|0|вне подборки|
|shoes:collection_tropical|Обувь · Тропический ривер|level|0|вне подборки|
|suit:collection_flamingo|Верх · Фламинго на отдыхе|level|5|вне подборки|
|pants:collection_flamingo|Брюки · Фламинго на отдыхе|level|4|вне подборки|
|shoes:collection_flamingo|Обувь · Фламинго на отдыхе|level|3|вне подборки|
|suit:collection_icecream|Верх · Мороженое на ривере|level|45|вне подборки|
|pants:collection_icecream|Брюки · Мороженое на ривере|level|44|вне подборки|
|shoes:collection_icecream|Обувь · Мороженое на ривере|level|43|вне подборки|
|suit:collection_banana|Верх · Банановый магнат|level|55|вне подборки|
|pants:collection_banana|Брюки · Банановый магнат|level|54|вне подборки|
|shoes:collection_banana|Обувь · Банановый магнат|level|53|вне подборки|
|suit:collection_duck|Верх · Утиный олл-ин|level|25|вне подборки|
|pants:collection_duck|Брюки · Утиный олл-ин|level|24|вне подборки|
|shoes:collection_duck|Обувь · Утиный олл-ин|level|23|вне подборки|
|suit:collection_pajama|Верх · Сонный чемпион|level|15|вне подборки|
|pants:collection_pajama|Брюки · Сонный чемпион|level|14|вне подборки|
|shoes:collection_pajama|Обувь · Сонный чемпион|level|13|вне подборки|
|suit:collection_rain|Верх · После дождичка|level|35|вне подборки|
|pants:collection_rain|Брюки · После дождичка|level|34|вне подборки|
|shoes:collection_rain|Обувь · После дождичка|level|33|вне подборки|
|suit:collection_snow|Верх · Снежный йети|level|10|вне подборки|
|pants:collection_snow|Брюки · Снежный йети|level|9|вне подборки|
|shoes:collection_snow|Обувь · Снежный йети|level|8|вне подборки|
|suit:collection_ski|Верх · Чёрная трасса|level|65|вне подборки|
|pants:collection_ski|Брюки · Чёрная трасса|level|64|вне подборки|
|shoes:collection_ski|Обувь · Чёрная трасса|level|63|вне подборки|
|suit:collection_holiday|Верх · Олень пошёл олл-ин|level|80|вне подборки|
|pants:collection_holiday|Брюки · Олень пошёл олл-ин|level|79|вне подборки|
|shoes:collection_holiday|Обувь · Олень пошёл олл-ин|level|78|вне подборки|
|suit:collection_space|Верх · Космический банан|level|90|вне подборки|
|pants:collection_space|Брюки · Космический банан|level|89|вне подборки|
|shoes:collection_space|Обувь · Космический банан|level|88|вне подборки|
|suit:outfit_fisherman_suit|Верх · Рыбак|level|40|в подборке|
|pants:outfit_fisherman_pants|Брюки · Рыбак|level|40|в подборке|
|shoes:outfit_fisherman_shoes|Обувь · Рыбак|level|40|в подборке|
|hat:outfit_fisherman_hat|Головной убор · Рыбак|level|40|в подборке|
|glasses:outfit_fisherman_glasses|Очки · Рыбак|level|40|в подборке|
|necklace:outfit_fisherman_necklace|Кулон · Рыбак|level|40|в подборке|
|watch:outfit_fisherman_watch|Часы · Рыбак|level|40|в подборке|
|bracelet:outfit_fisherman_bracelet|Браслет · Рыбак|level|40|в подборке|
|gloves:outfit_fisherman_gloves|Перчатки · Рыбак|level|40|в подборке|
|suit:outfit_bath_suit|Верх · Банный магнат|level|45|вне подборки|
|pants:outfit_bath_pants|Брюки · Банный магнат|level|45|вне подборки|
|shoes:outfit_bath_shoes|Обувь · Банный магнат|level|45|вне подборки|
|hat:outfit_bath_hat|Головной убор · Банный магнат|level|45|вне подборки|
|glasses:outfit_bath_glasses|Очки · Банный магнат|level|45|вне подборки|
|necklace:outfit_bath_necklace|Кулон · Банный магнат|level|45|вне подборки|
|watch:outfit_bath_watch|Часы · Банный магнат|level|45|вне подборки|
|bracelet:outfit_bath_bracelet|Браслет · Банный магнат|level|45|вне подборки|
|gloves:outfit_bath_gloves|Перчатки · Банный магнат|level|45|вне подборки|
|suit:outfit_garden_suit|Верх · Дачный император|level|50|в подборке|
|pants:outfit_garden_pants|Брюки · Дачный император|level|50|в подборке|
|shoes:outfit_garden_shoes|Обувь · Дачный император|level|50|в подборке|
|hat:outfit_garden_hat|Головной убор · Дачный император|level|50|в подборке|
|glasses:outfit_garden_glasses|Очки · Дачный император|level|50|в подборке|
|necklace:outfit_garden_necklace|Кулон · Дачный император|level|50|в подборке|
|watch:outfit_garden_watch|Часы · Дачный император|level|50|в подборке|
|bracelet:outfit_garden_bracelet|Браслет · Дачный император|level|50|в подборке|
|gloves:outfit_garden_gloves|Перчатки · Дачный император|level|50|в подборке|
|suit:outfit_space_suit|Верх · Космонавт|level|55|в подборке|
|pants:outfit_space_pants|Брюки · Космонавт|level|55|в подборке|
|shoes:outfit_space_shoes|Обувь · Космонавт|level|55|в подборке|
|hat:outfit_space_hat|Головной убор · Космонавт|level|55|в подборке|
|necklace:outfit_space_necklace|Кулон · Космонавт|level|55|в подборке|
|watch:outfit_space_watch|Часы · Космонавт|level|55|в подборке|
|bracelet:outfit_space_bracelet|Браслет · Космонавт|level|55|в подборке|
|gloves:outfit_space_gloves|Перчатки · Космонавт|level|55|в подборке|
|suit:outfit_enduro_suit|Верх · Эндуро-райдер|level|60|в подборке|
|pants:outfit_enduro_pants|Брюки · Эндуро-райдер|level|60|в подборке|
|shoes:outfit_enduro_shoes|Обувь · Эндуро-райдер|level|60|в подборке|
|hat:outfit_enduro_hat|Головной убор · Эндуро-райдер|level|60|в подборке|
|glasses:outfit_enduro_glasses|Очки · Эндуро-райдер|level|60|в подборке|
|necklace:outfit_enduro_necklace|Кулон · Эндуро-райдер|level|60|в подборке|
|watch:outfit_enduro_watch|Часы · Эндуро-райдер|level|60|в подборке|
|bracelet:outfit_enduro_bracelet|Браслет · Эндуро-райдер|level|60|в подборке|
|gloves:outfit_enduro_gloves|Перчатки · Эндуро-райдер|level|60|в подборке|
|belt:none|Без дополнительного пояса|level|0|в подборке|
|belt:yearChampion|Пояс · Чемпион года|honor|1|в подборке|
|belt:leatherBlack|Чёрная кожа|level|1|в подборке|
|belt:leatherBrown|Коньячная кожа|level|3|в подборке|
|belt:wovenOlive|Оливковая стропа|level|5|в подборке|
|gloves:none|Без перчаток|level|0|в подборке|


## Коллекции

|ID|Название|Состав|Эффект|
|---|---|---|---|
|tropical|Тропический ривер|suit = collection_tropical, pants = collection_tropical, shoes = collection_tropical|Пальмовый бриз|
|flamingo|Фламинго на отдыхе|suit = collection_flamingo, pants = collection_flamingo, shoes = collection_flamingo|Розовый закат|
|snow|Снежный йети|suit = collection_snow, pants = collection_snow, shoes = collection_snow|Снежный вихрь|
|pajama|Сонный чемпион|suit = collection_pajama, pants = collection_pajama, shoes = collection_pajama|Сладкий сон|
|duck|Утиный олл-ин|suit = collection_duck, pants = collection_duck, shoes = collection_duck|Утиный парад|
|rain|После дождичка|suit = collection_rain, pants = collection_rain, shoes = collection_rain|Капли удачи|
|icecream|Мороженое на ривере|suit = collection_icecream, pants = collection_icecream, shoes = collection_icecream|Сахарное конфетти|
|banana|Банановый магнат|suit = collection_banana, pants = collection_banana, shoes = collection_banana|Банановый джекпот|
|ski|Чёрная трасса|suit = collection_ski, pants = collection_ski, shoes = collection_ski|Гоночные искры|
|holiday|Олень пошёл олл-ин|suit = collection_holiday, pants = collection_holiday, shoes = collection_holiday|Праздничные искры|
|space|Космический банан|suit = collection_space, pants = collection_space, shoes = collection_space|Орбитальное сияние|
|studio_0|Байкер клуба|suit = leatherBiker, pants = blackDenim, shoes = combatBlack|Клубное сияние|
|studio_1|Деним выходного дня|suit = denimTrucker, pants = indigoJeans, shoes = ivoryLow|Клубное сияние|
|studio_2|Тихая роскошь|suit = cableKnit, pants = woolCharcoal, shoes = suedeChelsea|Клубное сияние|
|studio_3|Пески Вегаса|suit = suedeCamel, pants = sandChinos, shoes = desertSand|Клубное сияние|
|studio_4|Деловой ривер|suit = navyBlazer, pants = navyPinstripe, shoes = blackOxford|Клубное сияние|
|studio_5|Бархатный вечер|suit = velvetDinner, pants = brownLeather, shoes = burgundyBrogue|Клубное сияние|
|studio_6|Сафари в городе|suit = utilitySage, pants = oliveCargo, shoes = hikingBrown|Клубное сияние|
|studio_7|Клубная сборная|suit = varsityCream, pants = washedJeans, shoes = greenCourt|Клубное сияние|
|studio_8|Выходной в худи|suit = charcoalHoodie, pants = graphiteJoggers, shoes = silverTech|Клубное сияние|
|studio_9|Зимний город|suit = sandPuffer, pants = grayPlaid, shoes = retroRunner|Клубное сияние|
|studio_10|Вельвет и кожа|suit = corduroyShirt, pants = corduroyBrown, shoes = canvasHigh|Клубное сияние|
|studio_11|Изумрудная легенда|suit = emeraldBomber, pants = ivoryLinen, shoes = brownLoafers|Клубное сияние|
|club_classic|Клубная форма|suit = classic, pants = classic, shoes = classic|Клубное сияние|
|club_ruby|Красная линия|suit = ruby, pants = ruby, shoes = ruby|Клубное сияние|
|club_midnight|Ночная смена|suit = midnight, pants = midnight, shoes = gold|Клубное сияние|
|club_onyx|Графитовая куртка|suit = onyx, pants = onyx, shoes = onyx|Клубное сияние|
|club_ocean|Синяя трасса|suit = ocean, pants = ocean, shoes = ocean|Клубное сияние|
|club_violet|Фиолетовый рейс|suit = violet, pants = violet, shoes = violet|Клубное сияние|
|club_ivory|Светлая серия|suit = ivory, pants = ivory, shoes = ice|Клубное сияние|
|club_legend|Золотая серия|suit = legend, pants = legend, shoes = legend|Клубное сияние|
|beachPalm|Пальмовый пляж|suit = palmTank, pants = sandShorts, shoes = classic|Летнее настроение|
|beachFlamingo|Фламинго у океана|suit = flamingoTank, pants = oceanShorts, shoes = ivoryLow|Летнее настроение|
|beachBanana|Банан в отпуске|suit = bananaTank, pants = flamingoShorts, shoes = retroRunner|Летнее настроение|
|tank_acesGoldTank|Майка · Два туза · Золото|suit = acesGoldTank, pants = sandShorts, shoes = classic|Клубное лето|
|tank_acesIvoryTank|Майка · Два туза · Клубная|suit = acesIvoryTank, pants = sandShorts, shoes = classic|Клубное лето|
|tank_mankiChampionTank|Майка · ПокерМанки · Чемпион|suit = mankiChampionTank, pants = sandShorts, shoes = classic|Клубное лето|
|tank_poker21BlackTank|Майка · Poker21 · Black Label|suit = poker21BlackTank, pants = sandShorts, shoes = classic|Клубное лето|
|tank_poker21RedTank|Майка · Poker21 · Красная серия|suit = poker21RedTank, pants = sandShorts, shoes = classic|Клубное лето|
|tank_allInNightTank|Майка · Олл-ин · Ночная игра|suit = allInNightTank, pants = sandShorts, shoes = classic|Клубное лето|
|tank_riverClubTank|Майка · Ривер · На моей стороне|suit = riverClubTank, pants = sandShorts, shoes = classic|Клубное лето|
|tee_acesTee|Два туза на районе|suit = acesTee, pants = blackDenim, shoes = ivoryLow|Клубное лето|
|tee_allinTee|Олл-ин на пляже|suit = allinTee, pants = sandShorts, shoes = classic|Клубное лето|
|tee_bananaBluffTee|Банановый блеф|suit = bananaBluffTee, pants = oceanShorts, shoes = ivoryLow|Клубное лето|
|tee_riverTee|Ривер мой|suit = riverTee, pants = flamingoShorts, shoes = retroRunner|Клубное лето|
|brand_stussyBasicTee|Stüssy · Basic Tee|suit = stussyBasicTee, pants = nikeClubJoggers, shoes = ivoryLow|Полный образ|
|brand_jordanBrooklyn|Jordan · Brooklyn Fleece|suit = jordanBrooklyn, pants = nikeClubJoggers, shoes = jordanBlackToe|Полный образ|
|brand_ralphPoloTee|Ralph Lauren · Iconic Polo|suit = ralphPoloTee, pants = sandChinos, shoes = blackOxford|Полный образ|
|brand_stoneOvershirt|Stone Island · Overshirt|suit = stoneOvershirt, pants = stoneCargo, shoes = hikingBrown|Полный образ|
|brand_monclerMaya|Moncler · Maya|suit = monclerMaya, pants = blackDenim, shoes = jordanBlackToe|Полный образ|
|brand_gucciWebCardigan|Gucci · Web Cardigan|suit = gucciWebCardigan, pants = gucciGGpants, shoes = lvTrainer|Полный образ|
|brand_lvVarsity|Louis Vuitton · Varsity|suit = lvVarsity, pants = gucciGGpants, shoes = lvTrainer|Полный образ|
|new_gucciRoma|Gucci · Roma|suit = gucciRomaJacket, pants = gucciRomaPants, shoes = gucciAce|Полный образ|
|new_balenciagaUrban|Balenciaga · Urban|suit = balenciagaUrbanHoodie, pants = balenciagaUrbanPants, shoes = balenciagaTrack|Полный образ|
|new_pradaReNylon|Prada · Re-Nylon|suit = pradaReNylonJacket, pants = pradaReNylonPants, shoes = pradaAmericaCup|Полный образ|
|new_navyBusiness|Синий дипломат|suit = navyBusiness, pants = navyBusinessPants, shoes = blackOxford|Полный образ|
|new_charcoalBusiness|Графитовый советник|suit = charcoalBusiness, pants = charcoalBusinessPants, shoes = blackOxford|Полный образ|
|new_nikeWhite|Белый Nike|suit = stussyBasicTee, pants = nikeClubJoggers, shoes = nikeAirForceWhite|Полный образ|
|new_nikePanda|Nike Panda|suit = jordanBrooklyn, pants = blackDenim, shoes = nikeDunkPanda|Полный образ|
|new_jordanChicago|Jordan Chicago|suit = jordanBrooklyn, pants = nikeClubJoggers, shoes = jordanChicago|Полный образ|
|new_sovietWinter|Советская зима|suit = sovietShearling, pants = woolCharcoal, shoes = valenki|Полный образ|


## Темы

|Название|Уровень|Состав|
|---|---|---|
|Рыбак · Последний заброс|40|suit = outfit_fisherman_suit, pants = outfit_fisherman_pants, shoes = outfit_fisherman_shoes, hat = outfit_fisherman_hat, glasses = outfit_fisherman_glasses, necklace = outfit_fisherman_necklace, watch = outfit_fisherman_watch, bracelet = outfit_fisherman_bracelet, gloves = outfit_fisherman_gloves|
|Банный магнат · Пар — мой банк|45|suit = outfit_bath_suit, pants = outfit_bath_pants, shoes = outfit_bath_shoes, hat = outfit_bath_hat, glasses = outfit_bath_glasses, necklace = outfit_bath_necklace, watch = outfit_bath_watch, bracelet = outfit_bath_bracelet, gloves = outfit_bath_gloves|
|Дачный император · Властелин кабачков|50|suit = outfit_garden_suit, pants = outfit_garden_pants, shoes = outfit_garden_shoes, hat = outfit_garden_hat, glasses = outfit_garden_glasses, necklace = outfit_garden_necklace, watch = outfit_garden_watch, bracelet = outfit_garden_bracelet, gloves = outfit_garden_gloves|
|Космонавт · Олл-ин на орбите|55|suit = outfit_space_suit, pants = outfit_space_pants, shoes = outfit_space_shoes, hat = outfit_space_hat, glasses = none, necklace = outfit_space_necklace, watch = outfit_space_watch, bracelet = outfit_space_bracelet, gloves = outfit_space_gloves|
|Эндуро-райдер · Ривер по бездорожью|60|suit = outfit_enduro_suit, pants = outfit_enduro_pants, shoes = outfit_enduro_shoes, hat = outfit_enduro_hat, glasses = outfit_enduro_glasses, necklace = outfit_enduro_necklace, watch = outfit_enduro_watch, bracelet = outfit_enduro_bracelet, gloves = outfit_enduro_gloves|


## Игровая экипировка

|Категория|Награда|Уровень|
|---|---|---|
|Нарды · доски|Классический орех|1|
|Нарды · доски|Кедровая резьба|5|
|Нарды · доски|Двуглавый орёл|15|
|Нарды · доски|Роза ветров|30|
|Нарды · доски|Северные волки|50|
|Нарды · доски|Два Туза · Клубная резьба|5|
|Нарды · доски|Два Туза · Ночной клуб|30|
|Нарды · доски|Санторини · Бирюза и золото|1|
|Нарды · доски|Зенит · Санкт-Петербург|15|
|Нарды · доски|Краснодар · Краснодар|15|
|Нарды · доски|Локомотив · Москва|15|
|Нарды · доски|Спартак · Москва|15|
|Нарды · доски|ЦСКА · Москва|15|
|Нарды · доски|Металлург · Магнитогорск|15|
|Нарды · доски|Авангард · Омск|15|
|Нарды · доски|Локомотив · Ярославль|15|
|Нарды · доски|Ак Барс · Казань|15|
|Нарды · доски|Северсталь · Череповец|15|
|Нарды · доски|Сибирь · Новосибирск|15|
|Нарды · доски|СКА · Санкт-Петербург|15|
|Нарды · доски|Футбольная арена|1|
|Нарды · доски|Хоккейная арена|1|
|Нарды · доски|Обсидиан и медь|1|
|Нарды · доски|Ледяная Арктика|5|
|Нарды · доски|Японский лак|10|
|Нарды · доски|Изумрудный арт-деко|15|
|Нарды · доски|Космос · Графит и титан|20|
|Нарды · внутренняя отделка|ПокерМанки · Вилла|1|
|Нарды · внутренняя отделка|Два Туза · Изумрудный клуб|1|
|Нарды · внутренняя отделка|Два Туза · Чёрный дракон|1|
|Нарды · внутренняя отделка|Два Туза · Вилла на закате|1|
|Нарды · внутренняя отделка|Два Туза · Клубная жизнь|1|
|Нарды · внутренняя отделка|ПокерМанки · Изумруд|1|
|Нарды · внутренняя отделка|Монфокон|1|
|Нарды · внутренняя отделка|Ореховая инкрустация|1|
|Нарды · внутренняя отделка|Санторини · Лазурный берег|1|
|Нарды · внутренняя отделка|Самарканд|1|
|Нарды · внутренняя отделка|Нефритовый сад|1|
|Нарды · внутренняя отделка|Солнечный обсидиан|1|
|Нарды · внутренняя отделка|Северное сияние|1|
|Нарды · внутренняя отделка|Вааар · Мастер нард|15|
|Нарды · внутренняя отделка|Кулер · Слёзы на шестёрках|15|
|Нарды · внутренняя отделка|Эмиль · Нарды не потянешь|30|
|Нарды · внутренняя отделка|Два Туза · Золотой клуб|5|
|Нарды · внутренняя отделка|Два Туза · Ночная лига|30|
|Нарды · внутренняя отделка|Дракон удачи|50|
|Нарды · внутренняя отделка|Карпы под луной|15|
|Нарды · внутренняя отделка|Лев и солнце|15|
|Нарды · внутренняя отделка|Караван Самарканда|30|
|Нарды · внутренняя отделка|Зенит · Санкт-Петербург|15|
|Нарды · внутренняя отделка|Краснодар · Краснодар|15|
|Нарды · внутренняя отделка|Локомотив · Москва|15|
|Нарды · внутренняя отделка|Спартак · Москва|15|
|Нарды · внутренняя отделка|ЦСКА · Москва|15|
|Нарды · внутренняя отделка|Металлург · Магнитогорск|15|
|Нарды · внутренняя отделка|Авангард · Омск|15|
|Нарды · внутренняя отделка|Локомотив · Ярославль|15|
|Нарды · внутренняя отделка|Ак Барс · Казань|15|
|Нарды · внутренняя отделка|Северсталь · Череповец|15|
|Нарды · внутренняя отделка|Сибирь · Новосибирск|15|
|Нарды · внутренняя отделка|СКА · Санкт-Петербург|15|
|Нарды · внутренняя отделка|Футбольная арена|1|
|Нарды · внутренняя отделка|Хоккейная арена|1|
|Нарды · внутренняя отделка|Обсидиан и медь|1|
|Нарды · внутренняя отделка|Ледяная Арктика|5|
|Нарды · внутренняя отделка|Японский лак|10|
|Нарды · внутренняя отделка|Изумрудный арт-деко|15|
|Нарды · внутренняя отделка|Космос · Графит и титан|20|
|Нарды · кубики|Слоновая кость|1|
|Нарды · кубики|Санторини · Морской жемчуг|1|
|Нарды · кубики|Медовый янтарь|5|
|Нарды · кубики|Нефрит и золото|15|
|Нарды · кубики|Чёрное золото|30|
|Нарды · кубики|Ледяное серебро|50|
|Нарды · кубики|Лунный мрамор|1|
|Нарды · кубики|Мятный лёд|1|
|Нарды · кубики|Гранёный сапфир|5|
|Нарды · кубики|Звёздная пыль|15|
|Нарды · кубики|Лавовый камень|15|
|Нарды · кубики|Карбон и неон|30|
|Нарды · кубики|Обсидиан и медь|1|
|Нарды · кубики|Ледяная Арктика|5|
|Нарды · кубики|Японский лак|10|
|Нарды · кубики|Изумрудный арт-деко|15|
|Нарды · кубики|Космос · Графит и титан|20|
|Нарды · шашки|Резные розетки|5|
|Нарды · шашки|Золотые орлы|15|
|Нарды · шашки|Латунный компас|30|
|Нарды · шашки|Волчьи медальоны|50|
|Нарды · шашки|Бордо · Сливочный жемчуг|1|
|Нарды · шашки|Санторини · Жемчуг и сапфир|1|
|Нарды · шашки|Poker21 Plus|15|
|Нарды · шашки|Мрамор и оникс|1|
|Нарды · шашки|Бирюза и медь|5|
|Нарды · шашки|Карбон и титан|5|
|Нарды · шашки|Звёздные медальоны|15|
|Нарды · шашки|Лава и песок|15|
|Нарды · шашки|Золотые соты|30|
|Нарды · шашки|Вааар · Резной мастер|15|
|Нарды · шашки|Кулер · Слёзы чемпиона|15|
|Нарды · шашки|Эмиль · Уважение|30|
|Нарды · шашки|Два Туза · Клубные печати|5|
|Нарды · шашки|Драконовы печати|50|
|Нарды · шашки|Лунные карпы|15|
|Нарды · шашки|Обсидиан и медь|1|
|Нарды · шашки|Ледяная Арктика|5|
|Нарды · шашки|Японский лак|10|
|Нарды · шашки|Изумрудный арт-деко|15|
|Нарды · шашки|Космос · Графит и титан|20|
|Шахматы · доски|Классическая зелёная|1|
|Шахматы · доски|Слоновая кость|1|
|Шахматы · доски|Океан|1|
|Шахматы · доски|Изумруд|1|
|Шахматы · доски|Резной орех|5|
|Шахматы · доски|Кельтский дуб|10|
|Шахматы · доски|Мрамор и латунь|15|
|Шахматы · доски|Драконы эбена|25|
|Шахматы · доски|Ледяной хрусталь|30|
|Шахматы · доски|Львиный палисандр|40|
|Шахматы · доски|Императорская|50|
|Шахматы · фигуры|Классика|1|
|Шахматы · фигуры|Живые мемы|1|
|Шахматы · фигуры|Слоновая кость и сапфир|1|
|Шахматы · фигуры|Золото и гранат|1|
|Шахматы · фигуры|Королевские|1|
|Шахматы · фигуры|Минимализм|1|
|Шахматы · фигуры|Оникс|1|
|Шахматы · фигуры|Резной Стаунтон|5|
|Шахматы · фигуры|Восточная резьба|15|
|Шахматы · фигуры|Римляне и гладиаторы|20|
|Шахматы · фигуры|Заключённые и надзиратели|35|
|Шахматы · фигуры|Горный хрусталь|30|
|Шахматы · фигуры|Императорский двор|50|
|Бильярд · столы|Тёплый дуб|5|
|Бильярд · столы|Ореховый клуб|10|
|Бильярд · столы|Спорт|15|
|Бильярд · столы|Полночь|20|
|Бильярд · столы|Сапфировый океан|25|
|Бильярд · столы|Серебряная лига|30|
|Бильярд · столы|Карбон|35|
|Бильярд · столы|Бронзовая коллекция|40|
|Бильярд · столы|Обсидиан|45|
|Бильярд · столы|Рубиновый клуб|50|
|Бильярд · столы|Сапфировый престиж|55|
|Бильярд · столы|Изумрудный престиж|60|
|Бильярд · столы|Слоновая кость|65|
|Бильярд · столы|Имперский рубин|70|
|Бильярд · столы|Платиновый мастер|75|
|Бильярд · столы|Два туза · Император|80|
|Бильярд · столы|Корона|85|
|Бильярд · столы|Небесный мастер|90|
|Бильярд · столы|Суверен|95|
|Бильярд · столы|Два туза · Легенда|100|
|Бильярд · кии|Ореховый клуб|10|
|Бильярд · кии|Два туза|20|
|Бильярд · кии|Океан|35|
|Бильярд · кии|Карбон|50|
|Бильярд · кии|Рубиновый|65|
|Бильярд · кии|Именной|80|
|Бильярд · кии|Повелитель стола|100|


## Ключи диспетчера с учётом псевдонимов

|API|Файл|
|---|---|
|/api/city-access|[lib/api-handlers/city-access.js](lib/api-handlers/city-access.js)|
|/api/hall-card-pick|[lib/api-handlers/hall-card-pick.js](lib/api-handlers/hall-card-pick.js)|
|/api/table-alert-settings|[lib/api-handlers/table-alert-settings.js](lib/api-handlers/table-alert-settings.js)|
|/api/cron-table-subscriptions|[lib/api-handlers/cron-table-subscriptions.js](lib/api-handlers/cron-table-subscriptions.js)|
|/api/monkey-race|[lib/api-handlers/monkey-race.js](lib/api-handlers/monkey-race.js)|
|/api/board-games|[lib/api-handlers/board-games.js](lib/api-handlers/board-games.js)|
|/api/nards-tournaments|[lib/api-handlers/nards-tournaments.js](lib/api-handlers/nards-tournaments.js)|
|/api/cron-billiards-wagers|[lib/api-handlers/cron-billiards-wagers.js](lib/api-handlers/cron-billiards-wagers.js)|
|/api/billiards|[lib/api-handlers/billiards.js](lib/api-handlers/billiards.js)|
|/api/starting-hands|[lib/api-handlers/starting-hands.js](lib/api-handlers/starting-hands.js)|
|/api/cash-achievement|[lib/api-handlers/cash-achievement.js](lib/api-handlers/cash-achievement.js)|
|/api/club-cash-replay|[lib/api-handlers/club-cash-replay.js](lib/api-handlers/club-cash-replay.js)|
|/api/club-reviews|[lib/api-handlers/club-reviews.js](lib/api-handlers/club-reviews.js)|
|/api/profile-hero|[lib/api-handlers/profile-hero.js](lib/api-handlers/profile-hero.js)|
|/api/club-honors|[lib/api-handlers/club-honors.js](lib/api-handlers/club-honors.js)|
|/api/player-hall|[lib/api-handlers/player-hall.js](lib/api-handlers/player-hall.js)|
|/api/profile-appearance|[lib/api-handlers/profile-appearance.js](lib/api-handlers/profile-appearance.js)|
|/api/auth-pwa-refresh|[lib/api-handlers/auth-pwa-refresh.js](lib/api-handlers/auth-pwa-refresh.js)|
|/api/auth-telegram|[lib/api-handlers/auth-telegram.js](lib/api-handlers/auth-telegram.js)|
|/api/auth-telegram-login|[lib/api-handlers/auth-telegram-login.js](lib/api-handlers/auth-telegram-login.js)|
|/api/auth-email|[lib/api-handlers/auth-email.js](lib/api-handlers/auth-email.js)|
|/api/auth-email-link|[lib/api-handlers/auth-email-link.js](lib/api-handlers/auth-email-link.js)|
|/api/auth-pwa-code|[lib/api-handlers/auth-pwa-code.js](lib/api-handlers/auth-pwa-code.js)|
|/api/pokerplus-bind|[lib/api-handlers/pokerplus-bind.js](lib/api-handlers/pokerplus-bind.js)|
|/api/pokerplus-unbind|[lib/api-handlers/pokerplus-unbind.js](lib/api-handlers/pokerplus-unbind.js)|
|/api/pokerplus-player|[lib/api-handlers/pokerplus-player.js](lib/api-handlers/pokerplus-player.js)|
|/api/poker21-withdrawals|[lib/api-handlers/poker21-withdrawals.js](lib/api-handlers/poker21-withdrawals.js)|
|/api/ppc-withdrawals|[lib/api-handlers/ppc-withdrawals.js](lib/api-handlers/ppc-withdrawals.js)|
|/api/pokerplus-tables|[lib/api-handlers/pokerplus-tables.js](lib/api-handlers/pokerplus-tables.js)|
|/api/pokerplus-competitions|[lib/api-handlers/pokerplus-competitions.js](lib/api-handlers/pokerplus-competitions.js)|
|/api/pokerplus-maintenance|[lib/api-handlers/pokerplus-maintenance.js](lib/api-handlers/pokerplus-maintenance.js)|
|/api/pokerplus-club-league-data|[lib/api-handlers/pokerplus-club-league-data.js](lib/api-handlers/pokerplus-club-league-data.js)|
|/api/pokerplus-chip-logs|[lib/api-handlers/pokerplus-chip-logs.js](lib/api-handlers/pokerplus-chip-logs.js)|
|/api/pokerplus-chips|[lib/api-handlers/pokerplus-chips.js](lib/api-handlers/pokerplus-chips.js)|
|/api/player-menu-access|[lib/api-handlers/player-menu-access.js](lib/api-handlers/player-menu-access.js)|
|/api/public-player-directory|[lib/api-handlers/public-player-directory.js](lib/api-handlers/public-player-directory.js)|
|/api/player-crm|[lib/api-handlers/player-crm.js](lib/api-handlers/player-crm.js)|
|/api/player-crm-push-event|[lib/api-handlers/player-crm-push-event.js](lib/api-handlers/player-crm-push-event.js)|
|/api/telegram-bot-info|[lib/api-handlers/telegram-bot-info.js](lib/api-handlers/telegram-bot-info.js)|
|/api/cron-exchange|[lib/api-handlers/cron-exchange.js](lib/api-handlers/cron-exchange.js)|
|/api/cron-support-timer|[lib/api-handlers/cron-support-timer.js](lib/api-handlers/cron-support-timer.js)|
|/api/telegram-bot-webhook|[lib/api-handlers/telegram-bot-webhook.js](lib/api-handlers/telegram-bot-webhook.js)|
|/api/livekit-token|[lib/api-handlers/livekit-token.js](lib/api-handlers/livekit-token.js)|
|/api/livekit-egress|[lib/api-handlers/livekit-egress.js](lib/api-handlers/livekit-egress.js)|
|/api/cloudflare-stream|[lib/api-handlers/cloudflare-stream.js](lib/api-handlers/cloudflare-stream.js)|
|/api/streams-current|[lib/api-handlers/streams-current.js](lib/api-handlers/streams-current.js)|
|/api/auth-vk-pwa|[lib/api-handlers/auth-vk-pwa.js](lib/api-handlers/auth-vk-pwa.js)|
|/api/avatar|[lib/api-handlers/avatar.js](lib/api-handlers/avatar.js)|
|/api/chat|[lib/api-handlers/chat.js](lib/api-handlers/chat.js)|
|/api/chat-image|[lib/api-handlers/chat-image.js](lib/api-handlers/chat-image.js)|
|/api/chat-push-subscribe|[lib/api-handlers/chat-push-subscribe.js](lib/api-handlers/chat-push-subscribe.js)|
|/api/chat-push-broadcast|[lib/api-handlers/chat.js](lib/api-handlers/chat.js)|
|/api/chat-push-admin-send|[lib/api-handlers/chat-push-admin-send.js](lib/api-handlers/chat-push-admin-send.js)|
|/api/chat-push-admin-broadcast|[lib/api-handlers/chat-push-admin-broadcast.js](lib/api-handlers/chat-push-admin-broadcast.js)|
|/api/friend-news|[lib/api-handlers/friend-news.js](lib/api-handlers/friend-news.js)|
|/api/cron-friend-news|[lib/api-handlers/cron-friend-news.js](lib/api-handlers/cron-friend-news.js)|
|/api/achievement-notifications|[lib/api-handlers/achievement-notifications.js](lib/api-handlers/achievement-notifications.js)|
|/api/club-choice-vote|[lib/api-handlers/club-choice-vote.js](lib/api-handlers/club-choice-vote.js)|
|/api/sng-champions|[lib/api-handlers/sng-champions.js](lib/api-handlers/sng-champions.js)|
|/api/cron-tournament-bet-close|[lib/api-handlers/cron-tournament-bet-close.js](lib/api-handlers/cron-tournament-bet-close.js)|
|/api/tournament-bet|[lib/api-handlers/tournament-bet.js](lib/api-handlers/tournament-bet.js)|
|/api/transfers|[lib/api-handlers/transfers.js](lib/api-handlers/transfers.js)|
|/api/club-calendar-events|[lib/api-handlers/club-calendar-events.js](lib/api-handlers/club-calendar-events.js)|
|/api/private-cash|[lib/api-handlers/private-cash.js](lib/api-handlers/private-cash.js)|
|/api/visit|[lib/api-handlers/visit.js](lib/api-handlers/visit.js)|
|/api/analytics|[lib/api-handlers/analytics.js](lib/api-handlers/analytics.js)|
|/api/section-views|[lib/api-handlers/section-views.js](lib/api-handlers/section-views.js)|
|/api/account-debug|[lib/api-handlers/account-debug.js](lib/api-handlers/account-debug.js)|
|/api/users|[lib/api-handlers/users.js](lib/api-handlers/users.js)|
|/api/user|[lib/api-handlers/user.js](lib/api-handlers/user.js)|
|/api/admin|[lib/api-handlers/admin.js](lib/api-handlers/admin.js)|
|/api/cron-deposit-notifications|[lib/api-handlers/cron-deposit-notifications.js](lib/api-handlers/cron-deposit-notifications.js)|
|/api/cron-prodamus-shifts|[lib/api-handlers/cron-prodamus-shifts.js](lib/api-handlers/cron-prodamus-shifts.js)|
|/api/cron-mandarin|[lib/api-handlers/cron-mandarin.js](lib/api-handlers/cron-mandarin.js)|
|/api/cashera-webhook|[lib/api-handlers/cashera-webhook.js](lib/api-handlers/cashera-webhook.js)|
|/api/mandarin-webhook|[lib/api-handlers/mandarin-webhook.js](lib/api-handlers/mandarin-webhook.js)|
|/api/robokassa-webhook|[lib/api-handlers/robokassa-webhook.js](lib/api-handlers/robokassa-webhook.js)|
|/api/cron-robokassa|[lib/api-handlers/cron-robokassa.js](lib/api-handlers/cron-robokassa.js)|
|/api/prodamus-webhook|[lib/api-handlers/prodamus-webhook.js](lib/api-handlers/prodamus-webhook.js)|
|/api/admin-deposits|[lib/api-handlers/admin-deposits.js](lib/api-handlers/admin-deposits.js)|
|/api/admin-menu-access|[lib/api-handlers/admin-menu-access.js](lib/api-handlers/admin-menu-access.js)|
|/api/promo|[lib/api-handlers/promo.js](lib/api-handlers/promo.js)|
|/api/pikhanina|[lib/api-handlers/pikhanina.js](lib/api-handlers/pikhanina.js)|
|/api/visitors-list|[lib/api-handlers/visitors-list.js](lib/api-handlers/visitors-list.js)|
|/api/visitor-telegram-status|[lib/api-handlers/visitor-telegram-status.js](lib/api-handlers/visitor-telegram-status.js)|
|/api/setup-qstash-reminder|[lib/api-handlers/setup-qstash-reminder.js](lib/api-handlers/setup-qstash-reminder.js)|
|/api/freeroll-reminder-send|[lib/api-handlers/freeroll-reminder-send.js](lib/api-handlers/freeroll-reminder-send.js)|
|/api/send-to-user|[lib/api-handlers/send-to-user.js](lib/api-handlers/send-to-user.js)|
|/api/send-bulk|[lib/api-handlers/send-bulk.js](lib/api-handlers/send-bulk.js)|
|/api/cron-reminder-10min|[lib/api-handlers/cron-reminder-10min.js](lib/api-handlers/cron-reminder-10min.js)|
|/api/cron-crm-campaigns|[lib/api-handlers/cron-crm-campaigns.js](lib/api-handlers/cron-crm-campaigns.js)|
|/api/cron-raffle-notifications|[lib/api-handlers/cron-raffle-notifications.js](lib/api-handlers/cron-raffle-notifications.js)|
|/api/cron-club-menu-idle|[lib/api-handlers/cron-club-menu-idle.js](lib/api-handlers/cron-club-menu-idle.js)|
|/api/cron-raffles-cash20|[lib/api-handlers/cron-raffles.js](lib/api-handlers/cron-raffles.js)|
|/api/cron-raffles|[lib/api-handlers/cron-raffles.js](lib/api-handlers/cron-raffles.js)|
|/api/cron-daily-poker-reminders|[lib/api-handlers/cron-daily-poker-reminders.js](lib/api-handlers/cron-daily-poker-reminders.js)|
|/api/cron-tournament-reminders|[lib/api-handlers/cron-tournament-reminders.js](lib/api-handlers/cron-tournament-reminders.js)|
|/api/cron-bonus-balances-report|[lib/api-handlers/cron-bonus-balances-report.js](lib/api-handlers/cron-bonus-balances-report.js)|
|/api/cron-engagement-automations|[lib/api-handlers/cron-engagement-automations.js](lib/api-handlers/cron-engagement-automations.js)|
|/api/freeroll-reminder-subscribe|[lib/api-handlers/freeroll-reminder-subscribe.js](lib/api-handlers/freeroll-reminder-subscribe.js)|
|/api/daily-poker-reminder|[lib/api-handlers/daily-poker-reminder.js](lib/api-handlers/daily-poker-reminder.js)|
|/api/tournament-reminder|[lib/api-handlers/tournament-reminder.js](lib/api-handlers/tournament-reminder.js)|
|/api/gazette-subscribe|[lib/api-handlers/gazette-subscribe.js](lib/api-handlers/gazette-subscribe.js)|
|/api/gazette-article-comments|[lib/api-handlers/gazette-article-comments.js](lib/api-handlers/gazette-article-comments.js)|
|/api/profile-event-feedback|[lib/api-handlers/profile-event-feedback.js](lib/api-handlers/profile-event-feedback.js)|
|/api/profile-wall|[lib/api-handlers/profile-wall.js](lib/api-handlers/profile-wall.js)|
|/api/club-guestbook|[lib/api-handlers/club-guestbook.js](lib/api-handlers/club-guestbook.js)|
|/api/gazette-editor-planner|[lib/api-handlers/gazette-editor-planner.js](lib/api-handlers/gazette-editor-planner.js)|
|/api/rating-subscribe|[lib/api-handlers/rating-subscribe.js](lib/api-handlers/rating-subscribe.js)|
|/api/raffle-subscribe|[lib/api-handlers/raffle-subscribe.js](lib/api-handlers/raffle-subscribe.js)|
|/api/raffle-tournament-push|[lib/api-handlers/raffle-tournament-push.js](lib/api-handlers/raffle-tournament-push.js)|
|/api/gazette-notify|[lib/api-handlers/gazette-notify.js](lib/api-handlers/gazette-notify.js)|
|/api/gazette-notify-test|[lib/api-handlers/gazette-notify-test.js](lib/api-handlers/gazette-notify-test.js)|
|/api/gazette-manual-subscribers|[lib/api-handlers/gazette-manual-subscribers.js](lib/api-handlers/gazette-manual-subscribers.js)|
|/api/rating-notify|[lib/api-handlers/rating-notify.js](lib/api-handlers/rating-notify.js)|
|/api/deploy-hook|[lib/api-handlers/deploy-hook.js](lib/api-handlers/deploy-hook.js)|
|/api/rating-manual|[lib/api-handlers/rating-manual.js](lib/api-handlers/rating-manual.js)|
|/api/rating-manual-subscribers|[lib/api-handlers/rating-manual-subscribers.js](lib/api-handlers/rating-manual-subscribers.js)|
|/api/raffle-manual-subscribers|[lib/api-handlers/raffle-manual-subscribers.js](lib/api-handlers/raffle-manual-subscribers.js)|
|/api/raffle-preview|[lib/api-handlers/raffle-preview.js](lib/api-handlers/raffle-preview.js)|
|/api/raffles|[lib/api-handlers/raffles.js](lib/api-handlers/raffles.js)|
|/api/twitch-viewers|[lib/api-handlers/twitch-viewers.js](lib/api-handlers/twitch-viewers.js)|
|/api/respect|[lib/api-handlers/respect.js](lib/api-handlers/respect.js)|
|/api/friends|[lib/api-handlers/friends.js](lib/api-handlers/friends.js)|
|/api/tournament-share|[lib/api-handlers/tournament-share.js](lib/api-handlers/tournament-share.js)|
|/api/share-button-stats|[lib/api-handlers/share-button-stats.js](lib/api-handlers/share-button-stats.js)|
|/api/admin-report-shifts|[lib/api-handlers/admin-report-shifts.js](lib/api-handlers/admin-report-shifts.js)|
|/api/tracking-category-access|[lib/api-handlers/tracking-category-access.js](lib/api-handlers/tracking-category-access.js)|
|/api/tracking-links|[lib/api-handlers/tracking-links.js](lib/api-handlers/tracking-links.js)|
|/api/tracking-link-hit|[lib/api-handlers/tracking-link-hit.js](lib/api-handlers/tracking-link-hit.js)|
|/api/tracking-link-event|[lib/api-handlers/tracking-link-event.js](lib/api-handlers/tracking-link-event.js)|
|/api/referrals|[lib/api-handlers/referrals.js](lib/api-handlers/referrals.js)|
|/api/yandex-disk-play|[lib/api-handlers/yandex-disk-play.js](lib/api-handlers/yandex-disk-play.js)|
|/api/video-lesson-reviews|[lib/api-handlers/video-lesson-reviews.js](lib/api-handlers/video-lesson-reviews.js)|
