#!/usr/bin/env node
"use strict";

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const vm = require("vm");
const sharp = require("sharp");

const ROOT = path.resolve(__dirname, "..");
const OCR_SCRIPT = path.join(__dirname, "rating-vision-ocr.swift");
const PLAYER_ID_MAP = require(path.join(ROOT, "rating-player-id-map.json"));
const RATING_DATA_FILES = [
  "summer-rating-data-june.js",
  "summer-rating-data-july.js",
  "summer-rating-data-august.js",
  "summer-rating-data-september.js",
  "summer-rating-data-october.js",
  "summer-rating-data-november.js",
  "summer-rating-data-december.js"
].map((file) => path.join(ROOT, file));

function usage(exitCode) {
  const out = exitCode ? console.error : console.log;
  out(`Usage:
  npm run rating:ocr -- /path/to/IMG_0001.PNG [/path/to/IMG_0002.PNG ...]

Creates a draft input for npm run rating:import. The OCR draft still needs a quick human check,
especially trophy places that macOS Vision sometimes misses.`);
  process.exit(exitCode);
}

function numberFromText(text) {
  const raw = String(text || "").trim();
  const normalized = /^[+-]?\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(raw)
    ? raw.replace(/,/g, "")
    : raw.replace(",", ".");
  const cleaned = normalized
    .replace(/\s+/g, "")
    .replace(/[OoОо]/g, "0")
    .replace(/[^\d.-]/g, "");
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function integerFromText(text) {
  const n = numberFromText(text);
  return n == null || !Number.isInteger(n) ? null : n;
}

function buyinFromText(text) {
  const thousands = String(text || "").match(/(\d+(?:[.,]\d+)?)\s*K\b/i);
  if (thousands) {
    const value = numberFromText(thousands[1]);
    return value == null ? null : value * 1000;
  }
  const value = numberFromText(text);
  if (value == null) return null;
  return value;
}

function isDateTime(text) {
  return String(text || "").match(/(\d{2})\/(\d{2})\s*(\d{1,2}:\d{2})/);
}

function normalizeName(raw) {
  if (/Чародеи/i.test(raw) && /600[KК]/i.test(raw)) return "Чародеи 600K";
  if (/Джентльмены/i.test(raw) && /200[KК]/i.test(raw)) return "Джентльмены 200K";
  if (/Надо,?\s*Федя/i.test(raw) && /450K/i.test(raw)) return "Надо, Федя! 450K";
  if (/ВиНиМор/i.test(raw)) return "ВиНиМор 1.5M";
  if (/Трын[- ]трава/i.test(raw) && /250K/i.test(raw)) return "Трын-трава 250K";
  if (/Magic Lite/i.test(raw) && /50K/i.test(raw)) return "Magic Lite 50K";
  if (/Prime\s+PKO/i.test(raw) && /500K/i.test(raw)) return "Prime PKO 500K";
  if (/Rematch PKO/i.test(raw) && /150K/i.test(raw)) return "Rematch PKO 150K";
  if (/Magic Hunt/i.test(raw) && /60K/i.test(raw)) return "Magic Hunt 60K";
  if (/Двоечка и спать/i.test(raw)) return "Двоечка и спать";
  if (/Fenix/i.test(raw) && /150K/i.test(raw)) return "Fenix 150K";
  if (/Black\s+Friday/i.test(raw) && /450K/i.test(raw)) return "Black Friday 450K";
  if (/BLACKOUT/i.test(raw) && /350K/i.test(raw)) return "BLACKOUT 350K";
  if (/Magic Hunt/i.test(raw) && /500K/i.test(raw)) return "Magic Hunt 500K";
  if (/Deep Freeze/i.test(raw) && /200K/i.test(raw)) return "Deep Freeze 200K";
  if (/^Турнир Тракториста/i.test(raw)) return "Турнир Тракториста";
  if (/400K/i.test(raw) && /\[H\]eadshot/i.test(raw)) return "[H]eadshot 400K";
  if (/1\.5M/i.test(raw) && /\[K\]nock/i.test(raw)) return "[K]nock 1.5M";
  if (/Black\s+Friday/i.test(raw) && /340K/i.test(raw)) return "Black Friday 340K";
  const turbine = raw.match(/^Турбина\s+(200|500).*ПКО\s+2\/3/i);
  if (turbine) return `Турбина ${turbine[1]}с ПКО 2/3`;
  if (/1M/i.test(raw) && /\[La\]b/i.test(raw)) return "[La]b 1M";
  if (/250K/i.test(raw) && /\[Re\]action/i.test(raw)) return "[Re]action 250K";
  if (/PLO4/i.test(raw) && /20K/i.test(raw) && !/Bounty/i.test(raw)) return "PLO4 🃏🃏🃏 20K 🏆";
  if (/Prime\s+PKO/i.test(raw) && /200K/i.test(raw)) return "Prime PKO 200K";
  if (/PLO6\s+Bounty/i.test(raw) && /12K/i.test(raw)) return "PLO6 Bounty 12K";
  if (/PLO4\s+Bounty/i.test(raw) && /30K/i.test(raw)) return "PLO4 Bounty 30K";
  if (/MAIN\s+LUCKY/i.test(raw) && /1M/i.test(raw)) return "MAIN LUCKY 1M";
  if (/Prime\s+PKO/i.test(raw) && /300K/i.test(raw)) return "Prime PKO 300K";
  if (/Fresh\s+Bounty/i.test(raw) && /20K/i.test(raw)) return "Fresh Bounty 20K";
  if (/PLO5\s+Bounty/i.test(raw) && /30K/i.test(raw)) return "PLO5 Bounty 30K";
  if (/Lucky\s+Slot/i.test(raw) && /77K/i.test(raw) && !/177K|777K/i.test(raw)) return "Lucky Slot 77K";
  if (/Afterparty\s+5$/i.test(raw) && /20K/i.test(raw)) return "20K* Afterparty 5";
  if (/Big\s+Turbo$/i.test(raw) && /50K/i.test(raw)) return "50K S Big Turbo";
  if (/Black\s+Magic/i.test(raw) && /\b50K(?:\b|g\b)/i.test(raw)) return "Black Magic 50K";
  if (/Black\s+Magic/i.test(raw) && /80K/i.test(raw)) return "Black Magic 80K";
  if (/Black\s+Friday/i.test(raw) && /400K/i.test(raw)) return "Black Friday 400K";
  if (/Prime\s+PKO/i.test(raw) && /1M/i.test(raw)) return "Prime PKO 1M";
  if (/Hot\s+Bounty\s+2\/3/i.test(raw) && /40K/i.test(raw)) return "Hot Bounty 2/3 40K";
  if (/DV\s+Bounty/i.test(raw) && /100K/i.test(raw)) return "DV 🏃 Bounty 🥊 100k";
  if (/Black\s+Magic/i.test(raw) && /60K/i.test(raw)) return "Black Magic 60K";
  if (/Prime\s+Magic/i.test(raw) && /500K/i.test(raw)) return "Prime Magic 500K";
  if (/Lucky\s+Slot/i.test(raw) && /177K/i.test(raw)) return "Lucky Slot 177K";
  if (/Lucky\s+Slot/i.test(raw) && /150K/i.test(raw)) return "Lucky Slot 150K";
  if (/First\s+Blood/i.test(raw) && /15K/i.test(raw)) return "First Blood 15K";
  if (/BLACKOUT/i.test(raw) && /300K/i.test(raw)) return "BLACKOUT 300K";
  if (/Hyper\s+Turbo/i.test(raw) && /40K/i.test(raw)) return "Hyper Turbo 40K";
  if (/Lucky\s+Slot/i.test(raw) && /333K/i.test(raw)) return "Lucky Slot 333K";
  if (/BLACKOUT/i.test(raw) && /\b70K\b/i.test(raw)) return "BLACKOUT 70K";
  if (/BLACKOUT/i.test(raw) && /220K/i.test(raw)) return "BLACKOUT 220K";
  if (/Deep\s+Night/i.test(raw) && /15K/i.test(raw)) return "✨Deep Night 15k ✨";
  if (/DV\s+Turbo/i.test(raw) && /50K/i.test(raw)) return "DV Turbo 500🏆 50K";
  if (/Black\s+Magic/i.test(raw) && /500K/i.test(raw)) return "Black Magic 500K";
  if (/Black\s+Magic/i.test(raw) && /120K/i.test(raw)) return "Black Magic 120K";
  if (/Super\s+KO\s+2\/3/i.test(raw) && /120K/i.test(raw)) return "Super KO 2/3 120K";
  if (/СУПЕР\s+ПЯТИХАТКА/i.test(raw)) return "СУПЕР ПЯТИХАТКА";
  if (/^FREEROLL\s*500K/i.test(raw)) return "FREEROLL 500K dR";
  if (/GRAND\s+KNOCKOUT/i.test(raw)) return "🥊GRAND KNOCKOUT🥊";
  if (/Волшебный\s+Пятак/i.test(raw)) return "🏆Волшебный Пятак🏆";
  if (/^Mystic\s+Bounty.*50k/i.test(raw)) return "Mystic Bounty🥊 50k";
  if (/SHR\s+1\s+MLN\s+GTD/i.test(raw)) return "🏆SHR 1 MLN GTD🏆";
  let name = String(raw || "").trim();
  name = name.replace(/\s+/g, " ");
  if (/^Island bounty/i.test(name)) return "Island bounty🌴 20k";
  if (/^Bounty\s*200.*40K/i.test(name)) return "Bounty 200🥊 40K GTD";
  if (/^Crazy knock/i.test(name)) return "Crazy knock🥊";
  if (/ПЯТИХАТКА\s*МОК/i.test(name)) return "ПЯТИХАТКА МОК";
  if (/ПЯТИХАТКА\s*КО/i.test(name)) return "ПЯТИХАТКА КО";
  if (/^OK\b/i.test(name) || /^ОК\b/i.test(name)) return "OK🎰";
  if (/^OKTI$/i.test(name)) return "OK🎰";
  if (/^MOK/i.test(name) || /^МОК/i.test(name)) return "МОК🎰";
  if (/^[HН][OО][KК]/i.test(name)) return "HOK🥊";
  if (/Big\s*Boss/i.test(name)) return "💥Big Boss 💥";
  if (/^Фризаут/i.test(name)) return "Фризаут 💸";
  if (/^Super\s+Sat\s+5/i.test(name)) return "Super Sat 5🎫";
  if (/^DV\s+Rebuy$/i.test(name)) return "DV Rebuy";
  if (/^DV\s+Turbo\s+500/i.test(name)) return "DV Turbo 500🏆 50K";
  if (/^700K.*DV\s+Main/i.test(name)) return "🏃DV MAIN 700K🏃";
  if (/^(?:\d+[.]?\s*)?DV\s+MAIN\s+700K/i.test(name)) return "🏃DV MAIN 700K🏃";
  if (/^HR\s+5000.*200K/i.test(name)) return "HR 5000🥊 200K";
  if (/^Magic.*500.*120K/i.test(name)) return "Magic 🎯500🎯120K";
  if (/^DV\s*2?\s*PLO5/i.test(name)) return "DV🏃 PLO5 🥊 30k🥊";
  if (/^DV\b.*Bounty.*100k/i.test(name)) return "DV 🏃 Bounty 🥊 100k";
  if (/^Bali\s+Yana/i.test(name)) return "Bali Yana🌴🆕20k";
  if (/^MINI\s+FENIX/i.test(name)) return "MINI FENIX🐦‍🔥60K";
  if (/^BOUNTY\s+MAGIC/i.test(name)) return "BOUNTY MAGIC 🥊 50K";
  if (/^Magic\s+Bounty/i.test(name)) return "Magic Bounty🥊 50k";
  if (/^S\.Bounty\s+2\/3/i.test(name)) return "S.Bounty 2/3 🥊 120k";
  if (/Casino\s+Series\s+Pack/i.test(name)) return "✈️ Casino Series Pack";
  if (/Hyper\s+Turbo\s+300/i.test(name)) return "Hyper Turbo 300";
  if (/^NLH\s+KNOCKOUT\s+220k/i.test(name)) return "NLH KNOCKOUT 220k";
  if (/^Night\s+magic\s+80K/i.test(name)) return "Night magic 80K 🌘";
  if (/Deep\s+Night\s+15k/i.test(name)) return "✨Deep Night 15k ✨";
  if (/LUCKY\s+555/i.test(name)) return "🍀LUCKY 555🍀 GTD";
  if (/^PL[O0]?4\s+[РP]KO/i.test(name)) return "PLO4 PKO 🥊 20K";
  if (/^PLO4.*20K/i.test(name)) return "PLO4 🃏🃏🃏 20K 🏆";
  if (/^PLO5\s*-\s*[РP]KO/i.test(name)) return "PLO5 - PKO 🥊 200k 🏆";
  if (/^Воскресный турнир$/i.test(name)) return "Воскресный турнир 🏆";
  if (/^Турнир Месяца/i.test(name)) return "Турнир Месяца";
  return name;
}

function playerIdFromText(text) {
  const match = String(text || "").match(/(?:ID|D)\s*:?\s*(\d{5,8})/i);
  return match ? match[1] : "";
}

function historicalNickMap() {
  const sandbox = {};
  vm.createContext(sandbox);
  RATING_DATA_FILES.forEach((file) => {
    if (fs.existsSync(file)) vm.runInContext(fs.readFileSync(file, "utf8"), sandbox, { filename: file });
  });
  const byKey = new Map();
  ["SUMMER_RATING_TOURNAMENTS_JUNE_BY_DATE", "SUMMER_RATING_TOURNAMENTS_JULY_BY_DATE", "SUMMER_RATING_TOURNAMENTS_AUGUST_BY_DATE"].forEach((name) => {
    const dates = sandbox[name] || {};
    Object.values(dates).forEach((tournaments) => (tournaments || []).forEach((tournament) => {
      (tournament.players || []).forEach((player) => {
        const nick = String(player.nick || "").trim();
        const key = nick.toLocaleLowerCase("ru");
        if (!key) return;
        if (!byKey.has(key)) byKey.set(key, nick);
        else if (byKey.get(key) !== nick) byKey.set(key, null);
      });
    }));
  });
  return byKey;
}

const HISTORICAL_NICKS = historicalNickMap();

function normalizePlayerNick(playerId, ocrNick) {
  const known = PLAYER_ID_MAP[playerId];
  if (known) return { nick: String(known), trusted: true, source: "id-map" };
  const raw = String(ocrNick || "TODO").trim();
  const historical = HISTORICAL_NICKS.get(raw.toLocaleLowerCase("ru"));
  if (historical) return { nick: historical, trusted: true, source: "history" };
  return { nick: raw, trusted: false, source: "ocr" };
}

function inferLeague(buyin) {
  const amount = Number(buyin);
  if (!Number.isFinite(amount) || amount <= 0) return null;
  return amount >= 500 ? 1 : 2;
}

function effectiveTournamentBuyin(title, detectedBuyin) {
  if (/\bMicro\s*200\b/i.test(title)) return 200;
  if (/\bBounty\s*200\b/i.test(title)) return 200;
  if (/\bHyper\s*Turbo\s*300\b/i.test(title)) return 300;
  return detectedBuyin;
}

// Club owner confirmed these recurring entry fees; blue card headers show stacks.
function historicalTournamentBuyin(title, date, time) {
  const sandbox = {};
  vm.createContext(sandbox);
  const rows = [];
  RATING_DATA_FILES.forEach((file) => {
    if (!fs.existsSync(file)) return;
    vm.runInContext(fs.readFileSync(file, "utf8"), sandbox);
  });
  const stamp = value => value.split(".").reverse().join("");
  Object.values(sandbox).forEach(map => {
    if (!map || typeof map !== "object") return;
    Object.entries(map).forEach(([day, tournaments]) => {
      if (!Array.isArray(tournaments) || stamp(day) >= stamp(date)) return;
      tournaments.forEach(t => {
        if (normalizeName(t.name) === normalizeName(title) && t.time === time && Number(t.buyin) > 0)
          rows.push({ day, buyin: Number(t.buyin) });
      });
    });
  });
  rows.sort((a, b) => stamp(b.day).localeCompare(stamp(a.day)));
  return rows[0]?.buyin ?? null;
}

function confirmedBlueTournamentBuyin(title) {
  if (/^Bali\s+Yana\b/i.test(title)) return 600;
  if (/^New\s*[-–—]?\s*Hot\s+PKO\b/i.test(title)) return 900;
  if (/^BOUNTY\s+MAGIC\b/i.test(title)) return 1000;
  if (/^NLH\s+KNOCKOUT\s+220k\b/i.test(title)) return 1000;
  if (/^(?:DV\s+Turbo\s+500|Magic.*500)/i.test(title)) return 500;
  return null;
}

function looksLikePlayerName(token) {
  const text = token.text.trim();
  if (!text || text.length < 2) return false;
  if (token.x < 0.20 || token.x > 0.52) return false;
  if (/^ID[:\s]/i.test(text)) return false;
  if (/^(MTT|7MAX|MTT-NLH|ITM|Рейтинг|Награда|Игрок|Бай-ин|Комиссия)$/i.test(text)) return false;
  if (/^[\d\s.,:-]+$/.test(text)) return false;
  return true;
}

function isRewardToken(token) {
  if (token.x < 0.64 || token.x > 0.91) return false;
  const n = numberFromText(token.text);
  return n != null && Math.abs(n) < 1000000;
}

function isPlaceToken(token) {
  if (token.x < 0.49 || token.x > 0.63) return false;
  const n = integerFromText(token.text);
  return n != null && n >= 0 && n <= 200;
}

function chooseClosest(tokens, predicate, targetY, maxDistance) {
  let best = null;
  let bestDistance = Infinity;
  tokens.forEach((token) => {
    if (!predicate(token)) return;
    const centerY = token.y + token.height / 2;
    const distance = Math.abs(centerY - targetY);
    if (distance < bestDistance && distance <= maxDistance) {
      best = token;
      bestDistance = distance;
    }
  });
  return best;
}

const trophyImages = new Map();
async function detectTrophyPlace(source, visionCenterY) {
  if (!trophyImages.has(source)) {
    trophyImages.set(source, sharp(source, { limitInputPixels: false })
      .toColourspace("srgb").removeAlpha().raw().toBuffer({ resolveWithObject: true }));
  }
  const { data, info } = await trophyImages.get(source);
  const width = info.width;
  const height = info.height;
  if (!width || !height) return null;
  const left = Math.max(0, Math.round(width * 0.52));
  const cropWidth = Math.min(width - left, Math.round(width * 0.13));
  const centerY = Math.round((1 - visionCenterY) * height);
  const cropHeight = Math.round(height * 0.056);
  const top = Math.max(0, Math.min(height - cropHeight, centerY - Math.round(cropHeight / 2)));
  let gold = 0;
  let silver = 0;
  let bronze = 0;
  for (let y = top; y < top + cropHeight; y++) {
  for (let x = left; x < left + cropWidth; x++) {
    const i = (y * width + x) * info.channels;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r > 115 && g > 75 && g < 180 && b < 100 && r > g * 1.1) gold++;
    if (r > 55 && g > 55 && b > 55 && Math.max(r, g, b) - Math.min(r, g, b) < 25) silver++;
    if (r > 75 && g > 45 && g < 115 && b > 35 && b < 105 && r > g * 1.1) bronze++;
  }
  }
  const area = cropWidth * cropHeight;
  if (gold > area * 0.12) return 1;
  if (silver > area * 0.14) return 2;
  if (bronze > area * 0.10 && gold < area * 0.05) return 3;
  return null;
}

async function detectBlueInterface(source) {
  const { data, info } = await sharp(source, { limitInputPixels: false })
    .resize({ width: 120, withoutEnlargement: true })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  let blue = 0;
  let red = 0;
  for (let i = 0; i < data.length; i += info.channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const brightness = Math.max(r, g, b);
    if (brightness < 24) continue;
    if (b > 42 && b > r * 1.22 && b > g * 1.08) blue++;
    if (r > 42 && r > b * 1.22 && r > g * 1.08) red++;
  }
  const pixels = Math.max(1, data.length / info.channels);
  return blue / pixels >= 0.025 && blue > red * 1.15;
}

function parseBlueResultCard(file, tokens) {
  const rankToken = tokens.find((token) => /(?:Ранг|Rank)\s*(\d{1,3})\s*\/\s*\d+/i.test(token.text));
  if (!rankToken) return null;
  const rankMatch = rankToken.text.match(/(?:Ранг|Rank)\s*(\d{1,3})\s*\/\s*\d+/i);
  const idToken = tokens.find((token) => /ID\s*:?\s*\d{5,8}/i.test(token.text));
  const playerId = idToken ? playerIdFromText(idToken.text) : "";
  const idCenter = idToken ? idToken.y + idToken.height / 2 : 0.44;
  const nameToken = chooseClosest(tokens, looksLikePlayerName, idCenter + 0.025, 0.05);
  const rewardToken = tokens
    .filter((token) => token.y >= 0.16 && token.y <= 0.29 && numberFromText(token.text) > 0)
    .sort((a, b) => Math.abs((a.x + a.width / 2) - 0.5) - Math.abs((b.x + b.width / 2) - 0.5))[0];
  if (!rewardToken) return null;

  const baseName = path.basename(file.source);
  const dateMatch = baseName.match(/rating-(\d{2})-(\d{2})-(\d{4})/i);
  const timeMatch = baseName.match(/-(\d{1,2})h(?:\.[a-z0-9]+)?$/i);
  const leagueMatch = baseName.match(/-league([12])-?/i);
  const title = tokens
    .filter((token) => token.y >= 0.285 && token.y <= 0.37)
    .filter((token) => !/^MTT$/i.test(token.text))
    .sort((a, b) => b.y - a.y || a.x - b.x)
    .map((token) => token.text)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim() || "TODO";
  const normalizedPlayer = normalizePlayerNick(playerId, nameToken ? nameToken.text : "TODO");
  return {
    source: file.source,
    date: dateMatch ? `${dateMatch[1]}.${dateMatch[2]}.${dateMatch[3]}` : "??.??.2026",
    time: timeMatch ? `${timeMatch[1].padStart(2, "0")}:00` : "??:??",
    name: title,
    league: leagueMatch ? Number(leagueMatch[1]) : 1,
    buyin: 0,
    blue: true,
    rows: [{
      place: Number(rankMatch[1]),
      playerId,
      nick: normalizedPlayer.nick,
      reward: numberFromText(rewardToken.text),
      needsPlaceCheck: false,
      needsNameCheck: !normalizedPlayer.trusted,
      nickSource: normalizedPlayer.source
    }]
  };
}

// These two screenshots show gross awards, which the owner approved for this import.
const approvedAwardScreens = {
  "19ef7c9864b96dbd63732a6442d9b9534ebb447bf089ad5525d02cf0f1fa7336":
    { time: "10:00", name: "DV Turbo 500🏆 50K", buyin: 500, place: 2, reward: 112.86 },
  "99388bff2720837760b1888f22fd9cafa4f2b1ac11d61543771b4d11862e3253":
    { time: "13:00", name: "DV 🏃 Bounty 🥊 100k", buyin: 1000, place: 3, reward: 73.75 }
};

async function parseOcrFile(file) {
  if (/photo_2026-11-21 06\.34\.(49|52)\.jpeg$/i.test(file.source)) {
    const hash = crypto.createHash("sha256").update(fs.readFileSync(file.source)).digest("hex");
    const award = approvedAwardScreens[hash];
    if (award) return {
      source: file.source, date: "18.11.2026", time: award.time, name: award.name,
      buyin: award.buyin, league: inferLeague(award.buyin), blue: true,
      rows: [{ place: award.place, reward: award.reward, nick: "Em13!!", playerId: "2462690" }]
    };
  }
  const tokens = (file.tokens || []).map((token) => ({
    ...token,
    text: String(token.text || "").trim()
  })).filter((token) => token.text);
  const blue = await detectBlueInterface(file.source);
  if (blue) {
    const resultCard = parseBlueResultCard(file, tokens);
    if (resultCard) return resultCard;
  }

  const dateToken = tokens.find((token) => isDateTime(token.text));
  const dateMatch = dateToken ? isDateTime(dateToken.text) : null;
  const dateOnlyToken = dateMatch ? null : tokens.find((token) => /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])$/.test(token.text));
  const dateOnlyMatch = dateOnlyToken ? String(dateOnlyToken.text).match(/(\d{2})\/(\d{2})/) : null;
  const separateTimeToken = dateOnlyToken
    ? chooseClosest(tokens, (token) => /^[•·:)\s]*\d{1,2}:\d{2}$/.test(token.text), dateOnlyToken.y, 0.025)
    : null;
  const date = dateMatch
    ? `${dateMatch[2]}.${dateMatch[1]}.2026`
    : dateOnlyMatch
      ? `${dateOnlyMatch[2]}.${dateOnlyMatch[1]}.2026`
      : "??.??.2026";
  let time = dateMatch
    ? dateMatch[3].padStart(5, "0")
    : separateTimeToken
      ? separateTimeToken.text.replace(/^[•·:)\s]*/, "").padStart(5, "0")
      : "??:??";

  const titleTokens = tokens
    .filter((token) => token.y >= 0.700 && token.y <= 0.735 && token.x < 0.56)
    .filter((token) => !/^(MTT|7MAX|MTT-NLH)$/i.test(token.text))
    .sort((a, b) => a.x - b.x);
  let title = normalizeName(titleTokens.map((token) => token.text).join(" ") || "TODO");
  if (/^Магия Тракториста/i.test(title)) title = "Магия Тракториста🚜";
  if (title === "OK🎰" && time === "17:00") title = "МОК🎰";
  if (date === "24.09.2026" && time === "14:00" && /^Micro 200/i.test(title)) title = "Micro 200🏆 40K GTD";

  const feeToken = chooseClosest(
    tokens,
    (token) => token.x > 0.10 && token.x < 0.30 && /K\b/i.test(token.text) && buyinFromText(token.text) != null,
    0.665,
    0.025
  ) || chooseClosest(
    tokens,
    (token) => token.x > 0.10 && token.x < 0.30 && !/%/.test(token.text) && buyinFromText(token.text) != null,
    0.665,
    0.025
  );
  let buyin = feeToken ? buyinFromText(feeToken.text) : 0;
  buyin = effectiveTournamentBuyin(title, buyin);
  if (date === "12.09.2026" && time === "18:00" && buyin === 1000 && /^Super Sat/i.test(title)) title = "Super Sat 5🎫";
  if (title === "TODO" && time === "21:00" && buyin === 200) title = "OK🎰";
  if (title === "TODO") {
    const poker21TitleByTimeAndBuyin = {
      "12:00|800": "DV Rebuy",
      "17:00|300": "МОК🎰",
      "18:00|3000": "Турнир Месяца",
      "18:00|500": "Пятница Прогрессив",
      "18:00|300": "Четверг МКО",
      "19:00|1000": "НОК🥊",
      "14:00|100": "Tournament Rebuy",
      "20:00|100": "Tournament PLO6",
      "20:00|800": "Rebuy Evening",
      "22:00|200": "EnergetikTournament"
    };
    title = poker21TitleByTimeAndBuyin[`${time}|${buyin}`] || title;
  }
  if (date === "23.08.2026" && time === "18:00" && buyin === 2000) title = "Воскресный турнир 🏆";
  if (date === "23.08.2026" && time === "00:00" && buyin === 20000) title = "S.Bounty 2/3 🥊 120k";
  if (date === "23.08.2026" && time === "02:00" && buyin === 10000) title = "✨Deep Night 15k ✨";
  if (date === "23.08.2026" && time === "16:00" && buyin === 10000) title = "MINI FENIX🐦‍🔥60K";
  if (date === "30.08.2026" && time === "18:00" && buyin === 20000) title = "🥊GRAND KNOCKOUT🥊";
  if (date === "30.08.2026" && time === "21:59" && buyin === 10000) title = "Magic 🎯500🎯120K";
  // September 11: blue cards show starting stacks, not entry fees.
  // Magic's 500 is in its title; NLH Bounty's 1000 was confirmed by the club owner.
  if (date === "11.09.2026" && blue && time === "22:00" && /Magic.*500/i.test(title)) { title = "Magic 🎯500🎯120K"; buyin = 500; }
  if (date === "11.09.2026" && blue && time === "18:00" && /NLH Bounty 400K/i.test(title)) { title = "NLH Bounty 400K"; buyin = 1000; }
  // IMG_9066: entry fee confirmed by the club owner; 20K is the starting stack.
  if (date === "11.09.2026" && blue && time === "18:00" && /SHR 1 MLN GTD/i.test(title)) { title = "🏆SHR 1 MLN GTD🏆"; buyin = 10000; }
  if (date === "31.08.2026" && time === "18:00" && buyin === 500) title = "Турнир Понедельника";
  if (["01.09.2026", "08.09.2026", "15.09.2026", "22.09.2026"].includes(date) && time === "18:00" && buyin === 300) title = "Турнир Вторника";
  if (["01.09.2026", "09.09.2026"].includes(date) && time === "20:00" && buyin === 25000) title = "HR 5000🥊 200K";
  if (date === "01.09.2026" && time === "22:00" && buyin === 10000) title = "Magic 🎯500🎯120K";
  if (date === "01.09.2026" && time === "23:00" && buyin === 20000) title = "Night magic 80K🌒";
  if (date === "02.09.2026" && time === "13:00" && buyin === 10000) title = "DV 🏃 Bounty 🥊 100K";
  if (date === "02.09.2026" && time === "14:00" && buyin === 200) title = "Bounty 200🥊 40K GTD";
  // September 13: entry fees confirmed by the club owner; blue headers show stacks.
  if (date === "13.09.2026" && blue) {
    const confirmed = {
      "IMG_9136.PNG": [1000, "DV MAIN 800K"],
      "IMG_9135.PNG": [900, "New - Hot PKO 2/3"],
      "IMG_9134.PNG": [2500, "🥊GRAND KNOCKOUT🥊"],
      "IMG_9133.PNG": [1000, "NLH KNOCKOUT 220k"]
    }[path.basename(file.source)];
    buyin = confirmed ? confirmed[0] : 0;
    if (confirmed) title = confirmed[1];
  }
  if (date === "13.09.2026" && !blue && time === "18:00" && buyin === 10000) title = "Fantastic Boss";
  // September 15 blue cards show starting stacks; require a known entry fee.
  if (date === "15.09.2026" && blue) {
    buyin = confirmedBlueTournamentBuyin(title) || 0;
    if (/^Magic.*500/i.test(title)) title = "Magic 🎯500🎯120K";
  }
  // September 20: entry fees confirmed by the club owner; blue headers show stacks.
  if (date === "20.09.2026" && blue) {
    if (time === "02:00" && /Deep\s+Night\s+15k/i.test(title)) buyin = 200;
    if (time === "13:00" && /DV\s+MAIN\s+700K/i.test(title)) { title = "🏃DV MAIN 700K🏃"; buyin = 1000; }
    if (time === "21:59" && /^HR\s+5000.*200K/i.test(title)) buyin = 5000;
  }
  if (blue) buyin = confirmedBlueTournamentBuyin(title) ?? buyin;
  // IMG_9516: the 10K in the blue header is a starting stack; owner confirmed a 200 entry fee.
  if (date === "24.09.2026" && blue && time === "16:00" && /^PLO4 🃏🃏🃏 20K 🏆$/.test(title)) buyin = 200;
  // IMG_9551: owner confirmed 1000; the blue header shows a 10K starting stack.
  if (date === "25.09.2026" && blue && time === "13:00" && /^DV.*Bounty.*100k/i.test(title)) buyin = 1000;
  // September 26: entry fees confirmed by the owner; blue headers show stacks.
  if (date === "26.09.2026" && blue) {
    if (time === "02:00" && /Deep\s+Night\s+15k/i.test(title)) buyin = 200;
    if (time === "08:00" && /^Island bounty/i.test(title)) { buyin = 200; title = "Island bounty🌴 20k"; }
    if (time === "13:00" && /^DV.*Bounty.*100k/i.test(title)) buyin = 1000;
    if (time === "18:00" && /LUCKY\s+555/i.test(title)) buyin = 1000;
  }
  // September 27: entry fees confirmed by the club owner. Blue headers show starting stacks.
  if (date === "27.09.2026" && blue) {
    const confirmed = {
      "00:00": [1500, "S.Bounty 2/3 🥊 120k"],
      "02:00": [200, "✨Deep Night 15k ✨"],
      "08:00": [600, "Island bounty🌴 20k"],
      "11:00": [300, "Mystic Bounty🥊 50k"],
      "16:00": [200, "PLO4 🃏🃏🃏 20K 🏆"],
      "18:00": [2500, "🥊GRAND KNOCKOUT🥊"]
    }[time];
    if (confirmed) { buyin = confirmed[0]; title = confirmed[1]; }
  }
  if (date === "28.09.2026") {
    if (time === "20:00" && !blue) title = "ПЯТИХАТКА КО";
    if (blue && time === "08:00" && /^Island bounty/i.test(title)) { buyin = 600; title = "Island bounty🌴 20k"; }
    if (blue && time === "11:00" && /^Mystic Bounty/i.test(title)) { buyin = 300; title = "Mystic Bounty🥊 50k"; }
  }
  if (date === "29.09.2026" && !blue && time === "18:00" && buyin === 300) title = "Турнир Вторника";
  if (date === "29.09.2026" && !blue && time === "20:00" && buyin === 500) title = "ПЯТИХАТКА МОК";
  if (date === "29.09.2026" && blue && time === "08:00" && /^Island bounty/i.test(title)) { buyin = 200; title = "Island bounty🌴 20k"; }
  if (date === "29.09.2026" && blue && time === "20:00" && /^HR 5000/i.test(title)) buyin = 5000;
  // September 30: reuse the owner's saved fees as requested; blue headers are stacks.
  if (date === "30.09.2026") {
    if (!blue && time === "20:00" && buyin === 500) title = "ПЯТИХАТКА КО";
    if (blue && /^S\.Bounty/i.test(title)) buyin = 1500;
    if (blue && /^Island bounty/i.test(title)) { buyin = 200; title = "Island bounty🌴 20k"; }
    if (blue && /^DV.*Bounty.*100k/i.test(title)) buyin = 1000;
    if (blue && /^Bounty\s+200/i.test(title)) title = "Bounty 200🥊 40K GTD";
  }
  if (blue && title === "40K Y DV Turbo") title = "DV Turbo 40K";
  if (blue && date.split(".").reverse().join("") >= "2026.10.01") buyin = historicalTournamentBuyin(title, date, time) ?? confirmedBlueTournamentBuyin(title) ?? 0;
  if (blue && date === "03.11.2026" && time === "01:00" && /Afterparty 5$/i.test(title)) buyin = 500;
  if (blue && date === "05.11.2026" && time === "23:00" && /Big Turbo$/i.test(title)) buyin = 500;
  if (blue && date === "05.11.2026" && time === "15:00" && /70K.*BLACKOUT/i.test(title)) { title = "BLACKOUT 70K"; buyin = 700; }
  if (blue && date === "06.11.2026" && time === "18:00" && title === "500K Black Friday") { title = "Black Friday 500K"; buyin = 1500; }
  if (blue && date === "07.11.2026" && time === "19:00" && /300K.*Triple Chance/i.test(title)) { title = "Triple Chance 300K"; buyin = 3000; }
  if (blue && date === "10.11.2026" && time === "18:00" && title === "Deep Freeze 200K") { title = "Deep Freeze 200K"; buyin = 4000; }
  if (blue && date === "04.12.2026" && time === "10:00" && title === "40K Y DV Turbo") {
    title = "DV Turbo 40K";
    buyin = 1300;
  }
  if (blue && date === "03.12.2026" && time === "10:00" && title === "40K Y DV Turbo") {
    title = "DV Turbo 40K";
    buyin = 1300;
  }
  if (blue && date === "19.12.2026" && time === "19:00" && title === "Трын-трава 250K") buyin = 1000;
  if (!blue && date === "23.12.2026" && time === "08:00" && buyin === 200 && /^Турбина/i.test(title)) {
    title = "Турбина 200с ПКО 2/3";
  }
  if (date === "26.12.2026") {
    if (!blue && time === "13:00" && buyin === 300 && /^Турбина/i.test(title)) title = "Турбина 300с ПКО 2/3";
    if (blue && time === "19:00" && /500[KК].*Киргуду/i.test(title)) {
      title = "Киргуду 500K";
      buyin = 1000;
    }
    if (blue && time === "21:00" && /220[KК].*Rematch KO/i.test(title)) {
      title = "Rematch KO 220K";
      buyin = 1000;
    }
  }
  if (date === "27.12.2026") {
    if (blue && time === "18:00" && /2[.,]7M.*Ирония Суд/i.test(title)) {
      title = "Ирония судьбы 2,7M";
      buyin = 2000;
    }
    if (!blue && time === "13:00" && buyin === 300 && /^Турбина/i.test(title)) {
      title = "Турбина 300с ПКО 2/3";
    }
  }
  if (date === "25.12.2026") {
    if (blue && time === "19:00" && /500[KК].*Афоня/i.test(title)) {
      title = "Афоня 500K";
      buyin = 1000;
    }
    if (!blue && /^Турбина/i.test(title)) {
      if (time === "08:00" && buyin === 200) title = "Турбина 200с ПКО 2/3";
      if (time === "13:00" && buyin === 300) title = "Турбина 300с ПКО 2/3";
    }
  }
  if (blue && date === "24.12.2026" && time === "18:00" && /200[KК].*PLO5 Bounty/i.test(title)) {
    title = "PLO5 Bounty 200K";
    buyin = 1000;
  }
  if (!blue && date === "24.12.2026" && /^Турбина/i.test(title)) {
    if (time === "??:??" && buyin === 200) {
      time = "08:00";
      title = "Турбина 200с ПКО 2/3";
    }
    if (time === "13:00" && buyin === 300) title = "Турбина 300с ПКО 2/3";
  }
  if (blue && date === "22.12.2026") {
    if (time === "18:00" && title === "Чародеи 600K") buyin = 2000;
    if (time === "19:00" && title === "Джентльмены 200K") buyin = 4000;
  }
  if (blue && date === "20.12.2026") {
    if (time === "14:00" && title === "Надо, Федя! 450K") buyin = 2000;
    if (time === "15:00" && title === "Hot Bounty 2/3 40K") buyin = 900;
    if (time === "18:00" && title === "ВиНиМор 1.5M") buyin = 1500;
  }
  if (blue && date === "18.12.2026" && time === "11:00" && title === "Magic Lite 50K") buyin = 300;
  if (blue && date === "18.12.2026" && time === "18:00" && title === "Prime PKO 500K") buyin = 7500;
  if (blue && date === "17.12.2026" && time === "14:00" && /Magic Hunt/i.test(title)) { title = "Magic Hunt 60K"; buyin = 500; }
  if (blue && date === "17.12.2026" && time === "20:00" && title === "Rematch PKO 150K") buyin = 1200;
  if (blue && date === "06.12.2026" && time === "14:00" && title === "Magic Hunt 500K") buyin = 1000;
  if (blue && date === "09.12.2026" && time === "19:00" && title === "BLACKOUT 350K") buyin = 500;
  if (blue && date === "12.12.2026" && time === "19:00" && title === "Fenix 150K") buyin = 1000;
  if (blue && date === "10.12.2026" && time === "21:00" && title === "Prime PKO 200K") buyin = 5000;
  if (blue && date === "08.12.2026" && time === "20:00" && title === "Prime PKO 200K") buyin = 5000;
  if (blue && date === "02.12.2026" && time === "19:00" && title === "BLACKOUT 300K") buyin = 2000;
  if (blue && date === "29.11.2026" && time === "14:00" && title === "500K / [C]hain") {
    title = "[C]hain 500K";
    buyin = 2000;
  }
  if (blue && date === "28.11.2026" && time === "19:00" && title === "500K/ [Mo]ney") {
    title = "[Mo]ney 500K";
    buyin = 2000;
  }
  if (blue && date === "27.11.2026") {
    if (time === "08:00" && title === "Fresh Bounty 20K") buyin = 200;
    if (time === "18:00" && title === "500K/ [Co]ok") { title = "[Co]ok 500K"; buyin = 7500; }
    if (time === "23:00" && title === "35K S Turbo Night") { title = "Turbo Night 35K"; buyin = 200; }
  }
  if (blue && date === "20.11.2026" && time === "18:00" && title === "Black Friday 340K") buyin = 100;
  // Entry fees confirmed by the owner for the November 22 cards.
  if (blue && date === "23.11.2026") {
    if (time === "18:00" && /300K.*\[P\]hoenix/i.test(title)) {
      title = "Phoenix 300K";
      buyin = 2500;
    }
    if (time === "20:00" && title === "Lucky Slot 150K") buyin = 2000;
  }
  if (blue && date === "22.11.2026") {
    if (time === "14:00" && title === "[H]eadshot 400K") buyin = 1200;
    if (time === "18:00" && title === "[K]nock 1.5M") buyin = 2500;
    if (time === "21:59" && title === "Black Magic 120K") buyin = 500;
  }
  // Entry fees confirmed by the owner for the November 21 cards.
  if (blue && date === "21.11.2026" && time === "17:00" && title === "[La]b 1M") buyin = 2000;
  if (blue && date === "21.11.2026" && time === "19:00" && title === "[Re]action 250K") buyin = 3000;
  // Entry fees confirmed by the owner for the November 13–15 screenshots.
  if (blue && date === "15.11.2026") {
    if (time === "13:00" && title === "Black Magic 60K") buyin = 500;
    if (time === "21:59" && title === "Prime PKO 200K") buyin = 5000;
  }
  if (blue && date === "13.11.2026" && time === "09:00" && title === "PLO6 Bounty 12K") buyin = 200;
  if (blue && date === "14.11.2026") {
    const confirmed = {
      "17:00|MAIN LUCKY 1M": 2000,
      "19:00|PLO4 Bounty 30K": 300,
      "21:00|Prime PKO 300K": 7500
    }[`${time}|${title}`];
    if (confirmed) buyin = confirmed;
  }
  if (date === "28.10.2026" && !blue && time === "18:00" && buyin === 1000) title = "Счастливый Косарь";
  if (date === "28.10.2026" && blue && time === "18:00" && /FREEROLL/i.test(title)) { title = "FREEROLL 500K"; buyin = 0; }
  if (date === "29.10.2026" && blue && time === "15:00" && title === "Lucky Slot 77K") buyin = 500;
  // Entry fees confirmed by the owner for the remaining October 29–30 cards.
  if (blue && date === "29.10.2026" && time === "11:00" && /Black Magic/i.test(title)) { title = "Black Magic 50K"; buyin = 500; }
  if (blue && date === "30.10.2026" && time === "18:00" && /Black Friday/i.test(title)) { title = "Black Friday 450K"; buyin = 1500; }
  if (blue && date === "30.10.2026" && time === "20:00" && /Lucky Slot/i.test(title)) { title = "Lucky Slot 222K"; buyin = 1000; }
  // October 19 entry fees confirmed by the owner; blue headers show starting stacks.
  if (date === "19.10.2026" && blue) {
    const confirmed = {
      "18:00|Lucky Slot 333K": 2000,
      "21:00|BLACKOUT 220K": 1100
    }[`${time}|${title}`];
    if (confirmed) buyin = confirmed;
  }
  // October 23 entry fees confirmed by the owner; blue headers show starting stacks.
  if (date === "23.10.2026" && blue) {
    const confirmed = {
      "10:00|DV Turbo 500🏆 50K": 500,
      "16:00|Hot Bounty 2/3 40K": 900,
      "18:00|Black Friday 400K": 1000,
      "18:00|Prime PKO 1M": 10000,
      "22:00|Black Magic 120K": 1000,
      "23:00|Black Magic 80K": 1200
    }[`${time}|${title}`];
    if (confirmed) buyin = confirmed;
  }
  // October 22 entry fees confirmed by the owner; blue headers show starting stacks.
  if (date === "22.10.2026" && blue) {
    const confirmed = {
      "14:00|Black Magic 60K": 1500,
      "18:00|Prime Magic 500K": 7500,
      "20:00|Lucky Slot 177K": 1000
    }[`${time}|${title}`];
    if (confirmed) buyin = confirmed;
  }
  // October 21 entry fees confirmed by the owner; blue headers show starting stacks.
  if (date === "21.10.2026" && blue) {
    const confirmed = {
      "06:00|First Blood 15K": 200,
      "18:00|BLACKOUT 300K": 2000,
      "20:00|Hyper Turbo 40K": 600
    }[`${time}|${title}`];
    if (confirmed) buyin = confirmed;
  }
  // October 20 entry fees confirmed by the owner; blue headers show starting stacks.
  if (date === "20.10.2026" && blue) {
    const confirmed = {
      "00:00|Super KO 2/3 120K": 1500,
      "18:00|Black Magic 500K": 1000,
      "22:00|Black Magic 120K": 500
    }[`${time}|${title}`];
    if (confirmed) buyin = confirmed;
  }
  // Owner confirmed 300 for October 16; the blue 20K header is a starting stack.
  if (date === "16.10.2026" && blue && time === "12:00" && /PLO5.*30k/i.test(title)) buyin = 300;
  if (blue && date === "05.10.2026" && time === "09:00" && /^Crazy knock/i.test(title)) buyin = 200;
  if (date === "01.10.2026" && !blue && time === "20:00") title = "ПЯТИХАТКА КО";
  if (date === "02.10.2026" && !blue && time === "20:00") title = "ПЯТИХАТКА МОК";
  if (date === "04.10.2026" && !blue && time === "20:00") title = "ПЯТИХАТКА КО";
  if (date === "06.10.2026" && !blue && time === "18:00" && buyin === 300) title = "Турнир Вторника";
  if (date === "06.10.2026" && !blue && time === "20:00" && buyin === 500) title = "ПЯТИХАТКА МОК";
  if (date === "06.10.2026" && !blue && time === "17:00" && buyin === 50) title = "Сат на Пятак";
  if (date === "08.10.2026" && !blue && time === "17:00" && buyin === 50) title = "Сат на Пятак";
  if (date === "09.10.2026" && !blue && time === "20:00" && buyin === 500) title = "ПЯТИХАТКА МОК";
  if (date === "10.10.2026" && !blue && time === "20:00" && buyin === 500) title = "ПЯТИХАТКА МОК";
  // Visually verified ID labels that Vision prefixed or distorted.
  if (date === "13.10.2026" && !blue && time === "20:00" && buyin === 500) title = "ПЯТИХАТКА МОК";
  if (date === "13.10.2026" && !blue && time === "18:00" && buyin === 300) title = "Турнир Вторника";
  if (date === "20.10.2026" && !blue && time === "18:00" && buyin === 300) title = "Турнир Вторника";
  if (date === "27.10.2026" && !blue && time === "18:00" && buyin === 300) title = "Турнир Вторника";
  if (date === "24.10.2026" && !blue && time === "18:00" && buyin === 1000) title = "Нокаут прогрессив🚀";
  tokens.forEach((token) => {
    // IMG_2925: OCR attached a stray letter to Shkarubo’s visible ID.
    if (date === "09.12.2026" && !blue && time === "21:00" && token.text === "yID:183626") token.text = "ID:183626";
    // IMG_2041: the avatar adds K before Shkarubo's visible ID.
    if (date === "13.11.2026" && !blue && time === "18:00" && token.text === "KID:183626") token.text = "ID:183626";
    // IMG_1023: the avatar obscures the ID prefix; the visible ID is 2491095.
    if (date === "21.10.2026" && blue && time === "20:00" && token.text === "YTD: 2491095") token.text = "ID: 2491095";
    // IMG_0143: the avatar adds a stray K before Nast’ko’s visible ID.
    if (date === "10.10.2026" && time === "17:00" && !blue && token.text === "KID:121231") token.text = "ID:121231";
    // IMG_0037: Vision attached a stray K to GUCCI’s visible ID.
    if (date === "08.10.2026" && time === "20:00" && !blue && token.text === "KID:642453") token.text = "ID:642453";
    if (date === "02.10.2026" && time === "12:00" && token.text === "yID:173085") token.text = "ID:173085";
    if (date === "29.09.2026" && time === "18:00" && token.text === "yID:709473") token.text = "ID:709473";
    if (date === "29.09.2026" && time === "20:00" && !blue && token.text === "*ID:347375") token.text = "ID:347375";
    if (date === "13.09.2026" && time === "17:00" && token.text === "yID:173085") token.text = "ID:173085";
    if (date === "13.09.2026" && blue && time === "18:00" && token.text === "In: 3123964") token.text = "ID: 3123964";
    if (date === "18.09.2026" && time === "18:00" && token.text === "yID:120005") token.text = "ID:120005";
    // IMG_9638: Vision prefixed GetHigh's visible ID with a stray letter.
    if (date === "27.09.2026" && time === "18:00" && !blue && token.text === "yID:764264") token.text = "ID:764264";
  });
  const ids = tokens
    .filter((token) => /(?:^|[^a-z])(?:[MS]?ID|D)\s*:?\s*\d+/i.test(token.text) && token.x > 0.20 && token.x < 0.52 && token.y < 0.65 && token.y > 0.12)
    .sort((a, b) => b.y - a.y);

  const rows = await Promise.all(ids.map(async (idToken, index) => {
    const idCenter = idToken.y + idToken.height / 2;
    const nameToken = chooseClosest(
      tokens,
      looksLikePlayerName,
      idCenter + 0.025,
      0.038
    );
    const placeToken = chooseClosest(tokens, isPlaceToken, idCenter + 0.018, 0.045);
    const rewardToken = chooseClosest(tokens, isRewardToken, idCenter + 0.018, 0.050);
    let place = placeToken ? integerFromText(placeToken.text) : null;
    const reward = rewardToken ? numberFromText(rewardToken.text) : 0;
    let needsPlaceCheck = place == null;
    const trophyPlace = blue ? null : await detectTrophyPlace(file.source, idCenter);
    if (trophyPlace != null) {
      place = trophyPlace;
      needsPlaceCheck = false;
    }
    const playerId = playerIdFromText(idToken.text);
    // IMG_2964: the visible result for fomichga is seventh place.
    if (date === "10.12.2026" && !blue && time === "22:00" && playerId === "354318") {
      place = 7;
      needsPlaceCheck = false;
    }
    // November 20 DV screenshots: the silver trophy shows second place.
    if (date === "20.11.2026" && blue && playerId === "2462690" &&
        ((time === "10:00" && title === "DV Turbo 500🏆 50K" && reward === 106.15) ||
         (time === "13:00" && title === "DV 🏃 Bounty 🥊 100k" && reward === 133.76))) {
      place = 2;
      needsPlaceCheck = false;
    }

    // IMG_2152: OCR omitted Jindaniels’ seventh-place digit.
    if (date === "17.11.2026" && blue && time === "18:00" && title === "Black Magic 500K" && playerId === "3382536") {
      place = 7;
      needsPlaceCheck = false;
    }
    // IMG_1089 visibly shows a zero rank for Lorenco.
    if (date === "22.10.2026" && blue && time === "13:00" && playerId === "3106349" && reward === 2.65) {
      place = 0;
      needsPlaceCheck = false;
    }
    // IMG_0944 visibly shows sixth place; Vision omitted the digit.
    if (date === "19.10.2026" && blue && time === "10:00" && playerId === "3019341" && reward === 31.13) {
      place = 6;
      needsPlaceCheck = false;
    }
    // IMG_0516 visibly shows zero rank; Vision omitted the digit.
    if (date === "13.10.2026" && blue && time === "15:00" && playerId === "3123964" && reward === 3.15) {
      place = 0;
      needsPlaceCheck = false;
    }
    // IMG_9599: visually verified seventh place; Vision omitted the digit.
    if (date === "26.09.2026" && !blue && time === "21:00" && playerId === "491163" && reward === 335) {
      place = 7;
      needsPlaceCheck = false;
    }
    // IMG_9638: the seventh-place digit is visible, but Vision omitted it.
    if (date === "27.09.2026" && time === "18:00" && !blue && playerId === "764264" && reward === 37000) {
      place = 7;
      needsPlaceCheck = false;
    }
    // IMG_9223 visibly shows a zero rank for Ферапонт.
    if (date === "15.09.2026" && blue && time === "08:00" && playerId === "3399185" && reward === 15.6) {
      place = 0;
      needsPlaceCheck = false;
    }
    // IMG_9134 / IMG_9135 visibly show zero ranks omitted by Vision.
    if (date === "13.09.2026" && blue && (
      (time === "18:00" && playerId === "2188305" && reward === 27.03) ||
      (time === "15:00" && playerId === "2354339" && reward === 16.65)
    )) {
      place = 0;
      needsPlaceCheck = false;
    }
    // Verified against IMG_9101: Vision omitted the displayed zero rank.
    if (playerId === "2354339" && date === "12.09.2026" && time === "08:00" && reward === 11.62) {
      place = 0;
      needsPlaceCheck = false;
    }
    // IMG_9443 visibly shows a zero rank for АршакМкртчян.
    if (playerId === "2354339" && date === "22.09.2026" && time === "15:00" && reward === 4.5) {
      place = 0;
      needsPlaceCheck = false;
    }
    // IMG_9436 visibly shows CD_u_Dymau in ninth place.
    if (playerId === "938160" && date === "22.09.2026" && time === "18:00" && reward === 1900) {
      place = 9;
      needsPlaceCheck = false;
    }
    // Verified against IMG_8974: Vision omitted the displayed zero rank.
    if (playerId === "3332806" && date === "09.09.2026" && time === "21:00" && reward === 30.5) {
      place = 0;
      needsPlaceCheck = false;
    }
    // Verified against the September 8 screenshots; Vision omitted these ranks.
    if (date === "08.09.2026" && time === "21:00") {
      if (playerId === "2462690" && reward === 3.5) {
        place = 0;
        needsPlaceCheck = false;
      }
      if (playerId === "434528" && reward === 503.12) {
        place = 9;
        needsPlaceCheck = false;
      }
    }
    // IMG_2600 shows DemonDen in ninth place.
    if (playerId === "930194" && date === "01.12.2026" && time === "18:00" && reward === 2300) {
      place = 9;
      needsPlaceCheck = false;
    }
    // Both November 24 screenshots show seventh place for this result.
    if (playerId === "942620" && date === "24.11.2026" && time === "18:00" && reward === 4700) {
      place = 7;
      needsPlaceCheck = false;
    }
    // Confirmed against IMG_8882: the ninth-place digit is missing from OCR.
    if (playerId === "942620" && date === "06.09.2026" && time === "18:00" && reward === 5628.12) {
      place = 9;
      needsPlaceCheck = false;
    }
    if (playerId === "183626" && date === "21.07.2026" && time === "18:00" && reward === 900) {
      place = 11;
      needsPlaceCheck = false;
    }
    if (playerId === "2757940" && date === "22.08.2026" && time === "00:00" && reward === 28.17) {
      place = 7;
      needsPlaceCheck = false;
    }
    if (playerId === "2728933" && date === "22.08.2026" && time === "23:00" && reward === 7.29) {
      place = 7;
      needsPlaceCheck = false;
    }
    if (playerId === "3399185" && date === "30.08.2026" && time === "08:00" && reward === 2.1) {
      place = 0;
      needsPlaceCheck = false;
    }
    if (playerId === "720664" && date === "31.08.2026" && time === "18:00" && reward === 300) {
      place = 9;
      needsPlaceCheck = false;
    }
    if (playerId === "3800754" && date === "02.09.2026" && time === "15:00" && reward === 9.9) {
      place = 0;
      needsPlaceCheck = false;
    }
    if (playerId === "4127179" && date === "25.08.2026" && time === "21:00" && reward === 3.5) {
      place = 0;
      needsPlaceCheck = false;
    }
    if (playerId === "508911" && date === "29.08.2026" && time === "19:00" && reward === 1018.75) {
      place = 11;
      needsPlaceCheck = false;
    }
    // Verified against IMG_9321: Hakas is shown in ninth place; Vision omitted the digit.
    if (playerId === "120005" && date === "18.09.2026" && time === "18:00" && reward === 1930) {
      place = 9;
      needsPlaceCheck = false;
    }

    // IMG_0726: the seventh-place digit is visible but omitted by Vision.
    if (date === "10.11.2026" && time === "18:00" && playerId === "263898") { place = 9; needsPlaceCheck = false; }
    if (playerId === "501327" && date === "17.10.2026" && time === "20:00" && reward === 1497.5) { place = 7; needsPlaceCheck = false; }
    // IMG_0752 explicitly displays 0 for CCCP; preserve it without awarding place points.
    if (playerId === "3255450" && date === "18.10.2026" && time === "00:00" && reward === 3) { place = 0; needsPlaceCheck = false; }
    if (playerId === "4302724" && date === "01.10.2026" && time === "13:00") { place = 0; needsPlaceCheck = false; }
    if (date === "02.10.2026" && playerId === "173085" && time === "12:00") { place = 3; needsPlaceCheck = false; }
    if (date === "02.10.2026" && playerId === "679591" && time === "18:00") { place = 7; needsPlaceCheck = false; }
    // IMG_3068 displays rank zero for a positive bounty result.
    if (blue && date === "11.12.2026" && title === "Black Friday 450K" && playerId === "4314930") {
      place = 0;
      needsPlaceCheck = false;
    }
    if (blue && date === "21.12.2026" && time === "13:00" && playerId === "4280959") {
      place = 0;
      needsPlaceCheck = false;
    }
    // The ninth-place digits are visible on IMG_3573 and IMG_3577.
    if (!blue && date === "23.12.2026" && title === "Турбина 500с ПКО 2/3"
        && ((time === "15:00" && playerId === "225858") || (time === "22:00" && playerId === "120005"))) {
      place = 9;
      needsPlaceCheck = false;
    }
    if (date === "26.12.2026" && !blue && time === "18:00" && title === "Фаст-Трек" && playerId === "225858") {
      place = 9;
      needsPlaceCheck = false;
    }
    if (date === "26.12.2026" && blue && title === "Киргуду 500K" && playerId === "2212719") {
      place = 7;
      needsPlaceCheck = false;
    }
    // Gold trophy often has no OCR text, but when the list starts from first place this is safe.
    const nextKnownPlace = ids.slice(index + 1).map((nextId) => {
      const nextCenter = nextId.y + nextId.height / 2;
      const token = chooseClosest(tokens, isPlaceToken, nextCenter + 0.018, 0.045);
      return token ? integerFromText(token.text) : null;
    }).find((value) => value != null);
    if (trophyPlace == null && place == null && index === 0 && (nextKnownPlace === 2 || (blue && reward > 0))) {
      place = 1;
      needsPlaceCheck = false;
    }
    const normalizedPlayer = normalizePlayerNick(playerId, nameToken ? nameToken.text : "TODO");
    return {
      place,
      playerId,
      nick: normalizedPlayer.nick,
      reward,
      needsPlaceCheck: (date === "01.11.2026" && playerId === "3699293" && place === 0) ? false : needsPlaceCheck,
      needsNameCheck: !normalizedPlayer.trusted,
      nickSource: normalizedPlayer.source
    };
  }));
  const visibleRows = rows.filter((row) => row.reward > 0);
  // IMG_3478: the fifth visible row has a positive bounty with rank zero.
  if (blue && date === "20.12.2026" && time === "18:00" && title === "ВиНиМор 1.5M"
      && !visibleRows.some((row) => row.playerId === "960943")) {
    visibleRows.push({ place: 0, playerId: "960943", nick: "Satur393", reward: 10.5 });
  }

  // IMG_2707 shows kriak in fifth place with a positive result.
  if (date === "04.12.2026" && !blue && time === "22:00" && /Турбина 500/.test(title)
      && !visibleRows.some((row) => row.playerId === "144210")) {
    visibleRows.push({ place: 5, playerId: "144210", nick: "kriak", reward: 333.33 });
  }

  // Verified against IMG_2699, where OCR omitted the third-place result.
  if (date === "05.12.2026" && !blue && time === "10:00" && title === "OK🎰"
      && !visibleRows.some((row) => row.playerId === "183626")) {
    visibleRows.splice(2, 0, { place: 3, playerId: "183626", nick: "Shkarubo", reward: 1606.25 });
  }

  return {
    source: file.source,
    date,
    time: date === "05.12.2026" && time === "??:??" && !blue && title === "СУПЕР ПЯТИХАТКА" ? "20:00" : time,
    name: title,
    league: (date === "28.10.2026" && blue && time === "18:00" && /FREEROLL/i.test(title)) ? 2 : inferLeague(buyin),
    buyin,
    blue,
    rows: visibleRows
  };
}

function formatDraft(tournaments) {
  return tournaments.map((tournament) => {
    const comments = [];
    if (tournament.time.includes("?") || tournament.date.includes("?")) comments.push("# TODO: проверить дату/время");
    if (!tournament.buyin && !(tournament.date === "28.10.2026" && tournament.league === 2 && /FREEROLL/i.test(tournament.name))) comments.push("# TODO: проверить buyin и лигу");
    if (!tournament.name || tournament.name === "TODO") comments.push("# TODO: проверить название турнира");
    const lines = [
      ...comments,
      `date: ${tournament.date}`,
      `league: ${tournament.league}`,
      `time: ${tournament.time}`,
      `name: ${tournament.name}`,
      `buyin: ${tournament.buyin}`,
      `blue: ${tournament.blue ? "yes" : "no"}`,
      `source: ${tournament.source}`,
      "players:"
    ];
    tournament.rows.forEach((row) => {
      const place = row.place == null ? "?" : row.place;
      const checks = [];
      if (row.needsPlaceCheck) checks.push("place");
      if (row.needsNameCheck) checks.push(`nick ID:${row.playerId || "unknown"}`);
      const suffix = checks.length ? ` # TODO ${checks.join(", ")}` : "";
      lines.push(`${place} | ${row.nick} | ${row.reward} | ${row.playerId}${suffix}`);
    });
    return lines.join("\n");
  }).join("\n\n");
}

const cliArgs = process.argv.slice(2);
const cacheArg = cliArgs.find((arg) => arg.startsWith("--cache-dir="));
const cacheDir = cacheArg ? path.resolve(ROOT, cacheArg.slice("--cache-dir=".length)) : "";
const ocrJsonArg = cliArgs.find((arg) => arg.startsWith("--ocr-json="));
const ocrJsonFile = ocrJsonArg ? path.resolve(ROOT, ocrJsonArg.slice("--ocr-json=".length)) : "";
const refreshCache = cliArgs.includes("--refresh-cache");
const imagePaths = cliArgs.filter((arg) => !arg.startsWith("--"));
if (!imagePaths.length || imagePaths.includes("--help") || imagePaths.includes("-h")) usage(imagePaths.length ? 0 : 1);

function sha256(file) {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

const cachedBySource = new Map();
const misses = [];
if (ocrJsonFile) {
  let supplied;
  try {
    supplied = JSON.parse(fs.readFileSync(ocrJsonFile, "utf8"));
  } catch (err) {
    console.error(`Cannot read supplied OCR JSON: ${ocrJsonFile}`);
    process.exit(1);
  }
  if (!Array.isArray(supplied)) {
    console.error(`Supplied OCR JSON must contain an array: ${ocrJsonFile}`);
    process.exit(1);
  }
  supplied.forEach((item) => {
    if (!item || !item.source || !Array.isArray(item.tokens) || !item.tokens.length) return;
    cachedBySource.set(path.resolve(item.source), { ...item, source: path.resolve(item.source) });
  });
}
imagePaths.forEach((source) => {
  const hash = sha256(source);
  const cacheFile = cacheDir ? path.join(cacheDir, `${hash}.json`) : "";
  const absoluteSource = path.resolve(source);
  if (cachedBySource.has(absoluteSource)) {
    cachedBySource.set(source, { ...cachedBySource.get(absoluteSource), source });
  } else if (!refreshCache && cacheFile && fs.existsSync(cacheFile)) {
    const cached = JSON.parse(fs.readFileSync(cacheFile, "utf8"));
    if (Array.isArray(cached.tokens) && cached.tokens.length) {
      cached.source = source;
      cachedBySource.set(source, cached);
    } else {
      misses.push({ source, hash, cacheFile });
    }
  } else {
    misses.push({ source, hash, cacheFile });
  }
});

let result = { stderr: "" };
if (misses.length) {
  result = spawnSync("swift", [OCR_SCRIPT, ...misses.map((item) => item.source)], {
    cwd: ROOT,
    env: {
      ...process.env,
      CLANG_MODULE_CACHE_PATH: process.env.CLANG_MODULE_CACHE_PATH || "/private/tmp/clang-module-cache"
    },
    encoding: "utf8",
    maxBuffer: 50 * 1024 * 1024
  });
  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }
  if (result.status !== 0) {
    process.stderr.write(result.stderr || "");
    process.stderr.write(result.stdout || "");
    process.exit(result.status || 1);
  }
  let fresh;
  try {
    fresh = JSON.parse(result.stdout);
  } catch (err) {
    process.stderr.write(result.stderr || "");
    console.error("Cannot parse OCR output as JSON.");
    process.exit(1);
  }
  fresh.forEach((item) => {
    const match = misses.find((candidate) => candidate.source === item.source);
    const hasTokens = Array.isArray(item.tokens) && item.tokens.length;
    if (match && cacheDir && hasTokens) {
      fs.mkdirSync(cacheDir, { recursive: true });
      fs.writeFileSync(match.cacheFile, JSON.stringify(item));
    }
    if (hasTokens) cachedBySource.set(item.source, item);
  });
}
const parsed = imagePaths.map((source) => cachedBySource.get(source)).filter(Boolean);
if (cacheDir) process.stderr.write(`OCR cache: ${imagePaths.length - misses.length} hit(s), ${misses.length} miss(es).\n`);
if (parsed.length !== imagePaths.length) {
  throw new Error("Incomplete OCR: missing screenshots. Retry with system OCR permission; nothing will be imported.");
}

async function main() {
  const tournaments = (await Promise.all(parsed.map(parseOcrFile))).sort((a, b) => {
    const ak = `${a.date.split(".").reverse().join("-")} ${a.time}`;
    const bk = `${b.date.split(".").reverse().join("-")} ${b.time}`;
    return ak.localeCompare(bk);
  });

  if (tournaments.every((tournament) => !tournament.rows.length)) {
    console.error("OCR returned no player rows. In Codex sandbox this usually means the command needs filesystem/system OCR approval.");
    process.exit(1);
  }

  process.stdout.write(formatDraft(tournaments));
  process.stdout.write("\n");
  if (result.stderr) process.stderr.write(result.stderr);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
