"use strict";
const path = require("node:path");
const trophies = require("../app-hall-trophies");
const awardImages = ["Турнир Понедельника", "Турнир Вторника", "Счастливый Косарь", "Турнир Четверга",
  "Пятница Прогрессив", "Big Boss", "Нокаут Прогрессив"].map(trophies.thumbnailForTournament)
  .concat("assets/play-card/month-champion-ring.webp");
const scripts = ["app-rating-core.js", "app-tournament-history-data.js", "app-bicycle-catalog.js", "app-scooter-catalog.js", "app-garage-catalog.js", "app-garage-3d.js"];

function cardStats(level, wins, months) {
  const stats = [];
  if (level) stats.push(["spade", level + " ур."]);
  const [milestone] = trophies.playerTitles(wins, 0, 0);
  if (milestone) stats.push(["cup", milestone]);
  if (months > 0) stats.push(["crown", "Игрок месяца ×" + months]);
  return stats;
}

// Runs inside an isolated page with the same catalogs and renderer as the profile.
async function drawGarage({ garage, selectedTransport, nick, level, winner, ringCount, stats, awardImages }) {
  const G = window.PokerGarage;
  function isClassicKart(vehicle) {
    return vehicle.transport === "kart" && Object.keys(G.defaults).every(field =>
      field === "target" || G.characterFields.includes(field) ||
      JSON.stringify(vehicle[field]) === JSON.stringify(G.defaults[field]));
  }
  const look = { ...G.defaults, ...garage.loadout };
  async function image(src) {
    const img = new Image();
    img.src = src;
    await img.decode().catch(() => { throw Error("Cannot decode " + src); });
    return img;
  }
  const vehicle = {
    ...(G.adminTransport(selectedTransport) ? { ...G.defaults, ...garage.importedCar, roadLevel: look.roadLevel } : look),
    transport: selectedTransport || "kart", bicycle: garage.bicycle?.loadout, scooter: garage.scooter?.loadout
  };
  const body = G.portraitBodyImage?.(look);
  const [background] = await Promise.all([
    image("assets/player-hall/level-bay-graphite.webp"),
    G.loadWardrobe(look),
    look.helmet !== "none" && G.loadHelmet(true, look.visor, true, look.helmet).decode()
  ]);
  const player = G.renderCharacter(body?.naturalWidth ? body : await image(G.characterBasePath), look, 2);
  const canvas = document.createElement("canvas");
  const scaleFactor = 2;
  canvas.width = 960 * scaleFactor;
  canvas.height = (winner ? 674 : 560) * scaleFactor;
  const ctx = canvas.getContext("2d");
  ctx.scale(scaleFactor, scaleFactor);
  ctx.imageSmoothingQuality = "high";
  ctx.filter = "sepia(.35) brightness(1.2) saturate(1.45)";
  ctx.drawImage(background, 0, 0, 560 * background.width / background.height, 560);
  ctx.filter = "none";

  function place(art, center, bottom, maxWidth, maxHeight, model) {
    const { width, height } = art;
    const pixels = art.getContext("2d").getImageData(0, 0, width, height).data;
    let left = width, top = height, right = 0, base = 0;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (pixels[(y * width + x) * 4 + 3] < 32) continue;
        left = Math.min(left, x); right = Math.max(right, x);
        top = Math.min(top, y); base = y;
      }
    }
    if (base <= top) throw Error("Empty garage layer");
    const w = right - left + 1, h = base - top + 1;
    const scale = Math.min(maxWidth / w, maxHeight / h);
    ctx.save();
    ctx.translate(center, bottom - 6);
    ctx.scale(w * scale * .61, 30);
    const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    shadow.addColorStop(0, "#000"); shadow.addColorStop(1, "transparent");
    ctx.fillStyle = shadow;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
    const dw = w * scale, dh = h * scale, x = center - dw / 2, y = bottom - dh;
    // The profile applies these layers after WebGL in styles-profile-layout.css.
    function ellipse(cx, cy, rx, ry, stops) {
      ctx.save();
      ctx.translate(x + dw * cx, y + dh * cy);
      ctx.scale(dw * rx, dh * ry);
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      for (const [at, color] of stops) gradient.addColorStop(at, color);
      ctx.fillStyle = gradient;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
    }
    const lamps = {
      "bmw-e60": [.745, .572, .934, .47],
      "mustang-gt500": [.68, .57],
      kart: [.77, .65, .91, .65]
    }[model];
    if (lamps) {
      ellipse(.51, .947, .51, .099, [[.3,"#000e"],[.65,"#0009"],[1,"transparent"]]);
      ellipse(.54, 1, .13, .051, [[.2,"#000"],[.57,"#000b"],[1,"transparent"]]);
    }
    ctx.save();
    if (model === "fast-track") ctx.filter = "drop-shadow(0px 6px 5px #000)";
    else if (model) ctx.filter = "brightness(1.13) contrast(1.12) saturate(.9) drop-shadow(0px 6px 5px #000)";
    ctx.drawImage(art, left, top, w, h, x, y, dw, dh);
    ctx.restore();
    if (lamps) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ellipse(lamps[0], lamps[1], .06, .06, [[0,"#fffee6"],[.4,"#ffc2607a"],[1,"transparent"]]);
      if (lamps[2]) ellipse(lamps[2], lamps[3], .016, .03, [[0,"#fff6d8"],[1,"transparent"]]);
      ctx.restore();
    }
  }
  // Match the personal evening-cups row, including the curated cupResults.
  const key = value => window.normalizeWinterNick(value).normalize("NFKC").toLowerCase();
  const playerKey = key(nick);
  const counts = [1, 2, 3, 4, 5, 6, 0].map(day => {
    const history = window.HOME_TOURNAMENT_HISTORY_BY_WEEKDAY[day];
    return (history.cupResults || history.results).reduce((sum, [, podium]) =>
      sum + podium.filter(([place, name]) => place === 1 && playerKey && key(name) === playerKey).length, 0);
  });
  counts.push(ringCount);
  const awards = await Promise.all(awardImages.map(image));
  // Serverless Chromium fonts can lack both the spade and ruble glyphs.
  function spade(x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(10, -18);
    ctx.bezierCurveTo(8,-14,-2,-9,1,-4);
    ctx.bezierCurveTo(3,-1,7,-2,9,-5);
    ctx.lineTo(6,0); ctx.lineTo(14,0); ctx.lineTo(11,-5);
    ctx.bezierCurveTo(13,-2,17,-1,19,-4);
    ctx.bezierCurveTo(22,-9,12,-14,10,-18);
    ctx.fill();
    ctx.restore();
  }
  function drawAwards() {
    ctx.save();
    // Grow upward to leave the vehicle and player untouched.
    if (stats.length) ctx.translate(0, -24);
    ctx.beginPath();
    ctx.roundRect(352, 73, 590, 120, 21);
    ctx.fillStyle = "rgba(10,18,16,.88)";
    ctx.fill();
    ctx.strokeStyle = "#d3ad60da";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = "#c59d58bd";
    ctx.fillRect(863, 84, 2, 98);
    const labels = ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС", "МЕС"];
    awards.forEach((art, i) => {
      const x = 395 + i * 72, count = counts[i];
      const scale = Math.min((i === 7 ? 61 : 69) / art.width, 72 / art.height);
      const w = art.width * scale, h = art.height * scale;
      ctx.save();
      if (count) {
        ctx.shadowColor = "#eac36999";
        ctx.shadowBlur = 8;
      } else {
        ctx.filter = "grayscale(1)";
        ctx.globalAlpha = .45;
      }
      ctx.drawImage(art, x - w / 2, 123 - h / 2, w, h);
      ctx.restore();
      ctx.font = "bold 20px sans-serif";
      ctx.fillStyle = count ? "#ffdd91" : "#c2c8b5";
      ctx.fillText(labels[i], x, 181);
      if (count > 1) {
        const label = "×" + count;
        const width = ctx.measureText(label).width + 10;
        ctx.beginPath();
        ctx.roundRect(x + 35 - width, 132, width, 25, 12);
        ctx.fillStyle = "#ffda79";
        ctx.fill();
        ctx.strokeStyle = "#a58143";
        ctx.stroke();
        ctx.fillStyle = "#271901";
        ctx.fillText(label, x + 35 - width / 2, 152);
      }
    });
    if (stats.length) {
      ctx.font = "bold 23px sans-serif";
      const offsets = { spade: 26, cup: 32, crown: 45 };
      const widths = stats.map(([icon, text]) => offsets[icon] + ctx.measureText(text).width);
      const gaps = stats.map(([icon], i) => !i ? 0 : icon === "crown" ? 32 : 16);
      const width = widths.reduce((total, w, i) => total + w + gaps[i], 0);
      const scale = Math.min(1, 568 / width);
      ctx.translate(647 - width * scale / 2, 225);
      ctx.scale(scale, scale);
      ctx.shadowColor = "#000";
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 3;
      const gold = ctx.createLinearGradient(0,-20,0,3);
      gold.addColorStop(0,"#fff3b4");
      gold.addColorStop(.55,"#ffd36a");
      gold.addColorStop(1,"#e39b34");
      ctx.fillStyle = gold;
      ctx.textAlign = "left";
      stats.forEach(([icon, text], i) => {
        if (i && icon === "crown") ctx.fillText("·", 11, 0);
        ctx.translate(gaps[i], 0);
        if (icon === "spade") spade(0, 0);
        if (icon === "cup") {
          ctx.save();
          ctx.strokeStyle = gold;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(6,-18); ctx.lineTo(1,-18); ctx.quadraticCurveTo(1,-10,9,-9);
          ctx.moveTo(18,-18); ctx.lineTo(23,-18); ctx.quadraticCurveTo(23,-10,15,-9);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(4,-22); ctx.lineTo(20,-22);
          ctx.bezierCurveTo(20,-1,4,-1,4,-22);
          ctx.fill();
          ctx.fillRect(10,-8,4,7);
          ctx.fillRect(5,-2,14,3);
          ctx.restore();
        }
        if (icon === "crown") {
          ctx.beginPath();
          ctx.moveTo(6, -2);
          ctx.lineTo(1,-19); ctx.lineTo(12,-11); ctx.lineTo(19,-23);
          ctx.lineTo(26,-11); ctx.lineTo(37,-19); ctx.lineTo(32,-2);
          ctx.closePath();
          ctx.fill();
          ctx.fillRect(6,0,26,3);
          ctx.save();
          ctx.fillStyle = "#872f11";
          ctx.beginPath(); ctx.arc(19,-7,3,0,Math.PI*2); ctx.fill();
          ctx.restore();
        }
        ctx.fillText(text, offsets[icon], 0);
        ctx.translate(widths[i], 0);
      });
    }
    ctx.restore();
  }
  function jpeg() {
    if (winner) {
      ctx.save();
      const panel = ctx.createLinearGradient(0, 560, 960, 674);
      panel.addColorStop(0, "#143b2d");
      panel.addColorStop(.65, "#071915");
      panel.addColorStop(1, "#292013");
      ctx.fillStyle = panel;
      ctx.fillRect(0, 560, 960, 114);
      ctx.fillStyle = "#efc376";
      ctx.fillRect(0, 560, 960, 3);
      ctx.textAlign = "left";
      ctx.font = "bold 24px sans-serif";
      spade(34, 603);
      ctx.fillText("ПОБЕДИТЕЛЬ ЛОНГЕРА", 64, 603);
      ctx.fillStyle = "#fff6dc";
      ctx.font = "bold 43px sans-serif";
      ctx.fillText(winner.name, 32, 652, 468);
      const gold = ctx.createLinearGradient(0, 590, 0, 646);
      gold.addColorStop(0, "#fff5c3");
      gold.addColorStop(1, "#efb74f");
      ctx.fillStyle = gold;
      ctx.textAlign = "right";
      ctx.font = "bold 70px sans-serif";
      ctx.fillText(winner.amount.toLocaleString("ru-RU"), 868, 642, 342);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(893,642); ctx.lineTo(893,596); ctx.lineTo(908,596);
      ctx.bezierCurveTo(927,596,927,619,908,619);
      ctx.lineTo(881,619); ctx.stroke();
      ctx.fillRect(881,627,32,6);
      ctx.restore();
    }
    return canvas.toDataURL("image/jpeg", .97).split(",")[1];
  }
  function compose(car) {
    ctx.filter = "sepia(.35) brightness(1.2) saturate(1.45)";
    ctx.drawImage(background, 0, 0, 560 * background.width / background.height, 560);
    // Keep the doorway light clear of the award captions.
    const bgScale = background.height / 560;
    ctx.drawImage(background, 672 * bgScale, 210 * bgScale, 90 * bgScale, 38 * bgScale, 672, 163, 90, 43);
    ctx.filter = "none";
    const compact = ["bicycle", "scooter", "hoverboard"].includes(vehicle.transport);
    if (fastTrack) place(car, 594, 511, 678, 288, "fast-track");
    else place(car, compact ? 592 : 538, 528, compact ? 665 : 820, compact ? 306 : 350, vehicle.transport);
    place(player, 206, 538, 320, 487);
    drawAwards();
    return jpeg();
  }
  // Send a complete reserve image to Node before starting WebGL. A browser
  // crash destroys the whole page, so it is too late to draw a fallback then.
  const kit = vehicle.villaKit;
  const levelVehicle = vehicle.transport === "kart" && G.levelVehicles.some(v => v.id === kit?.vehicle);
  const prize = levelVehicle || (vehicle.transport === "kart" && Number.isInteger(kit?.vehicle) && kit.vehicle >= 0 && kit.vehicle <= 11);
  const weekly = prize && kit.vehicle < 7;
  const fastTrack = weekly && kit.vehicle === 5;
  const classic = isClassicKart(vehicle);
  const folder = "assets/player-hall/wardrobe/vehicles/";
  const model = ["bicycle", "scooter", "hoverboard", "bmw-e60", "mustang-gt500"].includes(vehicle.transport)
    ? vehicle.transport : "kart-classic-v1";
  async function reserveLayer() {
    if (prize && !fastTrack) return G.prizeCar(kit.vehicle, vehicle.roadLevel,
      kit.edition === kit.vehicle || kit.royalCoupe === kit.vehicle, kit.paint === kit.vehicle);
    if (!prize && vehicle.transport === "kart" && !classic) {
      const art = await image("assets/player-hall/garage-kart-two-aces-v2.webp");
      return G.renderArt(art, vehicle, "vehicle");
    }
    const style = kit?.paint === 5 ? 10 : kit?.edition === 5 ? 12 : 0;
    const art = await image(fastTrack ? "villa-collections/fast-track-hd-" + style + ".webp" : folder + model + ".webp");
    const layer = document.createElement("canvas");
    layer.width = art.naturalWidth;
    layer.height = art.naturalHeight;
    layer.getContext("2d").drawImage(art, 0, 0);
    return layer;
  }
  const reserve = compose(await reserveLayer());
  // Level rewards use the profile illustration until matching 3D models are available.
  if (classic || weekly || levelVehicle) return { scene: reserve };
  window.finishGarage = async () => {
    await window.pokerPrepareGarageVehicle(vehicle);
    const host = document.querySelector("#host");
    const profileHD = !!G.adminTransport(vehicle.transport);
    const previewScale = profileHD && vehicle.transport === "bmw-e60" ? 1.35 : 1;
    const width = vehicle.transport === "kart" ? 1800 : previewScale > 1 ? 1080 : 1350;
    host.style.width = width + "px";
    host.style.height = width * 2 / 3 + "px";
    const viewer = window.pokerCreateGarage3D(host, vehicle, {
      yaw: .81, pitch: .055, manual: true, profileHD, previewScale, snapshotOnly: true, notification: true, parking: false, night: false, neon: .06, roster: true
    });
    let car;
    try { car = viewer.snapshot(); } finally { viewer.dispose(); }
    return compose(car);
  };
  return reserve;
}

// Reuse only full scenes in the warm worker. A changed outfit, paint or car
// selects a new key, and a timed-out render is retried on the next registration.
const scenes = new Map();
async function renderGarage({ garage, selectedTransport, nick = "", level = 0, winner = null, awardMonths = [], ringCount = awardMonths.length, tournamentWins = 0 }, vehicleTimeoutMs = 30000) {
  const stats = cardStats(level, tournamentWins, ringCount);
  const key = JSON.stringify([selectedTransport, garage, nick, level, winner, ringCount, stats]);
  if (scenes.has(key)) return scenes.get(key);
  const { chromium } = require("playwright-core");
  const server = process.platform === "linux" && process.env.VERCEL
    ? (await import("@sparticuz/chromium")).default : null;
  const browser = await chromium.launch({
    ...(server && { args: server.args, executablePath: await server.executablePath() }),
    timeout: 10000
  });
  let timer;
  try {
    timer = setTimeout(() => browser.close().catch(() => {}), 34000);
    const page = await browser.newPage({ viewport: { width: 720, height: 460 }, hasTouch: true });
    const origin = "http://garage.test";
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) return route.abort();
      const file = url.pathname.slice(1);
      if (!file) return route.fulfill({ contentType: "text/html", body: '<meta charset="utf-8"><div id="host" style="width:840px;height:560px"></div>' });
      if (!/^villa-collections\/[\w-]+\.webp$/.test(file) && file !== "assets/player-hall/atelier/catalog.json" && !scripts.includes(file) && file !== awardImages.at(-1) && !/^assets\/(?:player-hall|garage\/models)\/[\w/-]+\.(?:webp|glb)$/.test(file)) return route.abort();
      return route.fulfill({ path: path.join(process.cwd(), file) }).catch(() => route.abort());
    });
    await page.goto(origin);
    for (const script of scripts.slice(0, -1)) await page.addScriptTag({ url: origin + "/" + script });
    const reserve = await page.evaluate(drawGarage, { garage, selectedTransport, nick, level, winner, ringCount, stats, awardImages });
    let vehicleTimer;
    try {
      const scene = reserve.scene || await Promise.race([
        page.addScriptTag({ url: origin + "/" + scripts.at(-1) }).then(() => page.evaluate(() => window.finishGarage())),
        new Promise((_, reject) => {
          vehicleTimer = setTimeout(() => reject(new Error("vehicle timeout")), vehicleTimeoutMs);
        })
      ]);
      if (scenes.size >= 24) scenes.delete(scenes.keys().next().value);
      scenes.set(key, scene);
      return scene;
    } catch (error) {
      console.warn("[tournament-bet] using reserve vehicle", selectedTransport, error.message);
      return reserve;
    } finally {
      clearTimeout(vehicleTimer);
    }
  } finally {
    clearTimeout(timer);
    await browser.close().catch(() => {});
  }
}

async function participantPhoto(accountId, winner) {
  const profile = await require("./player-hall").showcase(accountId, false, { includeAwards: true });
  return renderGarage({ ...profile, winner });
}
module.exports = { participantPhoto, renderGarage, cardStats };
