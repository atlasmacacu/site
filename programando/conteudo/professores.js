/* Área do professor: textos gerais. Os guias de cada lição ficam em guias.js. */
window.PROFESSORES = {

intro: "<p>O curso <b>Programando com o Atlas</b> é o mesmo para todo mundo: crianças, jovens e adultos aprendem com os mesmos textos e os mesmos desafios. Esta área é um complemento para quem vai <b>ensinar</b>. Aqui ficam os guias de cada lição e ideias para usar o site e os jogos do Atlas Macacu em aulas de qualquer disciplina, não só de Geografia ou de Informática.</p><p>Uma sugestão: faça você mesmo(a) as lições antes, como estudante. É a melhor forma de prever onde a turma vai travar, e é bem mais divertido.</p>",

como: [
  { h: "Formatos possíveis",
    x: "<ul><li><b>Laboratório de informática:</b> o formato ideal. Cada dupla num computador, sempre o mesmo (sem login, o progresso fica guardado no navegador).</li><li><b>Sala com um computador e projetor:</b> o professor faz a prática na frente, a turma decide o que escrever. Funciona muito bem nas Unidades 0 e 1.</li><li><b>Sem computador:</b> as atividades desplugadas dos guias (robô humano, cartões de letras, tabuleiro no quadro) dão conta das ideias principais.</li><li><b>Celular:</b> as leituras e as perguntas funcionam bem. Para escrever código, o computador é bem mais confortável.</li><li><b>Clube, eletiva ou itinerário formativo:</b> a trilha completa rende um semestre, com um projeto publicado ao fim de cada unidade de jogo.</li><li><b>Formação de professores:</b> cada professor faz as Unidades 0 e 1 e adapta o projeto final para a sua disciplina.</li></ul>" },
  { h: "Computador e tablet",
    x: "<p>O curso funciona nos computadores do laboratório e nos tablets da escola (como os Galaxy Tab A7 Lite da rede). Ele escolhe sozinho pelo aparelho, e cada pessoa pode trocar no alto das lições com prática.</p><ul><li><b>No tablet, a prática tem dois jeitos:</b> <b>montar com blocos</b> (as linhas que a pessoa escreveria viram peças para pôr na ordem certa, sempre com uma peça a mais para confundir) e <b>escrever</b>, com um teclado de código que traz os símbolos difíceis de achar no teclado da tela.</li><li><b>Os jogos ganham botões na tela</b> para as setas, o espaço e as letras que usam. O código da turma não muda.</li><li><b>O 3D fica mais leve</b> no tablet, para os aparelhos darem conta.</li><li><b>Desafios, pontos, medalhas e certificados são os mesmos</b> nos dois aparelhos.</li><li><b>Tablet compartilhado:</b> use o login do \"Quem está jogando?\" com uma conta da escola por tablet e um apelido com senha de 4 números para cada estudante. Assim o progresso não se mistura e ninguém precisa de e-mail.</li><li><b>Projetos autorais grandes</b> (criar o próprio jogo do zero) rendem mais no computador. No tablet, sugira montar o projeto guiado e mudar textos, cores e dados.</li></ul><p>Cada guia de lição tem uma parte <b>Computador e tablet</b> com o que muda naquela aula.</p>" },
  { h: "Como funcionam as soluções",
    x: "<p>Nas lições, o botão <b>Ver uma solução</b> só aparece depois de três tentativas sem passar no desafio, para estudantes e professores. Assim ninguém perde a graça de resolver sozinho. Os gabaritos e as soluções completas vão entrar nesta área quando houver acesso com login de professor, junto com os certificados.</p><p>Lembre a turma de que a solução mostrada é <b>uma</b> possibilidade: qualquer código que passe nas verificações está certo.</p>" },
  { h: "Progresso e privacidade",
    x: "<ul><li>Pontos, medalhas e códigos ficam salvos apenas no navegador do computador usado. Nada é enviado para a internet.</li><li>Peça que os estudantes usem um <b>apelido</b>, nunca o nome completo.</li><li>Se o laboratório apaga os dados ao desligar, peça que anotem a última lição concluída. Na lição seguinte, eles retomam de onde pararam.</li><li>A publicação no GitHub (Unidade 1, lição 10) exige 13 anos ou mais. Para turmas mais novas, use uma conta da escola ou do professor.</li></ul>" },
  { h: "Como avaliar",
    x: "<ul><li><b>Processo:</b> peça um diário de bordo curto em cada aula (o que tentei, que erro apareceu, como resolvi). Ele mostra mais aprendizagem do que o resultado final.</li><li><b>Desafios:</b> a correção automática diz se o código funciona. Complete com perguntas orais: \"explique esta linha\".</li><li><b>Projetos:</b> avalie também o conteúdo (correção, fontes, clareza do texto), que é onde entra a sua disciplina.</li><li><b>Pontos e níveis:</b> servem para motivar, não para dar nota. Evite rankings públicos que exponham quem está com dificuldade.</li></ul>" }
],

/* recursos do Atlas: o site e os jogos */
atlas: [
  { nome: "Site do Atlas Macacu", url: "https://atlasmacacu.com.br", cor: "laranja",
    sobre: "O Atlas Geográfico e Ambiental de Cachoeiras de Macacu em versão on-line: mapas, textos, fotos, personagens dos geossistemas e os jogos.",
    ideias: [
      ["Geografia", "Leitura de mapas temáticos (relevo, hidrografia, uso do solo); comparação entre localidades do município."],
      ["História", "Formação do município, ferrovia, ciclos econômicos e os nomes das localidades como fontes históricas."],
      ["Ciências e Biologia", "Mata Atlântica, fauna e flora locais (como o macuco), bacias hidrográficas e conservação."],
      ["Língua Portuguesa", "Leitura de textos expositivos; produção de verbetes e legendas sobre o lugar onde os estudantes vivem."],
      ["Matemática", "Escala, distâncias e áreas nos mapas; leitura de gráficos e tabelas do Atlas."],
      ["Arte", "Identidade visual do Atlas: cores por capítulo, ilustrações e fotografia de paisagem."]
    ] },
  { nome: "Palavras do Atlas", url: "https://atlasmacacu.github.io/palavras", cor: "verde",
    sobre: "Uma palavra secreta por dia, ligada a Cachoeiras de Macacu. As cores indicam letras certas, no lugar errado ou ausentes. Ao final, um cartão explica a palavra.",
    ideias: [
      ["Língua Portuguesa", "Ortografia, formação de palavras e vocabulário. A turma justifica cada palpite em voz alta."],
      ["Matemática", "Estratégia e probabilidade: quais letras eliminam mais possibilidades no primeiro palpite?"],
      ["Qualquer disciplina", "Aquecimento de 5 minutos no início da aula; o cartão final abre a conversa sobre o tema do dia."],
      ["Língua Inglesa", "Depois da Unidade 2, a turma cria a própria versão com vocabulário em inglês."]
    ] },
  { nome: "Onde fica?", url: "https://atlasmacacu.github.io/ondefica", cor: "ouro",
    sobre: "O jogador recebe um nome e dicas e precisa clicar no lugar certo do mapa. São quatro escalas: localidades de Cachoeiras de Macacu, municípios do RJ, estados do Brasil e países do mundo.",
    ideias: [
      ["Geografia", "Localização, escalas geográficas e o vocabulário de limite, divisa e fronteira."],
      ["História", "Antes de estudar um período, localizar os países ou estados envolvidos."],
      ["Língua Inglesa e Espanhola", "Países e capitais: dizer em voz alta, na língua estudada, onde fica cada lugar."],
      ["Matemática", "Registrar os tempos da turma e calcular média, moda e mediana."],
      ["Educação Física", "Versão no pátio: um mapa desenhado no chão, e os estudantes correm até o lugar sorteado."]
    ] },
  { nome: "Travessia de Macacu", url: "https://atlasmacacu.github.io/travessia", cor: "lima",
    sobre: "Uma corrida por fases que atravessa o município, das lavouras e brejos até a serra, com perguntas nos postos entre as fases e os personagens da geodiversidade do Atlas.",
    ideias: [
      ["Geografia e Ciências", "Relevo e altitude: por que a paisagem muda da baixada até a serra?"],
      ["Física", "Movimento, velocidade e gravidade no salto do personagem; base para a Unidade 4 do curso."],
      ["História", "As localidades de cada fase e o que elas guardam da história do município (estações, fazendas, caminhos)."],
      ["Língua Portuguesa", "Escrever novas perguntas para os postos, com alternativas bem construídas."]
    ] },
  { nome: "Expedição Macacu", url: "https://atlasmacacu.com.br/expedicao", cor: "lilas",
    sobre: "Jogo em 3D com o relevo real do município: a Lontrilha e os heróis geológicos (Hidrosfera, Atmosfera, Litosfera e Pirosfera) exploram Cachoeiras de Macacu em quatro capítulos, com cartas do Atlas, perguntas nos modos fácil e difícil, desafios e missões.",
    ideias: [
      ["Geografia", "Bacias hidrográficas, nascentes, relevo, clima, riscos (inundações e deslizamentos) e uso do solo do município, com os mapas do Atlas."],
      ["Ciências", "Ciclo da água, tempo e clima, Mata Atlântica e queimadas."],
      ["Química", "Rochas e minerais da Litosfera; ciclo da água e mudanças de estado na Hidrosfera."],
      ["Arte", "Criação de personagens e narrativa visual."],
      ["Língua Portuguesa", "Narrativa: escrever a história de um personagem em expedição pelo município."]
    ] }
],

/* propostas que vão além das lições */
propostas: [
  { h: "Jogo de palavras da sua disciplina", quando: "depois da Unidade 2",
    x: "Cada turma monta o seu próprio Palavras do Atlas com os termos de um conteúdo: verbos em inglês, elementos químicos, figuras geométricas, movimentos artísticos. As fichas viram material de revisão." },
  { h: "Página da turma ou do projeto", quando: "depois da Unidade 1",
    x: "Uma página publicada com o trabalho da turma: resultados de uma feira de ciências, um glossário, entrevistas com moradores, a memória de uma festa da cidade." },
  { h: "Mapa das nossas histórias", quando: "Unidade 1 + site do Atlas",
    x: "Os estudantes entrevistam familiares sobre as localidades onde vivem e criam uma página por localidade, ligando com os mapas e textos do Atlas. Une História, Geografia e Língua Portuguesa." },
  { h: "Feira de jogos", quando: "fim do semestre",
    x: "Cada grupo apresenta o jogo que criou para outras turmas ou para a comunidade. Quem joga dá uma nota e deixa uma sugestão. É um ótimo fechamento de um clube ou eletiva." },
  { h: "Instruções sem tela", quando: "qualquer momento",
    x: "Atividades desplugadas de algoritmo: receitas, coreografias, caminhos na escola, origami. Todas treinam o pensamento da Unidade 0 sem computador." },
  { h: "Mapa clicável de qualquer conteúdo", quando: "depois da Unidade 3",
    x: "O jogo Onde fica? funciona com qualquer mapa: a planta da escola, um mapa histórico, as regiões do Brasil, o corpo humano ou um mapa de um livro lido pela turma. Basta desenhar as partes com paths e escrever as dicas." },
  { h: "Expedição pelo conteúdo", quando: "depois da Unidade 5",
    x: "Um mundo para explorar com personagens que ensinam: uma bacia hidrográfica, uma cidade colonial, um bioma, uma célula ou o cenário de um livro. Cada conversa traz uma informação, e cada missão exige usar o que foi aprendido." },
  { h: "Quiz de revisão", quando: "depois da Unidade 2",
    x: "Com listas, objetos e eventos, a turma programa um quiz de perguntas e respostas sobre o conteúdo de qualquer disciplina, no visual do Atlas." }
]
};
