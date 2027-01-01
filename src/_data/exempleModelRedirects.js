/**
 * Anciennes fiches prix par modèle et hubs modèle.
 * GitHub Pages ne fait pas de 301 : ces paires alimentent
 * _redirects, vercel.json et l'export Cloudflare.
 */
const { all, MODELS } = require("./priceExamples.js");
const { genericGuideForService } = require("./priceExamplesHub.js");

function withSlashVariants(from, to) {
  const slash = from.endsWith("/") ? from : `${from}/`;
  const bare = slash.slice(0, -1);
  return [
    [slash, to],
    [bare, to],
    [`${slash}index.html`, to],
  ];
}

const pairs = [];

for (const ex of all) {
  if (ex.isGeneric) continue;
  const generic = genericGuideForService(ex.serviceKey);
  const to = generic ? `/exemples/${generic.slug}/` : "/exemples/";
  pairs.push(...withSlashVariants(`/exemples/${ex.slug}/`, to));
}

for (const model of MODELS) {
  pairs.push(...withSlashVariants(`/exemples/modeles/${model.slug}/`, "/exemples/"));
}

module.exports = pairs;
