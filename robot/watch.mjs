// Surveillance du dossier public NAG Calais. Node 20+. Aucune dependance externe.
import { writeFile, readFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";

const MANIFEST = "robot/manifest.json";
const OUT_DIR = "robot/downloads";

const MONTHS = {
  january:1, february:2, march:3, april:4, may:5, june:6,
  july:7, august:8, september:9, october:10, november:11, december:12
};

// 1. Resout le lien court vers l'URL Drive reelle
async function resolveFolder(shortUrl) {
  const res = await fetch(shortUrl, { redirect: "follow" });
  const finalUrl = res.url;
  const m = finalUrl.match(/folders\/([A-Za-z0-9_-]{20,})/);
  if (!m) throw new Error("ID de dossier Drive introuvable dans " + finalUrl);
  return { folderId: m[1], html: await res.text() };
}

// 2a. Listing via API key (recommande, structure stable)
async function listViaApi(folderId, apiKey) {
  const url = "https://www.googleapis.com/drive/v3/files"
    + "?q=" + encodeURIComponent(`'${folderId}' in parents and trashed=false`)
    + "&fields=files(id,name,modifiedTime,size,mimeType)"
    + "&pageSize=200&supportsAllDrives=true&includeItemsFromAllDrives=true"
    + "&key=" + apiKey;
  const res = await fetch(url);
  if (!res.ok) throw new Error("API Drive " + res.status);
  const json = await res.json();
  return json.files.map(f => ({
    id: f.id, name: f.name, modified: f.modifiedTime, size: Number(f.size || 0)
  }));
}

// 2b. Repli sans cle : parse le dump JS embede dans la page Drive
function listViaHtml(html) {
  const out = [];
  const seen = new Set();
  // Extract window['_DRIVE_ivd'] = '...' value
  const ivdMatch = html.match(/window\['_DRIVE_ivd'\]\s*=\s*'([^']+)'/);
  if (!ivdMatch) return out;
  // Decode hex escapes (\x22 -> ")
  let decoded = ivdMatch[1].replace(/\\x([0-9A-Fa-f]{2})/g, (_, hex) =>
    String.fromCharCode(parseInt(hex, 16)));
  // Parse the JSON structure
  let data;
  try { data = JSON.parse(decoded); } catch(e) { return out; }
  // Flatten all strings in order
  const strings = [];
  function walk(obj) {
    if (typeof obj === 'string') { strings.push(obj); return; }
    if (Array.isArray(obj)) { for (const item of obj) walk(item); }
    else if (obj && typeof obj === 'object') { for (const v of Object.values(obj)) walk(v); }
  }
  walk(data);
  // Pattern: fileId at i-2, pdfName at i (id > 20 chars, ends with .pdf, not QR code)
  for (let i = 0; i < strings.length; i++) {
    const name = strings[i];
    if (!name || !name.endsWith('.pdf') || /QR code/i.test(name)) continue;
    const id = strings[i - 2];
    if (!id || id.length < 20) continue;
    if (seen.has(id)) continue;
    seen.add(id);
    out.push({ id, name, modified: null, size: 0 });
  }
  return out;
}

// 3. Reconnait "English Calais NAG December 2026.pdf" ou "français Calais NAG November 2026.pdf"
function parseName(name) {
  const clean = name.replace(/\.pdf$/i, "");
  // Match: any text + Calais + (NAG ?) month + (NAG ?) year
  // Handles: "English Calais NAG December 2026", "Français Calais NAG November 2026",
  //          "Oromo Calais August NAG ", "Tiếng Việt Vietnamese Calais NAG October 2026"
  const m = clean.match(/(.+?)\s+Calais\s+(?:(NAG)\s+)?([a-zA-ZÀ-ÖØ-öø-ÿ]+)\s*(?:(NAG)\s+)?(\d{4})/i);
  if (!m) return null;
  const langRaw = m[1].trim();
  const monthWord = (m[3] || "").toLowerCase();
  if (!MONTHS[monthWord]) return null;
  const mm = String(MONTHS[monthWord]).padStart(2, "0");
  // Extract just the language part: for "Deutsch German" keep both, for single word keep it
  return { lang: langRaw, month: `${m[5]}-${mm}` };
}

async function download(fileId) {
  const url = `https://drive.google.com/uc?export=download&id=${fileId}`;
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error("Telechargement " + res.status);
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  const manifest = JSON.parse(await readFile(MANIFEST, "utf8"));
  const apiKey = process.env.GDRIVE_API_KEY || "";

  const { folderId, html } = await resolveFolder(manifest.folderUrl);
  let files;
  try {
    files = apiKey ? await listViaApi(folderId, apiKey) : listViaHtml(html);
  } catch (e) {
    console.warn("API indisponible, repli HTML :", e.message);
    files = listViaHtml(html);
  }

  const guides = [];
  for (const f of files) {
    if (!/\.pdf$/i.test(f.name)) continue;
    const parsed = parseName(f.name);
    if (!parsed) continue;
    guides.push({ ...f, ...parsed });
  }
  if (!guides.length) throw new Error("Aucun guide reconnu. Le nommage a change.");

  guides.sort((a, b) => b.month.localeCompare(a.month));
  const latestMonth = guides[0].month;
  const reference = guides.find(g => g.month === latestMonth);

  const isNewMonth = latestMonth > manifest.reference.month;
  const changed = [];

  for (const g of guides) {
    const prev = manifest.seen[g.name];
    if (!prev || prev.month !== g.month || prev.id !== g.id) {
      changed.push(g);
    }
  }

  const report = {
    runAt: new Date().toISOString(),
    folderId,
    totalGuides: guides.length,
    latestMonth,
    referenceFile: reference.name,
    currentManifestMonth: manifest.reference.month,
    isNewMonth,
    changed: changed.map(g => ({ name: g.name, lang: g.lang, month: g.month })),
    languages: guides.map(g => ({ lang: g.lang, month: g.month }))
      .sort((a, b) => a.lang.localeCompare(b.lang))
  };

  await mkdir(OUT_DIR, { recursive: true });

  if (isNewMonth) {
    const buf = await download(reference.id);
    const sha = createHash("sha256").update(buf).digest("hex");
    const path = `${OUT_DIR}/reference-${latestMonth}.pdf`;
    await writeFile(path, buf);
    report.downloaded = path;
    report.sha256 = sha;
    manifest.reference = { lang: reference.lang, month: latestMonth, fileId: reference.id, sha256: sha };
  }

  for (const g of guides) {
    manifest.seen[g.name] = { id: g.id, month: g.month, modified: g.modified };
  }
  manifest.lastRun = report.runAt;

  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
  await writeFile("robot/report.json", JSON.stringify(report, null, 2));

  console.log(`Guides: ${guides.length} | Mois le plus recent: ${latestMonth} | Nouveau: ${isNewMonth}`);
  for (const c of report.changed) console.log(`  CHANGE: ${c.lang} -> ${c.month}`);
}

main().catch(e => { console.error("ECHEC:", e.message); process.exit(1); });
