/**
 * Pages SEO « exemple concret » — /exemples/prix-…/
 * 8 pages génériques (par prestation) + générées modèle × prestation.
 * Hors navigation site, indexées via sitemap.xml.
 * published: false sur une entrée manuelle = pas de page.
 */
const DATE = "2026-07-07";

const SEGMENT_LABEL = {
  citadine: "citadine",
  compacte: "compacte",
  suv: "SUV",
  premium: "berline premium",
  utilitaire: "utilitaire",
};

/** Intro unique par modèle (évite le clone du bloc pain/solution générique). */
function buildModelLead(model, serviceKey, service) {
  const veh = `${model.brand} ${model.model}`;
  const seg = SEGMENT_LABEL[model.segment] || "véhicule";
  const yr = model.yearRange;

  const byService = {
    freinage: `Freinage sur ${veh} (${yr}) : le poids du ${seg} et l'usage ville influencent l'usure — on mesure plaquettes et disques avant devis.`,
    vidange: `${veh} : vidange selon carnet (${yr}), huile homologuée et filtre adaptés au moteur.`,
    distribution: `Distribution ${veh} (${yr})${model.motorNote ? ` — ${model.motorNote}` : ""} : intervalle constructeur à respecter avant casse.`,
    pneus: `Pneus ${veh}${model.tireSize ? ` — dimension fréquente ${model.tireSize}` : ""} : montage, équilibrage et contrôle pression à Ivry.`,
    clim: `Climatisation ${veh} (${yr}) : recharge après test d'étanchéité — gaz R134a ou R1234yf selon millésime.`,
    embrayage: `Embrayage ${veh} (${seg}, ${yr}) : kit complet souvent recommandé — diagnostic patinage avant chiffrage.`,
    batterie: `Batterie ${veh} (${yr}) : type plomb, AGM ou EFB Start-Stop à confirmer avant pose.`,
    "pare-brise": `Pare-brise ${veh} (${seg}) : impact réparable ou remplacement selon zone — capteurs pluie/caméra à vérifier.`,
  };

  return (
    byService[serviceKey] ||
    `${service.serviceLabel} sur ${veh} (${seg}, ${yr}) : exemple indicatif à Ivry — devis ferme après inspection atelier.`
  );
}

const DIAGNOSTIC_OFFERT = "diagnostic 50–100 €, offert si les réparations sont faites le jour même";

/** Copy SEO + psycho émotionnel — pages génériques uniquement */
/** Libellés courts pour titles SEO (≤65 car. avec marque/modèle). */
const SHORT_SERVICE = {
  "pare-brise": "pare-brise",
  distribution: "courroie distribution",
  freinage: "plaquettes frein",
  vidange: "vidange",
  pneus: "montage pneus",
  clim: "recharge clim",
  embrayage: "embrayage",
  batterie: "batterie",
};

function clampTitle(str, max = 65) {
  const clean = String(str || "")
    .replace(/\s+/g, " ")
    .trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/[·,\s/-]+$/u, "").trim()}…`;
}

const GENERIC_SEO = {
  "pare-brise": {
    title: "Prix pare-brise · franchise offerte + 150 € | Ivry",
    metaDescription:
      "Prix pare-brise voiture : impact ou remplacement ? Franchise offerte + jusqu'à 150 € à Ivry. Diagnostic 50–100 € · devis · ☎ 06 48 74 56 68.",
    searchQuery: "Prix pare-brise voiture",
    heroTitle: "Prix pare-brise voiture : combien ça coûte vraiment ?",
    problemTitle: "Impact, éclat ou fissure : la mauvaise surprise arrive souvent au devis",
    problemLead:
      "Un pare-brise abîmé, c'est une contrainte immédiate : contrôle technique refusé, visibilité réduite, propagation de la fissure sous les nids-de-poule. Et la facture grimpe vite dès qu'il y a capteur de pluie, caméra ou vitrage athermique.",
    painPoints: [
      "Peur d'une facture à 500 € ou plus sans solution claire",
      "Doute : réparer l'impact ou tout remplacer ?",
      "Stress assurance : franchise, dossier, immobilisation du véhicule",
      "Peur d'attendre des semaines sans vitre de rechange",
    ],
    solutionTitle: "Chez RED-K MOTORS : on clarifie avant de facturer",
    solutionLead:
      "Photo WhatsApp pour un premier avis, inspection sur place et devis ferme. Sur remplacement : franchise bris de glace offerte + jusqu'à 150 € par l'atelier, avec accompagnement dossier assurance. Diagnostic 50–100 €, offert si réparation le jour même.",
  },
  distribution: {
    title: "Prix courroie distribution · 450–990 € | Ivry",
    metaDescription:
      "Prix courroie de distribution : 450–990 € indicatif à Ivry. Casse moteur si on attend. Diagnostic 50–100 € · devis · ☎ 06 48 74 56 68.",
    searchQuery: "Prix courroie de distribution",
    heroTitle: "Prix courroie de distribution : le coût de l'attente est bien plus élevé",
    problemTitle: "Courroie en retard : une réparation qui peut tout faire basculer",
    problemLead:
      "La distribution, c'est la réparation qu'on repousse… jusqu'au jour où le moteur lâche. Bruit métallique, voyant, perte de puissance : chaque kilomètre en plus peut transformer un entretien planifié en facture catastrophe.",
    painPoints: [
      "Angoisse d'une casse moteur et d'une immobilisation longue",
      "Devis flous : courroie seule, kit complet, pompe à eau en option ?",
      "Peur de payer trop chez le concessionnaire",
      "Incertitude sur l'intervalle réel (km, années, type de courroie)",
    ],
    solutionTitle: "Anticipez : diagnostic 50–100 €, devis détaillé",
    solutionLead:
      "On vérifie l'état réel, on explique ce qui doit partir (courroie, galets, pompe à eau) et on chiffre avant validation. Diagnostic 50–100 €, offert si réparation le jour même — vous décidez en connaissance de cause.",
  },
  freinage: {
    title: "Prix plaquettes de frein · 100–190 € | Ivry",
    metaDescription:
      "Prix plaquettes de frein : 100–190 € indicatif (un essieu). Grincement ou freinage long ? Devis à Ivry · ☎ 06 48 74 56 68.",
    searchQuery: "Prix plaquettes de frein",
    heroTitle: "Prix plaquettes de frein : votre sécurité ne devrait pas attendre le CT",
    problemTitle: "Freins qui grincent ou qui tirent : le risque est réel, pas théorique",
    problemLead:
      "Des plaquettes usées, ce n'est pas qu'un bruit gênant — c'est une distance de freinage qui s'allonge, des disques à abîmer et parfois un refus au contrôle technique. Reporter, c'est jouer avec la sécurité de votre famille.",
    painPoints: [
      "Grincement, vibration ou voyant frein qui inquiète",
      "Peur de la facture disques + plaquettes sans explication",
      "Doute : avant, arrière, ou les deux ?",
      "Stress avant un long trajet ou le contrôle technique",
    ],
    solutionTitle: "Contrôle rapide, diagnostic 50–100 €, devis clair",
    solutionLead:
      "On mesure l'usure, on vous montre ce qui est urgent et ce qui peut attendre. Diagnostic 50–100 €, offert si réparation le jour même — vous repartez avec un devis ferme, sans travaux cachés.",
  },
  vidange: {
    title: "Prix vidange moteur · 70–150 € | Ivry",
    metaDescription:
      "Prix vidange moteur : 70–150 € indicatif à Ivry. Huile homologuée + filtre. Diagnostic 50–100 € · ☎ 06 48 74 56 68.",
    searchQuery: "Prix vidange moteur",
    heroTitle: "Prix vidange moteur : l'entretien qu'on oublie… jusqu'à la panne",
    problemTitle: "Vidange repoussée : votre moteur encaisse en silence",
    problemLead:
      "Huile noire, niveau bas, voyant qui clignote : une vidange ratée ou tardive use le moteur de l'intérieur. Ce n'est pas spectaculaire aujourd'hui — c'est coûteux demain.",
    painPoints: [
      "Voyant huile ou odeur de brûlé qui stresse",
      "Peur de mettre la mauvaise huile ou de « surpayer pour rien »",
      "Doute sur l'intervalle (10 000 km ? 15 000 ? 1 an ?)",
      "Manque de temps pour trouver un garage de confiance",
    ],
    solutionTitle: "Vidange le jour même possible — diagnostic 50–100 €",
    solutionLead:
      "Huile et filtre adaptés au carnet constructeur, contrôle des niveaux inclus. Diagnostic 50–100 €, offert si réparation le jour même : on repère les petits problèmes avant qu'ils deviennent gros.",
  },
  pneus: {
    title: "Prix montage pneus · 60–150 € | Ivry",
    metaDescription:
      "Prix montage et équilibrage pneus : 60–150 € hors pneus à Ivry. Devis au modèle · ☎ 06 48 74 56 68.",
    searchQuery: "Prix montage pneus",
    heroTitle: "Prix montage pneus : rouler sur du doute, c'est rouler en danger",
    problemTitle: "Pneus usés ou mal montés : l'accrochage ne pardonne pas",
    problemLead:
      "Usure irrégulière, aquaplaning, crevaison sur autoroute : des pneus en mauvais état ou mal équilibrés, c'est la sécurité de toute la famille qui baisse — surtout sous la pluie ou à haute vitesse.",
    painPoints: [
      "Volant qui tire ou vibrations à 110 km/h",
      "Usure rapide d'un seul côté — parallélisme ?",
      "Hésitation entre racheter 2 ou 4 pneus",
      "Peur du mauvais montage ou de pneus inadaptés",
    ],
    solutionTitle: "Montage propre, équilibrage précis, diagnostic 50–100 €",
    solutionLead:
      "On vérifie l'usure et la dimension, on monte et équilibre correctement. Diagnostic 50–100 €, offert si réparation le jour même — parallélisme recommandé si besoin, expliqué avant devis.",
  },
  clim: {
    title: "Prix recharge clim voiture · R134a / R1234yf | Ivry",
    metaDescription:
      "Prix recharge clim à Ivry : R134a 49–89 € · R1234yf 99–169 € après contrôle. Fuite chiffrée avant travaux · ☎ 06 48 74 56 68.",
    searchQuery: "Prix recharge climatisation voiture",
    heroTitle: "Prix recharge clim : selon le gaz de votre voiture",
    problemTitle: "Clim tiède en été : inconfort, fatigue au volant, trajets subis",
    problemLead:
      "Air tiède, odeur de moisi, buée qui revient : une climatisation défaillante transforme chaque trajet en corvée. Et une recharge « au hasard » sans contrôle peut masquer une fuite — pour repayer dans 3 mois.",
    painPoints: [
      "Confort zéro dès les premières grosses chaleurs",
      "Odeur désagréable à chaque démarrage",
      "Peur de payer une recharge inutile si le gaz fuit",
      "Attente interminable en pleine canicule",
    ],
    solutionTitle: "Deux tarifs clairs — R134a ou R1234yf — après contrôle",
    solutionLead:
      "On lit l'étiquette sous le capot, on contrôle l'étanchéité, puis on recharge le bon gaz. R134a (souvent avant 2017) : 49–89 €. R1234yf (souvent depuis 2017) : 99–169 €. Fuite ou compresseur : chiffré avant travaux. Diagnostic 50–100 €, offert si réparation le jour même.",
  },
  embrayage: {
    title: "Prix embrayage voiture · 800–1600 € | Ivry",
    metaDescription:
      "Prix embrayage : 800–1 600 € indicatif à Ivry. Patinage, odeur, pédale haute ? Diagnostic 50–100 € · devis · ☎ 06 48 74 56 68.",
    searchQuery: "Prix embrayage voiture",
    heroTitle: "Prix embrayage : patinage aujourd'hui, immobilisation demain",
    problemTitle: "Embrayage qui patine : la panne arrive toujours au pire moment",
    problemLead:
      "Pédale haute, odeur de brûlé, patinage en côte : l'embrayage lâche souvent sans prévenir. Continuer à rouler, c'est risquer de rester sur le bas-côté — ou d'abîmer le volant moteur bi-masse.",
    painPoints: [
      "Peur de caler en circulation ou sur un rond-point",
      "Facture floue : kit embrayage, volant moteur, main-d'œuvre ?",
      "Stress pour les pros (taxi, VTC) : chaque heure d'arrêt coûte",
      "Incertitude : réparer maintenant ou attendre ?",
    ],
    solutionTitle: "Diagnostic 50–100 €, devis détaillé avant le démontage",
    solutionLead:
      "On confirme l'usure, on chiffre kit + main-d'œuvre (volant bi-masse si nécessaire) et on valide avec vous avant d'ouvrir la boîte. Diagnostic 50–100 €, offert si réparation le jour même.",
  },
  batterie: {
    title: "Prix batterie voiture · 120–250 € | Ivry",
    metaDescription:
      "Prix batterie voiture : 120–250 € indicatif à Ivry. Démarrage lent ou voyant ? Test inclus · ☎ 06 48 74 56 68.",
    searchQuery: "Prix batterie voiture",
    heroTitle: "Prix batterie voiture : le matin où elle ne démarre plus, c'est trop tard",
    problemTitle: "Démarrage lent ou voyant batterie : la panne totale approche",
    problemLead:
      "Un matin de grand froid, un voyant qui s'allume, un démarreur qui peine : la batterie lâche rarement « au bon moment ». Start & Stop mal dimensionné = panne en chaîne.",
    painPoints: [
      "Peur de rester bloqué au parking ou devant le travail",
      "Doute batterie vs alternateur vs démarreur",
      "Start & Stop : quelle batterie AGM ou EFB choisir ?",
      "Peur de payer une batterie inutile si c'est l'alternateur",
    ],
    solutionTitle: "Test sur place, diagnostic 50–100 €, pose adaptée",
    solutionLead:
      "On teste charge et démarrage avant de remplacer quoi que ce soit. Batterie adaptée au véhicule (AGM/EFB si Start & Stop). Diagnostic 50–100 €, offert si réparation le jour même.",
  },
};

const SEGMENT_MULT = {
  citadine: 1,
  compacte: 1.1,
  suv: 1.28,
  monospace: 1.22,
  premium: 1.45,
  utilitaire: 1.15,
};

/** @type {Array<{ slug: string, brand: string, model: string, yearRange: string, segment: keyof SEGMENT_MULT, tireSize?: string, motorNote?: string }>} */
const MODELS = [
  { slug: "renault-clio-4", brand: "Renault", model: "Clio 4", yearRange: "2012–2019", segment: "citadine", tireSize: "185/65 R15 ou 195/55 R16" },
  { slug: "renault-clio-5", brand: "Renault", model: "Clio 5", yearRange: "2019+", segment: "citadine", tireSize: "195/55 R16 ou 205/45 R17" },
  { slug: "renault-megane-4", brand: "Renault", model: "Mégane 4", yearRange: "2016–2023", segment: "compacte", tireSize: "205/55 R16 ou 225/45 R17" },
  { slug: "renault-captur", brand: "Renault", model: "Captur", yearRange: "2013+", segment: "suv", tireSize: "215/60 R17" },
  { slug: "renault-scenic", brand: "Renault", model: "Scenic", yearRange: "2016–2023", segment: "monospace", tireSize: "215/60 R16" },
  { slug: "peugeot-208", brand: "Peugeot", model: "208", yearRange: "2012–2019 · 2019+", segment: "citadine", tireSize: "185/65 R15 ou 195/55 R16" },
  { slug: "peugeot-208-puretech", brand: "Peugeot", model: "208 1.2 PureTech", yearRange: "2012–2019", segment: "citadine", motorNote: "motorisation PureTech : préconisations distribution spécifiques" },
  { slug: "peugeot-308", brand: "Peugeot", model: "308", yearRange: "2014–2021", segment: "compacte", tireSize: "205/55 R16" },
  { slug: "peugeot-2008", brand: "Peugeot", model: "2008", yearRange: "2013+", segment: "suv", tireSize: "215/60 R17" },
  { slug: "peugeot-3008", brand: "Peugeot", model: "3008", yearRange: "2016+", segment: "suv", tireSize: "225/60 R17 ou 235/55 R18" },
  { slug: "citroen-c3", brand: "Citroën", model: "C3", yearRange: "2016–2024", segment: "citadine", tireSize: "185/65 R15" },
  { slug: "citroen-c4", brand: "Citroën", model: "C4", yearRange: "2020+", segment: "compacte", tireSize: "205/55 R16" },
  { slug: "citroen-c3-aircross", brand: "Citroën", model: "C3 Aircross", yearRange: "2017+", segment: "suv", tireSize: "205/60 R16" },
  { slug: "volkswagen-golf-7", brand: "Volkswagen", model: "Golf 7", yearRange: "2012–2019", segment: "compacte", tireSize: "205/55 R16" },
  { slug: "volkswagen-golf-8", brand: "Volkswagen", model: "Golf 8", yearRange: "2020+", segment: "compacte", tireSize: "205/55 R16" },
  { slug: "volkswagen-polo", brand: "Volkswagen", model: "Polo", yearRange: "2017+", segment: "citadine", tireSize: "185/60 R15" },
  { slug: "volkswagen-tiguan", brand: "Volkswagen", model: "Tiguan", yearRange: "2016+", segment: "suv", tireSize: "235/55 R18" },
  { slug: "dacia-sandero", brand: "Dacia", model: "Sandero", yearRange: "2012+", segment: "citadine", tireSize: "185/65 R15" },
  { slug: "dacia-duster", brand: "Dacia", model: "Duster", yearRange: "2013+", segment: "suv", tireSize: "215/65 R16" },
  { slug: "toyota-yaris", brand: "Toyota", model: "Yaris", yearRange: "2011–2020 · hybride 2020+", segment: "citadine", tireSize: "185/60 R15" },
  { slug: "toyota-corolla", brand: "Toyota", model: "Corolla", yearRange: "2019+", segment: "compacte", tireSize: "205/55 R16" },
  { slug: "ford-fiesta", brand: "Ford", model: "Fiesta", yearRange: "2017–2023", segment: "citadine", tireSize: "185/60 R15" },
  { slug: "opel-corsa", brand: "Opel", model: "Corsa", yearRange: "2019+", segment: "citadine", tireSize: "195/55 R16" },
  { slug: "nissan-qashqai", brand: "Nissan", model: "Qashqai", yearRange: "2014–2021", segment: "suv", tireSize: "215/65 R16" },
  { slug: "bmw-serie-1", brand: "BMW", model: "Série 1", yearRange: "2019+", segment: "premium", tireSize: "225/45 R17" },
  { slug: "mercedes-classe-a", brand: "Mercedes", model: "Classe A", yearRange: "2018+", segment: "premium", tireSize: "225/45 R17" },
  { slug: "audi-a3", brand: "Audi", model: "A3", yearRange: "2012–2020", segment: "premium", tireSize: "205/55 R16" },
  { slug: "peugeot-partner", brand: "Peugeot", model: "Partner", yearRange: "2018+", segment: "utilitaire", tireSize: "215/65 R16" },
  { slug: "renault-kangoo", brand: "Renault", model: "Kangoo", yearRange: "2008–2021", segment: "utilitaire", tireSize: "195/65 R15" },
  { slug: "renault-twingo-3", brand: "Renault", model: "Twingo 3", yearRange: "2014–2024", segment: "citadine", tireSize: "185/55 R15" },
  { slug: "renault-zoe", brand: "Renault", model: "Zoé", yearRange: "2012–2024", segment: "citadine", tireSize: "185/65 R15" },
  { slug: "renault-megane-3", brand: "Renault", model: "Mégane 3", yearRange: "2008–2016", segment: "compacte", tireSize: "205/55 R16" },
  { slug: "renault-arkana", brand: "Renault", model: "Arkana", yearRange: "2021+", segment: "suv", tireSize: "215/60 R17" },
  { slug: "peugeot-207", brand: "Peugeot", model: "207", yearRange: "2006–2014", segment: "citadine", tireSize: "185/65 R15" },
  { slug: "peugeot-307", brand: "Peugeot", model: "307", yearRange: "2008–2014", segment: "compacte", tireSize: "195/65 R15" },
  { slug: "peugeot-508", brand: "Peugeot", model: "508", yearRange: "2018+", segment: "compacte", tireSize: "215/55 R17" },
  { slug: "peugeot-108", brand: "Peugeot", model: "108", yearRange: "2014–2021", segment: "citadine", tireSize: "165/65 R14" },
  { slug: "peugeot-rifter", brand: "Peugeot", model: "Rifter", yearRange: "2018+", segment: "monospace", tireSize: "215/60 R16" },
  { slug: "citroen-c5-aircross", brand: "Citroën", model: "C5 Aircross", yearRange: "2017+", segment: "suv", tireSize: "225/60 R17" },
  { slug: "citroen-berlingo", brand: "Citroën", model: "Berlingo", yearRange: "2018+", segment: "monospace", tireSize: "215/60 R16" },
  { slug: "citroen-c1", brand: "Citroën", model: "C1", yearRange: "2014–2021", segment: "citadine", tireSize: "165/65 R14" },
  { slug: "volkswagen-passat", brand: "Volkswagen", model: "Passat", yearRange: "2015–2023", segment: "compacte", tireSize: "215/55 R17" },
  { slug: "volkswagen-t-roc", brand: "Volkswagen", model: "T-Roc", yearRange: "2017+", segment: "suv", tireSize: "215/60 R17" },
  { slug: "volkswagen-touran", brand: "Volkswagen", model: "Touran", yearRange: "2015–2022", segment: "monospace", tireSize: "215/60 R16" },
  { slug: "dacia-logan", brand: "Dacia", model: "Logan", yearRange: "2012+", segment: "citadine", tireSize: "185/65 R15" },
  { slug: "fiat-500", brand: "Fiat", model: "500", yearRange: "2007–2023", segment: "citadine", tireSize: "175/65 R14" },
  { slug: "hyundai-i20", brand: "Hyundai", model: "i20", yearRange: "2014+", segment: "citadine", tireSize: "185/60 R15" },
  { slug: "hyundai-tucson", brand: "Hyundai", model: "Tucson", yearRange: "2015+", segment: "suv", tireSize: "225/60 R17" },
  { slug: "ford-focus", brand: "Ford", model: "Focus", yearRange: "2011–2018", segment: "compacte", tireSize: "205/55 R16" },
  { slug: "ford-puma", brand: "Ford", model: "Puma", yearRange: "2019+", segment: "suv", tireSize: "215/60 R17" },
  { slug: "nissan-juke", brand: "Nissan", model: "Juke", yearRange: "2019+", segment: "suv", tireSize: "215/60 R17" },
  { slug: "nissan-micra", brand: "Nissan", model: "Micra", yearRange: "2017–2023", segment: "citadine", tireSize: "185/60 R15" },
  { slug: "toyota-c-hr", brand: "Toyota", model: "C-HR", yearRange: "2016+", segment: "suv", tireSize: "215/60 R17" },
  { slug: "toyota-rav4", brand: "Toyota", model: "RAV4", yearRange: "2019+", segment: "suv", tireSize: "225/65 R17" },
  { slug: "bmw-serie-3", brand: "BMW", model: "Série 3", yearRange: "2019+", segment: "premium", tireSize: "225/45 R18" },
  { slug: "mercedes-classe-c", brand: "Mercedes", model: "Classe C", yearRange: "2014–2021", segment: "premium", tireSize: "225/50 R17" },
  { slug: "seat-ibiza", brand: "Seat", model: "Ibiza", yearRange: "2017+", segment: "citadine", tireSize: "195/55 R16" },
  { slug: "skoda-octavia", brand: "Skoda", model: "Octavia", yearRange: "2013–2020", segment: "compacte", tireSize: "205/55 R16" },
  { slug: "kia-sportage", brand: "Kia", model: "Sportage", yearRange: "2016+", segment: "suv", tireSize: "225/60 R17" },
];

const SERVICES = {
  "pare-brise": {
    slugPart: "pare-brise",
    serviceKey: "pare-brise",
    serviceLabel: "remplacement de pare-brise",
    serviceUrl: "/pare-brise/",
    network: [470, 620],
    redkPrice: "variable · offre 150 € + franchise offerte",
    redkHighlight: `${DIAGNOSTIC_OFFERT} · jusqu'à 150 € + franchise offerte`,
    redkNote:
      "Sur remplacement pare-brise : franchise bris de glace offerte + jusqu'à 150 € par l'atelier, avec accompagnement dossier assurance.",
    networkNote: "grand réseau ou constructeur, franchise souvent incluse au contrat",
    specifics: [
      "Capteur pluie, caméra ou athermique : le prix pièce varie selon finition.",
      "Réparation d'impact possible si l'éclat reste petit — photo WhatsApp pour avis rapide.",
      "Parking pour dépôt de véhicule sur place à Ivry (9 rue Michelet).",
    ],
  },
  distribution: {
    slugPart: "courroie-distribution",
    serviceKey: "distribution",
    serviceLabel: "changement de courroie de distribution",
    serviceUrl: "/mecanique/",
    network: [490, 780],
    redkPrice: "450 à 990 €",
    redkHighlight: DIAGNOSTIC_OFFERT,
    redkNote: "Le montant dépend du moteur, du kit (courroie, galets, pompe à eau) et du temps atelier.",
    networkNote: "kit distribution + main-d'œuvre, pompe à eau souvent en option",
    specifics: [
      "Intervalle typique : 90 000 à 120 000 km ou 5 à 6 ans — consultez le carnet constructeur.",
      "Pompe à eau remplacée en même temps : souvent recommandé pour éviter une 2e intervention.",
      "Ne pas repousser : rupture de courroie = réparation moteur lourde.",
    ],
  },
  freinage: {
    slugPart: "plaquettes-frein",
    serviceKey: "freinage",
    serviceLabel: "changement de plaquettes de frein",
    serviceUrl: "/freins/",
    network: [135, 235],
    redkPrice: "100 à 190 €",
    redkHighlight: DIAGNOSTIC_OFFERT,
    redkNote: "Disques usés ou voilés : le devis inclut leur remplacement si nécessaire.",
    networkNote: "plaquettes avant, pièces milieu de gamme, un essieu",
    specifics: [
      "Grincement, pédale molle ou voyant : diagnostic freinage avant travaux.",
      "Usure plus rapide à l'avant sur la majorité des citadines et compactes.",
    ],
  },
  vidange: {
    slugPart: "vidange-moteur",
    serviceKey: "vidange",
    serviceLabel: "vidange moteur",
    serviceUrl: "/vidange/",
    network: [85, 145],
    redkPrice: "70 à 150 €",
    redkHighlight: DIAGNOSTIC_OFFERT,
    redkNote: "Huile + filtre adaptés au carnet. Souvent réalisée le jour même sur rendez-vous.",
    networkNote: "huile constructeur + filtre, réseaux rapides",
    specifics: [
      "Intervalle courant : 10 000 à 15 000 km ou 1 an selon usage et motorisation.",
      "Contrôle des niveaux inclus (frein, lave-glace, refroidissement).",
    ],
  },
  pneus: {
    slugPart: "montage-pneus",
    serviceKey: "pneus",
    serviceLabel: "montage et équilibrage de pneus",
    serviceUrl: "/pneumatiques/",
    network: [70, 125],
    redkPrice: "60 à 150 €",
    redkHighlight: DIAGNOSTIC_OFFERT,
    redkNote: "Apportez vos pneus ou choisissez dans notre stock selon arrivages.",
    networkNote: "montage 4 pneus + équilibrage, hors coût des pneus",
    specifics: [
      "Dimension fréquente sur ce modèle : voir fiche ou plaquette portière.",
      "Parallélisme recommandé si usure irrégulière ou volant qui tire.",
    ],
  },
  clim: {
    slugPart: "recharge-climatisation",
    serviceKey: "clim",
    serviceLabel: "recharge de climatisation",
    serviceUrl: "/entretien/",
    network: [75, 160],
    redkPrice: "R134a 49–89 € · R1234yf 99–169 €",
    redkHighlight: DIAGNOSTIC_OFFERT,
    redkNote:
      "Après contrôle d'étanchéité. Type de gaz lu sur l'étiquette sous le capot. Fuite ou compresseur : chiffré séparément avant validation.",
    networkNote: "recharge gaz + contrôle basique, sans réparation fuite",
    specifics: [
      "Clim tiède, odeur ou bruit : diagnostic circuit avant recharge.",
      "Entretien clim conseillé avant l'été — créneaux rapides sur RDV.",
    ],
  },
  embrayage: {
    slugPart: "embrayage",
    serviceKey: "embrayage",
    serviceLabel: "remplacement d'embrayage",
    serviceUrl: "/mecanique/",
    network: [620, 1150],
    redkPrice: "800 à 1 600 €",
    redkHighlight: DIAGNOSTIC_OFFERT,
    redkNote: "Kit embrayage + volant moteur bi-masse sur certains modèles : devis détaillé avant validation.",
    networkNote: "kit embrayage + main-d'œuvre importante",
    specifics: [
      "Patinage, odeur de brûlé ou pédale haute : contrôle rapide recommandé.",
      "Véhicules urbains et VTC : usure plus rapide si départs fréquents.",
    ],
  },
  batterie: {
    slugPart: "batterie",
    serviceKey: "batterie",
    serviceLabel: "changement de batterie",
    serviceUrl: "/mecanique/",
    network: [115, 230],
    redkPrice: "120 à 250 €",
    redkHighlight: DIAGNOSTIC_OFFERT,
    redkNote: "Test charge et démarrage sur place — pose batterie adaptée au véhicule (Start & Stop si équipé).",
    networkNote: "batterie milieu de gamme + pose",
    specifics: [
      "Start & Stop : batterie AGM ou EFB souvent obligatoire — ne pas sous-dimensionner.",
      "Voyant batterie ou démarrage lent : passez à l'atelier avant panne totale.",
    ],
  },
};

/** Surcharges manuelles (slug complet) — priorité sur la génération auto */
const OVERRIDES = {
  "prix-pare-brise-renault-clio-4": {
    networkPrice: "environ 580 €",
    networkNote: "chez un grand réseau, franchise bris de glace souvent incluse",
  },
  "prix-courroie-distribution-peugeot-208-puretech": {
    networkPrice: "environ 550 à 800 €",
    networkNote: "courroie humide ou kit selon motorisation PureTech",
    specifics: [
      "Les PureTech ont des préconisations spécifiques : ne pas appliquer un tarif « toutes motorisations ».",
      "Bruits métalliques ou voyant moteur : contrôle urgent avant tout long trajet.",
    ],
  },
};

function roundPrice(value) {
  return Math.round(value / 5) * 5;
}

function formatRange(min, max) {
  const lo = roundPrice(min);
  const hi = roundPrice(max);
  if (lo >= hi) return `environ ${lo} €`;
  return `environ ${lo} à ${hi} €`;
}

function buildSlug(service, model) {
  return `prix-${service.slugPart}-${model.slug}`;
}

function buildGenericExample(serviceKey) {
  const service = SERVICES[serviceKey];
  const [netMin, netMax] = service.network;
  const slug = `prix-${service.slugPart}`;

  const specifics = service.specifics.map((point) =>
    point.includes("ce modèle") || point.includes("Dimension fréquente")
      ? point
          .replace("Dimension fréquente sur ce modèle : voir fiche ou plaquette portière.", "Dimension des pneus : voir plaquette portière ou carte grise.")
          .replace(/sur ce modèle/i, "selon le véhicule")
      : point
  );
  if (serviceKey === "pare-brise") {
    specifics.push("Citadine, compacte ou SUV : le coût pièce et la main-d'œuvre varient fortement.");
  }
  if (serviceKey === "distribution") {
    specifics.push("Essence, diesel ou hybride : intervalle et type de courroie à vérifier au carnet.");
  }

  const seo = GENERIC_SEO[serviceKey];

  return {
    slug,
    isGeneric: true,
    serviceKey: service.serviceKey,
    serviceLabel: service.serviceLabel,
    serviceUrl: service.serviceUrl,
    shortService: SHORT_SERVICE[serviceKey] || service.serviceLabel,
    brand: "Tous véhicules",
    model: "citadine à SUV",
    yearRange: "essence, diesel et hybride",
    networkPrice: formatRange(netMin * 0.9, netMax * 1.35),
    networkNote: `${service.networkNote} — fourchette selon segment (citadine, compacte, SUV, premium)`,
    redkPrice: service.redkPrice,
    redkHighlight: service.redkHighlight,
    redkNote: service.redkNote,
    specifics,
    published: true,
    date: DATE,
    ...seo,
  };
}

function buildExample(model, serviceKey) {
  const service = SERVICES[serviceKey];
  const mult = SEGMENT_MULT[model.segment] || 1;
  const [netMin, netMax] = service.network;
  const slug = buildSlug(service, model);

  const specifics = [...service.specifics];
  if (model.tireSize && serviceKey === "pneus") {
    specifics[0] = `Dimension fréquente sur ${model.brand} ${model.model} : ${model.tireSize}.`;
  }
  if (model.motorNote && serviceKey === "distribution") {
    specifics.unshift(model.motorNote);
  }
  if (model.segment === "premium" && serviceKey === "freinage") {
    specifics.push("Marques premium : pièces frein souvent plus onéreuses — devis au modèle.");
  }
  if (model.segment === "suv" && serviceKey === "pare-brise") {
    specifics.push("SUV : vitrage plus grand, coût pièce souvent supérieur à une citadine.");
  }

  const base = {
    slug,
    isGeneric: false,
    modelSlug: model.slug,
    segment: model.segment,
    tireSize: model.tireSize,
    motorNote: model.motorNote,
    serviceKey: service.serviceKey,
    serviceLabel: service.serviceLabel,
    serviceUrl: service.serviceUrl,
    brand: model.brand,
    model: model.model,
    yearRange: model.yearRange,
    networkPrice: formatRange(netMin * mult, netMax * mult),
    networkNote: service.networkNote,
    redkPrice: service.redkPrice,
    redkHighlight: service.redkHighlight,
    redkNote: service.redkNote,
    specifics,
    published: true,
    date: DATE,
  };

  const override = OVERRIDES[slug];
  const withContext = {
    ...base,
    shortService: SHORT_SERVICE[serviceKey] || service.serviceLabel,
    modelLead: buildModelLead(model, serviceKey, service),
  };
  return override ? { ...withContext, ...override } : withContext;
}

function buildTitle(ex) {
  const short = SHORT_SERVICE[ex.serviceKey] || ex.serviceLabel;
  const snip = priceSnippet(ex.redkPrice);

  if (ex.isGeneric && ex.title) {
    return clampTitle(ex.title, 60);
  }
  if (ex.isGeneric) {
    return clampTitle(snip ? `Prix ${short} ${snip} · Ivry` : `Prix ${short} · devis Ivry`, 60);
  }
  if (snip && snip.length <= 18) {
    return clampTitle(`Prix ${short} ${ex.brand} ${ex.model} · ${snip}`, 60);
  }
  return clampTitle(`Prix ${short} ${ex.brand} ${ex.model} · devis Ivry`, 60);
}

/** Extrait un prix court pour le title Google (CTR). */
function priceSnippet(redkPrice) {
  if (!redkPrice) return "";
  const raw = String(redkPrice).replace(/\s+/g, " ").trim();
  if (/variable/i.test(raw)) {
    const m = raw.match(/(\d[\d\s]*)\s*€/);
    return m ? `jusqu'à ${m[1].replace(/\s/g, "")} €` : "";
  }
  return raw.replace(/ à /g, "–");
}

function buildDescription(ex) {
  const short = SHORT_SERVICE[ex.serviceKey] || ex.serviceLabel;
  const phone = "☎ 06 48 74 56 68";

  if (ex.isGeneric && ex.metaDescription) {
    return ensurePhoneCta(ex.metaDescription, phone);
  }
  if (ex.isGeneric) {
    return ensurePhoneCta(
      `Combien coûte un ${ex.serviceLabel} ? Exemple ${ex.redkPrice} à Ivry — diagnostic 50–100 €, devis avant travaux.`,
      phone
    );
  }
  return ensurePhoneCta(
    `Prix ${short} ${ex.brand} ${ex.model} (${ex.yearRange}) : exemple ${ex.redkPrice} à Ivry. ${ex.modelLead || "Diagnostic 50–100 € · devis gratuit."}`,
    phone
  );
}

function ensurePhoneCta(text, phone) {
  const clean = String(text || "")
    .replace(/\s+/g, " ")
    .trim();
  if (/06\s*48\s*74|☎/i.test(clean)) return clean;
  return `${clean.replace(/\.$/, "")} · ${phone}.`;
}

function buildQuery(ex) {
  if (ex.isGeneric && ex.searchQuery) {
    return ex.searchQuery;
  }
  if (ex.isGeneric) {
    return `Prix ${ex.serviceLabel}`;
  }
  return `Prix ${ex.serviceLabel} ${ex.brand} ${ex.model}`;
}

const serviceKeys = Object.keys(SERVICES);
const EXAMPLES = [];

for (const serviceKey of serviceKeys) {
  EXAMPLES.push(buildGenericExample(serviceKey));
}

for (const model of MODELS) {
  for (const serviceKey of serviceKeys) {
    EXAMPLES.push(buildExample(model, serviceKey));
  }
}

const slugSet = new Set();
for (const ex of EXAMPLES) {
  if (slugSet.has(ex.slug)) throw new Error(`Doublon slug exemple: ${ex.slug}`);
  slugSet.add(ex.slug);
}

const all = EXAMPLES.filter((ex) => ex.published).map((ex) => ({
  ...ex,
  title: buildTitle(ex),
  description: buildDescription(ex),
  searchQuery: buildQuery(ex),
}));

const generic = all.filter((ex) => ex.isGeneric);
/** Hubs modèle retirés : pages quasi identiques, sans contenu propre. */
const publishedModelHubs = [];

module.exports = { all, generic, publishedModelHubs, EXAMPLES, MODELS, SERVICES, SHORT_SERVICE, clampTitle };
