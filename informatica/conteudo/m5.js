/* Módulo 5 · Navegador e internet */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const T = (aluno, crianca, profTrilha) => ({ aluno, crianca, profTrilha });
CURSO.unidades.push({
  id: "m5", num: 5, cor: "ouro", tipo: "Internet", titulo: "Navegador e internet",
  medalha: { nome: "Navegador(a)", sigla: "M5" },
  resumo: T("O que é a internet, abas, endereços, favoritos, pesquisar bem e baixar arquivos.", "Abra sites e pesquise com a ajuda do professor."),
  apresentacao: T("<p>A internet liga computadores, tablets e celulares do mundo inteiro. O programa que abre os sites é o <b>navegador</b>. Neste módulo, você aprende a abrir um site pelo endereço, usar abas e favoritos, pesquisar e escolher fontes confiáveis, e baixar arquivos sem se perder. Vamos procurar informações sobre Cachoeiras de Macacu e comparar com o Atlas impresso.</p>", "<p>Vamos passear pela internet com o navegador: abrir sites, pesquisar e guardar o que é importante.</p>"),
  fechamento: {
    pontos: ["A internet é uma rede que liga aparelhos do mundo todo. Os sites ficam guardados em computadores chamados servidores.", "O navegador (Chrome, Edge) abre os sites. O endereço do site vai na barra de endereço, lá em cima.", "Abas deixam vários sites abertos na mesma janela. Favoritos guardam os sites que você usa sempre.", "Para pesquisar, use poucas palavras certeiras. Desconfie de anúncios (Patrocinado) e de sites sem autor e sem fonte.", "O que você baixa vai para a pasta Downloads. Depois, leve o arquivo para a pasta certa."],
    cola: [["Barra de endereço", "onde vai o endereço do site"], ["+ ao lado das abas", "abrir uma nova aba"], ["✕ na aba", "fechar só aquela aba"], ["←", "voltar à página anterior"], ["☆", "guardar nos Favoritos"], ["⤓ ou Ctrl + J", "ver os downloads"], ["Patrocinado", "anúncio: alguém pagou para aparecer"], [".gov.br", "site do governo"]]
  },
  licoes: [
  { id: "m5-l1", titulo: "O que é a internet", minutos: 20,
    resumo: T("Internet, sites, servidores e o navegador.", "O que é a internet e o navegador."),
    objetivos: ["Explicar o que é a internet", "Diferenciar internet, site e navegador", "Abrir um site pelo endereço"],
    blocos: [
      { t: "txt", x: T("<p>A <b>internet</b> é uma rede enorme que liga computadores, tablets e celulares do mundo todo, por cabos, antenas e satélites. Os <b>sites</b> são como casas nessa rede: ficam guardados em computadores chamados <b>servidores</b>, que passam o dia ligados. Cada site tem um <b>endereço</b>, como <b>atlasmacacu.com.br</b>.</p><p>Para visitar um site, usamos um programa chamado <b>navegador</b>. Os mais comuns são o Chrome e o Edge. No computador da escola, o navegador abre com um ícone na barra de tarefas.</p>", "<p>A internet liga aparelhos do mundo inteiro. Cada site tem um endereço, como o endereço de uma casa. O navegador é o programa que leva você até o site.</p>") },
      { t: "ilus", svg: ILUS.endereco, leg: "As partes de um endereço. O domínio diz de quem é o site." },
      { t: "tab", cab: ["Palavra", "O que é", "Exemplo"], linhas: [["Internet", "A rede que liga os aparelhos", "Cabos, antenas, wi-fi"], ["Site", "Um conjunto de páginas", "O site do Atlas Macacu"], ["Navegador", "O programa que abre os sites", "Chrome, Edge"], ["Buscador", "Um site que procura outros sites", "Google, Bing"]] },
      { t: "nota", tipo: "atencao", x: "<p>Endereço é diferente de pesquisa. Se você sabe o endereço, digite na barra lá em cima e vá direto ao site. Isso evita cair em sites falsos parecidos com o verdadeiro.</p>" },
      { t: "sim", id: "sim-internet", missao: "internet", titulo: "Missão: abrir um site", xp: 20 },
      { t: "txt", so: "tablet", x: T("<p>No tablet, o navegador é o aplicativo <b>Chrome</b>. A barra de endereço fica no alto. Toque nela, digite o endereço e toque na tecla de ir (a seta) do teclado da tela.</p>", "<p>No tablet, o navegador é o Chrome. Toque lá em cima e escreva o endereço.</p>") },
      { t: "nota", tipo: "prof", x: "<p>Atividade com o Atlas impresso: a turma digita o endereço do site do Atlas e compara um mapa do livro com o mesmo mapa no site. O que o site tem a mais? E o livro?</p>" },
      { t: "quiz", q: T("O que é o navegador?", "Para que serve o navegador?"), ops: ["O programa que abre os sites", "O cabo que liga o computador à internet", "O site que guarda as fotos da escola"], certa: 0, exp: "O navegador (Chrome, Edge) é o programa que visita os sites." },
      { t: "conf", id: "conf-m5-real", x: "Abri o site atlasmacacu.com.br no navegador de verdade (computador ou tablet)", xp: 10 }
    ] },
  { id: "m5-l2", titulo: "Abas, endereços e favoritos", minutos: 20,
    resumo: T("Várias páginas na mesma janela, endereços confiáveis e favoritos.", "Abra mais de um site de uma vez."),
    objetivos: ["Abrir, trocar e fechar abas", "Reconhecer um endereço confiável", "Guardar um site nos Favoritos"],
    blocos: [
      { t: "txt", x: T("<p>As <b>abas</b> são as \"orelhas\" no alto do navegador. Cada aba mostra um site, e você pode deixar vários abertos ao mesmo tempo, na mesma janela. O <b>+</b> abre uma aba nova; o <b>✕</b> fecha só aquela aba. Para trocar, toque na aba que quer ver.</p><p>A <b>estrela ☆</b> no fim da barra de endereço guarda o site nos <b>Favoritos</b>, uma barrinha logo abaixo. Assim você não precisa digitar o endereço toda vez.</p>", "<p>Abas são como pastinhas no alto do navegador: cada uma tem um site. A estrela guarda o site para abrir depois.</p>") },
      { t: "sim", id: "sim-abas", missao: "abas", titulo: "Missão: abas e favoritos", xp: 20 },
      { t: "h3", x: "Endereço confiável" },
      { t: "txt", x: T("<p>Antes de digitar uma senha ou baixar algo, confira o <b>domínio</b>, a parte principal do endereço. Golpistas criam sites com nomes parecidos com os verdadeiros, trocando uma letra ou acrescentando palavras.</p>", "<p>Olhe bem o endereço. Um site falso pode ter o nome parecido com o verdadeiro.</p>") },
      { t: "tab", cab: ["Endereço", "Confiável?"], linhas: [["ibge.gov.br", "Sim: site do governo (.gov.br)"], ["ibge-dados-oficiais.com.xyz", "Não: imita o nome, mas não é do governo"], ["atlasmacacu.com.br", "Sim: o site do Atlas Macacu"], ["atlas-macacu-premios.top", "Não: nome parecido, final estranho"]] },
      { t: "txt", so: "tablet", x: T("<p>No Chrome do tablet, o botão com um número dentro de um quadrado mostra todas as abas abertas. A estrela de Favoritos fica no menu de três pontinhos (⋮).</p>", "<p>No tablet, o quadradinho com número mostra as abas.</p>") },
      { t: "quiz", q: "Qual destes endereços é mais confiável para saber a população de um município?", ops: ["ibge.gov.br", "ibge-populacao.com.xyz", "dadosgratis-ibge.top"], certa: 0, exp: "O final .gov.br é de sites do governo. Os outros imitam o nome do IBGE." },
      { t: "quiz", q: "Você quer ver duas páginas e trocar entre elas rápido. O que faz?", ops: ["Abre cada uma numa aba", "Fecha o navegador e abre de novo", "Anota os endereços num papel e digita de novo"], certa: 0, exp: "Com abas, as duas páginas ficam abertas e você troca com um toque." }
    ] },
  { id: "m5-l3", titulo: "Pesquisar bem", minutos: 25,
    resumo: T("Palavras-chave, anúncios e fontes confiáveis.", "Pesquise e escolha um site bom."),
    objetivos: ["Escolher palavras-chave", "Reconhecer anúncios nos resultados", "Escolher fontes confiáveis e olhar a data dos dados"],
    blocos: [
      { t: "txt", x: T("<p>No <b>buscador</b>, escreva poucas palavras, as mais importantes: <b>população Cachoeiras de Macacu</b> funciona melhor do que \"quantas pessoas moram naquela cidade que fica perto de Itaboraí\". Algumas dicas:</p><ul><li>use o nome completo do lugar ou do assunto;</li><li>use aspas para procurar uma expressão exata: <b>\"Pedra do Colégio\"</b>;</li><li>se não achar, troque uma palavra por outra parecida.</li></ul>", "<p>Para pesquisar, escreva só as palavras importantes, como: população Cachoeiras de Macacu.</p>") },
      { t: "ilus", svg: ILUS.resultados, leg: "Nem todo resultado é igual. O primeiro, aqui, é um anúncio." },
      { t: "txt", x: T("<p>Nos resultados, os que têm a marca <b>Patrocinado</b> são <b>anúncios</b>: alguém pagou para aparecer ali. Para estudar, prefira <b>fontes confiáveis</b>: sites do governo (.gov.br), universidades, jornais conhecidos, museus e o Atlas Macacu. Desconfie de páginas sem autor, sem fonte e cheias de pontos de exclamação.</p>", "<p>Cuidado com anúncios: eles aparecem primeiro, com a palavra Patrocinado. Prefira sites que contam de onde tiraram a informação.</p>") },
      { t: "sim", id: "sim-pesquisar", missao: "pesquisar", titulo: "Missão: pesquisar bem", xp: 25 },
      { t: "nota", tipo: "curio", x: "<p>O Atlas Macacu impresso traz a população do Censo de 2010: <b>54.273 pessoas</b>. O IBGE divulgou depois o Censo de 2022: <b>56.943 pessoas</b>. Os dois estão certos para o ano de cada um. Por isso, quando usar um número, anote sempre <b>a fonte e o ano</b>.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Atividade com o Atlas impresso: a turma procura um dado no livro (população, área, altitude de um pico) e o mesmo dado na internet, em duas fontes diferentes. Compare os números e os anos. A conversa sobre por que os dados mudam é tão importante quanto o número.</p>" },
      { t: "quiz", q: "Nos resultados de uma pesquisa, o que quer dizer a marca Patrocinado?", ops: ["Que alguém pagou para o site aparecer ali", "Que o site foi conferido pelo governo", "Que o site é o mais visitado da internet"], certa: 0, exp: "Patrocinado é anúncio. Pode até ser útil, mas não foi escolhido por ser a melhor resposta." },
      { t: "quiz", q: "Qual pesquisa tem mais chance de achar a altura da Pedra do Colégio?", ops: ["altitude Pedra do Colégio Cachoeiras de Macacu", "qual é a altura daquela pedra grande que tem perto da escola", "pedra"], certa: 0, exp: "Poucas palavras certeiras, com o nome completo do lugar." },
      { t: "conf", id: "conf-m5-pesquisa", x: "Pesquisei um dado de Cachoeiras de Macacu na internet e anotei a fonte e o ano", xp: 10 }
    ] },
  { id: "m5-l4", titulo: "Baixar e encontrar o que baixou", minutos: 20,
    resumo: T("Downloads, PDF e onde encontrar o arquivo.", "Baixe um mapa e ache ele no computador."),
    objetivos: ["Baixar um arquivo", "Encontrar o arquivo na pasta Downloads", "Abrir um PDF e levar o arquivo para a pasta certa"],
    blocos: [
      { t: "txt", x: T("<p><b>Baixar</b> (fazer download) é trazer um arquivo da internet para o seu aparelho. O arquivo vai para a pasta <b>Downloads</b>. No navegador, o botão de downloads (⤓, ou o atalho Ctrl + J no computador) mostra a lista do que você baixou e tem a opção <b>Mostrar na pasta</b>.</p><p>Muitos materiais da escola vêm em <b>PDF</b>, um tipo de arquivo que abre igual em qualquer aparelho e é bom para imprimir. Os capítulos do Atlas Macacu estão em PDF no site.</p>", "<p>Baixar é trazer um arquivo da internet para o computador. Ele vai para a pasta Downloads.</p>") },
      { t: "sim", id: "sim-baixar", missao: "baixar", titulo: "Missão: baixar e encontrar", xp: 25 },
      { t: "nota", tipo: "atencao", x: "<p>Só baixe arquivos de sites confiáveis. Desconfie de arquivos que terminam em <b>.exe</b> ou <b>.apk</b> vindos de sites desconhecidos: eles instalam programas e podem trazer vírus. Na escola, peça ao professor antes de instalar qualquer coisa.</p>" },
      { t: "txt", so: "tablet", x: T("<p>No tablet, o que você baixa aparece no aplicativo <b>Arquivos</b> (ou Meus arquivos), na pasta <b>Download</b>. No Chrome, o menu ⋮ tem a opção Downloads.</p>", "<p>No tablet, abra o aplicativo Arquivos e procure a pasta Download.</p>") },
      { t: "quiz", q: "Você baixou um PDF e não sabe onde ele foi parar. Onde procura primeiro?", ops: ["Na pasta Downloads", "Na Lixeira", "Na pasta Imagens"], certa: 0, exp: "Tudo o que é baixado vai, primeiro, para a pasta Downloads." },
      { t: "conf", id: "conf-m5-pdf", x: "Baixei um capítulo do Atlas em PDF no site atlasmacacu.com.br e encontrei o arquivo", xp: 10 }
    ] }
  ]
});
})();
