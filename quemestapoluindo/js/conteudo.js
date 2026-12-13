// ===== CONTEÚDO DO JOGO "QUEM ESTÁ POLUINDO?" =====
// Lugares, tarefas, sabotagens, atalhos e textos. Tudo vem do Atlas Macacu (páginas indicadas) e das posições
// já conferidas no mapa da Expedição. O editor protegido (editor.html) pode mudar posições e textos.
window.QEP = {
  versao: 1,
  // ponto inicial de todos e botão de reunião de emergência
  base: { nome: "Base da Expedição", lugar: "Sede", x: 741, z: 343 },

  // ---------- tarefas dos Guardiões ----------
  // tipo = minijogo; esfera = geoesfera; pag = página do Atlas para o "Saiba mais"
  tarefas: [
    { id: "agua_sede", esfera: "hidrosfera", nome: "Medir a qualidade da água", lugar: "Rio Macacu, na Sede", x: 711, z: 359.5, tipo: "frasco", curso: "alto",
      saiba: "As águas do município têm boa qualidade e grande quantidade, garantidas pelas chuvas frequentes e pela Mata Atlântica das Unidades de Conservação. A bacia Guapi-Macacu é um manancial estratégico para o abastecimento.", pag: 75 },
    { id: "agua_japuiba", esfera: "hidrosfera", nome: "Medir a qualidade da água", lugar: "Rio Macacu, em Japuíba", x: 588, z: 627, tipo: "frasco", curso: "medio",
      saiba: "A bacia Guapi-Macacu tem boa qualidade ambiental nos trechos médios e altos. Esgoto, lixo e agrotóxicos que chegam ao rio pioram a água de quem mora mais abaixo.", pag: 75 },
    { id: "lixo_papucaia", esfera: "hidrosfera", nome: "Retirar o lixo do afluente", lugar: "Afluente em Papucaia", x: 480, z: 718, tipo: "separar",
      saiba: "Desde 2010 o município tem coleta seletiva, com um centro de triagem em Bengalas e parceria com catadores de material reciclável. O lixo comum vai para um aterro sanitário licenciado.", pag: 105 },
    { id: "lixo_sede", esfera: "hidrosfera", nome: "Retirar o lixo do afluente", lugar: "Rio Macacu, perto do Centro", x: 706, z: 331, tipo: "separar",
      saiba: "Por muitos anos o lixo do município foi para lixões a céu aberto, sem controle. Só recentemente os resíduos passaram a ir para um aterro sanitário.", pag: 104 },
    { id: "mudas_taboado", esfera: "hidrosfera", nome: "Plantar mudas na mata ciliar", lugar: "Porto Taboado", x: 631.2, z: 534.8, tipo: "plantar",
      saiba: "A APA da Bacia do Rio Macacu protege uma faixa nas margens dos rios: 150 metros de cada lado nos rios Macacu e Guapiaçu e 50 metros nos afluentes.", pag: 91 },
    { id: "mudas_setenta", esfera: "hidrosfera", nome: "Plantar mudas na mata ciliar", lugar: "Setenta", x: 587.5, z: 488, tipo: "plantar",
      saiba: "A mata ciliar segura o solo da margem, filtra a água da chuva e evita o assoreamento do rio.", pag: 91 },
    { id: "rochas_colegio", esfera: "litosfera", nome: "Registrar as rochas", lugar: "Pedra do Colégio", x: 791.6, z: 404.4, tipo: "rochas",
      saiba: "A Pedra do Colégio, Monumento Natural Municipal com 300 metros de altura, é feita de gnaisse do Grupo São Fidélis: as rochas mais antigas do município, de 630 a 615 milhões de anos.", pag: 85 },
    { id: "encosta_tuim", esfera: "litosfera", nome: "Conter a erosão na encosta", lugar: "Tuim, na Sede", x: 710.9, z: 320.5, tipo: "encosta",
      saiba: "No entorno da Sede, perto das escarpas, são maiores os riscos de movimentos de massa nas encostas e de enxurradas. Em 2022 houve deslizamento na Rua da Usina, no Tuim.", pag: 82 },
    { id: "areia_guapiacu", esfera: "litosfera", nome: "Conter as retroescavadeiras", lugar: "Vale do rio Guapiaçu", x: 427, z: 409, tipo: "retro",
      saiba: "No vale do Guapiaçu há extração de areia dos sedimentos acumulados no Quaternário. A APA da Bacia do Rio Macacu limita a extração de areia para proteger os rios.", pag: 91 },
    { id: "estacao_taboado", esfera: "atmosfera", nome: "Ler a estação meteorológica", lugar: "Porto Taboado", x: 636, z: 492, tipo: "estacao",
      saiba: "Na Sede, fevereiro é o mês mais chuvoso (200 mm) e junho o menos chuvoso (41 mm). Fevereiro também é o mais quente, com média de 27 °C.", pag: 68 },
    { id: "balao_soarinho", esfera: "atmosfera", nome: "Soltar o balão meteorológico", lugar: "Serra do Soarinho", x: 656.4, z: 689.6, tipo: "balao",
      saiba: "Quanto mais alto, mais frio: no norte do município, as altitudes elevadas deixam as temperaturas mais amenas, e o clima passa de tropical a subtropical.", pag: 69 },
    { id: "sirene_tuim", esfera: "atmosfera", nome: "Acionar a sirene da Defesa Civil", lugar: "Sede (Tuim)", x: 736.5, z: 348.9, tipo: "sirene",
      saiba: "Os maiores riscos de inundação estão nas planícies dos rios, na baixada, onde fica a maioria dos núcleos urbanos. Ao ouvir a sirene, saia da área de risco.", pag: 82 },
    { id: "sirene_japuiba", esfera: "atmosfera", nome: "Acionar a sirene da Defesa Civil", lugar: "Japuíba (encostas do Soarinho)", x: 622, z: 607, tipo: "sirene",
      saiba: "As encostas íngremes do Maciço Alcalino de Soarinho, perto de Japuíba e de Papucaia, têm riscos de movimentos de massa e de enxurradas.", pag: 82 },
    { id: "aceiro_cavada", esfera: "pirosfera", nome: "Fazer o aceiro preventivo", lugar: "Capoeira na Cavada", x: 614, z: 640, tipo: "aceiro",
      saiba: "Ainda há um grande número de queimadas no município, principalmente em áreas de capoeira, o começo da recuperação da mata. Algumas estão sendo trocadas por pastos.", pag: 87 },
    { id: "fogo_valerio", esfera: "pirosfera", nome: "Apagar o incêndio na mata", lugar: "Mata do Valério", x: 781.6, z: 249.2, tipo: "apagar",
      saiba: "Cachoeiras de Macacu tem cerca de 50% de cobertura de Mata Atlântica e é o município que mais preserva esse bioma no estado do Rio de Janeiro, em números absolutos.", pag: 87 },
    { id: "quintal_papucainha", esfera: "pirosfera", nome: "Conversar sobre queimar lixo", lugar: "Quintais de Papucainha", x: 736.2, z: 623.7, tipo: "conversa",
      saiba: "O município tem coleta de lixo em todos os setores, com dias marcados: queimar lixo no quintal não é necessário e faz mal à saúde.", pag: 105 },
    { id: "quintal_gleba", esfera: "pirosfera", nome: "Conversar sobre queimar lixo", lugar: "Quintais da Gleba Colégio", x: 460.7, z: 776.8, tipo: "conversa",
      saiba: "A Gleba Colégio está no setor de coleta de Papucaia, com dias de coleta definidos pela autarquia municipal.", pag: 105 },
  ],

  // ---------- Tarefas do Atlas (bônus): a resposta está no Atlas ----------
  atlas: {
    mudas_taboado: { perg: "Segundo o Atlas, qual é a largura da faixa protegida pela APA da Bacia do Rio Macacu em cada margem dos rios Macacu e Guapiaçu?", op: ["50 metros", "100 metros", "150 metros", "500 metros"], ok: 2, pag: 91, onde: "Unidades de Conservação, item c" },
    rochas_colegio: { perg: "Quantos metros de altura tem a Pedra do Colégio, segundo a legenda da foto no Atlas?", op: ["100 metros", "300 metros", "684 metros", "1.719 metros"], ok: 1, pag: 85, onde: "legenda da foto da Pedra do Colégio" },
    estacao_taboado: { perg: "Qual é o mês mais chuvoso na Sede, segundo o Atlas?", op: ["Dezembro", "Janeiro", "Fevereiro", "Março"], ok: 2, pag: 68, onde: "texto sobre o clima da Sede" },
    sirene_tuim: { perg: "Em que lugar da Sede o Atlas registra um deslizamento em 2022?", op: ["Rua da Usina, no Tuim", "Praça Macedo Soares", "Estrada da Boa Vista", "Rua das Pedras"], ok: 0, pag: 82, onde: "legenda da foto do deslizamento" },
    lixo_papucaia: { perg: "Onde fica o centro de triagem da coleta seletiva do município, segundo o Atlas?", op: ["Japuíba", "Bengalas", "Papucaia", "Boca do Mato"], ok: 1, pag: 105, onde: "texto sobre a coleta seletiva" },
    aceiro_cavada: { perg: "Segundo o Atlas, cerca de quanto do município ainda tem cobertura de Mata Atlântica?", op: ["10%", "25%", "50%", "90%"], ok: 2, pag: 87, onde: "texto sobre a Mata Atlântica" },
    areia_guapiacu: { perg: "Qual Unidade de Conservação, segundo o Atlas, limita a extração de areia para proteger os recursos hídricos?", op: ["Parque Estadual dos Três Picos", "APA da Bacia do Rio Macacu", "Monumento Natural da Pedra do Colégio", "APA do Rio São João"], ok: 1, pag: 91, onde: "Unidades de Conservação, item c" },
    balao_soarinho: { perg: "Qual é o ponto culminante do município, segundo o Atlas?", op: ["Pedra do Faraó", "Pedra do Focinho de Porco", "Pico da Caledônia", "Pedra do Colégio"], ok: 2, pag: 84, onde: "texto sobre a geodiversidade" },
    agua_japuiba: { perg: "Segundo o Atlas, em quais trechos a bacia Guapi-Macacu tem boa qualidade ambiental?", op: ["Só no baixo curso", "Nos trechos médios e altos", "Só perto da Baía de Guanabara", "Em nenhum trecho"], ok: 1, pag: 75, onde: "texto sobre a bacia Guapi-Macacu" },
  },

  // ---------- atalhos (trilhas e passagens) ----------
  // sab: true = só o Sabotador conhece (os Guardiões não veem a placa)
  atalhos: [
    { id: "a1", a: { x: 748, z: 352, nome: "Sede" }, b: { x: 646, z: 486, nome: "Porto Taboado" }, sab: false },
    { id: "a2", a: { x: 630, z: 500, nome: "Porto Taboado" }, b: { x: 612, z: 602, nome: "Japuíba" }, sab: false },
    { id: "a3", a: { x: 628, z: 618, nome: "Japuíba" }, b: { x: 490, z: 708, nome: "Papucaia" }, sab: false },
    { id: "a4", a: { x: 476, z: 696, nome: "Papucaia" }, b: { x: 440, z: 414, nome: "Vale do Guapiaçu" }, sab: false },
    { id: "a5", a: { x: 759, z: 335, nome: "Sede" }, b: { x: 494, z: 716, nome: "Papucaia" }, sab: true },
    { id: "a6", a: { x: 786, z: 398, nome: "Pedra do Colégio" }, b: { x: 616, z: 616, nome: "Japuíba" }, sab: true },
    { id: "a7", a: { x: 772, z: 262, nome: "Valério" }, b: { x: 650, z: 680, nome: "Serra do Soarinho" }, sab: true },
  ],

  // ---------- sabotagens ----------
  // onde: lugares possíveis; resolve: minijogo que resolve; crise: segundos para resolver (o Sabotador vence se acabar)
  sabotagens: {
    lixo: { nome: "Lixo no rio", icone: "🗑️", desc: "Suja um trecho de rio. As tarefas desse rio ficam mais demoradas.", resolve: "separar", ganho: 8, porSeg: 0.08,
      onde: [{ x: 700, z: 352, lugar: "Rio Macacu, na Sede" }, { x: 596, z: 620, lugar: "Rio Macacu, em Japuíba" }, { x: 486, z: 724, lugar: "Afluente em Papucaia" }, { x: 440, z: 398, lugar: "Rio Guapiaçu" }] },
    queimada: { nome: "Queimada na mata", icone: "🔥", desc: "Abre um foco de fogo que se espalha. Crise: 2 Guardiões precisam apagar juntos.", resolve: "apagar", ganho: 10, crise: 45, juntos: 2,
      onde: [{ x: 786.7, z: 217, lugar: "Mata do Valério" }, { x: 634.9, z: 637, lugar: "Capoeira da Cavada" }, { x: 779.6, z: 705.1, lugar: "Mata de Papucainha" }, { x: 635.8, z: 761.9, lugar: "Mata do Soarinho" }] },
    quintal: { nome: "Queima de lixo no quintal", icone: "💨", desc: "Fumaça numa localidade. Se ninguém conversar com os moradores, pode virar incêndio.", resolve: "conversa", ganho: 6, porSeg: 0.06, viraCrise: 60,
      onde: [{ x: 728, z: 612, lugar: "Papucainha" }, { x: 468, z: 770, lugar: "Gleba Colégio" }, { x: 622, z: 598, lugar: "Japuíba" }, { x: 760, z: 330, lugar: "Sede" }] },
    assoreamento: { nome: "Assoreamento", icone: "⛰️", desc: "Um afluente fica bloqueado pelos sedimentos e as áreas próximas começam a alagar. Crise: desobstruir o afluente E acionar a sirene.", resolve: "desobstruir", ganho: 10, crise: 75,
      onde: [{ x: 600, z: 612, lugar: "Afluente em Japuíba", sirene: "sirene_japuiba" }, { x: 718, z: 356, lugar: "Afluente na Sede", sirene: "sirene_tuim" }] },
    areia: { nome: "Extração irregular de areia", icone: "🚜", desc: "Retroescavadeiras no leito do rio. Pioram o assoreamento com o tempo.", resolve: "retro", ganho: 6, porSeg: 0.12,
      onde: [{ x: 424, z: 412, lugar: "Vale do rio Guapiaçu" }, { x: 613, z: 512, lugar: "Rio Macacu, perto do Setenta" }] },
    desmatamento: { nome: "Desmatamento da mata ciliar", icone: "🪓", desc: "Desfaz mudas plantadas e diminui a barra de tarefas.", resolve: "plantar", ganho: 6, tiraBarra: 6,
      onde: [{ x: 631.2, z: 534.8, lugar: "Porto Taboado" }, { x: 587.5, z: 488, lugar: "Setenta" }] },
    neblina: { nome: "Neblina e fumaça", icone: "🌫️", desc: "Diminui por um tempo a visão de todos os Guardiões. Passa sozinha ou consertando a estação meteorológica.", resolve: "estacao", ganho: 4, dura: 35,
      onde: [{ x: 636, z: 492, lugar: "Estação meteorológica de Porto Taboado" }] },
  },

  // ---------- "Na vida real" (Relatório Ambiental) ----------
  vidaReal: {
    lixo: { titulo: "Lixo nos rios", txt: "O lixo jogado nas margens chega aos rios e piora a água de quem mora mais abaixo. Em Cachoeiras de Macacu, o lixo já foi para lixões a céu aberto; hoje vai para um aterro sanitário, e há coleta seletiva com catadores e Ecopontos.", pag: "104 e 105" },
    queimada: { titulo: "Queimadas", txt: "Ainda há muitas queimadas no município, principalmente nas capoeiras, áreas onde a mata está se recuperando. Viu fogo na mata? Afaste-se e ligue para os Bombeiros (193) ou para a Defesa Civil (199).", pag: 87 },
    quintal: { titulo: "Queima de lixo nos quintais", txt: "Queimar lixo solta fumaça que faz mal à saúde e, no tempo seco, o fogo pode escapar para a mata. O município tem coleta de lixo com dias marcados em cada setor.", pag: 105 },
    assoreamento: { titulo: "Assoreamento e alagamentos", txt: "No fim do século XIX, a erosão das encostas encheu os rios de sedimentos e a navegação fluvial entrou em colapso pelo assoreamento. Hoje, os maiores riscos de inundação estão nas planícies dos rios, onde fica a maioria dos núcleos urbanos.", pag: "80 e 82" },
    areia: { titulo: "Extração de areia", txt: "A areia das construções sai, em parte, dos sedimentos do vale do Guapiaçu. A APA da Bacia do Rio Macacu foi criada também para limitar a extração de areia e proteger os rios.", pag: "60 e 91" },
    desmatamento: { titulo: "Desmatamento", txt: "O município tem cerca de 50% de Mata Atlântica, mas ainda há desmatamentos, por exemplo pela especulação imobiliária. Nas margens dos rios, a faixa protegida chega a 150 metros de cada lado.", pag: "87 e 91" },
    neblina: { titulo: "Fumaça no ar", txt: "A fumaça das queimadas e do lixo queimado piora o ar e esconde a paisagem. A floresta em pé ajuda a manter o clima e as chuvas da região.", pag: 87 },
  },

  // ---------- frases prontas das reuniões ----------
  // [lugar], [jogador] e [tarefa] viram listas para escolher
  frases: [
    "Onde eu estava: [lugar].",
    "Vi [jogador] neste lugar: [lugar].",
    "Estava fazendo a tarefa [tarefa].",
    "[jogador] estava comigo.",
    "Desconfio de [jogador].",
    "[jogador] é de confiança.",
    "A sabotagem foi neste lugar: [lugar].",
    "Não vi ninguém.",
    "Vi alguém usar um atalho escondido.",
    "Vamos pular a votação.",
  ],

  // textos de ajuda
  textos: {
    guardiao: "Você é GUARDIÃO. Faça as suas tarefas pelo município e descubra quem está poluindo. Cuidado: o Sabotador pode isolar quem estiver sozinho.",
    sabotador: "Você é o SABOTADOR. Polua o município sem ser descoberto: use o menu de sabotagens, isole Guardiões que estiverem sozinhos e finja fazer tarefas.",
    isolado: "VOCÊ FOI ISOLADO! Sem rádio, você não fala nas reuniões nem vota, mas ainda pode andar pelo mapa e fazer tarefas para ajudar a barra.",
  },
};
