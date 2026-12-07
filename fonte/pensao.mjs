// Página de um problema só: pensão alimentícia (sugestão do Muse, 07/12/2026).
// Cada situação abre o WhatsApp com a mensagem própria; os canais oficiais vão na mensagem (zapCom, em build.mjs).
const faqPensao = [
  ["Pensão atrasada pode ser cobrada? E se forem muitos meses?",
   "Pode. As três parcelas vencidas antes do pedido e as que vencerem durante o processo admitem o rito da prisão civil (art. 528, § 7º, do CPC e Súmula 309 do STJ). As mais antigas são cobradas pela penhora de bens e valores. Cada parcela prescreve em dois anos (art. 206, § 2º, do Código Civil), mas esse prazo não corre entre pais e filhos enquanto durar o poder familiar (art. 197, II)."],
  ["Nunca houve acordo nem processo. Ainda posso pedir pensão?",
   "Pode. Na ação de alimentos, o juiz pode fixar alimentos provisórios logo no início (art. 4º da Lei 5.478/68), e o valor definido vale desde a citação de quem vai pagar (art. 13, § 2º). Os meses anteriores ao pedido, em regra, não são cobrados; por isso não vale adiar."],
  ["Como o juiz calcula o valor da pensão?",
   "A lei não traz percentual fixo. O juiz considera as necessidades de quem recebe e os recursos de quem paga (art. 1.694, § 1º, do Código Civil). Os 30% do salário, muito citados, são só uma referência usada na prática."],
  ["Dá para aumentar ou diminuir o valor que já foi definido?",
   "Sim, pela ação revisional, quando muda a situação financeira de quem paga ou de quem recebe (art. 1.699 do Código Civil). Enquanto a revisão não é decidida, continua valendo o valor antigo."],
  ["Quem paga perdeu o emprego. A pensão acaba?",
   "Não. A obrigação continua. A perda do emprego pode justificar um pedido de revisão do valor, mas só o juiz pode reduzi-lo. Quem para de pagar por conta própria acumula dívida."],
  ["Preciso ir presencialmente a algum lugar?",
   "O atendimento do escritório é online, e muitas audiências de família são feitas por videoconferência. Quando a Vara exigir presença, você é avisado com antecedência. Se preferir, há atendimento presencial com hora marcada no Centro de Salvador."],
];

const situacoes = [
  ["Pensão atrasada",
   "A pensão foi fixada pelo juiz ou em acordo homologado, mas os pagamentos atrasaram ou pararam. Os valores em atraso podem ser cobrados na Justiça, e as três últimas parcelas seguem um caminho mais rápido.",
   "Falar sobre pensão atrasada", "quero falar sobre pensão alimentícia atrasada."],
  ["Nunca foi definida",
   "Nunca houve processo nem acordo formal, e as despesas ficam só com um dos lados. É possível pedir a fixação da pensão, com o valor calculado a partir das necessidades da criança e das possibilidades de quem paga.",
   "Falar sobre definir a pensão", "quero falar sobre definir a pensão alimentícia."],
  ["O valor não cobre mais as despesas",
   "Escola, plano de saúde e custo de vida subiram, ou a renda de quem paga mudou. Quando a situação muda de verdade, o valor da pensão pode ser revisto, para mais ou para menos.",
   "Falar sobre revisão do valor", "quero falar sobre revisão do valor da pensão."],
  ["É só um acordo de boca",
   "Vocês combinaram um valor conversando, sem nada no papel. Se o pagamento parar, esse combinado não pode ser executado como está. Formalizar o acordo, com homologação pelo juiz, protege a criança e dá segurança aos dois lados.",
   "Falar sobre formalizar o acordo", "quero falar sobre formalizar um acordo de pensão."],
];

const documentos = [
  ["Certidão de nascimento do filho ou da filha", "Ou RG e CPF da criança, se já tiver."],
  ["Seus documentos", "RG, CPF e comprovante de endereço de quem vai pedir a pensão."],
  ["Comprovantes das despesas", "Escola, plano de saúde, remédios, alimentação e transporte: boletos, notas ou recibos recentes."],
  ["Decisão ou acordo anterior, se existir", "Sentença, acordo homologado ou o número do processo antigo."],
  ["Comprovantes de pagamento ou de atraso", "Extratos, recibos ou prints que mostrem o que foi pago e o que ficou faltando."],
  ["O que você souber da renda de quem paga", "Onde trabalha, se tem carteira assinada ou é autônomo. Qualquer informação ajuda a estimar as possibilidades."],
];

export const pensao = {
  arquivo: "pensao-alimenticia.html",
  js: ["js/copiar.js"],
  titulo: "Advogado de pensão alimentícia online: cobrança, revisão e fixação | Santos Freitas",
  descricao: "Pensão atrasada, nunca definida, valor que não cobre as despesas ou acordo de boca: entenda o caminho e fale pelo WhatsApp. Atendimento online em todo o Brasil.",
  schema: {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqPensao.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
  corpo: ({ ZAP, iconeZap, zapCom, HORARIO }) => `
<section class="cab-pagina"><div class="wrap">
  <p class="trilha"><a href="./">Início</a> / <a href="familia.html">Família</a> / Pensão alimentícia</p>
  <h1>Pensão alimentícia atrasada, baixa ou nunca definida?</h1>
  <p>Você não precisa entender de processo para começar. Conte pelo WhatsApp o que está acontecendo e entenda, em linguagem simples, se cabe cobrança, fixação, revisão ou acordo na pensão do seu filho ou da sua filha.</p>
  <p class="botoes"><a class="btn" href="${zapCom("quero tirar uma dúvida sobre pensão alimentícia.")}" target="_blank" rel="noopener">${iconeZap}Enviar minha dúvida no WhatsApp</a> <a class="btn btn-claro" href="#documentos">O que ter em mãos</a></p>
  <p class="nota-contato">Atendimento online, de qualquer cidade do Brasil. Sem formulário: a primeira mensagem é só para contar o caso. ${HORARIO}.</p>
</div></section>
<section class="corpo"><div class="wrap"><div class="texto">
  <h2 id="situacao">Qual é a sua situação?</h2>
  <p>Toque na situação mais parecida com a sua: o WhatsApp abre com a mensagem pronta. Se nenhuma servir, use o botão do topo e conte com as suas palavras.</p>
  <ul class="situacoes">
    ${situacoes.map(([t, p, botao, frase]) => `<li><h3>${t}</h3><p>${p}</p><a href="${zapCom(frase)}" target="_blank" rel="noopener">${botao} <span aria-hidden="true">→</span></a></li>`).join("\n    ")}
  </ul>

  <h2 id="como-funciona">Como funciona o atendimento</h2>
  <ol class="passos">
    <li><h3>Você conta no WhatsApp</h3><p>Envie a sua dúvida com as suas palavras. Não precisa de termo técnico nem de documento para começar.</p></li>
    <li><h3>Análise do seu caso</h3><p>Você entende quais caminhos existem (cobrança, fixação, revisão ou acordo) e o que cada um exige, antes de decidir.</p></li>
    <li><h3>Contrato digital e acompanhamento</h3><p>Se fizer sentido seguir, contrato e procuração são assinados digitalmente, e você recebe notícias de cada etapa.</p></li>
  </ol>

  <div class="checklist" id="documentos">
    <h2>O que ter em mãos</h2>
    <p>Se tiver, ajuda na análise. Se não tiver tudo, chame mesmo assim: a lista serve para organizar, não para travar. Nada precisa ser enviado na primeira mensagem; os documentos são pedidos depois, só pelos canais oficiais do escritório.</p>
    <ul id="lista-pensao">
      ${documentos.map(([t, d]) => `<li><b>${t}.</b> ${d}</li>`).join("\n      ")}
    </ul>
    <p><button type="button" class="btn btn-claro" data-copiar="lista-pensao" data-titulo="Documentos para a conversa sobre pensão alimentícia">Copiar a lista</button> <span class="copiado" role="status"></span></p>
  </div>

  <h2 id="perguntas">Perguntas frequentes</h2>
  <p>Respostas gerais para você chegar à conversa já sabendo o básico. O seu caso concreto é avaliado na conversa.</p>
  ${faqPensao.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n  ")}

  <h2 id="quem-atende">Quem vai atender você</h2>
  <div class="quem-atende">
    <img src="img/renan-rosto.webp" alt="Renan Freitas, advogado" width="120" height="120" loading="lazy">
    <div>
      <p><b>Renan da Silva Santos Freitas</b> é advogado em Salvador (BA), inscrito na OAB/BA sob o nº 77.567. No Direito de Família, atende pensão alimentícia, divórcio, guarda e convivência, sempre explicando o caminho antes de qualquer decisão.</p>
      <dl>
        <dt>Atendimento</dt><dd>${HORARIO}</dd>
        <dt>Onde</dt><dd>Online em todo o Brasil. Presencial com hora marcada no Centro de Salvador, para Salvador e Região Metropolitana.</dd>
        <dt>WhatsApp</dt><dd><a href="${ZAP}" target="_blank" rel="noopener">(71) 98338-7354</a></dd>
        <dt>Site</dt><dd><a href="./">santosfreitas.adv.br</a></dd>
        <dt>Instagram</dt><dd><a href="https://www.instagram.com/renansfreitas.adv/" target="_blank" rel="noopener">@renansfreitas.adv</a></dd>
        <dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/renansfreitasadv/" target="_blank" rel="noopener">Renan Freitas</a></dd>
        <dt>Identidade</dt><dd><a href="https://confirmadv.oab.org.br" target="_blank" rel="noopener">Confira no ConfirmADV (OAB)</a></dd>
      </dl>
    </div>
  </div>
  <p class="lei">Referências: Código Civil, arts. 197, II, 206, § 2º, 1.694 e 1.699; Código de Processo Civil, art. 528; Lei 5.478/68, arts. 4º e 13; Súmula 309 do STJ.</p>
</div></div></section>`,
};
