// ===== Sons do Macacu =====
// Ouvir e descobrir: os sons da natureza (com os guardiões das esferas) e os bichos da Mata Atlântica.
import { $, el, sorteia, embaralha, espera, fala, efeito, montaTela, boneco, preCarrega, ganhaFigurinha, figurinhas, mostraPremio, ICONE, IMG, calaBoca } from "./base.js";
preCarrega(["hidrosfera", "atmosfera", "biosfera", "litosfera", "pirosfera"]);
import { tocaSom, para, REAIS } from "./sonsdomacacu.js";
import { BICHOS_DESENHO } from "./arte.js";
import { proxima } from "./figuras.js";
import { LUGAR } from "./lugar.js";

const T = montaTela({ titulo: "Sons do Macacu", aoVoltar: () => { para(); if (modo) { modo = null; inicio(); return false; } } });
const palco = $("#palco");
const ESP = IMG + "especies/";

const ESFERAS = {
  hidrosfera: { nome: "Hidrosfera", cuida: "a Hidrosfera cuida da água: dos rios, da chuva e das cachoeiras" },
  atmosfera: { nome: "Atmosfera", cuida: "a Atmosfera cuida do ar: do vento, das nuvens e dos trovões" },
  biosfera: { nome: "Biosfera", cuida: "a Biosfera cuida da vida: das plantas e dos bichos" },
  litosfera: { nome: "Litosfera", cuida: "a Litosfera cuida das pedras, das serras e do chão" },
  pirosfera: { nome: "Pirosfera", cuida: "a Pirosfera cuida do calor e do fogo" }
};
const NATUREZA = [
  { id: "chuva", nome: "Chuva", esfera: "hidrosfera", explica: "É a chuva! Água caindo do céu. Em Cachoeiras de Macacu chove bastante por causa das serras." },
  { id: "rio", nome: "Rio", esfera: "hidrosfera", explica: "É o barulhinho do rio! O Rio Macacu passa pelo nosso município." },
  { id: "cachoeira", nome: "Cachoeira", esfera: "hidrosfera", explica: "É uma cachoeira! A água desce das serras e cai sobre as pedras. Por isso o nome do nosso município é Cachoeiras de Macacu!" },
  { id: "trovao", nome: "Trovão", esfera: "atmosfera", explica: "É um trovão! Ele aparece nas tempestades. Quando trovejar, a gente fica dentro de casa." },
  { id: "vento", nome: "Vento", esfera: "atmosfera", explica: "É o vento! A gente não vê o vento, mas ouve e sente ele balançando as árvores." },
  { id: "passarinho", nome: "Passarinhos", esfera: "biosfera", explica: "São passarinhos cantando! Na nossa mata vivem muitos pássaros diferentes." },
  { id: "pedras", nome: "Pedrinhas", esfera: "litosfera", explica: "São pedrinhas rolando! As pedras das serras vão ficando redondinhas lá no rio." },
  { id: "fogueira", nome: "Fogueira", esfera: "pirosfera", explica: "É o estalo de uma fogueira! Fogo é perigoso: só gente grande pode mexer." }
];
const BICHO = new URL("../img/bichos/", import.meta.url).href;
import { BICHOS as TODOS, COM_SOM, GRUPOS } from "./bichos.js";
const BICHOS = COM_SOM;
for (let i = NATUREZA.length - 1; i >= 0; i--) if (!REAIS.includes(NATUREZA[i].id)) NATUREZA.splice(i, 1);
let grupo = "todos";
const daVez = () => grupo === "todos" ? BICHOS : BICHOS.filter(b => b.grupo === grupo);
let modo = null, acertos = 0, estrelas = 0, fila = [];
const listaDoModo = () => modo === "natureza" ? NATUREZA : modo === "lugar" ? LUGAR : daVez();

const placar = el("div", { class: "estrelas" }); placar.innerHTML = ICONE.estrela + "<span>0</span>";
document.querySelector(".topo").insertBefore(placar, document.querySelector(".topo .redondo:last-child"));
const figBicho = b => b.foto ? `<img src="${b.foto}" alt="">` : `<div style="width:86%;height:86%">${BICHOS_DESENHO[b.desenho]}</div>`;
const figNat = s => ({ chuva: "#cfe6f7", rio: "#bfe6ff", cachoeira: "#d6f1ff", trovao: "#d6dde6", vento: "#e6f3ff", passarinho: "#e4f5da", pedras: "#efe4d6", fogueira: "#ffe3c7" })[s];

// ---------- tela inicial: escolher o modo ----------
function inicio() {
  para(); palco.innerHTML = "";
  const m = el("div", { class: "modos" });
  const opcoes = [
    { k: "bichos", t: "Que bicho é esse?", s: `${BICHOS.length} bichos para ouvir`, f: `<div class="trio"><img src="${BICHO}cachorro.webp" alt=""><img src="${BICHO}bem-te-vi.webp" alt=""><img src="${BICHO}sapo-ferreiro.webp" alt=""></div>` },
    { k: "natureza", t: "Sons da natureza", s: "Chuva, rio, trovão, vento...", f: `<div data-b="hidrosfera" class="bx"></div><div data-b="atmosfera" class="bx"></div>` },
    { k: "lugar", t: "Sons das pessoas", s: "Sino, trem, risada, galo...", f: `<div class="trio lugar">${LUGAR.slice(0, 3).map(s => `<div style="background:${s.cor}">${s.arte}</div>`).join("")}</div>` },
    { k: "livre", t: "Brincar de ouvir", s: "Todos os bichos e sons", f: `<div style="width:110px">${ICONE.ouvido}</div>` }
  ];
  for (const o of opcoes) {
    const b = el("button", { class: "modo", type: "button" }); b.innerHTML = `<div class="fig">${o.f}</div><b>${o.t}</b><small>${o.s}</small>`;
    b.onclick = () => { modo = o.k; o.k === "livre" ? quadro() : o.k === "bichos" ? escolheGrupo() : comeca(); };
    m.append(b);
  }
  palco.append(m);
  m.querySelectorAll(".bx").forEach(c => { c.style.cssText = "width:140px;height:140px;display:inline-block"; boneco(c, c.dataset.b); });
  fala("Vamos brincar de ouvir? Escolha um jeito de brincar.");
}

// ---------- escolher onde moram os bichos do jogo ----------
function escolheGrupo() {
  palco.innerHTML = "";
  const g = el("div", { class: "grupos" });
  const lista = [["todos", "Todos os bichos", "#ffe39a", "bem-te-vi"], ["casa", GRUPOS.casa.nome, GRUPOS.casa.cor, "galinha"], ["mata", GRUPOS.mata.nome, GRUPOS.mata.cor, "bugio"],
    ["ceu", GRUPOS.ceu.nome, GRUPOS.ceu.cor, "tucano"], ["agua", GRUPOS.agua.nome, GRUPOS.agua.cor, "sapo-ferreiro"], ["bichinho", GRUPOS.bichinho.nome, GRUPOS.bichinho.cor, "cigarra"]];
  for (const [k, nome, cor, foto] of lista) {
    const n = k === "todos" ? BICHOS.length : BICHOS.filter(b => b.grupo === k).length; if (n < 2) continue;
    const b = el("button", { class: "grupo-b", type: "button", style: `--c:${cor}` });
    b.innerHTML = `<img src="${BICHO}${foto}.webp" alt=""><b>${nome}</b><small>${n} sons</small>`;
    b.onclick = () => { grupo = k; comeca(); };
    g.append(b);
  }
  palco.append(g);
  fala("Onde moram os bichos que você quer ouvir?");
}

// ---------- jogar: ouvir e escolher ----------
async function comeca() {
  acertos = 0;
  if (modo === "natureza") {
    palco.innerHTML = "";
    const w = el("div", { class: "opcoes" }); palco.append(w);
    const cvs = Object.keys(ESFERAS).map(k => { const b = el("div", { class: "op" }); b.innerHTML = `<div class="fig"><div class="bx" style="width:92%;height:92%"></div></div><b>${ESFERAS[k].nome}</b>`; w.append(b); return [k, boneco(b.querySelector(".bx"), k), b]; });
    // apresenta os guardiões, um de cada vez
    for (const [k, B, b] of cvs) { b.classList.add("certo"); B.anim("comemora", 1); await new Promise(ok => fala(ESFERAS[k].cuida[0].toUpperCase() + ESFERAS[k].cuida.slice(1) + ".", { depois: ok })); b.classList.remove("certo"); if (modo !== "natureza") return; }
  }
  fila = embaralha(listaDoModo());
  rodada();
}
async function rodada() {
  if (!modo) return;
  if (!fila.length) fila = embaralha(listaDoModo());
  const S = fila.shift();
  const n = acertos < 3 ? 2 : acertos < 8 ? 3 : 4;
  palco.innerHTML = "";
  const ouvir = el("button", { class: "ouvir", type: "button", "aria-label": "Ouvir o som de novo" }, ICONE.ouvido);
  const ops = el("div", { class: "opcoes" });
  let escolhas;
  if (modo === "natureza") {
    const outras = embaralha(Object.keys(ESFERAS).filter(k => k !== S.esfera)).slice(0, n - 1);
    escolhas = embaralha([S.esfera, ...outras]).map(k => ({ k, certo: k === S.esfera, html: `<div class="fig"><div class="bx" style="width:92%;height:92%"></div></div><b>${ESFERAS[k].nome}</b>` }));
  } else if (modo === "lugar") {
    const outras = embaralha(LUGAR.filter(s => s.id !== S.id)).slice(0, n - 1);
    escolhas = embaralha([S, ...outras]).map(s => ({ k: s.id, certo: s.id === S.id, html: `<div class="fig" style="background:${s.cor}"><div class="arte-lugar">${s.arte}</div></div><b>${s.nome}</b>` }));
  } else {
    // os outros bichos saem primeiro do mesmo grupo (fica mais justo e mais interessante)
    const mesmo = embaralha(daVez().filter(b => b.id !== S.id)), resto = embaralha(BICHOS.filter(b => b.id !== S.id && !mesmo.includes(b)));
    const outras = [...mesmo, ...resto].slice(0, n - 1);
    escolhas = embaralha([S, ...outras]).map(b => ({ k: b.id, certo: b.id === S.id, html: `<div class="fig">${figBicho(b)}</div><b>${b.nome}</b>` }));
  }
  const bonecos = {};
  for (const e of escolhas) {
    const b = el("button", { class: "op", type: "button", "aria-label": e.html.replace(/<[^>]+>/g, "") }); b.innerHTML = e.html; ops.append(b); e.b = b;
    const c = b.querySelector(".bx"); if (c) bonecos[e.k] = boneco(c, e.k);
  }
  palco.append(ouvir, ops);
  const toca = async () => { ouvir.classList.add("tocando"); const d = await tocaSom(S.id); setTimeout(() => ouvir.classList.remove("tocando"), d * 1000); };
  ouvir.onclick = toca;
  const pergunta = modo === "natureza" ? "Escute! Que som é esse? Quem cuida dele?" : modo === "lugar" ? "Escute! Que som é esse?" : "Escute! Que bicho faz esse som?";
  fala(pergunta, { depois: () => modo && toca() });
  let errou = false;
  for (const e of escolhas) e.b.onclick = async () => {
    if (e.certo) {
      para(); calaBoca(); efeito.acerto(); e.b.classList.add("certo"); bonecos[e.k] && bonecos[e.k].anim("comemora", 2);
      ops.querySelectorAll(".op").forEach(o => o.disabled = true);
      acertos++;
      await new Promise(ok => fala((errou ? "Isso! " : sorteia(["Acertou! ", "Muito bem! ", "Isso mesmo! "])) + S.explica, { depois: ok }));
      if (acertos % 3 === 0) { estrelas++; placar.querySelector("span").textContent = estrelas; efeito.estrela(); }
      if (acertos % 6 === 0) { const f = proxima("sons", figurinhas()); if (f && ganhaFigurinha(f.id)) await mostraPremio(f.arte(), f.nome, `Que ouvido bom! Você ganhou a figurinha ${f.nome}!`); }
      await espera(600); rodada();
    } else {
      errou = true; efeito.ops(); e.b.classList.add("balanca"); setTimeout(() => e.b.classList.remove("balanca"), 520);
      const msg = modo === "natureza" ? `Hmm, ${ESFERAS[e.k].cuida}. Escute de novo!` : modo === "lugar" ? `Hmm, não é ${LUGAR.find(s => s.id === e.k).nome.toLowerCase()}. Escute de novo!` : `Não é ${BICHOS.find(b => b.id === e.k).art} ${BICHOS.find(b => b.id === e.k).nome}. Escute de novo!`;
      fala(msg, { depois: () => modo && toca() });
    }
  };
}

// ---------- brincar de ouvir: todos os bichos e sons, separados por onde vivem ----------
function quadro(aba = "casa") {
  palco.innerHTML = "";
  const abas = el("div", { class: "abas" });
  const lista = [["casa", GRUPOS.casa.curto], ["mata", GRUPOS.mata.curto], ["ceu", GRUPOS.ceu.curto], ["agua", GRUPOS.agua.curto], ["bichinho", GRUPOS.bichinho.curto], ["natureza", "Natureza"], ["lugar", "Pessoas"]];
  for (const [k, nome] of lista) { const b = el("button", { type: "button", class: k === aba ? "on" : "" }); b.textContent = nome; b.onclick = () => quadro(k); abas.append(b); }
  const q = el("div", { class: "quadro" });
  const FOTO_NAT = { cachoeira: BICHO + "_cachoeira.webp", rio: BICHO + "_rio.webp", passarinho: BICHO + "sabia.webp" };
  if (aba === "natureza") for (const s of NATUREZA) {
    const b = el("button", { class: "op", type: "button" }); b.innerHTML = FOTO_NAT[s.id] ? `<div class="fig"><img src="${FOTO_NAT[s.id]}" alt=""></div><b>${s.nome}</b>` : `<div class="fig" style="background:${figNat(s.id)}"><div class="bx" style="width:90%;height:90%"></div></div><b>${s.nome}</b>`;
    q.append(b); const c = b.querySelector(".bx"); const Bn = c && boneco(c, s.esfera);
    b.onclick = () => { fala(s.explica); tocaSom(s.id); Bn && Bn.anim("comemora", 1); q.querySelectorAll(".op").forEach(o => o.classList.toggle("certo", o === b)); };
  } else if (aba === "lugar") for (const s of LUGAR) {
    const b = el("button", { class: "op tem-som", type: "button" }); b.innerHTML = `<div class="fig" style="background:${s.cor}"><div class="arte-lugar">${s.arte}</div><i class="nota">${ICONE.som}</i></div><b>${s.nome}</b>`;
    q.append(b);
    b.onclick = () => { para(); fala(s.explica); tocaSom(s.id); q.querySelectorAll(".op").forEach(o => o.classList.toggle("certo", o === b)); };
  } else for (const s of TODOS.filter(b => b.grupo === aba)) {
    const b = el("button", { class: "op" + (s.som ? " tem-som" : ""), type: "button" }); b.innerHTML = `<div class="fig"><img src="${s.foto}" alt="" loading="lazy">${s.som ? `<i class="nota">${ICONE.som}</i>` : ""}</div><b>${s.nome}</b>`;
    q.append(b);
    b.onclick = () => { para(); fala(s.explica); if (s.som) tocaSom(s.id); q.querySelectorAll(".op").forEach(o => o.classList.toggle("certo", o === b)); };
  }
  palco.append(abas, q);
  fala(aba === "natureza" ? "Toque nas figuras para ouvir os sons da natureza!" : aba === "lugar" ? "Sons das pessoas, da cidade e da roça. Toque para ouvir!" : `${GRUPOS[aba].nome}. Toque num bicho para conhecer. Os que têm notinha fazem som!`);
}
inicio();
