/* Unidade 10 · Dados do município (Patrimônios e Participa, Macacu!) — parte 2: Mais jogos do Atlas */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const LERCSV = `function lerCSV(texto) {
  const linhas = texto.trim().split("\\n");
  const cab = linhas[0].split(",");
  return linhas.slice(1).map(l => {
    const v = l.split(",");
    const obj = {};
    cab.forEach((c, i) => { obj[c.trim()] = (v[i] || "").trim(); });
    return obj;
  });
}`;
const CARREGAR = `async function carregar(url) {
  const msg = document.querySelector("#msg");
  msg.textContent = "Carregando...";
  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error("arquivo não encontrado");
    const lista = lerCSV(await resp.text());
    msg.textContent = lista.length + " lugares carregados.";
    return lista;
  } catch (e) {
    msg.textContent = "Não foi possível carregar os dados.";
    return [];
  }
}`;
const CATEG = `const CATEGORIAS = {
  aguas: { nome: "Cachoeiras, poços e balneários", cor: "#3b8fd8" },
  historico: { nome: "Histórico e religioso", cor: "#c0612b" },
  cenica: { nome: "Picos e mirantes", cor: "#7a6a5a" },
  ambiental: { nome: "Parques e natureza", cor: "#3a9b5c" },
  lazer: { nome: "Praças e lazer", cor: "#c9a227" },
  aventura: { nome: "Esporte e aventura", cor: "#6aa02a" },
  engenho: { nome: "Engenhos de farinha", cor: "#8a5a2b" }
};`;
const SEM = `const sem = t => String(t).toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "");   // tira acentos e maiúsculas`;
const FILTRAR = `function filtrar(lista, cat, busca) {
  return lista.filter(p =>
    (cat === "todas" || p.categoria === cat) &&
    (sem(p.nome).includes(sem(busca)) || sem(p.localidade).includes(sem(busca)))
  );
}`;
const CARTAO = `function cartao(p) {
  const c = CATEGORIAS[p.categoria] || { nome: p.categoria, cor: "#888" };
  return \`<article class="cartao" style="--c:\${c.cor}">
    \${p.foto ? \`<img src="\${p.foto}" alt="\${p.nome}">\` : ""}
    <h3>\${p.nome}</h3>
    <p>\${p.localidade} · \${c.nome}</p>
    \${p.credito ? \`<small>\${p.credito}</small>\` : ""}
  </article>\`;
}`;
const GEO = `const OESTE = -42.9265, LESTE = -42.5504, NORTE = -22.3496, SUL = -22.6961;   // as bordas do mapa
const LARG = 1000, ALT = 978;`;
const XY = `function xy(lat, lon) {
  return {
    x: (lon - OESTE) / (LESTE - OESTE) * LARG,
    y: (NORTE - lat) / (NORTE - SUL) * ALT
  };
}`;
const MAPA_HTML = `<p id="msg"></p>
<svg id="mapa" viewBox="0 0 1000 978">
  <image href="dados/contorno.svg" width="1000" height="978"></image>
  <g id="pontos"></g>
</svg>
<p id="info">Toque num ponto.</p>`;
const MAPA_CSS = `body { font-family: Montserrat, Arial, sans-serif; margin: 10px; }
#mapa { width: 100%; max-width: 460px; display: block; border: 3px solid #1d1d1b; background: #f4f8fb; }
#pontos circle { stroke: #fff; stroke-width: 4; cursor: pointer; }
#info, #msg { font-weight: 800; min-height: 1.3em; }`;
const CARTOES_CSS = `body { font-family: Montserrat, Arial, sans-serif; margin: 10px; background: #faf7f0; }
#cartoes { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px; }
.cartao { background: #fff; border: 2px solid #1d1d1b; border-top: 8px solid var(--c); padding: 8px; }
.cartao img { width: 100%; height: 100px; object-fit: cover; display: block; }
.cartao h3 { font-size: 15px; margin: 6px 0 2px; }
.cartao p { font-size: 12px; margin: 0; color: #555; }
.cartao small { display: block; font-size: 10px; color: #888; margin-top: 4px; }
#msg { font-weight: 800; }`;
const INICIO = `let lista = [];
(async () => {
  lista = await carregar("dados/patrimonios.csv");
  mostrar();
})();`;
const FONTE = "Dados: aba Patrimônios do Atlas Macacu (atlasmacacu.com.br/patrimonios), com fotos cedidas ao Atlas.";

CURSO.unidades.push({
  id: "u10", num: 10, cor: "indigo", parte: 2, tipo: "Mais jogos · Dados", titulo: "Dados do município",
  medalha: { nome: "Cartógrafo(a) de dados", sigla: "U10" },
  resumo: { aluno: "Reconstrua o mapa de Patrimônios do Atlas: leia uma planilha da internet, filtre, mostre cartões, faça um gráfico e coloque os lugares no mapa.", prof: "CSV, fetch com async/await e tratamento de erro, filter/map/join, contagem com objetos, gráfico com elementos, conversão de coordenadas geográficas em coordenadas de tela." },
  apresentacao: {
    aluno: "<p>A página <b>Patrimônios no mapa</b> do Atlas mostra 74 lugares de Cachoeiras de Macacu: cachoeiras, picos, igrejas, ruínas, praças e engenhos. Esses dados vêm de uma <b>planilha</b> que a equipe atualiza. Nesta unidade, você vai buscar essa planilha pela internet, transformar em objetos, filtrar, mostrar cartões com foto, contar por tipo e colocar cada lugar no mapa do município. No fim, faz o guia de lugares da sua turma.</p>",
    prof: "<p>Pré-requisitos: objetos e listas (Unidade 2), mapas em SVG (Unidade 3) e a ideia de site pela planilha (Unidade 6). Conceitos novos: formato CSV, requisições com fetch, programação assíncrona com async/await, tratamento de falhas de rede, métodos de lista (filter, map, join), contagem com objeto, gráfico de barras com elementos HTML e projeção linear de latitude e longitude. Os dados são reais, da aba Patrimônios do Atlas. Duração sugerida: 8 aulas.</p>"
  },
  fechamento: {
    pontos: ["CSV é uma planilha em texto: uma linha por registro, valores separados por vírgula, primeira linha com os nomes das colunas.", "fetch busca um arquivo na internet. Como demora, usamos await dentro de uma função async.", "A internet falha: confira resp.ok e use try/catch para avisar sem travar.", "filter escolhe, map transforma, join junta: as três juntas montam listas na página.", "Para contar por categoria, use um objeto: cont[cat] = (cont[cat] || 0) + 1.", "Latitude e longitude viram x e y com uma regra de três entre as bordas do mapa.", "Dados de verdade têm fonte: escreva de onde vieram."],
    cola: [["texto.split(\"\\n\")", "uma linha por item"], ["await fetch(url)", "busca o arquivo"], ["await resp.text()", "lê o conteúdo como texto"], ["resp.ok", "true se o arquivo veio"], ["lista.filter(p => ...)", "só os que passam no teste"], ["lista.map(p => ...).join(\"\")", "monta o HTML de todos"], ["Number(\"-22.4\")", "texto em número"], ["(lon - OESTE) / (LESTE - OESTE) * LARG", "longitude em x"]]
  },
  licoes: [
  /* ------------------------------------------------------------ */
  { id: "u10-l1", titulo: "Jogar e observar: Patrimônios no mapa", minutos: 25,
    resumo: { aluno: "Explore o mapa de patrimônios do Atlas e descubra de onde vêm os dados.", prof: "Análise da ferramenta de referência: dados, filtros, cartões e mapa." },
    objetivos: { aluno: ["Explorar a página de patrimônios", "Separar dados e apresentação", "Relembrar o que você vai usar"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Abra <b>atlasmacacu.com.br/patrimonios</b>. Use os botões de tipo (cachoeiras, histórico, picos...), escreva o nome de um lugar na busca e toque nos pontos do mapa. Depois, conheça o <b>Participa, Macacu!</b> (atlasmacacu.com.br/participa), onde estudantes registram lugares em saídas de campo.</p>", prof: "<p>As duas ferramentas leem dados de planilhas e de arquivos JSON. A aba Patrimônios é alimentada pela equipe e por fotos enviadas pela comunidade. Vale mostrar que o mesmo dado aparece de três jeitos: lista, cartão e ponto no mapa.</p>" } },
      { t: "img", src: "img/patr-jogo.jpg", alt: "A página Patrimônios no mapa: botões de tipos à esquerda, com a quantidade de cada um, e o mapa do município com os pontos coloridos", leg: "Patrimônios no mapa: os botões de tipo, a lista e os pontos no mapa vêm todos da mesma planilha." },
      { t: "tab", cab: ["O que você vê", "O que o programa faz", "Lição"], linhas: [
        ["Os dados de cada lugar", "Lê uma planilha em formato CSV", "2"],
        ["A página carrega os lugares", "Busca o arquivo na internet com fetch", "3"],
        ["Os botões de tipo e a busca", "Filtra a lista", "4"],
        ["Os cartões com foto", "Monta um HTML para cada lugar", "5"],
        ["Quantos lugares de cada tipo", "Conta e desenha um gráfico", "6"],
        ["Os pontos no mapa", "Transforma latitude e longitude em x e y", "7"],
        ["Tudo junto, com os seus dados", "Projeto: o guia da turma", "8"]] },
      { t: "nota", tipo: "dica", titulo: "Relembre", x: "<p>Nesta unidade você vai usar: <a href=\"#u2-l8\">objetos</a>, <a href=\"#u2-l2\">listas</a>, <a href=\"#u2-funcoes\">funções</a>, <a href=\"#u3-l3\">dos dados ao mapa</a> (SVG), <a href=\"#u3-l4\">clicar no mapa</a> e <a href=\"#u6-l4\">o site que a equipe muda pela planilha</a>.</p>" },
      { t: "quiz", q: "Na página de patrimônios, de onde vêm os nomes, as fotos e as posições dos lugares?", ops: ["De uma planilha de dados que o programa lê", "Estão escritos um por um no HTML da página", "O mapa descobre sozinho pelas fotos"], certa: 0, exp: "Os dados ficam separados do código. Para pôr um lugar novo, a equipe só acrescenta uma linha na planilha." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u10-l2", titulo: "CSV: a planilha em texto", minutos: 30,
    resumo: { aluno: "Transforme as linhas de uma planilha em objetos que o programa entende.", prof: "Formato CSV; split em linhas e colunas; cabeçalho como chaves; criação de objetos." },
    objetivos: { aluno: ["Entender o formato CSV", "Separar linhas e colunas com split", "Transformar cada linha num objeto"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Uma planilha pode ser salva como <b>CSV</b> (valores separados por vírgula): um texto em que cada linha é uma linha da planilha, e as colunas são separadas por vírgulas. A primeira linha tem os nomes das colunas.</p>", prof: "<p>O CSV real pode ter vírgulas dentro de aspas (\"Rua A, 10\"). Nossos dados foram preparados sem vírgulas nos valores, para o split simples funcionar. Em projetos maiores, usa-se uma biblioteca que entende aspas.</p>" } },
      { t: "cod", lang: "text", x: `id,nome,categoria,localidade
n25,Pedra do Colégio,cenica,Sede
n10,Cachoeira de São Joaquim,aguas,São Joaquim` },
      { t: "txt", x: { aluno: "<p>Para o programa, o melhor é transformar cada linha num <b>objeto</b>, usando os nomes do cabeçalho como chaves: <code>{ id: \"n25\", nome: \"Pedra do Colégio\", categoria: \"cenica\", localidade: \"Sede\" }</code>. Os passos: separar o texto em linhas (<code>split(\"\\n\")</code>), separar o cabeçalho em nomes (<code>split(\",\")</code>) e, para cada outra linha, juntar nome e valor.</p>" } },
      { t: "pratica", id: "u10-p1", titulo: "Ler o CSV", xp: 45,
        inst: "<p>Complete <code>lerCSV</code>. O resultado aparece no Console e numa tabela.</p>",
        arqs: { "dados.js": `const CSV = \`id,nome,categoria,localidade
n25,Pedra do Colégio,cenica,Sede
n10,Cachoeira de São Joaquim,aguas,São Joaquim
n22,Lagoa Azul,aguas,Santa Fé
h26,Casarão de Japuíba,historico,Japuíba\`;

// Devolva uma lista de objetos, um por linha (sem o cabeçalho).
// 1. linhas = texto.trim().split("\\n")
// 2. cab = a primeira linha separada por vírgula
// 3. para cada outra linha: separe por vírgula e monte um objeto { [cab[i]]: valor[i] }
function lerCSV(texto) {

}

const lista = lerCSV(CSV);
console.log(lista);
document.querySelector("#tab").innerHTML = lista.map(p => \`<tr><td>\${p.nome}</td><td>\${p.localidade}</td></tr>\`).join("");
`, "index.html": `<table><thead><tr><th>Lugar</th><th>Localidade</th></tr></thead><tbody id="tab"></tbody></table>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }
table { border-collapse: collapse; } td, th { border: 1px solid #999; padding: 4px 8px; }` },
        edit: ["dados.js"],
        desafio: { x: "<p>1. <code>lerCSV(CSV)</code> devolve 4 objetos.<br>2. Cada objeto tem as chaves do cabeçalho.<br>3. Funciona com outro CSV, de outras colunas.</p>",
          testes: [
            ["4 objetos", () => Array.isArray(lerCSV(CSV)) && lerCSV(CSV).length === 4],
            ["As chaves vêm do cabeçalho", () => { const p = lerCSV(CSV)[0]; return p.id === "n25" && p.nome === "Pedra do Colégio" && p.categoria === "cenica" && p.localidade === "Sede"; }],
            ["A última linha também entra", () => lerCSV(CSV)[3].nome === "Casarão de Japuíba"],
            ["Funciona com outras colunas", () => { const r = lerCSV("mes,chuva\njan,177\nfev,200\n"); return r.length === 2 && r[1].mes === "fev" && r[1].chuva === "200"; }],
            ["A tabela foi montada", d => d.querySelectorAll("#tab tr").length === 4]
          ], dica: "const linhas = texto.trim().split(\"\\n\"); const cab = linhas[0].split(\",\"); return linhas.slice(1).map(l => { const v = l.split(\",\"); const obj = {}; cab.forEach((c, i) => { obj[c] = v[i]; }); return obj; });" },
        solucao: { "dados.js": `const CSV = \`id,nome,categoria,localidade
n25,Pedra do Colégio,cenica,Sede
n10,Cachoeira de São Joaquim,aguas,São Joaquim
n22,Lagoa Azul,aguas,Santa Fé
h26,Casarão de Japuíba,historico,Japuíba\`;

// Devolva uma lista de objetos, um por linha (sem o cabeçalho).
// 1. linhas = texto.trim().split("\\n")
// 2. cab = a primeira linha separada por vírgula
// 3. para cada outra linha: separe por vírgula e monte um objeto { [cab[i]]: valor[i] }
${LERCSV}

const lista = lerCSV(CSV);
console.log(lista);
document.querySelector("#tab").innerHTML = lista.map(p => \`<tr><td>\${p.nome}</td><td>\${p.localidade}</td></tr>\`).join("");
` } },
      { t: "nota", tipo: "curio", x: "<p>A equipe do Atlas publica as abas da planilha Google como CSV (Arquivo › Compartilhar › Publicar na Web). Assim, quem não programa atualiza o site só mexendo na planilha.</p>" },
      { t: "quiz", leitura: true, q: "O que <code>r[0].b</code> vale?", cod: `const r = lerCSV("a,b,c\\n1,2,3");`, ops: ["\"2\"", "2", "\"b\""], certa: 0, exp: "O cabeçalho dá as chaves a, b, c; a linha dá os valores. Tudo que vem do CSV é texto: \"2\", com aspas." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u10-l3", titulo: "Buscar os dados com fetch", minutos: 30,
    resumo: { aluno: "Busque o arquivo de patrimônios pela internet, espere a resposta e avise se der errado.", prof: "fetch, Promise, async/await, resp.ok, try/catch, feedback de carregamento." },
    objetivos: { aluno: ["Buscar um arquivo com fetch", "Esperar com async e await", "Avisar quando a internet falha"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Os 74 patrimônios estão num arquivo, <code>dados/patrimonios.csv</code>. Para trazê-lo, usamos <code>fetch</code>. Buscar na internet <b>demora</b>: o programa não pode ficar parado esperando. Por isso, a busca fica dentro de uma função <code>async</code>, e a palavra <code>await</code> diz: \"espere esta parte terminar e depois continue\".</p>", prof: "<p>fetch devolve uma Promise. await suspende só a função async, não a página: os cliques e o desenho continuam. Conferir resp.ok é importante porque fetch só lança erro quando não há rede; um arquivo inexistente (404) chega como resposta normal com ok = false.</p>" } },
      { t: "cod", lang: "js", x: `async function carregar(url) {
  const resp = await fetch(url);          // espera a resposta chegar
  const texto = await resp.text();        // espera o conteúdo
  return lerCSV(texto);
}` },
      { t: "nota", tipo: "atencao", x: "<p>A internet falha: o arquivo pode não existir, a rede pode cair. Confira <code>resp.ok</code> e coloque tudo dentro de <code>try { } catch (e) { }</code>, mostrando uma mensagem amigável em vez de deixar a página em branco.</p>" },
      { t: "pratica", id: "u10-p2", titulo: "Carregar os patrimônios", xp: 45,
        inst: "<p>Complete <code>carregar</code>. O programa chama a função logo no começo.</p>",
        arqs: { "dados.js": `${LERCSV}

// 1. Mostre "Carregando..." em #msg
// 2. Dentro de try: resp = await fetch(url); se !resp.ok, lance um erro (throw new Error("...")).
//    lista = lerCSV(await resp.text()); mostre "74 lugares carregados." (use lista.length) e devolva a lista
// 3. No catch: mostre "Não foi possível carregar os dados." e devolva []
async function carregar(url) {

}

let lista = [];
(async () => {
  lista = await carregar("dados/patrimonios.csv");
  document.querySelector("#nomes").innerHTML = lista.map(p => \`<li>\${p.nome}</li>\`).join("");
})();
`, "index.html": `<p id="msg"></p>
<ol id="nomes"></ol>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 12px; }
#msg { font-weight: 800; }` },
        edit: ["dados.js"],
        desafio: { x: "<p>1. A lista chega com os 74 lugares.<br>2. #msg mostra quantos lugares vieram.<br>3. Com um arquivo que não existe, a função devolve [] e avisa.</p>",
          testes: [
            ["Os 74 lugares chegaram", () => (window.__c = esperar(() => lista.length === 74, 5000))],
            ["#msg mostra a quantidade", d => (window.__c || Promise.resolve(false)).then(ok => ok && d.querySelector("#msg").textContent.includes("74"))],
            ["Os objetos têm as colunas", () => (window.__c || Promise.resolve(false)).then(ok => ok && lista[0].nome === "Ruína do Aqueduto" && lista[0].categoria === "historico" && "lat" in lista[0])],
            ["Arquivo que não existe: [] e aviso", d => (window.__c || Promise.resolve(false)).then(async ok => { await dormir(60); const r = await carregar(new URL("dados/nao-existe.csv", parent.location.href).href); return Array.isArray(r) && r.length === 0 && /não/i.test(d.querySelector("#msg").textContent); })]
          ], dica: "const msg = document.querySelector(\"#msg\"); msg.textContent = \"Carregando...\"; try { const resp = await fetch(url); if (!resp.ok) throw new Error(\"não achei\"); const lista = lerCSV(await resp.text()); msg.textContent = lista.length + \" lugares carregados.\"; return lista; } catch (e) { msg.textContent = \"Não foi possível carregar os dados.\"; return []; }" },
        solucao: { "dados.js": `${LERCSV}

// 1. Mostre "Carregando..." em #msg
// 2. Dentro de try: resp = await fetch(url); se !resp.ok, lance um erro (throw new Error("...")).
//    lista = lerCSV(await resp.text()); mostre "74 lugares carregados." (use lista.length) e devolva a lista
// 3. No catch: mostre "Não foi possível carregar os dados." e devolva []
${CARREGAR}

let lista = [];
(async () => {
  lista = await carregar("dados/patrimonios.csv");
  document.querySelector("#nomes").innerHTML = lista.map(p => \`<li>\${p.nome}</li>\`).join("");
})();
` } },
      { t: "quiz", leitura: true, q: "Em que ordem as mensagens aparecem no Console?", cod: `async function f() {
  console.log("A");
  await fetch("dados/patrimonios.csv");
  console.log("C");
}
f();
console.log("B");`, ops: ["A, B, C", "A, C, B", "B, A, C"], certa: 0, exp: "f começa e escreve A; no await, f espera, e o resto do programa segue (B). Quando o arquivo chega, f continua (C)." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u10-l4", titulo: "Filtrar e buscar", minutos: 30,
    resumo: { aluno: "Crie botões de tipo e uma busca por nome ou localidade.", prof: "Array.filter com condições combinadas; normalização de texto; botões gerados a partir de um objeto." },
    objetivos: { aluno: ["Filtrar a lista com filter", "Combinar tipo e busca", "Buscar sem ligar para acentos e maiúsculas"] },
    blocos: [
      { t: "txt", x: { aluno: "<p><code>lista.filter(p => condição)</code> devolve uma lista nova, só com os itens em que a condição é verdadeira. Para o tipo: <code>p.categoria === cat</code>. Para a busca: o nome inclui o que a pessoa digitou? Para \"são joaquim\" achar \"São Joaquim\", comparamos os dois textos sem acentos e em minúsculas, com a função <code>sem</code>, que já vem pronta.</p>", prof: "<p>A função sem usa normalize(\"NFD\"), que separa cada letra do seu acento, e um replace que apaga os acentos. Vale mostrar no Console: sem(\"Japuíba\") → \"japuiba\".</p>" } },
      { t: "pratica", id: "u10-p3", titulo: "Tipos e busca", xp: 45,
        inst: "<p>Complete <code>filtrar</code> e os botões. A lista mostra o resultado.</p>",
        arqs: { "dados.js": `${LERCSV}
${CARREGAR}
${CATEG}
${SEM}

// 1. Devolva só os lugares do tipo cat (ou todos, se cat === "todas")
//    cujo nome OU localidade incluam a busca (compare usando sem()).
function filtrar(lista, cat, busca) {

}

let cat = "todas";
function mostrar() {
  const r = filtrar(lista, cat, document.querySelector("#busca").value);
  document.querySelector("#lista").innerHTML = r.map(p => \`<li>\${p.nome} <small>\${p.localidade}</small></li>\`).join("");
  document.querySelector("#total").textContent = r.length + " lugares";
}

// 2. Crie em #tipos um <button data-cat="..."> para cada chave de CATEGORIAS (com o nome dela),
//    e ligue: tocar num botão muda cat e chama mostrar(). O botão "Todos" já existe.


document.querySelector("#tipos").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  cat = b.dataset.cat;
  mostrar();
});
document.querySelector("#busca").addEventListener("input", mostrar);
${INICIO}
`, "index.html": `<p id="msg"></p>
<div id="tipos"><button data-cat="todas">Todos</button></div>
<p><input id="busca" placeholder="Buscar lugar ou localidade"> <b id="total"></b></p>
<ul id="lista"></ul>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 10px; }
#tipos { display: flex; flex-wrap: wrap; gap: 6px; }
#tipos button { border: 2px solid #1d1d1b; background: #fff; border-radius: 16px; padding: 5px 10px; font: inherit; font-size: 13px; }
#busca { padding: 6px; width: 220px; }` },
        edit: ["dados.js"],
        desafio: { x: "<p>1. <code>filtrar</code> separa por tipo e pela busca, sem ligar para acentos.<br>2. Há um botão para cada tipo.<br>3. Tocar num tipo mostra só ele (são 35 cachoeiras, poços e balneários).</p>",
          testes: [
            ["Filtra pelo tipo", () => { const L = [{ nome: "A", categoria: "aguas", localidade: "Sede" }, { nome: "B", categoria: "historico", localidade: "Sede" }]; return filtrar(L, "aguas", "").length === 1 && filtrar(L, "todas", "").length === 2; }],
            ["Busca no nome e na localidade, sem acentos", () => { const L = [{ nome: "Poço Verde", categoria: "aguas", localidade: "Japuíba" }, { nome: "Igreja", categoria: "historico", localidade: "Sede" }]; return filtrar(L, "todas", "japuiba").length === 1 && filtrar(L, "todas", "POCO").length === 1 && filtrar(L, "aguas", "igreja").length === 0; }],
            ["Um botão para cada tipo", d => Object.keys(CATEGORIAS).every(k => d.querySelector(`#tipos button[data-cat="${k}"]`))],
            ["Tocar em Cachoeiras mostra 35", d => esperar(() => lista.length === 74, 5000).then(ok => { if (!ok) return false; d.querySelector('#tipos button[data-cat="aguas"]').click(); return d.querySelectorAll("#lista li").length === 35; })]
          ], dica: "filtrar: return lista.filter(p => (cat === \"todas\" || p.categoria === cat) && (sem(p.nome).includes(sem(busca)) || sem(p.localidade).includes(sem(busca)))); botões: for (const k in CATEGORIAS) { const b = document.createElement(\"button\"); b.dataset.cat = k; b.textContent = CATEGORIAS[k].nome; ... }" },
        solucao: { "dados.js": `${LERCSV}
${CARREGAR}
${CATEG}
${SEM}

// 1. Devolva só os lugares do tipo cat (ou todos, se cat === "todas")
//    cujo nome OU localidade incluam a busca (compare usando sem()).
${FILTRAR}

let cat = "todas";
function mostrar() {
  const r = filtrar(lista, cat, document.querySelector("#busca").value);
  document.querySelector("#lista").innerHTML = r.map(p => \`<li>\${p.nome} <small>\${p.localidade}</small></li>\`).join("");
  document.querySelector("#total").textContent = r.length + " lugares";
}

// 2. Crie em #tipos um <button data-cat="..."> para cada chave de CATEGORIAS (com o nome dela),
//    e ligue: tocar num botão muda cat e chama mostrar(). O botão "Todos" já existe.
for (const k in CATEGORIAS) {
  const b = document.createElement("button");
  b.dataset.cat = k;
  b.textContent = CATEGORIAS[k].nome;
  document.querySelector("#tipos").appendChild(b);
}

document.querySelector("#tipos").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  cat = b.dataset.cat;
  mostrar();
});
document.querySelector("#busca").addEventListener("input", mostrar);
${INICIO}
` } },
      { t: "quiz", leitura: true, q: "Quantos itens tem <code>r</code>?", cod: `const L = [3, 8, 1, 9, 4];
const r = L.filter(n => n > 3);`, ops: ["3", "2", "5"], certa: 0, exp: "Passam no teste 8, 9 e 4: três itens." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u10-l5", titulo: "Cartões com foto", minutos: 30,
    resumo: { aluno: "Monte um cartão para cada lugar, com foto, localidade, tipo e crédito da foto.", prof: "Template strings com expressões condicionais; map + join para gerar HTML; crédito de imagens." },
    objetivos: { aluno: ["Montar o HTML de um cartão com template string", "Mostrar a foto só quando existir", "Dar o crédito da foto"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Cada lugar vira um <b>cartão</b>. A função <code>cartao(p)</code> recebe um lugar e devolve um texto com HTML, usando a crase e <code>${ }</code> para encaixar os dados. Nem todo lugar tem foto: o operador <code>? :</code> escolhe entre mostrar a imagem ou nada. E toda foto tem <b>crédito</b>: quem fez e quem cedeu ao Atlas.</p>", prof: "<p>Usar innerHTML com dados é seguro aqui porque os dados são da própria equipe. Com dados digitados por desconhecidos, é preciso escapar os caracteres especiais (ou usar textContent), para evitar que alguém injete código na página. Vale citar como cuidado.</p>" } },
      { t: "cod", lang: "js", x: `const temFoto = p.foto ? \`<img src="\${p.foto}" alt="\${p.nome}">\` : "";` },
      { t: "pratica", id: "u10-p4", titulo: "Os cartões", xp: 45,
        inst: "<p>Complete <code>cartao</code>. O programa monta os cartões de todos os lugares.</p>",
        arqs: { "dados.js": `${LERCSV}
${CARREGAR}
${CATEG}

// Devolva o HTML de um cartão:
// <article class="cartao" style="--c:COR"> FOTO <h3>NOME</h3> <p>LOCALIDADE · NOME DO TIPO</p> CRÉDITO </article>
// FOTO: <img src="..." alt="NOME">, só se p.foto existir.  CRÉDITO: <small>...</small>, só se p.credito existir.
// COR e NOME DO TIPO vêm de CATEGORIAS[p.categoria].
function cartao(p) {

}

function mostrar() {
  document.querySelector("#cartoes").innerHTML = lista.map(cartao).join("");
}
${INICIO}
`, "index.html": `<p id="msg"></p>
<div id="cartoes"></div>
<p><small>${FONTE}</small></p>`, "estilo.css": CARTOES_CSS },
        edit: ["dados.js"],
        desafio: { x: "<p>1. O cartão tem o nome em h3, a localidade e o nome do tipo.<br>2. A foto aparece só quando existe.<br>3. O crédito aparece em small.<br>4. São 74 cartões.</p>",
          testes: [
            ["Nome, localidade e tipo", () => { const h = cartao({ nome: "Pedra do Colégio", categoria: "cenica", localidade: "Sede", foto: "", credito: "" }); return h.includes("<h3>Pedra do Colégio</h3>") && h.includes("Sede") && h.includes("Picos e mirantes") && h.includes("cartao"); }],
            ["Foto só quando existe", () => { const a = cartao({ nome: "X", categoria: "aguas", localidade: "Y", foto: "https://exemplo/f.webp", credito: "" }), b = cartao({ nome: "X", categoria: "aguas", localidade: "Y", foto: "", credito: "" }); return a.includes('src="https://exemplo/f.webp"') && a.includes('alt="X"') && !b.includes("<img"); }],
            ["Crédito em small", () => { const a = cartao({ nome: "X", categoria: "aguas", localidade: "Y", foto: "f.webp", credito: "Foto cedida ao Atlas" }); return a.includes("<small>Foto cedida ao Atlas</small>"); }],
            ["A cor do tipo", () => cartao({ nome: "X", categoria: "aguas", localidade: "Y", foto: "", credito: "" }).includes("#3b8fd8")],
            ["74 cartões", d => esperar(() => d.querySelectorAll("#cartoes .cartao").length === 74, 5000)]
          ], dica: "const c = CATEGORIAS[p.categoria]; return `<article class=\"cartao\" style=\"--c:${c.cor}\">${p.foto ? `<img src=\"${p.foto}\" alt=\"${p.nome}\">` : \"\"}<h3>${p.nome}</h3><p>${p.localidade} · ${c.nome}</p>${p.credito ? `<small>${p.credito}</small>` : \"\"}</article>`;" },
        solucao: { "dados.js": `${LERCSV}
${CARREGAR}
${CATEG}

// Devolva o HTML de um cartão:
// <article class="cartao" style="--c:COR"> FOTO <h3>NOME</h3> <p>LOCALIDADE · NOME DO TIPO</p> CRÉDITO </article>
// FOTO: <img src="..." alt="NOME">, só se p.foto existir.  CRÉDITO: <small>...</small>, só se p.credito existir.
// COR e NOME DO TIPO vêm de CATEGORIAS[p.categoria].
${CARTAO}

function mostrar() {
  document.querySelector("#cartoes").innerHTML = lista.map(cartao).join("");
}
${INICIO}
` } },
      { t: "quiz", leitura: true, q: "O que <code>t</code> vale se <code>p.foto</code> é <code>\"\"</code> (texto vazio)?", cod: `const t = p.foto ? "tem foto" : "sem foto";`, ops: ["\"sem foto\"", "\"tem foto\"", "\"\""], certa: 0, exp: "Texto vazio conta como falso no teste do ? :. Então vale o que vem depois dos dois-pontos." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u10-l6", titulo: "Contar e fazer um gráfico", minutos: 30,
    resumo: { aluno: "Conte quantos lugares há de cada tipo e desenhe um gráfico de barras.", prof: "Agregação com objeto contador; máximo; barras proporcionais com largura em porcentagem." },
    objetivos: { aluno: ["Contar por categoria com um objeto", "Achar o maior valor", "Desenhar barras proporcionais"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Para contar quantos lugares há de cada tipo, usamos um <b>objeto contador</b>: cada tipo é uma chave, e o valor é a contagem. Para cada lugar, somamos 1 na chave dele. Se a chave ainda não existe, ela vale <code>undefined</code>; o <code>|| 0</code> troca por zero.</p>", prof: "<p>É o padrão \"agrupar e contar\", base de tabelas dinâmicas e de consultas a bancos de dados. Com o objeto pronto, o gráfico é só proporção: a maior barra tem 100% e as outras, valor / maior × 100.</p>" } },
      { t: "cod", lang: "js", x: `const cont = {};
for (const p of lista) {
  cont[p.categoria] = (cont[p.categoria] || 0) + 1;
}
// { historico: 15, aguas: 35, ... }` },
      { t: "pratica", id: "u10-p5", titulo: "O gráfico dos tipos", xp: 45,
        inst: "<p>Complete <code>contarPor</code> e o desenho das barras.</p>",
        arqs: { "dados.js": `${LERCSV}
${CARREGAR}
${CATEG}

// 1. Devolva um objeto com quantos itens há de cada valor do campo. Ex.: contarPor(lista, "categoria")
function contarPor(lista, campo) {

}

// 2. Para cada tipo de cont: uma <div class="barra"> com o nome e o número,
//    com style.width = (valor / maior * 100) + "%" e a cor do tipo. Coloque em #grafico.
function mostrar() {
  const cont = contarPor(lista, "categoria");
  const maior = Math.max(...Object.values(cont));
  const g = document.querySelector("#grafico");
  g.innerHTML = "";

}
${INICIO}
`, "index.html": `<p id="msg"></p>
<h3>Patrimônios por tipo</h3>
<div id="grafico"></div>
<p><small>${FONTE}</small></p>`, "estilo.css": `body { font-family: Montserrat, Arial, sans-serif; margin: 10px; }
#grafico { max-width: 460px; }
.barra { color: #fff; font-size: 12px; font-weight: 700; padding: 5px 8px; margin: 4px 0; border-radius: 4px; white-space: nowrap; box-sizing: border-box; min-width: fit-content; }` },
        edit: ["dados.js"],
        desafio: { x: "<p>1. <code>contarPor</code> conta qualquer campo.<br>2. Uma barra para cada um dos 7 tipos.<br>3. A barra do tipo mais comum tem 100% de largura.</p>",
          testes: [
            ["Conta qualquer campo", () => { const c = contarPor([{ a: "x" }, { a: "y" }, { a: "x" }], "a"); return c.x === 2 && c.y === 1 && Object.keys(c).length === 2; }],
            ["Os tipos dos patrimônios", () => esperar(() => lista.length === 74, 5000).then(ok => { if (!ok) return false; const c = contarPor(lista, "categoria"); return c.aguas === 35 && c.historico === 15 && c.engenho === 2; })],
            ["7 barras", d => esperar(() => d.querySelectorAll("#grafico .barra").length === 7, 5000)],
            ["A maior barra tem 100%", d => esperar(() => [...d.querySelectorAll("#grafico .barra")].some(b => b.style.width === "100%" && b.textContent.includes("35")), 5000)]
          ], dica: "contarPor: const cont = {}; for (const p of lista) cont[p[campo]] = (cont[p[campo]] || 0) + 1; return cont; barras: for (const k in cont) { const b = document.createElement(\"div\"); b.className = \"barra\"; b.textContent = CATEGORIAS[k].nome + \": \" + cont[k]; b.style.width = (cont[k] / maior * 100) + \"%\"; b.style.background = CATEGORIAS[k].cor; g.appendChild(b); }" },
        solucao: { "dados.js": `${LERCSV}
${CARREGAR}
${CATEG}

// 1. Devolva um objeto com quantos itens há de cada valor do campo. Ex.: contarPor(lista, "categoria")
function contarPor(lista, campo) {
  const cont = {};
  for (const p of lista) cont[p[campo]] = (cont[p[campo]] || 0) + 1;
  return cont;
}

// 2. Para cada tipo de cont: uma <div class="barra"> com o nome e o número,
//    com style.width = (valor / maior * 100) + "%" e a cor do tipo. Coloque em #grafico.
function mostrar() {
  const cont = contarPor(lista, "categoria");
  const maior = Math.max(...Object.values(cont));
  const g = document.querySelector("#grafico");
  g.innerHTML = "";
  for (const k in cont) {
    const c = CATEGORIAS[k] || { nome: k, cor: "#888" };
    const b = document.createElement("div");
    b.className = "barra";
    b.textContent = c.nome + ": " + cont[k];
    b.style.width = (cont[k] / maior * 100) + "%";
    b.style.background = c.cor;
    g.appendChild(b);
  }
}
${INICIO}
` } },
      { t: "nota", tipo: "prof", x: "<p>Conversa com Geografia: por que há tantas cachoeiras, poços e balneários? O relevo de serra e a quantidade de rios, que o Atlas mostra nos mapas de relevo e hidrografia, ajudam a explicar. Os dados contam uma história sobre o lugar.</p>" },
      { t: "quiz", leitura: true, q: "Quanto vale <code>c.b</code>?", cod: `const c = {};
for (const x of ["a", "b", "b", "c", "b"]) c[x] = (c[x] || 0) + 1;`, ops: ["3", "1", "undefined"], certa: 0, exp: "\"b\" aparece três vezes: 0 + 1, 1 + 1, 2 + 1." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u10-l7", titulo: "Pontos no mapa", minutos: 35,
    resumo: { aluno: "Transforme latitude e longitude em x e y e ponha cada lugar no mapa do município.", prof: "Projeção linear (equiretangular local) por interpolação entre as bordas; SVG com círculos; title como dica; delegação de eventos." },
    objetivos: { aluno: ["Entender latitude e longitude", "Transformar coordenadas em x e y", "Desenhar e clicar nos pontos"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Cada lugar tem <b>latitude</b> (quanto está ao sul do Equador, em graus negativos) e <b>longitude</b> (quanto está a oeste de Greenwich, também negativa). O mapa do município, em SVG, tem 1000 de largura e 978 de altura. Sabemos a longitude da borda esquerda (OESTE) e da direita (LESTE), e a latitude de cima (NORTE) e de baixo (SUL). Uma <b>regra de três</b> faz o resto:</p>", prof: "<p>Para uma área pequena como um município, uma projeção linear entre as bordas (equiretangular local) tem erro desprezível. As bordas foram calculadas a partir do mapa de localidades do Atlas, o mesmo do Conquista de Macacu. Ponte direta com Matemática (proporção) e Geografia (coordenadas).</p>" } },
      { t: "cod", lang: "js", x: `x = (lon - OESTE) / (LESTE - OESTE) * LARG;   // 0 na borda oeste, LARG na leste
y = (NORTE - lat) / (NORTE - SUL) * ALT;      // 0 em cima (norte), ALT embaixo (sul)` },
      { t: "nota", tipo: "atencao", x: "<p>No CSV, tudo é texto. Antes da conta, transforme com <code>Number(p.lat)</code> e <code>Number(p.lon)</code>.</p>" },
      { t: "pratica", id: "u10-p6", titulo: "O mapa dos patrimônios", xp: 50,
        inst: "<p>Complete <code>xy</code> e desenhe um círculo para cada lugar. Tocar num ponto mostra o nome em #info.</p>",
        arqs: { "mapa.js": `${LERCSV}
${CARREGAR}
${CATEG}
${GEO}

// 1. Transforme latitude e longitude (números) em { x, y } do mapa
function xy(lat, lon) {

}

// 2. Para cada lugar: um <circle> em #pontos, com cx, cy (de xy), r = 12,
//    fill = a cor do tipo, data-id = p.id e um <title> com o nome dentro.
//    Lembre: elementos de SVG são criados com document.createElementNS(NS, "circle").
const NS = "http://www.w3.org/2000/svg";
function mostrar() {
  const g = document.querySelector("#pontos");

}

// 3. Tocar num ponto: mostre em #info o nome e a localidade do lugar
document.querySelector("#pontos").addEventListener("click", (e) => {

});
${INICIO}
`, "index.html": MAPA_HTML, "estilo.css": MAPA_CSS },
        edit: ["mapa.js"],
        desafio: { x: "<p>1. Os cantos do mapa dão (0, 0) e (1000, 978).<br>2. Um círculo para cada um dos 74 lugares, com a cor do tipo.<br>3. Tocar num ponto mostra o nome.</p>",
          testes: [
            ["Canto de cima, à esquerda", () => { const p = xy(NORTE, OESTE); return Math.abs(p.x) < 0.01 && Math.abs(p.y) < 0.01; }],
            ["Canto de baixo, à direita", () => { const p = xy(SUL, LESTE); return Math.abs(p.x - LARG) < 0.01 && Math.abs(p.y - ALT) < 0.01; }],
            ["74 pontos", d => esperar(() => d.querySelectorAll("#pontos circle").length === 74, 5000)],
            ["A Pedra do Colégio no lugar certo", d => esperar(() => d.querySelector('#pontos circle[data-id="n25"]'), 5000).then(c => { if (!c) return false; const x = +c.getAttribute("cx"), y = +c.getAttribute("cy"); return Math.abs(x - 808) < 3 && Math.abs(y - 393) < 3 && c.getAttribute("fill") === "#7a6a5a"; })],
            ["Tocar mostra o nome", d => esperar(() => d.querySelector('#pontos circle[data-id="n10"]'), 5000).then(c => { if (!c) return false; c.dispatchEvent(new MouseEvent("click", { bubbles: true })); return d.querySelector("#info").textContent.includes("Cachoeira de São Joaquim"); })]
          ], dica: "xy: return { x: (lon - OESTE) / (LESTE - OESTE) * LARG, y: (NORTE - lat) / (NORTE - SUL) * ALT }; no laço: const { x, y } = xy(Number(p.lat), Number(p.lon)); const c = document.createElementNS(NS, \"circle\"); c.setAttribute(\"cx\", x); ... No clique: const c = e.target.closest(\"circle\"); const p = lista.find(q => q.id === c.dataset.id);" },
        solucao: { "mapa.js": `${LERCSV}
${CARREGAR}
${CATEG}
${GEO}

// 1. Transforme latitude e longitude (números) em { x, y } do mapa
${XY}

// 2. Para cada lugar: um <circle> em #pontos, com cx, cy (de xy), r = 12,
//    fill = a cor do tipo, data-id = p.id e um <title> com o nome dentro.
//    Lembre: elementos de SVG são criados com document.createElementNS(NS, "circle").
const NS = "http://www.w3.org/2000/svg";
function mostrar() {
  const g = document.querySelector("#pontos");
  for (const p of lista) {
    const { x, y } = xy(Number(p.lat), Number(p.lon));
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", x);
    c.setAttribute("cy", y);
    c.setAttribute("r", 12);
    c.setAttribute("fill", (CATEGORIAS[p.categoria] || { cor: "#888" }).cor);
    c.dataset.id = p.id;
    const t = document.createElementNS(NS, "title");
    t.textContent = p.nome;
    c.appendChild(t);
    g.appendChild(c);
  }
}

// 3. Tocar num ponto: mostre em #info o nome e a localidade do lugar
document.querySelector("#pontos").addEventListener("click", (e) => {
  const c = e.target.closest("circle");
  if (!c) return;
  const p = lista.find(q => q.id === c.dataset.id);
  document.querySelector("#info").textContent = p.nome + " · " + p.localidade;
});
${INICIO}
` } },
      { t: "nota", tipo: "prof", x: "<p>Atividade com o Atlas impresso: compare o mapa feito pela turma com o mapa de atrativos do Atlas. Os pontos caem nos mesmos lugares? Onde se concentram as cachoeiras? E os patrimônios históricos?</p>" },
      { t: "quiz", leitura: true, q: "Num mapa de largura 1000, com OESTE = −43 e LESTE = −42, em que x fica a longitude −42,5?", cod: `x = (lon - OESTE) / (LESTE - OESTE) * LARG;`, ops: ["500", "0", "1000"], certa: 0, exp: "(−42,5 − (−43)) / (−42 − (−43)) = 0,5 / 1 = 0,5; 0,5 × 1000 = 500: bem no meio." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u10-l8", titulo: "Projeto: o guia da turma", minutos: 90,
    resumo: { aluno: "Faça o guia de lugares da sua turma com os seus próprios dados: filtros, cartões e mapa.", prof: "Projeto integrador com dados produzidos pela turma: coleta, organização em CSV, visualização e fonte." },
    objetivos: { aluno: ["Coletar e organizar os seus dados em CSV", "Reaproveitar leitura, filtro, cartões e mapa", "Escrever a fonte dos dados"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Agora os dados são seus. Escolha um tema: lugares perto da escola, árvores do pátio, pontos de lixo para o Participa, Macacu!, o caminho de casa até a escola. Para cada lugar, anote nome, tipo, localidade, latitude e longitude.</p><p>Como achar a latitude e a longitude: no Google Maps, toque e segure (ou clique com o botão direito) no lugar; os dois números aparecem, como <code>-22.4888, -42.6226</code>. O primeiro é a latitude; o segundo, a longitude.</p><p>Desta vez, a receita é curta: o projeto já traz as funções das lições anteriores. Você troca os dados, cria os tipos do seu tema e deixa a página com a cara da turma.</p>", prof: "<p>Andaime reduzido. A coleta pode ser feita numa saída de campo com o tablet, ou em sala, com o Google Maps. Se a turma tiver uma planilha Google, ela pode ser publicada como CSV e lida com carregar(url), como o site do Atlas. Cuidado com privacidade: nada de endereços de casas de estudantes.</p>" } },
      { t: "pratica", id: "u10-p7", titulo: "O guia da turma", xp: 80,
        inst: "<p>Troque os dados de exemplo pelos seus (pelo menos 5 lugares dentro do município), ajuste os tipos e escreva a fonte.</p>",
        arqs: { "guia.js": `// ---- os seus dados (troque pelos seus: pelo menos 5 lugares) ----
const MEUS_DADOS = \`id,nome,categoria,localidade,lat,lon
1,Pedra do Colégio,natureza,Sede,-22.488801,-42.622597
2,Cachoeira de São Joaquim,agua,São Joaquim,-22.451457,-42.610505
3,Lagoa Azul,agua,Santa Fé,-22.473241,-42.576809\`;

// ---- os tipos do seu tema (nome e cor) ----
const CATEGORIAS = {
  natureza: { nome: "Natureza", cor: "#3a9b5c" },
  agua: { nome: "Águas", cor: "#3b8fd8" }
};

${LERCSV}
${SEM}
${FILTRAR}
${GEO}
${XY}
const NS = "http://www.w3.org/2000/svg";

const lista = lerCSV(MEUS_DADOS);
let cat = "todas";

// ---- a sua parte ----
// 1. Crie os botões de tipo em #tipos (um para cada chave de CATEGORIAS) e ligue o clique.
// 2. mostrar(): use filtrar(lista, cat, "") e
//    - monte os cartões em #cartoes (um <article class="cartao"> por lugar, com o nome em <h3>)
//    - desenhe os pontos em #pontos (um <circle> por lugar, como na lição 7)
// 3. Escreva a fonte dos dados em #fonte.
function mostrar() {

}

mostrar();
`, "index.html": `<h2>O guia da turma</h2>
<div id="tipos"><button data-cat="todas">Todos</button></div>
<div class="lado">
  <svg id="mapa" viewBox="0 0 1000 978"><image href="dados/contorno.svg" width="1000" height="978"></image><g id="pontos"></g></svg>
  <div id="cartoes"></div>
</div>
<p id="fonte"></p>`, "estilo.css": `${CARTOES_CSS}
#tipos { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
#tipos button { border: 2px solid #1d1d1b; background: #fff; border-radius: 16px; padding: 5px 10px; font: inherit; font-size: 13px; }
.lado { display: flex; gap: 12px; flex-wrap: wrap; align-items: flex-start; }
#mapa { width: 300px; border: 3px solid #1d1d1b; background: #f4f8fb; }
#pontos circle { stroke: #fff; stroke-width: 4; }
#cartoes { flex: 1; min-width: 200px; }` },
        edit: ["guia.js", "index.html", "estilo.css"],
        desafio: { x: "<p>1. Pelo menos 5 lugares, todos dentro do mapa.<br>2. Um botão para cada tipo.<br>3. Um cartão e um ponto para cada lugar.<br>4. Tocar num tipo mostra só os lugares dele.<br>5. A fonte está escrita.</p>",
          testes: [
            ["Pelo menos 5 lugares, dentro do mapa", () => lista.length >= 5 && lista.every(p => { const q = xy(Number(p.lat), Number(p.lon)); return q.x > 0 && q.x < LARG && q.y > 0 && q.y < ALT; })],
            ["Um botão para cada tipo", d => Object.keys(CATEGORIAS).length >= 2 && Object.keys(CATEGORIAS).every(k => d.querySelector(`#tipos button[data-cat="${k}"]`))],
            ["Um cartão e um ponto por lugar", d => d.querySelectorAll("#cartoes .cartao").length === lista.length && d.querySelectorAll("#pontos circle").length === lista.length],
            ["O filtro funciona", d => { const k = Object.keys(CATEGORIAS)[0]; d.querySelector(`#tipos button[data-cat="${k}"]`).click(); const n = lista.filter(p => p.categoria === k).length; const ok = d.querySelectorAll("#cartoes .cartao").length === n && d.querySelectorAll("#pontos circle").length === n; d.querySelector('#tipos button[data-cat="todas"]').click(); return ok && n < lista.length; }],
            ["A fonte está escrita", d => d.querySelector("#fonte").textContent.trim().length > 10]
          ], dica: "No mostrar: const r = filtrar(lista, cat, \"\"); #cartoes.innerHTML = r.map(p => `<article class=\"cartao\" style=\"--c:${CATEGORIAS[p.categoria].cor}\"><h3>${p.nome}</h3><p>${p.localidade}</p></article>`).join(\"\"); limpe #pontos (innerHTML = \"\") e crie os círculos como na lição 7." },
        solucao: { "guia.js": `// ---- os seus dados (troque pelos seus: pelo menos 5 lugares) ----
const MEUS_DADOS = \`id,nome,categoria,localidade,lat,lon
1,Pedra do Colégio,natureza,Sede,-22.488801,-42.622597
2,Cachoeira de São Joaquim,agua,São Joaquim,-22.451457,-42.610505
3,Lagoa Azul,agua,Santa Fé,-22.473241,-42.576809
4,Casarão de Japuíba,historia,Japuíba,-22.560040,-42.691179
5,Ruína do Aqueduto,historia,Santa Fé,-22.483284,-42.587909\`;

// ---- os tipos do seu tema (nome e cor) ----
const CATEGORIAS = {
  natureza: { nome: "Natureza", cor: "#3a9b5c" },
  agua: { nome: "Águas", cor: "#3b8fd8" },
  historia: { nome: "História", cor: "#c0612b" }
};

${LERCSV}
${SEM}
${FILTRAR}
${GEO}
${XY}
const NS = "http://www.w3.org/2000/svg";

const lista = lerCSV(MEUS_DADOS);
let cat = "todas";

// ---- a sua parte ----
for (const k in CATEGORIAS) {
  const b = document.createElement("button");
  b.dataset.cat = k;
  b.textContent = CATEGORIAS[k].nome;
  document.querySelector("#tipos").appendChild(b);
}
document.querySelector("#tipos").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  cat = b.dataset.cat;
  mostrar();
});

function mostrar() {
  const r = filtrar(lista, cat, "");
  document.querySelector("#cartoes").innerHTML = r.map(p => \`<article class="cartao" style="--c:\${CATEGORIAS[p.categoria].cor}"><h3>\${p.nome}</h3><p>\${p.localidade} · \${CATEGORIAS[p.categoria].nome}</p></article>\`).join("");
  const g = document.querySelector("#pontos");
  g.innerHTML = "";
  for (const p of r) {
    const { x, y } = xy(Number(p.lat), Number(p.lon));
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", 18);
    c.setAttribute("fill", CATEGORIAS[p.categoria].cor);
    g.appendChild(c);
  }
}
document.querySelector("#fonte").textContent = "Fonte: coleta da turma, com coordenadas do Google Maps, e a aba Patrimônios do Atlas Macacu.";

mostrar();
` } },
      { t: "nota", tipo: "dica", titulo: "Vá além", x: "<p>Ideias: ler os dados de uma planilha Google publicada como CSV, com <code>carregar(url)</code>; uma busca por nome; o gráfico dos tipos; mostrar a foto do lugar no cartão; um botão \"Perto de mim\", com <code>navigator.geolocation</code>, que mostra o lugar mais próximo.</p>" },
      { t: "conf", id: "conf-u10-campo", x: "Coletei dados de verdade (numa saída de campo ou com o mapa) e eles estão no meu guia", xp: 20 },
      { t: "h", x: "Desafio aberto: Uma ferramenta com dados reais" },
      { t: "txt", x: { aluno: "<p>Use outra planilha de dados (da escola, de uma pesquisa da turma ou do Atlas) e faça uma ferramenta: um mapa, um gráfico ou um guia com filtros. Aqui não há correção automática: quem confere é você, com a lista abaixo, e alguém que teste o seu jogo.</p>", prof: "<p>Desafio sem testes automáticos, para treinar autonomia. Avalie pela lista de critérios e pela conversa com o estudante sobre as escolhas que ele fez.</p>" } },
      { t: "tab", cab: ["Critério", "Como conferir"], linhas: [["Os dados vêm de uma planilha publicada, não escritos no código", "Teste e marque se está ok"], ["Tem filtro ou busca", "Teste e marque se está ok"], ["Mostra a fonte dos dados", "Teste e marque se está ok"], ["Funciona no celular", "Teste e marque se está ok"]] },
      { t: "conf", id: "conf-u10-aberto", x: "Fiz o desafio aberto e conferi todos os critérios", xp: 40 }
    ] }
  ]
});
})();
