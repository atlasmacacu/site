// "Olhares de Macacu": quebra-cabeça de arrastar peças com as fotos dos patrimônios.
// Cada foto aprovada na página Patrimônios vira um quebra-cabeça novo, sem nada a fazer.
import { carregar, imagem, TIPOS } from "./dados.js?v=1";
import { criar } from "./pecas.js?v=2";
import { carregarMapa, desenhar } from "./mapa.js?v=1";
import { rng, embaralha, esc, fmt, hojeSP, numDia } from "./util.js?v=1";
import * as RK from "./ranking.js?v=2";

const $ = id => document.getElementById(id);

/* ---------- dados salvos (por jogador, se houver login) ---------- */
const SESS = (() => { try { return JSON.parse(sessionStorage.getItem("atlas_jogador") || "null"); } catch { return null; } })();
const SAVE = "atlasmacacu_olhares" + (SESS ? "_" + SESS.id : "");
let SV = { nivel: 1, pontos: 0, nome: "", turma: "", mudo: false, album: {}, dia: null, concluidas: 0, ultimoConvite: -9, visto: false };
try { SV = { ...SV, ...JSON.parse(localStorage.getItem(SAVE) || "{}") }; } catch {}
let PROG = null;   // progresso na conta do Atlas (o mesmo em qualquer aparelho)
const guardar = () => { SV._t = Date.now(); try { localStorage.setItem(SAVE, JSON.stringify(SV)); } catch {} PROG && PROG.salvar(); };
const conta = () => window.AtlasConta?.jogador?.() || null;
function lerConta() { const j = conta(); if (j && j.apelido) { SV.nome = String(j.apelido).slice(0, 20); SV.turma = (j.turma ? `${j.turma} – ${j.escola}` : j.escola || "").slice(0, 30); guardar(); } }
addEventListener("atlasjogador", e => { if ((SESS?.id || "") !== (e.detail?.jogador || "")) location.reload(); else lerConta(); });

/* ---------- som curtinho ---------- */
let AC = null;
function bip(notas, tipo = "triangle", dur = 0.1, vol = 0.16) {
  if (SV.mudo) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); let t = AC.currentTime;
    for (const f of notas) { const o = AC.createOscillator(), g = AC.createGain(); o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur); t += dur * 0.7; }
  } catch {}
}
const SOM = { pega: () => bip([440], "sine", 0.04, 0.06), encaixe: () => bip([660, 990], "triangle", 0.08), gira: () => bip([520], "sine", 0.04, 0.06), vitoria: () => bip([523, 659, 784, 1047, 784, 1047], "triangle", 0.13), espia: () => bip([880, 660], "sine", 0.08, 0.08) };

/* ---------- dificuldade ---------- */
// [peças, gira, guia (transparência da foto no quadro), espiadas]
function config(n) {
  if (n <= 1) return [9, false, 0.35, 3];
  if (n <= 3) return [12, false, 0.3, 3];
  if (n <= 6) return [16, false, 0.22, 3];
  if (n <= 10) return [20, false, 0.12, 3];
  if (n <= 15) return [25, false, 0, 3];
  if (n <= 22) return [30, true, 0, 3];
  if (n <= 30) return [36, true, 0, 2];
  return [n % 2 ? 42 : 49, true, 0, 2];
}
const CONF_DIA = [30, true, 0, 2], PEN_ESPIAR = 15;
function grade(alvo, aspecto, w, h) {
  let melhor = null;
  for (let lin = 3; lin <= 8; lin++) for (let col = 3; col <= 8; col++) {
    const nota = Math.abs(lin * col - alvo) * 2 + Math.abs(col / lin - aspecto) * 12;
    if (w / col < 65 || h / lin < 65) continue;   // foto pequena: peças não podem ficar borradas
    if (!melhor || nota < melhor.nota) melhor = { lin, col, nota };
  }
  return melhor || { lin: 3, col: 3 };
}

/* ---------- carregar dados ---------- */
let D = null;
const prontos = Promise.all([carregar(), carregarMapa()]).then(([d]) => { D = d; return d; });

function fotoDoNivel(n, desvio = 0) {
  const L = D.fotos.length; if (!L) return null;
  const i = n - 1 + desvio, ciclo = Math.floor(i / L), ordem = embaralha([...Array(L).keys()], rng(ciclo + 11));
  return D.fotos[ordem[i % L]];
}
function fotoDoDia(dia, desvio = 0) { const L = D.fotos.length; return D.fotos[(Math.floor(rng(numDia(dia) + 500 + desvio)() * L)) % L]; }

/* ---------- partida ---------- */
let J = null;
async function novaPartida(modo) {
  mostrar("jogo"); $("carregando").hidden = false; $("mesa").classList.remove("venceu");
  document.querySelectorAll("#mesa .peca, #mesa .mais, #mesa .aviso").forEach(e => e.remove()); J = null;
  await prontos;
  if (!D.fotos.length) { $("carregando").hidden = true; janela(`<h2>Sem fotos por enquanto</h2><p>Não foi possível carregar as fotos agora. Confira a internet e tente de novo.</p><button type="button" class="btn" id="x-ok">Voltar</button>`).querySelector("#x-ok").onclick = () => { fechar(); menu(); }; return; }
  const hoje = hojeSP();
  let foto = null, img = null;
  for (let t = 0; t < 6 && !img; t++) {
    foto = modo === "dia" ? fotoDoDia(hoje, t) : fotoDoNivel(SV.nivel, t);
    try { img = await imagem(foto); } catch { img = null; }
  }
  if (!img) { $("carregando").hidden = true; janela(`<h2>Ops!</h2><p>As fotos não carregaram. Confira a internet e tente de novo.</p><button type="button" class="btn" id="x-ok">Voltar</button>`).querySelector("#x-ok").onclick = () => { fechar(); menu(); }; return; }
  const [alvo, gira, guia, espiar] = modo === "dia" ? CONF_DIA : config(SV.nivel);
  // recorte da foto: entre 3:4 (em pé) e 4:3 (deitada), centralizado
  const asp = Math.max(0.75, Math.min(1.34, img.naturalWidth / img.naturalHeight));
  let cw = img.naturalWidth, ch = cw / asp; if (ch > img.naturalHeight) { ch = img.naturalHeight; cw = ch * asp; }
  const recorte = { x: (img.naturalWidth - cw) / 2, y: (img.naturalHeight - ch) / 2, w: cw, h: ch };
  const { lin, col } = grade(alvo, asp, cw, ch);
  J = { modo, nivel: SV.nivel, dia: hoje, foto, img, recorte, lin, col, gira, guia, espiar, espiadas: 0, tempo: 0, pontos: 0, combo: 0, fim: false, pecas: [], bordas: false, z: 10, semente: modo === "dia" ? numDia(hoje) + 77 : SV.nivel * 31 + 5 };
  $("t-rot").textContent = modo === "dia" ? "Desafio" : "Nível";
  $("t-nivel").textContent = modo === "dia" ? "do dia" : SV.nivel;
  $("credito").textContent = "Foto: " + (foto.credito || "acervo do Atlas") + (foto.instagram ? " (@" + foto.instagram.replace(/^@/, "") + ")" : "");
  $("como-toca").textContent = gira ? "Arraste as peças até o quadro. Toque numa peça para girá-la." : "Arraste cada peça até o lugar certo no quadro.";
  $("b-bordas").classList.remove("ligado");
  montar(true); placar(); ferramentas(); relogio();
  $("carregando").hidden = true;
  if (!SV.visto) { SV.visto = true; guardar(); comoJogar(); }
  else if (foto.comunidade && foto.t && Date.now() - foto.t < 14 * 864e5) aviso("Foto nova da comunidade!");
}

/* ---------- mesa: quadro + bandeja ---------- */
let L = null;   // medidas atuais
function medidas() {
  const mesa = $("mesa"), W = mesa.clientWidth, H = mesa.clientHeight, a = J.recorte.w / J.recorte.h;
  if (W > H * 1.15) {   // tela deitada (computador, tablet deitado): quadro à esquerda, bandeja à direita
    let bh = Math.min(H - 34, (W * 0.58) / a); const s = bh / J.lin; bh = s * J.lin; const bw = s * J.col;
    const bx = 8, by = Math.max(6, (H - 22 - bh) / 2), tx = bx + bw + 18;
    return { W, H, s, bx, by, bw, bh, lado: true, b: { x: tx, y: 6, w: W - tx - 6, h: H - 12 } };
  }
  let bw = Math.min(W - 16, H * 0.52 * a); let bh = bw / a;
  const s = bw / J.col; bw = s * J.col; bh = s * J.lin;
  const topo = 8 + bh + 26;
  return { W, H, s, bx: (W - bw) / 2, by: 8, bw, bh, lado: false, b: { x: 4, y: topo - 6, w: W - 8, h: H - topo + 4 } };
}
function montar(espalhar) {
  const ant = L, antes = J.pecas.map(p => ({ ok: p.ok, rot: p.rot, fx: ant ? p.x / ant.W : 0, fy: ant ? p.y / ant.H : 0 }));
  L = medidas();
  const q = $("quadro"); Object.assign(q.style, { left: L.bx + L.bw / 2 + "px", top: L.by + "px", width: L.bw + "px", height: L.bh + "px" });
  q.style.transform = "translateX(-50%)";
  const g = $("guia"); g.style.backgroundImage = `url("${J.img.src}")`; g.style.opacity = J.guia;
  const b = $("bandeja"); Object.assign(b.style, { left: L.b.x + "px", top: L.b.y + "px", width: L.b.w + "px", height: L.b.h + "px" });
  J.pecas.forEach(p => p.el.remove());
  J.pecas = criar(J.img, J.recorte, J.lin, J.col, L.s, J.semente);
  const r = rng(J.semente + 3);
  J.pecas.forEach((p, k) => {
    p.el.dataset.k = k;
    if (!espalhar && antes[k]) { p.ok = antes[k].ok; p.rot = antes[k].rot; p.x = antes[k].fx * L.W; p.y = antes[k].fy * L.H; }
    else { p.rot = J.gira ? Math.floor(r() * 4) : 0; }
    if (p.ok) { p.x = alvoX(p); p.y = alvoY(p); p.rot = 0; p.el.classList.add("certa"); p.el.style.zIndex = 1; }
    else p.el.style.zIndex = ++J.z;
    $("mesa").appendChild(p.el);
  });
  if (espalhar) espalharSoltas(true); else J.pecas.forEach(posicionar);
  filtrarBordas();
}
const alvoX = p => L.bx + p.c * L.s - p.m, alvoY = p => L.by + p.l * L.s - p.m;
function posicionar(p) { p.el.style.left = p.x + "px"; p.el.style.top = p.y + "px"; p.el.style.transform = `rotate(${p.rot * 90}deg)`; }
function espalharSoltas(primeira = false) {
  const r = rng(J.semente + (primeira ? 9 : Math.floor(performance.now())));
  const soltas = J.pecas.filter(p => !p.ok); if (!soltas.length) return;
  const t = soltas[0].tam, m = soltas[0].m;
  const B = L.b, xMin = B.x - m * 0.6, xMax = Math.max(xMin, B.x + B.w - t + m * 0.6), yMin = B.y - m * 0.6, yMax = Math.max(yMin, B.y + B.h - t + m * 0.6);
  for (const p of embaralha(soltas.slice(), r)) {
    p.x = xMin + r() * (xMax - xMin);
    p.y = yMin + r() * (yMax - yMin);
    p.el.style.zIndex = ++J.z; posicionar(p);
  }
}
function filtrarBordas() { J.pecas.forEach(p => p.el.classList.toggle("escondida", J.bordas && !p.ok && !p.borda)); }

/* ---------- arrastar ---------- */
let arr = null;
$("mesa").addEventListener("pointerdown", e => {
  const el = e.target.closest(".peca"); if (!el || !J || J.fim) return;
  const p = J.pecas[+el.dataset.k]; if (!p || p.ok) return;
  e.preventDefault(); el.setPointerCapture?.(e.pointerId);
  arr = { p, dx: e.clientX - p.x, dy: e.clientY - p.y, x0: e.clientX, y0: e.clientY, moveu: false };
  el.style.zIndex = ++J.z; el.classList.add("arrastando"); SOM.pega();
});
$("mesa").addEventListener("pointermove", e => {
  if (!arr) return; const { p } = arr;
  if (Math.abs(e.clientX - arr.x0) + Math.abs(e.clientY - arr.y0) > 6) arr.moveu = true;
  if (!arr.moveu) return;
  p.x = Math.max(-p.tam * 0.4, Math.min(L.W - p.tam * 0.6, e.clientX - arr.dx));
  p.y = Math.max(-p.tam * 0.3, Math.min(L.H - p.tam * 0.5, e.clientY - arr.dy));
  p.el.style.left = p.x + "px"; p.el.style.top = p.y + "px";
});
const solta = () => {
  if (!arr) return; const { p, moveu } = arr; arr = null; p.el.classList.remove("arrastando");
  if (!moveu) { if (J.gira) { p.rot = (p.rot + 1) % 4; posicionar(p); SOM.gira(); confere(p, false); } return; }
  confere(p, true);
};
$("mesa").addEventListener("pointerup", solta); $("mesa").addEventListener("pointercancel", solta);

function confere(p, soltou) {
  const tx = alvoX(p), ty = alvoY(p), perto = Math.abs(p.x - tx) < L.s * 0.32 && Math.abs(p.y - ty) < L.s * 0.32;
  if (perto && p.rot % 4 === 0) {
    p.ok = true; p.x = tx; p.y = ty; posicionar(p);
    p.el.classList.add("certa", "encaixou"); p.el.style.zIndex = 1; SOM.encaixe();
    J.combo++; const pts = 10 + 5 * Math.min(J.combo - 1, 10); J.pontos += pts; mais(tx + p.tam / 2, ty + p.tam / 2, pts); placar(true);
    if (J.combo === 5 || J.combo === 10) aviso(J.combo === 5 ? "Sequência de 5!" : "Sequência de 10!");
    ferramentas();
    if (J.pecas.every(q => q.ok)) vitoria();
    else if (J.bordas && J.pecas.filter(q => q.borda).every(q => q.ok)) { J.bordas = false; $("b-bordas").classList.remove("ligado"); filtrarBordas(); aviso("Bordas prontas!"); }
  } else if (soltou) {
    const cx = p.x + p.tam / 2, cy = p.y + p.tam / 2;
    if (cx > L.bx && cx < L.bx + L.bw && cy > L.by && cy < L.by + L.bh) J.combo = 0;   // tentou no quadro e errou
  }
}

/* ---------- placar, relógio e ferramentas ---------- */
function placar(sobe = false) {
  const tot = J.modo === "dia" ? J.pontos : SV.pontos + J.pontos, b = $("t-pontos");
  b.textContent = tot.toLocaleString("pt-BR"); if (sobe) { b.classList.remove("sobe"); void b.offsetWidth; b.classList.add("sobe"); }
  const n = J.pecas.filter(p => p.ok).length, t = J.pecas.length;
  $("barra").style.width = (100 * n / t) + "%"; $("t-pecas").textContent = `${n}/${t} peças`;
}
function ferramentas() { $("n-espiar").textContent = J.espiar - J.espiadas; $("b-espiar").disabled = J.fim || J.espiadas >= J.espiar; $("b-bordas").disabled = J.fim; $("b-juntar").disabled = J.fim; }
let tique = null, ultimo = 0;
function relogio() {
  clearInterval(tique); ultimo = performance.now();
  const mostra = () => { $("relogio").textContent = fmt(J.tempo + (J.modo === "dia" ? J.espiadas * PEN_ESPIAR : 0)); };
  mostra();
  tique = setInterval(() => { const a = performance.now(); if (!J.fim && !document.hidden && !$("jogo").hidden && $("janela").hidden) J.tempo += (a - ultimo) / 1000; ultimo = a; mostra(); }, 250);
}
function mais(x, y, n) { const m = document.createElement("div"); m.className = "mais"; m.textContent = "+" + n; m.style.left = x + "px"; m.style.top = y + "px"; $("mesa").appendChild(m); setTimeout(() => m.remove(), 1000); }
function aviso(t) { const a = document.createElement("div"); a.className = "aviso"; a.textContent = t; $("mesa").appendChild(a); setTimeout(() => a.remove(), 1400); }

$("b-espiar").onclick = () => {
  if (J.fim || J.espiadas >= J.espiar) return;
  J.espiadas++; SOM.espia(); ferramentas();
  const e = $("espiada"), q = $("quadro").getBoundingClientRect(), jg = $("jogo").getBoundingClientRect();
  Object.assign(e.style, { left: q.left - jg.left + "px", top: q.top - jg.top + "px", width: q.width + "px", height: q.height + "px", backgroundImage: `url("${J.img.src}")` });
  e.hidden = false; clearTimeout(e.t); e.t = setTimeout(() => e.hidden = true, 1800);
};
$("b-bordas").onclick = () => { if (J.fim) return; J.bordas = !J.bordas; $("b-bordas").classList.toggle("ligado", J.bordas); filtrarBordas(); if (J.bordas) aviso("Só as peças da borda"); };
$("b-juntar").onclick = () => { if (!J.fim) espalharSoltas(); };
let redim = null;
addEventListener("resize", () => { clearTimeout(redim); redim = setTimeout(() => { if (J && !$("jogo").hidden) montar(false); }, 200); });

/* ---------- fim ---------- */
function confete() {
  const c = document.createElement("div"), cores = ["#de824c", "#6da7d3", "#89ad52", "#c9b247", "#fff"]; c.className = "confete";
  c.innerHTML = [...Array(46)].map(() => `<i style="left:${Math.random() * 100}%;background:${cores[Math.floor(Math.random() * cores.length)]};--t:${1.6 + Math.random() * 1.6}s;--x:${(Math.random() - .5) * 160}px;--r:${Math.random() * 720}deg;animation-delay:${Math.random() * .5}s"></i>`).join("");
  document.body.appendChild(c); setTimeout(() => c.remove(), 3800);
}
function cartaoLugar(foto, src) {
  const it = D.lugar[foto.lugar], T = TIPOS[it.categoria] || TIPOS.historico;
  const credito = foto.comunidade ? `Foto: ${foto.credito}${foto.instagram ? " (@" + foto.instagram.replace(/^@/, "") + ")" : ""} · enviada pela comunidade` : (/^foto/i.test(foto.creditoLongo || "") ? foto.creditoLongo : `Foto: ${foto.creditoLongo || foto.credito || "acervo do Atlas"}`);
  return `<div class="cartao">
    <div class="foto-fim" style="background-image:url('${String(src).replace(/'/g, "%27")}')"><small>${esc(credito)}</small></div>
    <div class="info"><span class="etiqueta" style="--c:${T.cor}">${esc(T.nome)}</span><h3>${esc(it.nome)}</h3>
      <p class="desc">${esc(it.descricao || "")}</p>
      ${it.dicas ? `<p class="desc"><b>Dica:</b> ${esc(it.dicas)}</p>` : ""}
      <p class="fonte">${esc(it.localidade ? "Localidade: " + it.localidade : "")}${it.pagina_atlas ? ` · Atlas Macacu, p. ${esc(it.pagina_atlas)}` : ""}</p></div>
    <div class="mapa-caixa">${desenhar(it, T.cor)}<div class="mapa-legenda"><span>${esc(it.nome)}${it.localidade ? " · " + esc(it.localidade) : ""}</span><a href="../patrimonios/#${encodeURIComponent(it.id)}" target="_blank" rel="noopener">Ver no mapa</a></div></div>
  </div>`;
}
function convite(foto) {
  const temComunidade = D.fotos.some(f => f.comunidade && f.lugar === foto.lugar);
  const vez = SV.concluidas - SV.ultimoConvite >= 4 || (!temComunidade && SV.concluidas - SV.ultimoConvite >= 2);
  if (!vez) return "";
  SV.ultimoConvite = SV.concluidas; guardar();
  const it = D.lugar[foto.lugar];
  const txt = !temComunidade ? `<b>${esc(it.nome)}</b> ainda não tem foto da comunidade. Já esteve aqui? Mande a sua e ela vira um quebra-cabeça com o seu nome.`
    : D.semFoto ? `Ainda faltam fotos de <b>${D.semFoto} patrimônios</b>. Tirou foto de algum deles? Ela pode virar a próxima fase, com o seu nome.` : `Tem uma foto bonita de um patrimônio? Envie e ela vira uma fase nova, com o seu nome.`;
  return `<div class="convite"><span>${txt}</span><a href="../patrimonios/#${encodeURIComponent(it.id)}" target="_blank" rel="noopener">Enviar foto</a></div>`;
}
async function vitoria() {
  J.fim = true; ferramentas(); SOM.vitoria(); confete(); $("mesa").classList.add("venceu"); $("guia").style.opacity = 0;
  const n = J.pecas.length, bonus = n * 8 + Math.max(0, Math.round(n * 7 - J.tempo)) * 2 + (J.espiadas ? 0 : 50);
  J.pontos += bonus; placar(true);
  const tempo = J.tempo + (J.modo === "dia" ? J.espiadas * PEN_ESPIAR : 0);
  SV.concluidas++;
  const al = SV.album[J.foto.lugar] || (SV.album[J.foto.lugar] = []); if (!al.includes(J.foto.chave)) al.push(J.foto.chave);
  let titulo, extra = "";
  if (J.modo === "dia") {
    const primeiro = !(SV.dia && SV.dia.dia === J.dia);
    if (primeiro) { SV.dia = { dia: J.dia, tempo }; J.envio = { modo: "dia", dia: J.dia, tempo, erros: J.espiadas, pontos: J.pontos }; }
    titulo = "Desafio do dia completo!";
    extra = primeiro ? `<p><small>Seu tempo entra no ranking de hoje (cada espiada soma ${PEN_ESPIAR}s).</small></p>` : `<p><small>Vale o primeiro tempo de hoje: <b>${fmt(SV.dia.tempo)}</b>.</small></p>`;
  } else {
    titulo = `Nível ${J.nivel} completo!`;
    SV.pontos += J.pontos; SV.nivel = J.nivel + 1;
    J.envio = { modo: "fase", fase: J.nivel, tempo: J.tempo, erros: J.espiadas, pontos: SV.pontos };
    const [a1, g1] = config(SV.nivel), [a0, g0] = config(J.nivel);
    if (g1 && !g0) extra = `<p><small>A partir do próximo nível, as peças vêm <b>giradas</b>: toque nelas para girar.</small></p>`;
    else if (a1 > a0) extra = `<p><small>No próximo nível, o quebra-cabeça tem mais peças.</small></p>`;
  }
  guardar(); lerConta();
  const enviou = SV.nome && J.envio ? await enviar() : false;
  setTimeout(() => {
    const o = janela(`<h2>${titulo}</h2>
      <div class="placar"><div><b>+${J.pontos.toLocaleString("pt-BR")}</b><small>pontos</small></div><div><b>${fmt(tempo)}</b><small>tempo</small></div><div><b>${n}</b><small>peças</small></div></div>
      ${cartaoLugar(J.foto, J.img.src)}${convite(J.foto)}${extra}
      ${J.envio ? (SV.nome ? "" : `<p><small>Coloque seu nome para entrar no ranking:</small></p><div class="ident"><input id="v-nome" maxlength="20" placeholder="Seu nome"><input id="v-turma" maxlength="30" placeholder="Turma (opcional)"><button type="button" id="v-ok">Enviar</button></div>`) : ""}
      ${SV.nome ? `<p><small>${enviou ? "Resultado enviado para o ranking." : "Resultado guardado neste aparelho."}</small></p>` : ""}
      ${J.modo === "fase" ? `<button type="button" class="btn" id="v-prox">Próximo nível</button>` : `<button type="button" class="btn dia" id="v-rank">Ranking de hoje</button>`}
      <button type="button" class="fecha" id="v-menu">Voltar ao menu</button>`);
    o.scrollTop = 0;
    o.querySelector("#v-ok")?.addEventListener("click", async () => {
      const nm = o.querySelector("#v-nome").value.trim(); if (!nm) return o.querySelector("#v-nome").focus();
      SV.nome = nm; SV.turma = o.querySelector("#v-turma").value.trim(); guardar();
      const ok = await enviar(); o.querySelector(".ident").outerHTML = `<p><small>${ok ? "Resultado enviado para o ranking." : "Resultado guardado neste aparelho."}</small></p>`;
    });
    o.querySelector("#v-prox")?.addEventListener("click", () => { fechar(); novaPartida("fase"); });
    o.querySelector("#v-rank")?.addEventListener("click", () => ranking("dia"));
    o.querySelector("#v-menu").addEventListener("click", () => { fechar(); menu(); });
  }, 1300);
}
async function enviar() {
  if (!J.envio || !SV.nome) return false;
  const r = { ...J.envio, nome: SV.nome, turma: SV.turma }; J.envio = null;
  try { return await RK.salvar(r); } catch { return false; }
}

/* ---------- janelas ---------- */
function janela(html) { $("jan-corpo").innerHTML = html; $("janela").hidden = false; return $("jan-corpo"); }
const fechar = () => { $("janela").hidden = true; };
$("janela").addEventListener("click", e => { if (e.target.id === "janela" && !(J && J.fim && !$("jogo").hidden)) fechar(); });

async function ranking(aba = "geral") {
  lerConta();
  const o = janela(`<h2>Ranking</h2><div class="abas"><button type="button" data-aba="geral">Geral</button><button type="button" data-aba="dia">Hoje</button></div>
    <p><small id="r-exp"></small></p><div id="r-lista">Carregando…</div>
    ${conta() ? `<p><small>Jogando como <b>${esc(conta().apelido)}</b></small></p>` : `<div class="ident"><input id="r-nome" maxlength="20" placeholder="Seu nome" value="${esc(SV.nome)}"><input id="r-turma" maxlength="30" placeholder="Turma (opcional)" value="${esc(SV.turma)}"><button type="button" id="r-ok">Salvar</button></div>`}
    <button type="button" class="fecha" id="r-fecha">Fechar</button>`);
  o.querySelector("#r-fecha").onclick = () => { fechar(); if (J?.fim && !$("jogo").hidden) menu(); };
  if (o.querySelector("#r-ok")) o.querySelector("#r-ok").onclick = () => { SV.nome = o.querySelector("#r-nome").value.trim(); SV.turma = o.querySelector("#r-turma").value.trim(); guardar(); mostra(aba); };
  const eu = r => conta() ? r.jogador === conta().id : r.nome === SV.nome && r.turma === SV.turma;
  const mostra = async a => {
    aba = a; o.querySelectorAll("[data-aba]").forEach(b => b.classList.toggle("sel", b.dataset.aba === a));
    o.querySelector("#r-exp").textContent = a === "geral" ? "Pontuação total de cada pessoa, somando todos os níveis." : "Melhor tempo no quebra-cabeça de hoje (cada espiada soma 15 s).";
    const lista = o.querySelector("#r-lista"); lista.textContent = "Carregando…";
    let l = []; try { l = a === "geral" ? await RK.geral() : await RK.doDia(hojeSP()); } catch {}
    lista.innerHTML = l.length ? `<ol class="rank">${l.slice(0, 50).map((r, i) => `<li class="${eu(r) ? "eu" : ""}"><b>${i + 1}</b><span>${esc(r.nome)}<small>${r.turma ? esc(r.turma) + " · " : ""}${a === "geral" ? "nível " + r.fase : (r.erros || 0) + " espiada(s)"}</small></span><em>${a === "geral" ? (r.pontos || 0).toLocaleString("pt-BR") : fmt(r.tempo)}</em></li>`).join("")}</ol>`
      : `<p>Ninguém ${a === "geral" ? "pontuou" : "montou o quebra-cabeça de hoje"} ainda. Seja o primeiro!</p>`;
  };
  o.querySelectorAll("[data-aba]").forEach(b => b.onclick = () => mostra(b.dataset.aba));
  mostra(aba);
}
async function album() {
  await prontos;
  const lugares = [...new Set(D.fotos.map(f => f.lugar))].map(id => D.lugar[id]).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  const feitos = lugares.filter(l => SV.album[l.id]).length;
  const o = janela(`<h2>Álbum</h2><p><small>Lugares que você já montou: <b>${feitos} de ${lugares.length}</b>. Cada foto nova da comunidade pode trazer um lugar novo.</small></p>
    <div class="album">${lugares.map(l => { const T = TIPOS[l.categoria] || TIPOS.historico, ok = !!SV.album[l.id]; return `<button type="button" class="${ok ? "" : "falta"}" data-l="${esc(l.id)}" style="--c:${T.cor}"><i></i>${esc(l.nome)}</button>`; }).join("")}</div>
    <button type="button" class="fecha" id="a-fecha">Fechar</button>`);
  o.querySelector("#a-fecha").onclick = fechar;
  o.querySelectorAll("[data-l]").forEach(b => b.onclick = async () => {
    const id = b.dataset.l; if (!SV.album[id]) { aviso2(b, "Monte este lugar para abrir o cartão"); return; }
    const foto = D.fotos.find(f => f.chave === SV.album[id][SV.album[id].length - 1]) || D.fotos.find(f => f.lugar === id);
    let src = foto.src || ""; try { src = (await imagem(foto)).src; } catch {}
    const o2 = janela(`${cartaoLugar(foto, src)}<button type="button" class="fecha" id="a-volta">Voltar ao álbum</button>`); o2.scrollTop = 0;
    o2.querySelector("#a-volta").onclick = album;
  });
}
function aviso2(el, t) { const o = el.textContent; el.dataset.o = el.dataset.o || o; el.lastChild.textContent = t; setTimeout(() => { el.lastChild.textContent = el.dataset.o; }, 1500); }
function comoJogar() {
  const o = janela(`<h2>Como jogar</h2><ol class="como">
    <li><b>Arraste</b> cada peça da bandeja até o lugar certo no quadro. Quando estiver perto, ela se encaixa sozinha.</li>
    <li>Nos primeiros níveis, a foto aparece clarinha no quadro para ajudar. Depois, você monta sem ela.</li>
    <li><b>Espiar</b> mostra a foto inteira por um instante. <b>Bordas</b> deixa só as peças da borda: comece por elas! <b>Espalhar</b> arruma as peças soltas.</li>
    <li>Nos níveis mais altos as peças vêm <b>giradas</b>: toque numa peça para girá-la.</li>
    <li>Encaixar várias seguidas, sem errar, dá mais pontos. Terminar rápido também.</li></ol>
    <p><small>Todas as fotos são de patrimônios de Cachoeiras de Macacu, muitas enviadas pela comunidade. Ao terminar, descubra onde fica cada lugar.</small></p>
    <button type="button" class="btn" id="c-ok">Bora montar!</button>`);
  o.querySelector("#c-ok").onclick = fechar;
}

/* ---------- menu ---------- */
function mostrar(t) { $("menu").hidden = t !== "menu"; $("jogo").hidden = t !== "jogo"; document.body.classList.toggle("em-jogo", t === "jogo"); }
async function menu() {
  clearInterval(tique); mostrar("menu"); lerConta();
  $("b-nivel").textContent = "nível " + SV.nivel;
  $("b-dia-st").textContent = SV.dia && SV.dia.dia === hojeSP() ? "feito · " + fmt(SV.dia.tempo) : "foto do dia";
  $("b-som").classList.toggle("mudo", !!SV.mudo);
  await prontos;
  $("b-album-n").textContent = `${Object.keys(SV.album).length}/${new Set(D.fotos.map(f => f.lugar)).size}`;
  $("rodape-menu").innerHTML = `Tirou foto de um patrimônio? <a href="../patrimonios/" target="_blank" rel="noopener">Envie a sua</a> e ela vira uma fase nova.`;
  // peça grande (começa com a Pedra do Colégio) e peças pequenas: as fotos vão passando, as mais recentes primeiro
  const vitrine = [...D.fotos].sort((x, y) => (y.t || 0) - (x.t || 0)).slice(0, 10);
  const pecas = [...document.querySelectorAll(".peca-foto, .peca-mini")].map(m => ({ fs: [...m.querySelectorAll(".f")], vez: 0 }));
  const ordem = [1, 0, 2];   // pequena, grande, pequena
  let i = 0;
  const troca = async () => {
    if ($("menu").hidden || !vitrine.length) return;
    const m = pecas[ordem[i % ordem.length]];
    try { const im = await imagem(vitrine[i % vitrine.length]); const de = m.fs[m.vez % 2], para = m.fs[(m.vez + 1) % 2]; para.style.backgroundImage = `url("${im.src}")`; para.style.opacity = 1; de.style.opacity = 0; m.vez++; } catch {}
    i++;
  };
  clearInterval(menu.t); troca(); menu.t = setInterval(troca, 2200);
}
$("b-jogar").onclick = () => novaPartida("fase");
$("b-dia").onclick = () => novaPartida("dia");
$("b-rank").onclick = () => ranking("geral");
$("b-album").onclick = album;
$("b-como").onclick = comoJogar;
$("b-voltar").onclick = () => { fechar(); menu(); };
$("b-som").onclick = () => { SV.mudo = !SV.mudo; guardar(); $("b-som").classList.toggle("mudo", SV.mudo); };
menu();
// junta o "desafio do dia" dos dois aparelhos: o mesmo dia fica com o resultado feito (e o menor tempo); dias diferentes, o mais novo
const juntaDia = (a, b) => { if (!a) return b || null; if (!b) return a; if (a.dia !== b.dia) return a.dia > b.dia ? a : b; if (!!a.feito !== !!b.feito && ("feito" in a || "feito" in b)) return a.feito ? a : b; return (+a.tempo || 1e9) <= (+b.tempo || 1e9) ? a : b; };
import("../../assets/js/progresso.js?v=1").then(({ ligar, junta }) => { PROG = ligar({ jogo: "olhares",
  ler: () => { const { nome, turma, mudo, ...r } = SV; return r; },
  juntar: (a, b) => { const [n, o] = junta.recente(a, b), r = { ...o, ...n };
    r.nivel = junta.max(a.nivel, b.nivel); r.pontos = junta.max(a.pontos, b.pontos); r.concluidas = junta.max(a.concluidas, b.concluidas); r.visto = junta.ou(a.visto, b.visto);
    r.album = {}; for (const k of new Set([...Object.keys(a.album || {}), ...Object.keys(b.album || {})])) r.album[k] = junta.uniao((a.album || {})[k], (b.album || {})[k]);
    r.dia = juntaDia(a.dia, b.dia); r._t = junta.max(a._t, b._t); return r; },
  aplicar: e => { SV = { ...SV, ...e }; try { localStorage.setItem(SAVE, JSON.stringify(SV)); } catch {} if ((!J || J.fim) && !$("menu").hidden) menu(); } }); }).catch(() => {});
// teste automático (?teste): centro do lugar certo de uma peça
if (new URLSearchParams(location.search).has("teste")) window.__alvo = k => { const p = J.pecas[k], r = $("mesa").getBoundingClientRect(); return [r.left + alvoX(p) + p.tam / 2, r.top + alvoY(p) + p.tam / 2]; };
