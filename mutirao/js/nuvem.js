// ===== MUTIRÃO MACACU · CONTA, PROGRESSO NA NUVEM E RANKING =====
// Como os outros jogos do Atlas:
//  - "Quem está jogando?" (assets/js/conta.js): cada jogador tem o próprio progresso neste aparelho;
//  - progresso na conta (assets/js/progresso.js): missões, álbum, conquistas e geoesferas do mundo solo
//    seguem o jogador para qualquer aparelho (o mundo em blocos fica no aparelho);
//  - ranking "Guardiões do Macacu" (Firestore ranking_mutirao): pontos por missões, fotos, patrimônios,
//    lugares conhecidos e geoesferas despertadas. Sem internet, vai para a fila do site e sai depois.
import { G, esc } from "./estado.js";

const CFG = window.MM_CONFIG || {}, COL = "ranking_mutirao", VER = "10.12.2", LOCAL = "atlasmacacu_ranking_mutirao";
export const jogadorAtual = () => { try { return window.AtlasConta?.jogador?.() || null; } catch { return null; } };
export const prefixoJogador = () => { const j = jogadorAtual(); return j && j.id ? j.id + "_" : ""; };

// ---------- pontos ----------
const n = o => Object.keys(o || {}).length;
export function pontosDe(s) {
  if (!s) return 0; const d = s.desc || {};
  return n(s.missoes) * 100 + n(d.fauna) * 15 + n(d.causo) * 20 + n(d.pat) * 20 + n(d.loc) * 5 + n(d.placa) * 5 + n(d.visto) * 3 + n(s.esferas) * 50;
}

// ---------- progresso do mundo solo na conta ----------
// junta dois estados sem perder nada: números ficam com o maior valor, listas e objetos se somam
function junta(a, b) {
  if (a == null) return b; if (b == null) return a;
  if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
  if (typeof a === "boolean" || typeof b === "boolean") return !!(a || b);
  if (Array.isArray(a) || Array.isArray(b)) return [...new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])])];
  if (typeof a === "object" && typeof b === "object") { const o = { ...b }; for (const k of Object.keys(a)) o[k] = junta(a[k], b[k]); return o; }
  return a;
}
const CAMPOS = ["missoes", "desc", "cont", "esferas", "flags"];
const chaveSolo = () => "mm_eu2_" + prefixoJogador() + "SOLO";
const lerSolo = () => { try { return JSON.parse(localStorage.getItem(chaveSolo()) || "null"); } catch { return null; } };
function carreira() {
  const s = G.jogando && (G.cod || "SOLO") === "SOLO" ? G : lerSolo() || {};
  const c = { _t: Date.now() }; for (const k of CAMPOS) c[k] = s[k] || {}; return c;
}
function aplicar(c) {
  if (G.jogando && (G.cod || "SOLO") === "SOLO") { for (const k of CAMPOS) G[k] = c[k] || G[k]; return; }
  const s = lerSolo(); if (!s) { try { localStorage.setItem(chaveSolo(), JSON.stringify({ v: 2, ...Object.fromEntries(CAMPOS.map(k => [k, c[k]])), t: Date.now() })); } catch {} return; }
  for (const k of CAMPOS) s[k] = c[k]; try { localStorage.setItem(chaveSolo(), JSON.stringify(s)); } catch {}
}
let P = null;
export async function ligarNuvem() {
  if (P || window.MM_PREVIA) return;
  let ligar; try { ({ ligar } = await import("../../assets/js/progresso.js?v=3")); } catch (e) { console.warn("progresso", e); return; }
  P = ligar({ jogo: "mutirao", ler: carreira, juntar: (local, nuvem) => { const o = { _t: Date.now() }; for (const k of CAMPOS) o[k] = junta(local[k], nuvem[k]); return o; }, aplicar });
}
export function salvarNuvem() { if (P && (G.cod || "SOLO") === "SOLO") P.salvar(); enviarRankingTalvez(); }

// ---------- ranking ----------
let fb = null;
async function firebase() {
  if (!CFG.firebase || window.MM_PREVIA) return null; if (fb) return fb;
  try {
    const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`);
    const fs = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-firestore.js`);
    fb = { fs, db: fs.getFirestore(app.getApps().length ? app.getApp() : app.initializeApp(CFG.firebase)) }; return fb;
  } catch (e) { console.warn("Firebase indisponível, ranking local.", e); return null; }
}
const filaRanking = reg => { try { const k = "atlas_fila_ranking", l = JSON.parse(localStorage.getItem(k) || "[]"); l.push({ col: COL, reg, q: Date.now() }); localStorage.setItem(k, JSON.stringify(l.slice(-150))); } catch {} };
const lerLocal = () => { try { return JSON.parse(localStorage.getItem(LOCAL) || "[]"); } catch { return []; } };
let ultimo = -1, tUlt = 0;
const chaveUlt = () => "mm_rank_ult_" + prefixoJogador() + (G.nome || "");
export function enviarRankingTalvez(forcar = false) {
  if (!G.jogando || !G.nome) return; const p = pontosDe(G); if (p <= 0) return;
  if (ultimo < 0) ultimo = +(localStorage.getItem(chaveUlt()) || 0);
  if (p <= ultimo || (!forcar && Date.now() - tUlt < 90000)) return;
  ultimo = p; tUlt = Date.now(); try { localStorage.setItem(chaveUlt(), String(p)); } catch {}
  salvarRanking(p);
}
async function salvarRanking(pontos) {
  const j = jogadorAtual();
  const reg = { nome: String(j?.apelido || G.nome).slice(0, 20), turma: String(j?.turma || "").slice(0, 30), modo: "fase", fase: Math.min(100000, n(G.missoes)), dia: "", tempo: 1, erros: 0, pontos: Math.max(0, Math.min(100000000, Math.round(pontos))) };
  const extra = window.AtlasConta?.registro?.() || {};
  const f = await firebase();
  if (f) { try { await f.fs.addDoc(f.fs.collection(f.db, COL), { ...reg, ...extra, data: f.fs.serverTimestamp() }); return true; } catch (e) { console.warn(e); } }
  if (CFG.firebase && !window.MM_PREVIA) filaRanking({ ...reg, ...extra });
  const l = lerLocal(); l.push(reg); try { localStorage.setItem(LOCAL, JSON.stringify(l.slice(-300))); } catch {} return false;
}
const chave = r => (r.jogador || r.uid || "") + "|" + r.nome + "|" + r.turma;
export async function rankingGeral() {
  let l = []; const f = await firebase();
  if (f) { try { const c = f.fs.collection(f.db, COL); l = [];
      // lê em páginas até o fim (até 8 mil resultados): quem joga muito não esconde mais os outros do ranking
      let ult = null; for (let pg = 0; pg < 20; pg++) { const q = ult ? f.fs.query(c, f.fs.orderBy("pontos", "desc"), f.fs.startAfter(ult), f.fs.limit(400)) : f.fs.query(c, f.fs.orderBy("pontos", "desc"), f.fs.limit(400));
        const s = await f.fs.getDocs(q); l.push(...s.docs.map(d => d.data())); if (s.docs.length < 400) break; ult = s.docs[s.docs.length - 1]; } } catch (e) { console.warn(e); if (!l.length) l = lerLocal(); } }
  else l = lerLocal();
  const m = {}; for (const r of l) { const k = chave(r); if (!m[k] || (m[k].pontos || 0) < (r.pontos || 0)) m[k] = r; }
  return Object.values(m).sort((a, b) => (b.pontos || 0) - (a.pontos || 0));
}
export async function htmlRanking() {
  const l = (await rankingGeral()).slice(0, 50), j = jogadorAtual(), eu = j ? j.id : null;
  const meus = pontosDe(G.jogando ? G : lerSolo());
  return `<div class="carta-tipo">Ranking</div><div class="carta-tit">Guardiões do Macacu</div>
  <p class="sub">Pontos por missões cumpridas (100), bichos fotografados (15), encantados (20), patrimônios visitados (20), geoesferas despertadas (50), lugares e placas do Atlas (5) e o que você viu no Álbum (3).${meus ? ` Você tem <b>${meus.toLocaleString("pt-BR")}</b> pontos.` : ""}</p>
  ${l.length ? `<ol class="rank">${l.map((r, i) => `<li class="${eu && r.jogador === eu ? "eu" : ""}"><span class="pos">${i + 1}º</span><b>${esc(r.nome)}</b>${r.turma ? `<small>${esc(r.turma)}</small>` : ""}<span class="pts">${(r.pontos || 0).toLocaleString("pt-BR")}</span></li>`).join("")}</ol>` : `<p>Ninguém no ranking ainda. Cumpra missões e complete o Álbum para aparecer aqui!</p>`}
  ${!j ? `<p class="sub">Entre em “Quem está jogando?” para o ranking e o progresso seguirem você em qualquer aparelho.</p>` : ""}`;
}
