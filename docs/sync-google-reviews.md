# Synchroniser les avis Google

Le badge et les pages lisent le nombre d’avis **dans le code**, pas via un widget API :

- `src/_data/site.json` → `googleReviews.rating` et `googleReviews.count`
- `src/_data/googleReviews.json` → les mêmes champs

`src/_includes/google-reviews-badge.njk` affiche `site.googleReviews`.

## Mise à jour quotidienne (source de vérité)

Le workflow **Sync Google review count** tourne tous les jours à **08:00 Europe/Paris**.

GitHub Actions ne planifie qu’en UTC. Le workflow se déclenche à `06:00` et `07:00` UTC, puis ne continue que si l’heure à Paris est 08. Pour changer l’heure, modifier ces crons et le contrôle `08` dans `.github/workflows/sync-google-review-count.yml`.

À 08:00, le job :

1. lit la fiche Google publique de RED-K Motors (Place ID `ChIJd1Lv-zdz5kcRFt1G98zTvOY`, 9 rue Michelet) ;
2. exige le Place ID, l’identifiant Maps, le nom et l’adresse, plus un libellé « N avis » qui concorde avec le compteur numérique ;
3. écrit ce nombre réel dans les deux fichiers de données ;
4. commit et push sur `main` ;
5. relance **Deploy to GitHub Pages**, parce qu’un push fait avec `GITHUB_TOKEN` ne redéclenche pas le déploiement tout seul.

Si la page publique est bloquée, derrière un consentement, ou illisible, le job **échoue** et les fichiers restent inchangés. Aucun chiffre n’est inventé ni arrondi. Le job ne se connecte pas à Google et ne contourne pas un blocage.

Commande locale (lecture seule) :

```bash
npm run google:reviews:public
```

Écriture locale des fichiers, sans commit :

```bash
node scripts/read-google-public-reviews.js --write
```

Test du parseur : `npm run test:google-public-reviews`.

## Sync Places API au build (optionnelle)

`scripts/sync-google-reviews.js` peut encore tourner au début de `npm run build` si `GOOGLE_PLACES_API_KEY` est défini. Ce n’est **pas** le mécanisme quotidien. Sans clé, ou si Places répond `HTTP 403`, le build garde les valeurs commitées.

Le pool d’avis de `googleReviews.json` n’est jamais remplacé par cette sync optionnelle.

Place ID :

```text
ChIJd1Lv-zdz5kcRFt1G98zTvOY
```

## Mise à jour manuelle

Éditer :

- `src/_data/site.json` → `googleReviews.count`, `googleReviews.rating`, et la description `N avis Google`
- `src/_data/googleReviews.json` → les mêmes `count` / `rating`

Puis commit + déploiement.

Voir aussi : `docs/github-actions-ops-runbook.md`, `docs/checklist-proprietaire-seo-ops.md`.
