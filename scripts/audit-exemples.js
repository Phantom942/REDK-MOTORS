#!/usr/bin/env node
/**
 * Audit /exemples/ — index, follow sur 480 fiches + 59 hubs ;
 * sitemaps en 2 niveaux (core + fiches) pour limiter le risque SEO.
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const priceExamples = require("../src/_data/priceExamples.js");
const priceExamplesHub = require("../src/_data/priceExamplesHub.js");

const all = priceExamples.all || [];
const generic = all.filter((e) => e.isGeneric);
const thin = all.filter((e) => !e.isGeneric);
const modelHubs = priceExamples.MODELS || [];
const indexableHubs = priceExamplesHub.indexableModelHubs();

let failed = 0;
function check(cond, msg) {
  if (cond) console.log(`✓ ${msg}`);
  else {
    console.error(`✗ ${msg}`);
    failed += 1;
  }
}

function parseLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

function countUrlsFromSitemapFiles(baseDir, relPaths) {
  let total = 0;
  for (const rel of relPaths) {
    const p = path.join(baseDir, rel);
    if (!fs.existsSync(p)) return null;
    const xml = fs.readFileSync(p, "utf8");
    total += parseLocs(xml).length;
  }
  return total;
}

console.log("=== Audit exemples ===\n");
check(all.length === 480, `480 fiches prix en données (${all.length})`);
check(generic.length === 8, `8 guides génériques publiés (${generic.length})`);
check(thin.length === 472, `472 fiches modèle retirées de la publication (${thin.length})`);
check(priceExamples.publishedModelHubs.length === 0, `0 hub modèle publié (${priceExamples.publishedModelHubs.length})`);
check(indexableHubs.length === 23, `23 hubs modèles encore listés en données (${indexableHubs.length})`);
check(modelHubs.length === 59, `59 modèles en données (${modelHubs.length})`);

const siteDir = path.join(root, "_site");
const indexPath = path.join(siteDir, "sitemap-exemples.xml");
if (fs.existsSync(indexPath)) {
  const indexXml = fs.readFileSync(indexPath, "utf8");
  check(indexXml.includes("<sitemapindex"), "sitemap-exemples.xml = index");
  check(!indexXml.includes("sitemap-exemples-fiches.xml"), "sitemap-exemples.xml ne liste plus les fiches modèle");
  check(!fs.existsSync(path.join(siteDir, "sitemap-exemples-fiches.xml")), "sitemap-exemples-fiches.xml absent");
  const coreCount = countUrlsFromSitemapFiles(siteDir, ["sitemap-exemples-core.xml"]);
  const expectedCore = 1 + generic.length;
  if (coreCount != null) check(coreCount === expectedCore, `sitemap-exemples-core = ${expectedCore} URLs (${coreCount})`);
} else {
  console.log("⚠ _site/sitemap-exemples.xml absent — lancer npm run build");
}

console.log("");
if (failed) process.exit(1);
console.log("Audit exemples : OK");
