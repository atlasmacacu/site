// Dados do "Olhares de Macacu": os patrimônios (mesma base da página Patrimônios) e as fotos.
// As fotos vêm de dois lugares e se atualizam sozinhas:
//  - fotos do próprio site (campo "foto" de cada patrimônio, na base ou na aba "patrimonios" da planilha)
//  - fotos enviadas pela comunidade e aprovadas pela equipe (Firestore "fotos_publicadas")
// Cada foto aprovada vira, automaticamente, um quebra-cabeça novo.
const FB = {
  apiKey: "AIzaSyACOSS9vga1Nw6uEbksOYhZMm2_tFE6eNQ",
  authDomain: "atlasmacacu-d2fd3.firebaseapp.com",
  projectId: "atlasmacacu-d2fd3",
  storageBucket: "atlasmacacu-d2fd3.firebasestorage.app",
  messagingSenderId: "998354576277",
  appId: "1:998354576277:web:8cf3240035277cab888c9c"
};
const VER = "10.12.2";
let fb = null;
async function firebase() {
  if (fb) return fb;
  const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`);
  const fs = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-firestore.js`);
  fb = { fs, db: fs.getFirestore(app.getApps().length ? app.getApp() : app.initializeApp(FB)) };
  return fb;
}

export const TIPOS = {
  historico: { nome: "Histórico e religioso", cor: "#d06a33" },
  lazer: { nome: "Praças e lazer", cor: "#b39a2b" },
  engenho: { nome: "Engenhos de farinha", cor: "#8a5a3a" },
  aventura: { nome: "Esporte e aventura", cor: "#6aa832" },
  aguas: { nome: "Cachoeiras, poços e balneários", cor: "#3f86c0" },
  cenica: { nome: "Picos e mirantes", cor: "#6b6f7a" },
  ambiental: { nome: "Parques e natureza", cor: "#4f8a3a" }
};

/* ---------- planilha (mesma regra da página Patrimônios: a linha com o mesmo id substitui os campos) ---------- */
function csv(t) {
  const linhas = [], cab = []; let campo = "", linha = [], aspas = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (aspas) { if (c === '"') { if (t[i + 1] === '"') { campo += '"'; i++; } else aspas = false; } else campo += c; }
    else if (c === '"') aspas = true;
    else if (c === ",") { linha.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; linha.push(campo); campo = ""; linhas.push(linha); linha = []; }
    else campo += c;
  }
  if (campo || linha.length) { linha.push(campo); linhas.push(linha); }
  if (!linhas.length) return [];
  cab.push(...linhas.shift().map(h => h.trim().toLowerCase()));
  return linhas.filter(l => l.some(v => v.trim())).map(l => Object.fromEntries(cab.map((h, k) => [h, (l[k] || "").trim()])));
}
async function planilha() {
  try {
    const cfg = await (await fetch("../data/config.json")).json();
    if (cfg.planilha_script) {
      try {
        const c = new AbortController(); setTimeout(() => c.abort(), 8000);
        const d = await (await fetch(cfg.planilha_script + (cfg.planilha_script.includes("?") ? "&" : "?") + "t=" + Date.now(), { signal: c.signal })).json();
        const t = d && d.abas && d.abas.patrimonios;
        if (Array.isArray(t)) { const l = csv(t.map(r => r.map(x => '"' + String(x ?? "").replace(/"/g, '""') + '"').join(",")).join("\n")); if (l.length && "id" in l[0] && "nome" in l[0]) return l; }
      } catch {}
    }
    const url = (cfg.planilha && cfg.planilha.patrimonios) || (cfg.planilha_id ? `https://docs.google.com/spreadsheets/d/${cfg.planilha_id}/gviz/tq?tqx=out:csv&headers=1&sheet=patrimonios` : "");
    if (!url) return null;
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 6000);
    const r = await fetch(url, { signal: ctrl.signal }); if (!r.ok) return null;
    const l = csv(await r.text()); return l.length && "id" in l[0] && "nome" in l[0] ? l : null;
  } catch { return null; }
}
const num = v => { const n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : null; };
function fotoUrl(u) {
  if (!u) return "";
  const m = String(u).match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=)([\w-]{20,})/);
  if (m) return `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1600`;
  if (/^https?:/.test(u)) return u.replace(/^https?:\/\/(www\.)?atlasmacacu\.com\.br\//, "../");
  return "../patrimonios/" + u.replace(/^\.?\//, "");
}

/* ---------- carrega tudo ---------- */
export async function carregar() {
  const [base, linhas, indice] = await Promise.all([
    fetch("../patrimonios/dados/patrimonios.json").then(r => r.json()),
    planilha(),
    firebase().then(async ({ fs, db }) => { const s = await fs.getDoc(fs.doc(db, "fotos_publicadas", "indice")); return s.exists() ? (s.data().itens || {}) : {}; }).catch(() => ({}))
  ]);
  const porId = Object.fromEntries(base.itens.map(it => [it.id, { ...it }]));
  for (const l of linhas || []) {
    if (!l.id) continue;
    const it = porId[l.id] || (porId[l.id] = { id: l.id, categoria: "historico" });
    for (const [k, v] of Object.entries(l)) if (v !== "") it[k] = v;
    for (const k of ["lat", "lon"]) if (l[k] && num(l[k]) !== null) it[k] = num(l[k]);
    if (l.coordenadas) { const m = l.coordenadas.match(/(-?\d+[.,]\d+)\s*[,;]\s*(-?\d+[.,]\d+)/); if (m) { it.lat = num(m[1]); it.lon = num(m[2]); } }
  }
  const lugares = Object.values(porId).filter(it => !/^n(ã|a)o$/i.test(it.mostrar || "") && isFinite(it.lat) && isFinite(it.lon));
  const lugar = Object.fromEntries(lugares.map(it => [it.id, it]));
  const fotos = [];
  for (const it of lugares) if (it.foto) fotos.push({ chave: "s:" + it.id, lugar: it.id, src: fotoUrl(it.foto), credito: creditoCurto(it.credito_foto), creditoLongo: it.credito_foto || "", comunidade: false, t: 0 });
  for (const [lid, fs] of Object.entries(indice)) {
    if (!lugar[lid]) continue;
    for (const [fid, f] of Object.entries(fs || {})) fotos.push({ chave: "c:" + fid, fid, lugar: lid, credito: f.credito || "", instagram: f.instagram || "", comunidade: true, t: f.t || 0 });
  }
  fotos.sort((a, b) => a.chave < b.chave ? -1 : 1);
  const comFoto = new Set(fotos.map(f => f.lugar));
  return { lugares, lugar, fotos, semFoto: lugares.filter(l => !comFoto.has(l.id)).length, fotosComunidade: fotos.filter(f => f.comunidade).length };
}
function creditoCurto(t) {
  t = String(t || "").replace(/Atlas Macacu, p\.\s*\d+\.?/i, "").replace(/^Foto(s)?\s*(cedida(s)?\s*ao\s*Atlas Macacu)?\s*[:(]?\s*/i, "").replace(/[()]/g, "").replace(/\.\s*$/, "").trim();
  return t.length > 48 ? t.slice(0, 46) + "…" : t;
}

// imagem pronta para desenhar (as da comunidade vêm do Firestore)
const cache = new Map();
export function imagem(foto) {
  if (cache.has(foto.chave)) return cache.get(foto.chave);
  const p = (async () => {
    let src = foto.src;
    if (foto.comunidade) { const { fs, db } = await firebase(); const s = await fs.getDoc(fs.doc(db, "fotos_publicadas", foto.fid)); if (!s.exists()) throw new Error("foto sumiu"); src = s.data().img; }
    return await new Promise((ok, erro) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => ok(im); im.onerror = () => erro(new Error("imagem não carregou")); im.src = src; });
  })();
  cache.set(foto.chave, p); p.catch(() => cache.delete(foto.chave));
  return p;
}
