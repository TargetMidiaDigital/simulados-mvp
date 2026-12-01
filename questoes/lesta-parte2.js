// Lei nº 9.537, de 11 de dezembro de 1997 (LESTA — Lei de Segurança do Tráfego Aquaviário).
// Questões inéditas, no estilo das provas da DPC, elaboradas a partir do texto integral da lei; as explicações citam o artigo de origem. Complementa lesta.js.
// Cap. I – Disposições Gerais (lesta-26 a lesta-43)
// Cap. II – Do Pessoal (lesta-44 a lesta-56)
// Cap. III – Do Serviço de Praticagem (lesta-57 a lesta-67)
// O campo `capitulo` corresponde à coluna questoes.capitulo no Supabase (filtro de capítulos em "Novo simulado").
QUESTOES.push(
  {
    id: "lesta-26",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "Uma plataforma fixa de produção de petróleo, após a desmobilização, foi rebocada do campo de produção para um estaleiro. De acordo com o conceito de embarcação do art. 2º, inciso V, da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "Enquanto rebocada, a plataforma fixa enquadra-se no conceito de embarcação, assim como as plataformas flutuantes.",
      B: "A plataforma fixa nunca é considerada embarcação, pois não é capaz de se locomover na água por meios próprios.",
      C: "Somente as construções com propulsão própria e sujeitas a registro no Tribunal Marítimo são consideradas embarcações.",
      D: "As plataformas flutuantes só são consideradas embarcações quando estiverem efetivamente transportando pessoas ou cargas.",
      E: "A plataforma fixa rebocada é considerada instalação de apoio, por estar localizada nas águas e apoiar as atividades da plataforma.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 2º, V — embarcação é “qualquer construção, inclusive as plataformas flutuantes e, quando rebocadas, as fixas, sujeita a inscrição na autoridade marítima e suscetível de se locomover na água, por meios próprios ou não, transportando pessoas ou cargas”.",
      B: "Errada. Art. 2º, V — a locomoção pode se dar “por meios próprios ou não”, e as plataformas fixas, quando rebocadas, estão expressamente incluídas no conceito.",
      C: "Errada. Art. 2º, V — o conceito exige sujeição à inscrição na autoridade marítima, e não ao registro no Tribunal Marítimo; e a locomoção pode ser por meios próprios ou não.",
      D: "Errada. Art. 2º, V — as plataformas flutuantes estão incluídas no conceito de embarcação sem essa condição adicional; basta serem suscetíveis de se locomover transportando pessoas ou cargas.",
      E: "Errada. Art. 2º, VIII — instalação de apoio é a instalação ou equipamento localizado nas águas, de apoio às atividades nas plataformas ou terminais; a plataforma fixa rebocada é embarcação (inciso V).",
    },
  },
  {
    id: "lesta-27",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "Com relação à inscrição da embarcação e ao Registro de Propriedade da Embarcação, conforme os conceitos do art. 2º da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A inscrição e o Registro de Propriedade são feitos no Tribunal Marítimo, que expede o documento de inscrição e a Provisão de Registro.",
      B: "A inscrição é feita na autoridade marítima, e o Registro de Propriedade, no Tribunal Marítimo, com a expedição da Provisão de Registro.",
      C: "O Registro de Propriedade é feito na autoridade marítima, com a atribuição do nome e do número de inscrição à embarcação registrada.",
      D: "A inscrição é o registro no Tribunal Marítimo, com a expedição da Provisão de Registro da Propriedade Marítima ao proprietário.",
      E: "A inscrição consiste apenas na atribuição do nome à embarcação, sem a expedição de qualquer documento pela autoridade marítima.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Art. 2º, VI — a inscrição é feita na autoridade marítima, e não no Tribunal Marítimo.",
      B: "Correta. Art. 2º, VI — inscrição é o cadastramento na autoridade marítima, com atribuição do nome e do número de inscrição e expedição do documento de inscrição; XVIII — Registro de Propriedade é o registro no Tribunal Marítimo, com a expedição da Provisão de Registro da Propriedade Marítima.",
      C: "Errada. Art. 2º, XVIII — o Registro de Propriedade é feito no Tribunal Marítimo; a atribuição de nome e número é própria da inscrição (inciso VI).",
      D: "Errada. O conceito descrito é o de Registro de Propriedade da Embarcação (art. 2º, XVIII), e não o de inscrição (inciso VI).",
      E: "Errada. Art. 2º, VI — a inscrição compreende a atribuição do nome e do número de inscrição e a expedição do respectivo documento de inscrição.",
    },
  },
  {
    id: "lesta-28",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    tipo: "sequencia",
    enunciado: `Associe os conceitos da coluna da esquerda, definidos no art. 2º da Lei nº 9.537/1997 (LESTA), às definições da coluna da direita e assinale a opção que apresenta a sequência correta, de cima para baixo:

(1) Inspeção Naval
(2) Vistoria
(3) Instalação de apoio
(4) Plataforma

( ) Ação técnico-administrativa, eventual ou periódica, pela qual é verificado o cumprimento de requisitos estabelecidos em normas nacionais e internacionais, referentes à prevenção da poluição ambiental e às condições de segurança e habitabilidade de embarcações e plataformas.
( ) Instalação ou estrutura, fixa ou flutuante, destinada às atividades direta ou indiretamente relacionadas com a pesquisa, exploração e explotação dos recursos oriundos do leito das águas interiores e seu subsolo ou do mar.
( ) Atividade de cunho administrativo, que consiste na fiscalização do cumprimento da Lei, das normas e regulamentos dela decorrentes, e dos atos e resoluções internacionais ratificados pelo Brasil.
( ) Instalação ou equipamento, localizado nas águas, de apoio à execução das atividades nas plataformas ou terminais de movimentação de cargas.`,
    alternativas: {
      A: "(1) (4) (2) (3)",
      B: "(2) (3) (1) (4)",
      C: "(2) (4) (1) (3)",
      D: "(1) (3) (2) (4)",
      E: "(2) (4) (3) (1)",
    },
    correta: "C",
    comentario: `Item a item (art. 2º da LESTA):
1º (2) Vistoria — inciso XXI: ação técnico-administrativa, eventual ou periódica, de verificação de requisitos de normas nacionais e internacionais (poluição, segurança e habitabilidade).
2º (4) Plataforma — inciso XIV: instalação ou estrutura, fixa ou flutuante, destinada à pesquisa, exploração e explotação dos recursos do leito das águas interiores e seu subsolo ou do mar, inclusive da plataforma continental.
3º (1) Inspeção Naval — inciso VII: atividade de cunho administrativo de fiscalização do cumprimento da Lei, das normas dela decorrentes e dos atos internacionais ratificados pelo Brasil, exclusivamente quanto à salvaguarda da vida humana, à segurança da navegação e à prevenção da poluição.
4º (3) Instalação de apoio — inciso VIII: instalação ou equipamento localizado nas águas, de apoio às atividades nas plataformas ou terminais de movimentação de cargas.
Atenção: a Vistoria é “técnico-administrativa”; a Inspeção Naval é de “cunho administrativo”.`,
  },
  {
    id: "lesta-29",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "Uma lancha de turismo opera no interior de uma baía considerada área marítima abrigada, e outra embarcação realiza travessia em águas marítimas consideradas desabrigadas. De acordo com o art. 2º da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "Ambas realizam navegação em mar aberto, por se tratar de águas marítimas.",
      B: "A primeira realiza navegação em mar aberto, pois baías não são hidrovias interiores.",
      C: "Ambas realizam navegação interior, pois estão dentro do mar territorial brasileiro.",
      D: "A primeira realiza navegação interior, e a segunda, navegação em mar aberto.",
      E: "A navegação interior abrange apenas rios e lagos; logo, a primeira é de mar aberto.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Art. 2º, XII — áreas marítimas consideradas abrigadas, como as baías, integram as hidrovias interiores; só as desabrigadas caracterizam o mar aberto (inciso XI).",
      B: "Errada. Art. 2º, XII — as baías estão expressamente incluídas entre as hidrovias interiores.",
      C: "Errada. O critério da Lei é o caráter abrigado ou desabrigado das águas (art. 2º, XI e XII), e não o fato de estarem no mar territorial.",
      D: "Correta. Art. 2º, XII — navegação interior é a realizada em hidrovias interiores, assim considerados rios, lagos, canais, lagoas, baías, angras, enseadas e áreas marítimas consideradas abrigadas; XI — navegação em mar aberto é a realizada em águas marítimas consideradas desabrigadas.",
      E: "Errada. Art. 2º, XII — além de rios e lagos, são hidrovias interiores canais, lagoas, baías, angras, enseadas e áreas marítimas abrigadas.",
    },
  },
  {
    id: "lesta-30",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "Um técnico de uma empresa de manutenção embarcou em um navio para reparar, durante a viagem, o radar da embarcação, sem exercer funções ligadas à operação do navio. De acordo com o art. 2º da Lei nº 9.537/1997 (LESTA), esse técnico é classificado como:",
    alternativas: {
      A: "passageiro, por não fazer parte da tripulação de segurança.",
      B: "tripulante, por prestar serviço profissional a bordo da embarcação.",
      C: "aquaviário, por exercer atividade profissional embarcado.",
      D: "prático, por ser profissional não-tripulante embarcado.",
      E: "profissional não-tripulante.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Art. 2º, XIII — passageiro é quem, não fazendo parte da tripulação nem sendo profissional não-tripulante prestando serviço profissional a bordo, é transportado pela embarcação.",
      B: "Errada. Art. 2º, XX — tripulante é o aquaviário ou amador que exerce funções, embarcado, na operação da embarcação, o que não é o caso.",
      C: "Errada. Art. 2º, II — aquaviário é quem possui habilitação certificada pela autoridade marítima para operar embarcações em caráter profissional, o que não decorre do simples serviço eventual a bordo.",
      D: "Errada. Art. 2º, XV — prático é o aquaviário não-tripulante que presta serviços de praticagem embarcado; o técnico de manutenção não presta serviço de praticagem.",
      E: "Correta. Art. 2º, XVI — profissional não-tripulante é todo aquele que, sem exercer atribuições diretamente ligadas à operação da embarcação, presta serviços eventuais a bordo.",
    },
  },
  {
    id: "lesta-31",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "De acordo com o art. 2º, inciso XVII, da Lei nº 9.537/1997 (LESTA), o proprietário da embarcação é a pessoa física ou jurídica:",
    alternativas: {
      A: "em nome de quem a propriedade é inscrita na autoridade marítima e, quando legalmente exigido, no Tribunal Marítimo.",
      B: "que, em seu nome e sob sua responsabilidade, apresta a embarcação com fins comerciais, pondo-a ou não a navegar.",
      C: "em nome de quem a embarcação é registrada exclusivamente no Tribunal Marítimo, independentemente da inscrição.",
      D: "que exerce o comando da embarcação, responsável pela sua operação e manutenção em condições de segurança.",
      E: "em nome de quem a embarcação é inscrita na Capitania, sendo vedado o registro de sua propriedade no Tribunal.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 2º, XVII — proprietário é a “pessoa física ou jurídica, em nome de quem a propriedade da embarcação é inscrita na autoridade marítima e, quando legalmente exigido, no Tribunal Marítimo”.",
      B: "Errada. Esse é o conceito de Armador (art. 2º, III).",
      C: "Errada. Art. 2º, XVII — a propriedade é inscrita na autoridade marítima e, apenas quando legalmente exigido, também no Tribunal Marítimo.",
      D: "Errada. Esse é, em essência, o conceito de Comandante (art. 2º, IV), que é tripulante, não proprietário.",
      E: "Errada. Art. 2º, XVII — quando legalmente exigido, a propriedade é também inscrita no Tribunal Marítimo (Registro de Propriedade, inciso XVIII).",
    },
  },
  {
    id: "lesta-32",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "Um navio mercante brasileiro encontra-se atracado em um porto estrangeiro e o Comandante necessita tratar de assunto pertinente à Lei nº 9.537/1997 (LESTA) com a autoridade brasileira. De acordo com o art. 3º da Lei, assinale a opção correta:",
    alternativas: {
      A: "No exterior, a Lei deixa de se aplicar ao navio, que passa a se sujeitar só à legislação local.",
      B: "No exterior, a autoridade diplomática representa a autoridade marítima, no que for pertinente à Lei.",
      C: "No exterior, a autoridade marítima é representada pelo agente de navegação do armador no porto.",
      D: "No exterior, a representação da autoridade marítima cabe ao Comandante do navio de maior porte.",
      E: "No exterior, não há representação da autoridade marítima, e o assunto aguarda o retorno ao Brasil.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Art. 1º, § 1º — as embarcações brasileiras, exceto as de guerra, continuam sujeitas à Lei fora das águas sob jurisdição nacional, respeitada a soberania do Estado costeiro.",
      B: "Correta. Art. 3º, parágrafo único — “No exterior, a autoridade diplomática representa a autoridade marítima, no que for pertinente a esta Lei.”",
      C: "Errada. Art. 3º, parágrafo único — a representação cabe à autoridade diplomática, e não ao agente do armador.",
      D: "Errada. Art. 3º, parágrafo único — a Lei atribui a representação à autoridade diplomática.",
      E: "Errada. Art. 3º, parágrafo único — no exterior, a autoridade diplomática representa a autoridade marítima.",
    },
  },
  {
    id: "lesta-33",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "Nos termos do art. 4º, inciso II, da Lei nº 9.537/1997 (LESTA), com relação ao serviço de praticagem, é atribuição da autoridade marítima:",
    alternativas: {
      A: "executar diretamente o serviço de praticagem em todas as zonas de praticagem estabelecidas no território nacional.",
      B: "regulamentar o serviço, cabendo às associações de práticos estabelecer as zonas em que a praticagem é obrigatória.",
      C: "regulamentar o serviço, estabelecer as zonas de praticagem obrigatória e especificar as embarcações dispensadas.",
      D: "estabelecer as zonas de praticagem, cabendo à Autoridade Portuária especificar as embarcações dispensadas do serviço.",
      E: "regulamentar o serviço nas zonas de praticagem facultativa, sendo as obrigatórias definidas em lei específica.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. O serviço é executado por práticos habilitados, individualmente, organizados em associações ou contratados por empresas (art. 13); à autoridade marítima cabe regulamentá-lo (art. 4º, II).",
      B: "Errada. Art. 4º, II — o estabelecimento das zonas de praticagem obrigatória é atribuição da autoridade marítima.",
      C: "Correta. Art. 4º, II — compete à autoridade marítima “regulamentar o serviço de praticagem, estabelecer as zonas de praticagem em que a utilização do serviço é obrigatória e especificar as embarcações dispensadas do serviço”.",
      D: "Errada. Art. 4º, II — a especificação das embarcações dispensadas também é atribuição da autoridade marítima.",
      E: "Errada. Art. 4º, II — cabe à própria autoridade marítima estabelecer as zonas em que a utilização do serviço é obrigatória.",
    },
  },
  {
    id: "lesta-34",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "Uma empresa de navegação discordou da quantidade de tripulantes fixada pela autoridade marítima como tripulação de segurança de um de seus navios. De acordo com o art. 4º, inciso III, da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A tripulação de segurança é fixada pelo armador, cabendo à autoridade marítima apenas homologá-la.",
      B: "A quantidade fixada pela autoridade marítima é definitiva, não cabendo às partes interessadas interpor recurso.",
      C: "A tripulação de segurança é a quantidade máxima de tripulantes que podem estar a bordo da embarcação.",
      D: "A determinação cabe à autoridade marítima, assegurado às partes interessadas o direito de interpor recurso.",
      E: "A tripulação de segurança é fixada pelo Comandante, conforme o número de passageiros de cada viagem.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Art. 4º, III — a determinação da tripulação de segurança é atribuição da autoridade marítima, e não do armador.",
      B: "Errada. Art. 4º, III — é assegurado às partes interessadas o direito de interpor recurso quando discordarem da quantidade fixada.",
      C: "Errada. Art. 2º, XIX — tripulação de segurança é a quantidade MÍNIMA de tripulantes necessária a operar, com segurança, a embarcação.",
      D: "Correta. Art. 4º, III — compete à autoridade marítima “determinar a tripulação de segurança das embarcações, assegurado às partes interessadas o direito de interpor recurso, quando discordarem da quantidade fixada”.",
      E: "Errada. Art. 4º, III — a tripulação de segurança é determinada pela autoridade marítima.",
    },
  },
  {
    id: "lesta-35",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "Nos termos do art. 4º da Lei nº 9.537/1997 (LESTA), com relação aos equipamentos de bordo e às vistorias, assinale a opção correta:",
    alternativas: {
      A: "A homologação de equipamentos de bordo cabe às sociedades classificadoras, que também fixam a dotação mínima.",
      B: "As vistorias e a inspeção naval só podem ser executadas diretamente pela autoridade marítima, sem delegação.",
      C: "A inspeção naval pode ser delegada a entidades especializadas, mas as vistorias são privativas da autoridade marítima.",
      D: "A dotação mínima de equipamentos de segurança é fixada pelo armador, conforme o tipo de navegação pretendido.",
      E: "Cabe à autoridade marítima executar vistorias, diretamente ou por intermédio de delegação a entidades especializadas.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Art. 4º, IV e V — cabe à autoridade marítima determinar os equipamentos a serem homologados, estabelecer os requisitos para a homologação e a dotação mínima de equipamentos de segurança.",
      B: "Errada. Art. 4º, X — as vistorias podem ser executadas por delegação a entidades especializadas.",
      C: "Errada. A Lei prevê a delegação para as vistorias (art. 4º, X); a inspeção naval é executada pela autoridade marítima (art. 4º, IX).",
      D: "Errada. Art. 4º, V — estabelecer a dotação mínima de equipamentos e acessórios de segurança é atribuição da autoridade marítima.",
      E: "Correta. Art. 4º, X — compete à autoridade marítima “executar vistorias, diretamente ou por intermédio de delegação a entidades especializadas”.",
    },
  },
  {
    id: "lesta-36",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "Um navio sofreu avaria no sistema de governo próximo à costa e precisou fundear em local seguro para efetuar reparos. Com relação às áreas destinadas a essa finalidade, de acordo com o art. 4º, inciso VIII, da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "Cabe à autoridade marítima definir refúgios provisórios, onde as embarcações possam fundear ou varar para reparos.",
      B: "Os refúgios provisórios são definidos pela Autoridade Portuária, apenas dentro da área do porto organizado.",
      C: "Cabe à autoridade marítima definir somente áreas marítimas como refúgios provisórios, excluídas as áreas interiores.",
      D: "Os refúgios provisórios destinam-se apenas ao fundeio, sendo vedado varar embarcações para executar reparos.",
      E: "Cabe ao Comandante definir o refúgio provisório, comunicando-o à autoridade marítima depois da execução.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 4º, VIII — compete à autoridade marítima “definir áreas marítimas e interiores para constituir refúgios provisórios, onde as embarcações possam fundear ou varar, para execução de reparos”.",
      B: "Errada. Art. 4º, VIII — a definição dos refúgios provisórios é atribuição da autoridade marítima.",
      C: "Errada. Art. 4º, VIII — podem ser definidas áreas marítimas E interiores.",
      D: "Errada. Art. 4º, VIII — nos refúgios provisórios as embarcações podem fundear OU varar para a execução de reparos.",
      E: "Errada. Art. 4º, VIII — a definição dessas áreas cabe à autoridade marítima, e não ao Comandante.",
    },
  },
  {
    id: "lesta-37",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    tipo: "sequencia",
    enunciado: `Coloque (V) verdadeiro ou (F) falso nas afirmativas abaixo, relativas às normas que a autoridade marítima deve elaborar, conforme o art. 4º, inciso I, da Lei nº 9.537/1997 (LESTA), e assinale a opção correta:

( ) Normas para o cerimonial e o uso dos uniformes a bordo das embarcações nacionais.
( ) Normas para o registro e a certificação de helipontos das embarcações e plataformas, com vistas à homologação por parte do órgão competente.
( ) Normas para o cadastramento de empresas de navegação, peritos e sociedades classificadoras.
( ) Normas para a fixação dos salários e das condições de trabalho dos tripulantes.
( ) Normas para a aplicação de penalidade pelo Comandante.`,
    alternativas: {
      A: "(V) (F) (V) (F) (V)",
      B: "(V) (V) (V) (F) (V)",
      C: "(F) (V) (V) (F) (V)",
      D: "(V) (V) (F) (V) (F)",
      E: "(V) (V) (V) (V) (F)",
    },
    correta: "B",
    comentario: `Item a item (art. 4º, I, da LESTA):
1º Verdadeiro — alínea f: cerimonial e uso dos uniformes a bordo das embarcações nacionais.
2º Verdadeiro — alínea g: registro e certificação de helipontos das embarcações e plataformas, com vistas à homologação por parte do órgão competente.
3º Verdadeiro — alínea j: cadastramento de empresas de navegação, peritos e sociedades classificadoras.
4º Falso — salários e condições de trabalho não constam do art. 4º; o embarque e o desembarque do tripulante, por exemplo, submetem-se às regras do seu contrato de trabalho (art. 7º, parágrafo único).
5º Verdadeiro — alínea m: aplicação de penalidade pelo Comandante.`,
  },
  {
    id: "lesta-38",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "Uma embarcação de transporte de passageiros foi flagrada pela primeira vez trafegando sem proteção no eixo propulsor. De acordo com o art. 4º-A da Lei nº 9.537/1997 (LESTA), acrescido pela Lei nº 11.970/2009, assinale a opção correta:",
    alternativas: {
      A: "Por ser a primeira infração, o infrator recebe apenas advertência, aplicando-se a multa somente no caso de reincidência.",
      B: "A multa é multiplicada por três já na primeira infração, além da apreensão da embarcação e do cancelamento da habilitação.",
      C: "O infrator sujeita-se às medidas dos incisos I e II do art. 16 e às penalidades do art. 25, sem prejuízo das esferas cível e criminal.",
      D: "A aplicação das medidas administrativas e das penalidades do art. 4º-A exime o infrator da responsabilização nas esferas cível e criminal.",
      E: "A obrigatoriedade da proteção restringe-se ao motor, não alcançando o eixo e as demais partes móveis da embarcação.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Art. 25 — a LESTA não prevê a penalidade de advertência; desde a primeira infração aplicam-se as medidas e penalidades do art. 4º-A, § 1º.",
      B: "Errada. Art. 4º-A, § 2º — a multiplicação por três, a apreensão da embarcação e o cancelamento do certificado aplicam-se em caso de REINCIDÊNCIA.",
      C: "Correta. Art. 4º-A, § 1º — o tráfego sem a proteção sujeita o infrator às medidas administrativas dos incisos I e II do caput do art. 16 e às penalidades do art. 25; § 3º — isso não o exime da responsabilização nas esferas cível e criminal.",
      D: "Errada. Art. 4º-A, § 3º — a aplicação das medidas e penalidades “não exime o infrator da devida responsabilização nas esferas cível e criminal”.",
      E: "Errada. Art. 4º-A, caput — é obrigatória a proteção no motor, eixo e quaisquer outras partes móveis que possam promover riscos à integridade física dos passageiros e da tripulação.",
    },
  },
  {
    id: "lesta-39",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "Uma embarcação estrangeira, submetida à inspeção naval, apresentou condições operacionais precárias que representavam ameaça de danos ao meio ambiente. De acordo com o art. 5º da Lei nº 9.537/1997 (LESTA), essa embarcação pode ser ordenada a qualquer das providências abaixo, EXCETO:",
    alternativas: {
      A: "não entrar no porto.",
      B: "não sair do porto.",
      C: "sair das águas jurisdicionais brasileiras.",
      D: "ser incorporada aos bens da União.",
      E: "arribar em porto nacional.",
    },
    correta: "D",
    explicacoes: {
      A: "Afirmação correta (art. 5º, I — não entrar no porto). Não é a resposta.",
      B: "Afirmação correta (art. 5º, II — não sair do porto). Não é a resposta.",
      C: "Afirmação correta (art. 5º, III — sair das águas jurisdicionais). Não é a resposta.",
      D: "INCORRETA, portanto é a resposta. O art. 5º não prevê a incorporação da embarcação estrangeira aos bens da União; essa consequência consta do art. 17, § 2º, para a embarcação apreendida cuja irregularidade não for sanada em noventa dias.",
      E: "Afirmação correta (art. 5º, IV — arribar em porto nacional). Não é a resposta.",
    },
  },
  {
    id: "lesta-40",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "Em uma represa utilizada para lazer, motos aquáticas trafegam perigosamente junto à área de banhistas. Com relação à fiscalização desse tráfego, de acordo com o art. 6º da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A delegação aos municípios só é admitida nas praias marítimas, não alcançando as fluviais ou as lacustres.",
      B: "A fiscalização é privativa da autoridade marítima, sendo vedada a sua delegação a qualquer outro ente federativo.",
      C: "A autoridade marítima deverá delegar aos estados a fiscalização do tráfego nas praias de águas interiores.",
      D: "A delegação aos municípios abrange a fiscalização de todo o tráfego aquaviário nas águas interiores do respectivo município.",
      E: "A autoridade marítima poderá delegar aos municípios a fiscalização, também nas áreas adjacentes às praias lacustres.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Art. 6º — a delegação alcança as praias marítimas, fluviais ou lacustres.",
      B: "Errada. Art. 6º — a Lei admite a delegação aos municípios.",
      C: "Errada. Art. 6º — a delegação é facultativa (“poderá”) e dirigida aos municípios, não aos estados.",
      D: "Errada. Art. 6º — a delegação restringe-se ao tráfego que ponha em risco a integridade física de pessoas nas áreas adjacentes às praias.",
      E: "Correta. Art. 6º — a autoridade marítima poderá delegar aos municípios a fiscalização do tráfego de embarcações que ponham em risco a integridade física de qualquer pessoa nas áreas adjacentes às praias, “quer sejam marítimas, fluviais ou lacustres”.",
    },
  },
  {
    id: "lesta-41",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "Um hidroavião estrangeiro pousou na superfície de uma baía brasileira e aguardava autorização para se aproximar de um píer. Nesse mesmo local, encontrava-se fundeado um navio de guerra brasileiro. De acordo com o art. 1º da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A aeronave na superfície das águas sob jurisdição nacional está sujeita à Lei, no que couber.",
      B: "A aeronave está excluída da Lei, por se sujeitar apenas à legislação aeronáutica.",
      C: "O navio de guerra brasileiro, por estar em águas nacionais, sujeita-se a todo o previsto na Lei.",
      D: "A aeronave sujeita-se à Lei somente se for de matrícula brasileira, por força da nacionalidade.",
      E: "Embarcações e aeronaves estrangeiras só se sujeitam à Lei quando estiverem atracadas em portos.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 1º, § 2º — “As embarcações estrangeiras e as aeronaves na superfície das águas sob jurisdição nacional estão sujeitas, no que couber, ao previsto nesta Lei.”",
      B: "Errada. Art. 1º, § 2º — as aeronaves na superfície das águas sob jurisdição nacional estão sujeitas, no que couber, à Lei.",
      C: "Errada. Art. 1º, § 1º — a Lei ressalva as embarcações de guerra (“As embarcações brasileiras, exceto as de guerra...”).",
      D: "Errada. Art. 1º, § 2º — a Lei não distingue a nacionalidade da aeronave; basta estar na superfície das águas sob jurisdição nacional.",
      E: "Errada. Art. 1º, § 2º — a sujeição decorre de estarem nas águas sob jurisdição nacional, e não apenas atracadas.",
    },
  },
  {
    id: "lesta-42",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    tipo: "afirmativas",
    enunciado: `Analise as afirmativas abaixo, relativas às atribuições da autoridade marítima previstas no art. 4º da Lei nº 9.537/1997 (LESTA):

I) Estabelecer os limites da navegação interior.
II) Estabelecer os requisitos referentes às condições de segurança e habitabilidade e para a prevenção da poluição por parte de embarcações, plataformas ou suas instalações de apoio.
III) Elaborar normas para a arqueação, determinação da borda livre, lotação, identificação e classificação das embarcações.
IV) Julgar os acidentes e fatos da navegação ocorridos com embarcações nacionais.

Assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e II) são verdadeiras.",
      B: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      C: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      D: "Apenas as afirmativas I), III) e IV) são verdadeiras.",
      E: "Todas as afirmativas são verdadeiras.",
    },
    correta: "B",
    comentario: `I) Verdadeira — art. 4º, VI: estabelecer os limites da navegação interior.
II) Verdadeira — art. 4º, VII: estabelecer os requisitos referentes às condições de segurança e habitabilidade e para a prevenção da poluição por parte de embarcações, plataformas ou suas instalações de apoio.
III) Verdadeira — art. 4º, I, alínea d: elaborar normas para arqueação, determinação da borda livre, lotação, identificação e classificação das embarcações.
IV) Falsa — os acidentes e fatos da navegação são apurados pela autoridade marítima por meio de inquérito administrativo, para posterior JULGAMENTO NO TRIBUNAL MARÍTIMO (art. 33).`,
  },
  {
    id: "lesta-43",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. I – Disposições Gerais",
    enunciado: "De acordo com o art. 3º da Lei nº 9.537/1997 (LESTA), a autoridade marítima deve promover a implementação e a execução da Lei com o propósito de assegurar:",
    alternativas: {
      A: "a eficiência econômica do transporte aquaviário e a redução dos custos portuários para os armadores e afretadores nacionais.",
      B: "a segurança da navegação apenas no mar aberto, cabendo aos estados a segurança nas hidrovias interiores.",
      C: "a salvaguarda da vida humana, a segurança da navegação e a prevenção da poluição por embarcações e plataformas.",
      D: "a salvaguarda da vida humana e a defesa da soberania nacional por meio do emprego dos navios de guerra.",
      E: "a prevenção da poluição ambiental causada por embarcações estrangeiras em portos e terminais nacionais.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Art. 3º — os propósitos da Lei são de segurança e de prevenção da poluição, não de eficiência econômica.",
      B: "Errada. Art. 3º — a segurança da navegação abrange o mar aberto e as hidrovias interiores.",
      C: "Correta. Art. 3º — o propósito é assegurar a salvaguarda da vida humana e a segurança da navegação, no mar aberto e hidrovias interiores, e a prevenção da poluição ambiental por parte de embarcações, plataformas ou suas instalações de apoio.",
      D: "Errada. Art. 3º — a defesa da soberania não está entre os propósitos; e as embarcações de guerra são ressalvadas pela Lei (art. 1º, § 1º).",
      E: "Errada. Art. 3º — a prevenção da poluição alcança embarcações, plataformas ou suas instalações de apoio, sem restrição às estrangeiras.",
    },
  },
  {
    id: "lesta-44",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. II – Do Pessoal",
    enunciado: "Um Marinheiro de Convés foi designado pela empresa para exercer, a bordo, função para a qual não possuía o nível de habilitação exigido. Com relação à habilitação e ao embarque dos aquaviários, de acordo com o art. 7º da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "O nível de habilitação para cada cargo e função a bordo é fixado pelo armador, conforme a necessidade do serviço da embarcação.",
      B: "O embarque e o desembarque do tripulante submetem-se às regras estabelecidas pela autoridade marítima.",
      C: "A habilitação para os cargos de bordo é dispensada quando o Comandante autorizar o exercício da função.",
      D: "Os aquaviários devem possuir o nível de habilitação estabelecido pela autoridade marítima para os cargos e funções a bordo.",
      E: "O nível de habilitação é exigido apenas dos amadores, sendo a qualificação do aquaviário definida em contrato.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Art. 7º — o nível de habilitação é estabelecido pela autoridade marítima.",
      B: "Errada. Art. 7º, parágrafo único — o embarque e o desembarque do tripulante submetem-se às regras do seu CONTRATO DE TRABALHO.",
      C: "Errada. Art. 7º — a Lei não prevê dispensa da habilitação por autorização do Comandante.",
      D: "Correta. Art. 7º — “Os aquaviários devem possuir o nível de habilitação estabelecido pela autoridade marítima para o exercício de cargos e funções a bordo das embarcações.”",
      E: "Errada. Art. 7º — a exigência do nível de habilitação dirige-se expressamente aos aquaviários.",
    },
  },
  {
    id: "lesta-45",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. II – Do Pessoal",
    enunciado: "Durante uma longa travessia, nasceu uma criança a bordo de um navio mercante brasileiro. De acordo com o art. 8º da Lei nº 9.537/1997 (LESTA), assinale a opção correta quanto à atuação do Comandante:",
    alternativas: {
      A: "O Comandante deve aguardar a chegada ao porto para que a autoridade consular lavre o termo de nascimento.",
      B: "A lavratura do termo de nascimento a bordo compete ao médico de bordo, sendo vedada ao Comandante.",
      C: "Compete ao Comandante lavrar apenas os termos de óbito, sendo o nascimento registrado em terra pelos pais da criança.",
      D: "O Comandante deve comunicar o nascimento ao Tribunal Marítimo, a quem cabe lavrar o respectivo termo.",
      E: "Compete ao Comandante proceder à lavratura, em viagem, do termo de nascimento, nos termos da legislação específica.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Art. 8º, IV, a — a lavratura, em viagem, compete ao Comandante.",
      B: "Errada. Art. 8º, IV, a — a competência é atribuída ao Comandante.",
      C: "Errada. Art. 8º, IV, a — compete ao Comandante lavrar os termos de nascimento E de óbito ocorridos a bordo.",
      D: "Errada. Art. 8º, IV, a — a lavratura é feita pelo próprio Comandante, nos termos da legislação específica.",
      E: "Correta. Art. 8º, IV, a — compete ao Comandante proceder “à lavratura, em viagem de termos de nascimento e óbito ocorridos a bordo, nos termos da legislação específica”.",
    },
  },
  {
    id: "lesta-46",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. II – Do Pessoal",
    enunciado: "Um passageiro faleceu a bordo durante a viagem, deixando bagagem e valores em seu camarote. De acordo com o art. 8º da Lei nº 9.537/1997 (LESTA), compete ao Comandante:",
    alternativas: {
      A: "proceder ao inventário e à arrecadação dos bens, entregando-os à autoridade competente.",
      B: "entregar imediatamente os bens ao familiar que estiver embarcado na mesma viagem.",
      C: "lacrar o camarote e aguardar a autoridade marítima, a quem cabe fazer o inventário.",
      D: "proceder ao inventário dos bens e entregá-los ao armador, responsável pela guarda.",
      E: "remeter os bens ao Tribunal Marítimo, que decidirá sobre a sua destinação final.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 8º, IV, b — compete ao Comandante proceder “ao inventário e à arrecadação dos bens das pessoas que falecerem a bordo, entregando-os à autoridade competente, nos termos da legislação específica”.",
      B: "Errada. Art. 8º, IV, b — os bens arrecadados devem ser entregues à autoridade competente.",
      C: "Errada. Art. 8º, IV, b — o inventário e a arrecadação competem ao próprio Comandante.",
      D: "Errada. Art. 8º, IV, b — a entrega é feita à autoridade competente, e não ao armador.",
      E: "Errada. Art. 8º, IV, b — a destinação é a entrega à autoridade competente, nos termos da legislação específica.",
    },
  },
  {
    id: "lesta-47",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. II – Do Pessoal",
    enunciado: "De acordo com o art. 8º, inciso IV, alínea c, da Lei nº 9.537/1997 (LESTA), compete ao Comandante, nos termos da legislação específica, proceder:",
    alternativas: {
      A: "à realização de casamentos de tripulantes em qualquer circunstância da viagem.",
      B: "à realização de casamentos e à aprovação de testamentos in extremis.",
      C: "ao reconhecimento de paternidade e à lavratura de escrituras públicas a bordo.",
      D: "à aprovação de testamentos, vedada a realização de casamentos a bordo.",
      E: "à realização de divórcios consensuais entre passageiros embarcados.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Art. 8º, IV, c — a competência refere-se a casamentos e testamentos in extremis, e não em qualquer circunstância.",
      B: "Correta. Art. 8º, IV, c — compete ao Comandante proceder “à realização de casamentos e aprovação de testamentos in extremis, nos termos da legislação específica”.",
      C: "Errada. Art. 8º, IV — a Lei não atribui ao Comandante o reconhecimento de paternidade nem a lavratura de escrituras.",
      D: "Errada. Art. 8º, IV, c — a Lei inclui a realização de casamentos in extremis.",
      E: "Errada. Art. 8º, IV — a Lei não atribui ao Comandante a realização de divórcios.",
    },
  },
  {
    id: "lesta-48",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. II – Do Pessoal",
    tipo: "afirmativas",
    enunciado: `Durante a viagem, o Comandante de um navio presenciou algumas situações. Analise as afirmativas abaixo, relativas ao que ele deve comunicar à autoridade marítima, de acordo com o art. 8º, inciso V, da Lei nº 9.537/1997 (LESTA):

I) A alteração da característica luminosa de um farol da costa.
II) Um casco soçobrado, que constitui obstáculo à navegação no canal de acesso.
III) Uma infração às normas de tráfego cometida por outra embarcação.
IV) Uma colisão de sua embarcação com um píer durante a atracação.

Assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e II) são verdadeiras.",
      B: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      C: "Todas as afirmativas são verdadeiras.",
      D: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      E: "Apenas as afirmativas I), II) e IV) são verdadeiras.",
    },
    correta: "C",
    comentario: `Art. 8º, V, da LESTA — compete ao Comandante comunicar à autoridade marítima:
I) Verdadeira — alínea a: qualquer alteração dos sinais náuticos de auxílio à navegação.
II) Verdadeira — alínea a: qualquer obstáculo ou estorvo à navegação que encontrar.
III) Verdadeira — alínea c: infração da Lei ou das normas e dos regulamentos dela decorrentes, cometida por outra embarcação.
IV) Verdadeira — alínea b: acidentes e fatos da navegação ocorridos com sua embarcação.`,
  },
  {
    id: "lesta-49",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. II – Do Pessoal",
    enunciado: "O Comandante de uma embarcação deixou de comunicar à autoridade marítima um acidente da navegação ocorrido com o seu navio. De acordo com o parágrafo único do art. 8º da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "Sujeita-se somente à pena de multa, sendo a suspensão do certificado reservada aos casos de reincidência na mesma infração.",
      B: "Sujeita-se ao cancelamento do certificado de habilitação, por ser a comunicação de acidentes um dever essencial do Comandante do navio.",
      C: "Sujeita-se às penalidades de multa ou suspensão do certificado, que não podem ser cumuladas em uma mesma decisão.",
      D: "Sujeita-se, nos termos do art. 22, às penalidades de multa ou suspensão do certificado de habilitação, que podem ser cumulativas.",
      E: "Não se sujeita a penalidades, pois o descumprimento das competências do art. 8º gera apenas sanções disciplinares.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Art. 8º, parágrafo único — a suspensão pode ser aplicada independentemente de reincidência, inclusive cumulada com a multa.",
      B: "Errada. Art. 8º, parágrafo único — as penalidades previstas são multa ou suspensão do certificado, e não o cancelamento.",
      C: "Errada. Art. 8º, parágrafo único — as penalidades de multa e de suspensão “podem ser cumulativas”.",
      D: "Correta. Art. 8º, parágrafo único — o descumprimento sujeita o Comandante, nos termos do art. 22, “às penalidades de multa ou suspensão do certificado de habilitação, que podem ser cumulativas”.",
      E: "Errada. Art. 8º, parágrafo único — o descumprimento sujeita o Comandante às penalidades de multa ou suspensão do certificado de habilitação.",
    },
  },
  {
    id: "lesta-50",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. II – Do Pessoal",
    enunciado: "Durante a manobra de entrada no porto, um passageiro e o Prático embarcado discordaram de uma ordem do Comandante relativa à segurança de bordo. De acordo com o art. 9º da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "Somente os tripulantes estão sujeitos à autoridade do Comandante, não alcançando passageiros e Práticos.",
      B: "O Prático, por ser aquaviário não-tripulante, não se sujeita à autoridade do Comandante durante a manobra.",
      C: "Os passageiros sujeitam-se à autoridade do Comandante somente quando a embarcação estiver em mar aberto.",
      D: "A autoridade do Comandante alcança apenas as pessoas que constam do rol de equipagem da embarcação.",
      E: "Todas as pessoas a bordo, inclusive o passageiro e o Prático, estão sujeitas à autoridade do Comandante.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Art. 9º — a sujeição alcança TODAS as pessoas a bordo, inclusive passageiros e profissionais não-tripulantes.",
      B: "Errada. Art. 9º — o Prático, como qualquer pessoa a bordo, sujeita-se à autoridade do Comandante, a quem presta assessoria (art. 12).",
      C: "Errada. Art. 9º — a Lei não faz distinção quanto ao tipo de navegação.",
      D: "Errada. Art. 9º — a sujeição alcança todas as pessoas a bordo, e não apenas as constantes do rol de equipagem.",
      E: "Correta. Art. 9º — “Todas as pessoas a bordo estão sujeitas à autoridade do Comandante.”",
    },
  },
  {
    id: "lesta-51",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. II – Do Pessoal",
    enunciado: "Um passageiro, visivelmente alterado, passou a agredir outras pessoas a bordo, ameaçando também a segurança da embarcação. De acordo com o art. 10 da Lei nº 9.537/1997 (LESTA), assinale a opção correta quanto à atuação do Comandante:",
    alternativas: {
      A: "Pode ordenar a detenção em camarote ou alojamento, com algemas se necessário, quando imprescindível.",
      B: "Pode determinar a detenção do passageiro, mas a Lei veda expressamente o emprego de algemas a bordo.",
      C: "Deve aguardar a chegada ao porto, pois não lhe cabe deter pessoas que não pertençam à tripulação.",
      D: "Pode ordenar a detenção somente após autorização da autoridade marítima, solicitada por rádio.",
      E: "Pode determinar a detenção do passageiro apenas se a embarcação estiver em águas jurisdicionais.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 10, III — o Comandante pode “ordenar a detenção de pessoa em camarote ou alojamento, se necessário com algemas, quando imprescindível para a manutenção da integridade física de terceiros, da embarcação ou da carga”.",
      B: "Errada. Art. 10, III — a Lei admite o uso de algemas, se necessário.",
      C: "Errada. Art. 10, III — a detenção pode alcançar qualquer pessoa, e todas as pessoas a bordo estão sujeitas à sua autoridade (art. 9º).",
      D: "Errada. Art. 10 — trata-se de poder do Comandante no exercício de suas funções, sem exigência de autorização prévia.",
      E: "Errada. Art. 10 — a Lei não condiciona esse poder à localização da embarcação; e a Lei acompanha a embarcação brasileira fora das águas nacionais (art. 1º, § 1º).",
    },
  },
  {
    id: "lesta-52",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. II – Do Pessoal",
    enunciado: "De acordo com o art. 10 da Lei nº 9.537/1997 (LESTA), o Comandante, no exercício de suas funções e para garantia da segurança das pessoas, da embarcação e da carga transportada, pode adotar as medidas abaixo, EXCETO:",
    alternativas: {
      A: "impor sanções disciplinares previstas na legislação pertinente.",
      B: "apreender o certificado de habilitação de um tripulante.",
      C: "ordenar o desembarque de qualquer pessoa.",
      D: "ordenar a detenção de pessoa em camarote ou alojamento.",
      E: "determinar o alijamento de carga.",
    },
    correta: "B",
    explicacoes: {
      A: "Afirmação correta (art. 10, I). Não é a resposta.",
      B: "INCORRETA, portanto é a resposta. A apreensão do certificado de habilitação é medida administrativa da AUTORIDADE MARÍTIMA (art. 16, I), e não poder do Comandante.",
      C: "Afirmação correta (art. 10, II). Não é a resposta.",
      D: "Afirmação correta (art. 10, III — se necessário com algemas, quando imprescindível). Não é a resposta.",
      E: "Afirmação correta (art. 10, IV). Não é a resposta.",
    },
  },
  {
    id: "lesta-53",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. II – Do Pessoal",
    enunciado: "Durante a viagem, o Comandante de um navio sofreu um mal súbito que o impediu de exercer o comando. Havia a bordo o Imediato, o Chefe de Máquinas e um Prático. De acordo com o art. 11 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "O Prático assume o comando, por ser o profissional mais qualificado a bordo para conduzir a embarcação naquela área de praticagem.",
      B: "O substituto é escolhido pelo armador, que comunica a sua decisão à autoridade marítima por meio do agente local.",
      C: "O Comandante é substituído por outro tripulante, segundo a precedência hierárquica estabelecida pela autoridade marítima.",
      D: "O substituto é eleito pelos oficiais de bordo, devendo a escolha ser registrada no Diário de Navegação do navio.",
      E: "O Comandante é substituído pelo tripulante mais antigo na empresa, independentemente do cargo exercido a bordo.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Art. 11 — o substituto é outro TRIPULANTE; o Prático é aquaviário não-tripulante (art. 2º, XV) e assessora o Comandante (art. 12).",
      B: "Errada. Art. 11 — a substituição segue a precedência hierárquica estabelecida pela autoridade marítima.",
      C: "Correta. Art. 11 — “O Comandante, no caso de impedimento, é substituído por outro tripulante, segundo a precedência hierárquica, estabelecida pela autoridade marítima, dos cargos e funções a bordo das embarcações.”",
      D: "Errada. Art. 11 — não há eleição; segue-se a precedência hierárquica dos cargos e funções a bordo.",
      E: "Errada. Art. 11 — o critério é a precedência hierárquica dos cargos e funções, e não a antiguidade na empresa.",
    },
  },
  {
    id: "lesta-54",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. II – Do Pessoal",
    tipo: "sequencia",
    enunciado: `Coloque (V) verdadeiro ou (F) falso nas afirmativas abaixo, de acordo com os arts. 7º a 11 da Lei nº 9.537/1997 (LESTA), e assinale a opção correta:

( ) Compete ao Comandante cumprir e fazer cumprir a bordo a legislação, as normas e os regulamentos, bem como os atos e as resoluções internacionais ratificados pelo Brasil.
( ) Compete ao Comandante manter a disciplina a bordo.
( ) O Comandante pode determinar o alijamento de carga para garantia da segurança das pessoas, da embarcação e da carga transportada.
( ) O embarque e o desembarque do tripulante submetem-se às regras estabelecidas pelo Comandante.
( ) O Comandante pode ordenar o desembarque somente de passageiros, não de tripulantes.`,
    alternativas: {
      A: "(V) (F) (V) (F) (F)",
      B: "(V) (V) (F) (F) (V)",
      C: "(F) (V) (V) (V) (F)",
      D: "(V) (V) (V) (F) (F)",
      E: "(V) (V) (V) (V) (F)",
    },
    correta: "D",
    comentario: `Item a item:
1º Verdadeiro — art. 8º, I.
2º Verdadeiro — art. 8º, III.
3º Verdadeiro — art. 10, IV.
4º Falso — art. 7º, parágrafo único: o embarque e o desembarque do tripulante submetem-se às regras do seu CONTRATO DE TRABALHO.
5º Falso — art. 10, II: o Comandante pode ordenar o desembarque de QUALQUER pessoa.`,
  },
  {
    id: "lesta-55",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. II – Do Pessoal",
    enunciado: "Com relação às competências do Comandante previstas no art. 8º, incisos I e II, da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "Cumprir e fazer cumprir a bordo apenas a legislação nacional, pois os atos e as resoluções internacionais são de responsabilidade do armador.",
      B: "Cumprir a bordo os procedimentos de segurança da navegação, cabendo ao Imediato a preservação do meio ambiente.",
      C: "Fazer cumprir a bordo as normas da autoridade marítima, exceto quando a embarcação estiver fora de águas nacionais.",
      D: "Cumprir os procedimentos de segurança da embarcação, sendo a segurança da carga atribuição exclusiva do embarcador.",
      E: "Cumprir e fazer cumprir a bordo os procedimentos para a salvaguarda da vida humana, a preservação do meio ambiente e a segurança da navegação.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Art. 8º, I — o Comandante deve cumprir e fazer cumprir também os atos e as resoluções internacionais ratificados pelo Brasil.",
      B: "Errada. Art. 8º, II — a preservação do meio ambiente também está entre as competências do Comandante.",
      C: "Errada. Art. 1º, § 1º — a embarcação brasileira continua sujeita à Lei fora das águas sob jurisdição nacional.",
      D: "Errada. Art. 8º, II — a competência abrange a segurança da própria embarcação e da carga.",
      E: "Correta. Art. 8º, II — compete ao Comandante “cumprir e fazer cumprir a bordo, os procedimentos estabelecidos para a salvaguarda da vida humana, para a preservação do meio ambiente e para a segurança da navegação, da própria embarcação e da carga”.",
    },
  },
  {
    id: "lesta-56",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. II – Do Pessoal",
    enunciado: "O Mestre de uma embarcação de pesca é, para os efeitos da Lei nº 9.537/1997 (LESTA), considerado Comandante. Com relação ao conceito de Comandante e à sua autoridade, de acordo com os arts. 2º e 9º da Lei, assinale a opção correta:",
    alternativas: {
      A: "O Comandante, também denominado Mestre, Arrais ou Patrão, é o tripulante responsável pela operação e manutenção da embarcação.",
      B: "O Comandante é o proprietário da embarcação, em nome de quem ela está inscrita na autoridade marítima e registrada no Tribunal Marítimo.",
      C: "O Mestre e o Arrais não são considerados Comandantes, por operarem apenas embarcações de pequeno porte em águas interiores.",
      D: "A autoridade do Comandante alcança somente os tripulantes, cabendo aos passageiros obedecer apenas às regras do contrato.",
      E: "O Comandante é o tripulante responsável pela operação da embarcação, cabendo ao armador a responsabilidade pela carga.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 2º, IV — Comandante (também denominado Mestre, Arrais ou Patrão) é o tripulante responsável pela operação e manutenção de embarcação, em condições de segurança, extensivas à carga, aos tripulantes e às demais pessoas a bordo; art. 9º — todas as pessoas a bordo estão sujeitas à sua autoridade.",
      B: "Errada. Esse é o conceito de Proprietário (art. 2º, XVII).",
      C: "Errada. Art. 2º, IV — Mestre, Arrais e Patrão são denominações do Comandante.",
      D: "Errada. Art. 9º — todas as pessoas a bordo estão sujeitas à autoridade do Comandante.",
      E: "Errada. Art. 2º, IV — as condições de segurança de que é responsável o Comandante são extensivas à carga, aos tripulantes e às demais pessoas a bordo.",
    },
  },
  {
    id: "lesta-57",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. III – Do Serviço de Praticagem",
    enunciado: "Durante a manobra de atracação, o Prático embarcado passou a orientar o Comandante sobre as correntes locais e os pontos de guinada do canal. De acordo com o art. 12 da Lei nº 9.537/1997 (LESTA), assinale a opção correta quanto ao serviço de praticagem:",
    alternativas: {
      A: "Consiste na transferência do comando da embarcação ao Prático durante toda a sua permanência no canal.",
      B: "Consiste em atividades profissionais de assessoria ao Comandante, requeridas por peculiaridades locais.",
      C: "Consiste em atividades de fiscalização do tráfego aquaviário, exercidas em nome da autoridade marítima.",
      D: "Consiste em assessoria ao armador, requerida para reduzir os custos de manobra nos portos organizados.",
      E: "Consiste em atividades de assessoria ao Comandante, requeridas apenas em condições meteorológicas adversas.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Art. 12 — a praticagem é assessoria ao Comandante; todas as pessoas a bordo, inclusive o Prático, estão sujeitas à autoridade do Comandante (art. 9º).",
      B: "Correta. Art. 12 — “O serviço de praticagem consiste no conjunto de atividades profissionais de assessoria ao Comandante requeridas por força de peculiaridades locais que dificultem a livre e segura movimentação da embarcação.”",
      C: "Errada. Art. 12 — a praticagem é assessoria ao Comandante, e não atividade de fiscalização.",
      D: "Errada. Art. 12 — a assessoria é prestada ao Comandante, em razão de peculiaridades locais que dificultem a movimentação segura.",
      E: "Errada. Art. 12 — a praticagem é requerida por peculiaridades locais que dificultem a livre e segura movimentação, e não apenas pelo mau tempo.",
    },
  },
  {
    id: "lesta-58",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. III – Do Serviço de Praticagem",
    enunciado: "Um grupo de práticos habilitados em determinada zona de praticagem discutia as formas pelas quais poderiam exercer a atividade. De acordo com o art. 13, caput, da Lei nº 9.537/1997 (LESTA), o serviço de praticagem será executado por práticos devidamente habilitados:",
    alternativas: {
      A: "exclusivamente organizados em associações reconhecidas pela autoridade marítima.",
      B: "exclusivamente na condição de servidores públicos vinculados à autoridade marítima.",
      C: "individualmente, organizados em associações ou contratados por empresas.",
      D: "individualmente ou em associações, sendo vedada a sua contratação por empresas.",
      E: "somente quando contratados pelos armadores das embarcações que demandam o porto.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Art. 13, caput — a Lei admite também o exercício individual e a contratação por empresas.",
      B: "Errada. Art. 13, caput — os práticos não são servidores públicos; atuam individualmente, em associações ou contratados por empresas.",
      C: "Correta. Art. 13, caput — “O serviço de praticagem será executado por práticos devidamente habilitados, individualmente, organizados em associações ou contratados por empresas.”",
      D: "Errada. Art. 13, caput — a contratação por empresas é expressamente admitida.",
      E: "Errada. Art. 13, caput — a Lei não restringe a execução do serviço à contratação pelos armadores.",
    },
  },
  {
    id: "lesta-59",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. III – Do Serviço de Praticagem",
    enunciado: "Um prático habilitado na Zona de Praticagem de Santos pretende passar a atuar também na Zona de Praticagem do Rio de Janeiro. De acordo com o art. 13, § 1º, da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A habilitação em uma zona vale para todo o país, bastando comunicar a nova área à autoridade marítima.",
      B: "Basta o estágio de qualificação na nova zona, pois o prático já foi aprovado em exame na zona de origem.",
      C: "A inscrição na nova zona depende apenas da aceitação pela associação de práticos que nela já atua.",
      D: "A inscrição é concedida para cada zona de praticagem, após aprovação em exame e estágio de qualificação.",
      E: "A atuação em outra zona depende somente do cumprimento da frequência mínima de manobras na zona de origem.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Art. 13, § 1º — a inscrição é concedida especificamente para cada zona de praticagem.",
      B: "Errada. Art. 13, § 1º — a inscrição na zona exige aprovação em exame E estágio de qualificação.",
      C: "Errada. Art. 13, § 1º — os requisitos são estabelecidos pela autoridade marítima, e o § 3º assegura a todo prático o livre exercício do serviço.",
      D: "Correta. Art. 13, § 1º — a inscrição de aquaviários como práticos é “concedida especificamente para cada zona de praticagem após a aprovação em exame e estágio de qualificação”.",
      E: "Errada. A frequência mínima de manobra relaciona-se à manutenção da habilitação (art. 13, § 2º), e não à inscrição em outra zona.",
    },
  },
  {
    id: "lesta-60",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. III – Do Serviço de Praticagem",
    enunciado: "Um prático afastou-se das manobras por longo período e deixou de cumprir a frequência mínima estabelecida para a sua zona de praticagem. De acordo com o art. 13, § 2º, da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A frequência mínima de manobra é condição apenas para a inscrição inicial do prático na zona, não para a manutenção da habilitação.",
      B: "A frequência mínima de manobra é fixada pela associação de práticos da zona, sem interferência da autoridade marítima.",
      C: "A habilitação do prático é vitalícia, sendo a frequência mínima de manobra apenas um critério para a escala de rodízio.",
      D: "A frequência mínima de manobra é estabelecida pela Autoridade Portuária, conforme o movimento de navios do porto.",
      E: "A manutenção da habilitação do prático depende do cumprimento da frequência mínima de manobra fixada pela autoridade marítima.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Art. 13, § 2º — o cumprimento da frequência mínima é condição para a MANUTENÇÃO da habilitação.",
      B: "Errada. Art. 13, § 2º — a frequência mínima é estabelecida pela autoridade marítima.",
      C: "Errada. Art. 13, § 2º — a manutenção da habilitação depende da frequência mínima de manobra; ela não é vitalícia.",
      D: "Errada. Art. 13, § 2º — a frequência mínima é estabelecida pela autoridade marítima, e não pela Autoridade Portuária.",
      E: "Correta. Art. 13, § 2º — “A manutenção da habilitação do prático depende do cumprimento da freqüência mínima de manobra estabelecida pela autoridade marítima.”",
    },
  },
  {
    id: "lesta-61",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. III – Do Serviço de Praticagem",
    enunciado: "O Comandante de um navio de bandeira brasileira que demanda frequentemente o mesmo porto deseja conduzir o seu navio, sem prático, no interior da zona de praticagem. De acordo com o art. 13, § 4º, da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A autoridade marítima pode habilitá-lo a conduzir o navio sob seu comando na zona, ou em parte dela, como prático nessa situação exclusiva.",
      B: "A habilitação pode ser concedida a Comandantes de navios de qualquer bandeira, desde que demandem o porto com regularidade.",
      C: "Uma vez habilitado, o Comandante pode prestar o serviço de praticagem a outras embarcações na mesma zona de praticagem.",
      D: "A habilitação é concedida para toda a zona de praticagem, não sendo admitida a habilitação para apenas parte dela.",
      E: "A Lei veda a habilitação de Comandantes, pois a praticagem é exercida exclusivamente por práticos aquaviários não-tripulantes inscritos na zona.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 13, § 4º — a autoridade marítima pode habilitar Comandantes de navios de bandeira brasileira a conduzir a embarcação sob seu comando no interior de zona de praticagem específica ou em parte dela, os quais serão considerados como práticos nesta situação exclusiva.",
      B: "Errada. Art. 13, § 4º — a habilitação alcança apenas Comandantes de navios de bandeira brasileira.",
      C: "Errada. Art. 13, § 4º — o Comandante é considerado prático apenas para conduzir a embarcação SOB SEU COMANDO (“nesta situação exclusiva”).",
      D: "Errada. Art. 13, § 4º — a habilitação pode ser para zona de praticagem específica “ou em parte dela”.",
      E: "Errada. Art. 13, § 4º — a Lei admite expressamente essa habilitação.",
    },
  },
  {
    id: "lesta-62",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. III – Do Serviço de Praticagem",
    enunciado: "De acordo com os arts. 13 e 14 da Lei nº 9.537/1997 (LESTA), com relação ao serviço de praticagem, considerado atividade essencial, a autoridade marítima poderá adotar as providências abaixo, EXCETO:",
    alternativas: {
      A: "estabelecer o número de práticos necessário para cada zona de praticagem.",
      B: "dispensar o uso de prático nas zonas obrigatórias enquanto faltarem práticos.",
      C: "fixar o preço do serviço em cada zona de praticagem.",
      D: "requisitar o serviço de práticos.",
      E: "estabelecer a frequência mínima de manobra exigida para a manutenção da habilitação.",
    },
    correta: "B",
    explicacoes: {
      A: "Afirmação correta (art. 14, parágrafo único, I). Não é a resposta.",
      B: "INCORRETA, portanto é a resposta. O art. 14, parágrafo único, não prevê a dispensa do serviço por falta de práticos; ao contrário, o serviço deve estar permanentemente disponível, e a especificação das embarcações dispensadas é matéria de regulamentação (art. 4º, II).",
      C: "Afirmação correta (art. 14, parágrafo único, II). Não é a resposta.",
      D: "Afirmação correta (art. 14, parágrafo único, III). Não é a resposta.",
      E: "Afirmação correta (art. 13, § 2º — a manutenção da habilitação depende da frequência mínima de manobra estabelecida pela autoridade marítima). Não é a resposta.",
    },
  },
  {
    id: "lesta-63",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. III – Do Serviço de Praticagem",
    enunciado: "Armadores e práticos de determinada zona de praticagem não chegaram a um acordo sobre o valor do serviço, havendo risco de interrupção do atendimento aos navios. De acordo com o art. 14 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "O preço do serviço é sempre livre, cabendo à autoridade marítima apenas mediar as negociações entre as partes interessadas.",
      B: "Diante do impasse, o serviço de praticagem pode ser suspenso até a celebração de acordo entre armadores e práticos.",
      C: "Para assegurar a disponibilidade do serviço, a autoridade marítima poderá fixar o preço do serviço na zona de praticagem.",
      D: "O preço do serviço é fixado anualmente pelo Poder Executivo, considerando a gravidade e a complexidade das manobras.",
      E: "O preço do serviço é fixado pela Autoridade Portuária, por se tratar de serviço prestado no porto organizado.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Art. 14, parágrafo único, II — a autoridade marítima poderá fixar o preço do serviço.",
      B: "Errada. Art. 14, caput — o serviço é atividade essencial e deve estar permanentemente disponível nas zonas de praticagem.",
      C: "Correta. Art. 14, parágrafo único, II — para assegurar que o serviço, atividade essencial, esteja permanentemente disponível, a autoridade marítima poderá “fixar o preço do serviço em cada zona de praticagem”.",
      D: "Errada. A fixação anual pelo Poder Executivo, considerando a gravidade, refere-se ao valor das MULTAS (art. 26).",
      E: "Errada. Art. 14, parágrafo único, II — a fixação do preço cabe à autoridade marítima.",
    },
  },
  {
    id: "lesta-64",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. III – Do Serviço de Praticagem",
    enunciado: "O Prático Carlos, escalado para uma manobra, recusou-se sem justificativa a prestar o serviço, e já havia sido punido anteriormente pela mesma conduta. De acordo com os arts. 15 e 28 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "Sujeita-se à suspensão do certificado por até doze meses, pois o cancelamento só é aplicável em caso de dano ao navio assistido.",
      B: "Sujeita-se ao cancelamento do certificado, sem possibilidade de reabilitação, por se tratar de atividade essencial.",
      C: "Sujeita-se ao cancelamento do certificado e poderá requerer a reabilitação após um ano, dispensado o novo exame.",
      D: "Sujeita-se ao cancelamento do certificado; decorridos dois anos, poderá requerer a reabilitação, cumprindo todos os requisitos.",
      E: "Sujeita-se apenas à multa, pois a recusa do prático não autoriza a suspensão ou o cancelamento do certificado.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Art. 15 — havendo reincidência, a pena prevista é o cancelamento do certificado.",
      B: "Errada. Art. 28 — decorridos dois anos, o infrator poderá requerer a sua reabilitação.",
      C: "Errada. Art. 28 — o prazo é de dois anos, e o infrator deve submeter-se a todos os requisitos estabelecidos para a certificação de habilitação.",
      D: "Correta. Art. 15 — o prático não pode recusar-se à prestação do serviço, sob pena de suspensão do certificado ou, em caso de reincidência, cancelamento deste; art. 28 — decorridos dois anos da pena de cancelamento, o infrator poderá requerer a reabilitação, submetendo-se a todos os requisitos para a certificação.",
      E: "Errada. Art. 15 — a recusa sujeita o prático à suspensão ou, na reincidência, ao cancelamento do certificado.",
    },
  },
  {
    id: "lesta-65",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. III – Do Serviço de Praticagem",
    tipo: "afirmativas",
    enunciado: `Analise as afirmativas abaixo, relativas ao serviço de praticagem, de acordo com a Lei nº 9.537/1997 (LESTA):

I) O prático é aquaviário não-tripulante que presta serviços de praticagem embarcado.
II) É assegurado a todo prático, na forma prevista no caput do art. 13, o livre exercício do serviço de praticagem.
III) O serviço de praticagem deve estar disponível nas zonas de praticagem apenas durante o horário de funcionamento do porto.
IV) Compete à autoridade marítima estabelecer as zonas de praticagem em que a utilização do serviço é obrigatória.

Assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e II) são verdadeiras.",
      B: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      C: "Apenas as afirmativas I), III) e IV) são verdadeiras.",
      D: "Apenas as afirmativas II) e IV) são verdadeiras.",
      E: "Apenas as afirmativas I), II) e IV) são verdadeiras.",
    },
    correta: "E",
    comentario: `I) Verdadeira — art. 2º, XV: “Prático - aquaviário não-tripulante que presta serviços de praticagem embarcado.”
II) Verdadeira — art. 13, § 3º: é assegurado a todo prático o livre exercício do serviço de praticagem.
III) Falsa — art. 14, caput: o serviço, considerado atividade essencial, deve estar PERMANENTEMENTE disponível nas zonas de praticagem estabelecidas.
IV) Verdadeira — art. 4º, II: compete à autoridade marítima estabelecer as zonas de praticagem em que a utilização do serviço é obrigatória e especificar as embarcações dispensadas.`,
  },
  {
    id: "lesta-66",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. III – Do Serviço de Praticagem",
    tipo: "sequencia",
    enunciado: `Coloque (V) verdadeiro ou (F) falso nas afirmativas abaixo, de acordo com o Capítulo III (Do Serviço de Praticagem) da Lei nº 9.537/1997 (LESTA), e assinale a opção correta:

( ) A praticagem é requerida por força de peculiaridades locais que dificultem a livre e segura movimentação da embarcação.
( ) Para assegurar a disponibilidade do serviço, a autoridade marítima poderá requisitar o serviço de práticos.
( ) A recusa do prático à prestação do serviço sujeita-o, desde a primeira ocorrência, ao cancelamento do certificado de habilitação.
( ) A inscrição de aquaviários como práticos obedecerá aos requisitos estabelecidos pela autoridade marítima.
( ) Os práticos devem ser obrigatoriamente organizados em uma única associação por zona de praticagem.`,
    alternativas: {
      A: "(V) (V) (F) (V) (F)",
      B: "(V) (F) (F) (V) (F)",
      C: "(V) (V) (V) (V) (F)",
      D: "(F) (V) (F) (V) (V)",
      E: "(V) (V) (F) (F) (F)",
    },
    correta: "A",
    comentario: `Item a item:
1º Verdadeiro — art. 12.
2º Verdadeiro — art. 14, parágrafo único, III.
3º Falso — art. 15: a recusa sujeita o prático à SUSPENSÃO do certificado; o cancelamento aplica-se em caso de REINCIDÊNCIA.
4º Verdadeiro — art. 13, § 1º.
5º Falso — art. 13, caput: o serviço é executado por práticos habilitados, individualmente, organizados em associações ou contratados por empresas.`,
  },
  {
    id: "lesta-67",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. III – Do Serviço de Praticagem",
    enunciado: "Determinada zona de praticagem passou a ter número de práticos insuficiente, com atrasos nas manobras dos navios. Nos termos do art. 14 da Lei nº 9.537/1997 (LESTA), e considerando que a praticagem é atividade essencial, assinale a opção correta:",
    alternativas: {
      A: "A associação de práticos da zona é quem define, livremente, o número de práticos necessário.",
      B: "A autoridade marítima poderá estabelecer o número de práticos necessário para a zona.",
      C: "O número de práticos de cada zona é fixado em lei, não podendo ser alterado pela autoridade.",
      D: "Os armadores poderão contratar práticos de outras zonas, dispensada a habilitação específica.",
      E: "A autoridade marítima deverá declarar a praticagem facultativa na zona até a sua normalização.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Art. 14, parágrafo único, I — a atribuição é da autoridade marítima.",
      B: "Correta. Art. 14, parágrafo único, I — para assegurar a disponibilidade permanente do serviço, a autoridade marítima poderá “estabelecer o número de práticos necessário para cada zona de praticagem”.",
      C: "Errada. Art. 14, parágrafo único, I — o número de práticos é estabelecido pela autoridade marítima.",
      D: "Errada. Art. 13, § 1º — a inscrição como prático é concedida especificamente para cada zona de praticagem.",
      E: "Errada. Art. 14 — o serviço deve estar permanentemente disponível; a Lei prevê como instrumentos o número de práticos, o preço e a requisição do serviço.",
    },
  },
);
