/* Módulo 4 · Arquivos e pastas */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const T = (aluno, crianca, profTrilha) => ({ aluno, crianca, profTrilha });
CURSO.unidades.push({
  id: "m4", num: 4, cor: "lilas", tipo: "Organizar", titulo: "Arquivos e pastas",
  medalha: { nome: "Organizador(a)", sigla: "M4" },
  resumo: T("Explorador de arquivos, criar e renomear pastas, mover, copiar, apagar, Lixeira, pen drive e nuvem.", "Organize fotos e trabalhos em pastas."),
  apresentacao: T("<p>Tudo o que você guarda no computador é um <b>arquivo</b>: um texto, uma foto, um vídeo. E os arquivos ficam organizados em <b>pastas</b>. Neste módulo, você aprende a achar, organizar, copiar e recuperar arquivos, usando fotos de patrimônios de Cachoeiras de Macacu do acervo do Atlas.</p>", "<p>Vamos guardar fotos e trabalhos em pastas, como numa gaveta bem arrumada.</p>"),
  fechamento: {
    pontos: ["Arquivo guarda um conteúdo (texto, foto, vídeo); pasta guarda arquivos e outras pastas.", "O Explorador de arquivos mostra as pastas: Área de trabalho, Documentos, Imagens, Downloads.", "Mover tira o arquivo de um lugar e leva para outro; copiar deixa o original e cria uma cópia.", "Arquivo excluído vai para a Lixeira e pode ser restaurado, até a Lixeira ser esvaziada.", "Pen drive leva arquivos para outro computador; a nuvem guarda arquivos na internet. Ejete o pen drive antes de tirar."],
    cola: [["Nova pasta", "criar uma pasta onde você está"], ["Renomear (F2)", "mudar o nome"], ["Recortar + Colar", "mover"], ["Copiar + Colar", "fazer uma cópia"], ["Arrastar para outra pasta", "mover"], ["Excluir (Delete)", "mandar para a Lixeira"], ["Restaurar", "tirar da Lixeira"], ["Ejetar", "antes de tirar o pen drive"]]
  },
  licoes: [
  { id: "m4-l1", titulo: "O que é arquivo e pasta", minutos: 20,
    resumo: T("O Explorador de arquivos e as pastas principais.", "Arquivos e pastas."),
    objetivos: ["Diferenciar arquivo e pasta", "Abrir o Explorador de arquivos", "Navegar entre as pastas"],
    blocos: [
      { t: "ilus", svg: ILUS.pastas, leg: "Pastas podem guardar outras pastas, como gavetas dentro de um armário." },
      { t: "txt", x: T("<p>Um <b>arquivo</b> guarda um conteúdo: um texto, uma foto, uma música. Uma <b>pasta</b> guarda arquivos e outras pastas. O programa que mostra tudo isso é o <b>Explorador de arquivos</b> (o ícone de pasta amarela na barra de tarefas). À esquerda, ele lista as pastas principais:</p><ul><li><b>Área de trabalho</b>: o que aparece na tela inicial;</li><li><b>Documentos</b>: trabalhos e textos;</li><li><b>Imagens</b>: fotos e desenhos;</li><li><b>Downloads</b>: o que você baixou da internet.</li></ul><p>No alto aparece o <b>caminho</b>, por exemplo Documentos › Escola › Geografia, que mostra onde você está.</p>", "<p>Arquivo é uma coisa guardada: um texto, uma foto. Pasta é a gaveta onde os arquivos ficam. O Explorador é o programa que mostra as gavetas.</p>") },
      { t: "nota", tipo: "dica", x: "<p>O fim do nome do arquivo, depois do ponto, diz o tipo: <b>.txt</b> é texto, <b>.jpg</b> e <b>.webp</b> são fotos, <b>.pdf</b> é um documento para ler e imprimir.</p>" },
      { t: "sim", id: "sim-explorar", missao: "explorar", titulo: "Missão: explorar as pastas", xp: 20 },
      { t: "nota", tipo: "curio", x: "<p>As fotos do Computador do Atlas são de patrimônios de Cachoeiras de Macacu, como a Pedra do Colégio e o Casarão de Japuíba. Elas fazem parte do acervo do Atlas Macacu, que tem uma página de Patrimônios no site.</p>" },
      { t: "quiz", q: "Qual destas frases está certa?", ops: ["Uma pasta pode guardar arquivos e outras pastas", "Um arquivo pode guardar pastas dentro dele", "Uma pasta só pode guardar um arquivo de cada vez"], certa: 0, exp: "Pastas guardam arquivos e outras pastas. É assim que se organiza tudo." }
    ] },
  { id: "m4-l2", titulo: "Criar e renomear", minutos: 15,
    resumo: T("Criar pastas e dar bons nomes a pastas e arquivos.", "Crie pastas e mude nomes."),
    objetivos: ["Criar uma pasta", "Criar uma pasta dentro de outra", "Renomear um arquivo"],
    blocos: [
      { t: "txt", x: T("<p>Para criar uma pasta, entre no lugar onde ela vai ficar e use <b>Nova pasta</b> (no Explorador ou no menu do botão direito). Ela aparece com o nome \"Nova pasta\" já pronto para ser trocado: escreva o nome e aperte Enter. Para trocar o nome depois, selecione e use <b>Renomear</b> (ou a tecla F2).</p>", "<p>Nova pasta cria uma gaveta. Escreva o nome e aperte Enter.</p>") },
      { t: "tab", cab: ["Nome ruim", "Nome bom"], linhas: [["Nova pasta (2)", "Trabalho de Ciências"], ["asdfg.txt", "Resumo dos rios.txt"], ["IMG_0034.jpg", "Cachoeira de São Joaquim.jpg"]] },
      { t: "nota", tipo: "atencao", x: "<p>Ao renomear um arquivo, não apague o final depois do ponto (.txt, .jpg). É ele que diz ao computador com qual programa abrir. E alguns sinais não podem estar em nomes: \\ / : * ? \" &lt; &gt; |</p>" },
      { t: "sim", id: "sim-criar", missao: "criar", titulo: "Missão: criar e renomear", xp: 20 },
      { t: "quiz", q: "Qual é o melhor nome para a foto de um trabalho sobre a Lagoa Azul?", ops: ["Lagoa Azul - trabalho de Geografia.jpg", "IMG_20261226_0034.jpg", "foto nova (3).jpg"], certa: 0, exp: "Um bom nome diz o que tem dentro. Assim você acha o arquivo depois." }
    ] },
  { id: "m4-l3", titulo: "Mover, copiar e apagar", minutos: 15,
    resumo: T("A diferença entre mover e copiar, e como apagar.", "Mude arquivos de lugar."),
    objetivos: ["Mover arquivos arrastando ou com Recortar e Colar", "Copiar sem perder o original", "Apagar um arquivo"],
    blocos: [
      { t: "txt", x: T("<p><b>Mover</b> tira o arquivo de um lugar e leva para outro: no fim, ele existe só no lugar novo. <b>Copiar</b> deixa o original onde está e cria um igual em outro lugar. Para mover, arraste o arquivo até a pasta ou use <b>Recortar</b> e depois <b>Colar</b>. Para copiar, use <b>Copiar</b> e depois <b>Colar</b>. Para apagar, selecione e use <b>Excluir</b> (ou a tecla Delete).</p>", "<p>Mover é mudar de gaveta. Copiar é fazer um igual e deixar o primeiro onde estava.</p>") },
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p><b>Mover e copiar são diferentes.</b> Mover tira o arquivo de um lugar e põe em outro: continua existindo um só. Copiar cria um segundo arquivo igual, e mudar um não muda o outro. Arrastar dentro do mesmo disco move; arrastar para um pen drive copia. Na dúvida, use o botão direito: Recortar e Colar move; Copiar e Colar copia.</p>", "") },
      { t: "sim", id: "sim-mover", missao: "mover", titulo: "Missão: arrumar as fotos", xp: 25 },
      { t: "nota", tipo: "dica", x: "<p>Dá para selecionar vários arquivos de uma vez: no computador, segure Ctrl e clique em cada um. No Computador do Atlas, no Explorador, Ctrl + A seleciona todos.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Atividade com o Atlas impresso: a turma escolhe três patrimônios do livro, encontra fotos (no site do Atlas ou tiradas pela turma) e organiza uma pasta para cada um, com nomes padronizados. A organização dos arquivos vira parte do trabalho.</p>" },
      { t: "quiz", q: "Você quer o mesmo arquivo em duas pastas. O que faz?", ops: ["Copia e cola na outra pasta", "Recorta e cola na outra pasta", "Arrasta para a outra pasta"], certa: 0, exp: "Recortar e arrastar movem: o arquivo sai do lugar. Copiar deixa o original." }
    ] },
  { id: "m4-l4", titulo: "A Lixeira", minutos: 20,
    resumo: T("Recuperar o que foi apagado por engano.", "Tire um arquivo da Lixeira."),
    objetivos: ["Abrir a Lixeira", "Restaurar um arquivo", "Saber o que acontece ao esvaziar"],
    blocos: [
      { t: "txt", x: T("<p>Quando você exclui um arquivo, ele não some na hora: vai para a <b>Lixeira</b>. Lá dá para <b>restaurar</b>, e o arquivo volta para a pasta de onde saiu. Quando a Lixeira é <b>esvaziada</b>, os arquivos são apagados de vez.</p>", "<p>O que você apaga vai para a Lixeira. Dá para pegar de volta! Mas quando a Lixeira é esvaziada, não tem mais volta.</p>") },
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p><b>A Lixeira é uma rede de proteção.</b> O que você exclui vai para ela e pode voltar com Restaurar. Só quando a Lixeira é esvaziada o arquivo some de vez. Arquivos excluídos de pen drives e da rede às vezes não passam pela Lixeira: são apagados direto. Por isso, antes de excluir, confira duas vezes.</p>", "") },
      { t: "sim", id: "sim-lixeira", missao: "lixeira", titulo: "Missão: a Lixeira", xp: 20 },
      { t: "nota", tipo: "atencao", x: "<p>Arquivo apagado do pen drive ou da nuvem pode não passar pela Lixeira do computador. Confira antes de apagar.</p>" },
      { t: "quiz", q: "Você apagou um trabalho sem querer. Onde procura primeiro?", ops: ["Na Lixeira, para restaurar", "Na pasta Downloads, onde tudo fica", "No menu Iniciar, na pesquisa"], certa: 0, exp: "Arquivo excluído vai para a Lixeira até ela ser esvaziada." }
    ] },
  { id: "m4-l5", titulo: "Downloads, pen drive e nuvem", minutos: 25,
    resumo: T("Levar arquivos para outro lugar: pen drive e nuvem.", "Guarde arquivos no pen drive e na nuvem."),
    objetivos: ["Saber o que fica em Downloads", "Copiar para o pen drive e ejetar", "Entender o que é guardar na nuvem"],
    blocos: [
      { t: "txt", x: T("<p>O que você baixa da internet vai para a pasta <b>Downloads</b>. Para levar arquivos a outro computador, há dois caminhos:</p><ul><li>o <b>pen drive</b>, um dispositivo pequeno que se encaixa no computador. Ele aparece no Explorador como uma unidade (por exemplo, E:). Antes de tirar, use <b>Ejetar</b>, para não estragar os arquivos;</li><li>a <b>nuvem</b>, que guarda os arquivos na internet. Você entra com a sua conta em qualquer computador ou tablet e os arquivos estão lá. O Google Drive é um exemplo.</li></ul>", "<p>Pen drive é um chaveirinho que guarda arquivos. A nuvem guarda os arquivos na internet, para abrir em qualquer lugar.</p>") },
      { t: "txt", so: "tablet", x: T("<p>No tablet, os arquivos ficam no aplicativo <b>Arquivos</b>, que também tem a pasta Download. A nuvem é o jeito mais fácil de passar um trabalho do tablet para o computador da escola.</p>", "<p>No tablet, o aplicativo Arquivos mostra as pastas.</p>") },
      { t: "sim", id: "sim-pendrive", missao: "pendrive", titulo: "Missão: pen drive e nuvem", xp: 25 },
      { t: "nota", tipo: "atencao", x: "<p>Pen drive de colega pode trazer vírus. Na escola, use o que o professor indicar. E na nuvem, saia da sua conta quando usar um computador ou tablet compartilhado.</p>" },
      { t: "quiz", q: "Por que usar Ejetar antes de tirar o pen drive?", ops: ["Para o computador terminar de gravar e não estragar os arquivos", "Para apagar os arquivos do pen drive com segurança", "Para o pen drive carregar a bateria antes de sair"], certa: 0, exp: "Ejetar avisa o computador para terminar de gravar tudo antes da retirada." },
      { t: "conf", id: "conf-m4-real", so: "pc", x: "Fiz no computador da escola: criei uma pasta em Documentos e guardei um arquivo nela", xp: 10 }
    ] },
  { id: "m4-tipos", titulo: "Tipos de arquivo e tamanhos", minutos: 20,
    resumo: T("Extensões (.pdf, .docx, .jpg, .mp4), que programa abre cada arquivo e o tamanho em KB, MB e GB.", "Cada arquivo tem um tipo: foto, texto, vídeo."),
    objetivos: ["Reconhecer os tipos de arquivo pela extensão", "Saber que programa abre cada tipo", "Comparar tamanhos de arquivo"],
    blocos: [
      { t: "txt", x: T("<p>O nome de um arquivo costuma terminar com um ponto e algumas letras: a <b>extensão</b>. Ela diz que tipo de arquivo é e que programa vai abri-lo. <i>Trabalho.pdf</i> abre no leitor de PDF; <i>Lagoa Azul.jpg</i>, no visualizador de fotos. Às vezes o Windows esconde as extensões, mas o ícone dá a pista.</p>", "<p>O final do nome do arquivo diz o que ele é: <b>.jpg</b> é foto, <b>.pdf</b> é documento, <b>.mp4</b> é vídeo.</p>") },
      { t: "tab", cab: ["Extensão", "Tipo", "Abre com"], linhas: [[".pdf", "Documento pronto para ler ou imprimir", "Leitor de PDF, navegador"], [".docx, .odt", "Texto editável", "Word, Google Documentos"], [".xlsx, .ods", "Planilha", "Excel, Google Planilhas"], [".pptx", "Apresentação", "PowerPoint, Google Apresentações"], [".jpg, .png, .webp", "Imagem", "Fotos, navegador"], [".mp3", "Áudio", "Player de música"], [".mp4", "Vídeo", "Player de vídeo, navegador"], [".txt", "Texto simples, sem formatação", "Bloco de notas"], [".zip", "Pasta compactada", "Explorador de arquivos (Extrair)"]] },
      { t: "h", x: "Tamanho dos arquivos" },
      { t: "txt", x: T("<p>Arquivos ocupam espaço no armazenamento. Um texto simples tem poucos <b>KB</b> (quilobytes); uma foto do celular, de 2 a 5 <b>MB</b> (megabytes); um minuto de vídeo, dezenas de MB; um filme, alguns <b>GB</b> (gigabytes). Cada unidade é cerca de mil vezes a anterior: 1 GB = 1.000 MB = 1.000.000 KB. Saber disso ajuda a entender por que o celular enche com vídeos e por que um e-mail recusa um anexo grande.</p>", "<p>Vídeos ocupam muito mais espaço que fotos, e fotos ocupam mais que textos.</p>") },
      { t: "sim", id: "sim-tipos", missao: "tipos", titulo: "Missão: cada arquivo no seu lugar", xp: 20 },
      { t: "nota", tipo: "atencao", x: "<p>Cuidado com arquivos com duas extensões, como <i>foto.jpg.exe</i>. O final <b>.exe</b> é um programa, não uma foto: pode ser um vírus disfarçado. Na dúvida, não abra.</p>" },
      { t: "quiz", q: "Qual destes arquivos provavelmente ocupa mais espaço?", ops: ["Passeio na cachoeira.mp4", "Lista de compras.txt", "Foto da turma.jpg"], certa: 0, exp: "Vídeos (.mp4) costumam ocupar muito mais espaço que fotos e, mais ainda, que textos." },
      { t: "quiz", q: "Você recebeu <i>Convite.pdf</i>. Para que serve esse tipo de arquivo?", ops: ["Para ler ou imprimir um documento pronto", "Para tocar uma música no celular", "Para editar os números de uma planilha"], certa: 0, exp: "O PDF guarda um documento pronto, com a aparência igual em qualquer aparelho." }
    ] }
  ]
});
})();
