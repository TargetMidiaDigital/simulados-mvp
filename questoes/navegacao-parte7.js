// Navegação: a Ciência e a Arte, Vol. I (Altineu Pires Miguens, DHN) — capítulos 1 a 8 e 10 a 14.
// Questões inéditas, no estilo das provas da DPC; as explicações citam o item do livro. Complementa navegacao-parte1..4.js.
// Cap. 10 – Marés e Correntes de Maré; Correntes Oceânicas (navegacao-109 a navegacao-118)
// Cap. 11 – Instrumentos Náuticos (navegacao-119 a navegacao-126)
// Cap. 12 – Publicações de Auxílio à Navegação (navegacao-127 a navegacao-132)
// O campo `capitulo` corresponde à coluna questoes.capitulo no Supabase (filtro de capítulos em "Novo simulado").
QUESTOES.push(
  {
    id: "navegacao-109",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 10 – Marés e Correntes de Maré; Correntes Oceânicas",
    enunciado: "Com relação às forças geradoras da maré e à sua periodicidade, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O Sol é o astro que mais influencia a maré, por força de sua massa milhares de vezes maior que a da Lua.",
      B: "A maré resulta principalmente da força vertical para fora no ponto sublunar e no seu antípoda.",
      C: "A preamar ocorre quando a Lua está a 90° do meridiano do lugar, e a baixa-mar na passagem meridiana.",
      D: "O efeito gravitacional da Lua é cerca de 2,25 vezes maior que o do Sol, e o dia lunar dura cerca de 24h50m.",
      E: "Como a Terra gira a cada 24 horas, as marés ocorrem todos os dias à mesma hora num mesmo local.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. A Lua, por sua proximidade, é o corpo que mais influencia a maré; seu efeito é cerca de 2,25 vezes o do Sol (item 10.1.2).",
      B: "Errada. A força resultante para fora nesses pontos é muito fraca; a maré resulta das forças quase horizontais que fazem a água fluir para esses pontos (item 10.1.2).",
      C: "Errada. A preamar relaciona-se com a passagem da Lua pelo meridiano superior ou inferior; a baixa-mar ocorre com a Lua a 90° do meridiano (item 10.1.2).",
      D: "Correta. O efeito gravitacional da Lua é cerca de 2,25 vezes mais pronunciado que o do Sol, e a Terra leva cerca de 24h50m (dia lunar) para uma rotação completa em relação à Lua (item 10.1.2).",
      E: "Errada. Como o dia lunar tem cerca de 24h50m, as marés não ocorrem todos os dias à mesma hora no mesmo local (item 10.1.4).",
    },
  },
  {
    id: "navegacao-110",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 10 – Marés e Correntes de Maré; Correntes Oceânicas",
    enunciado: "O Prático Ricardo planeja uma manobra para a qual deseja a menor amplitude de maré possível. Com relação às marés de sizígia e de quadratura, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "As marés de águas mortas ocorrem com a Idade da Lua 0 e 14, com Sol, Terra e Lua alinhados.",
      B: "Na sizígia, as preamares são inferiores à média e as baixa-mares superiores à média.",
      C: "As marés de águas vivas ocorrem nos quartos crescente e minguante.",
      D: "Na quadratura as amplitudes são maiores, pois as forças da Lua e do Sol atuam a 90°.",
      E: "As marés de quadratura, de menor amplitude, ocorrem com a Idade da Lua 7 e 21.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Idade da Lua 0 e 14 (Lua Nova e Cheia, astros alinhados) corresponde às marés de águas VIVAS (sizígia) (itens 10.1.3 e 10.1.6).",
      B: "Errada. Isso ocorre na QUADRATURA; na sizígia as preamares são maiores e as baixa-mares menores que a média (item 10.1.3).",
      C: "Errada. Nos quartos crescente e minguante ocorrem as marés de quadratura (águas mortas) (item 10.1.3).",
      D: "Errada. Na quadratura as forças atuam em ângulo reto e se contrariam em parte, resultando em amplitudes PEQUENAS (item 10.1.3).",
      E: "Correta. As marés de águas mortas (quadratura), de amplitudes reduzidas, ocorrem quando a Idade da Lua é 7 (quarto crescente) e 21 (quarto minguante) (itens 10.1.3 e 10.1.6).",
    },
  },
  {
    id: "navegacao-111",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 10 – Marés e Correntes de Maré; Correntes Oceânicas",
    enunciado: "Com relação aos tipos de marés observados na costa brasileira, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "De Vitória para o norte as marés são semidiurnas; na costa sul há duas PM e duas BM com desigualdades diurnas.",
      B: "De Vitória para o sul as marés são semidiurnas; na costa norte predominam as marés diurnas, com uma PM por dia.",
      C: "Em todo o litoral brasileiro as marés são diurnas, com uma preamar e uma baixa-mar a cada dia lunar.",
      D: "Na costa sul do Brasil a maré é mista, tornando-se diurna na maior parte dos dias do mês lunar.",
      E: "A maré semidiurna apresenta grandes diferenças de altura entre duas PM ou duas BM consecutivas.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. No Brasil, as marés semidiurnas são observadas de Vitória (ES) para o norte; na costa sul a maré apresenta sempre duas PM e duas BM diárias, com desigualdades — maré semidiurna com desigualdades diurnas (item 10.1.4).",
      B: "Errada. As semidiurnas ocorrem de Vitória para o NORTE (item 10.1.4).",
      C: "Errada. Marés diurnas ocorrem, por exemplo, no Golfo do México, no Mar de Java e no Golfo de Tonkin (item 10.1.4).",
      D: "Errada. Na costa sul ocorrem sempre duas PM e duas BM diárias, com desigualdades diurnas (item 10.1.4).",
      E: "Errada. Grandes diferenças entre PM ou BM consecutivas caracterizam a maré MISTA; na semidiurna as variações são pequenas (item 10.1.4).",
    },
  },
  {
    id: "navegacao-112",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 10 – Marés e Correntes de Maré; Correntes Oceânicas",
    enunciado: "Com relação aos elementos da maré definidos para uma oscilação, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A amplitude é a distância vertical entre a PM e o NR, e o estofo é o tempo de subida do nível do mar.",
      B: "A amplitude é a distância vertical entre uma PM e uma BM consecutivas, e o NM é (hPM + hBM)/2.",
      C: "A altura da maré é a distância vertical entre o nível do mar num instante e o nível médio local.",
      D: "A enchente é o período em que o nível permanece estacionado após atingir a preamar.",
      E: "O ciclo de vazante é o intervalo entre uma BM e a PM que se lhe segue, segundo a navegação.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. A amplitude é a distância entre PM e BM consecutivas; estofo é o período em que o nível fica praticamente estacionado (item 10.1.5).",
      B: "Correta. Amplitude da maré = hPM − hBM, entre PM e BM consecutivas; para uma oscilação, o Nível Médio é hNM = (hPM + hBM)/2 (item 10.1.5).",
      C: "Errada. A altura da maré é a distância vertical entre o nível do mar num instante e o NÍVEL DE REDUÇÃO (item 10.1.5).",
      D: "Errada. O período estacionário após a preamar é o estofo de enchente; a enchente é o intervalo em que o nível se eleva (item 10.1.5).",
      E: "Errada. O ciclo de vazante vai da PM à BM que se lhe segue; da BM à PM é o ciclo de enchente (item 10.1.5).",
    },
  },
  {
    id: "navegacao-113",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 10 – Marés e Correntes de Maré; Correntes Oceânicas",
    enunciado: "Com relação aos planos de referência de marés adotados nas cartas náuticas brasileiras, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O NR é o MHWS, e por isso normalmente se encontram profundidades menores que as da carta.",
      B: "O NR é o MLWN, e as altitudes são referidas ao Nível de Redução indicado no título da carta náutica brasileira.",
      C: "O NR é normalmente o MLWS; em geral há mais água que na carta, mas na BM de sizígia pode haver menos.",
      D: "A profundidade real é a diferença entre a sondagem e a altura da maré no instante considerado.",
      E: "O Nível Médio do mar é obtido de observações por período inferior a um ano, pela média das PM.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. O NR é normalmente o MLWS (média das baixa-mares de sizígia), em geral encontrando-se profundidades MAIORES que as da carta (item 10.1.7).",
      B: "Errada. O NR é o MLWS, e as altitudes são referidas ao Nível Médio do mar (item 10.1.7).",
      C: "Correta. O NR adotado pela DHN é normalmente o MLWS; em geral se encontram maiores profundidades que as da carta, mas, eventualmente, nas BM de sizígia, podem ser encontradas profundidades menores (item 10.1.7).",
      D: "Errada. A profundidade real é a SOMA da sondagem com a altura da maré no instante (item 10.1.7).",
      E: "Errada. O NM é a altura média em todos os estágios da maré, num período longo (maior que 18,6 anos) (item 10.1.7).",
    },
  },
  {
    id: "navegacao-114",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 10 – Marés e Correntes de Maré; Correntes Oceânicas",
    enunciado: "Em Salinópolis, num dia de Lua nova, a Tábua das Marés previu BM 0156 0,3 m, PM 0753 5,0 m, BM 1408 0,4 m e PM 2000 5,0 m. Num ponto de sondagem 8,5 m, com relação às profundidades previstas nesse dia, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A maior profundidade será 13,5 m, na BM de 1408, e a menor 8,8 m, na PM de 0753.",
      B: "A maior profundidade será 8,5 m, pois a sondagem já é referida ao nível médio do mar.",
      C: "A menor profundidade será 8,2 m na BM de 0156, subtraindo-se a altura da maré da sondagem.",
      D: "A maior profundidade será 13,5 m nas PM de 0753 e 2000, e a menor 8,8 m na BM de 0156.",
      E: "A maior profundidade será 18,5 m, somando-se à sondagem a amplitude e a altura da PM.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. A maior profundidade ocorre nas PREAMARES e a menor na baixa-mar de 0156 (item 10.1.9, exemplo 2).",
      B: "Errada. As sondagens são referidas ao NR, e as alturas de maré também; a profundidade é a soma das duas (item 10.1.9).",
      C: "Errada. A altura da maré é SOMADA à sondagem: 8,5 + 0,3 = 8,8 m (item 10.1.9).",
      D: "Correta. Sondagem e alturas de maré têm origem no NR: maior profundidade nas PM de 0753 e 2000 = 8,5 + 5,0 = 13,5 m; menor na BM de 0156 = 8,5 + 0,3 = 8,8 m (item 10.1.9, exemplo 2).",
      E: "Errada. Somam-se apenas a sondagem e a altura da maré no instante (item 10.1.9).",
    },
  },
  {
    id: "navegacao-115",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 10 – Marés e Correntes de Maré; Correntes Oceânicas",
    tipo: "afirmativas",
    enunciado: `Com relação ao uso das Tabelas I e II das Tábuas das Marés para a altura da maré num dado instante, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), analise as afirmativas abaixo:

I) As Tabelas I e II são permanentes e podem ser usadas em qualquer dia de qualquer ano.
II) Na costa do Brasil, só devem ser usadas nos portos de Vitória (ES) para o Norte.
III) Onde a curva da maré não é sinusoidal, deve-se dar margem de segurança de 10% da amplitude.
IV) A Tabela I tem como entradas a amplitude da maré e o centésimo fornecido pela Tabela II.

Considerando as afirmativas acima, assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e II) são verdadeiras.",
      B: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      C: "Apenas as afirmativas I) e IV) são verdadeiras.",
      D: "Apenas as afirmativas III) e IV) são verdadeiras.",
      E: "Apenas as afirmativas I), II) e III) são verdadeiras.",
    },
    correta: "E",
    comentario: `I) Verdadeira — item 10.1.9b: embora as Tábuas sejam anuais, as Tabelas I e II são permanentes.
II) Verdadeira — item 10.1.9b: na costa do Brasil, só devem ser usadas de Vitória (ES) para o Norte, onde a maré é predominantemente semidiurna.
III) Verdadeira — item 10.1.9b: em portos com curva não sinusoidal, o resultado é aproximado, com margem de segurança de 10% da amplitude.
IV) Falsa — item 10.1.9b: é o inverso; a Tabela I tem como entradas a duração da maré e o intervalo até a PM/BM mais próxima, fornecendo o centésimo; a Tabela II usa o centésimo e a amplitude.`,
  },
  {
    id: "navegacao-116",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 10 – Marés e Correntes de Maré; Correntes Oceânicas",
    enunciado: "A Tábua das Marés fornece, para Recife, PM 0328 2,5 m. A tabela de portos secundários indica, para Camocim, correções da PM de +02h12m no instante e +0,8 m na altura. Com relação à previsão para Camocim, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A PM em Camocim será às 0540, com 3,3 m de altura.",
      B: "A PM em Camocim será às 0116, com 1,7 m de altura.",
      C: "A PM em Camocim será às 0540, com 2,5 m de altura.",
      D: "A PM em Camocim será às 0328, com 3,3 m de altura.",
      E: "Os portos secundários só admitem correção de instante.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Aplicando-se as correções ao porto de referência: 0328 + 02h12m = 0540 e 2,5 + 0,8 = 3,3 m (item 10.1.9c).",
      B: "Errada. As correções de Camocim são aditivas: + 02h12m e + 0,8 m (item 10.1.9c).",
      C: "Errada. A altura também é corrigida: 2,5 + 0,8 = 3,3 m (item 10.1.9c).",
      D: "Errada. O instante também é corrigido: 0328 + 02h12m = 0540 (item 10.1.9c).",
      E: "Errada. A tabela fornece correções às horas E às alturas da PM e da BM (item 10.1.9c).",
    },
  },
  {
    id: "navegacao-117",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 10 – Marés e Correntes de Maré; Correntes Oceânicas",
    enunciado: "O Prático Diogo consultou a Carta de Correntes de Maré da Baía de Guanabara para as 1200 de um dia de Lua Nova em que a preamar mais próxima seria às 1454. Com relação ao uso dessas cartas, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Seleciona-se a carta pela diferença para a baixa-mar mais próxima, e as direções devem ser corrigidas por ábaco.",
      B: "Seleciona-se a carta de 3 horas antes da preamar; as velocidades representadas correspondem à sizígia.",
      C: "Seleciona-se a carta de 2 horas antes da preamar, truncando-se a diferença de 2h54m para 2 horas.",
      D: "As velocidades das cartas correspondem à quadratura e devem ser sempre multiplicadas por dois na sizígia.",
      E: "As cartas são publicações gerais para toda a costa, com correntes referidas ao instante da baixa-mar.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. A seleção é feita pela diferença para a PREAMAR mais próxima, e não há correção a aplicar às direções (item 10.2.3).",
      B: "Correta. A diferença de 2h54m é arredondada para 3 horas: usa-se a carta de 3 horas antes da preamar; as velocidades correspondem à época de sizígia, como no caso de Lua Nova (item 10.2.3).",
      C: "Errada. A diferença 0254 é ARREDONDADA para 3 horas (item 10.2.3).",
      D: "Errada. As velocidades correspondem às condições médias de sizígia; em outras situações aplica-se fator de correção de um ábaco (item 10.2.3).",
      E: "Errada. As Cartas de Correntes de Maré são publicações preparadas para determinados portos, referidas à hora da preamar (item 10.2.2).",
    },
  },
  {
    id: "navegacao-118",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 10 – Marés e Correntes de Maré; Correntes Oceânicas",
    enunciado: "Com relação à gênese e às características das correntes de maré e da Corrente do Brasil, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "No oceano aberto as correntes de maré são axiais alternativas, e o efeito de Coriolis as desvia para a direita no Hemisfério Sul.",
      B: "Em Santana (AP), a corrente de maré é máxima para dentro na baixa-mar e nula na preamar, sem corrente fluvial.",
      C: "Nas entradas de portos a corrente é axial alternativa; no oceano aberto é rotatória; a Corrente do Brasil é quente e salina.",
      D: "A Corrente do Brasil é fria e pouco salina, pois provém da Corrente das Malvinas, e flui para o Norte ao longo da costa.",
      E: "A maré resulta do movimento vertical da massa líquida, do qual decorre a corrente de maré, que é posterior a ela.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. No oceano aberto as correntes de maré são ROTATÓRIAS; o Coriolis as desvia para a direita no HN e para a esquerda no HS (item 10.2.1).",
      B: "Errada. Em Santana a corrente é máxima para dentro na PREAMAR, máxima para fora na BAIXA-MAR e nula no nível médio, com forte corrente permanente para fora pela descarga do Amazonas (item 10.2.1).",
      C: "Correta. Nas entradas dos portos a corrente de maré é axial alternativa, segundo o eixo do canal; no oceano aberto tem caráter rotatório; a Corrente do Brasil é quente e salina, pois provém das regiões equatorial e tropical (itens 10.2.1 e 10.3).",
      D: "Errada. A Corrente do Brasil é quente e salina, origina-se da Corrente Sul-Equatorial e flui para o Sul (item 10.3).",
      E: "Errada. As forças geradoras acarretam preliminarmente o movimento horizontal (corrente de maré), do qual resulta o movimento vertical (maré) (item 10.2.1).",
    },
  },
  {
    id: "navegacao-119",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 11 – Instrumentos Náuticos",
    enunciado: "Um navio está fundeado num local com corrente de 2 nós e arria seu odômetro de superfície. Em seguida, suspende e deriva sem máquinas e, depois, navega a 10 nós na água a favor da corrente. Com relação às indicações do odômetro, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Fundeado indica zero; à deriva indica 2 nós; a favor da corrente indica 12 nós.",
      B: "Fundeado indica zero; à deriva indica zero; a favor da corrente indica 12 nós.",
      C: "Fundeado indica 2 nós; à deriva indica 2 nós; a favor da corrente indica 8 nós.",
      D: "Fundeado indica 2 nós; à deriva indica zero; a favor da corrente indica 10 nós.",
      E: "Fundeado indica 2 nós; à deriva indica zero; a favor da corrente indica 12 nós.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Fundeado, o navio afila à corrente e o odômetro indica 2 nós; à deriva, move-se com a água e indica zero (item 11.3.2a).",
      B: "Errada. Fundeado, o odômetro indica 2 nós, e a favor da corrente indica 10 nós (velocidade na água) (item 11.3.2a).",
      C: "Errada. À deriva o odômetro indica zero, e a favor da corrente indica 10 nós (item 11.3.2a).",
      D: "Correta. O odômetro mede em relação à massa líquida: fundeado indica 2 nós; à deriva indica zero (embora o navio se desloque a 2 nós no fundo); a favor da corrente indica 10 nós, com 12 nós no fundo (item 11.3.2a).",
      E: "Errada. A favor da corrente o odômetro indica 10 nós; os 12 nós são a velocidade em relação ao fundo (item 11.3.2a).",
    },
  },
  {
    id: "navegacao-120",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 11 – Instrumentos Náuticos",
    enunciado: "Um navio fará uma singradura de 100 milhas no fundo, a 10 nós na superfície, contra uma corrente de 2 nós. Com relação à distância indicada pelo odômetro, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O odômetro indicará 100 milhas, pois mede a distância percorrida em relação ao fundo.",
      B: "A travessia durará 10 horas e o odômetro indicará 120 milhas, somando a corrente.",
      C: "A travessia durará 8,33 horas e o odômetro indicará 83,3 milhas percorridas na superfície.",
      D: "A travessia durará 12,5 horas e o odômetro indicará 80 milhas, subtraindo-se a corrente.",
      E: "A travessia durará 12,5 horas e o odômetro indicará cerca de 125 milhas na superfície.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Com exceção do Doppler, os odômetros indicam a distância em relação à massa líquida (item 11.3.2a).",
      B: "Errada. Contra a corrente, a velocidade no fundo é 8 nós e a travessia dura 12,5 horas (item 11.3.2a).",
      C: "Errada. 8,33 h e 83,3 M correspondem à corrente FAVORÁVEL (item 11.3.2a).",
      D: "Errada. Contra a corrente o odômetro indica MAIS que 100 milhas: 12,5 h × 10 nós = 125 M (item 11.3.2a).",
      E: "Correta. Contra a corrente, a vel fd é 8 nós; os 100 M levam 12,5 h e o odômetro indica 12,5 × 10 = 125 M em relação à superfície (item 11.3.2a).",
    },
  },
  {
    id: "navegacao-121",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 11 – Instrumentos Náuticos",
    tipo: "afirmativas",
    enunciado: `Com relação à "corrida da milha" e à calibragem dos odômetros, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), analise as afirmativas abaixo:

I) Adota-se a média de duas corridas consecutivas em rumos opostos, anulando a influência da corrente.
II) A corrida deve ser feita em local com profundidade de, pelo menos, 5 vezes o calado do navio.
III) O navio deve estar no rumo adequado cerca de 1 milha antes de cruzar o primeiro alinhamento.
IV) Após a correção do erro instrumental, o odômetro passa a indicar a velocidade em relação ao fundo.

Considerando as afirmativas acima, assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      B: "Apenas as afirmativas I) e II) são verdadeiras.",
      C: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      D: "Apenas as afirmativas I) e IV) são verdadeiras.",
      E: "As afirmativas I), II), III) e IV) são verdadeiras.",
    },
    correta: "A",
    comentario: `I) Verdadeira — item 11.3.2b: adota-se a média de duas corridas consecutivas em rumos opostos, anulando a corrente, cujos efeitos foram opostos.
II) Verdadeira — item 11.3.2b: a corrida deve ser feita com bom tempo, sem vento e com profundidade de pelo menos 5 vezes o calado, para evitar o efeito de pouco fundo.
III) Verdadeira — item 11.3.2b: o navio já deve estar no rumo cerca de 1 milha antes do primeiro alinhamento, para navegar realmente na velocidade do regime de máquinas.
IV) Falsa — item 11.3.2c: mesmo após a correção, os valores do odômetro continuam referidos à massa líquida, e não ao fundo; a correção anula apenas os erros instrumentais.`,
  },
  {
    id: "navegacao-122",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 11 – Instrumentos Náuticos",
    enunciado: "Na corrida da milha, as médias obtidas foram: velocidade no fundo 9,91 nós e velocidade do odômetro 10,30 nós. Com relação ao erro instrumental do odômetro e à sua correção, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O erro é de −3,8%, e todas as leituras devem ser corrigidas de +3,8%.",
      B: "O erro é de +3,8%, e todas as leituras do odômetro devem ser corrigidas de −3,8%.",
      C: "O erro é de +3,9%, calculado dividindo-se a diferença pela velocidade no fundo.",
      D: "O erro é proporcional à velocidade, bastando uma única corrida para calibrar o odômetro.",
      E: "O erro é de +0,39 nó e deve ser somado às leituras do odômetro em todas as velocidades.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Como vel od > vel fd, o erro é positivo (+3,8%), e a correção é de sinal contrário (−3,8%) (item 11.3.2c).",
      B: "Correta. ei (%) = (vel od − vel fd)/vel od × 100 = (10,30 − 9,91)/10,30 × 100 ≈ +3,8%; a correção tem o mesmo valor e sinal contrário: −3,8% (item 11.3.2c).",
      C: "Errada. Na fórmula do livro, a diferença é dividida pela velocidade do ODÔMETRO (item 11.3.2c).",
      D: "Errada. A correção não varia proporcionalmente com a velocidade; fazem-se corridas numa gama variada de velocidades (item 11.3.2c).",
      E: "Errada. A correção é expressa em porcentagem e tem sinal contrário ao do erro (item 11.3.2c).",
    },
  },
  {
    id: "navegacao-123",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 11 – Instrumentos Náuticos",
    enunciado: "Na ausência de odômetro, uma lancha de 15 m de comprimento lança um objeto flutuante pela proa, que leva 6 segundos para passar da proa à popa. Com relação a esse processo prático, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), a velocidade aproximada da lancha é de:",
    alternativas: {
      A: "2,5 nós, pela razão entre o comprimento e o tempo.",
      B: "10 nós, dividindo o tempo pelo dobro do comprimento.",
      C: "5 nós, pela fórmula velocidade ≈ 2 × comprimento / tempo.",
      D: "7,5 nós, pela fórmula velocidade ≈ 3 × comprimento / tempo.",
      E: "1,3 nó, pela fórmula velocidade ≈ 0,514 × comprimento / tempo.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. 15/6 = 2,5 m/s, que deve ser convertido para nós (1 nó = 0,514 m/s), resultando cerca de 5 nós (item 11.3.3).",
      B: "Errada. A fórmula aproximada é velocidade (nós) = 2 × comprimento (m) / t (s) (item 11.3.3).",
      C: "Correta. Velocidade (nós) = comprimento/(0,514 × t), ou aproximadamente 2 × comprimento / t = 2 × 15 / 6 = 5 nós (item 11.3.3).",
      D: "Errada. O fator aproximado é 2, e não 3 (item 11.3.3).",
      E: "Errada. O fator 0,514 multiplica o tempo no denominador: 15/(0,514 × 6) ≈ 4,9 nós (item 11.3.3).",
    },
  },
  {
    id: "navegacao-124",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 11 – Instrumentos Náuticos",
    enunciado: "Com relação aos estadímetros e à medição de distâncias com o sextante, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O estadímetro mecânico mede com boa precisão até 10.000 jardas, para objetos de qualquer altitude.",
      B: "Com o sextante, a distância obtida pela fórmula D = H . cotg α é sempre a distância à linha de costa.",
      C: "No estadímetro, para mastros menores que 50 pés, introduz-se a metade da altura e dobra-se a leitura.",
      D: "O estadímetro mecânico tem precisão razoável até 2.000 jd, com objetos de altitude entre 15 e 60 m.",
      E: "O estadímetro eletrônico fornece a distância sempre em jardas, qualquer que seja a unidade da altura.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Mede de 250 a 10.000 jardas, mas com precisão razoável só até 2.000 jardas, para objetos entre 50 e 200 pés (15 a 60 m) (item 11.4.1a).",
      B: "Errada. A distância obtida é ao OBJETO, e não à linha de costa (item 11.4.2).",
      C: "Errada. Para mastros menores que 50 pés, introduz-se o DOBRO da altura e divide-se a leitura por 2 (item 11.4.1a).",
      D: "Correta. Os estadímetros mecânicos medem com precisão razoável apenas até 2.000 jardas (1 milha), e a altitude do objeto deve estar entre 50 e 200 pés (15 a 60 m) (item 11.4.1a).",
      E: "Errada. No KVH DataScope, a distância é dada na mesma unidade da altura introduzida (item 11.4.1b).",
    },
  },
  {
    id: "navegacao-125",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 11 – Instrumentos Náuticos",
    enunciado: "O olho do observador está 9 m acima do nível do mar e ele avista, no horizonte, o tope de um farol de 100 m de altitude. Com relação à distância ao horizonte e ao objeto, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A distância ao horizonte do observador é de 9 milhas e ao farol, de cerca de 109 milhas.",
      B: "A distância ao horizonte do observador é de 3 milhas e ao farol, de cerca de 13 milhas.",
      C: "A distância ao farol é de 20 milhas, pois só se considera a altitude do objeto observado.",
      D: "A distância ao horizonte do observador é de 18 milhas e ao farol, de cerca de 38 milhas.",
      E: "A distância ao horizonte do observador é de 6 milhas e ao farol, de cerca de 26 milhas.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. D (milhas) = 2√h (metros): 2√9 = 6 M; ao farol, 2√9 + 2√100 = 26 M (item 11.4.4).",
      B: "Errada. A fórmula usa o fator 2: D = 2√h, e não √h (item 11.4.4).",
      C: "Errada. Somam-se as parcelas do observador e do objeto: 6 + 20 = 26 M (item 11.4.4).",
      D: "Errada. 2√9 = 6 M, e não 18 M (item 11.4.4).",
      E: "Correta. D (milhas) = 2√h (metros): o horizonte do observador está a 2√9 = 6 M; ao avistar o farol, D = 2√9 + 2√100 = 26 milhas (item 11.4.4, Figura 11.39).",
    },
  },
  {
    id: "navegacao-126",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 11 – Instrumentos Náuticos",
    enunciado: "Com relação às características dos binóculos usados na navegação, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Num binóculo 7x50, 7 é o aumento e 50 o diâmetro da objetiva em mm; quanto maior o aumento, menor o campo de visão.",
      B: "Num binóculo 7x50, 7 é o diâmetro da ocular e 50 o campo de visão em metros a 1.000 metros de distância.",
      C: "Quanto maior o aumento, maior o campo de visão, razão pela qual se preferem binóculos de 20x a bordo.",
      D: "Um farol a 3,5 milhas, visto com binóculo 7x, parece estar a 24,5 milhas do observador.",
      E: "O revestimento das lentes, que aparece como película azul-escura, aumenta a perda de luz em cerca de 5% por superfície.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. No 7x50, o primeiro número é a potência (aumento de 7 vezes) e o segundo o diâmetro da objetiva em mm; quanto maior o aumento, menor o campo de visão (item 11.8.1).",
      B: "Errada. O primeiro número é a potência e o segundo o diâmetro da objetiva; o campo de visão é outra característica (item 11.8.1).",
      C: "Errada. Quanto maior o aumento, MENOR o campo de visão; binóculos de grande ampliação são montados em tripé (item 11.8.1).",
      D: "Errada. Com 7x, um farol a 3,5 M é visto como se estivesse a 0,5 M, sete vezes mais perto (item 11.8.1).",
      E: "Errada. O revestimento ELIMINA a perda de cerca de 5% da luz em cada superfície de vidro (item 11.8.1).",
    },
  },
  {
    id: "navegacao-127",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 12 – Publicações de Auxílio à Navegação",
    enunciado: "O Comandante de uma embarcação SOLAS consultou o Prático sobre as publicações a bordo previstas na NORMAM-28/DHN, citada no livro. Com relação a essa dotação, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Todas as publicações, inclusive as cartas náuticas, devem estar obrigatoriamente em papel.",
      B: "Dispensam-se as cartas em papel com ECDIS e ENC oficiais e um segundo ECDIS de backup; RASTER não serve.",
      C: "As cartas em papel podem ser dispensadas com um único ECDIS operando com cartas RASTER oficiais.",
      D: "Publicações em versão digital dispensam qualquer sistema de backup, por serem sempre atualizadas on-line pela DHN.",
      E: "Embarcações estrangeiras afretadas devem usar exclusivamente os quadros adotados pela DHN.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Com exceção das cartas náuticas, são aceitas publicações tanto em papel quanto digitais (item 12.1b).",
      B: "Correta. A dispensa das cartas em papel é permitida quando a embarcação dispuser de ECDIS com ENC oficiais e de um segundo ECDIS como backup; cartas RASTER não são aceitas para essa dispensa (item 12.1b).",
      C: "Errada. Exige-se ECDIS com ENC oficiais e um segundo ECDIS de backup; RASTER não atende à dispensa (item 12.1b).",
      D: "Errada. Na versão digital deve ser apresentado sistema de backup em mídia independente do original (item 12.1b).",
      E: "Errada. Para embarcações estrangeiras afretadas, exigem-se os quadros adotados pelo país de bandeira, indicados pelo Comandante (item 12.1b).",
    },
  },
  {
    id: "navegacao-128",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 12 – Publicações de Auxílio à Navegação",
    enunciado: "Com relação ao Catálogo de Cartas e Publicações e às suas correções, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A Parte 1 apresenta os 20 índices com cartogramas, e a Parte 3 relaciona as cartas com seus índices.",
      B: "Basta dispor a bordo das cartas dos portos de partida e destino e das cartas da singradura.",
      C: "A Parte 2 apresenta os 20 índices; as correções permanentes constam da Parte IV dos Avisos.",
      D: "As correções ao Catálogo são publicadas anualmente, apenas por ocasião de uma nova edição.",
      E: "A folha a ser inserida recebe a mesma numeração da folha substituída, sem qualquer acréscimo.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. A Parte 1 relaciona todas as cartas com seus índices; a Parte 2 apresenta os 20 índices; a Parte 3 relaciona publicações e impressos (item 12.2a).",
      B: "Errada. Deve-se dispor também das cartas de aproximação e do interior de todos os portos que possam servir como arribada (item 12.2).",
      C: "Correta. A Parte 2 apresenta os 20 índices em que as cartas são distribuídas; o folheto quinzenal \"Avisos aos Navegantes\" publica, em sua Parte IV, as correções permanentes do Catálogo (item 12.2a e b).",
      D: "Errada. As correções são publicadas no folheto QUINZENAL \"Avisos aos Navegantes\" (item 12.2b).",
      E: "Errada. A folha inserida recebe a numeração da página anterior seguida de letra minúscula e do número e ano do folheto (item 12.2b).",
    },
  },
  {
    id: "navegacao-129",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 12 – Publicações de Auxílio à Navegação",
    enunciado: "Antes de demandar o porto de São Francisco do Sul, o Prático Leonardo consultou o Roteiro. Com relação a essa publicação, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O Roteiro é publicação única, que abrange toda a costa e as hidrovias interiores do Brasil.",
      B: "O Capítulo II de cada volume descreve a costa daquele trecho, do Sul para o Norte.",
      C: "O Roteiro é atualizado apenas a cada nova edição, sem folhas de correções intermediárias.",
      D: "É dividido em Costa Norte, Leste e Sul, e é mantido atualizado por Folhas de Correções.",
      E: "O Volume Costa Leste abrange do Cabo Frio ao Arroio Chuí, incluindo as Lagoas dos Patos e Mirim.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. O Roteiro (DH1) tem três volumes da costa; os das hidrovias interiores (exceto as da Costa Norte) são publicações à parte (DH1-VI e DH1-VII) (item 12.4).",
      B: "Errada. Os Capítulos I e II são comuns a todos os volumes; os seguintes descrevem a costa do Norte para o Sul (item 12.4).",
      C: "Errada. Entre as edições, é mantido atualizado por Folhas de Correções anexas aos Folhetos de Avisos aos Navegantes (item 12.4).",
      D: "Correta. O Roteiro (DH1) é dividido em Costa Norte, Costa Leste e Costa Sul e, entre as edições, é mantido atualizado pela distribuição de Folhas de Correções anexas aos Folhetos de Avisos aos Navegantes (item 12.4).",
      E: "Errada. Esse trecho é o da Costa SUL; a Costa Leste vai do Cabo Calcanhar ao Cabo Frio (item 12.4).",
    },
  },
  {
    id: "navegacao-130",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 12 – Publicações de Auxílio à Navegação",
    enunciado: "Com relação à Lista de Faróis (DH2) e à Carta 12.000 (INT 1), de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A Lista de Faróis relaciona apenas os faróis da costa, como indica o seu nome consagrado.",
      B: "A Lista de Faróis inclui as boias cegas e balizas, pois estas também são sinais de auxílio.",
      C: "A Carta 12.000 é uma carta náutica de navegação, usada para o traçado de derrotas costeiras.",
      D: "A Carta 12.000 é publicada apenas em português e serve somente às cartas brasileiras.",
      E: "A Lista de Faróis inclui faroletes e boias luminosas; a Carta 12.000 é publicação bilíngue.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Hoje a Lista de Faróis apresenta todos os sinais luminosos: faróis, aerofaróis, faroletes, barcas-faróis, boias luminosas e luzes particulares (item 12.5).",
      B: "Errada. Boias cegas e balizas são registradas na Lista de Sinais Cegos (DH18) (item 12.5).",
      C: "Errada. A Carta 12.000 é, na realidade, uma publicação, documento de consulta de símbolos e abreviaturas (itens 2.6.3k e 12.3).",
      D: "Errada. A Carta 12.000 é bilíngue (português e inglês) e serve para cartas oficiais brasileiras ou estrangeiras (item 12.3).",
      E: "Correta. A Lista de Faróis relaciona faróis, aerofaróis, faroletes, barcas-faróis, boias luminosas e luzes particulares; a Carta 12.000 é bilíngue, com símbolos agrupados de A a U (itens 12.3 e 12.5).",
    },
  },
  {
    id: "navegacao-131",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 12 – Publicações de Auxílio à Navegação",
    enunciado: "Ao planejar uma travessia pela costa de Santa Catarina em maio, o Prático Hugo consultou o Atlas de Cartas Piloto da DHN. Com relação a essas cartas, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "São 12 cartas mensais em Mercator; as correntes aparecem em verde e os ventos, em azul.",
      B: "São 4 cartas sazonais, em projeção gnomônica, com previsões diárias para cada área.",
      C: "As rosas dos ventos indicam a direção para onde sopram os ventos, e as penas, a frequência.",
      D: "As isotermas tracejadas encarnadas indicam a temperatura da água do mar na superfície.",
      E: "As Cartas Piloto não apresentam informações sobre declinação magnética e sua variação.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. O Atlas tem 12 cartas (uma por mês), em Mercator, escala 1:10.000.000; os ventos são apresentados em azul e as correntes em verde (item 12.8).",
      B: "Errada. São 12 cartas mensais, em Mercator, com condições médias do mês (item 12.8).",
      C: "Errada. As rosas indicam, em percentagens, as direções DE ONDE sopram os ventos, e o número de penas indica a força média na escala Beaufort (item 12.8).",
      D: "Errada. As linhas tracejadas encarnadas indicam a temperatura do AR; as cheias encarnadas, a da água do mar (item 12.8).",
      E: "Errada. Apresentam linhas isogônicas e de mesma variação anual da declinação, em roxo (item 12.8).",
    },
  },
  {
    id: "navegacao-132",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 12 – Publicações de Auxílio à Navegação",
    tipo: "sequencia",
    enunciado: `Associe as publicações náuticas da coluna A às suas designações ou conteúdos da coluna B, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I):

COLUNA A
1) Roteiro
2) Lista de Faróis
3) Tábuas das Marés
4) Lista de Sinais Cegos

COLUNA B
( ) DH18, que registra boias cegas e balizas.
( ) DH2, que inclui tabela de alcance geográfico e diagrama de alcance luminoso.
( ) DH1, com descrição da costa, demanda de portos, perigos e recursos portuários.
( ) DN5, indispensável na Navegação Astronômica.
( ) DG6, editada anualmente pela DHN, com previsões para os principais portos.`,
    alternativas: {
      A: "(4) (2) (1) (3) (-)",
      B: "(4) (2) (1) (-) (3)",
      C: "(2) (4) (1) (-) (3)",
      D: "(4) (1) (2) (-) (3)",
      E: "(4) (2) (-) (1) (3)",
    },
    correta: "B",
    comentario: `Itens 12.4, 12.5, 12.7 e 12.9 (e 10.1.9):
1º DH18, boias cegas e balizas → Lista de Sinais Cegos (4).
2º DH2, com tabela de alcance geográfico e diagrama de alcance luminoso → Lista de Faróis (2).
3º DH1, descrição da costa e demanda de portos → Roteiro (1).
4º DN5, Navegação Astronômica → Almanaque Náutico, que não consta da coluna A (-).
5º DG6, anual, previsões para os principais portos → Tábuas das Marés (3).
Sequência: (4) (2) (1) (-) (3).`,
  },
);
