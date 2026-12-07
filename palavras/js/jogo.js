import { salvar, listar, online } from "./ranking.js";

const CFG = window.JOGO_CONFIG || {};
const LISTA = window.PALAVRAS || [];
const MAXT = CFG.tentativas || 6;
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const semAcento = t => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();

/* ---------- palavra do dia (horário de Brasília) ---------- */
function hojeSP() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
const DIA = hojeSP();
const diasDesde = (a, b) => Math.round((Date.parse(a + "T12:00:00Z") - Date.parse(b + "T12:00:00Z")) / 864e5);
const N_DIA = diasDesde(DIA, CFG.inicio || "2026-12-01");
const P = LISTA[((N_DIA % LISTA.length) + LISTA.length) % LISTA.length];
const ALVO = [...semAcento(P.palavra)];                 // inclui espaços e hífens
const LETRAS = ALVO.filter(c => /[A-Z]/.test(c));       // só as letras
const NL = LETRAS.length;

/* ---------- estado salvo no navegador ---------- */
const CHAVE = "atlasmacacu_palavra_" + DIA;
let est = { tentativas: [], fim: false, acertou: false, inicio: 0, tempo: 0, salvo: false };
try { est = { ...est, ...JSON.parse(localStorage.getItem(CHAVE) || "{}") }; } catch {}
const guardar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(est)); } catch {} };
let atual = [];

/* ---------- avaliação (igual ao Termo/Wordle, sem acento) ---------- */
function avaliar(palpite) {
  const res = Array(NL).fill("errado"), resto = {};
  LETRAS.forEach((c, i) => { if (palpite[i] === c) res[i] = "certo"; else resto[c] = (resto[c] || 0) + 1; });
  palpite.forEach((c, i) => { if (res[i] !== "certo" && resto[c]) { res[i] = "meio"; resto[c]--; } });
  return res;
}

/* ---------- desenho ---------- */
function desenharTabuleiro() {
  const tab = $("tabuleiro"); tab.innerHTML = "";
  tab.style.setProperty("--n", ALVO.length);
  for (let l = 0; l < MAXT; l++) {
    const linha = document.createElement("div"); linha.className = "linha";
    const palpite = est.tentativas[l], res = palpite ? avaliar(palpite) : null;
    const letras = palpite || (l === est.tentativas.length && !est.fim ? atual : []);
    let k = 0;
    ALVO.forEach(c => {
      const d = document.createElement("span");
      if (!/[A-Z]/.test(c)) { d.className = "espaco"; linha.appendChild(d); return; }
      d.className = "t" + (res ? " " + res[k] : "") + (letras[k] ? " cheio" : "");
      d.textContent = letras[k] || "";
      if (res) d.style.animationDelay = (k * 60) + "ms";
      linha.appendChild(d); k++;
    });
    tab.appendChild(linha);
  }
  pintarTeclado();
}

const FILEIRAS = ["QWERTYUIOP", "ASDFGHJKL", "↵ZXCVBNM⌫"];
function montarTeclado() {
  const t = $("teclado"); t.innerHTML = "";
  FILEIRAS.forEach(f => {
    const row = document.createElement("div"); row.className = "fileira";
    [...f].forEach(c => {
      const b = document.createElement("button");
      b.type = "button"; b.dataset.k = c;
      b.textContent = c === "↵" ? "Enviar" : c === "⌫" ? "⌫" : c;
      if (c === "↵" || c === "⌫") b.className = "largo";
      if (c === "⌫") b.setAttribute("aria-label", "Apagar");
      b.onclick = () => tecla(c);
      row.appendChild(b);
    });
    t.appendChild(row);
  });
}
function pintarTeclado() {
  const st = {}; const ordem = { errado: 1, meio: 2, certo: 3 };
  est.tentativas.forEach(p => avaliar(p).forEach((r, i) => { if (!st[p[i]] || ordem[r] > ordem[st[p[i]]]) st[p[i]] = r; }));
  document.querySelectorAll("#teclado button").forEach(b => { b.className = (b.className.includes("largo") ? "largo " : "") + (st[b.dataset.k] || ""); });
}
function aviso(t, ms = 1800) {
  $("msg").textContent = t;
  clearTimeout(aviso.t); if (ms) aviso.t = setTimeout(() => $("msg").textContent = "", ms);
}

/* ---------- jogada ---------- */
function tecla(c) {
  if (est.fim) return;
  if (c === "⌫") { atual.pop(); return desenharTabuleiro(); }
  if (c === "↵") return enviar();
  if (!/^[A-Z]$/.test(c) || atual.length >= NL) return;
  if (!est.inicio) { est.inicio = Date.now(); guardar(); }
  atual.push(c); desenharTabuleiro();
}
function enviar() {
  if (atual.length < NL) { aviso(`A palavra tem ${NL} letras.`); sacudir(); return; }
  if (!$("nome").value.trim()) { aviso("Digite seu nome ao lado para entrar no ranking.", 2600); $("nome").focus(); return; }
  est.tentativas.push(atual); atual = [];
  const certo = est.tentativas.at(-1).join("") === LETRAS.join("");
  if (certo || est.tentativas.length >= MAXT) {
    est.fim = true; est.acertou = certo;
    est.tempo = Math.max(0.1, Math.round((Date.now() - (est.inicio || Date.now())) / 100) / 10);
  }
  guardar(); desenharTabuleiro();
  if (est.fim) setTimeout(terminar, 650);
}
function sacudir() {
  const linha = $("tabuleiro").children[est.tentativas.length];
  if (!linha) return; linha.classList.remove("sacode"); void linha.offsetWidth; linha.classList.add("sacode");
}
document.addEventListener("keydown", e => {
  if (e.target.tagName === "INPUT" || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Enter") return tecla("↵");
  if (e.key === "Backspace") return tecla("⌫");
  const k = semAcento(e.key);
  if (/^[A-Z]$/.test(k)) tecla(k);
});

/* ---------- cartão do Atlas ---------- */
function mapaLocalidade(nome) {
  const M = window.MAPA_LOC; if (!M || !M.loc[nome]) return "";
  const outras = Object.entries(M.loc).map(([n, d]) => `<path d="${d}" class="${n === nome ? "alvo" : ""}"/>`).join("");
  return `<svg viewBox="-4 -4 ${M.w + 8} ${M.h + 8}" class="mapinha" role="img" aria-label="Localização de ${esc(nome)} em Cachoeiras de Macacu">${outras}</svg>
    <figcaption>${esc(nome)} no mapa de localidades de Cachoeiras de Macacu</figcaption>`;
}
function mostrarCartao() {
  $("cartao").classList.remove("oculto");
  $("c-tema").textContent = P.tema;
  $("c-res").textContent = est.acertou ? `Você acertou em ${est.tentativas.length} de ${MAXT} tentativas!` : "Não foi dessa vez. Amanhã tem outra!";
  $("c-palavra").textContent = P.palavra;
  $("c-texto").textContent = P.cartao;
  $("c-pag").textContent = P.pagina;
  // "Saber mais" abre o leitor do site na página do Atlas (a 1ª página citada)
  const pag = parseInt(String(P.pagina || "").match(/\d+/)?.[0] || "", 10);
  $("c-link").href = pag ? `../#pagina-${pag}` : "../#atlas";
  $("c-link").removeAttribute("target");
  $("c-link").textContent = pag ? `Saber mais no Atlas (p. ${pag})` : "Saber mais no Atlas";
  // PDF leve direto, sem passar pelo Google Drive
  $("c-pdf").href = CFG.pdfAtlas || "../pdf/Atlas_Macacu_leve.pdf";
  $("c-pdf").setAttribute("download", "Atlas_Macacu.pdf");
  $("c-pdf").textContent = "Baixar o Atlas (PDF, 21 MB)";
  let fig = "";
  if (P.imagem) fig = `<img src="${esc(P.imagem)}" alt="Imagem do Atlas Macacu sobre ${esc(P.palavra)}"><figcaption>Fonte: Atlas Macacu (2022), p. ${esc(P.pagina)}</figcaption>`;
  else if (P.loc) fig = mapaLocalidade(P.loc);
  $("c-fig").innerHTML = fig; $("c-fig").classList.toggle("oculto", !fig);
  contagem();
}
function contagem() {
  const agora = new Date();
  const sp = new Date(agora.toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
  const falta = (24 * 3600) - (sp.getHours() * 3600 + sp.getMinutes() * 60 + sp.getSeconds());
  const h = String(Math.floor(falta / 3600)).padStart(2, "0"), m = String(Math.floor(falta % 3600 / 60)).padStart(2, "0"), s = String(falta % 60).padStart(2, "0");
  $("contagem").textContent = `${h}:${m}:${s}`;
  if (falta <= 1) setTimeout(() => location.reload(), 1500); else setTimeout(contagem, 1000);
}
$("btn-copiar").onclick = async () => {
  const emo = { certo: "🟩", meio: "🟨", errado: "⬜" };
  const linhas = est.tentativas.map(p => avaliar(p).map(r => emo[r]).join("")).join("\n");
  const url = location.origin + location.pathname;
  const placar = est.acertou ? `${est.tentativas.length}/${MAXT} em ${fmt(est.tempo || 0)}` : `X/${MAXT}`;
  const txt = `${CFG.nome || "Palavra do Atlas"} ${DIA.split("-").reverse().join("/")} – ${placar}\n${linhas}\nJogue também: ${url}`;
  // no celular abre o compartilhar (WhatsApp etc.); no computador, copia
  if (navigator.share && matchMedia("(pointer:coarse)").matches) {
    try { await navigator.share({ title: CFG.nome || "Palavra do Atlas", text: txt }); return; } catch (e) { if (e.name === "AbortError") return; }
  }
  try { await navigator.clipboard.writeText(txt); aviso("Resultado copiado com o link do jogo!"); } catch { aviso("Não foi possível copiar."); }
};

/* ---------- fim e ranking ---------- */
async function terminar() {
  aviso(est.acertou ? "Parabéns!" : `A palavra era ${P.palavra}.`, 0);
  mostrarCartao();
  if (!est.salvo) {
    $("c-salvo").textContent = "Salvando no ranking…";
    try {
      const r = await salvar({ nome: $("nome").value.trim().slice(0, 30), turma: $("turma").value.trim().slice(0, 30),
        dia: DIA, tentativas: est.tentativas.length, acertou: est.acertou, tempo: est.tempo });
      est.salvo = true; est.meuId = r.id; guardar();
      $("c-salvo").textContent = r.online ? "Resultado salvo no ranking do dia." : "Resultado salvo no ranking deste computador.";
    } catch (e) { console.error(e); $("c-salvo").textContent = "Não foi possível salvar no ranking agora."; }
  }
  mostrarRanking();
  $("cartao").scrollIntoView({ behavior: "smooth", block: "start" });
}
const fmt = s => s >= 60 ? `${Math.floor(s / 60)}min ${String(Math.round(s % 60)).padStart(2, "0")}s` : `${s.toFixed(1)}s`;
async function mostrarRanking() {
  $("ranking").classList.remove("oculto");
  $("rank-tit").textContent = "Ranking do dia · " + DIA.split("-").reverse().join("/");
  const box = $("ranking-lista");
  try {
    const l = await listar(DIA, 20);
    if (!l.length) { box.innerHTML = '<p class="vazio">Ninguém terminou a palavra de hoje ainda.</p>'; return; }
    box.innerHTML = `<table class="ranking"><thead><tr><th>#</th><th>Jogador</th><th class="r">Tentativas</th><th class="r">Tempo</th></tr></thead><tbody>` +
      l.map((r, i) => `<tr class="${r.id === est.meuId ? "voce" : ""}"><td class="n">${i + 1}º</td><td>${esc(r.nome)}${r.turma ? `<span class="turma">${esc(r.turma)}</span>` : ""}</td><td class="r">${r.acertou ? r.tentativas + "/" + MAXT : "não acertou"}</td><td class="r">${fmt(r.tempo)}</td></tr>`).join("") +
      "</tbody></table>" + (online() ? "" : '<p class="aviso">Ranking deste computador.</p>');
  } catch (e) { console.error(e); box.innerHTML = '<p class="vazio">Não foi possível carregar o ranking.</p>'; }
}
$("btn-ranking").onclick = () => { mostrarRanking(); $("ranking").scrollIntoView({ behavior: "smooth" }); };

/* ---------- início ---------- */
try {
  const j = JSON.parse(localStorage.getItem("atlasmacacu_jogador") || "null");
  if (j) { $("nome").value = j.nome || ""; $("turma").value = j.turma || ""; }
} catch {}
["nome", "turma"].forEach(id => $(id).addEventListener("change", () => {
  try { localStorage.setItem("atlasmacacu_jogador", JSON.stringify({ nome: $("nome").value.trim(), turma: $("turma").value.trim() })); } catch {}
}));
$("titulo").innerHTML = esc(CFG.nome || "Palavra do Atlas").replace(/(\S+)$/, "<b>$1</b>");
$("n-tent").textContent = MAXT;
$("dia-txt").textContent = `Palavra de ${DIA.split("-").reverse().join("/")}: ${NL} letras.`;
montarTeclado(); desenharTabuleiro();
if (est.fim) terminar();
