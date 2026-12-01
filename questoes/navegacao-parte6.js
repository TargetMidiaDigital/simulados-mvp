// Navegação: a Ciência e a Arte, Vol. I (Altineu Pires Miguens, DHN) — capítulos 1 a 8 e 10 a 14.
// Questões inéditas, no estilo das provas da DPC; as explicações citam o item do livro. Complementa navegacao-parte1..4.js.
// Cap. 5 – Navegação Estimada (navegacao-82 a navegacao-87)
// Cap. 6 – Determinação da Posição por Marcações Sucessivas (navegacao-88 a navegacao-93)
// Cap. 7 – Emprego de Linhas de Posição de Segurança (navegacao-94 a navegacao-99)
// Cap. 8 – Uso dos Dados Táticos do Navio na Navegação em Águas Restritas (navegacao-100 a navegacao-108)
// O campo `capitulo` corresponde à coluna questoes.capitulo no Supabase (filtro de capítulos em "Novo simulado").
QUESTOES.push(
  {
    id: "navegacao-82",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 5 – Navegação Estimada",
    enunciado: "Durante a aproximação de um porto, o Prático Alexandre usou regras práticas para estimar a distância navegada por um navio a 12 nós. Com relação a essas regras, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Pela regra dos três minutos, o navio percorre 120 jardas em três minutos; pela dos seis, 12 milhas.",
      B: "Pela regra dos três minutos, o navio percorre 1.200 jardas; pela regra dos seis minutos, 1,2 milha.",
      C: "Pela regra dos seis minutos, o navio percorre 0,6 milha, metade da velocidade dividida por 10.",
      D: "Pela regra dos três minutos, o navio percorre 1.200 metros, e pela dos seis minutos, 2.400 metros.",
      E: "Pela regra dos três minutos, o navio percorre 0,3 milha, isto é, a velocidade multiplicada por 0,025.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Em três minutos, a distância em jardas é a velocidade × 100 (1.200 jd); em seis minutos, a distância em milhas é a velocidade ÷ 10 (1,2 M) (item 5.2).",
      B: "Correta. Regra dos três minutos: distância em jardas = velocidade em nós × 100 (12 × 100 = 1.200 jd); regra dos seis minutos: distância em milhas = velocidade ÷ 10 (1,2 M) (item 5.2).",
      C: "Errada. Em seis minutos, a distância em milhas é a velocidade dividida por 10: 12 ÷ 10 = 1,2 M (item 5.2b).",
      D: "Errada. A regra dos três minutos fornece a distância em JARDAS (1.200 jd), e a dos seis minutos, em MILHAS (1,2 M) (item 5.2).",
      E: "Errada. Em três minutos, a 12 nós, o navio percorre 1.200 jardas, cerca de 0,6 milha (item 5.2a).",
    },
  },
  {
    id: "navegacao-83",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 5 – Navegação Estimada",
    tipo: "afirmativas",
    enunciado: `Com relação às seis regras da navegação estimada e às notas que as acompanham, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), analise as afirmativas abaixo:

I) Uma posição estimada deve ser plotada para o instante em que se obtém uma única linha de posição.
II) Uma LDP cruzando a linha de rumo constitui uma posição determinada, pois a linha de rumo é uma LDP.
III) Ajusta-se a plotagem estimada com uma única linha de posição, para reduzir o erro acumulado.
IV) Em águas restritas, adotam-se intervalos de plotagem menores que os de 1 hora ou 1/2 hora.

Considerando as afirmativas acima, assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e II) são verdadeiras.",
      B: "Apenas as afirmativas II) e III) são verdadeiras.",
      C: "Apenas as afirmativas I) e IV) são verdadeiras.",
      D: "Apenas as afirmativas I), III) e IV) são verdadeiras.",
      E: "As afirmativas I), II), III) e IV) são verdadeiras.",
    },
    correta: "C",
    comentario: `I) Verdadeira — item 5.3, regra 5: plota-se uma posição estimada para o instante em que se obtém uma única linha de posição.
II) Falsa — item 5.3, nota b: uma LDP cruzando uma linha de rumo NÃO constitui posição determinada, pois a linha de rumo não é LDP.
III) Falsa — item 5.3, nota a: NÃO se ajusta uma plotagem estimada com uma única linha de posição.
IV) Verdadeira — item 5.3: os intervalos de 1 hora ou 1/2 hora são normais nas navegações oceânica e costeira; em águas restritas adotam-se intervalos menores.`,
  },
  {
    id: "navegacao-84",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 5 – Navegação Estimada",
    enunciado: "Comparando a posição observada com a estimada para o mesmo instante, o Prático Fernando verificou que o navio percorreu no fundo distância maior que na superfície. Com relação aos termos da navegação estimada, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Houve atraso, pois a velocidade no fundo foi maior que a velocidade na superfície.",
      B: "O abatimento é o ângulo entre o rumo da corrente e o rumo no fundo, contado para BE ou BB.",
      C: "O caimento é a diferença entre as distâncias percorridas no fundo e na superfície.",
      D: "Houve avanço; o abatimento é o ângulo entre o rumo na superfície e o rumo no fundo.",
      E: "O rumo da corrente é a direção de onde vem a corrente, contada a partir do Norte Verdadeiro.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Há AVANÇO quando vel fd > vel N; há atraso quando vel fd < vel N (item 5.5).",
      B: "Errada. Abatimento é o ângulo entre o rumo na superfície e o rumo no fundo, contado para BE ou BB a partir do rumo na superfície (item 5.5).",
      C: "Errada. A diferença entre as distâncias no fundo e na superfície é o avanço (ou atraso); o caimento é a corda do arco do rebatimento (item 5.5).",
      D: "Correta. Distância no fundo maior que na superfície (vel fd > vel N) caracteriza AVANÇO; abatimento é o ângulo entre o rumo na superfície (RN) e o rumo no fundo (Rfd) (item 5.5).",
      E: "Errada. O rumo da corrente é a direção PARA ONDE flui a corrente, contada a partir do Norte Verdadeiro (item 5.5).",
    },
  },
  {
    id: "navegacao-85",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 5 – Navegação Estimada",
    enunciado: "Com relação às posições estimada, estimada corrigida e carteada, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A posição carteada é sempre presente e é representada por um losango com a abreviatura EC.",
      B: "A estimada corrigida usa o rumo e a distância na superfície, sem considerar a corrente determinada.",
      C: "A posição carteada nunca considera a corrente, mesmo que esta tenha sido determinada com critério.",
      D: "A posição estimada é representada por um pequeno traço cortando o rumo, com a indicação da hora.",
      E: "A posição estimada corrigida é representada por um losango, com a hora seguida da abreviatura EC.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. A posição carteada é FUTURA e é representada por um pequeno traço cortando o rumo; o losango com EC é a estimada corrigida (item 5.5 e 5.7e).",
      B: "Errada. A estimada corrigida aplica vetores definidos pelo rumo no fundo e pela distância em relação ao fundo, supondo mantido o vetor corrente (item 5.5).",
      C: "Errada. Se a corrente foi determinada com critério, o navegante não deverá omiti-la na carteação dos próximos pontos (item 5.5).",
      D: "Errada. O pequeno traço cortando o rumo, com a hora, representa a posição CARTEADA (item 5.5).",
      E: "Correta. A posição estimada corrigida é representada por um losango centrado no ponto plotado, tendo ao lado a hora seguida da abreviatura EC (item 5.7e).",
    },
  },
  {
    id: "navegacao-86",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 5 – Navegação Estimada",
    enunciado: "Às 1000, um navio com avaria de máquinas, limitado a 6 nós, deseja alcançar o ponto B, a 9 milhas, numa área com corrente de rumo 100° e 1,5 nó. O triângulo de corrente forneceu RN = 065° e velocidade no fundo de 7,3 nós. Com relação a esse problema, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O ETA em B será às 1114, sendo dados ao timoneiro o RN 065° e mantida a velocidade de 6 nós.",
      B: "O ETA em B será às 1130, calculado com a velocidade na superfície de 6 nós e a distância de 9 milhas.",
      C: "O ETA em B será às 1114, devendo o timoneiro governar no rumo no fundo, que liga A a B.",
      D: "O rumo a ordenar ao timoneiro é o rumo da corrente, e o ETA é calculado pela velocidade da corrente.",
      E: "Conhecidos três elementos, o problema é indeterminado, pois são necessários quatro elementos.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. O RN é a ordem ao timoneiro; com a vel fd de 7,3 nós, os 9 milhas de A a B levam 74 minutos, e o ETA em B é 1114 (item 5.7d, exemplo da Figura 5.17).",
      B: "Errada. O ETA deve ser calculado com a velocidade no FUNDO (7,3 nós), e não com a velocidade na superfície (item 5.7d).",
      C: "Errada. O ETA de 1114 está correto, mas o timoneiro governa no rumo na superfície RN = 065°, e não no rumo no fundo de 072° (item 5.7d).",
      D: "Errada. O RN é a ordem ao timoneiro, e a vel fd permite cumprir o ETA (item 5.7d).",
      E: "Errada. São conhecidos quatro elementos: os dois da corrente, a velocidade na superfície e o rumo no fundo (item 5.7d).",
    },
  },
  {
    id: "navegacao-87",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 5 – Navegação Estimada",
    enunciado: "Com relação à precisão e à consistência da posição estimada, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A consistência é admitida em 1% da distância percorrida desde a última posição observada, qualquer que seja o rumo.",
      B: "Admite-se, empiricamente, consistência de 10% da distância percorrida desde a última posição observada.",
      C: "A consistência do ponto estimado independe dos erros no rumo e na distância navegada.",
      D: "A posição estimada corrigida é exata, pois considera o efeito da corrente sobre o navio.",
      E: "A navegação estimada depende de condições atmosféricas favoráveis e de fontes externas.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Admite-se consistência de 0,1 (10%) da distância percorrida (item 5.8).",
      B: "Correta. Admite-se, empiricamente, que, mesmo com todos os cuidados, a posição estimada tem uma consistência de 0,1 (10%) da distância percorrida desde a última posição observada (item 5.8).",
      C: "Errada. O raio da zona de probabilidade (consistência) é função dos erros prováveis no rumo e na distância, além da corrente (item 5.8).",
      D: "Errada. Embora de maior precisão, a posição estimada corrigida ainda é aproximada (item 5.1).",
      E: "Errada. A estima não depende de meios exteriores ao navio, independendo de condições atmosféricas e de fontes externas (item 5.1).",
    },
  },
  {
    id: "navegacao-88",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 6 – Determinação da Posição por Marcações Sucessivas",
    enunciado: "Navegando ao longo de uma costa com um único ponto notável visível de cada vez, o Prático Wagner decidiu transportar uma reta de marcação. Com relação ao transporte de LDP, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O transporte exige apenas a velocidade do navio, sendo indiferente o rumo navegado no intervalo.",
      B: "A LDP transportada é identificada apenas pelo instante t', apagando-se a identificação original.",
      C: "É um processo estimado; na navegação costeira, evita-se transportar LDP com mais de 30 minutos.",
      D: "É um processo exato, pois o odômetro fornece a distância realmente percorrida em relação ao fundo.",
      E: "Só as retas de alinhamento podem ser transportadas; as de marcação devem ser simultâneas.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Para o transporte é necessário conhecer o rumo verdadeiro e a distância navegada no intervalo (item 6.2).",
      B: "Errada. Repete-se a identificação da LDP original, anotando-se o instante t' em seguida ao instante t (item 6.2).",
      C: "Correta. Como rumo e velocidade podem ser alterados por corrente, vento, mar e erros do timoneiro, o transporte é estimado, devendo-se evitar diferenças de tempo superiores a 30 minutos na navegação costeira (item 6.2).",
      D: "Errada. O transporte é um processo ESTIMADO; o odômetro mede a distância na superfície, não considerando a corrente (itens 6.2 e 6.3.2a).",
      E: "Errada. Qualquer LDP pode ser transportada; o livro trata das retas de marcação e de alinhamento (item 6.2).",
    },
  },
  {
    id: "navegacao-89",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 6 – Determinação da Posição por Marcações Sucessivas",
    enunciado: "Com relação à posição por duas marcações sucessivas de um mesmo objeto, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "É mais precisa que a posição por LDP simultâneas, pois usa duas observações do mesmo objeto.",
      B: "Havendo mudança de rumo no intervalo, o método não pode ser aplicado, devendo-se aguardar nova LDP.",
      C: "A corrente conhecida não deve ser aplicada, pois o método já considera o seu efeito sobre o navio.",
      D: "É melhor que a estima pura e menos precisa que LDP simultâneas; evitam-se intervalos acima de 30 min.",
      E: "Apresenta melhores resultados em áreas de corrente forte e longe de qualquer posição observada.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. É um processo aproximado, menos preciso que uma boa posição por LDP simultâneas (item 6.3.2a).",
      B: "Errada. Havendo mudança de rumo ou velocidade, unem-se as posições estimadas nos instantes de cada LDP e transporta-se a primeira paralelamente a essa linha (item 6.3.2c).",
      C: "Errada. Conhecendo-se os elementos da corrente, deve-se aplicá-los ao movimento do navio entre as duas LDP, para aumentar a precisão (item 6.3.2d).",
      D: "Correta. O método é melhor que a navegação estimada pura, porém menos preciso que LDP simultâneas; como normalmente não considera a corrente, evitam-se intervalos superiores a 30 minutos (item 6.3.2a).",
      E: "Errada. Dá melhores resultados com uma posição observada próxima da primeira marcação e em área de corrente pouco significativa (item 6.3.2b).",
    },
  },
  {
    id: "navegacao-90",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 6 – Determinação da Posição por Marcações Sucessivas",
    enunciado: "Um navio no rumo 090°, a 15 nós, marca uma antena às 1600 na Marcação Polar 030° BB (odômetro 0410,0) e às 1622 na Marcação Polar 060° BB (odômetro 0415,5). Com relação à posição de 1622, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A distância à antena às 1622 é a distância pelo través, obtida por d × sen 60°, cerca de 4,8 milhas.",
      B: "A distância à antena às 1622 não pode ser obtida, pois as marcações polares não são 45° e 90°.",
      C: "A distância à antena às 1622 é o dobro da navegada: 11 milhas.",
      D: "A distância à antena às 1622 é a metade da distância navegada entre as marcações: 2,75 milhas.",
      E: "A distância à antena às 1622 é igual à distância navegada entre as marcações: 5,5 milhas.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Nas marcações duplas, a distância ao objeto na segunda marcação é igual à distância navegada (5,5 M); a fórmula com seno dá a distância pelo través (item 6.3.4a).",
      B: "Errada. As marcações duplas mais usadas são 22,5°/45°, 30°/60° e 45°/90°; basta que a segunda seja o dobro da primeira (item 6.3.4a).",
      C: "Errada. Pelo triângulo isósceles ABC, a distância é IGUAL à navegada, e não o dobro (item 6.3.4a).",
      D: "Errada. A distância é igual à navegada entre as marcações, 5,5 milhas (item 6.3.4a).",
      E: "Correta. Sendo a segunda marcação polar o dobro da primeira, o triângulo é isósceles e a distância ao objeto na segunda marcação é igual à distância navegada: 0415,5 − 0410,0 = 5,5 M (item 6.3.4a, Figura 6.9).",
    },
  },
  {
    id: "navegacao-91",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 6 – Determinação da Posição por Marcações Sucessivas",
    enunciado: "Com relação às marcações polares de 45° e 90° de um mesmo objeto, frequentemente usadas pelos navegantes, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A distância navegada entre as duas marcações é igual à distância pelo través, obtida com o objeto pelo través.",
      B: "A distância navegada entre as duas marcações é o dobro da distância pelo través do objeto observado nessas marcações.",
      C: "A distância pelo través é a metade da distância navegada, por ser o triângulo retângulo e isósceles.",
      D: "Essas marcações só podem ser usadas para objetos por boreste, nunca para objetos por bombordo.",
      E: "Essas marcações pertencem à Série de Traub e só podem ser usadas em intervalos de 9 minutos.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. As marcações 45°/90° (BE ou BB) constituem caso especial em que a distância navegada entre elas é igual à distância pelo través, obtendo-se a posição com o objeto claramente pelo través (item 6.3.4a).",
      B: "Errada. A distância navegada entre 45° e 90° é IGUAL à distância pelo través (item 6.3.4a).",
      C: "Errada. O triângulo é isósceles e a distância pelo través é igual à navegada (item 6.3.4a).",
      D: "Errada. São usadas tanto 45° BE / 90° BE quanto 45° BB / 90° BB (item 6.3.4a).",
      E: "Errada. Embora 45° e 90° constem da Série de Traub, o caso 45°/90° de marcações duplas independe de intervalos específicos (item 6.3.4).",
    },
  },
  {
    id: "navegacao-92",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 6 – Determinação da Posição por Marcações Sucessivas",
    enunciado: "Um navio no rumo 206°, a 15,5 nós, marca uma chaminé às 1008, 1017, 1026 e 1035 nas Marcações Polares 22°, 27°, 34° e 45° BE, respectivamente (Série de Traub). Com relação a essa série, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A distância pelo través é de 2,3 milhas, e a chaminé estará pelo través às 1044.",
      B: "A distância pelo través é de cerca de 4,7 milhas, e a chaminé estará pelo través às 1053.",
      C: "A distância pelo través é de 9,3 milhas, e a chaminé estará pelo través às 1053.",
      D: "A distância pelo través é de cerca de 4,7 milhas, e a chaminé estará pelo través às 1044.",
      E: "A série permite apenas determinar a corrente, não a distância pelo través do ponto marcado.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. 2,3 M é a distância entre marcações consecutivas (d); a distância pelo través é 2d (item 6.3.4b).",
      B: "Correta. Em 9 minutos a 15,5 nós, d = 2,325 M; distância pelo través = 2d ≈ 4,7 M. Após 45° faltam as marcações 63° e 90°, isto é, dois intervalos (18 min): través às 1053 (item 6.3.4b, Figura 6.12).",
      C: "Errada. A distância pelo través é 2d = 4,65 M, e não 4d (item 6.3.4b).",
      D: "Errada. Após a marcação de 45° ainda faltam 63° e 90°: dois intervalos de 9 minutos, través às 1053 (item 6.3.4b).",
      E: "Errada. Sem corrente, a série determina distâncias e posições; só havendo corrente ela passa a dar apenas indicações sobre a corrente (item 6.3.4b).",
    },
  },
  {
    id: "navegacao-93",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 6 – Determinação da Posição por Marcações Sucessivas",
    enunciado: "Ao aplicar a Série de Traub, o Prático Otávio verificou que os intervalos de tempo entre marcações consecutivas iam diminuindo. Com relação ao uso dessa série com corrente, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A série pode ser usada normalmente para determinar a posição, pois a corrente não afeta os intervalos.",
      B: "Intervalos decrescentes indicam corrente afastando o navio do ponto marcado, na direção oposta.",
      C: "Intervalos decrescentes indicam corrente empurrando o navio na direção do ponto marcado.",
      D: "Intervalos decrescentes indicam apenas erro do observador, devendo-se reiniciar a série de marcações.",
      E: "A série é recomendada para veleiros e pequenas embarcações, pela precisão de suas bússolas.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Havendo corrente, a Série de Traub não pode ser utilizada para determinação de distâncias e posições (item 6.3.4b).",
      B: "Errada. Intervalos que AUMENTAM indicam corrente afastando o navio na direção oposta ao ponto marcado (item 6.3.4b).",
      C: "Correta. Se os intervalos entre marcações consecutivas são decrescentes, há uma corrente empurrando o navio na direção do ponto marcado (item 6.3.4b).",
      D: "Errada. A variação dos intervalos é usada como indicação da corrente existente na área (item 6.3.4b).",
      E: "Errada. A série é pouco usada em veleiros e pequenas embarcações, devido à menor precisão de suas agulhas (item 6.3.4b).",
    },
  },
  {
    id: "navegacao-94",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 7 – Emprego de Linhas de Posição de Segurança",
    enunciado: "Um navio com calado de 10 m vai passar por uma área de pedras. O Comandante estabeleceu margem de segurança de 1 m. Ao \"iluminar\" a carta pelo critério das profundidades, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), a linha de perigo deve ser traçada na profundidade de:",
    alternativas: {
      A: "11 m, igual ao calado somado à margem estabelecida pelo Comandante.",
      B: "10 m, igual ao calado, pois a margem é aplicada apenas no ECDIS.",
      C: "12 m, somando ao calado o dobro da margem de segurança estabelecida pelo Comandante.",
      D: "11,5 m, pois se usa 15% do calado quando maior que a margem estabelecida.",
      E: "15 m, aplicando-se a margem fixa de 5 m prevista para águas restritas.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Usa-se 15% do calado quando esta percentagem for maior que a margem estabelecida; 15% de 10 m = 1,5 m > 1 m (item 7.1).",
      B: "Errada. A linha de perigo é traçada na profundidade do calado mais a margem de segurança (ou 15% do calado, se maior) (item 7.1).",
      C: "Errada. Não se duplica a margem; compara-se a margem com 15% do calado (item 7.1).",
      D: "Correta. A linha de perigo é traçada na profundidade igual ao calado mais a margem estabelecida, ou 15% do calado quando esta percentagem for maior: 10 + 1,5 = 11,5 m (item 7.1).",
      E: "Errada. Não há margem fixa de 5 m; a lazeira mínima é o calado mais a margem estabelecida ou 15% do calado (item 7.1).",
    },
  },
  {
    id: "navegacao-95",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 7 – Emprego de Linhas de Posição de Segurança",
    enunciado: "Um navio no rumo 000° deve passar safo de uma área de pedras que se projeta da costa por boreste. Foi traçada a marcação de segurança de um farol, M = 010°. Com relação a essa LDP de segurança, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Marcações do farol menores que 010° indicam águas seguras.",
      B: "A marcação de segurança é tomada da terra para o largo, isto é, recíproca da marcação do navio.",
      C: "A marcação de segurança é traçada perpendicularmente ao limite da área perigosa, partindo do farol.",
      D: "A marcação de segurança só é válida se o farol estiver pelo través do navio no instante da leitura.",
      E: "Marcações do farol maiores que 010° indicam águas seguras; menores, perigo próximo.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. É o inverso: marcações maiores que 010° indicam águas seguras, e menores, que o navio pode estar na área perigosa (item 7.2.2a).",
      B: "Errada. A marcação de segurança é sempre determinada do navio para o ponto de referência, do largo para terra (nunca a recíproca) (item 7.2.2a).",
      C: "Errada. Do ponto de referência traça-se uma TANGENTE ao limite da área perigosa (item 7.2.2a).",
      D: "Errada. A marcação é verificada continuamente nas proximidades do perigo, independentemente do través (item 7.2.2a).",
      E: "Correta. No exemplo da Figura 7.4, qualquer marcação do farol maior que 010° indica águas seguras; menor que 010° indica que o navio pode estar na área perigosa ou dirigindo-se a ela (item 7.2.2a).",
    },
  },
  {
    id: "navegacao-96",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 7 – Emprego de Linhas de Posição de Segurança",
    enunciado: "Na aproximação a um píer no rumo 097°, foram traçadas duas marcações de segurança de um tanque: M1 = 095° (limite Norte) e M2 = 078° (limite Sul). Com relação ao controle da aproximação, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Se a marcação se aproximar de 095°, corrige-se o rumo para BE; se de 078°, para BB.",
      B: "Se a marcação se aproximar de 095°, corrige-se o rumo para BB; se de 078°, para BE.",
      C: "O navio estará seguro com marcações do tanque fora do intervalo entre 078° e 095°.",
      D: "As marcações de segurança devem ter como referência pontos diferentes em cada bordo.",
      E: "A marcação do tanque deve ser mantida igual ao rumo de aproximação durante toda a faina.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Marcando o tanque entre 095° e 078°, o navio está em águas seguras; aproximando-se de 095°, corrige o rumo para BE; aproximando-se de 078°, para BB (item 7.2.2b, Figura 7.5).",
      B: "Errada. As correções são invertidas: perto de 095° corrige-se para BE, e perto de 078°, para BB (item 7.2.2b).",
      C: "Errada. O navio está seguro com marcações ENTRE 078° e 095° (item 7.2.2b).",
      D: "Errada. No exemplo, as duas marcações têm como referência o mesmo ponto, o tanque mais ao Sul (item 7.2.2b).",
      E: "Errada. Basta manter a marcação dentro do intervalo de segurança entre 078° e 095° (item 7.2.2b).",
    },
  },
  {
    id: "navegacao-97",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 7 – Emprego de Linhas de Posição de Segurança",
    enunciado: "O Prático Roberto conduzia um navio por um canal balizado por uma luz de setor e, inadvertidamente, entrou no setor encarnado. Com relação ao uso das luzes de setor, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Aproximando-se da luz, o navegante deve manter o setor encarnado a BB e o setor verde a BE.",
      B: "Deve voltar imediatamente ao setor branco, pois não é possível saber quanto avançou no setor colorido.",
      C: "A luz de setor tem precisão superior à de um alinhamento convencional bem projetado.",
      D: "A luz de setor exige duas estruturas, como o alinhamento, mas indica os limites navegáveis.",
      E: "O navegante pode permanecer no setor colorido, desde que mantenha a distância à luz.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Aproximando-se da luz de setor, deve-se manter o setor VERDE a bombordo e o ENCARNADO a boreste (item 7.2.2).",
      B: "Correta. Uma vez que o navio tenha entrado no setor verde ou encarnado, deve voltar imediatamente ao setor branco, porque não é possível determinar que distância avançou no setor colorido (item 7.2.3).",
      C: "Errada. Uma luz de setor não pode dar precisão comparável à sensibilidade de um alinhamento convencional bem projetado (item 7.2.3).",
      D: "Errada. A luz de setor requer uma única estrutura; o alinhamento requer duas (item 7.2.3).",
      E: "Errada. O navio deve voltar imediatamente ao setor branco (item 7.2.3).",
    },
  },
  {
    id: "navegacao-98",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 7 – Emprego de Linhas de Posição de Segurança",
    enunciado: "Um navio deve passar entre os perigos A e B, controlando o ângulo vertical de um farol de altitude conhecida h. Foram calculados os ângulos αA e αB, sendo o perigo B o mais próximo do farol. Com relação a esse método, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A distância ao farol é d = h × tg α, e o ângulo vertical é medido com a alidade da giro.",
      B: "Se o ângulo diminuir, aproximando-se de αA, o navio deve corrigir o rumo para BB.",
      C: "Se o ângulo aumentar, aproximando-se de αB, corrige-se para BB; se diminuir, para BE.",
      D: "Os ângulos de segurança são calculados por tg α = d/h, a partir das distâncias aos perigos.",
      E: "O ângulo vertical define uma reta de segurança tangente aos dois perigos, e não circunferências.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. A distância é d = h cotg α, e os ângulos verticais são medidos com sextante (item 7.2.4).",
      B: "Errada. Diminuindo e aproximando-se de αA, o navio deve corrigir o rumo para BE (item 7.2.4, Figura 7.9).",
      C: "Correta. No exemplo da Figura 7.9, se o ângulo vertical aumentar, aproximando-se de αB, corrige-se o rumo para BB; se diminuir, aproximando-se de αA, para BE (item 7.2.4).",
      D: "Errada. Os ângulos são calculados por tg α = h/d (item 7.2.4).",
      E: "Errada. Cada ângulo vertical define uma circunferência de segurança com centro no farol, de raio d = h cotg α (item 7.2.4).",
    },
  },
  {
    id: "navegacao-99",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 7 – Emprego de Linhas de Posição de Segurança",
    enunciado: "Com relação ao ângulo horizontal de segurança e ao uso de sondagens como limite de segurança, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O ângulo horizontal só pode ser obtido com sextante, não sendo admitida a diferença de marcações.",
      B: "Se o ângulo horizontal aumentar, aproximando-se de β, o navio deve corrigir o rumo para BE.",
      C: "Em baixa visibilidade, as sondagens não têm valor, pois não definem LDP de segurança.",
      D: "O ângulo horizontal pode ser obtido por sextante ou pela diferença de marcações simultâneas.",
      E: "O alarme de baixa profundidade do ecobatímetro não pode ser usado como limite de segurança.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. O ângulo horizontal pode ser obtido com sextante ou pela diferença de marcações (verdadeiras, relativas ou da agulha) simultâneas (item 7.2.5).",
      B: "Errada. Aumentando e aproximando-se de β, o navio deve corrigir o rumo para BB (item 7.2.5, Figura 7.10).",
      C: "Errada. Em baixa visibilidade, o uso de sondagens torna-se importante e pode ser o único recurso para demandar águas seguras (item 7.3).",
      D: "Correta. O ângulo horizontal de segurança pode ser obtido com o auxílio de um sextante ou pela diferença de marcações (verdadeiras, relativas ou da agulha) simultâneas (item 7.2.5).",
      E: "Errada. O alarme de baixa profundidade, com a profundidade mínima segura, proporciona uso conveniente das sondagens como limite de segurança (item 7.3).",
    },
  },
  {
    id: "navegacao-100",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 8 – Uso dos Dados Táticos do Navio na Navegação em Águas Restritas",
    tipo: "sequencia",
    enunciado: `Associe os elementos da curva de giro da coluna A às definições da coluna B, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I):

COLUNA A
1) Avanço
2) Afastamento
3) Diâmetro tático
4) Diâmetro final

COLUNA B
( ) Distância perpendicular ao rumo inicial numa guinada de 180°, correspondente ao afastamento máximo.
( ) Distância na direção do rumo inicial, desde o ponto em que o leme foi carregado até a proa atingir o novo rumo.
( ) Diâmetro do arco descrito na parte final de um giro de 360° com leme constante, sempre menor que o tático.
( ) Caimento para o bordo contrário ao da guinada, no início da evolução, medido na normal ao rumo inicial.
( ) Distância perpendicular ao rumo inicial, desde o ponto em que o leme foi carregado até a proa atingir o novo rumo.`,
    alternativas: {
      A: "(3) (1) (4) (2) (-)",
      B: "(4) (1) (3) (-) (2)",
      C: "(3) (2) (4) (-) (1)",
      D: "(3) (1) (-) (4) (2)",
      E: "(3) (1) (4) (-) (2)",
    },
    correta: "E",
    comentario: `Item 8.2:
1º Distância perpendicular numa guinada de 180°, afastamento máximo → Diâmetro tático (3).
2º Distância na direção do rumo inicial até a proa atingir o novo rumo → Avanço (1).
3º Arco final de um giro de 360°, sempre menor que o tático → Diâmetro final (4).
4º Caimento para o bordo contrário no início da evolução → ABATIMENTO, que não consta da coluna A (-).
5º Distância perpendicular ao rumo inicial até a proa atingir o novo rumo → Afastamento (2).
Sequência: (3) (1) (4) (-) (2).`,
  },
  {
    id: "navegacao-101",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 8 – Uso dos Dados Táticos do Navio na Navegação em Águas Restritas",
    enunciado: "O Prático Cristiano explicava a um Praticante o comportamento do navio ao carregar o leme. Com relação às considerações práticas sobre a curva de giro, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O navio só ganha caminho para o bordo da guinada após avançar cerca de duas a três vezes o seu comprimento.",
      B: "A popa é empurrada para o mesmo bordo do leme, e o centro de gravidade guina de imediato com a proa.",
      C: "O avanço, o diâmetro tático e o tempo de evolução aumentam com o aumento do ângulo de leme.",
      D: "O ângulo de deriva diminui com o aumento do ângulo de leme, e o tempo de evolução, com a velocidade.",
      E: "O centro de giro situa-se normalmente a 1/3 do comprimento a partir da popa, sobre o eixo longitudinal.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Ao carregar o leme, o centro de gravidade segue o rumo inicial por curto espaço, a popa é empurrada para o bordo contrário e o navio só começa a ganhar caminho para o bordo da guinada após avançar cerca de duas a três vezes o seu comprimento (item 8.3a).",
      B: "Errada. A popa é empurrada para o bordo CONTRÁRIO ao do leme, e o centro de gravidade segue o rumo inicial por um curto espaço (item 8.3a).",
      C: "Errada. Avanço, diâmetro tático, afastamento e tempo de evolução DIMINUEM com o aumento do ângulo de leme (item 8.3c).",
      D: "Errada. O ângulo de deriva AUMENTA com o ângulo de leme; o tempo de evolução diminui com o aumento da velocidade (item 8.3d e e).",
      E: "Errada. O centro de giro está normalmente a 1/3 do comprimento a partir de VANTE (item 8.2).",
    },
  },
  {
    id: "navegacao-102",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 8 – Uso dos Dados Táticos do Navio na Navegação em Águas Restritas",
    enunciado: "Dois navios navegam \"roda a roda\" em um canal. Com relação às distâncias mínimas para evitar a colisão ou um obstáculo à proa apenas com o leme, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Um obstáculo à proa sempre pode ser evitado com o leme todo carregado, qualquer que seja a distância.",
      B: "Não se evita a colisão se estiverem a menos de duas a três vezes a soma dos seus comprimentos.",
      C: "Não se evita a colisão se estiverem a menos de uma vez a soma dos seus comprimentos, apenas.",
      D: "Um obstáculo a menos de cinco comprimentos do navio não pode ser evitado só com o leme.",
      E: "Os navios evitam a colisão se guinarem ambos para BB, a qualquer distância entre eles.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Não será possível evitar um obstáculo à proa só com o leme se ele estiver a distância inferior ao dobro do comprimento do navio (item 8.3b).",
      B: "Correta. Dois navios \"roda a roda\" não evitarão a colisão se estiverem a distância inferior a duas a três vezes a soma dos seus comprimentos (item 8.3b, Figura 8.2b).",
      C: "Errada. O limite é de duas a três vezes a soma dos comprimentos (item 8.3b).",
      D: "Errada. O obstáculo à proa não pode ser evitado só com o leme a distância inferior ao DOBRO do comprimento do navio (item 8.3b).",
      E: "Errada. O livro estabelece a distância limite de duas a três vezes a soma dos comprimentos (item 8.3b).",
    },
  },
  {
    id: "navegacao-103",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 8 – Uso dos Dados Táticos do Navio na Navegação em Águas Restritas",
    enunciado: "Com relação aos efeitos do vento e da corrente sobre a curva de giro e às condições de obtenção dos dados táticos, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "As curvas de giro devem ser feitas em profundidade de, no mínimo, duas vezes o calado do navio.",
      B: "A maioria dos navios tende a orçar, levando a proa para barlavento, sem deformar a curva de giro.",
      C: "A corrente deforma a curva de giro, alongando-a na direção contrária à do deslocamento da água.",
      D: "A corrente alonga a curva na direção em que a água se desloca; provas a 5 ou 6 vezes o calado.",
      E: "As curvas de giro obtidas em provas de mar já incluem o efeito médio do vento e das correntes.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. As profundidades do local das curvas de giro devem ser de, pelo menos, 5 a 6 vezes o calado do navio (item 8.4).",
      B: "Errada. A maioria dos navios tende a ARRIBAR (proa para sotavento), e o vento deforma a curva conforme sua força e direção (item 8.4).",
      C: "Errada. A corrente alonga a curva NA direção em que a água se desloca (item 8.4, Figura 8.4).",
      D: "Correta. A corrente deforma a curva de giro, alongando-a na direção em que a água se desloca; as curvas são obtidas em águas tranquilas, com profundidade de pelo menos 5 a 6 vezes o calado (item 8.4).",
      E: "Errada. As curvas devem ser executadas em águas tranquilas, sem correntes significativas e sem influência de vento (item 8.4).",
    },
  },
  {
    id: "navegacao-104",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 8 – Uso dos Dados Táticos do Navio na Navegação em Águas Restritas",
    enunciado: "Para uma guinada de 50°, a Tabela de Dados Táticos (12 nós, 15° de leme) fornece: 45° → avanço 270 jd e afastamento 60 jd; 60° → avanço 310 jd e afastamento 110 jd. Com relação à determinação do ponto de guinada, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Interpolando, obtêm-se avanço de 290 jd e afastamento de 85 jd, médias dos valores tabelados.",
      B: "Adota-se o valor tabelado de 60°, a favor da segurança: avanço de 310 jd e afastamento de 110 jd.",
      C: "Interpolando, obtêm-se avanço de 283 jd e afastamento de 77 jd; aplica-se primeiro o avanço.",
      D: "Interpolando, obtêm-se avanço de 277 jd e afastamento de 83 jd, aplicados a partir do ponto A.",
      E: "Interpolando, obtêm-se avanço de 283 jd e afastamento de 77 jd; aplica-se primeiro o afastamento.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. A interpolação linear para 50° (1/3 do intervalo) dá 283 jd de avanço e 77 jd de afastamento (item 8.7).",
      B: "Errada. Os valores intermediários são obtidos por interpolação linear na tabela (itens 8.5 e 8.7).",
      C: "Errada. Os valores estão corretos, mas aplica-se primeiro o afastamento (paralela ao rumo inicial, ponto B) e depois o avanço (ponto C) (item 8.7).",
      D: "Errada. A interpolação correta é avanço 283 jd e afastamento 77 jd (item 8.7).",
      E: "Correta. Interpolando linearmente: avanço 283 jd e afastamento 77 jd. Aplica-se o afastamento traçando uma paralela ao rumo inicial (ponto B), depois o avanço (ponto C) e, de C, a perpendicular ao rumo inicial define o ponto de guinada (item 8.7, Figura 8.11).",
    },
  },
  {
    id: "navegacao-105",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 8 – Uso dos Dados Táticos do Navio na Navegação em Águas Restritas",
    enunciado: "O Prático Murilo escolhia um objeto para a marcação de guinada. Comparando um objeto próximo do través no ponto de guinada com outro cuja marcação seja paralela ao rumo da nova pernada, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O objeto pelo través minimiza o efeito de desvio da giro desconhecido, mas mantém o navio fora da derrota se já estiver fora.",
      B: "O objeto cuja marcação é paralela ao novo rumo tem marcação mais sensível, pois varia mais rapidamente que a do objeto pelo través.",
      C: "O objeto pelo través garante que o navio estará sobre a nova pernada, onde quer que esteja ao guinar.",
      D: "O objeto paralelo ao novo rumo aumenta o efeito de um desvio da giro de valor incorreto na guinada.",
      E: "Não há diferença prática entre os dois, devendo-se escolher sempre o objeto mais próximo do navio.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Com objeto próximo do través, a razão de variação da marcação é máxima, minimizando o efeito de desvio da giro desconhecido; porém, se o navio estiver fora da derrota na pernada original, continuará fora na nova (item 8.7).",
      B: "Errada. A marcação paralela ao novo rumo é MENOS sensível, pois varia mais lentamente (item 8.7).",
      C: "Errada. É o objeto cuja marcação é paralela ao novo rumo que garante o navio sobre a nova pernada ao final da guinada (item 8.7).",
      D: "Errada. É o objeto pelo través que minimiza o efeito do desvio da giro, pela rápida variação da marcação (item 8.7).",
      E: "Errada. Cada caso tem vantagens e desvantagens; seleciona-se, em geral, o objeto cuja marcação seja a mais próxima da paralela ao novo rumo, usado como marca de proa (item 8.7).",
    },
  },
  {
    id: "navegacao-106",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 8 – Uso dos Dados Táticos do Navio na Navegação em Águas Restritas",
    enunciado: "Para delimitar a área segura de fundeio de um navio, o Prático Thiago consultou a carta náutica. Com relação a esse procedimento, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A linha de perigo é a isóbata igual ao calado mais 15% dele, e os arcos traçados têm raio igual apenas ao filame da amarra.",
      B: "A linha de perigo é a isóbata igual ao dobro do calado, e os arcos têm raio igual ao comprimento do navio.",
      C: "A linha de perigo é a isóbata do calado mais 6 pés; dela, arcos de raio igual ao comprimento do navio mais o filame.",
      D: "A área segura para fundear é a área interna aos arcos traçados a partir da linha de perigo.",
      E: "A linha de perigo é a isóbata igual ao calado, pois a lazeira já é considerada no filame.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. A linha de perigo é a isóbata do calado mais 6 pés (cerca de 1,8 m), e os arcos têm raio igual ao comprimento do navio mais o filame (item 8.9a).",
      B: "Errada. A linha de perigo corresponde ao calado mais 6 pés, e o raio dos arcos inclui o filame (item 8.9a).",
      C: "Correta. Traça-se a linha de perigo (isóbata do calado mais 6 pés, lazeira mínima na baixa-mar) e, a partir dela, arcos de raio igual ao comprimento do navio mais o filame; a área externa a eles é segura (item 8.9a, Figura 8.16).",
      D: "Errada. A área segura para fundear é a área EXTERNA aos arcos (item 8.9a).",
      E: "Errada. Considera-se a lazeira mínima de 6 pés abaixo da quilha na baixa-mar (item 8.9a).",
    },
  },
  {
    id: "navegacao-107",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 8 – Uso dos Dados Táticos do Navio na Navegação em Águas Restritas",
    tipo: "afirmativas",
    enunciado: `Com relação à plotagem do fundeio de precisão, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), analise as afirmativas abaixo:

I) A derrota de aproximação no rumo final deve ter cerca de 1.000 jardas, não devendo ser menor que 600 a 1.000 jardas.
II) O filame normalmente corresponde a 5 a 7 vezes a profundidade local, e um quartel de amarra mede 15 braças.
III) Os círculos de distância são centrados no ponto de fundeio, com o zero no próprio ponto de fundeio.
IV) A plotagem deve ser feita na carta de menor escala que abranja a área do fundeadouro.

Considerando as afirmativas acima, assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      B: "Apenas as afirmativas I) e II) são verdadeiras.",
      C: "Apenas as afirmativas II) e IV) são verdadeiras.",
      D: "Apenas as afirmativas I), II) e IV) são verdadeiras.",
      E: "Apenas as afirmativas II) e III) são verdadeiras.",
    },
    correta: "B",
    comentario: `I) Verdadeira — item 8.9b(1): a derrota de aproximação deve ter cerca de 1.000 jardas, não menos que 600 a 1.000 jardas, aumentando conforme o porte do navio.
II) Verdadeira — item 8.9b(5): usa-se amarra de 5 a 7 vezes a profundidade; um quartel mede 15 braças (27,4 m).
III) Falsa — item 8.9b(7): os círculos são centrados no ponto de fundeio, mas o ZERO fica a uma distância igual à distância escovém–passadiço, pois a posição obtida é a do passadiço.
IV) Falsa — item 8.9b: a plotagem deve ser feita na carta de MAIOR escala em que esteja representada a área.`,
  },
  {
    id: "navegacao-108",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 8 – Uso dos Dados Táticos do Navio na Navegação em Águas Restritas",
    enunciado: "Um navio a 15 nós deve passar em frente a um trapiche a 10 nós, reduzindo a velocidade o mais tarde possível. Pela tabela de desaceleração, leva 1 minuto para perder essa velocidade. Com relação à manobra, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A redução deve ser ordenada a 500 jardas do través, considerando a velocidade inicial de 15 nós.",
      B: "A redução deve ser ordenada a 330 jardas do través, considerando a velocidade final de 10 nós.",
      C: "A redução deve ser ordenada a cerca de 420 jardas do través, com a velocidade média de 12,5 nós.",
      D: "A redução deve ser ordenada no través do trapiche, pois a desaceleração é praticamente imediata.",
      E: "A redução deve ser ordenada a 1 milha do través, margem padrão para qualquer redução de velocidade.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Considera-se a velocidade constante e igual à média (12,5 nós), e não a inicial (item 8.8).",
      B: "Errada. Usa-se a velocidade média de 12,5 nós, e não a final (item 8.8).",
      C: "Correta. Considerando a velocidade constante e igual à média (12,5 nós), o navio percorre cerca de 420 jardas no minuto de desaceleração; a essa distância do través deve-se reduzir (item 8.8).",
      D: "Errada. O navio leva tempo e percorre distância até passar à nova velocidade (itens 8.1 e 8.8).",
      E: "Errada. A distância é obtida da tabela de aceleração/desaceleração: cerca de 420 jardas neste caso (item 8.8).",
    },
  },
);
