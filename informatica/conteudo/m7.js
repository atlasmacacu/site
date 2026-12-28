/* Módulo 7 · Escrever um documento */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const T = (aluno, crianca, profTrilha) => ({ aluno, crianca, profTrilha });
CURSO.unidades.push({
  id: "m7", num: 7, cor: "azul", tipo: "Escrever", titulo: "Escrever um documento",
  medalha: { nome: "Escritor(a) digital", sigla: "M7" },
  resumo: T("Editor de texto on-line: digitar e formatar, imagem e tabela, nome, compartilhar e PDF.", "Escreva e enfeite um texto no computador."),
  apresentacao: T("<p>Um <b>editor de texto</b> serve para escrever trabalhos, convites, cartas e relatórios. Neste módulo, você usa um editor on-line, como o <b>Google Documentos</b>: ele salva sozinho na nuvem e deixa outras pessoas lerem e comentarem. No Computador do Atlas, o <b>Editor de texto</b> funciona do mesmo jeito.</p>", "<p>Vamos escrever um convite e deixar ele bonito: título grande, partes em negrito, foto e tabela.</p>"),
  fechamento: {
    pontos: ["Estilos (Título, Subtítulo, Texto normal) organizam o texto e deixam o documento fácil de ler.", "Negrito, itálico e sublinhado destacam palavras; o alinhamento centraliza títulos. Não use espaços nem Enter repetidos para arrumar o texto.", "Imagem ilustra; tabela organiza informações em linhas e colunas. Toda imagem precisa da fonte.", "O editor on-line salva sozinho na nuvem. Dê um nome que diga o que é o documento.", "Compartilhar tem três permissões: Leitor (só vê), Comentador (vê e comenta) e Editor (muda tudo). O PDF guarda o documento pronto para enviar ou imprimir."],
    cola: [["Ctrl + P", "imprimir"], ["Texto normal ▾", "escolher Título ou Subtítulo"], ["N / I / S", "negrito, itálico, sublinhado"], ["Ctrl + B (Google) ou Ctrl + N (Word)", "negrito pelo teclado"], ["Centralizar", "título no meio da página"], ["Inserir › Imagem", "colocar uma foto"], ["Inserir › Tabela", "linhas e colunas"], ["Compartilhar", "dar acesso a outra pessoa"], ["Arquivo › Fazer download › PDF", "guardar uma cópia em PDF"]]
  },
  licoes: [
  { id: "m7-l1", titulo: "Digitar e formatar", minutos: 20,
    resumo: T("Estilos, negrito, alinhamento e listas.", "Título grande e palavras em destaque."),
    objetivos: ["Abrir um documento na nuvem", "Usar estilos de Título e Texto normal", "Destacar com negrito e centralizar"],
    blocos: [
      { t: "ilus", svg: ILUS.docbarra, leg: "A barra de ferramentas de um editor de texto." },
      { t: "txt", x: T("<p><b>Formatar</b> é mudar a aparência do texto. Para formatar uma parte, primeiro <b>selecione</b> (arraste o mouse por cima; no tablet, toque duas vezes e puxe as alças) e depois toque no botão. Os principais:</p><ul><li><b>Estilo</b> (a caixa Texto normal): escolha <b>Título</b> para o título e <b>Subtítulo</b> para as partes;</li><li><b>N</b> negrito, <b>I</b> itálico, <b>S</b> sublinhado;</li><li><b>alinhamento</b>: à esquerda, centralizado, à direita;</li><li><b>lista</b> com marcadores, para itens.</li></ul>", "<p>Formatar é deixar o texto bonito. Primeiro marque as palavras, depois toque no botão: N deixa em negrito, e o botão do meio centraliza.</p>") },
      { t: "nota", tipo: "atencao", x: "<p>Não use a barra de espaço para levar o título até o meio, nem vários Enter para descer o texto. Use o botão Centralizar e os estilos: assim o documento fica arrumado em qualquer tela.</p>" },
      { t: "sim", id: "sim-doc-formatar", missao: "doc-formatar", titulo: "Missão: formatar um convite", xp: 25 },
      { t: "txt", so: "tablet", x: T("<p>No tablet, use o aplicativo <b>Documentos</b>. Toque no lápis para editar. O botão <b>A</b> com linhas, no alto, abre as opções de texto (negrito, estilo) e de parágrafo (alinhamento, lista).</p>", "<p>No tablet, abra o aplicativo Documentos e toque no lápis para escrever.</p>") },
      { t: "quiz", q: "Qual é o jeito certo de deixar o título no meio da página?", ops: ["Selecionar o título e tocar em Centralizar", "Apertar a barra de espaço até ele chegar ao meio", "Escrever o título em letras maiúsculas"], certa: 0, exp: "O botão Centralizar põe o título no meio certinho, em qualquer tamanho de tela." }
    ] },
  { id: "m7-l2", titulo: "Imagem e tabela", minutos: 20,
    resumo: T("Colocar uma foto e organizar informações numa tabela.", "Ponha uma foto e uma tabela."),
    objetivos: ["Inserir uma imagem no documento", "Criar e preencher uma tabela", "Escrever a fonte da imagem"],
    blocos: [
      { t: "txt", x: T("<p>Uma <b>imagem</b> ajuda a explicar; uma <b>tabela</b> organiza informações em linhas e colunas, como uma ficha. Para inserir, coloque o cursor onde ela deve ficar e use <b>Inserir › Imagem</b> ou <b>Inserir › Tabela</b>. Na tabela, você escolhe quantas linhas e colunas quer e depois digita em cada célula.</p>", "<p>Coloque o cursor onde quer a foto e use o botão Imagem. A tabela é uma grade com quadradinhos para escrever.</p>") },
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p><b>Imagem e tabela no texto.</b> Uma imagem ajuda a explicar, mas precisa de legenda e crédito (quem fez a foto e de onde ela veio). Uma tabela organiza informações em linhas e colunas, como os meses e as chuvas do Atlas; a primeira linha costuma trazer os títulos das colunas. Não use espaços para alinhar números: a tabela faz isso.</p>", "") },
      { t: "sim", id: "sim-doc-imagem", missao: "doc-imagem", titulo: "Missão: imagem e tabela", xp: 25 },
      { t: "nota", tipo: "dica", x: "<p>Embaixo de toda imagem, escreva de onde ela veio: \"Foto: acervo do Atlas Macacu\". No módulo 10, você vai ver por que isso é importante.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Atividade com o Atlas impresso: cada dupla escolhe um patrimônio do capítulo de patrimônios do Atlas e monta uma ficha no editor: título, foto, uma tabela com Nome, Localidade e Tipo, e um parágrafo com as próprias palavras. A ficha pode virar um mural ou um catálogo da turma.</p>" },
      { t: "quiz", q: "Você quer comparar três patrimônios: nome, localidade e tipo. O que usa?", ops: ["Uma tabela com três colunas", "Três parágrafos bem compridos", "Uma lista com marcadores só com os nomes"], certa: 0, exp: "A tabela põe cada informação na sua coluna. Fica fácil comparar." }
    ] },
  { id: "m7-l3", titulo: "Nome, compartilhar e PDF", minutos: 25,
    resumo: T("Salvar na nuvem, dar um bom nome, compartilhar e baixar em PDF.", "Mande o texto para a professora."),
    objetivos: ["Renomear um documento", "Compartilhar com a permissão certa", "Baixar uma cópia em PDF"],
    blocos: [
      { t: "txt", x: T("<p>O editor on-line <b>salva sozinho</b> na nuvem: aparece \"Salvo\" no alto. Mas um documento chamado \"Documento sem título\" se perde fácil: dê um <b>nome</b> que diga o que ele é.</p><p>O botão <b>Compartilhar</b> dá acesso a outras pessoas pelo e-mail delas. Escolha a permissão:</p><ul><li><b>Leitor</b>: só vê;</li><li><b>Comentador</b>: vê e deixa comentários (bom para a professora corrigir);</li><li><b>Editor</b>: pode mudar tudo (bom para trabalho em grupo).</li></ul><p>Para enviar ou imprimir uma versão pronta, baixe em <b>PDF</b>: Arquivo › Fazer download › PDF.</p>", "<p>O documento salva sozinho na nuvem. Dê um nome para ele e use Compartilhar para mandar para a professora.</p>") },
      { t: "sim", id: "sim-doc-compartilhar", missao: "doc-compartilhar", titulo: "Missão: nome, compartilhar e PDF", xp: 25 },
      { t: "txt", so: "tablet", x: T("<p>No aplicativo Documentos do tablet, o ícone de pessoa com + compartilha; o menu ⋮ tem Compartilhar e exportar › Salvar como, onde fica a opção PDF.</p>", "<p>No tablet, o bonequinho com + compartilha o documento.</p>") },
      { t: "quiz", q: "A professora vai corrigir o seu texto com comentários, sem mudar nada. Que permissão você dá?", ops: ["Comentador", "Editor", "Nenhuma: ela pede a sua senha"], certa: 0, exp: "Comentador vê e comenta. Editor poderia mudar o texto. E senha não se passa para ninguém." },
      { t: "conf", id: "conf-m7-real", x: "Escrevi um texto curto num editor de verdade (Google Documentos ou Word) e compartilhei com o professor", xp: 15 }
    ] },
  { id: "m7-l4", titulo: "Imprimir", minutos: 15,
    resumo: T("Escolher a impressora, o número de cópias, as páginas e a cor.", "Mandar o texto para o papel."),
    objetivos: ["Abrir a janela de impressão", "Escolher impressora, cópias e cor", "Economizar papel e tinta"],
    blocos: [
      { t: "txt", x: T("<p>Para imprimir, use <b>Arquivo › Imprimir</b> (no computador, o atalho é <b>Ctrl + P</b>). Antes de confirmar, confira: <b>qual impressora</b> (a escola pode ter mais de uma), <b>quantas cópias</b>, <b>quais páginas</b> e se é <b>colorido ou preto e branco</b>. Imprimir só o necessário, em preto e branco e frente e verso economiza papel e tinta.</p>", "<p>Para mandar o texto para o papel, use Arquivo e depois Imprimir. Escolha quantas cópias quer.</p>") },
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p><b>Antes de imprimir, visualize.</b> A prévia mostra como o documento vai sair no papel: margens, quebras de página, imagens cortadas. Use \"páginas personalizadas\" para imprimir só o que precisa (por exemplo, 1-2 ou 3).</p>", "") },
      { t: "sim", id: "sim-imprimir", missao: "imprimir", titulo: "Missão: imprimir o bilhete", xp: 20 },
      { t: "nota", tipo: "dica", so: "tablet", x: "<p>No tablet, a impressão fica no menu ⋮ do aplicativo, em Compartilhar e exportar › Imprimir. O tablet precisa estar na mesma rede Wi-Fi que a impressora.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Antes de imprimir para a turma toda, imprima uma cópia e confira. Um erro em 30 cópias gasta 30 folhas.</p>" },
      { t: "quiz", q: "Você vai imprimir um bilhete de texto para 30 famílias. Qual escolha economiza mais tinta?", ops: ["Preto e branco", "Colorido", "Colorido e com fundo"], certa: 0, exp: "Texto não precisa de cor; o preto e branco gasta menos tinta e sai mais barato." }
    ] }
  ]
});
})();
