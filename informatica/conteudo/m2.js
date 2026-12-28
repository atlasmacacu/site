/* Módulo 2 · Área de trabalho, janelas e configurações */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const T = (aluno, crianca, profTrilha) => ({ aluno, crianca, profTrilha });
CURSO.unidades.push({
  id: "m2", num: 2, cor: "azul", tipo: "Windows", titulo: "Área de trabalho, janelas e configurações",
  medalha: { nome: "Dono(a) das janelas", sigla: "M2" },
  resumo: T("Ícones, menu Iniciar, barra de tarefas e janelas; as Configurações e a acessibilidade.", "Aprenda a abrir programas e mexer nas janelas."),
  apresentacao: T("<p>Os computadores dos laboratórios da rede usam o <b>Windows 11</b>, um sistema que organiza tudo em janelas. Neste módulo, você aprende a se movimentar nele: a área de trabalho, o menu Iniciar, a barra de tarefas e as janelas.</p>", "<p>Vamos aprender a abrir programas e a mexer nas janelas do computador.</p>"),
  fechamento: {
    pontos: ["A área de trabalho é a tela inicial, com ícones de programas e arquivos.", "O menu Iniciar, no centro da barra de tarefas, mostra os programas e tem uma caixa de pesquisa.", "Cada programa abre numa janela, que pode ser minimizada, maximizada, movida, redimensionada e fechada.", "A barra de tarefas mostra os programas abertos: um tracinho embaixo do ícone indica que ele está aberto.", "As Configurações reúnem os ajustes do computador; a Acessibilidade deixa o computador usável por todas as pessoas."],
    cola: [["— (traço)", "minimizar: esconde a janela na barra"], ["▢ (quadrado)", "maximizar: a janela ocupa a tela toda"], ["✕", "fechar o programa"], ["Barra de título", "arraste para mover a janela"], ["Canto de baixo à direita", "arraste para mudar o tamanho"], ["Ícone na barra de tarefas", "abrir, esconder ou trazer o programa para a frente"], ["Configurações (engrenagem)", "Wi-Fi, som, brilho, papel de parede, atualizações"], ["Acessibilidade", "texto maior, lupa, alto contraste, narrador"]]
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
  { id: "m2-l2", titulo: "Menu Iniciar e barra de tarefas", minutos: 25,
    resumo: T("Abrir programas pelo menu Iniciar, pesquisar e usar a barra de tarefas.", "Use o menu Iniciar para abrir programas."),
    objetivos: ["Abrir programas pelo menu Iniciar", "Pesquisar um programa pelo nome", "Ler a barra de tarefas"],
    blocos: [
      { t: "ilus", svg: ILUS.barra, leg: "A barra de tarefas do Windows 11 fica embaixo, com os ícones no centro." },
      { t: "txt", x: T("<p>No Windows 11, o botão <b>Iniciar</b> fica no centro da barra de tarefas. Ele abre um menu com os programas fixados e uma caixa de <b>pesquisa</b>: é só digitar parte do nome do programa e escolher o resultado. Na barra de tarefas também ficam os ícones dos programas mais usados e, à direita, a hora e a data.</p>", "<p>O botão Iniciar fica no meio da barra de baixo. Ele mostra os programas. Você também pode escrever o nome do programa para achar.</p>") },
      { t: "nota", tipo: "curio", x: "<p>No Computador do Atlas, o botão Iniciar é uma bolinha laranja com a serra. No Windows de verdade, ele tem o desenho de quatro quadradinhos azuis, no mesmo lugar.</p>" },
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p><b>Três jeitos de abrir um programa.</b> Pelo ícone na área de trabalho, pelo menu Iniciar (com a lista de todos os aplicativos e a busca, onde basta digitar o começo do nome) e pelos ícones fixados na barra de tarefas. Quem usa o computador todo dia fixa na barra os programas mais usados. No canto direito da barra fica a área de notificações, com o relógio, o Wi-Fi, o som e avisos do sistema.</p>", "") },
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
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p><b>Minimizar não é fechar.</b> Uma janela minimizada continua aberta, ocupando memória, só que escondida na barra de tarefas. Fechar (o X) encerra o programa; se houver algo não salvo, ele pergunta antes. Maximizar faz a janela ocupar a tela toda; o mesmo botão volta ao tamanho anterior. Também dá para mudar o tamanho arrastando as bordas da janela.</p>", "") },
      { t: "sim", id: "sim-janelas", missao: "janelas", titulo: "Missão: minimizar, maximizar e fechar", xp: 20 },
      { t: "nota", tipo: "atencao", x: "<p>Fechar um programa sem salvar pode fazer você perder o que escreveu. O Bloco de notas avisa e pergunta se você quer salvar: leia antes de responder.</p>" },
      { t: "quiz", q: "Você quer esconder a janela por um tempo, sem fechar o programa. Qual botão usa?", ops: ["Minimizar (—)", "Fechar (✕)", "Maximizar (▢)"], certa: 0, exp: "Minimizar esconde a janela na barra de tarefas. É só tocar no ícone para ela voltar." }
    ] },
  { id: "m2-l4", titulo: "Várias janelas ao mesmo tempo", minutos: 20,
    resumo: T("Mover, mudar o tamanho e trocar de janela.", "Mexa em duas janelas ao mesmo tempo."),
    objetivos: ["Mover uma janela pela barra de título", "Mudar o tamanho de uma janela", "Trocar de janela pela barra de tarefas"],
    blocos: [
      { t: "txt", x: T("<p>Dá para ter vários programas abertos ao mesmo tempo, cada um na sua janela. A janela da frente é a que está em uso. Para trazer outra para a frente, clique nela ou no ícone dela na barra de tarefas. Para <b>mover</b> uma janela, arraste pela <b>barra de título</b> (a faixa de cima, com o nome). Para mudar o <b>tamanho</b>, arraste uma borda ou o canto de baixo, à direita.</p>", "<p>Você pode abrir mais de uma janela. Para mudar de lugar, arraste pela parte de cima. Para trocar de janela, toque no ícone dela na barra de baixo.</p>") },
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p><b>Trabalhar com várias janelas</b> é comum: copiar uma informação do navegador para o editor de texto, olhar um mapa enquanto escreve. Para trocar rápido, use a barra de tarefas ou o atalho <b>Alt + Tab</b>. Para ver duas janelas lado a lado, arraste uma delas até a borda esquerda da tela e a outra até a direita: cada uma ocupa metade.</p>", "") },
      { t: "sim", id: "sim-varias", missao: "varias", titulo: "Missão: várias janelas", xp: 20 },
      { t: "nota", tipo: "dica", so: "pc", x: "<p>No computador da escola, o atalho <b>Alt + Tab</b> troca de janela pelo teclado: segure Alt e vá apertando Tab.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Uma situação real para treinar: o mapa do Atlas aberto numa janela e o Bloco de notas em outra, para anotar o que a turma observa. Duas janelas lado a lado são o começo de muitas atividades de pesquisa.</p>" },
      { t: "quiz", q: "Por onde você segura uma janela para mudá-la de lugar?", ops: ["Pela barra de título, a faixa de cima", "Pelo meio da janela, onde está o conteúdo", "Pelo botão de fechar, no canto de cima"], certa: 0, exp: "A barra de título é a alça da janela." }
    ] },
  { id: "m2-l5", titulo: "Configurações do computador", minutos: 20,
    resumo: T("Wi-Fi, som, brilho, papel de parede, hora, teclado e atualizações.", "Ligar a internet, o som e a luz da tela."),
    objetivos: ["Abrir as Configurações", "Conectar numa rede Wi-Fi com senha", "Ajustar som e brilho", "Instalar atualizações"],
    blocos: [
      { t: "txt", x: T("<p>As <b>Configurações</b> (a engrenagem no menu Iniciar) reúnem os ajustes do computador. No Windows 11 elas ficam divididas em seções: <b>Sistema</b> (tela, som, armazenamento), <b>Rede e internet</b> (Wi-Fi), <b>Personalização</b> (papel de parede), <b>Hora e idioma</b> (data, hora e o desenho do teclado), <b>Acessibilidade</b>, <b>Privacidade e segurança</b>, <b>Bluetooth e dispositivos</b> (impressoras) e <b>Windows Update</b>.</p><p>Os ajustes mais usados também ficam à mão nos botões <b>Wi-Fi</b> e <b>Som</b>, perto do relógio: um toque abre as configurações rápidas, com o Wi-Fi e as barrinhas de volume e brilho.</p>", "<p>A engrenagem das <b>Configurações</b> guarda os ajustes do computador: ligar a internet (Wi-Fi), aumentar o som, deixar a tela mais clara e trocar o fundo da tela.</p>") },
      { t: "tab", cab: ["Quero...", "Onde fica"], linhas: [["Ligar a internet", "Rede e internet › Wi-Fi (ou o botão Wi-Fi, perto do relógio)"], ["Aumentar ou baixar o som", "Sistema › Som (ou o botão Som, perto do relógio)"], ["Clarear a tela", "Sistema › Tela › Brilho"], ["Trocar o fundo da tela", "Personalização › Papel de parede"], ["Arrumar a hora ou o teclado", "Hora e idioma"], ["Deixar o computador protegido", "Windows Update"]] },
      { t: "sim", id: "sim-config", missao: "config-basico", titulo: "Missão: ajustar o computador", xp: 25 },
      { t: "nota", tipo: "atencao", x: T("<p>Redes sem senha (abertas), como as de praças e lojas, deixam outras pessoas verem o que passa por elas. Nelas, não entre no banco nem digite senhas.</p>", "<p>Wi-Fi sem senha não é seguro para digitar senhas.</p>") },
      { t: "nota", tipo: "dica", so: "tablet", x: "<p>No tablet de verdade, os mesmos ajustes ficam em <b>Configurações</b> (a engrenagem) e no painel rápido, que aparece quando você desliza o dedo do alto da tela para baixo.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Combine com a turma: no laboratório, ninguém muda a rede nem instala nada sem pedir. A missão é um treino para casa e para o próprio celular, onde essas decisões são de cada um.</p>" },
      { t: "quiz", q: "Por que é importante instalar as atualizações do sistema?", ops: ["Elas corrigem falhas que golpistas poderiam usar", "Elas deixam a internet mais barata todo mês", "Elas apagam os arquivos antigos do computador"], certa: 0, exp: "As atualizações de segurança fecham brechas descobertas no sistema." }
    ] },
  { id: "m2-l6", titulo: "Acessibilidade", minutos: 25,
    resumo: T("Tamanho do texto, lupa, alto contraste e narrador: o computador para todas as pessoas.", "Letras grandes, lupa e uma voz que lê a tela."),
    objetivos: ["Aumentar o tamanho do texto", "Usar a lupa", "Ligar o alto contraste e o narrador"],
    blocos: [
      { t: "txt", x: T("<p>Acessibilidade é o que permite que todas as pessoas usem o computador, inclusive quem enxerga pouco, não enxerga, ouve pouco ou tem dificuldade de usar o mouse. Em <b>Configurações › Acessibilidade</b> ficam: o <b>tamanho do texto</b>, que deixa letras e ícones maiores; a <b>lupa</b>, que amplia a parte da tela onde está o ponteiro; o <b>alto contraste</b>, com cores mais fortes; e o <b>narrador</b>, que lê em voz alta o que você toca.</p>", "<p>Tem gente que enxerga pouco. O computador pode deixar as letras grandes, aumentar a tela com uma lupa e até ler em voz alta.</p>") },
      { t: "sim", id: "sim-acess", missao: "acessibilidade", titulo: "Missão: acessibilidade", xp: 25 },
      { t: "nota", tipo: "curio", x: T("<p>Pessoas cegas usam computadores e celulares com leitores de tela, que leem tudo em voz alta. Por isso as imagens dos sites devem ter uma descrição em texto.</p>", "<p>Pessoas cegas usam o celular com uma voz que lê tudo para elas.</p>") },
      { t: "nota", tipo: "prof", x: "<p>Na turma há estudantes com baixa visão? Deixe o tamanho do texto em 125% ou 150% no aparelho dela antes da aula, e combine com ela o que funciona melhor.</p>" },
      { t: "quiz", q: "Uma colega enxerga pouco e não consegue ler as letras da tela. Qual ajuste ajuda mais?", ops: ["Aumentar o tamanho do texto em Acessibilidade", "Diminuir o brilho da tela em Sistema", "Desligar o Wi-Fi em Rede e internet"], certa: 0, exp: "O tamanho do texto deixa letras e ícones maiores em todo o computador." },
      { t: "conf", id: "conf-m2-acess", x: "Mostrei a alguém da minha casa ou da turma como aumentar o tamanho do texto no celular ou no computador", xp: 10 }
    ] }
  ]
});
})();
