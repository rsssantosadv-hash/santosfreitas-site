// Política de Privacidade (LGPD). O e-mail vem do build (email.txt).
export const privacidade = (email) => ({
  arquivo: "privacidade.html",
  titulo: "Política de Privacidade | Santos Freitas",
  descricao: "Como os dados de quem entra em contato são tratados, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).",
  corpo: () => `
<section class="cab-pagina"><div class="wrap">
  <p class="trilha"><a href="./">Início</a> / Privacidade</p>
  <h1>Política de Privacidade</h1>
  <p>Como tratamos os dados de quem visita o site e de quem entra em contato.</p>
</div></section>
<section class="corpo"><div class="wrap"><div class="texto">
  <h2>Quem é o responsável</h2>
  <p>O responsável pelo tratamento dos dados é Renan da Silva Santos Freitas, advogado inscrito na OAB/BA sob o nº 77.567, com atuação em Salvador/BA.</p>

  <h2>O que o site coleta</h2>
  <p>A navegação no site não exige cadastro. Sem a sua autorização no aviso de cookies, nenhum cookie de estatística ou de medição de anúncio é usado. O serviço de hospedagem registra, por segurança, dados técnicos de acesso, como o endereço IP e o navegador utilizado.</p>

  <h2>Agendamento de conversa</h2>
  <p>Na página <a href="agendar.html">Agendar uma conversa</a>, a marcação é feita na agenda do escritório, pela ferramenta de agendamento do Google Agenda. Para reservar um horário são pedidos <strong>nome, e-mail, telefone e o assunto</strong>, e é oferecido um campo opcional para um resumo breve do que aconteceu.</p>
  <p>Esses dados são usados apenas para confirmar o horário, enviar o link da videochamada e preparar o atendimento. Ficam registrados na agenda e na caixa de e-mail do escritório, protegidos pelo sigilo profissional do advogado (Lei 8.906/94, art. 7º, II e XIX), e não são usados para publicidade nem repassados a terceiros.</p>
  <p>O formulário não pede e não deve receber senha, dado bancário, número de documento ou informação de saúde. Se você enviar um desses dados por engano, avise pelo WhatsApp do escritório para que seja apagado.</p>
  <p>Marcações que não resultem em contratação são descartadas depois de concluído o atendimento, salvo quando houver obrigação legal de manter o registro.</p>
  <h2>Cookies de estatística e medição de anúncios</h2>
  <p>Somente se você clicar em Aceitar no aviso de cookies, o site usa o Google Analytics para medir visitas de forma agregada: quantas pessoas acessaram, de qual cidade ou estado, por qual página e de qual origem (busca, Instagram, link direto). Com a mesma autorização, o Google Ads recebe a informação de que um clique em anúncio do escritório resultou em visita ou em clique no botão do WhatsApp. O conteúdo da conversa, o nome e o telefone não são enviados. Não há anúncio personalizado nem remarketing, que é a exibição de anúncios a quem já visitou o site. Se você recusar, nada disso é registrado. Para mudar a escolha, apague os dados deste site no seu navegador.</p>

  <h2>Ferramentas de acessibilidade</h2>
  <p>Os ajustes do painel de acessibilidade ficam guardados somente no seu navegador. A leitura em voz alta usa a voz do seu aparelho ou do seu navegador. A tradução em Libras usa o VLibras, serviço do governo federal, carregado do endereço vlibras.gov.br apenas se você clicar no botão; nesse caso, o serviço recebe dados técnicos de acesso, como o endereço IP, e o texto a traduzir.</p>

  <h2>Quando você entra em contato</h2>
  <p>Ao escrever pelo WhatsApp ou por e-mail, você nos envia dados como nome, telefone, relato do caso e documentos. Eles são usados apenas para analisar o seu caso, responder ao seu contato e, se houver contratação, prestar o serviço jurídico.</p>
  <p>Todas as informações estão protegidas pelo sigilo profissional do advogado (Lei 8.906/94, art. 7º, II e XIX, e Código de Ética e Disciplina da OAB). Os dados não são vendidos nem compartilhados com terceiros, salvo quando necessário para a própria defesa do seu direito, como no protocolo de documentos no processo.</p>

  <h2>Por quanto tempo guardamos</h2>
  <p>Pelo tempo necessário para atender ao contato e prestar o serviço, e depois pelo prazo exigido para cumprir obrigações legais e para a defesa em eventual processo.</p>

  <h2>Seus direitos</h2>
  <p>A Lei Geral de Proteção de Dados (Lei 13.709/2018, art. 18) garante a você, entre outros direitos, confirmar se tratamos seus dados, acessá-los, corrigi-los e pedir a eliminação daqueles que não precisem ser mantidos por obrigação legal.${email ? ` Para exercer esses direitos, escreva para <a href="mailto:${email}">${email}</a>.` : ""}</p>

  <p class="lei">Última atualização: novembro de 2026.</p>
</div></div></section>`,
});
