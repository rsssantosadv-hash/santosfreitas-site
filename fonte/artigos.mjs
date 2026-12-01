// Notícias e artigos. Para publicar um texto novo, acrescentar um item no começo da lista "textos"
// e rodar node fonte/build.mjs: a página, a lista, a chamada da inicial e o mapa saem sozinhos.
// tipo: "Notícia" (fato com data) ou "Artigo" (orientação). Só entra texto com fonte conferida.
const textos = [
  {
    arquivo: "artigo-eca-protecao-digital.html", tipo: "Artigo", data: "2026-12-01", area: ["familia.html", "Família"],
    titulo: "Na tela não existe portão: o dever de quem cuida de crianças",
    resumo: "O que o ECA e o ECA Digital exigem de famílias, escolas, clubes e igrejas, o que mudou em agosto de 2026 e onde pedir ajuda em todo o Brasil.",
    corpo: `
<p>No portão da escola, do clube ou da igreja, um adulto confere quem entra. Na tela não existe portão. Qualquer pessoa chega até a criança, com o nome e a idade que quiser inventar.</p>
<h2>Quem tem o dever de proteger</h2>
<p>O Estatuto da Criança e do Adolescente (ECA) divide esse dever entre a família, a comunidade, a sociedade e o poder público (art. 4º). Quem cuida de criança por cargo, função, ofício, ministério, profissão ou ocupação também responde pela comunicação ao Conselho Tutelar de suspeitas ou casos de crime contra ela (art. 70-B, parágrafo único). Entram aí professores, treinadores, monitores e líderes religiosos, inclusive os voluntários que exercem essa função.</p>
<p>Basta a suspeita para comunicar o Conselho Tutelar. Deixar de comunicar à autoridade pública a prática de violência contra criança ou adolescente é crime, com detenção de seis meses a três anos (Lei 14.344/2022, art. 26).</p>
<h2>O aliciamento tem etapas</h2>
<p>O aliciador costuma procurar a criança mais sozinha. Elogia, dá presentes dentro do jogo e leva a conversa para o privado. Depois pede segredo. A foto vem por último, e com ela a ameaça de mostrar tudo aos pais. Ceder não encerra a chantagem, e a culpa nunca é da criança.</p>
<p>Uma frase ajuda a ensinar em casa: nenhum adulto de bem precisa de segredo com uma criança.</p>
<h2>Os nomes que você vai ouvir</h2>
<ul>
<li><strong>Grooming:</strong> o aliciamento descrito acima. O crime existe na conversa, ainda que não haja encontro (ECA, art. 241-D).</li>
<li><strong>Nude:</strong> foto íntima enviada por mensagem. Se a imagem de criança ou adolescente tem finalidade sexual, quem repassa pode responder pelo art. 241-A, e quem guarda, pelo art. 241-B.</li>
<li><strong>Sextorsão:</strong> ameaça de divulgar a imagem para conseguir outra foto, um encontro ou dinheiro. Quando o objetivo é dinheiro, pode haver também extorsão (Código Penal, art. 158).</li>
<li><strong>Cyberbullying:</strong> humilhação repetida em grupo, jogo ou rede social. É crime, com reclusão de dois a quatro anos e multa, se não houver crime mais grave (Código Penal, art. 146-A, parágrafo único).</li>
<li><strong>Fraping:</strong> pegar o celular ou a conta de outra pessoa e postar como se fosse ela. Conforme o caso, pode haver invasão de dispositivo ou falsa identidade (Código Penal, arts. 154-A e 307).</li>
<li><strong>Deepfake:</strong> montagem que troca rosto, corpo ou voz com inteligência artificial. A montagem sexual com criança ou adolescente é crime (ECA, art. 241-C).</li>
<li><strong>Loot box:</strong> a caixa de recompensa dos jogos, comprada sem saber o que vem dentro.</li>
</ul>
<p>Se o autor é adolescente, a lei fala em ato infracional, com medida socioeducativa (ECA, arts. 103 e 112). Antes dos 12 anos, aplicam-se medidas de proteção (art. 105).</p>
<h2>O que mudou em agosto de 2026</h2>
<p>A Lei 15.487/2026, em vigor desde 7 de agosto, alterou os crimes do ECA. As penas novas só valem para fatos praticados a partir dessa data.</p>
<ul>
<li>Aliciar, por qualquer meio, menor de 14 anos para ato libidinoso: reclusão de três a cinco anos e multa, com aumento quando o autor usa perfil falso, jogo online, rede social ou aplicativo de mensagens (art. 241-D).</li>
<li>Divulgar imagem de violência sexual contra criança ou adolescente: reclusão de quatro a dez anos e multa (art. 241-A).</li>
<li>Guardar ou pedir esse material: reclusão de três a seis anos e multa (art. 241-B).</li>
<li>Montar imagem desse tipo, até com inteligência artificial: reclusão de três a cinco anos e multa (art. 241-C).</li>
</ul>
<h2>O que as plataformas já devem fazer</h2>
<p>O ECA Digital (Lei 15.211/2025) vale desde 17 de março de 2026 para aplicativos, jogos e redes que crianças e adolescentes usam ou provavelmente vão usar. Para acesso a conteúdo proibido a menores de 18 anos, a declaração do usuário não basta como prova da idade (art. 9º). Nas redes sociais, a conta de quem tem até 16 anos fica ligada à de um responsável (art. 24), e os pais devem ter ferramentas para limitar o uso e as compras (art. 18). Nos jogos dirigidos a esse público ou que ele provavelmente vai acessar, a caixa de recompensa é proibida (art. 20).</p>
<p>A vítima ou a família pode pedir à plataforma a retirada do conteúdo sem ordem do juiz (art. 29). O pedido precisa identificar o conteúdo e quem o faz. A Agência Nacional de Proteção de Dados (ANPD) fiscaliza a lei e recebe denúncias em sua página.</p>
<h2>Sinais de atenção</h2>
<p>Isolamento repentino, segredo com o celular, presente sem explicação, medo de uma pessoa ou de um lugar. Nas crianças pequenas, também o comportamento sexual que não combina com a idade e a volta a hábitos de quando eram menores. Um sinal sozinho não prova nada, mas merece atenção.</p>
<h2>Se a criança contar</h2>
<ol>
<li>Pare o que está fazendo e ouça com calma.</li>
<li>Diga que ela fez bem em contar.</li>
<li>Não interrogue a criança nem procure o suspeito.</li>
<li>Anote as palavras dela, com data e hora.</li>
<li>Comunique o Conselho Tutelar e a família, se ela não estiver envolvida.</li>
</ol>
<p>Não apague a conversa. Anote o perfil e o endereço da página. Imagem íntima de criança não deve ser copiada nem repassada, nem para provar o crime. Leve o aparelho à polícia.</p>
<h2>Onde pedir ajuda em qualquer cidade do país</h2>
<ul>
<li>190, se há risco imediato.</li>
<li>Disque 100, que atende 24 horas.</li>
<li>Conselho Tutelar do município onde a criança mora. A prefeitura informa o endereço e o plantão.</li>
<li>Delegacia de polícia, de preferência a especializada em crianças e adolescentes, onde houver.</li>
<li><a href="https://new.safernet.org.br/denuncie" target="_blank" rel="noopener">SaferNet Brasil</a>, para denunciar página ou perfil com violência sexual contra criança.</li>
<li><a href="https://takeitdown.ncmec.org" target="_blank" rel="noopener">Take It Down</a>, para pedir a retirada de imagem íntima feita antes dos 18 anos. A imagem não é enviada: o site gera um código no próprio aparelho, e as plataformas participantes usam esse código para localizá-la.</li>
</ul>`,
    fontes: "ECA (Lei 8.069/1990), arts. 4º, 70-B, 103, 105, 112 e 241-A a 241-E, com a redação da Lei 15.487/2026, na versão atualizada da Câmara dos Deputados; Código Penal, arts. 146-A, 154-A, 158 e 307; Lei 14.344/2022, art. 26; Lei 15.211/2025 (ECA Digital), arts. 9º, 18, 20, 24 e 29; ANPD, página do ECA Digital.",
  },
  {
    arquivo: "artigo-devolucao-em-dobro-tema-929.html", tipo: "Notícia", data: "2026-11-30", area: ["consumidor.html", "Consumidor"],
    titulo: "Cobrança indevida: STJ define quando a devolução é em dobro",
    resumo: "No Tema 929, o tribunal dispensou a prova de má-fé. Vale se a conduta do fornecedor contrariou a boa-fé objetiva.",
    corpo: `
<h2>O que foi decidido</h2>
<p>A Corte Especial do Superior Tribunal de Justiça julgou o Tema Repetitivo 929 em 15 de setembro de 2026, no REsp 1.963.770/CE, relator o ministro Humberto Martins. O acórdão foi publicado em 3 de novembro. A devolução em dobro do art. 42, parágrafo único, do Código de Defesa do Consumidor não depende da intenção de quem cobrou: basta que a cobrança indevida seja contrária à boa-fé objetiva.</p>
<h2>O papel da reclamação</h2>
<p>A omissão ou a recusa do fornecedor diante da irregularidade da cobrança é indício suficiente para o pedido em dobro. A tese dá como exemplo a resposta a um pedido informal e prévio do consumidor. No processo, é o fornecedor que deve demonstrar que não agiu de forma desleal ou descuidada.</p>
<h2>Quando não é em dobro</h2>
<p>Há engano justificável, e a dobra não se aplica, em duas situações: se os tribunais divergiam sobre o objeto daquela cobrança ou se a cláusula em que ela se baseava só depois foi declarada nula.</p>
<h2>O que guardar</h2>
<ul>
<li>Fatura ou extrato com a cobrança e comprovante do pagamento, porque a lei fala no valor pago em excesso.</li>
<li>Protocolo, e-mail ou mensagem da reclamação, com a data.</li>
<li>Resposta da empresa ou prova de que ela não respondeu.</li>
</ul>
<p>Até 11 de novembro de 2026, a página do STJ não registrava o trânsito em julgado, de modo que a decisão ainda pode ser objeto de recurso.</p>`,
    fontes: "STJ, Precedentes Qualificados, Tema Repetitivo 929 (REsp 1.963.770/CE), página atualizada em 11/11/2026; Código de Defesa do Consumidor, art. 42, parágrafo único.",
  },
  {
    arquivo: "artigo-confirmadv.html", tipo: "Artigo", data: "2026-11-30", area: ["penal.html", "Penal"],
    titulo: "ConfirmADV: como saber se quem chamou é mesmo advogado",
    resumo: "A plataforma da OAB pede a confirmação ao próprio profissional, que tem cinco minutos para responder. Veja o passo a passo.",
    corpo: `
<h2>O que é</h2>
<p>O ConfirmADV é o site da OAB Nacional que confirma a identidade de advogados. Foi lançado em 29 de abril de 2025, na campanha contra o golpe do falso advogado, e usa os dados do Cadastro Nacional dos Advogados (CNA).</p>
<p class="acao-fonte"><a class="btn" href="https://confirmadv.oab.org.br" target="_blank" rel="noopener">Abrir o ConfirmADV da OAB</a></p>
<h2>Passo a passo</h2>
<ol>
<li>Peça a quem fez o contato o número da OAB, o estado da inscrição e o e-mail.</li>
<li>Digite confirmadv.oab.org.br no navegador ou use o botão desta página. Evite links recebidos na conversa.</li>
<li>Preencha os dados do advogado e o seu nome. O e-mail pedido é o que o profissional tem no CNA, e é para ele que vai o pedido de confirmação.</li>
<li>Aguarde: o profissional tem até 5 minutos para responder.</li>
</ol>
<h2>Como ler o resultado</h2>
<p>Se o advogado responder no prazo, você recebe a confirmação. Se o tempo passar sem resposta, os dois são avisados de que a verificação não foi concluída. Isso pode ocorrer só porque o profissional estava em audiência. Enquanto não houver confirmação, não pague e ligue para o número que você já tinha.</p>
<h2>Um ano de uso</h2>
<p>Segundo balanço da OAB de 29 de abril de 2026, o primeiro ano teve 32.318 pedidos, dos quais 22.685 confirmados. Os 9.633 restantes incluem tentativas sem conclusão e dados incorretos, por isso o número não equivale a golpes descobertos. Na Bahia, o lançamento da campanha registrou 367 denúncias desde abril de 2023.</p>
<h2>Se for golpe</h2>
<p>Guarde os prints, registre boletim de ocorrência e denuncie em fiscalizacao.oab.org.br. Se já pagou, avise o banco e peça a devolução pelo <a href="artigo-golpe-no-pix-med.html">MED do Pix</a>. Os sinais mais comuns estão no texto sobre o <a href="artigo-golpe-do-falso-advogado.html">golpe do falso advogado</a>.</p>`,
    fontes: "OAB Nacional, notícias 63063, de 29/04/2025, e 64127, de 29/04/2026.",
  },
  {
    arquivo: "artigo-13-salario-imposto-de-renda.html", tipo: "Notícia", data: "2026-11-30", area: ["trabalhista.html", "Trabalhista"],
    titulo: "13º de até R$ 5 mil sai sem Imposto de Renda em 2026",
    resumo: "A Lei 15.270/2025 aplica ao 13º salário a mesma redução do imposto mensal. O que conferir no contracheque da segunda parcela.",
    corpo: `
<h2>O que mudou</h2>
<p>A Lei 15.270, de 26 de novembro de 2025, criou uma redução do Imposto de Renda que zera o desconto de quem recebe até R$ 5.000 por mês. A regra produz efeitos desde 1º de janeiro de 2026 e alcança também o imposto cobrado na fonte sobre o 13º salário.</p>
<h2>Como fica em cada faixa</h2>
<ul>
<li>13º de até R$ 5.000: o imposto é zero.</li>
<li>De R$ 5.000,01 a R$ 7.350: há uma redução, que diminui à medida que o valor sobe.</li>
<li>Acima de R$ 7.350: segue a tabela comum.</li>
</ul>
<p>Num 13º de R$ 6.000, por exemplo, a redução é de R$ 179,75 (978,62 menos 0,133145 vezes 6.000).</p>
<h2>O que entra na conta</h2>
<p>Conta o valor inteiro do 13º. Horas extras e comissões habituais entram na média e podem mudar a faixa. A contribuição ao INSS continua a ser descontada.</p>
<h2>Prazos e conferência</h2>
<p>A lei fixa 30 de novembro como data-limite do adiantamento e 20 de dezembro para o restante. Em 2026, 20 de dezembro cai num domingo. O imposto aparece na segunda parcela: confira a linha do IRRF. Se houver desconto e o valor estiver na faixa isenta, peça ao setor de pessoal, por escrito, a revisão do cálculo.</p>`,
    fontes: "Lei 15.270/2025, arts. 2º e 8º (art. 3º-A da Lei 9.250/1995); Lei 4.749/1965, arts. 1º e 2º.",
  },
  {
    arquivo: "artigo-golpe-no-pix-med.html", tipo: "Notícia", data: "2026-11-30", area: ["bancario.html", "Bancos e consignados"],
    titulo: "Golpe no Pix: como pedir a devolução pelo MED",
    resumo: "O rastreamento passou a seguir o dinheiro pelas contas seguintes. Prazos, caminho no aplicativo e o que guardar.",
    corpo: `
<h2>Para que serve o MED</h2>
<p>O Mecanismo Especial de Devolução (MED) é o procedimento do Pix para casos de golpe, fraude e falha operacional do banco. Ele não cobre arrependimento, valor digitado errado, chave errada ou desacordo comercial sem fraude.</p>
<h2>O que mudou em 2026</h2>
<p>Desde 2 de fevereiro, os bancos são obrigados a rastrear o dinheiro pelas contas para onde ele foi repassado, e o bloqueio e a devolução podem alcançar essas contas (Resolução BCB 493/2025). Para 26 de outubro, o Banco Central previu mais uma etapa: o aviso de fraude entre bancos informa em qual camada do rastreamento está cada transferência (Instruções Normativas BCB 766 e 767/2026). Para quem faz o pedido, o caminho é o mesmo.</p>
<h2>Como pedir</h2>
<p>Entre no aplicativo do seu banco, na área Pix, ou use os canais de atendimento. O prazo é de até 80 dias da transferência, e a análise leva, em regra, até 7 dias. Avise o banco assim que perceber o golpe, porque a devolução depende de ainda haver saldo nas contas rastreadas.</p>
<h2>O que guardar</h2>
<ul>
<li>Comprovante da transferência e chave Pix de quem recebeu.</li>
<li>Prints da conversa, do anúncio ou da ligação.</li>
<li>Protocolo do pedido no banco e resposta recebida.</li>
<li>Boletim de ocorrência.</li>
</ul>`,
    fontes: "Resolução BCB 493/2025; Instruções Normativas BCB 766/2026 e 767/2026; Manual Operacional do DICT, seção 10.1.",
  },
  {
    arquivo: "artigo-golpe-do-falso-advogado.html", tipo: "Artigo", data: "2026-11-30", area: ["penal.html", "Penal"],
    titulo: "Golpe do falso advogado: cinco sinais e o que fazer",
    resumo: "Os golpistas usam dados públicos do processo para pedir Pix em nome do advogado. Como confirmar antes de pagar.",
    corpo: `
<h2>Como o golpe funciona</h2>
<p>Nome das partes, número e andamento costumam ser públicos nos processos. Com esses dados, o golpista se apresenta como o advogado da causa e diz que há um valor a receber, desde que se pague antes uma taxa.</p>
<h2>Os sinais</h2>
<ol>
<li>Contato de número desconhecido, mesmo com foto e nome do advogado.</li>
<li>Pedido de Pix para liberar valor, a título de taxa, imposto ou custas.</li>
<li>Pressa e ameaça de perder o dinheiro.</li>
<li>Chave Pix em nome de outra pessoa.</li>
<li>Pedido de pagamento por mensagem que você não esperava.</li>
</ol>
<h2>Antes de pagar</h2>
<p>Ligue para o advogado pelo número que você já tinha e consulte o processo no site do tribunal. A OAB mantém o ConfirmADV: você informa a inscrição, o estado, o e-mail do profissional e o seu nome, e o sistema pede a confirmação ao próprio profissional.</p>
<p class="acao-fonte"><a class="btn" href="https://confirmadv.oab.org.br" target="_blank" rel="noopener">Abrir o ConfirmADV da OAB</a></p>
<p>O passo a passo está em <a href="artigo-confirmadv.html">como usar o ConfirmADV</a>.</p>
<h2>Se você já pagou</h2>
<p>Avise o banco na hora e peça a devolução pelo <a href="artigo-golpe-no-pix-med.html">MED do Pix</a>. Guarde os prints, registre boletim de ocorrência e denuncie em fiscalizacao.oab.org.br. A conduta pode configurar estelionato, com pena maior na fraude eletrônica.</p>`,
    fontes: "Código Penal, art. 171, caput e § 2º-A; OAB Nacional, notícias 63063 (lançamento do ConfirmADV) e 64127.",
  },
];

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const dia = (d) => { const [a, m, x] = d.split("-").map(Number); return `${x === 1 ? "1º" : x} de ${MESES[m - 1]} de ${a}`; };
const lista = (ts, h) => `<ul class="noticias">${ts.map((t) => `<li><a href="${t.arquivo}"><span class="n-meta">${t.tipo} · <time datetime="${t.data}">${dia(t.data)}</time></span><${h}>${t.titulo}</${h}><span class="n-resumo">${t.resumo}</span></a></li>`).join("")}</ul>`;

// chamada da página inicial: os três mais recentes
export const ultimas = () => `
<section class="secao novidades"><div class="wrap">
  <div class="n-cab"><h2>Notícias e artigos</h2><a href="artigos.html">Ver todos</a></div>
  ${lista(textos.slice(0, 3), "h3")}
</div></section>`;

const indice = {
  arquivo: "artigos.html",
  titulo: "Notícias e artigos | Santos Freitas",
  descricao: "Notícias e artigos sobre direito do consumidor, bancário, trabalhista, família e outras áreas, com a fonte de cada informação.",
  corpo: () => `
<section class="cab-pagina"><div class="wrap">
  <p class="trilha"><a href="./">Início</a> / Notícias e artigos</p>
  <h1>Notícias e artigos</h1>
  <p>Mudanças na lei e orientações do dia a dia, com a fonte de cada informação.</p>
</div></section>
<section class="corpo"><div class="wrap">${lista(textos, "h2")}</div></section>`,
};

const pagina = (t) => ({
  arquivo: t.arquivo,
  titulo: `${t.titulo} | Santos Freitas`,
  descricao: t.resumo,
  schema: { "@context": "https://schema.org", "@type": t.tipo === "Notícia" ? "NewsArticle" : "Article", headline: t.titulo, description: t.resumo,
    datePublished: t.data, inLanguage: "pt-BR", author: { "@type": "Person", name: "Renan da Silva Santos Freitas" } },
  corpo: () => `
<section class="cab-pagina"><div class="wrap">
  <p class="trilha"><a href="./">Início</a> / <a href="artigos.html">Notícias e artigos</a></p>
  <h1>${t.titulo}</h1>
  <p>${t.resumo}</p>
  <p class="n-data">${t.tipo} · <time datetime="${t.data}">${dia(t.data)}</time> · Renan Freitas, OAB/BA 77.567</p>
</div></section>
<section class="corpo"><div class="wrap"><div class="texto">${t.corpo}
<p class="lei">Fontes: ${t.fontes} Texto informativo, atualizado até ${dia(t.data)}.</p>
<p>Veja também a página <a href="${t.area[0]}">${t.area[1]}</a>.</p>
</div></div></section>`,
});

export const artigos = [indice, ...textos.map(pagina)];
