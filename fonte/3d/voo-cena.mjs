// Seção "A espera, hora a hora" da página de voo (prévia).
// Os prazos seguem o que já está escrito na página: Resolução ANAC 400/2016, arts. 21 e 27.
const camera = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h4l1.5-2.5h7L17 8h4v12H3z"/><circle cx="12" cy="13.5" r="3.6"/></svg>`;

const paradas = [
  ["O painel muda para atrasado",
   "O relógio começa a correr no momento em que a companhia anuncia o atraso ou o cancelamento. Guarde também as mensagens do aplicativo e do e-mail.",
   "foto do painel mostrando o seu voo, o horário e a situação",
   "No momento do atraso"],
  ["Vá ao balcão e pegue a declaração",
   "A declaração de contingência é o documento em que a companhia atesta o atraso ou o cancelamento e o motivo. Peça no balcão e não saia sem ela: é a prova que a companhia costuma não repetir depois. A partir de uma hora de espera, ela também deve oferecer meios de comunicação.",
   "foto da declaração, do cartão de embarque e do balcão de atendimento",
   "A partir de 1 hora"],
  ["A alimentação é da companhia",
   "Voucher, refeição ou lanche, conforme o horário. Se você mesmo pagar, o valor pode ser cobrado depois.",
   "foto do voucher recebido e nota fiscal de tudo o que você pagou",
   "A partir de 2 horas"],
  ["Hospedagem e transporte até o hotel",
   "Havendo necessidade de pernoite, a companhia paga a hospedagem e o traslado de ida e volta. A obrigação vale mesmo quando o atraso vem do mau tempo.",
   "foto do comprovante do hotel, do transporte e do recibo de quem pagou",
   "A partir de 4 horas"],
  ["A escolha passa a ser sua",
   "Em cancelamento, atraso de mais de quatro horas ou preterição de embarque, você escolhe entre remarcar, receber o reembolso integral ou viajar por outro meio.",
   "guarde tudo num mesmo álbum do celular, antes de apagar qualquer coisa",
   "Depois da espera"],
];

const fotos = [
  ["painel", "Passageiro diante do painel de voos do aeroporto"],
  ["balcao", "Atendente entrega um documento ao passageiro no balcão"],
  ["alimentacao", "Lanche, café e nota fiscal na mesa, com o avião ao fundo"],
  ["hotel", "Recepção de hotel à noite, com a mala do passageiro"],
  ["escolha", "Passageiro com celular e cartão de embarque vê um avião decolar"],
];

export const cenaVoo = `
<section class="voo-cena"><div class="wrap">
  <div class="cena-texto">
    <h2>A espera, hora a hora</h2>
    <p class="intro">O relógio do aeroporto define o que a companhia deve a você, e a foto que você tira agora é o que sustenta o pedido depois. Role a página e acompanhe.</p>
  </div>
  <div class="palco">
      <svg viewBox="0 0 360 76" aria-hidden="true">
        <path id="rota" class="rota" d="M16 38C96 6 150 60 214 34S318 6 346 40"/>
        <g id="portas"></g>
        <g id="aviao"><path d="M12 0L-8 8L-3 0L-8-8Z"/></g>
      </svg>
      <div class="fotos">${fotos.map(([f, alt], i) => `<img class="q" data-i="${i}" src="img/aeroporto/${f}.webp" alt="${alt}" width="1200" height="896"${i ? ' loading="lazy"' : ""}>`).join("")}</div>
  </div>
  <ol class="paradas">
    ${paradas.map(([t, p, r, h]) => `<li class="parada"><h3>${t}</h3><p>${p}</p><p class="registro">${camera}<span>Registre: ${r}.</span></p><span class="marca-hora">${h}</span></li>`).join("\n    ")}
  </ol>
  <p class="lei-cena">Prazos da Resolução ANAC 400/2016, arts. 21 e 27. Cada caso depende dos fatos e dos documentos.</p>
</div></section>`;
