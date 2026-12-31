#!/usr/bin/env node
/**
 * Vérifie le parseur de fiche Google publique : identité, concordance
 * libellé/compteur, et refus d'écrire si la lecture n'est pas fiable.
 */
'use strict';

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const {
  expectedIdentity,
  parsePublicListing,
  previewUrlFromSite,
  writePublicReviewCounts,
} = require('./read-google-public-reviews.js');

const root = path.join(__dirname, '..');
const site = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/site.json'), 'utf8'));
const identity = expectedIdentity(site);

function ok(msg) {
  console.log(`OK: ${msg}`);
}

const url = previewUrlFromSite(site);
assert.ok(url.includes(encodeURIComponent(site.googleReviews.mapsFeatureId)));
assert.ok(url.includes('maps/preview/place'));
ok('URL publique construite depuis les identifiants déjà présents dans site.json');

const reliable = [
  ')]}\'',
  `["9 Rue Michelet","94200 Ivry-sur-Seine",null,[null,null,null,["https://search.google.com/local/reviews?placeid\\u003d${identity.placeId}\\u0026hl\\u003dfr","63 avis",null,"token"],null,null,null,4.9,63]`,
  `,"${identity.featureId}","Red-K Motors"`,
  ' plus de 40 avis sur le site',
].join('');

const parsed = parsePublicListing(reliable, identity);
assert.deepStrictEqual(parsed, { rating: 4.9, count: 63 });
ok('compte 63 retenu seulement si libellé et compteur concordent');

assert.throws(
  () => parsePublicListing(reliable.replace('"63 avis"', '"62 avis"'), identity),
  /ne concordent pas/,
);
ok('échec si le libellé et le compteur divergent');

assert.throws(
  () => parsePublicListing(reliable.replace(identity.placeId, 'ChIJxxxxxxxxxxxxxxxxxxxxxxxxx'), identity),
  /Place ID absent/,
);
ok('échec si le Place ID de la fiche est absent');

assert.throws(
  () => parsePublicListing(reliable.replace('Michelet', 'AutreRue'), identity),
  /Michelet absent/,
);
ok('échec si l’adresse Michelet est absente');

assert.throws(
  () => parsePublicListing('Before you continue to Google consent.google.com', identity),
  /bloquée|consentement|Place ID/,
);
ok('échec sur une page de consentement ou un blocage');

assert.throws(
  () => parsePublicListing('{"note":"pas la fiche"}', identity),
  /Place ID absent/,
);
ok('échec si la réponse n’est pas la fiche RED-K');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'google-public-reviews-'));
const sitePath = path.join(tmp, 'site.json');
const reviewsPath = path.join(tmp, 'googleReviews.json');
fs.writeFileSync(sitePath, fs.readFileSync(path.join(root, 'src/_data/site.json')));
fs.writeFileSync(reviewsPath, fs.readFileSync(path.join(root, 'src/_data/googleReviews.json')));

const beforeReviews = JSON.parse(fs.readFileSync(reviewsPath, 'utf8'));
const written = writePublicReviewCounts({ rating: 4.9, count: 63 }, { sitePath, reviewsPath });
assert.strictEqual(written.changed, site.googleReviews.count !== 63 || site.googleReviews.rating !== 4.9
  || !String(site.description || '').includes('63 avis Google'));
const afterSite = JSON.parse(fs.readFileSync(sitePath, 'utf8'));
const afterReviews = JSON.parse(fs.readFileSync(reviewsPath, 'utf8'));
assert.strictEqual(afterSite.googleReviews.count, 63);
assert.strictEqual(afterReviews.count, 63);
assert.strictEqual(afterSite.googleReviews.rating, 4.9);
assert.match(afterSite.description, /4,9\/5 · 63 avis Google/);
assert.strictEqual(afterReviews.reviews.length, beforeReviews.reviews.length);
assert.strictEqual(afterReviews.reviews[0].author, beforeReviews.reviews[0].author);
ok('écriture limitée à la note, au compteur et à la description');

const unchanged = writePublicReviewCounts({ rating: 4.9, count: 63 }, { sitePath, reviewsPath });
assert.strictEqual(unchanged.changed, false);
ok('pas de réécriture si les fichiers portent déjà le chiffre lu');

const beforeFailSite = fs.readFileSync(path.join(root, 'src/_data/site.json'), 'utf8');
const beforeFailReviews = fs.readFileSync(path.join(root, 'src/_data/googleReviews.json'), 'utf8');
assert.throws(() => parsePublicListing('bloqué', identity));
assert.strictEqual(fs.readFileSync(path.join(root, 'src/_data/site.json'), 'utf8'), beforeFailSite);
assert.strictEqual(fs.readFileSync(path.join(root, 'src/_data/googleReviews.json'), 'utf8'), beforeFailReviews);
ok('une lecture refusée ne touche pas les fichiers du dépôt');

fs.rmSync(tmp, { recursive: true, force: true });
console.log('Tests lecture publique avis Google: OK');
