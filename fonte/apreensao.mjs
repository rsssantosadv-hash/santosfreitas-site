// Página de um problema só: busca e apreensão de veículo financiado (pedido do Dr. Renan, 23/12/2026).
// Mensagem do WhatsApp é a única do site (ZAP); o botão do topo e a identificação entram pelo build (acaba).
const faqApreensao = [
  ["Basta pagar as parcelas atrasadas para ter o carro de volta?",
   "Depois da apreensão, em regra, não. O STJ decidiu que o prazo de cinco dias serve para pagar a integralidade da dívida, conforme os valores apresentados e comprovados pelo credor na inicial (Tema 722). Antes da apreensão, ainda é possível negociar com o banco o pagamento só do atraso, mas ele não é obrigado a aceitar."],
  ["De quando conta o prazo de cinco dias?",
   "Do dia em que a liminar é executada, ou seja, da apreensão do veículo (Tema 1.279 do STJ). O prazo é curto: anote a data e procure orientação no mesmo dia."],
  ["Não assinei nenhuma notificação. A ação é inválida?",
   "Não necessariamente. Para o STJ, basta que a notificação tenha sido enviada ao endereço que consta do contrato, sem prova de quem recebeu (Tema 1.132). Vale conferir se ela foi mesmo enviada e se o endereço é o do contrato."],
  ["Juros abusivos podem derrubar a apreensão?",
   "Podem, em alguns casos. Se a Justiça reconhece abuso nos juros remuneratórios ou na capitalização cobrados no período normal do contrato, a mora é afastada (Tema 28 do STJ), e a mora é requisito da busca e apreensão. Juros altos, por si sós, não provam abuso: é preciso examinar o contrato."],
  ["O banco vendeu o carro. Ainda posso dever?",
   "Pode acontecer, se o valor da venda não cobrir a dívida e as despesas. Mas o credor tem de prestar contas da venda e entregar ao devedor o que sobrar (art. 2º do Decreto-Lei 911/69)."],
  ["Posso esconder o carro para evitar a apreensão?",
   "Não é recomendável. O juiz pode lançar restrição no Renavam, e, se o veículo não for encontrado, o credor pode transformar a ação em execução e buscar outros bens (arts. 3º, § 9º, e 4º do Decreto-Lei 911/69)."],
];

export const apreensao = {
  arquivo: "busca-e-apreensao-de-veiculo.html",
  js: ["js/copiar.js"],
  titulo: "Busca e apreensão de veículo: prazos e defesa | Santos Freitas",
  descricao: "Carro ou moto com parcela atrasada, notificação do banco ou veículo já apreendido: entenda os prazos e os caminhos de defesa. Salvador e atendimento online.",
  schema: {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqApreensao.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
  corpo: ({ ZAP, iconeZap }) => `
<section class="cab-pagina"><div class="wrap">
  <p class="trilha"><a href="./">Início</a> / <a href="bancario.html">Bancos e consignados</a> / Busca e apreensão de veículo</p>
  <h1>Busca e apreensão de veículo financiado</h1>
  <p>Recebeu notificação do banco ou o veículo já foi levado? Os prazos são curtos e contam a partir da apreensão. Veja em que fase você está e o que a lei permite fazer.</p>
</div></section>
<section class="corpo"><div class="wrap"><div class="texto">
  <h2 id="situacao">Em que fase você está?</h2>
  <h3>As parcelas atrasaram ou chegou a notificação</h3>
  <p>No financiamento com alienação fiduciária, o veículo é a garantia da dívida. Com a parcela vencida e a notificação enviada, o banco já pode pedir a apreensão. Esta é a fase com mais espaço para negociar o atraso e para revisar o contrato.</p>
  <h3>O banco já entrou com a ação</h3>
  <p>Comprovado o atraso, o juiz pode mandar apreender o veículo logo no início, sem ouvir antes o devedor. O STJ entende que a contestação só é analisada depois de cumprida a liminar (Tema 1.040), mas o processo já pode ser consultado para conferir a notificação, os valores e o contrato.</p>
  <h3>O veículo foi apreendido</h3>
  <p>Dois prazos começam a correr da apreensão:</p>
  <ul>
    <li><strong>5 dias</strong> para pagar a integralidade da dívida e receber o veículo de volta, livre do financiamento. Sem o pagamento, a propriedade passa ao credor, que pode vendê-lo.</li>
    <li><strong>15 dias</strong> para apresentar a defesa no processo. Ela pode ser apresentada mesmo por quem pagou, se tiver havido cobrança a mais.</li>
  </ul>
  <p>Por segurança, conte os cinco dias de forma corrida, incluindo fim de semana.</p>
  <h3>A notificação veio de um cartório</h3>
  <p>Desde a Lei 14.711/2023, se o contrato tiver cláusula expressa e em destaque, a cobrança e a apreensão podem ser feitas por cartório, sem ação judicial. Nesse caso:</p>
  <ul>
    <li>são <strong>20 dias</strong> da notificação para pagar ou apresentar documentos que mostrem que a cobrança é indevida, no todo ou em parte;</li>
    <li>depois da apreensão, são <strong>5 dias úteis</strong> para pagar a integralidade da dívida e reaver o bem;</li>
    <li>o devedor continua podendo levar a discussão à Justiça.</li>
  </ul>
  <p>O STF manteve esse procedimento, desde que respeitados a inviolabilidade do domicílio, o sigilo de dados e a proibição do uso privado da violência (ADIs 7.600, 7.601 e 7.608). Ainda há recurso pendente nessas ações.</p>

  <h2 id="defesa">O que se analisa na defesa</h2>
  <ul>
    <li><strong>A notificação:</strong> se foi enviada e se o endereço é o do contrato. Sem prova da mora, a busca e apreensão não se sustenta (Súmula 72 do STJ).</li>
    <li><strong>O contrato:</strong> juros, capitalização, tarifas e seguros embutidos.</li>
    <li><strong>O valor cobrado:</strong> parcelas já pagas, acordo em andamento e encargos sem previsão.</li>
    <li><strong>A venda do veículo:</strong> se houve prestação de contas e se sobrou valor a devolver.</li>
  </ul>
  <p>Se a ação for julgada improcedente e o veículo já tiver sido vendido, a lei prevê multa de 50% do valor originalmente financiado, atualizado, a favor do devedor, além de perdas e danos (art. 3º, §§ 6º e 7º, do Decreto-Lei 911/69).</p>
  <p>Nem todo caso tem defesa que devolva o veículo. A análise serve também para dizer isso com clareza e indicar se o melhor caminho é negociar.</p>

  <div class="checklist" id="documentos">
    <h2>O que ter em mãos</h2>
    <p>Nada precisa ser enviado na primeira mensagem. Os documentos são pedidos depois, só pelos canais oficiais do escritório.</p>
    <ul id="lista-apreensao">
      <li><b>Contrato de financiamento.</b> Se não tiver, o banco deve fornecer a cópia.</li>
      <li><b>Notificação recebida.</b> Carta, e-mail ou aviso do cartório, com a data.</li>
      <li><b>Comprovantes de pagamento.</b> Boletos e extratos das parcelas pagas.</li>
      <li><b>Mandado ou auto de apreensão, se houver.</b> Nele estão o número do processo e a data da apreensão.</li>
      <li><b>Propostas e conversas com o banco.</b> Mensagens, protocolos e acordos.</li>
    </ul>
    <p><button type="button" class="btn btn-claro" data-copiar="lista-apreensao" data-titulo="Documentos para a conversa sobre busca e apreensão de veículo">Copiar a lista</button> <span class="copiado" role="status"></span></p>
  </div>

  <h2 id="perguntas">Perguntas frequentes</h2>
  ${faqApreensao.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n  ")}
  <p><a class="btn" href="${ZAP}" target="_blank" rel="noopener">${iconeZap}Falar pelo WhatsApp</a></p>
  <p class="lei">Referências: Decreto-Lei 911/69, arts. 2º, 3º, 4º, 8º-B e 8º-C; Lei 14.711/2023; Súmula 72 do STJ; Temas Repetitivos 28, 722, 1.040, 1.132 e 1.279 do STJ; ADIs 7.600, 7.601 e 7.608 do STF. Conteúdo informativo, atualizado em 23 de dezembro de 2026. Cada caso depende da análise do contrato e do processo.</p>
</div></div></section>`,
};
