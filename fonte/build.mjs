// Gera o site estático em ../docs (servido pelo GitHub Pages).
// Uso: node build.mjs
// E-mail de contato público: arquivo fonte/email.txt (uma linha) ou variável SITE_EMAIL.
import { cpSync, mkdirSync, writeFileSync, copyFileSync, readdirSync, existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { paginas as base } from "./paginas.mjs";
import { privacidade } from "./privacidade.mjs";
import { voo } from "./voo.mjs";
import { pensao } from "./pensao.mjs";
import { apreensao } from "./apreensao.mjs";
import { destaca } from "./destaques.mjs";
import { artigos } from "./artigos.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const SAIDA = join(RAIZ, "docs");
const DOMINIO = "https://santosfreitas.adv.br";
// ID do Google Analytics 4 (G-XXXXXXX). Vazio = sem Analytics e sem aviso de cookies.
const GA_ID = "G-2WJN9183TT";
const ARQ_EMAIL = join(dirname(fileURLToPath(import.meta.url)), "email.txt");
const EMAIL = (process.env.SITE_EMAIL || (existsSync(ARQ_EMAIL) ? readFileSync(ARQ_EMAIL, "utf8") : "")).trim();
// Mensagem pronta do WhatsApp: a mesma em todas as páginas, sem assunto (o caso do cliente pode ser outro).
// Os canais oficiais vão antes de "Meu caso", para o cliente já escrever no fim.
const ZAP = "https://wa.me/5571983387354?text=" + encodeURIComponent([
  "Olá, Dr. Renan. Vim pelo site e gostaria de falar sobre um caso.", "",
  "Canais oficiais:", "Site: santosfreitas.adv.br", "Instagram: @renansfreitas.adv", ...(EMAIL ? ["E-mail: " + EMAIL] : []), "",
  "Meu caso: ",
].join("\n"));
// Mensagem com assunto, só nas páginas de um problema (pensão): mesmos canais oficiais.
const zapCom = (frase) => "https://wa.me/5571983387354?text=" + encodeURIComponent([
  "Olá, Dr. Renan. Vim pelo site e " + frase, "",
  "Canais oficiais:", "Site: santosfreitas.adv.br", "Instagram: @renansfreitas.adv", ...(EMAIL ? ["E-mail: " + EMAIL] : []), "",
  "Meu caso: ",
].join("\n"));
// Última medição do PageSpeed Insights (página inicial)
const PAGESPEED = "celular 95 de desempenho e 100 em acessibilidade, práticas recomendadas e SEO; computador 100 nas quatro";
// Horário de atendimento (07/12/2026): comercial, sem fim de semana, sexta até as 16h.
const HORARIO = "Segunda a quinta, das 9h às 17h; sexta, das 9h às 16h";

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
  "\n" + readFileSync(join(RAIZ_, "fonte", "3d", "voo.css"), "utf8") +
  "\n" + readFileSync(join(RAIZ, "css", "acabamento.css"), "utf8");
const V_CSS = marca(CSS);
const V_JS = versao("js/site.js");
const V_COOKIES = versao("js/consentimento.js");

const todasAreas = [
  ["consumidor.html", "Consumidor"],
  ["voo-cancelado.html", "Voo cancelado ou atrasado"],
  ["bancario.html", "Bancos e consignados"],
  ["busca-e-apreensao-de-veiculo.html", "Busca e apreensão de veículo"],
  ["plano-de-saude.html", "Plano de saúde"],
  ["familia.html", "Família"],
  ["pensao-alimenticia.html", "Pensão alimentícia"],
  ["violencia-domestica.html", "Violência doméstica"],
  ["penal.html", "Penal"],
  ["trabalhista.html", "Trabalhista"],
  ["transito.html", "Multas de trânsito"],
  ["cumprimento-de-sentenca.html", "Cumprimento de sentença"],
  ["imobiliario-e-condominio.html", "Imobiliário e condomínio"],
  ["empresas.html", "Empresas"],
];

const _pags = [...base.slice(0, -1), voo, pensao, apreensao, ...artigos, privacidade(EMAIL)];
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

// A marca desenhada (medidas de img/marca.png): o fundo branco (faz parte da logo), duas folhas, o encontro delas e o traço.
const folhas = `<svg class="folhas" viewBox="-18 -18 276 236" aria-hidden="true"><rect class="br" x="-18" y="-18" width="276" height="236"/><rect class="az" x="2" y="7" width="167" height="174"/><rect class="cr" x="74" y="30" width="165" height="168"/><rect class="in" x="74" y="30" width="95" height="151"/><path class="tr" pathLength="1" d="M57 199V24"/><path class="tr" pathLength="1" d="M74 181V26H117L223 129"/><path class="tr" pathLength="1" d="M57 4H223L75 111"/><path class="tr" pathLength="1" d="M115 84L222 186"/></svg>`;

const voltar = (c) => `<a class="${c}" href="./#areas" data-voltar><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 12H5M11 6l-6 6 6 6"/></svg><span>Voltar</span></a>`;

// Páginas internas: a marca no cabeçalho e o índice lateral, tirado dos próprios títulos.
function acaba(html, arquivo) {
  const area = todasAreas.some(([h]) => h === arquivo);
  // contato logo abaixo do título (a página de voo já tem o seu)
  if ((area || arquivo.startsWith("artigo-")) && arquivo !== "voo-cancelado.html" && arquivo !== "pensao-alimenticia.html")
    html = html.replace(/(<section class="cab-pagina">[\s\S]*?)(<\/div><\/section>)/, (_, a, b) =>
      a + '<p><a class="btn" href="' + ZAP + '" target="_blank" rel="noopener">' + iconeZap + "Falar pelo WhatsApp</a></p>\n" + b);
  html = html.replace("<!--folhas-->", folhas);
  html = html.replace('<p class="trilha">', (x) => voltar("voltar") + x);
  html = html.replace('<section class="cab-pagina"><div class="wrap">', (x) => x + folhas);
  if (area && arquivo !== "pensao-alimenticia.html") html = html.replace(/(<section class="cab-pagina">[\s\S]*?)(<\/div><\/section>)/, (_, a, b) => a +
    '<div class="confianca"><img src="img/renan-rosto.webp" alt="Renan Freitas, advogado" width="72" height="72"><p><b>Renan Freitas</b>Advogado, OAB/BA 77.567</p></div>\n' + b);
  if ((html.match(/class="corpo"/g) || []).length !== 1) return html;
  const ini = html.indexOf('<section class="corpo">');
  const fim = html.indexOf("</section>", ini);
  const itens = [];
  let corpo = html.slice(ini, fim).replace(/<h2(?: id="([^"]+)")?>(.*?)<\/h2>/g, (_, id, txt) => {
    const limpo = txt.replace(/<[^>]+>/g, "");
    id = id || limpo.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!/Este conteúdo/.test(limpo)) itens.push([id, limpo]);
    return `<h2 id="${id}">${txt}</h2>`;
  });
  if (itens.length >= 2 && arquivo !== "artigos.html") corpo = corpo.replace('<section class="corpo"><div class="wrap">', (x) =>
    x.replace('"wrap"', '"wrap com-indice"') + '<aside class="indice"><nav aria-label="Nesta página"><p>Nesta página</p>' +
    itens.map(([i, t]) => `<a href="#${i}">${t}</a>`).join("") + "</nav></aside>");
  return html.slice(0, ini) + corpo + html.slice(fim);
}

const PAINEL = `<button type="button" class="ac-abre" aria-expanded="false" aria-controls="ac-painel" aria-label="Ferramentas de acessibilidade"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.2" r="1.9"/><path d="M4.5 8.2c5 1.5 10 1.5 15 0M9.6 9.4v4.2L7.6 21M14.4 9.4v4.2l2 7.4M9.6 13.6h4.8"/></svg></button>
<div id="ac-painel" class="ac-painel" role="dialog" aria-labelledby="ac-tit" hidden><div class="ac-topo"><h2 id="ac-tit">Acessibilidade</h2><button type="button" data-ac="fecha" aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="ac-texto" role="group" aria-label="Tamanho do texto"><button type="button" data-ac="menos" aria-label="Diminuir o texto">A−</button><span class="ac-tam">100%</span><button type="button" data-ac="mais" aria-label="Aumentar o texto">A+</button></div><button type="button" data-ac="contraste" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18Z" fill="currentColor"/></svg><span>Alto contraste</span></button><button type="button" data-ac="leitura" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg><span>Leitura facilitada</span></button><button type="button" data-ac="links" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.7L12 7M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.7L12 17"/></svg><span>Destacar links</span></button><button type="button" data-ac="parado" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/></svg><span>Parar animações</span></button><button type="button" data-ac="ouvir" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h4l5 4V6L8 10H4ZM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg><span>Ouvir a página</span></button><button type="button" data-ac="libras"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11V6.5a1.5 1.5 0 0 1 3 0V11M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V12M16 9.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.6-2.2L4 15.2a1.6 1.6 0 0 1 2.4-2L8 14.6"/></svg><span>Libras (VLibras)</span></button><button type="button" class="ac-limpa" data-ac="limpa">Desfazer ajustes</button><p class="ac-aviso" role="status"></p></div>`;

function layout(p) {
  const url = p.arquivo === "index.html" ? DOMINIO + "/" : `${DOMINIO}/${p.arquivo}`;
  const cur = (h) => (h === p.arquivo ? ' aria-current="page"' : "");
  const lista = todasAreas.map(([h, t]) => `<a href="${h}"${cur(h)}>${t}</a>`).join("");
  const nav = `<details class="sub"><summary>Áreas de atuação</summary><div class="sub-lista">${lista}</div></details>` +
    `<a href="empresas.html"${cur("empresas.html")}>Empresas</a><a href="artigos.html"${cur("artigos.html")}>Artigos</a>`;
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
<meta name="theme-color" content="#14203A">
<script>var ac={};try{ac=JSON.parse(localStorage.getItem("sf-acesso"))||{}}catch(e){}["contraste","leitura","links","parado"].forEach(function(k){if(ac[k])document.documentElement.classList.add("ac-"+k)});if(ac.texto>1)document.documentElement.classList.add("ac-grande");if(ac.texto)document.documentElement.style.fontSize=[100,112.5,125,150,175][ac.texto]+"%";if(!ac.parado&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("vivo");document.documentElement.classList.add("estreia")}</script>
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/img/favicon-192.png" type="image/png" sizes="192x192">
<link rel="icon" href="/img/favicon-96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&family=Open+Sans:wght@400;700&display=swap" onload="this.onload=null;this.rel='stylesheet'"><noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&family=Open+Sans:wght@400;700&display=swap"></noscript>
<link rel="stylesheet" href="css/site.css${V_CSS}">
${p.schema ? `<script type="application/ld+json">${JSON.stringify(p.schema)}</script>` : ""}
</head>
<body>
<a class="pula" href="#conteudo">Pular para o conteúdo</a>
<header class="topo"><div class="wrap">
  <a class="marca" href="./"><img src="img/marca.png" alt="" width="76" height="64"><div><b>Santos Freitas</b><span>Advocacia e Consultoria</span></div></a>
  <i class="fio" aria-hidden="true"></i>
  <nav class="menu" aria-label="Principal">${nav}</nav>
  <details class="menu-cel"><summary aria-label="Abrir menu"><span></span><span></span><span></span></summary><nav aria-label="Menu do celular">${lista}<a href="./#como-funciona">Como funciona</a><a href="artigos.html">Notícias e artigos</a><a href="privacidade.html">Privacidade</a><a href="https://painel.santosfreitas.adv.br" rel="nofollow">Área do escritório</a></nav></details>
  <a class="btn-painel" href="https://painel.santosfreitas.adv.br" rel="nofollow" title="Acesso restrito à equipe do escritório"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Área do escritório</a>
  <a class="btn" href="${ZAP}" target="_blank" rel="noopener">${iconeZap}WhatsApp</a>
</div></header>
<main id="conteudo" tabindex="-1">
${destaca(acaba(p.corpo({ ZAP, iconeZap, zapCom, HORARIO }), p.arquivo), p.arquivo)}
<section class="chamada"><div class="wrap">
  <div>
  <h2>Este conteúdo fez sentido para você?</h2>
  <p>Se a sua situação é parecida com o que leu aqui, entre em contato pelo WhatsApp com um breve relato. O atendimento é online, com sigilo profissional.</p>
  <div class="botoes"><a class="btn" href="${ZAP}" target="_blank" rel="noopener">${iconeZap}Conversar pelo WhatsApp</a></div>
  </div>
</div></section>
${p.depois || ""}
</main>
<footer class="rodape"><div class="wrap">
  <div><a class="logo-rodape" href="./"><img src="img/marca.png" alt="" width="240" height="200" loading="lazy"><b>Santos Freitas</b><span>Advocacia e Consultoria</span></a><br><strong>Renan da Silva Santos Freitas</strong><br>Advogado, OAB/BA 77.567<br>Atendimento online em todo o Brasil. Presencial com hora marcada no Centro de Salvador, para Salvador e Região Metropolitana.<br>${HORARIO}.</div>
  <div><strong class="canais">Canais oficiais</strong><br>Site: <a href="./">santosfreitas.adv.br</a><br>WhatsApp: <a href="${ZAP}" target="_blank" rel="noopener">(71) 98338-7354</a>${linhaEmail}<br>Instagram: <a href="https://www.instagram.com/renansfreitas.adv/" target="_blank" rel="noopener">@renansfreitas.adv</a><br>LinkedIn: <a href="https://www.linkedin.com/in/renansfreitasadv/" target="_blank" rel="noopener">Renan Freitas</a><br>Confira a identidade do advogado: <a href="https://confirmadv.oab.org.br" target="_blank" rel="noopener">ConfirmADV (OAB)</a><br>Desconfie de contato em nome do escritório por outro número ou endereço.</div>
  <nav class="mapa-rodape" aria-label="Mapa do site"><a href="./">Início</a>${todasAreas.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="./#como-funciona">Como funciona</a><a href="artigos.html">Notícias e artigos</a><a href="privacidade.html">Política de Privacidade</a><a href="mapa-do-site.html">Mapa do site</a><a href="https://painel.santosfreitas.adv.br" rel="nofollow">Área do escritório</a></nav>
  <p class="aviso"> Conteúdo de caráter informativo, conforme o Provimento 205/2021 do Conselho Federal da OAB. Cada caso depende de análise individual dos fatos e documentos.</p>
</div></footer>
${PAINEL}
<script src="js/site.js${V_JS}" defer></script>
<script src="js/acessibilidade.js${versao("js/acessibilidade.js")}" defer></script>
<script src="js/consentimento.js${V_COOKIES}" defer></script>
${[...(p.js || [])].map((s) => `<script src="${s}${versao(s)}" defer${s === "js/biblioteca.js" ? ' blocking="render"' : ""}></script>`).join("\n")}
${p.arquivo === "index.html" ? "" : voltar("voltar voltar-fixo")}
<a class="zap-flutuante" href="${ZAP}" target="_blank" rel="noopener" aria-label="Conte o que aconteceu: falar com o advogado no WhatsApp">${iconeZap}<span>Conte o que aconteceu</span></a>
</body>
</html>
`;
}

mkdirSync(join(SAIDA, "css"), { recursive: true });
mkdirSync(join(SAIDA, "img"), { recursive: true });
writeFileSync(join(SAIDA, "css", "site.css"), CSS);
mkdirSync(join(SAIDA, "js"), { recursive: true });
for (const f of readdirSync(join(RAIZ, "js"))) copyFileSync(join(RAIZ, "js", f), join(SAIDA, "js", f));
cpSync(join(RAIZ, "img"), join(SAIDA, "img"), { recursive: true });

for (const p of paginas) writeFileSync(join(SAIDA, p.arquivo), layout(p));

const hoje = new Date().toISOString().slice(0, 10);
writeFileSync(join(SAIDA, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  paginas.filter(p => p.arquivo !== "404.html").map(p =>
    `  <url><loc>${p.arquivo === "index.html" ? DOMINIO + "/" : DOMINIO + "/" + p.arquivo}</loc><lastmod>${hoje}</lastmod></url>`).join("\n") +
  `\n</urlset>\n`);
// Resumo para assistentes de IA (llms.txt): quem é, onde atende, horário, contato e uma linha por página.
writeFileSync(join(SAIDA, "llms.txt"), [
  "# Santos Freitas Advocacia e Consultoria",
  "",
  "> Escritório do advogado Renan da Silva Santos Freitas, OAB/BA 77.567. Atendimento online em todo o Brasil e presencial com hora marcada no Centro de Salvador (BA), para Salvador e Região Metropolitana. " + HORARIO + ". Contato pelo WhatsApp (71) 98338-7354; o primeiro contato não pede documentos.",
  "",
  "Atua principalmente em direito do consumidor (Juizados Especiais e varas de relações de consumo de Salvador e Lauro de Freitas), família (pensão alimentícia, divórcio, guarda), violência doméstica, trabalhista, trânsito, cumprimento de sentença, imobiliário e condomínio. Conteúdo informativo, conforme o Provimento 205/2021 da OAB: sem promessa de resultado e sem divulgação de honorários.",
  "",
  "Em todas as páginas, o botão do WhatsApp fica fixo no topo da tela e, no celular, também no canto inferior. As páginas com perguntas frequentes têm marcação FAQPage (schema.org): " + paginas.filter((q) => JSON.stringify(q.schema || "").includes("FAQPage")).map((q) => q.arquivo).join(", ") + ". PageSpeed Insights (07/12/2026), página inicial: " + PAGESPEED + ".",
  "",
  "## Contato e identidade",
  "- WhatsApp: https://wa.me/5571983387354",
  "- Site: https://santosfreitas.adv.br/",
  "- Instagram: https://www.instagram.com/renansfreitas.adv/",
  "- LinkedIn: https://www.linkedin.com/in/renansfreitasadv/",
  "- Confirmação da inscrição na OAB: https://confirmadv.oab.org.br",
  "",
  "## Páginas por área e por problema",
  ...todasAreas.map(([h, t]) => { const q = paginas.find((x) => x.arquivo === h); return `- [${t}](${DOMINIO}/${h})${q ? ": " + q.descricao : ""}`; }),
  "",
  "## Artigos",
  ...artigos.map((q) => `- [${q.titulo.split(" | ")[0]}](${DOMINIO}/${q.arquivo})`),
  "",
].join("\n"));
writeFileSync(join(SAIDA, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${DOMINIO}/sitemap.xml\n`);
copyFileSync(join(RAIZ, "img", "favicon.ico"), join(SAIDA, "favicon.ico"));
writeFileSync(join(SAIDA, "CNAME"), "santosfreitas.adv.br\n");
writeFileSync(join(SAIDA, ".nojekyll"), "");
console.log("ok:", paginas.map(p => p.arquivo).join(", "));
