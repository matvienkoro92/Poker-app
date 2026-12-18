const fs = require("fs");
const js = require("esbuild").buildSync({
  entryPoints: ["app.js"],
  bundle: true,
  minify: true,
  write: false,
  legalComments: "inline",
}).outputFiles[0].text;
fs.writeFileSync(
  "Two-Aces-v28-Monkey-World.html",
  fs
    .readFileSync("page.html", "utf8")
    .replace("ASSET_CREDITS",()=>fs.readFileSync("credits.txt","utf8"))
    .replace("DATA", fs.readFileSync("kart.gz").toString("base64"))
    .replace("EXTRA_FILES",()=>JSON.stringify(Object.fromEntries(fs.readFileSync("assets.txt","utf8").trim().split(/\s+/).map(n=>[n,(n.endsWith(".glb")?require('zlib').gzipSync(fs.readFileSync(n)):fs.readFileSync(n)).toString("base64")]))))
    .replace(
      "JS_CODE",
      () =>
        "/*" +
        fs.readFileSync("node_modules/three/LICENSE", "utf8") +
        "*/" +
        js.replace(/<\/script/gi, "<\\/script"),
    ),
);
