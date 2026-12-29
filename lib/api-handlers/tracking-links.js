const counters = require('../tracking-link-counters');
const { pipeline: redisPipeline, isConfigured: redisConfigured } = require("../redis");
/**
 * Админка: уникальные ссылки на главную с параметрами и статистика переходов.
 *
 * GET  /api/tracking-links?initData=... — список ссылок
 * GET  /api/tracking-links?initData=...&id=slug&visitors=1 — журнал переходов + activity (POST /api/tracking-link-event)
 * POST /api/tracking-links — создать { initData, label?, params? }
 * DELETE /api/tracking-links — удалить { initData, id }
 */
const crypto = require("crypto");
const { resolveTelegramIdentity, memberIdFromIdentity } = require("../resolve-telegram-auth");
const { rateLimit, rejectIfPayloadTooLarge } = require("../api-limits");
const { isAdminIdentity } = require("../api-auth");
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_TOKEN || process.env.BOT_TOKEN || "";

const Z_INDEX = "poker_app:track_links:z";
const META_HASH = "poker_app:track_links:meta";
const TOTALS_HASH = "poker_app:track_links:totals";
const UNIQUE_HASH = "poker_app:track_links:unique";

const CARD_REPORTS_HASH = "poker_app:track_links:card_reports:v1";
const SAVE_CARD_REPORT = `
if redis.call('HEXISTS',KEYS[1],ARGV[1])==0 then return false end
local previous=redis.call('HGET',KEYS[2],ARGV[1])
if previous then
  local ok,record=pcall(cjson.decode,previous)
  if ok and type(record)=='table' and (tonumber(record.startedAt) or 0)>tonumber(ARGV[2]) then return previous end
end
redis.call('HSET',KEYS[2],ARGV[1],ARGV[3])
return ARGV[3]`;

function safeSlug(id) {
  if (!id || typeof id !== "string") return null;
  const s = id.trim().toLowerCase();
  return /^[a-f0-9]{8}$/.test(s) ? s : null;
}

function safeLabel(label) {
  if (label == null) return "";
  const s = String(label).trim().slice(0, 200);
  return s;
}

function parseParamsInput(raw) {
  if (raw == null || raw === "") return {};
  if (typeof raw === "object" && raw !== null && !Array.isArray(raw)) return raw;
  const str = String(raw).trim();
  if (!str) return {};
  try {
    const o = JSON.parse(str);
    if (o && typeof o === "object" && !Array.isArray(o)) return o;
  } catch (e) {}
  throw new Error("params_invalid_json");
}

module.exports = function(req, res) { return req.method === "GET" ? require("../tracking-read-scope").withReadScope(() => handler(req, res)) : handler(req, res); };
async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  if (!redisConfigured()) {
    return res.status(500).json({ ok: false, error: "Redis not configured" });
  }

  let bodyParsed = {};
  if (req.method === "POST" || req.method === "DELETE") {
    if (rejectIfPayloadTooLarge(req, res, 16_384)) return;
    if (rateLimit(req, res, { bucket: "tracking_links_admin", limit: 30, windowMs: 5 * 60_000 })) return;
    try {
      bodyParsed = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    } catch (e) {
      return res.status(400).json({ ok: false, error: "Invalid JSON" });
    }
  }
  const identity = resolveTelegramIdentity(req, bodyParsed, BOT_TOKEN);
  const adminId = memberIdFromIdentity(identity);
  if (!identity || !adminId || !isAdminIdentity(identity, adminId)) {
    return res.status(403).json({ ok: false, error: "Admin only" });
  }

  if (req.method === "GET") {
    const slug = safeSlug(req.query.id || "");
    const wantVisitors = req.query.visitors === "1" || req.query.visitors === "true";

    if(slug&&(req.query.summary==='1'||req.query.journey==='1'||req.query.timeline==='1')){
      const metaRows=await redisPipeline([['HGET',META_HASH,slug]]);if(!metaRows||metaRows[0]?.error)return res.status(503).json({ok:false,error:'Данные временно недоступны'});
      let meta;try{meta=JSON.parse(metaRows[0]?.result||'null');}catch(_){}
      if(!meta)return res.status(404).json({ok:false,error:'Ссылка не найдена'});
      if(require('../tracking-link-kind').isBroadcast(meta))return res.status(400).json({ok:false,error:'Для рассылок доступен только отклик на сообщение'});
    }
    if (req.query.summary === "1") {
      if (!slug) return res.status(400).json({ ok: false, error: "Missing id" });
      const period = String(req.query.period || "all");
      if (!["all", "today", "7", "30"].includes(period)) return res.status(400).json({ ok: false, error: "Invalid period" });
      const now = Date.now();
      // Reporting dates match the dashboard's Moscow time.
      const from = period === "all" ? 0 : period === "today"
        ? Math.floor((now + 3 * 3600000) / 86400000) * 86400000 - 3 * 3600000
        : now - Number(period) * 86400000;
      try {
        if (req.query.saveCard === "1" && period === "all" && req.query.excludeSelf !== "1") {
          const summary = await require("../tracking-link-summary").readCardSummary(slug);
          const cardReport = {summary, startedAt:now, updatedAt:Date.now()};
          const saved = await redisPipeline([["EVAL",SAVE_CARD_REPORT,2,META_HASH,CARD_REPORTS_HASH,slug,String(now),JSON.stringify(cardReport)]]);
          if (saved?.[0]?.error || typeof saved?.[0]?.result !== "string") throw new Error("card_report_save_failed");
          return res.status(200).json({ok:true,...JSON.parse(saved[0].result)});
        }
        if (req.query.pinReport === "1") {
          const report = await require("../tracking-link-summary").readReport(slug, from, req.query.excludeSelf === "1" ? adminId : "", req.query.fresh === "1");
          return res.status(200).json({ok:true,...report});
        }
        const summary = await require("../tracking-link-summary").readSummary(slug, from, req.query.excludeSelf === "1" ? adminId : "", true);
        return res.status(200).json({ ok: true, summary });
      } catch (_) { return res.status(503).json({ ok: false, error: "Статистика временно недоступна" }); }
    }

    if (req.query.journey === "1" || req.query.timeline === "1") {
      if (!slug) return res.status(400).json({ ok: false, error: "Missing id" });
      try {
        const attribution = require("../tracking-attribution");
        let data;
        if (req.query.participants === "1" && req.query.timeline !== "1") {
          const rows = req.query.reportToken
            ? await require('../tracking-link-report-store').read(slug, req.query.reportToken)
            : await require("../tracking-link-snapshot").readLinkSnapshot(slug);
          if (!rows) return res.status(409).json({ok:false, error:'Сохранённый расчёт истёк. Нажмите «Обновить расчёт».'});
          const offset = Math.max(0, Math.floor(Number(req.query.offset) || 0));
          data = { rows: JSON.parse(JSON.stringify(rows.slice(offset, offset + 50))), total: rows.length,
            nextOffset: offset + 50 < rows.length ? offset + 50 : null };
          data.rows.forEach(row => { delete row.events; });
          try {
            if (!req.query.reportToken) {
              const { byAccount } = await require("../welcome-bonus").trackingClaimsByAccount(data.rows, slug);
              for (const row of data.rows) {
                row.welcomeBonus = byAccount.get(row.accountId) || null;
              }
            }
          } catch (_) {
            for (const row of data.rows) row.welcomeBonusUnavailable = true;
          }
        } else {
          data = req.query.timeline === "1"
            ? await attribution.readTimeline(slug, String(req.query.actor || ""), String(req.query.cursor || "0"))
            : await attribution.readJourneys(slug, Math.max(0, Math.floor(Number(req.query.offset) || 0)));
        }
        if (req.query.participants === "1" && Array.isArray(data.rows)) {
          const { memberProfile } = require("../club-social");
          const milestones = require("../tracking-link-milestones");
          const group = data.rows.some(row => !row.steps) ? await milestones.playersGroup() : "";
          for (let i = 0; i < data.rows.length; i += 6) {
            await Promise.all(data.rows.slice(i, i + 6).map(async row => {
              if (row.accountId) {
                const profile = await memberProfile(row.accountId);
                row.nick = profile.nick || profile.name || "Игрок";
                row.level = Number.isFinite(Number(profile.level)) ? Number(profile.level) : null;
                row.pokerLinked = profile.bound === true;
              }
              try { row.steps = row.steps ? { ...row.steps, heroLevel: row.level == null ? null : row.level } : await milestones.enrich(slug, row, group); }
              catch (_) { row.stepsUnavailable = true; }
            }));
          }
        }
        return res.status(200).json({ ok: true, ...data });
      } catch (_) { return res.status(503).json({ ok: false, error: "История временно недоступна" }); }
    }

    if (wantVisitors) {
      if (!slug) return res.status(400).json({ ok: false, error: "Missing id" });
      const metaR = await redisPipeline([["HGET", META_HASH, slug]]);
      if (!metaR || !metaR[0] || !metaR[0].result) {
        return res.status(404).json({ ok: false, error: "Not found" });
      }
      const logKey = `poker_app:track_links:log:${slug}`;
      const range = await redisPipeline([["LRANGE", logKey, "0", "199"]]);
      const rawList = range && range[0] && range[0].result;
      const lines = Array.isArray(rawList) ? rawList : [];
      const visitors = [];
      for (const line of lines) {
        try {
          visitors.push(JSON.parse(line));
        } catch (e) {}
      }
      const vdKey = `poker_app:track_links:vd:${slug}`;
      const ids = [...new Set(visitors.map((v) => v.visitorId).filter(Boolean))];
      if (ids.length > 0) {
        const hm = await redisPipeline([["HMGET", vdKey, ...ids]]);
        const vals = hm && hm[0] && hm[0].result;
        const map = {};
        if (Array.isArray(vals)) {
          ids.forEach((id, idx) => {
            const raw = vals[idx];
            if (raw && typeof raw === "string") {
              try {
                map[id] = JSON.parse(raw);
              } catch (e) {}
            }
          });
        }
        for (const v of visitors) {
          const d = v.visitorId ? map[v.visitorId] : null;
          if (d && typeof d === "object") {
            v.activity = {
              counts: d.counts && typeof d.counts === "object" ? d.counts : {},
              total: typeof d.total === "number" ? d.total : 0,
              lastAt: d.lastAt || null,
              samples: Array.isArray(d.samples) ? d.samples : [],
            };
          } else {
            v.activity = null;
          }
        }
      }
      return res.status(200).json({ ok: true, visitors, isAdmin: true });
    }

    // Automatically registered routes must not displace the 200 recent campaign links.
    const direct = require("../../app-link-routes").bySlug;
    const zr = await redisPipeline([["ZREVRANGE", Z_INDEX, "0", String(199 + direct.size)]]);
    if (!Array.isArray(zr?.[0]?.result) || zr[0].error) return res.status(503).json({ok:false,error:"Статистика временно недоступна"});
    let campaigns = 0;
    const slugs = zr[0].result.filter(id => direct.has(id) || ++campaigns <= 200);
    if (slugs.length === 0) {
      return res.status(200).json({ ok: true, links: [], isAdmin: true });
    }

    const cmds = [["HMGET", META_HASH, ...slugs], ["HMGET", TOTALS_HASH, ...slugs], ["HMGET", CARD_REPORTS_HASH, ...slugs]];
    for (const s of slugs) {
      cmds.push(["EVAL", counters.SUMMARY, 3, `poker_app:track_links:users:${s}`, `poker_app:track_links:ev_u:${s}`, `poker_app:track_links:vd:${s}`]);
    }
    const results = await redisPipeline(cmds);
    if (!results || results.some(row => !row || row.error) || !Array.isArray(results[0]?.result) || !Array.isArray(results[1]?.result)) {
      return res.status(503).json({ ok: false, error: "Статистика временно недоступна" });
    }
    let uniqueVisitors;
    try {
      uniqueVisitors = await require("../tracking-first-visits").counts(slugs);
    } catch (_) {
      return res.status(503).json({ ok: false, error: "Статистика временно недоступна" });
    }
    const links = [];
    for (let i = 0; i < slugs.length; i++) {
      const metaStr = results[0].result[i];
      if (!metaStr) continue;
      let meta;
      try {
        meta = JSON.parse(metaStr);
      } catch (e) {
        continue;
      }
      const total = parseInt(results[1].result[i], 10) || 0;
      const statsRow = results[i + 3];
      if (!statsRow || statsRow.error || !Array.isArray(statsRow.result)) return res.status(503).json({ ok: false, error: "Статистика временно недоступна" });
      const [, activeVisitors, actionEvents] = statsRow.result.map(value => Number(value) || 0);
      let cardReport = null;
      try { cardReport = JSON.parse(results[2]?.result?.[i] || "null"); } catch (_) {}
      links.push({
        cardReport,
        id: slugs[i],
        label: meta.label || "",
        params: meta.params && typeof meta.params === "object" ? meta.params : {},
        createdAt: meta.createdAt || null,
        totalClicks: total,
        uniqueClicks: uniqueVisitors.get(slugs[i]) || 0,
        actionEvents,
        activeVisitors,
      });
    }
    return res.status(200).json({ ok: true, links, isAdmin: true });
  }

  if (req.method === "DELETE") {
    const slug = safeSlug(bodyParsed.id || bodyParsed.slug || bodyParsed.ref || "");
    if (!slug) return res.status(400).json({ ok: false, error: "Не указана ссылка" });
    const existing = await redisPipeline([["HGET", META_HASH, slug]]);
    if (!existing || !existing[0] || !existing[0].result) {
      return res.status(404).json({ ok: false, error: "Ссылка уже удалена" });
    }
    const pipe = await redisPipeline([
      ["ZREM", Z_INDEX, slug],
      ["HDEL", META_HASH, slug],
      ["HDEL", TOTALS_HASH, slug],
      ["HDEL", UNIQUE_HASH, slug],
      ["HDEL", CARD_REPORTS_HASH, slug],
      ["DEL", `poker_app:track_links:users:${slug}`],
      ["DEL", `poker_app:track_links:log:${slug}`],
      ["DEL", `poker_app:track_links:ev_n:${slug}`],
      ["DEL", `poker_app:track_links:ev_u:${slug}`],
      ["DEL", `poker_app:track_links:ev_by:${slug}`],
      ["DEL", `poker_app:track_links:vd:${slug}`],
    ]);
    if (!pipe || pipe.some((row) => row && row.error)) {
      return res.status(500).json({ ok: false, error: "Не удалось удалить ссылку" });
    }
    return res.status(200).json({ ok: true, deleted: slug, isAdmin: true });
  }

  if (req.method === "POST") {
    const body = bodyParsed;

    if (body.action === "set-category") {
      const slug = safeSlug(body.id);
      if (!slug || typeof body.category !== "string" || body.category.trim().length > 80) return res.status(400).json({ok:false,error:"Укажите категорию до 80 символов"});
      const category = body.category.trim();
      const metaRows=await redisPipeline([['HGET',META_HASH,slug]]);if(!metaRows||metaRows[0]?.error)return res.status(503).json({ok:false,error:'Данные временно недоступны'});
      let meta;try{meta=JSON.parse(metaRows[0]?.result||'null');}catch(_){}
      if(!meta)return res.status(404).json({ok:false,error:'Ссылка не найдена'});
      if(require('../tracking-link-kind').isBroadcast(meta))return res.status(400).json({ok:false,error:'Категории доступны только для своих ссылок'});
      const script = "local raw=redis.call('HGET',KEYS[1],ARGV[1]); if not raw then return 0 end; local m=cjson.decode(raw); if type(m.params)~='table' then m.params={} end; m.params.category=ARGV[2]; redis.call('HSET',KEYS[1],ARGV[1],cjson.encode(m)); return 1";
      const result = await redisPipeline([["EVAL",script,"1",META_HASH,slug,category]]);
      if (!result || result[0]?.error) return res.status(500).json({ok:false,error:"Не удалось сохранить категорию"});
      if (Number(result[0]?.result)!==1) return res.status(404).json({ok:false,error:"Ссылка уже удалена"});
      return res.status(200).json({ok:true,id:slug,category});
    }

    let paramsObj = {};
    try {
      paramsObj = parseParamsInput(body.params != null ? body.params : body.paramsJson);
    } catch (e) {
      return res.status(400).json({ ok: false, error: "Параметры: укажите JSON-объект, например {\"utm\":\"story\"}" });
    }

    const paramsStr = JSON.stringify(paramsObj);
    if (paramsStr.length > 4096) {
      return res.status(400).json({ ok: false, error: "Параметры слишком длинные (макс. 4096 символов)" });
    }

    const label = safeLabel(body.label);
    let slug;
    for (let attempt = 0; attempt < 12; attempt++) {
      const candidate = crypto.randomBytes(4).toString("hex");
      if (candidate.startsWith("d1ec")) continue;
      const exists = await redisPipeline([["HGET", META_HASH, candidate]]);
      if (!exists || !exists[0] || !exists[0].result) {
        slug = candidate;
        break;
      }
    }
    if (!slug) {
      return res.status(500).json({ ok: false, error: "Could not generate id" });
    }

    const now = Date.now();
    const meta = {
      label,
      params: paramsObj,
      createdAt: new Date(now).toISOString(),
      createdBy: adminId,
    };

    const pipe = await redisPipeline([
      ["ZADD", Z_INDEX, String(now), slug],
      ["HSET", META_HASH, slug, JSON.stringify(meta)],
      ["HSET", TOTALS_HASH, slug, "0"],
      ["HSET", UNIQUE_HASH, slug, "0"],
    ]);
    if (!pipe || pipe.some((r) => r && r.error)) {
      return res.status(500).json({ ok: false, error: "Redis error" });
    }

    const startParam = `ref_${slug}`;
    return res.status(200).json({
      ok: true,
      id: slug,
      startParam,
      isAdmin: true,
    });
  }

  return res.status(405).json({ ok: false, error: "Method not allowed" });
};
