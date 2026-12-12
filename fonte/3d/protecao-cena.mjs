// Seção "Isso tem nome" da página de violência doméstica (11/12/2026).
// Conceito próprio (não é a linha do tempo do voo): uma conversa de celular que chega com a rolagem;
// cada mensagem dele recebe um grifo com o nome que a lei dá àquilo, e as respostas dela encurtam até o silêncio.
// Animação em js/conversa-cena.js (sem biblioteca). Sem JavaScript, o texto dos passos basta sozinho.
// Base: Lei 11.340/2006, art. 7º, II, IV e V, e art. 19, § 5º; Código Penal, arts. 147 e 147-B.

// [quem, texto, hora, passo, nome jurídico (só nas dele)]
const fio = [
  ["dela", "Saí do trabalho. Vou passar na minha mãe rapidinho", "18:02", 0],
  ["dele", "Na sua mãe de novo? Manda uma foto de onde você tá. Agora.", "18:03", 0, "Vigilância · art. 7º, II"],
  ["dela", "Tô aqui, juro. Daqui a pouco eu chego", "18:04", 1],
  ["dele", "Então me passa a senha do seu celular. Quem não deve não teme.", "18:04", 1, "Violação da intimidade · art. 7º, II"],
  ["dela", "Por quê?", "18:09", 2],
  ["dele", "O cartão fica comigo a partir de hoje. Você não sabe cuidar de dinheiro.", "18:10", 2, "Violência patrimonial · art. 7º, IV"],
  ["dela", "ok", "18:31", 3],
  ["dele", "Ninguém vai acreditar em você. Você é louca.", "18:32", 3, "Violência moral e psicológica · art. 7º, II e V"],
  ["dele", "Se você me deixar, você vai ver.", "19:47", 4, "Ameaça · Código Penal, art. 147"],
];

const passos = [
  ["Vigiar não é cuidar",
   "Exigir foto, localização e satisfação de cada passo é vigilância constante. A lei chama isso de violência psicológica, ao lado de limitar o direito de ir e vir e afastar a mulher da família.",
   "Lei 11.340/2006, art. 7º, II"],
  ["A senha é sua",
   "Ninguém tem direito de ler o seu celular. Exigir a senha, vasculhar conversas e controlar com quem você fala é violação da intimidade, outra forma de violência psicológica.",
   "Lei 11.340/2006, art. 7º, II"],
  ["O dinheiro também é seu",
   "Tomar o cartão, reter o salário, esconder documentos ou quebrar objetos é violência patrimonial. Não precisa haver agressão física para a lei proteger.",
   "Lei 11.340/2006, art. 7º, IV"],
  ["A humilhação tem nome",
   "Chamar de louca, desacreditar, ridicularizar. Repare nas respostas dela: ficam mais curtas a cada mensagem. Causar dano emocional à mulher dessa forma é crime desde 2021.",
   "Lei 11.340/2006, art. 7º, II e V; Código Penal, art. 147-B"],
  ["Ameaça é crime",
   "Uma frase basta. A ameaça autoriza o pedido de medida protetiva, que pode afastar o agressor e proibir a aproximação e o contato.",
   "Código Penal, art. 147; Lei 11.340/2006, arts. 22 e 23"],
  ["Cada mensagem é prova",
   "Não apague e não responda à provocação. Exporte a conversa com data e número, tire prints em que apareça o contato e guarde as cópias num lugar que só você acessa. A medida protetiva pode ser pedida mesmo sem boletim de ocorrência.",
   "Lei 11.340/2006, art. 19, § 5º"],
];

const bolha = ([quem, txt, hora, passo, nome]) =>
  `<div class="cv-msg cv-${quem}" data-passo="${passo}"><p><span class="cv-txt">${txt}</span><time>${hora}</time></p>${nome ? `<em class="cv-nome">${nome}</em>` : ""}</div>`;

export const cenaProtecao = `
<section class="conversa-cena" aria-labelledby="conversa-titulo"><div class="wrap">
  <div class="cena-texto">
    <h2 id="conversa-titulo">Isso tem nome</h2>
    <p class="intro">Muitas vezes a violência chega pelo celular, uma mensagem de cada vez, e parece só ciúme. Role a página e veja o nome que a lei dá a cada uma.</p>
  </div>
  <div class="cv-aparelho" aria-hidden="true"><div class="cv-tela">
    <div class="cv-topo"><span class="cv-avatar">E</span><span class="cv-quem"><b>Ele</b><small>online</small></span></div>
    <div class="cv-fio">
      ${fio.map(bolha).join("\n      ")}
      <div class="cv-msg cv-dela cv-digitando" data-passo="4"><p><i></i><i></i><i></i></p></div>
    </div>
    <div class="cv-aviso"><b>Não apague.</b><span>Exporte a conversa e guarde as cópias.</span></div>
  </div></div>
  <ol class="cv-passos">
    ${passos.map(([t, p, l], i) => {
      const msgs = fio.filter((m) => m[3] === i && m[0] === "dele").map((m) => `<blockquote>${m[1]}</blockquote>`).join("");
      return `<li class="cv-passo"><h3>${t}</h3>${msgs}<p>${p}</p><p class="cv-lei">${l}</p></li>`;
    }).join("\n    ")}
  </ol>
  <p class="lei-cena">Lei 11.340/2006 (Lei Maria da Penha), arts. 7º, 19, 22 e 23; Código Penal, arts. 147 e 147-B. Em perigo agora, ligue 190; a Central de Atendimento à Mulher atende pelo 180. Cada caso depende dos fatos e das provas.</p>
</div></section>`;
