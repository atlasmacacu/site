// ===== MUTIRÃO MACACU · ÁLBUM DO MACACU =====
// Cards com informações básicas e o modelo em blocos de cada bicho, encantado, árvore, personagem e patrimônio.
// Cada card vira conquista quando o estudante encontra o elemento no jogo (visto, fotografado, encontrado...).
import { THREE } from "./motor.js";
import { FAUNA, CAUSOS, ESFERAS } from "./itens.js";
import { BICHOS_MOD, OBJ_MOD, ESFERA_MOD, lontrilhaVoxel, animarBicho, animarPersonagem } from "./modelos.js";
import { parte, modelo, pad, malhaVoxel, materialVoxel } from "./voxel.js";
import { ESTR, construirEstrutura } from "./monumentos.js";
import { NOME_ID, corMedia } from "./blocos.js";
import { G, $, esc, toast, carregarEu } from "./estado.js";

// ---------- modelos dos encantados e das árvores ----------
const ENC_MOD = {
  saci: () => { const pele = "#5a3a22"; return modelo({ perna: parte([[3, 0, 2, 5, 8, 4, pele]], [4, 8, 3]), corpo: parte([[1, 8, 1, 7, 16, 6, pele], [1, 8, 1, 7, 11, 6, "#d8202a"]]), cabeca: parte([[1, 16, 1, 7, 22, 7, pele], [2, 19, 7, 3, 20, 8, "#fff"], [5, 19, 7, 6, 20, 8, "#fff"], [1, 22, 1, 7, 24, 7, "#e8202a"], [2, 24, 2, 6, 26, 6, "#e8202a"], [3, 26, 3, 5, 28, 5, "#e8202a"]], [4, 16, 4]) }, 8, 7); },
  curupira: () => { const pele = "#8a5a34", ver = "#3f9a3a"; return modelo({ pe1: parte([[1, 0, 1, 3, 6, 3, pele], [1, 0, -2, 3, 1, 1, pele]], [2, 6, 2]), pe2: parte([[5, 0, 1, 7, 6, 3, pele], [5, 0, -2, 7, 1, 1, pele]], [6, 6, 2]), corpo: parte([[1, 6, 0, 7, 14, 5, ver]]), cabeca: parte([[1, 14, 0, 7, 20, 6, pele], [0, 18, -1, 8, 23, 6, pad.ruido("#ff5a1a", "#ff9a2a", 0.5, 2)], [2, 16, 6, 3, 17, 7, "#fff"], [5, 16, 6, 6, 17, 7, "#fff"]], [4, 14, 3]) }, 8, 6); },
  anhanga: () => BICHOS_MOD.boi && (() => { const m = BICHOS_MOD.onca(); m.traverse(o => { if (o.isMesh) o.material = new THREE.MeshLambertMaterial({ color: 0xf4f4f0 }); }); const olho = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.07), new THREE.MeshBasicMaterial({ color: 0xff3a1a })); olho.position.set(0.12, 0.9, 0.85); m.add(olho); const o2 = olho.clone(); o2.position.x = -0.12; m.add(o2); return m; })(),
  luz: () => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 0.35), new THREE.MeshBasicMaterial({ color: 0xffe08a })); m.position.y = 0.8; g.add(m); const h = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0.35 })); h.position.y = 0.8; g.add(h); return g; },
  corposeco: () => { const c = "#5a5048"; return modelo({ corpo: parte([[2, 0, 1, 3, 12, 2, c], [4, 0, 1, 5, 12, 2, c], [1, 12, 0, 6, 22, 3, c], [-1, 14, 2, 1, 21, 3, c], [6, 14, 2, 8, 21, 3, c], [2, 22, 0, 5, 26, 3, "#4a4038"], [2, 24, 3, 3, 25, 4, "#d8d0a0"], [4, 24, 3, 5, 25, 4, "#d8d0a0"]]) }, 7, 3); },
  maedagua: () => { const m = ESFERA_MOD.hidrosfera(); m.traverse(o => { if (o.isMesh) o.material = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.75 }); }); return m; },
  boitata: () => { const m = BICHOS_MOD.jararaca(); m.traverse(o => { if (o.isMesh) o.material = new THREE.MeshBasicMaterial({ color: 0xff8a2a }); }); m.scale.setScalar(2.2); return m; },
};
function arvore(tronco, folha, alt = 6, copa = "bola", frutas = null) {
  const T = typeof tronco === "string" ? tronco : tronco, c = [[7, 0, 7, 9, alt * 4, 9, T]];
  if (copa === "bola") c.push([2, alt * 4, 2, 14, alt * 4 + 10, 14, (x, y, z) => { const d = Math.hypot(x - 7.5, (y - alt * 4 - 5) * 1.2, z - 7.5); return d > 6.5 ? null : frutas && ((x * 7 + y * 3 + z * 5) % 11 === 0) ? frutas : folha; }]);
  if (copa === "guarda") c.push([1, alt * 4, 1, 15, alt * 4 + 3, 15, (x, y, z) => Math.hypot(x - 7.5, z - 7.5) > 7 ? null : folha]);
  if (copa === "palma") for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) c.push([7 + Math.min(0, a * 6), alt * 4 - 1, 7 + Math.min(0, b * 6), 9 + Math.max(0, a * 6), alt * 4 + 1, 9 + Math.max(0, b * 6), folha]);
  if (copa === "banana") for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) c.push([6 + Math.min(0, a * 7), alt * 4 - 2 + 0, 6 + Math.min(0, b * 7), 10 + Math.max(0, a * 7), alt * 4, 10 + Math.max(0, b * 7), folha], [7, alt * 4 - 6, 9, 9, alt * 4 - 2, 11, "#e8d04a"]);
  if (frutas && copa === "tronco") { c[0][6] = (x, y, z) => (x + y * 3 + z) % 4 === 0 ? frutas : T; c.push([3, alt * 4, 3, 13, alt * 4 + 7, 13, (x, y, z) => Math.hypot(x - 7.5, (y - alt * 4 - 3.5) * 1.3, z - 7.5) > 5.5 ? null : folha]); }
  return modelo({ a: parte(c) }, 16, 16, 0.9);
}
const ARV = {
  ipe: { n: "Ipê-amarelo", txt: "Árvore nativa que fica toda amarela no fim do inverno: perde as folhas e se cobre de flores.", mod: () => arvore("#8a5a34", pad.ruido("#f2c230", "#ffdf63", 0.5, 2)) },
  embauba: { n: "Embaúba", txt: "Árvore pioneira: cresce rápido nas clareiras e ajuda a mata a se recuperar. Seus frutos alimentam aves e macacos.", mod: () => arvore("#cfcac0", pad.ruido("#8fb39a", "#c8dccd", 0.4, 3), 8, "guarda") },
  jucara: { n: "Palmito-juçara", txt: "Palmeira da Mata Atlântica ameaçada pela extração ilegal do palmito. Os frutos alimentam tucanos, jacus e muitos bichos.", mod: () => arvore("#7a5a3a", "#3f9a3a", 9, "palma") },
  pitanga: { n: "Pitangueira", txt: "Árvore nativa de frutinhas vermelhas e azedinhas, cheias de vitamina.", mod: () => arvore("#8a5a34", "#3f9a44", 3, "bola", "#e8352e") },
  jabuticaba: { n: "Jabuticabeira", txt: "Nativa da Mata Atlântica: as frutas nascem grudadas no tronco e nos galhos.", mod: () => arvore("#8d7d6a", "#3f9a44", 4, "tronco", "#2a1830") },
  goiabeira: { n: "Goiabeira", txt: "Cachoeiras de Macacu é o maior produtor de goiaba de mesa do estado (Emater-RJ), principalmente em Papucaia.", mod: () => arvore("#9a6a3a", "#4aa548", 3, "bola", "#e7e07a") },
  bananeira: { n: "Bananeira", txt: "As bananeiras ocupam muitas encostas do município. O cacho cresce no meio das folhas largas.", mod: () => arvore("#7cc84a", "#7cc84a", 4, "banana") },
  jequitiba: { n: "Jequitibá", txt: "Árvore gigante da Mata Atlântica. O jequitibá do município, perto da sede do Parque Estadual dos Três Picos, tem cerca de 40 metros.", mod: () => arvore("#6e4425", pad.ruido("#3f9a3a", "#5fbf52", 0.5, 4), 11) },
  sapucaia: { n: "Sapucaia", txt: "Árvore nativa de flores lilases. O fruto parece um potinho com tampa, e as sementes alimentam macacos e aves.", mod: () => arvore("#7a5232", pad.ruido("#4aa548", "#d98ac8", 0.55, 6), 7) },
  eucalipto: { n: "Eucalipto", txt: "Árvore de fora do Brasil, plantada para tirar madeira. No jogo pode ser cortado; a mata nativa, não.", mod: () => arvore("#d8c6a6", "#6aa58c", 10, "bola") },
};
// patrimônio em miniatura: usa o mesmo construtor do mundo
function miniatura(tipo) {
  const e0 = ESTR.find(q => q.tipo === tipo); if (!e0) return null;
  const e = { ...e0, x: 0, z: 0, base: 0 }, cx = new Map();
  construirEstrutura((x, y, z, id) => { if (y < 0) return; const k = x + "," + y + "," + z; if (!id) cx.delete(k); else cx.set(k, id); }, e);
  const cache = {}, caixas = []; for (const [k, id] of cx) { const [x, y, z] = k.split(",").map(Number); const n = NOME_ID[id]; if (!n) continue; const c = cache[n] || (cache[n] = n === "agua" ? "#55bdf2" : rgbHex(corMedia(n))); caixas.push([x, y, z, x + 1, y + 1, z + 1, c]); }
  const g = new THREE.Group(), m = new THREE.Mesh(malhaVoxel(caixas, { px: 1, ruido: 0.05 }), materialVoxel()); g.add(m); const esc = 1.6 / Math.max(e.rx * 2 + 1, e.rz * 2 + 1, e.h); g.scale.setScalar(esc); return g;
}
const rgbHex = s => { const m = s.match(/\d+/g).map(Number); return "#" + m.slice(0, 3).map(v => v.toString(16).padStart(2, "0")).join(""); };
const NOME_TIPO = { trindade: "Ruínas da Santíssima Trindade", tenda: "Tenda Espírita N. S. da Piedade", exposicoes: "Parque de Exposições", ruina: "Ruínas de São José da Boa Morte", matriz: "Igreja Matriz", igreja: "Igreja de Santana", capela: "Capelas", casarao: "Casarão de Japuíba", estacao: "Estação ferroviária", aqueduto: "Aqueduto", represa: "Represa de Soarinho", portal: "Portal da Cidade", engenho: "Engenhos de farinha", predio: "Antigo Fórum", postinho: "Posto Telegráfico", cachoeira: "Cachoeiras", jequitiba: "Jequitibá", sapucaieira: "Sapucaieira", templo: "Casas de religião de matriz africana", sede: "Sedes de áreas protegidas", gruta: "Grutas", rampa: "Rampas de voo livre", praca: "Praças" };

// ---------- catálogo ----------
export function catalogo() {
  const L = [];
  for (const [k, f] of Object.entries(FAUNA)) if (BICHOS_MOD[k]) L.push({ id: "b:" + k, cat: "Bichos", n: f.n, txt: f.txt, foto: f.foto, fotoM: f.fotoM, mod: BICHOS_MOD[k], estado: d => d.fauna[k] ? "fotografado" : d.visto["b:" + k] ? "visto" : "", dica: f.onde });
  for (const [k, c] of Object.entries(CAUSOS)) if (ENC_MOD[k]) L.push({ id: "e:" + k, cat: "Encantados", n: c.n, txt: c.txt, mod: ENC_MOD[k], estado: d => d.causo[k] ? "encontrado" : "" });
  for (const [k, a] of Object.entries(ARV)) L.push({ id: "a:" + k, cat: "Árvores", n: a.n, txt: a.txt, mod: a.mod, estado: d => d.visto["a:" + k] ? "visto" : "" });
  L.push({ id: "p:lontrilha", cat: "Personagens", n: "Lontrilha", txt: "A guia do Atlas Macacu: uma lontra exploradora, de chapéu, óculos e cajado de bambu. Lontras só vivem em rios limpos!", mod: lontrilhaVoxel, estado: () => "visto" });
  for (const [k, e] of Object.entries(ESFERAS)) if (ESFERA_MOD[k]) L.push({ id: "p:" + k, cat: "Personagens", n: e.n, txt: `${e.poder} Para despertar: ${e.desperta}`, mod: ESFERA_MOD[k], estado: (d, g) => g.esferas[k] ? "despertada" : "" });
  const tipos = [...new Set(ESTR.map(e => e.tipo))];
  for (const t of tipos) { const lista = ESTR.filter(e => e.tipo === t); L.push({ id: "m:" + t, cat: "Patrimônios", n: NOME_TIPO[t] || t, txt: `No jogo: ${lista.map(e => e.nome).join("; ")}. Versão em blocos inspirada no patrimônio, no lugar indicado pelo banco do Atlas Macacu.`, mod: () => miniatura(t), estado: d => lista.some(e => d.pat[e.id]) ? "visitado" : "" }); }
  L.push({ id: "c:lixo", cat: "Cuidados", n: "Lixo no rio", txt: "Garrafas, sacolas e pneus nas margens contaminam a água, entopem bueiros e pioram as cheias. Recolha com o saco de lixo e leve o reciclável à feira.", mod: OBJ_MOD.garrafa, estado: (d, g) => (g.cont.lixo || 0) > 0 ? "recolhido" : "" });
  L.push({ id: "c:foco", cat: "Cuidados", n: "Água parada", txt: "Pneus e vasos com água parada viram criadouro do mosquito que transmite a dengue. Esvazie toda semana.", mod: OBJ_MOD.pneu, estado: (d, g) => (g.cont.mosquitos || 0) > 0 ? "eliminado" : "" });
  L.push({ id: "c:armadilha", cat: "Cuidados", n: "Armadilhas e gaiolas", txt: "Caçar e prender bichos silvestres é crime ambiental. Desarme as armadilhas e solte os passarinhos.", mod: OBJ_MOD.gaiola, estado: (d, g) => (g.cont.armadilhas || 0) > 0 ? "desarmado" : "" });
  return L;
}
export const CATS = ["Bichos", "Encantados", "Árvores", "Personagens", "Patrimônios", "Cuidados"];
const dados = () => { const s = G.jogando ? G : (carregarEu() || {}); const d = s.desc || {}; return { d: { fauna: d.fauna || {}, causo: d.causo || {}, visto: d.visto || {}, pat: d.pat || {} }, g: { esferas: s.esferas || {}, cont: s.cont || {} } }; };
export function registrar(id, nome) { G.desc.visto = G.desc.visto || {}; if (G.desc.visto[id]) return; G.desc.visto[id] = 1; toast(`<b>Novo no álbum:</b> ${esc(nome)}`, 3); }
export function resumo() { const L = catalogo(), { d, g } = dados(); const n = L.filter(c => c.estado(d, g)).length; return { n, total: L.length, medalha: n >= L.length ? "Guardiã(o) do Macacu" : n >= 30 ? "Naturalista" : n >= 10 ? "Exploradora(or)" : "Iniciante" }; }

// ---------- tela do álbum ----------
let rnd = null, cena = null, cam = null, atual = null, laco = 0, cat = "Bichos";
export function abrirAlbum(C) {
  const L = catalogo(), { d, g } = dados(), r = resumo();
  C.innerHTML = `<div class="album"><div class="alb-topo"><b>Álbum do Macacu</b><span>${r.n} de ${r.total} registrados · <i class="med">${r.medalha}</i></span><div class="alb-bar"><i style="width:${Math.round(r.n / r.total * 100)}%"></i></div></div>
    <div class="alb-cats">${CATS.map(c => `<button data-c="${c}" class="${c === cat ? "ativa" : ""}">${c} <small>${L.filter(x => x.cat === c && x.estado(d, g)).length}/${L.filter(x => x.cat === c).length}</small></button>`).join("")}</div>
    <div class="alb-corpo"><div class="alb-grade"></div><div class="alb-card"><canvas id="alb-3d"></canvas><div class="alb-info"></div></div></div></div>`;
  const grade = C.querySelector(".alb-grade"), info = C.querySelector(".alb-info");
  const mostrarCat = () => { grade.innerHTML = ""; for (const c of L.filter(x => x.cat === cat)) { const e = c.estado(d, g), b = document.createElement("button"); b.className = "alb-item " + (e ? "tem" : "nao"); b.innerHTML = `<b>${e ? esc(c.n) : "?"}</b><small>${e ? esc(e) : "não encontrado"}</small>`; b.onclick = () => selecionar(c, b); grade.appendChild(b); } const p = grade.querySelector(".alb-item"); if (p) p.click(); };
  const selecionar = (c, b) => { grade.querySelectorAll(".alb-item").forEach(x => x.classList.toggle("sel", x === b)); const e = c.estado(d, g);
    info.innerHTML = `<div class="carta-tipo">${esc(c.cat)}${e ? " · " + esc(e) : ""}</div><div class="carta-tit">${e ? esc(c.n) : "Ainda não encontrado"}</div><p>${e ? esc(c.txt) : esc(dicaDe(c))}</p>${e && (c.foto || c.fotoM) ? `<img class="alb-foto" src="img/bichos/${esc(c.fotoM || c.foto)}.webp" alt="Foto de ${esc(c.n)}" onerror="this.remove()"><small class="sub">Foto: iNaturalist (licença livre)</small>` : ""}`;
    preview(c, !!e); };
  C.querySelectorAll(".alb-cats button").forEach(b => b.onclick = () => { cat = b.dataset.c; C.querySelectorAll(".alb-cats button").forEach(x => x.classList.toggle("ativa", x === b)); mostrarCat(); });
  mostrarCat();
}
function dicaDe(c) {
  const o = { mata: "na mata", mata_baixa: "na mata da baixada", rio: "nos rios", varzea: "nas várzeas", pasto: "nos pastos", serra: "nas matas da serra", arvore: "nas árvores", quintal: "nos quintais e bordas de mata", noite: "à noite", brejo: "nos brejos", trilha: "nas trilhas da mata" }[c.dica];
  if (c.cat === "Bichos") return `Procure ${o || "pelo município"} e fotografe com a câmera para registrar.`;
  if (c.cat === "Encantados") return "Os encantados aparecem em certas horas e lugares... Converse com o Seu Bené para ouvir os causos.";
  if (c.cat === "Árvores") return "Mire numa árvore desta espécie para registrar. Cada uma cresce em um tipo de lugar.";
  if (c.cat === "Patrimônios") return "Visite o patrimônio (totem laranja) para registrar.";
  return "Continue jogando para descobrir.";
}
function preview(c, revelado) {
  const cv = $("#alb-3d"); if (!cv) return;
  if (!rnd) { rnd = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); cena = new THREE.Scene(); cena.add(new THREE.HemisphereLight(0xffffff, 0x8a9a70, 2.2)); const l = new THREE.DirectionalLight(0xffffff, 1.2); l.position.set(1, 2, 1.5); cena.add(l); cam = new THREE.PerspectiveCamera(35, 1, 0.01, 100); }
  else if (rnd.domElement !== cv) { rnd.dispose(); rnd = null; return preview(c, revelado); }
  if (atual) cena.remove(atual); atual = null;
  let o = null; try { o = c.mod(); } catch (e) { console.warn(e); }
  if (!o) return;
  if (!revelado) o.traverse(m => { if (m.isMesh) m.material = new THREE.MeshBasicMaterial({ color: 0x24302a }); });
  const box = new THREE.Box3().setFromObject(o), sz = box.getSize(new THREE.Vector3()), ct = box.getCenter(new THREE.Vector3());
  const piv = new THREE.Group(); o.position.sub(ct); piv.add(o); cena.add(piv); atual = piv;
  const r = Math.max(sz.x, sz.y, sz.z) || 1; cam.position.set(0, r * 0.35, r * 2.4); cam.lookAt(0, 0, 0);
  cancelAnimationFrame(laco); const t0 = performance.now();
  const anda = () => { if (!document.body.contains(cv)) { rnd.dispose(); rnd = null; return; } laco = requestAnimationFrame(anda); const t = (performance.now() - t0) / 1000;
    const w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.floor(w * devicePixelRatio)) { rnd.setPixelRatio(devicePixelRatio); rnd.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    piv.rotation.y = t * 0.6; if (o.userData.segs || o.userData.P) { try { animarBicho(o, t, 0.6, false); } catch {} } rnd.render(cena, cam); };
  anda();
}
