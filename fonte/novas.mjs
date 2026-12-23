// Áreas adicionais (27/11/2026). Mesmo padrão informativo das demais.
import { cenaProtecao } from "./3d/protecao-cena.mjs";
const cab = (trilha, h1, lead) => `
<section class="cab-pagina"><div class="wrap">
  <p class="trilha"><a href="./">Início</a> / ${trilha}</p>
  <h1>${h1}</h1>
  <p>${lead}</p>
</div></section>`;
const faq = (itens) => itens.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n");
const faqSchema = (itens) => ({ "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: itens.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const pagina = ({ arquivo, titulo, descricao, trilha, h1, lead, miolo, perguntas, ref, cena = "", js }) => ({
  arquivo, titulo, descricao, js, schema: perguntas ? faqSchema(perguntas) : null,
  corpo: () => `${cab(trilha, h1, lead)}${cena}
<section class="corpo"><div class="wrap"><div class="texto">
${miolo}
${ref ? `<p class="lei">${ref}</p>` : ""}
${perguntas ? `<h2>Perguntas frequentes</h2>\n${faq(perguntas)}` : ""}
</div></div></section>`,
});

export const bancario = pagina({
  arquivo: "bancario.html",
  titulo: "Advogado bancário: empréstimo não reconhecido e consignado | Santos Freitas",
  descricao: "Empréstimo que você não fez, desconto no benefício do INSS, cartão consignado (RMC e RCC), fraudes e juros abusivos. Atendimento online em todo o Brasil.",
  trilha: "Bancário e consignados", h1: "Bancos, empréstimos e consignados",
  lead: "Descontos que o cliente não reconhece, cartão consignado vendido como empréstimo e golpes em conta. O banco responde pelas falhas do próprio sistema.",
  miolo: `<h2>Situações comuns</h2>
<h3>Empréstimo ou desconto que você não contratou</h3>
<p>Quando aparece um empréstimo desconhecido no extrato ou no benefício do INSS, é possível pedir a suspensão dos descontos, a devolução do que foi descontado e indenização.</p>
<h3>Cartão de crédito consignado (RMC e RCC)</h3>
<p>Muitos aposentados e servidores acreditaram contratar um empréstimo comum e receberam um cartão com desconto mínimo mensal, que faz a dívida durar anos. A contratação pode ser questionada quando não houve informação clara.</p>
<h3>Golpes, Pix e transações não reconhecidas</h3>
<p>As instituições financeiras respondem pelos danos causados por fraudes praticadas por terceiros dentro das suas operações (Súmula 479 do STJ). Registre o boletim de ocorrência e a contestação no banco o quanto antes.</p>
<h3 id="busca-e-apreensao">Busca e apreensão de veículo financiado</h3>
<p>Com a parcela atrasada, o banco pode pedir a apreensão do veículo. Depois de cumprida a ordem judicial, são cinco dias para pagar a dívida e quinze para a defesa. <a href="busca-e-apreensao-de-veiculo.html">Veja a página só sobre busca e apreensão de veículo</a>.</p>
<h3>Juros e tarifas fora do contrato</h3>
<p>Revisão de cláusulas abusivas, tarifas não previstas e seguros embutidos sem pedido do cliente.</p>`,
  ref: "Referências: Código de Defesa do Consumidor, aplicável às instituições financeiras (Súmula 297 do STJ); Súmula 479 do STJ.",
  perguntas: [
    ["Que documentos preciso para começar?", "O extrato de empréstimos consignados (emitido pelo Meu INSS ou pelo órgão pagador), os extratos bancários com os descontos e, se tiver, o contrato ou as mensagens trocadas com o banco."],
    ["Desconto indevido no INSS: o que fazer?", "Consulte o extrato no aplicativo Meu INSS, identifique o banco e o contrato, registre reclamação no próprio aplicativo ou no consumidor.gov.br e guarde os protocolos. Se o desconto continuar, é possível pedir na Justiça a suspensão, a devolução e indenização."],
    ["Como cancelar o cartão RMC do INSS?", "O pedido de cancelamento pode ser feito ao banco, mas a dívida do cartão normalmente continua. Quando a pessoa queria um empréstimo comum e não recebeu informação clara sobre o cartão, a contratação pode ser questionada na Justiça."],
    ["Posso pedir que os descontos parem logo?", "Sim. Quando há indícios de que o empréstimo não foi contratado, é possível pedir ao juiz uma decisão de urgência para suspender os descontos enquanto o processo corre."],
  ],
});

export const saude = pagina({
  arquivo: "plano-de-saude.html",
  titulo: "Advogado de plano de saúde: negativa de cobertura | Santos Freitas",
  descricao: "Negativa de cirurgia, exame, tratamento ou home care, reajuste abusivo e cancelamento do plano. Atendimento online em todo o Brasil.",
  trilha: "Plano de saúde", h1: "Plano de saúde",
  lead: "Quando o plano nega o que o médico prescreveu, o tempo conta. Em situações urgentes, é possível pedir ao juiz uma decisão rápida para garantir o tratamento.",
  miolo: `<h2>Em que posso ajudar</h2>
<ul>
<li><strong>Negativa de cobertura</strong> de cirurgia, exame, medicamento, terapia ou internação.</li>
<li><strong>Urgência e emergência</strong>: depois de 24 horas da contratação, o plano não pode exigir carência para esses atendimentos (Lei 9.656/98, art. 12, V, c).</li>
<li><strong>Tratamentos fora do rol da ANS</strong>: o rol é referência básica, e a lei admite cobertura de tratamento fora dele quando preenchidos os requisitos legais (Lei 14.454/2022).</li>
<li><strong>Reajustes</strong> e <strong>cancelamento</strong> do contrato sem aviso adequado.</li>
</ul>
<h2>O que guardar</h2>
<p>O pedido médico com a justificativa, a negativa por escrito (peça sempre ao plano, com o motivo), o número de protocolo e os boletos do plano.</p>`,
  ref: "Referências: Lei 9.656/98; Lei 14.454/2022; Súmula 608 do STJ (o Código de Defesa do Consumidor se aplica aos planos de saúde, salvo os de autogestão).",
  perguntas: [
    ["O plano negou por telefone. Isso basta?", "Peça a negativa por escrito, com o motivo e o número do protocolo. Esse documento é a base do pedido judicial."],
  ],
});

export const violencia = pagina({
  arquivo: "violencia-domestica.html",
  titulo: "Medidas protetivas e Lei Maria da Penha | Santos Freitas",
  descricao: "Pedido de medidas protetivas de urgência e acompanhamento jurídico em casos de violência doméstica e familiar contra a mulher. Atendimento sigiloso.",
  trilha: "Violência doméstica", h1: "Violência doméstica e medidas protetivas",
  lead: "Atendimento reservado e sigiloso. Se você está em perigo agora, ligue 190. A Central de Atendimento à Mulher atende pelo 180, gratuitamente, a qualquer hora.",
  cena: cenaProtecao, js: ["js/conversa-cena.js", "js/sair-rapido.js"],
  miolo: `<h2>O que a lei garante</h2>
<p>A Lei Maria da Penha (Lei 11.340/06) protege a mulher contra seis formas de violência: física, psicológica, sexual, patrimonial, moral e, desde 2026, a vicária, quando o agressor usa os filhos ou parentes para fazê-la sofrer (art. 7º, VI, incluído pela Lei 15.384/2026).</p>
<p>As medidas protetivas de urgência podem incluir o afastamento do agressor do lar, a proibição de aproximação e de contato e a fixação de alimentos provisórios (arts. 22 e 23). Elas podem ser concedidas independentemente de existir inquérito policial ou processo criminal (art. 19, § 5º). Havendo risco, o agressor pode ser monitorado por tornozeleira (Lei 15.383/2026).</p>
<p>Em agosto de 2026, o Supremo Tribunal Federal decidiu que as medidas protetivas valem para toda violência contra a mulher baseada no gênero, mesmo sem relação doméstica, familiar ou afetiva com o agressor: a vizinha ameaçada e a mulher perseguida por um desconhecido também podem pedir (Tema 1.412, ARE 1.537.713/MG).</p>
<p>A história de Maria da Penha, o ciclo da violência e os direitos de quem denuncia estão no artigo <a href="artigo-violencia-contra-a-mulher.html">Reconhecer para romper o silêncio</a>.</p>
<h2>Como o advogado ajuda</h2>
<ul>
<li>Organizar as provas: mensagens, áudios, fotos, testemunhas e atendimentos médicos.</li>
<li>Pedir as medidas protetivas e acompanhar o seu cumprimento.</li>
<li>Conduzir, ao mesmo tempo, as questões de família: guarda dos filhos, pensão e divórcio.</li>
</ul>`,
  ref: "Referência: Lei 11.340/06 (Lei Maria da Penha).",
  perguntas: [
    ["Preciso fazer boletim de ocorrência para pedir medida protetiva?", "Não necessariamente. As medidas protetivas são concedidas independentemente de inquérito policial, de processo e do registro de boletim de ocorrência (Lei 11.340/06, art. 19, § 5º). O pedido pode ser feito na delegacia, ao Ministério Público ou diretamente ao juiz, com advogado."],
    ["Em quanto tempo o juiz decide o pedido?", "A lei dá ao juiz 48 horas, contadas do recebimento do pedido, para decidir sobre as medidas protetivas (art. 18)."],
    ["A medida protetiva tem prazo de validade?", "Não há prazo fixo. A medida vale enquanto existir risco à integridade da mulher ou de seus dependentes (art. 19, § 6º)."],
    ["E se o agressor descumprir a medida?", "Descumprir medida protetiva é crime, com pena de reclusão de 2 a 5 anos e multa (art. 24-A), e pode levar à prisão preventiva. Registre cada descumprimento e comunique a polícia e o advogado."],
  ],
});

export const imobiliario = pagina({
  arquivo: "imobiliario-e-condominio.html",
  titulo: "Advogado imobiliário e de condomínio | Santos Freitas",
  descricao: "Contratos de compra e venda e de locação, distrato de imóvel na planta, prestação de contas e auditoria de condomínio. Atendimento online.",
  trilha: "Imobiliário e condomínio", h1: "Imobiliário e condomínio",
  lead: "Revisão de contratos antes da assinatura e apoio a condôminos e conselhos na fiscalização das contas do condomínio.",
  miolo: `<h2>Contratos imobiliários</h2>
<p>Análise e elaboração de contratos de compra e venda, promessa de compra e venda e locação, com atenção às cláusulas de multa, reajuste e rescisão. No distrato de imóvel comprado na planta, a Lei 13.786/2018 define os limites do que a construtora pode reter.</p>
<h2>Condomínio</h2>
<p>O síndico deve prestar contas à assembleia todos os anos e sempre que exigidas (Código Civil, art. 1.348, VIII). A auditoria das contas, feita em parceria com contador, identifica despesas sem comprovação, contratos irregulares e cobranças indevidas, e embasa as medidas cabíveis.</p>`,
  ref: "Referências: Código Civil, arts. 1.331 a 1.358; Lei 8.245/91 (Locações); Lei 13.786/2018.",
  perguntas: [
    ["Desisti do imóvel na planta. Quanto a construtora pode reter?", "Pela Lei 13.786/2018, a multa pela desistência é de até 25% do valor pago, ou de até 50% quando o empreendimento está em patrimônio de afetação, além de outras deduções previstas em lei (Lei 4.591/64, art. 67-A). Cláusulas acima desses limites podem ser discutidas."],
    ["A obra atrasou. Tenho direito a quê?", "A construtora tem uma tolerância de até 180 dias, se prevista no contrato. Passado esse prazo, o comprador pode desfazer o negócio e receber de volta tudo o que pagou, com multa, ou manter o contrato e receber indenização de 1% do valor pago por mês de atraso (Lei 4.591/64, art. 43-A)."],
    ["O inquilino pode devolver o imóvel antes do fim do contrato?", "Pode, pagando a multa prevista no contrato, proporcional ao tempo que falta. Fica dispensado da multa se a mudança decorre de transferência determinada pelo empregador, com aviso de 30 dias (Lei 8.245/91, art. 4º)."],
    ["O síndico não presta contas. O que os condôminos podem fazer?", "O síndico deve prestar contas à assembleia todo ano e quando exigido (Código Civil, art. 1.348, VIII). Se ele não convocar a assembleia, um quarto dos condôminos pode convocá-la (art. 1.350, § 1º, e art. 1.355). A auditoria das contas dá base técnica para as medidas seguintes."],
  ],
});

export const trabalhista = pagina({
  arquivo: "trabalhista.html",
  titulo: "Rescisão indireta, justa causa e assédio no trabalho | Advogado trabalhista online",
  descricao: "Rescisão indireta (art. 483 da CLT), reversão de justa causa, assédio moral e sexual no trabalho, verbas rescisórias e FGTS. Atendimento online em todo o Brasil.",
  trilha: "Trabalhista", h1: "Direito do trabalho",
  lead: "Rescisão indireta quando a empresa descumpre o contrato, reversão de justa causa aplicada sem motivo, assédio no ambiente de trabalho e cobrança das verbas devidas.",
  miolo: `<h2>Rescisão indireta</h2>
<p>É a “justa causa do empregador”: quando a empresa comete uma falta grave, o empregado pode encerrar o contrato e receber tudo como se tivesse sido dispensado sem justa causa (CLT, art. 483). Os casos mais comuns são atraso de salário, FGTS não depositado, assédio, exigência de serviço além do contratado e rigor excessivo.</p>
<p>Nas hipóteses de descumprimento do contrato e de redução do trabalho por peça ou tarefa, o empregado pode escolher continuar trabalhando até a decisão do juiz (art. 483, § 3º). Nas demais, a orientação deve ser dada caso a caso, antes de deixar o emprego.</p>
<h2>Reverter a justa causa</h2>
<p>A justa causa é a punição mais grave e só vale nas hipóteses do art. 482 da CLT, com prova da falta, proporcionalidade e punição imediata. Quando aplicada sem esses requisitos, a Justiça pode convertê-la em dispensa sem justa causa, com pagamento de aviso prévio, 13º e férias proporcionais, multa de 40% do FGTS e liberação das guias do seguro-desemprego.</p>
<h2>Prazos para o pagamento</h2>
<table class="prazos">
<thead><tr><th>Verba</th><th>Prazo</th><th>Base legal</th></tr></thead>
<tbody>
<tr><td>Salário mensal</td><td>Até o 5º dia útil do mês seguinte</td><td>CLT, art. 459, § 1º</td></tr>
<tr><td>Férias</td><td>Até 2 dias antes do início das férias</td><td>CLT, art. 145</td></tr>
<tr><td>13º salário, 1ª parcela</td><td>Entre fevereiro e 30 de novembro</td><td>Lei 4.749/65, art. 2º</td></tr>
<tr><td>13º salário, 2ª parcela</td><td>Até 20 de dezembro</td><td>Lei 4.749/65, art. 1º</td></tr>
<tr><td>FGTS</td><td>Depósito até o dia 20 do mês seguinte</td><td>Lei 8.036/90, art. 15</td></tr>
<tr><td>Verbas rescisórias e entrega dos documentos</td><td>Até 10 dias após o fim do contrato</td><td>CLT, art. 477, § 6º</td></tr>
<tr><td>Seguro-desemprego (pedido do trabalhador)</td><td>Do 7º ao 120º dia após a dispensa</td><td>Resolução CODEFAT</td></tr>
</tbody>
</table>
<p>Se as verbas rescisórias atrasarem, a empresa paga multa equivalente a um salário do empregado (CLT, art. 477, § 8º). E a parte que não for discutida e continuar sem pagamento até a primeira audiência na Justiça do Trabalho sofre acréscimo de 50% (art. 467).</p>
<h2>Assédio moral e sexual</h2>
<p><strong>Assédio moral</strong> é a exposição repetida do trabalhador a humilhações, cobranças abusivas, isolamento, apelidos ou ameaças, que atinge a sua dignidade e a sua saúde. <strong>Assédio sexual</strong> é o constrangimento com intenção sexual, em geral por quem se vale da posição de chefia, e também é crime (Código Penal, art. 216-A).</p>
<p>Nos dois casos, o trabalhador pode pedir indenização por dano moral (CLT, arts. 223-A a 223-G) e, conforme a gravidade, a rescisão indireta do contrato. As empresas com CIPA são obrigadas a adotar medidas de prevenção e canais de denúncia (Lei 14.457/2022).</p>
<p>O que ajuda na prova: mensagens, e-mails e áudios, nomes de colegas que presenciaram, registros no canal de denúncia ou no RH e atestados e laudos médicos ou psicológicos.</p>
<h2>Outros pedidos</h2>
<ul>
<li>Verbas rescisórias não pagas ou pagas a menor.</li>
<li>Horas extras, adicional noturno e de insalubridade.</li>
<li>FGTS não depositado.</li>
<li>Vínculo de emprego não registrado em carteira.</li>
<li>Análise de propostas de acordo antes de assinar.</li>
</ul>
<h2>Atenção ao prazo</h2>
<p>A ação deve ser proposta em até dois anos depois do fim do contrato, e alcança os direitos dos últimos cinco anos (Constituição Federal, art. 7º, XXIX).</p>`,
  ref: "Referências: CLT, arts. 482 e 483; Constituição Federal, art. 7º, XXIX.",
  perguntas: [
    ["Na rescisão indireta eu recebo seguro-desemprego?", "Sim. Reconhecida a rescisão indireta, o empregado recebe as mesmas verbas da dispensa sem justa causa, inclusive as guias do seguro-desemprego e a multa de 40% do FGTS."],
    ["FGTS não depositado dá rescisão indireta?", "A falta de depósito do FGTS é descumprimento do contrato e costuma ser aceita como motivo de rescisão indireta (art. 483, d, da CLT). Puxe o extrato pelo aplicativo FGTS para conferir os meses em aberto."],
    ["Demitido por justa causa tem direito a quê?", "Ao saldo de salário e às férias vencidas com o terço constitucional. Não recebe aviso prévio, 13º proporcional, férias proporcionais nem a multa do FGTS, e não saca o FGTS. Por isso vale avaliar se a justa causa pode ser revertida."],
    ["Qual o prazo para a empresa pagar a rescisão?", "Dez dias contados do fim do contrato, inclusive para entregar os documentos da rescisão (CLT, art. 477, § 6º). Se atrasar, a empresa deve pagar multa equivalente a um salário."],
    ["Como provar assédio moral no trabalho?", "Guarde mensagens, e-mails e áudios, anote datas e nomes de quem presenciou, registre a queixa no RH ou no canal de denúncia e, se a saúde foi afetada, procure atendimento médico ou psicológico. Esse conjunto costuma ser a base da prova."],
    ["Quanto tempo tenho para reverter a justa causa?", "Até dois anos depois da saída. Quanto antes, mais fácil reunir provas e testemunhas."],
  ],
});

export const penal = pagina({
  arquivo: "penal.html",
  titulo: "Advogado criminal: defesa e assistência à vítima | Santos Freitas",
  descricao: "Defesa em inquérito e processo criminal, Juizado Especial Criminal, crimes contra a honra e assistência à vítima. Salvador e atendimento online.",
  trilha: "Penal", h1: "Direito penal",
  lead: "Defesa técnica desde a fase da delegacia e acompanhamento da vítima que quer ver o caso apurado.",
  miolo: `<h2>Em que posso ajudar</h2>
<h3>Defesa</h3>
<p>Acompanhamento em depoimentos na delegacia, inquérito policial, audiência de custódia e processo criminal, com pedidos de liberdade e recursos.</p>
<h3>Juizado Especial Criminal</h3>
<p>Nas infrações de menor potencial ofensivo, com pena máxima de até dois anos (Lei 9.099/95, art. 61), a lei prevê saídas como a composição dos danos e a transação penal (arts. 74 e 76). O advogado avalia se a proposta é vantajosa antes de aceitar.</p>
<h3>Crimes contra a honra</h3>
<p>Calúnia, difamação e injúria, inclusive pela internet, em regra dependem de queixa-crime da vítima, que deve ser apresentada em até seis meses a contar do dia em que ela soube quem é o autor (Código de Processo Penal, art. 38).</p>
<h3>Assistência à vítima</h3>
<p>A vítima pode atuar no processo como assistente de acusação, ao lado do Ministério Público, e pedir a reparação dos danos.</p>`,
  ref: "Referências: Código Penal; Código de Processo Penal; Lei 9.099/95.",
  perguntas: [
    ["Fui chamado para depor na delegacia. Preciso ir com advogado?", "Não é obrigatório, mas é recomendável. O investigado tem direito de ser assistido por advogado no depoimento (Lei 8.906/94, art. 7º, XXI) e de permanecer em silêncio (Constituição Federal, art. 5º, LXIII). O que for dito ali pode ser usado no processo."],
    ["O que é a transação penal?", "É um acordo proposto pelo Ministério Público nas infrações de menor potencial ofensivo: em vez do processo, cumpre-se uma pena alternativa ou paga-se multa. Não gera reincidência nem aparece na certidão de antecedentes; só impede novo benefício igual por cinco anos (Lei 9.099/95, art. 76, §§ 4º e 6º)."],
    ["O que é o acordo de não persecução penal?", "É um acordo com o Ministério Público para crimes sem violência ou grave ameaça com pena mínima inferior a quatro anos, que exige a confissão formal e o cumprimento de condições. Cumprido o acordo, extingue-se a punibilidade (Código de Processo Penal, art. 28-A)."],
    ["A vítima de calúnia, difamação ou injúria precisa de advogado?", "Sim. A queixa-crime é apresentada por advogado, com procuração com poderes especiais (Código de Processo Penal, art. 44), dentro de seis meses contados do dia em que a vítima soube quem é o autor."],
  ],
});

export const execucao = pagina({
  arquivo: "cumprimento-de-sentenca.html",
  titulo: "Cobrança de sentença e execução: ganhou e não recebeu | Santos Freitas",
  descricao: "Cumprimento de sentença, penhora de contas e veículos, cobrança de multa por descumprimento de decisão. Atendimento online em todo o Brasil.",
  trilha: "Cumprimento de sentença", h1: "Ganhou o processo e não recebeu?",
  lead: "A sentença favorável é só uma parte do caminho. Quando a parte contrária não paga ou não cumpre a ordem do juiz, a lei oferece meios para cobrar.",
  miolo: `<h2>Como funciona a cobrança</h2>
<p>Intimado a pagar, o devedor tem 15 dias. Se não pagar, o valor sobe com multa de 10% e honorários de 10% (Código de Processo Civil, art. 523, § 1º), e é possível pedir a penhora.</p>
<ul>
<li>Bloqueio de valores em contas bancárias pelo sistema SISBAJUD.</li>
<li>Restrição de veículos pelo RENAJUD.</li>
<li>Cobrança da multa diária fixada para obrigar a empresa a cumprir uma ordem, como retirar o nome do cadastro de inadimplentes.</li>
</ul>
<p>Também atendo quem ganhou o processo com outro advogado e precisa de ajuda na fase de cobrança.</p>`,
  ref: "Referências: Código de Processo Civil, arts. 513 a 538; Lei 9.099/95, art. 52.",
  perguntas: [
    ["Ganhei no Juizado Especial. Onde cobro?", "No próprio Juizado, no mesmo processo (Lei 9.099/95, art. 52). Não é preciso entrar com uma nova ação."],
    ["E se o devedor não tiver dinheiro na conta?", "Há outros caminhos: restrição e penhora de veículos e imóveis, protesto da sentença em cartório (Código de Processo Civil, art. 517) e inclusão do nome do devedor em cadastro de inadimplentes (art. 782, §§ 3º e 5º)."],
    ["A multa diária por descumprimento pode ser cobrada?", "Pode. Se a empresa não cumpriu a ordem do juiz no prazo, a multa acumulada pode ser cobrada no cumprimento de sentença (Código de Processo Civil, art. 537)."],
    ["Existe prazo para começar a cobrança?", "Existe. O prazo para cobrar a sentença é o mesmo que a lei dava para entrar com a ação (Súmula 150 do STF), contado do fim do processo. Por isso não convém deixar a cobrança parada."],
  ],
});

export const empresas = pagina({
  arquivo: "empresas.html",
  titulo: "Advogado para empresas: defesa trabalhista, consumo e compliance | Santos Freitas",
  descricao: "Defesa do empregador na Justiça do Trabalho, defesa em ações de consumidores, compliance, contratos e cobrança para pequenas e médias empresas. Atendimento online em todo o Brasil.",
  trilha: "Empresas", h1: "Advocacia para empresas",
  lead: "Defesa do empregador e em ações de consumidores, compliance, contratos e cobrança para pequenas e médias empresas, com atendimento online em todo o país.",
  miolo: `<h2>Como o escritório atende empresas</h2>
<h3>A empresa foi processada por um cliente</h3>
<p>Contestação, audiência e recurso em ações de consumo, sobretudo nos Juizados Especiais. A defesa se apoia no que a empresa registrou: pedido, conversas, termos de serviço e comprovantes de entrega.</p>
<h3>Defesa do empregador</h3>
<p>Contestação, audiência e recurso em reclamações trabalhistas, com conferência de ponto, recibos, advertências e verbas pagas. Antes do processo, orientação sobre contratação, aplicação de advertência, suspensão e justa causa, rescisão e acordo.</p>
<h3>Compliance</h3>
<p>Código de conduta, política de proteção de dados (LGPD), regras de atendimento ao consumidor e canal de denúncias. A empresa com Cipa deve incluir regras contra o assédio nas normas internas e fixar procedimento para receber e apurar denúncias, com garantia do anonimato (Lei 14.457/2022, art. 23).</p>
<h3>Contratos e termos</h3>
<p>Elaboração e revisão de contratos com clientes, fornecedores e locadores, para deixar claros prazos, garantias, multas e formas de rescisão.</p>
<h3>Valores em aberto</h3>
<p>Notificação, acordo e ação para cobrar clientes inadimplentes, e cumprimento de sentença quando já existe decisão favorável.</p>
<h2>Recebeu uma citação ou intimação</h2>
<p>Anote a data em que a empresa recebeu, separe os documentos do atendimento e não apague conversas. No Juizado, a empresa ré pode ser representada por preposto com carta de preposição e poderes para fazer acordo, sem necessidade de vínculo de emprego (Lei 9.099/95, art. 9º, § 4º). Na Justiça do Trabalho, o preposto deve conhecer os fatos e também não precisa ser empregado (CLT, art. 843, §§ 1º e 3º). A falta da empresa à audiência pode levar à revelia (CLT, art. 844).</p>
<p>As citações podem chegar por meio eletrônico. Deixar de confirmar o recebimento no prazo, sem justa causa, pode gerar multa de até 5% do valor da causa (CPC, art. 246, § 1º-C).</p>`,
  ref: "Referências: Lei 9.099/95, art. 9º, § 4º; CLT, arts. 843 e 844; Lei 14.457/2022, art. 23; Lei 13.709/2018 (LGPD); Código de Processo Civil, art. 246, § 1º-C.",
  perguntas: [
    ["O escritório atende empresas de outros estados?", "Sim, de forma online. Os processos são eletrônicos, e a reunião, a análise dos documentos e a assinatura do contrato podem ser feitas à distância."],
    ["Que documentos devo separar?", "A citação ou a intimação, o contrato social, o pedido ou contrato com o cliente, as conversas, as notas fiscais e os comprovantes de entrega ou de execução do serviço. Na ação trabalhista, o contrato de trabalho, os controles de ponto, os recibos de pagamento, as advertências e os documentos da rescisão."],
    ["O escritório também atende consumidores e trabalhadores. Isso impede a defesa da minha empresa?", "Antes de aceitar o caso, o escritório verifica se há conflito de interesses com cliente atual ou anterior. Se houver, o caso não é aceito."],
  ],
});
