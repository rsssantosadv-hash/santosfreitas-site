// Página de agendamento da conversa por vídeo.
// O endereço de reservas é do Google Agenda do escritório; a reserva cai direto na agenda.
export const AGENDA = "https://calendar.google.com/calendar/appointments/schedules/" +
  "AcZssZ3eKctLQ1Bb9doDMpG8UPXFl3QFJhFiOnrm6DPQV4sBp9aoVGcx0GqgxWxbqaXGcQdgN7SGM5PI?gv=true";

export const agendar = {
  arquivo: "agendar.html",
  titulo: "Agendar uma conversa | Santos Freitas",
  descricao: "Escolha um horário para conversar por vídeo com o advogado. Terças e quintas, das 14h às 17h, 45 minutos, com link enviado por e-mail.",
  corpo: ({ ZAP, iconeZap }) => `
<section class="cab-pagina"><div class="wrap">
  <p class="trilha"><a href="./">Início</a> / Agendar uma conversa</p>
  <h1>Agendar uma conversa</h1>
  <p>Escolha um horário livre na agenda e receba o link da videochamada por e-mail. São 45 minutos, às terças e quintas, das 14h às 17h (horário de Brasília). A primeira conversa com um novo cliente não é cobrada.</p>
  <p><a class="btn" href="${AGENDA}" target="_blank" rel="noopener">Escolher um horário</a></p>
</div></section>
<section class="corpo"><div class="wrap"><div class="texto">
  <h2>Como funciona</h2>
  <ol class="passos-voo">
    <li><h3>Você escolhe o horário</h3><p>A agenda mostra apenas os horários realmente livres. Se um horário sumir, é porque já foi reservado.</p></li>
    <li><h3>Preenche o essencial</h3><p>Nome, e-mail, telefone e o assunto. Há um espaço opcional para um resumo curto do que aconteceu, que ajuda a aproveitar melhor os 45 minutos.</p></li>
    <li><h3>Recebe a confirmação por e-mail</h3><p>A confirmação chega no endereço informado. É por isso que o e-mail precisa ser o seu, de verdade.</p></li>
    <li><h3>Entra pelo link na hora marcada</h3><p>O link do Google Meet é gerado para a sua reunião e chega junto da confirmação. Basta um celular ou computador com internet.</p></li>
  </ol>

  <div class="checklist">
    <h2>O que separar antes</h2>
    <p>Nada disso é obrigatório, mas adianta muito a conversa.</p>
    <ul>
      <li>Um resumo do que aconteceu, com as datas.</li>
      <li>Contrato, faturas, extratos, boletos ou e-mails ligados ao caso.</li>
      <li>Prints de conversas, protocolos de atendimento e números de reclamação.</li>
      <li>Se já existe processo, o número dele.</li>
    </ul>
  </div>

  <h2>Sobre os seus dados</h2>
  <p>O formulário pede nome, e-mail, telefone e o assunto, e deixa um espaço opcional para você contar em poucas linhas o que aconteceu. Isso serve para o advogado chegar à conversa já situado.</p>
  <p><strong>Não escreva senha, dado bancário, número de documento nem informação de saúde nesse formulário.</strong> Nada disso é necessário para marcar a conversa. Documentos e detalhes são tratados na própria reunião ou pelos canais do escritório, protegidos pelo sigilo profissional do advogado.</p>
  <p>A reserva é feita na agenda do escritório, hospedada no Google. Quem vê os seus dados é o advogado. Para entender como são tratados, leia a <a href="privacidade.html">Política de Privacidade</a>.</p>
  <p class="lei">Confira sempre o endereço do site antes de agendar: o canal oficial é <strong>santosfreitas.adv.br</strong> e o WhatsApp (71) 98338-7354. O escritório não pede senha, código de aplicativo, PIX ou pagamento por link para marcar uma conversa.</p>

  <div class="destaque">
    <h2>Prefere falar antes?</h2>
    <p>Se a sua dúvida é rápida, ou se você precisa de um horário fora dessas janelas, escreva pelo WhatsApp com um breve relato.</p>
    <a class="btn" href="${ZAP}" target="_blank" rel="noopener">${iconeZap}Falar pelo WhatsApp</a>
  </div>
</div></div></section>`,
};
