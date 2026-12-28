/* Módulo 1 · Conhecendo o computador */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const T = (aluno, crianca, profTrilha) => ({ aluno, crianca, profTrilha });
CURSO.unidades.push({
  id: "m1", num: 1, cor: "laranja", tipo: "Primeiros passos", titulo: "Conhecendo o computador",
  medalha: { nome: "Primeiro clique", sigla: "M1" },
  resumo: T("As partes do computador, hardware e software, como ligar e desligar, como usar o mouse e os cuidados com o corpo e com os aparelhos.", "Conheça as partes do computador e aprenda a usar o mouse."),
  apresentacao: T("<p>Antes de qualquer coisa, vamos conhecer a máquina: para que serve cada parte, como ligar, entrar e desligar do jeito certo, e como usar o mouse. No tablet, você vai treinar com um mouse de mentira, para chegar ao computador da escola sabendo o que fazer.</p>", "<p>Vamos conhecer o computador e aprender a usar o mouse. No tablet, você treina com um mouse de mentira!</p>"),
  fechamento: {
    pontos: ["Hardware são as peças (processador, memória RAM, armazenamento); software são os programas (o sistema operacional, como o Windows e o Android, e os aplicativos).", "O computador tem partes de entrada (teclado, mouse, tela de toque), de saída (tela, caixa de som) e o gabinete, onde ficam o processador e a memória.", "Para desligar, use o menu Iniciar › Desligar. Tirar da tomada pode estragar arquivos.", "Um clique seleciona; dois cliques rápidos abrem; arrastar é segurar, mover e soltar.", "O botão direito abre um menu com o que dá para fazer naquele lugar. No tablet, tocar e segurar faz o mesmo."],
    cola: [["Hardware", "as peças"], ["Software", "os programas"], ["RAM", "o que está aberto; apaga ao desligar"], ["Armazenamento", "guarda os arquivos"], ["Clique", "selecionar ou apertar um botão"], ["Dois cliques", "abrir um arquivo, uma pasta ou um programa"], ["Arrastar", "segurar o botão, mover e soltar"], ["Botão direito", "abrir o menu de opções"], ["Tocar e segurar (tablet)", "o mesmo que o botão direito"], ["Iniciar › Desligar", "o jeito certo de desligar"]]
  },
  licoes: [
  { id: "m1-l1", titulo: "As partes do computador", minutos: 10,
    resumo: T("Monitor, gabinete, teclado, mouse, notebook e tablet: para que serve cada um.", "Conheça as partes do computador."),
    objetivos: ["Reconhecer as partes de um computador", "Saber o que é entrada e saída", "Comparar computador, notebook e tablet"],
    blocos: [
      { t: "txt", x: T("<p>Um computador é uma máquina que recebe informações, faz contas muito rápido com elas e mostra o resultado. Na escola, o computador de mesa tem quatro partes que você vê logo de cara:</p>", "<p>O computador tem quatro partes principais. Olhe o desenho:</p>") },
      { t: "ilus", svg: ILUS.partes, leg: "As quatro partes de um computador de mesa." },
      { t: "tab", cab: ["Parte", "Para que serve"], linhas: [["Monitor (tela)", "Mostra imagens, textos e vídeos"], ["Gabinete", "É o \"cérebro\": lá dentro ficam o processador, a memória e onde os arquivos são guardados. O botão de ligar fica nele"], ["Teclado", "Para escrever letras, números e dar comandos"], ["Mouse", "Para apontar, clicar e arrastar coisas na tela"]] },
      { t: "h", x: "Entrada e saída" },
      { t: "txt", x: T("<p>Algumas partes servem para <b>dar informações ao computador</b>: são as de <b>entrada</b>, como o teclado, o mouse, o microfone e a câmera. Outras servem para o computador <b>mostrar o resultado</b>: são as de <b>saída</b>, como a tela, a caixa de som e a impressora.</p>", "<p>O teclado e o mouse <b>mandam</b> informações para o computador. A tela e a caixa de som <b>mostram</b> o que ele fez.</p>") },
      { t: "h", x: "Computador, notebook e tablet" },
      { t: "ilus", svg: ILUS.aparelhos, leg: "Três tipos de computador." },
      { t: "txt", x: T("<p>O <b>notebook</b> junta tudo numa peça só, e o mouse vira um <b>touchpad</b>: uma área lisa onde você desliza o dedo. O <b>tablet</b> também é um computador: a tela é ao mesmo tempo saída e entrada, porque você toca nela. Por isso tablet não tem mouse, e o teclado aparece na própria tela.</p>", "<p>O notebook é um computador que fecha como um livro. O tablet também é um computador, mas você usa o dedo na tela.</p>") },
      { t: "nota", tipo: "curio", x: "<p>Os tablets das escolas da rede e os computadores dos laboratórios fazem quase as mesmas coisas. O que muda é o jeito de mexer: dedo na tela ou mouse e teclado.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Leve um teclado e um mouse de verdade (ou desligados) para a turma pegar. Uma boa atividade é separar cartões com fotos de aparelhos em dois grupos: entrada e saída. A câmera e a tela de toque geram boas discussões, porque servem para os dois lados.</p>" },
      { t: "quiz", q: "Qual destas partes é de <b>saída</b>?", ops: ["Caixa de som", "Teclado", "Mouse"], certa: 0, exp: "A caixa de som mostra (faz ouvir) o resultado. Teclado e mouse mandam informações para o computador." },
      { t: "quiz", q: "No tablet, a tela é de entrada ou de saída?", ops: ["Das duas: mostra e também recebe o toque", "Só de saída: ela apenas mostra imagens", "Só de entrada: ela apenas recebe o toque"], certa: 0, exp: "A tela de toque mostra as imagens e, ao mesmo tempo, recebe os toques do dedo." }
    ] },
  { id: "m1-hw", titulo: "Hardware e software", minutos: 20,
    resumo: T("As peças do computador (hardware) e os programas (software): processador, memória, armazenamento, sistema operacional e aplicativos.", "As peças e os programas do computador."),
    objetivos: ["Diferenciar hardware e software", "Saber para que servem processador, memória RAM e armazenamento", "Entender o que é sistema operacional e o que são aplicativos"],
    blocos: [
      { t: "txt", x: T("<p>Todo computador, tablet ou celular tem duas partes que trabalham juntas. O <b>hardware</b> é tudo o que dá para tocar: as peças, os cabos, a tela, o teclado. O <b>software</b> são os programas: instruções escritas por pessoas que dizem ao hardware o que fazer. Sem software, o hardware é uma caixa parada; sem hardware, o software não tem onde funcionar.</p><p>Uma comparação ajuda: numa cozinha, o fogão, as panelas e a geladeira são o hardware; as receitas são o software. A mesma cozinha faz pratos diferentes conforme a receita.</p>", "<p>O computador tem <b>peças</b> (o que dá para pegar com a mão) e <b>programas</b> (o que faz as peças trabalharem). As peças se chamam <b>hardware</b>. Os programas se chamam <b>software</b>.</p>") },
      { t: "h", x: "As peças principais" },
      { t: "tab", cab: ["Peça (hardware)", "O que faz", "Comparação"], linhas: [
        ["Processador", "Faz as contas e executa as instruções dos programas, bilhões de vezes por segundo", "O cozinheiro, que segue a receita"],
        ["Memória RAM", "Guarda o que está aberto agora (programas, páginas, o texto que você digita). Apaga tudo quando o computador desliga", "A bancada da cozinha: quanto maior, mais coisas cabem ao mesmo tempo"],
        ["Armazenamento (SSD ou HD)", "Guarda os arquivos e os programas mesmo com o computador desligado", "A despensa e a geladeira"],
        ["Placa-mãe", "Liga todas as peças entre si", "Os encanamentos e a fiação da casa"],
        ["Periféricos", "Teclado, mouse, tela, impressora, caixa de som, câmera: o que fica em volta", "Os utensílios"]] },
      { t: "txt", x: T("<p>A memória e o armazenamento são medidos em <b>bytes</b>: um <b>gigabyte (GB)</b> é cerca de um bilhão de bytes. Um computador com 8 GB de RAM consegue deixar vários programas abertos ao mesmo tempo; um armazenamento de 128 GB guarda dezenas de milhares de fotos. Quando a RAM fica cheia, o computador fica lento; quando o armazenamento fica cheio, não dá para salvar mais nada.</p>", "<p>A <b>memória</b> guarda o que está aberto agora. O <b>armazenamento</b> guarda as fotos e os trabalhos para sempre, até você apagar.</p>") },
      { t: "h", x: "Os programas" },
      { t: "txt", x: T("<p>O software principal é o <b>sistema operacional</b>: ele faz o hardware funcionar e organiza tudo o que aparece na tela. Nos computadores da escola, é o <b>Windows</b>; nos tablets e na maioria dos celulares, o <b>Android</b>; nos aparelhos da Apple, o iOS e o macOS. Por cima dele funcionam os <b>aplicativos</b> (ou programas): o navegador, o editor de texto, as planilhas, os jogos. Os arquivos que você cria, como um texto ou uma foto, não são programas: são os dados que os programas abrem.</p>", "<p>O programa principal do computador da escola se chama <b>Windows</b>. No tablet, é o <b>Android</b>. Os outros programas, como o navegador e os jogos, funcionam em cima dele.</p>") },
      { t: "ilus", svg: ILUS.aparelhos, leg: "Computador, notebook e tablet: hardwares diferentes, cada um com o seu sistema operacional." },
      { t: "sim", id: "sim-hardware", missao: "hardware", titulo: "Missão: descubra o hardware e o software", xp: 25 },
      { t: "nota", tipo: "dica", so: "pc", x: "<p>No computador da escola de verdade, as mesmas informações ficam em <b>Configurações › Sistema › Sobre</b>.</p>" },
      { t: "nota", tipo: "dica", so: "tablet", x: "<p>No tablet de verdade, procure em <b>Configurações › Sobre o tablet</b>: lá aparecem a memória, o armazenamento e a versão do Android.</p>" },
      { t: "nota", tipo: "prof", x: "<p>A analogia da cozinha funciona bem com todas as idades. Para os maiores, compare as especificações do computador da escola, do tablet e do celular de alguém da turma: qual tem mais RAM? mais armazenamento? Por que o celular fica lento quando está cheio de fotos?</p>" },
      { t: "quiz", q: "Qual destes é <b>software</b>?", ops: ["O navegador de internet", "O teclado do computador", "A memória RAM"], certa: 0, exp: "O navegador é um programa. Teclado e memória são peças: hardware." },
      { t: "quiz", q: "O computador desligou de repente e o texto que você não salvou sumiu. Onde ele estava?", ops: ["Na memória RAM, que apaga quando o computador desliga", "No armazenamento, que guarda tudo mesmo desligado", "No processador, que guarda os arquivos prontos"], certa: 0, exp: "O que está aberto fica na RAM. Salvar copia para o armazenamento, que não apaga ao desligar." }
    ] },
  { id: "m1-l2", titulo: "Ligar, entrar e desligar", minutos: 20,
    resumo: T("Ligar o computador, entrar com a senha e desligar do jeito certo.", "Ligue, entre e desligue o computador."),
    objetivos: ["Ligar o computador e entrar com senha ou PIN", "Desligar pelo menu Iniciar", "Entender por que não se desliga tirando da tomada"],
    blocos: [
      { t: "txt", x: T("<p>Para ligar, aperte o <b>botão de ligar</b>, que fica no gabinete (ou na lateral do notebook). O símbolo é um círculo com um risquinho em cima. O computador demora um pouco para preparar tudo e mostra a <b>tela de bloqueio</b>, com a hora. Para passar dela, clique, toque ou aperte uma tecla. Depois, escolha o seu nome e digite a <b>senha</b> ou o <b>PIN</b> (uma senha só de números).</p>", "<p>Aperte o botão de ligar. Espere a tela com a hora aparecer. Toque ou clique nela e digite a senha.</p>") },
      { t: "h", x: "Por que não pode desligar na tomada?" },
      { t: "txt", x: T("<p>Enquanto está ligado, o computador está sempre guardando e organizando coisas. Se a energia cai de repente, ele pode perder o que não foi salvo ou estragar arquivos. Por isso o certo é <b>menu Iniciar › botão de ligar e desligar › Desligar</b>. Espere a tela apagar sozinha.</p>", "<p>Tirar da tomada pode estragar os arquivos. O certo é desligar pelo menu Iniciar e esperar a tela apagar.</p>") },
      { t: "passos", so: "pc", itens: [
        { h: "No computador da escola", x: "<p>Aperte o botão de ligar do gabinete e espere a tela de bloqueio.</p>" },
        { h: "Entre", x: "<p>Clique na tela, escolha o usuário da turma e digite a senha que o professor passar.</p>" },
        { h: "Ao terminar a aula", x: "<p>Salve o que estiver fazendo. Clique no botão Iniciar, no centro da barra de baixo, depois no botão de ligar e desligar, e escolha Desligar.</p>" }
      ] },
      { t: "nota", tipo: "dica", so: "tablet", x: "<p>No tablet, o botão de ligar fica na lateral. Para desligar, segure esse botão por alguns segundos e escolha Desligar na tela. Agora, treine no computador de mentira, que funciona como o da escola.</p>" },
      { t: "sim", id: "sim-ligar", missao: "ligar", titulo: "Missão: ligar, entrar e desligar", xp: 20 },
      { t: "nota", tipo: "atencao", x: "<p>Senha é pessoal. Não conte a sua para colegas e não use a de outra pessoa. No computador da escola, use a senha que o professor indicar.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Combine com a turma o ritual de começo e fim de aula no laboratório: ligar, entrar, e no fim salvar, sair da conta e desligar. Essa rotina evita perda de trabalhos e ajuda a conservar as máquinas.</p>" },
      { t: "quiz", q: "Qual é o jeito certo de desligar o computador?", ops: ["Menu Iniciar › Desligar, e esperar a tela apagar", "Segurar o botão do gabinete até a tela apagar", "Tirar o fio da tomada quando a aula acabar"], certa: 0, exp: "Desligando pelo menu, o computador termina de guardar tudo antes de apagar." }
    ] },
  { id: "m1-l3", titulo: "Mouse: clicar, dois cliques e arrastar", minutos: 20,
    resumo: T("Os três movimentos do mouse, e o mouse virtual para treinar no tablet.", "Aprenda a clicar, a dar dois cliques e a arrastar."),
    objetivos: ["Segurar o mouse e mover a setinha", "Diferenciar clique e dois cliques", "Arrastar e soltar"],
    blocos: [
      { t: "txt", x: T("<p>O mouse move uma <b>setinha</b> na tela. Segure o mouse com a mão relaxada, o dedo indicador no botão da esquerda e o dedo do meio no da direita. Ao deslizar o mouse na mesa, a setinha anda na tela.</p>", "<p>Quando você mexe o mouse na mesa, a setinha anda na tela. O dedo da frente fica no botão da esquerda.</p>") },
      { t: "tab", cab: ["Movimento", "Como faz", "Para que serve"], linhas: [["Clique", "Aperta e solta o botão esquerdo uma vez", "Selecionar um ícone, apertar um botão"], ["Dois cliques", "Dois cliques rápidos, sem mexer o mouse", "Abrir um arquivo, uma pasta ou um programa"], ["Arrastar", "Segura o botão, move e solta no lugar certo", "Levar um arquivo para uma pasta, mover uma janela"]] },
      { t: "html", so: "tablet", x: `<div class="lado"><div class="gesto"><h4>No computador</h4><p>Clique · dois cliques · arrastar · botão direito</p></div><div class="gesto"><h4>No tablet</h4><p>Toque · dois toques · tocar, segurar e arrastar · tocar e segurar</p></div></div>` },
      { t: "txt", so: "tablet", x: T("<p>No tablet, o dedo faz o papel do mouse. Mas o computador da escola tem mouse! Por isso, nesta missão, você vai usar o <b>mouse virtual</b>: um touchpad na tela, igual ao de um notebook. Deslize um dedo no touchpad para mover a setinha; um toque leve é um clique. Para arrastar, segure o botão <b>Esquerdo</b> com um dedo e deslize outro dedo no touchpad.</p>", "<p>Agora você vai usar um mouse de mentira. Deslize o dedo no quadrado para mexer a setinha. Um toquinho é um clique!</p>") },
      { t: "sim", id: "sim-mouse", missao: "mouse", titulo: "Missão: clique, dois cliques e arrastar", xp: 25 },
      { t: "nota", tipo: "dica", x: "<p>Os dois cliques não abriram? Provavelmente o mouse mexeu entre um clique e outro, ou os cliques foram devagar. Tente de novo, mais rápido e com a mão parada.</p>" },
      { t: "nota", tipo: "curio", x: "<p>O jogo <b>Olhares de Macacu</b>, do Atlas, é um quebra-cabeça com fotos dos patrimônios do município. É um ótimo treino de arrastar e soltar, com o mouse ou com o dedo.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Para crianças pequenas, comece com o arrastar (mais fácil) e deixe os dois cliques por último. Na trilha Primeiros cliques, a narração lê as instruções. Observe a postura: punho apoiado e ombro relaxado.</p>" },
      { t: "quiz", q: "Você quer <b>abrir</b> uma pasta. O que faz?", ops: ["Dá dois cliques rápidos nela", "Dá um clique e espera ela abrir sozinha", "Arrasta a pasta até o meio da tela"], certa: 0, exp: "Um clique só seleciona. Para abrir, são dois cliques rápidos." }
    ] },
  { id: "m1-l4", titulo: "O botão direito e os menus", minutos: 25,
    resumo: T("O menu do botão direito mostra o que dá para fazer em cada lugar.", "Use o botão direito para abrir menus."),
    objetivos: ["Abrir o menu do botão direito", "Criar uma pasta pelo menu", "Usar tocar e segurar no tablet"],
    blocos: [
      { t: "txt", x: T("<p>O botão direito do mouse abre um <b>menu</b>: uma lista com as ações possíveis para o lugar onde a setinha está. Numa pasta, aparecem Abrir, Copiar, Renomear, Excluir. Num espaço vazio da área de trabalho, aparecem Nova pasta, Colar e Personalizar. Na dúvida sobre o que fazer com alguma coisa, o botão direito costuma mostrar o caminho.</p>", "<p>O botão direito abre uma listinha com coisas que você pode fazer. Experimente!</p>") },
      { t: "txt", so: "tablet", x: T("<p>No tablet, <b>tocar e segurar</b> faz o papel do botão direito. No Computador do Atlas, você também pode usar o botão <b>Direito</b> do mouse virtual.</p>", "<p>No tablet, encoste o dedo e segure um pouquinho. A listinha aparece!</p>") },
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p><b>Por que existe o botão direito?</b> Ele economiza caminhos: em vez de procurar a ação num menu do alto da janela, você pede as opções direto no objeto. Os menus mudam conforme o lugar porque cada coisa permite ações diferentes: um arquivo pode ser renomeado; a Lixeira pode ser esvaziada; um texto selecionado pode ser copiado. Também existem atalhos de teclado para as mesmas ações (como F2 para renomear), que você vai ver no módulo 3.</p>", "") },
      { t: "sim", id: "sim-direito", missao: "direito", titulo: "Missão: o botão direito", xp: 20 },
      { t: "nota", tipo: "atencao", x: "<p>Leia antes de escolher. No menu também existe Excluir, e é fácil tocar nele por engano.</p>" },
      { t: "quiz", q: "Onde você clica com o botão direito para criar uma pasta nova na área de trabalho?", ops: ["Num espaço vazio da área de trabalho", "Em cima do ícone da Lixeira", "No relógio da barra de tarefas"], certa: 0, exp: "O menu muda conforme o lugar. Num espaço vazio da área de trabalho aparece Nova pasta." },
      { t: "conf", id: "conf-m1-real", so: "pc", x: "Fiz no computador da escola: abri o menu do botão direito na área de trabalho", xp: 10 }
    ] },
  { id: "m1-cuidados", titulo: "Cuidados com o computador e com o corpo", minutos: 10,
    resumo: T("Postura, pausas, tempo de tela, limpeza e cuidado com os aparelhos da escola.", "Sente direito, faça pausas e cuide do computador."),
    objetivos: ["Usar o computador com boa postura", "Fazer pausas e cuidar dos olhos", "Conservar os aparelhos da escola"],
    blocos: [
      { t: "txt", x: T("<p>Usar o computador por muito tempo cansa o corpo. Alguns cuidados simples evitam dor nas costas, no pescoço, nos punhos e nos olhos:</p><ul><li><b>Postura:</b> costas apoiadas, pés no chão, a tela na altura dos olhos e a um braço de distância.</li><li><b>Punhos:</b> retos e apoiados; o mouse perto do teclado.</li><li><b>Olhos:</b> a cada 20 minutos, olhe por 20 segundos para algo longe. Pisque bastante.</li><li><b>Pausas:</b> levante e se mexa a cada hora.</li></ul><p>Os aparelhos da escola são de todos: mãos limpas, nada de comida ou bebida perto, cabos sem puxões, tablets guardados carregando.</p>", "<p>Sente com as costas encostadas e os pés no chão. Descanse os olhos olhando para longe de vez em quando. Não coma perto do computador: ele é de todos!</p>") },
      { t: "nota", tipo: "prof", x: "<p>Combine as regras com a turma e cole perto dos computadores. Na Educação Infantil e nos anos iniciais, as recomendações de saúde sugerem pouco tempo de tela por dia: prefira atividades curtas e intercaladas com brincadeiras e o Atlas impresso.</p>" },
      { t: "quiz", q: "Depois de muito tempo olhando a tela, o que ajuda a descansar os olhos?", ops: ["Olhar por alguns segundos para algo longe", "Chegar mais perto da tela para enxergar melhor", "Aumentar o brilho da tela ao máximo"], certa: 0, exp: "Olhar para longe relaxa os músculos dos olhos. É a regra dos 20 minutos e 20 segundos." },
      { t: "conf", id: "conf-m1-cuidados", x: "Ajustei a cadeira e a tela para a minha altura", xp: 10 }
    ] }
  ]
});
})();
