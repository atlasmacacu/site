/* Unidade 2 · lições de fundamentos: tipos de dados, a página por dentro (DOM), Console e funções.
   Elas entram no meio da Unidade 2, nos lugares certos da sequência. */
{
const U = CURSO.unidades.find(u => u.id === "u2");
const AJUDA = `// Peça pronta: escreva(texto) coloca um parágrafo novo na página.
function escreva(texto) {
  const p = document.createElement("p");
  p.textContent = texto;
  document.body.appendChild(p);
}`;
const CSS_SIMPLES = "h1{color:#89ad52;text-transform:uppercase}p{font-size:18px}";

const TIPOS = { id: "u2-tipos", titulo: "Tipos de dados: texto, número e outros", minutos: 40,
  resumo: { aluno: "Conheça os tipos de valores que o JavaScript guarda e evite a confusão entre texto e número.", prof: "Tipos primitivos (string, number, boolean), listas e objetos, typeof, conversão com Number e o erro clássico da concatenação." },
  objetivos: { aluno: ["Reconhecer texto, número, verdadeiro ou falso, lista e objeto", "Descobrir o tipo de um valor com typeof", "Consertar a confusão entre \"6\" e 6"],
               prof: ["Distinguir os tipos primitivos e compostos", "Usar typeof para inspecionar valores", "Converter texto em número com Number e explicar a coerção na concatenação"] },
  blocos: [
    { t: "h", x: "Cada caixa guarda um tipo de coisa" },
    { t: "txt", x: "<p>Na lição anterior, você guardou uma palavra e um número em variáveis. Para o computador, eles são de <b>tipos</b> diferentes, e cada tipo se comporta de um jeito. Conhecer os tipos evita muitos erros.</p>" },
    { t: "tab", cab: ["Tipo", "Exemplo", "Para que serve"], linhas: [
      ["<b>texto</b>", "<code>\"Papucaia\"</code>", "nomes, palavras, frases: sempre entre aspas"],
      ["<b>número</b>", "<code>30</code> ou <code>2.5</code>", "contas, pontos, medidas (o decimal usa ponto, não vírgula)"],
      ["<b>verdadeiro ou falso</b>", "<code>true</code> ou <code>false</code>", "respostas de sim ou não: o jogo acabou? acertou?"],
      ["<b>lista</b>", "<code>[\"Japuíba\", \"Areal\"]</code>", "vários valores em ordem"],
      ["<b>objeto</b>", "<code>{ nome: \"Areal\", altitude: 400 }</code>", "uma ficha com campos"]] },
    { t: "h", x: "Qual é o tipo?" },
    { t: "txt", x: "<p>A palavra <code>typeof</code> pergunta ao JavaScript qual é o tipo de um valor. Ela responde em inglês: <b>string</b> (texto), <b>number</b> (número), <b>boolean</b> (verdadeiro ou falso) e <b>object</b> (listas e objetos).</p>" },
    { t: "cod", lang: "js", x: `typeof "Papucaia"   // "string"
typeof 30           // "number"
typeof true         // "boolean"` },
    { t: "h", x: "A armadilha das aspas" },
    { t: "txt", x: "<p>Com números, o <code>+</code> soma. Com textos, ele junta. E se misturar? O texto ganha: <code>\"6\" + 1</code> dá <b>\"61\"</b>, e não 7! Isso acontece muito com o que o jogador digita, que sempre chega como texto. Para transformar texto em número, use <code>Number</code>.</p>" },
    { t: "cod", lang: "js", x: `"6" + 1           // "61"  (juntou os textos)
6 + 1             // 7
Number("6") + 1   // 7     (transformou em número antes)` },
    { t: "pratica", id: "u2-ptipos", titulo: "A ficha de Papucaia", xp: 30,
      inst: "<p>Troque cada <code>null</code> (que quer dizer \"nada\") pelo valor do tipo certo. Depois, conserte a conta do fim.</p>",
      arqs: { "jogo.js": `// 1. Troque cada null pelo valor certo
const localidade = null;   // o texto Papucaia
const altitude = null;     // o número 30
const temRio = null;       // verdadeiro (Papucaia tem o rio Macacu)
const vizinhas = null;     // uma lista com "Japuíba" e "Areal"

escreva(localidade + " é do tipo " + typeof localidade);
escreva("altitude é do tipo " + typeof altitude);

// 2. Conserte: o total deveria ser 7, mas aparece 61
const extras = "6";
escreva("Total de tentativas: " + (extras + 1));
`, "ajuda.js": AJUDA, "index.html": "<h1>Tipos de dados</h1>" },
      edit: ["jogo.js"], ordemJS: ["ajuda.js", "jogo.js"], cssExtra: CSS_SIMPLES,
      desafio: { x: "<p>1. <code>localidade</code> é o texto <b>Papucaia</b>.<br>2. <code>altitude</code> é o número <b>30</b> (sem aspas!).<br>3. <code>temRio</code> é verdadeiro.<br>4. <code>vizinhas</code> é uma lista com <b>Japuíba</b> e <b>Areal</b>.<br>5. A página mostra <b>Total de tentativas: 7</b>, sem mudar a linha <code>const extras = \"6\";</code>.</p>",
        testes: [
          ["localidade é o texto Papucaia", () => localidade === "Papucaia"],
          ["altitude é o número 30", () => altitude === 30 && typeof altitude === "number"],
          ["temRio é verdadeiro", () => temRio === true],
          ["vizinhas é uma lista com as duas localidades", () => Array.isArray(vizinhas) && vizinhas.length === 2 && vizinhas.includes("Japuíba") && vizinhas.includes("Areal")],
          ["A página mostra os tipos certos", d => /Papucaia é do tipo string/.test(d.body.innerText) && /altitude é do tipo number/.test(d.body.innerText)],
          ["O total ficou 7, e extras continua \"6\"", d => /Total de tentativas: 7(?!\d)/.test(d.body.innerText) && extras === "6"]
        ], dica: "Para a conta: escreva(\"Total de tentativas: \" + (Number(extras) + 1));" },
      solucao: { "jogo.js": `const localidade = "Papucaia";
const altitude = 30;
const temRio = true;
const vizinhas = ["Japuíba", "Areal"];

escreva(localidade + " é do tipo " + typeof localidade);
escreva("altitude é do tipo " + typeof altitude);

const extras = "6";
escreva("Total de tentativas: " + (Number(extras) + 1));
` } },
    { t: "quiz", leitura: true, q: "O que aparece na página?", cod: `const pontos = "10";
escreva(pontos + 5);`, ops: ["15", "105", "Um erro"], certa: 1, exp: "pontos é um texto (está entre aspas). Texto mais número junta: \"10\" e 5 viram \"105\"." },
    { t: "quiz", q: "Qual destes valores é do tipo número?", ops: ["\"2219\"", "2219", "[2219]"], certa: 1, exp: "Sem aspas e sem colchetes, 2219 é um número. Com aspas é texto; com colchetes, uma lista." }
  ] };

const DOM = { id: "u2-dom", titulo: "A página por dentro", minutos: 40,
  resumo: { aluno: "Descubra como o JavaScript encontra e muda as partes da página.", prof: "O DOM como árvore de elementos; querySelector, textContent, classList e criação de elementos." },
  objetivos: { aluno: ["Entender que a página é uma árvore de caixas", "Encontrar um elemento pelo id ou pela classe", "Mudar textos, classes e criar elementos novos"],
               prof: ["Compreender o DOM como representação em árvore do documento", "Selecionar elementos com querySelector", "Alterar conteúdo e estilo e inserir nós com createElement e appendChild"] },
  blocos: [
    { t: "h", x: "Uma árvore de caixas" },
    { t: "txt", x: "<p>Quando o navegador lê o HTML, ele monta na memória uma <b>árvore</b>: o <code>body</code> é o tronco, as seções são galhos e os títulos e parágrafos são as folhas. Essa árvore se chama <b>DOM</b>. O JavaScript não mexe no arquivo HTML: ele mexe nessa árvore, e a tela muda na hora.</p>" },
    { t: "html", x: `<div class="arvore" aria-label="Árvore de elementos"><div><code>body</code><div><code>h1</code> Areal</div><div><code>section#cartao</code><div><code>p#altitude</code> 400 m</div><div><code>ul#vizinhas</code><div><code>li</code> Japuíba</div></div></div></div></div>` },
    { t: "h", x: "Três passos: achar, mudar, criar" },
    { t: "cod", lang: "js", x: `// 1. Achar: querySelector procura como um seletor de CSS (# para id, . para classe)
const titulo = document.querySelector("h1");
const cartao = document.querySelector("#cartao");

// 2. Mudar
titulo.textContent = "Areal";        // troca o texto
cartao.classList.add("destaque");    // acrescenta uma classe (o CSS pinta)

// 3. Criar e colocar na página
const item = document.createElement("li");
item.textContent = "Japuíba";
document.querySelector("#vizinhas").appendChild(item);` },
    { t: "tab", cab: ["Comando", "Em português"], linhas: [
      ["<code>document.querySelector(\"#cartao\")</code>", "Encontre na página o elemento com id cartao."],
      ["<code>.textContent = \"...\"</code>", "Troque o texto que aparece."],
      ["<code>.classList.add(\"destaque\")</code>", "Acrescente uma classe. <code>remove</code> tira."],
      ["<code>document.createElement(\"li\")</code>", "Crie um elemento novo (ele ainda não aparece)."],
      ["<code>pai.appendChild(filho)</code>", "Coloque o elemento novo dentro de outro: agora ele aparece."]] },
    { t: "nota", tipo: "dica", titulo: "É o mesmo seletor do CSS", x: "<p>O <code>querySelector</code> usa os mesmos seletores que você aprendeu no CSS, na Unidade 1. Se não achar nada, ele devolve <code>null</code>, e a linha seguinte dá erro. Confira sempre o # do id e o ponto da classe.</p>" },
    { t: "pratica", id: "u2-pdom", titulo: "O cartão de Areal", xp: 35,
      inst: "<p>O HTML do cartão já existe e não pode ser mudado. Faça tudo pelo JavaScript.</p>",
      arqs: { "jogo.js": `// 1. Troque o texto do título (#nome) por Areal

// 2. Acrescente a classe destaque no #cartao

// 3. Para cada nome desta lista, crie um <li> dentro de #vizinhas
const vizinhas = ["Japuíba", "Funchal", "Cachoeiras de Macacu (Sede)"];
`, "index.html": `<section id="cartao">
  <h1 id="nome">Nome da localidade</h1>
  <p id="altitude">Altitude: cerca de 400 m</p>
  <h2>Vizinhas</h2>
  <ul id="vizinhas"></ul>
</section>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; background: #f4f1ea; }
#cartao { background: #fff; border: 3px solid #1d1d1b; padding: 12px 18px; max-width: 360px; }
#cartao h1 { margin: 0; }
h2 { font-size: 15px; text-transform: uppercase; }
.destaque { border-left: 14px solid #89ad52; box-shadow: 6px 6px 0 #89ad52; }` },
      edit: ["jogo.js"],
      desafio: { x: "<p>1. O título <code>#nome</code> mostra <b>Areal</b>.<br>2. O <code>#cartao</code> tem a classe <code>destaque</code>.<br>3. A lista <code>#vizinhas</code> tem um <code>&lt;li&gt;</code> para cada nome da lista, criado pelo JavaScript.</p>",
        testes: [
          ["O título mostra Areal", d => d.querySelector("#nome").textContent.trim() === "Areal"],
          ["O cartão tem a classe destaque", d => d.querySelector("#cartao").classList.contains("destaque")],
          ["Três itens na lista de vizinhas", d => d.querySelectorAll("#vizinhas li").length === 3],
          ["Os itens têm os nomes da lista", d => [...d.querySelectorAll("#vizinhas li")].map(li => li.textContent.trim()).join("|") === vizinhas.join("|")],
          ["Tudo foi feito pelo JavaScript", (d, s) => /querySelector/.test(s.js) && /createElement/.test(s.js) && /appendChild|append\(/.test(s.js)]
        ], dica: "Para a lista, use um laço: for (const nome of vizinhas) { const li = document.createElement(\"li\"); li.textContent = nome; ... }" },
      solucao: { "jogo.js": `document.querySelector("#nome").textContent = "Areal";
document.querySelector("#cartao").classList.add("destaque");

const vizinhas = ["Japuíba", "Funchal", "Cachoeiras de Macacu (Sede)"];
const ul = document.querySelector("#vizinhas");
for (const nome of vizinhas) {
  const li = document.createElement("li");
  li.textContent = nome;
  ul.appendChild(li);
}
` } },
    { t: "nota", tipo: "curio", titulo: "for...of", x: "<p>O laço <code>for (const nome of vizinhas)</code> quer dizer: para cada nome da lista, faça o que está nas chaves. É um jeito mais simples de percorrer uma lista. Na próxima lição você conhece o <code>for</code> com contador.</p>" },
    { t: "quiz", leitura: true, q: "O que este código faz?", cod: `const msg = document.querySelector(".aviso");
msg.textContent = "Acertou!";`, ops: ["Cria um elemento novo com o texto Acertou!", "Troca o texto do elemento com a classe aviso", "Troca o texto do elemento com o id aviso"], certa: 1, exp: "O ponto em \".aviso\" quer dizer classe. O código acha esse elemento e troca o texto dele." }
  ] };

const CONSOLE = { id: "u2-console", titulo: "O Console: ver o que o programa pensa", minutos: 35,
  resumo: { aluno: "Use o console.log para espiar os valores e achar erros escondidos.", prof: "Depuração com console.log, inspeção de valores e de tamanho, ferramentas do desenvolvedor (F12)." },
  objetivos: { aluno: ["Mostrar valores no Console com console.log", "Descobrir um erro que não aparece na tela", "Abrir o Console de verdade no navegador"],
               prof: ["Usar registros (console.log) como estratégia de depuração", "Formular hipóteses e testá-las inspecionando o estado do programa", "Conhecer as ferramentas do desenvolvedor do navegador"] },
  blocos: [
    { t: "h", x: "Quando o erro não avisa" },
    { t: "txt", x: "<p>Às vezes o programa não dá erro nenhum, mas faz a coisa errada. O jogador digita a palavra certa e o jogo diz que errou! Para descobrir por quê, precisamos ver o que o programa está pensando. Para isso existe o <b>Console</b>: uma área onde o código escreve recados para quem programa.</p>" },
    { t: "cod", lang: "js", x: `const palpite = "serra ";
console.log(palpite);              // mostra: serra
console.log("[" + palpite + "]");  // mostra: [serra ]  ← olha o espaço!
console.log(palpite.length);       // mostra: 6 (e SERRA tem 5)` },
    { t: "txt", x: "<p>Nas práticas deste curso, o que o <code>console.log</code> mostra aparece numa faixa preta embaixo do resultado. O jogador não vê esses recados: eles são só para você.</p>" },
    { t: "h", x: "O Console de verdade" },
    { t: "txt", x: "<p>Em qualquer site, aperte <b>F12</b> (ou clique com o botão direito e escolha Inspecionar) e abra a aba <b>Console</b>. Lá aparecem os recados e os erros da página, em vermelho, com o nome do arquivo e a linha. É a primeira coisa que quem programa olha quando algo não funciona. Dá até para digitar código ali e ver o resultado na hora.</p>" },
    { t: "tab", cab: ["Roteiro para caçar um erro", ""], linhas: [
      ["1. Desconfie", "Qual valor pode estar diferente do que você imagina?"],
      ["2. Espie", "Coloque um <code>console.log</code> antes da linha suspeita."],
      ["3. Compare", "O valor é o que você esperava? Olhe espaços, maiúsculas e o tipo."],
      ["4. Conserte e teste", "Mude uma coisa por vez. Depois, tire os console.log que não precisa mais."]] },
    { t: "pratica", id: "u2-pconsole", titulo: "O palpite que não acertava", xp: 35,
      inst: "<p>O jogador digitou a palavra certa, mas o jogo diz <b>Errou...</b>. Use o Console para descobrir o motivo e conserte, sem mudar o que o jogador digitou.</p>",
      arqs: { "jogo.js": `const secreta = "SERRA";
const palpite = "serra ";   // o que o jogador digitou (não mude esta linha)

// 1. Espie o palpite no Console (entre colchetes) e o tamanho dele

// 2. Conserte a comparação abaixo para dar Acertou!
if (palpite === secreta) {
  escreva("Acertou!");
} else {
  escreva("Errou...");
}
`, "ajuda.js": AJUDA, "index.html": "<h1>Palavras do Atlas</h1>" },
      edit: ["jogo.js"], ordemJS: ["ajuda.js", "jogo.js"], cssExtra: CSS_SIMPLES,
      desafio: { x: "<p>1. Use o <code>console.log</code> pelo menos duas vezes: para ver o palpite entre colchetes e para ver o tamanho dele.<br>2. Conserte a comparação com <code>trim()</code> (tira os espaços das pontas) e <code>toUpperCase()</code> (passa para maiúsculas).<br>3. A página mostra <b>Acertou!</b>, e a variável <code>palpite</code> continua igual.</p>",
        testes: [
          ["Usou o console.log pelo menos duas vezes", (d, s) => (s.js.match(/console\.log\(/g) || []).length >= 2],
          ["Espiou o tamanho do palpite", (d, s) => /console\.log\([^)]*\.length/.test(s.js)],
          ["Usou trim() e toUpperCase()", (d, s) => /\.trim\(\)/.test(s.js) && /\.toUpperCase\(\)/.test(s.js)],
          ["A página mostra Acertou!", d => /Acertou!/.test(d.body.innerText) && !/Errou/.test(d.body.innerText)],
          ["O palpite do jogador não foi mudado", () => palpite === "serra "]
        ], dica: "Crie uma variável nova: const limpo = palpite.trim().toUpperCase(); e compare limpo com a secreta." },
      solucao: { "jogo.js": `const secreta = "SERRA";
const palpite = "serra ";

console.log("[" + palpite + "]");
console.log(palpite.length);

const limpo = palpite.trim().toUpperCase();
console.log("[" + limpo + "]", limpo.length);
if (limpo === secreta) {
  escreva("Acertou!");
} else {
  escreva("Errou...");
}
` } },
    { t: "quiz", q: "Para quem aparecem as mensagens do console.log?", ops: ["Para o jogador, na tela do jogo", "Para quem programa, no Console", "Para o servidor do site"], certa: 1, exp: "O console.log escreve recados para quem programa. O jogador só vê se abrir as ferramentas do desenvolvedor." }
  ] };

const FUNCOES = { id: "u2-funcoes", titulo: "Funções passo a passo", minutos: 40,
  resumo: { aluno: "Crie as suas próprias funções: dê um nome a uma tarefa, envie valores e receba uma resposta.", prof: "Declaração e chamada de funções, parâmetros, return, diferença entre devolver e mostrar, composição de funções." },
  objetivos: { aluno: ["Criar e chamar uma função", "Enviar valores (parâmetros) e receber uma resposta (return)", "Usar uma função dentro de outra"],
               prof: ["Declarar e invocar funções", "Distinguir parâmetro e argumento, retorno e efeito colateral", "Decompor um problema em funções pequenas e reutilizáveis"] },
  blocos: [
    { t: "h", x: "Uma receita com nome" },
    { t: "txt", x: "<p>Você já usou várias funções prontas: <code>escreva</code>, <code>Math.random</code>, <code>console.log</code>. Uma <b>função</b> é um conjunto de passos com nome. Você escreve uma vez e usa quantas vezes quiser, como uma receita que se chama pelo nome: \"faz um bolo de aipim\".</p>" },
    { t: "cod", lang: "js", x: `function dobro(numero) {   // numero é o parâmetro: o valor que a função recebe
  return numero * 2;       // return devolve a resposta
}

dobro(4);                  // chamada: a resposta é 8
const x = dobro(10);       // x guarda 20` },
    { t: "tab", cab: ["Pedaço", "Em português"], linhas: [
      ["<code>function dobro(numero)</code>", "Crie uma função chamada dobro, que recebe um valor e o chama de numero."],
      ["<code>return numero * 2;</code>", "Devolva o valor vezes 2. A função termina aqui."],
      ["<code>dobro(4)</code>", "Use a função, enviando o 4. O resultado aparece no lugar da chamada."]] },
    { t: "h", x: "Devolver não é mostrar" },
    { t: "txt", x: "<p>Uma função com <code>return</code> <b>entrega</b> a resposta, mas não mostra nada na tela. Quem chamou decide o que fazer com ela: guardar, mostrar, usar numa conta. É como pedir a um colega para fazer uma conta: ele te diz o resultado, e você decide se escreve no caderno.</p>" },
    { t: "cod", lang: "js", x: `function saudacao(nome) {
  return "Olá, " + nome + "!";
}
escreva(saudacao("Ana"));   // mostra: Olá, Ana!` },
    { t: "h", x: "Funções que usam funções" },
    { t: "txt", x: "<p>Problemas grandes ficam fáceis quando divididos em funções pequenas. Para contar as vogais de uma palavra, primeiro fazemos uma função que diz se <b>uma</b> letra é vogal. Depois, outra que passa por todas as letras e usa a primeira.</p>" },
    { t: "pratica", id: "u2-pfuncoes", titulo: "Minhas primeiras funções", xp: 40,
      inst: "<p>Complete as quatro funções. As linhas do fim usam as funções e mostram os resultados na página.</p>",
      arqs: { "jogo.js": `// 1. Devolve o número vezes 2
function dobro(numero) {

}

// 2. Devolve o texto "Olá, NOME!" (por exemplo: "Olá, Ana!")
function saudacao(nome) {

}

// 3. Devolve true se a letra for uma vogal (A, E, I, O ou U) e false se não for
function ehVogal(letra) {

}

// 4. Devolve quantas vogais a palavra tem (use ehVogal dentro de um laço)
function contarVogais(palavra) {

}

escreva("dobro(21) = " + dobro(21));
escreva(saudacao("Lontrilha"));
escreva("MACACU tem " + contarVogais("MACACU") + " vogais");
`, "ajuda.js": AJUDA, "index.html": "<h1>Funções</h1>" },
      edit: ["jogo.js"], ordemJS: ["ajuda.js", "jogo.js"], cssExtra: CSS_SIMPLES,
      desafio: { x: "<p>1. <code>dobro(21)</code> devolve <b>42</b>.<br>2. <code>saudacao(\"Ana\")</code> devolve <b>Olá, Ana!</b><br>3. <code>ehVogal(\"A\")</code> devolve <code>true</code> e <code>ehVogal(\"B\")</code>, <code>false</code>.<br>4. <code>contarVogais(\"MACACU\")</code> devolve <b>3</b>, usando a <code>ehVogal</code>.</p>",
        testes: [
          ["dobro devolve o dobro", () => dobro(21) === 42 && dobro(0) === 0 && dobro(-3) === -6],
          ["saudacao devolve o texto certo", () => saudacao("Ana") === "Olá, Ana!" && saudacao("Lontrilha") === "Olá, Lontrilha!"],
          ["ehVogal reconhece as vogais", () => ["A", "E", "I", "O", "U"].every(v => ehVogal(v) === true)],
          ["ehVogal recusa as consoantes", () => ["B", "M", "Z"].every(c => ehVogal(c) === false)],
          ["contarVogais conta certo", () => contarVogais("MACACU") === 3 && contarVogais("SERRA") === 2 && contarVogais("PRT") === 0],
          ["contarVogais usa ehVogal", (d, s) => /ehVogal\(/.test((s.js.split("function contarVogais")[1] || "").split("escreva(")[0])],
          ["A página mostra os resultados", d => /dobro\(21\) = 42/.test(d.body.innerText) && /Olá, Lontrilha!/.test(d.body.innerText) && /MACACU tem 3 vogais/.test(d.body.innerText)]
        ], dica: "Para ehVogal: return \"AEIOU\".includes(letra); Para contar: comece com let total = 0; percorra as letras com for e, se ehVogal(palavra[i]), some 1." },
      solucao: { "jogo.js": `function dobro(numero) {
  return numero * 2;
}

function saudacao(nome) {
  return "Olá, " + nome + "!";
}

function ehVogal(letra) {
  return "AEIOU".includes(letra);
}

function contarVogais(palavra) {
  let total = 0;
  for (let i = 0; i < palavra.length; i++) {
    if (ehVogal(palavra[i])) total++;
  }
  return total;
}

escreva("dobro(21) = " + dobro(21));
escreva(saudacao("Lontrilha"));
escreva("MACACU tem " + contarVogais("MACACU") + " vogais");
` } },
    { t: "quiz", leitura: true, q: "O que aparece na página?", cod: `function metade(n) {
  return n / 2;
}
escreva(metade(10) + metade(4));`, ops: ["7", "5 + 2", "52"], certa: 0, exp: "metade(10) devolve 5 e metade(4) devolve 2. Os dois são números, então o + soma: 7." },
    { t: "quiz", q: "Uma função tem return, mas nada aparece na tela. Por quê?", ops: ["A função está errada", "O return devolve o valor, mas ninguém mandou mostrar", "Faltou um console.log dentro da função"], certa: 1, exp: "Return entrega o resultado para quem chamou. Para aparecer, quem chamou precisa mostrar, por exemplo com escreva(dobro(4))." }
  ] };

// coloca cada lição nova no lugar certo da sequência
const pos = id => U.licoes.findIndex(l => l.id === id);
U.licoes.splice(pos("u2-l1") + 1, 0, TIPOS);
U.licoes.splice(pos("u2-l3"), 0, DOM);
U.licoes.splice(pos("u2-l5"), 0, CONSOLE, FUNCOES);
}
