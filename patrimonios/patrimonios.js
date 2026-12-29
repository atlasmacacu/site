/* Atlas Macacu — Patrimônios no mapa
 *
 * Dados: dados/patrimonios.json (padrão) + aba "patrimonios" da planilha do site (se existir).
 * A planilha manda: cada linha com o mesmo "id" substitui os campos preenchidos; um "id" novo vira um ponto novo.
 * Para tirar um ponto do mapa, escreva "nao" na coluna "mostrar".
 */
(() => {
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

const SVG = {
  historico: '<path d="M4 21h16M6 21V10l6-5 6 5v11M10 21v-5h4v5M12 2v3"/>',
  lazer: '<path d="M12 3v3M5 21l2-9h10l2 9M4 12h16M9 12V8h6v4"/>',
  aventura: '<path d="M3 11c4-6 14-6 18 0M3 11l9 9 9-9M12 20V11"/>',
  engenho: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 4v6M12 14v6M4 12h6M14 12h6"/>',
  aguas: '<path d="M8 3v8c0 2 1 3 2 4M14 3v6M3 17c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M3 21c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>',
  cenica: '<path d="M2 20l7-12 4 6 3-4 6 10z"/><path d="M7.5 10.5l1.5 1.5 1.5-1.5"/>',
  ambiental: '<path d="M12 22v-6M12 2l-6 9h3l-4 6h14l-4-6h3z"/>',
  rota: '<path d="M3 11l18-8-8 18-2-8z"/>',
  mapa: '<path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  trilha: '<path d="M13 4a2 2 0 100-.01M9 21l2-6 3 3v3M7 12l3-4 4 2 3 3M10 8l1 5"/>',
  livro: '<path d="M4 4h6a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-6a2 2 0 00-2 2v14a2 2 0 012-2h6z"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  compartilhar: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
};
const TIPOS = {
  historico: {nome: 'Histórico e religioso', cor: 'var(--t-historico)'},
  lazer: {nome: 'Praças e lazer', cor: 'var(--t-lazer)'},
  engenho: {nome: 'Engenhos de farinha', cor: 'var(--t-engenho)'},
  aventura: {nome: 'Esporte e aventura', cor: 'var(--t-aventura)'},
  aguas: {nome: 'Cachoeiras, poços e balneários', cor: 'var(--t-aguas)'},
  cenica: {nome: 'Picos e mirantes', cor: 'var(--t-cenica)'},
  ambiental: {nome: 'Parques e natureza', cor: 'var(--t-ambiental)'},
};
const ic = t => `<span class="ic" style="--c:${(TIPOS[t] || TIPOS.historico).cor}" aria-hidden="true"><svg viewBox="0 0 24 24">${SVG[t] || SVG.historico}</svg></span>`;
const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${SVG[k]}</svg>`;

const S = {itens: [], imat: [], ativos: new Set(Object.keys(TIPOS)), q: '', eu: null, sel: null, marcas: {}, cfg: {}, fb: {}};
const SITE = /atlasmacacu\.(com\.br|github\.io)$/.test(location.hostname) || location.hostname === 'localhost' ? '../' : 'https://atlasmacacu.com.br/';
const pegaCfg = fetch('../data/config.json').then(r => r.json()).catch(() => ({}));

/* ---------- envio de fotos ----------
 * config.json: "form_fotos" = link "pré-preenchido" do Google Forms, com a palavra LUGAR no campo do nome do lugar.
 * Sem formulário, o botão abre um e-mail. */
function linkFoto(nome) {
  const f = S.cfg.form_fotos;
  if (f) return f.includes('LUGAR') ? f.replace('LUGAR', encodeURIComponent(nome)) : f;
  return `mailto:atlasmacacu@gmail.com?subject=${encodeURIComponent('Foto para o mapa: ' + nome)}&body=${encodeURIComponent('Lugar: ' + nome + '\nNome para o crédito: \nInstagram (opcional): \nData da foto: \n\nAo enviar, autorizo o Atlas Macacu a publicar a foto no site e em seus materiais educativos, sempre com o meu nome nos créditos.')}`;
}

/* ---------- planilha (Google) ---------- */
function csv(txt) {
  const linhas = []; let lin = [], campo = '', aspas = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (aspas) { if (c === '"' && txt[i + 1] === '"') { campo += '"'; i++; } else if (c === '"') aspas = false; else campo += c; }
    else if (c === '"') aspas = true;
    else if (c === ',') { lin.push(campo); campo = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && txt[i + 1] === '\n') i++; lin.push(campo); linhas.push(lin); lin = []; campo = ''; }
    else campo += c;
  }
  if (campo || lin.length) { lin.push(campo); linhas.push(lin); }
  const cab = (linhas.shift() || []).map(h => h.trim().toLowerCase());
  return {cab, linhas: linhas.filter(l => l.some(v => v.trim())).map(l => Object.fromEntries(cab.map((h, i) => [h, (l[i] || '').trim()])))};
}
// script da planilha (Apps Script): mostra a edição em segundos; sem ele, usa o endereço público do Google
const paraCsv = linhas => linhas.map(l => l.map(c => '"' + String(c ?? '').replace(/"/g, '""') + '"').join(',')).join('\n');
let pedidoScript = null;
function lerScript(cfg) {
  const u = cfg && cfg.planilha_script; if (!u) return Promise.resolve(null);
  if (!pedidoScript) { const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 8000);
    pedidoScript = fetch(u + (u.includes('?') ? '&' : '?') + 't=' + Date.now(), {signal: ctrl.signal}).then(r => r.ok ? r.json() : null).then(d => (d && d.abas) || null).catch(() => null); }
  return pedidoScript;
}
async function planilha(nome = 'patrimonios', colunas = ['id', 'nome', 'lat', 'lon']) {
  try {
    const cfg = await pegaCfg;
    const sc = await lerScript(cfg);
    if (sc && Array.isArray(sc[nome])) { const {cab, linhas} = csv(paraCsv(sc[nome])); return colunas.every(c => cab.includes(c)) ? linhas : null; }
    const url = (cfg.planilha && cfg.planilha[nome]) ||
      (cfg.planilha_id ? `https://docs.google.com/spreadsheets/d/${cfg.planilha_id}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(nome)}` : '');
    if (!url) return null;
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 6000);
    const r = await fetch(url, {signal: ctrl.signal}); if (!r.ok) return null;
    const {cab, linhas} = csv(await r.text());
    // o Google devolve a 1ª aba quando "patrimonios" não existe: só aceita se tiver as colunas certas
    if (!colunas.every(c => cab.includes(c))) return null;
    return linhas;
  } catch (e) { return null; }
}
const num = v => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : null; };
function mescla(base, linhas) {
  if (!linhas) return base;
  const porId = Object.fromEntries(base.map(it => [it.id, it]));
  for (const l of linhas) {
    if (!l.id) continue;
    const it = porId[l.id] || (porId[l.id] = {id: l.id, categoria: 'historico'});
    for (const [k, v] of Object.entries(l)) if (v !== '') it[k] = v;
    for (const k of ['lat', 'lon']) if (l[k] !== '' && num(l[k]) !== null) it[k] = num(l[k]);
    // coordenada colada do Google Maps numa coluna só: "-22.46, -42.65"
    if (l.coordenadas) { const m = l.coordenadas.match(/(-?\d+[.,]\d+)\s*[,;]\s*(-?\d+[.,]\d+)/); if (m) { it.lat = num(m[1]); it.lon = num(m[2]); it.coordenada = 'conferida'; } }
  }
  return Object.values(porId).filter(it => !/^n(ã|a)o$/i.test(it.mostrar || '') && isFinite(it.lat) && isFinite(it.lon));
}
// link do Drive vira imagem direta
function foto(u) {
  if (!u) return '';
  const m = String(u).match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=)([\w-]{20,})/);
  return m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1200` : u;
}

/* ---------- mapa ---------- */
const mapa = L.map('mapa', {zoomControl: true, attributionControl: true, minZoom: 9, maxZoom: 20, zoomSnap: .25, zoomDelta: .5});
mapa.attributionControl.setPrefix(false);
const fundos = {
  'Satélite': L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {maxZoom: 20, maxNativeZoom: 18, attribution: 'Imagem: Esri, Maxar, Earthstar Geographics'}),
  'Ruas': L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 20, maxNativeZoom: 19, attribution: '© colaboradores do OpenStreetMap'}),
  'Relevo': L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {maxZoom: 20, maxNativeZoom: 17, attribution: '© OpenStreetMap, SRTM · OpenTopoMap (CC-BY-SA)'}),
};
fundos['Satélite'].addTo(mapa);
// sem internet para o fundo (app offline, rede lenta): pinta o município como nos mapas do Atlas
let falhas = 0, limiteCamada = null;
Object.values(fundos).forEach(f => f.on('tileerror', () => { if (++falhas === 4) { mapa.getContainer().classList.add('sem-fundo'); limiteCamada && limiteCamada.setStyle({fill: true, fillColor: '#2f4a36', fillOpacity: .95}); } }));
const camadas = {};
const grupoPontos = L.layerGroup().addTo(mapa);

function desenhaBase(b) {
  const lim = b.limite.geometry.coordinates;
  // máscara clara fora do município, como nos mapas do Atlas
  const mundo = [[-90, -180], [-90, 180], [90, 180], [90, -180]];
  const buracos = lim.map(p => p[0].map(([x, y]) => [y, x]));
  L.polygon([mundo, ...buracos], {stroke: false, fillColor: '#f4f6f4', fillOpacity: .55, interactive: false}).addTo(mapa);
  const limite = limiteCamada = L.geoJSON(b.limite, {style: {color: '#14231b', weight: 3.5, fill: falhas >= 4, fillColor: '#2f4a36', fillOpacity: .95, opacity: .95}, interactive: false}).addTo(mapa);
  L.geoJSON(b.limite, {style: {color: '#fff', weight: 1.2, fill: false, dashArray: '6 5'}, interactive: false}).addTo(mapa);
  camadas['Localidades'] = L.geoJSON(b.localidades, {
    style: {color: '#ffffff', weight: .8, opacity: .55, fill: true, fillOpacity: 0},
    onEachFeature: (f, l) => l.bindTooltip(f.properties.nome, {sticky: true, direction: 'top', className: 'pat-rotulo-loc'}),
  });
  camadas['Rios principais'] = L.geoJSON(b.rios, {style: {color: '#4aa3e0', weight: 2.5, opacity: .9}, interactive: false}).addTo(mapa);
  camadas['Rodovias'] = L.geoJSON(b.rodovias, {style: {color: '#f39a35', weight: 2.5, opacity: .9}, interactive: false}).addTo(mapa);
  L.control.layers(fundos, camadas, {collapsed: true, position: 'topleft'}).addTo(mapa);
  const tam = () => mapa.getContainer().classList.toggle('longe', mapa.getZoom() < 11.5);
  mapa.on('zoomend', tam); tam();
  mapa.fitBounds(limite.getBounds(), {padding: innerWidth < 860 ? [4, 4] : [16, 16]});
  mapa.setMaxBounds(limite.getBounds().pad(.6));
  // nomes das localidades nos zooms próximos
  const nomes = L.layerGroup();
  b.localidades.features.forEach(f => {
    const c = L.geoJSON(f).getBounds().getCenter();
    nomes.addLayer(L.tooltip({permanent: true, direction: 'center', className: 'pat-rotulo', interactive: false}).setLatLng(c).setContent(esc(f.properties.nome)));
  });
  const ver = () => mapa.getZoom() >= 12.5 && camadas['Localidades'] && mapa.hasLayer(camadas['Localidades']) ? nomes.addTo(mapa) : nomes.remove();
  mapa.on('zoomend overlayadd overlayremove', ver);
  // legenda curta
  const leg = L.control({position: 'bottomright'});
  leg.onAdd = () => { const d = L.DomUtil.create('div', 'pat-legenda'); d.textContent = 'Posições aproximadas · mapas do Atlas, p. 47 e 49'; return d; };
  leg.addTo(mapa);
}

function pino(it) {
  const t = TIPOS[it.categoria] ? it.categoria : 'historico';
  return L.divIcon({className: 'pat-pino', html: ic(t), iconSize: [28, 28], iconAnchor: [14, 14]});
}
function desenhaPontos() {
  grupoPontos.clearLayers(); S.marcas = {};
  for (const it of visiveis()) {
    const m = L.marker([it.lat, it.lon], {icon: pino(it), title: it.nome, alt: it.nome, keyboard: true, riseOnHover: true, draggable: AJUSTE});
    m.on('click', () => AJUSTE ? ajusteMostra(it, m) : abre(it.id));
    if (AJUSTE) m.on('dragend', () => ajusteMove(it, m));
    m.bindTooltip(esc(it.nome), {direction: 'top', offset: [0, -14]});
    grupoPontos.addLayer(m); S.marcas[it.id] = m;
  }
  marcaAtivo();
}
function marcaAtivo() {
  for (const [id, m] of Object.entries(S.marcas)) {
    const el = m.getElement(); if (el) el.classList.toggle('ativo', id === S.sel);
    if (id === S.sel) m.setZIndexOffset(1000); else m.setZIndexOffset(0);
  }
}

/* ---------- modo de ajuste das posições (equipe): patrimonios/?ajustar ---------- */
const AJUSTE = new URLSearchParams(location.search).has('ajustar');
const ajustes = {};
const fmtC = ll => `${ll.lat.toFixed(6)}, ${ll.lng.toFixed(6)}`;
function ajustePainel() {
  let p = document.getElementById('ajPainel');
  if (!p) {
    p = document.createElement('div'); p.id = 'ajPainel';
    p.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2000;max-width:560px;margin:auto;background:#fff;border:3px solid #1d1d1b;padding:14px 16px;font:15px/1.4 Montserrat,sans-serif;box-shadow:0 6px 24px #0004;max-height:45vh;overflow:auto';
    document.body.appendChild(p);
  }
  const lista = Object.values(ajustes);
  p.innerHTML = `<b>Modo de ajuste das posições</b><p style="margin:6px 0 10px">Aproxime bem o mapa de satélite, arraste o marcador até o lugar certo e copie a coordenada para a coluna <b>coordenadas</b> da aba <b>patrimonios</b> da planilha, na linha do mesmo id. Nada muda no site até a planilha ser atualizada.</p>
    ${lista.length ? `<table style="width:100%;border-collapse:collapse;font-size:14px">${lista.map(a => `<tr><td style="padding:4px 6px 4px 0"><b>${esc(a.id)}</b> ${esc(a.nome)}<br><code>${a.c}</code>${a.d != null ? ` <span style="color:#666">(movido ${a.d} m)</span>` : ''}</td><td style="text-align:right"><button type="button" class="bt-sec" data-cp="${esc(a.c)}">Copiar</button></td></tr>`).join('')}</table>
      <p style="margin:10px 0 0"><button type="button" class="bt-sec" id="ajTudo">Copiar todas (id; coordenadas)</button></p>` : '<p style="margin:0;color:#555">Toque num marcador para ver a coordenada dele, ou arraste-o.</p>'}`;
  p.querySelectorAll('[data-cp]').forEach(b => b.onclick = () => copia(b.dataset.cp, b));
  const t = p.querySelector('#ajTudo'); if (t) t.onclick = () => copia(lista.map(a => `${a.id}; ${a.c}`).join('\n'), t);
}
function copia(txt, b) { navigator.clipboard?.writeText(txt).then(() => { const o = b.textContent; b.textContent = 'Copiado'; setTimeout(() => b.textContent = o, 1500); }); }
function ajusteMostra(it, m) { if (!ajustes[it.id]) ajustes[it.id] = {id: it.id, nome: it.nome, c: fmtC(m.getLatLng()), d: null}; ajustePainel(); }
function ajusteMove(it, m) {
  const ll = m.getLatLng(), d = Math.round(mapa.distance(ll, [it.lat, it.lon]));
  ajustes[it.id] = {id: it.id, nome: it.nome, c: fmtC(ll), d}; ajustePainel();
}
if (AJUSTE) setTimeout(ajustePainel, 0);

/* ---------- lista e filtros ---------- */
const sem = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function km(a, b) {
  const R = 6371, r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lon - a.lon) * r;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function visiveis() {
  const q = sem(S.q);
  let l = S.itens.filter(it => S.ativos.has(TIPOS[it.categoria] ? it.categoria : 'historico') &&
    (!q || sem(`${it.nome} ${it.localidade} ${TIPOS[it.categoria]?.nome}`).includes(q)));
  if (S.eu) l = l.map(it => ({...it, _d: km(S.eu, it)})).sort((a, b) => a._d - b._d);
  else l.sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
  return l;
}
function filtros() {
  const conta = {}; S.itens.forEach(it => conta[it.categoria] = (conta[it.categoria] || 0) + 1);
  $('#filtros').innerHTML = Object.entries(TIPOS).filter(([k]) => conta[k]).map(([k, t]) =>
    `<button class="chip" type="button" data-t="${k}" aria-pressed="${S.ativos.has(k)}" style="--c:${t.cor}"><i></i>${esc(t.nome)} <span aria-hidden="true">${conta[k]}</span></button>`).join('');
  $('#filtros').onclick = e => {
    const b = e.target.closest('[data-t]'); if (!b) return;
    const k = b.dataset.t;
    // 1º toque: mostra só esse tipo; depois, liga e desliga
    if (S.ativos.size === Object.keys(TIPOS).length) S.ativos = new Set([k]);
    else if (S.ativos.has(k)) { S.ativos.delete(k); if (!S.ativos.size) S.ativos = new Set(Object.keys(TIPOS)); }
    else S.ativos.add(k);
    filtros(); atualiza();
  };
}
const nFb = id => Object.keys(S.fb[id] || {}).length;
function lista() {
  const l = visiveis();
  $('#conta').textContent = `${l.length} ${l.length === 1 ? 'lugar' : 'lugares'}${S.eu ? ', do mais perto ao mais longe' : ''}`;
  $('#lista').innerHTML = l.map(it => `<li><button type="button" data-id="${esc(it.id)}" aria-current="${it.id === S.sel}">
    ${ic(it.categoria)}<b>${esc(it.nome)}</b><small>${esc(it.localidade || '')}${nFb(it.id) ? ` · ${nFb(it.id)} foto${nFb(it.id) > 1 ? 's' : ''} da comunidade` : ''}</small>${it._d != null ? `<span class="dist">${it._d < 10 ? it._d.toFixed(1).replace('.', ',') : Math.round(it._d)} km</span>` : ''}</button></li>`).join('')
    || '<li class="pat-vazio" style="padding:14px">Nenhum lugar encontrado. Tente outra palavra ou ligue outros tipos.</li>';
}
$('#lista').onclick = e => { const b = e.target.closest('[data-id]'); if (b) abre(b.dataset.id, true); };
function atualiza() { desenhaPontos(); lista(); }

/* ---------- card ---------- */
function abre(id, voa) {
  const it = S.itens.find(x => x.id === id); if (!it) return;
  S.sel = id; marcaAtivo(); lista();
  const t = TIPOS[it.categoria] ? it.categoria : 'historico', T = TIPOS[t];
  const dest = `${it.lat},${it.lon}`;
  const rota = `https://www.google.com/maps/dir/?api=1&destination=${dest}`;
  const ver = `https://www.google.com/maps/search/?api=1&query=${dest}`;
  // galeria: foto do Atlas primeiro, depois as da comunidade (mais novas primeiro)
  const fotos = [];
  const fOf = foto(it.foto);
  if (fOf) fotos.push({src: fOf, cred: it.credito_foto ? (/^(foto|imagem)/i.test(it.credito_foto) ? '' : 'Foto: ') + it.credito_foto : ''});
  Object.entries(S.fb[it.id] || {}).sort((a, b) => (b[1].t || 0) - (a[1].t || 0)).forEach(([fid, d]) =>
    fotos.push({fb: fid, cred: `Foto: ${d.credito}${d.instagram ? ` (@${d.instagram})` : ''} · enviada ao Atlas`}));
  const nCom = fotos.filter(x => x.fb).length;
  const f = fotos.length;
  const info = [['Acesso', it.acesso], ['Dificuldade', it.dificuldade], ['Entrada', it.entrada], ['Horário', it.horario],
    ['Acessibilidade', it.acessibilidade], ['Contato', it.contato]].filter(([, v]) => v);
  const agua = t === 'aguas';
  const pag = parseInt(it.pagina_atlas) || (t === 'historico' || t === 'lazer' || t === 'engenho' || t === 'aventura' ? 47 : 49);
  $('#card').style.setProperty('--c', T.cor);
  $('#card').innerHTML = `
    <button class="pat-fechar" type="button" aria-label="Fechar">×</button>
    ${f ? `<div class="pat-gal" aria-roledescription="galeria" aria-label="Fotos de ${esc(it.nome)}">
        <div class="pat-gal-trilho" tabindex="0">${fotos.map((x, i) => `<figure class="pat-slide">
          <img ${x.fb ? `data-fb="${esc(x.fb)}" src="${VAZIO}"` : `src="${esc(x.src)}" onerror="this.closest('figure').remove()"`} alt="${esc(it.nome)}, foto ${i + 1} de ${f}" loading="lazy"/>
          ${x.cred ? `<figcaption>${esc(x.cred)}</figcaption>` : ''}</figure>`).join('')}</div>
        ${f > 1 ? `<button class="pat-gal-bt ant" type="button" aria-label="Foto anterior">‹</button><button class="pat-gal-bt prox" type="button" aria-label="Próxima foto">›</button><span class="pat-gal-n">1 / ${f}</span>` : ''}
      </div>`
        : `<div class="pat-sem-foto">${ic(t)}<p>Ainda não temos foto deste lugar.<br/><button class="pat-link" type="button" data-enviar="${esc(it.id)}">Seja a primeira pessoa a enviar</button> e apareça nos créditos</p></div>`}
    <div class="pat-corpo">
      <span class="pat-tipo"><i></i>${esc(T.nome)}</span>
      <h2 id="cardNome">${esc(it.nome)}</h2>
      <p class="pat-onde">${esc(it.localidade || 'Cachoeiras de Macacu')}${S.eu ? ` · ${km(S.eu, it).toFixed(1).replace('.', ',')} km de você` : ''}</p>
      ${it.descricao ? `<p class="pat-desc">${esc(it.descricao)}</p>` : ''}
      <div class="pat-acoes">
        <a class="bt" href="${rota}" target="_blank" rel="noopener">${svg('rota')}Como chegar</a>
        <a class="bt-sec" href="${ver}" target="_blank" rel="noopener">${svg('mapa')}Google Maps</a>
        ${it.wikiloc ? `<a class="bt-sec pat-wikiloc" href="${esc(it.wikiloc)}" target="_blank" rel="noopener">${svg('trilha')}Trilha no Wikiloc</a>` : ''}
        ${it.link_extra ? `<a class="bt-sec" href="${esc(it.link_extra)}" target="_blank" rel="noopener">Saiba mais</a>` : ''}
        <a class="bt-sec" href="${SITE}#pagina-${pag}"${SITE === "../" ? "" : " target=\"_blank\" rel=\"noopener\""}>${svg('livro')}Ler no Atlas, p. ${pag}</a>
        <button class="bt-sec" type="button" data-share>${svg('compartilhar')}Compartilhar</button>
      </div>
      ${info.length ? `<dl class="pat-info">${info.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}
      ${it.dicas ? `<p class="pat-alerta">${esc(it.dicas)}</p>` : agua ? `<p class="pat-alerta"><b>Cabeça d’água:</b> se chover na serra, saia do rio. A água pode subir de repente.</p>` : ''}
      <p class="pat-envio">${svg('camera')}<span>${nCom ? `${nCom} ${nCom === 1 ? 'foto enviada' : 'fotos enviadas'} pela comunidade. ` : ''}${f ? 'Já esteve aqui?' : 'Conhece este lugar?'} <button class="pat-link" type="button" data-enviar="${esc(it.id)}">Envie sua foto</button>. Depois de aprovada pela equipe, ela entra nesta galeria com o seu nome.</span></p>
      <p class="pat-rodape-card">Fonte: Atlas Macacu, mapa de ${esc(it.mapa_atlas || '')}${it.coordenada === 'conferida' ? ' · localização conferida' : ' · localização aproximada'}</p>
    </div>`;
  const card = $('#card'); card.hidden = false; card.scrollTop = 0;
  card.querySelector('.pat-fechar').onclick = fecha;
  card.querySelector('[data-share]').onclick = () => compartilha(it);
  history.replaceState(null, '', '#' + id);
  if (voa) {
    const pequeno = innerWidth < 860;
    mapa.flyTo([it.lat, it.lon], Math.max(mapa.getZoom(), 14), {duration: .6});
    if (pequeno) $('.pat-mapa-wrap').scrollIntoView({behavior: 'smooth', block: 'start'});
  } else if (innerWidth >= 860) {
    // garante que o ponto não fique escondido atrás do card
    const p = mapa.latLngToContainerPoint([it.lat, it.lon]), w = mapa.getSize().x;
    if (p.x > w - 420) mapa.panBy([p.x - (w - 420) / 2, 0]);
  }
  galeria(card, it.id);
  card.focus({preventScroll: true});
  window.gtag && gtag('event', 'patrimonio_aberto', {id: it.id, nome: it.nome});
}
const VAZIO = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
function galeria(card, id) {
  const g = card.querySelector('.pat-gal'); if (!g) return;
  const tr = g.querySelector('.pat-gal-trilho'), n = g.querySelector('.pat-gal-n');
  const carrega = im => { if (!im || !im.dataset.fb || im.dataset.ok || !window.AtlasFotos) return; im.dataset.ok = 1;
    window.AtlasFotos.foto(im.dataset.fb).then(d => { if (d && S.sel === id) im.src = d.img; }).catch(() => {}); };
  const atual = () => Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth));
  const mostra = () => { const i = atual(), sl = tr.children; if (n) n.textContent = `${i + 1} / ${sl.length}`; carrega(sl[i]?.querySelector('img')); carrega(sl[i + 1]?.querySelector('img')); };
  const vai = d => tr.scrollTo({left: (atual() + d) * tr.clientWidth, behavior: 'smooth'});
  g.querySelector('.ant')?.addEventListener('click', () => vai(-1));
  g.querySelector('.prox')?.addEventListener('click', () => vai(1));
  tr.addEventListener('keydown', e => { if (e.key === 'ArrowRight') vai(1); if (e.key === 'ArrowLeft') vai(-1); });
  tr.addEventListener('scroll', () => { clearTimeout(tr._t); tr._t = setTimeout(mostra, 80); }, {passive: true});
  mostra();
}
function fecha() { $('#card').hidden = true; S.sel = null; marcaAtivo(); lista(); history.replaceState(null, '', location.pathname + location.search); }
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#card').hidden) fecha(); });
mapa.on('click', () => { if (!$('#card').hidden) fecha(); });

async function compartilha(it) {
  const url = location.href.split('#')[0] + '#' + it.id;
  const dados = {title: it.nome + ' · Atlas Macacu', text: `${it.nome} (${it.localidade}) no mapa de patrimônios do Atlas Macacu`, url};
  try { if (navigator.share) return await navigator.share(dados); await navigator.clipboard.writeText(url); aviso('Link copiado.'); }
  catch (e) { /* cancelado */ }
}
function aviso(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), 2600); }

/* ---------- perto de mim ---------- */
let euMarca;
$('#perto').onclick = () => {
  if (S.eu) { S.eu = null; euMarca && euMarca.remove(); $('#perto').textContent = 'Perto de mim'; lista(); return; }
  if (!navigator.geolocation) return aviso('Seu aparelho não informa a localização.');
  $('#perto').textContent = 'Localizando…';
  navigator.geolocation.getCurrentPosition(p => {
    S.eu = {lat: p.coords.latitude, lon: p.coords.longitude};
    euMarca = L.circleMarker([S.eu.lat, S.eu.lon], {radius: 8, color: '#fff', weight: 3, fillColor: '#2a7de1', fillOpacity: 1}).bindTooltip('Você está aqui').addTo(mapa);
    $('#perto').textContent = 'Ordem A–Z'; lista();
    if (mapa.getBounds().pad(.5).contains([S.eu.lat, S.eu.lon])) mapa.flyTo([S.eu.lat, S.eu.lon], 13, {duration: .6});
  }, () => { $('#perto').textContent = 'Perto de mim'; aviso('Não foi possível pegar sua localização. Verifique a permissão do navegador.'); },
  {enableHighAccuracy: true, timeout: 12000});
};
$('#q').oninput = e => { S.q = e.target.value; atualiza(); };
$('#verLista').onclick = () => $('#lado').scrollIntoView({behavior: 'smooth'});
$('#menuBt').onclick = () => { const m = $('#menu'); m.classList.toggle('aberto'); $('#menuBt').setAttribute('aria-expanded', m.classList.contains('aberto')); };

/* ---------- menu do site (mesma aba "menu" da planilha) ---------- */
async function menu() {
  // o menu aparece na hora pelo arquivo do site (data/menu.json); a planilha completa depois (corrige, esconde ou acrescenta, sem apagar)
  const base = await fetch('../data/menu.json').then(r => r.json()).catch(() => null);
  if (Array.isArray(base) && base.length) desenhaMenu(base);
  const pl = await planilha('menu', ['titulo', 'link']);
  if (Array.isArray(pl) && pl.length) desenhaMenu(Array.isArray(base) ? juntaMenu(base, pl) : pl);
}
function juntaMenu(base, extra) {
  const ch = m => String(m.id || m.link || '').trim(), l = base.map(x => ({...x})), idx = new Map(l.map((x, i) => [ch(x), i]));
  extra.forEach(x => { const k = ch(x); if (!k) return; const c = Object.fromEntries(Object.entries(x).filter(([, v]) => String(v ?? '').trim() !== ''));
    if (idx.has(k)) Object.assign(l[idx.get(k)], c); else { idx.set(k, l.length); l.push(c); } });
  return l;
}
function desenhaMenu(l) {
  const vis = l.filter(m => m.titulo && m.link && !/^n(ã|a)o$/i.test(String(m.mostrar || '').trim()))
    .map((m, i) => ({...m, _o: parseFloat(m.ordem) || i + 100})).sort((a, b) => a._o - b._o);
  const href = u => /^(https?:|mailto:)/.test(u) ? u : /^patrimonios\/?$/.test(u) ? './' : '../' + u.replace(/^\.?\//, '');
  $('#menu').innerHTML = vis.map(m => `<a${m.cor ? ` data-cor="${esc(m.cor)}"` : ''} href="${esc(href(m.link))}"${/^patrimonios/.test(m.link) ? ' aria-current="page"' : ''}>${esc(m.titulo)}</a>`).join('');
}

/* ---------- imaterial ---------- */
function imaterial() {
  $('#gradeImat').innerHTML = S.imat.map(i => `<article class="pat-im">
    ${i.foto ? `<img src="${esc(foto(i.foto))}" alt="${esc(i.nome)}" loading="lazy"/>` : ''}
    <div><h3>${esc(i.nome)}</h3><small>${esc(i.lugar)}</small><p>${esc(i.descricao)}</p>
    ${i.ver_no_mapa ? `<button class="bt-sec" type="button" data-ver="${esc(i.ver_no_mapa)}">Ver no mapa</button>` : ''}</div></article>`).join('');
  $('#gradeImat').onclick = e => { const b = e.target.closest('[data-ver]'); if (!b) return; $('#app').scrollIntoView({behavior: 'smooth'}); setTimeout(() => abre(b.dataset.ver, true), 350); };
}

/* ---------- início ---------- */
(async () => {
  S.cfg = await pegaCfg;
  // o mapa aparece na hora com o arquivo do site; a planilha (prioridade) atualiza os pontos quando responder
  const pedido = planilha();
  const [base, dados] = await Promise.all([
    fetch('dados/base.json').then(r => r.json()),
    fetch('dados/patrimonios.json').then(r => r.json()),
  ]);
  desenhaBase(base);
  S.itens = dados.itens.map(x => ({...x}));
  pedido.then(linhas => {
    if (!linhas) return;
    S.itens = mescla(dados.itens.map(x => ({...x})), linhas); window.ATLAS_PATRIMONIOS = S.itens;
    filtros(); atualiza(); if (S.sel) abre(S.sel);
  });
  S.imat = dados.imaterial || [];
  window.ATLAS_PATRIMONIOS = S.itens;
  filtros(); atualiza(); imaterial(); menu();
  // fotos enviadas pelo público e aprovadas pela equipe
  const pegaFb = async () => { if (!window.AtlasFotos) return; S.fb = await window.AtlasFotos.indice(); lista(); if (S.sel && S.fb[S.sel]) abre(S.sel); };
  if (window.AtlasFotos) pegaFb(); else addEventListener('atlasfotos', pegaFb, {once: true});
  const h = decodeURIComponent(location.hash.slice(1));
  if (h && S.itens.some(i => i.id === h)) setTimeout(() => abre(h, true), 300);
})();
})();
