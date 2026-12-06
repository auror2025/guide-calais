import { readFile, writeFile, mkdir } from "node:fs/promises";

const BOUNDS = { latMin: 50.9, latMax: 51.0, lngMin: 1.78, lngMax: 1.95 };
const CATS = [
  "food",
  "water",
  "toilet",
  "shower",
  "charge",
  "health",
  "cloth",
  "sleep",
  "day",
  "legal",
  "women",
  "family",
  "minor",
  "travel",
];
const PUBLICS = ["m", "w", "c", "min"];
// Garde-fous : une proposition qui perd trop de services est bloquee.
const MIN_SERVICE_RATIO = 0.6;
const MAX_REMOVED_RATIO = 0.25;

async function loadDataJs(path) {
  const src = await readFile(path, "utf8");
  const sandbox = {};
  new Function("window", src)(sandbox);
  return sandbox.NAG_DATA;
}

const isStr = (v) => typeof v === "string" && v.trim().length > 0;
const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v);
const isTime = (v) => /^\d{2}:\d{2}$/.test(v);

function validate(d, previous) {
  const errors = [];
  const warnings = [];
  if (!/^\d{4}-\d{2}$/.test(d.v || "")) errors.push("Version invalide.");
  if (!isDate(d.until || "")) errors.push("Date de fin invalide.");
  if (isStr(d.v) && isDate(d.until || "") && d.until.slice(0, 7) !== d.v)
    errors.push(`La date de fin ${d.until} ne correspond pas au mois ${d.v}.`);
  if (!isStr(d.src)) warnings.push("Source (src) vide.");
  const month = (d.v || "").slice(0, 7);

  const places = d.P && typeof d.P === "object" ? d.P : {};
  for (const [id, p] of Object.entries(places)) {
    if (!isStr(p.n)) errors.push(`Lieu ${id} sans nom.`);
    if (p.la != null && (p.la < BOUNDS.latMin || p.la > BOUNDS.latMax))
      errors.push(`Lieu ${id} : latitude ${p.la} hors de Calais.`);
    if (p.lo != null && (p.lo < BOUNDS.lngMin || p.lo > BOUNDS.lngMax))
      errors.push(`Lieu ${id} : longitude ${p.lo} hors de Calais.`);
    if ((p.la == null) !== (p.lo == null))
      warnings.push(`Lieu ${id} : une seule coordonnee.`);
  }

  const services = Array.isArray(d.S) ? d.S : [];
  if (!services.length) errors.push("Aucun service extrait.");
  const ids = new Set();

  for (const s of services) {
    const id = s.i;
    if (!Number.isInteger(id) || id < 1)
      errors.push(`Service ${id} : identifiant invalide.`);
    else if (ids.has(id)) errors.push(`Service ${id} : identifiant en double.`);
    else ids.add(id);

    if (!places[s.p] && s.p !== "off")
      errors.push(`Service ${id} : lieu "${s.p}" inexistant.`);
    if (!CATS.includes(s.c))
      errors.push(`Service ${id} : categorie "${s.c}" inconnue.`);
    if (!isStr(s.o)) warnings.push(`Service ${id} : organisation vide.`);

    if (!Array.isArray(s.l) || s.l.length !== 3 || !s.l.every(isStr))
      errors.push(`Service ${id} : "l" doit contenir 3 libelles (fr, en, ar).`);
    if (
      !Array.isArray(s.d) ||
      s.d.length < 1 ||
      s.d.length > 3 ||
      !s.d.every(isStr)
    )
      errors.push(
        `Service ${id} : "d" doit contenir 1 a 3 descriptions (fr, en, ar).`,
      );
    if (s.g != null && (!Array.isArray(s.g) || !s.g.every(isStr)))
      errors.push(`Service ${id} : "g" doit etre une liste d'etiquettes.`);
    if (s.x != null && (!Array.isArray(s.x) || !s.x.every(isDate)))
      errors.push(`Service ${id} : "x" doit etre une liste de dates.`);

    if (s.u != null && !PUBLICS.includes(s.u))
      errors.push(`Service ${id} : public "${s.u}" inconnu.`);
    if (
      s.t != null &&
      !/^\+?\d{2,15}$/.test(String(s.t).replace(/[\s.-]/g, ""))
    )
      errors.push(`Service ${id} : telephone "${s.t}" mal forme.`);
    if (s.em != null && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.em))
      errors.push(`Service ${id} : email "${s.em}" mal forme.`);
    if (s.url != null && !/^https?:\/\/\S+$/.test(s.url))
      errors.push(`Service ${id} : URL "${s.url}" mal formee.`);
    if (s.wa != null && s.wa !== 1)
      warnings.push(`Service ${id} : "wa" devrait valoir 1.`);
    if (s.res != null && s.res !== 1)
      warnings.push(`Service ${id} : "res" devrait valoir 1.`);
    if (s.w != null && s.w !== 1)
      warnings.push(`Service ${id} : "w" devrait valoir 1.`);
    if (s.grp != null && !isStr(s.grp))
      errors.push(`Service ${id} : "grp" invalide.`);

    for (const [j, sl] of (s.s || []).entries()) {
      const at = `Service ${id} creneau ${j + 1}`;
      if (sl.a && !isTime(sl.a)) errors.push(`${at} : debut invalide.`);
      if (sl.b && !isTime(sl.b)) errors.push(`${at} : fin invalide.`);
      if (sl.a && sl.b && sl.a >= sl.b) errors.push(`${at} : fin avant debut.`);
      if (sl.na && (sl.a || sl.b))
        errors.push(`${at} : "na" ne doit pas avoir d'heure.`);
      if (!sl.na && !sl.ap && !sl.a && !sl.b)
        errors.push(`${at} : aucun horaire.`);
      if (!Array.isArray(sl.d) && !Array.isArray(sl.dt))
        errors.push(`${at} : ni "d" ni "dt".`);
      for (const day of sl.d || [])
        if (!Number.isInteger(day) || day < 1 || day > 7)
          errors.push(`${at} : jour ${day} invalide.`);
      for (const dt of sl.dt || []) {
        if (!isDate(dt)) errors.push(`${at} : date ${dt} invalide.`);
        else if (month && dt.slice(0, 7) !== month)
          errors.push(`${at} : date ${dt} hors du mois ${month}.`);
      }
    }
  }

  const em = Array.isArray(d.EM) ? d.EM : [];
  if (!em.length) errors.push("Liste des numeros d'urgence (EM) vide.");
  for (const e of em) {
    if (!isStr(e.k) || !isStr(e.n) || !isStr(e.t))
      errors.push(`Urgence "${e.k || "?"}" : champs k, n et t obligatoires.`);
    else if (!/^\+?\d{2,15}$/.test(e.t.replace(/[\s.-]/g, "")))
      errors.push(`Urgence ${e.k} : telephone "${e.t}" mal forme.`);
  }

  const add = Array.isArray(d.S) ? d.S.length : 0;
  if (previous && Array.isArray(previous.S) && previous.S.length) {
    const before = previous.S.length;
    if (add < before * MIN_SERVICE_RATIO)
      errors.push(
        `Proposition incomplete : ${add} services contre ${before} dans data.js.`,
      );
  }

  return { errors: [...new Set(errors)], warnings: [...new Set(warnings)] };
}

function diff(oldD, newD) {
  const out = {
    added: [],
    removed: [],
    modified: [],
    emergencyChanged: [],
    emergencyDiff: {},
  };
  const key = (s) => `${s.p}|${s.c}|${s.o}|${s.l}`;
  const oldMap = new Map((oldD?.S || []).map((s) => [key(s), s]));
  const newMap = new Map((newD.S || []).map((s) => [key(s), s]));

  for (const [k, s] of newMap) if (!oldMap.has(k)) out.added.push(k);
  for (const [k, s] of oldMap) if (!newMap.has(k)) out.removed.push(k);
  for (const [k, s] of newMap) {
    const o = oldMap.get(k);
    if (o && JSON.stringify(o.s) !== JSON.stringify(s.s))
      out.modified.push({ key: k, before: o.s, after: s.s });
  }

  const oldEm = new Map((oldD?.EM || []).map((e) => [e.k, e]));
  const newEm = new Map((newD.EM || []).map((e) => [e.k, e]));
  const changed = [];
  const added = [];
  const removed = [];
  for (const [k, e] of newEm) {
    const p = oldEm.get(k);
    if (!p) added.push(`${k} : ${e.n} ${e.t}`);
    else if (p.t !== e.t || p.n !== e.n)
      changed.push(`${k} : ${p.n} ${p.t} -> ${e.n} ${e.t}`);
  }
  for (const [k, e] of oldEm)
    if (!newEm.has(k)) removed.push(`${k} : ${e.n} ${e.t}`);
  out.emergencyDiff = { changed, added, removed };
  for (const line of changed)
    out.emergencyChanged.push(`Numero modifie - ${line}`);
  for (const line of removed)
    out.emergencyChanged.push(`Numero absent - ${line}`);
  for (const line of added)
    out.emergencyChanged.push(`Numero ajoute - ${line}`);
  return out;
}

async function main() {
  const proposalPath = process.argv[2] || "robot/proposal-data.js";
  const previousPath = process.argv[3] || "data.js";
  const outDir = process.env.ROBOT_OUT || "robot";
  const proposal = await loadDataJs(proposalPath);
  let previous = null;
  try {
    previous = await loadDataJs(previousPath);
  } catch {}

  const { errors, warnings } = validate(proposal, previous);
  const changes = diff(previous, proposal);
  const total =
    changes.added.length + changes.removed.length + changes.modified.length;

  const before = previous?.S?.length || 0;
  if (before && changes.removed.length > before * MAX_REMOVED_RATIO)
    errors.push(
      `Suppressions massives : ${changes.removed.length} sur ${before}. Verification obligatoire.`,
    );

  const emergencyChanged = changes.emergencyChanged.length > 0;
  const emergencyBlocking =
    emergencyChanged && process.env.ALLOW_EMERGENCY_CHANGE !== "1";
  if (emergencyBlocking)
    errors.push(
      "Numeros d'urgence modifies ou incomplets. Verifier le PDF, puis relancer avec ALLOW_EMERGENCY_CHANGE=1.",
    );

  const blocking = errors.length > 0;

  const report = {
    version: proposal.v,
    services: (proposal.S || []).length,
    places: Object.keys(proposal.P || {}).length,
    errors,
    warnings,
    changes,
    totalChanges: total,
    blocking,
    needsDoubleCheck: emergencyChanged,
  };
  await mkdir(outDir, { recursive: true });
  await writeFile(
    `${outDir}/check-report.json`,
    JSON.stringify(report, null, 2),
  );

  const lines = [
    `## Guide ${proposal.v} : ${total} changement(s)`,
    "",
    `- ${report.services} services, ${report.places} lieux (data.js actuel : ${before})`,
    `- Ajouts : ${changes.added.length} | Suppressions : ${changes.removed.length} | Modifications : ${changes.modified.length}`,
    blocking
      ? `\n### BLOQUANT : ${errors.length} erreur(s)\n` +
        errors.map((e) => `- ${e}`).join("\n")
      : "\n### Aucune erreur bloquante",
    warnings.length
      ? `\n### ${warnings.length} avertissement(s)\n` +
        warnings.map((w) => `- ${w}`).join("\n")
      : "",
    emergencyChanged
      ? `\n### ALERTE ROUGE : numeros d'urgence\n` +
        changes.emergencyChanged.map((c) => `- ${c}`).join("\n")
      : "",
    blocking
      ? "\nProposition NON publiable. Corriger puis relancer le robot."
      : "\nValidez sur `review.html` avant publication.",
  ];
  await writeFile(`${outDir}/summary.md`, lines.filter(Boolean).join("\n"));
  console.log(lines.filter(Boolean).join("\n"));
  if (blocking) process.exit(1);
}

main().catch((e) => {
  console.error("ECHEC:", e.message);
  process.exit(1);
});
