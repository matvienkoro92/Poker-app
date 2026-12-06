"use strict";
const { setCors } = require("../api-auth");
const directory = require("../public-player-directory");

module.exports = function handler(req, res) {
  setCors(res, "GET, OPTIONS");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "GET") return res.status(405).json({ ok: false });
  const query = Object.fromEntries(new URL(req.url, "http://local").searchParams);
  if (!directory.isPublicDirectoryRequest(req, query)) return res.status(400).json({ ok: false });
  return directory.respond(req, res, query);
};
