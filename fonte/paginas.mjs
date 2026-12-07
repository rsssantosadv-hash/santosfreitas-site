import { bancario, saude, violencia, imobiliario, trabalhista, penal, execucao, empresas } from "./novas.mjs";
// Conteúdo das páginas. Texto informativo (Provimento 205/2021 da OAB):
// sem promessa de resultado, sem preço, sem comparação com colegas.

const escritorio = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Renan Freitas, advogado (Santos Freitas Advocacia e Consultoria)",
  url: "https://santosfreitas.adv.br/",
  logo: "https://santosfreitas.adv.br/img/logo-santos-freitas.png",
  telephone: "+55-71-98338-7354",
  areaServed: [{ "@type": "Country", name: "Brasil" }, { "@type": "City", name: "Salvador" }, { "@type": "AdministrativeArea", name: "Região Metropolitana de Salvador" }],
  address: { "@type": "PostalAddress", streetAddress: "Centro", addressLocality: "Salvador", addressRegion: "BA", addressCountry: "BR" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "09:00", closes: "17:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "09:00", closes: "16:00" },
  ],
  knowsAbout: ["Direito do consumidor", "Pensão alimentícia", "Divórcio", "Guarda de filhos", "Violência doméstica", "Direito do trabalho", "Multas de trânsito", "Cumprimento de sentença", "Direito imobiliário", "Direito penal"],
  founder: { "@type": "Person", name: "Renan da Silva Santos Freitas", jobTitle: "Advogado, OAB/BA 77.567" },
  sameAs: ["https://www.instagram.com/renansfreitas.adv/", "https://www.linkedin.com/in/renansfreitasadv/"],
};

const cab = (trilha, h1, lead) => `
<section class="cab-pagina"><div class="wrap">
  <p class="trilha"><a href="./">Início</a> / ${trilha}</p>
  <h1>${h1}</h1>
  <p>${lead}</p>
</div></section>`;

const faq = (itens) => itens.map(([q, a]) =>
  `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n");

const faqSchema = (itens) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: itens.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

// ---------- Consumidor ----------
const faqConsumidor = [
  ["Voo atrasado tem direito a indenização?",
   "O atraso, por si só, não garante indenização por dano moral: o STJ exige a prova de um prejuízo concreto, como perda de compromisso, de conexão ou longa espera sem assistência. Guarde o cartão de embarque, os comprovantes de gastos e as mensagens da companhia."],
  ["Nome negativado indevidamente: o que fazer?",
   "Tire o extrato do Serasa ou do SPC, reúna a prova de que a dívida não existe ou já foi paga e procure um advogado. Na ação, é possível pedir a retirada imediata do nome e indenização."],
  ["Preciso morar em Salvador para ser atendido?",
   "Não. Os processos são eletrônicos, e a lei admite a audiência de conciliação por videoconferência nos Juizados (Lei 9.099/95, art. 22, § 2º). O atendimento, a análise dos documentos e a assinatura do contrato são feitos à distância."],
  ["Quanto tempo tenho para entrar com a ação?",
   "Depende do tipo de problema. Para defeito na prestação do serviço, o Código de Defesa do Consumidor fixa cinco anos a partir do conhecimento do dano e de quem o causou (art. 27). Outros casos têm prazos diferentes, por isso vale conferir logo."],
  ["Quais documentos devo juntar?",
   "Contrato, faturas, comprovantes de pagamento, prints de conversas e e-mails, números de protocolo do atendimento e a reclamação no Procon ou no consumidor.gov.br, se houver."],
  ["Quem paga as custas no Juizado Especial?",
   "Em primeira instância, o Juizado não cobra custas nem honorários de sucumbência (Lei 9.099/95, art. 54 e art. 55). Só há custas em caso de recurso."],
];

const consumidor = {
  arquivo: "consumidor.html",
  titulo: "Advogado de direito do consumidor online | Santos Freitas",
  descricao: "Voo cancelado, cobrança indevida, nome negativado, banco e telefonia. Atendimento online em todo o Brasil com o advogado Renan Freitas, OAB/BA 77.567.",
  schema: faqSchema(faqConsumidor),
  corpo: () => `${cab("Consumidor", "Direito do consumidor",
  "Quando a empresa falha e o atendimento não resolve, a lei dá ao consumidor caminhos concretos. Atuação nos Juizados Especiais e nas varas de relações de consumo, com atendimento online em todo o país.")}
<section class="corpo"><div class="wrap"><div class="texto">
  <h2>Problemas mais comuns</h2>

  <h3>Voo cancelado, atrasado ou bagagem extraviada</h3>
  <p><strong>Está no aeroporto agora?</strong> Veja o <a href="voo-cancelado.html">passo a passo do que fazer com voo cancelado ou atrasado</a>.</p>
  <p>A companhia aérea responde pelos prejuízos do passageiro. Além disso, a Resolução 400/2016 da ANAC obriga a assistência material durante a espera: meios de comunicação a partir de uma hora de atraso, alimentação a partir de duas horas e hospedagem a partir de quatro horas, quando houver pernoite.</p>

  <h3>Cobrança indevida e serviço não contratado</h3>
  <p>Quem paga uma cobrança indevida tem direito a receber em dobro o que pagou a mais, com correção e juros, salvo engano justificável da empresa (art. 42, parágrafo único, do CDC). Vale para tarifas bancárias, seguros embutidos, pacotes de telefonia e assinaturas que o consumidor não pediu.</p>

  <h3>Nome negativado sem dívida</h3>
  <p>A inscrição indevida em SPC ou Serasa permite pedir a retirada imediata do nome e indenização. O Superior Tribunal de Justiça entende que, nesses casos, o dano moral dispensa prova do abalo.</p>

  <h3>Bancos, consignados e cartão de crédito</h3>
  <p>Empréstimos que o cliente não reconhece, descontos no benefício do INSS, cartão de crédito consignado vendido como empréstimo comum e juros fora do contratado. O primeiro passo é levantar o extrato de empréstimos e o contrato.</p>

  <h3>Produto com defeito e compras pela internet</h3>
  <p>O fornecedor tem trinta dias para consertar o produto; se não resolver, o consumidor escolhe entre a troca, a devolução do dinheiro ou o abatimento do preço (art. 18 do CDC). Nas compras feitas fora da loja, há sete dias para desistir sem justificativa (art. 49).</p>

  <h2>Como o caso é conduzido</h2>
  <p>O fornecedor responde pelos danos causados por falha no serviço, independentemente de culpa (art. 14 do CDC). Quando a versão do consumidor é verossímil, o juiz pode inverter o ônus da prova (art. 6º, VIII). Por isso os documentos são organizados desde o início e a petição pede tudo o que a lei permite.</p>
  <p class="lei">Referências: Lei 8.078/90 (Código de Defesa do Consumidor); Lei 9.099/95 (Juizados Especiais); Resolução ANAC 400/2016.</p>

  <h2>Perguntas frequentes</h2>
  ${faq(faqConsumidor)}
</div></div></section>`,
};

// ---------- Família ----------
const faqFamilia = [
  ["Na guarda compartilhada, o pai ou a mãe precisa pagar pensão?",
   "Pode precisar, sim. A guarda compartilhada trata das decisões sobre a vida do filho; a pensão depende das necessidades da criança e da renda de cada um. É comum que quem tem maior renda ou passa menos tempo com o filho contribua com a pensão."],
  ["Dá para fazer divórcio sem ir ao fórum?",
   "Sim, quando o casal está de acordo. O divórcio consensual pode ser feito em cartório, por escritura pública, com a presença de advogado. Havendo filhos menores, as questões de guarda e pensão precisam estar resolvidas na Justiça antes."],
  ["A guarda compartilhada é obrigatória?",
   "É a regra quando os dois genitores estão aptos e querem exercer a guarda (art. 1.584, § 2º, do Código Civil). Ela não significa que a criança divida o tempo meio a meio, e sim que as decisões sobre a vida do filho são tomadas em conjunto."],
  ["Como é calculada a pensão alimentícia?",
   "Não existe percentual fixo na lei. O juiz considera as necessidades de quem recebe e as possibilidades de quem paga (art. 1.694, § 1º, do Código Civil). Por isso é importante reunir comprovantes de gastos e informações sobre a renda da outra parte."],
];

const familia = {
  arquivo: "familia.html",
  titulo: "Advogado de família online: divórcio, guarda e pensão | Santos Freitas",
  descricao: "Divórcio, guarda, pensão alimentícia e medidas protetivas da Lei Maria da Penha. Atendimento online e sigiloso em todo o Brasil.",
  schema: faqSchema(faqFamilia),
  corpo: () => `${cab("Família", "Família",
  "Questões de família pedem firmeza técnica e cuidado com as pessoas envolvidas. Atendimento reservado, com sigilo, à distância ou presencial em Salvador.")}
<section class="corpo"><div class="wrap"><div class="texto">
  <h2>Em que posso ajudar</h2>
  <h3>Divórcio e dissolução de união estável</h3>
  <p>Consensual, em cartório ou na Justiça, ou litigioso, quando não há acordo. Inclui a partilha de bens, o uso do nome e a pensão entre os ex-cônjuges, quando cabível.</p>
  <h3>Guarda e convivência</h3>
  <p>Definição da guarda, do lar de referência da criança e do calendário de convivência, inclusive em casos de mudança de cidade e de alienação parental.</p>
  <h3>Pensão alimentícia</h3>
  <p>Pedido, revisão para mais ou para menos, exoneração e cobrança de pensão atrasada, com as medidas de execução previstas em lei. <a href="pensao-alimenticia.html">Veja a página só sobre pensão alimentícia</a>.</p>
  <h3>Violência doméstica e medidas protetivas</h3>
  <p>A Lei Maria da Penha (Lei 11.340/06) permite pedir medidas protetivas de urgência, como o afastamento do agressor do lar e a proibição de contato. O pedido pode ser feito com rapidez, e o acompanhamento jurídico ajuda a reunir as provas e a conduzir as questões de família que costumam vir junto.</p>

  <h2>Perguntas frequentes</h2>
  ${faq(faqFamilia)}
  <p class="lei">Os processos de família correm em segredo de justiça. Nenhuma informação do seu caso é divulgada.</p>
</div></div></section>`,
};

// ---------- Trânsito ----------
const faqTransito = [
  ["Recebi a notificação. O que faço primeiro?",
   "Confira os dados do veículo, o local, a data e o enquadramento da infração, e anote o prazo impresso na notificação. Erros formais e prazos de expedição vencidos são fundamentos comuns de defesa."],
  ["Recorrer suspende a multa?",
   "Em regra, não: o recurso não tem efeito suspensivo (art. 285, § 1º, do CTB). Se a multa for paga e o recurso for acolhido depois, o valor é devolvido (art. 286, § 2º). Cada fase tem seu prazo, que não deve ser perdido."],
];

const transito = {
  arquivo: "transito.html",
  titulo: "Recurso de multa de trânsito e suspensão da CNH | Santos Freitas",
  descricao: "Defesa prévia, recurso à JARI e ao CETRAN, suspensão e cassação da CNH. Atendimento online em todo o Brasil.",
  schema: faqSchema(faqTransito),
  corpo: () => `${cab("Multas de trânsito", "Multas de trânsito e CNH",
  "Defesa técnica em cada fase do processo administrativo, do recebimento da notificação até o último recurso.")}
<section class="corpo"><div class="wrap"><div class="texto">
  <h2>As fases do recurso</h2>
  <ul>
    <li><strong>Defesa prévia</strong>, logo após a notificação da autuação, para apontar falhas do auto de infração.</li>
    <li><strong>Recurso à JARI</strong>, depois da notificação da penalidade.</li>
    <li><strong>Recurso ao CETRAN</strong> (ou ao órgão equivalente), se a JARI mantiver a multa.</li>
  </ul>
  <h2>Suspensão e cassação da CNH</h2>
  <p>A suspensão do direito de dirigir tem processo próprio, com direito a defesa e a recurso. Vale a pena agir desde a primeira notificação, porque os argumentos que não forem apresentados no momento certo podem não ser aceitos depois.</p>
  <p class="lei">Referência: Lei 9.503/97 (Código de Trânsito Brasileiro).</p>
  <h2>Perguntas frequentes</h2>
  ${faq(faqTransito)}
</div></div></section>`,
};

// ---------- Início ----------
// Perguntas gerais da página inicial (07/12/2026).
const faqInicio = [
  ["O atendimento online vale para qualquer estado?",
   "Sim. A conversa, o contrato e a procuração são feitos à distância, e o processo eletrônico permite acompanhar casos em todo o Brasil. Quando algum ato precisa ser presencial em outra cidade, isso é combinado com você antes."],
  ["Preciso ir ao escritório?",
   "Não. O atendimento pode ser todo pelo WhatsApp e por videochamada. Para quem prefere, há atendimento presencial com hora marcada no Centro de Salvador. Horário: segunda a quinta, das 9h às 17h; sexta, das 9h às 16h."],
  ["Preciso ter todos os documentos para começar?",
   "Não. A primeira mensagem é só para contar o que aconteceu. Os documentos necessários são pedidos depois, conforme o caso, e somente pelos canais oficiais."],
  ["Como sei que estou falando com o advogado de verdade?",
   "Confira a inscrição no ConfirmADV, o sistema da OAB, e use só os canais oficiais: WhatsApp (71) 98338-7354, site santosfreitas.adv.br e Instagram @renansfreitas.adv. Desconfie de contato em nome do escritório por outro número."],
];

const inicio = {
  arquivo: "index.html",
  js: ["js/biblioteca.js"],
  titulo: "Santos Freitas Advocacia | Advogado do consumidor e de família, online em todo o Brasil",
  descricao: "Advocacia em direito do consumidor, bancário, plano de saúde, família, penal, trabalhista, trânsito e imobiliário. Atendimento online em todo o Brasil e presencial em Salvador. Renan Freitas, OAB/BA 77.567.",
  schema: [escritorio, faqSchema(faqInicio)],
  corpo: ({ ZAP, iconeZap }) => `
<section class="abertura"><div class="wrap">
  <div>
    <div class="linha" aria-hidden="true"></div>
    <h1>Seus direitos de consumidor e de família, defendidos de onde você estiver.</h1>
    <p class="lead">Advocacia para pessoas e empresas, com atendimento online em todo o Brasil e presencial, com hora marcada, em Salvador e Região Metropolitana.</p>
    <div class="acoes">
      <a class="btn" href="${ZAP}" target="_blank" rel="noopener">${iconeZap}Falar pelo WhatsApp</a>
    </div>
  </div>
  <figure class="retrato">
    <div class="marco"><!--folhas-->
    <picture><source srcset="img/renan-sobre.webp" type="image/webp"><img src="img/renan-sobre.jpg" alt="Renan Freitas, advogado" width="720" height="900" fetchpriority="high"></picture></div>
    <figcaption><b>Renan da Silva Santos Freitas</b>Advogado, OAB/BA 77.567</figcaption>
  </figure>
</div></section>

<section id="areas" class="secao"><div class="wrap">
  <h2>Áreas de atuação</h2>
  <p class="intro">Atuação consultiva e contenciosa, com atendimento online em todo o país.</p>
  <div class="folha-areas">
  <div class="folha a"><h3>Consumo e serviços</h3><ul>
    <li><a href="consumidor.html"><b>Consumidor</b><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span>Cobrança indevida, nome negativado, telefonia, internet e produto com defeito.</span></a></li>
    <li><a href="voo-cancelado.html"><b>Voo cancelado ou atrasado</b><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span>O que fazer ainda no aeroporto, da declaração da companhia às provas.</span></a></li>
    <li><a href="bancario.html"><b>Bancos e consignados</b><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span>Empréstimo não reconhecido, descontos no INSS, cartão consignado, golpes e Pix.</span></a></li>
    <li><a href="plano-de-saude.html"><b>Plano de saúde</b><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span>Negativa de cirurgia, exame ou tratamento, carência em urgência e reajustes.</span></a></li>
  </ul></div>
  <div class="folha b"><h3>Família e trabalho</h3><ul>
    <li><a href="familia.html"><b>Família</b><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span>Divórcio, guarda, convivência e pensão alimentícia.</span></a></li>
    <li><a href="violencia-domestica.html"><b>Violência doméstica</b><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span>Medidas protetivas da Lei Maria da Penha e acompanhamento sigiloso.</span></a></li>
    <li><a href="trabalhista.html"><b>Trabalhista</b><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span>Rescisão indireta, reversão de justa causa, assédio moral e sexual, verbas rescisórias e FGTS.</span></a></li>
  </ul></div>
  <div class="folha c"><h3>Defesa e patrimônio</h3><ul>
    <li><a href="penal.html"><b>Penal</b><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span>Defesa em inquérito e processo, Juizado Especial Criminal, crimes contra a honra e assistência à vítima.</span></a></li>
    <li><a href="transito.html"><b>Multas de trânsito</b><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span>Defesa prévia, recursos à JARI e ao CETRAN, suspensão e cassação da CNH.</span></a></li>
    <li><a href="cumprimento-de-sentenca.html"><b>Cumprimento de sentença</b><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span>Ganhou e não recebeu: penhora de contas e veículos e cobrança de multa diária.</span></a></li>
    <li><a href="imobiliario-e-condominio.html"><b>Imobiliário e condomínio</b><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span>Contratos de compra, venda e locação, distrato e auditoria das contas do condomínio.</span></a></li>
    <li><a href="empresas.html"><b>Empresas</b><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg><span>Defesa do empregador e em ações de consumidores, compliance, contratos e cobrança.</span></a></li>
  </ul></div>
  </div>
</div></section>

<section id="como-funciona" class="secao"><div class="wrap">
  <h2>Como funciona o atendimento</h2>
  <ol class="passos">
    <li><h3>Você conta o que aconteceu</h3><p>Pelo WhatsApp, com um breve relato.</p></li>
    <li><h3>Análise do caso</h3><p>O Dr. Renan avalia os fatos e a documentação e explica, com clareza, os caminhos possíveis.</p></li>
    <li><h3>Contrato e acompanhamento</h3><p>Contrato e procuração assinados digitalmente. Você recebe notícias de cada etapa do processo.</p></li>
  </ol>
</div></section>

<section id="perguntas" class="secao"><div class="wrap"><div class="texto">
  <h2>Perguntas frequentes</h2>
  ${faq(faqInicio)}
</div></div></section>

<section class="sobre"><div class="wrap">
  <picture><source srcset="img/renan-freitas.webp" type="image/webp"><img src="img/renan-freitas.jpg" alt="Renan Freitas, advogado" width="800" height="1000"></picture>
  <div class="texto"><h2>Sobre o advogado</h2>
  <p>Renan da Silva Santos Freitas é advogado inscrito na OAB da Bahia sob o nº 77.567 e atende em Salvador e, de forma online, em todo o Brasil. Atua principalmente na defesa do consumidor nos Juizados Especiais e nas varas de relações de consumo, com recursos às Turmas Recursais, e também em família, penal, trabalhista, trânsito e direito imobiliário.</p>
  <p class="acao-fonte"><a class="btn btn-contorno" href="https://confirmadv.oab.org.br" target="_blank" rel="noopener">Confirmar a identidade no ConfirmADV</a><a href="artigo-confirmadv.html">Como funciona</a></p>
  </div>
</div></section>`,
  depois: `<section class="passeio" aria-label="Biblioteca do escritório"><div class="palco-bib"><div class="lente">
  <picture class="pc1"><source media="(max-width:999px)" srcset="img/biblioteca/corredor-celular.webp"><img class="cam c1" src="img/biblioteca/corredor.webp" alt="" width="1376" height="768" loading="lazy"></picture>
  <div class="cam c2"><p class="cornija"><b>Áreas de atuação</b>Toque em um livro para abrir o assunto</p><div class="estante-pe"><picture><source media="(max-width:999px)" srcset="img/biblioteca/estante-celular.webp"><img src="img/biblioteca/estante.webp" alt="" width="1376" height="768" loading="lazy"></picture><i class="prat" style="top:1.42%;height:16.42%"></i><i class="prat" style="top:17.84%;height:16.42%"></i><i class="prat" style="top:34.26%;height:16.56%"></i><i class="prat" style="top:50.82%;height:16.56%"></i><i class="prat" style="top:67.38%;height:16.10%"></i><i class="prat" style="top:83.49%;height:16.10%"></i>
    <a class="tomo a" href="consumidor.html" data-texto="Cobrança indevida, nome negativado, telefonia, internet e produto com defeito." style="left:9.012%;top:5.729%;width:14.680%;height:26.823%"><span class="pagina" aria-hidden="true"><i>Consumidor</i><span class="estampa"><img src="img/estampas/consumidor.webp" alt="" loading="lazy"></span><u></u><u></u><u></u><u></u></span><span class="folha-capa"><span class="capa" style="background-size:870.89% 372.82%;background-position:11.987% 7.829%"><b>Consumidor</b></span><span class="verso" aria-hidden="true"></span></span></a>
    <a class="tomo a" href="voo-cancelado.html" data-texto="O que fazer ainda no aeroporto, da declaração da companhia às provas." style="left:31.541%;top:5.990%;width:14.680%;height:26.562%"><span class="pagina" aria-hidden="true"><i>Voo cancelado ou atrasado</i><span class="estampa"><img src="img/estampas/voo-cancelado.webp" alt="" loading="lazy"></span><u></u><u></u><u></u><u></u></span><span class="folha-capa"><span class="capa" style="background-size:870.89% 376.47%;background-position:37.438% 8.156%"><b>Voo cancelado ou atrasado</b></span><span class="verso" aria-hidden="true"></span></span></a>
    <a class="tomo a" href="bancario.html" data-texto="Empréstimo não reconhecido, descontos no INSS, cartão consignado, golpes e Pix." style="left:54.106%;top:5.990%;width:14.680%;height:26.693%"><span class="pagina" aria-hidden="true"><i>Bancos e consignados</i><span class="estampa"><img src="img/estampas/bancario.webp" alt="" loading="lazy"></span><u></u><u></u><u></u><u></u></span><span class="folha-capa"><span class="capa" style="background-size:865.41% 374.63%;background-position:62.942% 8.171%"><b>Bancos e consignados</b></span><span class="verso" aria-hidden="true"></span></span></a>
    <a class="tomo a" href="plano-de-saude.html" data-texto="Negativa de cirurgia, exame ou tratamento, carência em urgência e reajustes." style="left:76.562%;top:5.729%;width:14.680%;height:26.693%"><span class="pagina" aria-hidden="true"><i>Plano de saúde</i><span class="estampa"><img src="img/estampas/plano-de-saude.webp" alt="" loading="lazy"></span><u></u><u></u><u></u><u></u></span><span class="folha-capa"><span class="capa" style="background-size:854.66% 374.63%;background-position:88.395% 7.815%"><b>Plano de saúde</b></span><span class="verso" aria-hidden="true"></span></span></a>
    <a class="tomo b" href="familia.html" data-texto="Divórcio, guarda, convivência e pensão alimentícia." style="left:18.132%;top:38.932%;width:14.680%;height:25.911%"><span class="pagina" aria-hidden="true"><i>Família</i><span class="estampa"><img src="img/estampas/familia.webp" alt="" loading="lazy"></span><u></u><u></u><u></u><u></u></span><span class="folha-capa"><span class="capa" style="background-size:923.49% 385.93%;background-position:22.494% 52.548%"><b>Família</b></span><span class="verso" aria-hidden="true"></span></span></a>
    <a class="tomo b" href="violencia-domestica.html" data-texto="Medidas protetivas da Lei Maria da Penha e acompanhamento sigiloso." style="left:42.878%;top:39.062%;width:14.680%;height:25.781%"><span class="pagina" aria-hidden="true"><i>Violência doméstica</i><span class="estampa"><img src="img/estampas/violencia-domestica.webp" alt="" loading="lazy"></span><u></u><u></u><u></u><u></u></span><span class="folha-capa"><span class="capa" style="background-size:917.33% 387.88%;background-position:50.245% 52.632%"><b>Violência doméstica</b></span><span class="verso" aria-hidden="true"></span></span></a>
    <a class="tomo b" href="trabalhista.html" data-texto="Rescisão indireta, reversão de justa causa, assédio moral e sexual, verbas rescisórias e FGTS." style="left:67.188%;top:38.932%;width:14.680%;height:25.781%"><span class="pagina" aria-hidden="true"><i>Trabalhista</i><span class="estampa"><img src="img/estampas/trabalhista.webp" alt="" loading="lazy"></span><u></u><u></u><u></u><u></u></span><span class="folha-capa"><span class="capa" style="background-size:887.74% 387.88%;background-position:77.641% 52.456%"><b>Trabalhista</b></span><span class="verso" aria-hidden="true"></span></span></a>
    <a class="tomo c" href="penal.html" data-texto="Defesa em inquérito e processo, Juizado Especial Criminal, crimes contra a honra e assistência à vítima." style="left:8.830%;top:70.052%;width:14.680%;height:27.083%"><span class="pagina" aria-hidden="true"><i>Penal</i><span class="estampa"><img src="img/estampas/penal.webp" alt="" loading="lazy"></span><u></u><u></u><u></u><u></u></span><span class="folha-capa"><span class="capa" style="background-size:887.74% 369.23%;background-position:11.876% 96.071%"><b>Penal</b></span><span class="verso" aria-hidden="true"></span></span></a>
    <a class="tomo c" href="transito.html" data-texto="Defesa prévia, recursos à JARI e ao CETRAN, suspensão e cassação da CNH." style="left:31.286%;top:70.052%;width:14.680%;height:27.083%"><span class="pagina" aria-hidden="true"><i>Multas de trânsito</i><span class="estampa"><img src="img/estampas/transito.webp" alt="" loading="lazy"></span><u></u><u></u><u></u><u></u></span><span class="folha-capa"><span class="capa" style="background-size:899.35% 369.23%;background-position:37.204% 96.071%"><b>Multas de trânsito</b></span><span class="verso" aria-hidden="true"></span></span></a>
    <a class="tomo c" href="cumprimento-de-sentenca.html" data-texto="Ganhou e não recebeu: penhora de contas e veículos e cobrança de multa diária." style="left:54.142%;top:69.922%;width:14.680%;height:27.214%"><span class="pagina" aria-hidden="true"><i>Cumprimento de sentença</i><span class="estampa"><img src="img/estampas/cumprimento-de-sentenca.webp" alt="" loading="lazy"></span><u></u><u></u><u></u><u></u></span><span class="folha-capa"><span class="capa" style="background-size:882.05% 367.46%;background-position:62.951% 96.064%"><b>Cumprimento de sentença</b></span><span class="verso" aria-hidden="true"></span></span></a>
    <a class="tomo c" href="imobiliario-e-condominio.html" data-texto="Contratos de compra, venda e locação, distrato e auditoria das contas do condomínio." style="left:76.199%;top:70.052%;width:14.680%;height:27.083%"><span class="pagina" aria-hidden="true"><i>Imobiliário e condomínio</i><span class="estampa"><img src="img/estampas/imobiliario-e-condominio.webp" alt="" loading="lazy"></span><u></u><u></u><u></u><u></u></span><span class="folha-capa"><span class="capa" style="background-size:833.94% 369.23%;background-position:88.109% 96.071%"><b>Imobiliário e condomínio</b></span><span class="verso" aria-hidden="true"></span></span></a>
  </div></div>
</div>
  <div class="pas-titulo"><p>A biblioteca do escritório</p><span>Role para caminhar até a estante</span><button type="button" class="pas-pular">Ir direto à estante</button></div>
  <p class="legenda">Escolha um livro para abrir o assunto</p>
</div></section>`,
};

const erro = {
  arquivo: "404.html",
  titulo: "Página não encontrada | Santos Freitas",
  descricao: "A página procurada não existe.",
  corpo: () => `${cab("Página não encontrada", "Página não encontrada", "O endereço pode ter mudado. <a href=\"./\">Voltar ao início</a>.")}`,
};

export const paginas = [inicio, consumidor, bancario, saude, familia, violencia, penal, trabalhista, transito, execucao, imobiliario, empresas, erro];
