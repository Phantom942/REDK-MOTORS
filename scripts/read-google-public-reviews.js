#!/usr/bin/env node
/**
 * Lit le nombre d'avis public de la fiche Google RED-K Motors
 * et, avec --write, l'écrit dans les fichiers déjà lus par le badge.
 *
 * Pas d'API Places, pas de connexion, pas de contournement.
 * Si la page publique ne peut pas être lue de façon fiable, le script
 * échoue et laisse les fichiers inchangés.
 *
 * Usage :
 *   node scripts/read-google-public-reviews.js
 *   node scripts/read-google-public-reviews.js --write
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE_JSON = path.join(ROOT, 'src', '_data', 'site.json');
const REVIEWS_JSON = path.join(ROOT, 'src', '_data', 'googleReviews.json');

const PLACE_NAME = 'Red-K Motors';
const STREET = 'Michelet';
const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36';

function fail(message) {
  const error = new Error(message);
  error.code = 'GOOGLE_PUBLIC_REVIEWS_UNREADABLE';
  throw error;
}

function loadSite(sitePath = SITE_JSON) {
  return JSON.parse(fs.readFileSync(sitePath, 'utf8'));
}

function previewUrlFromSite(site) {
  const reviews = site && site.googleReviews ? site.googleReviews : {};
  const featureId = String(reviews.mapsFeatureId || '').trim();
  const knowledgeGraphId = String(reviews.knowledgeGraphId || '').trim();
  const lat = site && site.geo ? site.geo.latitude : null;
  const lng = site && site.geo ? site.geo.longitude : null;
  if (!/^0x[0-9a-f]+:0x[0-9a-f]+$/i.test(featureId)) {
    fail('mapsFeatureId manquant ou invalide dans site.json');
  }
  if (!/^\/g\/[A-Za-z0-9_-]+$/.test(knowledgeGraphId)) {
    fail('knowledgeGraphId manquant ou invalide dans site.json');
  }
  if (typeof lat !== 'number' || typeof lng !== 'number') {
    fail('coordonnées manquantes dans site.json');
  }
  const pb =
    `!1m17!1s${featureId}!2s${PLACE_NAME}` +
    `!3m8!1m3!1d2627.6488600106927!2d${lng}!3d${lat}` +
    `!3m2!1i1024!2i768!4f13.1!4m2!3d${lat}!4d${lng}` +
    `!15m2!1m1!4s${knowledgeGraphId}`;
  return (
    'https://www.google.com/maps/preview/place?authuser=0&hl=fr&gl=fr' +
    `&q=${encodeURIComponent(PLACE_NAME)}&pb=${encodeURIComponent(pb)}`
  );
}

function expectedIdentity(site) {
  const reviews = site && site.googleReviews ? site.googleReviews : {};
  const placeId = String(reviews.placeId || '').trim();
  const featureId = String(reviews.mapsFeatureId || '').trim();
  if (!/^ChIJ[\w-]+$/.test(placeId)) fail('placeId manquant ou invalide dans site.json');
  if (!featureId) fail('mapsFeatureId manquant dans site.json');
  return { placeId, featureId, name: PLACE_NAME, street: STREET };
}

function looksBlocked(text, finalUrl) {
  const haystack = `${finalUrl || ''}\n${text.slice(0, 4000)}`;
  return /consent\.google\.|accounts\.google\.|sorry\/index|unusual traffic|Before you continue to Google|Nos systèmes ont détecté/i.test(
    haystack,
  );
}

/**
 * Extrait note + nombre d'avis uniquement s'ils appartiennent à CETTE fiche
 * et que le libellé « N avis » et le couple numérique concordent.
 */
function parsePublicListing(raw, identity) {
  const text = String(raw || '').replace(/^\)\]\}'\s*/, '');
  if (!text.trim()) fail('réponse Google vide');
  if (looksBlocked(text, '')) fail('page Google bloquée ou derrière un consentement');

  if (!text.includes(identity.placeId)) fail('Place ID absent de la réponse publique');
  if (!text.includes(identity.featureId)) fail('identifiant Maps absent de la réponse publique');
  if (!text.includes(identity.name)) fail('nom Red-K Motors absent de la réponse publique');
  if (!text.includes(identity.street)) fail('adresse Michelet absente de la réponse publique');

  const escapedPlaceId = identity.placeId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    `placeid(?:\\\\u003d|=)${escapedPlaceId}[\\s\\S]{0,240}?"(\\d+) avis"[\\s\\S]{0,180}?,(\\d(?:\\.\\d)?),(\\d+)\\]`,
  );
  const match = pattern.exec(text);
  if (!match) fail('libellé d’avis et note introuvables pour cette fiche');

  const labelCount = Number(match[1]);
  const rating = Number(match[2]);
  const numericCount = Number(match[3]);

  if (!Number.isInteger(labelCount) || labelCount < 1) {
    fail('nombre d’avis public invalide');
  }
  if (labelCount !== numericCount) {
    fail(`libellé ${labelCount} avis et compteur ${numericCount} ne concordent pas`);
  }
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    fail('note Google publique invalide');
  }

  return { rating, count: labelCount };
}

async function fetchPublicListing(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  let response;
  try {
    response = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': USER_AGENT,
        'Accept-Language': 'fr-FR,fr;q=0.9',
        Accept: 'application/json,text/plain,*/*',
      },
    });
  } catch (err) {
    fail(`lecture Google impossible — ${err.message}`);
  } finally {
    clearTimeout(timer);
  }

  const finalUrl = response.url || url;
  if (!response.ok) fail(`Google a répondu HTTP ${response.status}`);
  const text = await response.text();
  if (looksBlocked(text, finalUrl)) fail('page Google bloquée ou derrière un consentement');
  const contentType = String(response.headers.get('content-type') || '');
  if (/octet-stream/i.test(contentType) && !text.includes(STREET)) {
    fail('réponse Google illisible');
  }
  return { text, finalUrl };
}

async function readPublicGoogleReviews(options = {}) {
  const site = options.site || loadSite(options.sitePath);
  const identity = expectedIdentity(site);
  const url = options.url || previewUrlFromSite(site);
  const fetched = options.payload
    ? { text: options.payload, finalUrl: url }
    : await fetchPublicListing(url);
  const parsed = parsePublicListing(fetched.text, identity);
  return { ...parsed, placeId: identity.placeId, source: url };
}

function replaceRequired(source, pattern, replacement, label) {
  if (!pattern.test(source)) fail(`impossible de mettre à jour ${label} — motif absent`);
  pattern.lastIndex = 0;
  return source.replace(pattern, replacement);
}

function writePublicReviewCounts(result, paths = {}) {
  const sitePath = paths.sitePath || SITE_JSON;
  const reviewsPath = paths.reviewsPath || REVIEWS_JSON;
  const siteText = fs.readFileSync(sitePath, 'utf8');
  const reviewsText = fs.readFileSync(reviewsPath, 'utf8');
  const site = JSON.parse(siteText);
  const reviews = JSON.parse(reviewsText);

  if (site.googleReviews.count === result.count && site.googleReviews.rating === result.rating
      && reviews.count === result.count && reviews.rating === result.rating) {
    const ratingLabel = String(result.rating).replace('.', ',');
    if (typeof site.description === 'string'
        && site.description.includes(`${ratingLabel}/5 · ${result.count} avis Google`)) {
      return { changed: false, count: result.count, rating: result.rating };
    }
  }

  const ratingLabel = String(result.rating).replace('.', ',');
  let nextSite = siteText;
  nextSite = replaceRequired(
    nextSite,
    /("googleReviews"\s*:\s*\{[\s\S]*?"rating"\s*:\s*)\d+(?:\.\d+)?/,
    `$1${result.rating}`,
    'site.googleReviews.rating',
  );
  nextSite = replaceRequired(
    nextSite,
    /("googleReviews"\s*:\s*\{[\s\S]*?"count"\s*:\s*)\d+/,
    `$1${result.count}`,
    'site.googleReviews.count',
  );
  if (typeof site.description === 'string') {
    if (!/[\d,]+\/5\s*·\s*\d+\s*avis Google/.test(nextSite)) {
      fail('description site.json sans motif « note/5 · N avis Google »');
    }
    nextSite = nextSite.replace(
      /[\d,]+\/5\s*·\s*\d+\s*avis Google/,
      `${ratingLabel}/5 · ${result.count} avis Google`,
    );
  }

  let nextReviews = reviewsText;
  nextReviews = replaceRequired(
    nextReviews,
    /^(\{\s*"rating"\s*:\s*)\d+(?:\.\d+)?/m,
    `$1${result.rating}`,
    'googleReviews.json rating',
  );
  nextReviews = replaceRequired(
    nextReviews,
    /^(\{\s*"rating"\s*:\s*\d+(?:\.\d+)?\s*,\s*"count"\s*:\s*)\d+/m,
    `$1${result.count}`,
    'googleReviews.json count',
  );

  const parsedSite = JSON.parse(nextSite);
  const parsedReviews = JSON.parse(nextReviews);
  if (parsedSite.googleReviews.count !== result.count || parsedSite.googleReviews.rating !== result.rating) {
    fail('écriture site.json incohérente — fichiers non enregistrés');
  }
  if (parsedReviews.count !== result.count || parsedReviews.rating !== result.rating) {
    fail('écriture googleReviews.json incohérente — fichiers non enregistrés');
  }
  if (!Array.isArray(parsedReviews.reviews) || parsedReviews.reviews.length !== reviews.reviews.length) {
    fail('pool d’avis modifié — fichiers non enregistrés');
  }

  fs.writeFileSync(sitePath, nextSite, 'utf8');
  fs.writeFileSync(reviewsPath, nextReviews, 'utf8');
  return { changed: true, count: result.count, rating: result.rating };
}

async function main() {
  const write = process.argv.includes('--write');
  try {
    const result = await readPublicGoogleReviews();
    console.log(
      `read-google-public-reviews: OK — ${result.count} avis, ${result.rating}/5 (${result.placeId})`,
    );
    if (!write) return;
    const written = writePublicReviewCounts(result);
    if (written.changed) {
      console.log(
        `read-google-public-reviews: fichiers mis à jour — ${written.count} avis, ${written.rating}/5`,
      );
    } else {
      console.log('read-google-public-reviews: fichiers déjà à jour');
    }
  } catch (err) {
    console.error(`read-google-public-reviews: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  expectedIdentity,
  parsePublicListing,
  previewUrlFromSite,
  readPublicGoogleReviews,
  writePublicReviewCounts,
};
