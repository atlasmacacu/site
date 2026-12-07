/* Unidade 0 · Primeiros passos
   Cada bloco de texto pode ter duas versões: aluno (estudantes) e prof (professores). */
window.CURSO = window.CURSO || { unidades: [] };
CURSO.unidades.push({
  id: "u0", num: 0, cor: "laranja", tipo: "Introdução",
  titulo: "Primeiros passos",
  medalha: { nome: "Primeiro passo", sigla: "U0" },
  resumo: {
    aluno: "Para quem nunca programou: o que é programar, como um site aparece na tela e o seu primeiro código.",
    prof: "O básico para quem nunca programou: instruções, arquivos, as três linguagens da web e a leitura de erros."
  },
  apresentacao: {
    aluno: "<p>Nunca programou? Ótimo, esta unidade é para você. Em cinco lições curtas, você vai descobrir o que é programar, guiar a Lontrilha por um mapa, ver como um site chega até a sua tela e escrever o seu primeiro código. E vai aprender o mais importante: errar faz parte.</p>",
    prof: "<p>Esta unidade apresenta os conceitos de base para estudantes e professores sem experiência: o que é um programa, como funciona a entrega de um site pela internet, o papel de HTML, CSS e JavaScript, a primeira edição de código e a leitura de mensagens de erro. Não exige instalação. Duração sugerida: 3 a 4 aulas de 50 minutos.</p>"
  },
  licoes: [

  /* ------------------------------------------------------------------ */
  { id: "u0-l1", titulo: "O que é programar", minutos: 25,
    resumo: { aluno: "Escreva instruções para guiar a Lontrilha pelo mapa.", prof: "Algoritmo, sequência e precisão, com uma atividade de orientação." },
    objetivos: { aluno: ["Entender que programar é escrever instruções", "Guiar a Lontrilha usando os pontos cardeais", "Descobrir por que o computador é tão exigente"],
                 prof: ["Compreender programa como sequência de instruções (algoritmo)", "Relacionar precisão das instruções com o comportamento do computador", "Articular o conceito com orientação espacial (pontos cardeais)"] },
    blocos: [
      { t: "h", x: "Instruções, uma depois da outra" },
      { t: "txt",
        aluno: "<p>Pense numa receita de bolo. Ela tem uma lista de passos: separe a farinha, misture com os ovos, leve ao forno. Quem segue a receita faz um passo de cada vez, na ordem.</p><p><b>Programar é escrever uma receita para o computador.</b> A diferença é que o computador não adivinha nada. Se a receita disser \"leve ao forno\" e esquecer de dizer por quanto tempo, ele não vai pensar \"ah, deve ser meia hora\". Ele vai fazer exatamente o que está escrito, nem mais, nem menos.</p>",
        prof: "<p>Um <b>programa</b> é uma sequência de instruções escritas numa linguagem que o computador consegue executar. Ao conjunto ordenado de passos que resolve um problema damos o nome de <b>algoritmo</b>. Receitas, roteiros e itinerários são algoritmos do cotidiano e servem como ponte para a ideia.</p><p>O ponto central para iniciantes é a <b>precisão</b>: o computador executa literalmente cada instrução, sem interpretar intenções. Muitos estudantes chegam com a ideia de que o computador \"sabe\" o que fazer. Desfazer essa ideia cedo ajuda a enfrentar os erros com mais tranquilidade.</p>" },
      { t: "nota", tipo: "curio", x: { aluno: "<p>Todos os jogos do Atlas, do Onde fica? à Travessia, são feitos de instruções assim, só que muitas: a Travessia tem mais de duas mil linhas!</p>", prof: "<p>Para dimensionar: o site do Atlas tem cerca de 940 linhas de código, a Palavra do Atlas cerca de 410 e a Travessia de Macacu mais de 2.000, sem contar os arquivos de conteúdo.</p>" } },
      { t: "h", x: "Guie a Lontrilha" },
      { t: "txt",
        aluno: "<p>A Lontrilha precisa chegar ao lugar laranja. Ela só entende quatro instruções: andar uma casa para o <b>Norte</b>, <b>Sul</b>, <b>Leste</b> ou <b>Oeste</b>. Monte o programa clicando nas direções e depois clique em <b>Executar</b>. Cuidado com o rio e com a mata!</p>",
        prof: "<p>Na atividade abaixo, o estudante monta um programa com quatro instruções (as direções cardeais) e o executa. O robô não corrige rotas: se a sequência estiver errada, ele entra no rio ou na mata e o erro é indicado pelo número da instrução. As fases aumentam o tamanho do percurso, preparando a discussão sobre repetição.</p>" },
      { t: "robo", id: "u0-robo", titulo: "Lontrilha no mapa",
        fases: [
          { mapa: ["S..", "AA.", "..F"], meta: "Ponte", ideal: 4,
            x: { aluno: "<p><b>Fase 1.</b> Leve a Lontrilha até a ponte, sem cair no rio. O Norte fica para cima no mapa, como num mapa de verdade.</p>", prof: "<p><b>Fase 1.</b> Percurso curto, com um obstáculo. Bom para apresentar a interface.</p>" } },
          { mapa: ["S.A...", ".MA.M.", "..A.M.", "M...MF"], meta: "Escola", ideal: 14,
            x: { aluno: "<p><b>Fase 2.</b> Agora até a escola. Só dá para passar pelo rio por baixo, onde não tem água.</p>", prof: "<p><b>Fase 2.</b> Exige planejar o caminho antes de escrever. Peça que façam no papel primeiro.</p>" } },
          { mapa: ["S.......", "MMMMMMM.", "........", ".MMMMMMM", "........", "MMMMMMM.", "F......."], meta: "Serra", ideal: 34,
            x: { aluno: "<p><b>Fase 3.</b> Um caminho longo em zigue-zague até a serra. Conte as casas com cuidado! Repare como o programa fica grande. Será que existe um jeito de escrever menos? (Spoiler: existe, e se chama <b>repetição</b>.)</p>", prof: "<p><b>Fase 3.</b> O programa fica longo e repetitivo de propósito. Use para introduzir a ideia de repetição (laços), que aparece nas unidades de jogos.</p>" } }
        ] },
      { t: "nota", tipo: "prof", perfil: "prof", x: "<p>Antes da tela, faça a versão desplugada: um estudante é a Lontrilha, a turma escreve as instruções no quadro, e ele as executa ao pé da letra na sala. Quando ele esbarrar numa carteira, pergunte: o robô errou ou o programa estava errado?</p>" },
      { t: "h", x: "Por que o computador é tão exigente?" },
      { t: "txt",
        aluno: "<p>Você reparou? A Lontrilha não desvia do rio sozinha. Se o programa manda ir para o Leste e ali tem rio, ela vai para o rio. O computador é assim: ele não sabe o que você <i>quis</i> dizer, só o que você <i>escreveu</i>.</p><p>Isso parece chato, mas é uma vantagem: quando algo dá errado, a culpa nunca é do acaso. Sempre existe uma instrução para encontrar e consertar.</p>",
        prof: "<p>A execução literal tem uma consequência pedagógica importante: todo erro é <b>rastreável</b>. Na atividade, o robô indica qual instrução causou o problema, o que antecipa o comportamento das mensagens de erro reais (que indicam arquivo e linha). Vale nomear esse processo de encontrar e corrigir erros: <b>depuração</b>.</p>" },
      { t: "quiz", q: { aluno: "A Lontrilha entrou no rio. O que aconteceu?", prof: "Na atividade, o robô entrou no rio. Qual é a explicação correta para os estudantes?" },
        ops: ["O computador errou sozinho", "Uma das instruções do programa levava para o rio", "O rio estava no lugar errado"], certa: 1,
        exp: "O computador seguiu exatamente o programa. Para consertar, é só achar a instrução que leva ao rio e trocar." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u0-l2", titulo: "Como um site chega até você", minutos: 20,
    resumo: { aluno: "Um site é uma pasta de arquivos. Veja o caminho até a sua tela.", prof: "Arquivos, servidor, endereço e navegador, com o site do Atlas como exemplo." },
    objetivos: { aluno: ["Descobrir que um site é uma pasta de arquivos", "Entender o caminho até a sua tela", "Ver o código de verdade do site do Atlas"],
                 prof: ["Compreender a relação entre arquivos, hospedagem, endereço (URL) e navegador", "Identificar onde ficam os projetos do Atlas", "Usar a visualização do código-fonte como recurso de aula"] },
    blocos: [
      { t: "h", x: "Um site é uma pasta" },
      { t: "txt",
        aluno: "<p>Quando você abre o site do Atlas, parece mágica: aparecem fotos, textos, botões. Mas por trás disso existe algo bem simples: <b>uma pasta com arquivos</b>, parecida com as pastas do seu computador ou do seu celular.</p><p>Essa pasta fica guardada num computador ligado à internet o tempo todo. Quando você digita o endereço do site, o seu navegador pede esses arquivos, recebe uma cópia e monta a página na sua tela.</p>",
        prof: "<p>Um site estático, como o do Atlas, é um conjunto de arquivos (HTML, CSS, JavaScript, imagens) armazenado num <b>servidor</b>, um computador permanentemente conectado. O endereço (<b>URL</b>) indica onde está esse conjunto. Ao acessá-lo, o <b>navegador</b> solicita os arquivos, recebe cópias e os interpreta para montar a página.</p><p>Os projetos do Atlas estão hospedados no <b>GitHub</b>, que guarda as pastas (chamadas de repositórios) e as publica gratuitamente pelo serviço <b>GitHub Pages</b>.</p>" },
      { t: "html", x: `<div class="diag"><div class="linha-d">
        <div class="peca" style="--pc:var(--verde)"><b>1. A pasta</b>No GitHub: atlasmacacu/site, com os arquivos index.html, site.css, site.js e as imagens.</div><div class="seta">→</div>
        <div class="peca" style="--pc:var(--azul)"><b>2. O endereço</b>atlasmacacu.github.io/site<br><span class="mut">Quem abre o link pede os arquivos.</span></div><div class="seta">→</div>
        <div class="peca" style="--pc:var(--laranja)"><b>3. O navegador</b>Chrome, Edge, o navegador do celular. Ele lê os arquivos e monta a página.</div></div></div>` },
      { t: "h", x: "Os endereços do Atlas" },
      { t: "tab", cab: ["Projeto", "Para abrir", "A pasta no GitHub"], linhas: [
        ["Site do Atlas", "atlasmacacu.github.io/site", "github.com/atlasmacacu/site"],
        ["Palavra do Atlas", "atlasmacacu.github.io/palavras", "github.com/atlasmacacu/palavras"],
        ["Onde fica?", "atlasmacacu.github.io/ondefica", "github.com/atlasmacacu/ondefica"],
        ["Travessia de Macacu", "atlasmacacu.github.io/travessia", "github.com/atlasmacacu/travessia"]] },
      { t: "txt", aluno: "<p>Essas pastas são <b>públicas</b>: qualquer pessoa pode abrir e ler os arquivos. Muita gente aprende a programar assim, lendo o código de projetos de verdade.</p>",
        prof: "<p>Os repositórios são públicos, o que permite usar o código real como material de estudo. Na Unidade 1, os estudantes publicarão o próprio site exatamente da mesma forma.</p>" },
      { t: "h", x: "Espiando o código" },
      { t: "txt", aluno: "<p>Todo site deixa você ver o código dele. No computador, abra o site do Atlas no Chrome e aperte <b>Ctrl + U</b>. Vai abrir uma aba cheia de texto colorido. Esse é o código de verdade da página!</p>",
        prof: "<p>No Chrome ou no Edge, o atalho <b>Ctrl + U</b> exibe o código-fonte da página. É uma forma rápida de mostrar à turma que a página é texto. No celular, esse recurso não está disponível.</p>" },
      { t: "img", src: "img/site-codigo.jpg", leg: "O código da página inicial do site do Atlas (Ctrl + U). A linha 69 cria o atalho \"Ler o Atlas\"." },
      { t: "nota", tipo: "dica", titulo: "Experimente", x: "<p>Abra o site do Atlas, aperte Ctrl + U e depois Ctrl + F. Procure a palavra <b>Jogos</b>. Você vai achar o menu e o atalho dos jogos no meio do código.</p>" },
      { t: "quiz", q: "O que o navegador faz quando você abre o endereço de um site?", ops: ["Cria o site na hora, do nada", "Pede os arquivos do site e monta a página com eles", "Baixa um aplicativo para o celular"], certa: 1,
        exp: "O navegador recebe uma cópia dos arquivos (HTML, CSS, JavaScript e imagens) e monta a página na tela." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u0-l3", titulo: "As três linguagens", minutos: 20,
    resumo: { aluno: "HTML, CSS e JavaScript: ligue e desligue cada uma e veja o que muda.", prof: "Estrutura, apresentação e comportamento, demonstrados por camadas." },
    objetivos: { aluno: ["Conhecer HTML, CSS e JavaScript", "Ver o que cada uma faz, ligando e desligando", "Achar cada uma nos arquivos do Atlas"],
                 prof: ["Distinguir as funções de HTML (estrutura), CSS (apresentação) e JavaScript (comportamento)", "Relacionar cada linguagem a uma extensão de arquivo", "Usar a analogia da casa como apoio"] },
    blocos: [
      { t: "h", x: "Uma casa com três partes" },
      { t: "txt",
        aluno: "<p>Todo site e todo jogo do Atlas usam três linguagens. Cada uma tem um trabalho. Imagine uma casa:</p><ul><li><b>HTML</b> são as paredes e os cômodos. Diz <b>o que existe</b>: um título, um texto, um botão.</li><li><b>CSS</b> é a pintura e a decoração. Diz <b>como cada coisa parece</b>: a cor, o tamanho, o lugar.</li><li><b>JavaScript</b> é a parte elétrica: os interruptores. Diz <b>o que acontece</b> quando você clica, digita ou acerta.</li></ul>",
        prof: "<p>A web separa três responsabilidades, cada uma com sua linguagem:</p><ul><li><b>HTML</b> (HyperText Markup Language) descreve a <b>estrutura e o conteúdo</b>. É uma linguagem de marcação, não de programação no sentido estrito.</li><li><b>CSS</b> (Cascading Style Sheets) descreve a <b>apresentação</b>: cores, tipografia, espaçamento e disposição.</li><li><b>JavaScript</b> é a linguagem de programação que define o <b>comportamento</b>: reações a eventos, cálculos e alterações na página.</li></ul><p>A analogia da casa (paredes, pintura, instalação elétrica) funciona bem com estudantes de todas as idades.</p>" },
      { t: "h", x: "Ligue e desligue" },
      { t: "txt", aluno: "<p>Abaixo está um cartão com as três linguagens. Desmarque o <b>CSS</b> e veja o que sobra. Depois desmarque o <b>JavaScript</b> e tente clicar no botão.</p>",
        prof: "<p>Na demonstração abaixo, desativar o CSS revela a estrutura crua do HTML; desativar o JavaScript mantém a página visível, mas o botão deixa de reagir. Peça que os estudantes descrevam o que mudou em cada caso.</p>" },
      { t: "camadas",
        html: `<div class="cartao">
  <span class="tema">Nome e história</span>
  <h1>Macacu</h1>
  <p>É o nome do nosso rio principal desde o século XVI.</p>
  <button id="bt">Mostrar uma curiosidade</button>
  <p id="extra"></p>
</div>`,
        css: `body{background:#f4f1ea;font-family:Montserrat,Arial,sans-serif;padding:20px}
.cartao{background:#fff;border:3px solid #1d1d1b;border-left:16px solid #de824c;padding:18px 22px;max-width:440px}
.tema{background:#de824c;color:#fff;font-size:12px;font-weight:800;text-transform:uppercase;padding:3px 10px}
h1{font-size:44px;font-weight:900;color:#de824c;text-transform:uppercase;margin:10px 0 4px}
button{background:#1d1d1b;color:#fff;border:0;padding:10px 16px;font-weight:800;cursor:pointer}
#extra{font-style:italic}`,
        js: `document.getElementById("bt").onclick = function () {
  document.getElementById("extra").textContent = "Uma das versões diz que o nome vem da ave macuco.";
};` },
      { t: "tab", cab: ["Linguagem", "O arquivo termina com", "Faz o quê", "No Atlas"], linhas: [
        ["HTML", "<code>.html</code>", "Diz o que existe", "<code>index.html</code> de cada jogo"],
        ["CSS", "<code>.css</code>", "Diz como parece", "<code>site.css</code>, <code>style.css</code>"],
        ["JavaScript", "<code>.js</code>", "Diz o que acontece", "<code>jogo.js</code>, <code>palavras.js</code>"]] },
      { t: "quiz", q: "Você quer que o título do jogo fique azul. Qual linguagem você vai mudar?", ops: ["HTML", "CSS", "JavaScript"], certa: 1, exp: "Cor é aparência, e aparência é trabalho do CSS." },
      { t: "quiz", q: "Você quer que apareça uma mensagem quando o jogador clicar num botão. Qual linguagem?", ops: ["HTML", "CSS", "JavaScript"], certa: 2, exp: "Reagir a um clique é comportamento: trabalho do JavaScript." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u0-l4", titulo: "Seu primeiro código", minutos: 25,
    resumo: { aluno: "Mude um cartão do Atlas e veja o resultado na hora.", prof: "Primeira edição de HTML: conteúdo de etiquetas, salvamento automático e verificação." },
    objetivos: { aluno: ["Usar a área de prática", "Mudar textos dentro de etiquetas", "Vencer o seu primeiro desafio"],
                 prof: ["Familiarizar-se com o editor e a visualização ao vivo", "Editar o conteúdo de elementos HTML sem alterar as etiquetas", "Conhecer o funcionamento dos desafios verificados"] },
    blocos: [
      { t: "h", x: "A área de prática" },
      { t: "txt",
        aluno: "<p>Em todas as lições, você vai encontrar uma área como a de baixo. À esquerda fica o <b>código</b>; à direita, o <b>resultado</b>. Tudo o que você escreve aparece no resultado na hora.</p><p>Não tenha medo de estragar: o botão <b>Voltar ao original</b> desfaz tudo. E o seu código fica guardado neste navegador, mesmo se você fechar a página.</p>",
        prof: "<p>A área de prática tem um editor à esquerda e a visualização ao vivo à direita, atualizada a cada alteração. As abas mostram os arquivos do exercício; os marcados como <b>só ler</b> servem de apoio. O código do estudante é salvo no navegador. No modo Professor, o botão <b>Ver uma solução</b> fica sempre visível; para estudantes, aparece depois de três tentativas.</p>" },
      { t: "h", x: "As etiquetas" },
      { t: "txt",
        aluno: "<p>No HTML, cada pedaço da página fica dentro de uma <b>etiqueta</b>. A etiqueta abre com <code>&lt;nome&gt;</code> e fecha com <code>&lt;/nome&gt;</code>. O que está entre as duas é o que aparece na tela.</p>",
        prof: "<p>Os elementos HTML são delimitados por <b>etiquetas</b> (tags) de abertura e fechamento. Nesta primeira prática, o estudante altera apenas o conteúdo entre as etiquetas. A estrutura das etiquetas será estudada em detalhe na Unidade 1.</p>" },
      { t: "cod", lang: "html", x: `<h1>Cachoeiras de Macacu</h1>\n<p>Um município com serras, rios e muita história.</p>` },
      { t: "txt", x: "<p><code>&lt;h1&gt;</code> é um título bem grande. <code>&lt;p&gt;</code> é um parágrafo.</p>" },
      { t: "pratica", id: "u0-p1", titulo: "Seu cartão do Atlas", xp: 25,
        inst: { aluno: "<p>Este é um cartão parecido com os do jogo de palavras. Mude o texto dentro das etiquetas: escreva sobre o lugar onde você mora ou estuda.</p>", prof: "<p>O estudante altera o título e o texto de um cartão no estilo da Palavra do Atlas. O CSS é fornecido e pode ser apenas lido.</p>" },
        arqs: {
          "index.html": `<div class="cartao">
  <span class="tema">Localidades</span>
  <h1>Papucaia</h1>
  <p>Escreva aqui alguma coisa sobre este lugar.</p>
</div>`,
          "estilo.css": `body { background: #f4f1ea; padding: 20px; }
.cartao { background: #fff; border: 3px solid #1d1d1b; border-left: 16px solid #de824c; padding: 18px 22px; max-width: 440px; }
.tema { background: #de824c; color: #fff; font-size: 12px; font-weight: 800; text-transform: uppercase; padding: 3px 10px; }
h1 { font-size: 40px; font-weight: 900; color: #de824c; text-transform: uppercase; margin: 10px 0 4px; }`
        },
        edit: ["index.html"],
        desafio: {
          x: { aluno: "<p>Troque <b>Papucaia</b> por outro lugar de Cachoeiras de Macacu e troque a frase do parágrafo por uma frase sua, com pelo menos 6 palavras.</p>", prof: "<p>Alterar o título (diferente de Papucaia) e substituir o parágrafo por uma frase própria com ao menos 6 palavras.</p>" },
          testes: [
            ["O título não é mais Papucaia", (d) => { const h = d.querySelector("h1"); return h && h.textContent.trim().length > 1 && !/papucaia/i.test(h.textContent); }],
            ["O parágrafo tem uma frase nova", (d) => { const p = d.querySelector("p"); return p && !/escreva aqui/i.test(p.textContent); }],
            ["A frase tem pelo menos 6 palavras", (d) => { const p = d.querySelector("p"); return p && p.textContent.trim().split(/\s+/).length >= 6; }]
          ],
          dica: "Mude só o que está entre <code>&gt;</code> e <code>&lt;/</code>. As etiquetas continuam iguais."
        },
        solucao: { "index.html": `<div class="cartao">
  <span class="tema">Localidades</span>
  <h1>Japuíba</h1>
  <p>Aqui fica a Igreja de Sant'Anna, construída em 1732.</p>
</div>` } },
      { t: "nota", tipo: "dica", x: "<p>Quer mais? Mude também o tema (o texto da etiqueta laranja). Ou copie a linha do parágrafo e cole embaixo, para ter dois parágrafos.</p>" }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u0-l5", titulo: "Errar faz parte", minutos: 25,
    resumo: { aluno: "Aprenda a ler mensagens de erro e conserte um código quebrado.", prof: "Depuração: leitura de mensagens, Console do navegador e estratégia de correção." },
    objetivos: { aluno: ["Ler uma mensagem de erro sem susto", "Usar o roteiro do detetive", "Consertar um código com dois erros"],
                 prof: ["Interpretar mensagens de erro (arquivo, linha, tipo)", "Conhecer o Console das ferramentas do navegador", "Adotar uma estratégia de correção: um ajuste por vez"] },
    blocos: [
      { t: "h", x: "Todo mundo erra" },
      { t: "txt",
        aluno: "<p>Quem programa erra o tempo todo. Faltou uma vírgula, uma aspa, escreveu um nome errado. Isso não quer dizer que você é ruim nisso. Quer dizer que você está programando!</p><p>A boa notícia: o computador avisa. Ele mostra uma <b>mensagem de erro</b> dizendo em que arquivo e em que linha o problema está. É como uma pista num jogo de detetive.</p>",
        prof: "<p>Erros fazem parte do trabalho de qualquer programador, do iniciante ao experiente. O que muda com a experiência é a estratégia para encontrá-los. Mensagens de erro informam o <b>tipo</b> do problema, o <b>arquivo</b> e a <b>linha</b>. Nesta plataforma, as mensagens aparecem traduzidas, com uma dica; no navegador, aparecem em inglês no <b>Console</b> (tecla F12).</p><p>Vale tratar o erro em sala como algo positivo e esperado. Uma boa prática é o professor errar de propósito na frente da turma e consertar em voz alta.</p>" },
      { t: "html", x: `<div class="diag"><div class="linha-d">
        <div class="peca" style="--pc:var(--laranja)"><b>1. Leia</b>Em que arquivo? Em que linha?</div>
        <div class="peca" style="--pc:var(--ouro)"><b>2. Olhe</b>A linha indicada e também a de cima. Muitas vezes o problema está um pouco antes.</div>
        <div class="peca" style="--pc:var(--azul)"><b>3. Compare</b>Aspas abrem e fecham? Parênteses e chaves também? O nome está igual ao que foi criado?</div>
        <div class="peca" style="--pc:var(--verde)"><b>4. Teste</b>Mude uma coisa por vez e veja o resultado.</div></div></div>` },
      { t: "h", x: "Os erros mais comuns" },
      { t: "tab", cab: ["A mensagem diz", "Quer dizer", "O que fazer"], linhas: [
        ["<code>is not defined</code>", "Um nome foi usado, mas não existe.", "Confira se o nome está escrito igual, com as mesmas maiúsculas."],
        ["<code>Invalid or unexpected token</code>", "Alguma aspa ficou aberta.", "Todo texto começa e termina com aspas."],
        ["<code>missing ) after argument list</code>", "Faltou fechar um parêntese.", "Conte: cada ( precisa de um )."],
        ["<code>Unexpected token</code>", "Sobra ou falta um sinal.", "Procure vírgulas, chaves e parênteses."]] },
      { t: "pratica", id: "u0-p2", titulo: "Detetive de código", xp: 30,
        inst: { aluno: "<p>Este código deveria mostrar uma mensagem de boas-vindas, mas está quebrado. Ele tem <b>dois erros</b>. Leia a mensagem vermelha, encontre a linha e conserte. Depois de consertar o primeiro, aparece o segundo!</p>", prof: "<p>O arquivo <code>jogo.js</code> contém dois erros encadeados: uma aspa não fechada (erro de sintaxe) e um nome de variável escrito errado (erro de referência). Só o primeiro aparece de início; o segundo surge quando o primeiro é corrigido.</p>" },
        arqs: {
          "jogo.js": `const nome = "Ana;
const lugar = "Cachoeiras de Macacu";

const mensagem = document.getElementById("mensagem");
mensagem.textContent = "Bem-vinda ao Atlas, " + nomee + "! Vamos explorar " + lugar + ".";`,
          "index.html": `<h2>Boas-vindas</h2>
<p id="mensagem">(a mensagem vai aparecer aqui)</p>`
        },
        edit: ["jogo.js"],
        cssExtra: "#mensagem{font-size:20px;font-weight:700;color:#de824c}",
        desafio: {
          x: "<p>Conserte os dois erros até aparecer a mensagem: <b>Bem-vinda ao Atlas, Ana! Vamos explorar Cachoeiras de Macacu.</b></p>",
          testes: [
            ["A mensagem apareceu", (d) => /Bem-vinda ao Atlas/.test(d.getElementById("mensagem").textContent)],
            ["O nome aparece certinho", (d) => /Bem-vinda ao Atlas, Ana!/.test(d.getElementById("mensagem").textContent)],
            ["O lugar aparece no fim", (d) => /Vamos explorar Cachoeiras de Macacu\./.test(d.getElementById("mensagem").textContent)]
          ],
          dica: "Na linha 1, conte as aspas. Na linha 5, compare o nome usado com o nome criado na linha 1."
        },
        solucao: { "jogo.js": `const nome = "Ana";
const lugar = "Cachoeiras de Macacu";

const mensagem = document.getElementById("mensagem");
mensagem.textContent = "Bem-vinda ao Atlas, " + nome + "! Vamos explorar " + lugar + ".";` } },
      { t: "h", x: "O Console do navegador" },
      { t: "txt",
        aluno: "<p>Fora deste curso, os erros aparecem num lugar escondido do navegador, o <b>Console</b>. Para abrir, aperte <b>F12</b> no computador e clique na aba <b>Console</b>. As mensagens vêm em inglês, mas você já sabe ler as principais!</p>",
        prof: "<p>Nas ferramentas de desenvolvedor do navegador (F12), a aba <b>Console</b> exibe erros e mensagens. É também possível digitar comandos. Um exercício interessante: abrir a Palavra do Atlas, digitar <code>PALAVRAS.length</code> no Console e apertar Enter. O resultado (124) é o número de palavras do jogo. Consultas assim não alteram o jogo publicado.</p>" },
      { t: "quiz", q: "A mensagem diz: \"nomee is not defined\". O que provavelmente aconteceu?", ops: ["O nome foi escrito diferente de como foi criado", "O computador está com vírus", "Falta uma imagem na página"], certa: 0, exp: "\"is not defined\" quer dizer que o nome não existe. Quase sempre é um erro de digitação." },
      { t: "nota", tipo: "dica", titulo: "Pronto para a próxima unidade", x: { aluno: "<p>Você já sabe o que é programar, como um site chega até a tela, quais são as três linguagens e como consertar um erro. Na Unidade 1, você vai construir um site inteiro e colocá-lo na internet.</p>", prof: "<p>Concluída a unidade, os estudantes têm o vocabulário mínimo (instrução, arquivo, HTML, CSS, JavaScript, erro, linha) para a Unidade 1, que trabalha HTML e CSS em profundidade e termina com a publicação de um site.</p>" } }
    ] }
  ]
});
