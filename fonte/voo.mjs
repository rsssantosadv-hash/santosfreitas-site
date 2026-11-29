// Página de destino para quem está no aeroporto (voo cancelado, atrasado, bagagem).
import { cenaVoo } from "./3d/voo-cena.mjs";
const ZAP_VOO = "https://wa.me/5571983387354?text=" +
  encodeURIComponent("Olá, Dr. Renan. Vim pela página de voos: estou com problema no meu voo e gostaria de orientação.");

const faqVoo = [
  ["Voo atrasado tem direito a indenização?",
   "O atraso, por si só, não garante indenização por dano moral: o STJ exige a prova de um prejuízo concreto, como perda de compromisso, de conexão ou longa espera sem assistência. Por isso os comprovantes reunidos no aeroporto fazem diferença."],
  ["A companhia pode negar hotel alegando mau tempo?",
   "A assistência material (comunicação, alimentação e hospedagem) é devida durante a espera, inclusive quando o atraso ou o cancelamento decorre de mau tempo. O que pode mudar é a discussão sobre indenização."],
  ["Em quanto tempo recebo o reembolso?",
   "Quando o passageiro escolhe o reembolso, a companhia deve fazê-lo em até 7 dias, contados da solicitação (Resolução ANAC 400/2016, art. 29)."],
];

export const voo = {
  arquivo: "voo-cancelado.html",
  js: ["js/voo-cena.js"],
  titulo: "Voo cancelado ou atrasado: o que fazer no aeroporto | Santos Freitas",
  descricao: "Passo a passo para quem está no aeroporto com voo cancelado, atrasado ou bagagem extraviada: assistência, reacomodação, reembolso e provas. Atendimento online.",
  schema: {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqVoo.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
  corpo: ({ iconeZap }) => `
<section class="cab-pagina"><div class="wrap">
  <p class="trilha"><a href="./">Início</a> / <a href="consumidor.html">Consumidor</a> / Voo cancelado</p>
  <h1>Voo cancelado ou atrasado? Veja o que fazer ainda no aeroporto</h1>
  <p>Os seus direitos começam a contar no balcão da companhia. O que você pede e guarda agora define o que poderá ser cobrado depois.</p>
  <p><a class="btn" href="${ZAP_VOO}" target="_blank" rel="noopener">${iconeZap}Orientação pelo WhatsApp</a></p>
</div></section>
${cenaVoo}
<section class="corpo"><div class="wrap"><div class="texto">
  <h2 id="passo-a-passo">Passo a passo no aeroporto</h2>
  <ol class="passos-voo">
    <li><h3>Peça a informação por escrito</h3><p>A companhia deve informar o motivo do atraso ou do cancelamento e a nova previsão. Peça no balcão a <strong>declaração de contingência</strong> (o documento em que a companhia atesta o atraso ou o cancelamento e o motivo) e tire foto do painel e das mensagens no aplicativo.</p></li>
    <li><h3>Exija a assistência durante a espera</h3><p>A partir de 1 hora de atraso, meios de comunicação; a partir de 2 horas, alimentação; a partir de 4 horas, hospedagem quando houver pernoite, com o transporte até o hotel (Resolução ANAC 400/2016, art. 27).</p></li>
    <li><h3>Escolha entre remarcar, ser reembolsado ou outra forma de viagem</h3><p>Em cancelamento, atraso de mais de 4 horas ou preterição de embarque, a escolha é sua: reacomodação no próximo voo, reembolso integral ou viagem por outro meio de transporte (art. 21).</p></li>
    <li><h3>Guarde todos os comprovantes</h3><p>Cartão de embarque, bilhete, notas de alimentação, transporte e hotel, e prints de conversas. Se perdeu compromisso, reunião, conexão ou diária, guarde a prova disso também.</p></li>
    <li><h3>Bagagem: registre antes de sair da área de desembarque</h3><p>Se a mala não chegou ou chegou danificada, faça no balcão da companhia o <strong>RIB, Registro de Irregularidade de Bagagem</strong> (também chamado de PIR), e guarde a via com o número.</p></li>
    <li><h3>Registre a reclamação</h3><p>Abra reclamação no consumidor.gov.br. O protocolo mostra que você tentou resolver e ajuda numa eventual ação.</p></li>
  </ol>

  <div class="checklist" id="documentos">
    <h2>Documentos para guardar</h2>
    <p>Esta é a lista que sustenta o pedido. Tire foto de tudo ainda no aeroporto e guarde num mesmo álbum do celular.</p>
    <ul>
      <li>Bilhete ou localizador da reserva e cartão de embarque.</li>
      <li>Declaração de contingência da companhia, com o motivo do atraso ou cancelamento (peça no balcão).</li>
      <li>Foto do painel de voos mostrando o horário e a situação do voo.</li>
      <li>Prints de e-mails, SMS e notificações do aplicativo da companhia.</li>
      <li>Notas fiscais e recibos de alimentação, transporte, hotel e compras de emergência.</li>
      <li>Comprovante de nova passagem, se precisou comprar outra.</li>
      <li>Prova do compromisso perdido: convite, agendamento, reserva de hotel, ingresso, conexão.</li>
      <li>Bagagem: RIB (Registro de Irregularidade de Bagagem) com número, etiqueta da mala e lista do conteúdo.</li>
      <li>Protocolo da reclamação no consumidor.gov.br e nomes de atendentes, se houver.</li>
    </ul>
  </div>

  <div class="destaque">
    <h2>Este conteúdo foi útil para você?</h2>
    <p>Se a sua situação é parecida, entre em contato. Envie pelo WhatsApp uma foto do cartão de embarque e um resumo do que aconteceu. O atendimento é online, com sigilo profissional, para passageiros de qualquer cidade.</p>
    <a class="btn" href="${ZAP_VOO}" target="_blank" rel="noopener">${iconeZap}Falar pelo WhatsApp</a>
  </div>

  <h2>Perguntas frequentes</h2>
  ${faqVoo.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n")}
  <p class="lei">Referências: Resolução ANAC 400/2016, arts. 21, 27 e 29; Código de Defesa do Consumidor, art. 14.</p>
</div></div></section>`,
};
