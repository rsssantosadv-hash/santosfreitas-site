// Gera o site estático em ../docs (servido pelo GitHub Pages).
// Uso: node build.mjs
// E-mail de contato público: arquivo fonte/email.txt (uma linha) ou variável SITE_EMAIL.
import { mkdirSync, writeFileSync, copyFileSync, readdirSync, existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { paginas as base } from "./paginas.mjs";
import { privacidade } from "./privacidade.mjs";
import { voo } from "./voo.mjs";
import { agendar } from "./agendar.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const SAIDA = join(RAIZ, "docs");
const DOMINIO = "https://santosfreitas.adv.br";
// ID do Google Analytics 4 (G-XXXXXXX). Vazio = sem Analytics e sem aviso de cookies.
const GA_ID = "G-2WJN9183TT";
const ARQ_EMAIL = join(dirname(fileURLToPath(import.meta.url)), "email.txt");
const EMAIL = (process.env.SITE_EMAIL || (existsSync(ARQ_EMAIL) ? readFileSync(ARQ_EMAIL, "utf8") : "")).trim();
const ZAP = "https://wa.me/5571983387354?text=" +
  encodeURIComponent("Olá, Dr. Renan. Vim pelo site e gostaria de falar sobre um caso.");

const iconeZap = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3Z"/></svg>`;

// Marca de versão pelo conteúdo: quem já visitou o site recebe o arquivo novo
// em vez do que ficou guardado no navegador.
const RAIZ_ = join(dirname(fileURLToPath(import.meta.url)), "..");
const marca = (conteudo) => "?v=" + createHash("sha1").update(conteudo).digest("hex").slice(0, 8);
const versao = (rel) => {
  const arq = join(RAIZ_, rel);
  return existsSync(arq) ? marca(readFileSync(arq)) : "";
};
// uma folha de estilo só: a do site mais a da cena do aeroporto
const CSS = readFileSync(join(RAIZ_, "css", "site.css"), "utf8") +
  "\n" + readFileSync(join(RAIZ_, "fonte", "3d", "voo.css"), "utf8");
const V_CSS = marca(CSS);
const V_JS = versao("js/site.js");
const V_COOKIES = versao("js/consentimento.js");

const menu = [
  ["consumidor.html", "Consumidor"],
  ["voo-cancelado.html", "Voo cancelado"],
  ["trabalhista.html", "Trabalhista"],
  ["familia.html", "Família"],
];
const todasAreas = [
  ["consumidor.html", "Consumidor"],
  ["voo-cancelado.html", "Voo cancelado ou atrasado"],
  ["bancario.html", "Bancos e consignados"],
  ["plano-de-saude.html", "Plano de saúde"],
  ["familia.html", "Família"],
  ["violencia-domestica.html", "Violência doméstica"],
  ["penal.html", "Penal"],
  ["trabalhista.html", "Trabalhista"],
  ["transito.html", "Multas de trânsito"],
  ["cumprimento-de-sentenca.html", "Cumprimento de sentença"],
  ["imobiliario-e-condominio.html", "Imobiliário e condomínio"],
];

const _pags = [...base.slice(0, -1), voo, agendar, privacidade(EMAIL)];
const mapa = {
  arquivo: "mapa-do-site.html",
  titulo: "Mapa do site | Santos Freitas",
  descricao: "Todas as páginas do site do advogado Renan Freitas: áreas de atuação, orientações e informações.",
  corpo: () => `
<section class="cab-pagina"><div class="wrap">
  <p class="trilha"><a href="./">Início</a> / Mapa do site</p>
  <h1>Mapa do site</h1>
  <p>Todas as páginas, em um só lugar.</p>
</div></section>
<section class="corpo"><div class="wrap"><div class="texto">
  <ul class="mapa">${_pags.map(q => `<li><a href="${q.arquivo}">${q.titulo.split(" | ")[0]}</a><span>${q.descricao}</span></li>`).join("")}</ul>
</div></div></section>`,
};
const paginas = [..._pags, mapa, base[base.length - 1]];

function layout(p) {
  const url = p.arquivo === "index.html" ? DOMINIO + "/" : `${DOMINIO}/${p.arquivo}`;
  const cur = (h) => (h === p.arquivo ? ' aria-current="page"' : "");
  const lista = todasAreas.map(([h, t]) => `<a href="${h}"${cur(h)}>${t}</a>`).join("");
  const nav = menu.map(([h, t]) => `<a href="${h}"${cur(h)}>${t}</a>`).join("") +
    `<details class="sub"><summary>Todas as áreas</summary><div class="sub-lista">${lista}</div></details>` +
    `<a href="./#como-funciona">Como funciona</a><a href="agendar.html"${cur("agendar.html")}>Agendar</a>`;
  const linhaEmail = EMAIL ? `<br>E-mail: <a href="mailto:${EMAIL}">${EMAIL}</a>` : "";
  return `<!doctype html>
<html lang="pt-BR"${GA_ID ? ` data-ga="${GA_ID}"` : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.titulo}</title>
<meta name="description" content="${p.descricao}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${p.titulo}">
<meta property="og:description" content="${p.descricao}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${DOMINIO}/img/logo-santos-freitas.png">
<meta name="theme-color" content="#FBFAF6">
<link rel="icon" href="img/marca.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/site.css${V_CSS}">
${p.schema ? `<script type="application/ld+json">${JSON.stringify(p.schema)}</script>` : ""}
</head>
<body>
<header class="topo"><div class="wrap">
  <a class="marca" href="./"><img src="img/marca.png" alt="" width="76" height="64"><div><b>Santos Freitas</b><span>Advocacia e Consultoria</span></div></a>
  <nav class="menu" aria-label="Principal">${nav}</nav>
  <details class="menu-cel"><summary aria-label="Abrir menu"><span></span><span></span><span></span></summary><nav aria-label="Menu do celular">${lista}<a href="./#como-funciona">Como funciona</a><a href="agendar.html">Agendar</a><a href="privacidade.html">Privacidade</a></nav></details>
  <a class="btn" href="${ZAP}" target="_blank" rel="noopener">${iconeZap}WhatsApp</a>
</div></header>
<main>
${p.corpo({ ZAP, iconeZap })}
<section class="chamada"><div class="wrap">
  <div>
  <h2>Este conteúdo fez sentido para você?</h2>
  <p>Se a sua situação é parecida com o que leu aqui, entre em contato pelo WhatsApp com um breve relato. O atendimento é online, com sigilo profissional.</p>
  <a class="btn" href="${ZAP}" target="_blank" rel="noopener">${iconeZap}Conversar pelo WhatsApp</a>
  <a class="btn btn-claro" href="https://www.instagram.com/renansfreitas.adv/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>Siga no Instagram</a>
  </div>
</div></section>
</main>
<footer class="rodape"><div class="wrap">
  <div><a class="logo-rodape" href="./"><img src="img/logo-completo.png" alt="Santos Freitas Advocacia e Consultoria" width="419" height="460" loading="lazy"></a><br><strong>Renan da Silva Santos Freitas</strong><br>Advogado, OAB/BA 77.567<br>Atendimento online em todo o Brasil. Presencial com hora marcada em Salvador e Região Metropolitana.</div>
  <div>WhatsApp: <a href="${ZAP}" target="_blank" rel="noopener">(71) 98338-7354</a>${linhaEmail}<br>Instagram: <a href="https://www.instagram.com/renansfreitas.adv/" target="_blank" rel="noopener">@renansfreitas.adv</a></div>
  <nav class="mapa-rodape" aria-label="Mapa do site"><a href="./">Início</a>${todasAreas.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="./#como-funciona">Como funciona</a><a href="agendar.html">Agendar uma conversa</a><a href="privacidade.html">Política de Privacidade</a><a href="mapa-do-site.html">Mapa do site</a></nav>
  <p class="aviso"> Conteúdo de caráter informativo, conforme o Provimento 205/2021 do Conselho Federal da OAB. Cada caso depende de análise individual dos fatos e documentos.</p>
</div></footer>
<script src="js/site.js${V_JS}" defer></script>
<script src="js/consentimento.js${V_COOKIES}" defer></script>
${(p.js || []).map((s) => `<script src="${s}${versao(s)}" defer></script>`).join("\n")}
<a class="zap-flutuante" href="${ZAP}" target="_blank" rel="noopener" aria-label="Conversar pelo WhatsApp">${iconeZap}</a>
</body>
</html>
`;
}

mkdirSync(join(SAIDA, "css"), { recursive: true });
mkdirSync(join(SAIDA, "img"), { recursive: true });
writeFileSync(join(SAIDA, "css", "site.css"), CSS);
mkdirSync(join(SAIDA, "js"), { recursive: true });
for (const f of readdirSync(join(RAIZ, "js"))) copyFileSync(join(RAIZ, "js", f), join(SAIDA, "js", f));
for (const f of readdirSync(join(RAIZ, "img"))) copyFileSync(join(RAIZ, "img", f), join(SAIDA, "img", f));

for (const p of paginas) writeFileSync(join(SAIDA, p.arquivo), layout(p));

const hoje = new Date().toISOString().slice(0, 10);
writeFileSync(join(SAIDA, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  paginas.filter(p => p.arquivo !== "404.html").map(p =>
    `  <url><loc>${p.arquivo === "index.html" ? DOMINIO + "/" : DOMINIO + "/" + p.arquivo}</loc><lastmod>${hoje}</lastmod></url>`).join("\n") +
  `\n</urlset>\n`);
writeFileSync(join(SAIDA, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${DOMINIO}/sitemap.xml\n`);
writeFileSync(join(SAIDA, "CNAME"), "santosfreitas.adv.br\n");
writeFileSync(join(SAIDA, ".nojekyll"), "");
console.log("ok:", paginas.map(p => p.arquivo).join(", "));
