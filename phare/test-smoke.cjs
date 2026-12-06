/* PHARE - smoke test hors navigateur (v0).
   Charge les vrais fichiers, simule les clics, vérifie les écrans. */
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
};
Object.defineProperty(localStorage, "keys", {
  value: () => Object.keys(store),
});

const document = {
  getElementById: (id) => (id === "app" ? app : null),
  documentElement: { lang: "", dir: "" },
  addEventListener: (t, f) => {
    listeners[t] = f;
  },
  title: "",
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

for (const f of ["data.js", "rights.js", "app.js"]) {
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

ok(text().indexOf("Choisis ta langue") >= 0, "écran 0 langue");
click("setlang", "fr");
ok(text().indexOf("Tu as des droits.") >= 0, "écran 1 bienvenue");
click("wnext");
click("wnext");
click("wnext");
ok(
  text().indexOf("Tu as moins de 18 ans et tu es seul ?") >= 0,
  "écran 2 question d'entrée",
);
click("entry", "yes");
ok(text().indexOf("Ce soir, que cherches-tu ?") >= 0, "écran 3 accueil");
ok((text().match(/class="tab[ "]/g) || []).length === 4, "4 onglets");
ok(
  (text().match(/class="tile" data-act="cat"/g) || []).length === 3,
  "tuiles catégorie actives",
);

click("tab", "rights");
ok(text().indexOf("Le parcours MNA, étape par étape") >= 0, "écran 5 parcours");
ok((text().match(/class="card mod"/g) || []).length === 9, "9 modules");

const R = ctx.PHARE_RIGHTS;
for (const m of R.modules) {
  click("module", m.id);
  ok(
    text().indexOf(esc(m.t)) >= 0 &&
      text().indexOf("Information en cours de validation") >= 0,
    "module " + m.id,
  );
  click("back");
}

click("tab", "where");
ok(text().indexOf("Où aller") >= 0, "écran 9 où aller");
const D = ctx.PHARE_DATA;
ok(
  (text().match(/class="card svc"/g) || []).length ===
    D.S.filter((s) => !s.res).length,
  "tous les services listés",
);
click("cat", "sleep");
ok(text().indexOf("Dormir") >= 0, "filtre dormir");
click("cat", "water");
ok(
  text().indexOf("Eau") >= 0 &&
    (text().match(/class="card svc"/g) || []).length ===
      D.S.filter((s) => s.c === "water" && !s.res).length,
  "filtre eau",
);

let missing = [];
for (const s of D.S) {
  click("cat", "");
  click("place", s.i);
  const t = text();
  if (t.indexOf("undefined") >= 0 || t.indexOf(">null<") >= 0)
    missing.push(s.i + ":" + s.l[0]);
}
ok(
  !missing.length,
  "fiches sans undefined/null" +
    (missing.length ? " -> " + missing.slice(0, 5).join(", ") : ""),
);

click("tab", "show");
ok(text().indexOf("Cartes à montrer") >= 0, "écran 12 montrer");
ok(
  (text().match(/class="card cardl"/g) || []).length === R.cards.length,
  "toutes les cartes",
);
click("card", 0);
ok(text().indexOf(esc(R.cards[0])) >= 0, "carte plein écran");
click("back");

click("docs");
ok(text().indexOf("Mes documents") >= 0, "écran 13 documents");
click("gloss");
ok(text().indexOf("Glossaire") >= 0, "écran 14 glossaire");
click("about");
ok(text().indexOf("PHARE ne remplace pas un avocat") >= 0, "écran 16 à propos");
click("menu");
ok(text().indexOf("Texte plus grand") >= 0, "menu accessible");
ok(text().indexOf("Calais Now") >= 0, "menu avec lien Calais Now");
click("big");
ok(document.documentElement.className === "big", "texte plus grand actif");
click("big");
ok(document.documentElement.className === "", "texte normal rétabli");
click("back");
click("lang");
click("setlang", "ar");
ok(
  document.documentElement.dir === "rtl" && text().indexOf("مساعدة الآن") >= 0,
  "arabe en droite à gauche",
);
click("menu");
click("docs");
ok(text().indexOf("شهادة الميلاد") >= 0, "documents traduits en arabe");
click("back");
click("back");
click("lang");
click("setlang", "fr");
ok(document.documentElement.dir === "ltr", "retour au français");

click("sos");
ok(
  text().indexOf("Besoin d&#39;aide tout de suite") >= 0,
  "superposition urgence",
);
click("closesos");
click("quit");
ok(
  text().indexOf("Calais") >= 0 && text().indexOf("tab") < 0,
  "Quitter vite -> page neutre",
);

console.log(failures ? failures + " échec(s)" : "tout passe");
process.exit(failures ? 1 : 0);
