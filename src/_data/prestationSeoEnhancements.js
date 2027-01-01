/**
 * Symptômes, problèmes SEO et paragraphes enrichis par prestation / hub.
 * Fusionnés dans prestations.js (buildLp) et landingPages.js.
 */
module.exports = {
  symptoms: {
    "revision-entretien": [
      "Voyant entretien ou révision due",
      "Huile moteur noire ou niveau bas",
      "Filtres encrassés",
      "Préparation contrôle technique",
    ],
    "vidange-moteur": [
      "Huile moteur noire ou odeur brûlé",
      "Voyant pression huile",
      "Moteur bruyant au démarrage",
      "Kilométrage entretien dépassé",
    ],
    "pre-controle-technique": [
      "Contrôle technique refusé",
      "Voyant moteur avant le CT",
      "Freins ou éclairage défaillants",
      "Fuite ou niveaux bas signalés",
    ],
    "recherche-de-panne": [
      "Voiture ne démarre plus",
      "Perte de puissance soudaine",
      "Bruit moteur anormal",
      "Voyant moteur ou ABS allumé",
      "Turbo ou vanne EGR suspectée",
    ],
    "distribution-injection": [
      "Bruit de claquement moteur",
      "Courroie distribution usée",
      "Calage distribution à prévoir",
      "Injecteurs encrassés ou défaillants",
      "Fumée noire à l'échappement",
    ],
    "diagnostic-voyant-moteur": [
      "Voyant moteur orange ou rouge",
      "Mode dégradé activé",
      "Consommation anormale",
      "Ratés à l'accélération",
      "Codes défaut turbo / EGR / FAP",
    ],
    "decalaminage-moteur": [
      "Perte de puissance progressive",
      "Fumée à l'échappement",
      "Moteur qui broute",
      "Surconsommation en ville",
      "Vanne EGR ou FAP encrassés",
    ],
    amortisseurs: [
      "Sauts sur dos-d'âne",
      "Tenue de route floue",
      "Bruits de suspension",
      "Usure pneus irrégulière",
    ],
    "coupelles-triangles": [
      "Claquement en négociation",
      "Jeu dans la direction",
      "Usure pneu intérieur",
      "Direction imprécise",
    ],
    geometrie: [
      "Volant qui tire à gauche ou droite",
      "Usure pneus en bordure",
      "Direction qui vibre",
      "Après choc ou trottoir",
    ],
    "montage-equilibrage": [
      "Vibrations à haute vitesse",
      "Pneu crevé ou hernie",
      "Changement saison été/hiver",
      "Usure rapide des pneus",
    ],
    "permutation-pneus": [
      "Usure différente avant/arrière",
      "Passage été/hiver",
      "Pneus qui sifflent en courbe",
    ],
    "reparation-crevaison": [
      "Pneu qui se dégonfle lentement",
      "Clou ou vis dans le pneu",
      "Pression basse récurrente",
    ],
    "test-batterie": [
      "Démarrage difficile à froid",
      "Clic au contact sans démarrage",
      "Éclairage faible",
      "Voyant batterie allumé",
    ],
    "remplacement-batterie": [
      "Voiture ne démarre plus",
      "Batterie Start-Stop faible",
      "Démarrage lent après immobilisation",
    ],
    "controle-alternateur": [
      "Batterie qui se décharge en roulant",
      "Voyant batterie au tableau de bord",
      "Phares qui faiblissent",
    ],
    "plaquettes-disques": [
      "Grincement au freinage",
      "Pédale molle ou spongieuse",
      "Vibrations au freinage",
      "Distance d'arrêt allongée",
    ],
    "purge-liquide-frein": [
      "Pédale spongieuse",
      "Liquide de frein foncé",
      "Freinage moins efficace",
    ],
    "diagnostic-abs": [
      "Voyant ABS ou ESP allumé",
      "Freinage qui pulse anormalement",
      "ABS actif sur route sèche",
    ],
    embrayage: [
      "Embrayage qui patine",
      "Pédale d'embrayage haute",
      "Grincement à la pédale",
      "Difficulté à passer les vitesses",
    ],
    cardans: [
      "Claquement en braquant",
      "Vibration à l'accélération",
      "Soufflet cardan fendu",
    ],
    "vidange-boite": [
      "Passages de vitesses difficiles",
      "Boîte automatique qui patine",
      "Bruits en rétrogradant",
      "À-coups en conduite",
    ],
    "recharge-clim": [
      "Clim qui ne refroidit plus",
      "Air tiède malgré le froid max",
      "Odeur dans l'habitacle",
      "Clim faible en été",
    ],
    "desinfection-circuit-clim": [
      "Odeur moisi à la clim",
      "Allergies ou air vicié",
      "Après longue période sans clim",
    ],
    "controle-compresseur": [
      "Compresseur clim silencieux",
      "Clim coupée automatiquement",
      "Bruit compresseur au démarrage",
    ],
    debosselage: [
      "Enfoncement portière ou aile",
      "Impact parking sans peinture arrachée",
      "Bosses de grêle",
    ],
    "peinture-localisee": [
      "Rayure profonde visible",
      "Éclat de peinture",
      "Rouille superficielle",
    ],
    "pare-brise-vitrage": [
      "Impact pare-brise",
      "Fissure qui progresse",
      "Bris de glace ou vitre cassée",
    ],
    "retouches-finitions": [
      "Micro-rayures carrosserie",
      "Peinture ternie ou oxydée",
      "Traces de frottement",
    ],
  },

  seoProblems: {
    "recherche-de-panne": [
      { text: "Turbo ou compresseur en panne", url: "/blog/articles/turbo-compresseur-symptomes-panne/" },
      { text: "Vanne EGR encrassée", url: "/blog/articles/vanne-egr-encrassee-symptomes/" },
      { text: "FAP / DPF saturé", url: "/blog/articles/fap-dpf-encrasse-trajets-ville/" },
      { text: "Voyant moteur allumé", url: "/blog/articles/voyant-moteur-allume-que-faire/" },
      { text: "Voiture qui broute à l'accélération", url: "/blog/articles/voiture-broute-acceleration-causes-94/" },
      { text: "Perte de puissance moteur", url: "/mecanique/" },
    ],
    "diagnostic-voyant-moteur": [
      { text: "Codes défaut turbo", url: "/blog/articles/turbo-compresseur-symptomes-panne/" },
      { text: "Défaut vanne EGR", url: "/blog/articles/vanne-egr-encrassee-symptomes/" },
      { text: "Encrassement FAP / DPF", url: "/blog/articles/fap-dpf-encrasse-trajets-ville/" },
      { text: "Catalyseur bouche", url: "/blog/articles/catalyseur-bouche-symptomes-causes/" },
      { text: "Sonde lambda ou injection", url: "/prestations/distribution-injection/" },
    ],
    "decalaminage-moteur": [
      { text: "Vanne EGR encrassée (trajets urbains)", url: "/blog/articles/vanne-egr-encrassee-symptomes/" },
      { text: "FAP saturé en conduite ville", url: "/blog/articles/fap-dpf-encrasse-trajets-ville/" },
      { text: "Turbo encrassé ou grippé", url: "/blog/articles/turbo-compresseur-symptomes-panne/" },
      { text: "Surconsommation et fumée noire", url: "/blog/articles/voiture-broute-acceleration-causes-94/" },
    ],
    "distribution-injection": [
      { text: "Courroie distribution à changer", url: "/blog/articles/courroie-distribution-quand-changer-94/" },
      { text: "Courroie accessoires usée", url: "/blog/articles/courroie-accessoires-symptomes-usure/" },
      { text: "Injecteurs encrassés", url: "/prestations/distribution-injection/" },
      { text: "Perte de puissance moteur", url: "/mecanique/" },
    ],
    embrayage: [
      { text: "Embrayage qui patine en côte", url: "/blog/articles/embrayage-qui-patine-causes/" },
      { text: "Pédale d'embrayage dure ou haute", url: "/prestations/embrayage/" },
      { text: "Bruits à la débrayage", url: "/prestations/embrayage/" },
    ],
    "revision-entretien": [
      { text: "Filtre habitacle / pollen", url: "/blog/articles/filtre-habitacle-pollen-quand-changer/" },
      { text: "Liquide de refroidissement", url: "/blog/articles/liquide-refroidissement-quand-verifier/" },
      { text: "Bougies d'allumage", url: "/blog/articles/bougies-allumage-quand-changer/" },
      { text: "Préparation contrôle technique", url: "/blog/articles/5-points-controle-avant-ct-ivry/" },
    ],
    "vidange-moteur": [
      { text: "Huile moteur usée ou noire", url: "/blog/articles/combien-coute-vidange-voiture/" },
      { text: "Filtre à huile encrassé", url: "/prestations/vidange-moteur/" },
      { text: "Consommation d'huile anormale", url: "/prestations/recherche-de-panne/" },
    ],
    "plaquettes-disques": [
      { text: "Plaquettes usées ou bruyantes", url: "/blog/articles/plaquettes-frein-usure-signaux-a-ne-pas-ignorer/" },
      { text: "Disques voilés ou rayés", url: "/blog/articles/disques-frein-voiles-usure-signes/" },
      { text: "Pédale de frein molle", url: "/blog/articles/freinage-mou-pedale-spongieuse/" },
    ],
    "diagnostic-abs": [
      { text: "Voyant ABS allumé", url: "/blog/articles/voyant-abs-allume-causes-conduite/" },
      { text: "Capteur ABS ou roulement défaillant", url: "/prestations/diagnostic-abs/" },
    ],
    "recharge-clim": [
      { text: "Clim ne refroidit plus", url: "/blog/climatisation-voiture-recharge-ivry/" },
      { text: "Fuite de gaz climatisation", url: "/prestations/controle-compresseur/" },
      { text: "Odeur moisi au démarrage clim", url: "/prestations/desinfection-circuit-clim/" },
    ],
    "remplacement-batterie": [
      { text: "Batterie Start-Stop faible", url: "/blog/articles/batterie-start-stop-usure-prematuree/" },
      { text: "Quand changer la batterie", url: "/blog/articles/batterie-voiture-quand-changer/" },
    ],
    "vidange-boite": [
      { text: "Vidange boîte automatique", url: "/blog/articles/vidange-boite-automatique-quand-faire/" },
      { text: "Passages de vitesses difficiles", url: "/prestations/vidange-boite/" },
    ],
    amortisseurs: [
      { text: "Amortisseurs usés", url: "/blog/articles/amortisseurs-usures-symptomes/" },
      { text: "Géométrie à refaire après choc", url: "/prestations/geometrie/" },
    ],
    geometrie: [
      { text: "Mauvais alignement des roues", url: "/blog/articles/geometrie-roues-signes-mauvais-alignement/" },
      { text: "Volant qui tremble en autoroute", url: "/prestations/geometrie/" },
    ],
    "montage-equilibrage": [
      { text: "Usure pneus anormale", url: "/blog/articles/quand-changer-pneus-usure-securite/" },
      { text: "Pneus été / hiver : quand changer", url: "/blog/articles/pneus-ete-quand-passer-hiver-ile-de-france/" },
    ],
  },

  extraSeoParagraphs: {
    "recherche-de-panne": [
      "Nous investigons les pannes mécaniques et électroniques les plus courantes en diesel et essence : turbo, vanne EGR, FAP, injecteurs, allumage, capteurs et fuites. Diagnostic en atelier à Ivry-sur-Seine (94) avant tout devis.",
    ],
    "diagnostic-voyant-moteur": [
      "Le voyant moteur peut signaler un défaut turbo, une vanne EGR, un FAP colmaté, une sonde ou un problème d'injection. Lecture OBD, contrôle mécanique et explication claire avant réparation.",
    ],
    "decalaminage-moteur": [
      "Le décalaminage complète souvent un entretien ciblé lorsque la vanne EGR, le turbo ou le FAP sont encrassés par des trajets urbains répétés.",
    ],
    "distribution-injection": [
      "Une courroie de distribution fatiguée ou des injecteurs défaillants peuvent provoquer bruit moteur, fumée, surconsommation ou calage — contrôle recommandé avant casse.",
    ],
    embrayage: [
      "Un embrayage usé patine en charge, use prématurément le volant moteur et fatigue la boîte — diagnostic avant remplacement du kit.",
    ],
    "revision-entretien": [
      "Entretien préventif : filtres, bougies, courroie accessoires, liquides et contrôle des points liés au turbo, à l'EGR et au FAP selon le kilométrage et l'usage.",
    ],
    "plaquettes-disques": [
      "Mesure d'usure devant vous : on ne change pas « au forfait » — uniquement plaquettes et/ou disques hors cote, avec contrôle liquide et ABS si voyant associé.",
    ],
    "remplacement-batterie": [
      "Test capacité + circuit de charge avant pose. Batteries AGM/EFB pour Start-Stop quand le véhicule l'exige — enregistrement calculateur si requis par la marque.",
    ],
    "recharge-clim": [
      "Contrôle pressions et étanchéité avant recharge gaz. Si fuite détectée, devis réparation circuit plutôt qu'une recharge temporaire.",
    ],
    "vidange-moteur": [
      "Huile et filtre adaptés à la norme constructeur (ACEA / constructeur). Contrôle fuites visibles et niveaux associés inclus au forfait vidange.",
    ],
    amortisseurs: [
      "Contrôle sur pont : fuite d'amortisseur, coupelles et état des pneus. Remplacement souvent par essieu pour garder l'équilibre du train.",
    ],
    geometrie: [
      "Mesure sur banc : carrossage, parallélisme, chasse selon véhicule. Rapport de mesures avant/après réglage remis au client.",
    ],
    "montage-equilibrage": [
      "Équilibrage électronique et contrôle pression. Usure irrégulière : on propose géométrie plutôt que de remonter des pneus sur un train mal réglé.",
    ],
  },

  extraFaqs: {
    "decalaminage-moteur": [
      {
        question: "Le décalaminage suffit-il si le FAP est saturé ?",
        answer:
          "Pas toujours — selon le niveau d'encrassement, une régénération, un nettoyage ou le remplacement du FAP peut être nécessaire après diagnostic.",
      },
    ],
  },

  /**
   * FAQ complètes (remplacent le template générique TARIFS_FAQ + 3 Q) — top slugs money.
   * Les autres prestations gardent le template + extraFaqs éventuels.
   */
  faqOverrides: {
    "vidange-moteur": [
      {
        question: "Quand faut-il faire une vidange ?",
        answer:
          "Selon le carnet (souvent 10–15 000 km ou 1 an) ou dès que l'huile est noire, le niveau baisse ou le voyant entretien s'allume. Trajets urbains : plutôt le bas de fourchette.",
      },
      {
        question: "Combien coûte une vidange à Ivry ?",
        answer:
          "Le montant dépend de l'huile homologuée (viscosité, norme constructeur) et du filtre. Grille indicative sur /tarifs/ — devis ferme après identification du véhicule.",
      },
      {
        question: "Vidange seule ou révision complète ?",
        answer:
          "La vidange change huile + filtre et contrôle les niveaux. La révision ajoute filtres, points sécurité et opérations carnet. On vous oriente selon l'échéance réelle.",
      },
    ],
    "plaquettes-disques": [
      {
        question: "Comment savoir si les plaquettes sont usées ?",
        answer:
          "Grincement métallique, sifflement, pédale molle, vibrations ou voyant frein : on mesure l'épaisseur à l'atelier avant de décider du remplacement.",
      },
      {
        question: "Combien coûte un changement de plaquettes ?",
        answer:
          "Selon essieu (AV/AR), marque et état des disques. Indicatif sur /tarifs/ et exemples /exemples/prix-plaquettes-frein/ — devis écrit après mesure d'usure, sans forfait opaque.",
      },
      {
        question: "Faut-il toujours changer les disques avec les plaquettes ?",
        answer:
          "Non. On remplace les disques s'ils sont hors cote, voilés ou trop rayés. Sinon plaquettes seules + contrôle liquide de frein.",
      },
    ],
    "remplacement-batterie": [
      {
        question: "Quand changer la batterie ?",
        answer:
          "Démarrage lent, cliquetis, voyants au contact ou batterie de plus de 4–5 ans : on teste capacité et circuit de charge avant de poser une neuve.",
      },
      {
        question: "Combien coûte un changement de batterie ?",
        answer:
          "Selon technologie (plomb, AGM, EFB Start-Stop) et véhicule. Voir /tarifs/ et /blog/articles/prix-changement-batterie-94/ — devis après test, pose souvent le jour même.",
      },
      {
        question: "Testez-vous l'alternateur avant de remplacer ?",
        answer:
          "Oui. Une batterie neuve sur un alternateur défaillant se décharge à nouveau — on contrôle charge et démarreur si besoin.",
      },
    ],
    "distribution-injection": [
      {
        question: "Quand changer la courroie de distribution ?",
        answer:
          "Selon intervalle constructeur (km ou années, le premier atteint). Bruit de claquement ou historique inconnu : contrôle recommandé avant casse moteur.",
      },
      {
        question: "Combien coûte un kit distribution ?",
        answer:
          "Variable selon moteur (courroie/chaîne, pompe à eau incluse ou non). Indicatif blog /blog/articles/prix-kit-distribution-94/ — devis ferme après identification du kit adapté.",
      },
      {
        question: "Pourquoi un devis avant démontage ?",
        answer:
          "Le kit et la main-d'œuvre dépendent du moteur. On confirme la référence et le périmètre (pompe à eau, galets, tensionneur) avant intervention.",
      },
    ],
    "recharge-clim": [
      {
        question: "Pourquoi la clim ne refroidit plus ?",
        answer:
          "Manque de gaz, fuite, filtre habitacle saturé ou compresseur faible. On mesure les pressions avant toute recharge — remplir un circuit fuyant ne tient pas.",
      },
      {
        question: "Combien coûte une recharge clim ?",
        answer:
          "Selon gaz (R134a / R1234yf) et état du circuit. Voir /tarifs/ et /blog/articles/prix-recharge-climatisation-94/ — devis après contrôle d'étanchéité.",
      },
      {
        question: "Recharge seule ou réparation ?",
        answer:
          "Si fuite ou compresseur HS, on chiffre la réparation circuit. Sinon recharge + contrôle performance. Voir aussi /reparation-climatisation-ivry/.",
      },
    ],
    "diagnostic-voyant-moteur": [
      {
        question: "Que faire si le voyant moteur s'allume ?",
        answer:
          "Évitez de rouler longtemps sans diagnostic, surtout s'il clignote. On lit les codes OBD, on explique la cause (sonde, turbo, EGR, FAP…) et on chiffre avant réparation.",
      },
      {
        question: "Combien coûte un diagnostic voyant ?",
        answer:
          "Un diagnostic coûte 50 à 100 €. Il est offert si les réparations sont faites chez RED-K MOTORS le jour même. Grille /tarifs/. Le coût de réparation est séparé et validé après diagnostic.",
      },
      {
        question: "Le voyant peut-il venir du turbo ou de l'EGR ?",
        answer:
          "Oui, surtout en diesel urbain. On isole le défaut avant de proposer décalaminage, nettoyage ou remplacement.",
      },
    ],
    amortisseurs: [
      {
        question: "Quels signes d'amortisseurs usés ?",
        answer:
          "Sauts sur dos-d'âne, tenue floue, bruits de suspension, usure pneus irrégulière. Contrôle sur pont recommandé avant long trajet.",
      },
      {
        question: "Combien coûte un changement d'amortisseurs ?",
        answer:
          "Selon essieu et modèle (souvent par paire AV ou AR). Devis après inspection — voir aussi /blog/articles/amortisseurs-usures-symptomes/.",
      },
      {
        question: "Faut-il refaire la géométrie après ?",
        answer:
          "Souvent oui après remplacement suspension ou triangles — on le propose au devis si nécessaire.",
      },
    ],
    embrayage: [
      {
        question: "Comment reconnaître un embrayage usé ?",
        answer:
          "Patinage en côte, régime qui monte sans accélérer, pédale haute ou grincement au débrayage. Diagnostic avant remplacement du kit.",
      },
      {
        question: "Combien coûte un changement d'embrayage ?",
        answer:
          "Kit + main-d'œuvre selon boîte et véhicule. Indicatif /blog/articles/prix-changement-embrayage-94/ — devis ferme après inspection (volant moteur inclus ou non).",
      },
      {
        question: "Peut-on seulement changer le disque ?",
        answer:
          "Rarement pertinent : on remplace en général le kit complet (disque, mécanisme, butée) pour éviter une seconde ouverture de boîte.",
      },
    ],
    "revision-entretien": [
      {
        question: "Que comprend une révision constructeur ?",
        answer:
          "Opérations du carnet : vidange, filtres, niveaux, points sécurité et contrôles d'usure. On précise ce qui est dû maintenant vs ce qui peut attendre.",
      },
      {
        question: "Combien coûte une révision ?",
        answer:
          "Selon kilométrage et opérations prévues (petite / grande révision). Grille /tarifs/ — devis après lecture carnet et identification véhicule.",
      },
      {
        question: "La garantie constructeur est-elle préservée ?",
        answer:
          "Oui si pièces et fluides conformes et traçabilité OK. Garage indépendant autorisé — voir aussi nos guides révision garantie.",
      },
    ],
    "montage-equilibrage": [
      {
        question: "Combien de temps pour monter des pneus ?",
        answer:
          "En général dans la journée sur rendez-vous. Prévenez avec la dimension (ex. 205/55 R16) pour préparer le créneau.",
      },
      {
        question: "Combien coûte un montage / équilibrage ?",
        answer:
          "Selon nombre de pneus et services (valve, équilibrage, géométrie). Voir /tarifs/ et /blog/articles/prix-changement-pneus-94/ — devis au modèle.",
      },
      {
        question: "Fournissez-vous les pneus ?",
        answer:
          "Oui selon stock, ou montage de vos pneus. Contrôle usure et pression inclus ; parallélisme si le volant tire.",
      },
    ],
    geometrie: [
      {
        question: "Quand faire une géométrie / parallélisme ?",
        answer:
          "Volant qui tire, usure pneu en bordure, vibrations après choc ou montage pneus. Contrôle recommandé aussi après travaux suspension.",
      },
      {
        question: "Combien coûte un réglage géométrie ?",
        answer:
          "Selon train (AV / AV+AR) et véhicule. Indicatif /blog/articles/prix-geometrie-parallelisme-94/ — devis après mesure sur banc.",
      },
      {
        question: "La géométrie suffit-elle si les pneus sont usés ?",
        answer:
          "Si l'usure est trop avancée, on remplace d'abord les pneus puis on règle — sinon le réglage ne tient pas.",
      },
    ],
    "recherche-de-panne": [
      {
        question: "Comment se déroule une recherche de panne ?",
        answer:
          "Écoute des symptômes, tests atelier (OBD, mesures), identification de la cause puis devis avant démontage ou remplacement.",
      },
      {
        question: "Combien coûte une recherche de panne ?",
        answer:
          "Temps diagnostic selon complexité — voir grille /tarifs/. Le devis réparation est séparé et validé ensuite.",
      },
      {
        question: "Diagnostiquez-vous turbo, vanne EGR et FAP ?",
        answer:
          "Oui — pannes fréquentes en diesel urbain. On confirme la cause avant de chiffrer nettoyage, régénération ou remplacement.",
      },
    ],
    "pre-controle-technique": [
      {
        question: "Pourquoi un pré-contrôle technique ?",
        answer:
          "Pour corriger freins, éclairage, pneus, pollution et points de rejet fréquents avant le CT officiel — évite une contre-visite.",
      },
      {
        question: "Combien coûte un pré-CT ?",
        answer:
          "Forfait contrôle + devis des corrections. Indicatif /blog/articles/prix-pre-controle-technique-ivry/ — pas de réparation sans votre accord.",
      },
      {
        question: "Corrigez-vous les défauts sur place ?",
        answer:
          "Oui quand c'est possible (ampoules, freins, niveaux…). Travaux plus lourds chiffrés au devis avant intervention.",
      },
    ],
    "diagnostic-abs": [
      {
        question: "Que signifie un voyant ABS allumé ?",
        answer:
          "Défaut capteur, connectique, unité hydraulique ou roue. Les freins de base fonctionnent souvent, mais l'assistance ABS peut être coupée — diagnostic recommandé.",
      },
      {
        question: "Combien coûte un diagnostic ABS ?",
        answer:
          "Lecture codes + contrôle capteurs selon /tarifs/. Réparation (capteur, faisceau…) chiffrée séparément après identification.",
      },
      {
        question: "Peut-on rouler avec le voyant ABS ?",
        answer:
          "À éviter sur route glissante. Passez à l'atelier pour lecture codes — voir aussi /voyant-abs-allume-94/.",
      },
    ],
    "purge-liquide-frein": [
      {
        question: "Quand purger le liquide de frein ?",
        answer:
          "Tous les 2 ans environ, ou si le liquide est foncé / la pédale spongieuse. L'humidité réduit l'efficacité au freinage appuyé.",
      },
      {
        question: "Combien coûte une purge de liquide de frein ?",
        answer:
          "Forfait main-d'œuvre + liquide adapté. Voir /tarifs/ — devis rapide après contrôle niveau et état du circuit.",
      },
      {
        question: "La purge remplace-t-elle un changement de plaquettes ?",
        answer:
          "Non. La purge entretient le circuit hydraulique ; plaquettes/disques sont un autre poste. On contrôle les deux si symptômes mêlés.",
      },
    ],
    "diagnostic-electronique": [
      {
        question: "Que couvre un diagnostic électronique ?",
        answer:
          "Lecture codes OBD, contrôle capteurs, actionneurs et réseau CAN — explication claire avant toute réparation mécanique ou électrique.",
      },
      {
        question: "Combien coûte un diagnostic électronique ?",
        answer:
          "50 à 100 €. Offert si les réparations sont faites chez RED-K MOTORS le jour même. Grille sur /tarifs/.",
      },
      {
        question: "Différence avec le diagnostic voyant moteur ?",
        answer:
          "Le voyant moteur cible les défauts moteur/antipollution ; l'électronique élargit aux ABS, airbags, BSI, confort — selon symptômes.",
      },
    ],
    "diagnostic-securite": [
      {
        question: "Que comprend un check-up sécurité ?",
        answer:
          "Freins, pneus, éclairage, niveaux, suspension visible et points CT fréquents — rapport avant long trajet ou contre-visite.",
      },
      {
        question: "Combien coûte un diagnostic sécurité ?",
        answer:
          "Forfait contrôle sur /tarifs/ — devis séparé si des réparations sont nécessaires (plaquettes, ampoules, géométrie…).",
      },
      {
        question: "Utile avant le contrôle technique ?",
        answer:
          "Oui — complète le pré-CT : on identifie les refus probables (freins, pneus, pollution, éclairage) avant le passage officiel.",
      },
    ],
    "changement-bougies": [
      {
        question: "Quand changer les bougies d'allumage ?",
        answer:
          "Selon carnet (souvent 30–60 000 km) ou ratés, démarrage difficile, surconsommation — contrôle électrodes en atelier.",
      },
      {
        question: "Combien coûte un changement de bougies ?",
        answer:
          "Selon nombre de cylindres et type (iridium, platine). Voir /tarifs/ — devis après identification moteur.",
      },
      {
        question: "Bougies seules ou bobines aussi ?",
        answer:
          "On teste bobines et faisceaux si ratés persistent — pas de remplacement bobine sans diagnostic.",
      },
    ],
    "filtre-habitacle": [
      {
        question: "Quand changer le filtre d'habitacle ?",
        answer:
          "Tous les 12–24 mois ou odeur moisi, buée lente, allergies — surtout si trajets ville et parking poussiéreux.",
      },
      {
        question: "Combien coûte un filtre habitacle ?",
        answer:
          "Pièce + pose selon modèle (filtre pollen ou charbon actif). Grille /tarifs/ — souvent rapide sans immobilisation longue.",
      },
      {
        question: "Lié à la climatisation ?",
        answer:
          "Oui — filtre encrassé réduit le débit d'air. À coupler avec recharge ou désinfection si odeur persistante.",
      },
    ],
    "liquide-refroidissement": [
      {
        question: "Quand contrôler le liquide de refroidissement ?",
        answer:
          "À chaque entretien ou dès surchauffe, fuite, voyant température — niveau et couleur à vérifier régulièrement.",
      },
      {
        question: "Combien coûte un contrôle / remplissage ?",
        answer:
          "Complément niveau souvent inclus au contrôle ; vidange circuit selon /tarifs/ si liquide usé ou mélange inadapté.",
      },
      {
        question: "Faut-il purger tout le circuit ?",
        answer:
          "Si liquide foncé, contamination huile/eau ou remplacement radiateur — purge complète recommandée avec liquide homologué.",
      },
    ],
    injecteurs: [
      {
        question: "Comment savoir si les injecteurs sont encrassés ?",
        answer:
          "Ratés, broute, fumée noire, perte de puissance ou surconsommation — test pression et équilibrage en atelier.",
      },
      {
        question: "Combien coûte un nettoyage injecteurs ?",
        answer:
          "Nettoyage ultrason ou additif selon diagnostic — devis après lecture codes et essai. Voir /tarifs/.",
      },
      {
        question: "Remplacement ou nettoyage ?",
        answer:
          "Nettoyage si encrassement ; remplacement si fuite, résistance hors spec ou injecteur bloqué — chiffré au cas par cas.",
      },
    ],
    "vanne-egr": [
      {
        question: "Symptômes vanne EGR encrassée ?",
        answer:
          "Perte de puissance, ratés, voyant moteur, fumée — fréquent en diesel urbain (trajets courts).",
      },
      {
        question: "Combien coûte un nettoyage / remplacement EGR ?",
        answer:
          "Nettoyage si récupérable, sinon remplacement pièce + recalage. Devis après diagnostic — voir aussi décalaminage.",
      },
      {
        question: "Peut-on rouler avec une EGR défaillante ?",
        answer:
          "Court terme parfois, mais risque mode dégradé et refus antipollution — intervention recommandée rapidement.",
      },
    ],
    "courroie-accessoires": [
      {
        question: "Quand changer la courroie d'accessoires ?",
        answer:
          "Usure visible, bruit de sifflement, fissures ou intervalle constructeur — distincte de la courroie de distribution.",
      },
      {
        question: "Combien coûte une courroie accessoires ?",
        answer:
          "Courroie + galets tendeurs selon moteur. Voir /tarifs/ — devis ferme après inspection (alternateur, direction assistée).",
      },
      {
        question: "Que se passe-t-il si elle casse ?",
        answer:
          "Perte alternateur, direction assistée et parfois surchauffe — immobilisation immédiate. Mieux vaut anticiper au bruit.",
      },
    ],
    "decalaminage-moteur": [
      {
        question: "Qu'est-ce que le décalaminage moteur ?",
        answer:
          "Nettoyage des dépôts (admission, soupapes, FAP/EGR selon méthode) pour retrouver puissance et réduire fumée.",
      },
      {
        question: "Combien coûte un décalaminage ?",
        answer:
          "Selon méthode (hydrogène, additifs, démontage) et motorisation. Devis après diagnostic — pas de forfait unique.",
      },
      {
        question: "Pour qui est-ce utile ?",
        answer:
          "Diesel urbain, véhicule qui broute, FAP/EGR encrassés — après confirmation que la cause n'est pas mécanique (turbo, injecteurs).",
      },
    ],
    "coupelles-triangles": [
      {
        question: "Signes de coupelles ou triangles usés ?",
        answer:
          "Claquement en négociation, jeu direction, usure pneu intérieur — contrôle sur pont avec géométrie si besoin.",
      },
      {
        question: "Combien coûte le remplacement ?",
        answer:
          "Selon essieu et pièces (coupelle, triangle, rotule). Devis écrit — géométrie souvent recommandée après travaux.",
      },
      {
        question: "Une seule pièce ou le kit ?",
        answer:
          "On remplace ce qui a du jeu mesurable — par paire si usure symétrique pour éviter un déséquilibre.",
      },
    ],
    "kit-roulement-arriere": [
      {
        question: "Comment reconnaître un roulement arrière HS ?",
        answer:
          "Grondement qui augmente avec la vitesse, jeu roue au sol, ABS erratique — test rotation libre en atelier.",
      },
      {
        question: "Combien coûte un roulement arrière ?",
        answer:
          "Kit roulement + main-d'œuvre par roue. Voir /tarifs/ — on contrôle aussi frein à tambour/disque côté roue.",
      },
      {
        question: "Faut-il changer les deux côtés ?",
        answer:
          "Pas obligatoire, mais recommandé si kilométrage élevé ou bruit des deux côtés — devis au diagnostic.",
      },
    ],
    "rotule-direction": [
      {
        question: "Symptômes rotule de direction usée ?",
        answer:
          "Jeu au volant, claquement sur bosses, usure pneu en biais — contrôle sécurité avant CT.",
      },
      {
        question: "Combien coûte une rotule de direction ?",
        answer:
          "Pièce + parallélisme si démontage train AV. Grille /tarifs/ — devis après mesure du jeu.",
      },
      {
        question: "Rotule seule ou crémaillère ?",
        answer:
          "On isole la source du jeu — rotule externe/interne ou crémaillère — avant de chiffrer la bonne réparation.",
      },
    ],
    "permutation-pneus": [
      {
        question: "Pourquoi permuter les pneus ?",
        answer:
          "Usure plus homogène avant/arrière, surtout sur traction ou gros kilométrage autoroute — prolonge la durée de vie.",
      },
      {
        question: "Combien coûte une permutation ?",
        answer:
          "Forfait main-d'œuvre + contrôle pression/usure. Voir /tarifs/ — souvent couplé à équilibrage si vibrations.",
      },
      {
        question: "À quelle fréquence ?",
        answer:
          "Tous les 10–15 000 km ou à chaque changement saison — selon usure mesurée en atelier.",
      },
    ],
    "reparation-crevaison": [
      {
        question: "Peut-on réparer une crevaison ?",
        answer:
          "Oui si perforation dans la bande de roulement et pas sur flanc — réparation temporaire ou définitive selon norme.",
      },
      {
        question: "Combien coûte une réparation crevaison ?",
        answer:
          "Forfait réparation + contrôle pression. Si flanc abîmé ou hernie : remplacement pneu recommandé — devis clair.",
      },
      {
        question: "Rouler avec une réparation ?",
        answer:
          "Réparation homologuée OK pour usage normal ; gonfleur de secours ou roue spare : vitesse et distance limitées.",
      },
    ],
    "test-batterie": [
      {
        question: "Quand tester la batterie ?",
        answer:
          "Démarrage lent, voyant batterie, véhicule immobilisé ou avant hiver — test capacité + charge alternateur.",
      },
      {
        question: "Combien coûte un test batterie ?",
        answer:
          "Souvent inclus au diagnostic atelier — voir /tarifs/. Remplacement chiffré séparément si capacité insuffisante.",
      },
      {
        question: "Test seul ou remplacement direct ?",
        answer:
          "On teste d'abord charge et démarreur — une batterie neuve sur alternateur HS se décharge à nouveau.",
      },
    ],
    "controle-alternateur": [
      {
        question: "Signes alternateur défaillant ?",
        answer:
          "Batterie qui se décharge en roulant, voyant batterie, phares qui faiblissent — test charge au ralenti et régime.",
      },
      {
        question: "Combien coûte un contrôle alternateur ?",
        answer:
          "Diagnostic charge sur /tarifs/ — remplacement alternateur chiffré après confirmation (courroie accessoires incluse ou non).",
      },
      {
        question: "Alternateur ou batterie ?",
        answer:
          "Test croisé batterie/charge/démarreur — on identifie la cause avant de remplacer quoi que ce soit.",
      },
    ],
    demarreur: [
      {
        question: "Symptômes démarreur HS ?",
        answer:
          "Clic au contact sans démarrage, démarreur qui tourne à vide, odeur électrique — distinct de batterie faible.",
      },
      {
        question: "Combien coûte un démarreur ?",
        answer:
          "Pièce reconditionnée ou neuve + pose selon moteur. Devis après test batterie et alimentation — voir /tarifs/.",
      },
      {
        question: "Démarreur ou contacteur ?",
        answer:
          "Parfois le relais/contacteur de démarreur — diagnostic électrique avant remplacement du moteur de démarrage.",
      },
    ],
    cardans: [
      {
        question: "Comment reconnaître un cardan usé ?",
        answer:
          "Claquement en braquage à fond, vibration accélération, soufflette graisse visible — contrôle transmission.",
      },
      {
        question: "Combien coûte un cardan ?",
        answer:
          "Cardan complet ou tripode selon modèle (traction). Voir /tarifs/ — devis après essai et levée véhicule.",
      },
      {
        question: "Un cardan ou la paire ?",
        answer:
          "On remplace le côté défectueux ; contrôle du second si kilométrage élevé ou bruit bilatéral.",
      },
    ],
    "vidange-boite": [
      {
        question: "Quand vidanger la boîte automatique ?",
        answer:
          "Selon carnet constructeur ou si à-coups, patinage, odeur brûlé — boîte mal entretenue coûte cher.",
      },
      {
        question: "Combien coûte une vidange boîte auto ?",
        answer:
          "Partielle ou intégrale selon boîte et méthode. Devis au modèle — voir /blog/articles/vidange-boite-automatique-quand-faire/.",
      },
      {
        question: "Vidange boîte manuelle aussi ?",
        answer:
          "Intervalle plus long mais huile boîte usée abîme synchroniseurs — on vérifie niveau et couleur au diagnostic.",
      },
    ],
    "desinfection-circuit-clim": [
      {
        question: "Pourquoi désinfecter la climatisation ?",
        answer:
          "Odeur moisi, bactéries dans évaporateur, allergie — traitement habitacle + filtre si encrassé.",
      },
      {
        question: "Combien coûte une désinfection clim ?",
        answer:
          "Forfait traitement + contrôle débit. Voir /tarifs/ — souvent après recharge si air tiède ou odeur persistante.",
      },
      {
        question: "Désinfection ou recharge seule ?",
        answer:
          "Odeur = désinfection ; air chaud = recharge/fuite d'abord. On cible la cause avant de facturer les deux.",
      },
    ],
    "controle-compresseur": [
      {
        question: "Signes compresseur clim faible ?",
        answer:
          "Clim tiède malgré recharge, bruit compresseur, embrayage qui ne coupe plus — test pressions circuit.",
      },
      {
        question: "Combien coûte un contrôle compresseur ?",
        answer:
          "Diagnostic clim sur /tarifs/ — remplacement compresseur chiffré séparément (souvent avec déshydrateur).",
      },
      {
        question: "Compresseur ou fuite seulement ?",
        answer:
          "On recherche fuite avant gros poste — remplir un circuit fuyant ne tient pas. Voir /reparation-climatisation-ivry/.",
      },
    ],
    debosselage: [
      {
        question: "Qu'est-ce que le débosselage sans peinture ?",
        answer:
          "Redresser un enfoncement sans repeindre — idéal grêle, coups de portière si la laque n'est pas fissurée.",
      },
      {
        question: "Combien coûte un débosselage ?",
        answer:
          "Selon nombre de bosses, accessibilité, taille. Devis photo WhatsApp possible — voir /blog/articles/debosselage-sans-peinture-dsp/.",
      },
      {
        question: "DSP ou carrosserie peinture ?",
        answer:
          "DSP si tôle intacte ; peinture si rayure profonde ou laque écaillée — on oriente au diagnostic visuel.",
      },
    ],
    "peinture-localisee": [
      {
        question: "Peinture localisée : dans quels cas ?",
        answer:
          "Rayure profonde, éclat, aile ou pare-chocs abîmé — retouche zone limitée vs élément complet selon étendue.",
      },
      {
        question: "Combien coûte une retouche peinture ?",
        answer:
          "Variable selon panneau et préparation. Devis après photos ou inspection — voir /blog/articles/peinture-localisee-retouche-carrosserie/.",
      },
      {
        question: "Retouche visible ou invisible ?",
        answer:
          "On vise la meilleure fusion possible ; couleur et finition validées avant travaux — nuancier constructeur.",
      },
    ],
    "pare-brise-vitrage": [
      {
        question: "Réparer ou remplacer un pare-brise ?",
        answer:
          "Impact hors champ de vision et < pièce de monnaie : réparation possible. Fissure ou capteur : remplacement.",
      },
      {
        question: "Combien coûte un pare-brise ?",
        answer:
          "Exemple /exemples/prix-pare-brise/ — franchise bris de glace offerte + jusqu'à 150 € selon dossier assurance.",
      },
      {
        question: "Combien de temps pour le remplacement ?",
        answer:
          "Souvent une demi-journée — collage séchage inclus. Photo WhatsApp pour premier avis avant RDV.",
      },
    ],
    "retouches-finitions": [
      {
        question: "Retouches finitions : quels travaux ?",
        answer:
          "Petites rayures, éclats de peinture, finition après réparation — polish ou retouche localisée.",
      },
      {
        question: "Combien coûte une retouche finition ?",
        answer:
          "Selon surface et préparation. Devis après inspection — couplé carrosserie si choc plus important.",
      },
      {
        question: "Différence avec peinture localisée ?",
        answer:
          "Finitions = léger ; peinture localisée = panneau partiel. On choisit la méthode la moins invasive possible.",
      },
    ],
  },

  /** Enrichissement des hubs landingPages (lpKey) */
  hubs: {
    mecanique: {
      symptoms: [
        "Turbo ou compresseur bruyant",
        "Vanne EGR encrassée",
        "FAP / DPF colmaté",
        "Perte de puissance",
        "Embrayage qui patine",
        "Courroie distribution",
        "Voyant moteur allumé",
        "Surconsommation carburant",
      ],
      seoProblems: [
        { text: "Turbo en panne — sifflement ou fumée bleue", url: "/blog/articles/turbo-compresseur-symptomes-panne/" },
        { text: "Vanne EGR encrassée", url: "/blog/articles/vanne-egr-encrassee-symptomes/" },
        { text: "FAP saturé (trajets ville)", url: "/blog/articles/fap-dpf-encrasse-trajets-ville/" },
        { text: "Courroie de distribution", url: "/blog/articles/courroie-distribution-quand-changer-94/" },
        { text: "Embrayage qui patine", url: "/blog/articles/embrayage-qui-patine-causes/" },
        { text: "Voiture qui broute", url: "/blog/articles/voiture-broute-acceleration-causes-94/" },
        { text: "Voyant moteur", url: "/blog/articles/voyant-moteur-allume-que-faire/" },
        { text: "Catalyseur bouche", url: "/blog/articles/catalyseur-bouche-symptomes-causes/" },
      ],
      extraSeoParagraphs: [
        "Atelier mécanique multimarque à Ivry-sur-Seine : nous traitons turbo, vanne EGR, FAP, injecteurs, distribution, embrayage, boîte automatique, suspension et recherche de panne — toujours avec devis écrit avant travaux.",
      ],
      extraFaqs: [
        {
          question: "Intervenez-vous sur turbo, EGR et FAP ?",
          answer:
            "Oui — diagnostic complet en atelier, identification de la cause (encrassement, fuite, capteur, usure) et devis avant réparation.",
        },
      ],
    },
    diagnostic: {
      symptoms: [
        "Voyant moteur orange ou rouge",
        "Voiture en mode dégradé",
        "Perte de puissance",
        "Codes défaut turbo / EGR",
        "Ratés ou à-coups",
        "Voiture qui ne démarre plus",
      ],
      seoProblems: [
        { text: "Voyant moteur allumé", url: "/blog/articles/voyant-moteur-allume-que-faire/" },
        { text: "Diagnostic turbo", url: "/blog/articles/turbo-compresseur-symptomes-panne/" },
        { text: "Défaut vanne EGR", url: "/blog/articles/vanne-egr-encrassee-symptomes/" },
        { text: "Problème FAP / DPF", url: "/blog/articles/fap-dpf-encrasse-trajets-ville/" },
        { text: "Voyant ABS", url: "/blog/articles/voyant-abs-allume-causes-conduite/" },
        { text: "Prix diagnostic auto 94", url: "/blog/articles/prix-diagnostic-auto-94/" },
      ],
      extraSeoParagraphs: [
        "Diagnostic valise multimarques + contrôle mécanique : nous identifions les causes fréquentes (turbo, EGR, FAP, injecteurs, allumage, capteurs) et vous remettons un devis clair avant toute réparation.",
      ],
    },
    freinage: {
      seoProblems: [
        { text: "Plaquettes usées", url: "/blog/articles/plaquettes-frein-usure-signaux-a-ne-pas-ignorer/" },
        { text: "Disques voilés", url: "/blog/articles/disques-frein-voiles-usure-signes/" },
        { text: "Pédale molle", url: "/blog/articles/freinage-mou-pedale-spongieuse/" },
        { text: "Voyant ABS", url: "/blog/articles/voyant-abs-allume-causes-conduite/" },
      ],
    },
    revision: {
      symptoms: [
        "Vidange ou révision à échéance",
        "Voyant entretien ou huile",
        "Climatisation faible",
        "Filtres à remplacer",
        "Préparation contrôle technique",
      ],
      seoProblems: [
        { text: "Révision 60 000 km", url: "/blog/articles/revision-60000-km-checklist/" },
        { text: "Vidange moteur", url: "/blog/articles/combien-coute-vidange-voiture/" },
        { text: "Filtre habitacle", url: "/blog/articles/filtre-habitacle-pollen-quand-changer/" },
        { text: "Contrôle avant CT", url: "/blog/articles/5-points-controle-avant-ct-ivry/" },
        { text: "Recharge climatisation", url: "/blog/climatisation-voiture-recharge-ivry/" },
      ],
    },
    pneumatiques: {
      symptoms: [
        "Usure irrégulière des pneus",
        "Volant qui tire",
        "Vibrations à haute vitesse",
        "Pneus été / hiver à monter",
      ],
      seoProblems: [
        { text: "Usure pneus anormale", url: "/blog/articles/quand-changer-pneus-usure-securite/" },
        { text: "Géométrie / parallélisme", url: "/blog/articles/geometrie-roues-signes-mauvais-alignement/" },
        { text: "Pneus été / hiver", url: "/blog/articles/pneus-ete-quand-passer-hiver-ile-de-france/" },
      ],
    },
    carrosserie: {
      symptoms: [
        "Rayure ou enfoncement",
        "Peinture écaillée",
        "Impact pare-brise",
        "Dégâts après accrochage",
      ],
      seoProblems: [
        { text: "Rayure carrosserie", url: "/blog/articles/rayure-carrosserie-quand-reparer/" },
        { text: "Après un accident", url: "/blog/articles/que-faire-apres-accident-carrosserie/" },
      ],
    },
    vidange: {
      symptoms: [
        "Vidange prévue au carnet",
        "Huile sombre ou consommation",
        "Voyant entretien",
        "Moteur bruyant au démarrage",
      ],
      seoProblems: [
        { text: "Combien coûte une vidange", url: "/blog/articles/combien-coute-vidange-voiture/" },
      ],
    },
    "pare-brise": {
      symptoms: [
        "Impact ou éclat sur le pare-brise",
        "Fissure qui progresse",
        "Vitre latérale cassée",
        "Buée ou infiltration d'eau",
      ],
    },
  },
};
