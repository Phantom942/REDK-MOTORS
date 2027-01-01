# Charte graphique RED-K MOTORS

Direction retenue : showroom métallisé. Thème sombre, accent `#c3262d`, Space Grotesk et Manrope.

Identité conservée : logo existant, thème sombre, rouge du logo, Space Grotesk et Manrope. Aucun nouveau logo, aucune nouvelle couleur de marque.

## Choix validés

- Thème sombre uniquement. Pas de mode clair, pas de bascule automatique.
- Accent : rouge du logo `#c3262d`. Il remplace le bordeaux `#821111` → `#8b1917` des boutons et le rose saumon `#ffb4ab` comme couleur d’action.
- Polices : Space Grotesk pour les titres, Manrope pour le texte. Fichiers déjà auto-hébergés. Aucune police chargée depuis un CDN.

Le rouge échantillonné sur le PNG du logo a une médiane proche (`#bc2a30`). L’accent retenu reste `#c3262d`, valeur validée par le propriétaire.

## Logo

Fichiers existants :

| Fichier | Usage |
| --- | --- |
| `/assets/img/logo-redk-motors.png` | Logo horizontal principal, 676×129, fond transparent |
| `/assets/img/logo-redk-motors.webp` | Même logo, format WebP |
| `/assets/img/logo-basique-carre.png` | Monogramme RK, formats carrés |
| `/assets/img/logo-hero-mark.png` et `.webp` | Monogramme du hero cinéma combiné |
| `/favicon.ico`, `/favicon-16x16.png`, `/favicon-32x32.png`, `/apple-touch-icon.png` | Icônes |
| `/assets/img/og-brand.png` | Image de partage, monogramme sur fond gris |

Le logo horizontal montre le monogramme RK gris métallisé avec virgule rouge, « RED-K » rouge, « MOTORS » blanc, et la signature « Entretien · Carrosserie · Mécanique · Pneus ».

**Fonds autorisés.** Fond sombre par défaut. Sur fond blanc, « MOTORS » disparaît. Aucune version adaptée au fond clair n’existe dans le dépôt : ne pas poser ce logo sur blanc.

**Zone de protection.** Laisser au moins la hauteur du monogramme RK autour du logo. Ne pas coller un titre, un bouton ou le bord du cadre dans cette zone.

**Taille minimale.** Logo horizontal : 160 px de large à l’écran, pour que la signature reste lisible. Monogramme seul : 32 px. En dessous, utiliser le favicon ou le monogramme, pas le logo complet réduit.

**Interdits.** Ne pas recolorer, étirer, pivoter, ajouter une ombre portée, ni reconstruire le lettrage.

## Palette

Rôles de la direction de référence. Les trois aperçus gardent le même accent et font varier fonds, verre et reflets.

| Rôle | Hex | Usage |
| --- | --- | --- |
| Fond | `#12151c` | Fond de page, showroom |
| Fond bas | `#171b24` | Bandes, sections secondaires |
| Surface | `#1c212b` | Cartes, grilles, FAQ — surfaces pleines |
| Surface haute | `#262c38` | Survol de carte, champs |
| Métal | `#c5c9d1` | Liserés et reflets, pas les actions |
| Texte | `#f4f1f2` | Titres et texte principal |
| Texte secondaire | `#d4c8c4` | Chapôs, mentions |
| Rouge Red-K | `#c3262d` | Fond des actions principales |
| Rouge survol | `#a31f25` | Survol et appui des boutons |
| Rouge actif | `#8b1917` | État pressé si un fond plus sombre est utile |
| Accent discret | `#f0b4b6` | Petits repères, pas les boutons |
| Lien | `#ff6b70` | Liens dans le texte |
| WhatsApp | `#075e54` | Bouton WhatsApp, contraste déjà corrigé |
| Focus | `#f4f1f2` | Anneau de focus clavier |
| Bordure | `rgba(255,255,255,0.12)` | Séparations discrètes |

### Contrastes

Mesures WCAG sur les fonds retenus :

| Paire | Ratio | Niveau |
| --- | --- | --- |
| Blanc `#ffffff` sur `#c3262d` | 5,78:1 | AA texte normal |
| Blanc sur `#a31f25` | 7,55:1 | AAA |
| `#e4e1e7` sur `#c3262d` | 4,46:1 | Sous AA — texte des boutons en blanc |
| `#c3262d` sur `#131317` | 3,21:1 | Insuffisant pour du petit texte |
| `#c3262d` sur `#1f1f23` | 2,84:1 | Insuffisant pour du texte |
| Lien `#ff6b70` sur `#131317` | 6,70:1 | AA |
| Texte `#f4f1f2` sur `#0c0c10` | 17,39:1 | AAA |
| Texte secondaire `#d4c8c4` sur `#0c0c10` | 11,95:1 | AAA |
| Texte `#e4e1e7` sur `#131317` | 14,32:1 | AAA |
| Blanc sur WhatsApp `#075e54` | 7,67:1 | AAA |

Le blanc sur `#c3262d` passe AA. Une variante plus foncée n’est pas obligatoire pour le fond de bouton ; `#a31f25` sert au survol. Le rouge d’accent ne sert pas de couleur de petit texte sur fond sombre. Les liens restent un rouge clair, plus lisible que `#c3262d`.

Le rose saumon `#ffb4ab` et le bordeaux des boutons actuels ne sont plus des couleurs d’action dans cette charte. Ils restent visibles sur le site tant qu’aucune direction n’est appliquée.

## Typographie

- Titres : Space Grotesk, graisses 500, 600, 700. Fichiers `space-grotesk-latin-*-normal.woff2`.
- Texte : Manrope, graisses 400, 500, 600, 700. Fichiers `manrope-latin-*-normal.woff2`.
- `font-display: swap` déjà en place.
- Aucun chargement Google Fonts ni autre CDN.

Échelle proposée :

| Rôle | Police | Graisse | Taille bureau / mobile | Interligne | Approche |
| --- | --- | --- | --- | --- | --- |
| H1 | Space Grotesk | 700 | 48 / 32 px | 1,15 | −0,035 em |
| H2 | Space Grotesk | 600 | 32 / 26 px | 1,2 | −0,03 em |
| H3 | Space Grotesk | 600 | 22 / 20 px | 1,3 | −0,02 em |
| Texte | Manrope | 400 | 16 / 16 px | 1,6 | −0,011 em |
| Petit | Manrope | 500 | 14 / 14 px | 1,5 | normale |
| Libellé | Manrope | 600 | 12 / 12 px | 1,4 | +0,04 em, capitales seulement si le libellé reste court |

## Voix

Ton de garagiste : simple, direct, vouvoiement, français. Phrases courtes. On dit ce qui est fait, le prix indicatif, et comment appeler. Pas de slogan inventé, pas de promesse absente du site.

Cette charte ne réécrit aucune page. Les textes, titres, liens et mentions légales restent ceux du site.

## Photos et vidéos

Style : atelier réel, lumière naturelle, tons sombres et métallisés, rouge en accent seulement. Les vidéos de hero déjà en place restent la matière principale.

À éviter : images génériques de banque, texte incrusté illisible, filtres qui masquent le véhicule ou l’atelier, fond clair derrière le logo horizontal.

## Règles du verre

Le verre est réservé à la navigation et aux éléments flottants : en-tête, menus, barre collante Appeler/WhatsApp, bouton WhatsApp, bandeau cookies, panneaux. Le contenu reste sur des surfaces pleines : textes, articles, grilles tarifaires, FAQ, cartes de prix, avis. Pas de verre sous un texte long.

Matériau prévu en phase 2 : fond semi-transparent, flou 12–20 px, liseré clair 1 px, reflet interne en haut, ombre douce. Repli opaque si le flou n’est pas pris en charge. Sur mobile, au plus deux ou trois surfaces floutées visibles. `prefers-reduced-transparency` et `prefers-contrast: more` : surfaces pleines, sans flou.

Ces règles ne sont pas encore déployées. Les aperçus de phase 1 montrent seulement l’intention de chaque direction.

## Déclinaisons

Formats : 1:1, 4:5, 9:16, 16:9.

- Logo en haut à gauche, ou centré seulement sur un format carré avec le monogramme.
- Marge égale à la zone de protection du logo.
- Hiérarchie : titre court, puis un CTA (appeler ou WhatsApp), puis les coordonnées.
- Fond sombre. Rouge `#c3262d` pour le CTA, pas pour un aplat décoratif large.
- Mentions toujours lisibles : 9 rue Michelet, 94200 Ivry-sur-Seine · 06 48 74 56 68 · lundi–samedi 9h–19h.

## Directions proposées

Toutes sombres, accent `#c3262d`, Space Grotesk et Manrope. Aucune n’est appliquée au site.

1. **Atelier profond** — fond presque noir, surfaces mates, verre sombre et retenu. Le rouge sert uniquement aux actions.
2. **Verre plus clair** — mêmes bases, verre plus lumineux et plus transparent sur l’en-tête et les contrôles flottants. Le contenu reste opaque.
3. **Showroom métallisé** — graphite froid, liserés métal, reflets gris acier. Le rouge reste l’action, le métal reste un reflet.

## Tokens

Fichier partagé : `/assets/css/tokens.css`. Export : `docs/design-tokens.json`. Les anciennes variables `--stitch-*`, `--color-*` et `--conv-*` y sont aliasées. `tokens.css` est chargé avant les autres feuilles. La balise `theme-color` reste inchangée.

## Brief Holo

Bloc copiable, aussi dans `docs/holo-brand-brief.txt` :

RED-K MOTORS, garage multimarque à Ivry-sur-Seine. Ton simple, vouvoiement, phrases courtes. Thème sombre. Fonds #0c0c10 et #131317, texte #f4f1f2, rouge d’action #c3262d, liens #ff6b70, WhatsApp #075e54. Titres Space Grotesk, texte Manrope. Style atelier réel, lumière naturelle, métal et verre discret, rouge réservé aux actions. Logo horizontal existant sur fond sombre uniquement : MOTORS est blanc. Mentions : 9 rue Michelet, 94200 Ivry-sur-Seine · 06 48 74 56 68 · lundi–samedi 9h–19h.
