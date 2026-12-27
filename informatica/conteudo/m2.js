/* Módulo 2 · Área de trabalho e janelas */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const T = (aluno, crianca, profTrilha) => ({ aluno, crianca, profTrilha });
CURSO.unidades.push({
  id: "m2", num: 2, cor: "azul", tipo: "Windows", titulo: "Área de trabalho e janelas",
  medalha: { nome: "Dono(a) das janelas", sigla: "M2" },
  resumo: T("Ícones, menu Iniciar, barra de tarefas e janelas: abrir, minimizar, maximizar, fechar e trocar de programa.", "Aprenda a abrir programas e mexer nas janelas."),
  apresentacao: T("<p>Os computadores dos laboratórios da rede usam o <b>Windows 11</b>, um sistema que organiza tudo em janelas. Neste módulo, você aprende a se movimentar nele: a área de trabalho, o menu Iniciar, a barra de tarefas e as janelas.</p>", "<p>Vamos aprender a abrir programas e a mexer nas janelas do computador.</p>"),
  fechamento: {
    pontos: ["A área de trabalho é a tela inicial, com ícones de programas e arquivos.", "O menu Iniciar, no centro da barra de tarefas, mostra os programas e tem uma caixa de pesquisa.", "Cada programa abre numa janela, que pode ser minimizada, maximizada, movida, redimensionada e fechada.", "A barra de tarefas mostra os programas abertos: um tracinho embaixo do ícone indica que ele está aberto."],
    cola: [["— (traço)", "minimizar: esconde a janela na barra"], ["▢ (quadrado)", "maximizar: a janela ocupa a tela toda"], ["✕", "fechar o programa"], ["Barra de título", "arraste para mover a janela"], ["Canto de baixo à direita", "arraste para mudar o tamanho"], ["Ícone na barra de tarefas", "abrir, esconder ou trazer o programa para a frente"]]
  },
  licoes: [
  { id: "m2-l1", titulo: "A área de trabalho e os ícones", minutos: 20,
    resumo: T("O que fica na área de trabalho, como abrir um ícone e como trocar o papel de parede.", "Conheça a área de trabalho."),
    objetivos: ["Reconhecer a área de trabalho, os ícones e a barra de tarefas", "Abrir programas e arquivos pelos ícones", "Personalizar o papel de parede"],
    blocos: [
      { t: "txt", x: T("<p>Depois de entrar, aparece a <b>área de trabalho</b>: o fundo da tela, com uma imagem (o <b>papel de parede</b>) e alguns <b>ícones</b>, que são desenhos pequenos com um nome embaixo. Cada ícone é um atalho para um programa, uma pasta ou um arquivo. Embaixo fica a <b>barra de tarefas</b>.</p>", "<p>A área de trabalho é a tela que aparece primeiro. Os desenhinhos com nome são os ícones. Dois cliques num ícone abrem o que ele mostra.</p>") },
      { t: "tab", cab: ["Ícone", "O que é"], linhas: [["Lixeira", "Onde vão parar os arquivos apagados"], ["Pasta amarela", "Uma pasta, que guarda arquivos"], ["Folha com linhas", "Um arquivo de texto"], ["Miniatura de foto", "Uma imagem"], ["Globo", "O navegador, para a internet"]] },
      { t: "sim", id: "sim-area", missao: "area", titulo: "Missão: área de trabalho e ícones", xp: 20 },
      { t: "nota", tipo: "dica", x: "<p>No Computador do Atlas, os papéis de parede são fotos do Atlas Macacu. No computador da escola, o caminho é o mesmo: botão direito na área de trabalho › Personalizar.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Em laboratórios compartilhados, o papel de parede pode estar bloqueado pela rede. Nesse caso, faça a parte de personalizar só no simulador.</p>" },
      { t: "quiz", q: "Na área de trabalho, o que é um ícone?", ops: ["Um atalho para um programa, uma pasta ou um arquivo", "Uma propaganda que aparece no computador", "Um enfeite que não serve para abrir nada"], certa: 0, exp: "Ícones são atalhos. Dois cliques abrem o que eles representam." }
    ] },
  { id: "m2-l2", titulo: "Menu Iniciar e barra de tarefas", minutos: 20,
    resumo: T("Abrir programas pelo menu Iniciar, pesquisar e usar a barra de tarefas.", "Use o menu Iniciar para abrir programas."),
    objetivos: ["Abrir programas pelo menu Iniciar", "Pesquisar um programa pelo nome", "Ler a barra de tarefas"],
    blocos: [
      { t: "ilus", svg: ILUS.barra, leg: "A barra de tarefas do Windows 11 fica embaixo, com os ícones no centro." },
      { t: "txt", x: T("<p>No Windows 11, o botão <b>Iniciar</b> fica no centro da barra de tarefas. Ele abre um menu com os programas fixados e uma caixa de <b>pesquisa</b>: é só digitar parte do nome do programa e escolher o resultado. Na barra de tarefas também ficam os ícones dos programas mais usados e, à direita, a hora e a data.</p>", "<p>O botão Iniciar fica no meio da barra de baixo. Ele mostra os programas. Você também pode escrever o nome do programa para achar.</p>") },
      { t: "nota", tipo: "curio", x: "<p>No Computador do Atlas, o botão Iniciar é uma bolinha laranja com a serra. No Windows de verdade, ele tem o desenho de quatro quadradinhos azuis, no mesmo lugar.</p>" },
      { t: "sim", id: "sim-iniciar", missao: "iniciar", titulo: "Missão: menu Iniciar e barra de tarefas", xp: 20 },
      { t: "quiz", q: "Na barra de tarefas, um tracinho embaixo de um ícone quer dizer que…", ops: ["o programa está aberto", "o programa está quebrado", "o programa foi apagado"], certa: 0, exp: "O tracinho mostra que o programa está aberto. Se estiver na frente, o tracinho fica maior e colorido." },
      { t: "conf", id: "conf-m2-iniciar", so: "pc", x: "Fiz no computador da escola: abri um programa pela pesquisa do menu Iniciar", xp: 10 }
    ] },
  { id: "m2-l3", titulo: "Janelas: minimizar, maximizar e fechar", minutos: 20,
    resumo: T("Os três botões de toda janela e para que servem.", "Os botões das janelas."),
    objetivos: ["Reconhecer as partes de uma janela", "Minimizar, maximizar e restaurar", "Fechar um programa"],
    blocos: [
      { t: "ilus", svg: ILUS.janela, leg: "Toda janela tem os mesmos botões no canto de cima, à direita." },
      { t: "txt", x: T("<p>Todo programa abre numa <b>janela</b>. No canto de cima, à direita, ficam três botões: <b>minimizar</b> (—) esconde a janela na barra de tarefas, sem fechar; <b>maximizar</b> (▢) faz a janela ocupar a tela toda, e o mesmo botão traz de volta o tamanho anterior; <b>fechar</b> (✕) termina o programa.</p>", "<p>O tracinho esconde a janela. O quadradinho deixa a janela grandona. O X fecha.</p>") },
      { t: "sim", id: "sim-janelas", missao: "janelas", titulo: "Missão: minimizar, maximizar e fechar", xp: 20 },
      { t: "nota", tipo: "atencao", x: "<p>Fechar um programa sem salvar pode fazer você perder o que escreveu. O Bloco de notas avisa e pergunta se você quer salvar: leia antes de responder.</p>" },
      { t: "quiz", q: "Você quer esconder a janela por um tempo, sem fechar o programa. Qual botão usa?", ops: ["Minimizar (—)", "Fechar (✕)", "Maximizar (▢)"], certa: 0, exp: "Minimizar esconde a janela na barra de tarefas. É só tocar no ícone para ela voltar." }
    ] },
  { id: "m2-l4", titulo: "Várias janelas ao mesmo tempo", minutos: 20,
    resumo: T("Mover, mudar o tamanho e trocar de janela.", "Mexa em duas janelas ao mesmo tempo."),
    objetivos: ["Mover uma janela pela barra de título", "Mudar o tamanho de uma janela", "Trocar de janela pela barra de tarefas"],
    blocos: [
      { t: "txt", x: T("<p>Dá para ter vários programas abertos ao mesmo tempo, cada um na sua janela. A janela da frente é a que está em uso. Para trazer outra para a frente, clique nela ou no ícone dela na barra de tarefas. Para <b>mover</b> uma janela, arraste pela <b>barra de título</b> (a faixa de cima, com o nome). Para mudar o <b>tamanho</b>, arraste uma borda ou o canto de baixo, à direita.</p>", "<p>Você pode abrir mais de uma janela. Para mudar de lugar, arraste pela parte de cima. Para trocar de janela, toque no ícone dela na barra de baixo.</p>") },
      { t: "sim", id: "sim-varias", missao: "varias", titulo: "Missão: várias janelas", xp: 20 },
      { t: "nota", tipo: "dica", so: "pc", x: "<p>No computador da escola, o atalho <b>Alt + Tab</b> troca de janela pelo teclado: segure Alt e vá apertando Tab.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Uma situação real para treinar: o mapa do Atlas aberto numa janela e o Bloco de notas em outra, para anotar o que a turma observa. Duas janelas lado a lado são o começo de muitas atividades de pesquisa.</p>" },
      { t: "quiz", q: "Por onde você segura uma janela para mudá-la de lugar?", ops: ["Pela barra de título, a faixa de cima", "Pelo meio da janela, onde está o conteúdo", "Pelo botão de fechar, no canto de cima"], certa: 0, exp: "A barra de título é a alça da janela." }
    ] }
  ]
});
})();
