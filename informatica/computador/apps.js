/* Computador do Atlas — aplicativos dos módulos 5 a 10 da Informática básica (parte 1):
   E-mail, Ferramenta de Captura, Leitor de PDF e páginas de treino do Navegador.
   Carregado antes de sim.js; sim.js chama cada função de SIM_EXT com o kit interno. */
window.SIM_EXT = window.SIM_EXT || [];
window.SIM_EXT.push(function (K) {
"use strict";
const { I, APPS, PROGRAMAS, ATALHOS, PAGINAS, BUSCA, API, EXT, EXT_TIPO, EXT_RESET, EXT_TECLA, MODO, tela, $, $$, esc, criarJanela, fechar, marca, novoArq, achar, filhos, nomeLivre, redesenhar, aviso, dialogo, mostrarMenu, abrirExplorador, abrirNavegador, ajustarEntrada } = K;

/* ---------- ícones ---------- */
Object.assign(I, {
  correio: '<svg viewBox="0 0 48 48"><rect x="5" y="10" width="38" height="28" rx="3" fill="#fff" stroke="#c0392b" stroke-width="2.4"/><path d="M6 12l18 14 18-14" fill="none" stroke="#c0392b" stroke-width="2.6"/></svg>',
  captura: '<svg viewBox="0 0 48 48"><rect x="6" y="8" width="36" height="26" rx="2" fill="none" stroke="#7a4fb3" stroke-width="2.6" stroke-dasharray="5 3"/><circle cx="16" cy="38" r="4" fill="none" stroke="#333" stroke-width="2.4"/><circle cx="30" cy="38" r="4" fill="none" stroke="#333" stroke-width="2.4"/><path d="M19 35l13-14M27 35L14 21" stroke="#333" stroke-width="2.4"/></svg>',
  leitorpdf: '<svg viewBox="0 0 48 48"><path d="M11 4h18l10 10v30H11z" fill="#fff" stroke="#d13438" stroke-width="2.4"/><rect x="15" y="24" width="20" height="10" rx="2" fill="#d13438"/></svg>'
});
Object.assign(APPS, { correio: { nome: "E-mail", ico: "correio" }, captura: { nome: "Ferramenta de Captura", ico: "captura" }, leitorpdf: { nome: "Leitor de PDF", ico: "leitorpdf" } });
PROGRAMAS.splice(3, 0, ["correio", "E-mail"], ["captura", "Ferramenta de Captura"]);

/* atalhos extras na área de trabalho, só durante a missão que pede */
const ATALHOS_BASE = ATALHOS.slice();
K.atalhoDesk = (app, nome) => { if (!ATALHOS.some(a => a[0] === app)) ATALHOS.push([app, nome]); };
EXT_RESET.push(() => { ATALHOS.length = 0; ATALHOS_BASE.forEach(a => ATALHOS.push(a)); });
K.SIM.atalho = K.atalhoDesk;

/* ======================================================================
   E-MAIL
   ====================================================================== */
const CONTA = { nome: "Você", end: "voce@escola.exemplo" };
const MSGS = {
  helena: { de: "Profa. Helena", end: "helena.prof@escola.exemplo", hora: "09:12", assunto: "Trabalho sobre os rios", golpe: false,
    corpo: "<p>Bom dia, turma!</p><p>Quem já terminou o resumo sobre os rios de Cachoeiras de Macacu pode me enviar por aqui: responda esta mensagem e anexe o arquivo <b>Resumo dos rios.txt</b>.</p><p>Abraço,<br>Helena</p>",
    sinais: "Remetente conhecido, com o endereço da escola. Não pede senha nem dinheiro." },
  secretaria: { de: "Secretaria da Escola", end: "secretaria@escola.exemplo", hora: "08:40", assunto: "Reunião de responsáveis na sexta", golpe: false,
    corpo: "<p>Prezadas famílias,</p><p>A reunião de responsáveis será na sexta-feira, às 18h, no pátio. Vamos apresentar os trabalhos da Feira de Ciências.</p><p>Secretaria da Escola</p>",
    sinais: "Endereço da escola, assunto esperado, nenhum pedido de dados, senha ou pagamento." },
  biblioteca: { de: "Biblioteca da Escola", end: "biblioteca@escola.exemplo", hora: "Ontem", assunto: "Novos livros sobre a Mata Atlântica", golpe: false,
    corpo: '<p>Olá!</p><p>Chegaram livros novos sobre a Mata Atlântica e os rios do município. Para conhecer os mapas da região, visite o site do Atlas:</p><p><a data-link="atlasmacacu.com.br">atlasmacacu.com.br</a></p>',
    sinais: "Só informa. E o link leva exatamente para o endereço que aparece escrito." },
  banco: { de: "Banco Seguro", end: "alerta@bancoseguro-atualiza.xyz", hora: "07:58", assunto: "URGENTE: sua conta será bloqueada em 24 horas", golpe: true,
    corpo: '<p>Prezado cliente,</p><p>Detectamos um problema no seu cadastro. Para não ter a conta <b>bloqueada</b>, confirme seus dados e sua senha agora mesmo:</p><p><a data-link="bancoseguro-atualiza.xyz/login">www.bancoseguro.com.br/atualizar</a></p><p>Atenciosamente, Central de Segurança</p>',
    sinais: "Pressa (24 horas), ameaça de bloqueio, pedido de senha, endereço estranho (.xyz) e um link que mostra um endereço mas leva para outro." },
  premio: { de: "Sorteio Oficial", end: "premios@sorteio-gratis.top", hora: "Ontem", assunto: "PARABÉNS!!! Você ganhou um tablet novo", golpe: true,
    corpo: '<p>Você foi sorteado(a)!!! Para receber o seu tablet, pague só o frete de R$ 9,90 nas próximas 2 horas.</p><p><a data-link="premio-tablet.exemplo">Quero meu prêmio</a></p>',
    sinais: "Prêmio de um sorteio do qual você não participou, pedido de pagamento, pressa e muitas exclamações." },
  suporte: { de: "Suporte da Escola", end: "suporte@escoIa-exemplo.com", hora: "Ontem", assunto: "Sua senha expira hoje", golpe: true,
    corpo: "<p>Prezado(a) estudante,</p><p>Sua senha expira hoje. Para não perder o acesso, <b>responda este e-mail com a sua senha atual</b>.</p><p>Equipe de Suporte</p>",
    sinais: "Ninguém de verdade pede a sua senha por e-mail. E o endereço imita o da escola: tem um I maiúsculo no lugar do l e termina em .com." },
  entrega: { de: "Entregas Rápidas", end: "rastreio@entrega-pendente.info", hora: "Seg", assunto: "Sua encomenda está retida", golpe: true,
    corpo: '<p>Sua encomenda está retida. Pague a taxa de liberação de R$ 4,90 em até 2 horas, ou ela volta ao remetente.</p><p><a data-link="entrega-pendente.info/pagar">Pagar taxa</a></p>',
    sinais: "Você não estava esperando encomenda, há pressa e pedido de pagamento por link." }
};
let EM;
const estadoEmail = (o = {}) => ({ logado: o.logado !== false, conta: Object.assign({}, CONTA), msgs: (o.msgs || ["helena", "secretaria", "biblioteca"]).map(id => Object.assign({ id, lida: false, classe: null, pasta: "entrada" }, MSGS[id])), enviados: [] });
EM = estadoEmail();
EXT_RESET.push(() => { EM = estadoEmail(); });
K.SIM.correio = o => { EM = estadoEmail(o); };

function abrirCorreio() {
  const ja = K.JAN.find(j => j.app === "correio"); if (ja) { K.focar(ja); return ja; }
  const j = criarJanela("correio", "E-mail", 820, 520);
  j.pasta = "entrada"; j.msg = null; j.modo = "ler";
  j.atualizar = () => desenharCorreio(j);
  j.corpo.addEventListener("click", e => cliqueCorreio(j, e));
  j.corpo.addEventListener("input", e => { if (e.target.matches("[data-senha]")) medirSenha(j); });
  j.corpo.addEventListener("change", e => { if (e.target.matches("[data-duas]") && e.target.checked) marca("duas-etapas"); });
  j.corpo.addEventListener("pointerover", e => { const a = e.target.closest("[data-link]"); if (a) verLink(j, a); });
  let tLongo; j.corpo.addEventListener("pointerdown", e => { const a = e.target.closest("[data-link]"); if (a) tLongo = setTimeout(() => verLink(j, a), 450); });
  j.corpo.addEventListener("pointerup", () => clearTimeout(tLongo));
  j.corpo.addEventListener("contextmenu", e => { const a = e.target.closest("[data-link]"); if (a) { e.preventDefault(); verLink(j, a); } });
  desenharCorreio(j);
  return j;
}
function verLink(j, a) {
  const st = j.corpo.querySelector(".em-link"); if (st) st.textContent = "Este link leva para: " + a.dataset.link;
  marca("viu-link", { msg: j.msg, url: a.dataset.link });
}
function desenharCorreio(j) {
  if (!EM.logado) return telaEntrar(j);
  const ms = EM.msgs.filter(m => m.pasta === j.pasta);
  const lista = j.pasta === "enviados" ? EM.enviados.map((m, k) => `<button class="em-it lida" data-env="${k}"><b>Para: ${esc(m.para)}</b><span>${esc(m.assunto || "(sem assunto)")}</span></button>`).join("") || '<p class="em-vazio">Nada enviado ainda.</p>'
    : ms.map(m => `<button class="em-it ${m.lida ? "lida" : ""} ${j.msg === m.id ? "sel" : ""}" data-msg="${m.id}"><b>${esc(m.de)}</b><span>${esc(m.assunto)}</span><small>${m.hora}${m.classe ? (m.classe === "golpe" ? " · marcada como golpe" : " · segura") : ""}</small></button>`).join("") || '<p class="em-vazio">Nenhuma mensagem aqui.</p>';
  const n = EM.msgs.filter(m => m.pasta === "entrada" && !m.lida).length;
  j.corpo.innerHTML = `<div class="em-topo"><b>E-mail</b><span class="em-conta" data-a="conta" role="button" tabindex="0">${esc(EM.conta.nome)} · ${esc(EM.conta.end)} ▾</span></div>
  <div class="em-meio"><nav class="em-nav"><button class="em-escrever" data-a="escrever">✎ Escrever</button>
    <button data-p="entrada" class="${j.pasta === "entrada" ? "on" : ""}">Caixa de entrada${n ? ` <i>${n}</i>` : ""}</button>
    <button data-p="enviados" class="${j.pasta === "enviados" ? "on" : ""}">Enviados</button>
    <button data-p="lixo" class="${j.pasta === "lixo" ? "on" : ""}">Lixo eletrônico</button></nav>
    <div class="em-lista">${lista}</div><div class="em-ler"></div></div><div class="em-link status-app"></div>`;
  const ler = j.corpo.querySelector(".em-ler");
  if (j.modo === "escrever") return desenharEscrever(j, ler);
  const m = EM.msgs.find(x => x.id === j.msg && x.pasta === j.pasta);
  if (!m) { ler.innerHTML = '<p class="em-vazio">Escolha uma mensagem para ler.</p>'; return; }
  ler.innerHTML = `<h3>${esc(m.assunto)}</h3><p class="em-de"><b>${esc(m.de)}</b> &lt;${esc(m.end)}&gt;<br><small>Para: ${esc(EM.conta.end)} · ${m.hora}</small></p><div class="em-corpo">${m.corpo}</div>
    <div class="em-acoes"><button data-a="responder">↩ Responder</button><button data-a="excluir">Excluir</button></div>
    <div class="em-classe"><span>Esta mensagem é:</span><button data-cl="seguro" class="${m.classe === "seguro" ? "on" : ""}">Segura</button><button data-cl="golpe" class="${m.classe === "golpe" ? "on g" : ""}">Golpe: denunciar</button></div>
    ${m.classe ? `<div class="em-fb ${(m.classe === "golpe") === m.golpe ? "ok" : "erro"}">${(m.classe === "golpe") === m.golpe ? "Isso mesmo!" : "Olhe de novo."} ${esc(m.sinais)}</div>` : ""}`;
}
function desenharEscrever(j, el) {
  const r = j.rasc;
  el.innerHTML = `<h3>${r.resp ? "Responder" : "Nova mensagem"}</h3>
    <label class="em-campo">Para <input data-f="para" value="${esc(r.para)}" autocapitalize="off" spellcheck="false"></label>
    <label class="em-campo">Assunto <input data-f="assunto" value="${esc(r.assunto)}"></label>
    <textarea data-f="texto" placeholder="Escreva a mensagem">${esc(r.texto)}</textarea>
    <div class="em-anexos">${r.anexos.map(id => achar(id)).filter(Boolean).map(f => `<span class="em-chip">📎 ${esc(f.nome)}</span>`).join("")}</div>
    <div class="em-acoes"><button class="pri" data-a="enviar">Enviar</button><button data-a="anexar">📎 Anexar arquivo</button><button data-a="descartar">Descartar</button></div>`;
  el.querySelectorAll("[data-f]").forEach(i => { ajustarEntrada(i); i.addEventListener("input", () => { r[i.dataset.f] = i.value; }); });
}
function telaEntrar(j) {
  if (j.modo === "criar") {
    j.corpo.innerHTML = `<div class="em-login"><h2>Criar conta de e-mail</h2><p class="mut">Conta de treino: nada sai do Computador do Atlas.</p>
      <label>Seu nome <input data-c="nome" autocomplete="off"></label>
      <label>Endereço <span class="em-end"><input data-c="usuario" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="ana.souza">@escola.exemplo</span></label>
      <label>Senha <input data-c="senha" data-senha type="password" autocomplete="off"></label>
      <label class="em-ver"><input type="checkbox" data-a="mostrar"> Mostrar senha</label>
      <div class="medidor"><i></i></div><ul class="em-reg"></ul>
      <label class="em-ver"><input type="checkbox" data-duas> Ativar a verificação em duas etapas (um código no celular a cada entrada nova)</label>
      <p class="em-erro"></p><div class="em-acoes"><button class="pri" data-a="criar">Criar conta</button><button data-a="voltar-login">Voltar</button></div></div>`;
    j.corpo.querySelectorAll("input").forEach(ajustarEntrada); medirSenha(j); return;
  }
  j.corpo.innerHTML = `<div class="em-login"><h2>Entrar no e-mail</h2>
    <label>E-mail <input data-c="end" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="voce@escola.exemplo"></label>
    <label>Senha <input data-c="senha" type="password" autocomplete="off"></label>
    <p class="em-erro"></p><div class="em-acoes"><button class="pri" data-a="entrar">Entrar</button><button data-a="ir-criar">Criar conta</button></div>
    <p class="mut">Em computador ou tablet da escola, sempre saia da conta quando terminar.</p></div>`;
  j.corpo.querySelectorAll("input").forEach(ajustarEntrada);
}
const COMUNS = ["123456", "12345678", "123456789", "senha", "senha123", "qwerty", "abc123", "111111", "000000", "escola", "macacu", "brasil", "vasco", "flamengo"];
function avaliarSenha(s, nome = "", usuario = "") {
  const low = s.toLowerCase(), cats = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter(r => r.test(s)).length;
  const comum = COMUNS.some(c => low === c || (low.includes(c) && s.length < 12)) || (nome && nome.length > 2 && low.includes(nome.toLowerCase().split(" ")[0])) || (usuario && usuario.length > 2 && low.includes(usuario.toLowerCase()));
  const frase = s.trim().split(/[\s\-_.]+/).filter(w => w.length >= 3).length >= 3 && s.length >= 16;
  const regras = [[s.length >= 12, "Pelo menos 12 caracteres"], [cats >= 3, "Misture três tipos: minúsculas, MAIÚSCULAS, números ou símbolos (ou use uma frase de 3 palavras ou mais)"], [!comum && s.length > 0, "Não é uma senha comum e não usa o seu nome"]];
  const forte = !comum && ((s.length >= 12 && cats >= 3) || frase);
  const nivel = !s ? 0 : forte ? 3 : (s.length >= 8 && cats >= 2 && !comum) ? 2 : 1;
  return { nivel, forte, regras, frase };
}
K.avaliarSenha = avaliarSenha;
function medirSenha(j) {
  const v = n => (j.corpo.querySelector(`[data-c="${n}"]`) || {}).value || "";
  const a = avaliarSenha(v("senha"), v("nome"), v("usuario"));
  const m = j.corpo.querySelector(".medidor i"); if (!m) return;
  m.style.width = [4, 33, 66, 100][a.nivel] + "%"; m.style.background = ["#ccc", "#d13438", "#e8a91f", "#2e9e5b"][a.nivel];
  j.corpo.querySelector(".medidor").dataset.t = ["", "Fraca", "Média", "Forte"][a.nivel];
  j.corpo.querySelector(".em-reg").innerHTML = a.regras.map(([ok, t]) => `<li class="${ok || (a.frase && t.startsWith("Misture")) ? "ok" : ""}">${ok || (a.frase && t.startsWith("Misture")) ? "✓" : "•"} ${t}</li>`).join("");
  if (a.forte && !j.jaForte) { j.jaForte = true; marca("senha-forte"); }
  if (!a.forte) j.jaForte = false;
}
function cliqueCorreio(j, e) {
  const b = e.target.closest("button,[data-a],input[type=checkbox]"); if (!b) return;
  const q = n => (j.corpo.querySelector(`[data-c="${n}"]`) || {}).value || "";
  const erro = t => { const p = j.corpo.querySelector(".em-erro"); if (p) p.textContent = t; };
  if (b.dataset.p) { j.pasta = b.dataset.p; j.msg = null; j.modo = "ler"; marca("pasta-email", { pasta: j.pasta }); return desenharCorreio(j); }
  if (b.dataset.msg) { j.msg = b.dataset.msg; j.modo = "ler"; const m = EM.msgs.find(x => x.id === j.msg); m.lida = true; marca("leu-email", { id: m.id, de: m.de }); return desenharCorreio(j); }
  if (b.dataset.cl) { const m = EM.msgs.find(x => x.id === j.msg); m.classe = b.dataset.cl; const certo = (m.classe === "golpe") === m.golpe; marca("classificou", { id: m.id, classe: m.classe, certo }); if (m.classe === "golpe" && certo) aviso("Mensagem denunciada como golpe."); return desenharCorreio(j); }
  const a = b.dataset.a; if (!a) return;
  if (a === "mostrar") { const s = j.corpo.querySelector("[data-senha]"); s.type = b.checked ? "text" : "password"; return; }
  if (a === "conta") { const r = b.getBoundingClientRect(); return mostrarMenu(Math.max(4, r.right - 200), r.bottom, [[EM.conta.end, () => {}], "-", ["Sair da conta", () => { EM.logado = false; j.modo = "entrar"; marca("saiu-conta"); aviso("Você saiu da conta de e-mail."); desenharCorreio(j); }]]); }
  if (a === "escrever") { j.rasc = { para: "", assunto: "", texto: "", anexos: [] }; j.modo = "escrever"; marca("escrever-email"); return desenharCorreio(j); }
  if (a === "responder") { const m = EM.msgs.find(x => x.id === j.msg); j.rasc = { para: m.end, assunto: "Re: " + m.assunto, texto: "", anexos: [], resp: m.id }; j.modo = "escrever"; marca("respondeu", { id: m.id }); return desenharCorreio(j); }
  if (a === "excluir") { const m = EM.msgs.find(x => x.id === j.msg); m.pasta = "lixo"; j.msg = null; marca("excluiu-email", { id: m.id }); return desenharCorreio(j); }
  if (a === "descartar") { j.modo = "ler"; return desenharCorreio(j); }
  if (a === "anexar") return escolherArquivo("Anexar arquivo", ["docs", "nuvem", "imgs", "desk"], null, f => { if (!j.rasc.anexos.includes(f.id)) j.rasc.anexos.push(f.id); marca("anexou", { nome: f.nome }); desenharCorreio(j); });
  if (a === "enviar") {
    const r = j.rasc; if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(r.para.trim())) return aviso("Confira o endereço em Para: ele precisa ter @ e um domínio, como nome@escola.exemplo.");
    const env = { para: r.para.trim(), assunto: r.assunto, texto: r.texto, anexos: r.anexos.map(id => (achar(id) || {}).nome).filter(Boolean), resp: r.resp };
    EM.enviados.push(env); j.modo = "ler"; j.pasta = "enviados"; marca("enviou", env); aviso("Mensagem enviada."); return desenharCorreio(j);
  }
  if (a === "ir-criar") { j.modo = "criar"; marca("abriu-criar-conta"); return desenharCorreio(j); }
  if (a === "voltar-login") { j.modo = "entrar"; return desenharCorreio(j); }
  if (a === "entrar") { const end = q("end").trim().toLowerCase(); if (!end.includes("@")) return erro("Digite o seu e-mail completo, com @."); if (!q("senha")) return erro("Digite a senha."); EM.logado = true; EM.conta.end = end; j.modo = "ler"; marca("entrou-conta", { end }); return desenharCorreio(j); }
  if (a === "criar") {
    const nome = q("nome").trim(), us = q("usuario").trim().toLowerCase(), s = q("senha");
    if (!nome || !us) return erro("Preencha o nome e o endereço.");
    if (!/^[a-z0-9._]+$/.test(us)) return erro("No endereço, use só letras sem acento, números, ponto ou _.");
    const av = avaliarSenha(s, nome, us); const duas = !!(j.corpo.querySelector("[data-duas]") || {}).checked;
    if (!av.forte) { marca("tentou-senha-fraca"); return erro("Senha fraca. Siga as dicas embaixo do medidor até ele ficar verde."); }
    EM.logado = true; EM.conta = { nome, end: us + "@escola.exemplo" }; j.modo = "ler"; marca("criou-conta", { forte: av.forte, duas, end: EM.conta.end }); aviso("Conta criada!"); return desenharCorreio(j);
  }
}
K.correio = () => EM;
EXT.correio = abrirCorreio;

/* escolher um arquivo (usado por e-mail, editor de texto e apresentações) */
function escolherArquivo(titulo, pastas, filtro, cb) {
  const itens = [];
  const varrer = (pai, rot) => filhos(pai).forEach(f => { if (f.tipo === "pasta") varrer(f.id, rot + " › " + f.nome); else if (!filtro || filtro(f)) itens.push([f, rot]); });
  pastas.forEach(p => varrer(p, { docs: "Documentos", nuvem: "Nuvem do Atlas", imgs: "Imagens", desk: "Área de trabalho", down: "Downloads" }[p] || p));
  dialogo(`<h3>${esc(titulo)}</h3><div class="esc-arq">${itens.length ? itens.map(([f, rot], k) => `<button data-k="${k}">${f.tipo === "img" ? `<img src="${f.src}" alt="">` : `<span class="ic">${I[f.tipo] || I.txt}</span>`}<span><b>${esc(f.nome)}</b><small>${esc(rot)}</small></span></button>`).join("") : "<p>Nenhum arquivo encontrado.</p>"}</div><div class="bts"><button data-x>Cancelar</button></div>`, (d, fe) => {
    d.querySelector("[data-x]").onclick = fe;
    d.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { fe(); cb(itens[+b.dataset.k][0]); });
  });
}
K.escolherArquivo = escolherArquivo;

/* ======================================================================
   LEITOR DE PDF
   ====================================================================== */
function abrirPdf(id) {
  const f = achar(id); if (!f) return;
  const j = criarJanela("leitorpdf", f.nome + " - Leitor de PDF", 640, 500);
  j.corpo.innerHTML = `<div class="menu-app"><button data-p="imprimir">Imprimir</button><span class="pdf-info">Página 1 de 1</span></div><div class="pdf-v"><div class="pdf-pag"><h3>${esc(f.nome.replace(/\.pdf$/i, ""))}</h3>${f.capa ? `<img src="${f.capa}" alt="">` : f.html ? `<div class="pdf-doc">${f.html}</div>` : "<p>Documento de treino em PDF. O PDF guarda a página do jeito que ela foi feita: abre igual em qualquer computador, tablet ou celular, e é bom para imprimir.</p>"}<p class="pdf-rod">Arquivo de treino do Computador do Atlas</p></div></div>`;
  j.corpo.querySelector('[data-p="imprimir"]').onclick = () => dialogo(`<h3>Imprimir</h3><p>Impressora: <b>Impressora da sala de informática</b><br>Páginas: todas · Cópias: 1</p><p class="mut">No computador da escola, confira a impressora certa antes de imprimir.</p><div class="bts"><button class="pri" data-ok>Imprimir</button><button data-x>Cancelar</button></div>`, (d, fe) => { d.querySelector("[data-x]").onclick = fe; d.querySelector("[data-ok]").onclick = () => { fe(); marca("imprimiu", { nome: f.nome }); aviso("Enviado para a impressora (de mentira)."); }; });
  marca("abriu-pdf", { nome: f.nome, id: f.id });
  return j;
}
EXT_TIPO.pdf = abrirPdf;
EXT.leitorpdf = id => id ? abrirPdf(id) : aviso("Abra um arquivo PDF pelo Explorador de arquivos.");

/* ======================================================================
   FERRAMENTA DE CAPTURA
   ====================================================================== */
const FUNDOS = { "fundo-macuco": "../img/macuco.jpg", "fundo-bacia": "../img/bacia.jpg" };
function carregar(src) { return new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; }); }
let capAtiva = false;
function capturar() {
  if (capAtiva) return; capAtiva = true;
  marca("abriu-captura");
  const ov = document.createElement("div"); ov.className = "cap-ov";
  ov.innerHTML = `<div class="cap-dica">${MODO === "tablet" ? "Arraste o dedo" : "Arraste com o mouse"} para escolher a área da captura. <button data-x>Cancelar</button></div><div class="cap-ret"></div>`;
  tela.appendChild(ov);
  const ret = ov.querySelector(".cap-ret"); let ini = null, pid = null;
  const sair = () => { capAtiva = false; ov.remove(); document.removeEventListener("pointermove", mv); document.removeEventListener("pointerup", up); };
  ov.querySelector("[data-x]").onclick = e => { e.stopPropagation(); sair(); };
  const t = () => tela.getBoundingClientRect();
  ov.addEventListener("pointerdown", e => { if (e.target.closest("[data-x]")) return; e.preventDefault(); pid = e.pointerId; ini = { x: e.clientX - t().left, y: e.clientY - t().top }; ret.style.cssText = `display:block;left:${ini.x}px;top:${ini.y}px;width:0;height:0`; });
  const mv = e => { if (!ini || e.pointerId !== pid) return; const x = e.clientX - t().left, y = e.clientY - t().top; ret.style.left = Math.min(x, ini.x) + "px"; ret.style.top = Math.min(y, ini.y) + "px"; ret.style.width = Math.abs(x - ini.x) + "px"; ret.style.height = Math.abs(y - ini.y) + "px"; };
  const up = e => { if (!ini || e.pointerId !== pid) return; const r = { x: parseFloat(ret.style.left), y: parseFloat(ret.style.top), w: parseFloat(ret.style.width), h: parseFloat(ret.style.height) }; ini = null;
    if (r.w < 20 || r.h < 20) { ret.style.display = "none"; return; }
    sair(); gerarCaptura(r); };
  document.addEventListener("pointermove", mv); document.addEventListener("pointerup", up);
  EXT_TECLA.unshift(function escCap(e) { if (!capAtiva) { EXT_TECLA.splice(EXT_TECLA.indexOf(escCap), 1); return; } if (e.key === "Escape") { sair(); return false; } });
}
async function gerarCaptura(r) {
  const T = tela.getBoundingClientRect(), W = Math.round(T.width), H = Math.round(T.height);
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d");
  const cls = Object.keys(FUNDOS).find(k => tela.classList.contains(k));
  if (tela.classList.contains("fundo-azul")) { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#0a4a8a"); g.addColorStop(1, "#3b8fd8"); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  else { const im = await carregar(cls ? FUNDOS[cls] : "../img/serra.jpg"); c.fillStyle = "#1d3b2a"; c.fillRect(0, 0, W, H); if (im) { const s = Math.max(W / im.width, H / im.height); c.drawImage(im, (W - im.width * s) / 2, (H - im.height * s) / 2, im.width * s, im.height * s); } }
  const fontes = [];
  const jans = K.JAN.filter(j => !j.min).sort((a, b) => (+a.el.style.zIndex) - (+b.el.style.zIndex));
  for (const j of jans) {
    const b = j.el.getBoundingClientRect(), x = b.left - T.left, y = b.top - T.top;
    c.fillStyle = "#fff"; c.fillRect(x, y, b.width, b.height); c.fillStyle = "#f3f3f3"; c.fillRect(x, y, b.width, 36);
    c.fillStyle = "#222"; c.font = "12px sans-serif"; c.fillText(j.titulo || "", x + 32, y + 22, b.width - 180);
    c.strokeStyle = "#bbb"; c.strokeRect(x + .5, y + .5, b.width - 1, b.height - 1);
    j.el.querySelectorAll(".pg h1, .pg h2, .doc-pag h1, .ap-tit").forEach(h => { const hb = h.getBoundingClientRect(); if (hb.width && hb.top >= b.top && hb.bottom <= b.bottom) { c.fillStyle = "#111"; c.font = "bold 18px sans-serif"; c.fillText(h.textContent.slice(0, 60), hb.left - T.left, hb.top - T.top + 18, hb.width); } });
    for (const im of j.el.querySelectorAll("img")) {
      const ib = im.getBoundingClientRect(); if (!ib.width || !im.complete || !im.naturalWidth) continue;
      const vb = { l: Math.max(ib.left, b.left), t: Math.max(ib.top, b.top + 36), r: Math.min(ib.right, b.right), b: Math.min(ib.bottom, b.bottom) };
      if (vb.r <= vb.l || vb.b <= vb.t) continue;
      try { c.save(); c.beginPath(); c.rect(vb.l - T.left, vb.t - T.top, vb.r - vb.l, vb.b - vb.t); c.clip(); c.drawImage(im, ib.left - T.left, ib.top - T.top, ib.width, ib.height); c.restore(); } catch (e) { c.restore(); }
      const ov = Math.max(0, Math.min(vb.r - T.left, r.x + r.w) - Math.max(vb.l - T.left, r.x)) * Math.max(0, Math.min(vb.b - T.top, r.y + r.h) - Math.max(vb.t - T.top, r.y));
      if (ov > 0.35 * (vb.r - vb.l) * (vb.b - vb.t) || ov > 0.6 * r.w * r.h) fontes.push((im.getAttribute("src") || "").split("/").pop());
    }
  }
  const out = document.createElement("canvas"); out.width = Math.round(r.w); out.height = Math.round(r.h);
  out.getContext("2d").drawImage(cv, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
  let src; try { src = out.toDataURL("image/png"); } catch (e) { src = "../img/serra.jpg"; }
  let pasta = K.FS.find(f => f.tipo === "pasta" && f.pai === "imgs" && f.nome === "Capturas de tela"); if (!pasta) pasta = novoArq("imgs", "Capturas de tela", "pasta");
  const n = K.FS.filter(f => f.pai === pasta.id).length + 1;
  const f = novoArq(pasta.id, nomeLivre(pasta.id, `Captura de tela (${n}).png`), "img", { src, leg: "Captura de tela", captura: true, fontes });
  marca("capturou", { id: f.id, nome: f.nome, fontes, w: r.w, h: r.h });
  redesenhar();
  const av = document.createElement("div"); av.className = "cap-aviso"; av.innerHTML = `<img src="${src}" alt=""><div><b>Captura salva</b><br><small>Imagens › Capturas de tela</small><br><button data-ab>Abrir</button> <button data-x>Fechar</button></div>`;
  tela.appendChild(av); av.querySelector("[data-x]").onclick = () => av.remove(); av.querySelector("[data-ab]").onclick = () => { av.remove(); K.abrirItem(f.id, true); };
  setTimeout(() => av.remove(), 9000);
}
EXT.captura = capturar;
EXT_TECLA.push(e => { const k = (e.key || "").toLowerCase(); if (k === "printscreen" || (k === "s" && e.shiftKey && (e.ctrlKey || e.metaKey))) { e.preventDefault && e.preventDefault(); capturar(); return false; } });
document.addEventListener("keyup", e => { if (e.key === "PrintScreen") capturar(); });
K.EXT_POS.push(() => {
  const dir = $("#barra .dir"); if (!dir || $("#b-cap")) return;
  const b = document.createElement("button"); b.className = "bandeja"; b.id = "b-cap"; b.title = "Ferramenta de Captura"; b.textContent = "Captura";
  b.onclick = capturar; dir.insertBefore(b, dir.firstChild);
});

/* ======================================================================
   PÁGINAS DE TREINO DO NAVEGADOR
   ====================================================================== */
const MAPAS = [["relevo", "Relevo", "As serras ao norte e as baixadas ao sul: a altitude muda muito dentro do município."], ["hidrografia", "Hidrografia", "Os rios que descem da serra, como o Macacu e o Guapiaçu."], ["localidades", "Localidades", "Os distritos, bairros e localidades de Cachoeiras de Macacu."]];
Object.assign(PAGINAS, {
  "atlasmacacu.com.br/mapas": () => ({ t: "Mapas · Atlas Macacu", h: `<h1>Mapas</h1><p>Alguns mapas do Atlas Macacu. No Atlas impresso, que está na sua escola, cada mapa tem uma página com legenda e texto. <i>(Página de treino.)</i></p>${MAPAS.map(([id, n, d]) => `<div class="mapa-cx"><h2>Mapa: ${n}</h2><img src="../img/mapas/${id}.webp" alt="Mapa ${n} de Cachoeiras de Macacu"><p>${d} <small>Fonte: Atlas Macacu.</small></p><button class="baixar" data-baixar="Mapa ${{ relevo: "do relevo", hidrografia: "da hidrografia", localidades: "das localidades" }[id]}.pdf" data-capa="../img/mapas/${id}.webp">Baixar o mapa ${n === "Relevo" ? "do relevo" : n === "Hidrografia" ? "da hidrografia" : "das localidades"} (PDF)</button></div>`).join("")}<p><a data-ir="atlasmacacu.com.br">Voltar para o início do Atlas</a></p>` }),
  "atlasmacacu.com.br/clima": () => ({ t: "Clima · Atlas Macacu", h: `<h1>O clima de Cachoeiras de Macacu</h1><p><i>(Página de treino com dados do Atlas Macacu.)</i></p><p>Na sede do município, as chuvas se concentram no verão. <b>Fevereiro</b> é o mês mais chuvoso, com cerca de 200 mm, e <b>junho</b> o menos chuvoso, com 41 mm. Fevereiro também é o mês mais quente (média de 27 °C) e julho o mais frio (21 °C).</p><p><small>Fonte: Atlas Macacu, capítulo sobre clima e geodiversidade (médias de 1979 a 2013).</small></p><p><a data-ir="atlasmacacu.com.br">Voltar</a></p>` }),
  "ibge.gov.br/cidades/cachoeiras-de-macacu": () => ({ t: "Cachoeiras de Macacu · IBGE Cidades", h: `<div class="ibge-faixa">IBGE · Instituto Brasileiro de Geografia e Estatística <small>(página de treino)</small></div><h1>Cachoeiras de Macacu (RJ)</h1><table class="tab-pg"><tr><td>População no último censo (2022)</td><td><b>56.943 pessoas</b></td></tr><tr><td>Área do município</td><td>954,749 km²</td></tr><tr><td>Gentílico</td><td>cachoeirense</td></tr></table><p><small>Fonte: IBGE, Censo Demográfico 2022. O site de verdade fica em ibge.gov.br, um endereço do governo (.gov.br).</small></p>` }),
  "curiosidadesincriveis.exemplo/macacu": () => ({ t: "10 CURIOSIDADES INCRÍVEIS!!!", h: `<div class="pg-anuncio">ANÚNCIO · Ganhe dinheiro em casa clicando aqui!!!</div><h1>Você não vai acreditar na nº 7!!!</h1><p>Cachoeiras de Macacu tem MAIS DE 100 MIL habitantes e é a maior cidade do estado!!! Compartilhe com todo mundo!!!</p><p><small>Publicado por: Anônimo</small></p><div class="pg-anuncio">ANÚNCIO · Celular por R$ 1,00</div>` }),
  "premio-tablet.exemplo": () => ({ t: "Você ganhou!", h: `<div class="pg-alerta"><h1>Isto era um anúncio enganoso</h1><p>Esta página de treino imita um anúncio de golpe. Na internet de verdade, ela pediria seus dados ou um pagamento. Volte e escolha um resultado confiável, que não tenha a marca "Patrocinado".</p></div>` }),
  "bancoseguro-atualiza.xyz/login": () => ({ t: "Atualize seus dados", h: `<div class="pg-alerta"><h1>Página falsa (treino)</h1><p>Você clicou no link de um e-mail de golpe. Se fosse de verdade, esta página imitaria o site do banco para roubar a sua senha. Feche esta aba e nunca digite senha numa página aberta por link de e-mail.</p></div>`, ligar: () => marca("caiu-golpe") }),
  "entrega-pendente.info/pagar": () => ({ t: "Pagar taxa", h: `<div class="pg-alerta"><h1>Página falsa (treino)</h1><p>Era um golpe: a página pediria um pagamento por uma encomenda que não existe. Feche esta aba.</p></div>`, ligar: () => marca("caiu-golpe") })
});
BUSCA.push(
  { u: "premio-tablet.exemplo", ad: true, min: 1, t: "Ganhe um tablet GRÁTIS hoje!", d: "Responda 3 perguntas e receba em casa. Últimas unidades!", k: "populacao habitantes censo macacu cachoeiras clima chuva tablet" },
  { u: "ibge.gov.br/cidades/cachoeiras-de-macacu", min: 1, t: "Cachoeiras de Macacu (RJ) | Cidades e Estados | IBGE", d: "População no último censo, área, gentílico e outros dados oficiais do município.", k: "populacao habitantes censo ibge pessoas moram quantas area gentilico macacu cachoeiras" },
  { u: "curiosidadesincriveis.exemplo/macacu", min: 1, t: "10 CURIOSIDADES INCRÍVEIS sobre Cachoeiras de Macacu!!!", d: "Você não vai acreditar na número 7!!! Compartilhe!!!", k: "populacao habitantes curiosidades macacu cachoeiras pessoas moram quantas" },
  { u: "atlasmacacu.com.br/clima", min: 1, t: "O clima de Cachoeiras de Macacu · Atlas Macacu", d: "Chuvas e temperaturas na sede do município, mês a mês.", k: "clima chuva chuvas temperatura calor frio mes chuvoso atlas" }
);
});
