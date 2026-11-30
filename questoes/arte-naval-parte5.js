// Questões elaboradas a partir do livro "Arte Naval" (Maurílio M. Fonseca, 8ª ed., 2019) — capítulos da bibliografia do PSCPP.
// Cap. 1 – Nomenclatura do Navio (artenaval-51 a artenaval-60)
// Cap. 2 – Geometria do Navio (artenaval-61 a artenaval-71)
// Cap. 3 – Classificação dos Navios (artenaval-72 a artenaval-79)
// O campo `capitulo` corresponde à coluna questoes.capitulo no Supabase (filtro de capítulos em "Novo simulado").
QUESTOES.push(
  {
    id: "artenaval-51",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 1 – Nomenclatura do Navio",
    enunciado: "O Prático Bezerra, ao se aproximar em sua lancha pela popa de um navio mercante fundeado, observou as formas do casco naquela região. Com relação à nomenclatura das partes do casco junto à popa, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "Painel de popa é a parte curva do costado, logo abaixo da almeida, que forma com ela um ângulo obtuso ou uma curvatura.",
      B: "Grinalda é a parte superior do painel de popa, e almeida é a parte curva do costado logo abaixo do painel.",
      C: "Balanço de popa é a parte da popa por ante a vante da quilha, e balanço de proa, a parte da proa por ante a ré da quilha.",
      D: "Delgados são as partes mais cheias da carena, a meia-nau, de um e de outro bordo, junto ao bojo.",
      E: "Calcanhar é a saliência formada na carena em torno do eixo do hélice, comum nos navios de dois eixos.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. É o contrário: a almeida é a parte curva do costado, na popa, logo ABAIXO do painel, formando com ele um ângulo obtuso ou uma curvatura (art. 1.27); painel é a parte do costado na popa, entre as alhetas (art. 1.25).",
      B: "Correta. Grinalda é a parte superior do painel de popa (art. 1.26), e almeida é a parte curva do costado, na popa, logo abaixo do painel (art. 1.27).",
      C: "Errada. Balanço de proa é a parte da proa por ANTE A VANTE da quilha (art. 1.35), e balanço de popa, a parte da popa por ANTE A RÉ da quilha (art. 1.36).",
      D: "Errada. Delgados são as partes da carena MAIS AFILADAS a vante e a ré, junto à roda de proa e ao cadaste (art. 1.28).",
      E: "Errada. A saliência em torno do eixo do hélice é o bosso do eixo (art. 1.34). Calcanhar (skeg) é a parte saliente formada pelo pé de cadaste e pela extremidade posterior da quilha, comum nos navios de leme compensado (art. 1.31).",
    },
  },
  {
    id: "artenaval-52",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 1 – Nomenclatura do Navio",
    enunciado: "Com relação às fiadas de chapas e às junções do chapeamento do casco, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "Resbordo é a fiada de chapas do costado no encontro com o convés resistente, sempre contínua de proa a popa.",
      B: "Cintado é a primeira fiada de chapas do forro exterior do fundo, de um e de outro lado da quilha.",
      C: "Bainha é qualquer mudança brusca de direção na superfície externa do casco, em uma antepara ou em uma caverna.",
      D: "O cintado tem a mesma largura em todo o comprimento do navio e, em geral, chapas mais espessas que as contíguas.",
      E: "Quina é o interstício, por meio de solda, entre duas chapas contíguas de um chapeamento qualquer do navio.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Essa é a definição de cintado (sheer strake), art. 1.29. Resbordo é a primeira fiada de chapas do forro exterior do fundo, de cada lado da quilha (art. 1.30).",
      B: "Errada. Essa é a definição de resbordo (art. 1.30). Cintado é a fiada de chapas do costado no encontro com o convés resistente (art. 1.29).",
      C: "Errada. Mudança brusca de direção é a quina (knuckle), art. 1.32. Bainha (seam) é o interstício por meio de solda entre duas chapas ou duas tábuas contíguas (art. 1.33).",
      D: "Correta. O cintado é sempre contínuo de proa a popa, tem a mesma largura em todo o comprimento e suas chapas, em geral, têm maior espessura que as contíguas (art. 1.29).",
      E: "Errada. Esse interstício é a bainha (art. 1.33). Quina é qualquer mudança brusca de direção na superfície do casco, em um chapeamento, antepara ou caverna (art. 1.32).",
    },
  },
  {
    id: "artenaval-53",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 1 – Nomenclatura do Navio",
    tipo: "sequencia",
    enunciado: `Associe os termos da coluna A com as descrições da coluna B, relativas às superestruturas e partes do casco, de acordo com Maurílio M. Fonseca, no livro Arte Naval:

COLUNA A
1) Castelo
2) Tombadilho
3) Poço
4) Superestrutura lateral
5) Contrafeito

COLUNA B
( ) Superestrutura disposta junto a um dos costados, como é o caso dos navios-aeródromos.
( ) Espaço entre o castelo ou o tombadilho e a superestrutura central, limitado inferiormente por um convés.
( ) Superestrutura na parte extrema da proa, podendo ser acompanhada de elevação da borda.
( ) Parte rebaixada no costado, a fim de se colocar uma peça de artilharia ou alojar uma embarcação.
( ) Espécie de sacada na popa dos antigos navios de guerra de grande porte, comunicando-se com as acomodações do Comandante.
( ) Superestrutura na parte extrema da popa, podendo ser acompanhada de elevação da borda.`,
    alternativas: {
      A: "(4) (3) (1) (5) (-) (2)",
      B: "(4) (5) (1) (3) (-) (2)",
      C: "(3) (4) (1) (5) (2) (-)",
      D: "(4) (3) (2) (5) (-) (1)",
      E: "(-) (3) (1) (5) (4) (2)",
    },
    correta: "A",
    comentario: `Item a item:
1º Superestrutura junto a um dos costados, como nos navios-aeródromos → Superestrutura lateral (4), art. 1.42.
2º Espaço entre o castelo ou tombadilho e a superestrutura central → Poço (3), art. 1.41.
3º Superestrutura na parte extrema da proa → Castelo (1), art. 1.38.
4º Parte rebaixada no costado para peça de artilharia ou embarcação → Contrafeito (5), art. 1.43.
5º Sacada na popa dos antigos navios de guerra → Jardim de popa (art. 1.45), que não consta da coluna A (-).
6º Superestrutura na parte extrema da popa → Tombadilho (2), art. 1.39.
Sequência: (4) (3) (1) (5) (-) (2).`,
  },
  {
    id: "artenaval-54",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 1 – Nomenclatura do Navio",
    enunciado: "O Prático Teixeira, ao percorrer o convés de um navio antes de iniciar a manobra, observou diversas aberturas no convés e no costado. Com relação a essas aberturas, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "Agulheiro é uma grande escotilha retangular, destinada à passagem de carga para os porões.",
      B: "Vigias são aberturas no convés, fechadas com vidro grosso, destinadas apenas a dar claridade a um compartimento.",
      C: "Enoras são as aberturas no convés por onde passam as amarras do molinete para o paiol da amarra.",
      D: "Nos navios mercantes, as escotilhas destinadas à passagem da carga recebem o nome de escotilhões.",
      E: "A tampa metálica da vigia, que evita o embarque de água se o vidro se romper, chama-se tampa de combate.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Agulheiro é uma PEQUENA escotilha, circular ou elíptica, destinada ao serviço de um paiol, praça de máquinas etc. (art. 1.83).",
      B: "Errada. A abertura no convés ou em antepara fechada com vidro grosso, para dar claridade, é o olho de boi (art. 1.86). Vigias são aberturas circulares no costado ou na antepara de uma superestrutura, para luz e ventilação (art. 1.85).",
      C: "Errada. Enoras são as aberturas nos conveses por onde enfurnam os MASTROS (art. 1.87). A amarra passa pela gateira e pelo tubo da gateira (arts. 1.88 e 1.150).",
      D: "Errada. Nos navios mercantes, as escotilhas destinadas à passagem do PESSOAL é que se chamam escotilhões (art. 1.84).",
      E: "Correta. As vigias podem ser providas de uma tampa metálica para evitar o embarque de água em caso de rompimento do vidro, denominada tampa de combate (deadlight/stormshutter), art. 1.85.",
    },
  },
  {
    id: "artenaval-55",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 1 – Nomenclatura do Navio",
    tipo: "afirmativas",
    enunciado: `O Prático Rangel, durante a faina de amarração, orientou a guarnição sobre as peças em que se dá volta e por onde se guiam os cabos. Com relação a esses acessórios, de acordo com Maurílio M. Fonseca, no livro Arte Naval, analise as afirmativas abaixo:

I) Cunho é uma peça de metal em forma de bigorna, fixada nas amuradas, nos turcos ou nos lugares por onde passam os cabos de laborar, para dar-se volta neles.
II) Escoteira é uma peça de metal em forma de cruz, fixada ao convés, para dar volta aos cabos, como nos cunhos.
III) Reclamos são peças fechadas, fixadas no convés, nas quais o cabo é gurnido sempre pelo chicote.
IV) Arganéu é um olhal tendo no anel uma argola móvel, que pode ser circular ou triangular.

Considerando as afirmativas acima, assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e III) são verdadeiras.",
      B: "Apenas as afirmativas II) e IV) são verdadeiras.",
      C: "Apenas as afirmativas I), II) e IV) são verdadeiras.",
      D: "Apenas as afirmativas I), III) e IV) são verdadeiras.",
      E: "As afirmativas I), II), III) e IV) são verdadeiras.",
    },
    correta: "C",
    comentario: `I) Verdadeira — art. 1.137: cunho é a peça de metal em forma de bigorna, fixada nas amuradas, nos turcos ou onde passam os cabos de laborar, para dar volta neles.
II) Verdadeira — art. 1.138: escoteira é a peça de metal em forma de cruz, fixada ao convés, para dar volta aos cabos, como nos cunhos.
III) Falsa — art. 1.139: reclamos são peças curvas, ABERTAS na parte de cima, fixadas nos mastros ou em partes altas, servindo de guia aos cabos; neles o cabo é gurnido pelo SEIO.
IV) Verdadeira — art. 1.143: arganéu é um olhal tendo no anel uma argola móvel, circular ou triangular.`,
  },
  {
    id: "artenaval-56",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 1 – Nomenclatura do Navio",
    enunciado: "Com relação aos compartimentos e paióis do navio, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "Camarote é o compartimento destinado ao Comandante de um navio ou de uma Força Naval.",
      B: "O paiol onde são armazenados o poleame e o massame do navio toma o nome de paiol do Mestre.",
      C: "Escoteria é o paiol do navio mercante destinado à guarda dos sobressalentes das máquinas.",
      D: "O paiol da amarra fica na popa, junto ao túnel do eixo, e a forma ideal de sua seção horizontal é a retangular.",
      E: "Praça-d'armas é o compartimento onde ficam situadas as máquinas principais e auxiliares do navio.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. O compartimento destinado ao Comandante de um navio ou de uma Força Naval é a câmara (art. 1.72); camarote aloja de um a quatro tripulantes ou passageiros (art. 1.71).",
      B: "Correta. O paiol onde são armazenados o poleame e o massame do navio toma o nome de paiol do Mestre (art. 1.69).",
      C: "Errada. Escoteria é, num navio de GUERRA, o paiol destinado ao armamento portátil (art. 1.69).",
      D: "Errada. O paiol da amarra fica na PROA, por ante a ré ou a vante da antepara de colisão, e a forma ideal de sua seção horizontal é a CIRCULAR (art. 1.68).",
      E: "Errada. Praça-d'armas é o refeitório dos Oficiais num navio de guerra; o compartimento das máquinas é a praça de máquinas (art. 1.70).",
    },
  },
  {
    id: "artenaval-57",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 1 – Nomenclatura do Navio",
    enunciado: "O Prático Siqueira foi designado para conduzir um navio de guerra de dois mastros até o fundeadouro. Com relação aos mastros e aos paus de bandeira, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "Nos navios de guerra de dois mastros, o de vante é o mastro de honra, onde se iça o distintivo de comando.",
      B: "Nos navios de guerra, a Bandeira Nacional é içada no pau da bandeira em viagem e na carangueja quando fundeado.",
      C: "O pau do jeque é o pequeno mastro colocado na popa do navio, onde se iça a Bandeira Nacional.",
      D: "Quando não há mastro junto ao pau de carga, o amante fixa-se em uma verga horizontal chamada pau de surriola.",
      E: "No mastro de vante ficam as luzes de navegação e as adriças onde são içados os sinais de bandeiras.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Nos navios de guerra de dois mastros, o de RÉ é o mastro de honra, onde se iça o pavilhão ou a flâmula que indica o comando (art. 1.162).",
      B: "Errada. É o inverso: em viagem, a Bandeira Nacional é içada na carangueja do mastro de ré (ou no mastro de combate); no pau da bandeira, só enquanto o navio estiver fundeado ou atracado (arts. 1.162 e 1.165).",
      C: "Errada. O pau do jeque (pau da bandeira de cruzeiro) fica no BICO DE PROA, e nele se iça a bandeira de cruzeiro (art. 1.166). Na popa fica o pau da bandeira (art. 1.165).",
      D: "Errada. Não havendo mastro, o amante fixa-se a uma coluna vertical chamada toco ou pescador (art. 1.163). Pau de surriola é a verga no costado para amarrar embarcações (art. 1.108).",
      E: "Correta. No mastro de vante estão fixadas as luzes de sinalização e de navegação, sensores, antenas etc., e as adriças onde se içam os sinais de bandeiras (art. 1.162).",
    },
  },
  {
    id: "artenaval-58",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 1 – Nomenclatura do Navio",
    enunciado: "O Prático Albuquerque embarcou pela escada do portaló de um navio de guerra e observou os acessórios fixados no costado. Com relação a esses acessórios, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "As castanhas que suportam os turcos chamam-se palmatória, a superior, e cachimbo, a inferior.",
      B: "Nos navios de guerra, o portaló de bombordo é considerado o portaló de honra.",
      C: "Patim é a escada vertical fixa, cujos degraus são vergalhões de aço, presa a uma antepara ou a um mastro.",
      D: "A escada do portaló é colocada por dentro do casco e tem um único patim, situado em sua extremidade inferior.",
      E: "Raposas são, nos navios de proa bulbosa, peças maciças salientes do costado sobre as quais descansam as unhas das âncoras.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. As castanhas que suportam os turcos têm os nomes especiais de palmatória, a superior, e cachimbo, a inferior (art. 1.117).",
      B: "Errada. Há um portaló de BB e um de BE, sendo o de BORESTE o portaló de honra nos navios de guerra (art. 1.92).",
      C: "Errada. Essa é a escada vertical (art. 1.113). Patim é uma pequena plataforma disparada para fora do costado ou de uma superestrutura, geralmente móvel (art. 1.114).",
      D: "Errada. A escada do portaló é colocada POR FORA do casco e tem duas plataformas nos extremos: patim superior e patim inferior (art. 1.112).",
      E: "Errada. As peças maciças salientes do costado eram as raposas dos navios ANTIGOS, com âncoras tipo Almirantado; nos navios de proa bulbosa, raposas são os RECESSOS no costado, na extremidade inferior do escovém, para alojar as âncoras (art. 1.115).",
    },
  },
  {
    id: "artenaval-59",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 1 – Nomenclatura do Navio",
    tipo: "afirmativas",
    enunciado: `O Prático Nogueira conduzia um navio mercante com mar grosso pela proa e observou a água embarcada no castelo. Com relação aos acessórios destinados a proteger o navio contra a entrada e o acúmulo de água, de acordo com Maurílio M. Fonseca, no livro Arte Naval, analise as afirmativas abaixo:

I) Dala é o conduto que, partindo de um embornal, faz o escoamento das águas sem sujar o costado.
II) O quebra-mar é uma estrutura colocada na popa de alguns navios para diminuir o impacto das águas embarcadas pela popa.
III) O tubo da gateira é provido, em sua extremidade superior, de um meio de fechamento para minimizar o embarque de água no paiol de amarras.
IV) As buchas das gateiras e dos escovéns das amarras têm um entalhe proporcional à bitola da amarra.

Considerando as afirmativas acima, assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e II) são verdadeiras.",
      B: "Apenas as afirmativas II) e III) são verdadeiras.",
      C: "Apenas as afirmativas I) e IV) são verdadeiras.",
      D: "Apenas as afirmativas I), III) e IV) são verdadeiras.",
      E: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
    },
    correta: "D",
    comentario: `I) Verdadeira — art. 1.110: dala é o conduto ou tubo que, partindo de um embornal, atravessa o costado ou desce pelo interior do navio, fazendo o escoamento das águas do embornal sem sujar o costado.
II) Falsa — art. 1.151: o quebra-mar é colocado sobre o convés na PROA de alguns navios, vertical ou um pouco inclinado para vante, para diminuir o impacto das águas que embarcam pela proa e desviá-las para as saídas d'água.
III) Verdadeira — art. 1.150: na extremidade superior, o tubo da gateira é provido de um meio de fechamento para minimizar o embarque de água no paiol de amarras.
IV) Verdadeira — art. 1.149: as buchas para as gateiras e escovéns das amarras têm um entalhe proporcional à bitola da amarra.`,
  },
  {
    id: "artenaval-60",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 1 – Nomenclatura do Navio",
    enunciado: "Com relação aos acessórios do convés e das escotilhas, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção INCORRETA:",
    alternativas: {
      A: "Meia-laranja é a armação de metal colocada numa escotilha de passagem de pessoal, para sustentar uma cobertura de lona.",
      B: "Capuchana é a capa de lona, ou de metal leve, com que se cobre a meia-laranja.",
      C: "Gaiuta é a caixa ou o armário em que o pessoal do convés guarda o material de limpeza do navio.",
      D: "Cabo de vaivém é o cabo passado acima de uma verga, ou no convés, para o pessoal se segurar durante as manobras.",
      E: "Pedestal é o jazente sobre o qual assentam peças móveis em torno de um eixo vertical, como guindastes e turcos.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada (a afirmativa está correta). Meia-laranja é a armação de metal colocada numa escotilha de passagem de pessoal para sustentar uma cobertura de lona que a protege da chuva (art. 1.174).",
      B: "Errada (a afirmativa está correta). Capuchana é a capa de lona com que se cobre a meia-laranja, podendo também ser de metal leve (art. 1.175).",
      C: "Correta (é a afirmativa incorreta). A caixa ou armário do material de limpeza é a faxinaria (art. 1.167). Gaiuta é a armação de metal com abas envidraçadas que cobre as escotilhas de entrada de ar e luz (art. 1.148).",
      D: "Errada (a afirmativa está correta). Cabo de vaivém é o cabo passado acima de uma verga, ou no convés, para o pessoal segurar-se nas manobras ou em alto-mar (art. 1.176).",
      E: "Errada (a afirmativa está correta). Pedestal é o tipo de jazente sobre o qual assentam peças móveis em torno de um eixo vertical, como canhões, cabrestantes, guindastes e turcos (art. 1.146).",
    },
  },
  {
    id: "artenaval-61",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 2 – Geometria do Navio",
    enunciado: "Com relação às linhas e zonas de flutuação do navio, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "Flutuações isocarenas são as flutuações paralelas entre si em que o navio pode ficar quando não está inclinado.",
      B: "Zona de flutuação é a parte das obras mortas compreendida entre a flutuação carregada e o convés da borda-livre.",
      C: "O deslocamento correspondente à zona de flutuação indica, em peso, a capacidade total de carga do navio.",
      D: "Nos navios de guerra, a linha-d'água projetada refere-se à flutuação em plena carga e sempre coincide com ela.",
      E: "O termo flutuação, quando não se indica o contrário, refere-se sempre à flutuação inclinada e leve do navio.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Essas são as flutuações direitas ou retas (art. 2.3). Flutuações isocarenas são as que limitam volumes iguais de água deslocada, como ocorre quando o navio se inclina lateralmente (art. 2.4).",
      B: "Errada. Zona de flutuação é a parte das OBRAS VIVAS compreendida entre a flutuação carregada e a flutuação LEVE (art. 2.5).",
      C: "Correta. O deslocamento da zona de flutuação indica, em peso, a capacidade total de carga do navio (art. 2.5).",
      D: "Errada. Nos navios de guerra, a LAP refere-se à flutuação NORMAL, e pode não coincidir com ela devido à distribuição de pesos durante a construção (art. 2.6).",
      E: "Errada. Quando não se indica o contrário, o termo flutuação refere-se sempre à flutuação DIREITA e CARREGADA (art. 2.3).",
    },
  },
  {
    id: "artenaval-62",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 2 – Geometria do Navio",
    enunciado: "O Prático Rocha, ao examinar o desenho da seção a meia-nau de um navio graneleiro, observou a curvatura dos vaus do convés. Com relação a esse assunto, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "A flecha do vau é a maior distância entre a face superior do vau e a linha reta do vau, medida no plano diametral.",
      B: "A curvatura do vau existe para que a água escorra para o plano diametral e é sempre um arco de circunferência.",
      C: "Mediania é a interseção de um pavimento com o plano transversal a meia-nau, dividindo o casco em proa e popa.",
      D: "Corpo paralelo é a região de formas finas a vante da seção mestra, onde as seções transversais variam muito.",
      E: "Seção a meia-nau é a seção transversal de maior área, situada sempre na metade do comprimento de roda a roda.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Flecha do vau (deck camber) é a maior distância entre a face superior do vau e a linha reta do vau, medida, por definição, no plano diametral (art. 2.17).",
      B: "Errada. A curvatura faz a água escorrer para o COSTADO, e pode ser um arco de circunferência, de parábola ou um conjunto de segmentos retos (art. 2.15).",
      C: "Errada. Mediania é a interseção de um pavimento com o plano DIAMETRAL, linha imaginária que divide o casco em dois bordos, BE e BB (art. 2.18).",
      D: "Errada. Corpo paralelo é a região central dos navios de formas CHEIAS, constituída por seções iguais à seção mestra (art. 2.20).",
      E: "Errada. Seção a meia-nau é a seção transversal a meio comprimento entre as PERPENDICULARES (art. 2.19); a de maior significado é a seção mestra, geralmente a meia-nau ou próxima dela (art. 2.20).",
    },
  },
  {
    id: "artenaval-63",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 2 – Geometria do Navio",
    tipo: "sequencia",
    enunciado: `Associe os termos da coluna A com as definições da coluna B, relativas às formas do casco, de acordo com Maurílio M. Fonseca, no livro Arte Naval:

COLUNA A
1) Tosamento
2) Alquebramento
3) Altura do fundo
4) Adelgaçamento
5) Alargamento

COLUNA B
( ) Curvatura ou inclinação para fora do costado do navio, muito comum na região da proa.
( ) Deformação temporária do casco, com convexidade para cima, resultante da distribuição de peso e da curva de empuxo.
( ) Curvatura do canto superior do costado, em sua interseção com o convés, projetada sobre um plano vertical longitudinal.
( ) Curvatura ou inclinação para dentro do costado do navio, acima de uma determinada altura.
( ) Altura a que se eleva o fundo do casco, da quilha ao bojo, medida nas linhas moldadas.
( ) Maior distância entre a face superior do vau e a linha reta do vau, medida no plano diametral.`,
    alternativas: {
      A: "(5) (1) (2) (4) (3) (-)",
      B: "(4) (2) (1) (5) (3) (-)",
      C: "(5) (2) (1) (4) (-) (3)",
      D: "(5) (2) (3) (4) (1) (-)",
      E: "(5) (2) (1) (4) (3) (-)",
    },
    correta: "E",
    comentario: `Item a item:
1º Inclinação para fora do costado, comum na proa → Alargamento (5), art. 2.38.
2º Deformação temporária com convexidade para cima → Alquebramento, hogging (2), art. 2.35. A deformação inversa é a condição de tosamento (sagging).
3º Curvatura do canto superior do costado no encontro com o convés → Tosamento, sheer (1), art. 2.34.
4º Inclinação para dentro do costado acima de certa altura → Adelgaçamento (4), art. 2.37.
5º Elevação do fundo da quilha ao bojo, nas linhas moldadas → Altura do fundo ou pé de caverna (3), art. 2.36.
6º Maior distância entre o vau e a linha reta do vau → Flecha do vau (art. 2.17), que não consta da coluna A (-).
Sequência: (5) (2) (1) (4) (3) (-).`,
  },
  {
    id: "artenaval-64",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 2 – Geometria do Navio",
    enunciado: "Com relação ao metacentro e à borda-livre, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "Altura metacêntrica é a distância entre o metacentro transversal M e o centro de carena C.",
      B: "Raio metacêntrico longitudinal é a distância entre o metacentro longitudinal M' e o centro de carena C.",
      C: "A borda-livre é medida a meia-nau a partir da flutuação leve e é, em geral, máxima nessa seção, devido ao tosamento.",
      D: "Os navios de guerra, por terem borda-livre menor que a dos mercantes de iguais dimensões, precisam tê-la marcada.",
      E: "Nos navios de guerra, a borda-livre é medida apenas a meia-nau e refere-se à flutuação em plena carga.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. A distância MC é o raio metacêntrico transversal (art. 2.31). Altura metacêntrica é a distância entre o centro de gravidade G e o metacentro M (art. 2.33).",
      B: "Correta. Raio metacêntrico longitudinal é a distância M'C entre o metacentro longitudinal M' e o centro de carena C (art. 2.32).",
      C: "Errada. Nos mercantes, a borda-livre é medida a meia-nau a partir da flutuação em PLENA CARGA, e é em geral MÍNIMA a meia-nau devido ao tosamento (art. 2.28).",
      D: "Errada. Navios de guerra e embarcações rápidas de material leve têm borda-livre muito MAIOR que a exigida para os mercantes, por isso não é necessária sua marcação (art. 2.28).",
      E: "Errada. Nos navios de guerra, a borda-livre é medida na proa, a meia-nau e na popa, e refere-se à flutuação NORMAL (art. 2.28).",
    },
  },
  {
    id: "artenaval-65",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 2 – Geometria do Navio",
    enunciado: "O Prático Moura, ao consultar o plano de linhas de um navio para estudar sua atracação, verificou as perpendiculares e os comprimentos indicados. Com relação a esses elementos, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "A perpendicular a vante é traçada no ponto em que a linha-d'água de plena carga corta a face de vante do bulbo.",
      B: "Nas embarcações com leme e hélice no plano diametral, a perpendicular a ré passa pela face de ré do cadaste exterior.",
      C: "O comprimento de regra não deve ser inferior a 90% nem exceder 95% do comprimento da linha-d'água no calado de escantilhão.",
      D: "O comprimento de arqueação é medido no plano diametral, entre as faces internas do chapeamento da proa e da popa.",
      E: "O comprimento no convés é medido entre as faces externas da roda de proa e do cadaste, na linha-d'água de projeto.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. A PP-AV é a vertical tirada na interseção da linha-d'água no CALADO DE PROJETO com o contorno da RODA DE PROA (art. 2.48).",
      B: "Errada. Nas embarcações com leme e hélice no plano diametral, a PP-AR passa pelo CENTRO DA MADRE DO LEME (art. 2.49).",
      C: "Errada. O comprimento de regra não deve ser inferior a 96% nem exceder 97% do comprimento da linha-d'água no calado de escantilhão (art. 2.52).",
      D: "Correta. O comprimento de arqueação é a distância horizontal, no plano diametral, entre os pontos de encontro da face inferior do chapeamento do convés superior com as faces internas do chapeamento da proa e da popa (art. 2.54).",
      E: "Errada. O comprimento no convés é medido no CONVÉS PRINCIPAL, entre suas interseções com a face de vante da roda de proa e a face de ré do cadaste (ou o eixo do leme), art. 2.53.",
    },
  },
  {
    id: "artenaval-66",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 2 – Geometria do Navio",
    enunciado: "O Prático Lopes deveria conduzir um navio, com trim pela popa, através de uma barra de pouca profundidade e perguntou ao Imediato qual calado deveria considerar. Com relação aos calados do navio, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "Para a passagem em águas de pouco fundo, mede-se o maior dos calados, que é geralmente o calado AR.",
      B: "O calado a meia-nau corresponde sempre ao calado médio, média aritmética dos calados AV e AR.",
      C: "Para os cálculos de manobra de pesos e de deslocamento, mede-se o maior dos calados, geralmente o AR.",
      D: "Nos navios de quilha maciça, a diferença entre o calado moldado e o calado na quilha é desprezível.",
      E: "Calado de projeto é o calado considerado na definição dos escantilhões, isto é, da resistência estrutural.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Para entrada em diques e passagem em águas de pouco fundo mede-se o maior dos calados, que é geralmente o calado AR (art. 2.61).",
      B: "Errada. O calado a meia-nau nem sempre corresponde ao calado médio, que é a média aritmética dos calados sobre as perpendiculares AV e AR (art. 2.61).",
      C: "Errada. Para os cálculos de manobra de pesos e determinação do deslocamento mede-se o calado MÉDIO (art. 2.61).",
      D: "Errada. Nos navios modernos de quilha plana a diferença é muito pequena; nas embarcações de quilha MACIÇA ela NÃO é desprezível (art. 2.62).",
      E: "Errada. Essa é a definição de calado no escantilhão (art. 2.64). Calado de projeto é aquele para o qual a embarcação foi projetada para navegar, considerando a condição de melhor ganho comercial (art. 2.63).",
    },
  },
  {
    id: "artenaval-67",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 2 – Geometria do Navio",
    enunciado: "O Prático Viana recebeu os dados de um navio com comprimento entre perpendiculares de 150 m, boca de 20 m, calado médio de 8 m e volume deslocado de 16.800 m³. Com relação aos coeficientes de forma e às relações entre as dimensões desse navio, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "O coeficiente de bloco é 0,80, e o coeficiente prismático exprime a esbelteza da seção a meia-nau do navio.",
      B: "O coeficiente de bloco é 0,70, e o coeficiente da área de flutuação relaciona o volume deslocado com o produto L.B.",
      C: "O coeficiente de bloco é 0,70, e o coeficiente prismático é usado principalmente nos cálculos de resistência à propulsão.",
      D: "O coeficiente de bloco é 0,63, e a relação L/B do navio, igual a 7,5, está fora dos limites usuais, de 4 a 10.",
      E: "O coeficiente de bloco é 0,70, e a relação B/C do navio, igual a 2,5, está fora dos limites usuais, de 1,8 a 4.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. CB = V/(L.B.C) = 16.800/(150 × 20 × 8) = 16.800/24.000 = 0,70. O coeficiente prismático representa a distribuição LONGITUDINAL do deslocamento; a esbelteza da seção a meia-nau é dada pelo coeficiente da seção mestra (art. 2.66).",
      B: "Errada. O valor de CB está certo, mas o coeficiente da área de flutuação é a relação entre a ÁREA de flutuação e a do retângulo L.B, e não entre o volume e L.B (art. 2.66d).",
      C: "Correta. CB = 16.800/(150 × 20 × 8) = 0,70 (art. 2.66a); o coeficiente prismático representa a distribuição longitudinal do deslocamento e é utilizado principalmente nos cálculos de resistência à propulsão (art. 2.66b).",
      D: "Errada. CB = 0,70, e não 0,63; além disso, L/B = 150/20 = 7,5 está DENTRO dos limites usuais, de 4 a 10 (art. 2.67a).",
      E: "Errada. CB = 0,70 está certo, mas B/C = 20/8 = 2,5 está DENTRO dos limites usuais, de 1,8 a 4 (art. 2.67c).",
    },
  },
  {
    id: "artenaval-68",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 2 – Geometria do Navio",
    enunciado: "Um navio de forma ordinária, com comprimento entre perpendiculares de 120 m e boca máxima de 18 m, encontra-se em plena carga, em água salgada, e vai embarcar 81 toneladas de mantimentos sobre o centro de flutuação. Utilizando as regras práticas de Baistrocchi para as toneladas por centímetro de imersão, de acordo com Maurílio M. Fonseca, no livro Arte Naval, o aumento aproximado do calado será de:",
    alternativas: {
      A: "4 cm, considerando T = 0,0084 L.B, regra válida para os navios de forma ordinária.",
      B: "5 cm, considerando T = 0,0070 L.B, regra válida para os navios de forma ordinária.",
      C: "6 cm, considerando T = 0,0075 L.B, regra válida para os navios de formas cheias.",
      D: "8 cm, pois cada tonelada embarcada aumenta o calado em cerca de 0,1 cm.",
      E: "5 cm, considerando T = 0,0075 L.B, regra válida para os navios de forma ordinária.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. T = 0,0084 L.B é a regra para navios de formas CHEIAS (CB > 0,7); daria 18,1 t/cm e cerca de 4,5 cm (art. 2.86a).",
      B: "Errada. T = 0,0070 L.B é a regra para navios de grande velocidade, compridos e de formas finas (CB < 0,6), art. 2.86a.",
      C: "Errada. T = 0,0075 L.B aplica-se aos navios de forma ORDINÁRIA (0,6 < CB < 0,7), e o resultado não é 6 cm (art. 2.86a).",
      D: "Errada. O aumento de calado depende das toneladas por centímetro do navio, e não de um valor fixo por tonelada (art. 2.86).",
      E: "Correta. Para navios de forma ordinária, T = 0,0075 × 120 × 18 = 16,2 t/cm; 81 / 16,2 = 5 cm. A regra vale para variações de até 30 cm acima ou abaixo da linha-d'água normal (art. 2.86a).",
    },
  },
  {
    id: "artenaval-69",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 2 – Geometria do Navio",
    enunciado: "Um navio com deslocamento de 8.000 t, comprimento entre perpendiculares de 120 m e altura metacêntrica longitudinal (GM') de 150 m está com calados de 7,00 m AV e 7,40 m AR. Um peso de 40 t, já a bordo, é deslocado 50 m para ré. Considerando que as variações de calado AV e AR são iguais, de acordo com Maurílio M. Fonseca, no livro Arte Naval, os novos calados serão:",
    alternativas: {
      A: "AV 6,80 m e AR 7,60 m, pois a variação de trim, de 0,20 m, é aplicada integralmente a cada extremidade.",
      B: "AV 6,90 m e AR 7,50 m, pois a variação de trim é de 0,20 m, dividida igualmente entre a proa e a popa.",
      C: "AV 7,10 m e AR 7,30 m, pois o peso deslocado para ré faz a proa imergir e a popa emergir.",
      D: "AV 6,95 m e AR 7,45 m, pois a variação de trim, de 0,10 m, é dividida entre a proa e a popa.",
      E: "AV 7,00 m e AR 7,60 m, pois apenas o calado AR varia quando o peso é deslocado para ré.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. A variação de trim (0,20 m) é a SOMA do aumento de calado numa extremidade com a diminuição na outra; cada extremidade varia 0,10 m (art. 2.90).",
      B: "Correta. Variação de trim = p.l.L / (W.GM') = 40 × 50 × 120 / (8.000 × 150) = 0,20 m. Na prática, as mudanças AV e AR são iguais, metade cada uma: AV 7,00 − 0,10 = 6,90 m; AR 7,40 + 0,10 = 7,50 m (art. 2.90a).",
      C: "Errada. Deslocar o peso para ré faz a POPA imergir e a proa emergir (art. 2.90).",
      D: "Errada. A variação de trim é 0,20 m, e não 0,10 m: 40 × 50 × 120 / (8.000 × 150) = 0,20 m (art. 2.90a).",
      E: "Errada. Na prática, considera-se que as mudanças de calado AV e AR são iguais, sendo a variação de trim o dobro da mudança em uma das extremidades (art. 2.90).",
    },
  },
  {
    id: "artenaval-70",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 2 – Geometria do Navio",
    enunciado: "O Prático Correia acompanhou a deslastragem de um navio-tanque que chegara em lastro ao terminal. Com relação ao lastro dos navios, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "O lastro permanente é sempre líquido, admitido ou descarregado por bombas nos tanques de lastro dedicados.",
      B: "O lastro temporário é constituído por concreto, sucata de ferro ou lingotes de ferro fundido ou chumbo.",
      C: "Os compartimentos do fundo duplo não podem ser usados como tanques de lastro, por serem reservados ao óleo combustível.",
      D: "O lastro permanente corrige, em geral, má distribuição de pesos por falha de projeto ou mudança de serviço.",
      E: "Diz-se que o navio está em lastro quando seu expoente de carga é constituído quase só por combustível.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. O lastro TEMPORÁRIO é que é sempre líquido, geralmente água salgada admitida ou descarregada por bombas nos tanques de lastro dedicados (art. 2.83).",
      B: "Errada. Concreto, sucata ou lingotes de ferro fundido ou chumbo constituem o lastro PERMANENTE (art. 2.83).",
      C: "Errada. Os compartimentos do fundo duplo, separados em tanques a BE, BB e às vezes central, podem ser utilizados como tanques de lastro, corrigindo o trim ou a banda (art. 2.83).",
      D: "Correta. O lastro permanente é usualmente empregado para corrigir a má distribuição de pesos devida a falha de projeto ou a modificação na espécie de serviço do navio (art. 2.83).",
      E: "Errada. O navio está em lastro quando sai leve, sem carga, e seu expoente de carga consta quase exclusivamente de LASTRO (art. 2.83).",
    },
  },
  {
    id: "artenaval-71",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 2 – Geometria do Navio",
    tipo: "afirmativas",
    enunciado: `Com relação às curvas hidrostáticas e ao cálculo da variação de trim, de acordo com Maurílio M. Fonseca, no livro Arte Naval, analise as afirmativas abaixo:

I) As curvas hidrostáticas são todas referidas ao calado médio e, modernamente, são apresentadas sob a forma de tabelas geradas por programas de computador.
II) Pela regra de Baistrocchi, o momento que faz variar de 1 cm o trim é quase igual a um centésimo do deslocamento; para os navios mercantes, o valor real será provavelmente 30 a 40% superior ao dado pela regra.
III) No cálculo da variação de trim por embarque de pesos, supõe-se primeiro o peso embarcado no centro de flutuação e depois levado à sua posição, o que dá boa aproximação para pesos inferiores a 2% do deslocamento.
IV) Nos navios compridos e finos, a altura metacêntrica longitudinal GM' é menor que o comprimento L, e a regra de Baistrocchi dá um valor acima do real.

Considerando as afirmativas acima, assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      B: "Apenas as afirmativas I) e IV) são verdadeiras.",
      C: "Apenas as afirmativas II) e III) são verdadeiras.",
      D: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      E: "As afirmativas I), II), III) e IV) são verdadeiras.",
    },
    correta: "A",
    comentario: `I) Verdadeira — art. 2.84: todas as curvas são referidas ao calado médio, e modernamente são apresentadas sob a forma de tabelas geradas por programas de computador.
II) Verdadeira — art. 2.90b: o momento que faz variar de 1 cm o trim é quase igual (em metros-toneladas) a um centésimo do deslocamento; para os navios mercantes, será provavelmente superior de 30 a 40% ao dado pela regra.
III) Verdadeira — art. 2.90c: supõe-se o peso embarcado no centro de flutuação (variação de calado pelas toneladas por centímetro) e depois trazido à sua posição; a aproximação é boa para pesos menores que 2% do deslocamento.
IV) Falsa — art. 2.90b: nos navios compridos e finos, GM' é MAIOR do que L (nos curtos e largos é que é menor); por isso a regra dá valor um pouco ABAIXO do real nos primeiros.`,
  },
  {
    id: "artenaval-72",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 3 – Classificação dos Navios",
    enunciado: "Com relação à classificação geral dos navios e embarcações menores, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "Quanto ao fim a que se destinam, os navios classificam-se apenas em de guerra, mercantes e de recreio.",
      B: "Quanto ao sistema de propulsão, os navios classificam-se em a vela, a vapor, a diesel, a turbina e nucleares.",
      C: "Quanto ao material do casco, os navios de ferro cimento são incluídos entre os navios de ferro ou de aço.",
      D: "Quanto ao fim a que se destinam, os hidroceanográficos formam uma classe distinta da dos navios de guerra.",
      E: "Quanto ao sistema de propulsão, as embarcações a remos são incluídas entre as de propulsão mecânica.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Quanto ao fim, são cinco classes: de guerra, hidroceanográficos, mercantes, de recreio e de serviços especiais (art. 3.1a).",
      B: "Errada. Quanto ao sistema de propulsão, a classificação é: a vela, a remos, propulsão mecânica e sem propulsão (art. 3.1c).",
      C: "Errada. Quanto ao material do casco, os de ferro cimento formam classe própria, ao lado dos de madeira, de ferro ou de aço e de plástico reforçado com fibra de vidro (art. 3.1b).",
      D: "Correta. Quanto ao fim a que se destinam, os navios hidroceanográficos constituem classe distinta, ao lado dos de guerra, mercantes, de recreio e de serviços especiais (art. 3.1a).",
      E: "Errada. As embarcações a remos formam classe própria; a classificação quanto à propulsão é: a vela, a remos, propulsão mecânica e sem propulsão (art. 3.1c).",
    },
  },
  {
    id: "artenaval-73",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 3 – Classificação dos Navios",
    enunciado: "O Prático Damasceno foi informado de que um navio caça-minas e um navio-varredor demandariam o porto para uma operação de limpeza do canal de acesso. Com relação a esses e a outros navios de guerra, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "Os navios-varredores são de aço comum e usam motores de corrente alternada, de assinatura magnética elevada.",
      B: "O caça-minas detecta, investiga e neutraliza a mina; demora mais que o varredor, porém é mais eficiente.",
      C: "Em geral, as fragatas têm maior deslocamento, maior velocidade e mais armamento que os contratorpedeiros.",
      D: "O caça-submarino, maior que a corveta, tem hoje emprego crescente graças aos modernos sonares.",
      E: "Os navios mineiros destinados a operar em águas inimigas devem ser lentos, para semear as minas com precisão.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Os navios-varredores podem ser de madeira, fibra ou aço NÃO MAGNÉTICO, possuem equipamentos amagnéticos e operam com motores elétricos de corrente CONTÍNUA, de forma a ter assinatura magnética BAIXA (art. 3.11.2).",
      B: "Correta. O caça-minas atua para detectar, investigar e neutralizar a mina, demandando mais tempo, porém com maior eficiência para limpar áreas minadas ou abrir um canal varrido (art. 3.11.2).",
      C: "Errada. Em geral, as fragatas têm MENOR deslocamento, MENOR velocidade e MENOR quantidade de armamento que os contratorpedeiros, embora isso não seja regra geral (art. 3.8a).",
      D: "Errada. O caça-submarino é MENOR que as corvetas e está em DESUSO, pois os modernos sonares e armas A/S exigem plataformas maiores (art. 3.12).",
      E: "Errada. Os navios mineiros destinados a operar em águas inimigas devem ser VELOZES (art. 3.11.1).",
    },
  },
  {
    id: "artenaval-74",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 3 – Classificação dos Navios",
    enunciado: "Com relação aos navios-patrulha e às lanchas de combate, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "O navio-patrulha fluvial tem grande calado e deslocamento de 1.500 a 3.000 toneladas.",
      B: "Os navios-patrulha costeira têm grande autonomia, e sua eficiência é pouco influenciada pelas condições do tempo.",
      C: "As Lanchas de Ataque Rápido têm cerca de 40 m e atacam preferencialmente de dia, com boa visibilidade.",
      D: "Os NPO da Classe Amazonas têm pequena autonomia e não têm capacidade de operar com helicópteros.",
      E: "As lanchas de combate têm de 20 a 105 toneladas de deslocamento e velocidade de 40 a 52 nós.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. O navio-patrulha fluvial é de pequeno porte e POUCO calado, com deslocamento de 120 a 700 toneladas (art. 3.15.1).",
      B: "Errada. Os navios-patrulha costeira têm PEQUENO deslocamento e autonomia, e sua eficiência é MUITO influenciada pelas condições do tempo (art. 3.15.2).",
      C: "Errada. As LAR são menores, com cerca de 10 m, e as lanchas de combate procuram atacar à NOITE ou com pouca visibilidade (art. 3.16).",
      D: "Errada. Os NPO da Classe Amazonas são dotados de GRANDE autonomia e capacidade de operar com helicópteros (art. 3.15.3).",
      E: "Correta. As lanchas de combate são embarcações pequenas, de 20 a 105 toneladas de deslocamento, alta velocidade (40 a 52 nós) e grande mobilidade (art. 3.16).",
    },
  },
  {
    id: "artenaval-75",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 3 – Classificação dos Navios",
    enunciado: "Com relação à classificação dos navios quanto ao material de construção do casco, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "Os navios de ferro predominam atualmente, pois o ferro é mais resistente que o aço para o mesmo peso do casco.",
      B: "As embarcações de madeira sem facilidades de docagem têm a carena revestida de alumínio, contra a ação do gusano.",
      C: "Entre as vantagens do casco de aço sobre o de madeira estão a maior durabilidade e o menor perigo de incêndio.",
      D: "Os navios de ferro cimento surgiram na Segunda Guerra Mundial e destacavam-se pelo excelente acabamento.",
      E: "A demanda por embarcações de fibra de vidro cresceu em relação à do alumínio, por razões ambientais.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. A grande maioria dos navios é de AÇO, mais resistente que o ferro, o que permite economia no peso do casco para as mesmas condições de resistência (arts. 3.23 e 3.24).",
      B: "Errada. Essas embarcações têm a carena revestida de folhas de COBRE ou, algumas vezes, de ZINCO, contra moluscos, vegetação marinha e gusano (art. 3.22).",
      C: "Correta. Entre as vantagens dos cascos metálicos estão a maior durabilidade e o menor perigo de incêndio, além de economia de peso, facilidade de reparo e compartimentagem (art. 3.24).",
      D: "Errada. Surgiram com as dificuldades da PRIMEIRA Guerra Mundial; sua principal qualidade era o baixo custo, e hoje pouco se constroem devido ao peso e à BAIXA qualidade de acabamento (art. 3.26).",
      E: "Errada. A demanda por embarcações de fibra CAIU em relação ao alumínio, principalmente pela conscientização ambiental (art. 3.25).",
    },
  },
  {
    id: "artenaval-76",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 3 – Classificação dos Navios",
    tipo: "afirmativas",
    enunciado: `O Prático Guimarães conduzia um navio em uma baía onde operava um aerobarco de passageiros. Com relação aos aerobarcos, de acordo com Maurílio M. Fonseca, no livro Arte Naval, analise as afirmativas abaixo:

I) Parado ou navegando a baixas velocidades, o aerobarco comporta-se como uma embarcação comum, tendo o casco sustentado pela água.
II) Os hidrofólios com estabilização natural por proximidade da superfície funcionam bem em mar agitado, razão pela qual são os mais usados no Ocidente.
III) Os aerobarcos conhecidos no Brasil utilizam hidrofólios com estabilização natural por equilíbrio de área imersa (surface piercing foils).
IV) Com ondas além de certo tamanho, o aerobarco com hidrofólios de área imersa pode ter de pousar na água e enfrentar o mau tempo como uma embarcação convencional.

Considerando as afirmativas acima, assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I), III) e IV) são verdadeiras.",
      B: "Apenas as afirmativas I) e II) são verdadeiras.",
      C: "Apenas as afirmativas II) e III) são verdadeiras.",
      D: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      E: "Apenas as afirmativas III) e IV) são verdadeiras.",
    },
    correta: "A",
    comentario: `I) Verdadeira — art. 3.33: parado ou a baixas velocidades, o aerobarco se comporta como embarcação comum, com o casco sustentado pela água.
II) Falsa — art. 3.33: os hidrofólios com estabilização por proximidade da superfície SOMENTE funcionam em águas tranquilas (foram muito usados pelos soviéticos em lagos, rios e canais); a maioria dos aerobarcos do Ocidente usa a estabilização por equilíbrio de área imersa.
III) Verdadeira — art. 3.33: os hidrofólios com estabilização natural por equilíbrio de área imersa (surface piercing foils) são os utilizados nos aerobarcos conhecidos no Brasil.
IV) Verdadeira — art. 3.33: com ondas além de certo tamanho, as acelerações tornam-se insuportáveis, e o aerobarco é obrigado a pousar e aguentar o tempo como qualquer embarcação convencional.`,
  },
  {
    id: "artenaval-77",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 3 – Classificação dos Navios",
    enunciado: "Com relação à fissão nuclear empregada na propulsão de navios, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "Na combustão comum do carvão, cerca de um milésimo de sua massa é convertido em energia calorífica.",
      B: "Na fissão, um próton atinge o núcleo de Urânio-238, que se parte liberando calor e um único nêutron.",
      C: "A maior parte da energia liberada na fissão aparece como energia luminosa emitida pelos fragmentos.",
      D: "Na fissão, cerca de um milésimo da massa dos núcleos que se partem é convertido em energia calorífica.",
      E: "A fissão ocorre na maioria dos elementos químicos, sendo o Urânio-235 apenas o mais usado.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Na combustão do carvão, MENOS DE UM BILIONÉSIMO de sua massa é convertido em energia (art. 3.29a).",
      B: "Errada. Na fissão, um NÊUTRON é absorvido por um núcleo de Urânio-235, que se parte em dois núcleos mais leves, desprendendo DOIS OU TRÊS nêutrons e fragmentos de fissão (art. 3.29a).",
      C: "Errada. A maior parte da energia aparece como energia CINÉTICA dos fragmentos e nêutrons resultantes da fissão (art. 3.29a).",
      D: "Correta. Numa reação físsil, quando os núcleos de certos átomos se partem, aproximadamente um milésimo de sua massa é convertido em energia calorífica (art. 3.29a).",
      E: "Errada. A fissão é uma reação especial que ocorre em RAROS elementos, como o Urânio-235 (art. 3.29a).",
    },
  },
  {
    id: "artenaval-78",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 3 – Classificação dos Navios",
    enunciado: "Com relação às embarcações de recreio, aos navios de madeira e aos veleiros, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "As embarcações de recreio de regata caracterizam-se pelo conforto, e as de cruzeiro, pela grande velocidade.",
      B: "Navios de madeira são aqueles em que apenas o forro exterior é de madeira, sendo a estrutura do casco de aço.",
      C: "Os veleiros não podem dispor de motor, sob pena de passarem a ser classificados como de propulsão mecânica.",
      D: "A madeira é muito empregada atualmente na construção de navios de grande porte, devido ao seu baixo custo.",
      E: "A madeira é bastante usada em embarcações pequenas, como barcos de pesca, fluviais e de recreio.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Está invertido: as de regata caracterizam-se pela grande velocidade, e as de cruzeiro, pelo conforto de suas instalações (art. 3.20).",
      B: "Errada. Nos navios de madeira, as partes estruturais do casco (quilha, roda de proa, cadaste, cavernas, vaus, longarinas e forros) são de madeira (art. 3.22).",
      C: "Errada. Há veleiros que dispõem de motor de pequena potência, para calmarias ou para entrada e saída dos portos (art. 3.27).",
      D: "Errada. A madeira é POUCO empregada atualmente na construção de navios de grande porte (art. 3.22).",
      E: "Correta. A madeira é bastante usada para embarcações pequenas, como barcos de pesca, embarcações fluviais, de recreio e embarcações miúdas dos navios de guerra (art. 3.22).",
    },
  },
  {
    id: "artenaval-79",
    prova: "Arte Naval",
    tema: "Arte Naval",
    capitulo: "Cap. 3 – Classificação dos Navios",
    enunciado: "O Prático Barreto comentava com o Comandante de um navio de aço as desvantagens que antigamente eram atribuídas a esse tipo de casco. Com relação a esse assunto, de acordo com Maurílio M. Fonseca, no livro Arte Naval, assinale a opção correta:",
    alternativas: {
      A: "A perturbação do magnetismo do casco sobre as agulhas permanece sem solução, exigindo agulhas magnéticas duplas.",
      B: "A perturbação das agulhas magnéticas é evitada por compensações, metais diamagnéticos e agulhas giroscópicas.",
      C: "As corrosões e incrustações da carena só são evitadas com o revestimento do casco por folhas de cobre.",
      D: "Os navios de ferro substituíram os de aço por serem mais leves para as mesmas condições de resistência.",
      E: "As condições de habitabilidade dos navios de aço continuam inferiores às dos navios de madeira.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. As desvantagens dos navios de aço estão completamente removidas; a perturbação das agulhas é evitada por compensações, metais diamagnéticos e agulhas giroscópicas (art. 3.24).",
      B: "Correta. A perturbação produzida pelo magnetismo do casco sobre as agulhas magnéticas é evitada pelas compensações, pelo emprego de metais diamagnéticos e pelo uso das agulhas giroscópicas (art. 3.24).",
      C: "Errada. Nos navios de aço, as corrosões e incrustações na carena são diminuídas com as pinturas e as docagens frequentes (art. 3.24). O revestimento de cobre é usado em embarcações de madeira (art. 3.22).",
      D: "Errada. Os navios de ferro foram um estágio de transição; o AÇO os substituiu por ser mais resistente, permitindo economia de peso (art. 3.23).",
      E: "Errada. A habitabilidade dos navios de aço foi melhorada por sistemas aperfeiçoados de ventilação, aquecimento e refrigeração (art. 3.24).",
    },
  },
);
