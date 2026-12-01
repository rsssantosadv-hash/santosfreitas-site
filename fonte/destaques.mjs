// Destaques de leitura: trechos que o leitor precisa guardar, marcados em dourado.
// O texto da página não muda; aqui só se aponta o trecho. "*" no começo marca todas as ocorrências.
// Se o texto da página for reescrito e o trecho sumir, o build avisa.
const trechos = {
  "voo-cancelado.html": ["*declaração de contingência", "não saia sem ela", "nota fiscal de tudo o que você pagou", "vale mesmo quando o atraso vem do mau tempo", "a partir de 2 horas, alimentação", "a partir de 4 horas, hospedagem", "a escolha é sua", "RIB, Registro de Irregularidade de Bagagem", "RIB (Registro de Irregularidade de Bagagem)", "guarde a via com o número", "consumidor.gov.br", "prova de um prejuízo concreto", "em até 7 dias"],
  "consumidor.html": ["receber em dobro o que pagou a mais", "o dano moral dispensa prova do abalo", "extrato de empréstimos e o contrato", "trinta dias para consertar o produto", "sete dias para desistir sem justificativa", "inverter o ônus da prova", "cinco anos a partir do conhecimento do dano", "não cobra custas"],
  "bancario.html": ["a suspensão dos descontos", "quando não houve informação clara", "respondem pelos danos causados por fraudes", "boletim de ocorrência e a contestação no banco", "extrato de empréstimos consignados", "guarde os protocolos", "decisão de urgência"],
  "plano-de-saude.html": ["depois de 24 horas da contratação", "a negativa por escrito", "Peça a negativa por escrito"],
  "familia.html": ["medidas protetivas de urgência", "em cartório, por escritura pública", "Não existe percentual fixo na lei", "segredo de justiça"],
  "violencia-domestica.html": ["ligue 190", "pelo 180", "medidas protetivas de urgência", "independentemente de existir inquérito policial ou processo criminal", "mensagens, áudios, fotos, testemunhas e atendimentos médicos"],
  "penal.html": ["até seis meses a contar do dia em que ela soube quem é o autor", "pena máxima de até dois anos", "assistente de acusação"],
  "trabalhista.html": ["receber tudo como se tivesse sido dispensado sem justa causa", "antes de deixar o emprego", "prova da falta, proporcionalidade e punição imediata", "multa equivalente a um salário do empregado", "acréscimo de 50%", "mensagens, e-mails e áudios, nomes de colegas que presenciaram", "até dois anos depois do fim do contrato", "últimos cinco anos"],
  "transito.html": ["desde a primeira notificação", "anote o prazo impresso na notificação", "não tem efeito suspensivo", "o valor é devolvido"],
  "cumprimento-de-sentenca.html": ["15 dias", "multa de 10% e honorários de 10%", "penhora", "multa diária"],
  "imobiliario-e-condominio.html": ["os limites do que a construtora pode reter", "prestar contas à assembleia todos os anos"],
  "artigo-eca-protecao-digital.html": ["Basta a suspeita", "nenhum adulto de bem precisa de segredo com uma criança", "sem ordem do juiz", "não deve ser copiada nem repassada"],
  "artigo-13-salario-imposto-de-renda.html": ["o imposto é zero", "A contribuição ao INSS continua a ser descontada", "confira a linha do IRRF"],
  "artigo-golpe-no-pix-med.html": ["até 80 dias da transferência", "Avise o banco assim que perceber o golpe"],
  "artigo-devolucao-em-dobro-tema-929.html": ["não depende da intenção de quem cobrou", "indício suficiente para o pedido em dobro", "engano justificável", "Protocolo, e-mail ou mensagem da reclamação"],
  "artigo-confirmadv.html": ["Evite links recebidos na conversa", "até 5 minutos para responder", "Enquanto não houver confirmação, não pague"],
  "artigo-golpe-do-falso-advogado.html": ["pelo número que você já tinha", "ConfirmADV", "Avise o banco na hora"],
};
const PULA = /^(h[1-4]|a|summary|svg|script|style|button|aside|figcaption|mark)$/;

export function destaca(html, arquivo) {
  for (const bruto of trechos[arquivo] || []) {
    const todas = bruto[0] === "*", alvo = todas ? bruto.slice(1) : bruto;
    const re = new RegExp(alvo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
    let fora = 0, n = 0;
    html = html.split(/(<[^>]+>)/).map((p) => {
      const m = /^<(\/?)([a-z][a-z0-9]*)/i.exec(p);
      if (m) { if (PULA.test(m[2].toLowerCase()) && !p.endsWith("/>")) fora += m[1] ? -1 : 1; return p; }
      if (fora > 0) return p;
      return p.replace(re, (x) => (todas || n === 0 ? (n++, `<mark>${x}</mark>`) : x));
    }).join("");
    if (!n) console.warn(`destaque não encontrado em ${arquivo}: ${alvo}`);
  }
  return html;
}
