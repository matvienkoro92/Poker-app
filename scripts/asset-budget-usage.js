"use strict";

const fs = require("node:fs");
const path = require("node:path");
const MiB = 1024 ** 2;
const mib = bytes => +(bytes / MiB).toFixed(2);

function measureBuild(dir, config) {
  const limits = { ...config.sectionBudgetsMiB };
  const sections = Object.fromEntries(Object.keys(limits).map(key => [key, []]));
  const oversized = [];
  let total = 0;
  function section(file) {
    if (file.startsWith("villa-collections/")) return "villaCollections";
    if (!file.startsWith("assets/")) return "application";
    const rel = file.slice(7);
    const date = rel.match(/rating-\d{2}-(\d{2})-2026/i);
    if (date) {
      const month = Number(date[1]);
      if (config.seasonRouting.currentMonths.includes(month)) return "current";
      if (config.seasonRouting.archiveMonths.includes(month)) return "archive";
      if (config.seasonRouting.autumnMonths.includes(month)) return "autumn";
    }
    for (const [key, prefixes] of Object.entries(config.sectionPrefixes)) {
      if (prefixes.some(prefix => rel.startsWith(prefix))) return key;
    }
    return "core";
  }
  function visit(base, prefix) {
    for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
      const file = prefix + entry.name;
      if (file === "downloads" && entry.isDirectory()) continue;
      const full = path.join(base, entry.name);
      if (entry.isDirectory()) { visit(full, file + "/"); continue; }
      const bytes = fs.statSync(full).size;
      total += bytes;
      sections[section(file)].push({file, bytes});
      const rule = config.fileLimits.find(rule => file.startsWith(rule.prefix) && file.endsWith(rule.suffix));
      const limit = rule ? rule.maxMiB : config.budgetsMiB.individualFile;
      if (!(bytes <= limit * MiB)) oversized.push(file + " " + mib(bytes) + " MiB > " + limit + " MiB");
    }
  }
  visit(dir, "");
  const totals = {}, violations = [];
  for (const [key, files] of Object.entries(sections)) {
    totals[key] = files.reduce((sum, item) => sum + item.bytes, 0);
    if (!(totals[key] <= limits[key] * MiB)) violations.push(key + " " + mib(totals[key]) + "/" + limits[key] + " MiB");
  }
  return {total, totals, sections, violations, oversized};
}
module.exports = {measureBuild};
