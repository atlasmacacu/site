/* Módulo 3 · Teclado */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const T = (aluno, crianca, profTrilha) => ({ aluno, crianca, profTrilha });
CURSO.unidades.push({
  id: "m3", num: 3, cor: "verde", tipo: "Digitar", titulo: "Teclado",
  medalha: { nome: "Dedos ligeiros", sigla: "M3" },
  resumo: T("Onde ficam as letras, maiúsculas, acentos e símbolos, como corrigir um texto e os atalhos de copiar, colar e desfazer.", "Aprenda a escrever no computador, com acentos e letras maiúsculas."),
  apresentacao: T("<p>O teclado do computador da escola segue o padrão brasileiro <b>ABNT2</b>, que tem a tecla Ç e as teclas de acento. No tablet, o Computador do Atlas mostra um teclado igual a esse, para você aprender onde fica cada coisa.</p>", "<p>Vamos aprender a escrever no computador: letras, acentos e letras maiúsculas.</p>"),
  fechamento: {
    pontos: ["O teclado brasileiro (ABNT2) tem a tecla Ç e teclas de acento.", "Shift + letra faz maiúscula; Caps Lock deixa todas maiúsculas até desligar.", "Acento: aperte primeiro a tecla do acento e depois a letra.", "Backspace apaga para trás; Delete apaga para a frente; Enter pula linha.", "Atalhos: Ctrl + A seleciona tudo, Ctrl + C copia, Ctrl + V cola, Ctrl + Z desfaz."],
    cola: [["Shift + letra", "letra maiúscula"], ["´ e depois a letra", "á é í ó ú"], ["~ e depois a letra", "ã õ"], ["Shift + ~ e depois a letra", "â ê ô"], ["Shift + 2", "@ (arroba)"], ["Backspace ⌫", "apaga o que está antes do cursor"], ["Ctrl + A / C / V", "selecionar tudo / copiar / colar"], ["Ctrl + Z", "desfazer"], ["Ctrl + S", "salvar"]]
  },
  licoes: [
  { id: "m3-l1", titulo: "Onde ficam as letras", minutos: 20,
    resumo: T("As regiões do teclado e a primeira digitação.", "Ache as letras no teclado."),
    objetivos: ["Conhecer as regiões do teclado", "Saber o que é o cursor", "Digitar palavras e pular linha"],
    blocos: [
      { t: "ilus", svg: ILUS.teclado, leg: "Teclado ABNT2: as teclas coloridas são as que você mais vai usar." },
      { t: "txt", x: T("<p>As letras não estão em ordem alfabética: elas seguem uma ordem antiga, das máquinas de escrever, que começa com <b>Q W E R T Y</b>. Em cima ficam os números. Nas pontas ficam as teclas especiais: <b>Enter</b> (pula linha ou confirma), <b>Backspace</b> (apaga), <b>Shift</b> (maiúscula), e embaixo a <b>barra de espaço</b>.</p><p>Onde você vai escrever aparece um risquinho piscando: é o <b>cursor</b>. Tudo o que você digita entra onde o cursor está.</p>", "<p>As letras do teclado não estão na ordem do ABC. Procure com calma! O risquinho que pisca mostra onde a letra vai aparecer.</p>") },
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p><b>Por que as letras são fora de ordem?</b> O desenho do teclado, chamado QWERTY por causa das primeiras letras, vem das máquinas de escrever do século XIX. O teclado brasileiro se chama <b>ABNT2</b> e tem a tecla Ç e as teclas de acento. As teclas F e J têm um risquinho em relevo: é onde ficam os dedos indicadores, para digitar sem olhar.</p>", "") },
      { t: "sim", id: "sim-letras", missao: "letras", titulo: "Missão: primeiras palavras", xp: 20 },
      { t: "nota", tipo: "dica", x: "<p>Para ganhar velocidade, apoie os dedos indicadores nas teclas F e J. Elas têm um risquinho em relevo, para você achar sem olhar.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Jogos de digitação com nomes de localidades e rios de Cachoeiras de Macacu (as do Atlas impresso) juntam treino de teclado e conhecimento do município. Uma dupla dita, a outra digita, e depois trocam.</p>" },
      { t: "quiz", q: "O que é o cursor?", ops: ["O risquinho que pisca e mostra onde o texto vai entrar", "A setinha do mouse que anda pela tela", "A tecla que apaga a letra anterior"], certa: 0, exp: "O cursor de texto é o risquinho piscando. A setinha é do mouse." }
    ] },
  { id: "m3-l2", titulo: "Maiúsculas, acentos e símbolos", minutos: 20,
    resumo: T("Shift, Caps Lock, as teclas de acento e a arroba.", "Letras maiúsculas e acentos."),
    objetivos: ["Fazer letras maiúsculas com Shift", "Escrever palavras com acento e til", "Achar símbolos como @"],
    blocos: [
      { t: "txt", x: T("<p>Para uma letra <b>maiúscula</b>, segure <b>Shift</b> e aperte a letra. A tecla <b>Caps Lock</b> deixa todas as letras maiúsculas até você apertar de novo; uma luzinha costuma acender no teclado.</p><p>Para os <b>acentos</b>, o segredo é a ordem: primeiro a tecla do acento, depois a letra. Ao apertar o acento, nada aparece; ele espera a próxima letra.</p>", "<p>Shift + letra = letra grande. Para o acento: primeiro o acento, depois a letra.</p>") },
      { t: "tab", cab: ["Para escrever", "Aperte"], linhas: [["á é í ó ú", "´ e depois a vogal"], ["ã õ", "~ e depois a vogal"], ["â ê ô", "Shift + ~ e depois a vogal"], ["à", "Shift + ´ e depois a"], ["ç", "a tecla Ç, ao lado do L"], ["@", "Shift + 2"]] },
      { t: "sim", id: "sim-acentos", missao: "acentos", titulo: "Missão: nomes de Cachoeiras de Macacu", xp: 25 },
      { t: "nota", tipo: "curio", x: "<p>Japuíba e São José da Boa Morte são localidades de Cachoeiras de Macacu. No Atlas impresso, você encontra as duas no mapa das localidades.</p>" },
      { t: "quiz", q: "Como escrever <b>ã</b>?", ops: ["Aperta ~ e depois a", "Aperta a e depois ~", "Segura Shift e aperta a"], certa: 0, exp: "Primeiro o acento, depois a letra." }
    ] },
  { id: "m3-l3", titulo: "Apagar, Enter e espaço", minutos: 20,
    resumo: T("Corrigir um texto: mover o cursor, apagar e pular linha.", "Corrija um recado."),
    objetivos: ["Mover o cursor para o lugar certo", "Apagar com Backspace e Delete", "Pular linha com Enter e salvar"],
    blocos: [
      { t: "txt", x: T("<p>Para corrigir, primeiro coloque o cursor no lugar certo: clique (ou toque) no ponto do texto, ou use as setas do teclado. Depois:</p><ul><li><b>Backspace</b> (⌫) apaga a letra que está <b>antes</b> do cursor;</li><li><b>Delete</b> apaga a letra que está <b>depois</b> do cursor;</li><li><b>Enter</b> pula para a linha de baixo;</li><li>a <b>barra de espaço</b> separa as palavras.</li></ul>", "<p>Coloque o risquinho onde está o erro. A tecla Apagar tira a letra de trás. Enter pula linha.</p>") },
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p><b>Backspace e Delete</b> apagam em direções diferentes: o Backspace apaga o que está antes do cursor (à esquerda); o Delete apaga o que está depois (à direita). O <b>cursor</b> é o tracinho que pisca e mostra onde o texto vai entrar; para mudá-lo de lugar, clique no ponto desejado ou use as setas. O Enter começa um novo parágrafo; o espaço separa as palavras, e não deve ser usado para alinhar o texto.</p>", "") },
      { t: "sim", id: "sim-editar", missao: "editar", titulo: "Missão: corrigir o recado", xp: 25 },
      { t: "nota", tipo: "dica", x: "<p>Salvou e mudou de ideia? Pode abrir o arquivo de novo, corrigir e salvar outra vez. O arquivo guarda sempre a última versão salva.</p>" },
      { t: "quiz", q: "O cursor está logo depois da palavra <b>dai</b>. Qual tecla apaga o <b>i</b>?", ops: ["Backspace", "Delete", "Enter"], certa: 0, exp: "Backspace apaga o que está antes do cursor." }
    ] },
  { id: "m3-l4", titulo: "Atalhos: copiar, colar e desfazer", minutos: 25,
    resumo: T("Ctrl + A, C, V e Z: os atalhos que todo mundo usa.", "Copie e cole um texto."),
    objetivos: ["Selecionar texto", "Copiar e colar", "Desfazer um erro"],
    blocos: [
      { t: "txt", x: T("<p><b>Atalhos</b> são combinações de teclas que fazem uma ação rápido. Segure <b>Ctrl</b> e aperte a letra:</p>", "<p>Atalho é segurar Ctrl e apertar uma letra. Fica rapidinho!</p>") },
      { t: "tab", cab: ["Atalho", "O que faz", "Pelo menu"], linhas: [["Ctrl + A", "Seleciona tudo", "Editar › Selecionar tudo"], ["Ctrl + C", "Copia o que está selecionado", "Editar › Copiar"], ["Ctrl + X", "Recorta (tira e guarda)", "Editar › Recortar"], ["Ctrl + V", "Cola onde está o cursor", "Editar › Colar"], ["Ctrl + Z", "Desfaz a última ação", "Editar › Desfazer"], ["Ctrl + S", "Salva", "Arquivo › Salvar"]] },
      { t: "txt", so: "tablet", x: T("<p>No teclado virtual do Computador do Atlas, toque em <b>Ctrl</b> (ele fica azul) e depois na letra. No tablet de verdade, você seleciona tocando e segurando no texto, e as opções Copiar e Colar aparecem num balãozinho.</p>", "<p>No teclado de mentira, toque em Ctrl e depois na letra.</p>") },
      { t: "sim", id: "sim-atalhos", missao: "atalhos", titulo: "Missão: copiar, colar e desfazer", xp: 25 },
      { t: "nota", tipo: "atencao", x: "<p>Copiar um texto da internet e entregar como se fosse seu não vale. Quando usar um trecho, diga de onde ele veio.</p>" },
      { t: "quiz", q: "Você apagou um parágrafo sem querer. Qual atalho ajuda?", ops: ["Ctrl + Z", "Ctrl + C", "Ctrl + A"], certa: 0, exp: "Ctrl + Z desfaz a última ação." },
      { t: "conf", id: "conf-m3-real", so: "pc", x: "Fiz no computador da escola: copiei e colei um texto com Ctrl + C e Ctrl + V", xp: 10 }
    ] }
  ]
});
})();
