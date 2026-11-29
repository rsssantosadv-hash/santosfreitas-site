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

// Celular registrando: aparece no mesmo canto em todas as cenas.
const registra = `
  <g class="foto" transform="translate(286,214) scale(.95)">
    <rect class="t" x="0" y="0" width="22" height="38" rx="4"/>
    <rect class="t2" x="3.5" y="5" width="15" height="25" rx="2"/>
    <line class="t2" x1="8" y1="34" x2="14" y2="34"/>
    <g class="fl"><line x1="25" y1="4" x2="31" y2="0"/><line x1="26" y1="11" x2="33" y2="11"/><line x1="25" y1="18" x2="31" y2="22"/></g>
  </g>`;

const cenas = `
<g class="q" data-i="0">
  <rect class="t" x="44" y="92" width="216" height="150" rx="10"/>
  <line class="t2" x1="44" y1="122" x2="260" y2="122"/>
  <text x="56" y="114">SALVADOR  14:20</text>
  <line class="t2" x1="56" y1="146" x2="212" y2="146"/>
  <line class="t2" x1="56" y1="172" x2="184" y2="172"/>
  <rect class="ch" x="52" y="186" width="200" height="30" rx="6"/>
  <text class="forte" x="66" y="206">ATRASADO</text>
  <line class="t" x1="152" y1="242" x2="152" y2="266"/>
  <line class="t" x1="124" y1="266" x2="180" y2="266"/>
  ${registra}
</g>
<g class="q" data-i="1">
  <rect class="t" x="36" y="198" width="196" height="56" rx="8"/>
  <line class="t2" x1="36" y1="216" x2="232" y2="216"/>
  <rect class="t2" x="52" y="162" width="38" height="28" rx="3"/>
  <line class="t2" x1="71" y1="190" x2="71" y2="198"/>
  <line class="t2" x1="92" y1="130" x2="104" y2="130"/>
  <line class="t2" x1="84" y1="150" x2="104" y2="150"/>
  <line class="t2" x1="92" y1="170" x2="104" y2="170"/>
  <g transform="rotate(-7 166 150)">
    <rect class="t" x="110" y="104" width="112" height="92" rx="6"/>
    <line class="t2" x1="124" y1="126" x2="208" y2="126"/>
    <line class="t2" x1="124" y1="144" x2="208" y2="144"/>
    <text x="124" y="186">DECLARAÇÃO</text>
    <circle class="t" cx="196" cy="166" r="13"/>
    <path class="t" d="M191 166l4 4 7-8"/>
  </g>
  <path class="t" d="M238 146l10 9-10 9"/>
  ${registra}
</g>
<g class="q" data-i="2">
  <rect class="t" x="36" y="202" width="204" height="52" rx="8"/>
  <line class="t2" x1="36" y1="220" x2="240" y2="220"/>
  <rect class="t" x="112" y="120" width="38" height="12" rx="3"/>
  <path class="t" d="M116 136h30l-6 66h-18z"/>
  <line class="t" x1="136" y1="120" x2="144" y2="100"/>
  <path class="t" d="M166 202h46l-23-40z"/>
  <line class="t2" x1="176" y1="184" x2="202" y2="184"/>
  <rect class="ch" x="38" y="134" width="72" height="30" rx="4"/>
  <text class="forte" x="51" y="153">LANCHE</text>
  <circle class="viz" cx="38" cy="149" r="5"/>
  <circle class="viz" cx="110" cy="149" r="5"/>
  <path class="t" d="M226 104h40v62l-8-6-6 6-6-6-6 6-6-6-8 6z"/>
  <line class="t2" x1="234" y1="122" x2="258" y2="122"/>
  <line class="t2" x1="234" y1="138" x2="250" y2="138"/>
  ${registra}
</g>
<g class="q" data-i="3">
  <path class="viz" d="M78 118h180l-16 22H94z"/>
  <path class="t" d="M78 118h180l-16 22H94z"/>
  <rect class="t" x="90" y="140" width="156" height="114"/>
  <rect class="viz" x="108" y="158" width="30" height="26"/>
  <rect class="viz" x="153" y="158" width="30" height="26"/>
  <rect class="viz" x="198" y="158" width="30" height="26"/>
  <rect class="t" x="146" y="198" width="44" height="56" rx="3"/>
  <rect class="ch" x="122" y="84" width="92" height="26" rx="4"/>
  <text class="forte" x="146" y="102">HOTEL</text>
  <rect class="t" x="40" y="212" width="34" height="30" rx="4"/>
  <path class="t" d="M50 212v-8h14v8"/>
  <line class="t2" x1="30" y1="254" x2="264" y2="254"/>
  ${registra}
</g>
<g class="q" data-i="4">
  <rect class="t" x="104" y="76" width="112" height="190" rx="14"/>
  <rect class="t2" x="114" y="92" width="92" height="148" rx="6"/>
  <rect class="viz" x="122" y="100" width="36" height="32"/>
  <rect class="viz" x="164" y="100" width="36" height="32"/>
  <rect class="viz" x="122" y="140" width="36" height="32"/>
  <rect class="viz" x="164" y="140" width="36" height="32"/>
  <rect class="viz" x="122" y="180" width="36" height="32"/>
  <rect class="viz" x="164" y="180" width="36" height="32"/>
  <line class="t2" x1="148" y1="252" x2="172" y2="252"/>
  <circle class="ch" cx="238" cy="232" r="22"/>
  <path class="ok" d="M228 232l7 8 14-16"/>
</g>`;

export const cenaVoo = `
<section class="voo-cena"><div class="wrap">
  <div class="cena-texto">
    <h2>A espera, hora a hora</h2>
    <p class="intro">O relógio do aeroporto define o que a companhia deve a você, e a foto que você tira agora é o que sustenta o pedido depois. Role a página e acompanhe.</p>
  </div>
  <div class="palco">
      <svg viewBox="0 0 360 300" role="img" aria-label="Ilustração do passageiro no aeroporto ao longo da espera">
        <path id="rota" class="rota" d="M16 38C96 6 150 60 214 34S318 6 346 40"/>
        <g id="portas"></g>
        <g id="aviao"><path d="M12 0L-8 8L-3 0L-8-8Z"/></g>
        ${cenas}
      </svg>
  </div>
  <ol class="paradas">
    ${paradas.map(([t, p, r, h]) => `<li class="parada"><h3>${t}</h3><p>${p}</p><p class="registro">${camera}<span>Registre: ${r}.</span></p><span class="marca-hora">${h}</span></li>`).join("\n    ")}
  </ol>
  <p class="lei-cena">Prazos da Resolução ANAC 400/2016, arts. 21 e 27. Cada caso depende dos fatos e dos documentos.</p>
</div></section>`;
