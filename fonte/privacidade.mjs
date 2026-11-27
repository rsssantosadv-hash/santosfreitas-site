// Política de Privacidade (LGPD). O e-mail vem do build (email.txt).
export const privacidade = (email) => ({
  arquivo: "privacidade.html",
  titulo: "Política de Privacidade | Santos Freitas",
  descricao: "Como os dados de quem entra em contato são tratados, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).",
  corpo: () => `
<section class="cab-pagina"><div class="wrap">
  <p class="trilha"><a href="index.html">Início</a> / Privacidade</p>
  <h1>Política de Privacidade</h1>
  <p>Como tratamos os dados de quem visita o site e de quem entra em contato.</p>
</div></section>
<section class="corpo"><div class="wrap"><div class="texto">
  <h2>Quem é o responsável</h2>
  <p>O responsável pelo tratamento dos dados é Renan da Silva Santos Freitas, advogado inscrito na OAB/BA sob o nº 77.567, com atuação em Salvador/BA.</p>

  <h2>O que o site coleta</h2>
  <p>Este site não tem formulários, não exige cadastro e não usa cookies de publicidade. O serviço de hospedagem registra, por segurança, dados técnicos de acesso, como o endereço IP e o navegador utilizado.</p>
  <h2>Cookies de estatística</h2>
  <p>Somente se você clicar em Aceitar no aviso de cookies, o site usa o Google Analytics para medir visitas de forma agregada: quantas pessoas acessaram, de qual cidade ou estado, por qual página e de qual origem (busca, Instagram, link direto). Esses dados não são usados para anúncios. Se você recusar, nada é registrado. Para mudar a escolha, apague os dados deste site no seu navegador.</p>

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
