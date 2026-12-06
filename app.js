var LANGS = window.NAG_LANGS,
  DATA = window.NAG_DATA,
  L = window.NAG_L,
  N = window.NAG_N;
/* Adresse de PHARE. A remplacer par l'adresse publique avant publication. */
var PHARE_URL = "https://phare-calais.netlify.app/";
var T = {
  fr: {
    nm: "Fran\u00e7ais",
    dir: "ltr",
    bd: "Calais Now",
    open: "Ouvert maintenant",
    soon: "Bient\u00f4t",
    upc: "Prochainement",
    myday: "Ma journ\u00e9e",
    day: "Centres de jour",
    toilet: "Toilettes",
    travel: "Transport",
    family: "Famille",
    minor: "Mineurs",
    matin: "Matin",
    apresmidi: "Apr\u00e8s-midi",
    soir: "Soir",
    anytime: "\u00c0 tout moment",
    anytimeSub: "Sans horaire fixe",
    resources: "Ressources & contacts",
    resourcesSub: "Aide \u00e0 distance et sites externes",
    ext: "Site externe",
    email: "Email",
    site: "Site web",
    desc: "\u00c0 savoir",
    tags: "Services",
    exceptions: "Fermetures exceptionnelles",
    tba: "Horaires non pr\u00e9cis\u00e9s",
    tbaShort: "horaire non pr\u00e9cis\u00e9",
    children: "Enfants",
    minorsLbl: "Mineurs",
    noDay: "Rien de programm\u00e9 aujourd'hui.",
    past: "pass\u00e9",
    seePlaces: "Voir les lieux",
    freeTag: "Gratuit",
    noDocs: "Sans papiers",
    chargeTag: "Recharge",
    hair: "Coupe de cheveux",
    tea: "Th\u00e9 / caf\u00e9",
    english: "Cours d'anglais",
    sewing: "Couture",
    bike: "R\u00e9paration v\u00e9lo",
    games: "Jeux",
    need: "De quoi avez-vous besoin ?",
    none: "Rien d'ouvert en ce moment.",
    all: "Tous les services",
    seeAll: "Tout voir",
    phareT: "Tu as moins de 18 ans et tu es seul ?",
    phareB: "D\u00e9couvre tes droits en France avec PHARE.",
    phareA: "Ouvrir PHARE",
    food: "Nourriture",
    water: "Eau",
    shower: "Douches",
    charge: "Recharge",
    health: "Sant\u00e9",
    cloth: "V\u00eatements",
    sleep: "Dormir",
    legal: "Droits & asile",
    women: "Femmes & enfants",
    isOpen: "Ouvert",
    closes: "Ferme \u00e0",
    inn: "Jusqu'au",
    closed: "Ferm\u00e9",
    next: "Prochain",
    tdy: "auj.",
    tmr: "demain",
    mrn: "le matin",
    route: "Itin\u00e9raire",
    call: "Appeler",
    wa: "WhatsApp",
    show: "Montrer",
    share: "Partager",
    loc: "Me localiser",
    back: "Retour",
    men: "Hommes",
    wmn: "Femmes / enfants",
    evry: "Tout le monde",
    wifi: "WiFi",
    sched: "Horaires de la semaine",
    dOnly: "Dates pr\u00e9cises",
    sos: "URGENCE",
    sosT: "Urgences",
    e1: "Urgence / en mer",
    e1s: "112 - anglais & fran\u00e7ais. Donnez votre position.",
    e2: "Urgence m\u00e9dicale",
    e2s: "15 - SAMU, gratuit, 24h/24.",
    e3: "Dormir ce soir",
    e3s: "115 - apr\u00e8s 14h. Places limit\u00e9es.",
    e4: "Utopia 56 - 24h/24",
    e4s: "H\u00e9bergement, v\u00eatements secs apr\u00e8s une travers\u00e9e.",
    e5: "Alarm Phone - en mer",
    e5s: "Si les garde-c\u00f4tes ne r\u00e9pondent pas.",
    e6: "Refugee Women's Centre",
    e6s: "Femmes & familles. Lun-ven sauf mercredi.",
    gpsT: "Ma position GPS",
    gpsB: "Obtenir ma position",
    gpsS: "Envoyer par SMS",
    gpsN: "Activez le GPS et placez-vous \u00e0 l'air libre.",
    lang: "Choisir la langue",
    old: "Guide de d\u00e9cembre 2026. Les horaires ont pu changer, v\u00e9rifiez sur place.",
    on: "En ligne",
    off: "Hors ligne",
    copied: "Copi\u00e9",
    gpsDenied: "Autorisez la localisation dans les r\u00e9glages.",
    gpsTimeout: "La recherche a pris trop de temps.",
    theme: "Changer de th\u00e8me",
    places: "lieux",
    far: "Bus gratuit",
    free: "Tous les services sont gratuits. Pas besoin d'argent ni de papiers.",
    hint: "Montrez cet \u00e9cran au b\u00e9n\u00e9vole.",
    D: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
  },
  en: {
    nm: "English",
    dir: "ltr",
    bd: "Calais Now",
    open: "Open now",
    soon: "Soon",
    upc: "Coming up",
    myday: "My day",
    day: "Day centres",
    toilet: "Toilets",
    travel: "Transport",
    family: "Family",
    minor: "Minors",
    matin: "Morning",
    apresmidi: "Afternoon",
    soir: "Evening",
    anytime: "Anytime",
    anytimeSub: "No fixed time",
    resources: "Resources & contacts",
    resourcesSub: "Remote help and external sites",
    ext: "External site",
    email: "Email",
    site: "Website",
    desc: "Good to know",
    tags: "Services",
    exceptions: "Exceptional closures",
    tba: "Times not specified",
    tbaShort: "time not specified",
    children: "Children",
    minorsLbl: "Minors",
    noDay: "Nothing scheduled today.",
    past: "past",
    seePlaces: "See places",
    freeTag: "Free",
    noDocs: "No documents",
    chargeTag: "Charging",
    hair: "Haircut",
    tea: "Tea / coffee",
    english: "English class",
    sewing: "Sewing",
    bike: "Bike repair",
    games: "Games",
    need: "What do you need?",
    none: "Nothing open right now.",
    all: "All services",
    seeAll: "See all",
    phareT: "Under 18 and on your own?",
    phareB: "Learn your rights in France with PHARE.",
    phareA: "Open PHARE",
    food: "Food",
    water: "Water",
    shower: "Showers",
    charge: "Charging",
    health: "Health",
    cloth: "Clothes",
    sleep: "Sleep",
    legal: "Rights & asylum",
    women: "Women & children",
    isOpen: "Open",
    closes: "Closes at",
    inn: "Until",
    closed: "Closed",
    next: "Next",
    tdy: "today",
    tmr: "tomorrow",
    mrn: "morning",
    route: "Directions",
    call: "Call",
    wa: "WhatsApp",
    show: "Show",
    share: "Share",
    loc: "Locate me",
    back: "Back",
    men: "Men",
    wmn: "Women / children",
    evry: "Everyone",
    wifi: "WiFi",
    sched: "Weekly schedule",
    dOnly: "Specific dates",
    sos: "EMERGENCY",
    sosT: "Emergencies",
    e1: "Emergency / at sea",
    e1s: "112 - English & French. Give your location.",
    e2: "Medical emergency",
    e2s: "15 - ambulance, free, 24/7.",
    e3: "Sleep tonight",
    e3s: "115 - after 14:00. Limited places.",
    e4: "Utopia 56 - 24/7",
    e4s: "Shelter, dry clothes after a crossing.",
    e5: "Alarm Phone - at sea",
    e5s: "If the coastguard does not answer.",
    e6: "Refugee Women's Centre",
    e6s: "Women & families. Mon-Fri except Wed.",
    gpsT: "My GPS position",
    gpsB: "Get my position",
    gpsS: "Send by SMS",
    gpsN: "Turn on GPS and move into the open.",
    lang: "Choose language",
    old: "December 2026 guide. Times may have changed, check on site.",
    on: "Online",
    off: "Offline",
    copied: "Copied",
    gpsDenied: "Allow location access in your settings.",
    gpsTimeout: "Location took too long.",
    theme: "Change theme",
    places: "places",
    far: "Free bus",
    free: "All services are free. No money or documents needed.",
    hint: "Show this screen to the volunteer.",
    D: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  ar: {
    nm: "\u0627\u0644\u0639\u0631\u0628\u064a\u0629",
    dir: "rtl",
    bd: "Calais Now",
    open: "\u0645\u0641\u062a\u0648\u062d \u0627\u0644\u0622\u0646",
    soon: "\u0642\u0631\u064a\u0628\u0627",
    upc: "\u0642\u0627\u062f\u0645",
    myday: "\u064a\u0648\u0645\u064a",
    day: "\u0645\u0631\u0627\u0643\u0632 \u0646\u0647\u0627\u0631\u064a\u0629",
    toilet: "\u0645\u0631\u0627\u062d\u064a\u0636",
    travel: "\u0646\u0642\u0644",
    family: "\u0639\u0627\u0626\u0644\u0629",
    minor: "\u0627\u0644\u0642\u0627\u0635\u0631\u0648\u0646",
    matin: "\u0627\u0644\u0635\u0628\u0627\u062d",
    apresmidi: "\u0628\u0639\u062f \u0627\u0644\u0638\u0647\u0631",
    soir: "\u0627\u0644\u0645\u0633\u0627\u0621",
    anytime: "\u0641\u064a \u0623\u064a \u0648\u0642\u062a",
    anytimeSub:
      "\u0628\u062f\u0648\u0646 \u0648\u0642\u062a \u0645\u062d\u062f\u062f",
    resources:
      "\u0645\u0648\u0627\u0631\u062f \u0648\u062c\u0647\u0627\u062a \u0627\u062a\u0635\u0627\u0644",
    resourcesSub:
      "\u0645\u0633\u0627\u0639\u062f\u0629 \u0639\u0646 \u0628\u0639\u062f \u0648\u0645\u0648\u0627\u0642\u0639 \u062e\u0627\u0631\u062c\u064a\u0629",
    ext: "\u0645\u0648\u0642\u0639 \u062e\u0627\u0631\u062c\u064a",
    email:
      "\u0628\u0631\u064a\u062f \u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a",
    site: "\u0645\u0648\u0642\u0639 \u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a",
    desc: "\u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0645\u0641\u064a\u062f\u0629",
    tags: "\u062e\u062f\u0645\u0627\u062a",
    exceptions:
      "\u0625\u063a\u0644\u0627\u0642\u0627\u062a \u0627\u0633\u062a\u062b\u0646\u0627\u0626\u064a\u0629",
    tba: "\u0627\u0644\u0623\u0648\u0642\u0627\u062a \u063a\u064a\u0631 \u0645\u062d\u062f\u062f\u0629",
    tbaShort:
      "\u0627\u0644\u0648\u0642\u062a \u063a\u064a\u0631 \u0645\u062d\u062f\u062f",
    children: "\u0623\u0637\u0641\u0627\u0644",
    minorsLbl: "\u0642\u0627\u0635\u0631\u0648\u0646",
    noDay:
      "\u0644\u0627 \u0634\u064a\u0621 \u0645\u0628\u0631\u0645\u062c \u0627\u0644\u064a\u0648\u0645.",
    past: "\u0627\u0646\u062a\u0647\u0649",
    seePlaces: "\u0639\u0631\u0636 \u0627\u0644\u0623\u0645\u0627\u0643\u0646",
    freeTag: "\u0645\u062c\u0627\u0646\u064a",
    noDocs: "\u0628\u062f\u0648\u0646 \u0623\u0648\u0631\u0627\u0642",
    chargeTag: "\u0634\u062d\u0646",
    hair: "\u062d\u0644\u0627\u0642\u0629",
    tea: "\u0634\u0627\u064a / \u0642\u0647\u0648\u0629",
    english: "\u062f\u0631\u0633 \u0625\u0646\u062c\u0644\u064a\u0632\u064a",
    sewing: "\u062e\u064a\u0627\u0637\u0629",
    bike: "\u0625\u0635\u0644\u0627\u062d \u062f\u0631\u0627\u062c\u0627\u062a",
    games: "\u0623\u0644\u0639\u0627\u0628",
    need: "\u0645\u0627\u0630\u0627 \u062a\u062d\u062a\u0627\u062c\u061f",
    none: "\u0644\u0627 \u0634\u064a\u0621 \u0645\u0641\u062a\u0648\u062d \u0627\u0644\u0622\u0646.",
    all: "\u0643\u0644 \u0627\u0644\u062e\u062f\u0645\u0627\u062a",
    seeAll: "\u0639\u0631\u0636 \u0627\u0644\u0643\u0644",
    phareT:
      "\u0647\u0644 \u0639\u0645\u0631\u0643 \u0623\u0642\u0644 \u0645\u0646 18 \u0633\u0646\u0629 \u0648\u0623\u0646\u062a \u0648\u062d\u062f\u0643\u061f",
    phareB:
      "\u0627\u0639\u0631\u0641 \u062d\u0642\u0648\u0642\u0643 \u0641\u064a \u0641\u0631\u0646\u0633\u0627 \u0645\u0639 PHARE.",
    phareA: "\u0627\u0641\u062a\u062d PHARE",
    food: "\u0637\u0639\u0627\u0645",
    water: "\u0645\u0627\u0621",
    shower: "\u062d\u0645\u0627\u0645\u0627\u062a",
    charge: "\u0634\u062d\u0646",
    health: "\u0635\u062d\u0629",
    cloth: "\u0645\u0644\u0627\u0628\u0633",
    sleep: "\u0645\u0628\u064a\u062a",
    legal: "\u062d\u0642\u0648\u0642 \u0648\u0644\u062c\u0648\u0621",
    women: "\u0646\u0633\u0627\u0621 \u0648\u0623\u0637\u0641\u0627\u0644",
    isOpen: "\u0645\u0641\u062a\u0648\u062d",
    closes: "\u064a\u063a\u0644\u0642 \u0641\u064a",
    inn: "\u062d\u062a\u0649",
    closed: "\u0645\u063a\u0644\u0642",
    next: "\u0627\u0644\u0642\u0627\u062f\u0645",
    tdy: "\u0627\u0644\u064a\u0648\u0645",
    tmr: "\u063a\u062f\u0627",
    mrn: "\u0627\u0644\u0635\u0628\u0627\u062d",
    route: "\u0627\u0644\u0627\u062a\u062c\u0627\u0647\u0627\u062a",
    call: "\u0627\u062a\u0635\u0627\u0644",
    wa: "\u0648\u0627\u062a\u0633\u0627\u0628",
    show: "\u0627\u0639\u0631\u0636",
    share: "\u0645\u0634\u0627\u0631\u0643\u0629",
    loc: "\u0645\u0648\u0642\u0639\u064a",
    back: "\u0631\u062c\u0648\u0639",
    men: "\u0631\u062c\u0627\u0644",
    wmn: "\u0646\u0633\u0627\u0621 / \u0623\u0637\u0641\u0627\u0644",
    evry: "\u0627\u0644\u062c\u0645\u064a\u0639",
    wifi: "\u0648\u0627\u064a \u0641\u0627\u064a",
    sched:
      "\u062c\u062f\u0648\u0644 \u0627\u0644\u0623\u0633\u0628\u0648\u0639",
    dOnly:
      "\u062a\u0648\u0627\u0631\u064a\u062e \u0645\u062d\u062f\u062f\u0629",
    sos: "\u0637\u0648\u0627\u0631\u0626",
    sosT: "\u0627\u0644\u0637\u0648\u0627\u0631\u0626",
    e1: "\u0637\u0648\u0627\u0631\u0626 / \u0641\u064a \u0627\u0644\u0628\u062d\u0631",
    e1s: "112 - \u0625\u0646\u062c\u0644\u064a\u0632\u064a \u0648\u0641\u0631\u0646\u0633\u064a. \u0623\u0639\u0637 \u0645\u0648\u0642\u0639\u0643.",
    e2: "\u0637\u0648\u0627\u0631\u0626 \u0637\u0628\u064a\u0629",
    e2s: "15 - \u0625\u0633\u0639\u0627\u0641\u060c \u0645\u062c\u0627\u0646\u064a.",
    e3: "\u0645\u0628\u064a\u062a \u0627\u0644\u0644\u064a\u0644\u0629",
    e3s: "115 - \u0628\u0639\u062f \u0627\u0644\u0633\u0627\u0639\u0629 14.",
    e4: "\u064a\u0648\u062a\u0648\u0628\u064a\u0627 56",
    e4s: "\u0625\u064a\u0648\u0627\u0621 \u0648\u0645\u0644\u0627\u0628\u0633 \u062c\u0627\u0641\u0629.",
    e5: "Alarm Phone",
    e5s: "\u0625\u0630\u0627 \u0644\u0645 \u064a\u0631\u062f \u062e\u0641\u0631 \u0627\u0644\u0633\u0648\u0627\u062d\u0644.",
    e6: "\u0645\u0631\u0643\u0632 \u0646\u0633\u0627\u0621 \u0627\u0644\u0644\u0627\u062c\u0626\u064a\u0646",
    e6s: "\u0646\u0633\u0627\u0621 \u0648\u0639\u0627\u0626\u0644\u0627\u062a.",
    gpsT: "\u0645\u0648\u0642\u0639\u064a GPS",
    gpsB: "\u062d\u062f\u062f \u0645\u0648\u0642\u0639\u064a",
    gpsS: "\u0623\u0631\u0633\u0644 \u0628\u0631\u0633\u0627\u0644\u0629",
    gpsN: "\u0634\u063a\u0644 GPS \u0648\u0627\u062e\u0631\u062c \u0625\u0644\u0649 \u0627\u0644\u0639\u0631\u0627\u0621.",
    lang: "\u0627\u062e\u062a\u0631 \u0627\u0644\u0644\u063a\u0629",
    old: "\u062f\u0644\u064a\u0644 \u062f\u064a\u0633\u0645\u0628\u0631 2026. \u0642\u062f \u062a\u062a\u063a\u064a\u0631 \u0627\u0644\u0645\u0648\u0627\u0639\u064a\u062f\u060c \u062a\u062d\u0642\u0642 \u0641\u064a \u0627\u0644\u0645\u0643\u0627\u0646.",
    on: "\u0645\u062a\u0635\u0644",
    off: "\u063a\u064a\u0631 \u0645\u062a\u0635\u0644",
    copied: "\u062a\u0645 \u0627\u0644\u0646\u0633\u062e",
    gpsDenied:
      "\u0627\u0633\u0645\u062d \u0628\u0627\u0644\u0645\u0648\u0642\u0639 \u0641\u064a \u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a.",
    gpsTimeout:
      "\u0627\u0633\u062a\u063a\u0631\u0642 \u062a\u062d\u062f\u064a\u062f \u0627\u0644\u0645\u0648\u0642\u0639 \u0648\u0642\u062a\u064b\u0627 \u0637\u0648\u064a\u0644\u0627\u064b.",
    theme:
      "\u062a\u063a\u064a\u064a\u0631 \u0627\u0644\u0645\u0638\u0647\u0631",
    places: "\u0623\u0645\u0627\u0643\u0646",
    far: "\u062d\u0627\u0641\u0644\u0629 \u0645\u062c\u0627\u0646\u064a\u0629",
    free: "\u0643\u0644 \u0627\u0644\u062e\u062f\u0645\u0627\u062a \u0645\u062c\u0627\u0646\u064a\u0629.",
    hint: "\u0627\u0639\u0631\u0636 \u0647\u0630\u0647 \u0627\u0644\u0634\u0627\u0634\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u062a\u0637\u0648\u0639.",
    D: [
      "\u0625\u062b\u0646",
      "\u062b\u0644\u0627",
      "\u0623\u0631\u0628",
      "\u062e\u0645\u064a",
      "\u062c\u0645\u0639",
      "\u0633\u0628\u062a",
      "\u0623\u062d\u062f",
    ],
  },
};
var CAT = [
  {
    c: "food",
    k: "#EA580C",
    i: '<path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M8 8c0-1.3 1-1.7 1-2.8M12 8c0-1.3 1-1.7 1-2.8M16 8c0-1.3 1-1.7 1-2.8"/>',
  },
  {
    c: "water",
    k: "#2F7FE4",
    i: '<path d="M12 3s-6 6.3-6 10.2a6 6 0 0 0 12 0C18 9.3 12 3 12 3Z"/>',
  },
  {
    c: "shower",
    k: "#0E9CB8",
    i: '<path d="M12 2v5"/><path d="M5 14a7 7 0 0 1 14 0Z"/><path d="M8 18v1M12 18v3M16 18v1"/>',
  },
  {
    c: "charge",
    k: "#7C4DE0",
    i: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M13 6 9 12h2.8l-.8 6 4-6h-2.8L13 6Z"/>',
  },
  { c: "health", k: "#0F9D58", i: '<path d="M3 12h4l2.5-6.5 5 13L17 12h4"/>' },
  {
    c: "cloth",
    k: "#B45309",
    i: '<path d="M8.5 3 4 5.2 2.5 9.5l3.5 1.3L7 9v12h10V9l1 1.8 3.5-1.3L20 5.2 15.5 3a3.5 3.5 0 0 1-7 0Z"/>',
  },
  {
    c: "sleep",
    k: "#4F55D6",
    i: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
  },
  {
    c: "legal",
    k: "#475569",
    i: '<path d="M12 3v18"/><path d="M7 21h10"/><path d="M4 7h16"/><path d="M6 7 3 13a3 3 0 0 0 6 0Z"/><path d="M18 7l-3 6a3 3 0 0 0 6 0Z"/>',
  },
  {
    c: "women",
    k: "#D63C86",
    i: '<circle cx="9" cy="6" r="3"/><circle cx="17.5" cy="8" r="2"/><path d="M3 21v-3.5A4.5 4.5 0 0 1 7.5 13h3a4.5 4.5 0 0 1 4.5 4.5V21"/><path d="M17.5 14a3.5 3.5 0 0 1 3.5 3.5V20"/>',
  },
  {
    c: "toilet",
    k: "#0891B2",
    i: '<rect x="5" y="3" width="14" height="5" rx="1.5"/><path d="M5 8h14v4a7 7 0 0 1-14 0Z"/><path d="M9 16v5"/><path d="M7 21h4"/>',
  },
  {
    c: "day",
    k: "#D97706",
    i: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  },
  {
    c: "family",
    k: "#C026D3",
    i: '<circle cx="8" cy="6" r="2.5"/><circle cx="16" cy="8" r="2"/><path d="M3 21v-4a5 5 0 0 1 10 0v4"/><path d="M14 21v-3a4 4 0 0 1 7 0v3"/>',
  },
  {
    c: "minor",
    k: "#E11D48",
    i: '<circle cx="12" cy="7" r="3"/><path d="M8 21v-4a4 4 0 0 1 8 0v4"/><path d="M9 14l-2 3M15 14l2 3"/>',
  },
  {
    c: "travel",
    k: "#2563EB",
    i: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M3 10h18"/><circle cx="7" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
  },
];
var SRC_DISPLAY = (DATA.src || "")
  .replace(/\s*-\s*lc\.cx\/calais\s*/gi, "")
  .trim();
var IC = {
  map: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
  tel: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.6a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5z"/></svg>',
  eye: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  shr: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></svg>',
  gps: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><line x1="12" y1="1" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="23"/><line x1="1" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="23" y2="12"/></svg>',
  x: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  bkL: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><polyline points="15 18 9 12 15 6"/></svg>',
  bkR: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><polyline points="9 18 15 12 9 6"/></svg>',
  warn: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12" y2="17.1"/></svg>',
  info: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><line x1="12" y1="8" x2="12" y2="8.1"/></svg>',
  mail: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/></svg>',
  web: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18"/>',
  list: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/></svg>',
};
function sg(k, f) {
  try {
    var v = localStorage.getItem(k);
    return v === null ? f : v;
  } catch (e) {
    return f;
  }
}
function ss(k, v) {
  try {
    localStorage.setItem(k, v);
  } catch (e) {}
}
function toast(msg) {
  var el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.setAttribute("aria-live", "polite");
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(function () {
    el.remove();
  }, 3600);
}
var lang = sg("cal_lang", "");
if (!lang) {
  var bl = (navigator.language || "fr").slice(0, 2).toLowerCase();
  lang = LANGS.indexOf(bl) >= 0 ? bl : "fr";
}
if (LANGS.indexOf(lang) < 0) lang = "fr";
var theme = sg("cal_theme", "");
if (theme !== "night" && theme !== "sun")
  theme =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches
      ? "sun"
      : "night";
var pos = null,
  view = "home",
  cat = null,
  cur = null,
  grpIds = [];
function x(k) {
  return T[lang] && typeof T[lang][k] !== "undefined"
    ? T[lang][k]
    : T.fr[k] || k;
}
function aud(u) {
  return u === "m"
    ? x("men")
    : u === "w"
      ? x("wmn")
      : u === "c"
        ? x("children")
        : u === "min"
          ? x("minorsLbl")
          : x("evry");
}
function li(v) {
  if (!v) return "";
  return v[LANGS.indexOf(lang)] || v[0] || "";
}
function viL(v, c) {
  if (!v) return "";
  return v[LANGS.indexOf(c)] || v[0] || "";
}
function esc(v) {
  return String(v == null ? "" : v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
function pad(v) {
  return v < 10 ? "0" + v : String(v);
}
function hm(v) {
  var p = String(v).split(":");
  return +p[0] * 60 + +p[1];
}
function fm(v) {
  v = (v + 1440) % 1440;
  return pad(Math.floor(v / 60)) + ":" + pad(v % 60);
}
function dur(v) {
  if (v >= 60) {
    var h = Math.floor(v / 60),
      m = v % 60;
    return h + " h" + (m ? " " + m : "");
  }
  return v + " min";
}
function fmtDates(a) {
  var r = [];
  for (var i = 0; i < a.length; i++)
    r.push(a[i].slice(8, 10) + "/" + a[i].slice(5, 7));
  return r.join(", ");
}
function nowM() {
  var d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}
function dayN(d) {
  d = d || new Date();
  return ((d.getDay() + 6) % 7) + 1;
}
function iso(d) {
  d = d || new Date();
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}
function stale() {
  return new Date(DATA.until + "T23:59:59").getTime() < Date.now();
}
function byId(id) {
  for (var i = 0; i < DATA.S.length; i++)
    if (+DATA.S[i].i === +id) return DATA.S[i];
  return null;
}
function catMeta(c) {
  for (var i = 0; i < CAT.length; i++) if (CAT[i].c === c) return CAT[i];
  return null;
}
function catIcon(c) {
  var m = catMeta(c);
  if (!m) return "";
  return (
    '<span class="ci" style="background:' +
    m.k +
    ';background-image:linear-gradient(135deg,rgba(255,255,255,.18),rgba(0,0,0,.14))"><svg viewBox="0 0 24 24">' +
    m.i +
    "</svg></span>"
  );
}
function distM(a, b, c, d) {
  var R = 6371000,
    r = Math.PI / 180,
    dla = (c - a) * r,
    dlo = (d - b) * r,
    s =
      Math.sin(dla / 2) * Math.sin(dla / 2) +
      Math.cos(a * r) * Math.cos(c * r) * Math.sin(dlo / 2) * Math.sin(dlo / 2);
  return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}
function brng(a, b, c, d) {
  var r = Math.PI / 180,
    dl = (d - b) * r,
    y = Math.sin(dl) * Math.cos(c * r),
    z =
      Math.cos(a * r) * Math.sin(c * r) -
      Math.sin(a * r) * Math.cos(c * r) * Math.cos(dl);
  return ((Math.atan2(y, z) * 180) / Math.PI + 360) % 360;
}
function arrow(v) {
  return [
    "\u2191",
    "\u2197",
    "\u2192",
    "\u2198",
    "\u2193",
    "\u2199",
    "\u2190",
    "\u2196",
  ][Math.round(v / 45) % 8];
}
function distL(v) {
  return v < 950
    ? Math.round(v / 10) * 10 + " m"
    : (v / 1000).toFixed(1) + " km";
}
function sDist(s) {
  var p = DATA.P[s.p];
  if (!pos || !p || typeof p.la !== "number") return null;
  return distM(pos.lat, pos.lng, p.la, p.lo);
}
function closed(s, ds) {
  if (s.x && s.x.indexOf(ds) >= 0) return true;
  for (var i = 0; i < DATA.CL.length; i++)
    if (DATA.CL[i].p === s.p && DATA.CL[i].dt.indexOf(ds) >= 0) return true;
  return false;
}
function slotsOn(s, d, ds) {
  if (closed(s, ds)) return [];
  var r = [],
    a = s.s || [];
  for (var i = 0; i < a.length; i++) {
    var o = a[i];
    if ((o.d && o.d.indexOf(d) >= 0) || (o.dt && o.dt.indexOf(ds) >= 0))
      r.push(o);
  }
  r.sort(function (a, b) {
    var av = a.na ? 99999 : a.ap ? 0 : hm(a.a);
    var bv = b.na ? 99999 : b.ap ? 0 : hm(b.a);
    return av - bv;
  });
  return r;
}
function nextSlot(s) {
  var m = nowM();
  for (var o = 0; o < 8; o++) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + o);
    var a = slotsOn(s, dayN(d), iso(d));
    for (var i = 0; i < a.length; i++) {
      var sl = a[i];
      if (sl.na) return { offset: o, label: x("tbaShort") };
      if (sl.ap) {
        if (o > 0 || m < 720) return { offset: o, label: x("mrn") };
        continue;
      }
      if (o === 0 && hm(sl.a) <= m) continue;
      return { offset: o, label: sl.a };
    }
  }
  return null;
}
function status(s) {
  var m = nowM(),
    a = slotsOn(s, dayN(), iso());
  if (a.length) {
    var onlyNa = true;
    for (var q = 0; q < a.length; q++)
      if (!a[q].na) {
        onlyNa = false;
        break;
      }
    if (onlyNa) return { c: "bc", l: x("tba") };
  }
  for (var i = 0; i < a.length; i++) {
    var sl = a[i];
    if (sl.na) continue;
    if (sl.ap) {
      if (m < 720) return { c: "bo", l: x("isOpen") + " \u00b7 " + x("mrn") };
      continue;
    }
    var st = hm(sl.a),
      en = sl.b ? hm(sl.b) : st + 45;
    if (m >= st && m <= en) {
      if (en - m <= 30) return { c: "bs", l: x("closes") + " " + fm(en) };
      return { c: "bo", l: x("isOpen") + " \u2192 " + fm(en) };
    }
    if (m < st && st - m <= 180)
      return { c: "bs", l: x("inn") + " " + dur(st - m) + " \u00b7 " + sl.a };
  }
  var n = nextSlot(s);
  if (!n) return { c: "bc", l: x("closed") };
  var w =
    n.offset === 0
      ? x("tdy")
      : n.offset === 1
        ? x("tmr")
        : x("D")[(dayN() - 1 + n.offset) % 7];
  return { c: "bc", l: x("next") + " \u00b7 " + w + " " + n.label };
}
function sortD(a, b) {
  var f = sDist(a),
    s = sDist(b);
  return (f === null ? 9e9 : f) - (s === null ? 9e9 : s);
}
function subline(p, s) {
  var a = [];
  if (p && p.n) a.push(p.n);
  if (p && p.ad) a.push(p.ad);
  if (s.o) {
    var seen = false;
    for (var i = 0; i < a.length; i++)
      if (a[i].toLowerCase().indexOf(s.o.toLowerCase()) >= 0) seen = true;
    if (!seen) a.push(s.o);
  }
  return a.join(" \u00b7 ");
}
function card(s, withDesc) {
  var p = DATA.P[s.p],
    st = status(s),
    d = sDist(s),
    m = "";
  if (d !== null) {
    m +=
      '<span class="ch d">' +
      esc(distL(d)) +
      " " +
      arrow(brng(pos.lat, pos.lng, p.la, p.lo)) +
      "</span>";
    if (p.far) m += '<span class="ch">' + esc(x("far")) + "</span>";
  }
  if (s.u) m += '<span class="ch">' + esc(aud(s.u)) + "</span>";
  if (s.w) m += '<span class="ch">' + esc(x("wifi")) + "</span>";
  return (
    '<button class="c svc" data-act="det" data-id="' +
    s.i +
    '">' +
    (cat ? "" : catIcon(s.c)) +
    '<div class="cb"><span class="bg ' +
    st.c +
    '">' +
    esc(st.l) +
    '</span><div class="ti">' +
    esc(li(s.l)) +
    '</div><div class="su">' +
    esc(subline(p, s)) +
    "</div>" +
    (withDesc && li(s.d) ? '<div class="gd">' + esc(li(s.d)) + "</div>" : "") +
    (m ? '<div class="mt">' + m + "</div>" : "") +
    "</div></button>"
  );
}
function quick(s) {
  var p = DATA.P[s.p],
    meta = s.p === "off" ? s.o : subline(p, s);
  return (
    '<button class="q" data-act="det" data-id="' +
    s.i +
    '">' +
    catIcon(s.c) +
    '<span class="qb"><b>' +
    esc(li(s.l)) +
    "</b><s>" +
    esc(meta) +
    "</s></span>" +
    (s.url ? '<span class="qx">' + esc(x("ext")) + "</span>" : "") +
    "</button>"
  );
}
function quickGroup(arr) {
  var s = arr[0],
    ids = [];
  for (var i = 0; i < arr.length; i++) ids.push(arr[i].i);
  return (
    '<button class="q" data-act="grp" data-id="' +
    ids.join(",") +
    '">' +
    catIcon(s.c) +
    '<span class="qb"><b>' +
    esc(li(s.l)) +
    "</b><s>" +
    arr.length +
    " " +
    esc(x("places")) +
    "</s></span></button>"
  );
}
function quickList(arr) {
  var order = [],
    map = {},
    out = "",
    i,
    k;
  for (i = 0; i < arr.length; i++) {
    k = arr[i].grp || "i" + arr[i].i;
    if (!map[k]) {
      map[k] = [];
      order.push(k);
    }
    map[k].push(arr[i]);
  }
  for (i = 0; i < order.length; i++) {
    var g = map[order[i]];
    out += g.length > 1 ? quickGroup(g) : quick(g[0]);
  }
  return out;
}
function home() {
  var h = "";
  if (stale())
    h +=
      '<div class="ban wn">' +
      IC.warn +
      "<span>" +
      esc(x("old")) +
      "</span></div>";
  h += '<h1 class="s">' + esc(x("need")) + '</h1><div class="tiles">';
  for (var i = 0; i < CAT.length; i++) {
    var ca = CAT[i];
    h +=
      '<button class="tile" data-act="cat" data-id="' +
      ca.c +
      '"><span class="ic" style="background:' +
      ca.k +
      ';background-image:linear-gradient(135deg,rgba(255,255,255,.18),rgba(0,0,0,.14))"><svg viewBox="0 0 24 24">' +
      ca.i +
      "</svg></span><b>" +
      esc(x(ca.c)) +
      "</b></button>";
  }
  h += "</div>";
  if (PHARE_URL)
    h +=
      '<a class="phare" href="' +
      esc(PHARE_URL) +
      '"><img src="phare-icon.png" width="44" height="44" alt="" loading="lazy" /><span class="ph-b"><b>' +
      esc(x("phareT")) +
      "</b><span>" +
      esc(x("phareB")) +
      '</span></span><span class="ph-a">' +
      esc(x("phareA")) +
      " \u203a</span></a>";
  var open = [],
    soon = [];
  for (i = 0; i < DATA.S.length; i++) {
    var c = status(DATA.S[i]).c;
    if (c === "bo") open.push(DATA.S[i]);
    else if (c === "bs") soon.push(DATA.S[i]);
  }
  if (pos) {
    open.sort(sortD);
    soon.sort(sortD);
  }
  if (open.length) {
    h += '<h2 class="s">' + esc(x("open")) + " \u00b7 " + open.length + "</h2>";
    for (i = 0; i < Math.min(open.length, 4); i++) h += card(open[i]);
  }
  if (soon.length) {
    h += '<h2 class="s">' + esc(x("soon")) + "</h2>";
    for (i = 0; i < Math.min(soon.length, 3); i++) h += card(soon[i]);
  }
  if (!open.length && !soon.length)
    h +=
      '<div class="ban nf">' +
      IC.info +
      "<span>" +
      esc(x("none")) +
      "</span></div>";
  h += '<h2 class="s">' + esc(x("myday")) + "</h2>";
  var moments = [
      { k: "matin", t: x("matin") },
      { k: "apresmidi", t: x("apresmidi") },
      { k: "soir", t: x("soir") },
    ],
    groups = { matin: [], apresmidi: [], soir: [] },
    seen = {},
    cm = nowM();
  for (i = 0; i < DATA.S.length; i++) {
    var s = DATA.S[i],
      ts = slotsOn(s, dayN(), iso());
    for (var j = 0; j < ts.length; j++) {
      var sl = ts[j];
      if (sl.na || (sl.a === "00:00" && sl.b === "23:59")) continue;
      var mk = sl.ap
          ? "matin"
          : hm(sl.a) < 720
            ? "matin"
            : hm(sl.a) < 1080
              ? "apresmidi"
              : "soir",
        tl = sl.ap ? "" : sl.b ? sl.a + "\u2013" + sl.b : sl.a,
        gk = li(s.l) + "|" + mk + "|" + tl;
      if (seen[gk]) {
        seen[gk].ids.push(s.i);
        continue;
      }
      seen[gk] = {
        ids: [s.i],
        s: s,
        tl: tl,
        start: sl.ap ? -1 : hm(sl.a),
        end: sl.ap ? 720 : sl.b ? hm(sl.b) : hm(sl.a) + 45,
      };
      groups[mk].push(seen[gk]);
    }
  }
  var hasDay = false;
  for (i = 0; i < moments.length; i++) {
    var arr = groups[moments[i].k];
    if (!arr.length) continue;
    hasDay = true;
    arr.sort(function (a, b) {
      return a.start - b.start || li(a.s.l).localeCompare(li(b.s.l));
    });
    h +=
      '<div class="day-g"><div class="day-h">' +
      esc(moments[i].t) +
      '</div><div class="day-l">';
    for (j = 0; j < arr.length; j++) {
      var g = arr[j],
        gs = g.s,
        gp = DATA.P[gs.p],
        gpa = g.end < cm,
        meta = [];
      if (g.tl) meta.push(g.tl);
      meta.push(
        g.ids.length > 1 ? g.ids.length + " " + x("places") : gp ? gp.n : "",
      );
      if (gpa) meta.push(x("past"));
      h +=
        '<button class="day-i' +
        (gpa ? " pa" : "") +
        '" data-act="' +
        (g.ids.length > 1 ? "grp" : "det") +
        '" data-id="' +
        (g.ids.length > 1 ? g.ids.join(",") : gs.i) +
        '"><span class="day-n">' +
        esc(li(gs.l)) +
        '</span><span class="day-m">' +
        esc(meta.join(" \u00b7 ")) +
        "</span></button>";
    }
    h += "</div></div>";
  }
  if (!hasDay)
    h +=
      '<div class="ban nf">' +
      IC.info +
      "<span>" +
      esc(x("noDay")) +
      "</span></div>";
  var anytime = [],
    remote = [];
  for (i = 0; i < DATA.S.length; i++) {
    var s3 = DATA.S[i],
      sl3 = s3.s || [],
      allNa = sl3.length > 0,
      has247 = false;
    for (j = 0; j < sl3.length; j++) {
      if (!sl3[j].na) allNa = false;
      if (sl3[j].a === "00:00" && sl3[j].b === "23:59") has247 = true;
    }
    if (!allNa && !has247) continue;
    if (s3.p === "off" || s3.res) {
      if (s3.c !== "minor") remote.push(s3);
    } else anytime.push(s3);
  }
  if (pos) anytime.sort(sortD);
  if (anytime.length) {
    h +=
      '<h2 class="s">' +
      esc(x("anytime")) +
      '<small class="ss">' +
      esc(x("anytimeSub")) +
      '</small></h2><div class="quick">';
    h += quickList(anytime);
    h += "</div>";
  }
  if (remote.length) {
    h +=
      '<h2 class="s">' +
      esc(x("resources")) +
      '<small class="ss">' +
      esc(x("resourcesSub")) +
      '</small></h2><div class="quick">';
    h += quickList(remote);
    h += "</div>";
  }
  h +=
    '<div style="margin-top:14px"><button class="a f" data-act="cat">' +
    IC.list +
    esc(x("seeAll")) +
    "</button></div>";
  h +=
    '<div class="fr">' +
    esc(x("free")) +
    '</div><div class="src">' +
    esc(SRC_DISPLAY) +
    "</div>";
  document.getElementById("app").innerHTML = h;
}
function list() {
  var res = [];
  for (var i = 0; i < DATA.S.length; i++)
    if (!cat || DATA.S[i].c === cat) res.push(DATA.S[i]);
  if (pos) res.sort(sortD);
  else
    res.sort(function (a, b) {
      var o = { bo: 0, bs: 1, bc: 2 };
      return o[status(a).c] - o[status(b).c];
    });
  var cm = catMeta(cat),
    h =
      '<button class="bk" data-act="home">' +
      bk() +
      esc(x("back")) +
      '</button><div class="ph">' +
      (cm ? catIcon(cat) : "") +
      "<div><h1>" +
      esc(cat ? x(cat) : x("all")) +
      '</h1><div class="cnt">' +
      res.length +
      " " +
      esc(x("places")) +
      "</div></div></div>";
  if (!pos)
    h +=
      '<button class="a f" data-act="loc" style="margin-bottom:12px">' +
      IC.gps +
      esc(x("loc")) +
      "</button>";
  for (i = 0; i < res.length; i++) h += card(res[i]);
  h += '<div class="src">' + esc(SRC_DISPLAY) + "</div>";
  document.getElementById("app").innerHTML = h;
}
function detail() {
  var s = byId(cur);
  if (!s) {
    view = "home";
    render();
    return;
  }
  var p = DATA.P[s.p],
    st = status(s),
    d = sDist(s);
  var h =
    '<button class="bk" data-act="' +
    (cat ? "cat" : "home") +
    '" data-id="' +
    (cat || "") +
    '">' +
    bk() +
    esc(x("back")) +
    '</button><div class="c svc det">' +
    catIcon(s.c) +
    '<div class="cb"><span class="bg ' +
    st.c +
    '">' +
    esc(st.l) +
    '</span><div class="ti" style="font-size:20px">' +
    esc(li(s.l)) +
    '</div><div class="su" style="font-size:15px">' +
    esc(subline(p, s)) +
    "</div>";
  if (d !== null)
    h +=
      '<div class="mt"><span class="ch d">' +
      esc(distL(d)) +
      " " +
      arrow(brng(pos.lat, pos.lng, p.la, p.lo)) +
      "</span>" +
      (p.far ? '<span class="ch">' + esc(x("far")) + "</span>" : "") +
      "</div>";
  h +=
    '<div class="mt"><span class="ch">' +
    esc(aud(s.u)) +
    "</span>" +
    (s.w ? '<span class="ch">' + esc(x("wifi")) + "</span>" : "") +
    "</div></div></div>";
  var ds = li(s.d);
  if (ds)
    h +=
      '<div class="desc"><h2 class="s">' +
      esc(x("desc")) +
      "</h2><p>" +
      esc(ds) +
      "</p></div>";
  if (s.g && s.g.length) {
    h += '<div class="chips">';
    for (var gi = 0; gi < s.g.length; gi++) {
      var gt = s.g[gi];
      h +=
        '<span class="chip">' +
        esc(x(gt === "free" ? "freeTag" : gt)) +
        "</span>";
    }
    h += "</div>";
  }
  if (s.x && s.x.length)
    h +=
      '<div class="ex">' +
      IC.warn +
      "<span><b>" +
      esc(x("exceptions")) +
      "</b> " +
      esc(fmtDates(s.x)) +
      "</span></div>";
  var sl = s.s || [],
    sh = "",
    naSlots = false;
  for (var ni = 0; ni < sl.length; ni++) if (sl[ni].na) naSlots = true;
  if (sl.length) {
    sh += '<h2 class="s">' + esc(x("sched")) + "</h2>";
    var bd = {},
      dated = [];
    for (var i = 0; i < sl.length; i++) {
      var o = sl[i];
      if (o.na) continue;
      if (o.dt) {
        dated.push(o);
        continue;
      }
      if (!o.d) continue;
      for (var j = 0; j < o.d.length; j++) {
        if (!bd[o.d[j]]) bd[o.d[j]] = [];
        bd[o.d[j]].push(o);
      }
    }
    if (naSlots)
      sh +=
        '<div class="sr"><span class="dy">' +
        esc(x("anytime")) +
        '</span><span class="hr">' +
        esc(x("anytimeSub")) +
        "</span></div>";
    var grp = [];
    for (var dn = 1; dn <= 7; dn++) {
      if (!bd[dn]) continue;
      var tm = [];
      for (j = 0; j < bd[dn].length; j++) {
        var o2 = bd[dn][j];
        tm.push(o2.ap ? x("mrn") : o2.a + (o2.b ? "-" + o2.b : ""));
      }
      var gl = tm.join(" / "),
        lg = grp[grp.length - 1];
      if (lg && lg.lbl === gl && lg.to === dn - 1) {
        lg.to = dn;
        if (dn === dayN()) lg.today = true;
      } else grp.push({ from: dn, to: dn, lbl: gl, today: dn === dayN() });
    }
    for (var g2i = 0; g2i < grp.length; g2i++) {
      var g2 = grp[g2i],
        gn = x("D")[g2.from - 1];
      if (g2.to > g2.from) gn += " \u2013 " + x("D")[g2.to - 1];
      sh +=
        '<div class="sr' +
        (g2.today ? " t" : "") +
        '"><span class="dy">' +
        esc(gn) +
        '</span><span class="hr">' +
        esc(g2.lbl) +
        "</span></div>";
    }
    if (dated.length) {
      var dl = [];
      for (i = 0; i < dated.length; i++)
        for (j = 0; j < dated[i].dt.length; j++)
          dl.push(
            dated[i].dt[j].slice(8, 10) +
              "/" +
              dated[i].dt[j].slice(5, 7) +
              " " +
              dated[i].a,
          );
      sh +=
        '<div class="sr"><span class="dy" style="color:var(--acc)">' +
        esc(x("dOnly")) +
        '</span><span class="hr">' +
        esc(dl.join(" \u00b7 ")) +
        "</span></div>";
    }
  }
  var note =
    s.n && N[s.n] ? '<div class="nb">' + esc(li(N[s.n])) + "</div>" : "";
  var ah = '<div class="acts">';
  if (p && typeof p.la === "number")
    ah +=
      '<a class="a p" href="geo:' +
      p.la +
      "," +
      p.lo +
      "?q=" +
      p.la +
      "," +
      p.lo +
      "(" +
      encodeURIComponent(p.n) +
      ')">' +
      IC.map +
      esc(x("route")) +
      "</a>";
  if (s.t)
    ah +=
      '<a class="a" href="tel:' +
      esc(s.t) +
      '">' +
      IC.tel +
      esc(x("call")) +
      "</a>";
  if (s.t && (s.wa || s.t.charAt(0) === "+"))
    ah +=
      '<a class="a" target="_blank" rel="noopener" href="https://wa.me/' +
      s.t.replace(/\D/g, "") +
      '">' +
      IC.wa +
      esc(x("wa")) +
      "</a>";
  if (s.em)
    ah +=
      '<a class="a" href="mailto:' +
      esc(s.em) +
      '">' +
      IC.mail +
      esc(x("email")) +
      "</a>";
  if (s.url)
    ah +=
      '<a class="a" target="_blank" rel="noopener" href="' +
      esc(s.url) +
      '">' +
      IC.web +
      esc(x("site")) +
      "</a>";
  ah +=
    '<button class="a f" data-act="mon" data-id="' +
    s.i +
    '">' +
    IC.eye +
    esc(x("show")) +
    '</button><button class="a f" data-act="share" data-id="' +
    s.i +
    '">' +
    IC.shr +
    esc(x("share")) +
    "</button>";
  if (!pos)
    ah +=
      '<button class="a f" data-act="loc">' +
      IC.gps +
      esc(x("loc")) +
      "</button>";
  ah += "</div>";
  h += ah + sh + note + '<div class="src">' + esc(SRC_DISPLAY) + "</div>";
  document.getElementById("app").innerHTML = h;
}
function statusIn(s, c) {
  var o = lang;
  lang = c;
  var l = status(s).l;
  lang = o;
  return l;
}
function bilingual(id) {
  var s = byId(id);
  if (!s) return;
  var p = DATA.P[s.p],
    st = status(s),
    col =
      st.c === "bo"
        ? "var(--open)"
        : st.c === "bs"
          ? "var(--soon)"
          : "var(--clo)";
  function pan(c, label) {
    var d = s.d ? '<div class="nb">' + esc(viL(s.d, c)) + "</div>" : "";
    var n =
      s.n && N[s.n] ? '<div class="nb">' + esc(viL(N[s.n], c)) + "</div>" : "";
    return (
      '<div class="mc"' +
      (T[c] && T[c].dir === "rtl" ? ' dir="rtl"' : "") +
      '><div class="ml">' +
      esc(label) +
      '</div><div class="mt2">' +
      esc(viL(s.l, c)) +
      '</div><div class="mp">' +
      esc(p ? p.n : "") +
      '</div><div class="mh" style="color:' +
      col +
      '">' +
      esc(statusIn(s, c)) +
      "</div>" +
      d +
      n +
      "</div>"
    );
  }
  var o = document.createElement("div"),
    second = lang === "fr" ? "en" : lang;
  o.className = "ov";
  o.innerHTML =
    '<div class="ovt" style="background:var(--acc)"><button class="ib" data-act="close">' +
    IC.x +
    "</button><b>" +
    esc(x("show")) +
    '</b></div><div class="mw">' +
    pan("fr", "Fran\u00e7ais") +
    pan(second, T[second].nm) +
    '</div><p style="text-align:center;color:var(--mut);font-size:13px;padding:12px 14px">' +
    esc(x("hint")) +
    "</p>";
  document.getElementById("ovr").innerHTML = "";
  document.getElementById("ovr").appendChild(o);
}
function emergency() {
  var o = document.createElement("div");
  o.className = "ov";
  var h =
    '<div class="ovt" style="background:var(--sos)"><button class="ib" data-act="close">' +
    IC.x +
    "</button><b>" +
    esc(x("sosT")) +
    '</b></div><div style="padding:14px">';
  for (var i = 0; i < DATA.EM.length; i++) {
    var e = DATA.EM[i];
    h +=
      '<a href="tel:' +
      esc(e.t) +
      '" class="eb"><div class="n">' +
      esc(e.n) +
      '</div><div><div class="l">' +
      esc(x(e.k)) +
      '</div><div class="g">' +
      esc(x(e.k + "s")) +
      "</div></div></a>";
  }
  h +=
    '<div class="gps"><div style="font-weight:800;font-size:15px">' +
    esc(x("gpsT")) +
    '</div><div class="co" id="coD">' +
    (pos
      ? esc(pos.lat.toFixed(5) + " , " + pos.lng.toFixed(5))
      : esc(x("gpsN"))) +
    '</div><div class="acts" style="margin-top:10px"><button class="a p" data-act="gpsos">' +
    IC.gps +
    esc(x("gpsB")) +
    '</button><button class="a" id="smsB" data-act="gpssms"' +
    (pos ? "" : " disabled") +
    ">" +
    esc(x("gpsS")) +
    "</button></div></div></div>";
  o.innerHTML = h;
  document.getElementById("ovr").innerHTML = "";
  document.getElementById("ovr").appendChild(o);
}
function geoErr(e) {
  var m = x("gpsN");
  if (e && e.code === 1) m += " " + x("gpsDenied");
  else if (e && e.code === 3) m += " " + x("gpsTimeout");
  toast(m);
}
function locate(cb) {
  if (!navigator.geolocation) {
    toast(x("gpsN"));
    return;
  }
  navigator.geolocation.getCurrentPosition(
    function (r) {
      pos = { lat: r.coords.latitude, lng: r.coords.longitude };
      if (typeof cb === "function") cb();
      else render();
    },
    geoErr,
    { timeout: 30000, maximumAge: 120000, enableHighAccuracy: true },
  );
}
function locEm() {
  locate(function () {
    var d = document.getElementById("coD"),
      b = document.getElementById("smsB");
    if (d) d.textContent = pos.lat.toFixed(5) + " , " + pos.lng.toFixed(5);
    if (b) b.disabled = false;
  });
}
function sms() {
  if (!pos) {
    locEm();
    return;
  }
  window.location.href =
    "sms:?body=" +
    encodeURIComponent(
      "Position GPS: " +
        pos.lat.toFixed(6) +
        ", " +
        pos.lng.toFixed(6) +
        "\nhttps://maps.google.com/?q=" +
        pos.lat +
        "," +
        pos.lng,
    );
}
function share(id) {
  var s = byId(id);
  if (!s) return;
  var p = DATA.P[s.p],
    st = status(s),
    t = li(s.l) + "\n" + (p ? p.n : "") + " \u00b7 " + s.o + "\n" + st.l;
  if (p && typeof p.la === "number")
    t += "\nhttps://maps.google.com/?q=" + p.la + "," + p.lo;
  t += "\n\n" + DATA.src;
  if (navigator.share)
    navigator.share({ title: x("bd"), text: t }).catch(function () {});
  else if (navigator.clipboard && navigator.clipboard.writeText)
    navigator.clipboard
      .writeText(t)
      .then(function () {
        toast(x("copied"));
      })
      .catch(function () {
        cpy(t);
      });
  else cpy(t);
}
function cpy(t) {
  var a = document.createElement("textarea");
  a.value = t;
  a.style.position = "fixed";
  a.style.opacity = "0";
  document.body.appendChild(a);
  a.select();
  try {
    document.execCommand("copy");
    toast(x("copied"));
  } catch (e) {
    prompt(lang === "en" ? "Copy this:" : "Copiez ceci:", t);
  }
  document.body.removeChild(a);
}
function langs() {
  var sh = document.createElement("div");
  sh.className = "sh";
  var h =
    '<div class="in"><h3 style="margin:4px 0 16px;font-weight:800">' +
    esc(x("lang")) +
    '</h3><div class="lg">';
  for (var i = 0; i < LANGS.length; i++) {
    var l = LANGS[i];
    h +=
      '<button class="lo' +
      (l === lang ? " on" : "") +
      '" data-act="setlang" data-id="' +
      l +
      '">' +
      esc(T[l].nm) +
      "</button>";
  }
  h += "</div></div>";
  sh.innerHTML = h;
  sh.addEventListener("click", function (e) {
    if (e.target === sh) sh.remove();
  });
  document.getElementById("shr").innerHTML = "";
  document.getElementById("shr").appendChild(sh);
}
function bk() {
  return T[lang].dir === "rtl" ? IC.bkR : IC.bkL;
}
function setDir() {
  document.documentElement.lang = lang;
  document.documentElement.dir = T[lang].dir;
  document.documentElement.setAttribute("data-theme", theme);
  var m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", theme === "sun" ? "#f8fafc" : "#000000");
}
function hdr() {
  var bt = document.getElementById("bdTxt");
  if (bt) bt.textContent = x("bd");
  document.getElementById("sosT").textContent = x("sos");
  var on = navigator.onLine,
    pl = document.getElementById("np");
  pl.className = "pil" + (on ? " on" : "");
  document.getElementById("npT").textContent = on ? x("on") : x("off");
  pl.setAttribute("aria-label", on ? x("on") : x("off"));
  var tb = document.querySelector('[data-act="theme"]');
  if (tb) {
    tb.setAttribute("aria-label", x("theme"));
    tb.setAttribute("title", x("theme"));
  }
  var lb = document.querySelector('[data-act="lang"]');
  if (lb) {
    lb.setAttribute("aria-label", x("lang"));
    lb.setAttribute("title", x("lang"));
  }
  document.getElementById("thI").innerHTML =
    theme === "night"
      ? '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/></svg>'
      : '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
}
function groupView() {
  var arr = [];
  for (var i = 0; i < grpIds.length; i++) {
    var s = byId(grpIds[i]);
    if (s) arr.push(s);
  }
  if (!arr.length) {
    view = "home";
    render();
    return;
  }
  if (pos) arr.sort(sortD);
  var first = arr[0],
    h =
      '<button class="bk" data-act="home">' +
      bk() +
      esc(x("back")) +
      '</button><div class="ph">' +
      catIcon(first.c) +
      "<div><h1>" +
      esc(li(first.l)) +
      '</h1><div class="cnt">' +
      arr.length +
      " " +
      esc(x("places")) +
      "</div></div></div>";
  for (i = 0; i < arr.length; i++) h += card(arr[i], true);
  h += '<div class="src">' + esc(SRC_DISPLAY) + "</div>";
  document.getElementById("app").innerHTML = h;
}
function render() {
  setDir();
  hdr();
  if (view === "home") home();
  else if (view === "cat") list();
  else if (view === "det") detail();
  else if (view === "grp") groupView();
  else {
    view = "home";
    home();
  }
  window.scrollTo(0, 0);
}
document.addEventListener("click", function (e) {
  var el = e.target.closest ? e.target.closest("[data-act]") : null;
  if (!el) return;
  e.preventDefault();
  var act = el.getAttribute("data-act"),
    id = el.getAttribute("data-id");
  if (act === "home") {
    view = "home";
    cat = null;
    render();
  } else if (act === "cat") {
    view = "cat";
    cat = id || null;
    render();
  } else if (act === "det") {
    view = "det";
    cur = +id;
    render();
  } else if (act === "grp") {
    view = "grp";
    grpIds = String(id).split(",").map(Number);
    render();
  } else if (act === "sos") {
    emergency();
  } else if (act === "lang") {
    langs();
  } else if (act === "setlang") {
    if (LANGS.indexOf(id) >= 0) {
      lang = id;
      ss("cal_lang", lang);
      document.getElementById("shr").innerHTML = "";
      render();
    }
  } else if (act === "theme") {
    theme = theme === "night" ? "sun" : "night";
    ss("cal_theme", theme);
    render();
  } else if (act === "close") {
    var l = el.closest(".ov,.sh");
    if (l) l.remove();
  } else if (act === "loc") {
    locate();
  } else if (act === "gpsos") {
    locEm();
  } else if (act === "gpssms") {
    sms();
  } else if (act === "mon") {
    bilingual(+id);
  } else if (act === "share") {
    share(+id);
  }
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    var l = document.querySelector(".ov,.sh");
    if (l) l.remove();
  }
});

/* ====== HORS LIGNE + MISE A JOUR EN LIGNE ====== */
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  });
}
function updBanner(nv) {
  if (document.getElementById("updB")) return;
  var b = document.createElement("button");
  b.id = "updB";
  b.className = "ban nf";
  b.style.cssText = "width:100%;text-align:start;cursor:pointer";
  b.innerHTML =
    IC.info +
    "<span><b>" +
    esc(nv) +
    "</b> — " +
    esc(
      lang === "en"
        ? "New guide available. Tap to update."
        : lang === "ar"
          ? "\u062f\u0644\u064a\u0644 \u062c\u062f\u064a\u062f \u0645\u062a\u0627\u062d. \u0627\u0636\u063a\u0637 \u0644\u0644\u062a\u062d\u062f\u064a\u062b."
          : "Nouveau guide disponible. Touchez pour actualiser.",
    ) +
    "</span>";
  b.onclick = function () {
    b.textContent = lang === "en" ? "Updating..." : "Mise à jour...";
    var done = function () {
      location.reload();
    };
    if (window.caches && caches.keys)
      caches
        .keys()
        .then(function (k) {
          return Promise.all(
            k.map(function (n) {
              return caches.delete(n);
            }),
          );
        })
        .then(done)
        .catch(done);
    else done();
  };
  var app = document.getElementById("app");
  app.insertBefore(b, app.firstChild);
}
function checkUpdate() {
  if (!navigator.onLine || location.protocol === "file:") return;
  fetch("data.js?t=" + Date.now(), { cache: "no-store" })
    .then(function (r) {
      if (!r.ok) throw 0;
      return r.text();
    })
    .then(function (t) {
      var m = t.match(/["']?v["']?\s*:\s*["'](\d{4}-\d{2})["']/);
      if (m && m[1] > DATA.v) updBanner(m[1]);
    })
    .catch(function () {});
}
window.addEventListener("online", function () {
  hdr();
  checkUpdate();
});
setTimeout(checkUpdate, 2500);

/* ====== ALERTES PARTENAIRES ====== */
var ALERTS = window.NAG_ALERTS || { items: [] };
IC.stop =
  '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><polygon points="7.9 1 16.1 1 23 7.9 23 16.1 16.1 23 7.9 23 1 16.1 1 7.9 1"/><line x1="12" y1="8" x2="12" y2="13"/><line x1="12" y1="16.4" x2="12" y2="16.5"/></svg>';
function alT(o) {
  if (!o) return "";
  return o[lang] || o.fr || o[Object.keys(o)[0]] || "";
}
function alActive() {
  var now = Date.now(),
    out = [],
    it = ALERTS.items || [];
  for (var i = 0; i < it.length; i++) {
    var a = it[i];
    if (a.until) {
      var u = a.until.length <= 10 ? a.until + "T23:59" : a.until;
      if (new Date(u).getTime() < now) continue;
    }
    out.push(a);
  }
  return out;
}
function alGlobal() {
  return alActive().filter(function (a) {
    return a.scope === "all";
  });
}
function alSev(s) {
  return s === "stop" ? "al-stop" : s === "info" ? "al-info" : "al-warn";
}
function alIcon(s) {
  return s === "info" ? IC.info : s === "stop" ? IC.stop : IC.warn;
}
function alUntil(a) {
  if (!a.until) return "";
  var d = new Date(a.until.length <= 10 ? a.until + "T23:59" : a.until);
  return iso(d) === iso()
    ? x("tdy")
    : d.getDate() + "/" + pad(d.getMonth() + 1);
}
function cardAlert(id) {
  var s = byId(id);
  if (!s) return null;
  var act = alActive(),
    best = null,
    rank = { stop: 3, warn: 2, info: 1 };
  for (var i = 0; i < act.length; i++) {
    var a = act[i];
    if (a.scope === "all") continue;
    var hit = (a.svc && +a.svc === +id) || (a.place && a.place === s.p);
    if (hit && (!best || (rank[a.sev] || 2) > (rank[best.sev] || 2))) best = a;
  }
  return best;
}
function alLine(a, inCard) {
  var sm = ' style="margin:9px 0 0;padding:8px 10px;font-size:13px"';
  var st = inCard ? sm : "";
  var tm =
    !inCard && a.until
      ? '<span class="tm">' +
        esc(alUntil(a) === x("tdy") ? x("tdy") : x("inn") + " " + alUntil(a)) +
        "</span>"
      : "";
  return (
    '<div class="alert ' +
    alSev(a.sev) +
    '"' +
    st +
    ">" +
    alIcon(a.sev) +
    "<span>" +
    esc(alT(a.t)) +
    tm +
    "</span></div>"
  );
}
function injectAlerts() {
  var app = document.getElementById("app");
  if (!app) return;
  if (view === "home") {
    var g = alGlobal();
    for (var i = g.length - 1; i >= 0; i--) {
      var d = document.createElement("div");
      d.innerHTML = alLine(g[i], false);
      app.insertBefore(d.firstChild, app.firstChild);
    }
  }
  if (view === "det") {
    var a = cardAlert(cur);
    if (a) {
      var first = app.querySelector(".c");
      if (first) {
        var w = document.createElement("div");
        w.innerHTML = alLine(a, false);
        first.parentNode.insertBefore(w.firstChild, first.nextSibling);
      }
    }
  }
  var cards = app.querySelectorAll(".c[data-id]");
  for (var j = 0; j < cards.length; j++) {
    var ca = cardAlert(cards[j].getAttribute("data-id"));
    if (ca) {
      var box = document.createElement("div");
      box.innerHTML = alLine(ca, true);
      cards[j].appendChild(box.firstChild);
    }
  }
}
var _render0 = render;
render = function () {
  _render0();
  injectAlerts();
};
function refreshAlerts() {
  if (!navigator.onLine || location.protocol === "file:") return;
  fetch("alerts.js?t=" + Date.now(), { cache: "no-store" })
    .then(function (r) {
      return r.ok ? r.text() : Promise.reject();
    })
    .then(function (t) {
      var sb = {};
      new Function("window", t)(sb);
      if (sb.NAG_ALERTS) {
        ALERTS = sb.NAG_ALERTS;
        render();
      }
    })
    .catch(function () {});
}
window.addEventListener("online", refreshAlerts);
setTimeout(refreshAlerts, 2600);
if (window.matchMedia) {
  var mq = window.matchMedia("(prefers-color-scheme: light)");
  var onMq = function (e) {
    if (!sg("cal_theme", "")) {
      theme = e.matches ? "sun" : "night";
      render();
    }
  };
  if (mq.addEventListener) mq.addEventListener("change", onMq);
  else if (mq.addListener) mq.addListener(onMq);
}
render();
