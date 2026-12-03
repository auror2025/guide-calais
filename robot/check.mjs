import { readFile, writeFile } from "node:fs/promises";

const BOUNDS = { latMin: 50.90, latMax: 51.00, lngMin: 1.78, lngMax: 1.95 };
const CATS = ["food","water","shower","charge","health","cloth","sleep","legal","women"];

async function loadDataJs(path) {
  const src = await readFile(path, "utf8");
  const sandbox = {};
  new Function("window", src)(sandbox);
  return sandbox.NAG_DATA;
}

function validate(d) {
  const errors = [], warnings = [];
  if (!/^\d{4}-\d{2}$/.test(d.v || "")) errors.push("Version invalide.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.until || "")) errors.push("Date de fin invalide.");
  const month = (d.until || "").slice(0, 7);

  for (const [id, p] of Object.entries(d.P || {})) {
    if (!p.n) errors.push(`Lieu ${id} sans nom.`);
    if (p.la != null && (p.la < BOUNDS.latMin || p.la > BOUNDS.latMax))
      errors.push(`Lieu ${id} : latitude ${p.la} hors de Calais.`);
    if (p.lo != null && (p.lo < BOUNDS.lngMin || p.lo > BOUNDS.lngMax))
      errors.push(`Lieu ${id} : longitude ${p.lo} hors de Calais.`);
    if ((p.la == null) !== (p.lo == null)) warnings.push(`Lieu ${id} : une seule coordonnee.`);
  }

  for (const s of d.S || []) {
    if (!d.P?.[s.p]) errors.push(`Service ${s.i} : lieu "${s.p}" inexistant.`);
    if (!CATS.includes(s.c)) errors.push(`Service ${s.i} : categorie "${s.c}" inconnue.`);
    if (!s.o) warnings.push(`Service ${s.i} : organisation vide.`);
    if (s.t && !/^(\+33\d{9}|1(?:12|5)|115)$/.test(s.t.replace(/\s/g, "")))
      errors.push(`Service ${s.i} : telephone "${s.t}" mal forme.`);
    for (const [j, sl] of (s.s || []).entries()) {
      if (sl.a && !/^\d{2}:\d{2}$/.test(sl.a)) errors.push(`Service ${s.i} creneau ${j+1} : debut invalide.`);
      if (sl.b && !/^\d{2}:\d{2}$/.test(sl.b)) errors.push(`Service ${s.i} creneau ${j+1} : fin invalide.`);
      if (sl.a && sl.b && sl.a >= sl.b) errors.push(`Service ${s.i} creneau ${j+1} : fin avant debut.`);
      for (const d2 of sl.d || []) if (d2 < 1 || d2 > 7) errors.push(`Service ${s.i} : jour ${d2} invalide.`);
      for (const dt of sl.dt || []) if (month && dt.slice(0, 7) !== month)
        errors.push(`Service ${s.i} : date ${dt} hors du mois ${month}.`);
    }
  }
  return { errors, warnings };
}

function diff(oldD, newD) {
  const out = { emergencyChanged: [], added: [], removed: [], modified: [] };
  const key = s => `${s.p}|${s.c}|${s.o}|${s.l}`;
  const oldMap = new Map((oldD?.S || []).map(s => [key(s), s]));
  const newMap = new Map((newD.S || []).map(s => [key(s), s]));

  for (const [k, s] of newMap) if (!oldMap.has(k)) out.added.push(k);
  for (const [k, s] of oldMap) if (!newMap.has(k)) out.removed.push(k);
  for (const [k, s] of newMap) {
    const o = oldMap.get(k);
    if (!o) continue;
    const a = JSON.stringify(o.s), b = JSON.stringify(s.s);
    if (a !== b) out.modified.push({ key: k, before: o.s, after: s.s });
    if (o.t !== s.t) out.emergencyChanged.push(`Service ${s.i} tel : ${o.t} -> ${s.t}`);
  }
  const oldEm = JSON.stringify(oldD?.EM || []), newEm = JSON.stringify(newD.EM || []);
  if (oldEm !== newEm) out.emergencyChanged.push("La liste des numeros d'urgence a change.");
  return out;
}

async function main() {
  const proposal = await loadDataJs("robot/proposal-data.js");
  let previous = null;
  try { previous = await loadDataJs("data.js"); } catch {}

  const { errors, warnings } = validate(proposal);
  const changes = diff(previous, proposal);
  const total = changes.added.length + changes.removed.length + changes.modified.length;

  const report = {
    version: proposal.v,
    services: (proposal.S || []).length,
    places: Object.keys(proposal.P || {}).length,
    errors, warnings, changes, totalChanges: total,
    blocking: errors.length > 0,
    needsDoubleCheck: changes.emergencyChanged.length > 0
  };
  await writeFile("robot/check-report.json", JSON.stringify(report, null, 2));

  const lines = [
    `## Guide ${proposal.v} : ${total} changement(s)`, "",
    `- ${report.services} services, ${report.places} lieux`,
    `- Ajouts : ${changes.added.length} | Suppressions : ${changes.removed.length} | Modifications : ${changes.modified.length}`,
    errors.length ? `\n### BLOQUANT : ${errors.length} erreur(s)\n` + errors.map(e => `- ${e}`).join("\n") : "\n### Aucune erreur bloquante",
    warnings.length ? `\n### ${warnings.length} avertissement(s)\n` + warnings.map(w => `- ${w}`).join("\n") : "",
    changes.emergencyChanged.length ? `\n### ALERTE ROUGE : numeros d'urgence modifies\n` + changes.emergencyChanged.map(c => `- ${c}`).join("\n") : "",
    `\nValidez sur \`review.html\` avant publication.`
  ];
  await writeFile("robot/summary.md", lines.filter(Boolean).join("\n"));
  console.log(lines.join("\n"));
  if (errors.length) process.exit(1);
}

main().catch(e => { console.error("ECHEC:", e.message); process.exit(1); });
