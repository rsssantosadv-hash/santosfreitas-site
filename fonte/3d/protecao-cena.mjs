// Seção "Do primeiro sinal à proteção" da página de violência doméstica (10/12/2026).
// Mesmo mecanismo da cena do aeroporto (js/voo-cena.js), com cartões de texto no lugar das fotos.
// Base: artigo-violencia-contra-a-mulher.html e Lei 11.340/2006.
const nota = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l3 3v15H6z"/><path d="M9 10h6M9 14h6M9 18h4"/></svg>`;

const paradas = [
  ["Os sinais vêm antes do tapa",
   "Ciúme que se disfarça de cuidado, controle do celular e do dinheiro, humilhação, afastamento da família e das amigas. Quase nunca começa com agressão física.",
   "anote datas e guarde mensagens, áudios e prints num lugar que só você acessa",
   "Os sinais"],
  ["O ciclo se repete",
   "Tensão, agressão e reconciliação: ele pede perdão, promete mudar, e tudo recomeça. Não é falta de coragem ficar. Medo, filhos, dinheiro e esperança pesam.",
   "registre cada episódio, inclusive os que parecem pequenos",
   "O ciclo"],
  ["Peça ajuda",
   "Em perigo agora, ligue 190. A Central de Atendimento à Mulher atende pelo 180, gratuitamente, a qualquer hora. A delegacia recebe a ocorrência e o pedido de medida protetiva.",
   "se não puder falar, o X vermelho na palma da mão é um pedido silencioso de socorro",
   "Agora"],
  ["A medida protetiva em 48 horas",
   "A polícia tem 48 horas para enviar o pedido ao juiz, e o juiz tem 48 horas para decidir. A medida pode afastar o agressor de casa e proibir aproximação e contato. Não depende de boletim de ocorrência e vale enquanto houver risco.",
   "guarde a decisão e registre todo descumprimento: descumprir a medida é crime",
   "48 h + 48 h"],
  ["Os direitos depois da denúncia",
   "Manutenção do emprego por até seis meses se precisar se afastar, auxílio-aluguel, vaga na escola para os filhos perto da nova casa, alimentos provisórios, proteção dos bens e atendimento no SUS.",
   "reúna contracheques, contrato de aluguel e documentos dos filhos",
   "Depois"],
];

// o que aparece no palco, no lugar da foto: um número grande e uma linha
const cartoes = [
  ["5", "sinais que aparecem antes da agressão"],
  ["3", "fases: tensão, agressão, reconciliação"],
  ["180", "Central de Atendimento à Mulher, 24 horas"],
  ["48 h", "para o pedido chegar ao juiz, e mais 48 h para a decisão"],
  ["6 meses", "de proteção do emprego e de auxílio-aluguel"],
];

export const cenaProtecao = `
<section class="voo-cena protecao-cena" data-horas="sinais|ciclo|ajuda|48 h|depois"><div class="wrap">
  <div class="cena-texto">
    <h2>Do primeiro sinal à proteção</h2>
    <p class="intro">A violência costuma seguir um caminho, e a lei oferece uma resposta para cada etapa. Role a página e acompanhe.</p>
  </div>
  <div class="palco">
      <svg viewBox="0 0 360 76" aria-hidden="true">
        <path id="rota" class="rota" d="M16 38C96 6 150 60 214 34S318 6 346 40"/>
        <g id="portas"></g>
        <g id="aviao"><circle r="6"/></g>
      </svg>
      <div class="fotos">${cartoes.map(([n, t], i) => `<div class="q cartao" data-i="${i}"><b>${n}</b><span>${t}</span></div>`).join("")}</div>
  </div>
  <ol class="paradas">
    ${paradas.map(([t, p, r, h]) => `<li class="parada"><h3>${t}</h3><p>${p}</p><p class="registro">${nota}<span>${r}.</span></p><span class="marca-hora">${h}</span></li>`).join("\n    ")}
  </ol>
  <p class="lei-cena">Lei 11.340/2006 (Lei Maria da Penha), arts. 7º, 9º, 12-C, 18, 19, 22, 23 e 24-A; Lei 14.188/2021 (Sinal Vermelho). Cada caso depende dos fatos e dos documentos.</p>
</div></section>`;
