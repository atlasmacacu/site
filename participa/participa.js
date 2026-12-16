/* Participa, Macacu! — app público (mapa, registrar, apoiar, meus registros, turma, saber mais) */
import {fb, usuario, garanteUsuario, entrarGoogle, sair, msgErro, dados, $, $$, esc, quando, distancia, STATUS, DEMANDA,
  ico, carinha, logo, limite, dentro, reduzFoto, novoCodigo, PINO} from './comum.js?v=1';

const S = {d: null, regs: [], meus: [], campo: null, filtros: {origem: 'tudo', cats: new Set(), polo: '', sens: new Set(), escolas: true}, base: null, demandas: {}};
const centro = [-22.52, -42.72];

/* ---------- início ---------- */
$('#logo').innerHTML = logo();
$$('[data-ico]').forEach(el => el.outerHTML = ico(el.dataset.ico));
$('#icoFiltro').outerHTML = ico('filtro');

const toast = (t, ms = 3200) => { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, ms); };

/* ---------- mapa ---------- */
const mapa = L.map('mapa', {zoomControl: false, attributionControl: true, minZoom: 9, maxZoom: 20, zoomSnap: .25}).setView(centro, 11);
mapa.attributionControl.setPrefix(false);
const fundos = {
  'Ruas': L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 20, maxNativeZoom: 19, attribution: '© OpenStreetMap'}),
  'Satélite': L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {maxZoom: 20, maxNativeZoom: 18, attribution: 'Esri, Maxar'})
};
fundos['Ruas'].addTo(mapa);
L.control.zoom({position: 'topleft'}).addTo(mapa);
L.control.layers(fundos, null, {position: 'bottomleft'}).addTo(mapa);
const grupoRegs = L.layerGroup().addTo(mapa);
const grupoEscolas = L.layerGroup().addTo(mapa);
const marcas = {};

function iconeReg(r, sel) {
  const c = S.d.cat[r.cat] || S.d.cat.outro;
  const cls = ['pm-pino', r.polo === '-' ? 'neg' : '', r.status !== 'publicado' ? 'pend' : '', sel ? 'sel' : ''].join(' ');
  return L.divIcon({className: '', html: `<div class="${cls}" style="width:32px;height:32px;background:${c.cor}">${ico(c.id)}</div>`, iconSize: [32, 32], iconAnchor: [16, 16]});
}
function passaFiltro(r) {
  const f = S.filtros;
  if (f.origem !== 'tudo' && r.origem !== f.origem) return false;
  if (f.cats.size && !f.cats.has(r.cat)) return false;
  if (f.polo && r.polo !== f.polo) return false;
  if (f.sens.size && !f.sens.has(r.sent)) return false;
  return true;
}
function desenha() {
  grupoRegs.clearLayers();
  const lista = S.regs.concat(S.extra || []).filter(passaFiltro);
  for (const r of lista) {
    const m = L.marker([r.lat, r.lon], {icon: iconeReg(r, r.id === S.sel), title: (S.d.cat[r.cat] || {}).nome, keyboard: true});
    m.on('click', () => abreRegistro(r.id));
    grupoRegs.addLayer(m); marcas[r.id] = m;
  }
  const n = S.filtros.cats.size + S.filtros.sens.size + (S.filtros.polo ? 1 : 0) + (S.filtros.escolas ? 0 : 1);
  $('#nFiltros').hidden = !n; $('#nFiltros').textContent = n;
  const av = $('#avisoMapa');
  if (S.regs.length && !lista.length) { av.textContent = 'Nenhum registro com esses filtros.'; av.hidden = false; }
  else if (!S.regs.length && S.carregado) { av.textContent = 'Ainda não há registros publicados. Seja a primeira pessoa a registrar!'; av.hidden = false; }
  else av.hidden = true;
}
function desenhaEscolas() {
  grupoEscolas.clearLayers();
  if (!S.filtros.escolas) return;
  for (const e of S.d.escolas) {
    if (!e.lat) continue;
    const m = L.marker([e.lat, e.lon], {icon: L.divIcon({className: '', html: `<div class="pm-escola">${ico('escolaPin')}</div>`, iconSize: [22, 22], iconAnchor: [11, 11]}), title: e.nome, keyboard: false, zIndexOffset: -500});
    m.on('click', () => abreEscola(e));
    grupoEscolas.addLayer(m);
  }
}

async function carregaBase() {
  try {
    const b = await limite();
    S.base = b;
    const mundo = [[-90, -180], [-90, 180], [90, 180], [90, -180]];
    const buracos = [];
    const f0 = b.limite.features ? b.limite.features[0] : b.limite, g = f0.geometry || f0;
    const polys = g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates];
    for (const p of polys) buracos.push(p[0].map(([x, y]) => [y, x]));
    L.polygon([mundo, ...buracos], {stroke: false, fillColor: '#f4f6f3', fillOpacity: .6, interactive: false}).addTo(mapa);
    const lim = L.geoJSON(b.limite, {style: {color: '#14231b', weight: 3, fill: false}, interactive: false}).addTo(mapa);
    mapa.fitBounds(lim.getBounds(), {padding: [10, 10]});
  } catch (e) { console.warn(e); }
}

async function carregaRegistros() {
  try {
    const {fs, db} = await fb();
    const q = fs.query(fs.collection(db, 'pm_registros'), fs.where('status', '==', 'publicado'), fs.limit(3000));
    const s = await fs.getDocs(q);
    S.regs = s.docs.map(d => ({id: d.id, ...d.data()}));
  } catch (e) { console.warn('registros', e); }
  S.carregado = true;
  desenha();
  const m = location.hash.match(/^#r=([\w-]+)/);
  if (m) abreRegistro(m[1]);
}

/* ---------- folha: um registro ---------- */
function fechaFolha() { $('#folha').hidden = true; const ant = S.sel; S.sel = null; if (ant && marcas[ant]) { const r = acha(ant); r && marcas[ant].setIcon(iconeReg(r, false)); } if (/^#r=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); }
function acha(id) { return S.regs.find(r => r.id === id) || (S.extra || []).find(r => r.id === id) || S.meus.find(r => r.id === id); }
function autoria(r) {
  if (r.origem === 'campo') return `Trabalho de campo · ${esc(r.turma || '')}${r.escolaNome ? ' · ' + esc(r.escolaNome) : ''}`;
  return `Comunidade${r.apelido ? ' · ' + esc(r.apelido) : ''}`;
}
async function abreRegistro(id) {
  let r = acha(id);
  const {fs, db, auth} = await fb();
  if (!r) { try { const s = await fs.getDoc(fs.doc(db, 'pm_registros', id)); if (s.exists()) r = {id, ...s.data()}; } catch (e) {} }
  if (!r) { toast('Registro não encontrado.'); return; }
  vai('mapa');
  const ant = S.sel; S.sel = id;
  if (ant && marcas[ant]) { const a = acha(ant); a && marcas[ant].setIcon(iconeReg(a, false)); }
  if (marcas[id]) marcas[id].setIcon(iconeReg(r, true));
  mapa.flyTo([r.lat, r.lon], Math.max(mapa.getZoom(), 16), {duration: .5});
  history.replaceState(null, '', '#r=' + id);
  const c = S.d.cat[r.cat] || S.d.cat.outro, se = S.d.sen[r.sent];
  const f = $('#folha');
  f.innerHTML = `<div class="folha-puxa"></div>
    <div class="folha-topo"><h2>${esc(c.nome)}</h2>
      <button class="bt-icone" type="button" id="fShare" aria-label="Compartilhar">${ico('compartilhar')}</button>
      <button class="bt-icone" type="button" id="fFechar" aria-label="Fechar">${ico('fechar')}</button></div>
    <div class="etiquetas"><span class="etq etq-cat" style="background:${c.cor}">${ico(c.id)}${esc(c.nome)}</span>
      <span class="etq ${r.polo === '-' ? 'etq-neg' : 'etq-pos'}">${ico(r.polo === '-' ? 'negativo' : 'positivo')}${r.polo === '-' ? 'Precisa melhorar' : 'Ponto positivo'}</span>
      ${se ? `<span class="etq">${carinha(se.id, se.cor, 18)}${esc(se.nome)}</span>` : ''}</div>
    <div class="foto foto-vazia" id="fFoto">Carregando foto…</div>
    ${r.texto ? `<p class="texto">${esc(r.texto)}</p>` : ''}
    <p class="meta">${[autoria(r), quando(r.criado)].filter(Boolean).join(' · ')}</p>
    ${r.status !== 'publicado' ? `<p class="meta"><span class="chip-st st-${r.status}">${STATUS[r.status] || r.status}</span></p>` : ''}
    <div class="linha-acoes">
      <button class="bt bt-apoio" type="button" id="fApoio" aria-pressed="false" ${r.status !== 'publicado' ? 'disabled' : ''}>${ico('apoio')}<span>Eu também vi</span> <b id="fNApoio">${r.apoios || 0}</b></button>
      <button class="bt bt-leve" type="button" data-resp="${c.id}">${ico('info')}Quem resolve?</button>
    </div>
    <div id="fTempo"></div>`;
  f.hidden = false; f.scrollTop = 0;
  $('#fFechar').onclick = fechaFolha;
  $('#fShare').onclick = () => compartilha(location.origin + location.pathname + '#r=' + id, 'Registro no Participa, Macacu!');
  f.querySelector('[data-resp]').onclick = () => { fechaFolha(); vai('mais'); mostraMais('resolve', c.id); };
  // foto
  fs.getDoc(fs.doc(db, 'pm_fotos', id)).then(s => {
    const el = $('#fFoto'); if (!el || S.sel !== id) return;
    if (s.exists()) el.outerHTML = `<img class="foto" src="${s.data().img}" alt="Foto do registro: ${esc(c.nome)}">`;
    else el.textContent = 'Sem foto';
  }).catch(() => { const el = $('#fFoto'); el && (el.textContent = 'A foto aparece depois que o registro for publicado.'); });
  // apoio
  const bA = $('#fApoio');
  if (r.status === 'publicado') {
    const u = auth.currentUser;
    if (u) fs.getDoc(fs.doc(db, 'pm_registros', id, 'apoios', u.uid)).then(s => { if (s.exists()) marcaApoio(); }).catch(() => {});
    bA.onclick = () => apoia(r);
  }
  // andamento
  tempo(r);
}
function marcaApoio() { const b = $('#fApoio'); if (!b) return; b.setAttribute('aria-pressed', 'true'); b.disabled = true; b.querySelector('span').textContent = 'Você apoiou'; }
async function apoia(r) {
  const b = $('#fApoio'); b.disabled = true;
  try {
    const u = await garanteUsuario();
    const {fs, db} = await fb();
    const ref = fs.doc(db, 'pm_registros', r.id, 'apoios', u.uid);
    if ((await fs.getDoc(ref)).exists()) { marcaApoio(); return; }
    const lote = fs.writeBatch(db);
    lote.set(ref, {criado: fs.serverTimestamp()});
    lote.update(fs.doc(db, 'pm_registros', r.id), {apoios: fs.increment(1)});
    await lote.commit();
    r.apoios = (r.apoios || 0) + 1; $('#fNApoio').textContent = r.apoios; marcaApoio();
    toast('Obrigado! Seu apoio dá mais força a este registro.');
  } catch (e) { console.warn(e); b.disabled = false; toast(msgErro(e)); }
}
async function tempo(r) {
  const el = $('#fTempo'); if (!el) return;
  const passos = [{t: 'Registrado', d: quando(r.criado), feito: true}];
  passos.push({t: r.status === 'publicado' ? 'Publicado pela equipe do Atlas' : (STATUS[r.status] || 'Aguardando a equipe'), feito: r.status === 'publicado', agora: r.status !== 'publicado'});
  let dev = '';
  if (r.demanda) {
    try {
      const {fs, db} = await fb();
      const s = await fs.getDoc(fs.doc(db, 'pm_demandas', r.demanda));
      if (s.exists()) {
        const d = s.data(); const st = d.status || 'nova';
        const ordem = ['nova', 'encaminhada', 'aguardando', 'respondida', 'andamento', 'resolvida'];
        const i = ordem.indexOf(st);
        passos.push({t: 'Virou demanda', d: d.titulo ? esc(d.titulo) : '', feito: true});
        passos.push({t: d.orgao ? `Encaminhada a ${esc(d.orgao)}` : 'Encaminhamento', d: d.encaminhadoEm ? quando(d.encaminhadoEm) : '', feito: i >= 1, agora: st === 'nova'});
        if (['respondida', 'andamento', 'resolvida', 'nao', 'semresposta'].includes(st)) passos.push({t: DEMANDA[st], feito: st === 'resolvida', agora: st !== 'resolvida'});
        else if (i >= 1) passos.push({t: 'Aguardando resposta', d: d.prazo ? 'prazo: ' + quando(d.prazo) : '', agora: true});
        if (d.devolutiva) dev = `<div class="devolutiva"><b>Devolutiva</b><br>${esc(d.devolutiva)}</div>`;
      }
    } catch (e) {}
  } else if (r.status === 'publicado' && r.polo === '-') passos.push({t: 'A equipe vai avaliar o encaminhamento', agora: true});
  el.innerHTML = `<h3 style="font-size:15px;margin-top:16px">Andamento</h3><ol class="tempo">${passos.map(p => `<li class="${p.feito ? 'feito' : ''} ${p.agora ? 'agora' : ''}"><b>${p.t}</b>${p.d ? `<span class="meta">${p.d}</span>` : ''}</li>`).join('')}</ol>${dev}`;
}
function abreEscola(e) {
  const n = S.regs.filter(r => r.escola === e.inep).length;
  const f = $('#folha');
  f.innerHTML = `<div class="folha-puxa"></div><div class="folha-topo"><h2>${esc(e.nome)}</h2><button class="bt-icone" type="button" id="fFechar" aria-label="Fechar">${ico('fechar')}</button></div>
    <p class="meta">Rede ${esc(e.rede.toLowerCase())} · ${e.loc === 'Rural' ? 'escola rural' : 'escola urbana'}</p>
    <p>${n ? `${n} registro${n > 1 ? 's' : ''} publicado${n > 1 ? 's' : ''} por turmas desta escola.` : 'Ainda não há registros de turmas desta escola.'}</p>
    <div class="linha-acoes"><button class="bt" type="button" id="fVerEsc">${ico('mapa')}Ver só os registros desta escola</button></div>`;
  f.hidden = false;
  $('#fFechar').onclick = fechaFolha;
  $('#fVerEsc').onclick = () => { S.filtros.origem = 'campo'; atualizaSeg(); S.soEscola = e.inep; desenhaSoEscola(); fechaFolha(); };
}
function desenhaSoEscola() {
  const lista = S.regs.filter(r => r.escola === S.soEscola);
  grupoRegs.clearLayers();
  lista.forEach(r => { const m = L.marker([r.lat, r.lon], {icon: iconeReg(r)}); m.on('click', () => abreRegistro(r.id)); grupoRegs.addLayer(m); marcas[r.id] = m; });
  const av = $('#avisoMapa'); av.innerHTML = `Mostrando uma escola · <button type="button" id="limpaEsc" style="border:0;background:none;color:#fff;text-decoration:underline;font-weight:800">ver tudo</button>`; av.hidden = false;
  $('#limpaEsc').onclick = () => { S.soEscola = null; desenha(); };
  if (lista.length) mapa.fitBounds(L.latLngBounds(lista.map(r => [r.lat, r.lon])).pad(.3), {maxZoom: 17});
}
async function compartilha(url, titulo) {
  try { if (navigator.share) { await navigator.share({title: titulo, url}); return; } } catch (e) { return; }
  try { await navigator.clipboard.writeText(url); toast('Link copiado.'); } catch (e) { prompt('Copie o link:', url); }
}

/* ---------- filtros ---------- */
function atualizaSeg() { $$('.seg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.origem === S.filtros.origem))); }
$$('.seg button').forEach(b => b.onclick = () => { S.filtros.origem = b.dataset.origem; S.soEscola = null; atualizaSeg(); desenha(); });
$('#btFiltros').onclick = () => {
  const f = S.filtros, d = S.d;
  abreModal(`<h2>Filtros</h2>
    <label class="campo">Categorias</label><div class="etiquetas">${d.categorias.map(c => `<button type="button" class="etq" data-fc="${c.id}" aria-pressed="${f.cats.has(c.id)}" style="border:2px solid ${f.cats.has(c.id) ? c.cor : 'transparent'}">${ico(c.id)}${esc(c.nome)}</button>`).join('')}</div>
    <label class="campo">O ponto é</label><div class="polo">${[['', 'Todos'], ['+', 'Positivo'], ['-', 'Precisa melhorar']].map(([v, t]) => `<button type="button" data-fp="${v}" data-polo="${v}" aria-pressed="${f.polo === v}">${t}</button>`).join('')}</div>
    <label class="campo">Sentimento</label><div class="grade-sen">${d.sentimentos.map(s => `<button type="button" class="op-sen" data-fs="${s.id}" aria-pressed="${f.sens.has(s.id)}">${carinha(s.id, s.cor, 34)}${esc(s.nome)}</button>`).join('')}</div>
    <label class="campo" style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="fEsc" ${f.escolas ? 'checked' : ''} style="width:22px;height:22px"> Mostrar as escolas no mapa</label>
    <div class="linha-acoes"><button class="bt bt-leve" type="button" id="fLimpa">Limpar</button><button class="bt bt-esc" type="button" id="fAplica" style="flex:1">Ver no mapa</button></div>`);
  const m = $('#modal');
  m.querySelectorAll('[data-fc]').forEach(b => b.onclick = () => { const id = b.dataset.fc, on = !f.cats.has(id); on ? f.cats.add(id) : f.cats.delete(id); b.setAttribute('aria-pressed', on); b.style.borderColor = on ? d.cat[id].cor : 'transparent'; });
  m.querySelectorAll('[data-fp]').forEach(b => b.onclick = () => { f.polo = b.dataset.fp; m.querySelectorAll('[data-fp]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  m.querySelectorAll('[data-fs]').forEach(b => b.onclick = () => { const id = b.dataset.fs, on = !f.sens.has(id); on ? f.sens.add(id) : f.sens.delete(id); b.setAttribute('aria-pressed', on); });
  $('#fLimpa').onclick = () => { f.cats.clear(); f.sens.clear(); f.polo = ''; f.escolas = true; fechaModal(); desenha(); desenhaEscolas(); };
  $('#fAplica').onclick = () => { f.escolas = $('#fEsc').checked; fechaModal(); desenha(); desenhaEscolas(); };
};
function abreModal(html) { const m = $('#modal'); m.innerHTML = `<div class="modal-caixa">${html}</div>`; m.hidden = false; m.onclick = e => { if (e.target === m) fechaModal(); }; }
function fechaModal() { $('#modal').hidden = true; }

/* ---------- navegação ---------- */
function vai(v) {
  $$('.nav [data-vista]').forEach(b => { if (b.dataset.vista === v) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  $('#vMapa').hidden = v !== 'mapa'; $('#vMeus').hidden = v !== 'meus'; $('#vTurma').hidden = v !== 'turma'; $('#vMais').hidden = v !== 'mais';
  if (v !== 'mapa') $('#folha').hidden = true;
  if (v === 'mapa') setTimeout(() => mapa.invalidateSize(), 50);
  if (v === 'meus') mostraMeus();
  if (v === 'turma') mostraTurma();
  if (v === 'mais' && !$('#vMais').dataset.ok) mostraMais('resolve');
}
$$('.nav [data-vista]').forEach(b => b.onclick = () => vai(b.dataset.vista));
$('#btRegistrar').onclick = () => abreRegistrar();

/* ---------- turma ativa (estudante) ---------- */
function lerCampo() { try { S.campo = JSON.parse(localStorage.getItem('pm_campo') || 'null'); } catch (e) { S.campo = null; } mostraTopoTurma(); }
function mostraTopoTurma() { const t = $('#topoTurma'); if (S.campo) { t.textContent = 'Turma: ' + S.campo.turma; t.hidden = false; } else t.hidden = true; }
async function entraTurma(cod) {
  cod = (cod || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (cod.length !== 6) throw new Error('codigo');
  const {fs, db} = await fb();
  const s = await fs.getDoc(fs.doc(db, 'pm_campos', cod));
  if (!s.exists() || s.data().encerrado) throw new Error('naoexiste');
  const c = s.data();
  S.campo = {codigo: cod, titulo: c.titulo, turma: c.turma, escola: c.escola || '', escolaNome: c.escolaNome || '', prof: c.prof || ''};
  localStorage.setItem('pm_campo', JSON.stringify(S.campo));
  mostraTopoTurma();
  return S.campo;
}
function saiTurma() { S.campo = null; localStorage.removeItem('pm_campo'); mostraTopoTurma(); }

/* ---------- registrar (4 passos) ---------- */
let R = null;
const PASSOS = ['foto', 'lugar', 'oque', 'sente'];
function abreRegistrar() {
  R = {passo: 0, foto: null, lat: null, lon: null, cat: '', polo: '', sent: '', texto: '', apelido: localStorage.getItem('pm_apelido') || ''};
  $('#reg').hidden = false; document.body.style.overflow = 'hidden';
  passo();
}
function fechaReg() { $('#reg').hidden = true; if (S.mReg) { S.mReg.remove(); S.mReg = null; } }
function passo() {
  const p = PASSOS[R.passo], el = $('#reg');
  const titulo = S.campo ? `Trabalho de campo · ${esc(S.campo.turma)}` : 'Novo registro';
  el.innerHTML = `<div class="reg-topo">
      <button class="bt-icone" type="button" id="rVolta" aria-label="${R.passo ? 'Voltar' : 'Fechar'}">${ico(R.passo ? 'voltar' : 'fechar')}</button>
      <h2 id="regTitulo">${titulo}</h2><span class="meta">${R.passo + 1} de 4</span></div>
    <div class="passinhos" aria-hidden="true">${PASSOS.map((x, i) => `<i class="${i <= R.passo ? 'on' : ''}"></i>`).join('')}</div>
    <div class="reg-corpo" id="rCorpo"></div>
    <div class="reg-rodape"><button class="bt bt-pri" type="button" id="rSegue">Continuar</button></div>`;
  $('#rVolta').onclick = () => { if (R.passo) { R.passo--; passo(); } else fechaReg(); };
  ({foto: pFoto, lugar: pLugar, oque: pOque, sente: pSente})[p]();
}
function pFoto() {
  const c = $('#rCorpo'), seg = $('#rSegue');
  c.innerHTML = `<h3>Fotografe o que você viu</h3><p class="meta">Pode ser um problema ou algo bonito e importante do lugar.</p>
    ${R.foto ? `<img class="previa" src="${R.foto.dado}" alt="Foto escolhida">
      <div class="linha-acoes"><label class="bt bt-leve" style="flex:1">${ico('camera')}Trocar foto<input type="file" accept="image/*" capture="environment" id="rF1" class="sr"></label></div>`
    : `<div class="dupla"><label class="grande">${ico('camera')}Tirar foto<input type="file" accept="image/*" capture="environment" id="rF1" class="sr"></label>
      <label class="grande">${ico('galeria')}Escolher da galeria<input type="file" accept="image/*" id="rF2" class="sr"></label></div>`}
    <div class="regra">${ico('info')}<span><b>Registre lugares, não pessoas.</b> Evite rostos e placas de carro. Fotos assim não são publicadas.</span></div>
    <p class="erro" id="rErro"></p>`;
  const onFile = async e => {
    const f = e.target.files[0]; if (!f) return;
    $('#rErro').textContent = 'Preparando a foto…';
    try { R.foto = await reduzFoto(f); pFoto(); } catch (er) { $('#rErro').textContent = 'Não foi possível abrir esta foto. Tente outra.'; }
  };
  c.querySelectorAll('input[type=file]').forEach(i => i.onchange = onFile);
  seg.disabled = !R.foto;
  seg.onclick = () => { R.passo = 1; passo(); };
}
function pLugar() {
  const c = $('#rCorpo'), seg = $('#rSegue');
  c.style.padding = '0';
  c.innerHTML = `<div class="reg-mapa"><div id="mapaReg"></div>
    <div class="mira" aria-hidden="true"><svg viewBox="0 0 40 104">${PINO}</svg></div>
    <div class="reg-mapa-info" id="rInfo">Arraste o mapa até o pino ficar em cima do lugar.</div>
    <button class="bt bt-esc reg-mapa-gps" type="button" id="rGps">${ico('alvo')}Onde estou</button></div>`;
  const ini = R.lat ? [R.lat, R.lon] : mapa.getCenter();
  const m = L.map('mapaReg', {zoomControl: false, attributionControl: false, maxZoom: 20}).setView(ini, R.lat ? 18 : Math.max(mapa.getZoom(), 12));
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {maxZoom: 20, maxNativeZoom: 18}).addTo(m);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}.png', {maxZoom: 20, maxNativeZoom: 19, subdomains: 'abcd'}).addTo(m);
  S.mReg = m;
  const confere = () => {
    const p = m.getCenter(); R.lat = +p.lat.toFixed(6); R.lon = +p.lng.toFixed(6);
    const ok = !S.base || dentro(R.lat, R.lon, S.base.limite);
    $('#rInfo').textContent = ok ? (m.getZoom() < 15 ? 'Aproxime mais o mapa para marcar o lugar exato.' : 'Pino no lugar? Toque em Continuar.') : 'Este ponto fica fora de Cachoeiras de Macacu.';
    seg.disabled = !ok || m.getZoom() < 15;
  };
  m.on('moveend', confere);
  const gps = () => {
    if (!navigator.geolocation) return;
    $('#rInfo').textContent = 'Procurando sua localização…';
    navigator.geolocation.getCurrentPosition(p => { m.setView([p.coords.latitude, p.coords.longitude], 18); }, () => { $('#rInfo').textContent = 'Não foi possível usar a localização. Arraste o mapa até o lugar.'; confere(); }, {enableHighAccuracy: true, timeout: 12000, maximumAge: 30000});
  };
  $('#rGps').onclick = gps;
  if (!R.lat) gps();
  setTimeout(() => { m.invalidateSize(); confere(); }, 60);
  seg.onclick = () => { m.remove(); S.mReg = null; c.style.padding = ''; R.passo = 2; passo(); };
  $('#rVolta').onclick = () => { m.remove(); S.mReg = null; c.style.padding = ''; R.passo = 0; passo(); };
}
function pOque() {
  const c = $('#rCorpo'), seg = $('#rSegue'), d = S.d;
  c.innerHTML = `<h3>O que é?</h3>
    <div class="polo" role="group" aria-label="O ponto é">
      <button type="button" data-polo="+" aria-pressed="${R.polo === '+'}">${ico('positivo')}Algo positivo</button>
      <button type="button" data-polo="-" aria-pressed="${R.polo === '-'}">${ico('negativo')}Precisa melhorar</button></div>
    <div class="grade-cat" role="group" aria-label="Categoria">${d.categorias.map(x => `<button type="button" class="op-cat" data-cat="${x.id}" aria-pressed="${R.cat === x.id}"><span class="bolinha" style="background:${x.cor}">${ico(x.id)}</span>${esc(x.nome)}</button>`).join('')}</div>
    <div id="rParecido"></div>`;
  const ok = () => { seg.disabled = !(R.cat && R.polo); parecido(); };
  c.querySelectorAll('[data-polo]').forEach(b => b.onclick = () => { R.polo = b.dataset.polo; c.querySelectorAll('[data-polo]').forEach(x => x.setAttribute('aria-pressed', x === b)); ok(); });
  c.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { R.cat = b.dataset.cat; c.querySelectorAll('[data-cat]').forEach(x => x.setAttribute('aria-pressed', x === b)); ok(); });
  ok();
  seg.onclick = () => { R.passo = 3; passo(); };
}
function parecido() {
  const el = $('#rParecido'); if (!el) return;
  if (!R.cat) { el.innerHTML = ''; return; }
  const perto = S.regs.filter(r => r.cat === R.cat && r.polo === R.polo && distancia(r, R) < 60).sort((a, b) => distancia(a, R) - distancia(b, R))[0];
  if (!perto) { el.innerHTML = ''; return; }
  el.innerHTML = `<div class="parecido"><b>Já existe um registro parecido a ${Math.round(distancia(perto, R))} m daqui.</b>
    <p class="meta" style="margin:4px 0 10px">Se for a mesma coisa, apoiar esse registro dá mais força a ele do que criar outro.</p>
    <div class="linha-acoes"><button class="bt bt-esc" type="button" id="rVer">${ico('apoio')}Ver e apoiar</button></div></div>`;
  $('#rVer').onclick = () => { fechaReg(); abreRegistro(perto.id); };
}
function pSente() {
  const c = $('#rCorpo'), seg = $('#rSegue'), d = S.d;
  c.innerHTML = `<h3>O que você sentiu neste lugar?</h3>
    <div class="grade-sen" role="group" aria-label="Sentimento">${d.sentimentos.map(s => `<button type="button" class="op-sen" data-sen="${s.id}" aria-pressed="${R.sent === s.id}">${carinha(s.id, s.cor, 40)}${esc(s.nome)}</button>`).join('')}</div>
    <label class="campo" for="rTexto">Conte o que você observou (opcional)</label>
    <textarea class="inp" id="rTexto" rows="4" maxlength="600" placeholder="Ex.: o bueiro está aberto há semanas e as crianças passam por aqui.">${esc(R.texto)}</textarea>
    ${S.campo ? `<p class="dica">Este registro vai para a turma <b>${esc(S.campo.turma)}</b> (${esc(S.campo.titulo)}).</p>` :
      `<label class="campo" for="rApelido">Como quer aparecer? (opcional)</label>
       <input class="inp" id="rApelido" maxlength="30" placeholder="Um apelido. Deixe vazio para aparecer só como Comunidade." value="${esc(R.apelido)}">`}
    <p class="dica">Ao enviar, você autoriza que o registro, sem o seu nome, seja publicado no mapa e usado como dado aberto do projeto.</p>
    <p class="erro" id="rErro"></p>`;
  c.querySelectorAll('[data-sen]').forEach(b => b.onclick = () => { R.sent = b.dataset.sen; c.querySelectorAll('[data-sen]').forEach(x => x.setAttribute('aria-pressed', x === b)); seg.disabled = false; });
  seg.disabled = !R.sent; seg.textContent = 'Enviar registro';
  seg.onclick = enviar;
}
function montaRegistro(uid) {
  const r = {
    lat: R.lat, lon: R.lon, cat: R.cat, polo: R.polo, sent: R.sent, texto: R.texto.slice(0, 600),
    origem: S.campo ? 'campo' : 'comunidade', campo: S.campo ? S.campo.codigo : null,
    escola: S.campo ? (S.campo.escola || null) : null, escolaNome: S.campo ? (S.campo.escolaNome || '') : '',
    turma: S.campo ? S.campo.turma : '', apelido: S.campo ? '' : R.apelido.slice(0, 30),
    uid, status: 'pendente', apoios: 0, demanda: null, temFoto: !!R.foto
  };
  return r;
}
async function enviar() {
  R.texto = ($('#rTexto').value || '').trim();
  if (!S.campo) { R.apelido = ($('#rApelido').value || '').trim(); localStorage.setItem('pm_apelido', R.apelido); }
  const seg = $('#rSegue'); seg.disabled = true; seg.textContent = 'Enviando…';
  const item = {reg: null, foto: R.foto, quando: Date.now()};
  try {
    if (!navigator.onLine) throw Object.assign(new Error('offline'), {code: 'unavailable'});
    const u = await garanteUsuario();
    item.reg = montaRegistro(u.uid);
    const id = await gravar(item);
    fim(true, id);
  } catch (e) {
    console.warn(e);
    if (/unavailable|network|offline/.test((e && (e.code || e.message)) || '')) {
      item.reg = item.reg || montaRegistro(null);
      guardaFila(item); fim(false);
    } else { $('#rErro').textContent = msgErro(e); seg.disabled = false; seg.textContent = 'Enviar registro'; }
  }
}
async function gravar(item) {
  const {fs, db} = await fb();
  const u = await garanteUsuario();
  item.reg.uid = u.uid;
  const ref = fs.doc(fs.collection(db, 'pm_registros'));
  const lote = fs.writeBatch(db);
  lote.set(ref, {...item.reg, criado: fs.serverTimestamp()});
  if (item.foto) lote.set(fs.doc(db, 'pm_fotos', ref.id), {img: item.foto.dado, w: item.foto.w, h: item.foto.h, uid: u.uid});
  await lote.commit();
  window.gtag && gtag('event', 'pm_registro', {origem: item.reg.origem, cat: item.reg.cat});
  return ref.id;
}
function fim(enviado) {
  $('#rCorpo').innerHTML = `<div class="fim"><div class="selo">${ico('ok')}</div>
    <h3>${enviado ? 'Registro enviado!' : 'Guardado no aparelho'}</h3>
    <p>${enviado ? 'A equipe do Atlas vai conferir antes de ele aparecer no mapa. Você acompanha em <b>Meus</b>.' : 'Sem internet agora. O registro será enviado sozinho quando a conexão voltar.'}</p></div>`;
  const r = $('.reg-rodape');
  r.innerHTML = `<button class="bt bt-leve" type="button" id="rMeus">Ver meus registros</button><button class="bt bt-pri" type="button" id="rOutro">Registrar outro</button>`;
  $('#rMeus').onclick = () => { fechaReg(); vai('meus'); };
  $('#rOutro').onclick = () => abreRegistrar();
  $('#rVolta').onclick = fechaReg;
}

/* fila sem internet */
function fila() { try { return JSON.parse(localStorage.getItem('pm_fila') || '[]'); } catch (e) { return []; } }
function guardaFila(item) {
  const f = fila(); f.push(item);
  try { localStorage.setItem('pm_fila', JSON.stringify(f)); }
  catch (e) { item.foto = null; item.reg.temFoto = false; f[f.length - 1] = item; try { localStorage.setItem('pm_fila', JSON.stringify(f)); } catch (e2) {} toast('Pouco espaço no aparelho: o registro foi guardado sem a foto.'); }
}
async function esvaziaFila() {
  const f = fila(); if (!f.length || !navigator.onLine) return;
  const resto = [];
  for (const it of f) { try { await gravar(it); } catch (e) { resto.push(it); } }
  localStorage.setItem('pm_fila', JSON.stringify(resto));
  if (resto.length < f.length) toast(`${f.length - resto.length} registro(s) guardado(s) no aparelho foram enviados.`);
}
addEventListener('online', esvaziaFila);

/* ---------- meus registros ---------- */
async function mostraMeus() {
  const v = $('#vMeus');
  v.innerHTML = `<div><h1 class="tela-tit" id="tMeus">Meus registros</h1><p class="tela-sub">O que você enviou deste aparelho e o andamento de cada um.</p><div id="mLista"><p class="vazio">Carregando…</p></div><div id="mConta"></div></div>`;
  const {fs, db} = await fb();
  const u = await usuario();
  const f = fila();
  let lista = [];
  if (u) { try { const s = await fs.getDocs(fs.query(fs.collection(db, 'pm_registros'), fs.where('uid', '==', u.uid), fs.limit(300))); lista = s.docs.map(d => ({id: d.id, ...d.data()})); } catch (e) { console.warn(e); } }
  lista.sort((a, b) => ((b.criado && b.criado.seconds) || 0) - ((a.criado && a.criado.seconds) || 0));
  S.meus = lista;
  const d = S.d;
  const linha = r => { const c = d.cat[r.cat] || d.cat.outro; return `<button type="button" class="item" data-id="${r.id}"><span class="item-mini" style="background:${c.cor}">${ico(c.id)}</span><span class="item-corpo"><b>${esc(c.nome)}</b><span>${quando(r.criado)} · ${r.origem === 'campo' ? 'turma ' + esc(r.turma) : 'registro livre'}</span></span><span class="chip-st st-${r.status}">${STATUS[r.status] || r.status}</span></button>${r.status === 'ajuste' && r.motivo ? `<p class="dica" style="margin:-4px 0 10px 8px">Motivo: ${esc(r.motivo)}</p>` : ''}`; };
  $('#mLista').innerHTML = (f.length ? `<div class="caixa"><b>${f.length} registro(s) esperando internet</b><p class="dica">Serão enviados sozinhos quando a conexão voltar.</p><button class="bt bt-leve" type="button" id="mTenta">Tentar enviar agora</button></div>` : '') +
    (lista.length ? lista.map(linha).join('') : (f.length ? '' : `<p class="vazio">Você ainda não fez nenhum registro neste aparelho.<br><br><button class="bt bt-pri" type="button" id="mReg">${ico('mais')}Fazer o primeiro registro</button></p>`));
  $$('#mLista [data-id]').forEach(b => b.onclick = () => abreRegistro(b.dataset.id));
  const mt = $('#mTenta'); mt && (mt.onclick = async () => { await esvaziaFila(); mostraMeus(); });
  const mr = $('#mReg'); mr && (mr.onclick = abreRegistrar);
  $('#mConta').innerHTML = (!u || u.isAnonymous) ? `<div class="caixa"><h3>Acompanhar de outro aparelho</h3><p class="meta">Sem conta, seus registros ficam ligados a este aparelho. Entrando com uma conta Google você acompanha de qualquer lugar e recebe o andamento. No mapa continua aparecendo só o apelido.</p><button class="bt" type="button" id="mEntra">Entrar com Google</button><p class="erro" id="mErro"></p></div>`
    : `<div class="caixa"><p class="meta">Conectado como ${esc(u.email || u.displayName || '')}.</p><button class="bt bt-leve" type="button" id="mSai">Sair</button></div>`;
  const me = $('#mEntra'); me && (me.onclick = async () => { try { await entrarGoogle(); mostraMeus(); } catch (e) { $('#mErro').textContent = msgErro(e); } });
  const ms = $('#mSai'); ms && (ms.onclick = async () => { await sair(); mostraMeus(); });
}

/* ---------- turma ---------- */
async function mostraTurma(sub) {
  const v = $('#vTurma');
  const u = await usuario();
  const prof = u && !u.isAnonymous;
  let html = `<div><h1 class="tela-tit" id="tTurma">Trabalho de campo</h1><p class="tela-sub">Saídas da escola para observar e registrar o território. A turma entra com o código que o professor gera.</p>`;
  if (S.campo) html += `<div class="caixa"><h3>Você está na turma ${esc(S.campo.turma)}</h3><p class="meta">${esc(S.campo.titulo)}${S.campo.escolaNome ? ' · ' + esc(S.campo.escolaNome) : ''}${S.campo.prof ? '<br>Professor(a): ' + esc(S.campo.prof) : ''}</p>
      <div class="linha-acoes"><button class="bt bt-pri" type="button" id="tReg">${ico('mais')}Registrar</button><button class="bt bt-leve" type="button" id="tSai">Sair da turma</button></div></div>`;
  else html += `<div class="caixa"><h3>Sou estudante</h3><label class="campo" for="tCod">Código da turma</label>
      <input class="inp" id="tCod" maxlength="6" autocapitalize="characters" autocomplete="off" placeholder="Ex.: K7M2QX" style="text-transform:uppercase;letter-spacing:3px;font-weight:800">
      <div class="linha-acoes"><button class="bt bt-esc" type="button" id="tEntra">Entrar na turma</button></div><p class="erro" id="tErro"></p></div>`;
  html += `<div class="caixa" id="tProf"><h3>Sou professor(a)</h3>`;
  if (!prof) html += `<p class="meta">Crie um trabalho de campo, gere o código para a turma, revise os registros e imprima relatórios, mapas e gráficos para expor na escola. Para isso, entre com a sua conta Google.</p><button class="bt" type="button" id="tLogin">Entrar com Google</button><p class="erro" id="tErroP"></p>`;
  else html += `<p class="meta">Conectado como ${esc(u.email)}.</p><div class="linha-acoes"><button class="bt bt-pri" type="button" id="tNovo">${ico('mais')}Novo trabalho de campo</button></div><div id="tCampos"><p class="vazio">Carregando…</p></div>`;
  html += `</div></div>`;
  v.innerHTML = html;
  const tr = $('#tReg'); tr && (tr.onclick = abreRegistrar);
  const ts = $('#tSai'); ts && (ts.onclick = () => { saiTurma(); mostraTurma(); });
  const te = $('#tEntra'); te && (te.onclick = async () => { try { const c = await entraTurma($('#tCod').value); toast('Você entrou na turma ' + c.turma + '.'); mostraTurma(); } catch (e) { $('#tErro').textContent = e.message === 'codigo' ? 'O código tem 6 letras e números.' : e.message === 'naoexiste' ? 'Código não encontrado ou trabalho de campo encerrado.' : msgErro(e); } });
  const tl = $('#tLogin'); tl && (tl.onclick = async () => { try { await entrarGoogle(); mostraTurma(); } catch (e) { $('#tErroP').textContent = msgErro(e); } });
  if (prof) { $('#tNovo').onclick = () => novoCampo(u); listaCampos(u); }
}
async function listaCampos(u) {
  const {fs, db} = await fb();
  let l = [];
  try { const s = await fs.getDocs(fs.query(fs.collection(db, 'pm_campos'), fs.where('uid', '==', u.uid), fs.limit(200))); l = s.docs.map(d => ({id: d.id, ...d.data()})); } catch (e) { console.warn(e); }
  l.sort((a, b) => ((b.criado && b.criado.seconds) || 0) - ((a.criado && a.criado.seconds) || 0));
  $('#tCampos').innerHTML = l.length ? `<h3 style="margin-top:16px">Seus trabalhos de campo</h3>` + l.map(c => `<button type="button" class="item" data-c="${c.id}"><span class="item-mini" style="background:#14231b">${ico('turma')}</span><span class="item-corpo"><b>${esc(c.titulo)}</b><span>${esc(c.turma)} · ${esc(c.escolaNome || '')} · código ${c.id}</span></span></button>`).join('') : `<p class="vazio">Você ainda não criou nenhum trabalho de campo.</p>`;
  $$('#tCampos [data-c]').forEach(b => b.onclick = () => abreCampo(b.dataset.c));
}
function novoCampo(u) {
  const d = S.d;
  abreModal(`<h2>Novo trabalho de campo</h2>
    <label class="campo" for="nProf">Seu nome completo</label><input class="inp" id="nProf" maxlength="80" value="${esc(localStorage.getItem('pm_prof_nome') || u.displayName || '')}">
    <label class="campo" for="nTit">Título da saída</label><input class="inp" id="nTit" maxlength="80" placeholder="Ex.: O entorno da nossa escola">
    <label class="campo" for="nTema">Tema (opcional)</label><input class="inp" id="nTema" maxlength="60" placeholder="Ex.: arborização, rios, arte urbana">
    <label class="campo" for="nEsc">Escola</label><select class="inp" id="nEsc"><option value="">Escolha a escola</option>${d.escolas.slice().sort((a, b) => a.nome.localeCompare(b.nome, 'pt')).map(e => `<option value="${e.inep}">${esc(e.nome)}</option>`).join('')}<option value="outra">Outra escola</option></select>
    <input class="inp" id="nEscOutra" maxlength="80" placeholder="Nome da escola" hidden style="margin-top:8px">
    <label class="campo" for="nTurma">Turma</label><input class="inp" id="nTurma" maxlength="30" placeholder="Ex.: 5º ano A, 901">
    <label class="campo" for="nData">Data da saída</label><input class="inp" id="nData" type="date" value="${new Date().toISOString().slice(0, 10)}">
    <p class="erro" id="nErro"></p>
    <div class="linha-acoes"><button class="bt bt-leve" type="button" id="nCancela">Cancelar</button><button class="bt bt-pri" type="button" id="nCria" style="flex:1">Criar e gerar código</button></div>`);
  $('#nEsc').onchange = e => $('#nEscOutra').hidden = e.target.value !== 'outra';
  $('#nCancela').onclick = fechaModal;
  $('#nCria').onclick = async () => {
    const prof = $('#nProf').value.trim(), tit = $('#nTit').value.trim(), turma = $('#nTurma').value.trim(), escSel = $('#nEsc').value;
    const escolaNome = escSel === 'outra' ? $('#nEscOutra').value.trim() : (d.escola[escSel] || {}).nome || '';
    if (prof.split(/\s+/).length < 2) return $('#nErro').textContent = 'Escreva seu nome completo.';
    if (!tit) return $('#nErro').textContent = 'Dê um título para a saída.';
    if (!escolaNome) return $('#nErro').textContent = 'Escolha a escola.';
    if (!turma) return $('#nErro').textContent = 'Informe a turma.';
    localStorage.setItem('pm_prof_nome', prof);
    const b = $('#nCria'); b.disabled = true; b.textContent = 'Criando…';
    try {
      const {fs, db} = await fb();
      let cod = '';
      for (let t = 0; t < 5; t++) { cod = novoCodigo(); if (!(await fs.getDoc(fs.doc(db, 'pm_campos', cod))).exists()) break; }
      await fs.setDoc(fs.doc(db, 'pm_campos', cod), {uid: u.uid, prof, titulo: tit, tema: $('#nTema').value.trim(), escola: escSel === 'outra' ? '' : escSel, escolaNome, turma, data: $('#nData').value, relato: '', relatoPublico: false, encerrado: false, criado: fs.serverTimestamp()});
      fechaModal(); abreCampo(cod);
    } catch (e) { $('#nErro').textContent = msgErro(e); b.disabled = false; b.textContent = 'Criar e gerar código'; }
  };
}
async function abreCampo(cod) {
  const {fs, db} = await fb();
  const v = $('#vTurma');
  v.innerHTML = `<div><button class="bt bt-leve" type="button" id="cVolta">${ico('voltar')}Voltar</button><div id="cCorpo"><p class="vazio">Carregando…</p></div></div>`;
  $('#cVolta').onclick = () => { S.extra = []; desenha(); mostraTurma(); };
  const cs = await fs.getDoc(fs.doc(db, 'pm_campos', cod));
  if (!cs.exists()) { $('#cCorpo').innerHTML = '<p class="vazio">Não encontrado.</p>'; return; }
  const c = cs.data();
  let regs = [];
  try { const s = await fs.getDocs(fs.query(fs.collection(db, 'pm_registros'), fs.where('campo', '==', cod), fs.limit(500))); regs = s.docs.map(d => ({id: d.id, ...d.data()})); } catch (e) { console.warn(e); }
  const link = location.origin + location.pathname + '?turma=' + cod;
  const n = s => regs.filter(r => r.status === s).length;
  $('#cCorpo').innerHTML = `<h1 class="tela-tit" style="margin-top:14px">${esc(c.titulo)}</h1><p class="tela-sub">${esc(c.turma)} · ${esc(c.escolaNome)} · ${esc(c.prof)}${c.tema ? ' · tema: ' + esc(c.tema) : ''}</p>
    <div class="caixa"><h3>Código da turma</h3><p class="meta">Os estudantes abrem o Participa, tocam em <b>Turma</b> e digitam o código, ou leem o QR code.</p>
      <div class="codigo">${cod}</div><div class="qr" id="cQr"></div>
      <div class="linha-acoes"><button class="bt bt-leve" type="button" id="cLink">${ico('link')}Copiar link da turma</button>
      <button class="bt bt-leve" type="button" id="cEu">Entrar nesta turma neste aparelho</button></div></div>
    <div class="numeros"><div class="num"><b>${regs.length}</b><span>registros</span></div><div class="num"><b>${regs.filter(r => r.polo === '+').length} / ${regs.filter(r => r.polo === '-').length}</b><span>positivos / precisam melhorar</span></div>
      <div class="num"><b>${n('pendente')}</b><span>para revisar</span></div><div class="num"><b>${n('publicado')}</b><span>publicados no mapa</span></div></div>
    <div class="linha-acoes"><button class="bt bt-esc" type="button" id="cMapa">${ico('mapa')}Ver no mapa</button><a class="bt bt-pri" href="imprimir.html?c=${cod}" target="_blank" rel="noopener">${ico('imprimir')}Relatório para imprimir</a></div>
    <h3 style="margin:20px 0 8px">Registros da turma</h3>
    <p class="dica" style="margin-bottom:10px">Você revisa; a equipe do Atlas publica no mapa. Ocultar tira o registro da fila da equipe.</p>
    <div id="cRegs">${regs.length ? '' : '<p class="vazio">Ainda não há registros. Assim que a turma enviar, eles aparecem aqui.</p>'}</div>
    <div class="caixa" style="margin-top:16px"><h3>Como foi o trabalho de campo?</h3><p class="meta">Conte para outros professores o que funcionou e o que vocês fizeram depois. Se quiser, o relato aparece na Rede de professores.</p>
      <textarea class="inp" id="cRelato" rows="5" maxlength="2000">${esc(c.relato || '')}</textarea>
      <label class="campo" style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="cPub" ${c.relatoPublico ? 'checked' : ''} style="width:22px;height:22px">Compartilhar na Rede de professores</label>
      <div class="linha-acoes"><button class="bt" type="button" id="cSalva">Salvar relato</button><button class="bt bt-leve" type="button" id="cEncerra">${c.encerrado ? 'Reabrir código' : 'Encerrar código'}</button></div></div>`;
  try { new QRCode($('#cQr'), {text: link, width: 360, height: 360, colorDark: '#14231b'}); } catch (e) {}
  $('#cLink').onclick = () => compartilha(link, 'Trabalho de campo: ' + c.titulo);
  $('#cEu').onclick = async () => { await entraTurma(cod); toast('Este aparelho entrou na turma.'); };
  $('#cMapa').onclick = () => { S.extra = regs.filter(r => r.status !== 'publicado' && r.status !== 'recusado'); S.filtros.origem = 'tudo'; atualizaSeg(); desenha(); vai('mapa'); if (regs.length) mapa.fitBounds(L.latLngBounds(regs.map(r => [r.lat, r.lon])).pad(.3), {maxZoom: 17}); };
  $('#cSalva').onclick = async () => { try { await fs.updateDoc(fs.doc(db, 'pm_campos', cod), {relato: $('#cRelato').value.trim(), relatoPublico: $('#cPub').checked}); toast('Relato salvo.'); } catch (e) { toast(msgErro(e)); } };
  $('#cEncerra').onclick = async () => { try { await fs.updateDoc(fs.doc(db, 'pm_campos', cod), {encerrado: !c.encerrado}); abreCampo(cod); } catch (e) { toast(msgErro(e)); } };
  const d = S.d;
  $('#cRegs').insertAdjacentHTML('beforeend', regs.sort((a, b) => ((b.criado && b.criado.seconds) || 0) - ((a.criado && a.criado.seconds) || 0)).map(r => {
    const k = d.cat[r.cat] || d.cat.outro;
    const pode = ['pendente', 'revisado', 'oculto'].includes(r.status);
    return `<div class="caixa" data-r="${r.id}" style="padding:10px"><div style="display:flex;gap:10px;align-items:center">
      <span class="item-mini" style="background:${k.cor}" data-foto="${r.id}">${ico(k.id)}</span>
      <span class="item-corpo"><b>${esc(k.nome)} · ${r.polo === '-' ? 'precisa melhorar' : 'positivo'}</b><span>${esc((d.sen[r.sent] || {}).nome || '')}${r.texto ? ' · ' + esc(r.texto.slice(0, 90)) : ''}</span></span>
      <span class="chip-st st-${r.status}">${STATUS[r.status]}</span></div>
      ${pode ? `<div class="linha-acoes" style="margin-top:8px">${r.status !== 'revisado' ? `<button class="bt bt-leve" type="button" data-acao="revisado">${ico('ok')}Revisado</button>` : ''}${r.status !== 'oculto' ? `<button class="bt bt-leve" type="button" data-acao="oculto">Ocultar</button>` : `<button class="bt bt-leve" type="button" data-acao="pendente">Mostrar de novo</button>`}</div>` : ''}</div>`;
  }).join(''));
  $$('#cRegs [data-acao]').forEach(b => b.onclick = async () => {
    const id = b.closest('[data-r]').dataset.r;
    try { await fs.updateDoc(fs.doc(db, 'pm_registros', id), {status: b.dataset.acao}); abreCampo(cod); } catch (e) { toast(msgErro(e)); }
  });
  $$('#cRegs [data-foto]').forEach(async el => { try { const s = await fs.getDoc(fs.doc(db, 'pm_fotos', el.dataset.foto)); if (s.exists()) el.outerHTML = `<img class="item-mini" src="${s.data().img}" alt="">`; } catch (e) {} });
}

/* ---------- saber mais ---------- */
async function mostraMais(aba = 'resolve', abrir) {
  const v = $('#vMais'); v.dataset.ok = '1';
  const abas = [['resolve', 'Quem resolve o quê'], ['como', 'Como funciona'], ['numeros', 'Números'], ['rede', 'Rede de professores']];
  v.innerHTML = `<div><h1 class="tela-tit" id="tMais">Saber mais</h1><p class="tela-sub">Participação, responsabilidades e o que já aconteceu com os registros.</p>
    <div class="abas" role="tablist">${abas.map(([k, t]) => `<button type="button" role="tab" data-aba="${k}" aria-selected="${k === aba}">${t}</button>`).join('')}</div><div id="maisCorpo"></div></div>`;
  $$('#vMais [data-aba]').forEach(b => b.onclick = () => mostraMais(b.dataset.aba));
  const el = $('#maisCorpo'), d = S.d;
  if (aba === 'resolve') {
    const porEsf = l => ['federal', 'estadual', 'municipal'].map(e => l.filter(x => x.esfera === e)).flat();
    el.innerHTML = `<p class="meta" style="margin-bottom:12px">Nem tudo é da Prefeitura. Saber quem responde por cada assunto ajuda a encaminhar para o lugar certo.</p>` +
      d.categorias.map(c => `<details class="resp" id="resp-${c.id}" ${abrir === c.id ? 'open' : ''}><summary><span class="bolinha" style="background:${c.cor}">${ico(c.id)}</span>${esc(c.nome)}</summary>
      <div class="resp-corpo"><dl><dt>De quem é a responsabilidade</dt><dd>${esc(c.responsabilidade)}</dd><dt>Quem responde</dt><dd>${esc(c.quem)}</dd>
      <dt>Como encaminhar</dt><dd>${esc(c.encaminhamento)}</dd><dt>O que a comunidade pode fazer</dt><dd>${esc(c.comunidade)}</dd></dl>
      <div class="links">${porEsf(c.links).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener"><span class="esf esf-${l.esfera}">${l.esfera}</span><span style="flex:1">${esc(l.rotulo)}</span>${ico('link')}</a>`).join('')}</div></div></details>`).join('') +
      `<div class="caixa" style="margin-top:14px"><h3>Canais gerais</h3><div class="links">${d.canais_gerais.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener"><span class="esf esf-${l.esfera}">${l.esfera}</span><span style="flex:1">${esc(l.rotulo)}</span>${ico('link')}</a>`).join('')}</div>
      <p class="dica" style="margin-top:10px">Em emergência: Defesa Civil 199 · Bombeiros 193 · SAMU 192.</p></div>`;
    if (abrir) setTimeout(() => { const x = $('#resp-' + abrir); x && x.scrollIntoView({block: 'start'}); }, 60);
  }
  if (aba === 'como') {
    el.innerHTML = `<div class="caixa"><h3>O caminho de um registro</h3><ol class="passos">
      <li><b>Registrar.</b> Qualquer pessoa, de qualquer idade, registra com foto, ponto no mapa, categoria, se é positivo ou precisa melhorar, e o que sentiu.</li>
      <li><b>Conferir.</b> No trabalho de campo, o professor revisa. A equipe do Atlas Macacu confere tudo antes de publicar no mapa.</li>
      <li><b>Apoiar.</b> Quem também viu o mesmo problema toca em <b>Eu também vi</b>. Registros apoiados ganham destaque.</li>
      <li><b>Encaminhar.</b> A equipe junta registros parecidos numa demanda e envia ao órgão responsável, com protocolo.</li>
      <li><b>Acompanhar.</b> O andamento e a resposta aparecem no próprio registro. Sem resposta no prazo, a demanda vai para o conselho municipal.</li></ol></div>
      <div class="caixa"><h3>Regras simples</h3><ul style="margin:0;padding-left:20px"><li>Registre lugares, não pessoas: sem rostos, placas de carro ou acusações.</li><li>Não é preciso criar conta nem dar o nome.</li><li>No mapa aparece só a turma e a escola, ou o apelido que você escolher.</li><li>A soma dos registros é dado aberto, para escolas, pesquisas e para o próprio município.</li></ul></div>
      <div class="caixa"><h3>Projeto</h3><p class="meta">O Participa, Macacu! é uma iniciativa do Atlas Macacu de participação e gestão democrática do município, a partir da educação territorializada: o território como conteúdo, problema e lugar de ação de estudantes, professores e moradores.</p></div>`;
  }
  if (aba === 'numeros') {
    el.innerHTML = '<p class="vazio">Carregando…</p>';
    const {fs, db} = await fb();
    let dem = [];
    try { const s = await fs.getDocs(fs.query(fs.collection(db, 'pm_demandas'), fs.limit(1000))); dem = s.docs.map(x => x.data()); } catch (e) {}
    const r = S.regs, nd = st => dem.filter(x => st.includes(x.status)).length;
    const top = r.filter(x => x.apoios).sort((a, b) => b.apoios - a.apoios).slice(0, 5);
    const porCat = d.categorias.map(c => [c, r.filter(x => x.cat === c.id).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
    const max = Math.max(1, ...porCat.map(x => x[1]));
    el.innerHTML = `<div class="numeros"><div class="num"><b>${r.length}</b><span>registros no mapa</span></div><div class="num"><b>${new Set(r.filter(x => x.escola).map(x => x.escola)).size}</b><span>escolas participando</span></div>
      <div class="num"><b>${nd(['encaminhada', 'aguardando', 'respondida', 'andamento', 'resolvida', 'nao', 'semresposta'])}</b><span>demandas encaminhadas</span></div><div class="num"><b>${nd(['resolvida'])}</b><span>resolvidas</span></div></div>
      ${porCat.length ? `<div class="caixa" style="margin-top:12px"><h3>Registros por categoria</h3>${porCat.map(([c, n]) => `<div style="display:flex;align-items:center;gap:8px;margin:6px 0"><span style="width:130px;font-size:13px;font-weight:700">${esc(c.nome)}</span><span style="flex:1;background:#eef2ee;border-radius:6px;height:16px"><span style="display:block;height:16px;border-radius:6px;width:${Math.round(n / max * 100)}%;background:${c.cor}"></span></span><b style="width:28px;text-align:right">${n}</b></div>`).join('')}</div>` : ''}
      <div class="caixa"><h3>Mais apoiados</h3>${top.length ? top.map(x => { const c = d.cat[x.cat] || d.cat.outro; return `<button type="button" class="item" data-id="${x.id}"><span class="item-mini" style="background:${c.cor}">${ico(c.id)}</span><span class="item-corpo"><b>${esc(c.nome)}</b><span>${esc((x.texto || '').slice(0, 70))}</span></span><span class="chip-st">${x.apoios} apoio${x.apoios > 1 ? 's' : ''}</span></button>`; }).join('') : '<p class="meta">Ainda não há apoios.</p>'}</div>`;
    $$('#maisCorpo [data-id]').forEach(b => b.onclick = () => abreRegistro(b.dataset.id));
  }
  if (aba === 'rede') {
    el.innerHTML = '<p class="vazio">Carregando…</p>';
    const {fs, db} = await fb();
    let l = [];
    try { const s = await fs.getDocs(fs.query(fs.collection(db, 'pm_campos'), fs.where('relatoPublico', '==', true), fs.limit(100))); l = s.docs.map(x => ({id: x.id, ...x.data()})); } catch (e) { console.warn(e); }
    l.sort((a, b) => ((b.criado && b.criado.seconds) || 0) - ((a.criado && a.criado.seconds) || 0));
    el.innerHTML = `<p class="meta" style="margin-bottom:12px">Relatos de professores sobre trabalhos de campo, para inspirar outras turmas. Use como ideia, não como regra.</p>` +
      (l.length ? l.map(c => `<div class="caixa"><h3>${esc(c.titulo)}</h3><p class="meta">${esc(c.prof)} · ${esc(c.turma)} · ${esc(c.escolaNome)}${c.tema ? ' · ' + esc(c.tema) : ''}</p><p class="texto">${esc(c.relato)}</p></div>`).join('') : '<p class="vazio">Ainda não há relatos. Quando um professor compartilhar o seu, ele aparece aqui.</p>');
  }
}

/* ---------- arranque ---------- */
(async () => {
  S.d = await dados();
  lerCampo();
  const t = new URLSearchParams(location.search).get('turma');
  if (t) { try { const c = await entraTurma(t); toast('Você entrou na turma ' + c.turma + '. Toque em Registrar.'); } catch (e) { toast('Código de turma não encontrado.'); } history.replaceState(null, '', location.pathname + location.hash); }
  desenhaEscolas();
  await carregaBase();
  carregaRegistros();
  esvaziaFila();
  if (location.hash === '#registrar') abreRegistrar();
})();
