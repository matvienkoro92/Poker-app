#!/usr/bin/env node
"use strict";
const fs = require("fs");
const path = require("path");
const { transform, build } = require("esbuild");
const vm = require("node:vm");
const { bundleChat } = require("./bundle-chat");
const { bundleStartup, bundleHome } = require("./bundle-startup");
const output = path.join(__dirname, "..", "public");
async function main() {
  let before = 0, after = 0;
  for (const name of fs.readdirSync(output)) {
    if (!/^(?:app.*\.js|styles.*\.css)$/.test(name)) continue;
    const file = path.join(output, name);
    const source = fs.readFileSync(file, "utf8");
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
      minifyWhitespace: true,
      // The feed is an IIFE. Its public entry points are explicit window properties.
      minifyIdentifiers: name === "app-home-friend-news.js",
      minifySyntax: false,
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
  // Inline the startup stylesheet's imports in their original cascade order.
  // Asset URLs stay relative to public/, just as in the source stylesheets.
  const startupCss = await build({
    entryPoints: [path.join(output, "styles.css")],
    outfile: path.join(output, "styles.css"),
    bundle: true,
    write: false,
    allowOverwrite: true,
    minifyWhitespace: true,
    minifyIdentifiers: false,
    minifySyntax: false,
    legalComments: "inline",
    plugins: [{
      name: "keep-css-asset-urls",
      setup(builder) {
        builder.onResolve({ filter: /.*/ }, (args) =>
          args.kind === "url-token" ? { path: args.path, external: true } : undefined);
      },
    }],
  });
  if (startupCss.warnings.length) throw new Error(startupCss.warnings.map(w => w.text).join("; "));
  fs.writeFileSync(path.join(output, "styles.css"), startupCss.outputFiles[0].contents);
  // Keep optional tabs and modal styles at their original cascade positions.
  // Merge only adjacent profile sheets with identical loading conditions.
  const indexPath = path.join(output, "index.html");
  const profileLink = /(?:[ \t]*<link type="application\/poker-lazy-style" data-poker-lazy-domain="profile villa" data-poker-lazy-position="source" href="\.\/styles-profile-[\w-]+\.css" \/>[ \t]*\r?\n){2,}/g;
  const bundledProfileHtml = fs.readFileSync(indexPath, "utf8").replace(profileLink, group => {
    const files = Array.from(group.matchAll(/href="\.\/([^"]+)"/g), match => match[1]);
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
  const html = fs.readFileSync(htmlPath, "utf8");
  for (const match of html.matchAll(/<link rel="stylesheet" href="(\.\/styles[^" ]+\.css(?:\?[^" ]+)?)"/g)) imports.add(match[1]);
  collectCss("styles-tournament.css");
  // Discover the main blocking sheet first, before optional/secondary sheets.
  const preloads = [...imports].sort((a, b) => Number(/\/styles\.css(?:\?|$)/.test(b)) - Number(/\/styles\.css(?:\?|$)/.test(a)))
    .map(href => '<link rel="preload" as="style"' + (/\/styles\.css(?:\?|$)/.test(href) ? ' fetchpriority="high"' : '') + ' href="' + href + '">').join("");
  fs.writeFileSync(htmlPath, fs.readFileSync(htmlPath, "utf8").replace('<link rel="stylesheet" href="./styles.css', preloads + '<link rel="stylesheet" href="./styles.css'));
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
  const blocks = [...compactHtml.matchAll(/<(script|style)(\s[^>]*)?>([\s\S]*?)<\/\1>/g)];
  for (const block of blocks.reverse()) {
    if (!block[3].trim() || /\b(?:src|type)=/.test(block[2] || "")) continue;
    const result = await transform(block[3], { loader: block[1] === "style" ? "css" : "js", minifyWhitespace: true, minifyIdentifiers: false, minifySyntax: false });
    if (result.warnings.length) throw new Error("Inline block minification warnings");
    if (block[1] === "script") new vm.Script(result.code);
    const replacement = "<" + block[1] + (block[2] || "") + ">" + result.code + "</" + block[1] + ">";
    compactHtml = compactHtml.slice(0, block.index) + replacement + compactHtml.slice(block.index + block[0].length);
  }
  fs.writeFileSync(htmlPath, require("./version-entry-assets").versionEntryAssets(compactHtml, output));
  console.log(JSON.stringify({ minifiedMiB: +(before / 1048576).toFixed(2), resultMiB: +(after / 1048576).toFixed(2), savedMiB: +((before - after) / 1048576).toFixed(2) }));
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
