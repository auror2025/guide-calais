/* PHARE — tests hors navigateur.
   Charge les vrais fichiers, simule les actions, vérifie les écrans.
   Couvre les garde-fous H-1 à H-10 de la spécification technique. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = __dirname;
const listeners = {};
const app = { innerHTML: "" };
const store = {};
const localStorage = {
  getItem: (k) => (k in store ? store[k] : null),
  setItem: (k, v) => {
    store[k] = String(v);
  },
  removeItem: (k) => {
    delete store[k];
  },
  get length() {
    return Object.keys(store).length;
  },
  key: (i) => Object.keys(store)[i] || null,
};

const document = {
  getElementById: (id) => (id === "app" ? app : null),
  documentElement: { lang: "", dir: "", className: "" },
  addEventListener: (t, f) => {
    listeners[t] = f;
  },
  title: "",
  readyState: "complete",
};

const ctx = {
  console,
  document,
  localStorage,
  navigator: {},
  location: { protocol: "file:", pathname: "/phare/index.html", reload() {} },
  history: { replaceState() {} },
  scrollTo() {},
  confirm: () => true,
  setTimeout,
  clearTimeout,
};
ctx.window = ctx;
ctx.globalThis = ctx;
vm.createContext(ctx);

const FILES = [
  "shared/js/storage.js",
  "shared/js/dom.js",
  "shared/data/cities.js",
  "shared/data/categories.js",
  "shared/data/emergency.js",
  "shared/data/places.js",
  "data/version.js",
  "data/modules.js",
  "data/cards.js",
  "data/glossary.js",
  "data/parcours.js",
  "data/orienteur-rules.js",
  "i18n/fr.js",
  "i18n/en.js",
  "i18n/ar.js",
  "i18n/ps.js",
  "i18n/prs.js",
  "i18n/ti.js",
  "js/store.js",
  "js/i18n.js",
  "js/freshness.js",
  "js/render-place.js",
  "js/render-card.js",
  "js/render-module.js",
  "js/orienteur.js",
  "js/panic.js",
  "js/team-mode.js",
  "js/router.js",
  "js/app.js",
];

for (const f of FILES) {
  vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, {
    filename: f,
  });
}

let failures = 0;
function ok(cond, msg) {
  if (cond) console.log("ok   " + msg);
  else {
    failures++;
    console.log("FAIL " + msg);
  }
}
function click(act, id) {
  listeners.click({
    target: {
      closest: () => ({
        getAttribute: (k) =>
          k === "data-act"
            ? act
            : k === "data-id"
              ? id == null
                ? null
                : String(id)
              : null,
      }),
    },
  });
}
function text() {
  return app.innerHTML;
}
function esc(v) {
  return String(v).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function count(re) {
  return (text().match(re) || []).length;
}

const P = ctx.PHARE;

/* ── Démarrage ─────────────────────────────────────────── */

ok(text().indexOf("Choisis ta langue") >= 0, "écran langue au démarrage");
ok(count(/class="lang"/g) === 6, "six langues proposées");
ok(text().indexOf('data-act="speak"') >= 0, "bouton Écouter sur les langues");

/* ── Langue + bienvenue ────────────────────────────────── */

click("setlang", "fr");
ok(text().indexOf("Tu as des droits.") >= 0, "écran bienvenue");
ok(text().indexOf('data-id="welcome"') >= 0, "bouton Écouter sur la bienvenue");
click("wnext");
ok(text().indexOf("Rien n&#39;est enregistré.") >= 0, "bienvenue étape 2");
click("wnext");
ok(text().indexOf("Tu peux quitter vite.") >= 0, "bienvenue étape 3");
click("wnext");
ok(text().indexOf("Qu&#39;est-ce qu&#39;il se passe") >= 0, "accueil");

/* ── Coque ─────────────────────────────────────────────── */

ok(count(/class="tab[ "]/g) === 4, "quatre onglets");
ok(count(/class="tile"/g) === 4, "quatre tuiles d'accueil");
ok(text().indexOf('class="ht"') >= 0, "titre court dans l'en-tête");
ok(
  text().indexOf('aria-label="Quitter vite"') >= 0,
  "bouton quitter vite accessible",
);

/* ── Aide maintenant ───────────────────────────────────── */

click("go", "aide");
ok(text().indexOf("Aide maintenant") >= 0, "écran aide maintenant");
ok(text().indexOf('data-id="aide"') >= 0, "bouton Écouter sur l'aide");
ok(text().indexOf("Numéros d&#39;urgence") >= 0, "bloc numéros d'urgence");
ok(
  ["119", "114", "15", "17", "112", "196", "115"].every(
    (n) => text().indexOf(">" + n + "<") >= 0,
  ),
  "les sept numéros d'urgence sont affichés",
);
click("sea");
ok(
  text().indexOf("196") >= 0 && text().indexOf("196") < text().indexOf("112"),
  "mer : 196 avant 112 (H-8)",
);
ok(text().indexOf("Ta vie compte") >= 0, "mer : message factuel");
click("back");
click("back");

/* ── Mineur / majeur ───────────────────────────────────── */

click("go", "minor");
ok(text().indexOf("Je suis mineur et seul") >= 0, "écran mineur");
ok(
  text().indexOf("Ta nationalité n&#39;est pas importante") >= 0,
  "phrase clé mineur",
);
click("back");
click("go", "major");
ok(text().indexOf("On me dit que je suis majeur") >= 0, "écran majeur");
ok(text().indexOf("Ne perds pas de temps") >= 0, "avertissement majeur");
click("back");

/* ── Mes droits : 9 modules ────────────────────────────── */

click("tab", "rights");
ok(text().indexOf("Comprendre mes droits") >= 0, "liste des modules");
ok(count(/class="card mod"/g) === 9, "neuf modules");

for (const m of P.modules) {
  click("module", m.id);
  const t = text();
  ok(
    t.indexOf(esc(m.title.fr)) >= 0 &&
      t.indexOf("Mis à jour le") >= 0 &&
      t.indexOf("undefined") < 0,
    "module " + m.id,
  );
  click("back");
}

click("module", "mod-01");
const gl = text().match(/data-act="gloss-term" data-id="([^"]+)"/);
ok(!!gl, "mot du glossaire souligné dans une fiche (C.17)");
if (gl) {
  click("gloss-term", gl[1]);
  ok(text().indexOf("Glossaire") >= 0, "définition du glossaire ouverte");
  click("back");
}
click("back");

click("go", "parcours");
ok(text().indexOf("Le parcours MNA") >= 0, "parcours MNA");
ok(count(/class="step"/g) === 7, "sept étapes MNA");
click("back");
click("go", "p72");
ok(text().indexOf("Parcours 72 heures") >= 0, "parcours 72 heures");
ok(count(/class="phase"/g) === 3, "trois phases");
click("back");

/* ── Où aller : 78 lieux ───────────────────────────────── */

click("tab", "where");
ok(text().indexOf("Où aller") >= 0, "écran où aller");
ok(count(/class="card svc"/g) === P.places.length, "tous les lieux listés");

click("cat", "sleep");
ok(
  count(/class="card svc"/g) ===
    P.places.filter((p) => p.categories.indexOf("sleep") >= 0).length,
  "filtre dormir",
);
click("cat", "health");
ok(
  count(/class="card svc"/g) ===
    P.places.filter((p) => p.categories.indexOf("health") >= 0).length,
  "filtre soins",
);
click("cat", "");

let missing = [];
for (const p of P.places) {
  click("place", p.id);
  const t = text();
  if (t.indexOf("undefined") >= 0 || t.indexOf(">null<") >= 0)
    missing.push(p.id + ":" + p.name);
  click("tab", "where");
}
ok(
  !missing.length,
  "fiches lieux sans undefined/null" +
    (missing.length ? " -> " + missing.slice(0, 5).join(", ") : ""),
);
click("place", P.places[0].id);
ok(
  text().indexOf('data-id="place-' + P.places[0].id + '"') >= 0,
  "bouton Écouter sur une fiche lieu",
);
click("tab", "where");

/* ── Cartes à montrer ──────────────────────────────────── */

click("tab", "show");
ok(text().indexOf("Cartes à montrer") >= 0, "écran cartes");
ok(count(/class="card cardl"/g) === P.cards.length, "douze cartes");

for (const c of P.cards) {
  click("card", c.id);
  const t = text();
  ok(
    t.indexOf(esc(c.text.fr)) >= 0 && t.indexOf('data-act="speak"') >= 0,
    "carte " + c.id + " plein écran",
  );
  click("back");
}

/* ── Orienteur : aucune donnée, aucun verdict d'âge ────── */

click("ori-start");
ok(text().indexOf("Ma situation") >= 0, "orienteur démarré");
click("ori", "under18");
click("ori", "alone");
click("ori", "outside");
click("ori", "nothing");
click("ori", "safety");
const oriHtml = text();
ok(oriHtml.indexOf("Ce qui peut t&#39;aider") >= 0, "résultats orienteur");
ok(
  oriHtml.indexOf("Tu es majeur") < 0 && oriHtml.indexOf("Tu es mineur") < 0,
  "H-4 : aucun verdict d'âge",
);
ok(
  Object.keys(store).every((k) => k.indexOf("phare.") === 0),
  "H-2 : clés locales seulement",
);
ok(
  Object.keys(store).indexOf("phare.ori") < 0,
  "H-2 : réponses orienteur non stockées",
);
click("ori-restart");
click("back");

/* ── Documents, glossaire, à propos ────────────────────── */

click("docs");
ok(text().indexOf("Mes documents") >= 0, "écran documents");
ok(text().indexOf("شهادة الميلاد") < 0, "documents en français");
click("back");
click("gloss");
ok(text().indexOf("Glossaire") >= 0, "écran glossaire");
click("back");
click("about");
ok(text().indexOf("association mandatée") >= 0, "écran à propos");
ok(text().indexOf("1.0.0") >= 0, "version affichée");

/* ── Menu, taille, thème ───────────────────────────────── */

click("menu");
ok(text().indexOf("Texte plus grand") >= 0, "menu accessible");
ok(text().indexOf("Calais Now") >= 0, "lien Calais Now");
click("big");
ok(document.documentElement.className === "big", "texte plus grand");
click("big");
ok(document.documentElement.className === "", "texte normal");
click("theme");
ok(document.documentElement.className === "theme-dark", "thème sombre");
click("theme");
ok(document.documentElement.className === "theme-light", "thème clair");
click("theme");

/* ── Arabe et RTL ──────────────────────────────────────── */

click("lang");
click("setlang", "ar");
ok(document.documentElement.dir === "rtl", "arabe en droite à gauche");
ok(document.documentElement.lang === "ar", "attribut lang = ar");
ok(text().indexOf("المزيد") >= 0, "menu en arabe");
click("docs");
ok(text().indexOf("شهادة الميلاد") >= 0, "documents en arabe");
click("back");

/* ── Repli documenté (ps) ──────────────────────────────── */

click("lang");
click("setlang", "ps");
click("tab", "rights");
click("module", "mod-01");
ok(
  text().indexOf("Contenu affiché en français") >= 0,
  "bandeau de repli en pachto",
);
click("back");

/* ── Retour au français ────────────────────────────────── */

click("lang");
click("setlang", "fr");
ok(document.documentElement.dir === "ltr", "retour au français");

/* ── Mode équipe ───────────────────────────────────────── */

click("team");
ok(text().indexOf("Entre le code à 4 chiffres") >= 0, "écran code équipe");
click("code", "2");
click("code", "0");
click("code", "2");
click("code", "6");
click("code-ok");
ok(text().indexOf("Trame d&#39;accueil en maraude") >= 0, "mode équipe ouvert");
ok(text().indexOf("1.0.0") >= 0, "version en mode équipe");
ok(
  text().indexOf("Replis de traduction") >= 0,
  "compteur de replis en mode équipe (D.3)",
);
click("team-exit");
ok(text().indexOf("À propos") >= 0, "sortie du mode équipe");

/* ── Quitter vite ──────────────────────────────────────── */

click("quit");
ok(
  text().indexOf("Calais") >= 0 && text().indexOf('class="tab') < 0,
  "Quitter vite -> page neutre",
);
ok(document.title === "Météo", "titre neutre");

/* ── Effacement ────────────────────────────────────────── */

ok(typeof ctx.PHARE.storage.wipeAll === "function", "effacement disponible");
ctx.PHARE.storage.wipeAll();
ok(
  Object.keys(store).filter((k) => k.indexOf("phare.") === 0).length === 0,
  "H-2 : tout est effacé",
);

/* ── Contrats de données ───────────────────────────────── */

ok(P.emergency.length === 7, "sept numéros d'urgence (B.4)");
ok(
  P.emergency.every(
    (e) => e.id && e.number && e.action && e.label && e.priorityIn,
  ),
  "contrat numéros complet",
);
ok(
  P.places.every((p) => p.id && p.city && p.categories && p.audience),
  "contrat lieux complet",
);
ok(
  P.places.every((p) => p.visibleIn.indexOf("phare") >= 0),
  "visibilité PHARE renseignée",
);
ok(
  P.places.every((p) => /^\d{4}-\d{2}-\d{2}$/.test(p.verifiedAt)),
  "date de vérification ISO",
);
ok(
  P.modules.every((m) => m.id && m.number && m.title && m.keyPhrase),
  "contrat modules complet",
);
ok(
  P.cards.every((c) => c.id && c.number && c.text && c.status),
  "contrat cartes complet",
);
ok(
  P.modules.every((m) =>
    (m.cards || []).every((id) => P.cards.some((c) => c.id === id)),
  ),
  "cartes référencées existantes",
);

/* ── Garde-fous techniques ─────────────────────────────── */

const indexHtml = fs.readFileSync(path.join(dir, "index.html"), "utf8");
ok(
  !/<script[^>]+src="https?:/i.test(indexHtml) &&
    !/<link[^>]+href="https?:/i.test(indexHtml),
  "H-1 : aucune ressource externe",
);
const tokens = fs.readFileSync(path.join(dir, "css", "tokens.css"), "utf8");
ok(tokens.indexOf("--fs-base: 18px") >= 0, "H-5 : texte de base 18 px");
ok(tokens.indexOf("--tap: 48px") >= 0, "H-5 : cibles tactiles 48 px");
ok(tokens.indexOf("#f6b93b") >= 0, "palette jaune validée");

const placeModule = ctx.PHARE.renderPlace;
const monday = new Date("2026-12-07T10:00:00");
ok(typeof placeModule.openNow === "function", "calcul ouvert maintenant");
ok(
  placeModule.openNow(
    { hours: { mon: ["09:00-12:00"] }, timeNote: null },
    monday,
  ) === true,
  "ouvert à 10 h le lundi",
);
ok(
  placeModule.openNow(
    { hours: { mon: ["09:00-12:00"] }, timeNote: null },
    new Date("2026-12-07T13:00:00"),
  ) === false,
  "fermé à 13 h le lundi",
);

const fresh = ctx.PHARE.freshness;
ok(fresh.limitDays === 90, "H-10 : fraîcheur à 90 jours");
ok(
  fresh.isStale({ verifiedAt: "2026-12-01" }, new Date("2026-12-07")) === false,
  "lieu récent non périmé",
);
ok(
  fresh.isStale({ verifiedAt: "2026-01-01" }, new Date("2026-12-07")) === true,
  "lieu ancien périmé",
);

const frKeys = P.i18n.fr;
const used = new Set();
const appSrc = FILES.filter((f) => f.indexOf("js/") === 0)
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
for (const m of appSrc.matchAll(/\bt\("([A-Za-z0-9_]+)"\)/g)) used.add(m[1]);
const absent = [...used].filter((k) => !(k in frKeys));
ok(
  !absent.length,
  "clés de traduction présentes" +
    (absent.length ? " -> " + absent.join(", ") : ""),
);

ok(typeof P.app.speak === "function", "bouton Écouter câblé");
ok(typeof P.orienteur.results === "function", "orienteur hors ligne");
ok(P.version.cacheName === "phare-v1-0-0", "cache versionné");

/* ── Retour d'un utilisateur déjà passé par la bienvenue ── */

function freshContext(prefill) {
  const l = {};
  const local = {
    getItem: (k) => (k in l ? l[k] : null),
    setItem: (k, v) => {
      l[k] = String(v);
    },
    removeItem: (k) => {
      delete l[k];
    },
    get length() {
      return Object.keys(l).length;
    },
    key: (i) => Object.keys(l)[i] || null,
  };
  Object.assign(l, prefill || {});
  const doc = {
    getElementById: (id) => (id === "app" ? app2 : null),
    documentElement: { lang: "", dir: "", className: "" },
    addEventListener: (t, f) => {
      l2[t] = f;
    },
    title: "",
    readyState: "complete",
  };
  const app2 = { innerHTML: "" };
  const l2 = {};
  const c = {
    console,
    document: doc,
    localStorage: local,
    navigator: {},
    location: { protocol: "file:", pathname: "/phare/index.html" },
    history: { replaceState() {} },
    scrollTo() {},
    confirm: () => true,
    setTimeout,
    clearTimeout,
  };
  c.window = c;
  c.globalThis = c;
  vm.createContext(c);
  for (const f of FILES)
    vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), c, {
      filename: f,
    });
  return { ctx: c, app: app2, listeners: l2, doc };
}

const back = freshContext({ "phare.seenWelcome": "1", "phare.lang": "fr" });
ok(
  back.app.innerHTML.indexOf("Qu&#39;est-ce qu&#39;il se passe") >= 0,
  "retour : accueil direct",
);
back.listeners.click({
  target: {
    closest: () => ({
      getAttribute: (k) =>
        k === "data-act" ? "tab" : k === "data-id" ? "rights" : null,
    }),
  },
});
ok(
  back.app.innerHTML.indexOf("Comprendre mes droits") >= 0,
  "retour : les actions répondent",
);
back.listeners.click({
  target: {
    closest: () => ({
      getAttribute: (k) =>
        k === "data-act" ? "menu" : k === "data-id" ? null : null,
    }),
  },
});
ok(
  back.app.innerHTML.indexOf("Texte plus grand") >= 0,
  "retour : menu accessible",
);

console.log(failures ? failures + " échec(s)" : "tout passe");
process.exit(failures ? 1 : 0);
