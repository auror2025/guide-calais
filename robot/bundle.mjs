// Assemble le fichier unique hors ligne a partir des sources. Node 20+.
import { readFile, writeFile } from "node:fs/promises";

const BODY = `<header class="top"><div class="w">
<button class="ib" data-act="theme" aria-label="Theme"><span id="thI"></span></button>
<div class="bd" id="bdT">Guide Calais</div>
<span class="pil" id="np"><i></i><span id="npT">-</span></span>
<button class="ib" data-act="lang" aria-label="Langue"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18"/></svg></button>
</div></header>
<main class="w" id="app"></main>
<button class="sosbar" data-act="sos"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.6a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z"/></svg><span id="sosT">URGENCE</span></button>
<div id="ovr"></div><div id="shr"></div>`;

async function read(path, fallback = "") {
  try { return await readFile(path, "utf8"); } catch { return fallback; }
}

async function main() {
  const css = await read("style.css");
  const data = await read("data.js");
  const alerts = await read("alerts.js", "window.NAG_ALERTS={items:[]};");
  const app = await read("app.js");
  if (!css || !data || !app) throw new Error("style.css, data.js ou app.js manquant.");

  const version = (data.match(/["']?v["']?\s*:\s*["'](\d{4}-\d{2})["']/) || [])[1] || "offline";
  const close = "<" + "/script>";

  const html = `<!DOCTYPE html>
<html lang="fr" data-theme="night" dir="ltr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#000000">
<title>Guide Calais ${version}</title>
<style>
${css}
</style>
</head>
<body>
${BODY}
<script>
/* ===== DONNEES ===== */
${data}
${close}
<script>
/* ===== ALERTES ===== */
${alerts}
${close}
<script>
/* ===== APPLICATION ===== */
${app}
${close}
</body>
</html>`;

  const name = `NAG-Calais-${version}.html`;
  await writeFile(name, html);
  const kb = (Buffer.byteLength(html) / 1024).toFixed(0);
  console.log(`${name} genere : ${kb} Ko${kb > 150 ? " (ATTENTION > 150 Ko)" : ""}`);
}

main().catch(e => { console.error("ECHEC:", e.message); process.exit(1); });
