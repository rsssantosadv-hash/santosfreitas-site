import { bancario, saude, violencia, imobiliario, trabalhista, penal, execucao } from "./novas.mjs";
// Conteúdo das páginas. Texto informativo (Provimento 205/2021 da OAB):
// sem promessa de resultado, sem preço, sem comparação com colegas.

const escritorio = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Renan Freitas, advogado (Santos Freitas Advocacia e Consultoria)",
  url: "https://santosfreitas.adv.br/",
  logo: "https://santosfreitas.adv.br/img/logo-santos-freitas.png",
  telephone: "+55-71-98338-7354",
  areaServed: [{ "@type": "Country", name: "Brasil" }, { "@type": "City", name: "Salvador" }],
  address: { "@type": "PostalAddress", addressLocality: "Salvador", addressRegion: "BA", addressCountry: "BR" },
  founder: { "@type": "Person", name: "Renan da Silva Santos Freitas", jobTitle: "Advogado, OAB/BA 77.567" },
  sameAs: ["https://www.instagram.com/renansfreitas.adv/"],
};

const cab = (trilha, h1, lead) => `
<section class="cab-pagina"><div class="wrap">
  <p class="trilha"><a href="index.html">Início</a> / ${trilha}</p>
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
   "Contrato, faturas, comprovantes de pagamento, prints de conversas e e-mails, números de protocolo do atendimento e a reclamação no Procon ou no consumidor.gov.br, se houver. Quanto mais completo o registro, mais firme o pedido."],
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
  <p>O fornecedor responde pelos danos causados por falha no serviço, independentemente de culpa (art. 14 do CDC). Quando a versão do consumidor é verossímil, o juiz pode inverter o ônus da prova (art. 6º, VIII). Na prática, isso significa organizar bem os documentos desde o início e pedir, na petição, tudo o que a lei permite.</p>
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
  <p>Pedido, revisão para mais ou para menos, exoneração e cobrança de pensão atrasada, com as medidas de execução previstas em lei.</p>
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
const inicio = {
  arquivo: "index.html",
  titulo: "Santos Freitas Advocacia | Advogado do consumidor e de família, online em todo o Brasil",
  descricao: "Advocacia em direito do consumidor, bancário, plano de saúde, família, penal, trabalhista, trânsito e imobiliário. Atendimento online em todo o Brasil e presencial em Salvador. Renan Freitas, OAB/BA 77.567.",
  schema: escritorio,
  corpo: ({ ZAP, iconeZap }) => `
<section class="abertura"><div class="wrap">
  <div>
    <div class="linha" aria-hidden="true"></div>
    <h1>Seus direitos de consumidor e de família, defendidos de onde você estiver.</h1>
    <p class="lead">Advocacia com atendimento online em todo o Brasil e presencial, com hora marcada, em Salvador e Região Metropolitana.</p>
    <div class="acoes">
      <a class="btn" href="${ZAP}" target="_blank" rel="noopener">${iconeZap}Falar pelo WhatsApp</a>
      <a class="btn btn-claro" href="#areas">Ver áreas de atuação</a>
    </div>
  </div>
  <figure class="retrato">
    <span class="bloco azul" aria-hidden="true"></span><span class="bloco creme" aria-hidden="true"></span>
    <picture><source srcset="img/renan-freitas.webp" type="image/webp"><img src="img/renan-freitas.jpg" alt="Renan Freitas, advogado" width="800" height="1000"></picture>
    <figcaption><b>Renan da Silva Santos Freitas</b>Advogado, OAB/BA 77.567</figcaption>
  </figure>
</div></section>

<section class="faixa"><div class="wrap"><ul>
  <li><strong>Atendimento online</strong>Análise do caso, contrato e acompanhamento sem sair de casa.</li>
  <li><strong>Processo eletrônico</strong>Atuação nos sistemas dos tribunais, com audiências por vídeo quando o juízo permite.</li>
  <li><strong>Presencial em Salvador</strong>Reunião com hora marcada para quem prefere conversar pessoalmente.</li>
</ul></div></section>

<section id="areas" class="secao"><div class="wrap">
  <h2>Áreas de atuação</h2>
  <p class="intro">Atuação consultiva e contenciosa, com atendimento online em todo o país.</p>
  <div class="mosaico">
  <a class="tile t1" href="consumidor.html"><h3>Consumidor</h3><p>Voo cancelado, cobrança indevida, nome negativado, telefonia, internet e produto com defeito.</p></a>
  <a class="tile t2" href="bancario.html"><h3>Bancos e consignados</h3><p>Empréstimo não reconhecido, descontos no INSS, cartão consignado, golpes e Pix.</p></a>
  <a class="tile t4" href="plano-de-saude.html"><h3>Plano de saúde</h3><p>Negativa de cirurgia, exame ou tratamento, carência em urgência e reajustes.</p></a>
  <a class="tile t3" href="familia.html"><h3>Família</h3><p>Divórcio, guarda, convivência e pensão alimentícia.</p></a>
  <a class="tile t5" href="violencia-domestica.html"><h3>Violência doméstica</h3><p>Medidas protetivas da Lei Maria da Penha e acompanhamento sigiloso.</p></a>
  <a class="tile t2" href="penal.html"><h3>Penal</h3><p>Defesa em inquérito e processo, Juizado Especial Criminal, crimes contra a honra e assistência à vítima.</p></a>
  <a class="tile t3" href="trabalhista.html"><h3>Trabalhista</h3><p>Rescisão indireta, reversão de justa causa, assédio moral e sexual, verbas rescisórias e FGTS.</p></a>
  <a class="tile t5" href="transito.html"><h3>Multas de trânsito</h3><p>Defesa prévia, recursos à JARI e ao CETRAN, suspensão e cassação da CNH.</p></a>
  <a class="tile t1" href="cumprimento-de-sentenca.html"><h3>Cumprimento de sentença</h3><p>Ganhou e não recebeu: penhora de contas e veículos e cobrança de multa diária.</p></a>
  <a class="tile t4" href="imobiliario-e-condominio.html"><h3>Imobiliário e condomínio</h3><p>Contratos de compra, venda e locação, distrato e auditoria das contas do condomínio.</p></a>
  </div>
</div></section>

<section id="como-funciona" class="secao"><div class="wrap">
  <h2>Como funciona o atendimento</h2>
  <ol class="passos">
    <li><h3>Você conta o que aconteceu</h3><p>Pelo WhatsApp, com um resumo e os documentos que tiver: contrato, faturas, prints e protocolos.</p></li>
    <li><h3>Análise do caso</h3><p>O Dr. Renan avalia os fatos e a documentação e explica, com clareza, os caminhos possíveis.</p></li>
    <li><h3>Contrato e acompanhamento</h3><p>Contrato e procuração assinados digitalmente. Você recebe notícias de cada etapa do processo.</p></li>
  </ol>
</div></section>

<section class="sobre"><div class="wrap">
  <picture><source srcset="img/renan-sobre.webp" type="image/webp"><img src="img/renan-sobre.jpg" alt="Renan Freitas, advogado" width="720" height="900" loading="lazy"></picture>
  <div class="texto"><h2>Sobre o advogado</h2>
  <p>Renan da Silva Santos Freitas é advogado inscrito na OAB da Bahia sob o nº 77.567 e atende em Salvador e, de forma online, em todo o Brasil. Atua principalmente na defesa do consumidor nos Juizados Especiais e nas varas de relações de consumo, com recursos às Turmas Recursais, e também em família, penal, trabalhista, trânsito e direito imobiliário.</p>
  </div>
</div></section>`,
};

const erro = {
  arquivo: "404.html",
  titulo: "Página não encontrada | Santos Freitas",
  descricao: "A página procurada não existe.",
  corpo: () => `${cab("Página não encontrada", "Página não encontrada", "O endereço pode ter mudado. <a href=\"index.html\">Voltar ao início</a>.")}`,
};

export const paginas = [inicio, consumidor, bancario, saude, familia, violencia, penal, trabalhista, transito, execucao, imobiliario, erro];
