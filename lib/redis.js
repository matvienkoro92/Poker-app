"use strict";

const { AsyncLocalStorage } = require("node:async_hooks");
const routeAudit = new AsyncLocalStorage();
const { enforceRedisBandwidthGuard } = require("./redis-bandwidth-guard");

const {planReadBatches, unpackReadBatches} = require("./redis-read-batches");

const DEFAULT_TIMEOUT_MS = 6000;
const REDIS_COMMAND_VOLUME_LOG_THRESHOLD = 50;

function getConfig() {
  const url = String(process.env.UPSTASH_REDIS_REST_URL || "").trim();
  const token = String(process.env.UPSTASH_REDIS_REST_TOKEN || "").trim();
  return { url, token };
}

function isConfigured() {
  const cfg = getConfig();
  return !!(cfg.url && cfg.token);
}

function pipelineUrl(url) {
  const base = String(url || "").replace(/\/$/, "");
  return base.indexOf("/pipeline") !== -1 ? base : base + "/pipeline";
}

function normalizeRedisError(error, context) {
  const message = error && error.message ? String(error.message) : String(error || "Redis request failed");
  return {
    ok: false,
    error: "redis_error",
    context: context || "redis",
    message,
  };
}

async function timeout(promise, ms, context) {
  const timeoutMs = Math.max(1, Number(ms) || DEFAULT_TIMEOUT_MS);
  let timer = null;
  const guard = new Promise((_, reject) => {
    timer = setTimeout(() => {
      const err = new Error((context || "redis") + " timeout");
      err.code = "REDIS_TIMEOUT";
      reject(err);
    }, timeoutMs);
  });
  try {
    return await Promise.race([promise, guard]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function withRouteAudit(route, req, res, handler) {
  const rate = Number(process.env.REDIS_ROUTE_AUDIT_SAMPLE_RATE);
  if (!(rate > 0) || Math.random() >= Math.min(1, rate)) return handler();
  const allowedActions = new Set(["list", "get", "room", "watch", "move", "ready", "chat-read",
    "contacts", "updates", "general", "summary", "unread", "home", "history", "rating",
    "achievements", "presence", "version", "read"]);
  let body = req.body;
  if (typeof body === "string" && body.length <= 16384) {
    try { body = JSON.parse(body); } catch (_) { body = null; }
  }
  const candidate = req.query?.ratingVerify ? "rating-verify" :
    req.query?.ratingNick ? "rating-nick" : body?.action || req.query?.mode;
  const action = candidate === "rating-verify" || candidate === "rating-nick" || allowedActions.has(candidate) ? candidate : "other";
  const metrics = {route, action, sampleRate: Math.min(1, rate), pipelines: 0, commands: 0,
    requestBytes: 0, responseBytes: 0, failures: 0, nards: {commands: 0, responseBytes: 0}};
  const start = Date.now();
  try {
    return await routeAudit.run(metrics, handler);
  } finally {
    console.info("[redis-route-audit]", {...metrics, status: res.statusCode, elapsedMs: Date.now() - start});
  }
}

async function pipeline(commands, options) {
  const cfg = getConfig();
  const opts = options || {};
  if (!cfg.url || !cfg.token) {
    if (opts.throwOnError) throw normalizeRedisError("Redis is not configured", opts.context);
    return null;
  }
  const context = typeof opts.context === "string" && opts.context ? opts.context : "redis.pipeline";
  const timeoutMs = opts.timeoutMs || DEFAULT_TIMEOUT_MS;
  const original = Array.isArray(commands) ? commands : [];
  if (!opts.skipLedgerCache && original.length===1 && original[0]?.[0]==='GET' &&
      original[0][1]==='poker21:admin-deposits:v1' && opts.throwOnError) {
    return require('./deposit-store').readCached(pipeline,opts);
  }
  enforceRedisBandwidthGuard(original, opts);
  const limit = Math.max(1, Math.min(500, parseInt(opts.maxRedisMultiReadFields, 10) || 500));
  const batches = opts.verifyMissingGets ? null : planReadBatches(original, limit);
  const commandList = batches ? batches.map(batch => batch.command) : original;
  if (commandList.length >= REDIS_COMMAND_VOLUME_LOG_THRESHOLD) {
    const commandCounts = commandList.reduce((counts, command) => {
      const name = String(command && command[0] || "UNKNOWN").trim().toUpperCase() || "UNKNOWN";
      counts[name] = (counts[name] || 0) + 1;
      return counts;
    }, {});
    console.warn("[redis-command-volume]", {
      context,
      commands: commandList.length,
      operations: commandCounts,
    });
  }
  const url = pipelineUrl(cfg.url);
  const routeMetrics = routeAudit.getStore();
  const auditEnabled = process.env.REDIS_BANDWIDTH_AUDIT === "1";
  const auditSampled = auditEnabled && (
    /^(raffles\.(?:archive|currentWeekIssueTotals)|player-crm\.public-levels)/.test(context) ||
    Math.random() < 0.01
  );
  const body = JSON.stringify(commandList);
  if (routeMetrics) {
    routeMetrics.pipelines++;
    routeMetrics.commands += commandList.length;
    if (context.startsWith("nards-tournaments.")) routeMetrics.nards.commands += commandList.length;
    routeMetrics.requestBytes += Buffer.byteLength(body);
  }
  const startedAt = auditSampled ? Date.now() : 0;
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  let abortTimer = null;
  try {
    if (controller) {
      abortTimer = setTimeout(() => controller.abort(), timeoutMs);
    }
    const send = () => timeout(fetch(url, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + cfg.token,
        "Content-Type": "application/json",
      },
      body,
      signal: controller ? controller.signal : undefined,
    }), timeoutMs, context);
    let res = await send();
    // Never replay writes, locks or Lua scripts after an ambiguous response.
    if (/^(support|telegram)[.-]/.test(context) && [502,503,504].includes(res?.status) &&
        commandList.length && commandList.every(cmd => /^(GET|MGET|HGET|HMGET|ZRANGE|ZCARD)$/i.test(cmd[0]))) {
      await res.body?.cancel();
      await new Promise(resolve => setTimeout(resolve, 120 + Math.floor(Math.random()*80)));
      if (!controller?.signal.aborted) res = await send();
    }
    if (!res?.ok) {
      // Classify locally. Provider error bodies can include private command arguments.
      const detail = res ? await res.text().catch(() => "") : "";
      const category = /quota|budget|daily limit|monthly limit/i.test(detail) ? "quota" :
        /rate limit|too many requests/i.test(detail) ? "rate" :
        /too large|too big|size limit/i.test(detail) ? "size" :
        /syntax|invalid command|wrong number|unknown command/i.test(detail) ? "command" :
        /unauthorized|forbidden|permission/i.test(detail) ? "auth" : "unknown";
      throw new Error("Redis HTTP request failed " + (res?.status || 0) + " " + category);
    }
    const responseText = auditSampled || routeMetrics ? await res.text() : null;
    if (routeMetrics) {
      const bytes = Buffer.byteLength(responseText);
      routeMetrics.responseBytes += bytes;
      if (context.startsWith("nards-tournaments.")) routeMetrics.nards.responseBytes += bytes;
    }
    const rows = responseText === null ? await res.json() : JSON.parse(responseText);
    if (auditSampled) {
      const operations = commandList.reduce((counts, command) => {
        const name = String(command && command[0] || "UNKNOWN").toUpperCase();
        counts[name] = (counts[name] || 0) + 1;
        return counts;
      }, {});
      console.info("[redis-bandwidth-audit]", {
        context,
        commands: commandList.length,
        operations,
        requestBytes: Buffer.byteLength(body),
        responseBytes: Buffer.byteLength(responseText),
        elapsedMs: Date.now() - startedAt,
      });
    }
    if (!Array.isArray(rows) || rows.length !== commandList.length ||
        rows.some((row) => !row || row.error || !Object.prototype.hasOwnProperty.call(row, "result"))) {
      throw new Error("Redis command failed or returned an incomplete response");
    }
    // Keep large reads visible after batching: the existing command-volume warning
    // only sees pipelines containing 50 or more separate commands.
    if (/^(?:club-guestbook\.authors|raffles\.(?:homeBonus|summary|achievements)\.rows|(?:friends\.(?:preview|list|incoming|outgoing|notices)|friend-news\.roster)\.(?:avatars|profile-status))$/.test(context)) {
      const fields = commandList.reduce((n, cmd) =>
        n + (cmd[0] === "MGET" ? cmd.length - 1 : cmd[0] === "HMGET" ? cmd.length - 2 : 0), 0);
      if (fields >= 20) console.info("[redis-batch-read]", JSON.stringify({context, commands:commandList.length, fields}));
    }
    if (batches) {
      let sent = commandList.length;
      const unpacked = await unpackReadBatches(batches, rows, missing => {
        sent += missing.length;
        return pipeline(missing, {...opts, verifyMissingGets: true, throwOnError: true});
      }, limit);
      if (original.length >= 10) console.info("[redis-read-savings]", JSON.stringify({context, original: original.length, sent}));
      return unpacked;
    }
    return rows;
  } catch (error) {
    if (routeMetrics) routeMetrics.failures++;
    const normalized = normalizeRedisError(error, context);
    if (opts.throwOnError) throw normalized;
    return null;
  } finally {
    if (abortTimer) clearTimeout(abortTimer);
  }
}

function hashPairsToObject(raw) {
  if (!raw) return {};
  if (Array.isArray(raw)) {
    const out = {};
    for (let i = 0; i < raw.length - 1; i += 2) {
      if (raw[i] != null) out[String(raw[i])] = raw[i + 1];
    }
    return out;
  }
  if (typeof raw === "object") return { ...raw };
  return {};
}

async function hgetall(key, options) {
  if (!key) return {};
  const res = await pipeline([["HGETALL", String(key)]], options);
  return hashPairsToObject(res && res[0] ? res[0].result : null);
}

async function scanCollection(command, key, options) {
  if (!key) return [];
  const opts = options || {};
  const pageSize = Math.max(25, Math.min(1000, Number(opts.count) || 250));
  const maxPages = Math.max(1, Math.min(1000, Number(opts.maxPages) || 200));
  let cursor = "0";
  const out = [];
  for (let page = 0; page < maxPages; page += 1) {
    const res = await pipeline([[command, String(key), cursor, "COUNT", String(pageSize)]], opts);
    const raw = res && res[0] ? res[0].result : null;
    if (!Array.isArray(raw) || raw.length < 2) return null;
    cursor = String(raw[0] == null ? "0" : raw[0]);
    const values = Array.isArray(raw[1]) ? raw[1] : [];
    out.push(...values);
    if (cursor === "0") return out;
  }
  return null;
}

async function hscanall(key, options) {
  const pairs = await scanCollection("HSCAN", key, options);
  return pairs == null ? null : hashPairsToObject(pairs);
}

async function sscanall(key, options) {
  return scanCollection("SSCAN", key, options);
}

async function getJson(key, fallback, options) {
  if (!key) return fallback;
  const res = await pipeline([["GET", String(key)]], options);
  const raw = res && res[0] ? res[0].result : null;
  if (raw == null || raw === "") return fallback;
  try {
    return JSON.parse(String(raw));
  } catch (error) {
    return fallback;
  }
}

async function setJson(key, value, options) {
  if (!key) return false;
  const opts = options || {};
  const command = ["SET", String(key), JSON.stringify(value)];
  if (opts.ttlSec) command.push("EX", String(Math.max(1, Number(opts.ttlSec) || 1)));
  const res = await pipeline([command], opts);
  return !!(res && res[0] && res[0].result === "OK");
}

module.exports = {
  depositStore: () => require("./deposit-store"),
  withRouteAudit,
  DEFAULT_TIMEOUT_MS,
  getConfig,
  isConfigured,
  pipelineUrl,
  normalizeRedisError,
  timeout,
  pipeline,
  hgetall,
  hscanall,
  sscanall,
  getJson,
  setJson,
  hashPairsToObject,
};
