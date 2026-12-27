/* Unidade 8 · Lógica e grades (Não me Toque!) — parte 2: Mais jogos do Atlas */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const REG4 = `const REG = [
  [0, 0, 0, 1],
  [2, 1, 0, 1],
  [2, 1, 1, 1],
  [2, 3, 1, 1]
];
const N = REG.length;`;
const CORES = `const CORES = ["#f4a7b9", "#9fd0f0", "#b7e4a1", "#f6e08a", "#cdb4ef"];`;
const TAB_CSS = `body { font-family: Montserrat, Arial, sans-serif; margin: 12px; background: #fdf3e6; }
#tab { display: grid; grid-template-columns: repeat(var(--n, 4), 64px); gap: 0; border: 4px solid #1d1d1b; width: max-content; }
.casa { width: 64px; height: 64px; box-sizing: border-box; border: 1px solid rgba(0,0,0,.25); display: flex; align-items: center; justify-content: center;
  font: 800 28px Montserrat, Arial, sans-serif; color: #555; cursor: pointer; user-select: none; touch-action: manipulation; }
.casa img { width: 48px; height: 48px; }
#msg { font-weight: 800; font-size: 18px; min-height: 1.4em; }`;
const DESENHAR = `const tab = document.querySelector("#tab");
for (let l = 0; l < N; l++) {
  for (let c = 0; c < N; c++) {
    const casa = document.createElement("div");
    casa.className = "casa";
    casa.dataset.l = l;
    casa.dataset.c = c;
    casa.style.background = CORES[REG[l][c]];
    tab.appendChild(casa);
  }
}`;
const FUNCOES_CONTAR = `function contarLinha(marcas, l) {
  let n = 0;
  for (let c = 0; c < N; c++) if (marcas[l][c] === 2) n++;
  return n;
}
function contarColuna(marcas, c) {
  let n = 0;
  for (let l = 0; l < N; l++) if (marcas[l][c] === 2) n++;
  return n;
}
function contarRegiao(marcas, k) {
  let n = 0;
  for (let l = 0; l < N; l++) for (let c = 0; c < N; c++) if (REG[l][c] === k && marcas[l][c] === 2) n++;
  return n;
}`;
const ENCOSTA = `function encosta(marcas, l, c) {
  for (let dl = -1; dl <= 1; dl++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dl === 0 && dc === 0) continue;
      const l2 = l + dl, c2 = c + dc;
      if (l2 < 0 || c2 < 0 || l2 >= N || c2 >= N) continue;
      if (marcas[l2][c2] === 2) return true;
    }
  }
  return false;
}`;
CURSO.unidades.push({
  id: "u8", num: 8, cor: "rosa", parte: 2, tipo: "Mais jogos · Lógica", titulo: "Lógica e grades",
  medalha: { nome: "Mestre das regras", sigla: "U8" },
  resumo: { aluno: "Reconstrua o Não me Toque!: tabuleiro em grade, regras de linha, coluna e região, e um conferidor que sabe quando você venceu.", prof: "Matrizes (listas de listas), percorrer linhas e colunas, vizinhança de 8 casas com limites, validação de solução, noção de recursão com retrocesso (backtracking)." },
  apresentacao: {
    aluno: "<p>O <b>Não me Toque!</b> é um jogo de lógica: num tabuleiro colorido, você coloca um personagem por linha, um por coluna e um por cor, sem que dois se encostem, nem na diagonal. Para programar isso, você vai aprender a guardar o tabuleiro numa <b>grade</b> (uma lista de listas) e a ensinar o computador a conferir as regras. No fim, faz o seu próprio desafio.</p>",
    prof: "<p>Pré-requisitos: Unidades 0 a 2 e a lição de clicar em elementos da Unidade 3. Conceitos novos: matriz como lista de listas, laços aninhados para percorrer linhas, colunas e regiões, verificação de vizinhança com tratamento de bordas, validação completa de um estado e, como desafio extra, a ideia de recursão com retrocesso usada pelo gerador de fases do jogo real. Rico para conversar sobre lógica com a Matemática. Duração sugerida: 8 aulas.</p>"
  },
  fechamento: {
    pontos: ["Uma grade é uma lista de listas: grade[linha][coluna].", "Dois laços, um dentro do outro, passam por todas as casas.", "O estado do jogo fica numa grade de números: 0 vazio, 1 marcado com ×, 2 personagem.", "Contar numa linha, numa coluna ou numa região é percorrer e somar.", "Para olhar as 8 vizinhas, some -1, 0 e 1 à linha e à coluna e ignore o que sair do tabuleiro.", "Conferir a vitória é testar todas as regras de uma vez.", "O jogo inventa fases tentando colocar uma peça por linha e voltando atrás quando não dá (retrocesso)."],
    cola: [["grade[l][c]", "a casa da linha l, coluna c"], ["grade.length", "quantas linhas"], ["for (let l...) for (let c...)", "passa por todas as casas"], ["REG.map(linha => linha.map(() => 0))", "uma grade do mesmo tamanho, cheia de zeros"], ["(m + 1) % 3", "dá a volta: 0 → 1 → 2 → 0"], ["l2 < 0 || l2 >= N", "fora do tabuleiro"], ["Math.abs(a - b) < 2", "colunas vizinhas (ou a mesma)"]]
  },
  licoes: [
  /* ------------------------------------------------------------ */
  { id: "u8-l1", titulo: "Jogar e observar: Não me Toque!", minutos: 25,
    resumo: { aluno: "Jogue o desafio de lógica do Atlas e descubra as regras por trás.", prof: "Análise do jogo de referência; regras como condições testáveis." },
    objetivos: { aluno: ["Jogar o Não me Toque!", "Escrever as regras com as suas palavras", "Relembrar o que você vai usar"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Abra <b>atlasmacacu.com.br/naometoque</b> e faça o tutorial e o primeiro nível. Repare como o jogo avisa quando você quebra uma regra.</p>", prof: "<p>Antes de programar, peça que cada dupla escreva as regras em frases curtas. Cada frase vira, mais tarde, uma função do programa. É uma boa ponte entre linguagem natural e lógica.</p>" } },
      { t: "img", src: "img/nmt-jogo.jpg", alt: "O tutorial do Não me Toque!: um tabuleiro 4 por 4 com regiões coloridas e as regras no alto", leg: "Não me Toque!: as regras ficam no alto (1 por cor, 1 por linha e coluna, não podem se tocar)." },
      { t: "h", x: "As regras" },
      { t: "tab", cab: ["Regra", "Em linguagem de programa", "Lição"], linhas: [
        ["O tabuleiro é uma grade colorida", "Uma lista de listas com o número da cor de cada casa", "2"],
        ["Tocar marca a casa", "Uma grade de estado: 0 vazio, 1 ×, 2 personagem", "3"],
        ["Um por linha, um por coluna, um por cor", "Contar personagens numa linha, coluna e região", "4"],
        ["Não podem se tocar, nem na diagonal", "Olhar as 8 casas vizinhas", "5"],
        ["Venceu!", "Conferir todas as regras", "6"],
        ["Sempre há uma fase nova", "Gerar posições tentando e voltando atrás", "7"],
        ["Tudo junto", "O projeto: o seu desafio", "8"]] },
      { t: "nota", tipo: "dica", titulo: "Relembre", x: "<p>Você vai usar: <a href=\"#u2-l2\">listas</a>, <a href=\"#u2-l3\">repetição</a>, <a href=\"#u2-funcoes\">funções</a>, <a href=\"#u2-dom\">criar elementos</a> e <a href=\"#u3-l4\">clicar em partes da página</a>.</p>" },
      { t: "quiz", q: "Num tabuleiro 5 × 5 do Não me Toque!, quantos personagens a solução tem?", ops: ["5", "25", "10"], certa: 0, exp: "Um por linha: são 5 linhas, então 5 personagens (e, de quebra, um por coluna e um por cor)." },
      { t: "quiz", q: "Dois personagens nas casas (linha 2, coluna 3) e (linha 3, coluna 4). Pode?", ops: ["Não: eles se encostam na diagonal", "Pode: estão em linhas diferentes", "Pode: estão em colunas diferentes"], certa: 0, exp: "Linha e coluna mudam só 1: são vizinhos na diagonal, e a regra proíbe." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u8-l2", titulo: "A grade: uma lista de listas", minutos: 30,
    resumo: { aluno: "Guarde o tabuleiro numa grade e desenhe as casas coloridas.", prof: "Matriz como array de arrays, indexação grade[l][c], laços aninhados, CSS grid." },
    objetivos: { aluno: ["Criar uma lista de listas", "Ler uma casa com grade[l][c]", "Desenhar o tabuleiro com dois laços"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Uma lista pode guardar outras listas. Cada lista de dentro é uma <b>linha</b> do tabuleiro, e cada número é a <b>cor</b> (a região) daquela casa. Para pegar uma casa, use dois colchetes: primeiro a linha, depois a coluna. Como sempre, a contagem começa do zero.</p>", prof: "<p>Matriz representada como array de arrays. REG[l][c] lê a região. N = REG.length dá o tamanho (tabuleiro quadrado). Para o visual, o CSS grid com grid-template-columns arruma as casas em N colunas.</p>" } },
      { t: "cod", lang: "js", x: `${REG4}

REG[0][3]   // 1  (linha 0, coluna 3)
REG[3][1]   // 3  (linha 3, coluna 1)` },
      { t: "html", x: `<div style="display:grid;grid-template-columns:repeat(4,46px);border:3px solid #1d1d1b;width:max-content;margin:10px 0">${[[0,0,0,1],[2,1,0,1],[2,1,1,1],[2,3,1,1]].flat().map(k => `<div style="height:46px;background:${["#f4a7b9","#9fd0f0","#b7e4a1","#f6e08a"][k]};border:1px solid rgba(0,0,0,.2);display:flex;align-items:center;justify-content:center;font:700 16px Montserrat">${k}</div>`).join("")}</div>` },
      { t: "pratica", id: "u8-p1", titulo: "Desenhe o tabuleiro", xp: 35,
        inst: "<p>Cada casa é uma <code>div</code> com a classe <code>casa</code>.</p>",
        arqs: { "jogo.js": `${REG4}
${CORES}
const tab = document.querySelector("#tab");

// Para cada linha l e cada coluna c:
// 1. crie uma div com a classe casa
// 2. guarde a linha e a coluna em casa.dataset.l e casa.dataset.c
// 3. pinte com a cor da região: casa.style.background = CORES[REG[l][c]]
// 4. coloque a casa dentro do #tab
`, "index.html": `<div id="tab"></div>`, "estilo.css": TAB_CSS },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. O tabuleiro tem 16 casas.<br>2. Cada casa guarda a linha e a coluna.<br>3. Cada casa tem a cor da sua região.</p>",
          testes: [
            ["16 casas", d => d.querySelectorAll("#tab .casa").length === 16],
            ["Cada casa guarda linha e coluna", d => new Set([...d.querySelectorAll("#tab .casa")].map(x => x.dataset.l + "," + x.dataset.c)).size === 16],
            ["As casas estão em ordem: linha por linha", d => [...d.querySelectorAll("#tab .casa")].every((x, k) => +x.dataset.l === Math.floor(k / 4) && +x.dataset.c === k % 4)],
            ["Cada casa tem a cor da região", d => { const w = d.defaultView, t = d.createElement("div"); d.body.appendChild(t); const ok = [...d.querySelectorAll("#tab .casa")].every(x => { t.style.background = CORES[REG[x.dataset.l][x.dataset.c]]; return w.getComputedStyle(t).backgroundColor === w.getComputedStyle(x).backgroundColor; }); t.remove(); return ok; }]
          ], dica: "for (let l = 0; l < N; l++) { for (let c = 0; c < N; c++) { const casa = document.createElement(\"div\"); ... } }" },
        solucao: { "jogo.js": `${REG4}
${CORES}
const tab = document.querySelector("#tab");

// Para cada linha l e cada coluna c:
// 1. crie uma div com a classe casa
// 2. guarde a linha e a coluna em casa.dataset.l e casa.dataset.c
// 3. pinte com a cor da região: casa.style.background = CORES[REG[l][c]]
// 4. coloque a casa dentro do #tab
for (let l = 0; l < N; l++) {
  for (let c = 0; c < N; c++) {
    const casa = document.createElement("div");
    casa.className = "casa";
    casa.dataset.l = l;
    casa.dataset.c = c;
    casa.style.background = CORES[REG[l][c]];
    tab.appendChild(casa);
  }
}
` } },
      { t: "quiz", leitura: true, q: "Qual é o valor de <code>REG[2][0]</code>?", cod: REG4, ops: ["2", "0", "1"], certa: 0, exp: "Linha 2 é [2, 1, 1, 1]. A coluna 0 dessa linha é 2." },
      { t: "nota", tipo: "curio", x: "<p>No jogo real, as regiões têm formas diferentes a cada fase, e cada uma ganha uma cor e um tema (personagens dos geossistemas do Atlas, a Lontrilha, os patrimônios).</p>" }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u8-l3", titulo: "Clicar e guardar o estado", minutos: 30,
    resumo: { aluno: "Cada toque muda a casa: vazia, ×, personagem. E o programa lembra de tudo.", prof: "Estado em matriz paralela, ciclo com operador resto, renderização a partir do estado." },
    objetivos: { aluno: ["Criar uma grade de estado", "Mudar o estado com um clique", "Desenhar a casa conforme o estado"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>A grade <code>REG</code> diz a cor de cada casa e nunca muda. Para lembrar o que a pessoa fez, criamos outra grade do mesmo tamanho, <code>marcas</code>, cheia de números:</p><ul><li><b>0</b>: vazia;</li><li><b>1</b>: marcada com ×, para lembrar que ali não pode;</li><li><b>2</b>: tem um personagem.</li></ul><p>A cada toque, o número dá a volta: 0 → 1 → 2 → 0. A conta <code>(m + 1) % 3</code> faz isso: o <code>%</code> é o resto da divisão, e o resto de 3 por 3 é 0.</p>", prof: "<p>Separar dados (estado) de desenho é a ideia central: a função pintar só olha marcas[l][c] e atualiza a casa. Esse padrão aparece em praticamente todos os jogos do Atlas.</p>" } },
      { t: "cod", lang: "js", x: `const marcas = REG.map(linha => linha.map(() => 0));   // mesma forma, tudo 0
marcas[1][2] = (marcas[1][2] + 1) % 3;                 // 0 vira 1` },
      { t: "pratica", id: "u8-p2", titulo: "Toque, toque, Lontrilha", xp: 40,
        inst: "<p>Toque numa casa três vezes para ver o ciclo.</p>",
        arqs: { "jogo.js": `${REG4}
${CORES}
${DESENHAR}

const marcas = REG.map(linha => linha.map(() => 0));

// 1. Complete pintar: mostre a casa conforme marcas[l][c]
//    0: vazia ("")   1: "×"   2: a Lontrilha: <img src="img/lontrilha.png" alt="Lontrilha">
function pintar(casa) {
  const l = +casa.dataset.l, c = +casa.dataset.c;

}

// 2. Ao clicar numa casa: avance marcas[l][c] (0 → 1 → 2 → 0) e chame pintar(casa)
`, "index.html": `<div id="tab"></div>`, "estilo.css": TAB_CSS },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. Um clique: a casa fica com <b>×</b> e <code>marcas</code> guarda 1.<br>2. Dois cliques: aparece a Lontrilha e <code>marcas</code> guarda 2.<br>3. Três cliques: a casa volta a ficar vazia.</p>",
          testes: [
            ["Um clique marca ×", d => { const x = d.querySelector('.casa[data-l="1"][data-c="2"]'); x.click(); return marcas[1][2] === 1 && x.textContent.trim() === "×"; }],
            ["Dois cliques põem a Lontrilha", d => { const x = d.querySelector('.casa[data-l="1"][data-c="2"]'); x.click(); return marcas[1][2] === 2 && !!x.querySelector("img"); }],
            ["Três cliques esvaziam a casa", d => { const x = d.querySelector('.casa[data-l="1"][data-c="2"]'); x.click(); return marcas[1][2] === 0 && x.textContent.trim() === "" && !x.querySelector("img"); }],
            ["As outras casas não mudam", d => marcas.flat().every(v => v === 0)]
          ], dica: "Coloque o clique em cada casa, ou no #tab e descubra a casa com e.target.closest(\".casa\"). Para avançar: marcas[l][c] = (marcas[l][c] + 1) % 3;" },
        solucao: { "jogo.js": `${REG4}
${CORES}
${DESENHAR}

const marcas = REG.map(linha => linha.map(() => 0));

// 1. Complete pintar: mostre a casa conforme marcas[l][c]
//    0: vazia ("")   1: "×"   2: a Lontrilha: <img src="img/lontrilha.png" alt="Lontrilha">
function pintar(casa) {
  const l = +casa.dataset.l, c = +casa.dataset.c;
  const m = marcas[l][c];
  if (m === 0) casa.innerHTML = "";
  if (m === 1) casa.textContent = "×";
  if (m === 2) casa.innerHTML = '<img src="img/lontrilha.png" alt="Lontrilha">';
}

// 2. Ao clicar numa casa: avance marcas[l][c] (0 → 1 → 2 → 0) e chame pintar(casa)
tab.addEventListener("click", (e) => {
  const casa = e.target.closest(".casa");
  if (!casa) return;
  const l = +casa.dataset.l, c = +casa.dataset.c;
  marcas[l][c] = (marcas[l][c] + 1) % 3;
  pintar(casa);
});
` } },
      { t: "nota", tipo: "dica", x: "<p>Por que o <b>+</b> antes de <code>casa.dataset.l</code>? O dataset sempre guarda texto (\"1\"). O <b>+</b> transforma em número (1), como o <code>Number()</code> da Unidade 2.</p>" },
      { t: "quiz", leitura: true, q: "Se <code>m</code> vale 2, quanto vale <code>(m + 1) % 3</code>?", cod: `(m + 1) % 3`, ops: ["0", "3", "1"], certa: 0, exp: "2 + 1 = 3, e o resto de 3 dividido por 3 é 0. É assim que o ciclo volta ao começo." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u8-l4", titulo: "Linha, coluna e região", minutos: 30,
    resumo: { aluno: "Conte quantos personagens há numa linha, numa coluna e numa cor.", prof: "Funções de contagem com laços simples e aninhados; funções puras testáveis." },
    objetivos: { aluno: ["Contar numa linha", "Contar numa coluna", "Contar numa região"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>As três primeiras regras dizem \"um por linha, um por coluna, um por cor\". Para conferir, precisamos <b>contar</b>. Numa linha, a linha fica parada e a coluna anda. Numa coluna, é o contrário. Numa região, passamos pelo tabuleiro todo e contamos só as casas daquela cor.</p>", prof: "<p>As três funções são puras: recebem a grade e devolvem um número, sem mexer na página. Por isso as verificações automáticas podem testá-las com tabuleiros inventados.</p>" } },
      { t: "mapa", arquivo: "jogo.js", partes: [["REG e N", "o tabuleiro de cores"], ["contarLinha", "a linha l fica parada, c anda", true], ["contarColuna", "a coluna c fica parada, l anda", true], ["contarRegiao", "dois laços; conta se REG[l][c] é a região k", true]] },
      { t: "pratica", id: "u8-p3", titulo: "Os contadores", xp: 40,
        inst: "<p>As funções recebem a grade <code>marcas</code> (0, 1 ou 2) e contam só os <b>2</b> (personagens).</p>",
        arqs: { "jogo.js": `${REG4}

// conta os personagens (valor 2) na linha l
function contarLinha(marcas, l) {

}

// conta os personagens na coluna c
function contarColuna(marcas, c) {

}

// conta os personagens na região k (use REG para saber a região de cada casa)
function contarRegiao(marcas, k) {

}

// para testar: um tabuleiro com dois personagens
const teste = [
  [0, 0, 2, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 2],
  [0, 1, 0, 0]
];
console.log(contarLinha(teste, 0), contarColuna(teste, 3), contarRegiao(teste, 1));
`, "index.html": `<p>Veja o resultado no Console, embaixo.</p>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }` },
        edit: ["jogo.js"],
        desafio: { x: "<p>As três funções contam só os personagens (valor 2), na linha, na coluna e na região pedidas.</p>",
          testes: [
            ["contarLinha", () => { const m = [[2, 0, 2, 0], [0, 1, 0, 0], [0, 0, 0, 2], [1, 1, 1, 1]]; return contarLinha(m, 0) === 2 && contarLinha(m, 1) === 0 && contarLinha(m, 2) === 1 && contarLinha(m, 3) === 0; }],
            ["contarColuna", () => { const m = [[2, 0, 2, 0], [2, 1, 0, 0], [0, 0, 0, 2], [1, 1, 2, 1]]; return contarColuna(m, 0) === 2 && contarColuna(m, 1) === 0 && contarColuna(m, 2) === 2 && contarColuna(m, 3) === 1; }],
            ["contarRegiao", () => { const m = [[2, 0, 0, 2], [0, 2, 0, 0], [2, 0, 0, 0], [0, 2, 1, 2]]; return contarRegiao(m, 0) === 1 && contarRegiao(m, 1) === 3 && contarRegiao(m, 2) === 1 && contarRegiao(m, 3) === 1; }],
            ["Os × (valor 1) não contam", () => { const m = [[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]]; return contarLinha(m, 0) === 0 && contarColuna(m, 0) === 0 && contarRegiao(m, 1) === 0; }]
          ], dica: "contarLinha: let n = 0; for (let c = 0; c < N; c++) { if (marcas[l][c] === 2) n++; } return n;" },
        solucao: { "jogo.js": `${REG4}

// conta os personagens (valor 2) na linha l
function contarLinha(marcas, l) {
  let n = 0;
  for (let c = 0; c < N; c++) {
    if (marcas[l][c] === 2) n++;
  }
  return n;
}

// conta os personagens na coluna c
function contarColuna(marcas, c) {
  let n = 0;
  for (let l = 0; l < N; l++) {
    if (marcas[l][c] === 2) n++;
  }
  return n;
}

// conta os personagens na região k (use REG para saber a região de cada casa)
function contarRegiao(marcas, k) {
  let n = 0;
  for (let l = 0; l < N; l++) {
    for (let c = 0; c < N; c++) {
      if (REG[l][c] === k && marcas[l][c] === 2) n++;
    }
  }
  return n;
}

// para testar: um tabuleiro com dois personagens
const teste = [
  [0, 0, 2, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 2],
  [0, 1, 0, 0]
];
console.log(contarLinha(teste, 0), contarColuna(teste, 3), contarRegiao(teste, 1));
` } },
      { t: "quiz", leitura: true, q: "No tabuleiro de teste, quanto vale <code>contarRegiao(teste, 1)</code>?", cod: `REG:            teste:
[0, 0, 0, 1]    [0, 0, 2, 0]
[2, 1, 0, 1]    [0, 0, 0, 0]
[2, 1, 1, 1]    [0, 0, 0, 2]
[2, 3, 1, 1]    [0, 1, 0, 0]`, ops: ["1", "2", "0"], certa: 0, exp: "Os personagens estão em (0, 2), região 0, e em (2, 3), região 1. Só um está na região 1. O 1 em (3, 1) é um ×, e não conta." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u8-l5", titulo: "Não pode encostar", minutos: 30,
    resumo: { aluno: "Olhe as 8 casas em volta de uma casa, sem sair do tabuleiro.", prof: "Vizinhança de Moore com deslocamentos -1..1, tratamento de bordas, retorno antecipado." },
    objetivos: { aluno: ["Visitar as 8 vizinhas de uma casa", "Não sair do tabuleiro", "Responder verdadeiro ou falso"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Em volta de uma casa há 8 vizinhas. Para visitar todas, somamos <b>-1, 0 ou 1</b> à linha e à coluna, com dois laços pequenos. Duas coisas pedem cuidado:</p><ul><li>pular o caso em que as duas somas são 0, porque essa é a própria casa;</li><li>pular o que cai fora do tabuleiro, como a linha -1 ou a coluna N. Nas bordas e nos cantos, há menos vizinhas.</li></ul>", prof: "<p>A guarda de limites antes de acessar marcas[l2][c2] evita erro: marcas[-1] é undefined, e undefined[c2] quebra o programa. É um erro clássico, que vale mostrar de propósito no Console.</p>" } },
      { t: "html", x: `<div style="display:grid;grid-template-columns:repeat(3,58px);border:3px solid #1d1d1b;width:max-content;margin:10px 0;font:700 13px Montserrat">${[[-1,-1],[-1,0],[-1,1],[0,-1],[0,0],[0,1],[1,-1],[1,0],[1,1]].map(([a,b]) => `<div style="height:58px;display:flex;align-items:center;justify-content:center;border:1px solid #ccc;background:${a===0&&b===0?"#de824c;color:#fff":"#fff"}">${a===0&&b===0?"casa":`${a>0?"+"+a:a}, ${b>0?"+"+b:b}`}</div>`).join("")}</div>` },
      { t: "pratica", id: "u8-p4", titulo: "Alguém encostando?", xp: 40,
        inst: "<p><code>encosta</code> responde <code>true</code> se alguma das 8 vizinhas tem um personagem (valor 2).</p>",
        arqs: { "jogo.js": `${REG4}

function encosta(marcas, l, c) {
  for (let dl = -1; dl <= 1; dl++) {
    for (let dc = -1; dc <= 1; dc++) {
      // 1. pule a própria casa (dl e dc iguais a 0)
      // 2. calcule l2 e c2 e pule se estiverem fora do tabuleiro
      // 3. se marcas[l2][c2] for 2, responda true
    }
  }
  return false;
}

const teste = [
  [2, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 2],
  [0, 0, 0, 0]
];
console.log(encosta(teste, 1, 1), encosta(teste, 1, 2), encosta(teste, 3, 3));
`, "index.html": `<p>Veja o resultado no Console, embaixo.</p>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }` },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. Encontra personagens nas 8 direções, inclusive na diagonal.<br>2. Não conta a própria casa.<br>3. Funciona nos cantos e nas bordas, sem erro.</p>",
          testes: [
            ["Vê o vizinho na diagonal", () => { const m = [[2, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]; return encosta(m, 1, 1) === true; }],
            ["Vê nas 8 direções", () => [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]].every(([a, b]) => { const m = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]; m[1 + a][2 + b] = 2; return encosta(m, 1, 2) === true; })],
            ["Não conta a própria casa", () => { const m = [[0, 0, 0, 0], [0, 2, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]; return encosta(m, 1, 1) === false; }],
            ["Longe não encosta", () => { const m = [[2, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 2]]; return encosta(m, 1, 2) === false && encosta(m, 2, 0) === false; }],
            ["Funciona nos cantos sem erro", () => { const m = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]; try { return encosta(m, 0, 0) === false && encosta(m, 3, 3) === false && encosta(m, 0, 3) === false && encosta(m, 3, 0) === false; } catch (e) { return false; } }]
          ], dica: "Dentro dos laços: if (dl === 0 && dc === 0) continue; const l2 = l + dl, c2 = c + dc; if (l2 < 0 || c2 < 0 || l2 >= N || c2 >= N) continue; if (marcas[l2][c2] === 2) return true;" },
        solucao: { "jogo.js": `${REG4}

function encosta(marcas, l, c) {
  for (let dl = -1; dl <= 1; dl++) {
    for (let dc = -1; dc <= 1; dc++) {
      // 1. pule a própria casa (dl e dc iguais a 0)
      if (dl === 0 && dc === 0) continue;
      // 2. calcule l2 e c2 e pule se estiverem fora do tabuleiro
      const l2 = l + dl, c2 = c + dc;
      if (l2 < 0 || c2 < 0 || l2 >= N || c2 >= N) continue;
      // 3. se marcas[l2][c2] for 2, responda true
      if (marcas[l2][c2] === 2) return true;
    }
  }
  return false;
}

const teste = [
  [2, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 2],
  [0, 0, 0, 0]
];
console.log(encosta(teste, 1, 1), encosta(teste, 1, 2), encosta(teste, 3, 3));
` } },
      { t: "quiz", leitura: true, q: "Para a casa do canto (0, 0), quantas vizinhas existem dentro do tabuleiro?", cod: `if (l2 < 0 || c2 < 0 || l2 >= N || c2 >= N) continue;`, ops: ["3", "8", "5"], certa: 0, exp: "Só (0, 1), (1, 0) e (1, 1). As outras cinco caem fora e são puladas pelo continue." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u8-l6", titulo: "Conferir a solução", minutos: 30,
    resumo: { aluno: "Junte as regras numa função que diz se a pessoa venceu.", prof: "Composição de funções, validação completa, retorno antecipado com false." },
    objetivos: { aluno: ["Usar funções dentro de outra função", "Testar todas as regras", "Saber quando a pessoa venceu"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Venceu quando <b>todas</b> as regras valem ao mesmo tempo. Um jeito simples de escrever: procure qualquer motivo para dizer <b>não</b>. Se encontrar, devolva <code>false</code> na hora. Se passar por tudo sem encontrar, devolva <code>true</code>.</p><ol><li>Cada linha, cada coluna e cada região têm exatamente 1 personagem.</li><li>Nenhum personagem encosta em outro.</li></ol>", prof: "<p>A função usa as anteriores (já prontas na prática), o que mostra a vantagem de quebrar um problema em funções pequenas. Com N personagens, um por linha, a contagem total já fica garantida.</p>" } },
      { t: "pratica", id: "u8-p5", titulo: "Venceu?", xp: 45,
        inst: "<p>As funções das lições anteriores já estão prontas no começo do arquivo.</p>",
        arqs: { "jogo.js": `${REG4}

${FUNCOES_CONTAR}

${ENCOSTA}

// Complete: true se a grade marcas for uma solução
function resolvido(marcas) {
  // 1. para cada k de 0 até N - 1: linha k, coluna k e região k precisam ter exatamente 1

  // 2. nenhum personagem (valor 2) pode encostar em outro

  return true;
}

const solucao = [
  [0, 0, 2, 0],
  [2, 0, 0, 0],
  [0, 0, 0, 2],
  [0, 2, 0, 0]
];
console.log("venceu?", resolvido(solucao));
`, "index.html": `<p>Veja o resultado no Console, embaixo.</p>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }` },
        edit: ["jogo.js"],
        desafio: { x: "<p><code>resolvido</code> responde <code>true</code> para a solução e <code>false</code> quando falta alguém, quando uma linha, coluna ou região tem dois, ou quando dois se encostam.</p>",
          testes: [
            ["A solução certa vence", () => resolvido([[0, 0, 2, 0], [2, 0, 0, 0], [0, 0, 0, 2], [0, 2, 0, 0]]) === true],
            ["Os × não atrapalham", () => resolvido([[1, 1, 2, 1], [2, 1, 1, 1], [1, 0, 0, 2], [0, 2, 1, 0]]) === true],
            ["Faltando alguém não vence", () => resolvido([[0, 0, 2, 0], [2, 0, 0, 0], [0, 0, 0, 2], [0, 0, 0, 0]]) === false],
            ["Tabuleiro vazio não vence", () => resolvido([[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]) === false],
            ["Dois na mesma região não vence", () => resolvido([[2, 0, 0, 0], [0, 0, 2, 0], [0, 0, 0, 0], [0, 0, 0, 0]]) === false],
            ["Dois se encostando não vence", () => resolvido([[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]].map((x, l) => x.map((v, c) => (l === c ? 2 : 0)))) === false],
            ["Uma linha com dois não vence", () => resolvido([[2, 0, 2, 0], [0, 0, 0, 0], [0, 0, 0, 2], [0, 2, 0, 0]]) === false]
          ], dica: "for (let k = 0; k < N; k++) { if (contarLinha(marcas, k) !== 1 || contarColuna(marcas, k) !== 1 || contarRegiao(marcas, k) !== 1) return false; } Depois, dois laços: se marcas[l][c] === 2 && encosta(marcas, l, c), return false;" },
        solucao: { "jogo.js": `${REG4}

${FUNCOES_CONTAR}

${ENCOSTA}

// Complete: true se a grade marcas for uma solução
function resolvido(marcas) {
  // 1. para cada k de 0 até N - 1: linha k, coluna k e região k precisam ter exatamente 1
  for (let k = 0; k < N; k++) {
    if (contarLinha(marcas, k) !== 1 || contarColuna(marcas, k) !== 1 || contarRegiao(marcas, k) !== 1) return false;
  }
  // 2. nenhum personagem (valor 2) pode encostar em outro
  for (let l = 0; l < N; l++) {
    for (let c = 0; c < N; c++) {
      if (marcas[l][c] === 2 && encosta(marcas, l, c)) return false;
    }
  }
  return true;
}

const solucao = [
  [0, 0, 2, 0],
  [2, 0, 0, 0],
  [0, 0, 0, 2],
  [0, 2, 0, 0]
];
console.log("venceu?", resolvido(solucao));
` } },
      { t: "quiz", q: "Com a região 3 tendo uma casa só (linha 3, coluna 1), o que se pode concluir logo no começo?", ops: ["O personagem da região 3 tem que ficar nessa casa", "Essa casa nunca pode ter personagem", "A região 3 pode ficar sem personagem"], certa: 0, exp: "Toda região precisa de um. Se ela tem uma casa só, o personagem vai ali. O jogo real usa raciocínios assim para garantir que toda fase se resolve sem chute." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u8-l7", titulo: "Como o jogo inventa fases", minutos: 35,
    resumo: { aluno: "Tentar, avançar e voltar atrás: o segredo do gerador de fases.", prof: "Recursão com retrocesso (backtracking) para posicionar N peças sem conflito; noção de semente e unicidade de solução." },
    objetivos: { aluno: ["Entender a ideia de tentar e voltar atrás", "Ler uma função que chama a si mesma", "Completar a regra que falta no gerador"] },
    blocos: [
      { t: "nota", tipo: "atencao", titulo: "Desafio extra", x: "<p>Esta é a lição mais difícil da unidade. Se travar, siga para o projeto e volte aqui depois: o projeto não depende dela.</p>" },
      { t: "txt", x: { aluno: "<p>O jogo real cria fases novas sozinho. O primeiro passo é escolher onde ficam os personagens: uma coluna para cada linha, sem repetir coluna e sem encostar. Ele faz assim, como quem procura a saída de um labirinto:</p><ol><li>Na linha 0, tenta a primeira coluna que serve.</li><li>Vai para a linha 1 e tenta uma coluna que não repete e não encosta na de cima.</li><li>Se numa linha nenhuma coluna serve, <b>volta</b> para a linha anterior e tenta a próxima coluna dela.</li><li>Quando chega depois da última linha, achou!</li></ol><p>Na programação, isso se chama <b>retrocesso</b>. A função <code>tentar(l)</code> cuida de uma linha e chama <code>tentar(l + 1)</code> para a próxima: uma função que chama a si mesma.</p>", prof: "<p>Backtracking recursivo, como em naometoque/js/gerador.js (função posicoes). Depois de posicionar, o jogo real faz as regiões crescerem a partir de cada personagem e ajusta até a solução ser única (contar() conta soluções e para em 2). Vale desenhar a árvore de tentativas no quadro com N = 4.</p>" } },
      { t: "pratica", id: "u8-p6", titulo: "Complete o gerador", xp: 45,
        inst: "<p>Falta só a regra que manda pular uma coluna. O resto do gerador está pronto.</p>",
        arqs: { "jogo.js": `// p[l] é a coluna do personagem da linha l
function posicoes(N) {
  const p = [];
  const usada = Array(N).fill(false);

  function tentar(l) {
    if (l === N) return true;                 // passou da última linha: achou!
    for (let c = 0; c < N; c++) {
      // Complete: pule a coluna c (continue) se ela já foi usada,
      // ou se encosta na coluna da linha de cima (diferença menor que 2)

      usada[c] = true; p[l] = c;              // tenta a coluna c
      if (tentar(l + 1)) return true;         // deu certo até o fim
      usada[c] = false;                       // não deu: volta atrás
    }
    return false;
  }

  return tentar(0) ? p : null;
}

console.log(posicoes(4), posicoes(5), posicoes(6));
`, "index.html": `<p>Veja o resultado no Console, embaixo.</p>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }` },
        edit: ["jogo.js"],
        desafio: { x: "<p>Para N de 4 a 8, <code>posicoes(N)</code> devolve N colunas diferentes, sem duas linhas seguidas em colunas vizinhas.</p>",
          testes: [
            ["Devolve uma coluna para cada linha", () => [4, 5, 6].every(N => { const p = posicoes(N); return Array.isArray(p) && p.length === N; })],
            ["Nenhuma coluna se repete", () => [4, 5, 6, 7, 8].every(N => new Set(posicoes(N)).size === N)],
            ["Linhas seguidas não se encostam", () => [4, 5, 6, 7, 8].every(N => { const p = posicoes(N); return p.every((c, l) => l === 0 || Math.abs(p[l - 1] - c) >= 2); })],
            ["Com N = 3 é impossível (devolve null)", () => posicoes(3) === null]
          ], dica: "if (usada[c] || (l > 0 && Math.abs(p[l - 1] - c) < 2)) continue;" },
        solucao: { "jogo.js": `// p[l] é a coluna do personagem da linha l
function posicoes(N) {
  const p = [];
  const usada = Array(N).fill(false);

  function tentar(l) {
    if (l === N) return true;                 // passou da última linha: achou!
    for (let c = 0; c < N; c++) {
      // Complete: pule a coluna c (continue) se ela já foi usada,
      // ou se encosta na coluna da linha de cima (diferença menor que 2)
      if (usada[c] || (l > 0 && Math.abs(p[l - 1] - c) < 2)) continue;
      usada[c] = true; p[l] = c;              // tenta a coluna c
      if (tentar(l + 1)) return true;         // deu certo até o fim
      usada[c] = false;                       // não deu: volta atrás
    }
    return false;
  }

  return tentar(0) ? p : null;
}

console.log(posicoes(4), posicoes(5), posicoes(6));
` } },
      { t: "quiz", q: "Por que o gerador precisa \"voltar atrás\"?", ops: ["Porque uma escolha que parecia boa pode deixar uma linha de baixo sem nenhuma coluna possível", "Porque o computador esquece as escolhas que fez nas linhas de cima", "Porque cada linha precisa ser testada duas vezes para dar certo"], certa: 0, exp: "Às vezes só se descobre lá embaixo que uma escolha antiga não funciona. Aí desfaz e tenta outra." },
      { t: "nota", tipo: "curio", x: "<p>No jogo real, todo mundo que joga a fase 12 recebe o mesmo desafio. É que o sorteio usa uma <b>semente</b>: um número que faz o sorteio sair sempre igual. Fase 12, semente 12, mesmo tabuleiro.</p>" }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u8-l8", titulo: "Projeto: o seu Não me Toque!", minutos: 50,
    resumo: { aluno: "Monte um desafio 5 × 5 completo, que avisa quando você vence. Com menos receita.", prof: "Projeto integrador com andaime reduzido: desenho, estado, interação e validação." },
    objetivos: { aluno: ["Organizar o jogo a partir de um plano", "Reaproveitar as funções das lições", "Personalizar e testar com colegas"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>O tabuleiro 5 × 5 deste projeto foi criado pelo gerador do jogo real e tem uma solução só. Desta vez o arquivo traz apenas os dados e o plano. Reaproveite o que você escreveu nas lições 2 a 6.</p>", prof: "<p>O tabuleiro (semente 11, N = 5) foi produzido por naometoque/js/gerador.js e tem solução única. As verificações conferem o comportamento: desenho, ciclo de cliques e detecção de vitória.</p>" } },
      { t: "mapa", arquivo: "jogo.js", intro: "Um jeito de organizar:", partes: [["REG, CORES, N", "os dados do desafio"], ["desenhar", "lição 2", true], ["marcas e pintar", "lição 3", true], ["contar e encosta", "lições 4 e 5", true], ["resolvido", "lição 6", true], ["clique", "avança a casa, pinta e confere a vitória", true]] },
      { t: "pratica", id: "u8-p7", titulo: "Não me Toque! de Macacu", xp: 80,
        inst: "<p>Um toque: ×. Dois: a Lontrilha. Três: vazia.</p>",
        arqs: { "jogo.js": `const REG = [
  [3, 3, 3, 0, 1],
  [3, 3, 3, 0, 1],
  [3, 3, 1, 1, 1],
  [4, 4, 4, 1, 1],
  [4, 4, 2, 1, 1]
];
const N = REG.length;
${CORES}
const msg = document.querySelector("#msg");

// Plano:
// 1. Desenhe o tabuleiro em #tab: uma .casa para cada casa, com data-l, data-c e a cor da região
// 2. Crie a grade marcas (tudo 0) e a função pintar(casa): "" / "×" / a Lontrilha (img/lontrilha.png)
// 3. Ao clicar numa casa: avance 0 → 1 → 2 → 0 e pinte
// 4. Depois de cada clique, confira as regras; se venceu, escreva em #msg: Você venceu!
`, "index.html": `<div id="tab" style="--n: 5"></div>
<p id="msg">Um personagem por linha, coluna e cor, sem encostar.</p>`, "estilo.css": TAB_CSS },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. 25 casas, com linha, coluna e cor.<br>2. Os cliques fazem o ciclo vazia → × → Lontrilha → vazia.<br>3. Personagens em posições erradas não vencem.<br>4. Com a solução, aparece <b>Você venceu!</b>.</p>",
          testes: [
            ["25 casas com linha e coluna", d => { const cs = [...d.querySelectorAll("#tab .casa")]; return cs.length === 25 && new Set(cs.map(x => x.dataset.l + "," + x.dataset.c)).size === 25; }],
            ["As casas têm a cor da região", d => { const w = d.defaultView, t = d.createElement("div"); d.body.appendChild(t); const ok = [...d.querySelectorAll("#tab .casa")].every(x => { t.style.background = CORES[REG[x.dataset.l][x.dataset.c]]; return w.getComputedStyle(t).backgroundColor === w.getComputedStyle(x).backgroundColor; }); t.remove(); return ok; }],
            ["O ciclo dos cliques funciona", d => { const x = d.querySelector('.casa[data-l="2"][data-c="2"]'); x.click(); const a = x.textContent.trim() === "×"; x.click(); const b = !!x.querySelector("img"); x.click(); const c = x.textContent.trim() === "" && !x.querySelector("img"); return a && b && c; }],
            ["Posições erradas não vencem", d => { const pos = [[0, 0], [1, 2], [2, 4], [3, 1], [4, 3]]; for (const [l, c] of pos) { const x = d.querySelector(`.casa[data-l="${l}"][data-c="${c}"]`); x.click(); x.click(); } const venceu = /venceu/i.test(d.querySelector("#msg").textContent); for (const [l, c] of pos) d.querySelector(`.casa[data-l="${l}"][data-c="${c}"]`).click(); return !venceu; }],
            ["A solução vence", d => { const sol = [3, 1, 4, 0, 2]; sol.forEach((c, l) => { const x = d.querySelector(`.casa[data-l="${l}"][data-c="${c}"]`); x.click(); x.click(); }); return /venceu/i.test(d.querySelector("#msg").textContent); }]
          ], dica: "Copie o desenho da lição 2, o pintar da lição 3 e as funções das lições 4, 5 e 6. No fim do clique: if (resolvido(marcas)) msg.textContent = \"Você venceu!\";" },
        solucao: { "jogo.js": `const REG = [
  [3, 3, 3, 0, 1],
  [3, 3, 3, 0, 1],
  [3, 3, 1, 1, 1],
  [4, 4, 4, 1, 1],
  [4, 4, 2, 1, 1]
];
const N = REG.length;
${CORES}
const msg = document.querySelector("#msg");

// Plano:
// 1. Desenhe o tabuleiro em #tab: uma .casa para cada casa, com data-l, data-c e a cor da região
${DESENHAR}

// 2. Crie a grade marcas (tudo 0) e a função pintar(casa): "" / "×" / a Lontrilha (img/lontrilha.png)
const marcas = REG.map(linha => linha.map(() => 0));
function pintar(casa) {
  const m = marcas[+casa.dataset.l][+casa.dataset.c];
  if (m === 0) casa.innerHTML = "";
  if (m === 1) casa.textContent = "×";
  if (m === 2) casa.innerHTML = '<img src="img/lontrilha.png" alt="Lontrilha">';
}

${FUNCOES_CONTAR}

${ENCOSTA}

function resolvido(marcas) {
  for (let k = 0; k < N; k++) {
    if (contarLinha(marcas, k) !== 1 || contarColuna(marcas, k) !== 1 || contarRegiao(marcas, k) !== 1) return false;
  }
  for (let l = 0; l < N; l++) {
    for (let c = 0; c < N; c++) {
      if (marcas[l][c] === 2 && encosta(marcas, l, c)) return false;
    }
  }
  return true;
}

// 3. Ao clicar numa casa: avance 0 → 1 → 2 → 0 e pinte
// 4. Depois de cada clique, confira as regras; se venceu, escreva em #msg: Você venceu!
tab.addEventListener("click", (e) => {
  const casa = e.target.closest(".casa");
  if (!casa) return;
  const l = +casa.dataset.l, c = +casa.dataset.c;
  marcas[l][c] = (marcas[l][c] + 1) % 3;
  pintar(casa);
  if (resolvido(marcas)) msg.textContent = "Você venceu!";
});
` } },
      { t: "h", x: "Deixe com a sua cara" },
      { t: "txt", x: { aluno: "<p>Ideias para personalizar:</p><ul><li>trocar a Lontrilha por um personagem dos geossistemas (<code>img/hidrosfera.png</code>, <code>img/litosfera.png</code>, <code>img/atmosfera.png</code>, <code>img/pirosfera.png</code>);</li><li>pintar de vermelho a casa que quebra uma regra, usando <code>encosta</code> e os contadores;</li><li>contar o tempo até vencer (Unidade 3);</li><li>inventar o seu próprio tabuleiro 5 × 5 e testar se tem solução, usando <code>resolvido</code>.</li></ul>", prof: "<p>Para avançados: transformar REG numa lista de fases e passar de fase ao vencer; ou usar posicoes() da lição 7 como começo de um gerador próprio. Diário de bordo como evidência de processo.</p>" } },
      { t: "conf", id: "u8-proj", x: "Testei o meu Não me Toque! com um colega e fiz pelo menos uma personalização", xp: 30 },
      { t: "h", x: "Desafio aberto: Um jogo de lógica novo" },
      { t: "txt", x: { aluno: "<p>Invente uma regra nova sobre a grade (por exemplo: dois iguais não podem ficar na mesma diagonal, ou um número diz quantos vizinhos há) e faça o jogo conferir a solução. Aqui não há correção automática: quem confere é você, com a lista abaixo, e alguém que teste o seu jogo.</p>", prof: "<p>Desafio sem testes automáticos, para treinar autonomia. Avalie pela lista de critérios e pela conversa com o estudante sobre as escolhas que ele fez.</p>" } },
      { t: "tab", cab: ["Critério", "Como conferir"], linhas: [["A regra está escrita na tela, em linguagem simples", "Teste e marque se está ok"], ["O jogo confere a solução sozinho", "Teste e marque se está ok"], ["Existe pelo menos uma fase que dá para resolver", "Teste e marque se está ok"], ["Uma colega resolveu a sua fase", "Teste e marque se está ok"]] },
      { t: "conf", id: "conf-u8-aberto", x: "Fiz o desafio aberto e conferi todos os critérios", xp: 40 }
    ] }
  ]
});
})();
