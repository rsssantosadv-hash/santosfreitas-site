// Notícias e artigos. Para publicar um texto novo, acrescentar um item no começo da lista "textos"
// e rodar node fonte/build.mjs: a página, a lista, a chamada da inicial e o mapa saem sozinhos.
// tipo: "Notícia" (fato com data) ou "Artigo" (orientação). Só entra texto com fonte conferida.
const textos = [
  {
    arquivo: "artigo-animal-silvestre-lei-15587.html", tipo: "Artigo", data: "2026-12-27", area: ["index.html", "Direito Penal"],
    titulo: "Tem animal silvestre em casa? A pena ficou mais dura",
    resumo: "A Lei 15.587/2026 elevou para 2 a 5 anos a pena de quem guarda animal silvestre sem autorização. Veja quais bichos entram, o que fazer e o que evitar.",
    corpo: `
<p>Criar papagaio, jabuti ou passarinho da natureza sem autorização já era crime. Desde 16 de dezembro de 2026, a punição ficou bem mais pesada. É o que fez a Lei 15.587/2026, que alterou a Lei dos Crimes Ambientais.</p>
<h2>O que mudou</h2>
<p>Antes, quem guardava animal silvestre sem autorização podia receber de 6 meses a 1 ano de detenção, e multa. Agora a pena é de 2 a 5 anos de reclusão, e multa. A regra está no novo art. 29-A e vale mesmo que o animal tenha sido dado de graça.</p>
<p>Também acabou a possibilidade de o juiz deixar de aplicar a pena na guarda doméstica de espécie não ameaçada de extinção. Matar, caçar ou apanhar animal silvestre passou a ter a mesma faixa de 2 a 5 anos.</p>
<h2>Quais animais</h2>
<p>A lei alcança animais silvestres e também exóticos, ou seja, trazidos de fora, quando não há autorização. Animais considerados domésticos, como cachorro, gato, galinha, calopsita, periquito-australiano e canário-do-reino, ficam fora. Na dúvida sobre o seu animal, consulte o órgão ambiental.</p>
<h2>Quando a pena vai de 3 a 8 anos</h2>
<ul>
<li>Animal raro, ameaçado de extinção ou retirado de unidade de conservação.</li>
<li>Venda ou outra forma de ganhar dinheiro.</li>
<li>Gaiola, caixa ou saco que faça o animal sofrer.</li>
<li>Animal pintado, depenado, mutilado ou que morre.</li>
<li>Transporte de um estado para outro ou para fora do país.</li>
<li>Violência, arma de fogo ou abuso de função.</li>
</ul>
<h2>O que acontece no processo</h2>
<p>O caso sai do Juizado Especial Criminal. Não há mais transação penal nem suspensão condicional do processo. O acordo de não persecução penal pode ser possível, se os requisitos estiverem presentes. Em caso de flagrante, só o juiz pode fixar fiança.</p>
<h2>Tenho o animal há muitos anos. A lei nova vale para mim?</h2>
<p>Lei penal mais dura não volta no tempo. Mas guardar um animal é uma conduta que continua enquanto ele está com você. Por isso, se ele ainda está em casa, a lei nova pode ser aplicada (Súmula 711 do Supremo Tribunal Federal).</p>
<h2>O que fazer e o que não fazer</h2>
<ul>
<li><strong>Não solte</strong> o animal por conta própria.</li>
<li><strong>Não venda, não compre e não repasse</strong> para outra pessoa.</li>
<li><strong>Procure orientação</strong> de um advogado ou da Defensoria Pública.</li>
<li><strong>Fale com o Cetas</strong>, o centro do Ibama que recebe animais silvestres, ou com o órgão ambiental do seu estado, inclusive sobre como transportar.</li>
<li><strong>Entregou?</strong> Peça o termo de recebimento.</li>
<li><strong>Tem autorização?</strong> Guarde a nota fiscal, os documentos e os dados da anilha ou do microchip.</li>
</ul>
<h2>Entregar o animal livra de tudo?</h2>
<p>Quem entrega espontaneamente o animal silvestre fica livre das sanções administrativas, como a multa do órgão ambiental (Decreto 6.514/2008, art. 24, § 5º). Isso não garante que não haverá processo criminal. Essa parte depende da análise do caso.</p>
<p>Este conteúdo é informativo e não substitui a análise do caso. Em caso de dúvida, <a href="https://wa.me/5571983387354" rel="noopener">fale com o escritório pelo WhatsApp</a>.</p>`,
    fontes: "Lei 15.587/2026; Lei 9.605/1998; Decreto 6.514/2008, art. 24; Lei 9.099/1995, arts. 61 e 89; Código de Processo Penal, arts. 28-A e 322; Súmula 711 do STF; Portaria Ibama 93/1998 e 2.489/2019.",
  },
  {
    arquivo: "artigo-reclamar-antes-de-processar-tema-1396.html", tipo: "Artigo", data: "2026-12-23", area: ["consumidor.html", "Consumidor"],
    titulo: "Preciso reclamar com a empresa antes de entrar na Justiça? O STJ começou a decidir",
    resumo: "O relator do Tema 1.396 votou por exigir, como regra, a tentativa de solução com o fornecedor. O julgamento parou com um pedido de vista. Veja o que vale hoje e o que guardar desde já.",
    corpo: `
<p>O produto chegou com defeito, a cobrança veio errada, o banco descontou o que não devia. Dá para ir direto à Justiça ou é preciso reclamar com a empresa primeiro? O Superior Tribunal de Justiça (STJ) começou a responder a essa pergunta em 16 de dezembro de 2026, no Tema Repetitivo 1.396. A resposta final valerá para os tribunais de todo o país.</p>
<h2>Em que pé está o julgamento</h2>
<p>O relator, ministro Ricardo Villas Bôas Cueva, votou para que o consumidor tenha, como regra, de comprovar que tentou resolver o problema com o fornecedor antes de processar, inclusive nos juizados especiais. O ministro Humberto Martins acompanhou o voto. Em seguida, a ministra Nancy Andrighi pediu vista, e o julgamento foi suspenso, sem data para voltar.</p>
<p>Há dois votos, portanto, e nenhuma tese fixada. Os demais ministros da Corte Especial ainda vão votar, e o resultado pode ser diferente do que o relator propôs.</p>
<h2>O que o relator propôs</h2>
<ul>
<li><strong>Prazo de resposta:</strong> a tentativa é considerada frustrada se a empresa negar o pedido, oferecer solução insatisfatória ou não responder em dez dias corridos, contados do recebimento da reclamação.</li>
<li><strong>Prova simples:</strong> servem protocolo, e-mail, mensagem, captura de tela do atendimento, reclamação no Procon e gravação feita pelo consumidor. Ata notarial e notificação por cartório ficam dispensadas.</li>
<li><strong>Só a palavra não basta:</strong> dizer que ligou ou que foi à loja, sem nenhum registro, seria insuficiente.</li>
<li><strong>O processo não acaba na hora:</strong> se faltar a prova, o juiz suspende a ação por 15 dias úteis para que o consumidor procure a empresa. A extinção viria apenas se ele, intimado, ficasse parado ou se recusasse sem justificativa.</li>
</ul>
<p>O voto também prevê casos em que a prova pode ser dispensada: pedido urgente, risco de perder o prazo para reclamar o direito, falta de canal de atendimento acessível onde o consumidor mora e situação de especial vulnerabilidade, a ser reconhecida pelo juiz.</p>
<h2>E quem já tem processo?</h2>
<p>A suspensão determinada pelo STJ alcança os recursos especiais e os agravos em recurso especial sobre esse assunto. Ela não paralisa todas as ações de consumo do país. Quem tem processo em andamento deve perguntar ao advogado se a reclamação feita à empresa está documentada nos autos.</p>
<h2>Por que registrar a reclamação desde já</h2>
<p>Mesmo sem decisão final, o registro já ajuda o consumidor em dois pontos.</p>
<p>O primeiro é a devolução em dobro. No <a href="artigo-devolucao-em-dobro-tema-929.html">Tema 929</a>, o STJ entendeu que a omissão ou a recusa da empresa diante da reclamação é indício suficiente para o pedido em dobro da cobrança indevida.</p>
<p>O segundo é o prazo para reclamar de defeito aparente, que é de 30 dias para produtos e serviços não duráveis e de 90 dias para os duráveis. A reclamação comprovada feita ao fornecedor impede que esse prazo corra até a resposta negativa e inequívoca da empresa (Código de Defesa do Consumidor, art. 26, § 2º, I).</p>
<h2>Como fazer uma reclamação que serve de prova</h2>
<ul>
<li><strong>Escreva.</strong> Prefira o chat, o e-mail ou o formulário. Se for por telefone, anote o protocolo, a data e a hora.</li>
<li><strong>Conte o fato e diga o que quer.</strong> Por exemplo: “Comprei em 10 de dezembro, chegou quebrado, peço a troca”.</li>
<li><strong>Salve a tela</strong> com a data visível e guarde a resposta, ou a falta dela.</li>
<li><strong>Se a empresa não resolver,</strong> registre também no consumidor.gov.br ou no Procon.</li>
<li><strong>Não espere se houver urgência.</strong> Corte de serviço essencial, tratamento de saúde negado ou prazo perto do fim pedem orientação imediata.</li>
</ul>
<p>Este conteúdo é informativo e não substitui a análise do caso. Em caso de dúvida, <a href="https://wa.me/5571983387354" rel="noopener">fale com o escritório pelo WhatsApp</a>.</p>`,
    fontes: "STJ, Tema Repetitivo 1.396 (REsp 2.209.304/MG), rel. Min. Ricardo Villas Bôas Cueva, Corte Especial, julgamento iniciado em 16/12/2026 (notícia oficial da mesma data e página de Precedentes Qualificados); STJ, Tema Repetitivo 929; Código de Defesa do Consumidor, art. 26.",
  },
  {
    arquivo: "artigo-pensao-intimacao-por-whatsapp.html", tipo: "Artigo", data: "2026-12-16", area: ["pensao-alimenticia.html", "Pensão alimentícia"],
    titulo: "Pensão atrasada: intimação só por WhatsApp não autoriza a prisão, decide o STJ",
    resumo: "O que a Quarta Turma do STJ decidiu, o que continua valendo sobre a dívida e o que fazer, para quem paga e para quem recebe a pensão.",
    corpo: `
<p>A prisão é a medida mais dura que a lei prevê para cobrar pensão alimentícia. Por isso, o caminho até ela tem regras próprias. Uma delas voltou a ser afirmada pela Quarta Turma do Superior Tribunal de Justiça (STJ): a intimação enviada apenas por WhatsApp não serve para, depois, mandar prender o devedor.</p>
<h2>O que foi decidido</h2>
<p>Em julgamento de 17 de novembro de 2026, divulgado em dezembro, a Quarta Turma, por unanimidade, revogou uma ordem de prisão expedida pela Justiça da Paraíba. O relator foi o ministro Raul Araújo. O processo corre em segredo de justiça, por isso o número não é divulgado.</p>
<p>O artigo 528 do Código de Processo Civil manda intimar o devedor pessoalmente para, em três dias, pagar, provar que já pagou ou justificar por que não pode pagar. Para a Turma, as resoluções do Conselho Nacional de Justiça sobre comunicação eletrônica (354/2020 e 455/2022) não dispensam essa intimação pessoal quando está em jogo a prisão.</p>
<p>No mesmo julgamento, considerou-se ilegal a prisão fixada em 90 dias sem explicação para passar do mínimo. O prazo vai de um a três meses, e o que passa do mínimo precisa de fundamento.</p>
<p>A posição não é nova: em janeiro de 2026, o STJ já havia noticiado decisão no mesmo sentido, em caso do Rio Grande do Sul.</p>
<h2>O que a decisão não faz</h2>
<p>Ela não apaga a dívida e não reduz a pensão. A cobrança continua, a intimação pode ser feita do modo correto e, mantida a falta de pagamento sem justificativa aceita, a prisão pode ser decretada.</p>
<p>Também não significa que toda falta de intimação pessoal derrube a prisão. Em agosto de 2026, a mesma Turma manteve a medida num caso em que ficou evidente que o devedor sabia da cobrança e não houve prejuízo demonstrado para a defesa (Informativo de Jurisprudência 904). Cada processo tem de ser examinado pelos seus próprios fatos.</p>
<h2>Se você deve pensão e recebeu a cobrança</h2>
<ul>
<li><strong>Não ignore a mensagem.</strong> Guarde o que recebeu e procure orientação logo.</li>
<li><strong>Verifique como e quando foi intimado.</strong> Isso está registrado no processo.</li>
<li><strong>Se não consegue pagar, justifique e prove.</strong> A lei só aceita impossibilidade comprovada e absoluta de pagar; desemprego, sozinho, em regra não basta.</li>
<li><strong>Para reduzir o valor, é preciso ação própria.</strong> Até uma nova decisão, vale o valor fixado.</li>
</ul>
<h2>Se você recebe a pensão</h2>
<ul>
<li><strong>Confira no processo se a intimação foi pessoal.</strong> Se não foi, peça que seja feita por oficial de justiça, para que o pedido de prisão não seja anulado depois.</li>
<li><strong>Mantenha o endereço do devedor atualizado</strong> e informe locais onde ele possa ser encontrado.</li>
<li><strong>Organize os meses em aberto.</strong> A prisão alcança as três parcelas anteriores ao pedido e as que vencerem durante o processo (Súmula 309 do STJ). As mais antigas são cobradas por outros meios, como a penhora.</li>
</ul>
<p>Este conteúdo é informativo e não substitui a análise do caso. Em caso de dúvida, <a href="https://wa.me/5571983387354" rel="noopener">fale com o escritório pelo WhatsApp</a>.</p>`,
    fontes: "Código de Processo Civil, art. 528; STJ, Quarta Turma, recurso em habeas corpus em segredo de justiça, rel. Min. Raul Araújo, j. 17/11/2026 (notícia oficial de 14/12/2026); STJ, notícia de 28/1/2026; STJ, Informativo de Jurisprudência 904; Súmula 309 do STJ; Resoluções CNJ 354/2020 e 455/2022.",
  },
  {
    arquivo: "artigo-violencia-contra-a-mulher.html", tipo: "Artigo", data: "2026-12-10", area: ["violencia-domestica.html", "Violência doméstica"],
    titulo: "Reconhecer para romper o silêncio: o que toda mulher precisa saber sobre violência",
    resumo: "Os sinais que aparecem antes da agressão, a história de Maria da Penha, as novidades de 2026, a decisão do STF que ampliou as medidas protetivas e os direitos de quem denuncia.",
    corpo: `
<p>Este texto nasceu da palestra “Reconhecer para romper o silêncio”, que apresento hoje. Reúne o que considero essencial para qualquer mulher, e para quem convive com ela: reconhecer os sinais, saber que existem direitos e saber para onde ir.</p>
<h2>Os números</h2>
<p>Em 2025, o Brasil registrou 1.571 feminicídios, 4% a mais que em 2024, e 4.189 tentativas. Para cada mulher morta, quase três sobreviveram a uma tentativa. É o quarto recorde seguido, segundo o Anuário Brasileiro de Segurança Pública de 2026.</p>
<p>Desde 2024, o feminicídio é crime próprio no Código Penal, com pena de 20 a 40 anos de reclusão. A lei passou a dizer com todas as letras que essa morte tem uma causa: a vítima ser mulher.</p>
<h2>Quase nunca começa com um tapa</h2>
<p>A violência costuma começar com sinais que parecem pequenos:</p>
<ul>
<li><strong>Ciúme que se disfarça de cuidado:</strong> ele quer saber onde ela está, com quem, e confere o celular.</li>
<li><strong>Controle do dinheiro:</strong> ela precisa pedir e prestar contas de cada centavo.</li>
<li><strong>Humilhação:</strong> em casa ou na frente dos outros.</li>
<li><strong>Isolamento:</strong> aos poucos, ela se afasta da família e das amigas.</li>
<li><strong>Ameaça:</strong> contra ela, contra os filhos, contra os bens.</li>
</ul>
<p>E há a pergunta que todo mundo faz: por que ela não vai embora? Não é falta de coragem. É o medo, a dependência financeira, os filhos, a vergonha e a esperança de que ele mude, porque nos dias bons ele parece mudar. Quem está de fora vê uma porta. Quem está dentro vê tudo o que perde se atravessar.</p>
<h2>A mulher que dá nome à lei</h2>
<p>Maria da Penha Maia Fernandes nasceu em Fortaleza, em 1945. Farmacêutica e bioquímica, fez mestrado na USP, onde conheceu Marco Antonio Heredia Viveros, colombiano, então estudante de pós-graduação em Economia. Amável e educado no namoro, casou-se com ela em 1976. Depois que ele obteve a cidadania brasileira e se estabilizou na vida, vieram as agressões, contra ela e contra as três filhas.</p>
<p>Em 1983, enquanto dormia, ela levou um tiro nas costas e ficou paraplégica. Ele disse que tinha sido um assalto, e a perícia desmentiu. Quatro meses depois, de volta do hospital, foi mantida em cárcere privado por quinze dias e sofreu uma tentativa de eletrocussão no banho. Sobreviveu duas vezes.</p>
<p>O primeiro julgamento só aconteceu oito anos depois, e ele saiu livre por causa dos recursos. Em 1998, o caso chegou à Comissão Interamericana de Direitos Humanos, da OEA, que em 2001 responsabilizou o Brasil por omissão. Em 7 de agosto de 2006 nasceu a Lei 11.340, a Lei Maria da Penha.</p>
<h2>O ciclo da violência</h2>
<p>A história dela tem um desenho que se repete na vida de milhares de mulheres. Primeiro vem a tensão: as brigas, o medo, o pisar em ovos. Depois, a agressão. Em seguida, a reconciliação: ele pede perdão, traz flores, promete mudar. E o ciclo recomeça. É por isso que tantas denúncias são retiradas: a mulher acredita no homem que está pedindo perdão.</p>
<h2>Seis formas de violência</h2>
<p>A lei não protege só contra a agressão física. Ela reconhece:</p>
<ul>
<li><strong>Física:</strong> a que deixa marca no corpo.</li>
<li><strong>Psicológica:</strong> controle, humilhação, fazer a mulher duvidar da própria cabeça.</li>
<li><strong>Sexual:</strong> forçar relação, inclusive no casamento, ou impedir o uso de contraceptivo.</li>
<li><strong>Patrimonial:</strong> quebrar o celular, esconder documento, controlar o salário.</li>
<li><strong>Moral:</strong> calúnia, difamação e injúria, como espalhar boatos sobre ela.</li>
<li><strong>Vicária:</strong> usar os filhos ou parentes para fazer a mulher sofrer.</li>
</ul>
<h2>As novidades de 2026</h2>
<p>A violência vicária entrou na lei em abril deste ano, depois de um caso que chocou o país: em fevereiro, em Itumbiara (GO), um pai matou os dois filhos, de 12 e 8 anos, e tirou a própria vida. O alvo era a mãe. A Lei 15.384/2026 incluiu essa forma de violência na Lei Maria da Penha e criou o crime de vicaricídio, com pena de 20 a 40 anos, como crime hediondo.</p>
<p>A segunda novidade é a tornozeleira. Pela Lei 15.383/2026, havendo risco, o agressor pode ser monitorado eletronicamente de imediato, por decisão do juiz ou, onde não houver sede de comarca, do delegado. O juiz que deixar de aplicar a monitoração precisa explicar o motivo.</p>
<h2>A medida protetiva não pode esperar</h2>
<p>A polícia tem 48 horas para enviar o pedido de medida protetiva ao juiz, e o juiz tem 48 horas para decidir. A medida pode afastar o agressor de casa e proibir que ele se aproxime ou faça contato. Ela não depende de boletim de ocorrência, de inquérito ou de processo, e vale enquanto houver risco.</p>
<p>Nesses crimes, que raramente têm testemunha, a palavra da vítima tem relevante valor como prova, desde que em harmonia com os demais elementos do caso.</p>
<h2>O STF e a mulher de Formiga</h2>
<p>Em Formiga (MG), uma mulher passou a ser perseguida por um vizinho que dizia querer um relacionamento com ela. Vieram as ameaças de morte. Ela pediu medida protetiva e ouviu um não: entre os dois não havia casamento, namoro ou família, e por isso, para a Justiça mineira, a Lei Maria da Penha não se aplicava.</p>
<p>O Ministério Público recorreu, e em 19 de agosto de 2026 o plenário do Supremo Tribunal Federal decidiu, por unanimidade, no Tema 1.412 de repercussão geral (ARE 1.537.713/MG, relator o ministro Edson Fachin), que as medidas protetivas da lei alcançam toda forma de violência contra a mulher baseada no gênero, ainda que fora do contexto doméstico, familiar ou afetivo. A vizinha ameaçada, a mulher perseguida por um desconhecido e a vítima de violência política passam a ter acesso a essa proteção.</p>
<p>Um cuidado: foram ampliadas as medidas protetivas, não a lei inteira. Nem todo crime contra uma mulher passa automaticamente ao regime da Lei Maria da Penha. A motivação de gênero é analisada caso a caso.</p>
<h2>Direitos de quem denuncia</h2>
<ul>
<li><strong>Trabalho:</strong> a mulher que precisa se afastar por segurança mantém o vínculo de emprego por até seis meses. Pelo Tema 1.370 do STF, a empresa paga os primeiros 15 dias e o INSS o restante; sem vínculo com a Previdência, cabe benefício assistencial.</li>
<li><strong>Moradia:</strong> o agressor pode ser afastado do lar, e a mulher pode receber auxílio-aluguel por até seis meses.</li>
<li><strong>Filhos:</strong> prioridade de matrícula ou transferência para escola perto da nova casa e fixação de alimentos provisórios.</li>
<li><strong>Patrimônio:</strong> proteção dos bens e devolução do que foi tirado dela.</li>
<li><strong>Saúde:</strong> atendimento no SUS, inclusive cirurgia reparadora, acompanhamento psicológico e contracepção de emergência em caso de violência sexual.</li>
<li><strong>Justiça:</strong> assistência de advogado ou da Defensoria Pública e, se houver pedido expresso, indenização mínima fixada já na sentença criminal (Tema 983 do STJ).</li>
</ul>
<p>A lei também permite que o juiz encaminhe o agressor a programas de recuperação e reeducação. A ideia não é só proteger a mulher, mas mudar o comportamento que está na origem do problema.</p>
<h2>Onde pedir ajuda</h2>
<ul>
<li><strong>Ligue 180:</strong> Central de Atendimento à Mulher, gratuita, 24 horas.</li>
<li><strong>190:</strong> Polícia Militar, em emergência.</li>
<li><strong>Delegacia da Mulher</strong> ou qualquer delegacia, para registrar a ocorrência e pedir a medida protetiva.</li>
<li><strong>Sinal Vermelho:</strong> um X vermelho na palma da mão, mostrado em farmácias e outros estabelecimentos participantes da campanha, é um pedido silencioso de socorro.</li>
</ul>
<p>Não há amor onde há medo. Se você vive essa situação, ou conhece alguém que vive, procure ajuda. Para orientação jurídica com sigilo, <a href="https://wa.me/5571983387354" rel="noopener">fale com o escritório pelo WhatsApp</a>.</p>`,
    fontes: "Lei 11.340/2006 (Lei Maria da Penha), arts. 7º, 9º, 12-C, 18, 19, 22, 23, 24, 27, 28 e 45; Código Penal, arts. 121-A (Lei 14.994/2024) e 121-B (Lei 15.384/2026); Lei 15.383/2026; Lei 14.674/2023; Lei 14.188/2021; STF, Tema 1.412 (ARE 1.537.713/MG, j. 19/8/2026) e Tema 1.370 (RE 1.520.468); STJ, Tema 983; Relatório CIDH/OEA 54/01; Instituto Maria da Penha; Fórum Brasileiro de Segurança Pública, Anuário Brasileiro de Segurança Pública 2026.",
  },
  {
    arquivo: "artigo-13-salario-atrasado.html", tipo: "Artigo", data: "2026-12-09", area: ["trabalhista.html", "Trabalhista"],
    titulo: "A empresa não pagou o 13º salário? O que fazer, passo a passo",
    resumo: "Os prazos de 2026, como conferir se houve atraso de verdade, como cobrar a empresa, onde denunciar e quando vale ir à Justiça do Trabalho.",
    corpo: `
<p>A primeira parcela do 13º salário de 2026 venceu em 30 de novembro. Se ela não chegou à sua conta, o prazo já passou e você pode cobrar. A segunda vence em 18 de dezembro. Este texto explica os prazos, como conferir o valor e o que fazer se a empresa não pagar.</p>
<h2>Os prazos em 2026</h2>
<p>O 13º é pago em duas parcelas, pela Lei 4.749/1965:</p>
<ul>
<li><strong>1ª parcela, até 30 de novembro:</strong> metade do salário, sem desconto de INSS e de Imposto de Renda.</li>
<li><strong>2ª parcela, até 20 de dezembro:</strong> o restante, já com os descontos, quando houver.</li>
</ul>
<p>Em 2026, 20 de dezembro cai num domingo. Por isso o pagamento deve ser feito até sexta-feira, 18 de dezembro. A empresa também pode pagar o 13º inteiro de uma só vez até 30 de novembro, e nesse caso cumpre os dois prazos.</p>
<p>O valor corresponde a 1/12 da remuneração por mês trabalhado no ano. Quem trabalhou o ano todo recebe o valor integral, e quem trabalhou só parte dele recebe o proporcional. A conta do imposto na segunda parcela está em <a href="artigo-13-salario-imposto-de-renda.html">13º de até R$ 5 mil sai sem Imposto de Renda em 2026</a>.</p>
<h2>Antes de cobrar, confira se houve atraso</h2>
<ul>
<li><strong>Extrato bancário:</strong> vale a data em que o dinheiro ficou disponível na conta, e não a data em que a empresa diz que enviou.</li>
<li><strong>Férias:</strong> se você pediu o adiantamento do 13º junto com as férias, a primeira parcela já veio naquele pagamento.</li>
<li><strong>Contracheque:</strong> confira se a parcela veio com outro nome no holerite e se o valor está certo.</li>
</ul>
<h2>O que fazer se a empresa não pagou</h2>
<ol>
<li><strong>Cobre o RH por escrito.</strong> Mande e-mail ou mensagem informando qual parcela não chegou e qual era o prazo. Peça a data do pagamento e uma resposta por escrito.</li>
<li><strong>Guarde as provas.</strong> Contracheques, extratos, mensagens, e-mails e comunicados da empresa, além da carteira de trabalho, física ou digital.</li>
<li><strong>Procure o sindicato da categoria.</strong> Ele pode cobrar a empresa e orientar sobre o que a convenção coletiva prevê, inclusive multa por atraso, quando houver.</li>
<li><strong>Denuncie ao Ministério do Trabalho e ao Ministério Público do Trabalho.</strong> O nome de quem denuncia ao Ministério do Trabalho e Emprego fica em sigilo. A empresa que atrasa o 13º pode receber multa administrativa de R$ 176,03 por trabalhador, dobrada na reincidência. A multa vai para a União e não quita o que a empresa deve a você.</li>
<li><strong>Cobre na Justiça do Trabalho.</strong> Se a empresa continuar sem pagar, é possível ir à Justiça. O prazo é de dois anos depois da saída da empresa, e se podem cobrar os últimos cinco anos.</li>
</ol>
<h2>Onde denunciar</h2>
<ul>
<li><a href="https://www.gov.br/pt-br/servicos/realizar-denuncia-trabalhista" rel="noopener">Ministério do Trabalho e Emprego: denúncia trabalhista no gov.br</a>. O serviço leva ao sistema da Inspeção do Trabalho, e é preciso entrar com a conta gov.br.</li>
<li><a href="https://mpt.mp.br/pgt/servicos/servico-denuncie" rel="noopener">Ministério Público do Trabalho: serviço Denuncie</a>. A denúncia pode ser sigilosa, e também há o aplicativo MPT Pardal.</li>
</ul>
<h2>O atraso do 13º permite rescisão indireta?</h2>
<p>O atraso do 13º, sozinho, nem sempre justifica a rescisão indireta, que é a saída do emprego por falta grave da empresa (CLT, art. 483, d). O pedido ganha força quando também há salário ou FGTS atrasados, ou quando o atraso se repete. Cada caso precisa ser analisado com os documentos em mãos.</p>
<h2>Perguntas frequentes</h2>
<p><strong>Fui demitido antes de dezembro. Tenho direito ao 13º?</strong> Sim, proporcional aos meses trabalhados no ano, salvo na dispensa por justa causa.</p>
<p><strong>Empregado doméstico tem direito ao 13º?</strong> Sim, com os mesmos prazos.</p>
<p><strong>Posso ser demitido por cobrar o 13º?</strong> Cobrar um direito previsto em lei não é motivo para demissão. Se houver retaliação, guarde as provas.</p>
<p>Se a empresa não pagou o seu 13º, <a href="https://wa.me/5571983387354" rel="noopener">fale com o escritório pelo WhatsApp</a>.</p>`,
    fontes: "Lei 4.749/1965, arts. 1º e 2º; Lei 4.090/1962; Decreto 57.155/1965; Constituição, art. 7º, VIII, XXIX e parágrafo único; Lei Complementar 150/2015; CLT, art. 483, d; Lei 7.855/1989, art. 3º, e Portaria MTE 1.131/2025 (multa de R$ 176,03 por trabalhador).",
  },
  {
    arquivo: "artigo-assedio-moral-no-trabalho.html", tipo: "Artigo", data: "2026-12-02", area: ["trabalhista.html", "Trabalhista"],
    titulo: "Sem tarefa, sem sistema, sem grupo: quando o trabalho vira assédio",
    resumo: "Os tipos de abuso que a Justiça do Trabalho reconhece, o que a lei garante a quem sofre e como reunir a prova sem se expor.",
    corpo: `
<p>Primeiro some o acesso ao sistema. Depois a funcionária sai do grupo de mensagens da equipe. As tarefas dela passam para outra pessoa, e ela fica o expediente inteiro diante de um computador que não abre. Quando reclama, ouve que está sendo insubordinada. Semanas depois, chega ao posto de saúde com uma crise de ansiedade e sai de lá com atestado.</p>
<p>A cena é comum, e cada etapa dela tem nome no direito do trabalho.</p>
<h2>O que é assédio moral</h2>
<p>Nenhuma lei federal define o assédio moral no emprego privado. A Justiça do Trabalho o reconhece a partir da Constituição, que protege a dignidade da pessoa (art. 1º, III), a honra e a intimidade (art. 5º, X), e da CLT, que trata do dano extrapatrimonial nos arts. 223-A a 223-G. Os tribunais costumam procurar três elementos: conduta abusiva, repetição ao longo do tempo e ofensa à dignidade ou à saúde de quem trabalha.</p>
<p>Um ato isolado e grave, como uma humilhação diante dos colegas, também pode gerar indenização por dano moral, ainda que não se repita.</p>
<h2>Quem pratica</h2>
<ul>
<li><strong>De cima para baixo:</strong> do chefe contra o subordinado. É a forma que mais aparece nos processos trabalhistas.</li>
<li><strong>De baixo para cima:</strong> de subordinados contra quem chefia, por exemplo com boicote combinado.</li>
<li><strong>Entre colegas:</strong> do mesmo nível, com apelidos, exclusão e boatos.</li>
<li><strong>Misto:</strong> a pessoa é atacada ao mesmo tempo pela chefia e pelos colegas.</li>
</ul>
<p>Em todos os casos a empresa responde pelo que seus empregados e prepostos fazem no trabalho, ainda que não tenha culpa (Código Civil, arts. 932, III, e 933). Se a chefia sabe do assédio entre colegas e não age, a omissão pesa contra a empresa.</p>
<h2>Os abusos que a Justiça do Trabalho reconhece</h2>
<p><strong>Ócio forçado.</strong> Tirar as tarefas e deixar a pessoa sem nada para fazer, à vista de todos, a chamada geladeira. O Tribunal Superior do Trabalho (TST) tem condenado empresas por essa prática, e quanto mais tempo dura o esvaziamento, maior tende a ser a indenização.</p>
<p><strong>Isolamento.</strong> Excluir de reuniões, do e-mail, do sistema e dos grupos de mensagens; proibir colegas de conversar com a pessoa; mudá-la de sala sem motivo.</p>
<p><strong>Rigor excessivo e ameaça.</strong> Advertência por qualquer coisa, grito, cobrança em público, ameaça diária de demissão. A CLT autoriza o empregado a considerar o contrato rescindido quando é tratado com rigor excessivo (art. 483, b).</p>
<p><strong>Ordem fora do contrato.</strong> Exigir serviço alheio à função, contrário aos bons costumes ou superior às forças do empregado (art. 483, a). Mandar a funcionária resolver um conflito pessoal da chefia com terceiros e chamar a recusa de insubordinação é um exemplo.</p>
<p><strong>Acusação sem prova.</strong> Acusar de furto, desvio ou desonestidade sem apuração séria. Qualquer pessoa pode registrar ocorrência, mas a acusação leviana ofende a honra e gera dever de indenizar (Código Civil, arts. 186 e 187). Ofender a honra e a boa fama do empregado também autoriza a rescisão indireta (CLT, art. 483, e). Se a empresa aplica justa causa por improbidade e não a prova, o TST fixou em recurso repetitivo que o dano moral é presumido (Tema 62, julgado em 2025).</p>
<p><strong>Assédio pela forma de gestão.</strong> Metas impossíveis, ranking no mural, prenda vexatória para quem não bate a meta, controle das idas ao banheiro. Aqui o abuso vem do método de trabalho, e por isso atinge a equipe inteira.</p>
<p><strong>Assédio sexual.</strong> Constranger alguém para obter vantagem sexual, valendo-se da posição de chefe, é crime (Código Penal, art. 216-A). Ato libidinoso sem consentimento, como toque ou beijo forçado, é importunação sexual (art. 215-A). Cantada insistente de colega, comentário sobre o corpo e convite com ameaça velada podem não chegar a crime, mas geram indenização e rescisão indireta.</p>
<p><strong>Discriminação.</strong> A Lei 9.029/1995 proíbe prática discriminatória por sexo, origem, raça, cor, estado civil, situação familiar, deficiência ou idade, entre outros motivos (art. 1º). Na dispensa discriminatória, o empregado escolhe entre a reintegração, com os salários do período afastado, e o pagamento em dobro desse período, além do dano moral (art. 4º). O TST presume discriminatória a dispensa de quem tem HIV ou outra doença grave que cause estigma ou preconceito (Súmula 443).</p>
<p><strong>Revista íntima.</strong> É proibida nas empregadas (CLT, art. 373-A, VI; Lei 13.271/2016).</p>
<p><strong>Jornada exaustiva.</strong> Horas extras habituais que tiram o descanso e o convívio com a família podem gerar dano existencial, expressão que a própria CLT usa (art. 223-B). Mensagens e cobranças constantes fora do horário entram no mesmo campo.</p>
<p><strong>Retaliação.</strong> Perseguir quem reclamou, testemunhou em processo ou apresentou atestado repete o assédio e agrava a indenização.</p>
<h2>Quando o assédio adoece</h2>
<p>Ansiedade, depressão, transtorno de adaptação e esgotamento profissional (burnout) aparecem com frequência nesses casos. O burnout consta da Lista de Doenças Relacionadas ao Trabalho do Ministério da Saúde (Portaria GM/MS 1.999/2023).</p>
<p>A doença adquirida ou desencadeada pelas condições de trabalho equipara-se a acidente do trabalho (Lei 8.213/1991, art. 20, II). A empresa deve emitir a Comunicação de Acidente de Trabalho (CAT). Se não emitir, o próprio trabalhador, o sindicato ou o médico que o atendeu podem fazê-lo (art. 22, § 2º). Quem fica afastado por mais de 15 dias e recebe o benefício acidentário tem estabilidade de 12 meses após a volta (art. 118; TST, Súmula 378).</p>
<h2>O que a lei garante a quem sofre</h2>
<ul>
<li><strong>Indenização por dano moral.</strong> A CLT protege, entre outros bens, a honra, a imagem, a intimidade, a autoestima e a saúde (art. 223-C). O Supremo Tribunal Federal decidiu que a tabela do art. 223-G serve de orientação, e o juiz pode fixar valor acima dela (ADIs 6050, 6069 e 6082, junho de 2023).</li>
<li><strong>Rescisão indireta.</strong> O empregado deixa o emprego e recebe as verbas como se tivesse sido dispensado sem justa causa: aviso prévio, 13º e férias proporcionais, saque do FGTS com multa de 40% e, preenchidos os requisitos, seguro-desemprego. Se o pedido for negado, a saída pode ser tratada como pedido de demissão. Por isso a decisão de parar de trabalhar deve ser avaliada antes.</li>
<li><strong>Danos materiais.</strong> Despesas com tratamento e remédios e, se houver perda da capacidade de trabalho, pensão (Código Civil, art. 950).</li>
<li><strong>Prazo.</strong> Cinco anos para os créditos, limitado a dois anos após o fim do contrato (Constituição, art. 7º, XXIX).</li>
</ul>
<h2>Como reunir a prova</h2>
<ol>
<li>Anote cada episódio no mesmo dia: data, hora, local, quem falou e quem viu.</li>
<li>Guarde prints, e-mails e áudios com a data visível. Exporte a conversa inteira, e não só o trecho.</li>
<li>Gravar conversa de que você participa é prova lícita, mesmo sem avisar o outro (STF, Tema 237). Gravar conversa alheia é outra situação.</li>
<li>Liste os colegas que presenciaram. No rito sumaríssimo, cada parte leva até duas testemunhas (CLT, art. 852-H, § 2º); no ordinário, até três (art. 821).</li>
<li>Procure atendimento de saúde e conte ao médico o que acontece no trabalho. Guarde atestados, receitas e relatórios.</li>
<li>Faça a denúncia interna por escrito e guarde o comprovante.</li>
</ol>
<h2>O que a empresa já deve fazer</h2>
<p>A empresa que tem CIPA, hoje Comissão Interna de Prevenção de Acidentes e de Assédio, deve ter regras de conduta divulgadas, canal de denúncia com anonimato, apuração com punição dos responsáveis e treinamento de todos os níveis ao menos a cada 12 meses (Lei 14.457/2022, art. 23). A denúncia interna não substitui a polícia quando há crime (art. 23, § 1º).</p>
<p>Desde maio de 2026, a Norma Regulamentadora nº 1 (NR-1) exige que os riscos psicossociais, entre eles o assédio, entrem no gerenciamento de riscos ocupacionais (Portaria MTE 1.419/2024). A Convenção 190 da Organização Internacional do Trabalho (OIT), sobre violência e assédio no trabalho, ainda não foi ratificada pelo Brasil e tramita no Congresso.</p>
<h2>Onde pedir ajuda</h2>
<ul>
<li>Sindicato da categoria.</li>
<li>Ministério Público do Trabalho, que recebe denúncias pelo site e atua sobretudo quando a prática atinge um grupo de trabalhadores.</li>
<li>Auditoria-Fiscal do Trabalho, pelo canal de denúncias do Ministério do Trabalho e Emprego no gov.br.</li>
<li>Unidade Básica de Saúde ou Centro de Atenção Psicossocial (CAPS), para cuidar da saúde.</li>
<li>Polícia, quando há crime, como assédio sexual, importunação ou ameaça.</li>
<li>Advogado trabalhista, para avaliar a prova e a rescisão indireta antes de deixar o emprego.</li>
</ul>`,
    fontes: "Constituição, arts. 1º, III, 5º, X, e 7º, XXIX; CLT, arts. 223-A a 223-G, 373-A, VI, 483, 821 e 852-H; Código Civil, arts. 186, 187, 932, III, 933 e 950; Código Penal, arts. 215-A e 216-A; Lei 8.213/1991, arts. 20, 22 e 118; Lei 9.029/1995, arts. 1º e 4º; Lei 13.271/2016; Lei 14.457/2022, art. 23; Portaria GM/MS 1.999/2023; Portaria MTE 1.419/2024 (NR-1); STF, ADIs 6050, 6069 e 6082 e Tema 237; TST, Súmulas 378 e 443 e Tema 62 de recursos repetitivos.",
  },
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
  <div class="confianca autoria"><img src="img/renan-rosto.webp" alt="Renan Freitas, advogado" width="72" height="72"><p><b>Por Renan Freitas</b>Advogado, OAB/BA 77.567<br>${t.tipo} · <time datetime="${t.data}">${dia(t.data)}</time></p></div>
</div></section>
<section class="corpo"><div class="wrap"><div class="texto">${t.corpo}
<p class="lei">Fontes: ${t.fontes} Texto informativo, atualizado até ${dia(t.data)}.</p>
<p>Veja também a página <a href="${t.area[0]}">${t.area[1]}</a>.</p>
</div></div></section>`,
});

export const artigos = [indice, ...textos.map(pagina)];
