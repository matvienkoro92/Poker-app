"use strict";

module.exports = function pausedPlayerChat(req, res) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(503).json({ ok: false, code: "player_chat_paused", error: "Чат игроков временно отключён" });
};
