// Regulamento Internacional para Evitar Abalroamentos no Mar, 1972 (RIPEAM / COLREG-72).
// Questões inéditas, no estilo das provas da DPC, elaboradas a partir do texto consolidado com as emendas até dezembro de 2013; as explicações citam a Regra/Anexo de origem. Complementa ripeam.js.
// Parte A – Generalidades (ripeam-26 a ripeam-34)
// Parte B – Regras de Governo e de Navegação (ripeam-35 a ripeam-60)
// O campo `capitulo` corresponde à coluna questoes.capitulo no Supabase (filtro de capítulos em "Novo simulado").
QUESTOES.push(
  {
    id: "ripeam-26",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte A – Generalidades",
    enunciado: "Um navio de longo curso deixa o alto-mar e sobe um rio navegável por navios de alto-mar, ligado ao mar, para atracar em um porto fluvial. De acordo com a Regra 1, alíneas (a) e (b), do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "O RIPEAM continua aplicável no rio, sem prejuízo das regras especiais baixadas pela autoridade competente para essa via, que devem ser, tanto quanto possível, concordantes com o RIPEAM.",
      B: "O RIPEAM deixa de ser aplicável ao navio a partir da entrada no rio, passando a valer exclusivamente as regras especiais baixadas pela autoridade competente local, que podem dispor livremente sobre a navegação.",
      C: "O RIPEAM aplica-se somente em alto-mar, e as regras especiais para portos e rios devem ser aprovadas previamente pela Organização Marítima Internacional.",
      D: "As regras especiais baixadas para rios e portos prevalecem sobre o RIPEAM apenas quando forem idênticas a ele, sendo vedada qualquer disposição diferente das previstas no Regulamento.",
      E: "O RIPEAM aplica-se nas águas ligadas ao alto-mar somente às embarcações estrangeiras, ficando as embarcações nacionais sujeitas apenas às regras locais.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Regra 1, alínea (a) — as Regras se aplicam a todas as embarcações em alto-mar e em todas as águas a este ligadas, navegáveis por navios de alto-mar; alínea (b) — isso não prejudica as regras especiais da autoridade competente para ancoradouros, portos, rios, lagos ou vias interiores, que deverão ser, tanto quanto possível, concordantes com as Regras.",
      B: "Errada. Regra 1, alínea (a) — o RIPEAM se aplica também às águas ligadas ao alto-mar e navegáveis por navios de alto-mar; as regras especiais da alínea (b) coexistem com ele.",
      C: "Errada. Regra 1, alínea (a) — a aplicação abrange as águas ligadas ao alto-mar; e a alínea (b) atribui as regras especiais à autoridade competente, sem exigir aprovação da IMO.",
      D: "Errada. Regra 1, alínea (b) — as regras especiais devem ser “tanto quanto possível” concordantes com o RIPEAM, o que admite disposições diferentes.",
      E: "Errada. Regra 1, alínea (a) — as Regras se aplicam a TODAS as embarcações, sem distinção de bandeira.",
    },
  },
  {
    id: "ripeam-27",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte A – Generalidades",
    enunciado: "Um Estado baixou regras especiais estabelecendo luzes adicionais de sinalização para seus navios de guerra navegando em comboio. De acordo com a Regra 1, alínea (c), do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "Essas luzes adicionais só podem ser utilizadas após aprovação da Organização, que as incluirá no Anexo I do Regulamento como luzes oficiais.",
      B: "Essas luzes adicionais serão, tanto quanto possível, tais que não possam ser confundidas com qualquer luz, marca ou sinal autorizado nas Regras.",
      C: "Os navios de guerra em comboio ficam dispensados de exibir as luzes do RIPEAM, podendo exibir apenas as luzes especiais fixadas pelo seu Governo.",
      D: "As regras especiais do Governo só podem prever marcas adicionais para navios de guerra, sendo vedadas as luzes adicionais de posição ou de sinalização.",
      E: "As luzes adicionais podem coincidir com luzes do RIPEAM, desde que exibidas somente em águas sob jurisdição do Estado que baixou as regras.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Regra 1, alínea (c) — as regras especiais são baixadas pelo Governo de qualquer Estado; não há previsão de aprovação pela Organização nem de inclusão no Anexo I.",
      B: "Correta. Regra 1, alínea (c) — as luzes adicionais de posição ou sinalização, marcas ou sinais sonoros adicionais para navios de guerra, comboios ou pesca em flotilha serão, tanto quanto possível, tais que não possam ser confundidos com qualquer luz, marca ou sinal autorizado nas Regras.",
      C: "Errada. Regra 1, alínea (c) — trata-se de luzes ADICIONAIS; a Regra não dispensa o cumprimento das demais disposições do RIPEAM.",
      D: "Errada. Regra 1, alínea (c) — a alínea prevê expressamente luzes adicionais de posição ou sinalização, marcas ou sinais adicionais de apito.",
      E: "Errada. Regra 1, alínea (c) — as luzes adicionais devem ser tais que não possam ser confundidas com qualquer luz autorizada nas Regras, sem ressalva quanto às águas.",
    },
  },
  {
    id: "ripeam-28",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte A – Generalidades",
    tipo: "afirmativas",
    enunciado: `Analise as afirmativas abaixo, relativas à Regra 1 (Aplicação) do RIPEAM:

I) A Organização poderá adotar esquemas de separação de tráfego para atender ao propósito das Regras.
II) A embarcação de construção especial que não possa cumprir inteiramente as Regras quanto às luzes ou marcas deverá cumprir outras disposições determinadas pelo seu Governo, tão próximas quanto possível das Regras.
III) As regras especiais baixadas pela autoridade competente para portos e rios não precisam guardar qualquer concordância com o RIPEAM.
IV) As embarcações de pesca engajadas na pesca em flotilha podem ter luzes ou marcas adicionais estabelecidas pelo Governo de qualquer Estado.

Assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e II) são verdadeiras.",
      B: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      C: "Apenas as afirmativas I), II) e IV) são verdadeiras.",
      D: "Apenas as afirmativas I), III) e IV) são verdadeiras.",
      E: "Todas as afirmativas são verdadeiras.",
    },
    correta: "C",
    comentario: `I) Verdadeira — Regra 1, alínea (d).
II) Verdadeira — Regra 1, alínea (e): a embarcação de construção especial ou destinada a fins especiais deve obedecer às disposições determinadas por aquele Governo, “tão próximo quanto possível das disposições destas regras”.
III) Falsa — Regra 1, alínea (b): as regras especiais deverão ser, “tanto quanto possível, concordantes com as presentes Regras”.
IV) Verdadeira — Regra 1, alínea (c): luzes adicionais de posição ou sinalização, ou marcas para embarcações de pesca engajadas na pesca em flotilha.
Estão corretas apenas I, II e IV.`,
  },
  {
    id: "ripeam-29",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte A – Generalidades",
    enunciado: "Em uma situação de grande proximidade, o Comandante de um navio constatou que o cumprimento literal de uma regra de manobra o levaria a colidir com um terceiro navio. De acordo com a Regra 2 do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "O Comandante deve cumprir a regra de manobra literalmente, pois o afastamento das Regras não é admitido em nenhuma hipótese, nem para evitar um perigo.",
      B: "O afastamento das Regras só é admitido quando autorizado previamente pelo Estado de bandeira, mediante comunicação formal à autoridade marítima.",
      C: "O cumprimento estrito das Regras dispensa o navio das consequências de qualquer negligência quanto às precauções da prática marinheira.",
      D: "Devem ser levados em conta os perigos e as circunstâncias especiais que possam tornar necessário um afastamento das Regras para evitar perigo imediato.",
      E: "O afastamento das Regras é admitido apenas para embarcações sem governo, que estão incapacitadas de manobrar como determinado pelas Regras.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Regra 2, alínea (b) — o afastamento das Regras é admitido quando necessário para evitar perigo imediato.",
      B: "Errada. Regra 2, alínea (b) — não há exigência de autorização prévia; o afastamento decorre dos perigos e das circunstâncias especiais do caso.",
      C: "Errada. Regra 2, alínea (a) — nada nas Regras dispensará a embarcação, o proprietário, o comandante ou a tripulação das consequências de negligência em qualquer precaução reclamada pela prática marinheira ou pelas circunstâncias especiais.",
      D: "Correta. Regra 2, alínea (b) — ao interpretar e cumprir as Regras, deverão ser levados na devida conta todos os perigos à navegação e de colisão e todas as circunstâncias especiais, inclusive as limitações das embarcações envolvidas, os quais poderão tornar um afastamento das Regras necessário para evitar perigo imediato.",
      E: "Errada. Regra 2, alínea (b) — a regra se aplica a qualquer embarcação, considerando-se os perigos, as circunstâncias especiais e as limitações das embarcações envolvidas.",
    },
  },
  {
    id: "ripeam-30",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte A – Generalidades",
    enunciado: "Um veleiro navega com as velas içadas e, ao mesmo tempo, com o motor de propulsão em funcionamento, engrenado. De acordo com a Regra 3 do RIPEAM, essa embarcação deve ser considerada:",
    alternativas: {
      A: "embarcação a vela, pois o termo se aplica a qualquer embarcação sob vela, independentemente de sua máquina de propulsão estar ou não em uso.",
      B: "embarcação com capacidade de manobra restrita, pois a combinação de vela e motor restringe sua capacidade de manobrar conforme as Regras.",
      C: "embarcação a vela durante o dia e embarcação de propulsão mecânica durante a noite, quando passa a exibir a luz de mastro a vante.",
      D: "embarcação sem governo, pois a combinação de vela e motor configura circunstância excepcional que a incapacita de se manter fora da rota.",
      E: "embarcação de propulsão mecânica, pois o termo “embarcação a vela” só se aplica quando a máquina de propulsão, se houver, não estiver em uso.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Regra 3, alínea (c) — a definição exige que a máquina de propulsão, se houver, não esteja em uso.",
      B: "Errada. Regra 3, alínea (g) — a capacidade de manobra restrita decorre da natureza dos serviços da embarcação, e não do uso combinado de vela e motor.",
      C: "Errada. Regra 3, alíneas (b) e (c) — a classificação depende do uso da máquina de propulsão, e não do período do dia.",
      D: "Errada. Regra 3, alínea (f) — embarcação sem governo é a que, por circunstância excepcional, está incapaz de manobrar como determinado pelas Regras, o que não é o caso.",
      E: "Correta. Regra 3, alínea (c) — “embarcação a vela” designa qualquer embarcação sob vela desde que sua máquina de propulsão, se houver, não esteja em uso; estando em uso, aplica-se a alínea (b) (embarcação movimentada por meio de máquinas ou motores). Por isso a Regra 25(e) exige, de dia, o cone com o vértice para baixo.",
    },
  },
  {
    id: "ripeam-31",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte A – Generalidades",
    enunciado: "Considerando os casos compreendidos pelo termo “embarcação com capacidade de manobra restrita”, conforme a Regra 3, alínea (g), do RIPEAM, assinale a opção que apresenta uma embarcação que se enquadra nessa definição:",
    alternativas: {
      A: "Rebocador engajado em operação de reboque que, por natureza, dificilmente permite ao rebocador e ao seu reboque desviarem-se do seu rumo.",
      B: "Navio-tanque de grande calado que, em razão da profundidade e largura da água navegável, tem severas restrições para se desviar do rumo.",
      C: "Navio mercante que, em consequência de avaria no aparelho de governo, se encontra incapaz de manobrar como determinado pelas Regras.",
      D: "Pesqueiro que pesca com redes de arrasto que restringem sua manobrabilidade, em movimento e com seguimento sobre a água.",
      E: "Embarcação de propulsão mecânica com menos de 20 metros que navega dentro de um canal estreito ou de uma via de acesso.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Regra 3, alínea (g), inciso (VI) — as embarcações engajadas em operação de reboque que, por natureza, dificilmente permitem ao rebocador e a seu reboque desviarem-se do seu rumo.",
      B: "Errada. Regra 3, alínea (h) — essa é a embarcação restrita devido a seu calado, categoria distinta.",
      C: "Errada. Regra 3, alínea (f) — a avaria no aparelho de governo é circunstância excepcional que caracteriza embarcação sem governo.",
      D: "Errada. Regra 3, alínea (d) — trata-se de embarcação engajada na pesca, categoria distinta, com luzes próprias (Regra 26).",
      E: "Errada. Regra 3, alínea (g) — a restrição decorre da natureza dos serviços; o porte e o canal estreito não caracterizam a definição (ver Regra 9(b)).",
    },
  },
  {
    id: "ripeam-32",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte A – Generalidades",
    enunciado: "Com relação às definições de “embarcação”, “hidroavião” e “nave de voo rasante” (wing-in-ground craft – WIG), constantes da Regra 3 do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "A palavra “embarcação” não inclui os hidroaviões, que são aeronaves regidas exclusivamente pelas regras de tráfego aéreo, mesmo quando pousados ou manobrando sobre a água.",
      B: "A palavra “embarcação” inclui as embarcações sem calado, as naves de voo rasante e os hidroaviões utilizados ou capazes de serem utilizados como transporte sobre a água.",
      C: "A palavra “hidroavião” designa somente a aeronave efetivamente pousada na água, e não toda aeronave projetada para manobrar sobre a água.",
      D: "A nave de voo rasante é uma aeronave que, em seu principal modo de operação, voa a grande altitude, sem utilizar a ação do efeito superfície, não sendo considerada embarcação.",
      E: "As embarcações sem calado, como as de colchão de ar, não se enquadram na definição de embarcação, por não estarem apoiadas sobre a água.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Regra 3, alínea (a) — os hidroaviões estão expressamente incluídos no termo “embarcação”.",
      B: "Correta. Regra 3, alínea (a) — “embarcação” designa qualquer tipo de embarcação, inclusive embarcações sem calado, naves de voo rasante e hidroaviões utilizados ou capazes de serem utilizados como meio de transporte sobre a água.",
      C: "Errada. Regra 3, alínea (e) — “hidroavião” designa qualquer aeronave projetada para manobra sobre a água.",
      D: "Errada. Regra 3, alínea (m) — a nave de voo rasante é nave multimodal que, em seu principal modo de operação, voa próximo à superfície utilizando a ação do efeito superfície.",
      E: "Errada. Regra 3, alínea (a) — as embarcações sem calado estão expressamente incluídas no termo “embarcação”.",
    },
  },
  {
    id: "ripeam-33",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte A – Generalidades",
    enunciado: "Um navio de 180 metros está parado, sem seguimento, à deriva, com as máquinas prontas, aguardando o prático fora do porto, sem estar fundeado. De acordo com a Regra 3, alínea (i), do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "O navio não está “em movimento”, pois esse termo se aplica somente às embarcações que estejam com seguimento sobre a água no momento considerado.",
      B: "O navio deve ser considerado embarcação sem governo, pois está parado e sem seguimento, incapacitado de se manter fora da rota de outra.",
      C: "O navio está “em movimento”, pois esse termo se aplica a todas as embarcações que não se encontram fundeadas, amarradas à terra ou encalhadas.",
      D: "O navio deve ser considerado fundeado, pois a ausência de seguimento equipara a embarcação à deriva às embarcações fundeadas.",
      E: "O navio só estará “em movimento” quando suas máquinas estiverem engrenadas, ainda que sem seguimento sobre a água no momento.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Regra 3, alínea (i) — o critério não é o seguimento, mas não estar fundeada, amarrada à terra ou encalhada.",
      B: "Errada. Regra 3, alínea (f) — embarcação sem governo é a que, por circunstância excepcional, está incapaz de manobrar; o navio está apenas parado, com as máquinas prontas.",
      C: "Correta. Regra 3, alínea (i) — o termo “em movimento” se aplica a todas as embarcações que não se encontram fundeadas, amarradas à terra ou encalhadas; por isso a Regra 35(b) prevê sinal próprio para a embarcação “parada e sem seguimento”.",
      D: "Errada. Regra 3, alínea (i) — o navio que não está fundeado, amarrado ou encalhado está “em movimento”, ainda que sem seguimento.",
      E: "Errada. Regra 3, alínea (i) — a condição de estar “em movimento” não depende de as máquinas estarem engrenadas.",
    },
  },
  {
    id: "ripeam-34",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte A – Generalidades",
    tipo: "sequencia",
    enunciado: `Associe os termos da coluna da esquerda às definições da coluna da direita, de acordo com a Regra 3 do RIPEAM, e assinale a opção que apresenta a sequência correta, de cima para baixo:

TERMOS
I - Embarcação sem governo
II - Embarcação com capacidade de manobra restrita
III - Embarcação restrita devido a seu calado
IV - No visual
V - Visibilidade restrita

DEFINIÇÕES
( ) Embarcação de propulsão mecânica com severas restrições para se desviar do rumo, devido ao calado em relação à profundidade e largura da água navegável.
( ) Embarcação que, por alguma circunstância excepcional, está incapaz de manobrar como determinado pelas Regras.
( ) Condição na qual uma embarcação pode ser observada pela outra visualmente.
( ) Embarcação que, devido à natureza de seus serviços, está restrita em sua capacidade de manobrar como determinado pelas Regras.
( ) Condição em que a visibilidade é prejudicada por nevoeiro, névoa, nevada, chuvas pesadas ou causa semelhante.`,
    alternativas: {
      A: "(II) (I) (IV) (III) (V)",
      B: "(III) (II) (IV) (I) (V)",
      C: "(I) (III) (V) (II) (IV)",
      D: "(III) (I) (IV) (II) (V)",
      E: "(III) (I) (V) (II) (IV)",
    },
    correta: "D",
    comentario: `1ª (III) — Regra 3, alínea (h): embarcação restrita devido a seu calado.
2ª (I) — Regra 3, alínea (f): embarcação sem governo.
3ª (IV) — Regra 3, alínea (k): duas embarcações estão “no visual” quando uma pode ser observada pela outra visualmente.
4ª (II) — Regra 3, alínea (g): embarcação com capacidade de manobra restrita.
5ª (V) — Regra 3, alínea (l): visibilidade restrita.
Sequência: (III) (I) (IV) (II) (V).`,
  },
  {
    id: "ripeam-35",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "A Parte B do RIPEAM (Regras de Governo e de Navegação) é dividida em três seções. Com relação à aplicação de cada uma delas, conforme as Regras 4, 11 e 19, alínea (a), assinale a opção correta:",
    alternativas: {
      A: "A Seção I aplica-se somente com boa visibilidade; a Seção II, às embarcações no visual uma da outra; e a Seção III, às embarcações em qualquer condição de visibilidade, dentro ou fora do visual.",
      B: "A Seção I aplica-se somente às embarcações fora do visual; a Seção II, às embarcações em qualquer condição de visibilidade; e a Seção III, às embarcações no visual uma da outra em visibilidade restrita.",
      C: "A Seção I aplica-se em qualquer condição de visibilidade; a Seção II, às embarcações detectadas pelo radar; e a Seção III, às embarcações no visual uma da outra dentro de área de visibilidade restrita.",
      D: "As três seções aplicam-se indistintamente em qualquer condição de visibilidade, distinguindo-se apenas pelo tipo de embarcação envolvida, de propulsão mecânica, a vela ou engajada na pesca, e não pela visibilidade.",
      E: "A Seção I aplica-se em qualquer condição de visibilidade; a Seção II, às embarcações no visual uma da outra; e a Seção III, às embarcações fora do visual, dentro ou próximo de área de visibilidade restrita.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Regra 4 — a Seção I aplica-se em QUALQUER condição de visibilidade; e a Seção III, às embarcações FORA do visual (Regra 19(a)).",
      B: "Errada. Regras 4, 11 e 19(a) — a Seção I vale em qualquer visibilidade, a Seção II no visual e a Seção III fora do visual.",
      C: "Errada. Regras 11 e 19(a) — a Seção II aplica-se às embarcações no visual uma da outra, e a Seção III às embarcações FORA do visual.",
      D: "Errada. Regras 4, 11 e 19(a) — cada seção tem aplicação própria, definida pela condição de visibilidade e pelo fato de as embarcações estarem ou não no visual.",
      E: "Correta. Regra 4 — as Regras da Seção I se aplicam em qualquer condição de visibilidade; Regra 11 — as da Seção II, a embarcações no visual uma da outra; Regra 19, alínea (a) — a Seção III, à embarcação fora do visual uma da outra, quando navegando dentro ou próximo de uma área de visibilidade restrita.",
    },
  },
  {
    id: "ripeam-36",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "De acordo com a Regra 5 (Vigilância) do RIPEAM, toda embarcação deverá manter, permanentemente, vigilância apropriada:",
    alternativas: {
      A: "visual e auditiva, bem como através de todos os meios apropriados às circunstâncias e condições predominantes, a fim de obter inteira apreciação da situação e do risco de colisão.",
      B: "visual e auditiva somente quando estiver navegando em visibilidade restrita, dentro ou próximo de uma área de nevoeiro, a fim de evitar situações de grande proximidade com outras embarcações.",
      C: "pelo radar, que substitui a vigilância visual e auditiva sempre que estiver operativo e ajustado, a fim de obter inteira apreciação da situação e do risco de colisão.",
      D: "visual, durante o dia, e auditiva, durante a noite, dispensando-se os demais meios quando as condições de visibilidade forem consideradas boas.",
      E: "visual e auditiva quando estiver em canais estreitos ou esquemas de separação de tráfego, e pelo radar nas demais áreas de navegação em mar aberto.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Regra 5 — toda embarcação deverá manter, permanentemente, vigilância apropriada, visual e auditiva, bem como, através de todos os meios apropriados às circunstâncias e condições predominantes, a fim de obter inteira apreciação da situação e do risco de colisão.",
      B: "Errada. Regra 5 — a vigilância é permanente e se aplica em qualquer condição de visibilidade (Regra 4).",
      C: "Errada. Regra 5 — o radar é um dos meios apropriados e não substitui a vigilância visual e auditiva.",
      D: "Errada. Regra 5 — a vigilância é simultaneamente visual e auditiva e por todos os meios apropriados, de dia e de noite.",
      E: "Errada. Regra 5 — a vigilância é exigida permanentemente, em qualquer área e condição.",
    },
  },
  {
    id: "ripeam-37",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    tipo: "sequencia",
    enunciado: `Coloque (V) verdadeiro ou (F) falso nas afirmativas abaixo, relativas à Regra 6 (Velocidade de Segurança) do RIPEAM, e assinale a opção correta:

( ) Toda embarcação deverá navegar permanentemente a uma velocidade segura, de forma a lhe possibilitar ser parada a uma distância apropriada às circunstâncias e condições predominantes.
( ) O calado da embarcação em relação à profundidade disponível é fator a ser considerado apenas pelos navios que utilizam radar.
( ) A presença, à noite, de luzes da costa ou de reflexos das luzes da própria embarcação é fator a ser considerado por todas as embarcações.
( ) A possibilidade de que embarcações pequenas e gelo não sejam detectados pelo radar a uma distância adequada é fator a ser considerado pelos navios que utilizam radar.
( ) A velocidade de segurança é fixada pela autoridade marítima para cada área, sendo vedado ao comandante avaliá-la segundo as condições predominantes.`,
    alternativas: {
      A: "(V) (V) (V) (V) (F)",
      B: "(V) (F) (V) (V) (F)",
      C: "(F) (F) (V) (V) (F)",
      D: "(V) (F) (F) (V) (F)",
      E: "(V) (F) (V) (F) (V)",
    },
    correta: "B",
    comentario: `1ª Verdadeira — Regra 6, caput.
2ª Falsa — Regra 6, alínea (a), inciso (VI): o calado em relação à profundidade disponível deve ser considerado por TODAS as embarcações.
3ª Verdadeira — Regra 6, alínea (a), inciso (IV).
4ª Verdadeira — Regra 6, alínea (b), inciso (IV).
5ª Falsa — Regra 6, caput: a velocidade segura é apropriada “às circunstâncias e condições predominantes”, e a Regra relaciona os fatores a considerar na sua determinação, sem fixar um valor.
Sequência: (V) (F) (V) (V) (F).`,
  },
  {
    id: "ripeam-38",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "O Oficial de Quarto de um navio dispõe de radar operativo e observa um contato em aproximação. De acordo com a Regra 7, alíneas (b) e (c), do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "Deve utilizar o radar apenas em visibilidade restrita, pois com boa visibilidade a observação visual dispensa a plotagem radar ou a observação sistemática dos contatos que se aproximam.",
      B: "Pode basear sua avaliação em uma única observação radar do contato, desde que confirme a marcação visual em seguida, dispensando a plotagem sistemática.",
      C: "Deve fazer uso apropriado do radar, inclusive com varreduras de longa distância e plotagem ou observação sistemática equivalente, sem suposições baseadas em informação insuficiente.",
      D: "Deve operar o radar somente na escala de curta distância, pois as varreduras de longa distância reduzem a precisão da plotagem dos contatos próximos.",
      E: "Pode presumir que não há risco de abalroamento enquanto o radar não indicar distância inferior a 2 milhas, pois a informação radar a grandes distâncias é de baixa confiabilidade e não deve ser considerada.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Regra 7, alínea (b) — o uso apropriado do radar, se existente e operativo, é exigido para determinar o risco de abalroamento, sem restrição à visibilidade restrita.",
      B: "Errada. Regra 7, alíneas (b) e (c) — exige-se plotagem radar ou observação sistemática equivalente, e não devem ser feitas suposições com base em informações insuficientes.",
      C: "Correta. Regra 7, alínea (b) — deverá ser feito uso apropriado do equipamento radar, se existente e operativo, inclusive efetuando varreduras de longa distância a fim de obter alarme antecipado de risco de abalroamento e plotagem radar ou observação sistemática equivalente; alínea (c) — não devem ser feitas suposições com base em informações insuficientes, especialmente informação radar de baixa confiabilidade.",
      D: "Errada. Regra 7, alínea (b) — a Regra prevê expressamente varreduras de longa distância, para obter alarme antecipado de risco de abalroamento.",
      E: "Errada. Regra 7, alíneas (a) e (c) — em caso de dúvida, deve-se presumir que o risco existe; e não devem ser feitas suposições com base em informações insuficientes.",
    },
  },
  {
    id: "ripeam-39",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Um navio observa, por marcações sucessivas, um grande comboio de reboque que se aproxima a curta distância, com apreciável variação na marcação. De acordo com a Regra 7, alínea (d), do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "Não existe risco de abalroamento, pois a variação apreciável da marcação de uma embarcação que se aproxima afasta, em qualquer caso, a presunção de risco, independentemente do porte ou da distância.",
      B: "O risco de abalroamento só existe quando a marcação e a distância da embarcação que se aproxima permanecem constantes durante as observações sucessivas, visuais ou pelo radar.",
      C: "Deve ser presumido que o risco existe somente se a marcação se alterar de modo apreciável, indicando que a embarcação está mudando de rumo.",
      D: "Às vezes o risco de abalroamento pode existir mesmo com variação apreciável da marcação, especialmente na aproximação de embarcação muito grande, de reboque ou a curta distância.",
      E: "O risco de abalroamento deve ser avaliado apenas pela variação da distância, pois a marcação não é confiável na aproximação de reboques.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Regra 7, alínea (d), inciso (II) — mesmo com variação apreciável da marcação o risco pode existir, sobretudo nos casos de reboque e curta distância.",
      B: "Errada. Regra 7, alínea (d) — o risco deve ser presumido quando a marcação não se altera de modo apreciável (inciso (I)), mas pode existir mesmo com variação apreciável (inciso (II)).",
      C: "Errada. Regra 7, alínea (d), inciso (I) — presume-se o risco quando a marcação NÃO se altera de modo apreciável.",
      D: "Correta. Regra 7, alínea (d), inciso (II) — às vezes tal risco pode existir mesmo quando for observada apreciável variação na marcação, particularmente quando da aproximação de uma embarcação muito grande ou um reboque, ou quando da aproximação de uma embarcação a distância muito próxima.",
      E: "Errada. Regra 7, alínea (d) — a marcação é uma das considerações expressamente previstas para a determinação do risco de abalroamento.",
    },
  },
  {
    id: "ripeam-40",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Após guinar para evitar um abalroamento, o Oficial de Quarto deseja saber até quando deve acompanhar o resultado da manobra. De acordo com a Regra 8, alínea (d), do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "A eficácia da manobra deve ser verificada apenas até que a marcação da outra embarcação comece a variar, o que indica a eliminação do risco de abalroamento.",
      B: "A manobra deve resultar em passagem a distância de pelo menos 2 milhas, e sua eficácia deve ser verificada pelo radar até que essa distância seja atingida.",
      C: "A eficácia da manobra deve ser verificada pela outra embarcação, que é a obrigada a manter seu rumo e sua velocidade durante a passagem.",
      D: "A eficácia da manobra deve ser verificada até que a outra embarcação responda com o sinal sonoro de concordância previsto na Regra 34.",
      E: "A manobra deve resultar em passagem a distância segura, e sua eficácia deve ser verificada até que a outra embarcação tenha finalmente passado e esteja safa.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Regra 8, alínea (d) — a verificação vai até que a outra embarcação tenha finalmente passado e esteja safa; e a variação de marcação nem sempre elimina o risco (Regra 7(d)(II)).",
      B: "Errada. Regra 8, alínea (d) — a Regra exige distância SEGURA, sem fixar um valor em milhas.",
      C: "Errada. Regra 8, alínea (d) — a verificação cabe à embarcação que executou a manobra.",
      D: "Errada. Regra 8, alínea (d) — a verificação vai até a outra embarcação ter passado e estar safa; o sinal de concordância da Regra 34(c)(II) é próprio da ultrapassagem em canal estreito.",
      E: "Correta. Regra 8, alínea (d) — a manobra executada para evitar um abalroamento deve ser tal que resulte numa passagem a distância segura, e sua eficácia deverá ser cuidadosamente verificada até que a outra embarcação tenha finalmente passado e esteja safa.",
    },
  },
  {
    id: "ripeam-41",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Uma embarcação a vela navega ao longo de um canal estreito no qual um navio de grande porte só pode navegar com segurança, e ambas se aproximam com risco de abalroamento. De acordo com a Regra 8, alínea (f), do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "O navio cuja passagem não deva ser impedida continua plenamente obrigado a cumprir as Regras da Parte B quando ambos se aproximam de modo a envolver risco de abalroamento.",
      B: "O navio cuja passagem não deva ser impedida fica dispensado de cumprir as Regras da Parte B, cabendo somente à embarcação a vela manobrar para evitar o abalroamento.",
      C: "A embarcação a vela fica dispensada da obrigação de não interferir na passagem do navio a partir do momento em que passa a existir risco de abalroamento entre as duas embarcações.",
      D: "Ambas as embarcações ficam dispensadas das Regras da Parte B, devendo seguir apenas as regras especiais baixadas para o canal pela autoridade competente.",
      E: "A embarcação a vela deve manobrar somente após o navio emitir cinco apitos curtos e rápidos, sinal que indica a obrigação de não interferir na passagem.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Regra 8, alínea (f), inciso (III) — uma embarcação cuja passagem não deva ser impedida continua plenamente obrigada a cumprir as Regras desta parte quando as duas embarcações se aproximam uma da outra, de modo a envolver risco de abalroamento.",
      B: "Errada. Regra 8, alínea (f), inciso (III) — a embarcação cuja passagem não deva ser impedida continua plenamente obrigada a cumprir as Regras da Parte B.",
      C: "Errada. Regra 8, alínea (f), inciso (II) — a embarcação obrigada a não interferir NÃO estará dispensada dessa obrigação se houver risco de abalroamento.",
      D: "Errada. Regra 8, alínea (f) — ambas continuam obrigadas às Regras da Parte B; as regras especiais da Regra 1(b) não afastam esse dever.",
      E: "Errada. Regra 8, alínea (f), inciso (I) — a embarcação obrigada a não interferir deve manobrar com bastante antecedência, sem aguardar sinal; o sinal de dúvida é o da Regra 34(d).",
    },
  },
  {
    id: "ripeam-42",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Um navio navega ao longo de um canal estreito e, mais adiante, pretende aguardar a maré para entrar no porto. De acordo com a Regra 9, alíneas (a) e (g), do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "Deve manter-se tão próximo quanto possível do eixo do canal, para deixar livres as margens às embarcações menores, podendo fundear em qualquer ponto do canal.",
      B: "Deve manter-se tão próximo quanto possível e seguro do limite exterior do canal que estiver a seu boreste e, se as circunstâncias permitirem, evitar fundear no canal estreito.",
      C: "Deve manter-se tão próximo quanto possível do limite exterior do canal que estiver a seu bombordo, sendo proibido, em qualquer hipótese, fundear no canal estreito ou em suas proximidades.",
      D: "Pode navegar por qualquer lado do canal, desde que emita o sinal sonoro previsto na Regra 34(e), devendo fundear apenas nas proximidades das curvas do canal.",
      E: "Deve manter-se próximo do limite exterior a boreste apenas quando houver outra embarcação no visual, podendo fundear no canal se exibir as luzes da Regra 30.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Regra 9, alíneas (a) e (g) — a embarcação deve manter-se próxima do limite exterior a BORESTE e evitar fundear no canal estreito.",
      B: "Correta. Regra 9, alínea (a) — a embarcação que navega ao longo de um canal estreito ou via de acesso deverá se manter tão próxima quanto seja possível e seguro do limite exterior que estiver a seu boreste; alínea (g) — toda embarcação deverá, se as circunstâncias o permitirem, evitar fundear em um canal estreito.",
      C: "Errada. Regra 9, alíneas (a) e (g) — o limite é o de BORESTE, e a Regra manda evitar fundear “se as circunstâncias o permitirem”, sem proibição absoluta.",
      D: "Errada. Regra 9, alínea (a) — a embarcação deve manter-se próxima do limite a boreste; o sinal da Regra 34(e) é para curvas e áreas com obstáculos (alínea (f)).",
      E: "Errada. Regra 9, alíneas (a) e (g) — o dever de manter-se a boreste não depende de outra embarcação no visual, e deve-se evitar fundear no canal estreito.",
    },
  },
  {
    id: "ripeam-43",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    tipo: "afirmativas",
    enunciado: `Analise as afirmativas abaixo, relativas à navegação em canais estreitos (Regra 9 do RIPEAM):

I) Embarcações de menos de 20 metros de comprimento ou embarcações a vela não deverão interferir na passagem de outra embarcação que só possa navegar com segurança dentro de um canal estreito.
II) As embarcações engajadas na pesca não deverão interferir na passagem de qualquer outra embarcação que estiver navegando dentro de um canal estreito.
III) Uma embarcação não deverá cruzar um canal estreito quando, ao fazê-lo, interferir na passagem de outra que só possa navegar com segurança dentro desse canal.
IV) A Regra 9 dispensa a embarcação que alcança da obrigação de se manter fora do caminho da alcançada, prevista na Regra 13, quando esta concordar com a ultrapassagem.

Assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e III) são verdadeiras.",
      B: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      C: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      D: "Apenas as afirmativas I), II) e IV) são verdadeiras.",
      E: "Todas as afirmativas são verdadeiras.",
    },
    correta: "C",
    comentario: `I) Verdadeira — Regra 9, alínea (b).
II) Verdadeira — Regra 9, alínea (c): a embarcação engajada na pesca não deve interferir na passagem de QUALQUER outra embarcação que navegue dentro do canal estreito.
III) Verdadeira — Regra 9, alínea (d); a embarcação que só pode navegar dentro do canal poderá usar o sinal da Regra 34(d) caso tenha dúvida sobre a intenção da que cruza.
IV) Falsa — Regra 9, alínea (e), inciso (II): “Esta Regra não dispensa a embarcação que alcança de sua obrigação como disposto na Regra 13”.
Estão corretas apenas I, II e III.`,
  },
  {
    id: "ripeam-44",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Um navio se aproxima de uma curva de um canal estreito onde outras embarcações podem estar ocultas devido a obstáculos. De acordo com a Regra 9, alínea (f), e a Regra 34, alínea (e), do RIPEAM, esse navio deve:",
    alternativas: {
      A: "navegar com atenção e cuidado redobrados e soar dois apitos longos, que devem ser respondidos com um apito longo por embarcação que se aproxime do outro lado da curva.",
      B: "reduzir a velocidade ao mínimo de governo e soar pelo menos cinco apitos curtos e rápidos, sinal que deve ser repetido a intervalos não superiores a 2 minutos.",
      C: "navegar com atenção e cuidado redobrados e soar um apito longo e um curto, que devem ser respondidos com o mesmo sinal por quem se aproxime do outro lado da curva.",
      D: "navegar com atenção e cuidado redobrados e soar um apito longo, que deve ser respondido com um apito longo por embarcação que se aproxime do outro lado da curva.",
      E: "soar um apito curto, para indicar que está guinando para boreste, e manter-se próximo do limite do canal a bombordo até que a curva seja ultrapassada.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Regra 34, alínea (e) — o sinal é de UM apito longo, respondido com um apito longo.",
      B: "Errada. Regra 34, alíneas (d) e (e) — os cinco apitos curtos e rápidos indicam dúvida; na curva, o sinal é um apito longo.",
      C: "Errada. Regra 34, alínea (e) — o sinal é um apito longo, respondido com um apito longo.",
      D: "Correta. Regra 9, alínea (f) — a embarcação deverá navegar com atenção e cuidado redobrados e emitir o sinal da Regra 34(e); Regra 34, alínea (e) — ela deve soar um apito longo, que deve ser respondido com um apito longo por qualquer embarcação que o tenha ouvido e que se esteja aproximando do outro lado da curva ou detrás da obstrução.",
      E: "Errada. Regras 9(a) e 34(e) — a embarcação deve manter-se próxima do limite a boreste do canal, e o sinal da curva é um apito longo.",
    },
  },
  {
    id: "ripeam-45",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    tipo: "sequencia",
    enunciado: `Coloque (V) verdadeiro ou (F) falso nas afirmativas abaixo, relativas aos esquemas de separação de tráfego (Regra 10 do RIPEAM), e assinale a opção correta:

( ) A embarcação que usa um esquema de separação de tráfego deve seguir na via de tráfego apropriada e na direção geral do fluxo de tráfego para essa via.
( ) A embarcação deve manter-se tão longe quanto possível de uma linha ou zona de separação de tráfego.
( ) Quando for necessário entrar em uma via de tráfego ao longo de sua extensão, isso deve ser feito com o maior ângulo possível em relação à direção geral do fluxo.
( ) Tanto quanto possível, a embarcação deve evitar fundear em um esquema de separação de tráfego ou em áreas próximas de suas extremidades.
( ) A embarcação que não estiver se utilizando de um esquema de separação de tráfego deve evitá-lo com uma margem tão grande quanto possível.`,
    alternativas: {
      A: "(V) (V) (V) (V) (V)",
      B: "(V) (F) (F) (V) (V)",
      C: "(F) (V) (F) (V) (F)",
      D: "(V) (V) (F) (F) (V)",
      E: "(V) (V) (F) (V) (V)",
    },
    correta: "E",
    comentario: `1ª Verdadeira — Regra 10, alínea (b), inciso (I).
2ª Verdadeira — Regra 10, alínea (b), inciso (II).
3ª Falsa — Regra 10, alínea (b), inciso (III): normalmente se entra e sai nos terminais; quando necessário entrar ou sair ao longo da extensão, deve-se fazê-lo com o MENOR ângulo possível em relação à direção geral do fluxo (o rumo próximo da perpendicular é para CRUZAR a via — alínea (c)).
4ª Verdadeira — Regra 10, alínea (g).
5ª Verdadeira — Regra 10, alínea (h).
Sequência: (V) (V) (F) (V) (V).`,
  },
  {
    id: "ripeam-46",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Um navio de carga precisa atravessar um esquema de separação de tráfego para alcançar seu destino do outro lado. De acordo com a Regra 10, alínea (c), do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "Deve evitar tanto quanto possível cruzar as vias de tráfego, mas, se obrigado a isso, deve fazê-lo com o rumo mais próximo possível da perpendicular à direção geral do fluxo.",
      B: "Deve cruzar as vias de tráfego com o menor ângulo possível em relação à direção geral do fluxo de tráfego, para reduzir a interferência com as demais embarcações que seguem a via.",
      C: "Pode cruzar as vias de tráfego com qualquer ângulo, desde que mantenha a velocidade de segurança e emita um apito longo a intervalos de 2 minutos.",
      D: "Deve entrar na via de tráfego, seguir no sentido do fluxo até o terminal do esquema e, somente então, contornar o esquema para alcançar seu destino do outro lado.",
      E: "Deve cruzar as vias de tráfego somente pela zona de separação, onde a navegação é livre para as embarcações que estejam cruzando o esquema.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Regra 10, alínea (c) — uma embarcação deve evitar tanto quanto possível cruzar vias de tráfego, mas se obrigada a isso, deverá fazê-lo tomando o rumo mais próximo possível da perpendicular à direção geral do fluxo do tráfego.",
      B: "Errada. Regra 10, alíneas (b)(III) e (c) — o menor ângulo é para ENTRAR ou SAIR da via ao longo de sua extensão; para cruzar, o rumo deve ser o mais próximo possível da perpendicular.",
      C: "Errada. Regra 10, alínea (c) — o rumo deve ser o mais próximo possível da perpendicular; o apito longo a cada 2 minutos é sinal de visibilidade restrita (Regra 35(a)).",
      D: "Errada. Regra 10, alínea (c) — a Regra admite o cruzamento, quando necessário, com rumo próximo da perpendicular ao fluxo.",
      E: "Errada. Regra 10, alínea (e) — normalmente não se deve entrar na zona de separação, salvo ao cruzar, entrar ou sair de uma via, em emergência ou para pescar nela; não se trata de área de navegação livre.",
    },
  },
  {
    id: "ripeam-47",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Um navio de 150 metros de comprimento, em viagem costeira, aproxima-se de um esquema de separação de tráfego adjacente a uma zona de tráfego costeiro. De acordo com a Regra 10, alínea (d), do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "O navio pode usar a zona de tráfego costeiro sempre que desejar, pois essa zona é destinada às embarcações em navegação de cabotagem, qualquer que seja seu porte.",
      B: "O navio pode usar a zona de tráfego costeiro quando estiver partindo de ou demandando um porto, instalação em mar aberto ou posto de praticagem situado nessa zona.",
      C: "O navio nunca pode usar a zona de tráfego costeiro, que é reservada às embarcações de menos de 20 metros, às embarcações a vela e às engajadas na pesca.",
      D: "O navio pode usar a zona de tráfego costeiro apenas durante o dia e com boa visibilidade, devendo utilizar a via de tráfego adjacente durante a noite.",
      E: "O navio pode usar a zona de tráfego costeiro desde que se mantenha a mais de 2 milhas das embarcações de pesca que ali estiverem operando.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Regra 10, alínea (d), inciso (I) — a embarcação não deverá usar a zona de tráfego costeiro quando puder usar com segurança a via de tráfego apropriada do esquema adjacente.",
      B: "Correta. Regra 10, alínea (d), inciso (II) — uma embarcação poderá usar a zona de tráfego costeiro quando partindo ou demandando um porto, uma instalação ou estrutura em mar aberto, posto da praticagem ou qualquer outro lugar situado na zona de tráfego costeiro, ou ainda para evitar perigo iminente.",
      C: "Errada. Regra 10, alínea (d) — as embarcações de menos de 20 m, a vela e de pesca podem usar a zona (inciso (I)), mas as demais também podem nas hipóteses do inciso (II).",
      D: "Errada. Regra 10, alínea (d) — as hipóteses de uso da zona de tráfego costeiro não dependem do período do dia ou da visibilidade.",
      E: "Errada. Regra 10, alínea (d) — a Regra não estabelece distância mínima; as hipóteses de uso são as do inciso (II).",
    },
  },
  {
    id: "ripeam-48",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "De acordo com a Regra 10 do RIPEAM, com relação aos esquemas de separação de tráfego, assinale a opção INCORRETA:",
    alternativas: {
      A: "A embarcação não deverá, normalmente, entrar em uma zona de separação, salvo ao cruzar, entrar ou sair de uma via, em emergência ou para pescar na zona.",
      B: "A embarcação engajada na pesca não deve interferir na passagem de qualquer outra embarcação que esteja navegando ao longo de uma via de tráfego.",
      C: "A embarcação com capacidade de manobra restrita, engajada em operação para preservar a segurança da navegação no esquema, deve cumprir integralmente a Regra 10.",
      D: "O navio de comprimento inferior a 20 metros ou o navio a vela não deve dificultar a passagem segura de um navio de propulsão mecânica que siga a via de tráfego.",
      E: "Ao navegar em áreas próximas das extremidades de esquemas de separação de tráfego, a embarcação o fará com cuidado redobrado.",
    },
    correta: "C",
    explicacoes: {
      A: "Afirmação correta (Regra 10, alínea (e), incisos (I) e (II)). Não é a resposta.",
      B: "Afirmação correta (Regra 10, alínea (i)). Não é a resposta.",
      C: "INCORRETA, portanto é a resposta. Regra 10, alínea (k) — a embarcação com capacidade de manobra restrita, engajada em operação para preservação da segurança da navegação no esquema, está DISPENSADA do cumprimento desta Regra na medida necessária para a execução da operação (o mesmo vale, pela alínea (l), para lançamento, reparo ou recolhimento de cabo submarino).",
      D: "Afirmação correta (Regra 10, alínea (j)). Não é a resposta.",
      E: "Afirmação correta (Regra 10, alínea (f)). Não é a resposta.",
    },
  },
  {
    id: "ripeam-49",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Um pesqueiro pretende lançar seu aparelho de pesca dentro da zona de separação de um esquema de separação de tráfego adotado pela Organização. De acordo com a Regra 10 do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "O pesqueiro não pode entrar na zona de separação em nenhuma hipótese, pois essa zona só pode ser utilizada em caso de emergência, para evitar perigo imediato.",
      B: "O pesqueiro pode entrar na zona de separação para pescar, e as embarcações que navegam nas vias de tráfego adjacentes devem manter-se fora de seu caminho, por ser embarcação de pesca.",
      C: "O pesqueiro pode pescar na zona de separação somente se for de comprimento inferior a 20 metros, pois as demais embarcações devem usar a zona costeira.",
      D: "O pesqueiro pode entrar na zona de separação para pescar nela, mas não deve interferir na passagem de qualquer embarcação que navegue ao longo de uma via de tráfego.",
      E: "O pesqueiro fica dispensado do cumprimento da Regra 10 na medida necessária para a pesca, tal como a embarcação com capacidade de manobra restrita.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Regra 10, alínea (e) — além da emergência (inciso (I)), admite-se a entrada na zona de separação para engajar na pesca dentro dela (inciso (II)).",
      B: "Errada. Regra 10, alínea (i) — é o pesqueiro que não deve interferir na passagem das embarcações que navegam ao longo da via de tráfego.",
      C: "Errada. Regra 10, alínea (e), inciso (II) — a exceção para pescar na zona de separação não depende do comprimento da embarcação.",
      D: "Correta. Regra 10, alínea (e), inciso (II) — normalmente, uma embarcação não deverá entrar em uma zona de separação, exceto, entre outros casos, para engajar na pesca dentro da zona de separação; alínea (i) — a embarcação engajada na pesca não deve interferir na passagem de qualquer outra embarcação navegando ao longo de uma via de tráfego.",
      E: "Errada. Regra 10, alíneas (k) e (l) — a dispensa “na medida necessária” é prevista apenas para a embarcação com capacidade de manobra restrita nas operações ali indicadas.",
    },
  },
  {
    id: "ripeam-50",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Dois veleiros, no visual um do outro, aproximam-se com risco de abalroamento. O veleiro “Alfa” recebe o vento por bombordo, e o veleiro “Bravo” recebe o vento por boreste. De acordo com a Regra 12 do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "O veleiro “Bravo” deverá se manter fora do caminho do veleiro “Alfa”, pois recebe o vento por boreste e as embarcações têm o vento de bordos diferentes.",
      B: "O veleiro que estiver a barlavento deverá se manter fora do caminho do outro, independentemente do bordo pelo qual cada um recebe o vento.",
      C: "O veleiro de maior comprimento deverá se manter fora do caminho do outro, por ter maior capacidade de manobra nas condições predominantes.",
      D: "Ambos os veleiros deverão guinar para boreste, de forma que a passagem se dê por bombordo um do outro, como na situação de roda a roda.",
      E: "O veleiro “Alfa” deverá se manter fora do caminho do veleiro “Bravo”, pois recebe o vento por bombordo e as embarcações têm o vento de bordos diferentes.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Regra 12, alínea (a), inciso (I) — com vento de bordos diferentes, quem manobra é a embarcação que recebe o vento por BOMBORDO.",
      B: "Errada. Regra 12, alínea (a), inciso (II) — o critério de barlavento/sotavento aplica-se quando ambas tiverem o vento do MESMO bordo.",
      C: "Errada. Regra 12 — os critérios são o bordo de onde sopra o vento e a posição a barlavento, e não o comprimento.",
      D: "Errada. Regra 14 — a guinada de ambas para boreste é própria das embarcações de propulsão mecânica em situação de roda a roda; aos veleiros aplica-se a Regra 12.",
      E: "Correta. Regra 12, alínea (a), inciso (I) — quando cada uma das embarcações tiver o vento soprando de bordo diferente, a embarcação que recebe o vento por bombordo deverá se manter fora do caminho da outra.",
    },
  },
  {
    id: "ripeam-51",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Dois veleiros, no visual um do outro, recebem o vento pelo mesmo bordo e se aproximam com risco de abalroamento. De acordo com a Regra 12 do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "O veleiro a barlavento deve se manter fora do caminho do que estiver a sotavento, sendo barlavento o bordo oposto àquele em que está carregada a vela grande.",
      B: "O veleiro a sotavento deve se manter fora do caminho do que estiver a barlavento, sendo barlavento o bordo oposto àquele em que está carregada a vela grande.",
      C: "O veleiro a barlavento deve se manter fora do caminho do que estiver a sotavento, sendo barlavento o bordo em que está carregada a vela grande.",
      D: "O veleiro que avistar o outro por boreste deve se manter fora do caminho dele, como na situação de rumos cruzados entre embarcações de propulsão mecânica.",
      E: "O veleiro que recebe o vento por bombordo deve se manter fora do caminho do outro, ainda que ambos tenham o vento soprando do mesmo bordo.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Regra 12, alínea (a), inciso (II) — quando ambas tiverem o vento do mesmo bordo, a embarcação a barlavento deverá se manter fora do caminho da que estiver a sotavento; alínea (b) — bordo de barlavento é o bordo oposto àquele em que se encontra carregada a vela grande (ou, nas de velas redondas, a maior vela latina).",
      B: "Errada. Regra 12, alínea (a), inciso (II) — quem manobra é a embarcação a BARLAVENTO.",
      C: "Errada. Regra 12, alínea (b) — o bordo de barlavento é o OPOSTO àquele em que se encontra carregada a vela grande.",
      D: "Errada. Regra 15 — o critério de avistar por boreste é próprio das embarcações de propulsão mecânica; aos veleiros aplica-se a Regra 12.",
      E: "Errada. Regra 12, alínea (a) — o critério do vento por bombordo vale quando as embarcações têm o vento de bordos DIFERENTES (inciso (I)); com o mesmo bordo, aplica-se o critério do barlavento.",
    },
  },
  {
    id: "ripeam-52",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "O navio “A” alcançava o navio “B”, aproximando-se de mais de 22,5° por ante-a-ré do través deste. Durante a ultrapassagem, a marcação variou e o navio “A” passou a ser avistado por ante-a-vante do través do navio “B”. De acordo com a Regra 13 do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "Com a alteração da marcação, “A” passa a ser embarcação em rumos cruzados com “B”, aplicando-se a partir de então a Regra 15 (Situação de Rumos Cruzados) e a Regra 17 para o navio “B”.",
      B: "A alteração posterior da marcação não transforma “A” em embarcação que cruza, e ele deve manter-se fora do caminho de “B” até ultrapassá-lo e estar suficientemente afastado.",
      C: "Com a alteração da marcação, a obrigação de manobrar passa a ser de “B”, pois “A” passou a ser avistado por ante-a-vante do través do navio alcançado.",
      D: "A partir do momento em que “A” é avistado por ante-a-vante do través, ambos os navios devem guinar para boreste, como na situação de roda a roda.",
      E: "A obrigação de “A” termina quando sua proa ultrapassa o través de “B”, momento em que ambos devem manter seus rumos e suas velocidades até o fim da ultrapassagem.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Regra 13, alínea (d) — a alteração posterior da marcação NÃO transforma a embarcação alcançadora em embarcação que cruza.",
      B: "Correta. Regra 13, alínea (d) — qualquer alteração posterior de marcação entre duas embarcações não transformará a embarcação alcançadora em embarcação que cruza o caminho da outra, nem a dispensará da obrigação de se manter fora do caminho da alcançada, até que a tenha ultrapassado inteiramente e esteja suficientemente afastada.",
      C: "Errada. Regra 13, alíneas (a) e (d) — a embarcação que ultrapassa continua obrigada a manter-se fora do caminho da alcançada.",
      D: "Errada. Regras 13(d) e 14 — a situação de roda a roda exige rumos diretamente ou quase diretamente opostos; a ultrapassagem continua regida pela Regra 13.",
      E: "Errada. Regra 13, alínea (d) — a obrigação persiste até a embarcação alcançadora ter ultrapassado INTEIRAMENTE a outra e estar suficientemente afastada.",
    },
  },
  {
    id: "ripeam-53",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "À noite, o Oficial de Quarto de um navio de propulsão mecânica avista, pela proa, outro navio de propulsão mecânica exibindo as luzes de mastro enfiadas e ambas as luzes de bordos, em rumo quase diretamente oposto e com risco de abalroamento. De acordo com a Regra 14 do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "Trata-se de situação de roda a roda, e cada navio deve guinar para bombordo, de forma que a passagem se dê por boreste um do outro.",
      B: "Trata-se de situação de rumos cruzados, e o navio que avista o outro por boreste deve se manter fora do caminho deste.",
      C: "Trata-se de situação de roda a roda, e cada navio deve guinar para boreste, de forma que a passagem se dê por bombordo um do outro.",
      D: "Trata-se de situação de roda a roda, e apenas o navio de menor porte deve manobrar, enquanto o outro mantém rumo e velocidade.",
      E: "Trata-se de situação de roda a roda, e ambos os navios devem manter rumo e velocidade até que a outra embarcação emita o sinal sonoro.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Regra 14, alínea (a) — cada navio deve guinar para BORESTE, passando por bombordo um do outro.",
      B: "Errada. Regra 14, alínea (b) — luzes de mastro enfiadas e ambas as luzes de bordos caracterizam a situação de roda a roda, e não a de rumos cruzados.",
      C: "Correta. Regra 14, alíneas (a) e (b) — quando duas embarcações de propulsão mecânica se aproximam em rumos diretamente ou quase diretamente opostos, com risco de abalroamento, cada uma deve guinar para boreste, de forma que a passagem se dê por bombordo uma da outra; à noite, a situação é caracterizada quando uma vê as luzes de mastro da outra enfiadas ou quase enfiadas e/ou as luzes de ambos os bordos.",
      D: "Errada. Regra 14, alínea (a) — CADA uma das embarcações deve guinar para boreste.",
      E: "Errada. Regra 14, alínea (a) — ambas devem guinar para boreste; não há previsão de aguardar sinal da outra embarcação.",
    },
  },
  {
    id: "ripeam-54",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Em situação de rumos cruzados entre dois navios de propulsão mecânica, o navio que tem preferência verificou que o outro não estava manobrando apropriadamente e decidiu manobrar, conforme a Regra 17, alínea (a), inciso (II), do RIPEAM. Com relação a essa manobra, de acordo com a alínea (c) da mesma Regra, assinale a opção correta:",
    alternativas: {
      A: "O navio que tem preferência deverá, obrigatoriamente, guinar para bombordo, de modo a passar pela popa do navio obrigado a manobrar.",
      B: "O navio que tem preferência só poderá manobrar reduzindo a velocidade, sendo vedada qualquer alteração de rumo enquanto o outro não manobrar.",
      C: "O navio que tem preferência não deverá, se as condições o permitirem, guinar para boreste para o outro navio que se encontre a seu boreste.",
      D: "O navio que tem preferência não deverá, se as condições o permitirem, guinar para bombordo para o outro navio que se encontre a seu bombordo.",
      E: "O navio que tem preferência só poderá manobrar após a embarcação obrigada a manobrar emitir o sinal de dúvida de cinco apitos curtos.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Regra 17, alínea (c) — a guinada para bombordo, para embarcação que esteja a bombordo, deve justamente ser evitada.",
      B: "Errada. Regra 17, alínea (a), inciso (II) — a embarcação que tem preferência poderá manobrar, sem restrição ao tipo de manobra, observada a alínea (c).",
      C: "Errada. Regra 17, alínea (c) — a restrição refere-se à guinada para BOMBORDO para embarcação que esteja a seu bombordo.",
      D: "Correta. Regra 17, alínea (c) — uma embarcação de propulsão mecânica que, em situação de rumos cruzados, manobrar de acordo com a alínea (a)(II) para evitar abalroamento com outra embarcação de propulsão mecânica, não deverá, se as condições do caso o permitirem, guinar para bombordo para outra embarcação que se encontre a seu bombordo.",
      E: "Errada. Regra 17, alínea (a), inciso (II) — a manobra é possível tão logo pareça que a outra não está manobrando apropriadamente; quem emite o sinal de dúvida (Regra 34(d)) é a embarcação em dúvida.",
    },
  },
  {
    id: "ripeam-55",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Um navio que deve manter seu rumo e sua velocidade percebe que a embarcação obrigada a manobrar se aproximou tanto que o abalroamento já não pode ser evitado unicamente pela manobra desta. De acordo com a Regra 17, alínea (b), do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "O navio que tem preferência deve manter rumo e velocidade até o fim, pois a responsabilidade é exclusiva da outra.",
      B: "O navio que tem preferência deve apenas soar cinco apitos curtos e rápidos, sem alterar seu rumo ou sua velocidade.",
      C: "O navio que tem preferência só poderá manobrar se a outra embarcação estiver a seu boreste, guinando para bombordo.",
      D: "O navio que tem preferência poderá manobrar, mas apenas se estiver em visibilidade restrita e fora do visual da outra.",
      E: "O navio que tem preferência deverá manobrar da melhor maneira para auxiliar a evitar o abalroamento.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Regra 17, alínea (b) — nessa situação, a embarcação que tem preferência DEVERÁ manobrar; e a Regra 2(a) não a dispensa das consequências de negligência.",
      B: "Errada. Regra 17, alínea (b) — ela deverá manobrar da melhor maneira para auxiliar a evitar o abalroamento; o sinal de dúvida (Regra 34(d)) não substitui a manobra.",
      C: "Errada. Regra 17, alíneas (b) e (c) — a manobra é obrigatória; a alínea (c) apenas recomenda evitar guinar para bombordo para embarcação que esteja a bombordo.",
      D: "Errada. Regras 11 e 17 — a Regra 17 integra a Seção II, aplicável às embarcações NO VISUAL uma da outra.",
      E: "Correta. Regra 17, alínea (b) — quando, por qualquer motivo, a embarcação que deve manter seu rumo e sua velocidade se encontrar tão próximo que um abalroamento não possa ser evitado unicamente pela manobra da embarcação obrigada a manobrar, ela deverá manobrar da melhor maneira para auxiliar a evitar o abalroamento.",
    },
  },
  {
    id: "ripeam-56",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    tipo: "afirmativas",
    enunciado: `Analise as afirmativas abaixo, relativas à responsabilidade entre embarcações (Regra 18 do RIPEAM), aplicável exceto quando disposto em contrário pelas Regras 9, 10 e 13:

I) Uma embarcação a vela em movimento deverá manter-se fora do caminho de uma embarcação engajada na pesca.
II) Uma embarcação de propulsão mecânica em movimento deverá manter-se fora do caminho de uma embarcação a vela.
III) Uma embarcação engajada na pesca em movimento deverá, tanto quanto possível, manter-se afastada do caminho de uma embarcação a vela.
IV) Uma embarcação a vela em movimento deverá manter-se fora do caminho de uma embarcação com capacidade de manobra restrita.

Assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I), II) e IV) são verdadeiras.",
      B: "Apenas as afirmativas I) e II) são verdadeiras.",
      C: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      D: "Apenas as afirmativas I), III) e IV) são verdadeiras.",
      E: "Todas as afirmativas são verdadeiras.",
    },
    correta: "A",
    comentario: `I) Verdadeira — Regra 18, alínea (b), inciso (III).
II) Verdadeira — Regra 18, alínea (a), inciso (IV).
III) Falsa — Regra 18, alínea (c): a embarcação engajada na pesca em movimento deve, tanto quanto possível, manter-se afastada do caminho apenas da embarcação SEM GOVERNO e da embarcação COM CAPACIDADE DE MANOBRA RESTRITA; é a embarcação a vela que deve manter-se fora do caminho da que está pescando (alínea (b)).
IV) Verdadeira — Regra 18, alínea (b), inciso (II).
Estão corretas apenas I, II e IV.`,
  },
  {
    id: "ripeam-57",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Um pesqueiro engajado na pesca, em movimento, aproxima-se de um petroleiro que exibe três luzes circulares encarnadas em linha vertical e navega com severas restrições para se desviar do rumo, devido ao seu calado. De acordo com a Regra 18, alínea (d), do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "O petroleiro deve manter-se fora do caminho do pesqueiro, pois toda embarcação de propulsão mecânica em movimento deve manter-se fora do caminho de uma embarcação engajada na pesca.",
      B: "O pesqueiro deve, se as circunstâncias permitirem, evitar interferir com a passagem segura do petroleiro, que deve navegar com cuidado redobrado, levando em conta suas condições especiais.",
      C: "O pesqueiro está dispensado de qualquer obrigação em relação ao petroleiro, pois apenas as embarcações sem governo devem evitar interferir com a passagem da embarcação restrita devido ao calado.",
      D: "O petroleiro, por estar restrito devido ao calado, fica dispensado de navegar com cuidado redobrado, cabendo às demais embarcações toda a responsabilidade por evitar o abalroamento.",
      E: "Ambas as embarcações devem guinar para boreste, pois a embarcação restrita devido ao calado e a embarcação engajada na pesca em movimento têm a mesma prioridade na Regra 18.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Regra 18, alínea (d), inciso (I) — o pesqueiro, por não ser embarcação sem governo nem com capacidade de manobra restrita, deve evitar interferir com a passagem segura da embarcação restrita devido ao calado.",
      B: "Correta. Regra 18, alínea (d), inciso (I) — toda embarcação que não uma embarcação sem governo ou uma embarcação com capacidade de manobra restrita deverá, se as circunstâncias o permitirem, evitar interferir com a passagem segura de uma embarcação restrita devido ao seu calado, exibindo os sinais da Regra 28; inciso (II) — esta deverá navegar com cuidado redobrado, levando em plena conta suas condições especiais.",
      C: "Errada. Regra 18, alínea (d), inciso (I) — a obrigação alcança TODA embarcação que não seja sem governo ou com capacidade de manobra restrita.",
      D: "Errada. Regra 18, alínea (d), inciso (II) — a embarcação restrita devido ao calado deverá navegar com cuidado redobrado.",
      E: "Errada. Regra 18, alínea (d) — a Regra estabelece que o pesqueiro deve evitar interferir com a passagem segura do petroleiro; a guinada simultânea para boreste é própria da Regra 14.",
    },
  },
  {
    id: "ripeam-58",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Com relação aos hidroaviões e às naves de voo rasante (WIG), de acordo com a Regra 18, alíneas (e) e (f), do RIPEAM, assinale a opção correta:",
    alternativas: {
      A: "O hidroavião sobre a água tem preferência sobre todas as embarcações, que devem manter-se afastadas dele e evitar interferir com sua navegação.",
      B: "A nave de voo rasante, quando decolando e voando próximo à superfície, tem preferência sobre as embarcações a vela e as engajadas na pesca.",
      C: "A nave de voo rasante operando na superfície da água deverá cumprir as regras da Parte B como se fosse uma embarcação de propulsão mecânica.",
      D: "O hidroavião sobre a água fica dispensado das Regras da Parte B em qualquer circunstância, por ser uma aeronave sujeita às regras do ar.",
      E: "A nave de voo rasante operando na superfície da água deverá cumprir as regras da Parte B como se fosse uma embarcação com capacidade de manobra restrita.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Regra 18, alínea (e) — é o hidroavião sobre a água que deverá, de modo geral, manter-se bem afastado de todas as embarcações e evitar interferir com a sua navegação.",
      B: "Errada. Regra 18, alínea (f), inciso (I) — quando decolando e voando próximo à superfície, a nave de voo rasante deve manter-se bem afastada de todas as outras embarcações e evitar interferir com sua navegação.",
      C: "Correta. Regra 18, alínea (f), inciso (II) — uma nave de voo rasante operando na superfície da água deverá cumprir as regras desta Parte como se fosse uma embarcação de propulsão mecânica.",
      D: "Errada. Regra 18, alínea (e) — nas circunstâncias em que existir risco de abalroamento, o hidroavião deverá cumprir as Regras da Parte B.",
      E: "Errada. Regra 18, alínea (f), inciso (II) — a nave de voo rasante na superfície deve cumprir as regras como se fosse embarcação de PROPULSÃO MECÂNICA.",
    },
  },
  {
    id: "ripeam-59",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    enunciado: "Em nevoeiro denso, sem outra embarcação no visual, um navio ouve um sinal de cerração aparentemente por ante-a-vante de seu través, sem ter determinado que não existe risco de abalroamento. De acordo com a Regra 19, alínea (e), do RIPEAM, esse navio deve:",
    alternativas: {
      A: "manter rumo e velocidade, pois, fora do visual, a embarcação que ouve o sinal de cerração é sempre a embarcação que tem preferência e deve aguardar a manobra da outra embarcação envolvida.",
      B: "guinar imediatamente para bombordo, afastando-se da direção de onde ouviu o sinal, e aumentar a velocidade para deixar rapidamente a área de visibilidade restrita.",
      C: "parar as máquinas e fundear imediatamente, emitindo o sinal sonoro de embarcação fundeada até que a outra embarcação seja avistada ou detectada pelo radar.",
      D: "reduzir sua velocidade ao mínimo que lhe permita manter o rumo e, se necessário, retirar todo o seguimento, navegando com extrema cautela até que passe o perigo de abalroamento.",
      E: "emitir o sinal de cinco apitos curtos e rápidos e manter a velocidade até identificar, pelo radar, o tipo e o rumo da embarcação que emitiu o sinal de cerração.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Regra 19, alínea (e) — fora do visual não há embarcação com preferência; a Regra manda reduzir a velocidade ao mínimo de governo.",
      B: "Errada. Regra 19, alíneas (b) e (e) — a embarcação deve seguir em velocidade segura e reduzir ao mínimo de governo; a Regra não prevê aumento de velocidade.",
      C: "Errada. Regra 19, alínea (e) — a Regra determina reduzir a velocidade e, se necessário, retirar o seguimento, sem impor o fundeio.",
      D: "Correta. Regra 19, alínea (e) — exceto quando houver sido determinado que não existe risco de abalroamento, toda embarcação que ouvir o sinal de cerração de outra aparentemente por ante-a-vante de seu través deve reduzir sua velocidade ao mínimo que lhe permita manter seu rumo; caso necessário, deverá retirar todo seu seguimento e em todos os casos navegar com extrema cautela até que passe o perigo de abalroamento.",
      E: "Errada. Regra 19, alínea (e) — a Regra determina reduzir a velocidade; o sinal de cinco apitos curtos é para embarcações NO VISUAL (Regra 34(d)).",
    },
  },
  {
    id: "ripeam-60",
    prova: "RIPEAM",
    tema: "COLREG / RIPEAM",
    capitulo: "Parte B – Regras de Governo e de Navegação",
    tipo: "sequencia",
    enunciado: `Coloque (V) verdadeiro ou (F) falso nas afirmativas abaixo, relativas às Regras de Governo e de Navegação (Parte B do RIPEAM), e assinale a opção correta:

( ) Toda embarcação obrigada a se manter fora do caminho de outra deverá, tanto quanto possível, manobrar antecipada e substancialmente a fim de se manter bem safa da outra.
( ) Em visibilidade restrita, uma embarcação de propulsão mecânica deverá ter suas máquinas prontas para manobra imediata.
( ) Quando houver dúvida sobre a existência da situação de roda a roda, a embarcação em dúvida deverá considerá-la como inexistente e manter rumo e velocidade.
( ) Quando houver dúvida se uma embarcação está alcançando outra, ela deverá considerar a situação como tal e manobrar de acordo.
( ) Na situação de rumos cruzados, a embarcação que avista a outra por bombordo deverá se manter fora do caminho dessa e evitar cruzar sua proa.`,
    alternativas: {
      A: "(V) (V) (V) (V) (F)",
      B: "(V) (F) (F) (V) (F)",
      C: "(F) (V) (F) (V) (V)",
      D: "(V) (V) (F) (F) (F)",
      E: "(V) (V) (F) (V) (F)",
    },
    correta: "E",
    comentario: `1ª Verdadeira — Regra 16.
2ª Verdadeira — Regra 19, alínea (b).
3ª Falsa — Regra 14, alínea (c): em caso de dúvida, a embarcação deverá considerar a situação de roda a roda como EXISTENTE e manobrar de acordo.
4ª Verdadeira — Regra 13, alínea (c).
5ª Falsa — Regra 15: é a embarcação que avista a outra por BORESTE que deve se manter fora do caminho e, se as circunstâncias permitirem, evitar cruzar sua proa.
Sequência: (V) (V) (F) (V) (F).`,
  },
);
