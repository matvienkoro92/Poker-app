"use strict";
const { setCors } = require("../api-auth");

module.exports = function pausedStartingHands(req, res) {
  if (require("../starting-hands-enabled")) return require("./starting-hands-runtime")(req, res);
  setCors(res, "POST, OPTIONS");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") return res.status(200).end();
  return res.status(503).json({ ok: false, code: "starting_hands_paused", error: "История раздач временно отключена" });
};
