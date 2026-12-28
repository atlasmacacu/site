/* Módulo 9 · Apresentar e imagens */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const T = (aluno, crianca, profTrilha) => ({ aluno, crianca, profTrilha });
CURSO.unidades.push({
  id: "m9", num: 9, cor: "lilas", tipo: "Apresentar", titulo: "Apresentar e imagens",
  medalha: { nome: "Apresentador(a)", sigla: "M9" },
  resumo: T("Captura de tela e recorte, slides com imagem e mapas do Atlas numa apresentação.", "Tire foto da tela e monte slides."),
  apresentacao: T("<p>Neste módulo, você aprende a <b>capturar a tela</b> (tirar uma \"foto\" do que aparece nela), a montar uma <b>apresentação de slides</b> clara e bonita e a usar os <b>mapas do Atlas Macacu</b> num trabalho, sempre com a fonte. No computador e no tablet, o Google Apresentações funciona do mesmo jeito; no Computador do Atlas, o aplicativo se chama <b>Apresentações</b>.</p>", "<p>Vamos tirar foto da tela, montar slides com fotos e mostrar para a turma.</p>"),
  fechamento: {
    pontos: ["A captura de tela salva uma imagem do que aparece na tela. No Windows: Windows + Shift + S escolhe uma área. No tablet: botão de energia + volume para baixo.", "As capturas ficam em Imagens › Capturas de tela (no tablet, na Galeria).", "Slide bom tem pouco texto, uma ideia só, imagem grande e letra que dá para ler do fundo da sala.", "Uma apresentação tem começo (título), meio (as ideias) e fim (conclusão e fontes).", "Mapa num trabalho precisa de título, legenda e fonte: Atlas Macacu."],
    cola: [["Windows + Shift + S", "capturar uma área da tela"], ["PrtSc", "capturar a tela inteira"], ["Energia + volume −", "capturar no tablet"], ["＋ Slide", "novo slide"], ["Inserir › Imagem", "foto no slide"], ["▶ Apresentar", "tela cheia"], ["→ ou espaço", "próximo slide"], ["Esc", "sair da apresentação"]]
  },
  licoes: [
  { id: "m9-l1", titulo: "Captura de tela e recorte", minutos: 20,
    resumo: T("Tirar uma foto da tela e encontrar a imagem.", "Tire uma foto da tela."),
    objetivos: ["Fazer uma captura de uma área da tela", "Encontrar a captura no computador ou no tablet", "Usar capturas com cuidado"],
    blocos: [
      { t: "ilus", svg: ILUS.captura, leg: "Atalhos de captura no computador e no tablet." },
      { t: "txt", x: T("<p>A <b>captura de tela</b> (ou print) salva uma imagem do que está aparecendo. No Windows, o atalho <b>Windows + Shift + S</b> abre a <b>Ferramenta de Captura</b>: a tela escurece e você arrasta para escolher só a parte que quer. A captura vai para a pasta <b>Imagens › Capturas de tela</b> e pode ser colada direto num documento ou slide com Ctrl + V.</p><p>No Computador do Atlas, use o botão <b>Captura</b> da barra de tarefas (ou Ctrl + Shift + S).</p>", "<p>Captura de tela é uma foto do que aparece na tela. Você escolhe o pedaço que quer, arrastando.</p>") },
      { t: "sim", id: "sim-captura", missao: "captura", titulo: "Missão: captura de tela", xp: 20 },
      { t: "txt", so: "tablet", x: T("<p>No Galaxy Tab da escola, aperte juntos o <b>botão de energia</b> e o <b>volume para baixo</b>, rapidinho. A captura vai para a <b>Galeria</b>, no álbum Capturas de tela. Na Galeria, o lápis permite <b>recortar</b> só a parte que interessa.</p>", "<p>No tablet, aperte juntos o botão de energia e o de abaixar o volume.</p>") },
      { t: "nota", tipo: "atencao", x: "<p>Não capture nem espalhe conversas, fotos ou perfis de colegas sem permissão. Uma captura sai do lugar original e pode circular para sempre.</p>" },
      { t: "quiz", q: "Você quer só o mapa que está na tela, sem o resto. Qual atalho usa no Windows?", ops: ["Windows + Shift + S, e arrasta em volta do mapa", "Ctrl + Z, para desfazer o resto da tela", "Alt + F4, para fechar o que não interessa"], certa: 0, exp: "Windows + Shift + S deixa escolher a área. Alt + F4 fecha o programa!" }
    ] },
  { id: "m9-l2", titulo: "Slides com imagem", minutos: 20,
    resumo: T("Montar e apresentar slides claros e bonitos.", "Monte slides com fotos."),
    objetivos: ["Criar uma apresentação com título e vários slides", "Inserir imagens nos slides", "Apresentar em tela cheia"],
    blocos: [
      { t: "txt", x: T("<p>Os <b>slides</b> ajudam quem está ouvindo; eles não são o texto para ler em voz alta. Algumas regras de ouro:</p><ul><li><b>uma ideia por slide</b>, com um título que diz qual é;</li><li><b>pouco texto</b>: frases curtas ou tópicos;</li><li><b>imagem grande</b>, que explique alguma coisa;</li><li><b>letra grande e contraste</b>: texto claro em fundo escuro, ou o contrário;</li><li>no fim, um slide com as <b>fontes</b>.</li></ul>", "<p>Slide bom tem pouca coisa escrita e uma foto grande. Cada slide fala de uma coisa só.</p>") },
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p><b>Uma boa apresentação</b> tem pouco texto em cada slide (palavras-chave, não frases longas), imagens grandes e legíveis, contraste entre o texto e o fundo, e a fonte de cada imagem e dado. Quem apresenta fala; o slide apoia. Uma regra prática: no máximo seis linhas por slide.</p>", "") },
      { t: "sim", id: "sim-slides", missao: "slides", titulo: "Missão: uma apresentação com imagem", xp: 25 },
      { t: "txt", so: "tablet", x: T("<p>No tablet, use o aplicativo <b>Apresentações</b>. O + no alto cria um slide; o botão de Apresentar (um triângulo) mostra em tela cheia. O tablet pode ser ligado na TV da escola por cabo ou espelhamento, se a escola tiver.</p>", "<p>No tablet, o aplicativo Apresentações monta slides. O triângulo mostra em tela cheia.</p>") },
      { t: "nota", tipo: "prof", x: "<p>Uma boa sequência: a turma planeja no papel (um quadrinho por slide), depois monta. Combine um limite, como \"no máximo 15 palavras por slide\". Apresentar em dupla, cada um falando de alguns slides, ajuda os mais tímidos.</p>" },
      { t: "quiz", q: "Qual destes slides está melhor?", ops: ["Título \"Pedra do Colégio\", uma foto grande e uma frase curta", "Um texto de três parágrafos com letra pequena", "Dez fotos pequenas, sem título"], certa: 0, exp: "Uma ideia, uma imagem grande, pouco texto." }
    ] },
  { id: "m9-l3", titulo: "Mapas do Atlas na apresentação", minutos: 25,
    resumo: T("Usar um mapa do Atlas num trabalho, com legenda e fonte.", "Ponha um mapa do Atlas no slide."),
    objetivos: ["Capturar um mapa do site do Atlas", "Colocar o mapa num slide", "Citar a fonte e explicar a legenda"],
    blocos: [
      { t: "txt", x: T("<p>O site do Atlas Macacu tem uma página de <b>Mapas</b>, com downloads, e o <b>Atlas impresso</b> está na sua escola. Para usar um mapa num trabalho:</p><ul><li>capture o mapa do site (ou fotografe a página do livro com a câmera do tablet, de cima, sem sombra);</li><li>coloque no slide com um título que diga o que o mapa mostra;</li><li>explique a <b>legenda</b>: o que cada cor quer dizer;</li><li>escreva a fonte: <b>Fonte: Atlas Macacu</b>.</li></ul>", "<p>Os mapas do Atlas podem ir para os slides. Não esqueça de escrever: Fonte: Atlas Macacu.</p>") },
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p><b>Mapas na apresentação.</b> Um mapa precisa estar legível: use a versão em alta resolução do site do Atlas, recorte a área que interessa e mantenha a legenda e a escala visíveis. Indique sempre a fonte: Atlas Macacu, com a página.</p>", "") },
      { t: "sim", id: "sim-mapas", missao: "mapas", titulo: "Missão: um mapa do Atlas no slide", xp: 30 },
      { t: "nota", tipo: "prof", x: "<p>Atividade com o Atlas impresso: cada grupo escolhe um mapa do livro (relevo, hidrografia, uso do solo, localidades) e prepara três slides: o mapa com a fonte, o que a legenda mostra, e o que o mapa ensina sobre o lugar onde a turma mora. Os grupos podem comparar o mapa impresso com a versão do site.</p>" },
      { t: "quiz", q: "Você usou um mapa do Atlas Macacu no slide. O que não pode faltar?", ops: ["A fonte: Atlas Macacu", "Um efeito de animação no mapa", "O mapa repetido em todos os slides"], certa: 0, exp: "A fonte mostra de onde veio o mapa e dá crédito a quem fez." },
      { t: "conf", id: "conf-m9-real", x: "Apresentei slides com um mapa do Atlas para a turma ou para a família", xp: 15 }
    ] }
  ]
});
})();
