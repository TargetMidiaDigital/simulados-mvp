// Navegação: a Ciência e a Arte, Vol. I (Altineu Pires Miguens, DHN) — capítulos 1 a 8 e 10 a 14.
// Questões inéditas, no estilo das provas da DPC; as explicações citam o item do livro. Complementa navegacao-parte1..4.js.
// Cap. 13 – Auxílios à Navegação (navegacao-133 a navegacao-141)
// Cap. 14 – Navegação Radar (navegacao-142 a navegacao-150)
// O campo `capitulo` corresponde à coluna questoes.capitulo no Supabase (filtro de capítulos em "Novo simulado").
QUESTOES.push(
  {
    id: "navegacao-133",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 13 – Auxílios à Navegação",
    enunciado: "Com relação à classificação dos auxílios à navegação, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A boia de amarração é considerada auxílio visual à navegação pela IALA, por ser corpo flutuante fundeado.",
      B: "Os auxílios sonoros são amplamente usados no Brasil, inclusive nas plataformas, pela má visibilidade frequente.",
      C: "Os auxílios visuais cegos orientam de dia; o AIS AtoN e o VTS são exemplos de sistemas radioelétricos.",
      D: "Os auxílios visuais luminosos orientam apenas à noite, e os cegos apenas em condições de visibilidade restrita.",
      E: "O termo auxílio à navegação abrange apenas os sinais externos ao navio, de percepção visual ou acústica.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. A boia de amarração NÃO é considerada auxílio à navegação, de acordo com a IALA (item 13.2.1, Observação).",
      B: "Errada. No Brasil, os auxílios sonoros estão em desuso, pelo radar e pela meteorologia benigna, embora usados em plataformas (item 13.1b).",
      C: "Correta. Os auxílios visuais cegos orientam apenas durante o dia; o AIS AtoN e o VTS são citados como sistemas eletrônicos (radioelétricos) e serviços de auxílio (item 13.1a e c).",
      D: "Errada. Os luminosos orientam de dia e de noite; os cegos, apenas durante o dia (item 13.1a).",
      E: "Errada. O termo evoluiu e hoje compreende também sistemas eletrônicos e serviços, com segmentos de bordo e externos (item 13.1).",
    },
  },
  {
    id: "navegacao-134",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 13 – Auxílios à Navegação",
    enunciado: "Ao demandar a barra da Baía de Guanabara, o Prático Sandro identificou o Farol Rasa e, depois, o Farol Santa Cruz. Com relação à classificação dos faróis, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O Farol Rasa é farol principal de porto, e o Santa Cruz é farol de aterragem do Rio de Janeiro.",
      B: "Faróis de aterragem são vistos a mais de 10 milhas e não são dotados de equipamentos eletrônicos.",
      C: "Faróis guarnecidos são indicados nas cartas náuticas pelo símbolo \"G\", conforme as especificações cartográficas da OHI.",
      D: "O Farol Rasa é de aterragem e o Santa Cruz é o principal do porto; faróis automáticos levam (SG) na carta.",
      E: "Farolete é sinal fixo com alcance luminoso noturno superior a 10 milhas e estrutura de pequeno porte.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. É o inverso: o Farol Rasa é o de aterragem e o Santa Cruz é o farol principal do porto do Rio de Janeiro (item 13.2.2a).",
      B: "Errada. Faróis de aterragem são vistos a distância superior a 20 milhas e é comum dotá-los de equipamentos eletrônicos que reforçam seus ecos radar (item 13.2.2a).",
      C: "Errada. O símbolo \"G\" é usado apenas na Lista de Faróis, não nas cartas (item 13.2.2a).",
      D: "Correta. O Farol Rasa é o de aterragem do Rio de Janeiro, e o Santa Cruz o principal de porto; faróis automáticos são indicados nas cartas pela abreviatura (SG) – Sem Guarnição (item 13.2.2a).",
      E: "Errada. Farolete tem alcance luminoso noturno MENOR OU IGUAL a 10 milhas; a distinção para farol é convencional (item 13.2.2b).",
    },
  },
  {
    id: "navegacao-135",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 13 – Auxílios à Navegação",
    enunciado: "Com relação às luzes de alinhamento usadas na sinalização náutica, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O sinal anterior é o mais afastado e de maior altitude, e as luzes devem ter cores diferentes.",
      B: "A sensibilidade lateral independe da distância entre os sinais e da diferença de altura entre eles.",
      C: "O alinhamento é auxílio exclusivamente noturno.",
      D: "O navegante estima o afastamento do eixo pela variação da intensidade luminosa dos sinais.",
      E: "O sinal posterior tem maior altitude que o anterior, e as luzes devem ter a mesma cor.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. O sinal mais próximo é o anterior; o mais afastado, posterior, tem maior altitude; as luzes devem ter a mesma cor (item 13.2.2c).",
      B: "Errada. Uma sensibilidade lateral conveniente define a distância entre os sinais (R) e a diferença de altura entre eles (item 13.2.2c).",
      C: "Errada. O alinhamento é auxílio diurno e noturno: de dia pelas estruturas, à noite pelas luzes (item 13.2.2c).",
      D: "Errada. O afastamento é estimado pelo deslocamento vertical aparente entre os dois sinais (item 13.2.2c).",
      E: "Correta. O sinal posterior é de maior altitude que o anterior e situa-se por trás dele, a distância considerável; as luzes devem ter a mesma cor (item 13.2.2c).",
    },
  },
  {
    id: "navegacao-136",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 13 – Auxílios à Navegação",
    tipo: "sequencia",
    enunciado: `Associe os termos relativos às luzes de auxílio à navegação da coluna A às definições da coluna B, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I):

COLUNA A
1) Lampejo
2) Ocultação
3) Isofase
4) Período

COLUNA B
( ) Intervalo de luz em relação a outro de maior duração de obscuridade, num mesmo período.
( ) Intervalo em que a luz e a obscuridade têm igual duração, num mesmo período.
( ) Intervalo de tempo entre os inícios de dois ciclos sucessivos idênticos de uma luz rítmica.
( ) Intervalo de obscuridade relativamente mais curto que o de luz, num mesmo período.
( ) Intervalo de obscuridade entre dois lampejos sucessivos, num mesmo período.`,
    alternativas: {
      A: "(1) (3) (4) (2) (-)",
      B: "(1) (3) (2) (4) (-)",
      C: "(1) (4) (3) (2) (-)",
      D: "(2) (3) (4) (1) (-)",
      E: "(1) (3) (4) (-) (2)",
    },
    correta: "A",
    comentario: `Item 13.2.5b:
1º Luz mais curta que a obscuridade → Lampejo (1).
2º Luz e obscuridade de igual duração → Isofase (3).
3º Intervalo entre os inícios de dois ciclos idênticos → Período (4).
4º Obscuridade mais curta que a luz → Ocultação (2).
5º Obscuridade entre dois lampejos sucessivos → ECLIPSE, que não consta da coluna A (-).
Sequência: (1) (3) (4) (2) (-).`,
  },
  {
    id: "navegacao-137",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 13 – Auxílios à Navegação",
    enunciado: "A Lista de Faróis descreve os setores do Farol de Palmas como B. 008°–076°, E. 076°–081° e B. 081°–252°. Com relação aos limites de setores de luz, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Os limites são marcações tomadas do farol para o mar, como o faroleiro avistaria o navio.",
      B: "Os limites são marcações verdadeiras tomadas do largo para o sinal, no sentido horário.",
      C: "Os limites são marcações magnéticas, sendo necessário aplicar a declinação local da carta.",
      D: "O setor encarnado indica sempre o canal de navegação seguro, e o branco, área de perigo.",
      E: "O arco de visibilidade é sempre de 360°, pois a topografia não interfere na luz do farol.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. São as marcações com que o NAVEGANTE avista o farol, e não as do faroleiro avistando o navio (item 13.2.5d).",
      B: "Correta. Os limites de setores e arcos de visibilidade são dados por marcações verdadeiras, de 000° a 360°, tomadas do largo (do mar para o sinal), no sentido horário (item 13.2.5d).",
      C: "Errada. Os limites são marcações VERDADEIRAS (item 13.2.5d).",
      D: "Errada. Setores coloridos podem indicar a direção de um perigo ou passagem livre; no exemplo, o setor encarnado de Palmas indica perigo a SSW da Ilha Pontuda (item 13.2.5d).",
      E: "Errada. Muitas vezes a topografia obscurece alguns setores; os setores de visibilidade constam da Lista de Faróis (item 13.2.5d).",
    },
  },
  {
    id: "navegacao-138",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 13 – Auxílios à Navegação",
    enunciado: "Com relação aos alcances dos auxílios visuais à navegação, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O alcance nominal considera a curvatura da Terra e a altura do olho do observador.",
      B: "O alcance geográfico depende da intensidade luminosa e da visibilidade meteorológica.",
      C: "O alcance nominal é o luminoso com visibilidade meteorológica de 10 milhas; o geográfico, D = 1,93(√H + √h).",
      D: "O coeficiente de transparência T = 0,85 indica que a luz perde 85% de sua intensidade a cada milha náutica percorrida.",
      E: "O alcance luminoso independe da visibilidade, sendo função apenas das candelas do farol.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. O alcance nominal é o de uma luz numa atmosfera com visibilidade meteorológica de 10 milhas; a curvatura da Terra define o alcance geográfico (item 13.2.6).",
      B: "Errada. Essa é a definição do alcance LUMINOSO; o geográfico considera apenas a curvatura da Terra e as elevações (item 13.2.6).",
      C: "Correta. Alcance nominal é o de uma luz numa atmosfera homogênea com visibilidade meteorológica de 10 milhas; o alcance geográfico, pela tabela, é D = 1,93 (√H + √h) (item 13.2.6b e c).",
      D: "Errada. T = 0,85 significa que, a cada milha, a intensidade é reduzida PARA 85%, com absorção de 15% (item 13.2.6a).",
      E: "Errada. O alcance luminoso é função da intensidade luminosa e da visibilidade meteorológica (item 13.2.6a).",
    },
  },
  {
    id: "navegacao-139",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 13 – Auxílios à Navegação",
    enunciado: "Com relação à numeração de balizamentos nos canais de acesso brasileiros, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O balizamento verde recebe números ímpares e o encarnado pares, a partir do interior do porto.",
      B: "Cada tipo de sinal (boias cegas, luminosas e faroletes) tem numeração independente no canal.",
      C: "Os alinhamentos são identificados por números pares, a partir da boia mais afastada da entrada.",
      D: "O encarnado recebe números ímpares e o verde pares; os alinhamentos, letras em ordem alfabética.",
      E: "Todas as boias devem ser numeradas, mesmo as facilmente identificáveis pelo navegante.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. O encarnado recebe ímpares e o verde pares, com numeração crescente a partir da ENTRADA do porto (item 13.3.4).",
      B: "Errada. A numeração do canal é uma só para todo o balizamento, sejam boias cegas, luminosas ou faroletes (item 13.3.4b).",
      C: "Errada. Os alinhamentos são identificados por LETRAS, a partir da boia mais próxima à entrada (item 13.3.4c e d).",
      D: "Correta. O balizamento encarnado recebe números ímpares e o verde números pares; os alinhamentos são identificados por letras, em ordem alfabética (item 13.3.4c).",
      E: "Errada. Além das boias de canais e alinhamentos, só são numeradas as que não possam ser facilmente identificadas (item 13.3.4e).",
    },
  },
  {
    id: "navegacao-140",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 13 – Auxílios à Navegação",
    enunciado: "Um Prático conduz uma embarcação numa hidrovia interior com características semelhantes às do ambiente marítimo. Com relação ao balizamento fluvial e lacustre, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A direção convencional do balizamento é de montante para jusante, isto é, descendo o rio.",
      B: "A margem esquerda é a situada do lado esquerdo de quem sobe o rio, de jusante para montante.",
      C: "Os sinais complementares de margem valem apenas no ponto em que estão instalados.",
      D: "Nas hidrovias interiores é proibido o uso de sinais previstos para o balizamento marítimo.",
      E: "A direção convencional é de jusante para montante; a margem esquerda é a de quem desce o rio.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. A direção convencional do balizamento é de JUSANTE para MONTANTE, subindo o rio (item 13.4.1).",
      B: "Errada. A margem esquerda é a do lado esquerdo de quem DESCE o rio, de montante para jusante (item 13.4.1).",
      C: "Errada. O sinal complementar de margem deve ser obedecido no trecho entre ele e o próximo sinal complementar de margem (item 13.4.1).",
      D: "Errada. Quando as características se assemelham às do ambiente marítimo, devem ser usados os sinais do balizamento marítimo (item 13.4.1).",
      E: "Correta. Considera-se direção convencional do balizamento o sentido de jusante para montante (subindo o rio); a margem esquerda é a do lado esquerdo de quem desce o rio (item 13.4.1).",
    },
  },
  {
    id: "navegacao-141",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 13 – Auxílios à Navegação",
    enunciado: "Com relação às boias empregadas como auxílios à navegação, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A boia luminosa tem contrapeso e mangrulho, que sustenta aparelho de luz, refletor radar e marca de tope.",
      B: "As boias cegas são identificadas apenas pelo seu número pintado, pois não possuem forma, cor nem marca de tope definidas.",
      C: "As boias destinam-se apenas a indicar perigos isolados, não sendo usadas para delimitar canais.",
      D: "O mangrulho é o contrapeso submerso que mantém a boia luminosa equilibrada na superfície.",
      E: "As boias não podem portar AIS, que é instalado exclusivamente nos faróis de aterragem.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. A boia luminosa consiste de corpo flutuante com contrapeso e de uma estrutura em treliça (mangrulho), que sustenta o aparelho de luz, o refletor radar, a marca de tope e o AIS, quando houver (item 13.2.2d).",
      B: "Errada. As boias cegas são identificadas pelo formato, cor e marca de tope (item 13.2.2d).",
      C: "Errada. As boias também indicam o caminho, limites de canais, águas seguras, áreas especiais e outras informações (item 13.2.2d).",
      D: "Errada. O mangrulho é a estrutura vertical em treliça que sustenta os equipamentos (item 13.2.2d).",
      E: "Errada. As boias podem portar dispositivos sonoros, refletor radar e AIS (item 13.2.2d).",
    },
  },
  {
    id: "navegacao-142",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 14 – Navegação Radar",
    enunciado: "O Prático Vítor ajustava o radar ao assumir a navegação de um navio. Com relação ao controle de ganho, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O ganho deve clarear totalmente a nódoa de fundo da tela, para aumentar os alcances de detecção.",
      B: "O ganho deve deixar a tela levemente salpicada; reduzi-lo pode separar dois alvos na mesma marcação.",
      C: "Com ganho excessivo, o contraste entre ecos e fundo aumenta, facilitando a observação dos alvos.",
      D: "Numa borrasca, o ganho deve ser aumentado para distinguir o eco do navio dentro da mancha de chuva.",
      E: "A redução do ganho em áreas congestionadas deve ser permanente, para manter a tela sempre limpa.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Clarear completamente a nódoa de fundo DIMINUI os alcances de detecção (item 14.1.5b).",
      B: "Correta. O ganho deve ser ajustado com a tela um pouco salpicada (condição mais sensível); com ganho excessivo, dois alvos na mesma marcação podem aparecer como um só \"pip\", que se separam com a redução do ganho (item 14.1.5b).",
      C: "Errada. Com ganho excessivo o contraste entre ecos e fundo é REDUZIDO (item 14.1.5b).",
      D: "Errada. Uma redução temporária do ganho permite distinguir o eco forte de um navio dentro da borrasca (item 14.1.5b).",
      E: "Errada. A redução é temporária, devendo o controle retornar à posição normal tão logo cumpra seu propósito (item 14.1.5b).",
    },
  },
  {
    id: "navegacao-143",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 14 – Navegação Radar",
    enunciado: "Com relação aos controles STC (anti-clutter sea) e FTC (anti-clutter rain) do radar, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O STC atua igualmente em toda a tela, reduzindo o ganho dos ecos próximos e distantes.",
      B: "O STC deve ser ajustado para apagar toda a reverberação do mar e ficar em posição fixa.",
      C: "O STC reduz o ganho dos ecos próximos, efetivo até 4 a 5 milhas; o FTC encurta os ecos de chuva.",
      D: "O FTC atua só nas proximidades do navio e aumenta a sensibilidade do receptor em toda a tela do radar.",
      E: "O FTC piora a discriminação em distância e não deve ser usado em águas confinadas.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. O STC permite diminuir o ganho dos ecos mais próximos SEM alterar os mais distantes (item 14.1.5c).",
      B: "Errada. O STC nunca deve apagar toda a reverberação nem ser deixado em posição fixa (item 14.1.5c).",
      C: "Correta. O STC é um controle de ganho auxiliar que reduz o ganho dos ecos próximos, efetivo até 4 a 5 milhas e praticamente ineficaz além de 8; o FTC encurta os ecos, reduzindo as manchas de chuva, granizo e neve (item 14.1.5c e d).",
      D: "Errada. O FTC tem efeito sobre todo o PPI e tende a REDUZIR a sensibilidade do receptor (item 14.1.5d).",
      E: "Errada. Em águas confinadas, o FTC proporciona melhor definição, por melhor discriminação em distância, e melhor alcance mínimo (item 14.1.5d).",
    },
  },
  {
    id: "navegacao-144",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 14 – Navegação Radar",
    enunciado: "Com relação à precisão das distâncias e marcações radar, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "As marcações radar são mais precisas que as distâncias, com precisão da ordem de 0,5°.",
      B: "Para medir a distância, tangencia-se com o estrobo a borda externa do eco, sempre na maior escala disponível.",
      C: "A calibragem é satisfatória se o erro for menor que 5% do alcance da escala utilizada.",
      D: "As distâncias radar são mais precisas, até cerca de 100 jardas; as marcações, da ordem de 2° a 3°.",
      E: "Aumentar o ganho reduz a distorção da marcação devida à largura do feixe radar.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. As marcações radar são MENOS precisas que as distâncias, com precisão da ordem de 2° a 3° (item 14.3.1b).",
      B: "Errada. Usa-se a escala mais curta possível e tangencia-se a borda INTERNA do eco (item 14.3.1a).",
      C: "Errada. A calibragem é satisfatória se a diferença for menor que 1,5% do alcance da escala utilizada (item 14.3.1a).",
      D: "Correta. Um radar bem calibrado e operado fornece distâncias com precisão de 100 jardas até o horizonte radar; as marcações radar têm precisão da ordem de 2° a 3° (item 14.3.1).",
      E: "Errada. REDUZINDO-se o ganho diminui a distorção devida à largura do feixe (item 14.3.1b).",
    },
  },
  {
    id: "navegacao-145",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 14 – Navegação Radar",
    enunciado: "Em visibilidade restrita, o Prático Ronaldo precisa obter a posição do navio usando o radar. Com relação à ordem de precisão dos métodos de posicionamento com radar, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O mais preciso é o cruzamento de marcações radar, seguido de distâncias e marcações radar.",
      B: "O mais preciso é a distância e a marcação radar de um mesmo objeto, seguido do cruzamento de três distâncias radar.",
      C: "Bastam duas LDP radar, pois a precisão das distâncias dispensa uma terceira linha de posição.",
      D: "Para três distâncias, a melhor sequência é o ponto central, o mais de ré e o mais de vante.",
      E: "Distâncias radar com marcações visuais; cruzamento de distâncias; distância e marcação radar; marcações radar.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. O cruzamento de marcações radar é o MENOS preciso dos métodos listados (item 14.3.2).",
      B: "Errada. Distâncias e marcações radar ocupam o 3º lugar; o 1º é distâncias radar e marcações visuais (item 14.3.2).",
      C: "Errada. Devem ser sempre utilizadas pelo menos 3 LDP para definir a posição com segurança (item 14.3.2).",
      D: "Errada. A prática mostra que a melhor sequência é: o ponto mais de vante, o mais de ré e o ponto central (item 14.3.2a).",
      E: "Correta. Por ordem de precisão: 1º distâncias radar e marcações visuais; 2º cruzamento de distâncias radar; 3º distâncias e marcações radar; 4º cruzamento de marcações radar (item 14.3.2).",
    },
  },
  {
    id: "navegacao-146",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 14 – Navegação Radar",
    enunciado: "Na aterragem, um navio a 50 milhas da costa obtém no radar a distância de 60 milhas. Com relação ao uso do radar nas aterragens, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O erro decorre do eco das terras altas do interior; nas aterragens, o radar deve ser usado com cautela.",
      B: "O erro decorre de falha de calibragem, pois o radar sempre detecta primeiro a linha de costa.",
      C: "O erro de 10 milhas é constante e pode ser subtraído de todas as distâncias até a chegada.",
      D: "Nas aterragens, as distâncias radar dispensam as sondagens do ecobatímetro na obtenção da posição.",
      E: "A curvatura da Terra não influi na detecção radar das terras durante a aproximação de terra.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. As linhas de costa são geralmente mais baixas que as terras do interior, que dão os primeiros ecos; no exemplo, o feixe reflete bem no interior, com erro de 10 milhas; nas aterragens o radar deve ser usado com cautela (item 14.3.3).",
      B: "Errada. O erro decorre de os primeiros ecos virem das terras do interior, e não da costa (item 14.3.3).",
      C: "Errada. O erro diminui com a aproximação (10, 6 e 2 milhas no exemplo da Figura 14.38) (item 14.3.3).",
      D: "Errada. Devem ser usadas, com as observações radar, outras informações, principalmente as sondagens do ecobatímetro (item 14.3.3).",
      E: "Errada. A curvatura da Terra influi na detecção radar (item 14.3.3).",
    },
  },
  {
    id: "navegacao-147",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 14 – Navegação Radar",
    enunciado: "Navegando ao longo da costa com visibilidade restrita, o Prático Anderson pretende usar distâncias radar como LDP de segurança. Com relação a esse método, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "O ganho deve ser reduzido, para que apareçam só os ecos mais fortes das terras altas do interior.",
      B: "A linha de segurança é tangente aos arcos de distância traçados a partir de pontos da costa.",
      C: "O método obriga a aumentar a distância de terra, alongando a travessia e o consumo de combustível.",
      D: "O método só pode ser usado com visibilidade restrita, nunca em condições normais de visibilidade.",
      E: "O método é equivalente ao das marcações de segurança, não se comparando aos ângulos verticais.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. O ganho NÃO deve ser reduzido, para que o radar apresente os primeiros ecos da linha de costa (item 14.3.4).",
      B: "Correta. Traçam-se arcos de distância de segurança a partir de pontos da costa e uma linha de segurança tangente a eles, por fora da qual se navega controlando as distâncias radar (item 14.3.4, Figura 14.39).",
      C: "Errada. O método REDUZ o problema de aumentar a distância de terra em baixa visibilidade (item 14.3.4).",
      D: "Errada. Em condições normais de visibilidade, pode ser usado para assinalar perigos onde são escassos os pontos notáveis visuais (item 14.3.4).",
      E: "Errada. O método é comparável ao uso de ângulos verticais e horizontais de perigo da navegação visual (item 14.3.4).",
    },
  },
  {
    id: "navegacao-148",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 14 – Navegação Radar",
    tipo: "afirmativas",
    enunciado: `Com relação ao fundeio de precisão com o radar, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), analise as afirmativas abaixo:

I) O círculo de segurança tem raio igual ao filame somado ao comprimento do navio, sem perigos em seu interior.
II) O círculo de "largar o ferro" tem raio igual à distância horizontal da antena do radar ao escovém.
III) O rumo de aproximação deve ter pela proa um alvo conspícuo no radar.
IV) Os círculos de distância têm como "zero" o próprio ponto de fundeio selecionado.

Considerando as afirmativas acima, assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e II) são verdadeiras.",
      B: "Apenas as afirmativas II) e IV) são verdadeiras.",
      C: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      D: "Apenas as afirmativas I), III) e IV) são verdadeiras.",
      E: "As afirmativas I), II), III) e IV) são verdadeiras.",
    },
    correta: "C",
    comentario: `I) Verdadeira — item 14.3.5a: o círculo de segurança tem raio igual ao filame somado ao comprimento do navio, e nenhum perigo deve ficar dentro dele.
II) Verdadeira — item 14.3.5a: o círculo de "largar o ferro" tem raio igual à distância horizontal dos peloros ao escovém ou, na navegação radar, da antena ao escovém.
III) Verdadeira — item 14.3.5a: o rumo de aproximação deve ter pela proa um alvo conspícuo no radar, cuja distância indica diretamente a distância a navegar.
IV) Falsa — item 14.3.5a: o círculo de "largar o ferro" é que deve ser considerado como "zero" dos círculos de distância.`,
  },
  {
    id: "navegacao-149",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 14 – Navegação Radar",
    enunciado: "Com relação à preparação do radar para a navegação paralela indexada em águas restritas, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "Devem ser usadas escalas maiores que 12 milhas, com pulso longo e faixa larga, para maior alcance.",
      B: "A linearidade da repetidora é dispensável, pois a reta paralela é traçada apenas na carta náutica.",
      C: "Os controles supressores devem ser usados no máximo, eliminando todos os pequenos contatos da tela.",
      D: "Usa-se a escala mais curta, raramente acima de 6 milhas, com pulso curto e faixa estreita.",
      E: "A navegação paralela indexada só informa o afastamento da derrota após a plotagem na carta.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Escalas maiores que 6 milhas raramente são usadas em águas restritas, e opera-se em pulso curto e faixa estreita (item 14.3.6a).",
      B: "Errada. Uma repetidora com boa linearidade é pré-requisito para a navegação paralela indexada precisa (item 14.3.6a).",
      C: "Errada. Os supressores devem ser usados com cuidado, para não eliminar boias, balizas e pequenas embarcações (item 14.3.6a).",
      D: "Correta. Busca-se a melhor apresentação na escala mais curta (raramente acima de 6 milhas), com pulso curto e faixa estreita, que aumentam a discriminação em distância e a resolução (item 14.3.6a).",
      E: "Errada. A navegação paralela indexada provê, em tempo real, o afastamento do navio em relação à derrota planejada (item 14.3.6).",
    },
  },
  {
    id: "navegacao-150",
    prova: "Navegação",
    tema: "Navegação",
    capitulo: "Cap. 14 – Navegação Radar",
    enunciado: "Com relação à sintonia e à linha-de-fé luminosa (heading marker) do radar, de acordo com Altineu Pires Miguens, no livro Navegação: a Ciência e a Arte (Vol. I), assinale a opção correta:",
    alternativas: {
      A: "A sintonia, uma vez ajustada ao ligar o radar, dispensa verificação durante a navegação.",
      B: "Sem ecos de costa ou navios, ajusta-se a sintonia com o STC no máximo, para reduzir o clutter.",
      C: "A linha-de-fé deve ser mantida com brilho máximo, para facilitar a navegação de praticagem.",
      D: "A sintonia manual dispensa ajustes nos primeiros 30 minutos após o radar ser ligado.",
      E: "A linha-de-fé deve ser reduzida ou desligada periodicamente, para não mascarar ecos pela proa.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. A sintonia deve ser constantemente verificada, principalmente se não aparecerem ecos na tela (item 14.1.5f).",
      B: "Errada. Sem ecos, ajusta-se pela sintonia do clutter do mar com o STC DESLIGADO ou mínimo, buscando o máximo de clutter (item 14.1.5f).",
      C: "Errada. A intensidade da linha-de-fé deve ser ajustada para ficar apenas visível (item 14.1.5g).",
      D: "Errada. A sintonia deve ser ajustada frequentemente logo após o radar ser ligado, até cerca de 30 minutos depois (item 14.1.5f).",
      E: "Correta. A linha-de-fé não deve mascarar ecos fracos pela proa, sendo recomendável desligá-la ou reduzi-la ao mínimo periodicamente, para verificar alvos na proa (item 14.1.5g).",
    },
  },
);
