(function () {
  "use strict";

  var D = window.PHARE_DATA;
  var R = window.PHARE_RIGHTS;

  var LANGS = [
    { id: "fr", label: "Français", dir: "ltr" },
    { id: "en", label: "English", dir: "ltr" },
    { id: "ar", label: "العربية", dir: "rtl" },
  ];

  var T = {
    fr: {
      app: "PHARE",
      tagline: "Mes droits, ma route",
      langTitle: "Choisis ta langue",
      langNote: "Tu pourras changer de langue à tout moment.",
      next: "Continuer",
      skip: "Passer",
      back: "Retour",
      w1t: "Tu as des droits.",
      w1d: "En France, un enfant seul doit être protégé. PHARE t'explique comment demander de l'aide.",
      w2t: "Rien n'est enregistré.",
      w2d: "Pas de compte. Pas de nom. Pas de trace. Tu peux tout effacer.",
      w3t: "Tu peux quitter vite.",
      w3d: "Le bouton en haut remplace l'écran. Tu peux fermer l'application à tout moment.",
      entryQ: "Tu as moins de 18 ans et tu es seul ?",
      yes: "Oui",
      dontknow: "Je ne sais pas",
      no: "Non",
      homeQ: "Que cherches-tu ?",
      tonight: "Ce soir, que cherches-tu ?",
      aide: "Aide maintenant",
      aideSub: "Dormir, manger, se soigner, appeler",
      rights: "Mes droits",
      rightsSub: "Comprendre et demander",
      where: "Où aller",
      whereSub: "Lieux et horaires",
      show: "Montrer",
      showSub: "Cartes à présenter",
      sleep: "Dormir",
      food: "Manger",
      health: "Me soigner",
      call: "Appeler",
      danger: "Danger",
      emergency: "Numéros d'urgence",
      emergencySub: "Appuie pour appeler.",
      rightsTitle: "Mes droits",
      stepsTitle: "Le parcours MNA, étape par étape",
      modulesTitle: "Comprendre mes droits",
      whereTitle: "Où aller",
      whereNote:
        "Version 0 : Calais. Boulogne, Dunkerque et Grande-Synthe arrivent ensuite.",
      filterAll: "Tout",
      openNow: "Ouvert maintenant",
      closed: "Fermé",
      today: "Aujourd'hui",
      noTime: "Sans horaire fixe",
      noPlace: "Sans adresse fixe",
      empty: "Aucun lieu pour ce filtre.",
      showTitle: "Cartes à montrer",
      showHint:
        "Montre cette phrase à un adulte de confiance ou à un professionnel.",
      close: "Fermer",
      docsTitle: "Mes documents",
      docsHint: "Cette liste reste sur ton téléphone. Rien n'est envoyé.",
      docsTip:
        "Envoie aussi une photo de tes papiers à une personne de confiance.",
      docsItems: [
        "Acte de naissance ou extrait, original ou photo",
        "Carte d'identité ou passeport, original ou photo",
        "Tout papier reçu en France (convocation, décision, attestation)",
        "Nom et téléphone de mon éducateur ou de mon référent",
        "Dates et lieux de mes rendez-vous importants",
        "Nom de mon avocat, s'il y en a un",
      ],
      clear: "Tout effacer",
      clearAsk: "Effacer la langue, la liste et les données de l'application ?",
      ecouter: "Écouter",
      orienteur: "Orienteur",
      glossTitle: "Glossaire",
      aboutTitle: "À propos",
      aboutBody:
        "PHARE informe les mineurs isolés et les personnes en transit sur leurs droits en France. Application gratuite, hors ligne, sans compte et sans collecte.",
      limits:
        "PHARE ne remplace pas un avocat. Les informations sont à vérifier avec un professionnel.",
      source: "Source",
      updated: "Mise à jour",
      version: "Version",
      aValider:
        "Information en cours de validation juridique. Vérifie auprès d'un professionnel.",
      frOnly: "Contenu affiché en français. Traduction à venir.",
      callBtn: "Appeler",
      routeBtn: "Itinéraire",
      points: "Ce qu'il faut savoir",
      askBlock: "Ce que je peux demander",
      helpBlock: "Qui peut m'aider",
      warning: "Attention",
      legal: "Base légale",
      menu: "Menu",
      calaisNow: "Calais Now",
      calaisNowSub: "Lieux, horaires et aide pratique",
      about: "À propos",
      menuTitle: "Plus",
      quit: "Quitter vite",
      neutralTitle: "Météo",
      neutralBody: "Calais : 12 °C, ciel couvert. Vent modéré.",
      neutralBack: "Revenir",
      sosTitle: "Besoin d'aide tout de suite ?",
      sosBody: "Appelle un numéro. Reste en ligne si tu peux.",
      step: "Étape",
      legal: "Juridique",
      day: "Accueil de jour",
      cloth: "Vêtements",
      toilet: "Toilettes",
      shower: "Douches",
      water: "Eau",
      charge: "Recharge",
      women: "Femmes",
      family: "Familles",
      minor: "Mineurs",
      travel: "Transport",
      morning: "Matin",
      week: "Horaires de la semaine",
      exc: "Fermetures exceptionnelles",
      textSize: "Texte plus grand",
      textSizeOn: "Texte normal",
      entryLink: "Tu as moins de 18 ans et tu es seul ?",
      entryLinkSub: "Réponds à la question pour voir les bons droits.",
      adultTitle: "Tu as 18 ans ou plus ?",
      adultBody: "Calais Now t'aide aussi : lieux, horaires et aide pratique.",
      openCalaisNow: "Ouvrir Calais Now",
      website: "Site web",
      d1: "Lundi",
      d2: "Mardi",
      d3: "Mercredi",
      d4: "Jeudi",
      d5: "Vendredi",
      d6: "Samedi",
      d7: "Dimanche",
    },
    en: {
      app: "PHARE",
      tagline: "My rights, my road",
      langTitle: "Choose your language",
      langNote: "You can change language at any time.",
      next: "Continue",
      skip: "Skip",
      back: "Back",
      w1t: "You have rights.",
      w1d: "In France, a child alone must be protected. PHARE explains how to ask for help.",
      w2t: "Nothing is saved.",
      w2d: "No account. No name. No history. You can erase everything.",
      w3t: "You can leave quickly.",
      w3d: "The top button replaces the screen. You can close the app at any time.",
      entryQ: "Are you under 18 and alone?",
      yes: "Yes",
      dontknow: "I don't know",
      no: "No",
      homeQ: "What are you looking for?",
      tonight: "Tonight, what do you need?",
      aide: "Help now",
      aideSub: "Sleep, eat, health, call",
      rights: "My rights",
      rightsSub: "Understand and ask",
      where: "Where to go",
      whereSub: "Places and times",
      show: "Show",
      showSub: "Cards to show",
      sleep: "Sleep",
      food: "Eat",
      health: "Get care",
      call: "Call",
      danger: "Danger",
      emergency: "Emergency numbers",
      emergencySub: "Tap to call.",
      rightsTitle: "My rights",
      stepsTitle: "The unaccompanied minor path, step by step",
      modulesTitle: "Understand my rights",
      whereTitle: "Where to go",
      whereNote:
        "Version 0: Calais. Boulogne, Dunkirk and Grande-Synthe come next.",
      filterAll: "All",
      openNow: "Open now",
      closed: "Closed",
      today: "Today",
      noTime: "No fixed time",
      noPlace: "No fixed address",
      empty: "No place for this filter.",
      showTitle: "Cards to show",
      showHint: "Show this sentence to a trusted adult or a professional.",
      close: "Close",
      docsTitle: "My documents",
      docsHint: "This list stays on your phone. Nothing is sent.",
      docsTip: "Also send a photo of your papers to someone you trust.",
      docsItems: [
        "Birth certificate or extract, original or photo",
        "ID card or passport, original or photo",
        "Any paper received in France (summons, decision, certificate)",
        "Name and phone number of my educator or case worker",
        "Dates and places of my important appointments",
        "Name of my lawyer, if I have one",
      ],
      clear: "Erase everything",
      clearAsk: "Erase language, list and app data?",
      ecouter: "Listen",
      glossTitle: "Glossary",
      aboutTitle: "About",
      aboutBody:
        "PHARE informs unaccompanied minors and people in transit about their rights in France. Free, offline, no account, no data collection.",
      limits:
        "PHARE does not replace a lawyer. Check information with a professional.",
      source: "Source",
      updated: "Updated",
      version: "Version",
      aValider: "Information under legal review. Check with a professional.",
      frOnly: "Content shown in French. Translation coming.",
      callBtn: "Call",
      routeBtn: "Directions",
      points: "What to know",
      askBlock: "What I can ask for",
      helpBlock: "Who can help",
      warning: "Warning",
      legal: "Legal basis",
      menu: "Menu",
      calaisNow: "Calais Now",
      calaisNowSub: "Places, times and practical help",
      about: "About",
      menuTitle: "More",
      quit: "Leave quickly",
      neutralTitle: "Weather",
      neutralBody: "Calais: 12 °C, cloudy. Moderate wind.",
      neutralBack: "Go back",
      sosTitle: "Need help right now?",
      sosBody: "Call a number. Stay on the line if you can.",
      step: "Step",
      legal: "Legal",
      day: "Day centre",
      cloth: "Clothing",
      toilet: "Toilets",
      shower: "Showers",
      water: "Water",
      charge: "Charging",
      women: "Women",
      family: "Families",
      minor: "Minors",
      travel: "Transport",
      morning: "Morning",
      week: "Weekly opening hours",
      exc: "Exceptional closures",
      textSize: "Larger text",
      textSizeOn: "Normal text",
      entryLink: "Are you under 18 and alone?",
      entryLinkSub: "Answer the question to see the right rights.",
      adultTitle: "Are you 18 or older?",
      adultBody: "Calais Now can help too: places, times and practical help.",
      openCalaisNow: "Open Calais Now",
      website: "Website",
      d1: "Monday",
      d2: "Tuesday",
      d3: "Wednesday",
      d4: "Thursday",
      d5: "Friday",
      d6: "Saturday",
      d7: "Sunday",
    },
    ar: {
      app: "PHARE",
      tagline: "حقوقي، طريقي",
      langTitle: "اختر لغتك",
      langNote: "يمكنك تغيير اللغة في أي وقت.",
      next: "متابعة",
      skip: "تخطي",
      back: "رجوع",
      w1t: "لك حقوق.",
      w1d: "في فرنسا، الطفل وحده يجب أن يُحمى. PHARE يشرح لك كيف تطلب المساعدة.",
      w2t: "لا شيء يُسجَّل.",
      w2d: "لا حساب. لا اسم. لا أثر. يمكنك محو كل شيء.",
      w3t: "يمكنك الخروج بسرعة.",
      w3d: "الزر في الأعلى يغيّر الشاشة. يمكنك إغلاق التطبيق في أي وقت.",
      entryQ: "هل عمرك أقل من 18 سنة وأنت وحدك؟",
      yes: "نعم",
      dontknow: "لا أعرف",
      no: "لا",
      homeQ: "ماذا تبحث عنه؟",
      tonight: "الليلة، ماذا تحتاج؟",
      aide: "مساعدة الآن",
      aideSub: "النوم، الأكل، العلاج، الاتصال",
      rights: "حقوقي",
      rightsSub: "افهم واطلب",
      where: "إلى أين",
      whereSub: "الأماكن والمواعيد",
      show: "أظهر",
      showSub: "بطاقات للعرض",
      sleep: "النوم",
      food: "الأكل",
      health: "العلاج",
      call: "الاتصال",
      danger: "خطر",
      emergency: "أرقام الطوارئ",
      emergencySub: "اضغط للاتصال.",
      rightsTitle: "حقوقي",
      stepsTitle: "مسار القاصر غير المصحوب، خطوة بخطوة",
      modulesTitle: "افهم حقوقي",
      whereTitle: "إلى أين",
      whereNote: "النسخة 0: كاليه. بولونيا ودنكرك وغراند سانت تأتي لاحقًا.",
      filterAll: "الكل",
      openNow: "مفتوح الآن",
      closed: "مغلق",
      today: "اليوم",
      noTime: "بدون وقت محدد",
      noPlace: "بدون عنوان ثابت",
      empty: "لا يوجد مكان لهذا الفلتر.",
      showTitle: "بطاقات للعرض",
      showHint: "أظهر هذه الجملة لشخص بالغ موثوق أو لمهني.",
      close: "إغلاق",
      docsTitle: "وثائقي",
      docsHint: "هذه القائمة تبقى على هاتفك. لا شيء يُرسل.",
      docsTip: "أرسل أيضًا صورة لوثائقك إلى شخص تثق به.",
      docsItems: [
        "شهادة الميلاد أو مستخرج منها، الأصل أو صورة",
        "بطاقة الهوية أو جواز السفر، الأصل أو صورة",
        "أي ورقة استلمتها في فرنسا (استدعاء، قرار، شهادة)",
        "اسم وهاتف مربّيي أو المسؤول عني",
        "تواريخ وأماكن مواعيدي المهمة",
        "اسم محاميي، إن وُجد",
      ],
      clear: "محو كل شيء",
      clearAsk: "محو اللغة والقائمة وبيانات التطبيق؟",
      ecouter: "استمع",
      glossTitle: "معجم",
      aboutTitle: "حول",
      aboutBody:
        "PHARE يعلّم القاصرين غير المصحوبين والأشخاص العابرين بحقوقهم في فرنسا. تطبيق مجاني، بدون إنترنت، بدون حساب وبدون جمع بيانات.",
      limits: "PHARE لا يعوّض محاميًا. تحقق من المعلومات مع مهني.",
      source: "المصدر",
      updated: "آخر تحديث",
      version: "النسخة",
      aValider: "معلومة قيد المراجعة القانونية. تحقق مع مهني.",
      frOnly: "المحتوى معروض بالفرنسية. الترجمة قادمة.",
      callBtn: "اتصال",
      routeBtn: "الاتجاهات",
      points: "ما يجب معرفته",
      askBlock: "ما يمكنني طلبه",
      helpBlock: "من يمكنه المساعدة",
      warning: "تنبيه",
      legal: "الأساس القانوني",
      menu: "القائمة",
      calaisNow: "Calais Now",
      calaisNowSub: "الأماكن والمواعيد والمساعدة العملية",
      about: "حول",
      menuTitle: "المزيد",
      quit: "خروج سريع",
      neutralTitle: "الطقس",
      neutralBody: "كاليه: 12 °م، غائم. رياح معتدلة.",
      neutralBack: "رجوع",
      sosTitle: "تحتاج مساعدة الآن؟",
      sosBody: "اتصل برقم. ابق على الخط إن أمكن.",
      step: "خطوة",
      legal: "قانوني",
      day: "مركز نهاري",
      cloth: "ملابس",
      toilet: "مراحيض",
      shower: "حمّامات",
      water: "ماء",
      charge: "شحن",
      women: "نساء",
      family: "عائلات",
      minor: "قاصرون",
      travel: "نقل",
      morning: "صباحًا",
      week: "أوقات الأسبوع",
      exc: "إغلاقات استثنائية",
      textSize: "نص أكبر",
      textSizeOn: "نص عادي",
      entryLink: "هل عمرك أقل من 18 سنة وأنت وحدك؟",
      entryLinkSub: "أجب على السؤال لترى الحقوق المناسبة.",
      adultTitle: "هل عمرك 18 سنة أو أكثر؟",
      adultBody:
        "Calais Now يساعدك أيضًا: الأماكن والمواعيد والمساعدة العملية.",
      openCalaisNow: "افتح Calais Now",
      website: "الموقع",
      d1: "الاثنين",
      d2: "الثلاثاء",
      d3: "الأربعاء",
      d4: "الخميس",
      d5: "الجمعة",
      d6: "السبت",
      d7: "الأحد",
    },
  };

  var S = {
    screen: "lang",
    lang: null,
    step: 0,
    cat: null,
    id: null,
    module: null,
    card: null,
    minor: null,
    sos: false,
    docs: [],
    big: false,
    entryFrom: "home",
  };

  function $(id) {
    return document.getElementById(id);
  }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }
  function x(k) {
    var d = T[S.lang] || T.fr;
    return d[k] != null ? d[k] : T.fr[k] || k;
  }
  function li(v) {
    if (v == null) return "";
    if (typeof v === "string") return v;
    var i = S.lang === "en" ? 1 : S.lang === "ar" ? 2 : 0;
    return v[i] || v[0] || "";
  }
  function store(k, v) {
    try {
      if (v === undefined)
        return JSON.parse(localStorage.getItem("phare." + k));
      localStorage.setItem("phare." + k, JSON.stringify(v));
    } catch (e) {}
    return null;
  }
  function clearStore() {
    try {
      Object.keys(localStorage).forEach(function (k) {
        if (k.indexOf("phare.") === 0) localStorage.removeItem(k);
      });
    } catch (e) {}
  }
  function dir() {
    return S.lang === "ar" ? "rtl" : "ltr";
  }

  /* ── Horaires ─────────────────────────────────────────────── */
  function dayIndex(d) {
    return ((d.getDay() + 6) % 7) + 1;
  }
  function iso(d) {
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  }
  function slotsToday(s, now) {
    var d = dayIndex(now),
      key = iso(now);
    return (s.s || []).filter(function (sl) {
      if (sl.dt) return sl.dt.indexOf(key) >= 0;
      return sl.d && sl.d.indexOf(d) >= 0;
    });
  }
  function slotText(sl) {
    if (sl.na) return x("noTime");
    if (sl.ap) return x("morning");
    if (sl.a && sl.b) return sl.a + "–" + sl.b;
    if (sl.a) return sl.a;
    return "";
  }
  function closedToday(s, now) {
    return !!(s.x && s.x.indexOf(iso(now)) >= 0);
  }
  function openNow(s, now) {
    if (closedToday(s, now)) return false;
    var t = now.getHours() * 60 + now.getMinutes();
    var slots = slotsToday(s, now);
    for (var i = 0; i < slots.length; i++) {
      var sl = slots[i];
      if (sl.na) continue;
      if (sl.ap) {
        if (t < 720) return true;
        continue;
      }
      if (!sl.a || !sl.b) continue;
      var a = num(sl.a),
        b = num(sl.b);
      if (a <= t && t < b) return true;
    }
    return false;
  }
  function num(h) {
    var p = h.split(":");
    return +p[0] * 60 + +p[1];
  }
  function placeOf(s) {
    return D.P[s.p] || null;
  }
  function where(s) {
    var p = placeOf(s);
    if (p) return p.n + (p.ad ? " · " + p.ad : "");
    return s.p === "off" ? x("noPlace") : "";
  }
  function servicesFor(cat) {
    return D.S.filter(function (s) {
      if (s.res) return false;
      return !cat || s.c === cat;
    });
  }
  function todayLine(s, now) {
    var slots = slotsToday(s, now);
    if (!slots.length) return "";
    var parts = [];
    for (var i = 0; i < slots.length; i++) {
      var t = slotText(slots[i]);
      if (t) parts.push(t);
    }
    return parts.join(" · ");
  }
  function weekHtml(s) {
    var rows = "";
    for (var d = 1; d <= 7; d++) {
      var list = (s.s || []).filter(function (sl) {
        return !sl.dt && sl.d && sl.d.indexOf(d) >= 0;
      });
      var txt = [];
      for (var i = 0; i < list.length; i++) {
        var t = slotText(list[i]);
        if (t) txt.push(t);
      }
      rows +=
        '<div class="wk"><span>' +
        esc(x("d" + d)) +
        "</span><b>" +
        esc(txt.length ? txt.join(" · ") : "—") +
        "</b></div>";
    }
    return (
      '<details class="week"><summary>' +
      esc(x("week")) +
      "</summary>" +
      rows +
      "</details>"
    );
  }

  /* ── Rendu ────────────────────────────────────────────────── */
  function render() {
    document.documentElement.lang = S.lang || "fr";
    document.documentElement.dir = dir();
    document.documentElement.className = S.big ? "big" : "";
    document.title =
      S.screen === "neutral" ? x("neutralTitle") : "PHARE — " + x("tagline");
    var h = "";
    if (S.screen === "lang") h = langScreen();
    else if (S.screen === "welcome") h = welcomeScreen();
    else if (S.screen === "entry") h = entryScreen();
    else if (S.screen === "neutral") h = neutralScreen();
    else h = shell(inner());
    $("app").innerHTML = h;
    if (S.sos) $("app").innerHTML += sosOverlay();
    window.scrollTo(0, 0);
  }

  function topbar() {
    var h =
      '<header class="top"><div class="w">' +
      '<button class="ib" data-act="lang" aria-label="' +
      esc(x("langTitle")) +
      '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18"/></svg>' +
      "</button>" +
      '<div class="bd"><span class="mark"></span><span>PHARE</span></div>' +
      '<button class="ib" data-act="menu" aria-label="' +
      esc(x("menu")) +
      '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>' +
      "</button>" +
      '<button class="ib quit" data-act="quit" aria-label="' +
      esc(x("quit")) +
      '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
      "</button>" +
      "</div></header>";
    return h;
  }

  function tabs() {
    var items = [
      ["home", "aide"],
      ["rights", "rights"],
      ["where", "where"],
      ["show", "show"],
    ];
    var h = '<nav class="tabs" aria-label="Navigation">';
    for (var i = 0; i < items.length; i++) {
      var act = items[i][0],
        key = items[i][1];
      var on =
        (act === "home" &&
          ["home", "aide", "list", "place"].indexOf(S.screen) >= 0) ||
        (act === "rights" && ["rights", "module"].indexOf(S.screen) >= 0) ||
        (act === "where" && S.screen === "where") ||
        (act === "show" && ["show", "card"].indexOf(S.screen) >= 0);
      h +=
        '<button class="tab' +
        (on ? " on" : "") +
        '" data-act="tab" data-id="' +
        act +
        '"' +
        (on ? ' aria-current="page"' : "") +
        "><span>" +
        tabIcon(act) +
        "</span>" +
        esc(x(act === "home" ? "aide" : key)) +
        "</button>";
    }
    return h + "</nav>";
  }

  function tabIcon(a) {
    var p = {
      home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
      rights:
        '<path d="M12 3v18M5 7h14M7 7l-4 7a4 4 0 0 0 8 0zM17 7l-4 7a4 4 0 0 0 8 0z"/>',
      where:
        '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
      show: '<path d="M3 5h18v14H3z"/><path d="M7 15l3-4 2 3 2-2 3 3"/>',
    };
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      (p[a] || "") +
      "</svg>"
    );
  }

  function shell(body) {
    return topbar() + '<main class="w" id="main">' + body + "</main>" + tabs();
  }

  function backBar() {
    return (
      '<button class="back" data-act="back">← ' + esc(x("back")) + "</button>"
    );
  }

  function langScreen() {
    var h = '<main class="w pad">';
    h +=
      '<div class="brand"><span class="mark big"></span><h1>PHARE</h1><p>' +
      esc(x("tagline")) +
      "</p></div>";
    h += '<h2 class="h2">' + esc(x("langTitle")) + "</h2>";
    h += '<p class="muted">' + esc(x("langNote")) + '</p><div class="langs">';
    for (var i = 0; i < LANGS.length; i++) {
      h +=
        '<button class="lang" data-act="setlang" data-id="' +
        LANGS[i].id +
        '" dir="' +
        LANGS[i].dir +
        '">' +
        esc(LANGS[i].label) +
        "</button>";
    }
    h += "</div>";
    if (S.lang)
      h +=
        '<button class="btn ghost" data-act="back">' +
        esc(x("back")) +
        "</button>";
    h += "</main>";
    return h;
  }

  function welcomeScreen() {
    var i = S.step;
    var t = ["w1t", "w2t", "w3t"][i],
      d = ["w1d", "w2d", "w3d"][i];
    var h = topbar() + '<main class="w pad welcome">';
    h += '<div class="wicon">' + ["◎", "○", "↗"][i] + "</div>";
    h +=
      '<h1 class="h1">' +
      esc(x(t)) +
      '</h1><p class="lead">' +
      esc(x(d)) +
      "</p>";
    h += '<div class="dots">';
    for (var k = 0; k < 3; k++)
      h += '<i class="' + (k === i ? "on" : "") + '"></i>';
    h += "</div>";
    h +=
      '<button class="btn primary" data-act="wnext">' +
      esc(i === 2 ? x("next") : x("next")) +
      "</button>";
    h +=
      '<button class="btn ghost" data-act="wskip">' +
      esc(x("skip")) +
      "</button>";
    h +=
      '<button class="btn ghost" data-act="listen" data-text="Bienvenue sur PHARE. Tu peux poser des questions sur tes droits.">' +
      esc(x("ecouter")) +
      "</button>";
    h += "</main>";
    return h;
  }

  function entryScreen() {
    var h = topbar() + '<main class="w pad welcome">';
    h += backBar();
    h += '<h1 class="h1">' + esc(x("entryQ")) + "</h1>";
    h += '<p class="muted">' + esc(x("w2d")) + "</p>";
    h += '<div class="choices">';
    h +=
      '<button class="choice" data-act="entry" data-id="yes">' +
      esc(x("yes")) +
      "</button>";
    h +=
      '<button class="choice" data-act="entry" data-id="unknown">' +
      esc(x("dontknow")) +
      "</button>";
    h +=
      '<button class="choice" data-act="entry" data-id="no">' +
      esc(x("no")) +
      "</button>";
    h += "</div></main>";
    return h;
  }

  function inner() {
    switch (S.screen) {
      case "home":
        return homeScreen();
      case "aide":
        return aideScreen();
      case "list":
        return listScreen();
      case "place":
        return placeScreen();
      case "rights":
        return rightsScreen();
      case "module":
        return moduleScreen();
      case "where":
        return whereScreen();
      case "show":
        return showScreen();
      case "card":
        return cardScreen();
      case "docs":
        return docsScreen();
      case "gloss":
        return glossScreen();
      case "about":
        return aboutScreen();
      case "menu":
        return menuScreen();
      case "neutral":
        return neutralScreen();
      case "orienteur":
        return orienteurScreen();

      case "modequipe":
        return modequipeScreen();      default:
        return homeScreen();
    }
  }

  function homeScreen() {
    var now = new Date();
    var h =
      '<section class="hero"><p class="muted">' + esc(x("homeQ")) + "</p>";
    h += '<div class="grid2">';
    h += tile("cat", "cat", "sleep", x("sleep"));
    h += tile("cat", "cat", "food", x("food"));
    h += tile("cat", "cat", "health", x("health"));
    h += tile("sos", null, null, x("danger"));
    h += "</div></section>";
    h +=
      '<section><h2 class="h2">' +
      esc(x("tonight")) +
      '</h2><div class="chips">';
    h += chip("sleep", x("sleep"));
    h += chip("food", x("food"));
    h += chip("health", x("health"));
    h += "</div></section>";
    h += '<section><h2 class="h2">' + esc(x("emergency")) + "</h2>";
    h += '<p class="muted">' + esc(x("emergencySub")) + '</p><div class="emg">';
    var pick = D.EM.filter(function (e) {
      return e.t === "112" || e.t === "119" || e.t === "115";
    });
    for (var i = 0; i < pick.length; i++) h += emgBtn(pick[i]);
    h += "</div></section>";
    return h;
  }

  function tile(act, kind, id, label) {
    return (
      '<button class="tile" data-act="' +
      act +
      '"' +
      (kind ? ' data-kind="' + kind + '" data-id="' + id + '"' : "") +
      ">" +
      '<span class="ticon">' +
      catIcon(id || "sos") +
      "</span><span>" +
      esc(label) +
      "</span></button>"
    );
  }
  function chip(cat, label) {
    return (
      '<button class="chip" data-act="cat" data-id="' +
      cat +
      '">' +
      esc(label) +
      "</button>"
    );
  }
  function emgBtn(e) {
    return (
      '<a class="emgbtn" href="tel:' +
      esc(e.t) +
      '"><b>' +
      esc(e.n) +
      "</b><span>" +
      esc(x("callBtn")) +
      "</span></a>"
    );
  }

  function catIcon(c) {
    var p = {
      sleep: '<path d="M3 18v-6h18v6M3 18v3M21 18v3M6 12V8h5v4"/>',
      food: '<path d="M4 12h16a8 8 0 0 1-16 0zM7 4v3M12 3v4M17 4v3"/>',
      water: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
      health: '<path d="M12 4v16M4 12h16"/>',
      charge: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
      toilet: '<path d="M6 4v16M6 8h5a4 4 0 0 1 0 8H6M17 4v16M17 4h3"/>',
      shower:
        '<path d="M5 21V6a4 4 0 0 1 8 0M9 12h10M14 12v6"/><circle cx="18" cy="20" r="1"/>',
      cloth: '<path d="M8 4 5 20l7-3 7 3-3-16-4 4z"/>',
      legal:
        '<path d="M12 3v18M5 7h14M7 7l-4 7a4 4 0 0 0 8 0zM17 7l-4 7a4 4 0 0 0 8 0z"/>',
      day: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
      women: '<circle cx="12" cy="8" r="4"/><path d="M12 12v8M8 16h8"/>',
      family:
        '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M14 20c0-3 2-5 4.5-5S23 17 23 20"/>',
      minor: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
      travel:
        '<path d="M3 12h18M12 3v18"/><path d="M7 7l-4 5 4 5M17 7l4 5-4 5"/>',
      sos: '<path d="M12 3 2 21h20z"/><path d="M12 9v5M12 17h.01"/>',
    };
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      (p[c] || p.sos) +
      "</svg>"
    );
  }

  function aideScreen() {
    var h = backBar();
    h += '<h1 class="h1">' + esc(x("aide")) + "</h1>";
    h += '<div class="grid2 aide">';
    h += tile("cat", "cat", "sleep", x("sleep"));
    h += tile("cat", "cat", "food", x("food"));
    h += tile("cat", "cat", "health", x("health"));
    h += tile("sos", null, null, x("call"));
    h += "</div>";
    h += '<h2 class="h2">' + esc(x("emergency")) + '</h2><div class="emg">';
    for (var i = 0; i < D.EM.length; i++) h += emgBtn(D.EM[i]);
    h += "</div>";
    h +=
      '<button class="btn ghost" data-act="listen" data-text="' +
      esc(x("aide")) +
      '" aria-label="' +
      esc(x("ecouter")) +
      '">' +
      esc(x("ecouter")) +
      "</button>";
    return h;
  }

  function listScreen() {
    var cat = S.cat;
    var list = servicesFor(cat);
    list.sort(function (a, b) {
      var oa = openNow(a, new Date()) ? 1 : 0,
        ob = openNow(b, new Date()) ? 1 : 0;
      return ob - oa;
    });
    var h = backBar();
    h += '<h1 class="h1">' + esc(cat ? x(cat) : x("whereTitle")) + "</h1>";
    h += '<p class="muted">' + esc(x("whereNote")) + '</p><div class="cards">';
    if (!list.length) h += '<p class="muted">' + esc(x("empty")) + "</p>";
    for (var i = 0; i < list.length; i++) h += svcCard(list[i]);
    return h + "</div>";
  }

  function svcCard(s) {
    var now = new Date();
    var open = openNow(s, now);
    var tl = todayLine(s, now);
    return (
      '<button class="card svc" data-act="place" data-id="' +
      s.i +
      '"><span class="ci">' +
      catIcon(s.c) +
      '</span><span class="cb"><span class="badge ' +
      (open ? "ok" : "off") +
      '">' +
      esc(open ? x("openNow") : x("closed")) +
      '</span><span class="ttl">' +
      esc(li(s.l)) +
      '</span><span class="sub">' +
      esc(where(s)) +
      '</span><span class="sub">' +
      esc(tl || x("noTime")) +
      "</span></span></button>"
    );
  }

  function placeScreen() {
    var s = D.S.filter(function (v) {
      return v.i === S.id;
    })[0];
    if (!s) return homeScreen();
    var now = new Date();
    var p = placeOf(s);
    var h = backBar();
    h += '<h1 class="h1">' + esc(li(s.l)) + "</h1>";
    h += '<p class="muted">' + esc(s.o || "") + "</p>";
    if (p && p.ad) h += '<p class="addr">' + esc(p.ad) + "</p>";
    else if (s.p === "off")
      h += '<p class="addr">' + esc(x("noPlace")) + "</p>";
    var tl = todayLine(s, now);
    var open = openNow(s, now);
    var closedX = closedToday(s, now);
    h +=
      '<div class="box"><span class="badge ' +
      (open ? "ok" : "off") +
      '">' +
      esc(open ? x("openNow") : x("closed")) +
      "</span> <b>" +
      esc(x("today")) +
      " :</b> " +
      esc(closedX ? x("exc") : tl || x("noTime")) +
      "</div>";
    if (li(s.d)) h += '<p class="desc">' + esc(li(s.d)) + "</p>";
    h += weekHtml(s);
    if (s.x && s.x.length)
      h +=
        '<p class="mini">' +
        esc(x("exc")) +
        " : " +
        esc(
          s.x
            .map(function (d) {
              return d.slice(8, 10) + "/" + d.slice(5, 7);
            })
            .join(", "),
        ) +
        "</p>";
    h += '<div class="actions">';
    if (s.t)
      h +=
        '<a class="btn primary" href="tel:' +
        esc(s.t) +
        '">' +
        esc(x("callBtn")) +
        " " +
        esc(s.t) +
        "</a>";
    if (s.url)
      h +=
        '<a class="btn ghost" target="_blank" rel="noopener" href="' +
        esc(s.url) +
        '">' +
        esc(x("website")) +
        "</a>";
    if (p && p.la != null)
      h +=
        '<a class="btn ghost" target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat=' +
        p.la +
        "&mlon=" +
        p.lo +
        "#map=17/" +
        p.la +
        "/" +
        p.lo +
        '">' +
        esc(x("routeBtn")) +
        "</a>";
    h += "</div>";
    h +=
      '<p class="mini">' +
      esc(x("updated")) +
      " : " +
      esc(D.v) +
      " · " +
      esc(x("source")) +
      " : NAG Calais</p>";
    return h;
  }

  function rightsScreen() {
    var h = '<h1 class="h1">' + esc(x("rightsTitle")) + "</h1>";
    h += '<div class="notice">' + esc(x("aValider")) + "</div>";
    h +=
      '<button class="card entrycard" data-act="askEntry"><span class="ci">' +
      catIcon("minor") +
      '</span><span class="cb"><span class="ttl">' +
      esc(x("entryLink")) +
      '</span><span class="sub">' +
      esc(x("entryLinkSub")) +
      "</span></span></button>";
    if (S.minor === 0) {
      h +=
        '<div class="box adult"><b>' +
        esc(x("adultTitle")) +
        "</b><p>" +
        esc(x("adultBody")) +
        '</p><a class="btn ghost" href="' +
        esc(D.CALAIS_NOW_URL) +
        '" target="_blank" rel="noopener noreferrer">' +
        esc(x("openCalaisNow")) +
        "</a></div>";
    }
    h += '<h2 class="h2">' + esc(x("stepsTitle")) + '</h2><div class="path">';
    for (var i = 0; i < R.steps.length; i++) {
      var st = R.steps[i];
      h +=
        '<div class="step"><span class="dot">' +
        st.n +
        "</span><div><b>" +
        esc(st.t) +
        "</b><p>" +
        esc(st.d) +
        "</p></div></div>";
    }
    h +=
      '</div><h2 class="h2">' +
      esc(x("modulesTitle")) +
      '</h2><div class="cards">';
    for (var j = 0; j < R.modules.length; j++) {
      var m = R.modules[j];
      h +=
        '<button class="card mod" data-act="module" data-id="' +
        m.id +
        '"><span class="num">' +
        m.n +
        '</span><span class="cb"><span class="ttl">' +
        esc(m.t) +
        '</span><span class="sub">' +
        esc(m.key) +
        "</span></span></button>";
    }
    return h + "</div>";
  }

  function moduleScreen() {
    var m = R.modules.filter(function (v) {
      return v.id === S.module;
    })[0];
    if (!m) return rightsScreen();
    var h = backBar();
    h += '<p class="kicker">' + esc(x("rightsTitle")) + " · " + m.n + "</p>";
    h += '<h1 class="h1">' + esc(m.t) + "</h1>";
    if (S.lang !== "fr")
      h += '<div class="notice">' + esc(x("frOnly")) + "</div>";
    h += '<div class="notice">' + esc(x("aValider")) + "</div>";
    h += '<p class="key">' + esc(m.key) + "</p>";
    h += '<h2 class="h2">' + esc(x("points")) + '</h2><ul class="list">';
    for (var i = 0; i < m.points.length; i++)
      h += "<li>" + esc(m.points[i]) + "</li>";
    h += "</ul>";
    if (m.ask && m.ask.length) {
      h += '<h2 class="h2">' + esc(x("askBlock")) + '</h2><ul class="list">';
      for (var j = 0; j < m.ask.length; j++)
        h += "<li>" + esc(m.ask[j]) + "</li>";
      h += "</ul>";
    }
    if (m.help && m.help.length) {
      h += '<h2 class="h2">' + esc(x("helpBlock")) + '</h2><div class="chips">';
      for (var k = 0; k < m.help.length; k++) {
        var hp = m.help[k];
        if (hp.tel)
          h +=
            '<a class="chip" href="tel:' +
            esc(hp.tel) +
            '">' +
            esc(hp.label) +
            "</a>";
        else
          h +=
            '<button class="chip" data-act="cat" data-id="' +
            esc(hp.value) +
            '">' +
            esc(hp.label) +
            "</button>";
      }
      h += "</div>";
    }
    if (m.warning) h += '<div class="warn">' + esc(m.warning) + "</div>";
    if (m.legal)
      h += '<p class="mini">' + esc(x("legal")) + " : " + esc(m.legal) + "</p>";
    h +=
      '<button class="btn ghost" data-act="listen" data-text="' +
      esc(m.t) +
      '" aria-label="' +
      esc(x("ecouter")) +
      '">' +
      esc(x("ecouter")) +
      "</button>";
    return h;
  }

  function whereScreen() {
    var cats = [
      "sleep",
      "food",
      "water",
      "shower",
      "health",
      "legal",
      "women",
      "minor",
      "day",
    ];
    var h = '<h1 class="h1">' + esc(x("whereTitle")) + "</h1>";
    h += '<p class="muted">' + esc(x("whereNote")) + "</p>";
    h += '<div class="chips">';
    h +=
      '<button class="chip' +
      (!S.cat ? " on" : "") +
      '" data-act="cat" data-id="">' +
      esc(x("filterAll")) +
      "</button>";
    for (var i = 0; i < cats.length; i++)
      h +=
        '<button class="chip' +
        (S.cat === cats[i] ? " on" : "") +
        '" data-act="cat" data-id="' +
        cats[i] +
        '">' +
        esc(x(cats[i])) +
        "</button>";
    h += '</div><div class="cards">';
    var list = servicesFor(S.cat);
    var now = new Date();
    list.sort(function (a, b) {
      return (openNow(b, now) ? 1 : 0) - (openNow(a, now) ? 1 : 0);
    });
    for (var j = 0; j < list.length; j++) h += svcCard(list[j]);
    if (!list.length) h += '<p class="muted">' + esc(x("empty")) + "</p>";
    return h + "</div>";
  }

  function showScreen() {
    var h = '<h1 class="h1">' + esc(x("showTitle")) + "</h1>";
    h += '<p class="muted">' + esc(x("showHint")) + "</p>";
    if (S.lang !== "fr")
      h += '<div class="notice">' + esc(x("frOnly")) + "</div>";
    h +=
      '<button class="btn ghost" data-act="listen" data-text="' +
      esc(x("showHint")) +
      '" aria-label="' +
      esc(x("ecouter")) +
      '">' +
      esc(x("ecouter")) +
      "</button>";
    h += '<div class="cards">';
    for (var i = 0; i < R.cards.length; i++) {
      h +=
        '<button class="card cardl" data-act="card" data-id="' +
        i +
        '"><span class="num">' +
        (i + 1) +
        '</span><span class="cb"><span class="ttl">' +
        esc(R.cards[i]) +
        "</span></span></button>";
    }
    return h + "</div>";
  }

  function cardScreen() {
    var i = S.card;
    var h = '<div class="fullcard"><p class="fc">' + esc(R.cards[i]) + "</p>";
    h +=
      '<button class="btn primary" data-act="back">' +
      esc(x("close")) +
      "</button></div>";
    return h;
  }

  function docsScreen() {
    var h = backBar();
    h += '<h1 class="h1">' + esc(x("docsTitle")) + "</h1>";
    h += '<p class="muted">' + esc(x("docsHint")) + "</p>";
    h +=
      '<div class="notice">' + esc(x("docsTip")) + '</div><div class="docs">';
    for (var i = 0; i < R.docs.length; i++) {
      var on = S.docs.indexOf(i) >= 0;
      var label = (x("docsItems") || [])[i] || R.docs[i];
      h +=
        '<label class="doc"><input type="checkbox" data-act="doc" data-id="' +
        i +
        '"' +
        (on ? " checked" : "") +
        "><span>" +
        esc(label) +
        "</span></label>";
    }
    h += "</div>";
    h +=
      '<button class="btn danger" data-act="clear">' +
      esc(x("clear")) +
      "</button>";
    return h;
  }

  function glossScreen() {
    var h = backBar();
    h += '<h1 class="h1">' + esc(x("glossTitle")) + '</h1><div class="gloss">';
    for (var i = 0; i < R.glossary.length; i++) {
      h +=
        '<div class="term"><b>' +
        esc(R.glossary[i][0]) +
        "</b><p>" +
        esc(R.glossary[i][1]) +
        "</p></div>";
    }
    return h + "</div>";
  }

  function aboutScreen() {
    var h = backBar();
    h +=
      '<div class="brand small"><span class="mark big"></span><h1>PHARE</h1><p>' +
      esc(x("tagline")) +
      "</p></div>";
    h += '<p class="desc">' + esc(x("aboutBody")) + "</p>";
    h += '<div class="box">' + esc(x("limits")) + "</div>";
    h +=
      '<p class="mini">' +
      esc(x("version")) +
      " : 0.1 · " +
      esc(x("updated")) +
      " : " +
      esc(D.v) +
      "</p>";
    h +=
      '<p class="mini">' +
      esc(x("source")) +
      " : Guide des Nouveaux Arrivants de Calais.</p>";
    return h;
  }

  function orienteurScreen() {
    var h = backBar();
    h += '<h1 class="h1">' + esc(x("orienteur")) + "</h1>";
    h += '<p class="muted">Orienteur : pose 5 questions pour orienter</p>';
    h +=
      '<p class="muted">Ce fonctionnalité sera disponible dans la version finale.</p>';
    h +=
      '<button class="btn primary" data-act="back">' +
      esc(x("back")) +
      "</button>";
    return h;
  }

  function menuScreen() {
    var h = backBar();
    h += '<h1 class="h1">' + esc(x("menuTitle")) + '</h1><div class="menu">';
    h +=
      '<button class="mi" data-act="big"><b>' +
      esc(S.big ? x("textSizeOn") : x("textSize")) +
      "</b></button>";
    h +=
      '<button class="mi" data-act="docs"><b>' +
      esc(x("docsTitle")) +
      "</b></button>";
    h +=
      '<button class="mi" data-act="gloss"><b>' +
      esc(x("glossTitle")) +
      "</b></button>";
    h +=
      '<button class="mi" data-act="about"><b>' +
      esc(x("about")) +
      "</b></button>";
    h +=
      '<button class="mi" data-act="orienteur"><b>' +
      esc(x("orienteur")) +
      "</b></button>";
    h +=
      '<button class="mi" data-act="modequipe"><b>' +
      esc(x("modequipe")) +
      "</b></button>";
    h +=
      '<a class="mi" href="' +
      esc(D.CALAIS_NOW_URL) +
      '" target="_blank" rel="noopener noreferrer"><b>' +
      esc(x("calaisNow")) +
      "</b><span>" +
      esc(x("calaisNowSub")) +
      "</span></a>";
    return h + "</div>";
  }

  function neutralScreen() {
    var h =
      '<main class="w pad neutral"><p class="kicker">' +
      esc(x("neutralTitle")) +
      "</p>";
    h +=
      '<div class="wx">☁</div><h1 class="h1">Calais</h1><p class="lead">' +
      esc(x("neutralBody")) +
      "</p>";
    h +=
      '<button class="btn ghost" data-act="home">' +
      esc(x("neutralBack")) +
      "</button></main>";
    return h;
  }

  function sosOverlay() {
    var h =
      '<div class="overlay"><div class="sheet"><h2>' +
      esc(x("sosTitle")) +
      "</h2>";
    h += '<p class="muted">' + esc(x("sosBody")) + '</p><div class="emg">';
    for (var i = 0; i < D.EM.length; i++) h += emgBtn(D.EM[i]);
    h += "</div>";
    h +=
      '<button class="btn ghost" data-act="closesos">' +
      esc(x("close")) +
      "</button></div></div>";
    return h;
  }

  /* ── Actions ──────────────────────────────────────────────── */
  function go(screen) {
    S.screen = screen;
    S.sos = false;
    render();
  }

  function setLang(id) {
    S.lang = id;
    store("lang", id);
    if (!store("welcome")) {
      S.step = 0;
      go("welcome");
    } else go("home");
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el) return;
    var act = el.getAttribute("data-act");
    var id = el.getAttribute("data-id");
    if (act === "setlang") setLang(id);
    else if (act === "wnext") {
      if (S.step < 2) {
        S.step++;
        render();
      } else {
        store("welcome", true);
        S.entryFrom = "home";
        go("entry");
      }
    } else if (act === "wskip") {
      store("welcome", true);
      S.entryFrom = "home";
      go("entry");
    } else if (act === "entry") {
      S.minor = id === "yes" ? 1 : id === "no" ? 0 : null;
      go("home");
    } else if (act === "askEntry") {
      S.entryFrom = "rights";
      go("entry");
    } else if (act === "big") {
      S.big = !S.big;
      store("big", S.big);
      render();
    } else if (act === "tab") {
      if (id === "home") go("home");
      else if (id === "rights") go("rights");
      else if (id === "where") {
        S.cat = null;
        go("where");
      } else if (id === "show") go("show");
    } else if (act === "aide") go("aide");
    else if (act === "cat") {
      S.cat = id || null;
      if (S.screen === "module") go("list");
      else if (S.screen === "list" || S.screen === "where") render();
      else {
        S.cat = id || null;
        go("list");
      }
    } else if (act === "place") {
      S.id = +id;
      go("place");
    } else if (act === "module") {
      S.module = id;
      go("module");
    } else if (act === "card") {
      S.card = +id;
      go("card");
    } else if (act === "sos") {
      S.sos = true;
      render();
    } else if (act === "closesos") {
      S.sos = false;
      render();
    } else if (act === "back") {
      if (S.screen === "card") go("show");
      else if (S.screen === "module") go("rights");
      else if (S.screen === "place") go("list");
      else if (S.screen === "entry") go(S.entryFrom || "home");
      else if (
        S.screen === "list" ||
        S.screen === "docs" ||
        S.screen === "gloss" ||
        S.screen === "about"
      )
        go("home");
      else go("home");
    } else if (act === "lang") {
      S.step = 0;
      go("lang");
    } else if (act === "menu") go("menu");
    else if (act === "docs") go("docs");
    else if (act === "gloss") go("gloss");
    else if (act === "about") go("about");
    else if (act === "home") go("home");
    else if (act === "quit") {
      S.sos = false;
      S.screen = "neutral";
      try {
        history.replaceState(null, "", location.pathname);
      } catch (err) {}
      render();
    } else if (act === "clear") {
      if (window.confirm(x("clearAsk"))) {
        clearStore();
        location.reload();
      }
    } else if (act === "listen") {
      var text = esc(el.getAttribute("data-text") || x(act));
      if ("speechSynthesis" in window) {
        var utter = new SpeechSynthesisUtterance(text);
        utter.lang = S.lang || "fr";
        utter.rate = 1;
        utter.pitch = 1;
        window.speechSynthesis.speak(utter);
      }
    }
  });

  document.addEventListener("change", function (e) {
    var el = e.target.closest('[data-act="doc"]');
    if (!el) return;
    var i = +el.getAttribute("data-id");
    var at = S.docs.indexOf(i);
    if (at >= 0) S.docs.splice(at, 1);
    else S.docs.push(i);
    store("docs", S.docs);
  });

  /* ── Démarrage ────────────────────────────────────────────── */
  S.lang = store("lang");
  S.docs = store("docs") || [];
  S.big = !!store("big");
  if (!S.lang) S.screen = "lang";
  else if (!store("welcome")) {
    S.screen = "welcome";
    S.step = 0;
  } else S.screen = "home";
  render();

  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();
