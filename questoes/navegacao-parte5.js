// Navegação: a Ciência e a Arte, Vol. I (Altineu Pires Miguens, DHN) — capítulos 1 a 8 e 10 a 14.
// Questões inéditas, no estilo das provas da DPC; as explicações citam o item do livro. Complementa navegacao-parte1..4.js.
// Cap. 1 – O Problema Geral da Navegação (navegacao-51 a navegacao-55)
// Cap. 2 – Projeções Cartográficas: a Carta Náutica (navegacao-56 a navegacao-63)
// Cap. 3 – Agulhas Náuticas: Conversões de Rumos e Marcações (navegacao-64 a navegacao-72)
// Cap. 4 – A Posição no Mar: Navegação Costeira (navegacao-73 a navegacao-81)
// O campo `capitulo` corresponde à coluna questoes.capitulo no Supabase (filtro de capítulos em "Novo simulado").
QUESTOES.push(
  {
    id: "navegacao-51",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 1 – O Problema Geral da Navegação",
    enunciado: "O Prático Marcos participava do planejamento da viagem de um navio-tanque que demandaria o porto de Santos. Com relação às fases do planejamento da viagem, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O planejamento compreende avaliação, plano de viagem, execução e monitoramento do progresso do navio.",
      B: "O plano de viagem deve cobrir apenas os trechos sem Prático, pois os demais ficam a cargo da praticagem.",
      C: "A avaliação é feita após a execução, comparando-se a derrota realizada com a planejada para a viagem.",
      D: "O plano de viagem é aprovado pelo Oficial de Quarto e dispensa divulgação prévia aos demais tripulantes.",
      E: "O monitoramento dispensa o plano no Passadiço, bastando o registro das posições no Diário de Navegação.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. O planejamento da viagem inclui a avaliação (coleta das informações relevantes), o detalhamento da viagem de porto a porto num plano de viagem, a execução do plano e o acompanhamento (monitoramento) do progresso do navio (item 1.2).",
      B: "Errada. O plano detalhado deve cobrir toda a derrota, de porto a porto, incluindo os trechos que requeiram a presença de um prático (itens 1.2 e 1.2.2).",
      C: "Errada. A avaliação é a primeira fase: a coleta de todas as informações relevantes para a viagem, que subsidia o plano (itens 1.2 e 1.2.1).",
      D: "Errada. O plano deve ser aprovado pelo Comandante antes do início da viagem e amplamente divulgado, por meio de um briefing, aos tripulantes envolvidos (item 1.2.2).",
      E: "Errada. O plano de viagem deve estar disponível no Passadiço por todo o decurso da derrota, para acesso imediato dos Oficiais de Quarto (item 1.2.4).",
    },
  },
  {
    id: "navegacao-52",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 1 – O Problema Geral da Navegação",
    enunciado: "Ao elaborar o plano de viagem para a entrada em um porto com canal de acesso de profundidade restrita, o Prático Renato listou alguns elementos que devem constar do plano. Com relação a esses elementos, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A FAQ é definida pelo Comandante do navio, de acordo com o calado e a velocidade pretendida no canal.",
      B: "A FAQ é o espaço mínimo sob a quilha em áreas críticas, definido e divulgado pela Autoridade Portuária.",
      C: "O efeito squat reduz o calado do navio que se desloca rapidamente em águas rasas, aumentando a folga.",
      D: "Os pontos de guinada são marcados sem considerar a curva de giro, que só importa em águas abertas.",
      E: "As ATBA são áreas de tráfego obrigatório, nas quais todos os navios devem trafegar com Prático a bordo.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. A folga abaixo da quilha (FAQ) é definida e divulgada pela Autoridade Portuária local (item 1.2.2b).",
      B: "Correta. A \"folga abaixo da quilha\" (FAQ) é o espaço mínimo exigido sob a quilha em áreas críticas, com profundidade restrita, normalmente em canais portuários e áreas de aproximação, definido e divulgado pela Autoridade Portuária local (item 1.2.2b).",
      C: "Errada. O squat cria uma área de baixa pressão sob a quilha, fazendo o navio aproximar-se mais do fundo, resultando em AUMENTO do calado (item 1.2.2, nota 2).",
      D: "Errada. Os pontos de guinada devem levar em consideração a curva de giro do navio na velocidade planejada e os efeitos de ventos e correntes (item 1.2.2b).",
      E: "Errada. A Area To Be Avoided (ATBA) é área de limites definidos, em que a navegação é particularmente perigosa ou ambientalmente sensível, que deve ser EVITADA por todos os navios ou por certas classes (item 1.2.2, nota 1).",
    },
  },
  {
    id: "navegacao-53",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 1 – O Problema Geral da Navegação",
    enunciado: "Um navio parte do ponto C, na Latitude 40°N e Longitude 015°W, com destino ao ponto D, na Latitude 12°S e Longitude 010°E. Com relação às coordenadas desses pontos, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A diferença de Latitude de C para D é de 28°S e a Latitude média é de 26°N.",
      B: "A diferença de Longitude de C para D é de 5°E, pois as Longitudes se subtraem.",
      C: "A Latitude média é de 14°N e a diferença de Longitude de C para D é de 25°E.",
      D: "A Latitude média é de 14°S, com o nome da Latitude do ponto de destino D.",
      E: "A diferença de Latitude de C para D é de 52°N, no sentido do ponto de partida.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Com Latitudes de nomes contrários, somam-se os valores: Δφ = 40° + 12° = 52°S (de C para D); a Latitude média é a semidiferença, 14°N (item 1.6).",
      B: "Errada. Longitudes de nomes contrários somam-se: Δλ = 15° + 10° = 25°E (item 1.6).",
      C: "Correta. Em hemisférios diferentes, φm é a semidiferença das Latitudes, com o nome da maior: (40°N + 12°S)/2 = 14°N; Δλ entre 015°W e 010°E é 25°E (item 1.6, exemplos do livro).",
      D: "Errada. A Latitude média recebe o mesmo nome do valor MAIOR (40°N), resultando 14°N (item 1.6).",
      E: "Errada. Δφ = 52°, mas no sentido de C para D é 52°S, pois D está ao Sul de C (item 1.6).",
    },
  },
  {
    id: "navegacao-54",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 1 – O Problema Geral da Navegação",
    enunciado: "Um navio no Rumo Verdadeiro 045° marca um farol exatamente no través de bombordo. Com relação às marcações desse farol, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A Marcação Polar é 090° BB, a Marcação Relativa 090° e a Verdadeira 135°.",
      B: "A Marcação Polar é 270° BB e a Marcação Verdadeira do farol é igual a 225°.",
      C: "A Marcação Relativa é 090° BB, por ser medida para bombordo de 000° a 180°.",
      D: "A Marcação Polar é 090° BB, a Marcação Relativa 270° e a Verdadeira 315°.",
      E: "A Marcação Relativa é 270° e a Verdadeira, obtida por Mr − R, vale 225°.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. O través de BB corresponde à Mr 270°, e não 090°; logo Mv = 270° + 045° = 315° (item 1.8, Figura 1.17).",
      B: "Errada. A Marcação Polar é medida de 000° a 180° para BE ou BB; o través de BB é Mp 090° BB (item 1.8).",
      C: "Errada. A Marcação Relativa é medida de 000° a 360°, no sentido horário, a partir da proa; quem recebe designação BE/BB é a Marcação Polar (item 1.8).",
      D: "Correta. Mp = 090° BB → Mr = 270°; Mv = Mr + R = 270° + 045° = 315° (item 1.8, Figura 1.17).",
      E: "Errada. A Marcação Verdadeira é obtida somando-se o Rumo à Marcação Relativa (Mv = Mr + R = 315°) (item 1.8).",
    },
  },
  {
    id: "navegacao-55",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 1 – O Problema Geral da Navegação",
    enunciado: "Com relação à velocidade no mar e às unidades de medida utilizadas em navegação, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A amarra (cable) vale 100 jardas e o ponto (point), a 16ª parte do círculo, 22,5°.",
      B: "A velocidade de avanço (SOA) é a velocidade realmente obtida em relação ao fundo.",
      C: "Uma braça equivale a 6 pés, e uma milha náutica corresponde a 1.000 braças exatas.",
      D: "A velocidade no fundo é a pretendida ao longo da derrota, base do cálculo das ETA.",
      E: "A amarra vale 100 braças, ou 183 m, e o ponto, a 32ª parte do círculo, 11,25°.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. A amarra vale 100 braças = 200 jardas = 183 m; o ponto é a trigésima segunda parte do círculo, 11,25° (item 1.10).",
      B: "Errada. Essa é a velocidade no fundo; a SOA é a velocidade com que se PRETENDE progredir ao longo da derrota planejada (item 1.9).",
      C: "Errada. 1 braça = 2 jardas = 6 pés = 1,83 m; a milha tem 1.852 m, cerca de 1.012 braças, e não 1.000 exatas (itens 1.7.1 e 1.10).",
      D: "Errada. A velocidade pretendida, base para ETA e ETD, é a SOA; a velocidade no fundo é a da derrota realmente seguida (item 1.9).",
      E: "Correta. 1 amarra (cable) = 100 braças = 200 jardas = 183 metros; o ponto corresponde à trigésima segunda parte do círculo, 11,25° (item 1.10).",
    },
  },
  {
    id: "navegacao-56",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 2 – Projeções Cartográficas: a Carta Náutica",
    enunciado: "Com relação à classificação das projeções perspectivas segundo a posição do ponto de vista, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Na gnomônica o ponto de vista está no centro da Terra; na estereográfica, na superfície; na ortográfica, no infinito.",
      B: "Na gnomônica o ponto de vista está na superfície da Terra; na estereográfica, no centro; na ortográfica, no infinito.",
      C: "Na gnomônica o ponto de vista está no infinito; na estereográfica, no centro da Terra; na ortográfica, na superfície.",
      D: "Na ortográfica o ponto de vista está no centro da Terra, o que permite representar as ortodromias como linhas retas.",
      E: "Nas três projeções perspectivas o ponto de vista percorre o Equador, situando-se no antimeridiano do ponto projetado.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. As projeções perspectivas são: gnomônica (ponto de vista no centro da Terra), estereográfica (na superfície da Terra) e ortográfica (no infinito) (item 2.3, Figura 2.1).",
      B: "Errada. Na gnomônica o ponto de vista está no CENTRO da Terra e na estereográfica, na SUPERFÍCIE (item 2.3).",
      C: "Errada. O ponto de vista no infinito caracteriza a projeção ortográfica (item 2.3).",
      D: "Errada. É a projeção GNOMÔNICA, com ponto de vista no centro da Terra, que representa as ortodromias como retas (itens 2.3 e 2.5.1).",
      E: "Errada. O ponto de vista que percorre o Equador é artifício da projeção pseudo-perspectiva cilíndrica equatorial estereográfica (item 2.3).",
    },
  },
  {
    id: "navegacao-57",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 2 – Projeções Cartográficas: a Carta Náutica",
    enunciado: "O Prático Eduardo explicava a um Praticante por que a Projeção de Mercator é a mais empregada na Cartografia Náutica. Com relação a essa projeção, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "É uma projeção cilíndrica transversa equivalente, que preserva as áreas e representa os polos como pontos.",
      B: "É uma projeção cilíndrica equatorial conforme, mas na realidade convencional, sem conceito geométrico definido.",
      C: "Representa todos os círculos máximos como linhas retas, o que facilita o planejamento das derrotas ortodrômicas.",
      D: "É geralmente limitada pelo paralelo de 80°, não podendo ser utilizada, em nenhuma hipótese, além do paralelo de 60°.",
      E: "Tem a escala das Latitudes constante e a das Longitudes crescente, devendo as distâncias ser medidas nas Longitudes.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Mercator é cilíndrica EQUATORIAL CONFORME; não é equivalente e não permite representar os polos (itens 2.4.2 e 2.4.3).",
      B: "Correta. Mercator é classificada como projeção cilíndrica equatorial conforme (ortomorfa), mas é, na realidade, uma projeção convencional, que não obedece a um conceito geométrico definido, embora inspirada numa cilíndrica (item 2.4.2).",
      C: "Errada. Exceto o Equador e os meridianos, os círculos máximos NÃO são retas na Carta de Mercator; quem os representa como retas é a gnomônica (itens 2.4.3b e 2.5.1).",
      D: "Errada. É geralmente limitada pelo paralelo de 60°, mas pode ser usada satisfatoriamente até 80°, com precauções quanto à escala de distâncias (item 2.4.5).",
      E: "Errada. A escala das Longitudes é constante e a das Latitudes cresce com a Latitude; as distâncias devem ser lidas na escala das Latitudes (item 2.4.4).",
    },
  },
  {
    id: "navegacao-58",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 2 – Projeções Cartográficas: a Carta Náutica",
    enunciado: "Um Praticante mediu, numa carta náutica na escala de 1:25.000, um comprimento gráfico de 15 mm entre duas boias. Com relação à escala das cartas, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A distância real é de 37,5 m, e a carta é de pequena escala, por ter denominador maior que 20.000.",
      B: "A distância real é de 3.750 m; uma escala de 1:100.000 representaria a mesma distância com 15 mm.",
      C: "A distância real é de 375 m, e a mesma distância numa carta 1:100.000 mediria cerca de 3,75 mm.",
      D: "A distância real é de 375 m, e na carta 1:100.000 ela seria representada com cerca de 60 mm.",
      E: "A distância real é de 1.500 m, pois cada milímetro na carta 1:25.000 corresponde a 100 metros.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. 1 mm corresponde a 25.000 mm = 25 m; 15 mm × 25 m = 375 m. Pela S-4, cartas maiores que 1:30.000 são de grande escala (item 2.6.2).",
      B: "Errada. 15 mm × 25 m = 375 m, e não 3.750 m (item 2.6.2, exemplo 3).",
      C: "Correta. Na escala 1:25.000, 1 mm = 25 m, logo 15 mm = 375 m (exemplo 3 do livro); na escala 1:100.000, 1 mm = 100 m, e 375 m ocupariam 3,75 mm (item 2.6.2).",
      D: "Errada. Quanto maior o denominador, menor a escala e menor o comprimento gráfico: 375 m a 1:100.000 = 3,75 mm (item 2.6.2).",
      E: "Errada. Na escala 1:25.000, cada milímetro corresponde a 25 m, e não 100 m (item 2.6.2).",
    },
  },
  {
    id: "navegacao-59",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 2 – Projeções Cartográficas: a Carta Náutica",
    enunciado: "Com relação aos elementos apresentados no título das cartas náuticas brasileiras, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "As profundidades são reduzidas ao nível médio do mar, e as altitudes, ao nível médio das baixa-mares de sizígia.",
      B: "A escala natural é válida em toda a carta, e o paralelo de referência é sempre o limite Sul da área representada.",
      C: "Para efeito da Cartografia Náutica, a Costa Leste vai do Cabo Orange ao Cabo Frio, e a Costa Sul vai até o Chuí.",
      D: "As profundidades são reduzidas à baixa-mar média de sizígia, e as altitudes referidas ao nível médio do mar.",
      E: "O datum horizontal é sempre o Córrego Alegre, dispensando correções na plotagem das posições obtidas por GNSS.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. É o inverso: profundidades referidas ao nível médio das baixa-mares de sizígia e altitudes ao nível médio do mar (item 2.6.3b, elementos 5 e 6).",
      B: "Errada. A escala natural só é verdadeira ao longo do paralelo de referência, que normalmente corresponde à Latitude Média da carta (item 2.6.3b, elemento 4).",
      C: "Errada. Costa Norte: Cabo Orange ao Cabo Calcanhar; Costa Leste: Cabo Calcanhar ao Cabo Frio; Costa Sul: Cabo Frio ao Arroio Chuí (item 2.6.3b).",
      D: "Correta. Nas cartas brasileiras, as profundidades são reduzidas aproximadamente ao nível da baixa-mar média de sizígia (datum vertical) e as altitudes, em metros, acima do nível médio do mar (item 2.6.3b, elementos 5 e 6).",
      E: "Errada. As posições são referidas ao datum WGS-84; para posições referidas a datum regional ou local, as correções constam de nota de precaução (item 2.6.3b, elemento 7).",
    },
  },
  {
    id: "navegacao-60",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 2 – Projeções Cartográficas: a Carta Náutica",
    enunciado: "Ao preparar a entrada no porto, o Prático Gustavo identificou, numa carta náutica em papel, diversas informações impressas em magenta. Com relação ao uso das cores nas cartas náuticas, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O magenta é a cor padrão, usada para todo recurso sem cor especificada, como o reticulado e as sondagens.",
      B: "A tonalidade azul mais clara indica as águas mais rasas, e a mais escura, as águas mais profundas.",
      C: "Os esgotos, emissários e dutos que constituam obstrução física à navegação são representados em magenta.",
      D: "O verde é obrigatório para as áreas de estirâncio, não podendo ser substituído pela combinação de cores.",
      E: "O magenta destaca o local de embarque de prático, os esquemas de separação de tráfego e as áreas a evitar.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. A cor PRETA é a escolha padrão, usada para a estrutura cartográfica básica e para os recursos físicos, inclusive profundidades (item 2.6.3l).",
      B: "Errada. A tonalidade azul mais ESCURA mostra as águas mais RASAS (item 2.6.3l).",
      C: "Errada. Esgotos, emissários e qualquer duto que possa ser obstrução física à navegação devem ser em PRETO (item 2.6.3l).",
      D: "Errada. O verde PODE ser usado para o estirâncio, que também pode ser obtido pela sobreposição da tonalidade da terra ao azul das águas rasas (item 2.6.3l).",
      E: "Correta. O magenta chama a atenção para símbolos como o local de embarque de prático e distingue informações sem obstrução física permanente, como esquemas de separação de tráfego e as \"Areas To Be Avoided\" (item 2.6.3l).",
    },
  },
  {
    id: "navegacao-61",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 2 – Projeções Cartográficas: a Carta Náutica",
    tipo: "afirmativas",
    enunciado: `Com relação aos Diagramas de Levantamentos e aos Diagramas de Zona de Confiança (ZOC), de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), analise as afirmativas abaixo:

I) Todas as cartas náuticas com escala de 1:500.000 e maiores devem conter um Diagrama de Levantamentos.
II) Os Diagramas de Levantamentos devem ser usados no planejamento da derrota, especialmente em águas desconhecidas.
III) A qualidade dos dados é avaliada em seis categorias: A1, A2, B, C, D e U, sendo U a de dados não avaliados.
IV) A DHN emprega os Diagramas ZOC tanto nas cartas em papel quanto nas cartas digitais (ENC).

Considerando as afirmativas acima, assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      B: "Apenas as afirmativas I) e IV) são verdadeiras.",
      C: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      D: "Apenas as afirmativas I) e III) são verdadeiras.",
      E: "As afirmativas I), II), III) e IV) são verdadeiras.",
    },
    correta: "A",
    comentario: `I) Verdadeira — item 2.6.3j-I: todas as cartas com escala de 1:500.000 e maiores devem conter um Diagrama de Levantamentos (limites, datas, escalas e outras informações dos levantamentos).
II) Verdadeira — item 2.6.3j-I: os Diagramas de Levantamentos devem ser utilizados na fase de planejamento da derrota, especialmente em águas desconhecidas pelo navegante.
III) Verdadeira — item 2.6.3j-II: cinco categorias para dados avaliados (A1, A2, B, C e D) e uma sexta (U) para dados não avaliados.
IV) Falsa — item 2.6.3j-II: embora possam ser usados em papel e em ENC, a DHN só emprega os Diagramas ZOC nas cartas digitais (ENC).`,
  },
  {
    id: "navegacao-62",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 2 – Projeções Cartográficas: a Carta Náutica",
    enunciado: "Um navio recebeu, para a entrada no porto, a ENC de nome BR5 01401. Com relação à nomenclatura e às características das cartas náuticas digitais, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O algarismo 5 indica a edição da carta, e os cinco caracteres finais, o ano da última atualização.",
      B: "BR indica a agência produtora, 5 o propósito de uso Porto, e 01401 se associa à carta em papel 1401.",
      C: "A RNC é um arquivo vetorial, considerado \"inteligente\", que permite gerar alarmes contra perigos.",
      D: "A IENC é a carta eletrônica destinada à navegação sob a SOLAS, e a ENC, às águas interiores.",
      E: "As ENC brasileiras são distribuídas exclusivamente pelo CHM, gratuitamente, no formato BSB.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Na nomenclatura AAPXXXXX, P é o propósito de uso (1 a 6) e XXXXX são caracteres associados, sempre que possível, à numeração da carta em papel (item 2.6.4).",
      B: "Correta. AA = código da agência produtora (BR); P = propósito de uso (5 = Porto); XXXXX associado à carta em papel — BR5 01401 é \"Portos de Vitória e Tubarão\", carta 1401 (item 2.6.4).",
      C: "Errada. A RNC é imagem digitalizada (raster) de uma carta em papel e não é \"carta inteligente\"; a ENC, vetorial, é que permite a interação e os alarmes (item 2.6.4).",
      D: "Errada. É o inverso: a ENC é usada na navegação sob a SOLAS, e a IENC nas águas interiores não contempladas pela SOLAS (item 2.6.4a).",
      E: "Errada. As ENC são disponibilizadas exclusivamente por distribuidores dos RENC (IC-ENC e PRIMAR); as RNC é que são baixadas gratuitamente no CHM, em formato BSB (item 2.6.1).",
    },
  },
  {
    id: "navegacao-63",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 2 – Projeções Cartográficas: a Carta Náutica",
    tipo: "sequencia",
    enunciado: `Associe os propósitos de navegação da coluna A às faixas de escala indicativas da coluna B, conforme a publicação S-65 da OHI citada por Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I):

COLUNA A
1) Costeira
2) de Aproximação
3) de Porto
4) de Atracação

COLUNA B
( ) 1:22.000 a 1:89.999
( ) maior que 1:4.000
( ) 1:90.000 a 1:349.999
( ) 1:350.000 a 1:1.499.999
( ) 1:4.000 a 1:21.999`,
    alternativas: {
      A: "(2) (4) (1) (3) (-)",
      B: "(1) (4) (2) (-) (3)",
      C: "(2) (4) (1) (-) (3)",
      D: "(2) (3) (1) (-) (4)",
      E: "(3) (4) (1) (-) (2)",
    },
    correta: "C",
    comentario: `Pela S-65 (item 2.6.2): 1 Oceânica (< 1:1.499.999); 2 Geral (1:350.000 a 1:1.499.999); 3 Costeira (1:90.000 a 1:349.999); 4 de Aproximação (1:22.000 a 1:89.999); 5 de Porto (1:4.000 a 1:21.999); 6 de Atracação (> 1:4.000).
1º 1:22.000 a 1:89.999 → de Aproximação (2).
2º maior que 1:4.000 → de Atracação (4).
3º 1:90.000 a 1:349.999 → Costeira (1).
4º 1:350.000 a 1:1.499.999 → Geral, que não consta da coluna A (-).
5º 1:4.000 a 1:21.999 → de Porto (3).
Sequência: (2) (4) (1) (-) (3).`,
  },
  {
    id: "navegacao-64",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 3 – Agulhas Náuticas: Conversões de Rumos e Marcações",
    enunciado: "Com relação às componentes do campo magnético terrestre e à sua influência sobre a Agulha Magnética, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A componente vertical (Z) orienta a agulha e é máxima no equador magnético, anulando-se nos polos magnéticos.",
      B: "A componente horizontal (H) é máxima nos polos magnéticos, o que melhora o desempenho da agulha nas altas Latitudes.",
      C: "Os polos magnéticos são diametralmente opostos e fixos, embora não coincidam com os polos geográficos da Terra.",
      D: "A componente horizontal (H) orienta a agulha; é máxima no equador magnético e nula nos polos magnéticos.",
      E: "Os Polos Geomagnéticos, definidos pelo modelo IGRF, são a referência para a navegação marítima com a agulha.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. É a componente HORIZONTAL (H) que orienta a agulha; a vertical (Z) é zero no equador magnético e máxima nos polos magnéticos (item 3.2.3a).",
      B: "Errada. H é zero nos polos magnéticos e máxima no equador magnético; por isso o desempenho da agulha fica prejudicado acima de 60° de Latitude (item 3.2.3a).",
      C: "Errada. Os polos magnéticos se movimentam lentamente com os anos e não são diametralmente opostos como os geográficos (item 3.2.3a).",
      D: "Correta. A componente horizontal (H) é a responsável pela orientação da Agulha Magnética; é zero nos polos magnéticos e alcança máximo valor no equador magnético (item 3.2.3a).",
      E: "Errada. Os Polos Geomagnéticos (do modelo IGRF) não possuem relevância para a navegação marítima (item 3.2.3a).",
    },
  },
  {
    id: "navegacao-65",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 3 – Agulhas Náuticas: Conversões de Rumos e Marcações",
    enunciado: "Após um prolongado período de reparos em estaleiro, sempre na mesma proa, o Comandante de um navio questionou o Prático sobre a confiabilidade da Agulha Magnética. Com relação ao magnetismo do navio, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O magnetismo induzido, das massas de ferro duro, independe da proa e do lugar onde o navio se encontra.",
      B: "O magnetismo permanente só se altera com a substituição dos ímãs corretores instalados na bitácula.",
      C: "O magnetismo induzido, adquirido na construção, evolui muito lentamente e independe do rumo navegado.",
      D: "Os efeitos das correntes elétricas só podem ser eliminados com a instalação de esferas de ferro doce.",
      E: "Longos períodos na mesma proa, como num reparo, podem alterar o magnetismo permanente do navio.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. As massas de ferro duro adquirem magnetismo PERMANENTE; o induzido é o das massas de ferro doce e varia com o rumo e o lugar (item 3.2.4b).",
      B: "Errada. Alterações no magnetismo permanente podem ocorrer quando o navio fica muito tempo na mesma proa, em local de influência magnética diferente ou sob choques e trepidações anormais (item 3.2.4b).",
      C: "Errada. O magnetismo adquirido na construção e de evolução lenta é o PERMANENTE; o induzido é temporário e varia com o rumo e o lugar (item 3.2.4b).",
      D: "Errada. Os efeitos das correntes elétricas podem ser evitados afastando-se os equipamentos da agulha (item 3.2.4b).",
      E: "Correta. O magnetismo permanente pouco se altera, mas pode mudar sempre que o navio ficar muito tempo na mesma proa, como num prolongado período de reparos (item 3.2.4b).",
    },
  },
  {
    id: "navegacao-66",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 3 – Agulhas Náuticas: Conversões de Rumos e Marcações",
    enunciado: "Com relação à compensação da Agulha Magnética e aos limites de desvio admitidos, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Na incorporação, o desvio não deve exceder 3° em qualquer proa; depois, compensa-se no máximo a cada dois anos, com limite de 5°.",
      B: "Na incorporação, o desvio não deve exceder 5° em qualquer proa; depois, compensa-se no máximo a cada ano, com limite de 3°.",
      C: "A compensação anula por completo o campo magnético do navio, de modo que a agulha passa a indicar sempre o Norte Magnético local.",
      D: "Na Marinha Mercante, a compensação é realizada por qualquer Oficial de Náutica e fiscalizada pela DHN e pelo CHM.",
      E: "A Tabela e a Curva de Desvios são registradas no Diário de Navegação, não havendo certificado obrigatório a bordo.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Quando um novo navio é incorporado, o desvio em qualquer proa não deve ser superior a 3°; depois, a agulha deve ser compensada a cada dois anos, no máximo, e o desvio não deverá exceder 5° (item 3.2.4d).",
      B: "Errada. Os limites são 3° na primeira compensação e 5° nas seguintes, com periodicidade máxima de dois anos (item 3.2.4d).",
      C: "Errada. Normalmente não é possível anular por completo o campo do navio; restam os Desvios Residuais e a agulha aponta o \"norte da agulha\" (item 3.2.4b e d).",
      D: "Errada. A compensação é fiscalizada pela DPC e realizada por Perito em Compensação de Agulhas Magnéticas habilitado pela DHN (item 3.2.4d).",
      E: "Errada. Os dados são transcritos no Certificado de Compensação da Agulha (modelo DHN-0108), documento obrigatório a bordo (item 3.2.4e).",
    },
  },
  {
    id: "navegacao-67",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 3 – Agulhas Náuticas: Conversões de Rumos e Marcações",
    enunciado: "Um navio, fundeado em posição conhecida, irá determinar os desvios da Agulha Magnética pelo método da marcação de um ponto distante. Com relação a esse procedimento, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O objeto deve estar a pelo menos 1 milha, e as marcações são tomadas a cada 90° de proa.",
      B: "O objeto deve estar a pelo menos 6 milhas, para que a marcação varie menos de 0,5° no giro.",
      C: "O método dispensa o uso de círculo azimutal ou alidade, bastando ler o rumo da agulha.",
      D: "O método exige que o navio esteja navegando, cruzando um alinhamento em várias proas.",
      E: "O objeto pode estar fora da carta, desde que seja bem visível e definido para o observador.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. A distância mínima navio–objeto deve ser de 6 milhas, e as proas são equidistantes de 15°, 30° ou 45° (item 3.2.4f e i).",
      B: "Correta. O objeto deve estar suficientemente afastado: a distância mínima de 6 milhas permite ao navio um giro de cerca de 100 m de raio com a marcação variando menos de 0,5° (item 3.2.4i).",
      C: "Errada. O método só pode ser usado quando é possível observar marcações com a agulha, com círculo azimutal ou alidade (item 3.2.4i).",
      D: "Errada. Cruzar um alinhamento em várias proas é o método dos alinhamentos; aqui o navio gira em torno da boia ou sobre o ferro (item 3.2.4h e i).",
      E: "Errada. O objeto deve ser bem visível e definido E estar representado na carta (item 3.2.4i).",
    },
  },
  {
    id: "navegacao-68",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 3 – Agulhas Náuticas: Conversões de Rumos e Marcações",
    tipo: "afirmativas",
    enunciado: `Com relação aos cuidados na determinação dos desvios da Agulha Magnética (regulamento da agulha), de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), analise as afirmativas abaixo:

I) O navio deve permanecer 3 a 4 minutos em cada proa escolhida antes da determinação dos desvios.
II) Se o navio possuir Degaussing, devem ser preparadas duas Tabelas e Curvas de Desvios.
III) As guinadas devem ser feitas rapidamente, com grande ângulo de leme, para abreviar a faina.
IV) Os desvios são determinados com precisão de 0,5°, mas registrados na Tabela em grau inteiro.

Considerando as afirmativas acima, assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e II) são verdadeiras.",
      B: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      C: "Apenas as afirmativas I), II) e IV) são verdadeiras.",
      D: "Apenas as afirmativas I), III) e IV) são verdadeiras.",
      E: "As afirmativas I), II), III) e IV) são verdadeiras.",
    },
    correta: "C",
    comentario: `I) Verdadeira — item 3.2.4f(3): o navio deve permanecer 3 a 4 minutos em cada proa, para que o magnetismo induzido produza seus efeitos.
II) Verdadeira — item 3.2.4f(2): com Degaussing, fazem-se duas determinações e duas Tabelas e Curvas, com o circuito ligado e desligado.
III) Falsa — item 3.2.4f(4): as guinadas devem ser feitas VAGAROSAMENTE, com pouco ângulo de leme.
IV) Verdadeira — item 3.2.4f: os desvios são determinados com precisão de 0,5°, mas registrados na Tabela apenas com precisão de grau inteiro.`,
  },
  {
    id: "navegacao-69",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 3 – Agulhas Náuticas: Conversões de Rumos e Marcações",
    enunciado: "Em um local onde a Declinação Magnética é 20°W, um navio governa no Rumo da Agulha 085°, e o Desvio da Agulha para essa proa é 5°E. Com relação à conversão desse rumo, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O Rumo Magnético é 080° e o Rumo Verdadeiro é 060°.",
      B: "O Rumo Magnético é 090° e o Rumo Verdadeiro é 110°.",
      C: "O Rumo Magnético é 080° e o Rumo Verdadeiro é 100°.",
      D: "O Rumo Magnético é 090° e o Rumo Verdadeiro é 070°.",
      E: "O Rumo Verdadeiro é 105°, somando-se os dois erros.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. O desvio Leste soma-se ao Rumo da Agulha: Rmg = 085° + 5° = 090° (item 3.2.5, Figura 3.13).",
      B: "Errada. A declinação Oeste subtrai-se do Rumo Magnético: Rv = 090° − 20° = 070° (item 3.2.5).",
      C: "Errada. Rmg = 085° + 5°(E) = 090°, e não 080° (item 3.2.5).",
      D: "Correta. Rmg = Rag + Dag(E) = 085° + 5° = 090°; Rv = Rmg − Dec(W) = 090° − 20° = 070° (item 3.2.5, exemplo da Figura 3.13).",
      E: "Errada. Desvio Leste soma e declinação Oeste subtrai: Rv = 085° + 5° − 20° = 070° (item 3.2.5).",
    },
  },
  {
    id: "navegacao-70",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 3 – Agulhas Náuticas: Conversões de Rumos e Marcações",
    enunciado: "Uma embarcação no Rumo da Agulha 110° marca um farol na Marcação da Agulha 327°. A Curva de Desvios fornece, para essa proa, Dag = 2°E, e a Declinação Magnética atualizada é 23°W. Com relação à conversão dessa marcação, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O desvio deve ser obtido entrando-se na Curva de Desvios com a marcação observada, 327°.",
      B: "A Marcação Magnética é 325° e a Verdadeira, 348°.",
      C: "A Marcação Verdadeira é 352°, pois a declinação Oeste é somada à Marcação Magnética.",
      D: "Ao mudar de rumo, o desvio já obtido continua válido para as novas marcações observadas.",
      E: "A Marcação Magnética é 329°, a Verdadeira é 306°, e o Rumo Verdadeiro é 089°.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Para encontrar o desvio, entra-se na Curva de Desvios com o RUMO, e não com as marcações observadas (item 3.2.5b).",
      B: "Errada. O desvio Leste soma: Mmg = 327° + 2° = 329°; e Mv = 329° − 23° = 306° (item 3.2.5b, exemplo 1).",
      C: "Errada. A declinação Oeste é subtraída: Mv = 329° − 23° = 306° (item 3.2.5b).",
      D: "Errada. Quando o navio muda de rumo, um novo valor de desvio deve ser determinado (item 3.2.5b).",
      E: "Correta. Mmg = 327° + 2°(E) = 329°; Mv = 329° − 23°(W) = 306°; Rv = 110° − 23° + 2° = 089° (item 3.2.5b, exemplo 1).",
    },
  },
  {
    id: "navegacao-71",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 3 – Agulhas Náuticas: Conversões de Rumos e Marcações",
    enunciado: "Com relação às Agulhas Giroscópicas com balístico de mercúrio (tipo Sperry), de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Com o amortecimento, a ponta norte descreve espiral convergente em períodos de cerca de 86 minutos, devendo a agulha ser ligada cerca de 5 horas antes de suspender.",
      B: "Com o amortecimento, a ponta norte descreve elipse alongada em períodos de 24 horas siderais, devendo a agulha ser ligada cerca de 1 hora antes de o navio suspender.",
      C: "A ponta norte estabiliza-se exatamente no meridiano e no horizonte, razão pela qual essas agulhas dispensam qualquer corretor.",
      D: "A ponta norte fica a oeste do meridiano no Hemisfério Norte, sendo esse afastamento compensado pelo corretor de velocidade.",
      E: "O rumo do navio deve ser introduzido manualmente no corretor de latitude, que compensa o erro de rumo e velocidade.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. No giroscópio pendular amortecido a ponta norte descreve espiral logarítmica convergente com período de cerca de 86 minutos; como leva três períodos para se estabilizar, a agulha deve ser ligada 5 horas antes de suspender (item 3.3.3).",
      B: "Errada. A elipse alongada de 84 minutos é a do giroscópio pendular NÃO amortecido; com amortecimento é espiral de cerca de 86 minutos (item 3.3.3).",
      C: "Errada. Pelo sistema de amortecimento, a ponta norte não se estabiliza exatamente no meridiano nem no horizonte, havendo corretor de latitude e corretor de velocidade (item 3.3.3).",
      D: "Errada. No Hemisfério Norte ela fica elevada e a LESTE do meridiano; o afastamento é compensado pelo corretor de LATITUDE (item 3.3.3).",
      E: "Errada. O rumo é introduzido automaticamente pela própria agulha; o erro de rumo e velocidade é tratado pelo corretor de velocidade (item 3.3.3).",
    },
  },
  {
    id: "navegacao-72",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 3 – Agulhas Náuticas: Conversões de Rumos e Marcações",
    enunciado: "Um navio planeja uma viagem para águas de alta Latitude. Com relação ao comportamento da Agulha Giroscópica em altas Latitudes, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A força diretiva deriva da velocidade tangencial da Terra, máxima nos Polos, o que torna a giro mais precisa nas altas Latitudes.",
      B: "Acima de 70° o erro da giro deve ser verificado continuamente; entre 75° e 80° há grandes erros, e a 85° ela é praticamente inútil.",
      C: "A giro só apresenta erros acima de 85° de Latitude, sendo dispensável a verificação contínua do seu erro antes desse limite.",
      D: "A Agulha Magnética deve ser preferida nas altas Latitudes, por ser menos afetada por elas do que a Agulha Giroscópica.",
      E: "As agulhas de origem alemã, por não terem erro de amortecimento, mantêm-se precisas em qualquer Latitude, inclusive nos Polos.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. A velocidade tangencial da Terra é máxima no Equador e nula nos Polos; por isso a força diretiva diminui nas altas Latitudes (item 3.3.3).",
      B: "Correta. Em Latitudes além de 70° o erro da giro deve ser continuamente verificado; entre 75° e 80° a maioria apresenta grandes erros; a cerca de 85° torna-se virtualmente inútil (item 3.3.3).",
      C: "Errada. Os erros podem surgir a partir de 70°, e a verificação deve ser contínua nessas Latitudes (itens 3.3.3 e 3.3.4).",
      D: "Errada. A Agulha Magnética é MAIS afetada por altas Latitudes que a giroscópica, que pode ser usada em Latitudes mais altas (itens 3.2.2 e 3.3.4).",
      E: "Errada. As agulhas alemãs não têm erro de amortecimento, mas possuem erro de rumo e velocidade e também dependem da velocidade tangencial da Terra (item 3.3.3).",
    },
  },
  {
    id: "navegacao-73",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 4 – A Posição no Mar: Navegação Costeira",
    enunciado: "O Prático Sérgio pretende usar um alinhamento natural, não traçado na carta, como linha de posição na entrada de um porto. Com relação à LDP alinhamento, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Só podem ser usados como LDP os alinhamentos traçados na carta, pois os demais não têm precisão comprovada.",
      B: "É uma LDP de média precisão, pois depende da leitura da repetidora da giro corrigida do desvio da giro.",
      C: "É a LDP de maior precisão; os pontos devem estar na carta, e o posterior deve ter altitude maior que o anterior.",
      D: "É a LDP de maior precisão, desde que o ponto anterior do alinhamento tenha altitude maior que o posterior.",
      E: "Exige a medição do ângulo horizontal entre os dois pontos com o sextante, corrigido do erro instrumental.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Alinhamentos não traçados nas cartas, que atendam às condições essenciais, podem e devem ser usados como LDP, sem qualquer restrição (item 4.2a).",
      B: "Errada. O alinhamento não necessita de qualquer instrumento: é determinado por observação visual direta, a olho nu (item 4.2a).",
      C: "Correta. É a LDP de maior precisão; os pontos devem ser bem definidos, corretamente identificados e representados na carta, e a altitude do ponto posterior deve ser maior que a do anterior (item 4.2a).",
      D: "Errada. A altitude do ponto POSTERIOR deve ser maior que a do ponto anterior (item 4.2a).",
      E: "Errada. O ângulo horizontal medido com sextante origina o segmento capaz; o alinhamento é observado a olho nu (item 4.2a e e).",
    },
  },
  {
    id: "navegacao-74",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 4 – A Posição no Mar: Navegação Costeira",
    enunciado: "Um navio de calado 8 m sonda, com o ecobatímetro que indica o fundo abaixo da quilha, 14 m, num instante em que a altura da maré é de 2 m. O navegante pretende usar a isóbata como LDP. Com relação a esse emprego, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O navio está sobre a isóbata de 14 m, pois o ecobatímetro já fornece a profundidade reduzida ao NR.",
      B: "O navio está sobre a isóbata de 24 m, somando-se o calado e a altura da maré ao valor sondado.",
      C: "O navio está sobre a isóbata de 6 m, subtraindo-se o calado do valor indicado pelo ecobatímetro.",
      D: "O navio está sobre a isóbata de 20 m, somando-se o calado e subtraindo-se a altura da maré.",
      E: "A isóbata é uma LDP precisa em qualquer área, dispensando a consulta ao Diagrama de Levantamentos.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Se o ecobatímetro indica o fundo abaixo da quilha, deve-se somar o calado, e, para reduzir ao NR, subtrair a altura da maré (item 4.2d).",
      B: "Errada. A altura da maré é SUBTRAÍDA para reduzir a profundidade ao Nível de Redução da carta (item 4.2d).",
      C: "Errada. O calado é SOMADO ao valor indicado pelo ecobatímetro para obter a profundidade real (item 4.2d).",
      D: "Correta. Profundidade real = 14 + 8 = 22 m; reduzida ao NR, subtraindo a maré: 22 − 2 = 20 m. O navio estará sobre a isóbata de 20 m (item 4.2d).",
      E: "Errada. A isóbata é uma LDP aproximada, de valor real só onde o relevo é bem definido, devendo-se considerar o Diagrama de Levantamentos ou o ZOC (item 4.2d).",
    },
  },
  {
    id: "navegacao-75",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 4 – A Posição no Mar: Navegação Costeira",
    enunciado: "Com relação aos métodos de determinação da posição por LDP visuais e radar na navegação costeira, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A posição por marcação de um objeto e distância de outro é mais consistente que a de um mesmo objeto.",
      B: "Na posição por LDP simultâneas, cada LDP deve ser rotulada com a hora e o valor da marcação observada.",
      C: "A posição por duas LDP é sempre inequívoca, dispensando a terceira LDP quando há pontos próximos.",
      D: "A posição por marcação e profundidade é a mais precisa, devendo ser preferida às marcações visuais.",
      E: "Marcação visual e distância-radar a um mesmo objeto dão bom resultado, pois as LDP cortam-se a 90°.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. A posição por marcação de um objeto e distância de outro tem MENOR consistência, pois as LDP não são perpendiculares (item 4.3.1d).",
      B: "Errada. Nas posições por LDP simultâneas, as LDP não são rotuladas individualmente; rotula-se só a posição, com hora e odômetro (itens 4.3.1a e 4.3.2).",
      C: "Errada. Duas LDP podem conduzir a ambiguidade; sempre que possível, obtém-se uma terceira LDP (item 4.3.2).",
      D: "Errada. A posição por marcação e profundidade, embora pouco precisa, pode fornecer um ponto razoável na falta de alternativas (item 4.3.3a).",
      E: "Correta. Na marcação e distância de um mesmo objeto as LDP cortam-se a 90°, condição favorável; é especialmente indicada combinando marcação visual e distância-radar (item 4.3.1c).",
    },
  },
  {
    id: "navegacao-76",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 4 – A Posição no Mar: Navegação Costeira",
    enunciado: "O Prático Leandro vai medir com o sextante o ângulo horizontal entre dois pontos para obter uma LDP segmento capaz. Com relação aos cuidados nessa observação, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O ângulo não deve ser inferior a 30°, e os pontos devem ser baixos e sem diferença apreciável de altitude.",
      B: "O ângulo não deve ser superior a 30°, e os pontos devem ser elevados, para melhor definição no sextante.",
      C: "Não se deve observar ângulos a distância inferior a 2,5 vezes a distância entre os pontos visados.",
      D: "O erro instrumental do sextante é desprezado, pois a plotagem do segmento capaz é feita na carta.",
      E: "Medido o ângulo de 30°, marca-se a partir de um dos pontos um ângulo de 30° até a mediatriz.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Os pontos devem estar próximos ao horizonte, sem diferença de altitude apreciável (o sextante mede o ângulo inclinado), e o ângulo não deve ser inferior a 30° (item 4.4.1).",
      B: "Errada. O ângulo não deve ser INFERIOR a 30°, e pontos de grande altitude introduzem erro significativo na LDP (item 4.4.1).",
      C: "Errada. A regra é não observar ângulos a distância SUPERIOR a cerca de 2,5 vezes a distância entre os pontos, para que o ângulo não seja inferior a 30° (item 4.4.1b).",
      D: "Errada. O erro instrumental do sextante deve ser aplicado às leituras obtidas (item 4.4.1c).",
      E: "Errada. Para α = 30°, marca-se a partir de M (ou F) o ângulo 90° − α = 60° até a mediatriz (item 4.4.1).",
    },
  },
  {
    id: "navegacao-77",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 4 – A Posição no Mar: Navegação Costeira",
    enunciado: "Ao escolher três pontos para obter a posição por dois segmentos capazes, o navegante deve evitar a circunferência de indeterminação. Com relação às condições favoráveis para isso, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Os três pontos devem formar um triângulo equilátero, com o navio fora dele e afastado do ponto central.",
      B: "O ponto central deve estar mais próximo do navio que os demais, ou os pontos em linha reta ou quase.",
      C: "O ponto central deve estar mais afastado do navio, de modo que a convexidade da circunferência fique voltada para terra.",
      D: "Os três pontos e o navio devem estar sobre uma mesma circunferência, garantindo a definição da posição.",
      E: "O navio deve estar sempre fora do triângulo formado pelos três pontos, longe da circunferência.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. As condições favoráveis são: pontos em linha reta ou quase; ponto central mais próximo do navio; ou navio no interior do triângulo formado pelos pontos (item 4.4.3).",
      B: "Correta. São condições favoráveis: os três pontos em linha reta ou próximo disso (circunferência de raio infinito) e o ponto central mais próximo ao navio que os demais, além do navio no interior do triângulo (item 4.4.3).",
      C: "Errada. O ponto central deve estar MAIS PRÓXIMO do navio; assim a convexidade da circunferência de indeterminação fica voltada para a área em que se navega (item 4.4.3b).",
      D: "Errada. Se os três pontos estiverem numa circunferência que passe pelo navio, a posição será INDETERMINADA (item 4.4.3).",
      E: "Errada. O navio no INTERIOR do triângulo formado pelos três pontos é condição favorável (item 4.4.3c).",
    },
  },
  {
    id: "navegacao-78",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 4 – A Posição no Mar: Navegação Costeira",
    tipo: "afirmativas",
    enunciado: `Com relação à navegação por segmentos capazes, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), analise as afirmativas abaixo:

I) Fornece uma das posições mais precisas por processos visuais e dispensa o uso de agulhas.
II) Com o navio em movimento, o método exige dois observadores para a simultaneidade dos ângulos.
III) Pode ser usado com o navio fundeado como base para determinação dos desvios da agulha e calibragem do radar.
IV) Sem um ponto central comum, visam-se quatro pontos, e o navio está na interseção mais próxima da posição estimada.

Considerando as afirmativas acima, assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e III) são verdadeiras.",
      B: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      C: "Apenas as afirmativas II) e IV) são verdadeiras.",
      D: "Apenas as afirmativas I), III) e IV) são verdadeiras.",
      E: "As afirmativas I), II), III) e IV) são verdadeiras.",
    },
    correta: "E",
    comentario: `I) Verdadeira — item 4.4.4: a combinação de dois segmentos capazes fornece uma das posições mais precisas por processos visuais, prescindindo de agulhas (desvios, declinação etc.).
II) Verdadeira — item 4.4.4: com o navio em movimento, o método exige dois observadores, para a perfeita simultaneidade.
III) Verdadeira — item 4.4.4: com o navio fundeado, a posição rigorosa serve de base para determinar desvios da agulha, calibrar o radar e outras verificações.
IV) Verdadeira — item 4.4.4 (Figura 4.32): sem ponto central comum, visam-se 4 pontos, medindo-se 2 ângulos não adjacentes; o navio estará na interseção mais próxima de sua posição estimada.`,
  },
  {
    id: "navegacao-79",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 4 – A Posição no Mar: Navegação Costeira",
    enunciado: "O Prático Paulo obteve a posição por três retas de marcação, que formaram um triângulo de incerteza próximo de um perigo. Com relação ao procedimento a adotar, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Adotar o centro do triângulo como posição do navio e prosseguir, por ser essa a posição mais provável.",
      B: "Abandonar a posição e navegar por estima até que seja possível obter um triângulo de incerteza menor.",
      C: "Adotar o vértice mais afastado do perigo, para não induzir guinadas desnecessárias durante a manobra.",
      D: "Adotar o vértice mais próximo do perigo como posição do navio e obter outra posição imediatamente.",
      E: "Adotar o centro do triângulo e atribuir o erro à não simultaneidade, que é a única causa possível.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. O centro do triângulo é adotado quando o triângulo for pequeno; próximo de perigo adota-se o vértice mais próximo dele (item 4.5.4).",
      B: "Errada. Abandona-se a posição quando o triângulo for GRANDE, determinando-se outra imediatamente (item 4.5.4c).",
      C: "Errada. Próximo de perigo, adota-se a interseção (vértice) MAIS PRÓXIMA do perigo (item 4.5.4b).",
      D: "Correta. Se o triângulo for próximo de um perigo, adota-se para a posição do navio o vértice mais próximo do perigo e obtém-se outra posição imediatamente, para confirmação (item 4.5.4b).",
      E: "Errada. São causas do triângulo, entre outras: não simultaneidade, erros de observação, desvio da giro não detectado, erro de identificação, de plotagem ou da carta (item 4.5.4).",
    },
  },
  {
    id: "navegacao-80",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 4 – A Posição no Mar: Navegação Costeira",
    enunciado: "Na navegação costeira, o Prático Rodrigo precisa marcar quatro pontos para obter a posição, sem comandar o instante do \"top\". Com relação à sequência das observações, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Marcar primeiro os pontos pela proa ou popa e, por último, os do través, adotando a hora da primeira marcação.",
      B: "Marcar primeiro os pontos próximos ao través e depois os da proa ou popa, adotando a hora da última marcação.",
      C: "Marcar primeiro os pontos próximos ao través e depois os da proa ou popa, adotando a hora da primeira marcação.",
      D: "A sequência é indiferente, adotando-se sempre como hora da posição a média dos instantes das observações.",
      E: "Nas distâncias-radar, medir primeiro as da proa e por último as do través, adotando a hora da última medida feita.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Marcando-se primeiro proa/popa e por último o través, adota-se a hora da ÚLTIMA visada, a do través, que varia mais rapidamente (item 4.5.5).",
      B: "Errada. Marcando-se o través primeiro, adota-se a hora da PRIMEIRA observação, pois a hora deve corresponder à LDP que varia mais rapidamente (item 4.5.5).",
      C: "Correta. Quando o instante não é comandado por quem marca, no \"top\" marcam-se primeiro os pontos próximos ao través (variam mais rapidamente) e depois os de proa/popa, adotando a hora e o odômetro da primeira marcação (item 4.5.5).",
      D: "Errada. A hora adotada deve corresponder à LDP que varia mais rapidamente, e não à média dos instantes (item 4.5.5).",
      E: "Errada. As distâncias a pontos na proa variam mais rapidamente; medindo-as primeiro, adota-se a hora da PRIMEIRA distância (item 4.5.5b).",
    },
  },
  {
    id: "navegacao-81",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 4 – A Posição no Mar: Navegação Costeira",
    enunciado: "Com relação aos cuidados na seleção dos pontos de apoio à navegação costeira, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Com n LDP, o ângulo de cruzamento ideal é 180°/n; com duas LDP, evitam-se cruzamentos menores que 30° ou maiores que 150°.",
      B: "Com n LDP, o ângulo de cruzamento ideal é 360°/n; com duas LDP, evitam-se cruzamentos menores que 60° ou maiores que 120°.",
      C: "Devem ser preferidos pontos distantes, pois um mesmo erro angular provoca erro linear menor quanto mais afastado o objeto.",
      D: "Com duas retas de marcação, devem-se marcar dois pontos pelo través, para melhor definir o caimento e o avanço do navio.",
      E: "Um novo ponto pode ser usado de imediato se for notável, dispensando o cruzamento com pontos já marcados anteriormente.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. O ângulo de cruzamento ideal das retas é 180°/n (n = número de LDP); com duas LDP, devem ser evitados ângulos menores que 30° ou maiores que 150° (item 4.5.3c).",
      B: "Errada. O ideal é 180°/n, e os limites para duas LDP são 30° e 150° (item 4.5.3c).",
      C: "Errada. Devem-se evitar pontos muito distantes, pois um mesmo erro angular provoca erro de posição maior quanto mais distante o objeto (item 4.5.3b).",
      D: "Errada. Deve-se visar um ponto pela proa (ou popa) e outro pelo través, para definir o caimento e o avanço (ou atraso) (item 4.5.3d).",
      E: "Errada. Sempre que um novo ponto começar a ser utilizado, deve ser cruzado com outros dois já marcados, para evitar erros de identificação (item 4.5.3e).",
    },
  },
);
