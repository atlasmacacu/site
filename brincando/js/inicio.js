// ===== Menu do Brincando e Aprendendo em Macacu + Álbum da Lontrilha =====
import { $, el, fala, montaTela, spriteHTML, preCarrega, figurinhas, ICONE, IMG, pref, narracaoLigada } from "./base.js";
import { PRODUTOS, CESTO, CLIMA } from "./arte.js";
import { DESENHOS } from "./desenhos.js";
import { FIGURINHAS } from "./figuras.js";
import { PAISAGENS, svgMapa } from "./paisagens.js";
import { botaoConta } from "./conta-ui.js?v=1";

let noAlbum = false;
const T = montaTela({ titulo: "", voltar: "../", aoVoltar: () => { if (noAlbum) { mostraMenu(); return false; } } });
preCarrega(["lontrilha", "hidrosfera", "atmosfera", "biosfera", "litosfera", "pirosfera"]);

// desfile dos personagens (cada um comemora de vez em quando)
const nomes = ["hidrosfera", "atmosfera", "lontrilha", "litosfera", "pirosfera", "biosfera"];
const des = $("#desfile");
nomes.forEach(n => { const d = el("div", { class: "dsf" }); d.innerHTML = spriteHTML(n); des.append(d); });
setInterval(() => { const ds = des.children, i = Math.floor(Math.random() * ds.length); ds[i].innerHTML = spriteHTML(nomes[i], "festa"); setTimeout(() => (ds[i].innerHTML = spriteHTML(nomes[i])), 1500); }, 1800);

// capas dos jogos
const P = PRODUTOS;
$("#capa-feira").innerHTML = `<div class="cp-feira"><div class="cesto">${CESTO}</div>${["goiaba", "banana", "laranja", "aipim", "milho"].map((k, i) => `<div class="fr fr${i}">${P[k].svg}</div>`).join("")}</div>`;
$("#capa-sons").innerHTML = `<div class="cp-sons"><div class="ond"></div><div class="pers">${spriteHTML("hidrosfera")}</div><img class="ave" src="${IMG}especies/696030453.webp" alt=""><svg class="notas" viewBox="0 0 100 60"><path d="M20 40V12l18-4v28" fill="none" stroke="#3b2a1e" stroke-width="4"/><ellipse cx="15" cy="40" rx="7" ry="5" fill="#3b2a1e"/><ellipse cx="33" cy="36" rx="7" ry="5" fill="#3b2a1e"/><path d="M70 46V20" stroke="#3b2a1e" stroke-width="4"/><ellipse cx="65" cy="46" rx="7" ry="5" fill="#3b2a1e"/><path d="M70 20q10 4 12 14" fill="none" stroke="#3b2a1e" stroke-width="4"/></svg></div>`;
$("#capa-tempo").innerHTML = `<div class="cp-tempo"><div class="sol">${CLIMA.sol.svg}</div><div class="chu">${CLIMA.chuva.svg}</div><div class="pers">${spriteHTML("atmosfera")}</div></div>`;
$("#capa-pinta").innerHTML = `<div class="cp-pinta"><div class="quadro-p"><img src="img/pintar/quizanga-fofinho.webp" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 40%;display:block"></div><svg class="pincel" viewBox="0 0 60 120"><rect x="24" y="40" width="12" height="76" rx="6" fill="#ff9f43" stroke="#3b2a1e" stroke-width="3"/><rect x="22" y="30" width="16" height="14" fill="#c9c2b8" stroke="#3b2a1e" stroke-width="3"/><path d="M22 30c0-14 4-24 8-28 4 4 8 14 8 28z" fill="#ef4b3c" stroke="#3b2a1e" stroke-width="3"/></svg></div>`;
// a miniatura da capa do Pinta já vem colorida
{ const s = $("#capa-pinta svg"); s.querySelectorAll("[data-r]").forEach(p => p.setAttribute("fill", p.dataset.cor)); }

$("#capa-desenha").innerHTML = `<div class="cp-pinta"><div class="quadro-p" style="background:#fff;height:120px;display:grid;place-items:center">${spriteHTML("lontrilha")}</div><svg class="pincel" viewBox="0 0 60 120"><rect x="24" y="40" width="12" height="76" rx="6" fill="#5bb36a" stroke="#3b2a1e" stroke-width="3"/><path d="M22 40l8-36 8 36z" fill="#ffd23f" stroke="#3b2a1e" stroke-width="3"/></svg></div>`;
{ const q = $("#capa-desenha .quadro-p .sp"); q.style.cssText += ";width:110px;height:110px"; }
// capas dos joguinhos novos
const BX = new URL("../img/bichos/", import.meta.url).href, QB = new URL("../img/quebra/", import.meta.url).href;
$("#capa-memoria").innerHTML = `<div class="cp-mem">${["mico-leao", "", "tucano", "mico-leao"].map((b, i) => b ? `<div class="cm v" style="--r:${[-8, 4, 6, -3][i]}deg"><img src="${BX}${b}.webp" alt=""></div>` : `<div class="cm" style="--r:4deg"></div>`).join("")}</div>`;
$("#capa-mora").innerHTML = `<div class="cp-mora"><img src="${BX}capivara.webp" alt=""><img src="${BX}galinha.webp" alt=""><img src="${BX}bem-te-vi.webp" alt=""></div>`;
$("#capa-recicla").innerHTML = `<div class="cp-recicla">${["#3b8fd6", "#ef4b3c", "#ffd23f", "#4caf50", "#8a5a32"].map(c => `<svg viewBox="0 0 100 100"><path d="M18 30h64l-6 62H24z" fill="${c}" stroke="#3b2a1e" stroke-width="4"/><path d="M12 20h76v10H12z" fill="${c}" stroke="#3b2a1e" stroke-width="4"/></svg>`).join("")}</div>`;
$("#capa-planta").innerHTML = `<div class="cp-planta"><span>1</span><span>2</span><span>3</span><svg viewBox="0 0 100 60"><path d="M0 46c20-6 80-6 100 0v14H0z" fill="#a8693c" stroke="#3b2a1e" stroke-width="3"/><path d="M50 46V18" stroke="#4e8f2f" stroke-width="5"/><path d="M50 34c-14-2-20-10-20-18 10 2 16 10 20 18zM50 26c12-4 18-10 20-18-10 2-16 8-20 18z" fill="#7cc35a" stroke="#3b2a1e" stroke-width="3"/></svg></div>`;
$("#capa-quebra").innerHTML = `<div class="cp-quebra"><img src="${QB}n17.webp" alt=""><i></i></div>`;
const jogosFala = { "feira.html": "Feira da Lontrilha!", "sons.html": "Sons do Macacu!", "tempo.html": "Que tempo faz hoje?", "pinta.html": "Pinta Macacu!", "desenha.html": "Desenha Macacu!" };
document.querySelectorAll(".jogo").forEach(a => a.addEventListener("click", e => { e.preventDefault(); fala(jogosFala[a.getAttribute("href")]); setTimeout(() => (location.href = a.href), 900); }));

const nFig = () => { const g = figurinhas(); $("#n-fig").textContent = `${g.length}/${FIGURINHAS.length}`; return g; };
$("#b-album .ic").innerHTML = ICONE.album; nFig();
$("#b-album").onclick = mostraAlbum;

async function mostraAlbum() {
  noAlbum = true; $("#menu").classList.add("oculto"); $("#album-pag").classList.remove("oculto"); scrollTo(0, 0);
  const g = figurinhas(), al = $("#album"); al.innerHTML = "";
  const pintaArte = {};
  for (const Dz of DESENHOS) { if (!FIGURINHAS.some(f => f.id === "p-" + Dz.id)) continue; const d = el("div"); d.innerHTML = Dz.svg; d.querySelectorAll("[data-r]").forEach(p => p.setAttribute("fill", p.dataset.cor)); pintaArte["p-" + Dz.id] = d.innerHTML; }
  for (const Pz of PAISAGENS) { const s = Pz.mapa ? await svgMapa() : Pz.svg; const d = el("div"); d.innerHTML = s; d.querySelectorAll("[data-r]").forEach(p => p.dataset.traco ? p.setAttribute("stroke", p.dataset.cor) : p.setAttribute("fill", p.dataset.cor)); pintaArte[Pz.fig] = d.innerHTML; }
  for (const f of FIGURINHAS) {
    const tem = g.includes(f.id);
    const arte = f.arte ? f.arte() : `<div class="fig" style="border-radius:50%;overflow:hidden;border:5px solid #ff9f43;background:#fff;display:grid;place-items:center">${pintaArte[f.id].replace("<svg ", '<svg style="width:150%;height:150%" preserveAspectRatio="xMidYMid slice" ')}</div>`;
    const fg = el("figure", { class: tem ? "" : "falta" }); fg.innerHTML = arte + `<figcaption>${tem ? f.nome : "?"}</figcaption>`;
    if (tem) fg.onclick = () => fala(f.nome);
    al.append(fg);
  }
  $("#album-txt").textContent = g.length ? `Você já tem ${g.length} de ${FIGURINHAS.length} figurinhas!` : "Brinque nos jogos para ganhar figurinhas!";
  fala(g.length ? `Você já tem ${g.length} ${g.length === 1 ? "figurinha" : "figurinhas"}! Brinque mais para completar o álbum.` : "O seu álbum ainda está vazio. Brinque nos jogos para ganhar figurinhas!");
}
function mostraMenu() { noAlbum = false; $("#album-pag").classList.add("oculto"); $("#menu").classList.remove("oculto"); nFig(); }
setTimeout(() => fala("Oi! Eu sou a Lontrilha! Vamos brincar? Escolha um jogo."), 600);

// liga e desliga a narração escrita (faixa de falas dos personagens) em todos os jogos
const bn = $("#b-narra");
const poeNarra = () => { const on = !pref.semTexto; bn.innerHTML = `<span class="chave ${on ? "on" : ""}"><i></i></span>Narração escrita: ${on ? "ligada" : "desligada"}`; bn.setAttribute("aria-pressed", on); };
bn.onclick = () => { narracaoLigada(!!pref.semTexto); poeNarra(); if (!pref.semTexto) fala("A narração escrita está ligada. As falas aparecem aqui em cima."); };
poeNarra();

// conta opcional: guardar figurinhas, pinturas e desenhos para continuar em outro aparelho
botaoConta($("#b-conta"), u => { $("#b-meus").classList.toggle("oculto", !u); nFig(); });
