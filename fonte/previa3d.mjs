// Gera a prévia 3D em ../previa-3d a partir de ../docs, sem alterar o site publicado.
// Uso: node build.mjs && node previa3d.mjs   (abrir previa-3d/index.html no navegador)
import { cpSync, readFileSync, writeFileSync } from "node:fs";

import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const SAIDA = join(AQUI, "..", "previa-3d");
cpSync(join(AQUI, "..", "docs"), SAIDA, { recursive: true });

const traco = (d) => `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const icones = {
  "consumidor.html": "M5 8h14l-1 13H6L5 8ZM9 10V7a3 3 0 0 1 6 0v3",
  "bancario.html": "M3 6h18v12H3V6ZM3 10h18M7 15h4",
  "plano-de-saude.html": "M12 20S4 15 4 9.5A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.500C20 15 12 20 12 20ZM7 12h3l1.500-2.500 2 5L15 12h2",
  "familia.html": "M8.500 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20v-2a5.500 5.500 0 0 1 11 0v2M17 11a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5ZM16 14a4.500 4.500 0 0 1 5 4.500V20",
  "violencia-domestica.html": "M12 3 4.500 6v5.500c0 4.800 3.200 8.100 7.500 9.500 4.300-1.400 7.500-4.700 7.500-9.500V6L12 3ZM9 12l2 2 4-4",
  "penal.html": "M12 4v16M7 20h10M5 7h14M5 7l-3 7a3.200 3.200 0 0 0 6 0L5 7ZM19 7l-3 7a3.200 3.200 0 0 0 6 0l-3-7Z",
  "trabalhista.html": "M3 8h18v12H3V8ZM9 8V5h6v3M3 13h18M12 12v3",
  "transito.html": "M5 11l2-5h10l2 5M3 11h18v6H3v-6ZM6 17v2M18 17v2M7 14h.01M17 14h.01",
  "cumprimento-de-sentenca.html": "M6 3h9l4 4v14H6V3ZM15 3v4h4M9 14l2.500 2.500L16 12",
  "imobiliario-e-condominio.html": "M4 21V8l7-4v17M11 10l9 3v8M2 21h20M7 10h1M7 14h1M15 15h1M15 18h1",
};
const inclinar = `
document.querySelectorAll(".mosaico .tile").forEach(function (t) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  t.addEventListener("pointermove", function (e) {
    var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    t.style.transitionDelay = "0ms";
    t.style.setProperty("--ry", (x * 16).toFixed(1) + "deg"); t.style.setProperty("--rx", (-y * 16).toFixed(1) + "deg");
  });
  t.addEventListener("pointerleave", function () { t.style.removeProperty("--rx"); t.style.removeProperty("--ry"); });
});`;

const ler = (...p) => readFileSync(join(AQUI, "3d", ...p), "utf8");

function pagina(nome, ajustes) {
  const arq = join(SAIDA, nome);
  let h = readFileSync(arq, "utf8");
  const troca = (de, para) => { if (!de.test(h)) throw new Error(`${nome}: não achei ${de}`); h = h.replace(de, para); };
  troca(/<html lang="pt-BR"[^>]*>/, '<html lang="pt-BR" class="d3">'); // sem Analytics na prévia
  ajustes(troca);
  writeFileSync(arq, h);
  console.log("prévia:", arq);
}

pagina("index.html", (troca) => {
  for (const [pag, d] of Object.entries(icones))
    troca(new RegExp(`(<a class="tile t\\d" href="${pag}">)`), `$1${traco(d)}`);
  troca(/<\/head>/, `<style>${ler("estilo.css")}</style>\n</head>`);
  troca(/<\/body>/, `<script>${inclinar}</script>\n</body>`);
});

// A cena do aeroporto saiu daqui em 29/11: agora é parte da página de verdade (fonte/voo.mjs).

// Prévia da nova página inicial, publicada no site para conferência (sem indexação).
// Apagar de docs depois que o Dr. Renan aprovar ou descartar.
const inicio = join(AQUI, "..", "docs", "previa-inicio.html");
let h = readFileSync(join(AQUI, "..", "docs", "index.html"), "utf8");
const troca = (de, para) => { if (!de.test(h)) throw new Error("prévia do início: não achei " + de); h = h.replace(de, para); };
troca(/<meta name="viewport"/, '<meta name="robots" content="noindex,nofollow">\n<meta name="viewport"');
troca(/<\/head>/, `<style>${ler("inicio.css")}</style>\n<script>document.documentElement.className+=" mot"</script>\n</head>`);
troca(/<script src="js\/site\.js[^"]*" defer><\/script>/, '<script src="js/inicio.js" defer></script>');
writeFileSync(inicio, h);
console.log("prévia do início:", inicio);

// Versão B: a mesma página com a paleta quente e o título serifado.
const inicioB = join(AQUI, "..", "docs", "previa-inicio-b.html");
writeFileSync(inicioB, h.replace("</head>",
  `<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&display=swap" rel="stylesheet">\n` +
  `<style>${ler("calor.css")}</style>\n</head>`));
console.log("prévia do início (B):", inicioB);
