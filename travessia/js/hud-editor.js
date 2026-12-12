// ===== Arrumar a tela do jogo (mini mapa, placar, botões...) dentro da prévia =====
// Usado pelos editores da Expedição e da Travessia. Trabalha dentro do iframe da prévia (mesmo site):
// cada elemento ganha uma caixa que se arrasta (posição) e um canto que se puxa (tamanho).
// Elementos de HTML guardam { h, x, v, y, s, w, oc } por aparelho (celular / pc), aplicados por EDICAO.aplicarHud.
// Elementos desenhados no canvas (Travessia) guardam { x, y, s, oc } em unidades do canvas.

export function criarCamada(iframe, op) {
  // op: { itens: [{ id, nome, canvas?: { ret(win) -> {x,y,w,h} em unidades do canvas, tamCanvas: [W,H], seletor } }],
  //       hudPerfil() -> objeto do aparelho (id -> cfg), hudTodo() -> { celular, pc }, canvasHud() -> (id -> cfg), padraoCanvas (id -> cfg), aoMudar(id, fim), aoSelecionar(id) }
  const win = iframe.contentWindow, doc = iframe.contentDocument, H = () => op.hudPerfil(), CH = () => op.canvasHud();
  let sel = null, raf = 0, vivo = true;
  const camada = doc.createElement("div");
  camada.id = "hud-camada";
  camada.style.cssText = "position:fixed;inset:0;z-index:2147483000;pointer-events:none;font:700 11px Montserrat,system-ui,sans-serif";
  doc.body.appendChild(camada);
  const caixas = new Map();
  for (const it of op.itens) {
    const c = doc.createElement("div");
    c.style.cssText = "position:fixed;pointer-events:auto;cursor:move;border:2px dashed rgba(224,120,47,.9);background:rgba(224,120,47,.08);box-sizing:border-box;touch-action:none";
    c.innerHTML = `<span style="position:absolute;left:-2px;top:-17px;background:#e0782f;color:#fff;padding:1px 5px;white-space:nowrap;border-radius:3px 3px 0 0">${it.nome}</span><i style="position:absolute;right:-7px;bottom:-7px;width:12px;height:12px;background:#fff;border:2px solid #e0782f;cursor:nwse-resize"></i>`;
    camada.appendChild(c); caixas.set(it.id, c);
    c.addEventListener("pointerdown", e => comecar(e, it, e.target.tagName === "I"));
  }
  doc.addEventListener("pointerdown", e => { if (!e.target.closest || !e.target.closest("#hud-camada")) selecionar(null); }, true);

  const elDe = it => it.canvas ? null : doc.getElementById(it.id);
  function retTela(it) {
    if (it.canvas) {
      const cv = doc.querySelector(it.canvas.seletor), r = cv.getBoundingClientRect(), [CW, CH] = it.canvas.tamCanvas, k = r.width / CW;
      const q = it.canvas.ret(win, cfgCanvas(it.id)); return { left: r.left + q.x * k, top: r.top + q.y * k, width: q.w * k, height: q.h * k, k, cv: r };
    }
    const el = elDe(it); if (!el) return null;
    const r = el.getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height };
  }
  const cfgCanvas = id => ({ ...(op.padraoCanvas[id] || {}), ...(CH()[id] || {}) });
  const oculto = it => it.canvas ? !!cfgCanvas(it.id).oc : !!(H()[it.id] && H()[it.id].oc);
  const visivelNoJogo = it => { if (it.canvas) return true; const el = elDe(it); if (!el) return false; const cs = win.getComputedStyle(el); return cs.display !== "none" && cs.visibility !== "hidden"; };

  function desenhar() {
    if (!vivo) return;
    const rets = new Map();
    for (const it of op.itens) {
      const c = caixas.get(it.id), r = retTela(it), oc = oculto(it);
      if (!r || (!oc && (!visivelNoJogo(it) || r.width < 2))) { c.style.display = "none"; continue; }
      c.style.display = "block";
      const rr = oc ? (it.ultimo || r) : r; if (!oc) it.ultimo = r;
      c.style.left = rr.left + "px"; c.style.top = rr.top + "px"; c.style.width = Math.max(14, rr.width) + "px"; c.style.height = Math.max(14, rr.height) + "px";
      c.style.opacity = oc ? ".35" : "1"; c.style.zIndex = String(Math.max(1, Math.round(4e6 / Math.max(1, rr.width * rr.height))));   // caixas menores ficam por cima
      if (!oc) rets.set(it.id, rr);
    }
    // elementos que se sobrepõem ficam vermelhos
    const sob = sobreposicoes(rets), ruins = new Set(sob.flat());
    for (const it of op.itens) {
      const c = caixas.get(it.id), s = it.id === sel, r = ruins.has(it.id);
      c.style.borderStyle = s ? "solid" : "dashed"; c.style.borderColor = r ? "#e53935" : s ? "#e0782f" : "rgba(224,120,47,.85)";
      c.style.background = r ? "rgba(229,57,53,.14)" : s ? "rgba(224,120,47,.16)" : "rgba(224,120,47,.06)";
      c.firstChild.style.background = r ? "#e53935" : "#e0782f";
    }
    camada.dataset.sob = JSON.stringify(sob);
    raf = win.requestAnimationFrame(desenhar);
  }
  function sobreposicoes(rets) {
    const ids = [...rets.keys()], out = [];
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
      const a = rets.get(ids[i]), b = rets.get(ids[j]), m = 2;
      if (a.left + m < b.left + b.width && b.left + m < a.left + a.width && a.top + m < b.top + b.height && b.top + m < a.top + a.height) out.push([ids[i], ids[j]]);
    }
    return out;
  }

  // posição/tamanho de um elemento HTML a partir do retângulo que se vê na tela
  function cfgDeRet(r, s, oc) {
    const W = win.innerWidth, AH = win.innerHeight, cx = r.left + r.width / 2;
    const h = cx < W * 0.38 ? "l" : cx > W * 0.62 ? "r" : "c", v = r.top + r.height / 2 < AH / 2 ? "t" : "b";
    const x = h === "l" ? r.left : h === "r" ? W - (r.left + r.width) : cx - W / 2, y = v === "t" ? r.top : AH - (r.top + r.height);
    const c = { h, x: +(x / W * 100).toFixed(2), v, y: +(y / AH * 100).toFixed(2), s: +s.toFixed(3), w: Math.round(r.width / s) };
    if (oc) c.oc = true; return c;
  }
  const aplicar = () => win.EDICAO && win.EDICAO.aplicarHud(op.hudTodo(), doc);

  function comecar(e, it, redim) {
    e.preventDefault(); e.stopPropagation(); selecionar(it.id);
    const r0 = retTela(it); if (!r0) return;
    const x0 = e.clientX, y0 = e.clientY, c0 = it.canvas ? cfgCanvas(it.id) : { ...(H()[it.id] || {}) }, s0 = it.canvas ? (c0.s || 1) : (c0.s || 1);
    const alvo = e.currentTarget; try { alvo.setPointerCapture(e.pointerId); } catch {}
    const W = win.innerWidth, AH = win.innerHeight;
    const mover = ev => {
      const dx = ev.clientX - x0, dy = ev.clientY - y0;
      if (it.canvas) {
        const k = r0.k, n = { ...c0 };
        if (redim) n.s = +Math.max(0.4, Math.min(3, s0 * (r0.width + dx) / r0.width)).toFixed(3);
        else { const [ax, ay] = it.canvas.ancora ? it.canvas.ancora(win, c0) : [c0.x ?? 0, c0.y ?? 0]; n.x = Math.round(ax + dx / k); n.y = Math.round(ay + dy / k); }
        CH()[it.id] = n;
      } else {
        let r;
        if (redim) { const s = Math.max(0.3, Math.min(3, s0 * (r0.width + dx) / r0.width)); r = { left: r0.left, top: r0.top, width: r0.width * s / s0, height: r0.height * s / s0 }; H()[it.id] = cfgDeRet(r, s, false); }
        else {
          r = { left: Math.max(0, Math.min(W - r0.width, r0.left + dx)), top: Math.max(0, Math.min(AH - r0.height, r0.top + dy)), width: r0.width, height: r0.height };
          H()[it.id] = cfgDeRet(r, s0, false);
        }
        aplicar();
      }
      op.aoMudar(it.id, false);
    };
    const soltar = () => { alvo.removeEventListener("pointermove", mover); alvo.removeEventListener("pointerup", soltar); alvo.removeEventListener("pointercancel", soltar); op.aoMudar(it.id, true); };
    alvo.addEventListener("pointermove", mover); alvo.addEventListener("pointerup", soltar); alvo.addEventListener("pointercancel", soltar);
  }
  function selecionar(id) { sel = id; op.aoSelecionar && op.aoSelecionar(id); }

  // mudanças vindas do painel
  function definirEscala(id, s) {
    const it = op.itens.find(i => i.id === id); if (!it) return;
    if (it.canvas) { CH()[id] = { ...cfgCanvas(id), s }; }
    else { const r = retTela(it), c = H()[id] || cfgDeRet(r, 1, false), s0 = c.s || 1; const nr = { left: r.left, top: r.top, width: r.width * s / s0, height: r.height * s / s0 }; H()[id] = cfgDeRet(nr, s, !!c.oc); aplicar(); }
  }
  function ocultar(id, oc) {
    const it = op.itens.find(i => i.id === id); if (!it) return;
    if (it.canvas) { CH()[id] = { ...cfgCanvas(id), oc: !!oc }; return; }
    if (oc) { const r = retTela(it); const c = H()[id] || cfgDeRet(r, 1, false); H()[id] = { ...c, oc: true }; }
    else if (H()[id]) { delete H()[id].oc; if (!H()[id].h) delete H()[id]; }
    aplicar();
  }
  function resetar(id) { const it = op.itens.find(i => i.id === id); if (!it) return; if (it.canvas) delete CH()[id]; else { delete H()[id]; aplicar(); } }
  function escala(id) { const it = op.itens.find(i => i.id === id); if (!it) return 1; return it.canvas ? (cfgCanvas(id).s || 1) : ((H()[id] || {}).s || 1); }

  desenhar();
  return {
    selecionar, definirEscala, ocultar, resetar, escala, oculto: id => { const it = op.itens.find(i => i.id === id); return it ? oculto(it) : false; },
    sobrepostos: () => JSON.parse(camada.dataset.sob || "[]"), aplicar,
    destruir() { vivo = false; win.cancelAnimationFrame(raf); camada.remove(); }
  };
}
