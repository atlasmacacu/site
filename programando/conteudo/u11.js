/* Unidade 11 · Jogar junto on-line (Conquista de Macacu e Quem está poluindo?) — parte 2: Mais jogos do Atlas
   As práticas usam a Sala de treino (lib/sala.js): um banco em tempo real de mentira, com os mesmos nomes do Firebase. */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const LIB = `<script src="lib/sala.js"></script>`;
const DUPLA = (miolo, nomes = ["Ana", "Bia"]) => `${LIB}
<div class="duplas">
${nomes.map(n => `  <section class="cli" id="${n.toLowerCase()}">
    <h3>Tablet de ${n}</h3>
${miolo}
  </section>`).join("\n")}
</div>`;
const CSS = `body { font-family: Montserrat, Arial, sans-serif; margin: 10px; background: #f6eef1; }
.duplas { display: flex; gap: 10px; flex-wrap: wrap; }
.cli { flex: 1; min-width: 200px; border: 3px solid #1d1d1b; border-radius: 10px; padding: 8px; background: #fff; }
.cli h3 { margin: 0 0 8px; font-size: 14px; background: #9b3d5a; color: #fff; padding: 4px 8px; border-radius: 6px; }
input { padding: 6px; font: inherit; width: 140px; }
button { font: inherit; padding: 6px 10px; border: 2px solid #1d1d1b; background: #fff; border-radius: 6px; }
.recado, .vez, .aviso { font-weight: 800; min-height: 1.3em; }
.msgs { padding-left: 18px; font-size: 14px; }`;
const LETRAS = `const LETRAS = "ABCDEFGHJKLMNPQRSTUVWXYZ";   // sem I e O, que confundem com 1 e 0`;
const GERAR = `function gerarCodigo() {
  let c = "";
  for (let i = 0; i < 4; i++) c += LETRAS[Math.floor(Math.random() * LETRAS.length)];
  return c;
}`;
const CRIAR = `async function criarSala(db) {
  const cod = gerarCodigo();
  await set(ref(db, "salas/" + cod), {
    info: { host: db.quem, criada: Sala.agora() },
    jogadores: { [db.quem]: { entrou: Sala.agora() } }
  });
  return cod;
}`;
const ENTRAR = `async function entrar(db, cod) {
  const snap = await get(ref(db, "salas/" + cod + "/info"));
  if (!snap.exists()) return false;
  await set(ref(db, "salas/" + cod + "/jogadores/" + db.quem), { entrou: Sala.agora() });
  return true;
}`;
const LOCS = `const LOCS = ["Sede", "Japuíba", "Papucaia", "Boca do Mato", "Santa Fé", "Guapiaçu", "São José da Boa Morte", "Faraó", "Valério"];`;
const CSS_CASAS = `.casas { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; }
.casa { height: 52px; font-size: 11px; font-weight: 700; border: 2px solid #1d1d1b; border-radius: 6px; background: #f3efe6; }
.casa[data-dono="Ana"] { background: #f4a7b9; }
.casa[data-dono="Bia"] { background: #9fd0f0; }`;
const CLIENTE_TURNOS = `function cliente(nome, painel) {
  const c = { db: Sala.banco(SALA, { quem: nome }), p: document.querySelector(painel), estado: null };
  const casas = c.p.querySelector(".casas");
  LOCS.forEach((n, k) => { casas.innerHTML += '<button class="casa" data-k="' + k + '">' + n + '</button>'; });
  casas.addEventListener("click", (e) => { const b = e.target.closest(".casa"); if (b) jogar(c, +b.dataset.k); });
  onValue(ref(c.db, "jogo"), (snap) => { c.estado = snap.val(); desenhar(c); });
  return c;
}
function desenhar(c) {
  const e = c.estado;
  if (!e) return;
  c.p.querySelectorAll(".casa").forEach((b) => { b.dataset.dono = (e.casas && e.casas[b.dataset.k]) || ""; });
  c.p.querySelector(".vez").textContent = e.vez === c.db.quem ? "Sua vez!" : "Vez de " + e.vez;
}`;
const JOGAR = `function jogar(c, k) {
  const e = c.estado;
  if (!e || e.vez !== c.db.quem) return;            // não é a sua vez
  if (e.casas && e.casas[k]) return;                // essa localidade já tem dono
  const outro = e.jogadores.find(n => n !== c.db.quem);
  update(ref(c.db, "jogo"), { ["casas/" + k]: c.db.quem, vez: outro });
}`;
const ESCOLHER = `function escolherAnfitriao(jogadores) {
  let melhor = null;
  for (const nome in jogadores) {
    if (melhor === null || jogadores[nome].entrou < jogadores[melhor].entrou) melhor = nome;
  }
  return melhor;
}`;
const REGRA = `function regraChat(novo, antigo, quem) {
  if (novo === null) return false;                  // ninguém apaga mensagem
  if (antigo !== null) return false;                // ninguém muda mensagem que já existe
  return novo.autor === quem && typeof novo.texto === "string" && novo.texto.length >= 1 && novo.texto.length <= 60;
}`;

CURSO.unidades.push({
  id: "u11", num: 11, cor: "vinho", parte: 2, tipo: "Mais jogos · On-line", titulo: "Jogar junto on-line",
  medalha: { nome: "Mestre das salas", sigla: "U11" },
  resumo: { aluno: "Entenda como o Conquista de Macacu e o Quem está poluindo? põem várias pessoas no mesmo jogo: banco em tempo real, salas com código, turnos, anfitrião e regras de segurança.", prof: "Banco de dados em tempo real (modelo de árvore JSON, escrita e assinatura), programação orientada a eventos distribuída, salas e presença, autoridade do anfitrião, validação no servidor (regras), migração para o Firebase." },
  apresentacao: {
    aluno: "<p>No <b>Conquista de Macacu</b> e no <b>Quem está poluindo?</b>, cada pessoa joga no seu tablet, mas todos veem o mesmo jogo. O segredo é um <b>banco de dados em tempo real</b> na internet: quando alguém faz uma jogada, o banco avisa os outros aparelhos na hora. Nesta unidade, você vai treinar com a <b>Sala de treino</b>, um banco de mentira que funciona sem internet, com os mesmos comandos do Firebase, o serviço que os jogos do Atlas usam. No fim, você aprende a ligar o seu jogo no Firebase de verdade.</p>",
    prof: "<p>Pré-requisitos: async/await (Unidade 10), objetos (Unidade 2) e a conversa sobre ranking e regras da Unidade 6. A Sala de treino (lib/sala.js) imita a API modular do Firebase Realtime Database (ref, set, push, update, remove, get, onValue, onDisconnect) com um atraso de rede simulado e funciona entre clientes da mesma página e entre abas do mesmo navegador. Assim, cada prática mostra dois ou três \"tablets\" lado a lado, e ninguém precisa de conta ou de um banco de testes. A última lição mostra, passo a passo, como cada estudante cria o próprio projeto gratuito no Firebase. Duração sugerida: 8 aulas.</p>"
  },
  fechamento: {
    pontos: ["O banco em tempo real guarda uma árvore de dados, e cada dado tem um caminho, como salas/ABCD/jogadores/Ana.", "set grava, push acrescenta com uma chave nova, update muda vários caminhos de uma vez, remove apaga.", "onValue avisa o programa sempre que um caminho muda: é assim que todos os tablets veem a mesma coisa.", "Uma sala é um caminho com um código; quem cria é o anfitrião.", "Num jogo por turnos, a jogada só vale na sua vez, e quem joga passa a vez.", "onDisconnect apaga o jogador quando ele sai; se o anfitrião sair, o mais antigo assume.", "Regras de segurança ficam no servidor: decidem quem pode escrever o quê. Nunca confie só no código do aparelho."],
    cola: [["ref(db, \"chat\")", "o endereço de um dado"], ["set(r, valor)", "grava"], ["push(r, valor)", "acrescenta na lista"], ["update(r, { \"a/b\": 1, c: 2 })", "muda vários de uma vez"], ["onValue(r, snap => snap.val())", "avisa quando muda"], ["await get(r)", "lê uma vez"], ["onDisconnect(r).remove()", "apaga quando sair"], ["Sala.regras(SALA, {...})", "regras de quem pode escrever"]]
  },
  licoes: [
  /* ------------------------------------------------------------ */
  { id: "u11-l1", titulo: "Jogar e observar: jogos on-line do Atlas", minutos: 25,
    resumo: { aluno: "Jogue em dupla e descubra o que viaja de um tablet para o outro.", prof: "Análise dos jogos de referência: estado compartilhado, salas, anfitrião e regras." },
    objetivos: { aluno: ["Jogar o Conquista de Macacu em equipe", "Descobrir o que viaja entre os aparelhos", "Relembrar o que você vai usar"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Abra <b>atlasmacacu.com.br/conquista</b>. Uma pessoa cria a sala e mostra o código; as outras entram com o código nos seus tablets. Joguem algumas rodadas. Depois, se der, experimentem o <b>Quem está poluindo?</b> (atlasmacacu.com.br/quemestapoluindo).</p><p>Enquanto joga, pense: quando alguém conquista uma localidade, como o meu tablet fica sabendo?</p>", prof: "<p>Sem internet, os dois jogos têm modo local: <code>?teste&amp;local</code> no Conquista e <code>?local=1</code> no Quem está poluindo? fazem o on-line funcionar entre abas do mesmo navegador, a mesma ideia da Sala de treino desta unidade.</p>" } },
      { t: "img", src: "img/conq-jogo.jpg", alt: "A mesa do Conquista de Macacu: um livro aberto com o mapa do município em relevo e as opções Jogar online, Jogar na turma e Treinar", leg: "Conquista de Macacu: jogar on-line (salas com código), na turma (telão + tablets) ou treinar contra o computador." },
      { t: "h", x: "O que viaja pela internet" },
      { t: "tab", cab: ["No jogo", "No banco de dados", "Lição"], linhas: [
        ["Todos veem a mesma coisa", "Um dado muda e o banco avisa todos", "2"],
        ["O chat da sala", "Uma lista que só cresce", "3"],
        ["O código da sala", "Um caminho com o código: salas/ABCD", "4"],
        ["A vez de cada equipe", "Um campo vez, que só quem joga pode passar", "5"],
        ["Alguém saiu, alguém assume", "Presença e anfitrião", "6"],
        ["Ninguém pode trapacear", "Regras de segurança no servidor", "7"],
        ["Do treino para a internet", "Projeto e Firebase de verdade", "8"]] },
      { t: "nota", tipo: "dica", titulo: "Relembre", x: "<p>Nesta unidade você vai usar: <a href=\"#u2-l8\">objetos</a>, <a href=\"#u2-l4\">eventos</a>, <a href=\"#u10-l3\">async e await</a>, <a href=\"#u3-l8\">o ranking</a> e <a href=\"#u6-l3\">o ranking on-line e as regras</a>.</p>" },
      { t: "quiz", q: "No Conquista, uma equipe conquista uma localidade. Como os outros tablets ficam sabendo?", ops: ["O tablet grava a jogada no banco, e o banco avisa os outros", "Os tablets conversam direto pelo Bluetooth", "Cada tablet adivinha a jogada dos outros"], certa: 0, exp: "Todos ficam ligados ao mesmo banco de dados na internet, que avisa cada mudança na hora." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u11-l2", titulo: "O banco em tempo real", minutos: 30,
    resumo: { aluno: "Grave um recado num tablet e veja aparecer no outro.", prof: "Modelo de árvore JSON com caminhos; escrita com set; assinatura com onValue; latência." },
    objetivos: { aluno: ["Entender o banco como uma árvore de caminhos", "Gravar com set", "Ouvir mudanças com onValue"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>O banco em tempo real é uma grande <b>árvore</b> de dados, como pastas dentro de pastas. Cada dado tem um <b>caminho</b>: <code>recado</code>, <code>salas/ABCD/jogadores/Ana</code>. Três comandos bastam para começar:</p><ul><li><code>ref(db, \"recado\")</code> aponta para um caminho;</li><li><code>set(r, valor)</code> grava um valor ali;</li><li><code>onValue(r, função)</code> chama a função agora e <b>toda vez</b> que aquele caminho mudar, em qualquer tablet.</li></ul><p>Nas práticas, os dois tablets estão lado a lado na mesma tela. Cada um tem o seu <code>db</code>, como se fossem aparelhos diferentes.</p>", prof: "<p>A grande virada: o programa não pergunta \"mudou?\" de tempos em tempos; ele se inscreve e é avisado. A Sala de treino tem um atraso de 120 ms, para lembrar que a internet demora. Vale abrir a lição em duas abas: as abas também se falam.</p>" } },
      { t: "cod", lang: "js", x: `const db = Sala.banco("minha-sala", { quem: "Ana" });   // no Firebase: getDatabase(app)
set(ref(db, "recado"), { de: "Ana", texto: "Oi!" });
onValue(ref(db, "recado"), (snap) => {
  console.log(snap.val());    // { de: "Ana", texto: "Oi!" }
});` },
      { t: "pratica", id: "u11-p1", titulo: "Recado de um tablet para o outro", xp: 45,
        inst: "<p>Complete a função <code>ligar</code>. Ela é usada nos dois tablets.</p>",
        arqs: { "jogo.js": `const SALA = "u11-recado";
Sala.limpar(SALA);                          // só no treino: começa a sala vazia
const ana = Sala.banco(SALA, { quem: "Ana" });
const bia = Sala.banco(SALA, { quem: "Bia" });

function ligar(db, painel) {
  const p = document.querySelector(painel);
  // 1. Ao tocar em .enviar: grave em "recado" o objeto { de: db.quem, texto: (o que está na .caixa) }

  // 2. Sempre que "recado" mudar: mostre em .recado o texto  "Ana: Oi!"  (ou "(nenhum recado ainda)")

}

ligar(ana, "#ana");
ligar(bia, "#bia");
`, "index.html": DUPLA(`    <input class="caixa" placeholder="Recado">
    <button class="enviar">Enviar</button>
    <p class="recado"></p>`), "estilo.css": CSS },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. Antes de qualquer recado, aparece \"(nenhum recado ainda)\".<br>2. O recado da Ana aparece no tablet da Bia.<br>3. O recado da Bia aparece no tablet da Ana.</p>",
          testes: [
            ["Começa sem recado", d => esperar(() => d.querySelector("#bia .recado").textContent.includes("nenhum"), 2000)],
            ["Ana → Bia", d => (window.__c = (async () => { await dormir(300); d.querySelector("#ana .caixa").value = "Oi, Bia!"; d.querySelector("#ana .enviar").click(); return esperar(() => d.querySelector("#bia .recado").textContent === "Ana: Oi, Bia!", 2500); })())],
            ["Bia → Ana", d => window.__c.then(async ok => { if (!ok) return false; d.querySelector("#bia .caixa").value = "Vamos jogar!"; d.querySelector("#bia .enviar").click(); return esperar(() => d.querySelector("#ana .recado").textContent === "Bia: Vamos jogar!", 2500); })]
          ], dica: "p.querySelector(\".enviar\").addEventListener(\"click\", () => { set(ref(db, \"recado\"), { de: db.quem, texto: p.querySelector(\".caixa\").value }); }); onValue(ref(db, \"recado\"), (snap) => { const r = snap.val(); p.querySelector(\".recado\").textContent = r ? r.de + \": \" + r.texto : \"(nenhum recado ainda)\"; });" },
        solucao: { "jogo.js": `const SALA = "u11-recado";
Sala.limpar(SALA);                          // só no treino: começa a sala vazia
const ana = Sala.banco(SALA, { quem: "Ana" });
const bia = Sala.banco(SALA, { quem: "Bia" });

function ligar(db, painel) {
  const p = document.querySelector(painel);
  // 1. Ao tocar em .enviar: grave em "recado" o objeto { de: db.quem, texto: (o que está na .caixa) }
  p.querySelector(".enviar").addEventListener("click", () => {
    set(ref(db, "recado"), { de: db.quem, texto: p.querySelector(".caixa").value });
  });
  // 2. Sempre que "recado" mudar: mostre em .recado o texto  "Ana: Oi!"  (ou "(nenhum recado ainda)")
  onValue(ref(db, "recado"), (snap) => {
    const r = snap.val();
    p.querySelector(".recado").textContent = r ? r.de + ": " + r.texto : "(nenhum recado ainda)";
  });
}

ligar(ana, "#ana");
ligar(bia, "#bia");
` } },
      { t: "nota", tipo: "curio", x: "<p>Repare que o recado aparece no tablet de quem mandou também. Ninguém escreve direto na tela: todos só desenham o que o banco manda. É assim que todos veem a mesma coisa.</p>" },
      { t: "quiz", q: "Por que o próprio tablet da Ana também mostra o recado que ela mandou?", ops: ["Porque ele também ouve o caminho \"recado\" com onValue", "Porque set escreve direto na tela", "Porque o recado volta pelo Bluetooth"], certa: 0, exp: "Todos os tablets se inscrevem no mesmo caminho. Quando o banco muda, todos são avisados, inclusive quem gravou." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u11-l3", titulo: "O chat da sala", minutos: 30,
    resumo: { aluno: "Faça um chat: cada mensagem entra numa lista que todos veem, na ordem certa.", prof: "push com chaves ordenadas por tempo; percorrer filhos com forEach; validação no cliente (vazio, tamanho)." },
    objetivos: { aluno: ["Acrescentar mensagens com push", "Mostrar a lista com forEach", "Não mandar mensagem vazia nem gigante"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Com <code>set</code>, cada recado apaga o anterior. Para um chat, queremos <b>acrescentar</b>. O <code>push</code> cria uma chave nova e única para cada mensagem, em ordem de tempo. Para mostrar, <code>snap.forEach</code> passa por cada mensagem, da mais antiga para a mais nova.</p>", prof: "<p>As chaves do push são geradas a partir do horário, por isso ordenam sozinhas. No Quem está poluindo?, o chat livre só existe se quem criou a sala ativar: decisão de segurança importante com crianças.</p>" } },
      { t: "cod", lang: "js", x: `push(ref(db, "chat"), { autor: "Ana", texto: "Bom dia!", hora: Sala.agora() });
// o banco fica:  chat: { k1a2b...: { autor: "Ana", texto: "Bom dia!", hora: ... } }` },
      { t: "pratica", id: "u11-p2", titulo: "Chat da turma", xp: 45,
        inst: "<p>Complete o envio e a lista de mensagens.</p>",
        arqs: { "jogo.js": `const SALA = "u11-chat";
Sala.limpar(SALA);
const ana = Sala.banco(SALA, { quem: "Ana" });
const bia = Sala.banco(SALA, { quem: "Bia" });

function ligar(db, painel) {
  const p = document.querySelector(painel);
  const caixa = p.querySelector(".caixa");
  // 1. Ao tocar em .enviar: pegue o texto sem espaços nas pontas (trim) e com no máximo 60 letras (slice(0, 60)).
  //    Se ficar vazio, não envie. Se não: push em "chat" de { autor, texto, hora: Sala.agora() } e limpe a caixa.

  // 2. Quando "chat" mudar: limpe .msgs e crie um <li> "Autor: texto" para cada mensagem (snap.forEach)

}

ligar(ana, "#ana");
ligar(bia, "#bia");
`, "index.html": DUPLA(`    <ul class="msgs"></ul>
    <input class="caixa" placeholder="Mensagem">
    <button class="enviar">Enviar</button>`), "estilo.css": CSS },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. As mensagens aparecem nos dois tablets, na ordem em que foram mandadas.<br>2. Mensagem vazia não vai.<br>3. Mensagem gigante é cortada em 60 letras.</p>",
          testes: [
            ["Três mensagens, na ordem, nos dois tablets", d => (window.__c = (async () => {
              const mandar = async (q, t) => { d.querySelector(q + " .caixa").value = t; d.querySelector(q + " .enviar").click(); await dormir(30); };
              await dormir(250); await mandar("#ana", "Bom dia"); await mandar("#bia", "Oi, Ana"); await mandar("#ana", "Vamos jogar?");
              const ver = q => [...d.querySelectorAll(q + " .msgs li")].map(li => li.textContent).join("|");
              return esperar(() => ver("#bia") === "Ana: Bom dia|Bia: Oi, Ana|Ana: Vamos jogar?" && ver("#ana") === ver("#bia"), 3000);
            })())],
            ["Mensagem vazia não vai", d => window.__c.then(async ok => { if (!ok) return false; d.querySelector("#ana .caixa").value = "    "; d.querySelector("#ana .enviar").click(); await dormir(500); return d.querySelectorAll("#bia .msgs li").length === 3; })],
            ["Mensagem gigante é cortada", d => window.__c.then(async ok => { if (!ok) return false; await dormir(600); d.querySelector("#bia .caixa").value = "a".repeat(100); d.querySelector("#bia .enviar").click(); return esperar(() => { const l = d.querySelectorAll("#ana .msgs li"); return l.length === 4 && l[3].textContent === "Bia: " + "a".repeat(60); }, 2500); })],
            ["A caixa fica limpa depois de enviar", d => window.__c.then(() => d.querySelector("#ana .caixa").value.trim() === "")]
          ], dica: "const texto = caixa.value.trim().slice(0, 60); if (!texto) return; push(ref(db, \"chat\"), { autor: db.quem, texto, hora: Sala.agora() }); caixa.value = \"\"; ... onValue(ref(db, \"chat\"), (snap) => { lista.innerHTML = \"\"; snap.forEach((m) => { const li = document.createElement(\"li\"); li.textContent = m.val().autor + \": \" + m.val().texto; lista.appendChild(li); }); });" },
        solucao: { "jogo.js": `const SALA = "u11-chat";
Sala.limpar(SALA);
const ana = Sala.banco(SALA, { quem: "Ana" });
const bia = Sala.banco(SALA, { quem: "Bia" });

function ligar(db, painel) {
  const p = document.querySelector(painel);
  const caixa = p.querySelector(".caixa");
  // 1. Ao tocar em .enviar: pegue o texto sem espaços nas pontas (trim) e com no máximo 60 letras (slice(0, 60)).
  //    Se ficar vazio, não envie. Se não: push em "chat" de { autor, texto, hora: Sala.agora() } e limpe a caixa.
  p.querySelector(".enviar").addEventListener("click", () => {
    const texto = caixa.value.trim().slice(0, 60);
    if (!texto) return;
    push(ref(db, "chat"), { autor: db.quem, texto, hora: Sala.agora() });
    caixa.value = "";
  });
  // 2. Quando "chat" mudar: limpe .msgs e crie um <li> "Autor: texto" para cada mensagem (snap.forEach)
  onValue(ref(db, "chat"), (snap) => {
    const lista = p.querySelector(".msgs");
    lista.innerHTML = "";
    snap.forEach((m) => {
      const li = document.createElement("li");
      li.textContent = m.val().autor + ": " + m.val().texto;
      lista.appendChild(li);
    });
  });
}

ligar(ana, "#ana");
ligar(bia, "#bia");
` } },
      { t: "nota", tipo: "atencao", x: "<p>Usamos <code>textContent</code>, e não <code>innerHTML</code>, para mostrar as mensagens. Num chat, qualquer pessoa escreve o que quiser; com innerHTML, alguém poderia mandar código que roda no tablet dos outros.</p>" },
      { t: "quiz", q: "Qual é a diferença entre <code>set</code> e <code>push</code>?", ops: ["set grava num caminho (e troca o que havia); push acrescenta um item novo com chave própria", "set é para números e push é para textos", "Não há diferença: são dois nomes para o mesmo comando"], certa: 0, exp: "Num chat, push guarda todas as mensagens; com set, cada uma apagaria a anterior." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u11-l4", titulo: "Salas com código", minutos: 30,
    resumo: { aluno: "Crie salas com um código de 4 letras e deixe outras pessoas entrarem.", prof: "Geração de identificadores; leitura única com get; verificação de existência; estrutura de dados de uma sala." },
    objetivos: { aluno: ["Gerar um código de sala", "Criar a sala com o anfitrião", "Entrar só em sala que existe"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Muitas turmas jogam ao mesmo tempo. Cada partida fica num caminho próprio: <code>salas/KXTR</code>. Quem cria a sala vira o <b>anfitrião</b> (host) e escolhe o código; quem entra digita o código. Antes de entrar, o programa confere se a sala existe, com <code>get</code>, que lê uma vez só.</p>", prof: "<p>Com 24 letras e 4 posições, há 331.776 códigos. A chance de dois códigos iguais ao mesmo tempo é baixa, mas não zero: o jogo real confere se o código já existe antes de criar. Bom gancho para Matemática (princípio multiplicativo).</p>" } },
      { t: "cod", lang: "json", x: `salas
└── KXTR
    ├── info:      { host: "Ana", criada: 1767000000000 }
    └── jogadores
        ├── Ana:   { entrou: 1767000000000 }
        └── Bia:   { entrou: 1767000012345 }` },
      { t: "pratica", id: "u11-p3", titulo: "Criar e entrar", xp: 45,
        inst: "<p>Complete as três funções. A lista de jogadores já funciona quando a sala existe.</p>",
        arqs: { "jogo.js": `const SALA = "u11-salas";
Sala.limpar(SALA);
${LETRAS}

// 1. Um código com 4 letras sorteadas de LETRAS
function gerarCodigo() {

}

// 2. Grave em "salas/" + cod: { info: { host: db.quem, criada: Sala.agora() }, jogadores: { [db.quem]: { entrou: Sala.agora() } } }
//    e devolva o código. (Use await no set.)
async function criarSala(db) {

}

// 3. Leia "salas/" + cod + "/info" com get. Se não existir (snap.exists()), devolva false.
//    Se existir, grave o jogador em "salas/" + cod + "/jogadores/" + db.quem e devolva true.
async function entrar(db, cod) {

}

/* ---- daqui para baixo já está pronto ---- */
function vigiar(db, p, cod) {
  p.querySelector(".cod").textContent = cod;
  onValue(ref(db, "salas/" + cod + "/jogadores"), (snap) => {
    p.querySelector(".jog").textContent = Object.keys(snap.val() || {}).join(", ");
  });
}
function ligar(db, painel) {
  const p = document.querySelector(painel);
  p.querySelector(".criar").addEventListener("click", async () => vigiar(db, p, await criarSala(db)));
  p.querySelector(".entrar").addEventListener("click", async () => {
    const cod = p.querySelector(".caixa").value.trim().toUpperCase();
    if (await entrar(db, cod)) vigiar(db, p, cod); else p.querySelector(".cod").textContent = "Sala não encontrada";
  });
}
const ana = Sala.banco(SALA, { quem: "Ana" });
const bia = Sala.banco(SALA, { quem: "Bia" });
ligar(ana, "#ana");
ligar(bia, "#bia");
`, "index.html": DUPLA(`    <button class="criar">Criar sala</button>
    <p><input class="caixa" placeholder="Código"> <button class="entrar">Entrar</button></p>
    <p>Sala: <b class="cod">—</b></p>
    <p>Jogadores: <b class="jog"></b></p>`), "estilo.css": CSS },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. Os códigos têm 4 letras de LETRAS e mudam a cada vez.<br>2. A Ana cria a sala e vira a anfitriã.<br>3. A Bia entra com o código, e os dois tablets mostram Ana e Bia.<br>4. Código que não existe: entrar devolve false.</p>",
          testes: [
            ["Códigos de 4 letras", () => { const c = Array.from({ length: 30 }, gerarCodigo); return c.every(x => typeof x === "string" && x.length === 4 && [...x].every(l => LETRAS.includes(l))) && new Set(c).size > 20; }],
            ["A Ana cria e é a anfitriã", d => (window.__c = (async () => { d.querySelector("#ana .criar").click(); const ok = await esperar(() => d.querySelector("#ana .cod").textContent.length === 4, 2500); if (!ok) return false; const cod = d.querySelector("#ana .cod").textContent; const s = await get(ref(ana, "salas/" + cod + "/info")); return s.exists() && s.val().host === "Ana" ? cod : false; })())],
            ["A Bia entra com o código", d => window.__c.then(async cod => { if (!cod) return false; d.querySelector("#bia .caixa").value = cod.toLowerCase(); d.querySelector("#bia .entrar").click(); return esperar(() => d.querySelector("#ana .jog").textContent === "Ana, Bia" && d.querySelector("#bia .jog").textContent === "Ana, Bia", 3000); })],
            ["Código que não existe", () => window.__c.then(async () => (await entrar(bia, "QQQQ")) === false)]
          ], dica: "gerarCodigo: let c = \"\"; for (let i = 0; i < 4; i++) c += LETRAS[Math.floor(Math.random() * LETRAS.length)]; return c; criarSala: const cod = gerarCodigo(); await set(ref(db, \"salas/\" + cod), {...}); return cod; entrar: const snap = await get(ref(db, \"salas/\" + cod + \"/info\")); if (!snap.exists()) return false; ..." },
        solucao: { "jogo.js": `const SALA = "u11-salas";
Sala.limpar(SALA);
${LETRAS}

// 1. Um código com 4 letras sorteadas de LETRAS
${GERAR}

// 2. Grave em "salas/" + cod: { info: { host: db.quem, criada: Sala.agora() }, jogadores: { [db.quem]: { entrou: Sala.agora() } } }
//    e devolva o código. (Use await no set.)
${CRIAR}

// 3. Leia "salas/" + cod + "/info" com get. Se não existir (snap.exists()), devolva false.
//    Se existir, grave o jogador em "salas/" + cod + "/jogadores/" + db.quem e devolva true.
${ENTRAR}

/* ---- daqui para baixo já está pronto ---- */
function vigiar(db, p, cod) {
  p.querySelector(".cod").textContent = cod;
  onValue(ref(db, "salas/" + cod + "/jogadores"), (snap) => {
    p.querySelector(".jog").textContent = Object.keys(snap.val() || {}).join(", ");
  });
}
function ligar(db, painel) {
  const p = document.querySelector(painel);
  p.querySelector(".criar").addEventListener("click", async () => vigiar(db, p, await criarSala(db)));
  p.querySelector(".entrar").addEventListener("click", async () => {
    const cod = p.querySelector(".caixa").value.trim().toUpperCase();
    if (await entrar(db, cod)) vigiar(db, p, cod); else p.querySelector(".cod").textContent = "Sala não encontrada";
  });
}
const ana = Sala.banco(SALA, { quem: "Ana" });
const bia = Sala.banco(SALA, { quem: "Bia" });
ligar(ana, "#ana");
ligar(bia, "#bia");
` } },
      { t: "quiz", leitura: true, q: "O que <code>{ [nome]: 1 }</code> cria, se <code>nome</code> vale \"Ana\"?", cod: `const nome = "Ana";
const o = { [nome]: 1 };`, ops: ["{ Ana: 1 }", "{ nome: 1 }", "{ \"[nome]\": 1 }"], certa: 0, exp: "Os colchetes usam o valor da variável como nome da chave." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u11-l5", titulo: "Turnos: cada um na sua vez", minutos: 35,
    resumo: { aluno: "Faça a Conquista relâmpago: cada tablet conquista uma localidade na sua vez.", prof: "Estado compartilhado, validação local antes de escrever, update atômico de vários caminhos, alternância de turnos." },
    objetivos: { aluno: ["Guardar a vez no banco", "Só deixar jogar na sua vez", "Gravar a jogada e passar a vez de uma vez só"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>No banco, o jogo tem um campo <code>vez</code> com o nome de quem joga agora, e um objeto <code>casas</code> com o dono de cada localidade. Antes de gravar, o tablet confere: é a minha vez? A localidade está livre? Se sim, grava a conquista <b>e</b> passa a vez, as duas coisas juntas, com <code>update</code>.</p>", prof: "<p>Com update, as duas mudanças chegam juntas: ninguém vê a casa conquistada com a vez ainda antiga. Essa conferência no aparelho é para a interface; quem garante de verdade são as regras do servidor (lição 7). No Conquista real, o anfitrião é o juiz: os outros pedem a jogada e ele confere.</p>" } },
      { t: "cod", lang: "js", x: `update(ref(db, "jogo"), { "casas/4": "Ana", vez: "Bia" });
// grava jogo/casas/4 = "Ana" e jogo/vez = "Bia", juntos` },
      { t: "pratica", id: "u11-p4", titulo: "Conquista relâmpago", xp: 50,
        inst: "<p>Complete <code>jogar</code>. Tablet e desenho já estão prontos.</p>",
        arqs: { "jogo.js": `const SALA = "u11-turnos";
Sala.limpar(SALA);
${LOCS}

// c.estado é o jogo como o banco mandou: { vez: "Ana", jogadores: ["Ana", "Bia"], casas: { 0: "Ana", ... } }
// 1. Se não houver estado, ou não for a vez de c.db.quem: não faça nada.
// 2. Se a casa k já tiver dono: não faça nada.
// 3. Se não: com update em "jogo", grave casas/k = c.db.quem e vez = o outro jogador.
function jogar(c, k) {

}

${CLIENTE_TURNOS}
const ana = cliente("Ana", "#ana");
const bia = cliente("Bia", "#bia");
set(ref(ana.db, "jogo"), { vez: "Ana", jogadores: ["Ana", "Bia"], casas: {} });   // a Ana começa
`, "index.html": DUPLA(`    <p class="vez"></p>
    <div class="casas"></div>`), "estilo.css": CSS + "\n" + CSS_CASAS },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. Na sua vez, a Ana conquista e passa a vez para a Bia.<br>2. Fora da vez, nada acontece.<br>3. Localidade com dono não pode ser conquistada de novo.<br>4. Os dois tablets mostram as cores.</p>",
          testes: [
            ["Ana conquista e passa a vez", () => (window.__c = (async () => { if (!(await esperar(() => ana.estado && bia.estado, 2000))) return false; jogar(ana, 0); return esperar(() => bia.estado.casas && bia.estado.casas[0] === "Ana" && bia.estado.vez === "Bia", 2000); })())],
            ["Fora da vez, nada acontece", () => window.__c.then(async ok => { if (!ok) return false; jogar(ana, 1); await dormir(400); return !(bia.estado.casas || {})[1] && bia.estado.vez === "Bia"; })],
            ["Casa com dono não muda", () => window.__c.then(async ok => { if (!ok) return false; await dormir(450); jogar(bia, 0); await dormir(400); return ana.estado.casas[0] === "Ana" && ana.estado.vez === "Bia"; })],
            ["Bia joga na vez dela", () => window.__c.then(async ok => { if (!ok) return false; await dormir(900); jogar(bia, 4); return esperar(() => ana.estado.casas[4] === "Bia" && ana.estado.vez === "Ana", 2000); })],
            ["Os dois tablets mostram as cores", d => window.__c.then(async ok => ok && esperar(() => d.querySelector('#ana .casa[data-k="4"]').dataset.dono === "Bia" && d.querySelector('#bia .casa[data-k="0"]').dataset.dono === "Ana", 3500))]
          ], dica: "const e = c.estado; if (!e || e.vez !== c.db.quem) return; if (e.casas && e.casas[k]) return; const outro = e.jogadores.find(n => n !== c.db.quem); update(ref(c.db, \"jogo\"), { [\"casas/\" + k]: c.db.quem, vez: outro });" },
        solucao: { "jogo.js": `const SALA = "u11-turnos";
Sala.limpar(SALA);
${LOCS}

// c.estado é o jogo como o banco mandou: { vez: "Ana", jogadores: ["Ana", "Bia"], casas: { 0: "Ana", ... } }
// 1. Se não houver estado, ou não for a vez de c.db.quem: não faça nada.
// 2. Se a casa k já tiver dono: não faça nada.
// 3. Se não: com update em "jogo", grave casas/k = c.db.quem e vez = o outro jogador.
${JOGAR}

${CLIENTE_TURNOS}
const ana = cliente("Ana", "#ana");
const bia = cliente("Bia", "#bia");
set(ref(ana.db, "jogo"), { vez: "Ana", jogadores: ["Ana", "Bia"], casas: {} });   // a Ana começa
` } },
      { t: "quiz", q: "Por que gravar a casa e a vez juntas, com um update só?", ops: ["Para ninguém ver a casa conquistada com a vez errada no meio do caminho", "Porque set não grava números", "Porque update é mais rápido de digitar"], certa: 0, exp: "Com duas gravações separadas, outro tablet poderia receber uma e não a outra, e jogar na hora errada." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u11-l6", titulo: "Sair e trocar de anfitrião", minutos: 30,
    resumo: { aluno: "Quando alguém fecha o jogo, ele sai da sala. Se o anfitrião sair, o mais antigo assume.", prof: "Presença com onDisconnect; eleição determinística de líder; reação a mudanças do estado compartilhado." },
    objetivos: { aluno: ["Tirar o jogador da sala quando ele sai", "Escolher o novo anfitrião", "Fazer o jogo continuar"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Tablet desliga, internet cai, alguém fecha a aba. O jogo não pode travar. Duas ideias resolvem:</p><ul><li><code>onDisconnect(ref(...)).remove()</code>: avisa o banco, ao entrar, \"quando eu sumir, me apague da lista\". O banco faz isso sozinho, mesmo com o aparelho desligado;</li><li>se o anfitrião sumir, o jogador que entrou <b>há mais tempo</b> assume. Todos fazem a mesma conta, então todos concordam sem precisar conversar.</li></ul>", prof: "<p>No Firebase, o onDisconnect é executado pelo servidor quando a conexão cai. Na Sala de treino, o botão \"Fechar o jogo\" chama Sala.sair(db), que simula isso. A eleição pelo mais antigo é a regra do Quem está poluindo? (está no README do jogo).</p>" } },
      { t: "pratica", id: "u11-p5", titulo: "Quem assume?", xp: 50,
        inst: "<p>Complete <code>escolherAnfitriao</code>, a linha do onDisconnect e a troca de anfitrião em <code>vigiar</code>.</p>",
        arqs: { "jogo.js": `const SALA = "u11-anfitriao", BASE = "salas/TESTE";
Sala.limpar(SALA);

// 1. jogadores = { Ana: { entrou: 100 }, Bia: { entrou: 250 } }. Devolva o nome com o menor "entrou".
function escolherAnfitriao(jogadores) {

}

async function entrar(db) {
  await set(ref(db, BASE + "/jogadores/" + db.quem), { entrou: Sala.agora() });
  // 2. Peça ao banco para apagar este jogador quando ele sair (onDisconnect)

}

function vigiar(db, p) {
  onValue(ref(db, BASE), (snap) => {
    const sala = snap.val();
    if (!sala || !sala.jogadores) return;
    // 3. Se o anfitrião (sala.info.host) não está mais em sala.jogadores:
    //    calcule o novo com escolherAnfitriao; se for este tablet (db.quem), grave-se em BASE + "/info/host".

    p.querySelector(".jog").textContent = Object.keys(sala.jogadores).map(n => n === sala.info.host ? "★ " + n : n).join(", ");
  });
}

/* ---- pronto ---- */
const nomes = ["Ana", "Bia", "Caio"];
const bancos = {};
(async () => {
  for (const n of nomes) {
    const db = bancos[n] = Sala.banco(SALA, { quem: n });
    if (n === "Ana") await set(ref(db, BASE + "/info"), { host: "Ana" });
    await entrar(db);
    const p = document.querySelector("#" + n.toLowerCase());
    vigiar(db, p);
    p.querySelector(".sair").addEventListener("click", () => { Sala.sair(db); p.querySelector(".jog").textContent = "(você saiu)"; });
  }
})();
`, "index.html": DUPLA(`    <p>Na sala: <b class="jog"></b></p>
    <button class="sair">Fechar o jogo</button>`, ["Ana", "Bia", "Caio"]), "estilo.css": CSS },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. <code>escolherAnfitriao</code> devolve quem entrou primeiro.<br>2. Quando a Ana fecha o jogo, ela some da sala.<br>3. A Bia, que entrou antes do Caio, vira a anfitriã (★) nos tablets que ficaram.</p>",
          testes: [
            ["Quem entrou primeiro", () => escolherAnfitriao({ Caio: { entrou: 300 }, Bia: { entrou: 120 }, Davi: { entrou: 500 } }) === "Bia" && escolherAnfitriao({ Ana: { entrou: 1 } }) === "Ana"],
            ["Os três estão na sala, com a Ana como anfitriã", d => (window.__c = esperar(() => d.querySelector("#caio .jog").textContent === "★ Ana, Bia, Caio", 4000))],
            ["Ana sai e some da sala", d => window.__c.then(async ok => { if (!ok) return false; d.querySelector("#ana .sair").click(); return esperar(() => !d.querySelector("#bia .jog").textContent.includes("Ana"), 3000); })],
            ["A Bia assume", d => window.__c.then(async ok => ok && esperar(() => d.querySelector("#caio .jog").textContent === "★ Bia, Caio" && d.querySelector("#bia .jog").textContent === "★ Bia, Caio", 4000))]
          ], dica: "escolherAnfitriao: let melhor = null; for (const nome in jogadores) if (melhor === null || jogadores[nome].entrou < jogadores[melhor].entrou) melhor = nome; return melhor; onDisconnect(ref(db, BASE + \"/jogadores/\" + db.quem)).remove(); em vigiar: if (!sala.jogadores[sala.info.host] && escolherAnfitriao(sala.jogadores) === db.quem) set(ref(db, BASE + \"/info/host\"), db.quem);" },
        solucao: { "jogo.js": `const SALA = "u11-anfitriao", BASE = "salas/TESTE";
Sala.limpar(SALA);

// 1. jogadores = { Ana: { entrou: 100 }, Bia: { entrou: 250 } }. Devolva o nome com o menor "entrou".
${ESCOLHER}

async function entrar(db) {
  await set(ref(db, BASE + "/jogadores/" + db.quem), { entrou: Sala.agora() });
  // 2. Peça ao banco para apagar este jogador quando ele sair (onDisconnect)
  onDisconnect(ref(db, BASE + "/jogadores/" + db.quem)).remove();
}

function vigiar(db, p) {
  onValue(ref(db, BASE), (snap) => {
    const sala = snap.val();
    if (!sala || !sala.jogadores) return;
    // 3. Se o anfitrião (sala.info.host) não está mais em sala.jogadores:
    //    calcule o novo com escolherAnfitriao; se for este tablet (db.quem), grave-se em BASE + "/info/host".
    if (!sala.jogadores[sala.info.host] && escolherAnfitriao(sala.jogadores) === db.quem) {
      set(ref(db, BASE + "/info/host"), db.quem);
    }
    p.querySelector(".jog").textContent = Object.keys(sala.jogadores).map(n => n === sala.info.host ? "★ " + n : n).join(", ");
  });
}

/* ---- pronto ---- */
const nomes = ["Ana", "Bia", "Caio"];
const bancos = {};
(async () => {
  for (const n of nomes) {
    const db = bancos[n] = Sala.banco(SALA, { quem: n });
    if (n === "Ana") await set(ref(db, BASE + "/info"), { host: "Ana" });
    await entrar(db);
    const p = document.querySelector("#" + n.toLowerCase());
    vigiar(db, p);
    p.querySelector(".sair").addEventListener("click", () => { Sala.sair(db); p.querySelector(".jog").textContent = "(você saiu)"; });
  }
})();
` } },
      { t: "quiz", q: "Por que todos os tablets chegam ao mesmo novo anfitrião, sem combinar entre si?", ops: ["Porque todos aplicam a mesma regra (o mais antigo) aos mesmos dados", "Porque o banco sorteia e avisa cada um", "Porque o tablet mais rápido grava primeiro"], certa: 0, exp: "Mesma regra + mesmos dados = mesma resposta em todos os aparelhos." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u11-l7", titulo: "Regras de segurança", minutos: 30,
    resumo: { aluno: "Impeça trapaças: uma regra no servidor decide quem pode escrever o quê.", prof: "Validação no servidor; modelo de regras por caminho com curingas; autenticação; comparação com database.rules.json do Firebase." },
    objetivos: { aluno: ["Entender por que o código do tablet não basta", "Escrever uma regra para o chat", "Ler uma regra de verdade dos jogos do Atlas"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Qualquer pessoa pode abrir as ferramentas do navegador e mudar o código do jogo no próprio tablet. Então, conferir \"é a sua vez?\" só no tablet não impede trapaça. Quem decide de verdade é o <b>servidor</b>, com <b>regras de segurança</b>: antes de gravar, o banco pergunta \"esta pessoa pode escrever isto aqui?\". Se a resposta for não, a gravação é recusada.</p><p>Na Sala de treino, uma regra é uma função que recebe o valor <b>novo</b>, o valor <b>antigo</b> e <b>quem</b> está escrevendo, e devolve true (pode) ou false (não pode). O <code>$id</code> no caminho vale para qualquer mensagem.</p>", prof: "<p>No Firebase, as regras são escritas num arquivo JSON, com expressões como newData, data e auth.uid. O arquivo database.rules.json do Conquista de Macacu e do Quem está poluindo? está na pasta de cada jogo no GitHub do Atlas: vale abrir com a turma. A ideia central é a mesma: nunca confie no cliente.</p>" } },
      { t: "cod", lang: "json", x: `"chat": {
  "$id": {
    ".write": "auth != null && !data.exists() && newData.child('autor').val() === auth.uid",
    ".validate": "newData.child('texto').isString() && newData.child('texto').val().length <= 60"
  }
}` },
      { t: "txt", x: { aluno: "<p>Acima, a mesma regra no formato do Firebase: só quem está logado escreve; só mensagem nova (<code>!data.exists()</code>); o autor tem que ser a própria pessoa; o texto tem até 60 letras.</p>" } },
      { t: "pratica", id: "u11-p6", titulo: "A regra do chat", xp: 50,
        inst: "<p>Escreva <code>regraChat</code>. O botão \"Tentar enganar\" da Bia tenta mandar uma mensagem como se fosse a Ana.</p>",
        arqs: { "jogo.js": `const SALA = "u11-regras";
Sala.limpar(SALA);

// novo: o valor que querem gravar (ou null, se querem apagar)
// antigo: o valor que já está lá (ou null, se é mensagem nova)
// quem: quem está escrevendo
// Devolva true só se: não é apagar, é mensagem nova, o autor é quem está escrevendo,
// e o texto é um texto com 1 a 60 letras.
function regraChat(novo, antigo, quem) {

}
Sala.regras(SALA, { "chat/$id": regraChat });

/* ---- pronto ---- */
const ana = Sala.banco(SALA, { quem: "Ana" });
const bia = Sala.banco(SALA, { quem: "Bia" });
function ligar(db, painel) {
  const p = document.querySelector(painel);
  const aviso = (t) => { p.querySelector(".aviso").textContent = t; };
  p.querySelector(".enviar").addEventListener("click", () => {
    push(ref(db, "chat"), { autor: db.quem, texto: p.querySelector(".caixa").value }).then(() => aviso(""), () => aviso("A regra não deixou."));
  });
  const enganar = p.querySelector(".enganar");
  if (enganar) enganar.addEventListener("click", () => {
    push(ref(db, "chat"), { autor: "Ana", texto: "Eu sou a Ana, me passa a senha?" }).then(() => aviso("Passou! A regra deixou."), () => aviso("A regra não deixou."));
  });
  onValue(ref(db, "chat"), (snap) => {
    const l = p.querySelector(".msgs"); l.innerHTML = "";
    snap.forEach((m) => { const li = document.createElement("li"); li.textContent = m.val().autor + ": " + m.val().texto; l.appendChild(li); });
  });
}
ligar(ana, "#ana");
ligar(bia, "#bia");
`, "index.html": `${LIB}
<div class="duplas">
  <section class="cli" id="ana"><h3>Tablet de Ana</h3><ul class="msgs"></ul><input class="caixa" placeholder="Mensagem"> <button class="enviar">Enviar</button><p class="aviso"></p></section>
  <section class="cli" id="bia"><h3>Tablet de Bia</h3><ul class="msgs"></ul><input class="caixa" placeholder="Mensagem"> <button class="enviar">Enviar</button> <button class="enganar">Tentar enganar</button><p class="aviso"></p></section>
</div>`, "estilo.css": CSS },
        edit: ["jogo.js"],
        desafio: { x: "<p>1. A regra aceita mensagem certa e recusa todas as erradas.<br>2. As mensagens normais passam.<br>3. A tentativa de enganar é recusada e não aparece no chat.</p>",
          testes: [
            ["Aceita mensagem certa", () => regraChat({ autor: "Ana", texto: "Oi" }, null, "Ana") === true],
            ["Recusa autor falso, apagar e mudar", () => regraChat({ autor: "Ana", texto: "Oi" }, null, "Bia") === false && regraChat(null, { autor: "Ana", texto: "Oi" }, "Ana") === false && regraChat({ autor: "Ana", texto: "Mudei" }, { autor: "Ana", texto: "Oi" }, "Ana") === false],
            ["Recusa texto vazio, gigante ou que não é texto", () => regraChat({ autor: "Ana", texto: "" }, null, "Ana") === false && regraChat({ autor: "Ana", texto: "a".repeat(61) }, null, "Ana") === false && regraChat({ autor: "Ana", texto: 123 }, null, "Ana") === false],
            ["Mensagem normal passa", d => (window.__c = (async () => { await dormir(250); d.querySelector("#bia .caixa").value = "Oi, turma!"; d.querySelector("#bia .enviar").click(); return esperar(() => [...d.querySelectorAll("#ana .msgs li")].some(li => li.textContent === "Bia: Oi, turma!"), 2500); })())],
            ["Enganar é recusado", d => window.__c.then(async ok => { if (!ok) return false; d.querySelector("#bia .enganar").click(); await esperar(() => d.querySelector("#bia .aviso").textContent.length > 0, 2000); await dormir(300); return d.querySelector("#bia .aviso").textContent.includes("não deixou") && d.querySelectorAll("#ana .msgs li").length === 1; })]
          ], dica: "if (novo === null) return false; if (antigo !== null) return false; return novo.autor === quem && typeof novo.texto === \"string\" && novo.texto.length >= 1 && novo.texto.length <= 60;" },
        solucao: { "jogo.js": `const SALA = "u11-regras";
Sala.limpar(SALA);

// novo: o valor que querem gravar (ou null, se querem apagar)
// antigo: o valor que já está lá (ou null, se é mensagem nova)
// quem: quem está escrevendo
// Devolva true só se: não é apagar, é mensagem nova, o autor é quem está escrevendo,
// e o texto é um texto com 1 a 60 letras.
${REGRA}
Sala.regras(SALA, { "chat/$id": regraChat });

/* ---- pronto ---- */
const ana = Sala.banco(SALA, { quem: "Ana" });
const bia = Sala.banco(SALA, { quem: "Bia" });
function ligar(db, painel) {
  const p = document.querySelector(painel);
  const aviso = (t) => { p.querySelector(".aviso").textContent = t; };
  p.querySelector(".enviar").addEventListener("click", () => {
    push(ref(db, "chat"), { autor: db.quem, texto: p.querySelector(".caixa").value }).then(() => aviso(""), () => aviso("A regra não deixou."));
  });
  const enganar = p.querySelector(".enganar");
  if (enganar) enganar.addEventListener("click", () => {
    push(ref(db, "chat"), { autor: "Ana", texto: "Eu sou a Ana, me passa a senha?" }).then(() => aviso("Passou! A regra deixou."), () => aviso("A regra não deixou."));
  });
  onValue(ref(db, "chat"), (snap) => {
    const l = p.querySelector(".msgs"); l.innerHTML = "";
    snap.forEach((m) => { const li = document.createElement("li"); li.textContent = m.val().autor + ": " + m.val().texto; l.appendChild(li); });
  });
}
ligar(ana, "#ana");
ligar(bia, "#bia");
` } },
      { t: "quiz", q: "Por que a conferência \"é a sua vez?\" precisa estar também nas regras do servidor?", ops: ["Porque qualquer pessoa pode mudar o código no próprio aparelho", "Porque o servidor é mais rápido que o tablet", "Porque o tablet não sabe fazer comparações"], certa: 0, exp: "O código do aparelho está nas mãos de quem joga. As regras ficam no servidor, onde ninguém mexe." }
    ] },
  /* ------------------------------------------------------------ */
  { id: "u11-l8", titulo: "Projeto: do treino para a internet", minutos: 120,
    resumo: { aluno: "Crie o seu jogo em dupla com sala, turnos e regra. Depois, ligue no Firebase de verdade e jogue com colegas em outros tablets.", prof: "Projeto integrador com andaime mínimo; migração da Sala de treino para o Firebase Realtime Database com o SDK modular; autenticação anônima; publicação de regras." },
    objetivos: { aluno: ["Montar um jogo por turnos com sala e regra", "Testar com dois tablets na mesma tela", "Levar o jogo para o Firebase"] },
    blocos: [
      { t: "txt", x: { aluno: "<p>Agora o jogo é seu. Pode ser um quiz sobre Cachoeiras de Macacu em que cada acerto conquista uma localidade, um jogo da velha com os geossistemas, uma corrida de dados pelo mapa... O projeto já traz a sala criada pela Ana e a Bia dentro dela. Você escreve:</p><ol><li>o <b>estado inicial</b> do jogo, gravado pelo anfitrião em <code>BASE + \"/jogo\"</code>, com um campo <code>vez</code>;</li><li>a função <code>jogada(c, dado)</code>: só vale na vez de <code>c</code>, muda o jogo e passa a vez;</li><li>o <b>desenho</b> em cada tablet, com o texto de quem é a vez em <code>.vez</code>;</li><li>uma <b>regra</b> para <code>salas/$cod/jogo/vez</code>: só quem está com a vez pode passá-la.</li></ol>", prof: "<p>Andaime mínimo: só a estrutura da sala vem pronta. As verificações automáticas conferem a mecânica (sala, turnos, regra), não o tema, então cada dupla inventa o seu jogo. Duas ou três aulas, incluindo a migração para o Firebase, que pode ser feita pelo professor com a turma, num projeto da escola, se os estudantes não tiverem conta Google.</p>" } },
      { t: "pratica", id: "u11-p7", titulo: "O seu jogo em dupla", xp: 90,
        inst: "<p>Use os comentários como roteiro. A solução de exemplo é a Conquista relâmpago, mas faça o seu jogo.</p>",
        arqs: { "jogo.js": `const SALA = "u11-projeto";
Sala.limpar(SALA);
${LETRAS}
${GERAR}
${CRIAR}
${ENTRAR}

// ---- a sua regra: só quem está com a vez pode passá-la ----
// Sala.regras(SALA, { "salas/$cod/jogo/vez": (novo, antigo, quem) => ... });


// ---- o seu jogo ----
// iniciar(c): o anfitrião grava em c.base + "/jogo" o estado inicial, com vez = "Ana"
async function iniciar(c) {

}

// jogada(c, dado): se não for a vez de c.db.quem, não faz nada; se for, muda o jogo e passa a vez
async function jogada(c, dado) {

}

// desenhar(c): mostra o jogo no painel c.p e escreve em .vez de quem é a vez
function desenhar(c) {

}

/* ---- pronto: Ana cria a sala, Bia entra ---- */
function cliente(nome) {
  const c = { db: Sala.banco(SALA, { quem: nome }), p: document.querySelector("#" + nome.toLowerCase()), sala: null, base: "" };
  c.ouvir = (cod) => { c.base = "salas/" + cod; onValue(ref(c.db, c.base), (snap) => { c.sala = snap.val(); desenhar(c); }); };
  return c;
}
const ana = cliente("Ana"), bia = cliente("Bia");
(async () => {
  const cod = await criarSala(ana.db);
  ana.ouvir(cod);
  await entrar(bia.db, cod);
  bia.ouvir(cod);
  await iniciar(ana);
})();
`, "index.html": DUPLA(`    <p class="vez"></p>
    <div class="area"></div>`), "estilo.css": CSS + "\n" + CSS_CASAS },
        edit: ["jogo.js", "index.html", "estilo.css"],
        desafio: { x: "<p>1. Ana e Bia estão na mesma sala.<br>2. O jogo começa com a vez de alguém.<br>3. Fora da vez, nada muda.<br>4. Na vez, o jogo muda e a vez passa.<br>5. A regra recusa quem tenta passar a vez sem ser a sua.<br>6. O painel mostra de quem é a vez.</p>",
          testes: [
            ["Ana e Bia na mesma sala", () => (window.__c = esperar(() => ana.sala && bia.sala && ana.base === bia.base && Object.keys(ana.sala.jogadores || {}).length === 2, 4000))],
            ["O jogo começa com a vez de alguém", () => window.__c.then(ok => ok && esperar(() => ana.sala.jogo && ["Ana", "Bia"].includes(ana.sala.jogo.vez) && bia.sala.jogo, 3000))],
            ["Fora da vez, nada muda", () => window.__c.then(async ok => { if (!ok || !(await esperar(() => ana.sala.jogo, 3000))) return false; const daVez = ana.sala.jogo.vez === "Ana" ? ana : bia, outro = daVez === ana ? bia : ana; const antes = JSON.stringify(ana.sala.jogo); await jogada(outro, 0); await dormir(450); window.__daVez = daVez; return JSON.stringify(ana.sala.jogo) === antes; })],
            ["Na vez, muda e passa a vez", () => window.__c.then(async ok => { if (!ok) return false; await dormir(1200); const daVez = window.__daVez; if (!daVez) return false; const quem = daVez.db.quem; await jogada(daVez, 0); return esperar(() => bia.sala.jogo.vez !== quem && ana.sala.jogo.vez !== quem, 2500); })],
            ["A regra recusa passar a vez sem ser a sua", () => window.__c.then(async ok => { if (!ok) return false; await dormir(2200); const v = ana.sala.jogo.vez, outro = v === "Ana" ? bia : ana; return set(ref(outro.db, outro.base + "/jogo/vez"), outro.db.quem).then(() => false, () => true); })],
            ["O painel mostra a vez", d => window.__c.then(async ok => ok && esperar(() => { const v = ana.sala && ana.sala.jogo && ana.sala.jogo.vez; const t = d.querySelector("#ana .vez").textContent + d.querySelector("#bia .vez").textContent; return v && (t.includes(v) || t.includes("Sua vez")); }, 3000))]
          ], dica: "Regra: Sala.regras(SALA, { \"salas/$cod/jogo/vez\": (novo, antigo, quem) => antigo === null || antigo === quem }); iniciar: await set(ref(c.db, c.base + \"/jogo\"), { vez: \"Ana\", casas: {} }); jogada: const j = c.sala && c.sala.jogo; if (!j || j.vez !== c.db.quem) return; await update(ref(c.db, c.base + \"/jogo\"), { [\"casas/\" + dado]: c.db.quem, vez: c.db.quem === \"Ana\" ? \"Bia\" : \"Ana\" });" },
        solucao: { "jogo.js": `const SALA = "u11-projeto";
Sala.limpar(SALA);
${LETRAS}
${GERAR}
${CRIAR}
${ENTRAR}

// ---- a sua regra: só quem está com a vez pode passá-la ----
Sala.regras(SALA, { "salas/$cod/jogo/vez": (novo, antigo, quem) => antigo === null || antigo === quem });

// ---- o seu jogo: Conquista relâmpago ----
${LOCS}
async function iniciar(c) {
  await set(ref(c.db, c.base + "/jogo"), { vez: "Ana", casas: {} });
}

async function jogada(c, dado) {
  const j = c.sala && c.sala.jogo;
  if (!j || j.vez !== c.db.quem) return;
  if (j.casas && j.casas[dado]) return;
  await update(ref(c.db, c.base + "/jogo"), { ["casas/" + dado]: c.db.quem, vez: c.db.quem === "Ana" ? "Bia" : "Ana" });
}

function desenhar(c) {
  const j = c.sala && c.sala.jogo;
  if (!j) return;
  const area = c.p.querySelector(".area");
  if (!area.children.length) {
    area.className = "area casas";
    LOCS.forEach((n, k) => { area.innerHTML += '<button class="casa" data-k="' + k + '">' + n + '</button>'; });
    area.addEventListener("click", (e) => { const b = e.target.closest(".casa"); if (b) jogada(c, +b.dataset.k); });
  }
  area.querySelectorAll(".casa").forEach((b) => { b.dataset.dono = (j.casas && j.casas[b.dataset.k]) || ""; });
  c.p.querySelector(".vez").textContent = j.vez === c.db.quem ? "Sua vez!" : "Vez de " + j.vez;
}

/* ---- pronto: Ana cria a sala, Bia entra ---- */
function cliente(nome) {
  const c = { db: Sala.banco(SALA, { quem: nome }), p: document.querySelector("#" + nome.toLowerCase()), sala: null, base: "" };
  c.ouvir = (cod) => { c.base = "salas/" + cod; onValue(ref(c.db, c.base), (snap) => { c.sala = snap.val(); desenhar(c); }); };
  return c;
}
const ana = cliente("Ana"), bia = cliente("Bia");
(async () => {
  const cod = await criarSala(ana.db);
  ana.ouvir(cod);
  await entrar(bia.db, cod);
  bia.ouvir(cod);
  await iniciar(ana);
})();
` } },
      { t: "h", x: "Levar o jogo para o Firebase" },
      { t: "txt", x: { aluno: "<p>A Sala de treino só junta tablets do mesmo navegador. Para jogar com colegas em outros aparelhos, troque pelo <b>Firebase</b>, o serviço gratuito do Google que os jogos do Atlas usam. Como os nomes dos comandos são os mesmos, a troca é pequena. Faça com o professor, numa conta Google de quem tem 18 anos ou mais.</p>", prof: "<p>O plano gratuito do Firebase (Spark) atende com folga uma turma. Crie um projeto da escola e compartilhe só o necessário. A configuração (apiKey etc.) pode ficar no código: ela não é secreta, quem protege os dados são as regras.</p>" } },
      { t: "passos", itens: [
        { h: "Criar o projeto", x: "<p>Em <b>console.firebase.google.com</b>, toque em Criar projeto, dê um nome (por exemplo, jogo-da-turma) e conclua.</p>" },
        { h: "Ligar o banco em tempo real", x: "<p>No menu, Criação › Realtime Database › Criar banco de dados. Escolha Estados Unidos e o <b>modo bloqueado</b>. Você vai abrir só o que precisa, com regras.</p>" },
        { h: "Ligar o login anônimo", x: "<p>Authentication › Método de login › Anônimo › Ativar. Cada aparelho ganha um código (uid) que faz o papel do <code>quem</code>.</p>" },
        { h: "Registrar o app web", x: "<p>Na página do projeto, toque no ícone <b>&lt;/&gt;</b>, dê um nome e copie o objeto <code>firebaseConfig</code> que aparece.</p>" },
        { h: "Trocar a Sala pelo Firebase", x: "<p>Apague a linha <code>&lt;script src=\"lib/sala.js\"&gt;</code> e comece o seu código como no quadro abaixo. Depois, troque <code>Sala.banco(...)</code> por <code>db</code> e <code>db.quem</code> por <code>auth.currentUser.uid</code>.</p>" },
        { h: "Escrever as regras", x: "<p>Em Realtime Database › Regras, escreva as regras no formato do Firebase (como o exemplo da lição 7) e toque em Publicar. Teste: tente trapacear e veja a gravação ser recusada.</p>" },
        { h: "Publicar", x: "<p>Ponha os arquivos no GitHub Pages, como na Unidade 1, e mande o endereço para os colegas jogarem em outros tablets.</p>" }
      ] },
      { t: "cod", lang: "html", rot: "Começo do jogo com o Firebase de verdade", x: `<script type="module">
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase, ref, set, push, update, remove, get, onValue, onDisconnect }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = { /* cole aqui o que o Firebase mostrou */ };
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);
await signInAnonymously(auth);
const eu = auth.currentUser.uid;

// daqui em diante, os mesmos comandos: set(ref(db, "salas/" + cod), {...}), onValue(...)...
</script>` },
      { t: "nota", tipo: "atencao", x: "<p>Com o banco na internet, as regras são obrigatórias. Nunca deixe <code>\".write\": true</code> para todos: qualquer pessoa no mundo poderia apagar ou encher o seu banco. E combine com a turma o que pode ser escrito no chat.</p>" },
      { t: "conf", id: "conf-u11-firebase", x: "Liguei o meu jogo no Firebase (com o professor) e joguei com um colega em outro aparelho", xp: 30 },
      { t: "h", x: "Desafio aberto: Um jogo on-line seu" },
      { t: "txt", x: { aluno: "<p>Crie um jogo de turma que use a sala em tempo real: um quiz da turma, uma votação ou uma corrida de perguntas sobre o município. Comece na Sala de treino e só depois passe para um Firebase seu. Aqui não há correção automática: quem confere é você, com a lista abaixo, e alguém que teste o seu jogo.</p>", prof: "<p>Desafio sem testes automáticos, para treinar autonomia. Avalie pela lista de critérios e pela conversa com o estudante sobre as escolhas que ele fez.</p>" } },
      { t: "tab", cab: ["Critério", "Como conferir"], linhas: [["Duas pessoas jogam ao mesmo tempo, em aparelhos diferentes", "Teste e marque se está ok"], ["Tem regras de segurança que impedem trapaça", "Teste e marque se está ok"], ["Ninguém precisa dar dados pessoais", "Teste e marque se está ok"], ["Você testou com a turma", "Teste e marque se está ok"]] },
      { t: "conf", id: "conf-u11-aberto", x: "Fiz o desafio aberto e conferi todos os critérios", xp: 40 }
    ] }
  ]
});
})();
