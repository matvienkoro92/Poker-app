/**
 * Единая точка входа для всех API (лимит Vercel Hobby: 12 функций).
 * Маршруты: /api/chat, /api/users, /api/raffles и т.д. → handlers/chat.js, handlers/users.js, ...
 */
const pathSegment = (req) => {
  const pathname = (req.url || "").split("?")[0];
  if (/^\/r\/[^/]+\/?$/i.test(pathname)) return "raffle-preview";
  const segment = pathname.replace(/^\/api\/?/, "").split("/")[0];
  return segment || null;
};

const path = require("path");
const handlersDir = path.join(__dirname, "..", "lib", "api-handlers");
const handlers = {
  "city-access": () => require(path.join(handlersDir, "city-access.js")),
  "hall-card-pick": () => require(path.join(handlersDir, "hall-card-pick.js")),
  "table-alert-settings": () => require(path.join(handlersDir, "table-alert-settings.js")),
  "cron-table-subscriptions": () => require(path.join(handlersDir, "cron-table-subscriptions.js")),
  "monkey-race": () => require(path.join(handlersDir, "monkey-race.js")),
  "board-games": () => require(path.join(handlersDir, "board-games.js")),
  "nards-tournaments": () => require(path.join(handlersDir, "nards-tournaments.js")),
  "cron-billiards-wagers": () => require(path.join(handlersDir, "cron-billiards-wagers.js")),
  "billiards": () => require(path.join(handlersDir, "billiards.js")),
  "starting-hands": () => require(path.join(handlersDir, "starting-hands.js")),
  "cash-achievement": () => require(path.join(handlersDir, "cash-achievement.js")),
  "club-cash-replay": () => require(path.join(handlersDir, "club-cash-replay.js")),
  "club-reviews": () => require(path.join(handlersDir, "club-reviews.js")),
  "profile-hero": () => require(path.join(handlersDir, "profile-hero.js")),
  "club-honors": () => require(path.join(handlersDir, "club-honors.js")),
  "player-hall": () => require(path.join(handlersDir, "player-hall.js")),
  "profile-appearance": () => require(path.join(handlersDir, "profile-appearance.js")),
  "auth-pwa-refresh": () => require(path.join(handlersDir, "auth-pwa-refresh.js")),
  "auth-telegram": () => require(path.join(handlersDir, "auth-telegram.js")),
  "auth-telegram-login": () => require(path.join(handlersDir, "auth-telegram-login.js")),
  "auth-email": () => require(path.join(handlersDir, "auth-email.js")),
  "auth-email-link": () => require(path.join(handlersDir, "auth-email-link.js")),
  "auth-pwa-code": () => require(path.join(handlersDir, "auth-pwa-code.js")),
  "pokerplus-bind": () => require(path.join(handlersDir, "pokerplus-bind.js")),
  "pokerplus-unbind": () => require(path.join(handlersDir, "pokerplus-unbind.js")),
  "pokerplus-player": () => require(path.join(handlersDir, "pokerplus-player.js")),
  "poker21-withdrawals": () => require(path.join(handlersDir, "poker21-withdrawals.js")),
  "ppc-withdrawals": () => require(path.join(handlersDir, "ppc-withdrawals.js")),
  "pokerplus-tables": () => require(path.join(handlersDir, "pokerplus-tables.js")),
  "pokerplus-competitions": () => require(path.join(handlersDir, "pokerplus-competitions.js")),
  "pokerplus-maintenance": () => require(path.join(handlersDir, "pokerplus-maintenance.js")),
  "pokerplus-club-league-data": () => require(path.join(handlersDir, "pokerplus-club-league-data.js")),
  "pokerplus-chip-logs": () => require(path.join(handlersDir, "pokerplus-chip-logs.js")),
  "pokerplus-chips": () => require(path.join(handlersDir, "pokerplus-chips.js")),
  "player-menu-access": () => require(path.join(handlersDir, "player-menu-access.js")),
  "public-player-directory": () => require(path.join(handlersDir, "public-player-directory.js")),
  "player-crm": () => require(path.join(handlersDir, "player-crm.js")),
  "player-crm-push-event": () => require(path.join(handlersDir, "player-crm-push-event.js")),
  "telegram-bot-info": () => require(path.join(handlersDir, "telegram-bot-info.js")),
  "cron-exchange": () => require(path.join(handlersDir, "cron-exchange.js")),
  "cron-support-timer": () => require(path.join(handlersDir, "cron-support-timer.js")),
  "telegram-bot-webhook": () => require(path.join(handlersDir, "telegram-bot-webhook.js")),
  "livekit-token": () => require(path.join(handlersDir, "livekit-token.js")),
  "livekit-egress": () => require(path.join(handlersDir, "livekit-egress.js")),
  "cloudflare-stream": () => require(path.join(handlersDir, "cloudflare-stream.js")),
  "streams-current": () => require(path.join(handlersDir, "streams-current.js")),
  "auth-vk-pwa": () => require(path.join(handlersDir, "auth-vk-pwa.js")),
  avatar: () => require(path.join(handlersDir, "avatar.js")),
  chat: () => require(path.join(handlersDir, "chat.js")),
  "chat-image": () => require(path.join(handlersDir, "chat-image.js")),
  "chat-push-subscribe": () => require(path.join(handlersDir, "chat-push-subscribe.js")),
  "chat-push-broadcast": () => require(path.join(handlersDir, "chat.js")),
  "chat-push-admin-send": () => require(path.join(handlersDir, "chat-push-admin-send.js")),
  "chat-push-admin-broadcast": () => require(path.join(handlersDir, "chat-push-admin-broadcast.js")),
  "hand-feed": () => require(path.join(handlersDir, "hand-feed.js")),
  "friend-news": () => require(path.join(handlersDir, "friend-news.js")),
  "cron-poker21-activity": () => require(path.join(handlersDir, "cron-poker21-activity.js")),
  "cron-friend-news": () => require(path.join(handlersDir, "cron-friend-news.js")),
  "cron-hand-feed-period": () => require(path.join(handlersDir, "cron-hand-feed-period.js")),
  "achievement-notifications": () => require(path.join(handlersDir, "achievement-notifications.js")),
  "club-choice-vote": () => require(path.join(handlersDir, "club-choice-vote.js")),
  "sng-champions": () => require(path.join(handlersDir, "sng-champions.js")),
  "cron-tournament-bet-close": () => require(path.join(handlersDir, "cron-tournament-bet-close.js")),
  "tournament-bet": () => require(path.join(handlersDir, "tournament-bet.js")),
  transfers: () => require(path.join(handlersDir, "transfers.js")),
  "club-calendar-events": () => require(path.join(handlersDir, "club-calendar-events.js")),
  "private-cash": () => require(path.join(handlersDir, "private-cash.js")),
  visit: () => require(path.join(handlersDir, "visit.js")),
  analytics: () => require(path.join(handlersDir, "analytics.js")),
  "section-views": () => require(path.join(handlersDir, "section-views.js")),
  "account-debug": () => require(path.join(handlersDir, "account-debug.js")),
  users: () => require(path.join(handlersDir, "users.js")),
  user: () => require(path.join(handlersDir, "user.js")),
  admin: () => require(path.join(handlersDir, "admin.js")),
  "cron-deposit-notifications": () => require(path.join(handlersDir, "cron-deposit-notifications.js")),
  "cron-prodamus-shifts": () => require(path.join(handlersDir, "cron-prodamus-shifts.js")),
  "cron-mandarin": () => require(path.join(handlersDir, "cron-mandarin.js")),
  "cashera-webhook": () => require(path.join(handlersDir, "cashera-webhook.js")),
  "mandarin-webhook": () => require(path.join(handlersDir, "mandarin-webhook.js")),
  "robokassa-webhook": () => require(path.join(handlersDir, "robokassa-webhook.js")),
  "cron-robokassa": () => require(path.join(handlersDir, "cron-robokassa.js")),
  "prodamus-webhook": () => require(path.join(handlersDir, "prodamus-webhook.js")),
  "admin-deposits": () => require(path.join(handlersDir, "admin-deposits.js")),
  "admin-menu-access": () => require(path.join(handlersDir, "admin-menu-access.js")),
  promo: () => require(path.join(handlersDir, "promo.js")),
  pikhanina: () => require(path.join(handlersDir, "pikhanina.js")),
  "visitors-list": () => require(path.join(handlersDir, "visitors-list.js")),
  "visitor-telegram-status": () => require(path.join(handlersDir, "visitor-telegram-status.js")),
  "setup-qstash-reminder": () => require(path.join(handlersDir, "setup-qstash-reminder.js")),
  "freeroll-reminder-send": () => require(path.join(handlersDir, "freeroll-reminder-send.js")),
  "send-to-user": () => require(path.join(handlersDir, "send-to-user.js")),
  "send-bulk": () => require(path.join(handlersDir, "send-bulk.js")),
  "cron-reminder-10min": () => require(path.join(handlersDir, "cron-reminder-10min.js")),
  "cron-crm-campaigns": () => require(path.join(handlersDir, "cron-crm-campaigns.js")),
  "cron-raffle-notifications": () => require(path.join(handlersDir, "cron-raffle-notifications.js")),
  "cron-club-menu-idle": () => require(path.join(handlersDir, "cron-club-menu-idle.js")),
  "cron-raffles-cash20": () => require(path.join(handlersDir, "cron-raffles.js")).cash20,
  "cron-raffles": () => require(path.join(handlersDir, "cron-raffles.js")),
  "cron-daily-poker-reminders": () => require(path.join(handlersDir, "cron-daily-poker-reminders.js")),
  "cron-tournament-reminders": () => require(path.join(handlersDir, "cron-tournament-reminders.js")),
  "cron-bonus-balances-report": () => require(path.join(handlersDir, "cron-bonus-balances-report.js")),
  "cron-engagement-automations": () => require(path.join(handlersDir, "cron-engagement-automations.js")),
  "freeroll-reminder-subscribe": () => require(path.join(handlersDir, "freeroll-reminder-subscribe.js")),
  "daily-poker-reminder": () => require(path.join(handlersDir, "daily-poker-reminder.js")),
  "tournament-reminder": () => require(path.join(handlersDir, "tournament-reminder.js")),
  "gazette-subscribe": () => require(path.join(handlersDir, "gazette-subscribe.js")),
  "gazette-article-comments": () => require(path.join(handlersDir, "gazette-article-comments.js")),
  "profile-event-feedback": () => require(path.join(handlersDir, "profile-event-feedback.js")),
  "profile-wall": () => require(path.join(handlersDir, "profile-wall.js")),
  "club-guestbook": () => require(path.join(handlersDir, "club-guestbook.js")),
  "gazette-editor-planner": () => require(path.join(handlersDir, "gazette-editor-planner.js")),
  "rating-subscribe": () => require(path.join(handlersDir, "rating-subscribe.js")),
  "raffle-subscribe": () => require(path.join(handlersDir, "raffle-subscribe.js")),
  "raffle-tournament-push": () => require(path.join(handlersDir, "raffle-tournament-push.js")),
  "gazette-notify": () => require(path.join(handlersDir, "gazette-notify.js")),
  "gazette-notify-test": () => require(path.join(handlersDir, "gazette-notify-test.js")),
  "gazette-manual-subscribers": () => require(path.join(handlersDir, "gazette-manual-subscribers.js")),
  "rating-notify": () => require(path.join(handlersDir, "rating-notify.js")),
  "deploy-hook": () => require(path.join(handlersDir, "deploy-hook.js")),
  "rating-manual": () => require(path.join(handlersDir, "rating-manual.js")),
  "rating-manual-subscribers": () => require(path.join(handlersDir, "rating-manual-subscribers.js")),
  "raffle-manual-subscribers": () => require(path.join(handlersDir, "raffle-manual-subscribers.js")),
  "raffle-preview": () => require(path.join(handlersDir, "raffle-preview.js")),
  raffles: () => require(path.join(handlersDir, "raffles.js")),
  "twitch-viewers": () => require(path.join(handlersDir, "twitch-viewers.js")),
  respect: () => require(path.join(handlersDir, "respect.js")),
  friends: () => require(path.join(handlersDir, "friends.js")),
  "tournament-share": () => require(path.join(handlersDir, "tournament-share.js")),
  "share-button-stats": () => require(path.join(handlersDir, "share-button-stats.js")),
  "admin-report-shifts": () => require(path.join(handlersDir, "admin-report-shifts.js")),
  "tracking-category-access": () => require(path.join(handlersDir, "tracking-category-access.js")),
  "tracking-links": () => require(path.join(handlersDir, "tracking-links.js")),
  "tracking-link-hit": () => require(path.join(handlersDir, "tracking-link-hit.js")),
  "tracking-link-event": () => require(path.join(handlersDir, "tracking-link-event.js")),
  referrals: () => require(path.join(handlersDir, "referrals.js")),
  "yandex-disk-play": () => require(path.join(handlersDir, "yandex-disk-play.js")),
  "video-lesson-reviews": () => require(path.join(handlersDir, "video-lesson-reviews.js")),
};

module.exports = async function handler(req, res) {
  const segment = pathSegment(req);
  if (!segment || !handlers[segment]) {
    res.status(404).json({ ok: false, error: "Not found" });
    return;
  }
  return require("../lib/redis").withRouteAudit(segment, req, res, async () => {
    try {
      if (await require("../lib/session-revocation").rejectRevokedSessions(req, res)) return;
      if (await require("../lib/app-user-blocks").rejectBlockedRequestIdentity(req, res)) return;
      if (await require("../lib/app-request-block").rejectBlockedAuthenticatedRequest(req, res)) return;
      const fn = handlers[segment]();
      const handlerFn = typeof fn === "function" ? fn : fn.default || fn;
      await handlerFn(req, res);
    } catch (e) {
      console.error(e);
      if (segment === "player-crm") {
        res.status(500).json({ ok: false, error: "CRM API error", code: "crm_unhandled" });
        return;
      }
      res.status(500).json({ ok: false, error: "Server error" });
    }
  });
};
