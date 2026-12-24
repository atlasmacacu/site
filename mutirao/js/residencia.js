// ===== MUTIRÃO MACACU · ESCOLHER ONDE MORAR E A CASINHA DO COMEÇO =====
import { M, S, NOMES, altitude, rel, solo, bacia, classe, alturaSuave, casaEm, rioAqui, tileDe, carregarTile } from "./mapa.js";
import { W, porBloco } from "./motor.js";
import { monumentoEm } from "./monumentos.js";
import { G, $, esc, mundoSet } from "./estado.js";
import { desenharMapa } from "./mapa2d.js";
import { rioPerto } from "./npcs.js";

export function escolherResidencia() {
  return new Promise(res => {
    const tela = $("#residencia"); tela.hidden = false;
    const cv = $("#res-mapa"), ctx = cv.getContext("2d"), lista = $("#res-lista"), info = $("#res-info");
    let sel = null, vista = null;
    const locs = [...M.D.locs].sort((a, b) => a.n.localeCompare(b.n, "pt"));
    lista.innerHTML = locs.map(l => `<button data-n="${esc(l.n)}">${esc(l.n)}</button>`).join("");
    const desenhar = () => {
      const w = cv.clientWidth, h = cv.clientHeight; cv.width = w * devicePixelRatio; cv.height = h * devicePixelRatio; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      const esc2 = Math.min(w / M.W, h / M.H) * 0.98; vista = { cx: M.W / 2, cz: M.H / 2, esc: esc2 };
      const marcas = locs.map(l => ({ x: l.x * S, z: l.y * S, cor: sel === l.n ? "#ffd23b" : "#fbf6ea", tam: sel === l.n ? 10 : 6, forma: sel === l.n ? "casa" : "", txt: sel === l.n || w > 700 ? l.n : "" }));
      vista.r = desenharMapa(ctx, w, h, vista, marcas);
    };
    const escolher = n => {
      sel = n; const l = locs.find(q => q.n === n), x = l.x * S, z = l.y * S, rio = rioPerto(x, z), pats = M.pat.filter(p => Math.hypot(p.x - x, p.z - z) < 400);
      info.innerHTML = `<div class="carta-tit">${esc(n)}</div><div class="ficha"><span><b>Altitude</b>${Math.round(altitude(x, z)).toLocaleString("pt-BR")} m</span><span><b>Relevo</b>${esc(NOMES.rel[rel(x, z) - 1] || "")}</span><span><b>Solo</b>${esc(NOMES.solo[solo(x, z)] || "")}</span><span><b>Bacia</b>${esc((M.D.bacias[bacia(x, z)] || "").replace("Bacia do ", ""))}</span><span><b>Rio por perto</b>${esc(rio.nome)}</span><span><b>Patrimônios perto</b>${pats.length}</span></div><button class="bt grande verde" id="res-ok">Morar em ${esc(n)}</button>`;
      lista.querySelectorAll("button").forEach(b => b.classList.toggle("sel", b.dataset.n === n));
      $("#res-ok").onclick = () => { tela.hidden = true; removeEventListener("resize", desenhar); res(n); };
      desenhar();
    };
    lista.querySelectorAll("button").forEach(b => b.onclick = () => escolher(b.dataset.n));
    cv.onclick = e => { if (!vista) return; const r = cv.getBoundingClientRect(), X = (e.clientX - r.left - vista.r.ox) / vista.r.e, Z = (e.clientY - r.top - vista.r.oy) / vista.r.e;
      let b = null, bd = 1e18; for (const l of locs) { const d = (l.x * S - X) ** 2 + (l.y * S - Z) ** 2; if (d < bd) { bd = d; b = l; } } if (b) { escolher(b.n); lista.querySelector(`[data-n="${CSS.escape(b.n)}"]`)?.scrollIntoView({ block: "nearest" }); } };
    $("#res-sortear").onclick = () => escolher(locs[Math.floor(Math.random() * locs.length)].n);
    addEventListener("resize", desenhar); requestAnimationFrame(desenhar);
  });
}
// procura um terreno plano e seco perto do centro da localidade
async function terreno(loc) {
  const l = M.D.locs.find(q => q.n === loc), cx = l.x * S, cz = l.y * S;
  const [ti, tj] = tileDe(cx, cz); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) await carregarTile(ti + a, tj + b);
  for (let r = 10; r < 120; r += 4) for (let k = 0; k < 16; k++) {
    const a = k / 16 * Math.PI * 2, x = Math.round(cx + Math.cos(a) * r), z = Math.round(cz + Math.sin(a) * r);
    let ok = true; const h0 = alturaSuave(x, z);
    for (let dx = -4; dx <= 5 && ok; dx++) for (let dz = -4; dz <= 7 && ok; dz++) { const c = classe(x + dx, z + dz); if (c === 5 || c === 255 || c === 13 || c === 7 || c === 8 || casaEm(x + dx, z + dz, 1) || monumentoEm(x + dx, z + dz, 2) || Math.abs(alturaSuave(x + dx, z + dz) - h0) > 2) ok = false; }
    if (ok) return [x, z, h0];
  }
  return [Math.round(cx), Math.round(cz + 12), alturaSuave(cx, cz + 12)];
}
export async function construirCasaInicial(loc, agora) {
  const [X, Z, H] = await terreno(loc), set = (x, y, z, v) => { const k = `${x},${y},${z}`; porBloco(k, v); mundoSet(`b/${k}`, v); };
  const autor = G.rede ? G.rede.k.slice(-8) : "";
  // terreno: aplaina 10 x 12
  for (let dx = -4; dx <= 5; dx++) for (let dz = -4; dz <= 7; dz++) { const x = X + dx, z = Z + dz, h = alturaSuave(x, z);
    for (let y = H + 1; y <= h + 1; y++) set(x, y, z, { m: "ar" }); for (let y = h + 1; y <= H; y++) set(x, y, z, { m: "terra" }); set(x, H, z, { m: "grama" }); }
  // casinha 5 x 5 de tábua, com janelas, porta, telhado, cama, baú e bancada
  for (let dx = 0; dx <= 4; dx++) for (let dz = 0; dz <= 4; dz++) { const x = X - 2 + dx, z = Z - 2 + dz, borda = dx === 0 || dx === 4 || dz === 0 || dz === 4;
    set(x, H, z, { m: "b_piso" });
    for (let y = H + 1; y <= H + 3; y++) { if (!borda) continue; const porta = dz === 4 && dx === 2 && y <= H + 2, jan = y === H + 2 && ((dx === 0 || dx === 4) && dz === 2 || dz === 0 && dx === 2);
      if (porta) continue; set(x, y, z, { m: jan ? "b_vidro" : "b_tabua", p: autor, ini: 1 }); }
    set(x, H + 4, z, { m: "b_telha", p: autor, ini: 1 }); }
  for (let dx = 1; dx <= 3; dx++) for (let dz = 1; dz <= 3; dz++) set(X - 2 + dx, H + 5, Z - 2 + dz, { m: "b_telha", p: autor, ini: 1 });
  set(X, H + 1, Z + 2, { m: "porta", r: 0, p: autor, ini: 1 });
  set(X - 1, H + 1, Z - 1, { m: "cama", r: 0, p: autor, ini: 1 }); set(X + 1, H + 1, Z - 1, { m: "bau", r: 2, p: autor, ini: 1 }); set(X + 1, H + 1, Z + 1, { m: "bancada", r: 0, p: autor, ini: 1 });
  // roça com canteiros já plantados e uma placa
  const plantas = ["milho", "feijao", "aipim", "milho", "feijao", "batata"];
  for (let i = 0; i < 6; i++) { const x = X - 2 + (i % 3) * 2, z = Z + 5 + Math.floor(i / 3), k = `${x},${H},${z}`; set(x, H, z, { m: "canteiro" }); const kp = `${x},${H + 1},${z}`, v = { c: plantas[i], t: agora - 60000 * (1 + i) }; W.p.set(kp, v); mundoSet(`p/${kp}`, v); }
  set(X + 4, H + 1, Z + 4, { m: "placa", r: 0, txt: `Casa de ${(G.nome || "quem mora aqui").slice(0, 24)}`, p: autor, ini: 1 });
  G.casa = [X - 1 + 0.5, H + 1.6, Z - 1 + 0.5]; G.roca = [X, Z + 5]; G.residencia = loc;
  return [X + 0.5, H + 1.2, Z + 3.5];
}
