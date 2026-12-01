// Lei nº 9.537, de 11 de dezembro de 1997 (LESTA — Lei de Segurança do Tráfego Aquaviário).
// Questões inéditas, no estilo das provas da DPC, elaboradas a partir do texto integral da lei; as explicações citam o artigo de origem. Complementa lesta.js.
// Cap. IV – Das Medidas Administrativas (lesta-68 a lesta-78)
// Cap. V – Das Penalidades (lesta-79 a lesta-95)
// Cap. VI – Disposições Finais e Transitórias (lesta-96 a lesta-100)
// O campo `capitulo` corresponde à coluna questoes.capitulo no Supabase (filtro de capítulos em "Novo simulado").
QUESTOES.push(
  {
    id: "lesta-68",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. IV – Das Medidas Administrativas",
    enunciado: "Durante uma inspeção, a autoridade marítima constatou que um estaleiro realizava alterações nas características de uma embarcação sem a devida autorização. De acordo com o art. 16 da Lei nº 9.537/1997 (LESTA), a medida administrativa específica para essa situação é o(a):",
    alternativas: {
      A: "demolição da embarcação, a ser realizada pelo infrator às suas expensas.",
      B: "cancelamento do certificado de habilitação do Comandante da embarcação.",
      C: "embargo de construção, reparo ou alteração das características de embarcação.",
      D: "apreensão do certificado de habilitação do proprietário do estaleiro.",
      E: "embargo de atividade de mineração e de benfeitorias realizadas.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. A demolição é PENALIDADE (art. 25, IV) e refere-se a obras e benfeitorias, não a embarcações.",
      B: "Errada. O cancelamento do certificado é PENALIDADE (art. 25, III), e não medida administrativa.",
      C: "Correta. Art. 16, III — entre as medidas administrativas, está o “embargo de construção, reparo ou alteração das características de embarcação”.",
      D: "Errada. Art. 16, I — a apreensão do certificado de habilitação existe, mas não é a medida específica para a alteração irregular de embarcação.",
      E: "Errada. Art. 16, V — essa medida refere-se a atividades de mineração e benfeitorias, e não a embarcações.",
    },
  },
  {
    id: "lesta-69",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. IV – Das Medidas Administrativas",
    enunciado: "Após a apreensão do certificado de habilitação de um Mestre, este alegou que, por já ter sofrido a medida administrativa, não poderia ser punido com multa pela mesma infração. De acordo com o art. 16, § 1º, da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A medida administrativa substitui a penalidade, sendo vedada a dupla punição pela mesma infração.",
      B: "A multa só pode ser aplicada se a medida administrativa for suspensa antes da decisão do processo.",
      C: "As medidas administrativas têm caráter principal, e as penalidades são aplicadas apenas na reincidência.",
      D: "A imposição das medidas administrativas não elide as penalidades, possuindo caráter complementar a elas.",
      E: "A medida administrativa elide a multa, mas não impede a suspensão do certificado de habilitação.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Art. 16, § 1º — as medidas administrativas não elidem as penalidades; são complementares a elas.",
      B: "Errada. Art. 16, § 1º — a Lei não estabelece essa condição; medidas e penalidades coexistem.",
      C: "Errada. Art. 16, § 1º — as medidas administrativas têm caráter COMPLEMENTAR às penalidades.",
      D: "Correta. Art. 16, § 1º — “A imposição das medidas administrativas não elide as penalidades previstas nesta Lei, possuindo caráter complementar a elas.”",
      E: "Errada. Art. 16, § 1º — a medida administrativa não elide nenhuma das penalidades previstas na Lei.",
    },
  },
  {
    id: "lesta-70",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. IV – Das Medidas Administrativas",
    enunciado: "Uma embarcação foi impedida de sair do porto por falta de equipamento de salvatagem. No dia seguinte, o armador providenciou e instalou o equipamento faltante. De acordo com o art. 16, § 2º, da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A medida deverá ser mantida até o julgamento final do Tribunal Marítimo.",
      B: "A medida será mantida pelo prazo mínimo de noventa dias, por se tratar de salvatagem.",
      C: "A medida só poderá ser suspensa após o pagamento da multa correspondente à infração.",
      D: "A medida será suspensa somente após nova vistoria realizada por sociedade classificadora.",
      E: "A medida será suspensa tão logo sanado o motivo que ensejou a sua imposição.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Art. 16, § 2º — a suspensão ocorre tão logo sanados os motivos, sem depender do Tribunal Marítimo.",
      B: "Errada. O prazo de noventa dias refere-se à regularização da embarcação apreendida (art. 17, § 2º), e não a um prazo mínimo da medida.",
      C: "Errada. Art. 16, § 2º — a suspensão decorre da correção dos motivos; a penalidade é tratada à parte (art. 16, § 1º).",
      D: "Errada. Art. 16, § 2º — a Lei não condiciona a suspensão a uma nova vistoria de sociedade classificadora.",
      E: "Correta. Art. 16, § 2º — “As medidas administrativas serão suspensas tão logo sanados os motivos que ensejaram a sua imposição.”",
    },
  },
  {
    id: "lesta-71",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. IV – Das Medidas Administrativas",
    enunciado: "Uma embarcação foi apreendida pela autoridade marítima e recolhida a local por ela determinado. Com relação à guarda dessa embarcação, de acordo com o art. 17, § 1º, da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A autoridade marítima designará responsável pela guarda, que poderá ser o proprietário, o armador ou o preposto.",
      B: "A guarda cabe obrigatoriamente à autoridade marítima, sendo vedado designar o proprietário ou o armador como responsável.",
      C: "A guarda é de responsabilidade da Autoridade Portuária, que cobrará as despesas diretamente do Comandante.",
      D: "O responsável pela guarda é sempre o Comandante, que deve permanecer a bordo até a liberação da embarcação.",
      E: "A guarda cabe ao Tribunal Marítimo, que poderá determinar o leilão imediato da embarcação apreendida.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 17, § 1º — “A autoridade marítima designará responsável pela guarda de embarcação apreendida, o qual poderá ser seu proprietário, armador, ou preposto.”",
      B: "Errada. Art. 17, § 1º — o responsável pela guarda pode ser o proprietário, o armador ou o preposto.",
      C: "Errada. Art. 17, § 1º — quem designa o responsável é a autoridade marítima; e as despesas são de responsabilidade do proprietário, armador ou preposto (art. 18).",
      D: "Errada. Art. 17, § 1º — a Lei não atribui a guarda obrigatoriamente ao Comandante.",
      E: "Errada. Art. 17, § 2º — o leilão ou a incorporação aos bens da União só ocorre se a irregularidade não for sanada em noventa dias.",
    },
  },
  {
    id: "lesta-72",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. IV – Das Medidas Administrativas",
    enunciado: "Uma embarcação foi apreendida por irregularidade e, passados quatro meses, o proprietário ainda não havia adotado nenhuma providência para saná-la. De acordo com o art. 17, § 2º, da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A irregularidade devia ser sanada em sessenta dias, sob pena de a embarcação ser destruída pela autoridade marítima.",
      B: "A irregularidade devia ser sanada em noventa dias, sob pena de a embarcação ser leiloada ou incorporada aos bens da União.",
      C: "A embarcação permanece apreendida por tempo indeterminado, até que o proprietário sane a irregularidade constatada.",
      D: "A irregularidade devia ser sanada em cento e oitenta dias, sob pena de a embarcação ser incorporada aos bens do respectivo Estado.",
      E: "A irregularidade devia ser sanada em trinta dias, sob pena de cancelamento da inscrição da embarcação na Capitania.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Art. 17, § 2º — o prazo é de noventa dias, e as consequências são o leilão ou a incorporação aos bens da União.",
      B: "Correta. Art. 17, § 2º — “A irregularidade determinante da apreensão deve ser sanada no prazo de noventa dias, sob pena de a embarcação ser leiloada ou incorporada aos bens da União.”",
      C: "Errada. Art. 17, § 2º — há prazo de noventa dias para sanar a irregularidade.",
      D: "Errada. Art. 17, § 2º — o prazo é de noventa dias, e a incorporação é aos bens da UNIÃO.",
      E: "Errada. Art. 17, § 2º — o prazo é de noventa dias, e a consequência é o leilão ou a incorporação aos bens da União.",
    },
  },
  {
    id: "lesta-73",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. IV – Das Medidas Administrativas",
    enunciado: "Durante a manobra de saída, um navio colidiu com uma boia de balizamento do canal de acesso, danificando-a. De acordo com o art. 19 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "O reparo do sinal náutico cabe à autoridade marítima, e o causador responde apenas pela penalidade aplicável à infração.",
      B: "O causador deve reparar o sinal, ficando dispensado da penalidade prevista se o reparo for concluído no prazo fixado.",
      C: "O causador deve reparar o sinal ou indenizar as despesas de quem executar o reparo, independentemente da penalidade.",
      D: "O causador só responde pelo dano se ficar comprovado, em inquérito, que agiu com dolo ao colidir com o sinal náutico.",
      E: "O causador deve indenizar a Autoridade Portuária, a quem compete o reparo dos sinais náuticos dos canais de acesso.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Art. 19 — o causador deve reparar o sinal ou indenizar as despesas do reparo, além de responder pela penalidade.",
      B: "Errada. Art. 19 — a reparação ocorre “independentemente da penalidade prevista”, que não é afastada.",
      C: "Correta. Art. 19 — “Os danos causados aos sinais náuticos sujeitam o causador a repará-los ou indenizar as despesas de quem executar o reparo, independentemente da penalidade prevista.”",
      D: "Errada. Art. 19 — a Lei não condiciona a obrigação de reparar à comprovação de dolo.",
      E: "Errada. Art. 19 — o causador deve reparar o sinal ou indenizar as despesas de QUEM executar o reparo, sem indicar a Autoridade Portuária.",
    },
  },
  {
    id: "lesta-74",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. IV – Das Medidas Administrativas",
    enunciado: "Um armador com multa vencida e não paga, decorrente de infração à Lei nº 9.537/1997 (LESTA), solicitou à Capitania dos Portos a expedição de um documento de interesse da sua empresa. De acordo com o art. 20 da Lei, assinale a opção correta:",
    alternativas: {
      A: "A autoridade marítima deve expedir o documento e inscrever o débito em dívida ativa.",
      B: "A autoridade marítima expedirá o documento, desde que o armador apresente defesa.",
      C: "O documento deve ser expedido, pois o débito não impede atos administrativos.",
      D: "A autoridade marítima sustará o andamento do documento até a quitação do débito.",
      E: "A autoridade marítima cancelará a inscrição de todas as embarcações do armador.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Art. 20 — o andamento do documento é sustado até a quitação.",
      B: "Errada. Art. 20 — a sustação perdura até a quitação do débito, independentemente da apresentação de defesa.",
      C: "Errada. Art. 20 — o débito decorrente de infração da Lei susta o andamento de documentos ou atos de interesse do devedor.",
      D: "Correta. Art. 20 — “A autoridade marítima sustará o andamento de qualquer documento ou ato administrativo de interesse de quem estiver em débito decorrente de infração desta Lei, até a sua quitação.”",
      E: "Errada. Art. 20 — a consequência prevista é a sustação do documento ou ato, e não o cancelamento de inscrições.",
    },
  },
  {
    id: "lesta-75",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. IV – Das Medidas Administrativas",
    enunciado: "Uma embarcação de passageiros com excesso de lotação estava prestes a suspender, colocando em risco a vida das pessoas a bordo. De acordo com o art. 21 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A medida administrativa só pode ser aplicada após o encerramento do procedimento com contraditório e ampla defesa.",
      B: "A autoridade marítima deve aguardar o prazo de quinze dias úteis para a defesa antes de impedir a saída.",
      C: "A aplicação liminar das medidas administrativas só é admitida nos casos de poluição das águas por embarcações.",
      D: "As medidas administrativas obedecem a procedimento próprio, distinto do previsto no capítulo das penalidades.",
      E: "Para salvaguarda da vida humana, a autoridade marítima poderá aplicar a medida administrativa liminarmente.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Art. 21, parágrafo único — em razão da salvaguarda da vida humana e da segurança da navegação, admite-se a aplicação liminar.",
      B: "Errada. Art. 21, parágrafo único — a medida pode ser aplicada liminarmente, sem aguardar o prazo de defesa do art. 23, § 1º.",
      C: "Errada. Art. 21, parágrafo único — a aplicação liminar é admitida para salvaguarda da vida humana e segurança da navegação.",
      D: "Errada. Art. 21, caput — o procedimento para a aplicação das medidas administrativas obedecerá ao disposto no Capítulo V (Das Penalidades).",
      E: "Correta. Art. 21, parágrafo único — “Para salvaguarda da vida humana e segurança da navegação, a autoridade marítima poderá aplicar as medidas administrativas liminarmente.”",
    },
  },
  {
    id: "lesta-76",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. IV – Das Medidas Administrativas",
    enunciado: "Uma empresa iniciou, sem autorização, a construção de um píer e a extração de areia às margens de um rio navegável, com prejuízo à segurança da navegação. De acordo com o art. 16 da Lei nº 9.537/1997 (LESTA), a autoridade marítima pode adotar as seguintes medidas administrativas:",
    alternativas: {
      A: "embargo da obra e embargo de atividade de mineração e de benfeitorias realizadas.",
      B: "demolição da obra e cancelamento da licença de mineração da empresa responsável.",
      C: "apreensão das dragas e cancelamento do certificado de habilitação do responsável.",
      D: "multa e interdição definitiva da área, até a decisão final do Tribunal Marítimo.",
      E: "embargo da obra, cabendo ao órgão ambiental o embargo da atividade de mineração.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 16, IV e V — entre as medidas administrativas estão o “embargo da obra” e o “embargo de atividade de mineração e de benfeitorias realizadas”.",
      B: "Errada. A demolição de obras e benfeitorias é PENALIDADE (art. 25, IV), e a Lei não prevê o cancelamento de licença de mineração.",
      C: "Errada. O cancelamento do certificado é penalidade (art. 25, III), e a apreensão prevista no art. 16, II refere-se a embarcações.",
      D: "Errada. A multa é penalidade (art. 25, I), e a Lei não prevê interdição definitiva como medida administrativa.",
      E: "Errada. Art. 16, V — o embargo de atividade de mineração é medida administrativa da autoridade marítima.",
    },
  },
  {
    id: "lesta-77",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. IV – Das Medidas Administrativas",
    tipo: "sequencia",
    enunciado: `Coloque (V) verdadeiro ou (F) falso nas afirmativas abaixo, de acordo com o Capítulo IV (Das Medidas Administrativas) da Lei nº 9.537/1997 (LESTA), e assinale a opção correta:

( ) A embarcação apreendida deve ser recolhida a local determinado pela autoridade marítima.
( ) Pelas despesas relativas ao recolhimento e à guarda da embarcação apreendida respondem, nesta ordem, o proprietário, o armador ou o preposto.
( ) Pelas despesas relativas à guarda da embarcação apreendida responde, em primeiro lugar, o Comandante.
( ) A apreensão, a retirada do tráfego ou o impedimento da saída de embarcação são medidas administrativas.
( ) O procedimento para a aplicação das medidas administrativas obedecerá ao disposto no Capítulo VI da Lei.`,
    alternativas: {
      A: "(V) (F) (V) (V) (F)",
      B: "(V) (V) (F) (V) (F)",
      C: "(V) (V) (F) (F) (V)",
      D: "(F) (V) (F) (V) (F)",
      E: "(V) (V) (V) (V) (F)",
    },
    correta: "B",
    comentario: `Item a item:
1º Verdadeiro — art. 17, caput.
2º Verdadeiro — art. 18: “O proprietário, armador ou preposto responde, nesta ordem, perante à autoridade marítima, pelas despesas relativas ao recolhimento e guarda da embarcação apreendida.”
3º Falso — art. 18: o Comandante não figura entre os responsáveis pelas despesas; a ordem é proprietário, armador ou preposto.
4º Verdadeiro — art. 16, II.
5º Falso — art. 21, caput: o procedimento obedecerá ao disposto no Capítulo V (Das Penalidades).`,
  },
  {
    id: "lesta-78",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. IV – Das Medidas Administrativas",
    tipo: "afirmativas",
    enunciado: `Analise as afirmativas abaixo, relativas às medidas administrativas previstas na Lei nº 9.537/1997 (LESTA):

I) A apreensão do certificado de habilitação é uma das medidas administrativas que a autoridade marítima pode adotar.
II) O tráfego de embarcação sem proteção no motor, eixo e demais partes móveis sujeita o infrator à apreensão do certificado de habilitação e à apreensão, retirada do tráfego ou impedimento da saída da embarcação.
III) Os danos causados aos sinais náuticos sujeitam o causador a repará-los, ficando ele isento da penalidade prevista.
IV) A suspensão do certificado de habilitação é uma medida administrativa, aplicável liminarmente.

Assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      B: "Apenas as afirmativas II) e IV) são verdadeiras.",
      C: "Apenas as afirmativas I) e II) são verdadeiras.",
      D: "Apenas as afirmativas I), II) e IV) são verdadeiras.",
      E: "Apenas as afirmativas I) e III) são verdadeiras.",
    },
    correta: "C",
    comentario: `I) Verdadeira — art. 16, I.
II) Verdadeira — art. 4º-A, § 1º: o infrator sujeita-se às medidas administrativas previstas nos incisos I e II do caput do art. 16 (além das penalidades do art. 25).
III) Falsa — art. 19: o causador deve reparar os danos ou indenizar as despesas do reparo “independentemente da penalidade prevista”.
IV) Falsa — a suspensão do certificado de habilitação é PENALIDADE (art. 25, II); a medida administrativa correspondente é a APREENSÃO do certificado (art. 16, I).`,
  },
  {
    id: "lesta-79",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "De acordo com o art. 22 da Lei nº 9.537/1997 (LESTA), as penalidades serão aplicadas mediante procedimento administrativo, que:",
    alternativas: {
      A: "se inicia com a decisão do Tribunal Marítimo, assegurado o direito de recurso.",
      B: "se inicia com a notificação do armador, dispensada a defesa nos casos graves.",
      C: "se inicia com a abertura de inquérito, conduzido pela Autoridade Portuária.",
      D: "se inicia com o auto de infração, assegurados o contraditório e a ampla defesa.",
      E: "se inicia com a denúncia de terceiro, assegurada a ampla defesa ao infrator.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Art. 22 — o procedimento se inicia com o auto de infração; o Tribunal Marítimo julga acidentes e fatos da navegação (art. 33).",
      B: "Errada. Art. 22 — são sempre assegurados o contraditório e a ampla defesa.",
      C: "Errada. Art. 22 — o procedimento se inicia com o auto de infração, lavrado pela autoridade designada pela autoridade marítima (art. 23).",
      D: "Correta. Art. 22 — “As penalidades serão aplicadas mediante procedimento administrativo, que se inicia com o auto de infração, assegurados o contraditório e a ampla defesa.”",
      E: "Errada. Art. 22 — o marco inicial do procedimento é o auto de infração.",
    },
  },
  {
    id: "lesta-80",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "Um Comandante recebeu cópia do Auto de Infração lavrado contra ele, mas não apresentou defesa. De acordo com o art. 23 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "Dispunha de quinze dias corridos, contados da lavratura do Auto, para a defesa, e será considerado revel.",
      B: "Dispunha de trinta dias, contados do recebimento do Auto, e o processo será arquivado por falta de defesa.",
      C: "Dispunha de cinco dias úteis, contados da notificação, e terá a penalidade aplicada em dobro pela revelia.",
      D: "Dispunha de quinze dias úteis para a defesa, e a autoridade deverá nomear-lhe um defensor dativo.",
      E: "Dispunha de quinze dias úteis, contados do recebimento do Auto, para a defesa, e será considerado revel.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Art. 23, § 1º — o prazo é de quinze dias ÚTEIS, contados do RECEBIMENTO do Auto.",
      B: "Errada. Art. 23 — o prazo de defesa é de quinze dias úteis, e quem não a apresenta é considerado revel (§ 2º); trinta dias é o prazo da decisão (art. 24).",
      C: "Errada. Art. 23, § 1º — o prazo de defesa é de quinze dias úteis; cinco dias úteis é o prazo de recurso (art. 24, § 1º), e não há penalidade em dobro.",
      D: "Errada. Art. 23, § 2º — a consequência prevista é a revelia; a Lei não prevê a nomeação de defensor dativo.",
      E: "Correta. Art. 23, § 1º — cópia do Auto será entregue ao infrator, que disporá de quinze dias úteis, contados da data de recebimento do Auto, para apresentar sua defesa; § 2º — será considerado revel o infrator que não apresentar sua defesa.",
    },
  },
  {
    id: "lesta-81",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "Após a apresentação da defesa pelo infrator, a autoridade competente proferiu decisão aplicando-lhe a pena de multa. De acordo com o art. 24 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A decisão deve ser proferida em trinta dias, e dela cabe recurso, sem efeito suspensivo, em cinco dias úteis.",
      B: "A decisão deve ser proferida em quinze dias, e dela cabe recurso, com efeito suspensivo, no prazo de dez dias úteis.",
      C: "A decisão deve ser proferida em trinta dias, e dela cabe recurso, com efeito suspensivo, em quinze dias.",
      D: "A decisão deve ser proferida em sessenta dias, e dela não cabe recurso na esfera administrativa.",
      E: "A decisão deve ser proferida em trinta dias, e o recurso é dirigido ao Tribunal Marítimo.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 24 — a autoridade dispõe de trinta dias para proferir sua decisão, devidamente fundamentada; § 1º — dela cabe recurso, sem efeito suspensivo, no prazo de cinco dias úteis, contado da notificação, dirigido à autoridade superior designada pela autoridade marítima.",
      B: "Errada. Art. 24 — o prazo da decisão é de trinta dias, e o recurso, sem efeito suspensivo, é interposto em cinco dias úteis.",
      C: "Errada. Art. 24, § 1º — o recurso NÃO tem efeito suspensivo, e o prazo é de cinco dias úteis.",
      D: "Errada. Art. 24 — o prazo é de trinta dias, e cabe recurso (§ 1º).",
      E: "Errada. Art. 24, § 1º — o recurso é dirigido à autoridade superior designada pela autoridade marítima.",
    },
  },
  {
    id: "lesta-82",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "Um armador pretende recorrer da decisão que lhe aplicou pena de multa por infração à Lei nº 9.537/1997 (LESTA). De acordo com o art. 24, § 2º, da Lei, assinale a opção correta:",
    alternativas: {
      A: "O recurso suspende a exigibilidade da multa até a decisão da autoridade superior.",
      B: "Será exigido o depósito prévio do valor da multa, juntando-se ao recurso o comprovante.",
      C: "O depósito do valor da multa só é exigido se o recurso for julgado improcedente.",
      D: "Será exigido o depósito de metade do valor da multa, a título de caução recursal.",
      E: "O recurso contra multa é dirigido ao Tribunal Marítimo, sem exigência de depósito.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Art. 24, § 1º — o recurso não tem efeito suspensivo; e o § 2º exige o depósito prévio.",
      B: "Correta. Art. 24, § 2º — em caso de recurso contra a aplicação da pena de multa, será exigido o depósito prévio do respectivo valor, devendo o infrator juntar, ao recurso, o correspondente comprovante.",
      C: "Errada. Art. 24, § 2º — o depósito é PRÉVIO, com o comprovante juntado ao recurso.",
      D: "Errada. Art. 24, § 2º — exige-se o depósito prévio do “respectivo valor”, e não de metade.",
      E: "Errada. Art. 24, §§ 1º e 2º — o recurso é dirigido à autoridade superior designada pela autoridade marítima, e exige-se o depósito prévio.",
    },
  },
  {
    id: "lesta-83",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    tipo: "sequencia",
    enunciado: `Associe os atos do procedimento administrativo da coluna da esquerda aos respectivos prazos previstos na Lei nº 9.537/1997 (LESTA), na coluna da direita, e assinale a opção que apresenta a sequência correta, de cima para baixo:

(1) Apresentação da defesa pelo infrator
(2) Decisão da autoridade competente
(3) Interposição de recurso contra a decisão
(4) Pagamento da multa, quando não houver recurso

( ) Trinta dias.
( ) Quinze dias corridos, a contar da intimação.
( ) Quinze dias úteis, contados da data de recebimento do Auto de Infração.
( ) Cinco dias úteis, contado da data da respectiva notificação.`,
    alternativas: {
      A: "(2) (1) (4) (3)",
      B: "(3) (4) (1) (2)",
      C: "(2) (4) (1) (3)",
      D: "(2) (4) (3) (1)",
      E: "(4) (2) (1) (3)",
    },
    correta: "C",
    comentario: `Item a item:
1º (2) Decisão — art. 24, caput: a autoridade dispõe de trinta dias para proferir sua decisão, devidamente fundamentada.
2º (4) Pagamento da multa — art. 32: ressalvado o disposto no § 2º do art. 24, o infrator disporá do prazo de quinze dias CORRIDOS, a contar da intimação, para pagar a multa.
3º (1) Defesa — art. 23, § 1º: quinze dias ÚTEIS, contados da data de recebimento do Auto.
4º (3) Recurso — art. 24, § 1º: cinco dias úteis, contado da data da respectiva notificação, sem efeito suspensivo.
Atenção à diferença: defesa em 15 dias ÚTEIS; pagamento da multa em 15 dias CORRIDOS.`,
  },
  {
    id: "lesta-84",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "De acordo com o art. 25 da Lei nº 9.537/1997 (LESTA), as infrações são passíveis de penalidades, e algumas delas podem ser cumuladas. Assinale a opção INCORRETA:",
    alternativas: {
      A: "A multa pode ser cumulada com a suspensão do certificado de habilitação.",
      B: "A multa pode ser cumulada com o cancelamento do certificado de habilitação.",
      C: "A demolição de obras e benfeitorias pode ser cumulada com a multa.",
      D: "A suspensão pode ser cumulada com o cancelamento do certificado.",
      E: "A demolição de obras e benfeitorias pode ser cumulada com a suspensão do certificado.",
    },
    correta: "D",
    explicacoes: {
      A: "Afirmação correta (art. 25, parágrafo único — a multa pode ser cumulada com qualquer das outras). Não é a resposta.",
      B: "Afirmação correta (art. 25, parágrafo único). Não é a resposta.",
      C: "Afirmação correta (art. 25, parágrafo único — incisos I e IV cumuláveis com qualquer das outras). Não é a resposta.",
      D: "INCORRETA, portanto é a resposta. Art. 25, parágrafo único — apenas as penalidades dos incisos I (multa) e IV (demolição) podem ser cumuladas com qualquer das outras; não há previsão de cumular suspensão (II) com cancelamento (III).",
      E: "Afirmação correta (art. 25, parágrafo único — a demolição pode ser cumulada com qualquer das outras). Não é a resposta.",
    },
  },
  {
    id: "lesta-85",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "Com relação ao valor das multas e à pena de suspensão do certificado de habilitação, de acordo com os arts. 26 e 27 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "O valor das multas é fixado na própria Lei, sendo atualizado anualmente pela autoridade marítima, e a suspensão não poderá superar seis meses.",
      B: "A autoridade marítima fixa o valor da multa em cada caso, conforme a capacidade econômica do infrator, e a suspensão não poderá superar dois anos.",
      C: "O Poder Executivo fixará a cada cinco anos o valor das multas, e a suspensão do certificado de habilitação não poderá ser superior a doze meses.",
      D: "O Poder Executivo fixará anualmente o valor das multas, e a suspensão do certificado de habilitação poderá ser aplicada por prazo indeterminado.",
      E: "O Poder Executivo fixará anualmente o valor das multas, considerando a gravidade da infração, e a suspensão não poderá ser superior a doze meses.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Art. 26 — o valor das multas é fixado anualmente pelo Poder Executivo; e a suspensão pode chegar a doze meses (art. 27).",
      B: "Errada. Art. 26 — a fixação cabe ao Poder Executivo, considerando a gravidade da infração; e o limite da suspensão é de doze meses (art. 27).",
      C: "Errada. Art. 26 — a fixação é ANUAL.",
      D: "Errada. Art. 27 — a pena de suspensão não poderá ser superior a doze meses.",
      E: "Correta. Art. 26 — “O Poder Executivo fixará anualmente o valor das multas, considerando a gravidade da infração”; art. 27 — “A pena de suspensão não poderá ser superior a doze meses.”",
    },
  },
  {
    id: "lesta-86",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "Um Mestre teve o seu certificado de habilitação cancelado por infração à Lei nº 9.537/1997 (LESTA). De acordo com o art. 28 da Lei, assinale a opção correta:",
    alternativas: {
      A: "Decorridos dois anos, poderá requerer a reabilitação, submetendo-se a todos os requisitos para a certificação.",
      B: "Decorrido um ano, poderá requerer a reabilitação, dispensado de cumprir os requisitos já atendidos anteriormente.",
      C: "O cancelamento é definitivo, não havendo previsão legal de reabilitação do infrator para a mesma habilitação.",
      D: "Decorridos dois anos, o certificado será restabelecido automaticamente, desde que tenha pago todas as multas.",
      E: "Decorridos doze meses, poderá requerer a reabilitação, por ser este o limite máximo das penas previstas na Lei.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 28 — “Decorridos dois anos de imposição da pena de cancelamento, o infrator poderá requerer a sua reabilitação, submetendo-se a todos os requisitos estabelecidos para a certificação de habilitação.”",
      B: "Errada. Art. 28 — o prazo é de dois anos, e o infrator submete-se a TODOS os requisitos para a certificação.",
      C: "Errada. Art. 28 — a Lei prevê a possibilidade de reabilitação após dois anos.",
      D: "Errada. Art. 28 — a reabilitação depende de requerimento e do cumprimento de todos os requisitos; não é automática.",
      E: "Errada. O limite de doze meses refere-se à pena de SUSPENSÃO (art. 27); para a reabilitação após cancelamento, o prazo é de dois anos (art. 28).",
    },
  },
  {
    id: "lesta-87",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "Foi aplicada a pena de demolição de um píer construído irregularmente às margens de um canal navegável. De acordo com o art. 29 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "A demolição será realizada sempre pela autoridade marítima, às suas expensas, por se tratar de pena.",
      B: "A demolição será realizada pelo infrator, que também arcará com a recomposição do local para a navegação.",
      C: "O infrator deve apenas demolir a obra, cabendo à autoridade marítima custear integralmente a recomposição do local.",
      D: "A demolição só pode ser executada pela autoridade marítima após decisão do Tribunal Marítimo.",
      E: "A autoridade marítima não pode demolir a obra por meios próprios nem contratar terceiros para isso.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Art. 29 — a demolição é realizada pelo infrator; se a autoridade marítima a providenciar diretamente, será às expensas do infrator (parágrafo único).",
      B: "Correta. Art. 29 — a demolição será realizada pelo infrator, que arcará também com as despesas referentes à recomposição do local, restaurando as condições anteriormente existentes para a navegação.",
      C: "Errada. Art. 29 — o infrator arca também com as despesas de recomposição do local.",
      D: "Errada. Art. 29, parágrafo único — a Lei não condiciona a demolição direta à decisão do Tribunal Marítimo.",
      E: "Errada. Art. 29, parágrafo único — a autoridade marítima poderá providenciar diretamente a demolição, por seus próprios meios ou pela contratação de terceiros, às expensas do infrator.",
    },
  },
  {
    id: "lesta-88",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    tipo: "afirmativas",
    enunciado: `O condutor de uma lancha, embriagado, trafegou em alta velocidade junto a banhistas, colocando em grave risco a integridade física deles; já havia sido punido antes pela mesma infração. Analise as afirmativas abaixo, relativas às circunstâncias agravantes previstas no art. 30 da Lei nº 9.537/1997 (LESTA):

I) A reincidência é circunstância agravante.
II) A embriaguez é circunstância agravante.
III) A grave ameaça à integridade física de pessoas é circunstância agravante.
IV) A prática da infração no período noturno é circunstância agravante.

Assinale a opção correta:`,
    alternativas: {
      A: "Apenas as afirmativas I) e II) são verdadeiras.",
      B: "Apenas as afirmativas II), III) e IV) são verdadeiras.",
      C: "Apenas as afirmativas I), II) e III) são verdadeiras.",
      D: "Apenas as afirmativas I) e III) são verdadeiras.",
      E: "Todas as afirmativas são verdadeiras.",
    },
    correta: "C",
    comentario: `Art. 30 da LESTA — são circunstâncias agravantes: I - reincidência; II - emprego de embarcação na prática de ato ilícito; III - embriaguez ou uso de outra substância entorpecente ou tóxica; IV - grave ameaça à integridade física de pessoas.
I) Verdadeira — inciso I.
II) Verdadeira — inciso III.
III) Verdadeira — inciso IV.
IV) Falsa — o período noturno não consta do rol do art. 30.`,
  },
  {
    id: "lesta-89",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "De acordo com o art. 30 da Lei nº 9.537/1997 (LESTA), são circunstâncias agravantes as opções abaixo, EXCETO:",
    alternativas: {
      A: "a reincidência.",
      B: "o emprego de embarcação na prática de ato ilícito.",
      C: "a embriaguez ou o uso de outra substância entorpecente ou tóxica.",
      D: "a ausência de antecedentes do infrator.",
      E: "a grave ameaça à integridade física de pessoas.",
    },
    correta: "D",
    explicacoes: {
      A: "Afirmação correta (art. 30, I). Não é a resposta.",
      B: "Afirmação correta (art. 30, II). Não é a resposta.",
      C: "Afirmação correta (art. 30, III). Não é a resposta.",
      D: "INCORRETA, portanto é a resposta. O art. 30 não prevê essa circunstância; ao contrário, a agravante é a reincidência (inciso I).",
      E: "Afirmação correta (art. 30, IV). Não é a resposta.",
    },
  },
  {
    id: "lesta-90",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "Um município recebeu, por delegação da autoridade marítima, a fiscalização do tráfego de embarcações nas áreas adjacentes às suas praias. De acordo com os arts. 31 e 35 da Lei nº 9.537/1997 (LESTA), assinale a opção correta quanto às multas aplicadas pelo município nessa hipótese:",
    alternativas: {
      A: "As multas são arrecadadas pela autoridade marítima e repassadas ao município fiscalizador.",
      B: "O município pode aplicar multa e também a suspensão do certificado de habilitação do condutor.",
      C: "As multas aplicadas pelo município excluem as penalidades previstas nas posturas municipais.",
      D: "As multas são arrecadadas pelo município e empregadas na sinalização náutica de suas praias.",
      E: "As multas aplicadas pelos órgãos municipais não são arrecadadas pela autoridade marítima.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Art. 35 — as multas do inciso I do art. 31 são justamente a exceção à arrecadação pela autoridade marítima.",
      B: "Errada. Art. 31, I — aos órgãos municipais cabe a aplicação da pena de MULTA; nos demais casos, a aplicação cabe à autoridade designada pela autoridade marítima (inciso II).",
      C: "Errada. Art. 31, I — a multa é aplicada “sem prejuízo das penalidades previstas nas leis e posturas municipais”.",
      D: "Errada. A Lei não dispõe sobre essa destinação; o emprego em fiscalização refere-se às multas arrecadadas pela autoridade marítima (art. 35).",
      E: "Correta. Art. 35 — as multas, EXCETO as previstas no inciso I do art. 31 (aplicadas pelos órgãos municipais, na hipótese do art. 6º), serão arrecadadas pela autoridade marítima.",
    },
  },
  {
    id: "lesta-91",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "Durante inquérito administrativo instaurado para apurar um abalroamento, foi constatada uma infração às normas da autoridade marítima. De acordo com o art. 33 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "É vedada a aplicação das sanções da Lei antes da decisão final do Tribunal Marítimo, salvo no caso de poluição das águas.",
      B: "As sanções da Lei devem ser aplicadas de imediato, independentemente do andamento do inquérito administrativo.",
      C: "É vedada a aplicação das sanções antes da decisão do Tribunal Marítimo, sem qualquer exceção prevista na Lei.",
      D: "O inquérito é instaurado pelo Tribunal Marítimo e julgado pela autoridade marítima, a quem cabe aplicar as sanções cabíveis.",
      E: "Os acidentes e fatos ocorridos nas plataformas não são apurados por inquérito, por não serem embarcações.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 33, parágrafo único — é vedada a aplicação das sanções previstas na Lei antes da decisão final do Tribunal Marítimo, sempre que uma infração for constatada no curso de inquérito administrativo para apurar fato ou acidente da navegação, com exceção da hipótese de poluição das águas.",
      B: "Errada. Art. 33, parágrafo único — nesses casos, é vedada a aplicação das sanções antes da decisão final do Tribunal Marítimo.",
      C: "Errada. Art. 33, parágrafo único — a exceção é a hipótese de poluição das águas.",
      D: "Errada. Art. 33, caput — o inquérito administrativo é instaurado pela autoridade marítima, para posterior julgamento no Tribunal Marítimo.",
      E: "Errada. Art. 33, caput — os acidentes e fatos da navegação, “aí incluídos os ocorridos nas plataformas”, são apurados por inquérito administrativo.",
    },
  },
  {
    id: "lesta-92",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "Uma embarcação encalhou e, em consequência, derramou óleo no mar. No curso do inquérito administrativo, constatou-se infração relacionada à poluição. De acordo com o art. 33 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "Nenhuma sanção pode ser aplicada antes da decisão final do Tribunal Marítimo sobre o encalhe.",
      B: "As sanções relativas à poluição das águas podem ser aplicadas antes da decisão do Tribunal Marítimo.",
      C: "O inquérito deve ser arquivado, pois a poluição é apurada exclusivamente pelo órgão ambiental.",
      D: "A apuração do encalhe é feita pelo Tribunal Marítimo, que também aplica as sanções da LESTA.",
      E: "As sanções relativas à poluição só podem ser aplicadas após o trânsito em julgado no Judiciário.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Art. 33, parágrafo único — a hipótese de poluição das águas é exceção expressa à vedação.",
      B: "Correta. Art. 33, parágrafo único — a vedação de aplicar sanções antes da decisão final do Tribunal Marítimo comporta exceção na hipótese de poluição das águas.",
      C: "Errada. Art. 33, caput — os acidentes e fatos da navegação são apurados por inquérito administrativo instaurado pela autoridade marítima.",
      D: "Errada. Art. 33, caput — a apuração é feita por inquérito da autoridade marítima, para posterior julgamento no Tribunal Marítimo.",
      E: "Errada. Art. 33, parágrafo único — no caso de poluição das águas, as sanções podem ser aplicadas antes mesmo da decisão do Tribunal Marítimo.",
    },
  },
  {
    id: "lesta-93",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "Uma empresa realizava, sem autorização, lavra de minerais no leito de um rio navegável, utilizando uma draga operada por um funcionário. De acordo com o art. 34 da Lei nº 9.537/1997 (LESTA), assinale a opção correta quanto à responsabilidade pelas infrações:",
    alternativas: {
      A: "Responde exclusivamente o autor material da infração, isto é, o funcionário que operava a draga no momento em que foi realizada a fiscalização.",
      B: "Responde exclusivamente a empresa que realiza a lavra, por ser a beneficiária econômica da atividade irregular no rio.",
      C: "Respondem solidária e isoladamente o proprietário, o armador ou o preposto da draga, a empresa que realiza a lavra e o autor material.",
      D: "Respondem subsidiariamente o proprietário da draga e a empresa, somente se o autor material não puder pagar a multa.",
      E: "Responde somente o proprietário da draga, por ser a embarcação o instrumento utilizado na prática da infração.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Art. 34 — a responsabilidade é solidária e isolada, alcançando, além do autor material (IV), os demais responsáveis.",
      B: "Errada. Art. 34 — a empresa responde (III), mas não exclusivamente.",
      C: "Correta. Art. 34 — respondem solidária e isoladamente: I - no caso de embarcação, o proprietário, o armador ou preposto; III - a pessoa física ou jurídica que realizar pesquisa ou lavra de minerais; IV - o autor material.",
      D: "Errada. Art. 34 — a responsabilidade é solidária e isolada, e não subsidiária.",
      E: "Errada. Art. 34 — respondem também quem realiza a lavra (III) e o autor material (IV).",
    },
  },
  {
    id: "lesta-94",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    tipo: "sequencia",
    enunciado: `Coloque (V) verdadeiro ou (F) falso nas afirmativas abaixo, de acordo com o Capítulo V (Das Penalidades) da Lei nº 9.537/1997 (LESTA), e assinale a opção correta:

( ) Constatada a infração, será lavrado o Auto de Infração pela autoridade competente designada pela autoridade marítima.
( ) O proprietário ou construtor da obra responde solidária e isoladamente pelas infrações da Lei.
( ) As multas arrecadadas pela autoridade marítima serão empregadas nas atividades de fiscalização da Lei e das normas decorrentes.
( ) As penalidades previstas são multa, suspensão do certificado de habilitação, cancelamento do certificado de habilitação, demolição de obras e benfeitorias e apreensão da embarcação.
( ) A decisão sobre o Auto de Infração dispensa fundamentação quando o infrator for revel.`,
    alternativas: {
      A: "(V) (F) (V) (F) (F)",
      B: "(V) (V) (F) (V) (F)",
      C: "(F) (V) (V) (F) (V)",
      D: "(V) (V) (V) (F) (F)",
      E: "(V) (V) (V) (V) (F)",
    },
    correta: "D",
    comentario: `Item a item:
1º Verdadeiro — art. 23, caput.
2º Verdadeiro — art. 34, II.
3º Verdadeiro — art. 35: o montante auferido é empregado nas atividades de fiscalização desta Lei e das normas decorrentes.
4º Falso — art. 25: as penalidades são multa, suspensão, cancelamento do certificado e demolição de obras e benfeitorias. A apreensão da embarcação é MEDIDA ADMINISTRATIVA (art. 16, II).
5º Falso — art. 24, caput: a decisão deve ser “devidamente fundamentada”; a Lei não prevê dispensa de fundamentação no caso de revelia.`,
  },
  {
    id: "lesta-95",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. V – Das Penalidades",
    enunciado: "Um condutor de embarcação foi intimado da decisão que lhe aplicou multa e decidiu não recorrer. De acordo com o art. 32 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "Disporá de quinze dias úteis, contados do recebimento do Auto, para pagar a multa.",
      B: "Disporá de cinco dias úteis, contado da notificação, para pagar a multa aplicada.",
      C: "Disporá de trinta dias, a contar da intimação, para pagar a multa aplicada.",
      D: "Deverá pagar a multa no ato da intimação, sob pena de apreensão da embarcação.",
      E: "Disporá de quinze dias corridos, a contar da intimação, para pagar a multa.",
    },
    correta: "E",
    explicacoes: {
      A: "Errada. Quinze dias úteis, contados do recebimento do Auto, é o prazo de DEFESA (art. 23, § 1º).",
      B: "Errada. Cinco dias úteis é o prazo de RECURSO (art. 24, § 1º).",
      C: "Errada. Trinta dias é o prazo para a autoridade proferir a DECISÃO (art. 24, caput).",
      D: "Errada. Art. 32 — o infrator dispõe de quinze dias corridos, a contar da intimação, para o pagamento.",
      E: "Correta. Art. 32 — “Ressalvado o disposto no § 2º do art. 24 desta Lei, o infrator disporá do prazo de quinze dias corridos, a contar da intimação, para pagar a multa.”",
    },
  },
  {
    id: "lesta-96",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. VI – Disposições Finais e Transitórias",
    enunciado: "Ao elaborar uma nova norma sobre equipamentos de salvatagem, a autoridade marítima deve observar os compromissos internacionais assumidos pelo Brasil. De acordo com o art. 36 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "As normas decorrentes da Lei obedecerão, no que couber, aos atos e resoluções internacionais ratificados pelo Brasil.",
      B: "As normas decorrentes da Lei prevalecem sobre os atos internacionais ratificados pelo Brasil, em caso de conflito entre eles.",
      C: "As normas decorrentes da Lei obedecerão a todos os atos internacionais, ainda que não ratificados pelo Brasil.",
      D: "Os atos internacionais ratificados aplicam-se apenas aos navios estrangeiros em águas sob jurisdição nacional.",
      E: "As normas decorrentes da Lei obedecerão aos atos internacionais apenas quanto ao controle da poluição ambiental.",
    },
    correta: "A",
    explicacoes: {
      A: "Correta. Art. 36 — as normas decorrentes da Lei obedecerão, no que couber, aos atos e resoluções internacionais ratificados pelo Brasil, especificamente aos relativos à salvaguarda da vida humana nas águas, à segurança da navegação e ao controle da poluição ambiental causada por embarcações.",
      B: "Errada. Art. 36 — as normas decorrentes da Lei devem OBEDECER, no que couber, aos atos internacionais ratificados.",
      C: "Errada. Art. 36 — a obediência refere-se aos atos e resoluções internacionais RATIFICADOS pelo Brasil.",
      D: "Errada. Art. 36 — trata-se de diretriz para as normas decorrentes da Lei, aplicáveis também às embarcações brasileiras; e o Comandante deve cumprir os atos ratificados (art. 8º, I).",
      E: "Errada. Art. 36 — além do controle da poluição, os atos referem-se à salvaguarda da vida humana nas águas e à segurança da navegação.",
    },
  },
  {
    id: "lesta-97",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. VI – Disposições Finais e Transitórias",
    enunciado: "Um armador discordou de uma norma baixada por uma Capitania dos Portos em decorrência da Lei nº 9.537/1997 (LESTA). De acordo com o art. 37 da Lei, assinale a opção correta:",
    alternativas: {
      A: "A arguição deve ser encaminhada diretamente ao Tribunal Marítimo, órgão competente para julgar a validade das normas marítimas expedidas.",
      B: "A arguição será encaminhada à autoridade que aprovou a norma e, em grau de recurso, à autoridade a que esta estiver subordinada.",
      C: "A arguição será encaminhada ao Poder Executivo, a quem cabe regulamentar a Lei e rever as normas decorrentes dela.",
      D: "A arguição contra normas da autoridade marítima não é admitida na esfera administrativa, cabendo apenas a via judicial.",
      E: "A arguição será encaminhada à autoridade diplomática, que representa a autoridade marítima nos assuntos da Lei.",
    },
    correta: "B",
    explicacoes: {
      A: "Errada. Art. 37 — a arguição é encaminhada à autoridade que aprovou a norma; o Tribunal Marítimo julga acidentes e fatos da navegação (art. 33).",
      B: "Correta. Art. 37 — a arguição contra normas ou atos baixados em decorrência da Lei será encaminhada à autoridade que os aprovou e, em grau de recurso, à autoridade à qual esta estiver subordinada.",
      C: "Errada. Art. 37 — a arguição segue para a autoridade que aprovou a norma e, em recurso, para a autoridade superior.",
      D: "Errada. Art. 37 — a Lei prevê expressamente a arguição na esfera administrativa.",
      E: "Errada. A autoridade diplomática representa a autoridade marítima no EXTERIOR (art. 3º, parágrafo único), o que não se aplica ao caso.",
    },
  },
  {
    id: "lesta-98",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. VI – Disposições Finais e Transitórias",
    enunciado: "Uma empresa solicitou à autoridade marítima a homologação de um equipamento e a emissão de um certificado. Com relação às despesas desses serviços, de acordo com o art. 38 da Lei nº 9.537/1997 (LESTA), assinale a opção correta:",
    alternativas: {
      A: "Serão custeadas pela União, pois a homologação de equipamentos é atividade inerente à segurança da navegação.",
      B: "Serão indenizadas pelos interessados, e os emolumentos, fixados anualmente pelo Poder Executivo, pagos após a conclusão do serviço.",
      C: "Serão indenizadas pelos interessados, e os emolumentos, estipulados pela autoridade marítima, pagos no ato da solicitação.",
      D: "Serão indenizadas pelos interessados apenas quando o serviço for executado por entidade especializada delegada.",
      E: "Serão pagas pelos interessados, e os emolumentos, fixados em lei, quitados no ato da entrega do certificado.",
    },
    correta: "C",
    explicacoes: {
      A: "Errada. Art. 38 — as despesas serão indenizadas pelos interessados.",
      B: "Errada. Art. 38, parágrafo único — os valores são estipulados pela autoridade marítima e pagos no ato da SOLICITAÇÃO; a fixação anual pelo Poder Executivo refere-se às multas (art. 26).",
      C: "Correta. Art. 38 — as despesas com os serviços prestados pela autoridade marítima, tais como vistorias, testes e homologação de equipamentos, pareceres, perícias, emissão de certificados e outros, serão indenizadas pelos interessados; parágrafo único — os emolumentos terão seus valores estipulados pela autoridade marítima e serão pagos no ato da solicitação do serviço.",
      D: "Errada. Art. 38 — a indenização alcança os serviços prestados pela autoridade marítima, sem essa restrição.",
      E: "Errada. Art. 38, parágrafo único — os emolumentos são estipulados pela autoridade marítima e pagos no ato da solicitação do serviço.",
    },
  },
  {
    id: "lesta-99",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. VI – Disposições Finais e Transitórias",
    enunciado: "Com relação à autoridade marítima, à regulamentação e à vigência da Lei nº 9.537/1997 (LESTA), de acordo com os arts. 39 a 41 da Lei, assinale a opção correta:",
    alternativas: {
      A: "A autoridade marítima é exercida pelo Ministério dos Transportes, e a Lei entrou em vigor na data de sua publicação.",
      B: "A autoridade marítima é exercida pelo Tribunal Marítimo, e a Lei deveria ser regulamentada em noventa dias da data de sua publicação.",
      C: "A autoridade marítima é exercida pelo Ministério da Marinha, e a Lei entrou em vigor noventa dias após a sua publicação.",
      D: "A autoridade marítima é exercida pelo Ministério da Marinha, e a Lei entrou em vigor cento e oitenta dias após a sua publicação.",
      E: "A autoridade marítima é exercida pela Autoridade Portuária, e a Lei deveria ser regulamentada em cento e oitenta dias.",
    },
    correta: "D",
    explicacoes: {
      A: "Errada. Art. 39 — a autoridade marítima é exercida pelo Ministério da Marinha; e a vigência iniciou-se cento e oitenta dias após a publicação (art. 41).",
      B: "Errada. Art. 39 — a autoridade marítima é exercida pelo Ministério da Marinha; e o prazo de regulamentação era de cento e oitenta dias (art. 40).",
      C: "Errada. Art. 41 — o prazo de vacância é de cento e oitenta dias.",
      D: "Correta. Art. 39 — “A autoridade marítima é exercida pelo Ministério da Marinha”; art. 41 — “Esta Lei entra em vigor cento e oitenta dias após a data de sua publicação”. O art. 40 previa a regulamentação pelo Poder Executivo em cento e oitenta dias.",
      E: "Errada. Art. 39 — a autoridade marítima é exercida pelo Ministério da Marinha.",
    },
  },
  {
    id: "lesta-100",
    prova: "LESTA",
    tema: "Legislação e Normas",
    capitulo: "Cap. VI – Disposições Finais e Transitórias",
    tipo: "sequencia",
    enunciado: `Coloque (V) verdadeiro ou (F) falso nas afirmativas abaixo, de acordo com o Capítulo VI (Disposições Finais e Transitórias) da Lei nº 9.537/1997 (LESTA), e assinale a opção correta:

( ) As despesas com vistorias, pareceres e perícias prestados pela autoridade marítima, em decorrência da aplicação da Lei, serão indenizadas pelos interessados.
( ) O Poder Executivo regulamentará a Lei no prazo de cento e oitenta dias, contado a partir da data de sua publicação.
( ) Os emolumentos pelos serviços prestados pela autoridade marítima serão pagos após a conclusão do serviço.
( ) A arguição contra normas baixadas em decorrência da Lei será encaminhada, em grau de recurso, à autoridade à qual a autoridade que as aprovou estiver subordinada.
( ) As normas decorrentes da Lei obedecerão, no que couber, a quaisquer atos internacionais, independentemente de ratificação.`,
    alternativas: {
      A: "(V) (F) (F) (V) (F)",
      B: "(V) (V) (V) (V) (F)",
      C: "(F) (V) (F) (V) (V)",
      D: "(V) (V) (F) (F) (F)",
      E: "(V) (V) (F) (V) (F)",
    },
    correta: "E",
    comentario: `Item a item:
1º Verdadeiro — art. 38, caput.
2º Verdadeiro — art. 40.
3º Falso — art. 38, parágrafo único: os emolumentos são pagos NO ATO DA SOLICITAÇÃO do serviço.
4º Verdadeiro — art. 37.
5º Falso — art. 36: as normas obedecerão, no que couber, aos atos e resoluções internacionais RATIFICADOS pelo Brasil.`,
  },
);
