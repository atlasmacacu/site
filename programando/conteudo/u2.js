/* Unidade 2 · Jogo 1: Palavras do Atlas — JavaScript do zero, construindo um jogo de palavras */
window.CURSO = window.CURSO || { unidades: [] };
{
/* ---------- peças de código reaproveitadas entre as lições ---------- */
const AJUDA_ESCREVA = `// Peça pronta: escreva(texto) coloca um parágrafo novo na página.
function escreva(texto) {
  const p = document.createElement("p");
  p.textContent = texto;
  document.body.appendChild(p);
}`;

const CSS_JOGO = `body { font-family: Montserrat, Arial, sans-serif; text-align: center; background: #f4f1ea; }
h1 { color: #89ad52; text-transform: uppercase; margin-bottom: 4px; }
#tabuleiro { display: inline-grid; grid-template-columns: repeat(5, 52px); gap: 6px; margin: 14px 0; }
.letra { width: 52px; height: 52px; border: 2px solid #b8c7b0; background: #fff; display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 800; }
.certo { background: #4f9a3a; border-color: #4f9a3a; color: #fff; }
.meio { background: #e2b21c; border-color: #e2b21c; color: #fff; }
.errado { background: #8d8d86; border-color: #8d8d86; color: #fff; }
input { font-size: 20px; padding: 8px; width: 160px; text-transform: uppercase; border: 2px solid #1d1d1b; }
button { font-size: 16px; font-weight: 800; padding: 10px 16px; background: #1d1d1b; color: #fff; border: 0; cursor: pointer; }
#mensagem { font-weight: 800; min-height: 24px; }
#cartao { max-width: 420px; margin: 10px auto; background: #fff; border: 3px solid #1d1d1b; border-left: 14px solid #89ad52; padding: 14px 18px; text-align: left; }
#cartao img { width: 100%; display: block; margin-bottom: 8px; }
#cartao .tema { background: #89ad52; color: #fff; font-size: 12px; font-weight: 800; text-transform: uppercase; padding: 3px 10px; }
#cartao h2 { color: #89ad52; font-size: 30px; margin: 8px 0 4px; }`;

const HTML_JOGO = `<h1>Palavras do Atlas</h1>
<p>Descubra a palavra em 6 tentativas.</p>
<div id="tabuleiro"></div>
<form id="formulario">
  <input id="palpite" maxlength="5" autocomplete="off">
  <button>Enviar</button>
</form>
<p id="mensagem"></p>
<div id="cartao" hidden></div>`;

const JS_TABULEIRO = `// O tabuleiro: 6 linhas com uma casa para cada letra
const tabuleiro = document.querySelector("#tabuleiro");
for (let i = 0; i < TENTATIVAS * secreta.length; i++) {
  const quadrado = document.createElement("div");
  quadrado.className = "letra";
  tabuleiro.appendChild(quadrado);
}
const quadrados = document.querySelectorAll(".letra");`;

const JS_AVALIAR = `// Compara o palpite com a palavra secreta e devolve as cores
function avaliar(palpite) {
  const cores = [];
  const sobraram = [];
  // 1ª olhada: a mesma letra no mesmo lugar fica verde
  for (let i = 0; i < secreta.length; i++) {
    if (palpite[i] === secreta[i]) {
      cores[i] = "certo";
    } else {
      cores[i] = "errado";
      sobraram.push(secreta[i]);
    }
  }
  // 2ª olhada: se a letra está entre as que sobraram, fica amarela
  for (let i = 0; i < secreta.length; i++) {
    if (cores[i] === "errado" && sobraram.includes(palpite[i])) {
      cores[i] = "meio";
      sobraram.splice(sobraram.indexOf(palpite[i]), 1);
    }
  }
  return cores;
}`;

const JS_JOGAR = `// Quando o jogador envia um palpite
const campo = document.querySelector("#palpite");
const mensagem = document.querySelector("#mensagem");
let linha = 0;
let acabou = false;

document.querySelector("#formulario").addEventListener("submit", function (evento) {
  evento.preventDefault();
  if (acabou) return;

  const palpite = campo.value.trim().toUpperCase();
  if (palpite.length !== secreta.length) {
    mensagem.textContent = "A palavra tem " + secreta.length + " letras.";
    return;
  }

  // pinta a linha
  const cores = avaliar(palpite);
  for (let i = 0; i < secreta.length; i++) {
    const quadrado = quadrados[linha * secreta.length + i];
    quadrado.textContent = palpite[i];
    quadrado.classList.add(cores[i]);
  }
  linha = linha + 1;
  campo.value = "";

  // terminou?
  if (palpite === secreta) {
    mensagem.textContent = "Parabéns! Você acertou em " + linha + " tentativa(s).";
    terminar();
  } else if (linha === TENTATIVAS) {
    mensagem.textContent = "Não foi dessa vez. A palavra era " + secreta + ".";
    terminar();
  } else {
    mensagem.textContent = "";
  }
});`;

const FICHAS = `const PALAVRAS = [
  { palavra: "SERRA", tema: "Geologia e relevo", pagina: "16", imagem: "img/serra.jpg",
    cartao: "O relevo do município tem uma serra elevada em forma de ferradura. Ela barra a umidade que vem do mar e provoca muitas chuvas." },
  { palavra: "BACIA", tema: "Águas", pagina: "16, 75", imagem: "img/bacia.jpg",
    cartao: "Área drenada por um rio e seus afluentes. A bacia do rio Macacu ocupa mais de 90% do território do município." },
  { palavra: "AREAL", tema: "Localidades", pagina: "22 a 29", imagem: null,
    cartao: "Localidade de Cachoeiras de Macacu. A Cachoeira do Messias fica aqui. Faz limite com Teresópolis." },
  { palavra: "AIPIM", tema: "Economia", pagina: "95", imagem: null,
    cartao: "Também chamado de mandioca, é uma das culturas com mais produtores no município, segundo a tabela de produção do Atlas." },
  { palavra: "TOCAS", tema: "Localidades", pagina: "22 a 29", imagem: null,
    cartao: "Localidade de Cachoeiras de Macacu. Tem uma cachoeira com o seu nome e fica entre a Sede e Castália." }
];`;

const JS_DIA = `// A palavra do dia
const INICIO = new Date(2026, 11, 1);   // 1º de dezembro de 2026 (os meses começam no 0!)

function palavraDoDia(hoje) {
  const umDia = 24 * 60 * 60 * 1000;                  // um dia em milissegundos
  const dias = Math.floor((hoje - INICIO) / umDia);   // quantos dias se passaram
  const n = PALAVRAS.length;
  return PALAVRAS[((dias % n) + n) % n];              // o resto da divisão faz a lista recomeçar
}`;

const JS_TERMINAR = `// Mostra o cartão do Atlas no fim da partida
function terminar() {
  acabou = true;
  const cartao = document.querySelector("#cartao");
  cartao.innerHTML = "<span class='tema'></span><h2></h2><p></p>";
  cartao.querySelector(".tema").textContent = ficha.tema + " · Atlas, página " + ficha.pagina;
  cartao.querySelector("h2").textContent = ficha.palavra;
  cartao.querySelector("p").textContent = ficha.cartao;
  if (ficha.imagem) {
    const img = document.createElement("img");
    img.src = ficha.imagem;
    img.alt = "Imagem do Atlas sobre " + ficha.palavra;
    cartao.prepend(img);
  }
  cartao.hidden = false;
}`;

/* Simula partidas dentro dos testes */
const jogar = `function (d, palavra) { d.querySelector("#palpite").value = palavra; d.querySelector("#formulario").requestSubmit(); }`;

const JOGO_COMPLETO = `// ===== 1. AS FICHAS =====
${FICHAS}

const TENTATIVAS = 6;

// ===== 2. A PALAVRA DO DIA =====
${JS_DIA}

const ficha = palavraDoDia(new Date());
const secreta = ficha.palavra;

// ===== 3. O TABULEIRO =====
${JS_TABULEIRO}

// ===== 4. AS CORES =====
${JS_AVALIAR}

// ===== 5. JOGAR =====
${JS_JOGAR}

// ===== 6. O CARTÃO =====
${JS_TERMINAR}`;

CURSO.unidades.push({
  id: "u2", num: 2, cor: "verde", tipo: "Jogo 1 · o mais simples", titulo: "Palavras do Atlas",
  medalha: { nome: "Mestre das palavras", sigla: "U2" },
  resumo: { aluno: "Construa do zero um jogo de adivinhar a palavra do dia, como o Palavras do Atlas.", prof: "JavaScript do zero, construindo um jogo de palavras completo com conteúdo do Atlas." },
  apresentacao: {
    aluno: "<p>Agora começam os jogos! Nesta unidade, você vai aprender <b>JavaScript</b>, a linguagem que faz as coisas acontecerem, construindo um jogo parecido com o Palavras do Atlas. Cada lição acrescenta uma peça: as variáveis, a lista de palavras, o tabuleiro, o palpite, as cores, a palavra do dia e o cartão do Atlas. No fim, o jogo é seu, com as suas palavras.</p>",
    prof: "<p>A unidade introduz JavaScript pela construção incremental de um jogo de adivinhação de palavras inspirado no Palavras do Atlas (atlasmacacu.github.io/palavras). Conceitos: variáveis e tipos, listas, repetição, manipulação do DOM, eventos, funções, condicionais, datas e objetos. Cada lição parte do código da anterior. As fichas usam textos reais do jogo do Atlas. Duração sugerida: 10 a 12 aulas de 50 minutos.</p>"
  },
  licoes: [

  /* ------------------------------------------------------------------ */
  { id: "u2-l1", titulo: "Variáveis: as caixas do jogo", minutos: 30,
    resumo: { aluno: "Guarde a palavra secreta e o número de tentativas em caixas com nome.", prof: "Variáveis (const e let), textos, números, concatenação e .length." },
    objetivos: { aluno: ["Criar variáveis com const e let", "Juntar textos com o sinal +", "Descobrir quantas letras tem uma palavra"],
                 prof: ["Declarar variáveis com const e let", "Distinguir texto (string) e número", "Concatenar textos e usar a propriedade length"] },
    blocos: [
      { t: "h", x: "O que o jogo precisa lembrar" },
      { t: "txt",
        aluno: "<p>Pense no Palavras do Atlas. Enquanto você joga, o jogo precisa <b>lembrar</b> de várias coisas: qual é a palavra secreta, quantas tentativas você tem, em qual linha você está. Para guardar cada informação, o JavaScript usa uma <b>variável</b>: uma caixa com um nome escrito na etiqueta.</p>",
        prof: "<p>Um programa precisa manter informações durante a execução: o <b>estado</b>. No jogo de palavras, o estado inclui a palavra secreta, o número de tentativas e a linha atual. Variáveis são nomes associados a valores. Em JavaScript moderno, são declaradas com <code>const</code> (valor que não será reatribuído) ou <code>let</code> (valor que pode mudar).</p>" },
      { t: "cod", rot: "jogo.js", lang: "js", x: `const secreta = "SERRA";     // um texto: vai entre aspas
const tentativas = 6;         // um número: sem aspas
let linha = 0;                // let: este valor vai mudar durante o jogo

linha = linha + 1;            // agora linha vale 1` },
      { t: "tab", cab: ["Palavra", "Quer dizer"], linhas: [
        ["<code>const</code>", "uma caixa que <b>não muda</b> depois de criada (a palavra secreta)"],
        ["<code>let</code>", "uma caixa que <b>pode mudar</b> (a linha em que você está)"],
        ["<code>\"SERRA\"</code>", "um <b>texto</b>, sempre entre aspas"],
        ["<code>6</code>", "um <b>número</b>, sem aspas"],
        ["<code>//</code>", "um <b>comentário</b>: anotação para pessoas, o computador ignora"]] },
      { t: "h", x: "Juntando textos" },
      { t: "txt",
        aluno: "<p>O sinal <code>+</code> serve para somar números, mas também para <b>juntar textos</b>. E toda palavra sabe o próprio tamanho: <code>secreta.length</code> diz quantas letras ela tem.</p>",
        prof: "<p>Com textos, o operador <code>+</code> concatena. A propriedade <code>length</code> devolve o número de caracteres. Atenção ao espaço dentro das aspas ao concatenar, um detalhe que gera muitas dúvidas.</p>" },
      { t: "cod", lang: "js", x: `escreva("A palavra tem " + secreta.length + " letras.");
// aparece na página: A palavra tem 5 letras.` },
      { t: "nota", tipo: "dica", x: "<p>Nesta lição, <code>escreva(...)</code> é uma peça pronta, no arquivo <b>ajuda.js</b>: ela coloca um parágrafo na página. Na lição <b>A página por dentro</b>, você vai aprender a fazer isso sozinho.</p>" },
      { t: "pratica", id: "u2-p1", titulo: "As caixas do jogo", xp: 30,
        inst: { aluno: "<p>O código já cria a palavra secreta e escreve uma frase. Complete!</p>", prof: "<p>O estudante declara variáveis e usa concatenação para escrever frases na página.</p>" },
        arqs: { "jogo.js": `const secreta = "SERRA";

escreva("A palavra tem " + secreta.length + " letras.");
`, "ajuda.js": AJUDA_ESCREVA, "index.html": `<h1>Palavras do Atlas</h1>` },
        edit: ["jogo.js"], ordemJS: ["ajuda.js", "jogo.js"], cssExtra: "h1{color:#89ad52;text-transform:uppercase}p{font-size:18px}",
        desafio: { x: "<p>1. Crie uma variável <code>tentativas</code> com o número 6.<br>2. Crie uma variável <code>tema</code> com o texto <b>Geologia e relevo</b>.<br>3. Escreva na página: <b>Você tem 6 tentativas.</b> usando a variável (não escreva o 6 direto na frase!).<br>4. Escreva na página: <b>Tema: Geologia e relevo</b> usando a variável.</p>",
          testes: [
            ["Existe a variável tentativas valendo 6", () => typeof tentativas !== "undefined" && tentativas === 6],
            ["Existe a variável tema", () => typeof tema !== "undefined" && tema === "Geologia e relevo"],
            ["A página mostra Você tem 6 tentativas.", d => /Você tem 6 tentativas\./.test(d.body.innerText)],
            ["A frase usa a variável tentativas", (d, s) => /tentativas\s*\+|\+\s*tentativas/.test(s.js)],
            ["A página mostra Tema: Geologia e relevo", d => /Tema: Geologia e relevo/.test(d.body.innerText)]
          ], dica: "Siga o modelo da linha que já existe: <code>escreva(\"Você tem \" + tentativas + \" tentativas.\");</code>" },
        solucao: { "jogo.js": `const secreta = "SERRA";
const tentativas = 6;
const tema = "Geologia e relevo";

escreva("A palavra tem " + secreta.length + " letras.");
escreva("Você tem " + tentativas + " tentativas.");
escreva("Tema: " + tema);
` } },
      { t: "quiz", q: "Qual destas variáveis vai mudar durante o jogo e por isso usa let?", ops: ["A palavra secreta", "A linha em que o jogador está", "O nome do jogo"], certa: 1, exp: "A linha muda a cada palpite. A palavra secreta e o nome do jogo ficam iguais a partida toda." },
      { t: "nota", tipo: "curio", titulo: "No jogo de verdade", x: "<p>No arquivo <code>js/jogo.js</code> do Palavras do Atlas, as tentativas vêm da configuração: <code>const MAX = CFG.tentativas || 6;</code>. Quer dizer: use o número da configuração, ou 6 se não tiver nenhum.</p>" }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u2-l2", titulo: "Listas: o banco de palavras", minutos: 30,
    resumo: { aluno: "Guarde várias palavras numa lista e sorteie uma.", prof: "Arrays: criação, índice a partir de zero, length e sorteio com Math.random." },
    objetivos: { aluno: ["Criar uma lista de palavras", "Pegar uma palavra pela posição (começando do zero!)", "Sortear uma palavra"],
                 prof: ["Criar e acessar arrays", "Compreender a indexação a partir de zero", "Gerar um índice aleatório com Math.random e Math.floor"] },
    blocos: [
      { t: "h", x: "Uma caixa com várias coisas" },
      { t: "txt",
        aluno: "<p>Um jogo de palavras precisa de muitas palavras, não de uma só. Para isso existe a <b>lista</b>: uma caixa com vários itens, em ordem, entre colchetes <code>[ ]</code> e separados por vírgula.</p>",
        prof: "<p>Um <b>array</b> (lista) armazena vários valores em ordem. É escrito entre colchetes, com itens separados por vírgulas. Cada item tem uma posição numérica, o <b>índice</b>, que começa em zero.</p>" },
      { t: "cod", lang: "js", x: `const PALAVRAS = ["SERRA", "BACIA", "AREAL", "AIPIM", "TOCAS"];

PALAVRAS[0]          // "SERRA": a primeira é a posição 0!
PALAVRAS[1]          // "BACIA"
PALAVRAS.length      // 5: quantas palavras a lista tem` },
      { t: "nota", tipo: "atencao", titulo: "A contagem começa no zero", x: "<p>Para o computador, a primeira palavra está na posição <b>0</b>, a segunda na <b>1</b>, e a última na posição <code>PALAVRAS.length - 1</code>. Isso confunde todo mundo no começo. Com o tempo vira costume.</p>" },
      { t: "h", x: "Sortear" },
      { t: "cod", lang: "js", x: `const posicao = Math.floor(Math.random() * PALAVRAS.length);
const sorteada = PALAVRAS[posicao];` },
      { t: "txt",
        aluno: "<p><code>Math.random()</code> dá um número quebrado entre 0 e 1, como 0,73. Vezes 5, vira 3,65. <code>Math.floor</code> corta a parte quebrada e fica 3. Então a posição sorteada é sempre 0, 1, 2, 3 ou 4.</p>",
        prof: "<p><code>Math.random()</code> devolve um decimal no intervalo [0, 1). Multiplicado pelo tamanho da lista e arredondado para baixo com <code>Math.floor</code>, gera um índice inteiro válido. É o mesmo procedimento usado pelo Onde fica? para sortear as localidades de cada partida.</p>" },
      { t: "pratica", id: "u2-p2", titulo: "O banco de palavras", xp: 30,
        inst: { aluno: "<p>Monte a lista de palavras do seu jogo.</p>", prof: "<p>Criação de um array, acesso por índice, length e sorteio.</p>" },
        arqs: { "jogo.js": `const PALAVRAS = ["SERRA", "BACIA"];

escreva("Primeira palavra: " + PALAVRAS[0]);
`, "ajuda.js": AJUDA_ESCREVA, "index.html": `<h1>Banco de palavras</h1>` },
        edit: ["jogo.js"], ordemJS: ["ajuda.js", "jogo.js"], cssExtra: "h1{color:#89ad52;text-transform:uppercase}p{font-size:18px}",
        desafio: { x: "<p>1. Aumente a lista para pelo menos <b>5 palavras de 5 letras</b>, em maiúsculas (veja os exemplos acima ou use palavras do Atlas).<br>2. Escreva quantas palavras a lista tem: <b>O banco tem 5 palavras.</b> (use <code>.length</code>).<br>3. Escreva a última palavra: <b>Última palavra: ...</b><br>4. Sorteie uma palavra e escreva <b>Sorteada: ...</b></p>",
          testes: [
            ["A lista tem pelo menos 5 palavras", () => Array.isArray(PALAVRAS) && PALAVRAS.length >= 5],
            ["Todas têm 5 letras, em maiúsculas", () => PALAVRAS.every(p => /^[A-Z]{5}$/.test(p))],
            ["A página mostra quantas palavras o banco tem", d => new RegExp("O banco tem " + PALAVRAS.length + " palavras").test(d.body.innerText)],
            ["A página mostra a última palavra", d => d.body.innerText.includes("Última palavra: " + PALAVRAS[PALAVRAS.length - 1])],
            ["O código sorteia com Math.random", (d, s) => /Math\.random/.test(s.js)],
            ["A página mostra uma palavra sorteada da lista", d => { const m = d.body.innerText.match(/Sorteada: ([A-Z]+)/); return m && PALAVRAS.includes(m[1]); }]
          ], dica: "A última palavra é <code>PALAVRAS[PALAVRAS.length - 1]</code>." },
        solucao: { "jogo.js": `const PALAVRAS = ["SERRA", "BACIA", "AREAL", "AIPIM", "TOCAS"];

escreva("Primeira palavra: " + PALAVRAS[0]);
escreva("O banco tem " + PALAVRAS.length + " palavras.");
escreva("Última palavra: " + PALAVRAS[PALAVRAS.length - 1]);

const posicao = Math.floor(Math.random() * PALAVRAS.length);
escreva("Sorteada: " + PALAVRAS[posicao]);
` } },
      { t: "quiz", q: "Numa lista com 5 palavras, qual é a posição da última?", ops: ["5", "4", "0"], certa: 1, exp: "A contagem começa no 0: as posições são 0, 1, 2, 3 e 4." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u2-l3", titulo: "Repetição: montar o tabuleiro", minutos: 35,
    resumo: { aluno: "Crie as 30 casinhas do tabuleiro com poucas linhas de código.", prof: "Laço for, criação de elementos (createElement, appendChild) e grid." },
    objetivos: { aluno: ["Repetir uma instrução muitas vezes com for", "Criar elementos da página pelo JavaScript", "Montar o tabuleiro do jogo"],
                 prof: ["Escrever laços for com contador", "Criar e inserir elementos no DOM", "Relacionar o laço com o tamanho do tabuleiro (tentativas × letras)"] },
    blocos: [
      { t: "h", x: "Lembra da Lontrilha?" },
      { t: "txt",
        aluno: "<p>Na Unidade 0, para levar a Lontrilha até a serra, você precisou de 34 instruções, muitas iguais. O tabuleiro do jogo tem 30 casinhas (6 tentativas × 5 letras). Escrever 30 vezes a mesma coisa seria cansativo. Para isso existe a <b>repetição</b>.</p>",
        prof: "<p>A atividade da Lontrilha (Unidade 0) deixou um programa longo e repetitivo. Aqui aparece a solução: o <b>laço</b> (loop). O laço <code>for</code> repete um bloco de código um número definido de vezes, controlado por um contador.</p>" },
      { t: "cod", lang: "js", x: `for (let i = 0; i < 30; i++) {
  // tudo o que estiver aqui dentro acontece 30 vezes
}` },
      { t: "txt",
        aluno: "<p>Leia assim: <b>comece com i valendo 0; enquanto i for menor que 30, repita; a cada volta, some 1 no i</b>. O <code>i++</code> é um atalho para <code>i = i + 1</code>.</p>",
        prof: "<p>As três partes do <code>for</code>: inicialização (<code>let i = 0</code>), condição (<code>i &lt; 30</code>) e incremento (<code>i++</code>). O contador começa em zero pela mesma razão dos índices de listas.</p>" },
      { t: "h", x: "Criar elementos pelo JavaScript" },
      { t: "cod", lang: "js", x: `const quadrado = document.createElement("div");   // cria uma caixa nova
quadrado.className = "letra";                       // dá a ela a classe "letra"
tabuleiro.appendChild(quadrado);                    // coloca dentro do tabuleiro` },
      { t: "txt", x: "<p>O CSS já sabe desenhar cada <code>.letra</code> como um quadrado e organiza o <code>#tabuleiro</code> numa grade de 5 colunas (lembra do <b>grid</b> da Unidade 1?).</p>" },
      { t: "pratica", id: "u2-p3", titulo: "O tabuleiro", xp: 30,
        inst: { aluno: "<p>O HTML tem só um <code>&lt;div id=\"tabuleiro\"&gt;</code> vazio. Encha de casinhas com JavaScript.</p>", prof: "<p>Laço for que cria e insere os quadrados do tabuleiro, calculados a partir de variáveis.</p>" },
        arqs: { "jogo.js": `const secreta = "SERRA";
const TENTATIVAS = 6;
const tabuleiro = document.querySelector("#tabuleiro");

// escreva o laço aqui
`, "index.html": `<h1>Palavras do Atlas</h1>
<div id="tabuleiro"></div>`, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"],
        desafio: { x: "<p>Use um laço <code>for</code> para criar as casinhas: <b>TENTATIVAS × secreta.length</b> (que dá 30). Em cada volta, crie um <code>div</code>, dê a classe <code>letra</code> e coloque no tabuleiro.</p>",
          testes: [
            ["O código usa um laço for", (d, s) => /for\s*\(/.test(s.js)],
            ["O tabuleiro tem 30 casinhas", d => d.querySelectorAll("#tabuleiro .letra").length === 30],
            ["O número vem das variáveis (não escreveu 30 direto)", (d, s) => /TENTATIVAS\s*\*\s*secreta\.length|secreta\.length\s*\*\s*TENTATIVAS/.test(s.js)],
            ["As 5 primeiras estão na mesma linha", d => { const q = d.querySelectorAll(".letra"); return q.length >= 5 && [...q].slice(0, 5).every(x => Math.abs(x.getBoundingClientRect().top - q[0].getBoundingClientRect().top) < 3); }]
          ], dica: "Junte as duas peças de código acima: o <code>for</code> por fora e as três linhas do quadrado por dentro." },
        solucao: { "jogo.js": `const secreta = "SERRA";
const TENTATIVAS = 6;
const tabuleiro = document.querySelector("#tabuleiro");

for (let i = 0; i < TENTATIVAS * secreta.length; i++) {
  const quadrado = document.createElement("div");
  quadrado.className = "letra";
  tabuleiro.appendChild(quadrado);
}
` } },
      { t: "nota", tipo: "dica", titulo: "Experimente", x: "<p>Mude <code>TENTATIVAS</code> para 8. O tabuleiro cresce sozinho! Essa é a vantagem de usar variáveis em vez de escrever números direto.</p>" },
      { t: "nota", tipo: "curio", titulo: "No jogo de verdade", x: "<p>O Palavras do Atlas monta o tabuleiro do mesmo jeito, com dois laços: um para as linhas e outro, dentro dele, para as letras. Assim ela consegue deixar um espaço vazio quando a palavra tem duas partes, como SERRA DO MAR.</p>" }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u2-l4", titulo: "Eventos: ler o palpite", minutos: 35,
    resumo: { aluno: "Faça o jogo reagir quando o jogador envia uma palavra.", prof: "Formulários, addEventListener, preventDefault, value, if/else." },
    objetivos: { aluno: ["Fazer o jogo reagir a um clique ou ao Enter", "Ler o que o jogador digitou", "Decidir o que fazer com if e else"],
                 prof: ["Associar uma função ao evento submit", "Ler e tratar o valor de um campo (trim, toUpperCase)", "Usar condicionais e escrever na página com textContent"] },
    blocos: [
      { t: "h", x: "Esperar o jogador" },
      { t: "txt",
        aluno: "<p>Até agora, o código rodava uma vez e pronto. Um jogo é diferente: ele fica <b>esperando</b> o jogador fazer alguma coisa. Cada coisa que o jogador faz (clicar, apertar Enter, tocar) é um <b>evento</b>. A gente diz ao JavaScript: <b>quando acontecer este evento, faça isto</b>.</p>",
        prof: "<p>Programas interativos são orientados a <b>eventos</b>: o código registra funções que serão executadas quando algo acontecer. Usamos um formulário porque o evento <code>submit</code> dispara tanto com o clique no botão quanto com a tecla Enter. <code>preventDefault()</code> impede o comportamento padrão do formulário, que seria recarregar a página.</p>" },
      { t: "cod", lang: "js", x: `const campo = document.querySelector("#palpite");
const mensagem = document.querySelector("#mensagem");

document.querySelector("#formulario").addEventListener("submit", function (evento) {
  evento.preventDefault();                          // não recarregar a página
  const palpite = campo.value.trim().toUpperCase(); // o que foi digitado, em maiúsculas
  mensagem.textContent = "Você digitou: " + palpite;
});` },
      { t: "tab", cab: ["Pedaço", "Em português"], linhas: [
        ["<code>document.querySelector(\"#palpite\")</code>", "Encontre na página o elemento com id palpite."],
        ["<code>addEventListener(\"submit\", function ...)</code>", "Quando o formulário for enviado, faça o que está entre as chaves."],
        ["<code>campo.value</code>", "O que está escrito no campo."],
        ["<code>.trim()</code>", "Tira espaços sobrando nas pontas."],
        ["<code>.toUpperCase()</code>", "Passa tudo para maiúsculas: serra vira SERRA."],
        ["<code>mensagem.textContent = ...</code>", "Troca o texto do parágrafo da mensagem."]] },
      { t: "h", x: "Decidir: if e else" },
      { t: "cod", lang: "js", x: `if (palpite.length !== secreta.length) {
  mensagem.textContent = "A palavra tem " + secreta.length + " letras.";
} else {
  mensagem.textContent = "Você digitou: " + palpite;
}` },
      { t: "txt",
        aluno: "<p><code>if</code> quer dizer <b>se</b>; <code>else</code>, <b>senão</b>. O sinal <code>!==</code> quer dizer <b>diferente de</b>. Para comparar se é <b>igual</b>, usa-se <code>===</code> (três iguais!).</p>",
        prof: "<p>Operadores de comparação: <code>===</code> (igual), <code>!==</code> (diferente), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>. Um único <code>=</code> é atribuição, não comparação: confusão frequente entre iniciantes.</p>" },
      { t: "pratica", id: "u2-p4", titulo: "Ler o palpite", xp: 35,
        inst: { aluno: "<p>Digite uma palavra no campo do resultado e aperte Enter. Nada acontece... ainda!</p>", prof: "<p>O estudante registra o evento submit, lê e trata o valor do campo e decide a mensagem com if/else.</p>" },
        arqs: { "jogo.js": `const secreta = "SERRA";
const campo = document.querySelector("#palpite");
const mensagem = document.querySelector("#mensagem");

// escreva aqui o que acontece quando o formulário for enviado
`, "index.html": `<h1>Palavras do Atlas</h1>
<form id="formulario">
  <input id="palpite" autocomplete="off">
  <button>Enviar</button>
</form>
<p id="mensagem"></p>`, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"],
        desafio: { x: "<p>Quando o formulário for enviado:<br>1. Não deixe a página recarregar.<br>2. Leia o palpite, sem espaços e em maiúsculas.<br>3. <b>Se</b> o palpite não tiver o mesmo tamanho da palavra secreta, mostre: <b>A palavra tem 5 letras.</b><br>4. <b>Senão</b>, mostre: <b>Você digitou: SERRA</b> (com a palavra digitada).<br>5. Depois, limpe o campo: <code>campo.value = \"\";</code></p>",
          testes: [
            ["Existe um evento de submit", (d, s) => /addEventListener\(\s*["']submit["']/.test(s.js)],
            ["Com 2 letras, avisa o tamanho certo", d => { d.querySelector("#palpite").value = "ab"; d.querySelector("#formulario").requestSubmit(); return /A palavra tem 5 letras\./.test(d.querySelector("#mensagem").textContent); }],
            ["Com 5 letras, mostra o palpite em maiúsculas", d => { d.querySelector("#palpite").value = " bacia "; d.querySelector("#formulario").requestSubmit(); return /Você digitou: BACIA$/.test(d.querySelector("#mensagem").textContent.trim()); }],
            ["O campo fica limpo depois do envio", d => { d.querySelector("#palpite").value = "serra"; d.querySelector("#formulario").requestSubmit(); return d.querySelector("#palpite").value === ""; }],
            ["A página não recarregou", d => !!d.querySelector("#formulario")]
          ], dica: "Comece copiando o primeiro exemplo de código desta lição. Depois troque a última linha pelo if/else." },
        solucao: { "jogo.js": `const secreta = "SERRA";
const campo = document.querySelector("#palpite");
const mensagem = document.querySelector("#mensagem");

document.querySelector("#formulario").addEventListener("submit", function (evento) {
  evento.preventDefault();
  const palpite = campo.value.trim().toUpperCase();
  if (palpite.length !== secreta.length) {
    mensagem.textContent = "A palavra tem " + secreta.length + " letras.";
  } else {
    mensagem.textContent = "Você digitou: " + palpite;
  }
  campo.value = "";
});
` } },
      { t: "quiz", q: "Para comparar se o palpite é igual à palavra secreta, o certo é:", ops: ["<code>palpite = secreta</code>", "<code>palpite === secreta</code>", "<code>palpite + secreta</code>"], certa: 1, exp: "Três iguais comparam. Um igual só guarda um valor numa variável." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u2-l5", titulo: "Funções: as cores das letras", minutos: 40,
    resumo: { aluno: "Escreva a função que decide se cada letra fica verde, amarela ou cinza.", prof: "Funções com parâmetro e retorno; o algoritmo de duas passadas." },
    objetivos: { aluno: ["Criar uma função que recebe uma palavra e devolve as cores", "Entender as duas olhadas do jogo", "Resolver o caso das letras repetidas"],
                 prof: ["Definir funções com parâmetros e valor de retorno", "Implementar o algoritmo de avaliação em duas passadas", "Testar casos-limite (letras repetidas)"] },
    blocos: [
      { t: "h", x: "Uma máquina de cores" },
      { t: "txt",
        aluno: "<p>Uma <b>função</b> é como uma máquina: entra uma coisa, ela trabalha e sai outra. Nossa máquina se chama <code>avaliar</code>. Entra o palpite (por exemplo, <b>CACAUS</b>) e sai uma lista de cores: <code>[\"meio\", \"certo\", \"certo\", \"certo\", \"meio\", \"errado\"]</code>.</p>",
        prof: "<p>Uma <b>função</b> encapsula um procedimento com nome. Recebe <b>parâmetros</b> e pode devolver um <b>valor de retorno</b> com <code>return</code>. A função <code>avaliar</code> recebe o palpite e devolve um array com a classificação de cada letra.</p>" },
      { t: "h", x: "As duas olhadas" },
      { t: "txt",
        aluno: "<p>O difícil são as letras repetidas. Se a palavra secreta é <b>MACACU</b> e você chuta <b>CACAUS</b>, qual C fica verde e qual fica amarelo? Por isso o jogo olha o palpite <b>duas vezes</b>:</p><ol><li><b>1ª olhada:</b> letra igual no mesmo lugar fica verde. As letras da palavra secreta que não bateram vão para uma lista de <b>sobras</b>.</li><li><b>2ª olhada:</b> para cada letra que não ficou verde, se ela está nas sobras, fica amarela e é riscada das sobras.</li></ol>",
        prof: "<p>O algoritmo precisa tratar letras repetidas corretamente. A solução clássica faz duas passadas: a primeira marca as correspondências exatas e acumula as letras não utilizadas da palavra secreta; a segunda marca como presentes apenas as letras que ainda constam nesse acumulado, consumindo-as.</p>" },
      { t: "html", x: `<div class="diag"><div style="display:grid;grid-template-columns:auto 1fr;gap:8px 14px;align-items:center;font-size:15px">
        <b>Secreta</b><div>${"MACACU".split("").map(c => `<span style="display:inline-flex;width:38px;height:38px;border:2px solid #1d1d1b;align-items:center;justify-content:center;font-weight:900;margin:1px;background:#fff;color:#1d1d1b">${c}</span>`).join("")}</div>
        <b>1ª olhada</b><div>${[["C", ""], ["A", "v"], ["C", "v"], ["A", "v"], ["U", ""], ["S", ""]].map(([c, k]) => `<span style="display:inline-flex;width:38px;height:38px;border:2px solid #1d1d1b;align-items:center;justify-content:center;font-weight:900;margin:1px;${k ? "background:#4f9a3a;color:#fff;border-color:#4f9a3a" : "background:#fff;color:#1d1d1b"}">${c}</span>`).join("")} <span class="mut">sobras: M, C, U</span></div>
        <b>2ª olhada</b><div>${[["C", "a"], ["A", "v"], ["C", "v"], ["A", "v"], ["U", "a"], ["S", "c"]].map(([c, k]) => `<span style="display:inline-flex;width:38px;height:38px;align-items:center;justify-content:center;font-weight:900;margin:1px;color:#fff;background:${{ v: "#4f9a3a", a: "#e2b21c", c: "#8d8d86" }[k]}">${c}</span>`).join("")}</div></div></div>` },
      { t: "h3", x: "Ferramentas de lista para esta lição" },
      { t: "tab", cab: ["Código", "Faz o quê"], linhas: [
        ["<code>sobraram.push(\"C\")</code>", "coloca \"C\" no fim da lista"],
        ["<code>sobraram.includes(\"C\")</code>", "a lista tem \"C\"? (verdadeiro ou falso)"],
        ["<code>sobraram.indexOf(\"C\")</code>", "em que posição está o \"C\""],
        ["<code>sobraram.splice(posicao, 1)</code>", "risca 1 item naquela posição"],
        ["<code>&amp;&amp;</code>", "<b>e</b>: as duas condições precisam ser verdadeiras"]] },
      { t: "pratica", id: "u2-p5", titulo: "A máquina de cores", xp: 40,
        inst: { aluno: "<p>A 1ª olhada já está pronta. Escreva a 2ª olhada. O resultado mostra testes com várias palavras: quando tudo ficar certo, a função está pronta!</p>", prof: "<p>A primeira passada é fornecida; o estudante implementa a segunda. O arquivo de apoio exibe casos de teste com a saída esperada.</p>" },
        arqs: { "jogo.js": `const secreta = "MACACU";

function avaliar(palpite) {
  const cores = [];
  const sobraram = [];

  // 1ª olhada: a mesma letra no mesmo lugar fica verde
  for (let i = 0; i < secreta.length; i++) {
    if (palpite[i] === secreta[i]) {
      cores[i] = "certo";
    } else {
      cores[i] = "errado";
      sobraram.push(secreta[i]);
    }
  }

  // 2ª olhada: escreva aqui
  // para cada letra: se ela não ficou verde E está nas sobras,
  // ela fica "meio" e sai das sobras


  return cores;
}`, "mostra.js": `// Mostra o resultado de avaliar() para algumas palavras
const casos = ["MACACU", "CACAUS", "AAAAAA", "UCAMAC", "ZZZZZZ"];
for (const palavra of casos) {
  const linha = document.createElement("div");
  linha.className = "caso";
  const cores = avaliar(palavra);
  for (let i = 0; i < palavra.length; i++) {
    const q = document.createElement("span");
    q.className = "letra " + cores[i];
    q.textContent = palavra[i];
    linha.appendChild(q);
  }
  document.body.appendChild(linha);
}`, "index.html": `<h1>Palavra secreta: MACACU</h1>` },
        edit: ["jogo.js"], ordemJS: ["jogo.js", "mostra.js"], cssExtra: CSS_JOGO + " .caso{display:flex;gap:4px;justify-content:center;margin:6px}",
        desafio: { x: "<p>Complete a 2ª olhada. As cores certas são:<br>CACAUS: amarelo, verde, verde, verde, amarelo, cinza.<br>AAAAAA: cinza, verde, cinza, verde, cinza, cinza.<br>UCAMAC: amarelo, amarelo, amarelo, amarelo, amarelo, amarelo.</p>",
          testes: [
            ["MACACU: tudo verde", () => avaliar("MACACU").join() === "certo,certo,certo,certo,certo,certo"],
            ["CACAUS: as letras repetidas certas", () => avaliar("CACAUS").join() === "meio,certo,certo,certo,meio,errado"],
            ["AAAAAA: não pinta A sobrando", () => avaliar("AAAAAA").join() === "errado,certo,errado,certo,errado,errado"],
            ["UCAMAC: tudo amarelo", () => avaliar("UCAMAC").join() === "meio,meio,meio,meio,meio,meio"],
            ["ZZZZZZ: tudo cinza", () => avaliar("ZZZZZZ").join() === "errado,errado,errado,errado,errado,errado"]
          ], dica: "Faça um <code>for</code> igual ao da 1ª olhada. Dentro dele: <code>if (cores[i] === \"errado\" &amp;&amp; sobraram.includes(palpite[i])) { ... }</code>" },
        solucao: { "jogo.js": `const secreta = "MACACU";

${JS_AVALIAR}` } },
      { t: "nota", tipo: "curio", titulo: "No jogo de verdade", x: "<p>A função <code>avaliar</code> do Palavras do Atlas faz exatamente as duas olhadas, só que escrita de um jeito mais curto: em vez de uma lista de sobras, ela usa um objeto que conta quantas vezes cada letra sobrou.</p>" }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u2-l6", titulo: "Juntar tudo: a primeira partida", minutos: 45,
    resumo: { aluno: "Junte o tabuleiro, o palpite e as cores: o jogo funciona!", prof: "Integração das partes; estado da partida (linha, fim) e condições de vitória e derrota." },
    objetivos: { aluno: ["Juntar as peças das lições anteriores", "Pintar a linha certa do tabuleiro", "Saber quando o jogo acabou"],
                 prof: ["Integrar módulos (tabuleiro, avaliação, eventos)", "Manter o estado da partida com variáveis let", "Calcular a posição no tabuleiro: linha × tamanho + coluna"] },
    blocos: [
      { t: "h", x: "As peças" },
      { t: "txt",
        aluno: "<p>Você já tem o tabuleiro (lição Repetição), o palpite (lição Eventos) e a máquina de cores (lição Funções: as cores das letras). Agora é só ligar uma coisa na outra. Quando o jogador envia um palpite:</p><ol><li>a máquina de cores avalia o palpite;</li><li>as letras vão para a linha certa do tabuleiro, cada uma com a sua cor;</li><li>o jogo passa para a próxima linha;</li><li>se acertou ou se acabaram as tentativas, o jogo termina.</li></ol>",
        prof: "<p>Esta lição integra as partes desenvolvidas anteriormente. O ponto novo é o cálculo da posição de cada letra no tabuleiro, que é uma lista simples de 30 casas: a letra <code>i</code> da linha <code>linha</code> está no índice <code>linha × tamanho + i</code>. A variável <code>acabou</code> impede novos palpites depois do fim.</p>" },
      { t: "h3", x: "Achar a casinha certa" },
      { t: "html", x: `<div class="diag"><div style="display:grid;grid-template-columns:repeat(5,44px);gap:4px;justify-content:center">${Array.from({ length: 15 }, (_, k) => `<span style="height:44px;display:flex;align-items:center;justify-content:center;border:2px solid #1d1d1b;font:700 13px 'JetBrains Mono',monospace;background:${Math.floor(k / 5) === 1 ? "#e3eed6" : "transparent"}">${k}</span>`).join("")}</div>
        <p style="text-align:center;margin:10px 0 0">As casas são numeradas de 0 a 29. Na linha 1 (a segunda!), a letra 2 fica na casa <b>1 × 5 + 2 = 7</b>.</p></div>` },
      { t: "pratica", id: "u2-p6", titulo: "A primeira partida", xp: 45,
        inst: { aluno: "<p>Quase tudo está pronto. Falta o miolo: pintar a linha e decidir se o jogo acabou. A palavra secreta desta lição é <b>BACIA</b> (no próximo passo ela muda todo dia).</p>", prof: "<p>O código fornece tabuleiro, avaliação e leitura do palpite. O estudante escreve o preenchimento da linha, o avanço da linha e as condições de término.</p>" },
        arqs: { "jogo.js": `const secreta = "BACIA";
const TENTATIVAS = 6;

${JS_TABULEIRO}

${JS_AVALIAR}

// Quando o jogador envia um palpite
const campo = document.querySelector("#palpite");
const mensagem = document.querySelector("#mensagem");
let linha = 0;
let acabou = false;

function terminar() {
  acabou = true;
}

document.querySelector("#formulario").addEventListener("submit", function (evento) {
  evento.preventDefault();
  if (acabou) return;

  const palpite = campo.value.trim().toUpperCase();
  if (palpite.length !== secreta.length) {
    mensagem.textContent = "A palavra tem " + secreta.length + " letras.";
    return;
  }

  const cores = avaliar(palpite);
  // 1. pinte a linha: para cada letra, ache o quadrado, escreva a letra e dê a cor

  // 2. passe para a próxima linha e limpe o campo

  // 3. acertou? acabaram as tentativas? mostre a mensagem e chame terminar()

});`, "index.html": HTML_JOGO, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. Para cada letra do palpite: ache o quadrado na posição <code>linha * secreta.length + i</code>, escreva a letra (<code>textContent</code>) e acrescente a cor (<code>classList.add(cores[i])</code>).<br>2. Some 1 na <code>linha</code> e limpe o campo.<br>3. Se o palpite for igual à secreta, mostre uma mensagem com <b>Parabéns</b> e chame <code>terminar()</code>. Senão, se a linha chegou em <code>TENTATIVAS</code>, mostre <b>A palavra era BACIA.</b> e chame <code>terminar()</code>.</p>",
          testes: [
            ["Um palpite errado pinta a 1ª linha", d => { const f = new Function("d", "p", "d.querySelector('#palpite').value=p;d.querySelector('#formulario').requestSubmit();"); f(d, "BANCO"); const q = d.querySelectorAll(".letra"); return q[0].textContent === "B" && q[0].classList.contains("certo") && q[2].classList.contains("errado") && q[3].classList.contains("meio"); }],
            ["O próximo palpite vai para a 2ª linha", d => { d.querySelector("#palpite").value = "SERRA"; d.querySelector("#formulario").requestSubmit(); const q = d.querySelectorAll(".letra"); return q[5].textContent === "S" && q[9].classList.contains("certo"); }],
            ["Acertar mostra Parabéns", d => { d.querySelector("#palpite").value = "BACIA"; d.querySelector("#formulario").requestSubmit(); return /parabéns/i.test(d.querySelector("#mensagem").textContent); }],
            ["Depois de acertar, o jogo para", d => { d.querySelector("#palpite").value = "SERRA"; d.querySelector("#formulario").requestSubmit(); return d.querySelectorAll(".letra")[15].textContent === ""; }],
            ["O campo é limpo depois de cada palpite", d => d.querySelector("#palpite").value === "" || d.querySelector("#palpite").value === "SERRA"],
            ["O código avisa quando as tentativas acabam", (d, s) => /linha\s*===\s*TENTATIVAS|linha\s*>=\s*TENTATIVAS|TENTATIVAS\s*===\s*linha/.test(s.js)]
          ], dica: "Olhe o código do jogo completo na seção \"No jogo de verdade\" mais abaixo, só depois de tentar sozinho." },
        solucao: { "jogo.js": `const secreta = "BACIA";
const TENTATIVAS = 6;

${JS_TABULEIRO}

${JS_AVALIAR}

function terminar() {
  acabou = true;
}

${JS_JOGAR}` } },
      { t: "nota", tipo: "dica", titulo: "Jogue!", x: "<p>Quando o desafio passar, jogue de verdade no resultado: tente adivinhar BACIA sem olhar. Repare que o seu jogo já funciona igual ao do Atlas.</p>" },
      { t: "nota", tipo: "prof", perfil: "prof", x: "<p>Esta é a lição de maior carga cognitiva da unidade. Sugestão: antes do computador, simule no quadro uma partida, numerando as 30 casas, e peça que os estudantes calculem em qual casa vai cada letra do segundo palpite.</p>" }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u2-l7", titulo: "Datas: a palavra do dia", minutos: 35,
    resumo: { aluno: "Faça o jogo trocar de palavra sozinho, todo dia.", prof: "Objetos Date, diferença em milissegundos e o operador resto (%)." },
    objetivos: { aluno: ["Trabalhar com datas no JavaScript", "Contar quantos dias se passaram", "Usar o resto da divisão para a lista recomeçar"],
                 prof: ["Criar e subtrair objetos Date", "Converter milissegundos em dias", "Aplicar o operador % para percorrer a lista ciclicamente"] },
    blocos: [
      { t: "h", x: "Uma palavra por dia, para todo mundo" },
      { t: "txt",
        aluno: "<p>No Palavras do Atlas, todo mundo recebe a mesma palavra no mesmo dia, e ninguém precisa trocar nada: o jogo faz uma conta. Ele conta <b>quantos dias se passaram</b> desde o primeiro dia do jogo e usa esse número para escolher a palavra da lista.</p>",
        prof: "<p>A seleção determinística da palavra diária dispensa servidor: todos os jogadores calculam o mesmo índice a partir da data. O cálculo usa a diferença entre duas datas em milissegundos, convertida em dias, e o operador resto (<code>%</code>) para reiniciar a lista ao fim.</p>" },
      { t: "cod", lang: "js", x: `const INICIO = new Date(2026, 11, 1);   // 1º de dezembro de 2026
const hoje = new Date();                 // agora

const umDia = 24 * 60 * 60 * 1000;       // horas × minutos × segundos × milissegundos
const dias = Math.floor((hoje - INICIO) / umDia);` },
      { t: "nota", tipo: "atencao", titulo: "Pegadinha dos meses", x: "<p>No JavaScript, os meses começam no <b>zero</b>: janeiro é 0 e dezembro é 11. Por isso o 1º de dezembro é <code>new Date(2026, 11, 1)</code>.</p>" },
      { t: "h", x: "O resto da divisão" },
      { t: "txt",
        aluno: "<p>Se a lista tem 5 palavras, o que acontece no dia 5? Não existe a posição 5! A solução é o <b>resto da divisão</b>, que no JavaScript se escreve <code>%</code>. O resto de 5 dividido por 5 é 0, então a lista recomeça. O resto de 7 por 5 é 2.</p>",
        prof: "<p>O operador <code>%</code> devolve o resto da divisão inteira. <code>dias % n</code> produz sempre um índice entre 0 e n − 1, percorrendo a lista em ciclo. A forma <code>((dias % n) + n) % n</code> protege contra datas anteriores ao início, que gerariam resto negativo.</p>" },
      { t: "tab", cab: ["Dia", "dias", "dias % 5", "Palavra"], linhas: [
        ["01/12", "0", "0", "SERRA"], ["02/12", "1", "1", "BACIA"], ["05/12", "4", "4", "TOCAS"], ["06/12", "5", "0", "SERRA (recomeçou!)"], ["08/12", "7", "2", "AREAL"]] },
      { t: "pratica", id: "u2-p7", titulo: "A palavra do dia", xp: 35,
        inst: { aluno: "<p>Escreva a função <code>palavraDoDia</code>: ela recebe uma data e devolve a palavra daquele dia.</p>", prof: "<p>O estudante implementa a função de seleção diária. O arquivo de apoio mostra o resultado para vários dias.</p>" },
        arqs: { "jogo.js": `const PALAVRAS = ["SERRA", "BACIA", "AREAL", "AIPIM", "TOCAS"];
const INICIO = new Date(2026, 11, 1);

function palavraDoDia(hoje) {
  // 1. calcule quantos dias se passaram desde o INICIO
  // 2. devolva (return) a palavra da lista, usando o resto da divisão

}`, "mostra.js": `// Mostra a palavra de alguns dias
for (let dia = 1; dia <= 10; dia++) {
  const data = new Date(2026, 11, dia);
  const p = document.createElement("p");
  p.textContent = dia + "/12: " + palavraDoDia(data);
  document.body.appendChild(p);
}`, "index.html": `<h1>Palavra de cada dia</h1>` },
        edit: ["jogo.js"], ordemJS: ["jogo.js", "mostra.js"], cssExtra: "h1{color:#89ad52;text-transform:uppercase}p{margin:4px;font-size:17px}",
        desafio: { x: "<p>A função deve devolver: 1/12 → SERRA, 2/12 → BACIA, 5/12 → TOCAS, 6/12 → SERRA de novo, 8/12 → AREAL.</p>",
          testes: [
            ["1/12 é SERRA", () => palavraDoDia(new Date(2026, 11, 1)) === "SERRA"],
            ["2/12 é BACIA", () => palavraDoDia(new Date(2026, 11, 2)) === "BACIA"],
            ["5/12 é TOCAS", () => palavraDoDia(new Date(2026, 11, 5)) === "TOCAS"],
            ["6/12 a lista recomeça", () => palavraDoDia(new Date(2026, 11, 6)) === "SERRA"],
            ["Funciona no meio do dia também", () => palavraDoDia(new Date(2026, 11, 8, 15, 30)) === "AREAL"],
            ["Funciona meses depois", () => palavraDoDia(new Date(2027, 0, 1)) === PALAVRAS[31 % 5]]
          ], dica: "Use as duas linhas do exemplo (umDia e dias) e termine com <code>return PALAVRAS[dias % PALAVRAS.length];</code>" },
        solucao: { "jogo.js": `const PALAVRAS = ["SERRA", "BACIA", "AREAL", "AIPIM", "TOCAS"];
const INICIO = new Date(2026, 11, 1);

function palavraDoDia(hoje) {
  const umDia = 24 * 60 * 60 * 1000;
  const dias = Math.floor((hoje - INICIO) / umDia);
  const n = PALAVRAS.length;
  return PALAVRAS[((dias % n) + n) % n];
}` } },
      { t: "nota", tipo: "curio", titulo: "No jogo de verdade", x: "<p>O Palavras do Atlas faz a mesma conta, com um cuidado a mais: ela usa sempre o horário de Brasília, para que a palavra mude à meia-noite para todo mundo, mesmo que o relógio do celular esteja em outro fuso.</p>" },
      { t: "quiz", q: "Com 5 palavras na lista, no dia 12 (dias = 12), qual posição o jogo usa?", ops: ["12", "2", "0"], certa: 1, exp: "12 dividido por 5 dá 2 e sobra 2. O resto, 2, é a posição." }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u2-l8", titulo: "Objetos: o cartão do Atlas", minutos: 40,
    resumo: { aluno: "Transforme cada palavra numa ficha completa e mostre o cartão no fim.", prof: "Objetos (pares nome: valor), acesso a propriedades e criação do cartão final." },
    objetivos: { aluno: ["Guardar várias informações numa ficha", "Mostrar o cartão do Atlas no fim da partida", "Ter o jogo completo funcionando"],
                 prof: ["Criar objetos e arrays de objetos", "Acessar propriedades com ponto", "Montar elementos de interface a partir de dados"] },
    blocos: [
      { t: "h", x: "Uma ficha para cada palavra" },
      { t: "txt",
        aluno: "<p>No jogo do Atlas, quando a partida acaba, aparece um cartão com o tema, o texto e a foto do Atlas. Para isso, cada palavra precisa vir com várias informações juntas. Isso é um <b>objeto</b>: uma ficha com campos, cada um com um nome e um valor.</p>",
        prof: "<p>Um <b>objeto</b> agrupa dados relacionados em pares <code>nome: valor</code> (propriedades). Uma lista de objetos é a estrutura usada por todos os jogos do Atlas para guardar o conteúdo separado da lógica: palavras, dicas de localidades e cartas das fases.</p>" },
      { t: "cod", lang: "js", x: `const ficha = {
  palavra: "BACIA",
  tema: "Águas",
  pagina: "16, 75",
  imagem: "img/bacia.jpg",
  cartao: "Área drenada por um rio e seus afluentes."
};

ficha.palavra   // "BACIA"
ficha.tema      // "Águas"` },
      { t: "txt", x: "<p>Agora a lista <code>PALAVRAS</code> deixa de ser uma lista de textos e vira uma lista de fichas. A palavra secreta passa a ser <code>ficha.palavra</code>.</p>" },
      { t: "pratica", id: "u2-p8", titulo: "O jogo completo", xp: 50,
        inst: { aluno: "<p>Este é o jogo das lições anteriores, já com as fichas do Atlas e a palavra do dia. Falta a função <code>terminar</code> mostrar o cartão. Para testar mais rápido, a palavra de hoje aparece na aba <b>dica.js</b>.</p>", prof: "<p>O jogo integrado com fichas e seleção diária. O estudante implementa a exibição do cartão final a partir das propriedades da ficha.</p>" },
        arqs: { "jogo.js": JOGO_COMPLETO.replace(JS_TERMINAR, `// Mostra o cartão do Atlas no fim da partida
function terminar() {
  acabou = true;
  const cartao = document.querySelector("#cartao");
  // 1. coloque dentro do cartão: o tema, a palavra (num h2) e o texto do cartão
  // 2. se a ficha tiver imagem, mostre a imagem também
  // 3. mostre o cartão: cartao.hidden = false;

}`), "dica.js": `// Só para testar: mostra a palavra de hoje no fim da página
const dica = document.createElement("p");
dica.style.color = "#999";
dica.textContent = "(para testar: a palavra de hoje é " + secreta + ")";
document.body.appendChild(dica);`, "index.html": HTML_JOGO, "estilo.css": CSS_JOGO },
        edit: ["jogo.js"], ordemJS: ["jogo.js", "dica.js"],
        desafio: { x: "<p>Escreva a função <code>terminar</code> para mostrar o cartão com: o tema (numa etiqueta com a classe <code>tema</code>), a palavra num <code>&lt;h2&gt;</code>, o texto do cartão num <code>&lt;p&gt;</code> e a imagem, quando a ficha tiver uma.</p>",
          testes: [
            ["As fichas são objetos com palavra e cartão", () => PALAVRAS.every(f => typeof f === "object" && f.palavra && f.cartao)],
            ["Ao acertar, o cartão aparece", d => { d.querySelector("#palpite").value = secreta; d.querySelector("#formulario").requestSubmit(); return !d.querySelector("#cartao").hidden; }],
            ["O cartão mostra a palavra num h2", d => { const h = d.querySelector("#cartao h2"); return h && h.textContent.trim() === ficha.palavra; }],
            ["O cartão mostra o texto do Atlas", d => d.querySelector("#cartao").textContent.includes(ficha.cartao)],
            ["O cartão mostra o tema", d => { const t = d.querySelector("#cartao .tema"); return t && t.textContent.includes(ficha.tema); }],
            ["Se a ficha tem imagem, ela aparece", d => !ficha.imagem || !!d.querySelector("#cartao img")]
          ], dica: "Uma forma: <code>cartao.innerHTML = \"&lt;span class='tema'&gt;&lt;/span&gt;&lt;h2&gt;&lt;/h2&gt;&lt;p&gt;&lt;/p&gt;\";</code> e depois preencha cada um com <code>textContent</code>." },
        solucao: { "jogo.js": JOGO_COMPLETO } },
      { t: "nota", tipo: "atencao", titulo: "Por que textContent?", x: { aluno: "<p>Repare que os textos entram com <code>textContent</code>, não direto no <code>innerHTML</code>. Assim, se alguém escrever um código no meio do texto, ele aparece como texto comum e não estraga a página.</p>", prof: "<p>O conteúdo é inserido com <code>textContent</code>, e não interpolado em <code>innerHTML</code>, para que qualquer marcação presente nos dados seja exibida como texto. É um hábito de segurança importante, sobretudo quando o conteúdo vem de outras pessoas, como nomes num ranking.</p>" } }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u2-l9", titulo: "Projeto: a sua Palavra", minutos: 90,
    resumo: { aluno: "Faça o seu próprio jogo de palavras, com palavras e cartões escritos por você.", prof: "Projeto autoral: conteúdo de qualquer disciplina, personalização e publicação." },
    objetivos: { aluno: ["Escrever as fichas do seu jogo com conteúdo do Atlas", "Personalizar o nome e as cores", "Publicar o jogo na internet"],
                 prof: ["Produzir conteúdo da disciplina em formato de dados (fichas)", "Personalizar interface e regras", "Publicar o jogo no GitHub Pages (Unidade 1, lição 10)"] },
    blocos: [
      { t: "h", x: "O jogo agora é seu" },
      { t: "txt",
        aluno: "<p>Você construiu um jogo de palavras inteiro, peça por peça. Agora faça o seu! Escolha um tema (os rios do município, as localidades, a economia, a sua escola) e escreva as fichas. Pesquise no Atlas para que os cartões ensinem algo de verdade.</p>",
        prof: "<p>O projeto final pede que o estudante produza conteúdo (as fichas) e personalize o jogo. A pesquisa e a escrita dos cartões são o centro da atividade, e o tema pode vir de qualquer disciplina: vocabulário de Inglês ou de Português, termos de Ciências, personagens da História, conceitos de Matemática ou de Arte. O campo <code>pagina</code> pode indicar a página do livro didático. A verificação automática confere a estrutura; a qualidade do conteúdo deve ser avaliada pelo professor.</p>" },
      { t: "tab", cab: ["O seu jogo precisa ter", "Onde mexer"], linhas: [
        ["Um nome novo (não Palavras do Atlas)", "index.html, no h1"], ["Pelo menos 7 fichas, todas com palavra, tema, página e cartão", "jogo.js, lista PALAVRAS"],
        ["Palavras só com letras, sem acento nem espaço", "jogo.js"], ["Uma cor nova", "estilo.css (troque o #89ad52)"], ["O jogo funcionando: acertar mostra o cartão", "já está pronto!"]] },
      { t: "nota", tipo: "dica", titulo: "Palavras de tamanhos diferentes", x: "<p>O jogo funciona com palavras de qualquer tamanho, porque usa <code>secreta.length</code> em todo lugar. Só falta uma coisa: no CSS, o tabuleiro tem 5 colunas fixas. Desafio extra: no JavaScript, logo depois de criar o tabuleiro, escreva <code>tabuleiro.style.gridTemplateColumns = \"repeat(\" + secreta.length + \", 52px)\";</code></p>" },
      { t: "pratica", id: "u2-p9", titulo: "Projeto: minha Palavra", xp: 80,
        inst: { aluno: "<p>O jogo completo está aqui. Transforme-o no seu jogo.</p>", prof: "<p>Ponto de partida: o jogo completo da lição anterior.</p>" },
        arqs: { "jogo.js": JOGO_COMPLETO, "index.html": HTML_JOGO, "estilo.css": CSS_JOGO },
        edit: ["jogo.js", "index.html", "estilo.css"],
        desafio: { x: "<p>Cumpra todos os itens da tabela acima e clique em <b>Verificar</b>.</p>",
          testes: [
            ["O jogo tem um nome novo", d => { const h = d.querySelector("h1"); return h && h.textContent.trim().length > 2 && !/palavras? do atlas/i.test(h.textContent); }],
            ["Pelo menos 7 fichas", () => PALAVRAS.length >= 7],
            ["Todas as fichas têm palavra, tema, página e cartão", () => PALAVRAS.every(f => f.palavra && f.tema && f.pagina && f.cartao && f.cartao.length > 15)],
            ["Palavras só com letras maiúsculas, sem acento", () => PALAVRAS.every(f => /^[A-Z]{3,10}$/.test(f.palavra))],
            ["Não ficou nenhuma ficha repetida", () => new Set(PALAVRAS.map(f => f.palavra)).size === PALAVRAS.length],
            ["Uma cor nova no estilo", (d, s) => !/#89ad52/i.test(s.css) || (s.css.match(/#[0-9a-f]{6}/gi) || []).some(c => !["#89ad52", "#f4f1ea", "#b8c7b0", "#ffffff", "#1d1d1b", "#4f9a3a", "#e2b21c", "#8d8d86"].includes(c.toLowerCase()))],
            ["Acertar a palavra mostra o cartão", d => { d.querySelector("#palpite").value = secreta; d.querySelector("#formulario").requestSubmit(); return !d.querySelector("#cartao").hidden && d.querySelector("#cartao").textContent.includes(ficha.cartao); }]
          ], dica: "Para escrever uma ficha nova, copie uma inteira (das chaves até a vírgula) e troque os valores." },
        solucao: { "jogo.js": JOGO_COMPLETO.replace(FICHAS, FICHAS.replace(`
];`, `,
  { palavra: "CENSO", tema: "População e serviços", pagina: "92", imagem: null,
    cartao: "Pesquisa que é a principal fonte de dados sobre a vida da população nos municípios e localidades." },
  { palavra: "BIOMA", tema: "Natureza", pagina: "87", imagem: null,
    cartao: "Conjunto de formações vegetais parecidas. O município fica na Mata Atlântica, que no início da colonização cobria todo o seu território." }
];`)), "index.html": HTML_JOGO.replace("Palavras do Atlas", "Palavra da Turma 901"), "estilo.css": CSS_JOGO.replace(/#89ad52/g, "#6da7d3") } },
      { t: "h", x: "Publique o seu jogo" },
      { t: "txt", x: "<p>Siga o passo a passo da <a href=\"#u1-l10\">Unidade 1, lição 10</a>, com três arquivos: <code>index.html</code>, <code>estilo.css</code> e <code>jogo.js</code>. No <code>index.html</code> publicado, acrescente no fim do <code>&lt;head&gt;</code> a linha <code>&lt;link rel=\"stylesheet\" href=\"estilo.css\"&gt;</code> e, antes do <code>&lt;/body&gt;</code>, a linha <code>&lt;script src=\"jogo.js\"&gt;&lt;/script&gt;</code>. Se usar imagens, envie também a pasta <b>img</b>.</p>" },
      { t: "meucod", pid: "u2-p9", arqs: { "index.html": HTML_JOGO, "estilo.css": CSS_JOGO, "jogo.js": JOGO_COMPLETO } },
      { t: "conf", id: "u2-publicou", x: "Publiquei o meu jogo de palavras", xp: 40 },
      { t: "nota", tipo: "curio", titulo: "O que o jogo do Atlas tem a mais", x: "<p>O Palavras do Atlas tem algumas coisas que o seu ainda não tem: o <b>teclado na tela</b> (para o celular), as <b>palavras com acento e espaço</b>, o jogo <b>salvo</b> quando você fecha a página e o <b>ranking</b> com o Firebase. Todas usam as mesmas ideias que você já aprendeu. Na próxima unidade, o Onde fica?, você vai aprender mapas, tempo e mais eventos.</p>" }
    ] }
  ]
});
}
