# Checklist propriétaire — ce que le code ne fait pas

À faire côté **vous / ops** (le repo et la CI couvrent le reste).

## Cloudflare (301 blog + headers)

- [ ] Après chaque gros changement de redirects : `npm run build` puis **`npm run redirects:kv-deploy`** (Wrangler OAuth) — ou workflow **Deploy blog redirects KV** / import CSV
- [ ] Vérifier strict : workflow **Verify blog redirects** (ou `npm run verify:blog-redirects:prod:all`)
- [ ] Headers Worker : `npm run cf:deploy-headers` si smoke CI signale cache fonts ⚠

## Google Search Console

- [ ] Filtre requête **garage ivry** → noter position + URL (Pages)
- [ ] **Demander l’indexation** (quota ~10/j) : `/garage-ivry-sur-seine/`, `/reparation-climatisation-ivry/`, articles à fort volume
- [ ] Mensuel : `docs/seo-geo-monitoring-mensuel.md`

## GTM / GA4

- [ ] GTM Preview + GA4 DebugView : événements `click_call`, `click_whatsapp`, `form_submit_success`
- [ ] Marquer ces événements comme **conversions** dans GA4
- [ ] Checklist détaillée : `docs/seo-local-phase2-30jours.md`

## Avis Google

- [ ] Après merge : le workflow **Sync Google review count** tourne à 08:00 Europe/Paris
- [ ] Si ce job est rouge : la fiche publique n’a pas pu être lue ; le compteur du site n’a pas été modifié
- [ ] Optionnel : `GOOGLE_PLACES_API_KEY` peut encore synchroniser au build, sans être requis pour le job quotidien

## FormSubmit

- [ ] Tester le formulaire contact en prod (e-mail reçu dans `contact@redkmotors.fr`)
