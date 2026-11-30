// Questões elaboradas a partir do livro "Bridge Team Management – A Practical Guide"
// (Capt. A. J. Swift, The Nautical Institute, 2ª ed., 2004) — capítulos 1 a 7, 10 questões por capítulo.
// Questões inéditas, no estilo das provas da DPC; as explicações citam capítulo e página do livro.
// Metade das questões (ids ímpares, 5 por capítulo) está em inglês; a outra metade, em português.
// Matéria (prova): "Bridge Team Management" — tema: "Bridge Team Management" — ids btm-01 a btm-70.
// O campo `capitulo` corresponde à coluna questoes.capitulo no Supabase.
// Cap. 1 – Bridge Team Management (btm-01 a btm-10)
// Cap. 2 – Passage Appraisal (btm-11 a btm-20)
// Cap. 3 – Passage Planning (btm-21 a btm-30)
// Cap. 4 – Executing the Passage/Voyage Plan (btm-31 a btm-40)
// Cap. 5 – Monitoring the Ship's Progress (btm-41 a btm-50)
// Cap. 6 – Teamwork (btm-51 a btm-60)
// Cap. 7 – Navigating with a Pilot on Board (btm-61 a btm-70)
QUESTOES.push(
  {
    id: "btm-01",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 1 – Bridge Team Management",
    enunciado: "Regarding the methods of passing on knowledge on board (training and coaching), according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "Coaching involves instructing a person in the execution of tasks or procedures to a required standard, whereas training is the development of existing abilities through delegation and monitoring.",
      B: "The method “Sit next to Nelly and she will show you” is always the most appropriate for bridge tasks, as it does not drain additional human resources.",
      C: "Coaching involves the development of existing abilities through delegation and monitoring, and there is a fine line between delegation for coaching purposes and abrogation of one's own responsibilities.",
      D: "Tasks should be delegated to the trainee as early as possible, even if unprepared, since pressure speeds up learning and builds confidence.",
      E: "In coaching, feedback to the trainee is unnecessary, since the delegation itself shows that performance is satisfactory.",
    },
    correta: "C",
    explicacoes: {
      A: "Wrong. It is reversed: training is instructing in tasks/procedures to a required standard; coaching is developing existing abilities through delegation and monitoring (ch. 1, p. 2).",
      B: "Wrong. The book says this method “is not always appropriate because it is a drain on already stretched human resources”; that is where coaching is appropriate (ch. 1, p. 3).",
      C: "Correct. Ch. 1, p. 2: coaching is the development of existing abilities through delegation and monitoring; “It is a fine line between delegation for coaching purposes and abrogation of one's own responsibilities!”",
      D: "Wrong. Care should be taken to avoid delegating too early; an unprepared trainee may become demoralised and lose confidence (ch. 1, pp. 2-3).",
      E: "Wrong. Supervision and sufficient feedback are essential; lack of feedback prevents the trainee from understanding how to improve (ch. 1, p. 3).",
    },
  },
  {
    id: "btm-02",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 1 – Bridge Team Management",
    enunciado: "Com relação ao conceito de cadeia de erros (error chain), de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), é correto afirmar que:",
    alternativas: {
      A: "os acidentes marítimos resultam, em regra, de um único evento grave, sendo a cadeia de erros um fenômeno raro e restrito a navios mal tripulados.",
      B: "os incidentes ou desastres marítimos raramente resultam de um único evento, sendo quase sempre o ápice de uma série de incidentes não graves; a consciência situacional ajuda o OOW a reconhecer e romper essa cadeia.",
      C: "a identificação de indícios de uma cadeia de erros significa, necessariamente, que um acidente está prestes a ocorrer, devendo-se parar imediatamente as máquinas.",
      D: "a consciência situacional refere-se apenas ao conhecimento da posição geográfica do navio, não incluindo o que ocorre a bordo e ao seu redor.",
      E: "a ruptura da cadeia de erros é atribuição exclusiva do comandante, cabendo aos demais membros da equipe apenas registrar as anomalias no livro de quarto.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. O livro afirma o oposto: incidentes e desastres “raramente” resultam de um único evento; são quase invariavelmente a culminação de uma cadeia de erros (cap. 1, p. 3).",
      B: "Correta. Cap. 1, p. 3: incidentes resultam de uma série de incidentes não graves (culminação de uma error chain); a situational awareness ajuda o OOW a reconhecer a cadeia e agir para rompê-la.",
      C: "Errada. Os indícios “não significam necessariamente que um incidente está para acontecer”, mas que a passagem não está sendo conduzida como planejado e o navio está exposto a risco desnecessário (cap. 1, p. 3).",
      D: "Errada. Situational awareness é “saber o que está acontecendo no navio e ao seu redor” (cap. 1, p. 3), conceito mais amplo que a mera posição.",
      E: "Errada. Qualquer pessoa que perceba um indício deve agir: corrigir a falha ou chamar a atenção de outros, ou de toda a equipe, para o erro (cap. 1, p. 5).",
    },
  },
  {
    id: "btm-03",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 1 – Bridge Team Management",
    tipo: "afirmativas",
    enunciado: `Consider the statements below on ambiguity as an indication of error chain development, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.):

I) A radar fix and a GPS position that do not agree constitute an ambiguity requiring immediate action to determine which fix is correct.
II) An echo sounder reading that does not agree with the charted depth is a more subtle ambiguity, which should not simply be accepted by the OOW.
III) Two team members disagreeing on a point of action is not an ambiguity but merely a hierarchical difference, and the senior member's view should prevail.
IV) A junior officer with doubts should avoid voicing them, so as not to be reprimanded if the worry proves unwarranted.

Choose the correct option:`,
    alternativas: {
      A: "Only statements I) and II) are true.",
      B: "Only statements I), II) and III) are true.",
      C: "Only statements II) and IV) are true.",
      D: "Only statements I) and III) are true.",
      E: "Only statements I), II) and IV) are true.",
    },
    correta: "A",
    comentario: `I) True — ch. 1, pp. 3-4: when two independent position fixing systems (e.g. radar and GPS) do not agree, an ambiguity exists and immediate action is required to determine which fix is correct.
II) True — ch. 1, p. 4: an echo sounder reading not agreeing with the charted depth is a more subtle ambiguity; the less conscientious OOW may just accept it, another will try to determine why.
III) False — ch. 1, p. 4: when two team members do not agree, “Ambiguity exists”; the cause must be understood, as one of them may be losing situational awareness.
IV) False — ch. 1, p. 4: “This should not be the case.” Every member of a well constructed and well briefed team should feel confident to express doubts without being reprimanded.`,
  },
  {
    id: "btm-04",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 1 – Bridge Team Management",
    enunciado: "Navegando em águas restritas, o Comandante chega ao passadiço, observa o radar e permanece junto à janela central sem nada declarar. Quanto à condução (con) do navio nessa situação, de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "A condução passa automaticamente ao Comandante a partir do momento em que ele entra no passadiço.",
      B: "A condução passa ao Comandante assim que ele emite a primeira ordem de leme, independentemente de declaração formal.",
      C: "A condução permanece com o OOW até que o Comandante declare o contrário, sendo recomendado que o OOW registre no livro quando o Comandante assumir a condução, conforme o ICS Bridge Procedures Guide.",
      D: "A condução fica compartilhada entre o OOW e o Comandante, cabendo ao timoneiro decidir a quem obedecer em caso de ordens conflitantes.",
      E: "O registro no livro da transferência de condução só é exigido quando há Prático a bordo.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. A chegada do Comandante ao passadiço “não transfere necessariamente a condução a ele” (cap. 1, p. 5; cap. 6, p. 47).",
      B: "Errada. O livro exige que o Comandante declare que assumiu a condução; até lá, ela permanece com o OOW (cap. 1, p. 5).",
      C: "Correta. Cap. 1, p. 5: até que o Comandante declare o contrário, a condução permanece com o OOW; a forma mais fácil de esclarecer é o OOW registrar no livro que o Comandante assumiu a condução, procedimento recomendado no ICS Bridge Procedures Guide.",
      D: "Errada. A falta de clareza sobre quem tem a condução (improper con) é justamente um indício de cadeia de erros (cap. 1, p. 5).",
      E: "Errada. O registro é recomendado tanto na assunção pelo Comandante quanto na passagem ao Prático (cap. 1, p. 5).",
    },
  },
  {
    id: "btm-05",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 1 – Bridge Team Management",
    enunciado: "Regarding distraction as an indication that situational awareness is breaking down, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "Distraction only occurs in emergency situations and is never caused by routine events.",
      B: "Distraction can be caused by excessive workload, stress or fatigue, emergency conditions, inattention to detail, or even an unexpected though not threatening event such as a VHF call; a senior officer, e.g. a pilot having the con, may have to be made aware of the distraction.",
      C: "The distraction of a senior officer, such as a pilot having the con, should not be pointed out by team members, out of respect for the hierarchy.",
      D: "Full attention on one event to the exclusion of others is always desirable on the bridge, as it increases the accuracy of decisions.",
      E: "Distraction is characterised exclusively by the lack of experience of junior officers facing complex situations.",
    },
    correta: "B",
    explicacoes: {
      A: "Wrong. Besides emergencies, the book cites excessive workload, stress, fatigue, inattention to detail and unexpected non-threatening events such as a VHF call (ch. 1, p. 4).",
      B: "Correct. Ch. 1, p. 4: lists the causes of distraction and states that a senior officer, “e.g. a pilot having the con, may have to be made aware of the distraction”.",
      C: "Wrong. The book expressly states that a pilot having the con may have to be made aware of the distraction (ch. 1, p. 4).",
      D: "Wrong. Full attention on one event “to the exclusion of others” is precisely the definition of distraction (ch. 1, p. 4).",
      E: "Wrong. A junior officer's lack of experience is a different matter and does not define distraction (ch. 1, p. 4).",
    },
  },
  {
    id: "btm-06",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 1 – Bridge Team Management",
    enunciado: "Na International Safety Conference (INTASAFCON III), realizada na Noruega em 1975, concluiu-se que dois fatores principais pareciam ser as maiores causas de abalroamentos e encalhes. Segundo o livro Bridge Team Management (A. J. Swift), esses fatores são:",
    alternativas: {
      A: "falhas de máquinas e falhas de equipamentos eletrônicos de navegação.",
      B: "condições meteorológicas adversas e cartas náuticas desatualizadas.",
      C: "excesso de velocidade em visibilidade restrita e falta de comunicação com o VTS.",
      D: "deficiências na organização do passadiço e falha em manter uma boa vigilância (lookout).",
      E: "fadiga da tripulação e ausência de Prático em áreas de praticagem obrigatória.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Os fatores apontados são humanos/organizacionais, não falhas de equipamento (cap. 1, p. 6).",
      B: "Errada. Não são esses os fatores citados (cap. 1, p. 6).",
      C: "Errada. Embora a redução de velocidade em visibilidade restrita seja mencionada como medida preventiva, não é um dos dois fatores principais (cap. 1, p. 6).",
      D: "Correta. Cap. 1, p. 6: (1) fraquezas na organização do passadiço e suas consequências; (2) falha em manter uma boa vigilância.",
      E: "Errada. Não são esses os fatores citados pela conferência (cap. 1, p. 6).",
    },
  },
  {
    id: "btm-07",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 1 – Bridge Team Management",
    enunciado: "Among the causes of grounding listed by Capt. A. J. Swift in Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "Failing to show the planned track on the chart is acceptable when there is a pilot on the bridge, since planning then becomes the pilot's sole responsibility.",
      B: "Electronic position fixing, being more accurate, always relates the ship's position to navigational hazards, making visual fixing unnecessary.",
      C: "Using a single method of position fixing in constrained waters is sufficient, provided it is GPS.",
      D: "Except when alongside or threatened by another ship, the nearest danger is inevitably vertically below; the echo sounder should therefore be used when making a landfall or navigating in constrained waters.",
      E: "Once deviation from track is detected, there is no need to regain the track if there appears to be enough safe water, as the plan already allows margins.",
    },
    correta: "D",
    explicacoes: {
      A: "Wrong. Failure to pre-plan a track, including because a pilot is on the bridge, is listed as a cause of grounding (ch. 1, pp. 6-7).",
      B: "Wrong. Electronic fixes “do not necessarily relate the ship's position to navigational hazards”; ignoring visual fixing may leave the OOW unaware of his situation (ch. 1, p. 7).",
      C: "Wrong. Using only one method in constrained waters, without cross-checking, may leave the OOW with a false sense of security (ch. 1, p. 7).",
      D: "Correct. Ch. 1, p. 7: “Except when alongside or threatened by another ship, the nearest danger is inevitably vertically below.” Although not a fix, the echo sounder warns of approaching danger.",
      E: "Wrong. The attitude that “it doesn't really matter because there is enough safe water” is a cause of grounding; compliance with the planned track ensures safety (ch. 1, p. 7).",
    },
  },
  {
    id: "btm-08",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 1 – Bridge Team Management",
    enunciado: "Na visão geral de navegação segura (Safe Navigation – The Overview), de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), uma organização de passadiço eficiente incluirá procedimentos que:",
    alternativas: {
      A: "concentrem o posicionamento em um único método, o mais preciso disponível, para evitar confusão entre sistemas.",
      B: "aceitem o Prático como um valioso acréscimo à equipe de passadiço.",
      C: "deixem as decisões críticas a cargo de uma única pessoa experiente, dispensando verificações cruzadas que atrasariam a manobra.",
      D: "priorizem a vigilância pelo radar em detrimento da vigilância visual, por ser mais confiável.",
      E: "tratem os erros dos instrumentos como desprezíveis em águas costeiras, desde que o GPS esteja operando.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Deve-se encorajar o uso de todos os meios de posicionamento, para que, se um se tornar não confiável, outros estejam imediatamente disponíveis (cap. 1, p. 8, item 3).",
      B: "Correta. Cap. 1, p. 8, item 6: “Accept a pilot as a valuable addition to a bridge team.”",
      C: "Errada. O primeiro item é eliminar o risco de que o erro de uma única pessoa resulte em desastre; a segurança nunca deve depender da decisão de uma só pessoa (cap. 1, p. 8).",
      D: "Errada. O item 2 enfatiza a necessidade de manter uma boa vigilância visual (cap. 1, p. 8).",
      E: "Errada. O item 5 exige que todos os erros instrumentais sejam conhecidos e corretamente aplicados (cap. 1, p. 8).",
    },
  },
  {
    id: "btm-09",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 1 – Bridge Team Management",
    enunciado: "According to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), voyages of whatever length can be broken down into two major stages, each with two phases. Choose the option that correctly presents this breakdown:",
    alternativas: {
      A: "Preparation: organisation and monitoring; Execution: appraisal and planning.",
      B: "Preparation: appraisal and organisation; Execution: planning and monitoring.",
      C: "Preparation: planning and briefing; Execution: navigation and debriefing.",
      D: "Preparation: appraisal and monitoring; Execution: planning and organisation.",
      E: "Preparation: appraisal and planning; Execution: organisation and monitoring.",
    },
    correta: "E",
    explicacoes: {
      A: "Wrong. It is reversed: appraisal and planning belong to preparation (ch. 1, p. 8).",
      B: "Wrong. Organisation belongs to execution and planning to preparation (ch. 1, p. 8).",
      C: "Wrong. The book does not divide the stages this way (ch. 1, p. 8).",
      D: "Wrong. Monitoring is part of execution, and planning part of preparation (ch. 1, p. 8).",
      E: "Correct. Ch. 1, p. 8 (The Plan): PREPARATION includes (a) appraisal and (b) planning; EXECUTION includes (c) organisation and (d) monitoring.",
    },
  },
  {
    id: "btm-10",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 1 – Bridge Team Management",
    enunciado: "Sobre o moral (morale) e o bem-estar (well being) da equipe de passadiço, de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "O serviço de quarto é sempre um papel passivo, que exige apenas a manutenção de uma situação sem estresse, dispensando aptidão física.",
      B: "O moral da equipe depende essencialmente da remuneração, não sendo influenciado pelo reconhecimento do trabalho.",
      C: "Bom trabalho em equipe e operação eficaz serão alcançados se os membros souberem claramente o seu papel, puderem ver os resultados dos próprios esforços, tiverem suas deficiências cuidadosamente corrigidas e receberem crédito quando merecido.",
      D: "Membros desmotivados não afetam o padrão de segurança do navio, desde que o comandante esteja no passadiço.",
      E: "As deficiências dos membros da equipe devem ser expostas publicamente, para servirem de exemplo aos demais.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. O quarto pode parecer passivo em situações tranquilas, mas o papel muda drasticamente quando surge o risco, exigindo alto nível de bem-estar físico e mental (cap. 1, p. 3).",
      B: "Errada. O livro não menciona a remuneração; destaca clareza de papel, visibilidade dos resultados, correção cuidadosa e reconhecimento (cap. 1, p. 3).",
      C: "Correta. Cap. 1, p. 3 (Morale): reprodução dos quatro fatores apontados pelo autor.",
      D: "Errada. Uma equipe, ou mesmo membros desmotivados, não produzirá os altos padrões exigidos para a segurança contínua do navio (cap. 1, p. 3).",
      E: "Errada. O livro fala em deficiências “cuidadosamente corrigidas” (carefully corrected), não expostas (cap. 1, p. 3).",
    },
  },
  {
    id: "btm-11",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 2 – Passage Appraisal",
    enunciado: "Regarding the appraisal stage of passage planning, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "Appraisal could be considered the most important part of passage planning, as all pertinent information is gathered at this stage; the urge to commence planning as soon as possible should be resisted.",
      B: "Appraisal should be carried out as briefly as possible, so that more time is left for laying off the tracks.",
      C: "At the appraisal stage the level of risk is always reduced to the absolute minimum, without any commercial consideration.",
      D: "Appraisal is the exclusive task of the second mate, the master merely approving the final plan.",
      E: "Appraisal is only necessary for ocean passages, being unnecessary for short coastal passages.",
    },
    correta: "A",
    explicacoes: {
      A: "Correct. Ch. 2, p. 9: appraisal “could be considered to be the most important part of passage planning”; “The urge to commence planning as soon as possible should be resisted. Time allocated to appraisal will pay dividends later.”",
      B: "Wrong. The book recommends the opposite: time allocated to appraisal “will pay dividends later” (ch. 2, p. 9).",
      C: "Wrong. The level of risk is balanced against commercial expediency, reaching a compromise solution (ch. 2, p. 9).",
      D: "Wrong. The master's decision on the overall conduct of the passage is based on the appraisal, made in consultation with his officers (ch. 2, pp. 9 and 13).",
      E: "Wrong. Appraisal applies “whether it is a short coastal passage or a major trans-ocean voyage” (ch. 2, p. 14).",
    },
  },
  {
    id: "btm-12",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 2 – Passage Appraisal",
    enunciado: "Com relação às cartas náuticas a serem consideradas na avaliação da derrota, de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "As cartas britânicas do Almirantado cobrem todas as águas do mundo em escala suficiente para a navegação segura, dispensando cartas locais.",
      B: "As regulamentações dos EUA e do Canadá exigem que os navios em suas águas tenham e utilizem as cartas nacionais apropriadas.",
      C: "Por usarem símbolos e abreviaturas padronizados internacionalmente, as cartas estrangeiras podem ser usadas sem qualquer cuidado adicional.",
      D: "Apenas cerca de 10 países possuem serviços hidrográficos que publicam cartas de suas águas nacionais.",
      E: "O catálogo de cartas britânico é publicado a cada cinco anos, sob o número NP 136.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. A política britânica é cartografar em escala adequada as águas britânicas, a maior parte das da Commonwealth e algumas do Oriente Médio; em outros litorais pode ser melhor usar as cartas do país (cap. 2, p. 10).",
      B: "Correta. Cap. 2, p. 10: “Both U.S. and Canadian regulations require that vessels in their waters must carry and use the appropriate national charts.”",
      C: "Errada. Os símbolos padronizados facilitam o uso, “but care must be taken to establish the chart datum used” (cap. 2, p. 10).",
      D: "Errada. O livro cita aproximadamente 50 países com serviços hidrográficos estabelecidos (cap. 2, p. 10).",
      E: "Errada. O Chart Catalogue britânico é anual e tem o número NP 131; NP 136 é o Ocean Passages for the World (cap. 2, p. 10).",
    },
  },
  {
    id: "btm-13",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 2 – Passage Appraisal",
    tipo: "sequencia",
    enunciado: `Match the publications in column A with their contents in column B, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.):

COLUMN A
1) Ocean Passages for the World (NP 136)
2) Routeing Charts / Pilot Charts
3) Ships' Routeing (IMO)
4) Nautical Almanac
5) The Mariner's Handbook

COLUMN B
( ) Traffic separation schemes, deep-water routes and areas to be avoided adopted by IMO.
( ) Information of general interest to the mariner.
( ) Information on planning ocean passages, oceanography and currents.
( ) Times of sunset and sunrise; assists in position fixing when electronic systems fail.
( ) Monthly information on ocean routeing, currents, winds, ice limits and meteorology.

Choose the option with the correct sequence, from top to bottom:`,
    alternativas: {
      A: "(3) (5) (2) (4) (1)",
      B: "(1) (5) (3) (4) (2)",
      C: "(3) (4) (1) (5) (2)",
      D: "(3) (5) (1) (4) (2)",
      E: "(2) (5) (1) (4) (3)",
    },
    correta: "D",
    comentario: `(3) Ships' Routeing, published by IMO: routeing, traffic separation schemes, deep-water routes and areas to be avoided (ch. 2, p. 12, item 10).
(5) The Mariner's Handbook: “contains information of general interest to the mariner” (ch. 2, p. 13, item 21).
(1) Ocean Passages for the World (NP 136): planning ocean passages, oceanography and currents (ch. 2, p. 10, item 3).
(4) Nautical Almanac: times of sunset and sunrise; assists in position fixing when electronic systems fail (ch. 2, p. 13, item 23).
(2) Routeing Charts / Pilot Charts: monthly information on ocean routeing, currents, winds, ice limits and meteorology (ch. 2, p. 11, item 4).`,
  },
  {
    id: "btm-14",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 2 – Passage Appraisal",
    enunciado: "Ao avaliar uma passagem que inclui a passagem sob uma ponte em um canal de acesso com baixa profundidade, o navegador consulta o item “Draught of Ship” das fontes de informação. De acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "Basta conhecer o calado de saída do porto de origem, pois ele se mantém constante ao longo de toda a passagem.",
      B: "O air draught é a distância entre a quilha e a linha-d'água, utilizado para calcular a folga abaixo da quilha.",
      C: "O calado e o trim previstos em diferentes etapas da passagem precisam ser conhecidos para calcular a folga abaixo da quilha em águas rasas, e a altura extrema do navio acima da linha-d'água (air draught) é necessária se houver baixa altura livre sobre o navio.",
      D: "O air draught só precisa ser considerado em navios de passageiros, por possuírem superestruturas mais altas.",
      E: "O trim não tem influência na folga abaixo da quilha, devendo ser considerado apenas para estabilidade.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. O livro fala em calado e trim previstos “at different stages of the passage” (cap. 2, p. 13, item 17).",
      B: "Errada. Air draught é a altura extrema do navio acima da linha-d'água, não uma medida abaixo dela (cap. 2, p. 13).",
      C: "Correta. Cap. 2, p. 13, item 17: calado e trim nas diferentes etapas para calcular a UKC em águas rasas; o air draught é necessário quando há baixa altura livre (low overhead clearances).",
      D: "Errada. O air draught é exigido para qualquer navio quando houver baixa altura livre (cap. 2, p. 13).",
      E: "Errada. O livro associa calado e trim ao cálculo da UKC em águas rasas (cap. 2, p. 13).",
    },
  },
  {
    id: "btm-15",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 2 – Passage Appraisal",
    enunciado: "When appraising an ocean passage, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "The great circle, being the shortest distance, must always be adopted.",
      B: "The route recommended by a weather routeing service may be longer in distance but shorter in time, and the ship may suffer less damage; even so, the Load Line Rules must always be obeyed.",
      C: "Ocean currents should always be avoided, as they increase fuel consumption.",
      D: "The Load Line Rules may be disregarded when the preferred track brings a significant saving in time.",
      E: "The owners' and charterers' conditions prevail over the master's authority in deciding the route.",
    },
    correta: "B",
    explicacoes: {
      A: "Wrong. The great circle is the shortest distance “but other considerations will need to be taken into account” (ch. 2, p. 13).",
      B: "Correct. Ch. 2, pp. 13-14: the weather-routeing route may be longer in distance but shorter in time with less damage; “Irrespective of the advantages of using a preferred track, the Load Line Rules must always be obeyed.”",
      C: "Wrong. Favourable currents may be used to advantage, giving a better overall speed and offsetting a longer route (ch. 2, p. 14).",
      D: "Wrong. The Load Line Rules are mandatory and must always be obeyed (ch. 2, pp. 12 and 14).",
      E: "Wrong. The master “will have the final authority over such matters” and should specify such conditions before planning starts (ch. 2, p. 14).",
    },
  },
  {
    id: "btm-16",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 2 – Passage Appraisal",
    enunciado: "Na avaliação de uma passagem costeira (coastal), de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), a primeira consideração será:",
    alternativas: {
      A: "determinar a distância a que as derrotas devem ser traçadas das linhas de costa e dos perigos.",
      B: "escolher os pontos de troca de carta.",
      C: "definir a frequência de posicionamento em cada trecho.",
      D: "calcular os horários de nascer e pôr do sol nos pontos críticos.",
      E: "selecionar os objetos conspícuos ao radar para o posicionamento.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Cap. 2, p. 14: “The first consideration at the appraisal stage will be to determine the distance that tracks should be laid off coastlines and dangers.”",
      B: "Errada. A indicação de troca de carta é detalhe do planejamento (cap. 3, p. 20).",
      C: "Errada. A frequência de posicionamento é definida no planejamento (cap. 3, p. 30).",
      D: "Errada. Esses dados podem ser anotados no planning book, no planejamento (cap. 3, p. 37).",
      E: "Errada. A seleção de alvos radar é feita na fase de planejamento (cap. 3, pp. 28-30).",
    },
  },
  {
    id: "btm-17",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 2 – Passage Appraisal",
    enunciado: "Having appraised the passage, the master determines his strategy and delegates the planning to one of his officers. According to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "Planning is always done by the chief officer, who then carries the final responsibility for the plan.",
      B: "On most ships the plan is prepared by the second mate but, irrespective of who does the actual planning, it has to meet the requirements of the master, who carries the final responsibility for the plan.",
      C: "The master may not do his own planning, as it is a task reserved for the navigating officers.",
      D: "Whoever prepares the plan takes final responsibility for it, the master being responsible only for its execution.",
      E: "Planning should be done by the pilot of the destination port, who knows the area best.",
    },
    correta: "B",
    explicacoes: {
      A: "Wrong. On most ships it is the second mate, and final responsibility always rests with the master (ch. 2, p. 14).",
      B: "Correct. Ch. 2, p. 14: “On most ships this will be the second mate…”; the plan must meet the requirements of the master “who carries the final responsibility for the plan”.",
      C: "Wrong. The book acknowledges that some masters may prefer to do their own planning (ch. 2, p. 14).",
      D: "Wrong. Final responsibility for the plan is the master's (ch. 2, p. 14).",
      E: "Wrong. The ship plans berth to berth, even for stages with a pilot (ch. 2, pp. 14-15).",
    },
  },
  {
    id: "btm-18",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 2 – Passage Appraisal",
    enunciado: "É comum que planos de derrota sejam feitos apenas de estação de praticagem a estação de praticagem. Sobre essa prática, de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "É a prática recomendada, pois nos trechos com Prático a responsabilidade pela segurança é inteiramente dele.",
      B: "É aceitável em áreas de praticagem obrigatória, mas não nas de praticagem facultativa.",
      C: "É necessário planejar de berço a berço, mesmo que se preveja um Prático conduzindo o navio em certos trechos, pois, segundo a Resolução IMO A.285(VIII), a presença do Prático não exime o oficial de quarto de seus deveres e obrigações com a segurança do navio.",
      D: "O plano deve começar e terminar no ponto de embarque do Prático, cabendo à praticagem fornecer o plano do trecho interno.",
      E: "Basta planejar o trecho com Prático quando o navio não possuir ECDIS.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. A presença do Prático não exime o OOW de seus deveres; por isso deve-se planejar de berço a berço (cap. 2, pp. 14-15).",
      B: "Errada. O livro não faz essa distinção; a exigência de planejar de berço a berço é geral (cap. 2, p. 15; ver também cap. 7, p. 56).",
      C: "Correta. Cap. 2, pp. 14-15: cita a Res. IMO A.285(VIII), Anexo A (v), e conclui que “it is necessary to plan from berth to berth even though it is anticipated that there will be a pilot conducting the vessel at certain stages”.",
      D: "Errada. O planejamento continua do mar ao berço, sendo o embarque e o monitoramento do Prático parte do plano (cap. 7, p. 55).",
      E: "Errada. O livro não condiciona o planejamento ao equipamento (cap. 2, p. 15).",
    },
  },
  {
    id: "btm-19",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 2 – Passage Appraisal",
    enunciado: "Regarding radio and local warnings and navigational hazard notes, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "A chart containing corrections is necessarily up to date with the latest corrections available.",
      B: "Radio warnings, including NAVTEX, need only be consulted at the execution stage, not at appraisal.",
      C: "Information on the World Wide Navigational Warning Services and transmitting stations is found in Admiralty List of Radio Signals Volume 5.",
      D: "The bridge team needs to be able to verify that corrections are up to date and relevant warnings noted; since charts containing corrections do not necessarily indicate whether they are the most up to date, a notebook entry enables this to be verified.",
      E: "Local information should be obtained only from the owners, never from the Harbour Authority.",
    },
    correta: "D",
    explicacoes: {
      A: "Wrong. “Charts containing corrections do not necessarily indicate whether they are the most up to date available” (ch. 2, p. 15).",
      B: "Wrong. The latest radio and local warnings “must always be made available to those responsible for appraisal and planning” (ch. 2, p. 13).",
      C: "Wrong. The reference is ALRS Vol. 3 (Maritime Safety Information Services); Vol. 5 covers GMDSS (ch. 2, pp. 12-13).",
      D: "Correct. Ch. 2, p. 15 (Navigational hazard notes): a notebook entry enables this detail to be verified (see Annex II of the book).",
      E: "Wrong. “Local information is often available from the Harbour Authority” (ch. 2, p. 13).",
    },
  },
  {
    id: "btm-20",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 2 – Passage Appraisal",
    enunciado: "Considere a passagem por um arquipélago e as condições impostas por armadores e afretadores. De acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "Em arquipélagos, deve-se sempre atravessar o estreito mais curto, sendo vedado contornar o arquipélago.",
      B: "Os armadores não podem restringir o uso de estreitos, por se tratar de decisão técnica do navegador.",
      C: "As distâncias mínimas da costa definidas por um Estado costeiro são apenas recomendações, que podem ser ignoradas pelo Comandante.",
      D: "Os afretadores podem exigir que o navio permaneça entre certas latitudes ou mantenha determinada velocidade, cabendo ao Comandante decidir se aceita, após o início do planejamento.",
      E: "Em arquipélagos, é necessário definir quais estreitos e passagens serão usados e se há exigência de praticagem; em certas circunstâncias, pode ser preferível desviar contornando o arquipélago.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. O livro admite que, em certas circunstâncias, é preferível contornar o arquipélago (cap. 2, p. 14).",
      B: "Errada. Os armadores podem ter áreas que preferem não usar, como certos estreitos de arquipélagos (cap. 2, p. 14).",
      C: "Errada. Em algumas áreas costeiras, as distâncias mínimas podem ser determinadas pelo Estado e devem ser observadas (cap. 2, p. 14; cap. 3, p. 21).",
      D: "Errada. Os afretadores podem fazer tais exigências, mas o Comandante deve especificar essas condições “before the planning starts” (cap. 2, p. 14).",
      E: "Correta. Cap. 2, p. 14: “In archipelagos, it will be necessary to determine which straits and passages are to be used and whether or not pilotage is required. Under certain circumstances it may be preferable to divert around an archipelago.”",
    },
  },
  {
    id: "btm-21",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 3 – Passage Planning",
    enunciado: "Regarding no-go areas in passage planning, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "No-go areas are the same for inward and outward passages, as they depend only on the chart.",
      B: "In general the line determining “no-go” will be not less than draught + 10%, which may be adequate where the sea is smooth but will require a considerably higher figure if the ship is liable to pitch, roll or squat.",
      C: "No-go areas should be cross-hatched so as to cover the whole area, including any navigation marks and conspicuous objects within it.",
      D: "In confined waters with a large tidal range, no-go areas are fixed and do not depend on the time of passage.",
      E: "In waters with a small tidal range, only charted depths of less than the draught are considered no-go, with no safety margin.",
    },
    correta: "B",
    explicacoes: {
      A: "Wrong. As they vary with draught, they “will not necessarily be the same for both inward and outward passages” (ch. 3, p. 16).",
      B: "Correct. Ch. 3, p. 16: “In general the line determining ‘no-go’ will be not less than draught + 10%”, adequate in smooth seas but requiring a considerably higher figure if the ship may pitch, roll or squat.",
      C: "Wrong. Care must be taken not to obliterate information such as a navigation mark or a conspicuous object (ch. 3, p. 16).",
      D: "Wrong. Where tidal height has a large influence, no-go areas vary according to the time of passage (ch. 3, p. 16).",
      E: "Wrong. They include charted depths of less than the draught “plus a safety margin” (ch. 3, p. 16).",
    },
  },
  {
    id: "btm-22",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 3 – Passage Planning",
    enunciado: "Quanto às margens de segurança (margins of safety) em torno das no-go areas, de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "Como regra geral, a margem de segurança garantirá que o navio permaneça em águas com profundidade maior que o calado + 20%, valor que pode ter de ser aumentado quando o levantamento for antigo, quando houver caturro ou balanço, possibilidade de squat ou aumento de calado ao passar para água doce.",
      B: "A margem de segurança é dispensável em navios grandes, pois a posição plotada corresponde a todo o casco.",
      C: "Os fatores para dimensionar a margem são apenas o calado e a velocidade do navio.",
      D: "As margens de segurança devem ser escolhidas sem relação com os sistemas de navegação em uso, para não sobrecarregar o OOW.",
      E: "A regra de calado + 20% é absoluta e não admite ajustes.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Cap. 3, p. 18: regra geral de calado + 20%, aumentada (1) com levantamento antigo ou não confiável, (2) com caturro/balanço, (3) com possibilidade de squat e (4) com aumento de calado ao passar para água doce.",
      B: "Errada. Em navios grandes, o fix representa só uma parte do passadiço; outra parte do navio pode já estar dentro da no-go area (cap. 3, p. 18).",
      C: "Errada. Os fatores citados são: dimensões do navio, precisão dos sistemas de navegação, correntes de maré e características de manobra (cap. 3, p. 18).",
      D: "Errada. As margens devem poder ser monitoradas facilmente e, para isso, relacionar-se a um dos sistemas em uso, como marcações de segurança ou parallel indexes (cap. 3, p. 18).",
      E: "Errada. O livro frisa que se trata “only a general rule” e que as circunstâncias podem exigir aumento considerável (cap. 3, p. 18).",
    },
  },
  {
    id: "btm-23",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 3 – Passage Planning",
    enunciado: "A ship with a draught of 8 metres plans to proceed along a coast that shelves, with offshore soundings increasing gradually. According to the distance-off guidelines given by Capt. A. J. Swift in Bridge Team Management (The Nautical Institute, 2nd ed.), the ship should pass outside the:",
    alternativas: {
      A: "5 metre contour.",
      B: "10 metre contour.",
      C: "15 metre contour.",
      D: "20 metre contour.",
      E: "200 metre line, mandatorily.",
    },
    correta: "D",
    explicacoes: {
      A: "Wrong. The 5 m contour is the guideline for draughts of less than 3 m (ch. 3, p. 21).",
      B: "Wrong. The 10 m contour is the guideline for draughts of 3-6 m (ch. 3, p. 21).",
      C: "Wrong. There is no such band in the book's guidelines (ch. 3, p. 21).",
      D: "Correct. Ch. 3, p. 21: “Vessel's draught 6-10 metres – pass outside 20 metre contour.”",
      E: "Wrong. The 200 m line is mentioned for ships with draught over 10 m, which must ensure sufficient UKC, exercising due caution within it (ch. 3, p. 21).",
    },
  },
  {
    id: "btm-24",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 3 – Passage Planning",
    enunciado: "Sobre a folga abaixo da quilha (UKC) e a janela de maré (tidal window), de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "A UKC reduzida não precisa ser indicada na carta, pois é calculada pelo OOW no momento da passagem.",
      B: "Quando a UKC for inferior a 10% do maior calado, ou a outro percentual acordado na avaliação, é essencial que o OOW saiba disso e esteja ciente de que pode ser preciso reduzir a velocidade para diminuir o squat.",
      C: "A tidal window é o período em que a corrente de maré é favorável à navegação, independentemente da altura da maré.",
      D: "Fora da tidal window, a área pode ser utilizada desde que com velocidade reduzida.",
      E: "A redução de velocidade aumenta o squat e, portanto, deve ser evitada em áreas de UKC reduzida.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. A UKC reduzida deve ser planejada e claramente indicada, e essas informações “need to be shown on the chart” (cap. 3, pp. 21-23).",
      B: "Correta. Cap. 3, pp. 21-23: com UKC menor que 10% do maior calado (ou outro percentual acordado), o OOW deve estar ciente e saber que a velocidade pode ter de ser reduzida para diminuir o squat.",
      C: "Errada. A tidal window é o período em que a maré atingiu a altura que garante UKC adequada (cap. 3, p. 23).",
      D: "Errada. Fora desse período, “the area must be considered no-go” (cap. 3, p. 23).",
      E: "Errada. É o contrário: reduz-se a velocidade para reduzir o squat (cap. 3, p. 23).",
    },
  },
  {
    id: "btm-25",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 3 – Passage Planning",
    enunciado: "Regarding course alterations and wheel over positions in confined waters, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "In confined waters, course alterations always coincide with the planned track intersections.",
      B: "When the pilot has the con, the wheel over position need not be shown on the chart, as it is determined by his experience.",
      C: "For large alterations of course the best cue is a near beam bearing; for small alterations, a parallel index parallel to the new track.",
      D: "Ship's officers should determine wheel over positions from the ship's manoeuvring data, mark them on the chart and choose suitable visual and radar cues; for large alterations the best cues are parallel indexes or visual bearings parallel to the new track.",
      E: "The wheel over should always be determined by distance run on the log, not by visual or radar cues.",
    },
    correta: "D",
    explicacoes: {
      A: "Wrong. That happens in the open sea on small-scale charts; in confined waters the ship must start turning at the wheel over position, some distance before the intersection (ch. 3, p. 23).",
      B: "Wrong. Even when the pilot has the con, the wheel over should be shown so the OOW is aware of its imminence; it is part of monitoring the pilot (ch. 3, p. 24).",
      C: "Wrong. Reversed: large alterations → parallel indexes or bearings parallel to the new track; small alterations → near beam bearing (ch. 3, p. 23).",
      D: "Correct. Ch. 3, p. 23: reproduces the book's guidance on wheel over positions and cues.",
      E: "Wrong. The book recommends visual and radar cues, such as a dead range or a bearing (ch. 3, pp. 23-24).",
    },
  },
  {
    id: "btm-26",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 3 – Passage Planning",
    enunciado: "Sobre a técnica de indexação paralela (Parallel Indexing – PI), de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "A PI só deve ser usada em visibilidade restrita, sendo desnecessário praticá-la com boa visibilidade.",
      B: "A PI é mais eficaz com o radar em movimento verdadeiro (true motion), proa para cima (head up).",
      C: "Um alvo radar fixo, como um farol ou um promontório, desloca-se aparentemente em linha paralela e oposta à derrota no fundo do próprio navio; qualquer tendência de desvio lateral aparece quando o alvo sai da linha paralela.",
      D: "A PI não serve para monitorar o wheel over, servindo apenas para verificar o desvio lateral.",
      E: "O PI planejado deve ser marcado na carta de forma destacada, sobrepondo-se às informações cartográficas.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. A PI é útil com visibilidade boa ou ruim, e é aconselhável praticá-la extensivamente com boa visibilidade antes de confiar totalmente nela com tempo fechado (cap. 3, p. 24).",
      B: "Errada. É mais eficaz com o radar em North up, relative motion, ship centred (cap. 3, p. 24).",
      C: "Correta. Cap. 3, p. 24: o alvo fixo desloca-se em linha paralela e oposta à derrota no fundo; o desvio lateral (por exemplo, por corrente de maré) aparece quando o alvo sai da linha paralela.",
      D: "Errada. A PI pode monitorar o wheel over, marcando-se a distância e a marcação do alvo nesse ponto e a nova derrota, o que permite uma contagem regressiva de distância (cap. 3, p. 24).",
      E: "Errada. É boa prática marcar o PI na carta “inconspicuously” (cap. 3, p. 24).",
    },
  },
  {
    id: "btm-27",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 3 – Passage Planning",
    tipo: "afirmativas",
    enunciado: `Consider the statements below on aborts and contingencies, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.):

I) The point of no return is the position where the ship enters water so narrow that there is no room to turn, or where it is not possible to retrace the track due to a falling tide and insufficient UKC.
II) The position of the abort point is fixed and independent of speed, turning circle or stream direction.
III) Reasons for aborting include deviation from the approach line, machinery or instrument failure, non-availability of tugs or berth, and sudden changes in weather.
IV) Contingency planning includes alternative routes, safe anchorages, waiting areas and emergency berths, which must be clearly shown on the chart.

Choose the correct option:`,
    alternativas: {
      A: "Only statements I) and II) are true.",
      B: "Only statements II), III) and IV) are true.",
      C: "Only statements I), III) and IV) are true.",
      D: "Only statements III) and IV) are true.",
      E: "Statements I), II), III) and IV) are true.",
    },
    correta: "C",
    comentario: `I) True — ch. 3, p. 27: definition of the point of no return.
II) False — ch. 3, p. 27: “The position of the abort point will vary with the circumstances prevailing, e.g. water availability, speed, turning circle, stream direction etc.” and must be clearly shown, as must a subsequent planned track to safe water.
III) True — ch. 3, p. 27: reasons listed in the book, together with dangerous situations ashore or in the harbour and any situation where it is deemed unsafe to proceed.
IV) True — ch. 3, pp. 27-28: contingency planning includes alternative routes, safe anchorages, waiting areas and emergency berths, clearly shown so the OOW has action instantly available.`,
  },
  {
    id: "btm-28",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 3 – Passage Planning",
    enunciado: "Sobre a frequência e a regularidade do posicionamento (fix frequency / fix regularity) e o uso de auxílios flutuantes, de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "O posicionamento deve ser feito em intervalos tais que o navio não possa entrar em perigo entre dois fixes; se não for possível plotar nessa frequência (intervalos menores que três minutos podem ser muito exigentes), devem-se considerar métodos primários alternativos, como a indexação paralela.",
      B: "Os fixes devem ser feitos quando o OOW julgar conveniente, sem frequência predeterminada, para não sobrecarregá-lo.",
      C: "As boias são os auxílios preferenciais para o posicionamento, por estarem mais próximas do canal.",
      D: "Ao se aproximar de um wheel over crítico, o OOW deve manter rigorosamente a frequência de fixes, mesmo que isso o impeça de acompanhar a guinada.",
      E: "A frequência de posicionamento é a mesma em mar aberto e próximo a perigos, para manter a rotina do quarto.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Cap. 3, p. 30: o fix deve ter frequência tal que o navio não possa entrar em perigo entre fixes; intervalos menores que três minutos podem ser muito exigentes, e então devem-se considerar métodos alternativos, como o Parallel Indexing.",
      B: "Errada. É boa prática garantir que os fixes sejam feitos na frequência estabelecida, “not as and when the OOW thinks fit” (cap. 3, p. 31).",
      C: "Errada. Por opção, auxílios flutuantes não devem ser usados, pois podem não estar na posição cartografada; se usados, sua posição deve ser verificada antes (cap. 3, p. 30).",
      D: "Errada. Nesse caso, a posição deve ser obtida imediatamente antes da guinada e, de novo, assim que possível após concluí-la (cap. 3, p. 31).",
      E: "Errada. Um navio perto de perigos precisa de fixes mais frequentes que um em mar aberto (cap. 3, p. 30).",
    },
  },
  {
    id: "btm-29",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 3 – Passage Planning",
    enunciado: "Regarding transits, head marks and clearing bearings, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "For extreme accuracy of a transit, the distance between the observer and the nearer object should be at least ten times the distance between the objects.",
      B: "A head mark may be monitored by relative bearing, since the ship must head directly at it.",
      C: "Observing clearing bearings and clearing marks constitutes fixing the ship's position.",
      D: "A head mark can only be monitored by a compass bearing, since with a relative bearing a vessel can actually circle a target on the same relative bearing; the ship need not head directly at the mark, and its head may be offset for tide or leeway.",
      E: "Clearing bearings are shown on the chart as “NMT” for the lower limit and “NLT” for the upper limit.",
    },
    correta: "D",
    explicacoes: {
      A: "Wrong. For extreme accuracy, the distance from the observer to the nearer object should be no more than three times the distance between the objects (ch. 3, p. 31).",
      B: "Wrong. A relative bearing can be completely misleading, and the ship need not head directly at the mark (ch. 3, p. 33).",
      C: "Wrong. Observing clearing bearings and clearing marks “cannot be considered to be ‘fixing’ the ship”, but helps ensure the ship is not standing into danger (ch. 3, p. 33).",
      D: "Correct. Ch. 3, p. 33 (Head Mark): monitored by compass bearing, corrected for errors and preferably taken with a centre line repeater; the ship's head may be offset for tide or leeway.",
      E: "Wrong. It is the opposite: NLT (not less than) for the lower limit and NMT (not more than) for the upper, e.g. NLT 028°T and NMT 042°T (ch. 3, p. 33).",
    },
  },
  {
    id: "btm-30",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 3 – Passage Planning",
    enunciado: "Sobre o alcance das luzes (range of lights) e a escolha dos faróis de aterragem (landfall lights), de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "O alcance indicado na carta ao lado do símbolo do farol é sempre o alcance geográfico, em todos os países.",
      B: "O alcance luminoso depende da altura da luz e da elevação do olho do observador.",
      C: "O alcance nominal é o alcance luminoso com visibilidade meteorológica de 10 milhas; alguns países, como o Japão, cartografam o alcance geográfico, e outros, como o Brasil, o maior entre o geográfico e o nominal.",
      D: "No planejamento da aterragem, deve-se adotar como alcance esperado o maior entre o alcance nominal e o geográfico.",
      E: "Qualquer farol que apareça no horizonte pode ser usado para uma posição aproximada pela distância de surgimento, independentemente da relação entre seus alcances luminoso e geográfico.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. O alcance mostrado é geralmente o nominal, mas isso “is not invariable”; cabe ao navegador saber qual alcance está indicado (cap. 3, p. 36).",
      B: "Errada. O alcance luminoso depende da intensidade da luz e da visibilidade, sem considerar alturas; quem depende das alturas é o alcance geográfico (cap. 3, pp. 33 e 36).",
      C: "Correta. Cap. 3, p. 36: definição do nominal range e exemplos do Japão (geográfico) e do Brasil (o maior entre geográfico e nominal).",
      D: "Errada. Compara-se o alcance nominal com o geográfico e escolhe-se o menor dos dois (cap. 3, p. 36).",
      E: "Errada. Só os faróis cujo alcance luminoso excede o geográfico podem ser considerados para uma posição aproximada (cap. 3, p. 36).",
    },
  },
  {
    id: "btm-31",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 4 – Executing the Passage/Voyage Plan",
    enunciado: "Once the plan has been made and approved, the tactics to accomplish it must be agreed. According to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), these tactics should include:",
    alternativas: {
      A: "only the ETA at destination, since all other times follow automatically from the service speed.",
      B: "ETAs at critical points to take advantage of favourable tidal streams, ETAs at critical points where a daylight passage or the sun behind the ship is preferable, traffic conditions at focal points, and the ETA at destination.",
      C: "the choice of radar targets and landfall lights, to be made only at the time of execution.",
      D: "ETAs that always ensure early arrival at destination, to build up a time reserve.",
      E: "the definition of no-go areas and margins of safety, which can only be drawn once the time of passage is known.",
    },
    correta: "B",
    explicacoes: {
      A: "Wrong. The book lists several ETAs and conditions, not only the destination ETA (ch. 4, p. 38).",
      B: "Correct. Ch. 4, p. 38: ETAs for Tide, ETA for Daylight (or with the sun behind the ship), Traffic Conditions at focal points and Destination ETA.",
      C: "Wrong. Radar targets and lights are selected at the planning stage (ch. 3, p. 30).",
      D: "Wrong. The book highlights the destination ETA particularly “where there may be no advantage to be gained by early arrival”, or where pilot boarding time has been confirmed (ch. 4, p. 38).",
      E: "Wrong. No-go areas and margins of safety are defined at the planning stage (ch. 3).",
    },
  },
  {
    id: "btm-32",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 4 – Executing the Passage/Voyage Plan",
    enunciado: "Quanto à corrente de maré (tidal streams) na execução do plano, de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "A informação de corrente de maré não pode ser incluída no plano, pois só é conhecida durante a passagem.",
      B: "Os rumos a governar devem ser calculados só depois de o navio ser desviado pela corrente.",
      C: "Idealmente, os rumos a governar devem ser calculados antes do trânsito; na prática, porém, a adesão estrita à derrota planejada compensa automaticamente as correntes de maré.",
      D: "A informação de correntes oceânicas não deve ser mostrada na carta, para evitar poluí-la.",
      E: "As correntes de maré só devem ser consideradas em navios com velocidade inferior a 10 nós.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. A informação, obtida da carta ou dos atlas de correntes de maré, pode ser incluída quando o horário do trânsito for conhecido (cap. 4, p. 38).",
      B: "Errada. Idealmente, os rumos são calculados antes do trânsito (cap. 4, p. 38; cap. 3, p. 23).",
      C: "Correta. Cap. 4, p. 38: “Ideally, courses to steer should be calculated prior to making the transit, though in fact, strict adherence to the planned track will automatically compensate for tidal streams.”",
      D: "Errada. “Current information can also be obtained and shown on the chart” (cap. 4, p. 38).",
      E: "Errada. O livro não estabelece esse limite (cap. 4, p. 38).",
    },
  },
  {
    id: "btm-33",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 4 – Executing the Passage/Voyage Plan",
    enunciado: "According to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), it must always be borne in mind that safe execution of the passage may only be achieved by modification of the plan when:",
    alternativas: {
      A: "the master wishes to change the route out of personal preference, without informing the team.",
      B: "the pilot boards, since the ship's plan ceases to be valid from that moment.",
      C: "the ship is ahead of its ETA, in any circumstances.",
      D: "navigational equipment becomes unreliable or inaccurate, or time changes have to be made, e.g. delayed departure.",
      E: "the OOW identifies a shorter route, being free to alter it on his own.",
    },
    correta: "D",
    explicacoes: {
      A: "Wrong. Plan changes require the master's agreement and all team members must be advised (ch. 3, p. 37).",
      B: "Wrong. Planning continues from sea to berth and the pilot is monitored against the plan (ch. 7, p. 55).",
      C: "Wrong. That is not the criterion given in the book (ch. 4, p. 38).",
      D: "Correct. Ch. 4, p. 38: “in the case of navigational equipment becoming unreliable or inaccurate or time changes having to be made e.g. delayed departure.”",
      E: "Wrong. Whoever changes the plan must ensure the master's agreement and advise the team (ch. 3, p. 37).",
    },
  },
  {
    id: "btm-34",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 4 – Executing the Passage/Voyage Plan",
    tipo: "afirmativas",
    enunciado: `Para executar o plano com segurança, pode ser necessário gerenciar os riscos com pessoal adicional (additional personnel), sabendo em que posições será preciso tomar certas providências. De acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), analise as afirmativas:

I) Chamar o Comandante ao passadiço em situações de rotina, como aproximação da costa, passagem por águas restritas e aproximação da estação de praticagem.
II) Passar a praça de máquinas de desguarnecida (unattended) para guarnecida (manned).
III) Chamar ao passadiço um oficial habilitado adicional.
IV) Disponibilizar pessoal, além dos quartistas, para tarefas de convés, como preparar a escada de prático, aprontar âncoras, equipamentos de atracação e receber rebocadores.

Assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e III) são verdadeiras.",
      B: "Apenas as afirmativas II) e IV) são verdadeiras.",
      C: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      D: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      E: "As afirmativas I), II), III) e IV) são verdadeiras.",
    },
    correta: "E",
    comentario: `I) Verdadeira — cap. 4, p. 38, item 1.
II) Verdadeira — cap. 4, p. 38, item 2 (“Change from unattended to manned machinery space”).
III) Verdadeira — cap. 4, p. 38, item 3 (“Call an extra certificated officer to the bridge”).
IV) Verdadeira — cap. 4, p. 39, item 5. O item 4 trata ainda do pessoal adicional para tarefas de passadiço, como guarnecer o leme e fazer a vigilância.`,
  },
  {
    id: "btm-35",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 4 – Executing the Passage/Voyage Plan",
    enunciado: "Regarding briefing before and during the voyage, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "Briefing is carried out only once, on leaving port, and need not be updated.",
      B: "Briefing serves only to pass on orders; the crew may not query or comment on the plan.",
      C: "Variations from the routine running of the ship, such as doubling of watches or anchor party requirements, need not be specifically advised to involved personnel, as night orders suffice.",
      D: "Briefing must be carried out exclusively by the chief engineer.",
      E: "Briefing may take place over a considerable period of time, requires frequent updating and re-briefing at different stages of the voyage; it makes individuals aware of their own part in the plan and contributes to their work satisfaction.",
    },
    correta: "E",
    explicacoes: {
      A: "Wrong. Briefing requires frequent updating and different stages must be re-briefed (ch. 4, p. 39).",
      B: "Wrong. Briefing gives personnel the opportunity to query or comment on any part of the plan they do not fully understand (ch. 4, p. 39).",
      C: "Wrong. Such variations “must be specifically advised to involved personnel, either by the master or the navigator” (ch. 4, p. 39).",
      D: "Wrong. The book mentions the master or the navigator (ch. 4, p. 39).",
      E: "Correct. Ch. 4, p. 39: reproduces the guidance on briefing, including its contribution to work satisfaction.",
    },
  },
  {
    id: "btm-36",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 4 – Executing the Passage/Voyage Plan",
    enunciado: "O navio irá transitar por um estreito de tráfego intenso logo após a saída do porto. Quanto à fadiga (fatigue), de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "O Comandante deve garantir a disponibilidade de pessoal descansado, liberando os quartistas de suas funções com bastante antecedência para que possam descansar; isso pode exigir alterar, estender ou encurtar quartos, a critério do Comandante, que não deve hesitar em fazê-lo.",
      B: "Os horários de quarto são fixos e não podem ser alterados, mesmo em situações de alto risco.",
      C: "A gestão da fadiga é responsabilidade exclusiva de cada tripulante, sem participação do Comandante.",
      D: "Só os oficiais de náutica devem ser liberados para descanso; os demais quartistas não são considerados.",
      E: "A fadiga só precisa ser considerada durante a passagem, nunca antes do seu início.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Cap. 4, p. 39: o Comandante deve assegurar pessoal descansado em situações como saída de porto, tráfego intenso, mau tempo ou trânsito de estreito; as mudanças nos quartos ficam a seu critério, “and he should not hesitate to make such changes”.",
      B: "Errada. O livro admite alterar, estender ou encurtar quartos (cap. 4, p. 39).",
      C: "Errada. Cabe ao Comandante garantir a disponibilidade de pessoal descansado (cap. 4, p. 39).",
      D: "Errada. O livro fala em “watchkeepers of all descriptions” (cap. 4, p. 39).",
      E: "Errada. A medida se aplica “prior to the commencement of the passage, and in certain cases, during the passage” (cap. 4, p. 39).",
    },
  },
  {
    id: "btm-37",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 4 – Executing the Passage/Voyage Plan",
    enunciado: "Regarding bridge preparation for the voyage, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "Bridge preparation is the master's task and must not be delegated.",
      B: "The use of a checklist is discouraged, as it makes the task mechanical.",
      C: "It is good practice to keep several charts on the chart table at the same time, to make transferring information between them easier.",
      D: "Preparation is normally the task of a junior officer and is best achieved with a checklist, care being taken that items are not just ticked without the actual task being done.",
      E: "Since the navigator has already prepared the passage plan, there is no need to confirm that it and the supporting information are available.",
    },
    correta: "D",
    explicacoes: {
      A: "Wrong. “This will normally be the task of a junior officer who will prepare the bridge for sea” (ch. 4, p. 39).",
      B: "Wrong. Routine tasks “are best achieved by the use of a checklist” (ch. 4, p. 39).",
      C: "Wrong. It is bad practice to have more than one chart on the table at a time, as information transferred from one to the other may not be correct (ch. 4, p. 40).",
      D: "Correct. Ch. 4, p. 39: preparation is normally done by a junior officer using a checklist, ensuring items are not “ticked without the actual task being done”.",
      E: "Wrong. Even if the navigator prepared them, “their readiness should still be confirmed” (ch. 4, p. 39).",
    },
  },
  {
    id: "btm-38",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 4 – Executing the Passage/Voyage Plan",
    enunciado: "Na lista de preparação do passadiço apresentada por A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), o último item, a ser cumprido após verificar que não há informação nova relevante no Telex, Fax ou Navtex, é:",
    alternativas: {
      A: "testar o apito.",
      B: "ligar e sintonizar os radares.",
      C: "informar ao Comandante que o passadiço está pronto para o mar.",
      D: "sincronizar os relógios e os equipamentos de registro.",
      E: "inserir os dados do navio no AIS.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Testar o apito é o item 13 da lista (cap. 4, p. 40).",
      B: "Errada. Ligar e sintonizar os radares, após verificar que as antenas estão livres, é o item 10 (cap. 4, p. 40).",
      C: "Correta. Cap. 4, p. 40, item 18: “After ensuring that there is no relevant new information on the Telex, Fax or Navtex advising the master that the bridge is ready for sea.”",
      D: "Errada. A sincronização dos relógios e equipamentos de registro é o item 15 (cap. 4, p. 40).",
      E: "Errada. A inserção dos dados no AIS é o item 17 (cap. 4, p. 40).",
    },
  },
  {
    id: "btm-39",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 4 – Executing the Passage/Voyage Plan",
    tipo: "afirmativas",
    enunciado: `Consider the statements below on bridge preparation, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.):

I) It should be confirmed that the master gyro is fully operational and correct and the repeaters aligned; the magnetic compass should also be checked.
II) Radars should be switched on and tuned only after ensuring that the scanners are clear.
III) The list given in the book is complete and mandatory, and individual ships should not add their own specific checks.
IV) A modified version of the list should also be carried out when approaching port or any area where other than routine watchkeeping may occur.

Choose the correct option:`,
    alternativas: {
      A: "Only statements I), II) and IV) are true.",
      B: "Only statements I) and II) are true.",
      C: "Only statements II), III) and IV) are true.",
      D: "Only statements I) and III) are true.",
      E: "Only statements III) and IV) are true.",
    },
    correta: "A",
    comentario: `I) True — ch. 4, p. 40, item 5.
II) True — ch. 4, p. 40, item 10 (“After ensuring that the scanners are clear, switching on and tuning radars…”).
III) False — ch. 4, p. 40: “The list above is only a general guide. Each ship will have its own specific checks that have to be included.”
IV) True — ch. 4, p. 40: “A modified version of the above should also be carried out when approaching port or any area where other than routine watchkeeping may occur.”`,
  },
  {
    id: "btm-40",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 4 – Executing the Passage/Voyage Plan",
    enunciado: "Na preparação do passadiço, de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), também é correto:",
    alternativas: {
      A: "desligar os registradores de rumo e de movimento de máquinas para poupar papel durante a saída do porto.",
      B: "testar os equipamentos de controle, como telégrafos, combinadores, impelidores laterais (thrusters) e máquina do leme, e os equipamentos de comunicação internos (telefones, rádios portáteis) e externos (VHF, MF, NAVTEX, INMARSAT e GMDSS).",
      C: "manter desligados os equipamentos eletrônicos de navegação até a passagem pelo primeiro waypoint.",
      D: "verificar as luzes de navegação apenas ao anoitecer, por não fazerem parte da preparação para o mar.",
      E: "manter as janelas fechadas e os limpadores desligados até que haja chuva, para evitar desgaste.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Deve-se confirmar que os equipamentos de monitoramento e registro estão operando e trocar o papel, se necessário (cap. 4, p. 40, item 4).",
      B: "Correta. Cap. 4, p. 40, itens 11 e 12: teste dos equipamentos de controle e de comunicações internas e externas.",
      C: "Errada. Deve-se ligar os equipamentos eletrônicos de navegação que estavam desligados e confirmar o modo de operação e a posição (cap. 4, p. 40, item 8).",
      D: "Errada. Verificar as luzes de navegação e de sinalização é o item 7 da preparação (cap. 4, p. 40).",
      E: "Errada. Deve-se garantir que as clear view screens e os limpadores estejam operando e que as janelas estejam limpas (cap. 4, p. 40, item 14).",
    },
  },
  {
    id: "btm-41",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 5 – Monitoring the Ship's Progress",
    enunciado: "Regarding monitoring the ship's progress, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "Monitoring is the master's duty, the OOW merely recording positions.",
      B: "Monitoring consists only of fixing the ship's position; analysis of the results is left to the navigator at a later time.",
      C: "When another officer has the con, the OOW is relieved of monitoring the track.",
      D: "Monitoring is ensuring that the ship is following the pre-determined passage plan and is a primary function of the OOW, who may be alone, assisted by other personnel, or acting as back-up and information source to another officer having the con; it consists of following a series of functions, analysing the results and taking action based on that analysis.",
      E: "Since every fix results only in a position, the method used and how the information is used are irrelevant.",
    },
    correta: "D",
    explicacoes: {
      A: "Wrong. Monitoring is “a primary function of the Officer of the Watch” (ch. 5, p. 41).",
      B: "Wrong. Monitoring includes analysing the results and taking action based on such analysis (ch. 5, p. 41).",
      C: "Wrong. The book expressly mentions the OOW “acting as back up and information source to another officer having the con” (ch. 5, p. 41).",
      D: "Correct. Ch. 5, p. 41 (Introduction): reproduces the definition and the situations in which the OOW monitors.",
      E: "Wrong. Although every fix yields only a position, “it is how this information is used that is important” (ch. 5, p. 41).",
    },
  },
  {
    id: "btm-42",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 5 – Monitoring the Ship's Progress",
    enunciado: "Quanto ao posicionamento por marcações visuais e outros métodos, de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "Duas linhas de posição são o mínimo necessário para garantir a precisão de um fix visual.",
      B: "Não é aceitável combinar marcações visuais com distâncias radar no mesmo fix.",
      C: "Três linhas de posição são o mínimo necessário para garantir a precisão; com visibilidade ruim ou falta de objetos definidos, podem-se incluir distâncias radar, sendo aceitável uma combinação de marcações visuais ou radar com distâncias radar.",
      D: "A posição por marcações sucessivas (running fix) é o método mais preciso, por não depender de navegação estimada.",
      E: "Os sistemas eletrônicos de posicionamento são infalíveis, dispensando o conhecimento de seus princípios e falhas pelo operador.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. “Three position lines are the minimum required to ensure accuracy” (cap. 5, p. 41).",
      B: "Errada. “In any case a mixture of visual or radar bearings and radar ranges is acceptable” (cap. 5, p. 41).",
      C: "Correta. Cap. 5, p. 41 (Visual Bearings): reprodução das orientações do livro.",
      D: "Errada. Os running fixes “may be inaccurate as they depend on an element of DR” e são pouco usados em navios modernos (cap. 5, p. 41).",
      E: "Errada. Embora pareçam infalíveis, o operador precisa entender os princípios e as falhas do sistema para evitar uma falsa sensação de segurança (cap. 5, p. 41).",
    },
  },
  {
    id: "btm-43",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 5 – Monitoring the Ship's Progress",
    enunciado: "While fixing at regular intervals, the OOW finds that the new fix does not coincide with the Estimated Position (EP) he had worked out. According to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), his first action should be to:",
    alternativas: {
      A: "alter course immediately to compensate for the difference.",
      B: "check the EP and then the fix; if both are correct, something is influencing the ship.",
      C: "attribute the difference to the tidal stream and carry on.",
      D: "call the chief engineer to check the revolutions.",
      E: "disregard the fix and wait for the next one, since a single discrepancy is not significant.",
    },
    correta: "B",
    explicacoes: {
      A: "Wrong. Before acting, the cause must be identified, starting by checking the EP and the fix (ch. 5, p. 42).",
      B: "Correct. Ch. 5, p. 42: “The first action is to check the EP, then check the fix.” If both are correct, check the course steered and engine revolutions; if these are in order, an external influence (wind or tidal stream) is affecting the ship.",
      C: "Wrong. The tidal stream is only one possible cause, examined after checking EP, fix, course and revolutions (ch. 5, p. 42).",
      D: "Wrong. Checking revolutions comes after checking the EP and the fix (ch. 5, p. 42).",
      E: "Wrong. The discrepancy shows that “something is either wrong with the obtained position or some external influence has affected the ship”, and the OOW can act immediately (ch. 5, p. 42).",
    },
  },
  {
    id: "btm-44",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 5 – Monitoring the Ship's Progress",
    enunciado: "Sobre as sondagens no momento do fix e o erro de afastamento lateral da derrota (cross track error), de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "É boa prática observar o ecobatímetro ao fazer o fix e anotar a leitura na carta ao lado da posição; se não coincidir com o esperado, a carta pode estar errada ou o navio pode estar indo para o perigo. Exceto para evitar um perigo não planejado, raramente se justifica não corrigir o desvio, e, ao retornar à derrota, pode ser necessário manter parte da correção.",
      B: "A leitura do ecobatímetro só deve ser anotada quando a profundidade for menor que o calado + 20%.",
      C: "Uma vez de volta à derrota, deve-se retornar exatamente ao rumo original, retirando toda a correção aplicada.",
      D: "Pequenos desvios da derrota devem ser tolerados sempre que houver água suficiente, sem necessidade de correção.",
      E: "O desvio da derrota só precisa ser corrigido se o navio estiver atrasado em relação ao ETA no próximo waypoint.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Cap. 5, p. 42 (Soundings e Cross Track Error): reprodução das orientações do livro, inclusive a de que pode ser preciso manter parte da correção para compensar a causa do desvio.",
      B: "Errada. O livro recomenda observar o ecobatímetro a cada fix, sem esse limite (cap. 5, p. 42).",
      C: "Errada. Pode ser necessário “leave some of the course correction on in order to compensate the cause of the earlier deviation” (cap. 5, p. 42).",
      D: "Errada. “There is seldom justification to not correct the deviation and get the ship back onto the planned track” (cap. 5, p. 42).",
      E: "Errada. O critério do livro é se o desvio põe o navio em perigo e a necessidade de voltar à derrota, não o ETA (cap. 5, p. 42).",
    },
  },
  {
    id: "btm-45",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 5 – Monitoring the Ship's Progress",
    enunciado: "In an area of heavy traffic close to dangers, a power-driven vessel required to keep out of the way of another must leave the planned track. According to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "Maintaining the planned track takes priority over the COLREGs, as the plan has already allowed for traffic.",
      B: "The ship must always reduce speed, altering course off the planned track being forbidden.",
      C: "The person having the con must hold a delicate balance between planned track maintenance and other ship avoidance; the priority is to avoid collision, but not at the expense of grounding.",
      D: "The priority is always to avoid grounding, so the give-way vessel may keep her course and speed.",
      E: "In non-navigational emergencies, the response to the emergency should dominate the team's attention, even if it takes the ship into areas of danger.",
    },
    correta: "C",
    explicacoes: {
      A: "Wrong. “Irrespective of the planned passage, no ship can avoid conforming with the requirements of the Rule of the Road” (ch. 5, p. 42).",
      B: "Wrong. Rule 8 allows altering course or, if impossible, reducing speed, or both; proper planning ensures such action can always be taken (ch. 5, pp. 42-43).",
      C: "Correct. Ch. 5, p. 43: “The priority will be to avoid collision, but not at the expense of grounding.”",
      D: "Wrong. Under Rule 16, the give-way vessel shall take early and substantial action to keep clear (ch. 5, p. 42).",
      E: "Wrong. The team must never allow the reaction to an emergency to so dominate their response that the ship is put into a hazardous situation (ch. 5, p. 43).",
    },
  },
  {
    id: "btm-46",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 5 – Monitoring the Ship's Progress",
    tipo: "afirmativas",
    enunciado: `Analise as afirmativas abaixo sobre o conceito de vigilância (lookout) em seu sentido mais amplo, de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.):

I) A cena visual é a cena real, e não uma versão eletrônica da realidade; o OOW que observa frequentemente o exterior terá melhor compreensão do mundo ao seu redor.
II) A observação visual das características das luzes e de seus períodos é a única forma de identificá-las com certeza.
III) A vigilância inclui o monitoramento rotineiro dos sistemas de controle e alarme, como a comparação regular entre a agulha padrão e a giro e a verificação do rumo governado.
IV) O ecobatímetro e o radar são meios únicos de navegação, que dispensam a vigilância visual em boa visibilidade.

Assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e II) são verdadeiras.",
      B: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      C: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      D: "Apenas as afirmativas I) e IV) são verdadeiras.",
      E: "Apenas as afirmativas III) e IV) são verdadeiras.",
    },
    correta: "B",
    comentario: `I) Verdadeira — cap. 5, p. 44, item 1: “the visual scene is the real scene not an electronic version of reality”.
II) Verdadeira — cap. 5, p. 44, item 4: a observação visual das características e dos períodos das luzes “is the only way of positively identifying them”.
III) Verdadeira — cap. 5, p. 44, item 5.
IV) Falsa — cap. 5, p. 44, item 6: os auxílios eletrônicos não devem ser ignorados, mas “echo sounders, radars etc. are aids to navigation, not merely single means of navigation”.`,
  },
  {
    id: "btm-47",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 5 – Monitoring the Ship's Progress",
    enunciado: `Navigating in a channel without leading lines, the OOW monitors the track using a head mark. The required bearing is 045° and the observed bearing is 048°, the ship being 4 miles from the mark. Using the rule of thumb given by Capt. A. J. Swift in Bridge Team Management (The Nautical Institute, 2nd ed.),

distance off track (cables) = (required brg ~ observed brg) × distance from object (miles) ÷ 6,

the ship is off track by approximately:`,
    alternativas: {
      A: "0.5 cable.",
      B: "1 cable.",
      C: "2 cables.",
      D: "3 cables.",
      E: "12 cables.",
    },
    correta: "C",
    explicacoes: {
      A: "Wrong. Not consistent with the formula: 3 × 4 ÷ 6 = 2 cables (ch. 5, p. 45).",
      B: "Wrong. That would be the result with a 1.5° difference or a 2-mile distance (ch. 5, p. 45).",
      C: "Correct. Bearing difference = 3°; 3 × 4 ÷ 6 = 2 cables (ch. 5, p. 45, Natural Leading Lines).",
      D: "Wrong. 3 × 4 = 12, which must be divided by 6, not by 4 (ch. 5, p. 45).",
      E: "Wrong. 12 is the product without dividing by 6 (ch. 5, p. 45).",
    },
  },
  {
    id: "btm-48",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 5 – Monitoring the Ship's Progress",
    enunciado: "Sobre os setores de luz (light sectors) e as distâncias de surgimento e desaparecimento de luzes (rising/dipping distances), de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "Os setores de luz não têm utilidade para o monitoramento, servindo apenas para identificar o farol.",
      B: "As distâncias de surgimento e desaparecimento constituem fixes precisos e dispensam outros métodos.",
      C: "Os setores de luz se tornam mais nítidos em tempo frio com gelo, o que aumenta sua confiabilidade nessas condições.",
      D: "Observar as distâncias de surgimento e desaparecimento de luzes potentes, marcando-as na carta com a marcação observada, só é útil em navegação oceânica.",
      E: "A mudança de cor dos setores pode indicar que o navio está indo para o perigo e, às vezes, a transição oscilante de setor pode ser usada praticamente como uma marcação; em tempo com gelo, porém, os setores podem ficar indistintos.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. As cores dos setores podem ser usadas com vantagem pelo OOW e indicar que o navio está indo para o perigo (cap. 5, p. 45).",
      B: "Errada. As dipping distances, embora não sejam um fix preciso, alertam o OOW de que se aproxima do perigo (cap. 3, p. 33; cap. 5, p. 45).",
      C: "Errada. É o contrário: “Care needs to be taken in icy weather, as sectors can become indistinct” (cap. 5, p. 45).",
      D: "Errada. A técnica é citada para a aterragem ou ao navegar ao longo da costa (cap. 5, p. 45).",
      E: "Correta. Cap. 5, p. 45 (Light Sectors): reprodução das orientações do livro.",
    },
  },
  {
    id: "btm-49",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 5 – Monitoring the Ship's Progress",
    enunciado: "A ship has two independent GPS receivers, both showing the same position. According to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "Agreement between the two receivers confirms the position, making other means of checking unnecessary.",
      B: "Separate GPS systems cannot be relied on to check one another, as they may suffer source errors from the same satellite; the prudent navigator will check the position by another independent means, even if only DR, and in coastal waters an excellent way of confirming the GPS is to operate a parallel index concurrently.",
      C: "Since all charts have been updated to the GPS datum, there is no risk when making a landfall or changing charts.",
      D: "Integrated navigation systems always give a clear alarm in case of failure and may be considered failsafe.",
      E: "The navigator takes part in the construction of a GPS fix and can therefore rely on it entirely.",
    },
    correta: "B",
    explicacoes: {
      A: "Wrong. Even ships with two or more receivers can experience source errors from the same satellite; separate GPS systems cannot check one another (ch. 5, p. 46).",
      B: "Correct. Ch. 5, p. 46: reproduces the guidance on checking GPS by independent means (DR, EP, radar, visual fixing and parallel indexing).",
      C: "Wrong. Many charts show the land in the wrong position; great care must be taken at landfall and when changing charts (ch. 5, p. 46).",
      D: "Wrong. Failed electronics may not be self-correcting nor give an obvious warning; the book cites the Royal Majesty (ch. 5, p. 46).",
      E: "Wrong. The navigator “has had no part in the construction of a GPS fix but is merely an observer” (ch. 5, p. 46).",
    },
  },
  {
    id: "btm-50",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 5 – Monitoring the Ship's Progress",
    enunciado: "De acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), os princípios que também devem ser aplicados à navegação por satélite, para evitar riscos aleatórios, são:",
    alternativas: {
      A: "(1) o GPS é o método primário em todas as fases; (2) o radar é o secundário; (3) a carta é apenas referência; (4) o ECDIS dispensa o fix visual.",
      B: "(1) bom planejamento é essencial; (2) o navio não deve ser posto em risco pelo erro de uma só pessoa; (3) o navio não deve ser posto em risco por falha de equipamento; (4) a posição do navio deve estar sempre corretamente relacionada à terra.",
      C: "(1) redundância de receptores; (2) atualização do almanaque; (3) uso de DGPS; (4) registro da posição a cada hora.",
      D: "(1) confiança no equipamento; (2) automação do governo; (3) redução da tripulação de quarto; (4) uso do piloto automático em águas restritas.",
      E: "(1) bom planejamento é essencial; (2) o GPS dispensa a vigilância visual; (3) a posição eletrônica prevalece sobre a visual; (4) a carta deve ser ajustada à posição do GPS.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. O livro não estabelece esses princípios (cap. 5, p. 46).",
      B: "Correta. Cap. 5, p. 46: Principles 1 a 4, conforme apresentados pelo autor.",
      C: "Errada. Não são os princípios enunciados no livro (cap. 5, p. 46).",
      D: "Errada. Esses itens contrariam a filosofia do livro (cap. 5, p. 46).",
      E: "Errada. Só o primeiro item está correto; os demais contrariam o livro, que exige relacionar corretamente a posição à terra e verificá-la por meios independentes (cap. 5, p. 46).",
    },
  },
  {
    id: "btm-51",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 6 – Teamwork",
    enunciado: "Regarding the OOW acting as sole lookout, under IMO Resolution 285 as quoted by Capt. A. J. Swift in Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "The OOW may never be the sole lookout, under any circumstances.",
      B: "The OOW may be the sole lookout at night, provided the radar is operating.",
      C: "There may be circumstances in which the OOW can safely be the sole lookout in daylight; he must then not hesitate to summon assistance to the bridge and, when for any reason he cannot give his undivided attention to the lookout, such assistance must be immediately available.",
      D: "When the OOW is the sole lookout, the uncertificated watchstander should remain off duty in his cabin.",
      E: "An OOW acting as sole lookout is exempt from following the master's standing orders.",
    },
    correta: "C",
    explicacoes: {
      A: "Wrong. The resolution concedes that “There may be circumstances in which the officer of the watch can safely be the sole lookout in daylight” (ch. 6, p. 47).",
      B: "Wrong. The concession is for daylight; at night the lookout is normally on the bridge carrying out exclusive lookout duties (ch. 6, p. 47).",
      C: "Correct. Ch. 6, p. 47: reproduces the passages of IMO Res. 285 quoted in the book.",
      D: "Wrong. It is normal practice for the uncertificated watchstander to work in the vicinity of the bridge where he can be called (ch. 6, p. 47).",
      E: "Wrong. The OOW works within a framework of standing and specific orders (ch. 6, p. 47).",
    },
  },
  {
    id: "btm-52",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 6 – Teamwork",
    tipo: "afirmativas",
    enunciado: `De acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), é responsabilidade do OOW garantir que o marinheiro designado para o serviço de vigia:

I) tenha sido devidamente instruído sobre o que se espera dele.
II) saiba como reportar as observações.
III) esteja adequadamente vestido e protegido das intempéries.
IV) permaneça no posto durante todo o quarto, sem rendição, para garantir a continuidade da vigilância.
V) esteja posicionado onde possa melhor atuar como vigia.

Assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I), II), III) e V) são verdadeiras.",
      B: "Apenas as afirmativas I), II) e IV) são verdadeiras.",
      C: "Apenas as afirmativas II), III), IV) e V) são verdadeiras.",
      D: "Apenas as afirmativas I) e V) são verdadeiras.",
      E: "As afirmativas I), II), III), IV) e V) são verdadeiras.",
    },
    correta: "A",
    comentario: `I) Verdadeira — cap. 6, p. 47, item 1.
II) Verdadeira — cap. 6, p. 47, item 2.
III) Verdadeira — cap. 6, p. 47, item 3.
IV) Falsa — cap. 6, p. 47, item 4: o vigia deve ser “relieved as frequently as necessary”.
V) Verdadeira — cap. 6, p. 47, item 5.`,
  },
  {
    id: "btm-53",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 6 – Teamwork",
    enunciado: "The OOW calls the master to the bridge as required by the night orders. According to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "As soon as the master arrives, the OOW immediately moves into a supportive role.",
      B: "Calling the master automatically transfers the con to him.",
      C: "Once the master has taken the con, the OOW is no longer responsible for his watch members.",
      D: "Calling the master does not transfer the con; until the master declares that he has the con, the OOW carries on as before; once the master has taken the con and it has been logged, the OOW moves into a supportive role but is still responsible for the actions of his watch members.",
      E: "The OOW should call the master only when the standing orders require it, never on his own initiative.",
    },
    correta: "D",
    explicacoes: {
      A: "Wrong. The OOW carries on with his duties until the master declares that he has the con (ch. 6, p. 47).",
      B: "Wrong. “Calling the master to the bridge will not transfer the con from the watch officer to the master” (ch. 6, p. 47).",
      C: "Wrong. The OOW “is still responsible for the actions of his watch members” (ch. 6, p. 48).",
      D: "Correct. Ch. 6, pp. 47-48: reproduces the book's guidance.",
      E: "Wrong. The OOW may also call the master when he realises the situation needs the master's experience; if in any doubt, he should call him (ch. 6, p. 47; ch. 1, p. 6).",
    },
  },
  {
    id: "btm-54",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 6 – Teamwork",
    tipo: "sequencia",
    enunciado: `Associe os membros da equipe de passadiço da coluna A às atribuições da coluna B, conforme os papéis sugeridos de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.):

COLUNA A
1) Comandante (Master)
2) Oficial de Quarto (Watch Officer)
3) Oficial Adicional (Additional Officer)

COLUNA B
( ) Fornece ao Comandante informações de tráfego baseadas no radar e dá apoio geral ao OOW na carta.
( ) Controla o movimento do navio conforme o RIPEAM e os esquemas de tráfego, regula rumo e velocidade e coordena a organização geral do quarto.
( ) Posiciona o navio, monitora a execução das ordens de leme e de máquinas e registra os lançamentos nos livros.
( ) Supervisiona a navegação segura do navio.
( ) Coordena todas as comunicações internas e externas, reportando ao Comandante e garantindo que as informações sejam confirmadas.

Assinale a opção que apresenta a sequência correta, de cima para baixo:`,
    alternativas: {
      A: "(3) (1) (2) (1) (2)",
      B: "(2) (1) (3) (1) (2)",
      C: "(3) (1) (2) (2) (2)",
      D: "(3) (2) (2) (1) (3)",
      E: "(1) (1) (2) (3) (2)",
    },
    correta: "A",
    comentario: `(3) Additional Officer: fornece ao Comandante informações de tráfego baseadas no radar e dá apoio geral ao OOW na carta (cap. 6, p. 48).
(1) Master: controla o movimento do navio conforme o Rule of the Road e os esquemas de tráfego recomendados, regula rumo e velocidade e coordena e supervisiona a organização geral do quarto (cap. 6, p. 48).
(2) Watch Officer: posiciona o navio, monitora a execução das ordens de leme e de máquinas e registra os lançamentos nos livros (cap. 6, p. 48).
(1) Master: “supervises the safe navigation of the vessel” (cap. 6, p. 48).
(2) Watch Officer: “coordinates all internal and external communications”, reportando informações ao Comandante e garantindo que sejam confirmadas (acknowledged) (cap. 6, p. 48). O oficial adicional também lida com comunicações quando presente, mas a coordenação de todas as comunicações é atribuída ao OOW.`,
  },
  {
    id: "btm-55",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 6 – Teamwork",
    enunciado: "The master decides to have the support of two navigating officers on the bridge, one as OOW and the other as back-up. According to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), this scenario indicates:",
    alternativas: {
      A: "a routine open-sea situation with no special risk factors.",
      B: "a high-risk situation, probable factors being narrow margins of safety requiring very careful track maintenance, reduced underkeel clearance, heavy traffic and poor visibility, or any combination of similar factors.",
      C: "that the OOW is no longer responsible for the normal running of the watch, which passes to the additional officer.",
      D: "that the master no longer supervises the navigation, delegating it to the two officers.",
      E: "a fixed requirement for every ship entering any port, regardless of the circumstances.",
    },
    correta: "B",
    explicacoes: {
      A: "Wrong. Two officers supporting the master indicate a high-risk situation (ch. 6, p. 48).",
      B: "Correct. Ch. 6, p. 48: the four probable factors listed by the author.",
      C: "Wrong. “The OOW will still carry out his duties as defined above and be generally responsible for the normal running of the watch” (ch. 6, p. 48).",
      D: "Wrong. The master's responsibilities remain as before (ch. 6, p. 48).",
      E: "Wrong. The decision depends on the circumstances, at the master's discretion (ch. 6, p. 48).",
    },
  },
  {
    id: "btm-56",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 6 – Teamwork",
    enunciado: "Sobre o curso em simulador de Bridge Team Management descrito por A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "Os grupos são formados geralmente por oito pessoas, todas do mesmo navio.",
      B: "Cada sessão tem 30 minutos de planejamento, quatro horas de simulador e uma hora de debriefing.",
      C: "Os exercícios são feitos preferencialmente em mar aberto, por ser o cenário mais difícil.",
      D: "O observador participa ativamente da operação do simulador e o debriefing é conduzido apenas pelo instrutor.",
      E: "Os grupos têm em geral quatro pessoas (podendo ter cinco); um curso de uma semana, com cinco dias úteis, dá a cada aluno duas oportunidades de exercer cada um dos quatro papéis, e cada sessão tem 1h30 de planejamento, 2h no simulador e 30 minutos de debriefing.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Os grupos têm geralmente quatro pessoas, e o curso pode reunir pessoal de uma empresa ou até de várias (cap. 6, p. 49).",
      B: "Errada. São 1h30 de planejamento, duas horas no simulador e 30 minutos de debriefing (cap. 6, p. 49).",
      C: "Errada. É normal usar vias interiores ou costeiras, pois o mar aberto pode não ser suficientemente difícil (cap. 6, p. 49).",
      D: "Errada. O observador não participa da operação, faz anotações e conduz o debriefing (cap. 6, p. 49).",
      E: "Correta. Cap. 6, p. 49 (Simulator training): reprodução da estrutura do curso.",
    },
  },
  {
    id: "btm-57",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 6 – Teamwork",
    enunciado: "Among the advantages of simulated exercises listed by Capt. A. J. Swift in Bridge Team Management (The Nautical Institute, 2nd ed.), which of the following is NOT included?",
    alternativas: {
      A: "There is no real risk to either personnel or equipment.",
      B: "Each student has the opportunity to engage in all roles, including those senior to his current position.",
      C: "Failures can be introduced to test contingency plans and teamwork.",
      D: "Simulation totally substitutes real experience on board, making practice at sea unnecessary.",
      E: "Communication skills can be enhanced through VHF exercises with VTS, pilot stations and ships' agents.",
    },
    correta: "D",
    explicacoes: {
      A: "Wrong (it is an advantage). Item 4 of the list (ch. 6, p. 50).",
      B: "Wrong (it is an advantage). Item 5 of the list (ch. 6, p. 50).",
      C: "Wrong (it is an advantage). Item 7 of the list (ch. 6, p. 50).",
      D: "Correct (it is not an advantage). The book states that simulated exercises are “not attempting totally to substitute reality” (ch. 6, p. 49).",
      E: "Wrong (it is an advantage). Item 8 of the list (ch. 6, p. 50).",
    },
  },
  {
    id: "btm-58",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 6 – Teamwork",
    enunciado: "No cenário (scenario) de aproximação a um porto descrito por A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), o intervalo entre fixes é alterado ao longo da aproximação. Assinale a opção que apresenta corretamente essa evolução:",
    alternativas: {
      A: "Fixes a cada 10 minutos por GPS; após o fim da travessia, a cada 20 minutos por radar; perto das margens de segurança, a cada 3 minutos.",
      B: "Fixes a cada 20 minutos por GPS com confirmação visual; após o fim da travessia (EOP), a cada 10 minutos por radar e visual; perto das margens de segurança, a cada 6 minutos, mantendo a indexação paralela.",
      C: "Fixes a cada 6 minutos durante toda a aproximação, por ser a frequência padrão em águas costeiras.",
      D: "Fixes a cada 20 minutos até o embarque do Prático, quando o posicionamento deixa de ser responsabilidade do OOW.",
      E: "Fixes a cada 30 minutos por GPS; após o fim da travessia, a cada 15 minutos; perto das margens de segurança, a cada 10 minutos.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Os intervalos estão trocados e o de 3 minutos não aparece no cenário (cap. 6, pp. 51-52).",
      B: "Correta. Cap. 6, pp. 51-52: a princípio, 20 minutos com GPS e confirmação visual, com parallel index; às 0205, 10 minutos por radar e visual; às 0240, pela proximidade das margens de segurança, 6 minutos, mantendo a indexação paralela.",
      C: "Errada. O intervalo variou conforme a situação (cap. 6, pp. 51-52).",
      D: "Errada. Após o embarque, o OOW continua seu papel de monitoramento (cap. 6, p. 53).",
      E: "Errada. Esses intervalos não constam do cenário (cap. 6, pp. 51-52).",
    },
  },
  {
    id: "btm-59",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 6 – Teamwork",
    enunciado: "Regarding supervision of pilot boarding, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "A responsible officer should supervise embarkation and disembarkation of the pilot; it would be unwise to leave the bridge without an OOW in heavy traffic, narrow margins of safety or strong tides, and calling an additional officer may be a better alternative. The final decision is the master's, but the circumstances should have been allowed for at the planning stage.",
      B: "Pilot boarding may be supervised by any seaman, so as not to take the OOW off the bridge.",
      C: "The OOW must always go down to meet the pilot, regardless of traffic or margins of safety.",
      D: "The master may never be alone on the bridge, so the OOW is forbidden to go down to meet the pilot.",
      E: "How pilot boarding is supervised need not be included in the plan, as it depends solely on the conditions at the time.",
    },
    correta: "A",
    explicacoes: {
      A: "Correct. Ch. 6, p. 53: reproduces the book's guidance on supervising pilot boarding.",
      B: "Wrong. “A responsible officer of the ship should supervise embarkation and disembarkation of a pilot” (ch. 6, p. 53).",
      C: "Wrong. In certain conditions it would be unwise to leave the bridge without an OOW (ch. 6, p. 53).",
      D: "Wrong. The book accepts that the master may be alone on the bridge while the OOW meets the pilot, depending on the conditions (ch. 6, p. 53).",
      E: "Wrong. The circumstances “should have been allowed for and included at the planning stage” (ch. 6, p. 53).",
    },
  },
  {
    id: "btm-60",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 6 – Teamwork",
    enunciado: "Sobre o debriefing e o uso posterior dos planos de derrota, de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "O debriefing deve ser feito apenas em terra, ao final do contrato da tripulação.",
      B: "As falhas identificadas no debriefing não devem ser admitidas abertamente, para preservar a autoridade do Comandante.",
      C: "Sempre que possível, ao concluir uma passagem, o Comandante deve discuti-la com a equipe, admitindo e discutindo abertamente as falhas; o debriefing pode ocorrer durante a passagem e, em navios que frequentam os mesmos portos, pode ser vantajoso ter dois jogos de cartas traçadas, um para a entrada e outro para a saída.",
      D: "Um plano de derrota já utilizado deve ser sempre descartado, pois as condições nunca se repetem.",
      E: "O armazenamento de planos em bancos de dados é desaconselhado, por impedir a padronização na frota.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. O debriefing não precisa ser longo e pode ocorrer durante a passagem, enquanto a memória está fresca (cap. 6, pp. 53-54).",
      B: "Errada. “Possible weaknesses should be openly admitted and discussed” (cap. 6, p. 53).",
      C: "Correta. Cap. 6, pp. 53-54 (Debriefing): reprodução das orientações do livro.",
      D: "Errada. A não ser que haja grandes mudanças nos canais ou auxílios, um plano normalmente será aceitável em visitas futuras, considerando as diferenças meteorológicas e de maré (cap. 6, p. 54).",
      E: "Errada. Os bancos de dados permitem a padronização simples em toda a frota (cap. 6, p. 54).",
    },
  },
  {
    id: "btm-61",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 7 – Navigating with a Pilot on Board",
    enunciado: "Regarding the relationship between the ship's team and the pilot, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "Once the pilot boards, responsibility for the safety of the ship passes entirely to him.",
      B: "The master may under no circumstances take over the con from the pilot in a compulsory pilotage area.",
      C: "The relationship is primarily hierarchical, the pilot being subordinate to the OOW.",
      D: "The relationship is primarily professional; the master has the ultimate responsibility and the right and obligation to take over from the pilot in the rare event of the pilot's inexperience or misjudgement, although in compulsory pilotage areas the pilot will expect to be responsible for the navigational conduct of the vessel.",
      E: "The pilot is engaged only for berthing and unberthing, taking no part in navigation in confined waters.",
    },
    correta: "D",
    explicacoes: {
      A: "Wrong. The master remains responsible for the safety of the ship (ch. 7, pp. 55-56).",
      B: "Wrong. The master “has the right and obligation to take over from the pilot in the rare event of the pilot's inexperience or misjudgement” (ch. 7, p. 55).",
      C: "Wrong. The book defines the relationship as “primarily professional” (ch. 7, p. 55).",
      D: "Correct. Ch. 7, p. 55 (Introduction): reproduces the book's guidance.",
      E: "Wrong. Pilots are engaged to assist with navigation in confined waters and to facilitate port approach, berthing and departure (ch. 7, p. 55).",
    },
  },
  {
    id: "btm-62",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 7 – Navigating with a Pilot on Board",
    tipo: "afirmativas",
    enunciado: `De acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), para que o Comandante e sua equipe conheçam as intenções do Prático e possam apoiá-lo e, se necessário, questionar suas ações, é preciso que:

I) a equipe de passadiço esteja ciente das dificuldades e restrições da área de praticagem.
II) o Prático conheça as características e peculiaridades do navio.
III) o Prático esteja familiarizado com os equipamentos à sua disposição e saiba o grau de apoio que pode esperar do pessoal do navio.
IV) o OOW se afaste do monitoramento durante a praticagem, para não interferir no trabalho do Prático.

Assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e II) são verdadeiras.",
      B: "Apenas as afirmativas II) e III) são verdadeiras.",
      C: "Apenas as afirmativas I), II) e IV) são verdadeiras.",
      D: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      E: "As afirmativas I), II), III) e IV) são verdadeiras.",
    },
    correta: "D",
    comentario: `I) Verdadeira — cap. 7, p. 55, item 1.
II) Verdadeira — cap. 7, p. 55, item 2.
III) Verdadeira — cap. 7, p. 55, item 3.
IV) Falsa — cap. 7, pp. 55-56: o livro critica a situação em que o OOW se sente excluído e perde o interesse; o progresso do navio com o Prático na condução deve ser monitorado pelo OOW exatamente como em qualquer outra condição.`,
  },
  {
    id: "btm-63",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 7 – Navigating with a Pilot on Board",
    enunciado: "Regarding passage planning for the stages with a pilot on board, according to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "A well-planned passage does not stop at the pilot boarding area; planning continues from sea to berth (or vice versa), the boarding and monitoring of the pilot's actions being part of the plan, which enables the master and OOW to compare the ship's progress with the planned track.",
      B: "The plan ends at the pilot boarding area, all planning for the inner stage being the pilot's.",
      C: "The navigator should not plan the areas where the pilot has the con, to avoid conflicting with the pilot's plan.",
      D: "In the stages with a pilot, abort and contingency planning is unnecessary.",
      E: "The plan for the pilotage stage should only be drawn up after the pilot boards, based on his information.",
    },
    correta: "A",
    explicacoes: {
      A: "Correct. Ch. 7, p. 55 (Planning): reproduces the book's guidance.",
      B: "Wrong. “A well-planned passage does not stop at the pilot boarding area” (ch. 7, p. 55).",
      C: "Wrong. “The navigator will have planned the areas where the pilot actually has the con” (ch. 7, p. 55).",
      D: "Wrong. “Abort and contingency planning will assist should the ship experience navigational or other problems” (ch. 7, p. 55).",
      E: "Wrong. Planning is done in advance, from sea to berth; the master/pilot exchange complements it (ch. 7, p. 55).",
    },
  },
  {
    id: "btm-64",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 7 – Navigating with a Pilot on Board",
    enunciado: "Quando o Prático chega ao passadiço, é boa prática o Comandante dedicar tempo a uma breve conversa com ele (Master/Pilot Information Exchange). De acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "O Comandante não deve delegar a condução ao OOW em nenhum momento após o embarque do Prático.",
      B: "A conversa deve se limitar ao calado do navio, pois os demais dados constam do plano do Prático.",
      C: "O Comandante pode precisar delegar a condução ao OOW ou a outro oficial para discutir a passagem; a conversa inclui a derrota planejada pelo Prático, as velocidades e ETAs previstos, a assistência esperada de terra (como rebocadores e informações do VTS) e as contingências que ele tenha em mente.",
      D: "A troca de informações só é necessária na praticagem facultativa.",
      E: "Cabe ao OOW, e não ao Comandante, realizar a troca de informações com o Prático.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. O livro admite que o Comandante delegue a condução ao OOW ou a outro oficial para conversar com o Prático (cap. 7, p. 55; cap. 6, p. 53).",
      B: "Errada. A conversa abrange vários itens: derrota, velocidades, ETAs, assistência de terra e contingências (cap. 7, p. 55).",
      C: "Correta. Cap. 7, p. 55: reprodução dos itens da Master/Pilot Information Exchange.",
      D: "Errada. O livro trata a troca de informações como boa prática geral (cap. 7, p. 55).",
      E: "Errada. O livro atribui a conversa ao Comandante (cap. 7, p. 55).",
    },
  },
  {
    id: "btm-65",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 7 – Navigating with a Pilot on Board",
    enunciado: "During the master/pilot information exchange, the master must advise the pilot of the ship's characteristics. According to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), this information includes:",
    alternativas: {
      A: "only the ship's deadweight and length, as shown in the certificate of registry.",
      B: "the handling characteristics of the ship, in particular any unusual features, and relevant information such as anchor condition, engine type and control, and personnel availability; much of this can be made available on a MASTER/PILOT EXCHANGE FORM.",
      C: "only cargo information, for the purpose of calculating pilotage dues.",
      D: "the crew list and their certificates.",
      E: "the ship's damage history over the last five years.",
    },
    correta: "B",
    explicacoes: {
      A: "Wrong. The book highlights handling characteristics and other relevant information (ch. 7, p. 56).",
      B: "Correct. Ch. 7, p. 56: reproduces the information listed in the book and the reference to the Master/Pilot Exchange Form.",
      C: "Wrong. That is not the content indicated (ch. 7, p. 56).",
      D: "Wrong. Not among the information listed (ch. 7, p. 56).",
      E: "Wrong. Not among the information listed (ch. 7, p. 56).",
    },
  },
  {
    id: "btm-66",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 7 – Navigating with a Pilot on Board",
    enunciado: "Estabelecidas as linhas gerais da troca de informações, o Prático precisa se familiarizar com o passadiço. De acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "O Prático deve operar diretamente todos os controles, não sendo necessário combinar previamente a forma de execução de suas ordens.",
      B: "A familiarização com o passadiço é dispensável quando o Prático traz equipamento portátil.",
      C: "Basta informar ao Prático a frequência do VTS local.",
      D: "O modo de operação do radar é irrelevante, pois o Prático o ajustará conforme sua preferência.",
      E: "Deve-se combinar como suas instruções serão executadas (se ele quer operar os controles ou prefere deixar isso à equipe do navio), onde está o VHF e como mudar os canais e qual radar está disponível para ele, informando em especial o modo atual do radar.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Deve-se combinar se o Prático quer operar os controles ou deixar isso à equipe do navio (cap. 7, p. 56).",
      B: "Errada. O livro não faz essa ressalva; a familiarização com o passadiço é parte da preparação para o Prático assumir a condução (cap. 7, p. 56).",
      C: "Errada. Além do VHF, devem-se tratar os controles e o radar (cap. 7, p. 56).",
      D: "Errada. “In particular he needs to be advised of the present mode of the radar” (cap. 7, p. 56).",
      E: "Correta. Cap. 7, p. 56: reprodução dos itens de familiarização com o passadiço.",
    },
  },
  {
    id: "btm-67",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 7 – Navigating with a Pilot on Board",
    enunciado: "The master/pilot information exchange may be hindered by several factors. According to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "The position of the pilot boarding area, the ship's speed there and environmental conditions such as poor visibility, strong winds, rough seas, strong tides or heavy traffic may limit the exchange; if it has not been carried out, even greater care must be exercised by the bridge team, and this situation should be avoided if at all possible.",
      B: "If the exchange is not carried out, responsibility for the safety of the ship passes entirely to the pilot.",
      C: "The exchange should always be postponed until berthing, so as not to distract the pilot.",
      D: "Environmental conditions never interfere with the exchange, as it is done in writing.",
      E: "If there is no time for the exchange, the pilot should refuse the con until it has been completed.",
    },
    correta: "A",
    explicacoes: {
      A: "Correct. Ch. 7, p. 56: the three factors listed and the guidance that, without the exchange, “even greater care will need to be exercised by the bridge team”.",
      B: "Wrong. Despite the pilot's presence, the master is still responsible for the safety of the ship (ch. 7, p. 56).",
      C: "Wrong. The exchange takes place when the pilot enters the bridge, before he takes the con (ch. 7, pp. 55-56).",
      D: "Wrong. Environmental conditions are precisely factors that may inhibit the exchange (ch. 7, p. 56).",
      E: "Wrong. The book does not provide for such a refusal; it only recommends greater care by the team (ch. 7, p. 56).",
    },
  },
  {
    id: "btm-68",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 7 – Navigating with a Pilot on Board",
    enunciado: "Sobre a responsabilidade pela segurança do navio com Prático a bordo, de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "Na praticagem obrigatória, a responsabilidade pela segurança do navio é do Prático; na facultativa, do Comandante.",
      B: "Na praticagem facultativa, a responsabilidade é do Prático, pois foi o Comandante quem pediu a assistência.",
      C: "Apesar da presença do Prático, o Comandante continua responsável pela segurança do navio, tanto na praticagem voluntária (quando o Comandante pede assistência) quanto na obrigatória (quando o navio é obrigado a ter Prático em áreas definidas).",
      D: "A responsabilidade é dividida igualmente entre Comandante e Prático, independentemente do tipo de praticagem.",
      E: "Com o Prático na condução, a responsabilidade passa ao OOW, que monitora a derrota.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. A responsabilidade do Comandante se mantém em ambos os casos (cap. 7, p. 56).",
      B: "Errada. A responsabilidade do Comandante se aplica “whether the pilotage is voluntary… or compulsory” (cap. 7, p. 56).",
      C: "Correta. Cap. 7, p. 56 (Responsibility): reprodução da orientação do livro.",
      D: "Errada. O livro atribui ao Comandante a responsabilidade pela segurança e ao Prático o papel de especialista local que conduz e assessora (cap. 7, p. 56).",
      E: "Errada. O OOW monitora, mas a responsabilidade pela segurança permanece com o Comandante (cap. 7, p. 56).",
    },
  },
  {
    id: "btm-69",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 7 – Navigating with a Pilot on Board",
    enunciado: "During a long pilotage, the master realises he will not be able to remain on the bridge throughout. According to Capt. A. J. Swift, Bridge Team Management (The Nautical Institute, 2nd ed.), choose the correct option:",
    alternativas: {
      A: "The master must remain on the bridge throughout the pilotage, whatever its duration.",
      B: "In a long pilotage it would not be practicable for the master to remain throughout; he must then delegate his authority to a responsible officer, probably the OOW, exactly as he would at sea.",
      C: "On leaving the bridge, the master transfers his authority to the pilot, who then answers for the ship.",
      D: "The master may leave without delegating his authority, since the pilot has the con.",
      E: "The master should delegate his authority to the chief engineer, as the most senior officer on board after him.",
    },
    correta: "B",
    explicacoes: {
      A: "Wrong. Normally the master remains on the bridge, but it depends on the circumstances and is not practicable in a long pilotage (ch. 7, p. 56).",
      B: "Correct. Ch. 7, p. 56: “he must remember to delegate his authority to a responsible officer, probably the OOW, exactly as he would at sea.”",
      C: "Wrong. Authority is delegated to a responsible ship's officer, probably the OOW (ch. 7, p. 56).",
      D: "Wrong. The master “must remember to delegate his authority” (ch. 7, p. 56).",
      E: "Wrong. The book indicates a responsible officer, probably the OOW (ch. 7, p. 56).",
    },
  },
  {
    id: "btm-70",
    prova: "Bridge Team Management",
    tema: "Bridge Team Management",
    capitulo: "Cap. 7 – Navigating with a Pilot on Board",
    enunciado: "Sobre o monitoramento do navio com o Prático na condução, de acordo com A. J. Swift, no livro Bridge Team Management (The Nautical Institute, 2ª ed.), assinale a opção correta:",
    alternativas: {
      A: "Com o Prático na condução, o monitoramento é dispensável, pois ele é o especialista local.",
      B: "O OOW deve monitorar apenas a velocidade, cabendo ao Prático acompanhar a posição.",
      C: "Eventuais desvios da derrota devem ser comunicados diretamente ao VTS, e não ao Comandante.",
      D: "O Comandante deve questionar todas as decisões do Prático, mesmo sem informações sobre o que deveria estar acontecendo.",
      E: "O progresso do navio com o Prático na condução deve ser monitorado exatamente como em qualquer outra condição; o OOW deve observar desvios da derrota ou da velocidade planejadas e informar o Comandante como se ele tivesse a condução, o que permite ao Comandante questionar as decisões de praticagem com diplomacia e confiança.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. O progresso “needs to be monitored when the pilot has the con exactly as it has to be under any other conditions” (cap. 7, p. 56).",
      B: "Errada. O OOW observa desvios tanto da derrota quanto da velocidade (cap. 7, p. 56).",
      C: "Errada. O Comandante deve ser informado exatamente como se tivesse a condução (cap. 7, p. 56).",
      D: "Errada. O Comandante está em má posição para questionar o Prático a menos que saiba o que deveria estar acontecendo; o monitoramento lhe dá essa base (cap. 7, p. 56).",
      E: "Correta. Cap. 7, p. 56 (Monitoring): reprodução da orientação do livro.",
    },
  },
);
