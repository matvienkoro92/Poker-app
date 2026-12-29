#!/usr/bin/env node
"use strict";
const fs = require("fs");
const path = require("path");
const { transform, build } = require("esbuild");
const vm = require("node:vm");
const { mobileEntryPreloads, prioritizeEntryStyles, inlineBootScripts } = require("./mobile-entry-preloads");
const { bundleChat } = require("./bundle-chat");
const { bundleStartup, bundleHome } = require("./bundle-startup");
const output = path.join(__dirname, "..", "public");
async function main() {
  // Classic entry scripts share globals. Without a module format esbuild
  // shortens local bindings only. Include the heavy navigation scripts.
  const entryHtml = fs.readFileSync(path.join(output, "index.html"), "utf8");
  const entryScripts = new Set(Array.from(entryHtml.matchAll(/<script defer src="\.\/(app[\w-]*\.js)(?:\?[^"]*)?"/g), m => m[1]));
  const navigationScripts = new Set(["app-garage-catalog.js", "app-garage-workshop.js", "app-garage-showcase.js",
    "app-player-hall.js", "app-player-lounge.js", "app-profile-avatar.js", "app-profile.js", "app-hall-fame.js"]);
  let before = 0, after = 0;
  for (const name of fs.readdirSync(output)) {
    if (!/^(?:app.*\.js|styles.*\.css)$/.test(name)) continue;
    const file = path.join(output, name);
    let source = fs.readFileSync(file, "utf8");
    if (name === "app-garage-workshop.js") {
      // Strip indentation without merging shader lines or preprocessor directives.
      source = source.replace(/shader\(gl\.\w+_SHADER,`[^`]+`/g, block => block.replace(/^ +/gm, ""));
      const css = fs.readFileSync(path.join(output, "styles-salon.css"), "utf8");
      const sheet = await transform(css, {loader: "css", minifyWhitespace: true});
      if (!source.includes("'__SALON_CSS__'") || !sheet.code.includes("--poker-salon-ready")) {
        throw new Error("Missing Salon recovery stylesheet or placeholder");
      }
      source = source.replace("'__SALON_CSS__'", () => JSON.stringify(sheet.code));
      fs.writeFileSync(file, source);
    }
    // esbuild can duplicate block functions inside legacy `with` scopes.
    // Keep those scripts intact and validate the actual executable output.
    if (name.endsWith(".js") && /\bwith\s*\(/.test(source)) {
      new vm.Script(source, { filename: name });
      before += Buffer.byteLength(source);
      after += Buffer.byteLength(source);
      continue;
    }
    const result = await transform(source, {
      loader: name.endsWith(".css") ? "css" : "js",
      charset: ["app-garage-catalog.js", "app-garage-workshop.js", "app-garage-showcase.js", "app-player-hall.js", "app-profile-avatar.js", "app-profile.js", "app-hall-fame.js", "app-profile-friends.js"].includes(name) ? "utf8" : "ascii",
      minifyWhitespace: true,
      minifyIdentifiers: entryScripts.has(name) || navigationScripts.has(name) || name === "app-home-friend-news.js",
      minifySyntax: name.endsWith(".css") || ["app-garage-catalog.js", "app-garage-workshop.js", "app-garage-showcase.js", "app-player-hall.js", "styles-player-hall.css", "styles-garage-showcase.css"].includes(name),
      legalComments: "inline", sourcefile: name,
    });
    if (result.warnings.length) throw new Error(name + ": " + result.warnings.map(w => w.text).join("; "));
    if (name.endsWith(".js")) {
      const checked = /^\s*(?:export\s|import\s+[\w*{])/m.test(source) ? (await transform(result.code, {loader:"js",format:"cjs"})).code : result.code;
      new vm.Script(checked, { filename: name });
    }
    const inputBytes = Buffer.byteLength(source);
    const outputBytes = Buffer.byteLength(result.code);
    before += inputBytes;
    // Keep a smaller original, and never rename globals or reorder CSS layers.
    if (outputBytes < inputBytes) fs.writeFileSync(file, result.code);
    after += Math.min(inputBytes, outputBytes);
  }
  // Preserve import order and relative asset URLs. The play sheet stays lazy,
  // but no longer needs another round trip to discover its four imports.
  for (const name of ["styles.css", "styles-download.css", "styles-tournament.css"]) {
    const sheet = await build({
      entryPoints: [path.join(output, name)],
      outfile: path.join(output, name),
      bundle: true,
      write: false,
      allowOverwrite: true,
      minifyWhitespace: true,
      minifyIdentifiers: false,
      minifySyntax: name.endsWith(".css"),
      legalComments: "inline",
      plugins: [{
        name: "keep-css-asset-urls",
        setup(builder) {
          builder.onResolve({ filter: /.*/ }, (args) =>
            args.kind === "url-token" ? { path: args.path, external: true } : undefined);
        },
      }],
    });
    if (sheet.warnings.length) throw new Error(sheet.warnings.map(w => w.text).join("; "));
    fs.writeFileSync(path.join(output, name), sheet.outputFiles[0].contents);
  }
  // Keep optional tabs and modal styles at their original cascade positions.
  // Merge only adjacent profile sheets with identical loading conditions.
  const indexPath = path.join(output, "index.html");
  const profileLink = /(?:[ \t]*<link type="application\/poker-lazy-style" data-poker-lazy-domain="profile" data-poker-lazy-position="source" href="\.\/styles-profile-[\w-]+\.css(?:\?[^"]*)?" \/>[ \t]*\r?\n){2,}/g;
  const bundledProfileHtml = fs.readFileSync(indexPath, "utf8").replace(profileLink, group => {
    const files = Array.from(group.matchAll(/href="\.\/([^"]+)"/g), match => match[1].split("?")[0]);
    const name = files[0].replace(".css", "-bundle.css");
    fs.writeFileSync(path.join(output, name), files.map(file => fs.readFileSync(path.join(output, file), "utf8")).join("\n"));
    return group.slice(0, group.indexOf("\n") + 1).replace(files[0], name);
  });
  fs.writeFileSync(indexPath, bundledProfileHtml);
  // Discover remaining eager styles without fetching styles for unopened views.
  const imports = new Set();
  function collectCss(name) {
    const source = fs.readFileSync(path.join(output, name), "utf8");
    for (const match of source.matchAll(/@import\s*(?:url\(\s*)?["'](\.\/[^"']+)["']/g)) {
      if (imports.has(match[1])) continue;
      imports.add(match[1]);
      collectCss(match[1].slice(2).split("?")[0]);
    }
  }
  collectCss("styles.css");
  const htmlPath = path.join(output, "index.html");
  collectCss("styles-tournament.css");
  console.log("Chat bundles:", JSON.stringify(bundleChat(output)));
  const auth = bundleStartup(output);
  console.log("Startup bundle:", JSON.stringify(auth));
  const startupBundles = [auth, ...bundleHome(output)];
  // Compress executable inline blocks, preserving HTML text and whitespace.
  let compactHtml = fs.readFileSync(htmlPath, "utf8");
  // Start downloading the deferred entry scripts before parsing the home artwork.
  const scriptPreloads = startupBundles.map(({ file }) =>
    '<link rel="preload" as="script" fetchpriority="high" href="./' + file + '">'
  ).join("");
  compactHtml = compactHtml.replace('<meta charset="UTF-8" />', '$&' + scriptPreloads);
  compactHtml = mobileEntryPreloads(compactHtml);
  compactHtml = prioritizeEntryStyles(compactHtml, imports);
  compactHtml = inlineBootScripts(compactHtml, name => fs.readFileSync(path.join(output, name), "utf8"));
  const blocks = [...compactHtml.matchAll(/<(script|style)(\s[^>]*)?>([\s\S]*?)<\/\1>/g)];
  for (const block of blocks.reverse()) {
    if (!block[3].trim() || /\b(?:src|type)=/.test(block[2] || "")) continue;
    const result = await transform(block[3], { loader: block[1] === "style" ? "css" : "js", minifyWhitespace: true, minifyIdentifiers: false, minifySyntax: false });
    if (result.warnings.length) throw new Error("Inline block minification warnings");
    if (block[1] === "script") new vm.Script(result.code);
    const replacement = "<" + block[1] + (block[2] || "") + ">" + result.code + "</" + block[1] + ">";
    compactHtml = compactHtml.slice(0, block.index) + replacement + compactHtml.slice(block.index + block[0].length);
  }
  // Keep the newline between inline elements. Preserve whitespace in raw text.
  compactHtml = compactHtml.replace(/<(script|style|textarea|pre|code)\b[^>]*>[\s\S]*?<\/\1>|\n[ \t]+(?=<)/gi,
    token => token.startsWith("<") ? token : "\n");
  // Play uses the versioned, cached fragment loader like the other views.
  // Do not duplicate download.html in the initial payload.
  fs.writeFileSync(htmlPath, require("./version-entry-assets").versionEntryAssets(compactHtml, output));
  console.log(JSON.stringify({ minifiedMiB: +(before / 1048576).toFixed(2), resultMiB: +(after / 1048576).toFixed(2), savedMiB: +((before - after) / 1048576).toFixed(2) }));
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
