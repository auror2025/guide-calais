// Extraction PDF -> data.js. Node 20+. npm i pdfjs-dist
import { readFile, writeFile } from "node:fs/promises";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const SCHEMA_PROMPT = `Tu extrais les donnees d'un guide d'aide aux personnes exilees a Calais.
Reponds UNIQUEMENT par un objet JSON valide, sans texte autour, au format exact :
{
 "v":"AAAA-MM","until":"AAAA-MM-JJ","src":"...",
 "P":{"id_court":{"n":"Nom du lieu","la":50.94,"lo":1.89,"ad":"adresse si donnee"}},
 "S":[{"i":1,"p":"id_lieu","c":"food|water|shower|charge|health|cloth|sleep|legal|women",
   "o":"Organisation","l":"cle_libellé","u":"m|w ou absent","t":"+33...","w":1,
   "s":[{"d":[1,2,3],"a":"09:00","b":"11:00"}]}],
 "CL":[{"p":"id_lieu","dt":["AAAA-MM-JJ"]}],
 "EM":[{"k":"e1","n":"112","t":"112"}],
 "_uncertain":["liste des champs dont tu n'es pas sur"]
}
REGLES STRICTES :
- d = jours, 1=lundi ... 7=dimanche.
- Pour une activite sans heure precise (ex "Petit-dejeuner"), mets {"d":[...],"ap":1} sans "a".
- Pour des dates precises (ex "Mardi : 5, 12, 19 mai"), utilise "dt" au lieu de "d".
- N'invente JAMAIS une coordonnee, un numero ou un horaire absent du texte. Omets le champ.
- Tout element douteux va dans "_uncertain".
- Les coordonnees de Calais sont lat 50.90-51.00 et lng 1.78-1.95.`;

async function pdfToText(path) {
  const data = new Uint8Array(await readFile(path));
  const doc = await getDocument({ data, useSystemFonts: true }).promise;
  let out = "";
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    const items = content.items
      .map(i => ({ s: i.str, x: i.transform[4], y: Math.round(i.transform[5]) }))
      .filter(i => i.s.trim());
    items.sort((a, b) => (b.y - a.y) || (a.x - b.x));
    let lastY = null;
    for (const i of items) {
      if (lastY !== null && Math.abs(i.y - lastY) > 3) out += "\n";
      out += i.s + " ";
      lastY = i.y;
    }
    out += `\n\n--- PAGE ${p} ---\n\n`;
  }
  return out;
}

async function askLLM(text) {
  const key = process.env.LLM_API_KEY;
  const url = process.env.LLM_API_URL || "https://api.openai.com/v1/chat/completions";
  const model = process.env.LLM_MODEL || "gpt-4o";
  if (!key) throw new Error("LLM_API_KEY manquant");

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
    body: JSON.stringify({
      model,
      temperature: 0,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SCHEMA_PROMPT },
        { role: "user", content: "Texte du guide :\n\n" + text.slice(0, 60000) }
      ]
    })
  });
  if (!res.ok) throw new Error("LLM " + res.status + " " + (await res.text()).slice(0, 300));
  const json = await res.json();
  return JSON.parse(json.choices[0].message.content);
}

function toDataJs(d, langs = ["fr", "en", "ar"]) {
  const uncertain = d._uncertain || [];
  delete d._uncertain;
  return `/* GUIDE CALAIS - ${d.v} - genere par le robot le ${new Date().toISOString().slice(0, 10)} */
/* A VERIFIER PAR UN HUMAIN AVANT PUBLICATION */
${uncertain.length ? "/* INCERTAIN : " + uncertain.join(" | ") + " */\n" : ""}
window.NAG_LANGS=${JSON.stringify(langs)};

window.NAG_DATA=${JSON.stringify(d, null, 1)};
`;
}

async function main() {
  const pdfPath = process.argv[2];
  if (!pdfPath) throw new Error("Usage: node robot/extract.mjs <fichier.pdf>");
  const text = await pdfToText(pdfPath);
  await writeFile("robot/extracted.txt", text);
  const data = await askLLM(text);
  await writeFile("robot/proposal.json", JSON.stringify(data, null, 2));
  await writeFile("robot/proposal-data.js", toDataJs(data));
  console.log(`Extrait : ${(data.S || []).length} services, ${Object.keys(data.P || {}).length} lieux`);
  if (data._uncertain?.length) console.log("Incertain :", data._uncertain.join(" | "));
}

main().catch(e => { console.error("ECHEC:", e.message); process.exit(1); });
