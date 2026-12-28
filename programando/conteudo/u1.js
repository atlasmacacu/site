/* Unidade 1 · O site do Atlas: HTML, CSS e publicação */
window.CURSO = window.CURSO || { unidades: [] };

const U1_ESQ = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title></title>
</head>
<body>

</body>
</html>`;

CURSO.unidades.push({
  id: "u1", num: 1, cor: "azul", tipo: "Sites · HTML e CSS",
  titulo: "O site do Atlas",
  medalha: { nome: "Construtor(a) de sites", sigla: "U1" },
  resumo: {
    aluno: "Aprenda HTML e CSS, monte a página da sua localidade e publique na internet de graça.",
    prof: "Tudo o que o site do Atlas usa de HTML e CSS, até a publicação gratuita no GitHub Pages."
  },
  apresentacao: {
    aluno: "<p>O site do Atlas é feito de HTML e CSS, com um pouquinho de JavaScript. Nesta unidade, você vai aprender tudo o que ele usa: títulos, textos, imagens, links, menus, cores, caixas e a organização da página. No fim, vai montar a página da sua localidade e colocá-la na internet, de graça, do mesmo jeito que o site do Atlas foi publicado.</p>",
    prof: "<p>A unidade percorre os recursos de HTML e CSS empregados no site do Atlas (atlasmacacu.github.io/site): estrutura do documento, elementos de texto, links e imagens, elementos de organização, seletores, propriedades de texto e cor, modelo de caixa, flexbox, grid, variáveis CSS e consultas de mídia. Termina com um projeto (a página de uma localidade) e sua publicação no GitHub Pages. Duração sugerida: 10 a 12 aulas de 50 minutos.</p>"
  },
  licoes: [

  /* ------------------------------------------------------------------ */
  { id: "u1-l1", titulo: "O esqueleto de uma página", minutos: 40,
    resumo: { aluno: "Toda página HTML tem a mesma estrutura básica. Monte a sua.", prof: "Estrutura do documento: doctype, html, head e body." },
    objetivos: { aluno: ["Conhecer as partes de toda página HTML", "Saber o que vai no head e o que vai no body", "Montar uma página do zero"],
                 prof: ["Reconhecer a estrutura mínima de um documento HTML", "Distinguir metadados (head) de conteúdo visível (body)", "Compreender o aninhamento de elementos"] },
    blocos: [
      { t: "h", x: "Toda página tem um esqueleto" },
      { t: "txt",
        aluno: "<p>Na Unidade 0, você mudou textos dentro de etiquetas. Agora vai conhecer a página inteira. Toda página HTML, do site do Atlas a qualquer outro site do mundo, começa com o mesmo esqueleto:</p>",
        prof: "<p>Todo documento HTML segue uma estrutura mínima. O site do Atlas começa exatamente assim, com o acréscimo de metadados como descrição e imagem de compartilhamento:</p>" },
      { t: "cod", rot: "index.html", lang: "html", x: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Atlas Macacu</title>
</head>
<body>
  <h1>Atlas Macacu</h1>
  <p>Cachoeiras de Macacu em 108 páginas.</p>
</body>
</html>` },
      { t: "tab", cab: ["Parte", "O que faz"], linhas: [
        ["<code>&lt;!DOCTYPE html&gt;</code>", "Avisa ao navegador que é uma página moderna. Sempre na primeira linha."],
        ["<code>&lt;html lang=\"pt-BR\"&gt;</code>", "Abraça a página inteira. O <code>lang</code> diz que o texto está em português do Brasil."],
        ["<code>&lt;head&gt;</code>", "A <b>cabeça</b>: informações sobre a página que não aparecem nela."],
        ["<code>&lt;meta charset=\"UTF-8\"&gt;</code>", "Faz os acentos e o Ç aparecerem certinho."],
        ["<code>&lt;title&gt;</code>", "O nome que aparece na aba do navegador."],
        ["<code>&lt;body&gt;</code>", "O <b>corpo</b>: tudo o que aparece na tela."]] },
      { t: "h", x: "Caixas dentro de caixas" },
      { t: "txt",
        aluno: "<p>Repare que as etiquetas ficam <b>umas dentro das outras</b>, como caixas: o <code>&lt;title&gt;</code> fica dentro do <code>&lt;head&gt;</code>, que fica dentro do <code>&lt;html&gt;</code>. Os espaços no começo das linhas (a <b>indentação</b>) não mudam nada para o computador, mas ajudam muito a gente a enxergar o que está dentro do quê.</p>",
        prof: "<p>Os elementos HTML formam uma árvore: cada elemento pode conter outros (aninhamento). A indentação não tem efeito na página, mas é uma convenção essencial de legibilidade. Vale insistir nela desde o início: é a melhor ferramenta para encontrar etiquetas não fechadas.</p>" },
      { t: "nota", tipo: "atencao", x: "<p>Uma etiqueta aberta dentro de outra precisa ser fechada <b>antes</b> da de fora. Certo: <code>&lt;p&gt;&lt;b&gt;oi&lt;/b&gt;&lt;/p&gt;</code>. Errado: <code>&lt;p&gt;&lt;b&gt;oi&lt;/p&gt;&lt;/b&gt;</code>.</p>" },
      { t: "pratica", id: "u1-p1", titulo: "Monte a sua página", xp: 25,
        inst: { aluno: "<p>O esqueleto já está pronto, mas vazio. Preencha!</p>", prof: "<p>O estudante completa um documento vazio: título da aba, um título principal e um parágrafo no corpo.</p>" },
        arqs: { "index.html": U1_ESQ }, edit: ["index.html"],
        desafio: { x: "<p>1. Escreva um nome para a aba dentro de <code>&lt;title&gt;</code>.<br>2. No <code>&lt;body&gt;</code>, coloque um título <code>&lt;h1&gt;</code> com o nome de uma localidade.<br>3. Embaixo, um parágrafo <code>&lt;p&gt;</code> sobre ela.</p>",
          testes: [
            ["A página tem um título na aba (title)", d => d.title.trim().length > 1],
            ["Existe um h1 com texto", d => { const h = d.querySelector("body h1"); return h && h.textContent.trim().length > 1; }],
            ["Existe um parágrafo com texto", d => { const p = d.querySelector("body p"); return p && p.textContent.trim().length > 3; }]
          ], dica: "Escreva entre <code>&lt;title&gt;</code> e <code>&lt;/title&gt;</code>. O h1 e o p vão entre <code>&lt;body&gt;</code> e <code>&lt;/body&gt;</code>." },
        solucao: { "index.html": `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Santa Fé</title>
</head>
<body>
  <h1>Santa Fé</h1>
  <p>Localidade de Cachoeiras de Macacu, com cachoeiras e mata.</p>
</body>
</html>` } },
      { t: "quiz", q: "Onde você escreve o texto que deve aparecer na tela?", ops: ["Dentro do head", "Dentro do body", "Antes do DOCTYPE"], certa: 1, exp: "Tudo o que aparece na tela fica dentro do <code>&lt;body&gt;</code>." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u1-l2", titulo: "Títulos e textos", minutos: 35,
    resumo: { aluno: "Títulos de vários tamanhos, parágrafos, negrito e itálico.", prof: "Hierarquia de títulos (h1 a h6), parágrafos e ênfase." },
    objetivos: { aluno: ["Usar títulos do maior ao menor", "Escrever parágrafos", "Destacar palavras com negrito e itálico"],
                 prof: ["Organizar o conteúdo com a hierarquia de títulos", "Usar parágrafos, strong e em com sentido", "Relacionar a hierarquia do texto à acessibilidade"] },
    blocos: [
      { t: "h", x: "Seis tamanhos de título" },
      { t: "txt",
        aluno: "<p>O HTML tem seis títulos, do <code>&lt;h1&gt;</code> (o mais importante) ao <code>&lt;h6&gt;</code>. Pense num livro: o <b>h1</b> é o nome do livro, o <b>h2</b> é o nome de cada capítulo e o <b>h3</b> é o nome de cada parte de um capítulo. Uma página tem um <b>h1</b> só.</p>",
        prof: "<p>Os elementos <code>h1</code> a <code>h6</code> definem a <b>hierarquia</b> do documento, e não apenas o tamanho da letra. Leitores de tela usam essa hierarquia para navegar, e buscadores a usam para entender o conteúdo. Recomenda-se um único <code>h1</code> por página e não pular níveis (de h2 direto para h4). O tamanho visual se ajusta depois, com CSS.</p>" },
      { t: "cod", lang: "html", x: `<h1>Atlas Macacu</h1>
<h2>Geografia física</h2>
<h3>Clima</h3>
<p>O clima de Cachoeiras de Macacu muda bastante com a altitude.</p>
<h3>Rios</h3>
<p>O rio <strong>Macacu</strong> dá nome ao município.</p>` },
      { t: "h", x: "Parágrafos e destaques" },
      { t: "tab", cab: ["Etiqueta", "Para quê", "Aparece assim"], linhas: [
        ["<code>&lt;p&gt;</code>", "Um parágrafo", "um bloco de texto"],
        ["<code>&lt;strong&gt;</code>", "Algo importante", "<strong>negrito</strong>"],
        ["<code>&lt;em&gt;</code>", "Uma ênfase", "<em>itálico</em>"],
        ["<code>&lt;br&gt;</code>", "Quebrar a linha (não fecha)", "pula para a linha de baixo"]] },
      { t: "nota", tipo: "curio", x: { aluno: "<p>Apertar Enter várias vezes no código não pula linha na página! O navegador junta todos os espaços e linhas em um espaço só. Para separar textos, use parágrafos <code>&lt;p&gt;</code>.</p>", prof: "<p>O navegador colapsa espaços em branco e quebras de linha do código em um único espaço. Esse comportamento costuma surpreender iniciantes e é uma boa oportunidade para reforçar que a estrutura vem das etiquetas, não da formatação do código.</p>" } },
      { t: "pratica", id: "u1-p2", titulo: "Texto sobre a Serra do Mar", xp: 25,
        inst: { aluno: "<p>Já tem um título e um parágrafo. Organize o texto como um capítulo do Atlas.</p>", prof: "<p>O estudante amplia um texto curto com subtítulo, novo parágrafo e ênfases.</p>" },
        arqs: { "index.html": `<h1>Serra do Mar</h1>
<p>A Serra do Mar ocupa boa parte de Cachoeiras de Macacu.</p>
` }, edit: ["index.html"],
        desafio: { x: "<p>1. Acrescente um subtítulo <code>&lt;h2&gt;</code>, por exemplo: Vegetação.<br>2. Acrescente mais um parágrafo, embaixo do h2.<br>3. Destaque uma palavra com <code>&lt;strong&gt;</code> e outra com <code>&lt;em&gt;</code>.</p>",
          testes: [
            ["Existe um h2", d => !!d.querySelector("h2")],
            ["Existem pelo menos 2 parágrafos", d => d.querySelectorAll("p").length >= 2],
            ["Uma palavra está em strong", d => { const s = d.querySelector("strong"); return s && s.textContent.trim().length > 0; }],
            ["Uma palavra está em em", d => { const s = d.querySelector("em"); return s && s.textContent.trim().length > 0; }],
            ["O h2 vem depois do h1", d => { const a = d.querySelector("h1"), b = d.querySelector("h2"); return a && b && (a.compareDocumentPosition(b) & 4); }]
          ], dica: "Exemplo: <code>&lt;p&gt;A &lt;strong&gt;Mata Atlântica&lt;/strong&gt; cobre as encostas.&lt;/p&gt;</code>" },
        solucao: { "index.html": `<h1>Serra do Mar</h1>
<p>A Serra do Mar ocupa boa parte de Cachoeiras de Macacu.</p>
<h2>Vegetação</h2>
<p>A <strong>Mata Atlântica</strong> cobre as encostas mais <em>íngremes</em>.</p>` } },
      { t: "quiz", q: "Quantos h1 uma página deve ter?", ops: ["Um", "Pelo menos três", "Tantos quantos quiser"], certa: 0, exp: "O h1 é o título principal, como o nome de um livro. Os outros títulos são h2, h3..." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u1-l3", titulo: "Links e imagens", minutos: 35,
    resumo: { aluno: "Leve o visitante para outros lugares e mostre fotos do Atlas.", prof: "Âncoras, caminhos de arquivo, imagens e texto alternativo." },
    objetivos: { aluno: ["Criar links para outros sites e para partes da página", "Colocar imagens", "Escrever uma boa descrição para cada imagem"],
                 prof: ["Usar o elemento a com endereços absolutos e relativos", "Inserir imagens com caminhos relativos", "Compreender o atributo alt e sua função de acessibilidade"] },
    blocos: [
      { t: "h", x: "Atributos: detalhes dentro da etiqueta" },
      { t: "txt",
        aluno: "<p>Algumas etiquetas precisam de uma informação a mais. Um link precisa saber <b>para onde</b> vai; uma imagem precisa saber <b>qual</b> foto mostrar. Essas informações ficam dentro da etiqueta de abertura e se chamam <b>atributos</b>: um nome, um sinal de igual e um valor entre aspas.</p>",
        prof: "<p><b>Atributos</b> são pares nome=\"valor\" na etiqueta de abertura que configuram o elemento. Os dois principais desta lição são <code>href</code> (destino de um link) e <code>src</code> (origem de uma imagem). Ambos aceitam endereços absolutos (com https://) ou relativos (caminhos dentro do próprio site).</p>" },
      { t: "cod", lang: "html", x: `<a href="https://www.atlasmacacu.com.br">Visite o Atlas</a>` },
      { t: "txt", x: "<p><code>&lt;a&gt;</code> é a etiqueta do link. <code>href</code> diz o endereço. O texto entre as etiquetas é o que a pessoa vê e clica.</p>" },
      { t: "h3", x: "Três tipos de link" },
      { t: "tab", cab: ["Tipo", "Exemplo", "Leva para"], linhas: [
        ["Outro site", "<code>href=\"https://www.atlasmacacu.com.br\"</code>", "um endereço completo"],
        ["Outra página do seu site", "<code>href=\"mapas.html\"</code>", "um arquivo da mesma pasta"],
        ["Uma parte da página", "<code>href=\"#jogos\"</code>", "o elemento com <code>id=\"jogos\"</code>. O menu do site do Atlas usa este tipo."]] },
      { t: "h", x: "Imagens" },
      { t: "cod", lang: "html", x: `<img src="img/macuco.jpg" alt="Macuco, ave cinza da Mata Atlântica, no chão da floresta" width="300">` },
      { t: "tab", cab: ["Atributo", "O que faz"], linhas: [
        ["<code>src</code>", "O caminho do arquivo da imagem. <code>img/macuco.jpg</code> quer dizer: na pasta <b>img</b>, o arquivo <b>macuco.jpg</b>."],
        ["<code>alt</code>", "Uma descrição da imagem, em palavras."],
        ["<code>width</code>", "A largura, em pixels (opcional)."]] },
      { t: "txt",
        aluno: "<p>A etiqueta <code>&lt;img&gt;</code> não fecha: ela não tem texto dentro.</p><p>O <code>alt</code> é muito importante. Pessoas cegas usam programas que <b>leem a página em voz alta</b>, e esses programas leem o <code>alt</code> no lugar da imagem. Ele também aparece quando a imagem não carrega. Descreva o que a imagem mostra, como se contasse para alguém por telefone.</p>",
        prof: "<p><code>img</code> é um elemento vazio (sem fechamento). O atributo <code>alt</code> é obrigatório para acessibilidade: é lido por leitores de tela e exibido quando a imagem falha. Um bom <code>alt</code> descreve o conteúdo e a função da imagem; imagens puramente decorativas recebem <code>alt=\"\"</code>. No site do Atlas, a foto de abertura tem o alt: <i>Serra do Mar em Cachoeiras de Macacu, com a Pedra do Focinho de Porco ao fundo</i>.</p>" },
      { t: "nota", tipo: "dica", titulo: "Imagens disponíveis nesta prática", x: "<p>Na pasta <b>img</b> deste curso existem: <code>img/macuco.jpg</code> (o macuco, Atlas p. 16), <code>img/bacia.jpg</code> (mapa da bacia do rio Macacu, Atlas p. 75, fonte Inea) e <code>img/serra.jpg</code> (Pedra do Focinho de Porco, foto de Jefferson Pereira).</p>" },
      { t: "pratica", id: "u1-p3", titulo: "O cartão do macuco", xp: 30,
        inst: { aluno: "<p>Complete o cartão com a foto do macuco e um link para o site do Atlas.</p>", prof: "<p>O estudante insere uma imagem local com descrição e um link externo.</p>" },
        arqs: { "index.html": `<h1>Macuco</h1>
<p>Ave da Mata Atlântica. Uma das versões para a origem do nome Macacu vem do tupi: a ave boa de se comer, o macuco.</p>

<!-- coloque a imagem aqui -->

<!-- coloque o link aqui -->
` }, edit: ["index.html"],
        desafio: { x: "<p>1. Coloque a imagem <code>img/macuco.jpg</code> com um <code>alt</code> que descreva a foto (pelo menos 4 palavras) e <code>width=\"300\"</code>.<br>2. Coloque um link para <code>https://www.atlasmacacu.com.br</code> com o texto <b>Saiba mais no Atlas</b>.</p>",
          testes: [
            ["A imagem do macuco aparece", d => { const i = d.querySelector("img"); return i && /macuco\.jpg/.test(i.getAttribute("src") || "") && i.complete && i.naturalWidth > 0; }],
            ["A imagem tem um alt com pelo menos 4 palavras", d => { const i = d.querySelector("img"); return i && (i.getAttribute("alt") || "").trim().split(/\s+/).length >= 4; }],
            ["Existe um link para o site do Atlas", d => [...d.querySelectorAll("a")].some(a => /^https:\/\/(www\.)?atlasmacacu\.com\.br/.test(a.getAttribute("href") || ""))],
            ["O link tem o texto Saiba mais no Atlas", d => [...d.querySelectorAll("a")].some(a => /saiba mais no atlas/i.test(a.textContent))]
          ], dica: "Olhe os dois exemplos de código acima e copie o jeito de escrever. Atenção às aspas!" },
        solucao: { "index.html": `<h1>Macuco</h1>
<p>Ave da Mata Atlântica. Uma das versões para a origem do nome Macacu vem do tupi: a ave boa de se comer, o macuco.</p>

<img src="img/macuco.jpg" alt="Macuco, ave cinza da Mata Atlântica, no chão da floresta" width="300">

<p><a href="https://www.atlasmacacu.com.br">Saiba mais no Atlas</a></p>
` } },
      { t: "nota", tipo: "prof", perfil: "prof", x: "<p>Discuta autoria: toda imagem tem um autor. No site do Atlas, a foto de abertura traz o crédito do fotógrafo. Peça que os estudantes coloquem a fonte das imagens que usarem nos seus projetos.</p>" },
      { t: "quiz", q: "Para que serve o alt de uma imagem?", ops: ["Para deixar a imagem maior", "Para descrever a imagem para quem não consegue vê-la", "Para mudar a cor da imagem"], certa: 1, exp: "Leitores de tela leem o alt para pessoas cegas, e ele aparece quando a imagem não carrega." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u1-l4", titulo: "Listas e organização da página", minutos: 40,
    resumo: { aluno: "Listas, menu, cabeçalho, conteúdo e rodapé: as partes de um site.", prof: "Listas e elementos de seção (header, nav, main, section, footer)." },
    objetivos: { aluno: ["Fazer listas", "Dividir a página em partes: cabeçalho, menu, conteúdo, rodapé", "Montar um menu como o do site do Atlas"],
                 prof: ["Usar listas ordenadas e não ordenadas", "Estruturar a página com elementos de seção", "Usar div e o atributo class como ganchos para o CSS"] },
    blocos: [
      { t: "h", x: "Listas" },
      { t: "cod", lang: "html", x: `<ul>
  <li>Japuíba</li>
  <li>Papucaia</li>
  <li>Sede</li>
</ul>` },
      { t: "txt",
        aluno: "<p><code>&lt;ul&gt;</code> é uma lista com bolinhas. Cada item fica num <code>&lt;li&gt;</code>. Se trocar <code>ul</code> por <code>ol</code>, a lista fica numerada (1, 2, 3).</p>",
        prof: "<p><code>ul</code> (lista não ordenada) e <code>ol</code> (lista ordenada) contêm itens <code>li</code>. Listas não servem só para conteúdo em tópicos: menus de navegação também são, semanticamente, listas de links.</p>" },
      { t: "h", x: "As partes de um site" },
      { t: "txt",
        aluno: "<p>Olhe a página inicial do site do Atlas. Ela tem partes bem diferentes: em cima, o logo e o menu; no meio, o conteúdo; embaixo, o rodapé. O HTML tem uma etiqueta para cada uma dessas partes.</p>",
        prof: "<p>O HTML oferece elementos de seção com significado (semânticos). Eles não mudam a aparência, mas organizam o documento e ajudam tecnologias assistivas. O site do Atlas usa <code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code> e <code>footer</code>.</p>" },
      { t: "img", src: "img/site-anotado.jpg", leg: "A página inicial do site do Atlas: 1. o menu (nav, dentro do header); 2 a 4. o conteúdo (main)." },
      { t: "tab", cab: ["Etiqueta", "Parte da página", "No site do Atlas"], linhas: [
        ["<code>&lt;header&gt;</code>", "Cabeçalho", "Logo e menu, no alto"],
        ["<code>&lt;nav&gt;</code>", "Menu de navegação", "O Atlas, Mapas, Jogos, Atividades..."],
        ["<code>&lt;main&gt;</code>", "O conteúdo principal", "Tudo entre o menu e o rodapé"],
        ["<code>&lt;section&gt;</code>", "Uma seção do conteúdo", "Cada página: Início, Mapas, Jogos..."],
        ["<code>&lt;footer&gt;</code>", "Rodapé", "Créditos, no fim"],
        ["<code>&lt;div&gt;</code>", "Uma caixa genérica, sem significado", "Para agrupar coisas e dar estilo"]] },
      { t: "h3", x: "O menu de verdade" },
      { t: "txt", x: "<p>Este é o menu do site do Atlas, simplificado. Repare que cada item é um link para uma parte da página:</p>" },
      { t: "cod", rot: "site/index.html (simplificado)", lang: "html", x: `<header>
  <nav>
    <a href="#atlas">O Atlas</a>
    <a href="#mapas">Mapas</a>
    <a href="#jogos">Jogos</a>
  </nav>
</header>` },
      { t: "h3", x: "class: um apelido para o estilo" },
      { t: "txt",
        aluno: "<p>Muitas etiquetas têm o atributo <code>class</code>, como <code>&lt;div class=\"cartao\"&gt;</code>. A classe é um <b>apelido</b> que vamos usar na próxima lição para pintar e arrumar aquela parte com CSS. Vários elementos podem ter a mesma classe.</p>",
        prof: "<p>O atributo <code>class</code> agrupa elementos para receberem o mesmo estilo (e serem selecionados por JavaScript). Já <code>id</code> identifica um único elemento na página. O site do Atlas usa classes como <code>atalho</code>, <code>heroi</code> e <code>faixa</code>.</p>" },
      { t: "pratica", id: "u1-p4", titulo: "Monte as partes da página", xp: 30,
        inst: { aluno: "<p>Organize a página da localidade em partes, como o site do Atlas.</p>", prof: "<p>O estudante estrutura uma página com cabeçalho, menu, conteúdo com seção e lista, e rodapé.</p>" },
        arqs: { "index.html": `<!-- 1. o cabeçalho, com o menu -->


<!-- 2. o conteúdo -->
<main>
  <h1>Funchal</h1>
  <p>Em 1961, recebeu imigrantes vindos direto do Japão.</p>

</main>

<!-- 3. o rodapé -->
` }, edit: ["index.html"],
        desafio: { x: "<p>1. No alto, crie um <code>&lt;header&gt;</code> com um <code>&lt;nav&gt;</code> de pelo menos 3 links (podem ser <code>href=\"#historia\"</code>, <code>#lugares</code>, <code>#fotos</code>).<br>2. Dentro do <code>&lt;main&gt;</code>, crie uma <code>&lt;section&gt;</code> com um <code>&lt;h2&gt;</code> e uma lista <code>&lt;ul&gt;</code> com 3 itens.<br>3. No fim, um <code>&lt;footer&gt;</code> com um texto.</p>",
          testes: [
            ["Existe header com nav", d => !!d.querySelector("header nav")],
            ["O menu tem pelo menos 3 links", d => d.querySelectorAll("header nav a").length >= 3],
            ["Existe uma section dentro do main", d => !!d.querySelector("main section")],
            ["A seção tem um h2", d => !!d.querySelector("main section h2")],
            ["Existe uma lista com pelo menos 3 itens", d => d.querySelectorAll("ul li, ol li").length >= 3],
            ["Existe um footer com texto", d => { const f = d.querySelector("footer"); return f && f.textContent.trim().length > 2; }]
          ], dica: "Comece copiando o menu de verdade mostrado acima. A section fica entre <code>&lt;main&gt;</code> e <code>&lt;/main&gt;</code>." },
        solucao: { "index.html": `<header>
  <nav>
    <a href="#historia">História</a>
    <a href="#lugares">Lugares</a>
    <a href="#fotos">Fotos</a>
  </nav>
</header>

<main>
  <h1>Funchal</h1>
  <p>Em 1961, recebeu imigrantes vindos direto do Japão.</p>
  <section id="lugares">
    <h2>Lugares</h2>
    <ul>
      <li>Escola rural</li>
      <li>Plantações</li>
      <li>Estrada</li>
    </ul>
  </section>
</main>

<footer>Feito pela turma 901</footer>
` } },
      { t: "quiz", q: "Qual etiqueta guarda o menu do site?", ops: ["<code>&lt;footer&gt;</code>", "<code>&lt;nav&gt;</code>", "<code>&lt;li&gt;</code>"], certa: 1, exp: "nav vem de navegação: é onde ficam os links do menu." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u1-l5", titulo: "CSS: cores e letras", minutos: 35,
    resumo: { aluno: "Dê cor e personalidade ao texto, com as cores do Atlas.", prof: "Sintaxe das regras, seletores e propriedades de cor e tipografia." },
    objetivos: { aluno: ["Escrever regras de CSS", "Escolher a quem cada regra vale", "Mudar cores, fontes e tamanhos"],
                 prof: ["Compreender a sintaxe seletor { propriedade: valor; }", "Usar seletores de etiqueta, classe e id", "Aplicar propriedades de cor e tipografia"] },
    blocos: [
      { t: "h", x: "Como uma regra de CSS é escrita" },
      { t: "cod", rot: "estilo.css", lang: "css", x: `h1 {
  color: #de824c;
  font-size: 40px;
}` },
      { t: "txt",
        aluno: "<p>Leia assim: <b>para todo h1</b>, a cor é laranja e o tamanho da letra é 40. A parte de fora das chaves (<code>h1</code>) diz <b>a quem</b> a regra vale. Dentro das chaves, cada linha muda uma coisa: o nome da coisa, dois-pontos, o valor e um <b>ponto e vírgula</b> no fim.</p>",
        prof: "<p>Uma regra CSS tem um <b>seletor</b> (a quem se aplica) e um bloco de <b>declarações</b> entre chaves, cada uma no formato <code>propriedade: valor;</code>. O ponto e vírgula separa declarações; esquecê-lo é o erro mais comum, e faz o navegador ignorar a declaração seguinte.</p>" },
      { t: "h3", x: "Como o CSS chega na página" },
      { t: "txt", x: "<p>O CSS fica num arquivo separado, ligado à página por uma linha dentro do <code>&lt;head&gt;</code>. No site do Atlas, essa linha é:</p>" },
      { t: "cod", lang: "html", x: `<link rel="stylesheet" href="assets/css/site.css">` },
      { t: "nota", tipo: "dica", x: "<p>Na área de prática deste curso, o arquivo <code>estilo.css</code> já está ligado à página automaticamente. Num site de verdade, você precisa escrever essa linha.</p>" },
      { t: "h", x: "A quem a regra vale: os seletores" },
      { t: "tab", cab: ["Seletor", "Vale para", "Exemplo"], linhas: [
        ["<code>h1</code>", "todas as etiquetas h1", "<code>h1 { color: red; }</code>"],
        ["<code>.tema</code>", "tudo que tem <code>class=\"tema\"</code> (com ponto)", "<code>.tema { background: orange; }</code>"],
        ["<code>#placar</code>", "o elemento com <code>id=\"placar\"</code> (com cerquilha)", "<code>#placar { font-size: 30px; }</code>"],
        ["<code>nav a</code>", "os links que estão dentro do nav", "<code>nav a { color: black; }</code>"]] },
      { t: "h", x: "Cores e letras" },
      { t: "tab", cab: ["Propriedade", "Muda", "Exemplo"], linhas: [
        ["<code>color</code>", "a cor do texto", "<code>color: #1d1d1b;</code>"],
        ["<code>background</code>", "a cor do fundo", "<code>background: #f8dcc7;</code>"],
        ["<code>font-family</code>", "a fonte", "<code>font-family: Montserrat, Arial;</code>"],
        ["<code>font-size</code>", "o tamanho", "<code>font-size: 18px;</code>"],
        ["<code>font-weight</code>", "a grossura (400 normal, 800 bem grossa)", "<code>font-weight: 800;</code>"],
        ["<code>text-transform</code>", "maiúsculas", "<code>text-transform: uppercase;</code>"],
        ["<code>text-align</code>", "alinhamento", "<code>text-align: center;</code>"]] },
      { t: "html", x: `<div class="diag"><b style="text-transform:uppercase;font-size:13px">As cores das cinco partes do Atlas (usadas no site)</b>
        <div class="linha-d" style="margin-top:10px">${[["laranja", "#de824c"], ["azul", "#6da7d3"], ["verde", "#89ad52"], ["ouro", "#c9b247"], ["lima", "#85cf42"]].map(([n, c]) => `<div class="peca" style="--pc:${c};text-align:center"><span style="display:block;height:40px;background:${c};margin-bottom:6px"></span><b>${n}</b><code>${c}</code></div>`).join("")}</div></div>` },
      { t: "txt",
        aluno: "<p>Essas cores estão escritas em <b>código hexadecimal</b>: um # e seis letras ou números. Cada cor tem o seu código. Para descobrir o código de qualquer cor, pesquise \"seletor de cores\" no Google.</p>",
        prof: "<p>Cores em CSS podem ser escritas por nome (<code>red</code>), em hexadecimal (<code>#de824c</code>) ou em rgb. O hexadecimal é o mais comum em projetos e é o usado no Atlas. A fonte do Atlas é a <b>Montserrat</b>, carregada do Google Fonts.</p>" },
      { t: "pratica", id: "u1-p5", titulo: "Pinte com as cores do Atlas", xp: 30, semBase: true,
        inst: { aluno: "<p>O HTML está pronto e sem estilo nenhum. Escreva o CSS no arquivo <b>estilo.css</b>.</p>", prof: "<p>O HTML é fornecido sem estilo (sem a fonte padrão do curso). O estudante escreve as regras no estilo.css.</p>" },
        arqs: { "estilo.css": `/* escreva suas regras aqui */

`, "index.html": `<span class="tema">Águas</span>
<h1>Bacia hidrográfica</h1>
<p>Área drenada por um rio e seus afluentes.</p>
<p class="destaque">A bacia do rio Macacu ocupa mais de 90% do território do município.</p>` },
        edit: ["estilo.css", "index.html"],
        desafio: { x: "<p>1. Todo o <code>body</code> com a fonte <code>Montserrat, Arial, sans-serif</code>.<br>2. O <code>h1</code> com uma cor do Atlas e em maiúsculas (<code>text-transform: uppercase</code>).<br>3. A classe <code>.tema</code> com fundo colorido e letra branca.<br>4. A classe <code>.destaque</code> em negrito (<code>font-weight: 800</code>).</p>",
          testes: [
            ["O body usa a fonte Montserrat", d => /montserrat/i.test(getComputedStyle(d.body).fontFamily)],
            ["O h1 tem uma cor (não é preto)", d => { const c = getComputedStyle(d.querySelector("h1")).color; return c !== "rgb(0, 0, 0)"; }],
            ["O h1 está em maiúsculas", d => getComputedStyle(d.querySelector("h1")).textTransform === "uppercase"],
            ["O .tema tem fundo colorido", d => { const b = getComputedStyle(d.querySelector(".tema")).backgroundColor; return b !== "rgba(0, 0, 0, 0)" && b !== "transparent"; }],
            ["O .tema tem letra branca", d => getComputedStyle(d.querySelector(".tema")).color === "rgb(255, 255, 255)"],
            ["O .destaque está em negrito", d => +getComputedStyle(d.querySelector(".destaque")).fontWeight >= 700]
          ], dica: "Lembre do ponto antes do nome da classe (<code>.tema</code>) e do ponto e vírgula no fim de cada linha." },
        solucao: { "estilo.css": `body {
  font-family: Montserrat, Arial, sans-serif;
}

h1 {
  color: #6da7d3;
  text-transform: uppercase;
}

.tema {
  background: #6da7d3;
  color: white;
  padding: 2px 8px;
}

.destaque {
  font-weight: 800;
}` } },
      { t: "quiz", q: "Para mudar o estilo de tudo que tem class=\"tema\", o seletor é:", ops: ["<code>tema</code>", "<code>.tema</code>", "<code>#tema</code>"], certa: 1, exp: "Classe se escreve com ponto. A cerquilha (#) é para id." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u1-l6", titulo: "CSS: caixas, bordas e espaços", minutos: 35,
    resumo: { aluno: "Todo elemento é uma caixa. Arrume o espaço dentro e fora dela.", prof: "O modelo de caixa: content, padding, border e margin." },
    objetivos: { aluno: ["Entender que tudo na página é uma caixa", "Usar espaço de dentro (padding) e de fora (margin)", "Fazer bordas e cantos arredondados"],
                 prof: ["Compreender o modelo de caixa", "Distinguir padding e margin", "Controlar largura com width e max-width"] },
    blocos: [
      { t: "h", x: "Tudo é uma caixa" },
      { t: "txt",
        aluno: "<p>Para o navegador, cada elemento da página é uma <b>caixa</b>, mesmo que você não veja a borda. Toda caixa tem quatro camadas, de dentro para fora: o <b>conteúdo</b>, o <b>espaço de dentro</b> (padding), a <b>borda</b> (border) e o <b>espaço de fora</b> (margin).</p>",
        prof: "<p>No <b>modelo de caixa</b> do CSS, cada elemento é um retângulo formado por conteúdo, preenchimento interno (<code>padding</code>), borda (<code>border</code>) e margem externa (<code>margin</code>). Compreender essas camadas resolve a maior parte das dúvidas de espaçamento.</p>" },
      { t: "html", x: `<div class="caixa-modelo"><div class="m">margin (espaço de fora)<div class="b">border (borda)<div class="p">padding (espaço de dentro)<div class="c">conteúdo</div></div></div></div></div>` },
      { t: "h3", x: "Os cartões do site do Atlas" },
      { t: "txt", x: "<p>Os atalhos da página inicial do site do Atlas são caixas com uma borda colorida só em cima. Veja como isso é feito (simplificado):</p>" },
      { t: "cod", rot: "site.css (simplificado)", lang: "css", x: `.atalho {
  background: #eef0eb;
  border-top: 4px solid #de824c;
  padding: 14px 16px;
  margin-bottom: 12px;
}` },
      { t: "tab", cab: ["Propriedade", "O que faz", "Exemplo"], linhas: [
        ["<code>padding</code>", "espaço entre o conteúdo e a borda", "<code>padding: 14px;</code>"],
        ["<code>margin</code>", "espaço entre a caixa e as vizinhas", "<code>margin-bottom: 12px;</code>"],
        ["<code>border</code>", "a borda: grossura, tipo e cor", "<code>border: 2px solid #1d1d1b;</code>"],
        ["<code>border-top</code>", "só a borda de cima (existem -left, -right, -bottom)", "<code>border-top: 4px solid #de824c;</code>"],
        ["<code>border-radius</code>", "arredonda os cantos", "<code>border-radius: 12px;</code>"],
        ["<code>max-width</code>", "a largura máxima da caixa", "<code>max-width: 400px;</code>"]] },
      { t: "nota", tipo: "curio", x: "<p><code>padding: 14px 16px;</code> com dois valores quer dizer: 14 em cima e embaixo, 16 dos lados.</p>" },
      { t: "pratica", id: "u1-p6", titulo: "Atalhos como os do Atlas", xp: 30,
        inst: { aluno: "<p>Os três atalhos já existem no HTML. Transforme-os em cartões como os da página inicial do Atlas.</p>", prof: "<p>O estudante aplica padding, margin, borda superior colorida e largura máxima a três elementos com a mesma classe.</p>" },
        arqs: { "estilo.css": `.atalho {

}`, "index.html": `<a class="atalho" href="#atlas"><b>Ler o Atlas</b><br>Página a página, com sumário por capítulo</a>
<a class="atalho" href="#mapas"><b>25 mapas</b><br>Amplie e baixe em alta ou para redes</a>
<a class="atalho" href="#jogos"><b>Jogos</b><br>Onde fica?, Palavras e Travessia</a>` },
        edit: ["estilo.css", "index.html"], cssExtra: ".atalho{display:block;color:#1d1d1b;text-decoration:none}",
        desafio: { x: "<p>Na regra <code>.atalho</code>:<br>1. Um fundo claro (<code>background</code>).<br>2. Uma borda só em cima, colorida, com pelo menos 4px.<br>3. Espaço de dentro (<code>padding</code>) de pelo menos 10px.<br>4. Espaço entre os cartões (<code>margin-bottom</code>).<br>5. Largura máxima de 360px (<code>max-width</code>).</p>",
          testes: [
            ["Fundo colorido", d => { const b = getComputedStyle(d.querySelector(".atalho")).backgroundColor; return b !== "rgba(0, 0, 0, 0)"; }],
            ["Borda de cima com 4px ou mais", d => parseFloat(getComputedStyle(d.querySelector(".atalho")).borderTopWidth) >= 4 && getComputedStyle(d.querySelector(".atalho")).borderTopStyle !== "none"],
            ["Padding de pelo menos 10px", d => parseFloat(getComputedStyle(d.querySelector(".atalho")).paddingLeft) >= 10],
            ["Espaço entre os cartões", d => parseFloat(getComputedStyle(d.querySelector(".atalho")).marginBottom) > 0],
            ["Largura máxima até 360px", d => { const m = getComputedStyle(d.querySelector(".atalho")).maxWidth; return m !== "none" && parseFloat(m) <= 360; }]
          ], dica: "Copie a regra do site do Atlas mostrada acima e acrescente o <code>max-width</code>." },
        solucao: { "estilo.css": `.atalho {
  background: #eef0eb;
  border-top: 4px solid #de824c;
  padding: 14px 16px;
  margin-bottom: 12px;
  max-width: 360px;
}` } },
      { t: "quiz", q: "Você quer afastar o texto da borda, por dentro da caixa. Qual propriedade usa?", ops: ["margin", "padding", "border"], certa: 1, exp: "padding é o espaço de dentro, entre o conteúdo e a borda." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u1-l7", titulo: "CSS: organizar lado a lado", minutos: 40,
    resumo: { aluno: "Menu em linha e cartões em colunas, com flex e grid.", prof: "Layout com flexbox (uma dimensão) e grid (duas dimensões)." },
    objetivos: { aluno: ["Colocar o menu em uma linha", "Distribuir cartões em colunas", "Fazer as colunas se ajustarem ao tamanho da tela"],
                 prof: ["Usar display: flex, gap e justify-content", "Usar display: grid com repeat, auto-fill e minmax", "Escolher entre flex e grid"] },
    blocos: [
      { t: "h", x: "Um embaixo do outro, ou lado a lado?" },
      { t: "txt",
        aluno: "<p>Sem CSS, as caixas ficam uma embaixo da outra. Mas o menu do Atlas fica numa linha só, e os cartões dos jogos ficam lado a lado. Para isso existem duas ferramentas: o <b>flex</b> (para uma linha) e o <b>grid</b> (para uma grade com colunas).</p>",
        prof: "<p>Por padrão, elementos de bloco empilham-se verticalmente. Para dispor elementos lado a lado, o CSS moderno oferece o <b>flexbox</b>, para alinhamento em uma dimensão (uma linha ou coluna), e o <b>grid</b>, para grades em duas dimensões. O site do Atlas usa flex no menu e grid nos cartões.</p>" },
      { t: "img", src: "img/site-jogos.jpg", leg: "A página Jogos do site do Atlas: o menu em linha (flex) e os cartões dos jogos em colunas (grid)." },
      { t: "h", x: "Flex: em linha" },
      { t: "cod", lang: "css", x: `nav {
  display: flex;       /* coloca os filhos lado a lado */
  gap: 20px;           /* espaço entre eles */
  justify-content: space-between;   /* espalha pela largura */
}` },
      { t: "tab", cab: ["justify-content", "Resultado"], linhas: [
        ["<code>flex-start</code>", "todos juntos à esquerda"], ["<code>center</code>", "todos no centro"], ["<code>space-between</code>", "o primeiro na ponta esquerda, o último na direita"], ["<code>flex-end</code>", "todos à direita"]] },
      { t: "h", x: "Grid: em colunas" },
      { t: "cod", lang: "css", x: `.atalhos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}` },
      { t: "txt",
        aluno: "<p>A segunda linha parece complicada, mas diz: <b>faça quantas colunas couberem, cada uma com pelo menos 200px</b>. No computador aparecem 4 colunas; no celular, uma só. A página se ajusta sozinha!</p>",
        prof: "<p><code>repeat(auto-fill, minmax(200px, 1fr))</code> cria tantas colunas quantas couberem, cada uma com no mínimo 200px e dividindo o espaço restante igualmente (<code>1fr</code>). É a forma mais simples de obter uma grade responsiva sem consultas de mídia.</p>" },
      { t: "pratica", id: "u1-p7", titulo: "Menu e grade de cartões", xp: 35,
        inst: { aluno: "<p>Coloque o menu em uma linha e os cartões em colunas. Arraste a borda da janela (ou olhe no celular) para ver a grade se ajustar.</p>", prof: "<p>O estudante aplica flex ao menu e grid ao contêiner de cartões.</p>" },
        arqs: { "estilo.css": `nav {

}

.atalhos {

}

/* já pronto: */
nav a { color: #1d1d1b; font-weight: 700; text-decoration: none; }
.atalho { background: #eef0eb; border-top: 4px solid #6da7d3; padding: 12px; }`, "index.html": `<nav>
  <a href="#atlas">O Atlas</a>
  <a href="#mapas">Mapas</a>
  <a href="#jogos">Jogos</a>
  <a href="#equipe">Equipe</a>
</nav>

<div class="atalhos">
  <div class="atalho"><b>Onde fica?</b><br>Ache as localidades no mapa</div>
  <div class="atalho"><b>Palavras do Atlas</b><br>Uma palavra por dia</div>
  <div class="atalho"><b>Travessia</b><br>Corra pelo município</div>
</div>` },
        edit: ["estilo.css"],
        desafio: { x: "<p>1. Na regra <code>nav</code>: <code>display: flex</code> e um <code>gap</code>.<br>2. Na regra <code>.atalhos</code>: <code>display: grid</code>, colunas com <code>repeat(auto-fill, minmax(150px, 1fr))</code> e um <code>gap</code>.</p>",
          testes: [
            ["O menu usa flex", d => getComputedStyle(d.querySelector("nav")).display === "flex"],
            ["Os links do menu estão na mesma linha", d => { const a = [...d.querySelectorAll("nav a")]; return a.every(x => Math.abs(x.getBoundingClientRect().top - a[0].getBoundingClientRect().top) < 4); }],
            ["Existe espaço (gap) no menu", d => parseFloat(getComputedStyle(d.querySelector("nav")).columnGap) > 0],
            ["Os cartões usam grid", d => getComputedStyle(d.querySelector(".atalhos")).display === "grid"],
            ["Os dois primeiros cartões estão lado a lado", d => { const c = d.querySelectorAll(".atalho"); return Math.abs(c[0].getBoundingClientRect().top - c[1].getBoundingClientRect().top) < 4; }],
            ["Existe espaço entre os cartões", d => parseFloat(getComputedStyle(d.querySelector(".atalhos")).columnGap) > 0]
          ], dica: "Copie os exemplos de código acima. Na grade, troque 200px por 150px." },
        solucao: { "estilo.css": `nav {
  display: flex;
  gap: 20px;
}

.atalhos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 16px;
  margin-top: 20px;
}

/* já pronto: */
nav a { color: #1d1d1b; font-weight: 700; text-decoration: none; }
.atalho { background: #eef0eb; border-top: 4px solid #6da7d3; padding: 12px; }` } },
      { t: "quiz", q: "Para colocar vários cartões em colunas que se ajustam à tela, o melhor é:", ops: ["display: grid", "text-align: center", "font-size"], certa: 0, exp: "O grid organiza em colunas. Com auto-fill e minmax, ele se ajusta sozinho." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u1-l8", titulo: "Cores com nome e telas de celular", minutos: 40,
    resumo: { aluno: "Guarde as cores num lugar só e faça a página caber no celular.", prof: "Propriedades personalizadas (variáveis CSS), viewport e consultas de mídia." },
    objetivos: { aluno: ["Dar nome às cores do Atlas", "Mudar a cor do site inteiro trocando uma linha", "Fazer a página se ajustar ao celular"],
                 prof: ["Declarar e usar variáveis CSS (custom properties)", "Compreender a meta viewport", "Escrever consultas de mídia (@media)"] },
    blocos: [
      { t: "h", x: "Variáveis: cores com nome" },
      { t: "txt",
        aluno: "<p>Imagine que o laranja <code>#de824c</code> aparece em 30 lugares do site. Para trocar, você teria que mudar 30 linhas! A solução é dar um <b>nome</b> para a cor e usar o nome. O site do Atlas faz exatamente isso:</p>",
        prof: "<p>As <b>propriedades personalizadas</b> (variáveis CSS) permitem declarar um valor uma vez e reutilizá-lo. São declaradas, em geral, no seletor <code>:root</code> (a raiz do documento), com nomes iniciados por dois hífens, e usadas com <code>var()</code>. O site do Atlas declara assim a paleta das cinco partes do livro:</p>" },
      { t: "cod", rot: "site.css (trecho real)", lang: "css", x: `:root {
  --laranja: #de824c;
  --azul: #6da7d3;
  --verde: #89ad52;
  --ouro: #c9b247;
  --lima: #85cf42;
}

h1 {
  color: var(--laranja);
}` },
      { t: "txt", x: "<p><code>:root</code> é o lugar onde se guardam os nomes. O nome começa com dois tracinhos. Para usar, escreva <code>var(--laranja)</code>.</p>" },
      { t: "h", x: "Telas de todos os tamanhos" },
      { t: "txt",
        aluno: "<p>A mesma página é aberta no computador e no celular. Para ela ficar boa nos dois, precisa de duas coisas:</p><ol><li>Uma linha no <code>&lt;head&gt;</code> que avisa ao celular para não mostrar a página em miniatura.</li><li>Regras que valem <b>só em telas pequenas</b>, com <code>@media</code>.</li></ol>",
        prof: "<p>Duas peças garantem a adaptação a telas pequenas: a meta <code>viewport</code>, que instrui o navegador móvel a usar a largura real do aparelho, e as <b>consultas de mídia</b> (<code>@media</code>), que aplicam regras apenas sob certas condições, como largura máxima.</p>" },
      { t: "cod", lang: "html", x: `<meta name="viewport" content="width=device-width, initial-scale=1">` },
      { t: "cod", lang: "css", x: `/* só em telas com até 600px de largura (celulares) */
@media (max-width: 600px) {
  h1 {
    font-size: 28px;
  }
  nav {
    flex-direction: column;   /* o menu fica em coluna */
  }
}` },
      { t: "pratica", id: "u1-p8", titulo: "As cores com nome", xp: 35,
        inst: { aluno: "<p>Este CSS repete o mesmo laranja em vários lugares. Organize com variáveis.</p>", prof: "<p>O estudante refatora um CSS com cores repetidas, introduzindo variáveis, e acrescenta uma consulta de mídia.</p>" },
        arqs: { "estilo.css": `h1 {
  color: #de824c;
}

.tema {
  background: #de824c;
  color: white;
  padding: 2px 8px;
}

.cartao {
  border-left: 12px solid #de824c;
  padding: 10px 16px;
}`, "index.html": `<div class="cartao">
  <span class="tema">Localidades</span>
  <h1>Castália</h1>
  <p>Fica no caminho de Nova Friburgo, pela RJ-116.</p>
</div>` },
        edit: ["estilo.css"],
        desafio: { x: "<p>1. Crie uma regra <code>:root</code> com a variável <code>--principal</code> valendo <code>#de824c</code>.<br>2. Troque os três <code>#de824c</code> por <code>var(--principal)</code>.<br>3. Agora mude o valor de <code>--principal</code> para <code>#89ad52</code> (verde) e veja tudo mudar de uma vez!<br>4. Crie um <code>@media (max-width: 600px)</code> que diminua o h1.</p>",
          testes: [
            ["Existe a variável --principal", d => getComputedStyle(d.documentElement).getPropertyValue("--principal").trim().length > 0],
            ["A variável é usada pelo menos 3 vezes", (d, s) => (s.css.match(/var\(\s*--principal\s*\)/g) || []).length >= 3],
            ["Não sobrou nenhum #de824c fora do :root", (d, s) => (s.css.match(/#de824c/gi) || []).length <= 1],
            ["Existe uma regra @media", (d, s) => /@media[^{]*max-width/i.test(s.css)]
          ], dica: "Comece com: <code>:root { --principal: #de824c; }</code>" },
        solucao: { "estilo.css": `:root {
  --principal: #89ad52;
}

h1 {
  color: var(--principal);
}

.tema {
  background: var(--principal);
  color: white;
  padding: 2px 8px;
}

.cartao {
  border-left: 12px solid var(--principal);
  padding: 10px 16px;
}

@media (max-width: 600px) {
  h1 {
    font-size: 24px;
  }
}` } },
      { t: "nota", tipo: "prof", perfil: "prof", x: "<p>Para mostrar o efeito do @media, abra a lição no celular ou reduza a largura da janela do navegador. Nas ferramentas do desenvolvedor (F12), o ícone de celular simula telas de vários tamanhos.</p>" }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u1-l9", titulo: "Projeto: a página da sua localidade", minutos: 90,
    resumo: { aluno: "Junte tudo e monte uma página completa sobre um lugar do município.", prof: "Projeto integrador com lista de requisitos verificada." },
    objetivos: { aluno: ["Usar tudo o que você aprendeu numa página só", "Escrever sobre um lugar de Cachoeiras de Macacu", "Deixar a página pronta para ir para a internet"],
                 prof: ["Integrar HTML e CSS num projeto autoral", "Pesquisar e escrever conteúdo sobre um tema (uma localidade ou um tema da disciplina)", "Preparar os arquivos para publicação"] },
    blocos: [
      { t: "h", x: "O projeto" },
      { t: "txt",
        aluno: "<p>Chegou a hora de juntar tudo. Escolha uma localidade de Cachoeiras de Macacu (pode ser onde você mora ou estuda), ou outro tema que o seu professor indicar, e monte uma página sobre ela, com o visual do Atlas. Pesquise no Atlas: história, rios, lugares, curiosidades.</p><p>Este é um projeto maior: você pode fazer em mais de uma aula. Tudo fica salvo neste navegador.</p>",
        prof: "<p>O projeto integra os conteúdos da unidade. O tema pode ser trocado conforme a disciplina: um bioma, um período histórico, um autor, um experimento, uma obra de arte. Recomenda-se uma etapa de pesquisa (no Atlas, no livro didático ou em fontes indicadas pelo professor) antes da escrita do código, com rascunho no papel: o que vai em cada seção. A lista de verificação abaixo é corrigida automaticamente; a qualidade do conteúdo geográfico deve ser avaliada pelo professor.</p>" },
      { t: "tab", cab: ["A página precisa ter", "Lição"], linhas: [
        ["Título na aba e um h1 com o nome do lugar", "1 e 2"], ["Pelo menos duas seções com h2", "2 e 4"], ["Uma imagem com alt", "3"],
        ["Um menu com links para as seções", "3 e 4"], ["Uma lista", "4"], ["Um rodapé com a fonte das informações", "4"],
        ["Cores com variáveis", "5 e 8"], ["Flex ou grid em algum lugar", "7"]] },
      { t: "pratica", id: "u1-p9", titulo: "Projeto: minha localidade", xp: 80,
        inst: { aluno: "<p>O esqueleto já tem as partes principais. Substitua os textos, crie as seções e escreva o CSS. Use as imagens <code>img/serra.jpg</code>, <code>img/macuco.jpg</code> ou <code>img/bacia.jpg</code>.</p>", prof: "<p>Ponto de partida com a estrutura básica. Os estudantes completam conteúdo, seções e estilo.</p>" },
        arqs: { "index.html": `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Minha localidade</title>
  <link rel="stylesheet" href="estilo.css">
</head>
<body>
  <header>
    <nav>
      <a href="#historia">História</a>
    </nav>
  </header>

  <main>
    <h1>Nome da localidade</h1>

    <section id="historia">
      <h2>História</h2>
      <p>Escreva aqui.</p>
    </section>

  </main>

  <footer>
    <p>Fonte: </p>
  </footer>
</body>
</html>`, "estilo.css": `:root {
  --principal: #de824c;
}

body {
  font-family: Montserrat, Arial, sans-serif;
  margin: 0;
}
` },
        edit: ["index.html", "estilo.css"],
        desafio: { x: "<p>Cumpra todos os itens da lista acima. Clique em <b>Verificar</b> sempre que quiser ver o que falta.</p>",
          testes: [
            ["Título na aba diferente de Minha localidade", d => d.title.trim() && !/minha localidade/i.test(d.title)],
            ["h1 com o nome do lugar ou do tema", d => { const h = d.querySelector("h1"); return h && !/nome da localidade/i.test(h.textContent) && h.textContent.trim().length > 2; }],
            ["Pelo menos 2 seções, cada uma com h2", d => [...d.querySelectorAll("section")].filter(s => s.querySelector("h2")).length >= 2],
            ["Uma imagem que carrega, com alt", d => [...d.querySelectorAll("img")].some(i => i.complete && i.naturalWidth > 0 && (i.getAttribute("alt") || "").trim().length > 5)],
            ["Menu com pelo menos 2 links para as seções", d => [...d.querySelectorAll("nav a")].filter(a => { const h = a.getAttribute("href") || ""; return h.startsWith("#") && d.getElementById(h.slice(1)); }).length >= 2],
            ["Uma lista com pelo menos 2 itens", d => d.querySelectorAll("li").length >= 2],
            ["Rodapé com a fonte preenchida", d => { const f = d.querySelector("footer"); return f && f.textContent.replace(/fonte:/i, "").trim().length > 3; }],
            ["Cores com variáveis (var)", (d, s) => (s.css.match(/var\(--/g) || []).length >= 2],
            ["Flex ou grid em algum lugar", d => [...d.querySelectorAll("*")].some(e => ["flex", "grid"].includes(getComputedStyle(e).display))],
            ["Nenhum texto de exemplo esquecido", d => !/escreva aqui/i.test(d.body.innerText)]
          ], dica: "Volte às lições anteriores sempre que precisar. Cada item da lista tem a lição correspondente." },
        solucao: { "index.html": `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Macacu · o rio</title>
  <link rel="stylesheet" href="estilo.css">
</head>
<body>
  <header>
    <nav>
      <a href="#nome">O nome</a>
      <a href="#bacia">A bacia</a>
    </nav>
  </header>

  <main>
    <h1>Rio Macacu</h1>

    <section id="nome">
      <h2>O nome</h2>
      <p>É o nome do nosso rio principal desde o século XVI. Há pelo menos três versões para a origem da palavra:</p>
      <ul>
        <li>a ave macuco;</li>
        <li>uma árvore parente do pau-brasil;</li>
        <li>um marisco dos mangues da Baía de Guanabara.</li>
      </ul>
      <img src="img/macuco.jpg" alt="Macuco, ave cinza da Mata Atlântica, no chão da floresta" width="260">
    </section>

    <section id="bacia">
      <h2>A bacia</h2>
      <p>A bacia do rio Macacu ocupa mais de 90% do território do município.</p>
    </section>
  </main>

  <footer>
    <p>Fonte: Atlas Macacu, páginas 16 e 75.</p>
  </footer>
</body>
</html>`, "estilo.css": `:root {
  --principal: #6da7d3;
}

body {
  font-family: Montserrat, Arial, sans-serif;
  margin: 0;
}

nav {
  display: flex;
  gap: 20px;
  padding: 12px 20px;
  background: var(--principal);
}

nav a { color: white; font-weight: 700; }

main { padding: 20px; max-width: 760px; }

h1 { color: var(--principal); text-transform: uppercase; }

footer { padding: 12px 20px; border-top: 3px solid var(--principal); }` } },
      { t: "nota", tipo: "prof", perfil: "prof", x: "<p>Sugestão de avaliação: além da lista automática, observe a correção das informações, a indicação das fontes, a clareza do texto e a coerência visual. Uma apresentação curta de cada página para a turma fecha bem o projeto.</p>" }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u1-l10", titulo: "Publique de graça na internet", minutos: 30,
    resumo: { aluno: "Coloque a sua página no ar com o GitHub Pages, como o site do Atlas.", prof: "Publicação gratuita no GitHub Pages, passo a passo, sem instalar programas." },
    objetivos: { aluno: ["Criar uma conta no GitHub", "Criar uma pasta (repositório) e colocar seus arquivos", "Ligar o GitHub Pages e ganhar um endereço"],
                 prof: ["Criar repositório público e adicionar arquivos pelo navegador", "Ativar o GitHub Pages a partir da branch main", "Atualizar o site e orientar sobre segurança e privacidade"] },
    blocos: [
      { t: "h", x: "Como o site do Atlas foi publicado" },
      { t: "txt",
        aluno: "<p>O site do Atlas e os três jogos estão no ar sem pagar nada. Eles usam o <b>GitHub Pages</b>, um serviço gratuito que transforma uma pasta do GitHub num site com endereço. Você vai fazer exatamente a mesma coisa com a sua página.</p>",
        prof: "<p>O <b>GitHub Pages</b> publica gratuitamente sites estáticos (HTML, CSS, JavaScript e imagens) a partir de um repositório do GitHub. É o serviço usado pelo site e pelos jogos do Atlas. Todo o processo pode ser feito pelo navegador, sem instalar programas.</p>" },
      { t: "nota", tipo: "atencao", titulo: "Antes de começar", x: { aluno: "<p>Para criar uma conta no GitHub é preciso ter <b>13 anos ou mais</b>. Se você tem menos, quem publica é o professor ou a professora, com a conta da escola ou do projeto. Na conta, use um nome de usuário que <b>não</b> seja o seu nome completo e nunca coloque telefone, endereço ou fotos pessoais na página.</p>", prof: "<p>Os termos do GitHub exigem idade mínima de <b>13 anos</b>. Para turmas mais novas, publique os trabalhos numa conta institucional (da escola ou do projeto), uma pasta por estudante ou grupo. Oriente sobre privacidade: nomes de usuário sem nome completo e nenhum dado pessoal nas páginas.</p>" } },
      { t: "h", x: "Passo a passo" },
      { t: "passos", itens: [
        { h: "Crie uma conta", x: "<p>Entre em <b>github.com</b> e clique em <b>Sign up</b> (cadastrar). Use um e-mail, crie uma senha e escolha um nome de usuário. Esse nome vai fazer parte do endereço do seu site: <b>nome.github.io</b>.</p>",
          mock: `<div class="mbar"><span><b>GitHub</b></span><span><span class="mbt">Sign in</span> <span class="mbt g alvo">Sign up</span></span></div><div class="mlin">Username: <span class="campo">turma901-atlas</span></div>` },
        { h: "Crie um repositório", x: "<p>Depois de entrar, clique no <b>+</b> no alto da página e escolha <b>New repository</b>. Repositório é o nome que o GitHub dá para uma pasta de projeto.</p>",
          mock: `<div class="mbar"><span><b>Início</b></span><span class="mbt alvo">+ ▾</span></div><div class="mlin">New repository</div><div class="mlin">Import repository</div>` },
        { h: "Dê um nome e deixe público", x: "<p>Em <b>Repository name</b>, escreva um nome sem espaços nem acentos, como <code>minha-localidade</code>. Deixe marcado <b>Public</b> e clique em <b>Create repository</b>.</p>",
          mock: `<div class="mlin">Repository name: <span class="campo alvo">minha-localidade</span></div><div class="mlin">◉ Public &nbsp; ○ Private</div><div class="mlin" style="justify-content:flex-end"><span class="mbt g">Create repository</span></div>` },
        { h: "Crie o arquivo index.html", x: "<p>Na página do repositório, clique em <b>Add file</b> e depois em <b>Create new file</b>. No nome, escreva <code>index.html</code> (precisa ser exatamente esse nome: é a página que abre primeiro). Copie o seu HTML do quadro <b>Seus arquivos</b>, no fim desta lição, e cole na área grande. Clique em <b>Commit changes</b> e confirme.</p>",
          mock: `<div class="mbar"><span>minha-localidade</span><span class="mbt alvo">Add file ▾</span></div><div class="mlin">Create new file</div><div class="mlin">Upload files</div>` },
        { h: "Crie o arquivo estilo.css", x: "<p>Repita o passo anterior para o CSS: <b>Add file</b>, <b>Create new file</b>, nome <code>estilo.css</code>, cole o seu CSS e clique em <b>Commit changes</b>.</p>",
          mock: `<div class="mlin">minha-localidade / <span class="campo alvo">estilo.css</span></div><div style="padding:10px 12px;font-family:monospace;font-size:13px;color:#57606a">:root {<br>&nbsp;&nbsp;--principal: #de824c;<br>}</div><div class="mlin" style="justify-content:flex-end"><span class="mbt g">Commit changes...</span></div>` },
        { h: "Envie as imagens", x: "<p>Se a sua página usa imagens, elas também precisam ir para o GitHub, numa pasta <b>img</b>. Clique em <b>Add file</b>, depois <b>Upload files</b>, e arraste as fotos. Dica: crie a pasta escrevendo <code>img/</code> antes do nome do arquivo ao criar um arquivo novo, ou envie as imagens e ajuste o <code>src</code> para o nome certo.</p>" },
        { h: "Ligue o GitHub Pages", x: "<p>No repositório, clique em <b>Settings</b> (configurações). No menu da esquerda, clique em <b>Pages</b>. Em <b>Branch</b>, escolha <b>main</b> e a pasta <b>/ (root)</b>. Clique em <b>Save</b>.</p>",
          mock: `<div class="mbar"><span><b>Pages</b></span></div><div class="mlin">Source: <span class="campo">Deploy from a branch</span></div><div class="mlin">Branch: <span class="campo alvo">main ▾</span> <span class="campo">/ (root) ▾</span> <span class="mbt">Save</span></div>` },
        { h: "Abra o seu site", x: "<p>Espere um ou dois minutos e recarregue a página de configurações. Vai aparecer o endereço do seu site, no formato <b>seu-usuario.github.io/minha-localidade</b>. Pronto: qualquer pessoa, em qualquer lugar, pode abrir!</p>",
          mock: `<div class="mlin" style="background:#dafbe1">✓ Your site is live at <b class="alvo">turma901-atlas.github.io/minha-localidade</b></div>` },
        { h: "Para mudar depois", x: "<p>Abra o arquivo no GitHub, clique no <b>lápis</b> (Edit this file), faça a mudança e clique em <b>Commit changes</b>. Em um ou dois minutos o site atualiza. Se a mudança não aparecer, recarregue com <b>Ctrl + Shift + R</b>.</p>" }
      ] },
      { t: "h", x: "Seus arquivos" },
      { t: "txt", x: "<p>Este é o código do seu projeto da lição anterior, do jeito que está salvo neste navegador. Use os botões <b>Copiar</b> para levar cada arquivo para o GitHub.</p>" },
      { t: "meucod", pid: "u1-p9", arqs: { "index.html": "<!-- Faça o projeto da lição 9 primeiro -->", "estilo.css": "/* Faça o projeto da lição 9 primeiro */" } },
      { t: "nota", tipo: "dica", titulo: "Se algo der errado", x: "<ul><li><b>Aparece \"404\":</b> espere mais alguns minutos e confira se o arquivo se chama exatamente <code>index.html</code>, tudo em minúsculas.</li><li><b>A página aparece sem cores:</b> o nome no <code>&lt;link href=\"estilo.css\"&gt;</code> precisa ser igual ao nome do arquivo no GitHub.</li><li><b>A imagem não aparece:</b> confira se a pasta e o nome no <code>src</code> são iguais aos do GitHub, inclusive maiúsculas.</li></ul>" },
      { t: "conf", id: "u1-publicou", x: "Publiquei a minha página no GitHub Pages", xp: 40 },
      { t: "nota", tipo: "curio", titulo: "E agora?", x: { aluno: "<p>Você construiu e publicou um site, do mesmo jeito que o site do Atlas. Na próxima unidade começam os <b>jogos</b>: você vai aprender JavaScript construindo um jogo parecido com o Palavras do Atlas.</p>", prof: "<p>Com a unidade concluída, os estudantes dominam a base de HTML e CSS usada em todos os projetos do Atlas. As unidades seguintes introduzem JavaScript a partir da construção dos jogos, do mais simples (Palavras do Atlas) ao mais complexo.</p>" } }
    ] }
  ]
});
