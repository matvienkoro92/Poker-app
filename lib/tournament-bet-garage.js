"use strict";
const path = require("node:path");
const scripts = ["app-bicycle-catalog.js", "app-scooter-catalog.js", "app-garage-catalog.js", "app-garage-3d.js"];

// Runs inside an isolated page with the same catalogs and renderer as the profile.
async function drawGarage({ garage, selectedTransport }) {
  const G = window.PokerGarage;
  const look = { ...G.defaults, ...garage.loadout };
  async function image(src) {
    const img = new Image();
    img.src = src;
    await img.decode();
    return img;
  }
  const vehicle = {
    ...(G.adminTransport(selectedTransport) ? { ...G.defaults, ...garage.importedCar } : look),
    transport: selectedTransport || "kart", bicycle: garage.bicycle?.loadout, scooter: garage.scooter?.loadout
  };
  const body = G.portraitBodyImage?.(look);
  const [background] = await Promise.all([
    image("assets/player-hall/level-bay-graphite.webp"),
    G.loadWardrobe(look),
    look.helmet !== "none" && G.loadHelmet(true, look.visor, true, look.helmet).decode(),
    window.pokerPrepareGarageVehicle(vehicle)
  ]);
  const player = G.renderCharacter(body?.naturalWidth ? body : await image(G.characterBasePath), look);
  const viewer = window.pokerCreateGarage3D(document.querySelector("#host"), vehicle, {
    yaw: .81, pitch: .055, manual: true, snapshotOnly: true, parking: false, night: false, neon: .06, roster: true
  });
  const car = viewer.snapshot();
  viewer.dispose();
  const canvas = document.createElement("canvas");
  canvas.width = 960;
  canvas.height = 560;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.filter = "sepia(.35) brightness(1.2) saturate(1.45)";
  ctx.drawImage(background, 0, 0, 560 * background.width / background.height, 560);
  ctx.filter = "none";

  function place(art, center, bottom, maxWidth, maxHeight) {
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
    ctx.drawImage(art, left, top, w, h, center - w * scale / 2, bottom - h * scale, w * scale, h * scale);
  }
  place(car, 512, 491, 844, 350);
  place(player, 246, 538, 320, 487);
  return canvas.toDataURL("image/jpeg", .91).split(",")[1];
}

async function renderGarage({ garage, selectedTransport }) {
  const { chromium } = require("playwright-core");
  const server = process.platform === "linux" && process.env.VERCEL
    ? (await import("@sparticuz/chromium")).default : null;
  const browser = await chromium.launch({
    ...(server && { args: server.args, executablePath: await server.executablePath() }),
    timeout: 10000
  });
  let timer;
  try {
    timer = setTimeout(() => browser.close().catch(() => {}), 22000);
    const page = await browser.newPage({ viewport: { width: 720, height: 460 }, hasTouch: true });
    const origin = "http://garage.test";
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) return route.abort();
      const file = url.pathname.slice(1);
      if (!file) return route.fulfill({ contentType: "text/html", body: '<div id="host" style="width:840px;height:560px"></div>' });
      if (!scripts.includes(file) && !/^assets\/(?:player-hall|garage\/models)\/[\w/-]+\.(?:webp|glb)$/.test(file)) return route.abort();
      return route.fulfill({ path: path.join(process.cwd(), file) }).catch(() => route.abort());
    });
    await page.goto(origin);
    for (const script of scripts) await page.addScriptTag({ url: origin + "/" + script });
    return await page.evaluate(drawGarage, { garage, selectedTransport });
  } finally {
    clearTimeout(timer);
    await browser.close();
  }
}

async function participantPhoto(accountId) {
  return renderGarage(await require("./player-hall").showcase(accountId, false));
}
module.exports = { participantPhoto, renderGarage };
