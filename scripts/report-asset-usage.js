#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const root = path.join(__dirname, "..");
const publicAssets = path.join(root, "public", "assets");
const config = JSON.parse(fs.readFileSync(path.join(root, "asset-budgets.json"), "utf8"));

function mib(bytes) {
  return +(bytes / 1048576).toFixed(2);
}

const { measureBuild } = require("./asset-budget-usage");
const usage = measureBuild(path.join(root, "public"), config);
const counts = Object.fromEntries(Object.entries(usage.sections).map(([key, files]) => [key, files.length]));

const builtIndex = path.join(root, "public", "index.html");
// Template contents are inert until a view explicitly mounts them.
const html = fs.readFileSync(builtIndex, "utf8").replace(/<template\b[^>]*>[\s\S]*?<\/template>/gi, "");
function localFileFromUrl(url) {
  const rel = String(url || "").replace(/^\.\//, "").split(/[?#]/)[0];
  if (!rel || rel.includes("..") || /^(?:https?:)?\/\//i.test(rel)) return "";
  const built = path.join(root, "public", rel);
  const file = fs.existsSync(built) ? built : path.join(root, rel);
  return file.startsWith(root + path.sep) && fs.existsSync(file) ? file : "";
}

function collectCssGraph(entryFile, seen) {
  if (!entryFile || seen.has(entryFile)) return [];
  seen.add(entryFile);
  const text = fs.readFileSync(entryFile, "utf8");
  const files = [entryFile];
  for (const match of text.matchAll(/@import\s*(?:url\(\s*)?["']([^"')]+\.css[^"')]*)/gi)) {
    const imported = localFileFromUrl(match[1]);
    files.push(...collectCssGraph(imported, seen));
  }
  return files;
}

const eagerScripts = Array.from(html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+\.js[^"']*)["'][^>]*>/gi))
  .filter((match) => !/type=["']application\/poker-lazy["']/i.test(match[0]))
  .map((match) => localFileFromUrl(match[1]))
  .filter(Boolean);
const eagerStyleEntries = Array.from(html.matchAll(/<link\b[^>]*\bhref=["']([^"']+\.css[^"']*)["'][^>]*>/gi))
  .filter((match) => !/type=["']application\/poker-lazy-style["']/i.test(match[0]))
  .map((match) => localFileFromUrl(match[1]))
  .filter(Boolean);
const eagerStyles = Array.from(new Set(eagerStyleEntries.flatMap((file) => collectCssGraph(file, new Set()))));
const eager = new Set();
for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
  const tag = match[0];
  if (!/loading=["']eager["']|fetchpriority=["']high["']/i.test(tag)) continue;
  const srcset = tag.match(/\bsrcset=["']([^"']+)["']/i);
  if (srcset) {
    const candidates = srcset[1].split(",").map((item) => item.trim().split(/\s+/)[0]);
    const responsive = candidates.map((url) => url.match(/^\.\/assets\/([^?#]+)/i)).find(Boolean);
    if (responsive) {
      eager.add(responsive[1]);
      continue;
    }
  }
  const src = tag.match(/\bsrc=["']\.\/assets\/([^"'?#]+)/i);
  if (src) eager.add(src[1]);
}
const eagerFiles = Array.from(eager).map((rel) => {
  const file = path.join(publicAssets, rel);
  return { file: rel, bytes: fs.existsSync(file) ? fs.statSync(file).size : 0 };
}).sort((a, b) => b.bytes - a.bytes);

const startupFiles = [builtIndex, ...eagerScripts, ...eagerStyles, ...eagerFiles.map((item) => path.join(publicAssets, item.file))]
  .filter((file, index, files) => fs.existsSync(file) && files.indexOf(file) === index);
const startup = {
  transferBytes: startupFiles.reduce((sum, file) => sum + zlib.gzipSync(fs.readFileSync(file), { level: 9 }).length, 0),
  jsParseBytes: eagerScripts.reduce((sum, file) => sum + fs.statSync(file).size, 0),
  cssParseBytes: eagerStyles.reduce((sum, file) => sum + fs.statSync(file).size, 0),
  requestCount: startupFiles.length,
  eagerScriptCount: eagerScripts.length,
  eagerStyleFileCount: eagerStyles.length,
};
const startupBudget = config.startupBudgetsKiB || {};
const violations = [...usage.violations, ...usage.oversized];
const publicBytes = usage.total;
const sizeBudgets = { publicBuild: publicBytes,
  startupEager: eagerFiles.reduce((sum, item) => sum + item.bytes, 0) };
for (const [key, bytes] of Object.entries(sizeBudgets)) {
  if (bytes > Number(config.budgetsMiB[key]) * 1048576) violations.push(`${key} ${mib(bytes)} MiB > ${config.budgetsMiB[key]} MiB`);
}
if (startupBudget.transfer && startup.transferBytes / 1024 > startupBudget.transfer) violations.push(`startup transfer ${Math.ceil(startup.transferBytes / 1024)} KiB > ${startupBudget.transfer} KiB`);
if (startupBudget.jsParse && startup.jsParseBytes / 1024 > startupBudget.jsParse) violations.push(`startup JS parse ${Math.ceil(startup.jsParseBytes / 1024)} KiB > ${startupBudget.jsParse} KiB`);
if (startupBudget.cssParse && startup.cssParseBytes / 1024 > startupBudget.cssParse) violations.push(`startup CSS parse ${Math.ceil(startup.cssParseBytes / 1024)} KiB > ${startupBudget.cssParse} KiB`);

console.log(JSON.stringify({
  entrypoint: "public/index.html",
  publicBuildMiB: mib(publicBytes),
  sectionBudgetsMiB: config.sectionBudgetsMiB,
  sectionMiB: Object.fromEntries(Object.entries(usage.totals).map(([key, bytes]) => [key, mib(bytes)])),
  sectionFiles: counts,
  largestByBucket: Object.fromEntries(Object.entries(usage.sections).map(([bucket, files]) => [
    bucket,
    files.sort((a, b) => b.bytes - a.bytes).slice(0, 15).map((item) => ({
      file: item.file,
      KiB: +(item.bytes / 1024).toFixed(1),
    })),
  ])),
  eagerMiB: mib(eagerFiles.reduce((sum, item) => sum + item.bytes, 0)),
  eagerFiles: eagerFiles.map((item) => ({ file: item.file, KiB: +(item.bytes / 1024).toFixed(1) })),
  startupCost: {
    transferKiB: +(startup.transferBytes / 1024).toFixed(1),
    jsParseKiB: +(startup.jsParseBytes / 1024).toFixed(1),
    cssParseKiB: +(startup.cssParseBytes / 1024).toFixed(1),
    requests: startup.requestCount,
    eagerScripts: startup.eagerScriptCount,
    eagerStyleFiles: startup.eagerStyleFileCount,
  },
  startupBudgetsKiB: startupBudget,
  violations,
  budgetsMiB: config.budgetsMiB,
}, null, 2));
if (violations.length) process.exitCode = 1;
