// Fotografa cada página de área em tela de celular; a imagem aparece impressa dentro do livro (js/biblioteca.js).
// Uso: com docs servido em http://127.0.0.1:8080, rodar node fonte/miniaturas.mjs e depois node fonte/build.mjs.
// Rodar de novo quando o alto de alguma página de área mudar.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), OUT = join(RAIZ, "img", "livros");
mkdirSync(OUT, { recursive: true });
const pags = ["consumidor", "voo-cancelado", "bancario", "plano-de-saude", "familia", "violencia-domestica", "trabalhista", "penal", "transito", "cumprimento-de-sentenca", "imobiliario-e-condominio"];
const z = (ms) => new Promise((r) => setTimeout(r, ms));
const ch = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=9388", "--user-data-dir=" + mkdtempSync(join(tmpdir(), "mini-")), "--no-first-run", "about:blank"], { stdio: "ignore" });
let t; for (let i = 0; i < 40 && !t; i++) { await z(300); try { t = (await (await fetch("http://127.0.0.1:9388/json")).json()).find((x) => x.type === "page"); } catch {} }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const esp = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) esp.get(d.id)(d.result ?? d); };
const c = (method, params = {}) => new Promise((r) => { esp.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
await c("Page.enable"); await c("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
for (const p of pags) {
  await c("Page.navigate", { url: `http://127.0.0.1:8080/${p}.html` }); await z(3200);
  await c("Runtime.evaluate", { expression: `document.querySelectorAll('.cookies').forEach(x=>x.remove());document.documentElement.classList.remove('rolou')`, });
  await z(1300);
  const { data } = await c("Page.captureScreenshot", { format: "webp", quality: 72 });
  writeFileSync(join(OUT, p + ".webp"), Buffer.from(data, "base64")); console.log(p, Math.round(data.length * 0.75 / 1024) + " KB");
}
await Promise.race([c("Browser.close"), z(1500)]); ch.kill(); process.exit(0);
