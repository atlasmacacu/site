/* Participa, Macacu! — painel da equipe do Atlas (moderação, demandas, contatos, dados abertos) */
import {fb, usuario, entrarGoogle, sair, ehEquipe, msgErro, dados, $, $$, esc, quando, distancia, STATUS, DEMANDA, ico, carinha, logo} from './comum.js?v=2';

$('#logo').innerHTML = logo();
const E = $('#eq');
let D = null, aba = 'mod', U = null;
const toast = t => { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 3200); };
const abreModal = h => { const m = $('#modal'); m.innerHTML = `<div class="modal-caixa">${h}</div>`; m.hidden = false; m.onclick = e => { if (e.target === m) m.hidden = true; }; };
const fechaModal = () => $('#modal').hidden = true;
const ts = x => (x && x.seconds) || 0;
const dataInput = t => { const d = t && t.toDate ? t.toDate() : null; return d ? d.toISOString().slice(0, 10) : ''; };

async function inicio() {
  D = await dados();
  U = await usuario();
  if (!ehEquipe(U)) {
    E.innerHTML = `<div class="caixa" style="max-width:460px;margin:40px auto;text-align:center"><h1 class="tela-tit">Painel da equipe</h1><p class="meta">Moderação, demandas e encaminhamentos do Participa, Macacu!. Entre com a conta da equipe do Atlas.</p>
      <button class="bt bt-esc" type="button" id="ent">Entrar com Google</button><p class="erro" id="er">${U && !U.isAnonymous ? 'Esta conta não faz parte da equipe.' : ''}</p></div>`;
    $('#ent').onclick = async () => { try { if (U && !U.isAnonymous) await sair(); await entrarGoogle(); inicio(); } catch (e) { $('#er').textContent = msgErro(e); } };
    return;
  }
  tela();
  const h = location.hash.match(/^#r=([\w-]+)/); if (h) editaRegistro(h[1]);
}
function tela() {
  const abas = [['mod', 'Moderação'], ['pub', 'Publicados'], ['dem', 'Demandas'], ['con', 'Contatos'], ['dad', 'Dados abertos']];
  E.innerHTML = `<h1 class="tela-tit">Painel da equipe</h1><p class="tela-sub">${esc(U.email)} · <button type="button" id="sai" style="border:0;background:none;color:var(--verde2);font-weight:800;text-decoration:underline">sair</button></p>
    <div class="abas" role="tablist">${abas.map(([k, t]) => `<button type="button" role="tab" data-aba="${k}" aria-selected="${k === aba}">${t}</button>`).join('')}</div><div id="corpo"></div>`;
  $('#sai').onclick = async () => { await sair(); inicio(); };
  $$('[data-aba]').forEach(b => b.onclick = () => { aba = b.dataset.aba; tela(); });
  ({mod: moderacao, pub: publicados, dem: demandas, con: contatos, dad: abertos})[aba]();
}

/* ---------- moderação ---------- */
let filtroOrigem = 'campo';
async function moderacao() {
  const c = $('#corpo'); c.innerHTML = '<p class="vazio">Carregando…</p>';
  const {fs, db} = await fb();
  const s = await fs.getDocs(fs.query(fs.collection(db, 'pm_registros'), fs.where('status', 'in', ['pendente', 'revisado']), fs.limit(500)));
  const todos = s.docs.map(d => ({id: d.id, ...d.data()}));
  const ds = await fs.getDocs(fs.query(fs.collection(db, 'pm_demandas'), fs.limit(1000)));
  const dems = ds.docs.map(d => ({id: d.id, ...d.data()}));
  const nC = todos.filter(r => r.origem === 'campo').length, nM = todos.length - nC;
  const lista = todos.filter(r => r.origem === filtroOrigem).sort((a, b) => ts(a.criado) - ts(b.criado));
  c.innerHTML = `<div class="seg" style="display:inline-flex;margin-bottom:12px"><button type="button" data-o="campo" aria-pressed="${filtroOrigem === 'campo'}">Escolas (${nC})</button><button type="button" data-o="comunidade" aria-pressed="${filtroOrigem === 'comunidade'}">Comunidade (${nM})</button></div>
    <div id="fila">${lista.length ? '' : '<p class="vazio">Nada para moderar aqui. 🎉</p>'.replace(' 🎉', '')}</div>`;
  $$('[data-o]').forEach(b => b.onclick = () => { filtroOrigem = b.dataset.o; moderacao(); });
  const f = $('#fila');
  for (const r of lista) {
    const k = D.cat[r.cat] || D.cat.outro, se = D.sen[r.sent];
    const perto = dems.filter(d => d.cat === r.cat && d.lat && distancia(d, r) < 300 && !['resolvida', 'nao'].includes(d.status)).sort((a, b) => distancia(a, r) - distancia(b, r)).slice(0, 3);
    const el = document.createElement('div'); el.className = 'caixa';
    el.innerHTML = `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="etq etq-cat" style="background:${k.cor}">${ico(k.id)}${esc(k.nome)}</span>
      <span class="etq ${r.polo === '-' ? 'etq-neg' : 'etq-pos'}">${r.polo === '-' ? 'Precisa melhorar' : 'Positivo'}</span>${se ? `<span class="etq">${carinha(se.id, se.cor, 18)}${esc(se.nome)}</span>` : ''}
      <span class="chip-st st-${r.status}">${STATUS[r.status]}</span></div>
      <div class="foto-vazia mod-foto" style="height:180px" data-foto>Carregando foto…</div>
      ${r.texto ? `<p class="texto">${esc(r.texto)}</p>` : ''}
      <p class="meta">${r.origem === 'campo' ? `Turma ${esc(r.turma)} · ${esc(r.escolaNome)} · código ${esc(r.campo)}` : `Comunidade${r.apelido ? ' · ' + esc(r.apelido) : ''}`} · ${quando(r.criado)} · <a href="https://www.google.com/maps?q=${r.lat},${r.lon}" target="_blank" rel="noopener">ver o local</a></p>
      <div class="linha-acoes"><button class="bt bt-esc" type="button" data-a="pub">${ico('ok')}Publicar</button>
        ${r.polo === '-' ? `<button class="bt" type="button" data-a="nova">Publicar e criar demanda</button>` : ''}
        <button class="bt bt-leve" type="button" data-a="ajuste">Pedir ajuste</button><button class="bt bt-leve" type="button" data-a="recusa">Não publicar</button><button class="bt bt-leve" type="button" data-a="editar">Editar ou excluir</button></div>
      ${perto.length ? `<div class="parecido"><b>Demandas parecidas por perto</b>${perto.map(d => `<div style="display:flex;gap:8px;align-items:center;margin-top:8px"><span style="flex:1;font-size:14px">${esc(d.titulo || 'Demanda')} · ${Math.round(distancia(d, r))} m · ${(d.registros || []).length} registro(s)</span><button class="bt bt-leve" type="button" data-junta="${d.id}">Publicar e juntar</button></div>`).join('')}</div>` : ''}`;
    f.appendChild(el);
    fs.getDoc(fs.doc(db, 'pm_fotos', r.id)).then(x => { const p = el.querySelector('[data-foto]'); if (x.exists()) p.outerHTML = `<img class="mod-foto" src="${x.data().img}" alt="">`; else p.textContent = 'Sem foto'; }).catch(() => {});
    const publica = async extra => { await fs.updateDoc(fs.doc(db, 'pm_registros', r.id), {status: 'publicado', motivo: '', moderadoPor: U.email, moderadoEm: fs.serverTimestamp(), ...extra}); };
    el.querySelector('[data-a=pub]').onclick = async () => { try { await publica({}); el.remove(); toast('Publicado.'); } catch (e) { toast(msgErro(e)); } };
    const bn = el.querySelector('[data-a=nova]');
    bn && (bn.onclick = async () => {
      try {
        const ref = fs.doc(fs.collection(db, 'pm_demandas'));
        const lote = fs.writeBatch(db);
        lote.set(ref, {titulo: k.nome + (r.escolaNome ? ' · perto de ' + r.escolaNome : ''), cat: r.cat, lat: r.lat, lon: r.lon, registros: [r.id], descricao: r.texto || '', status: 'nova', orgao: '', contato: '', canal: '', protocolo: '', devolutiva: '', historico: [{em: new Date().toISOString(), por: U.email, texto: 'Demanda criada a partir de um registro.'}], criado: fs.serverTimestamp(), atualizado: fs.serverTimestamp()});
        lote.update(fs.doc(db, 'pm_registros', r.id), {status: 'publicado', motivo: '', demanda: ref.id, moderadoPor: U.email, moderadoEm: fs.serverTimestamp()});
        await lote.commit(); el.remove(); toast('Publicado e demanda criada.');
      } catch (e) { toast(msgErro(e)); }
    });
    el.querySelectorAll('[data-junta]').forEach(b => b.onclick = async () => {
      try {
        const lote = fs.writeBatch(db);
        lote.update(fs.doc(db, 'pm_demandas', b.dataset.junta), {registros: fs.arrayUnion(r.id), atualizado: fs.serverTimestamp()});
        lote.update(fs.doc(db, 'pm_registros', r.id), {status: 'publicado', motivo: '', demanda: b.dataset.junta, moderadoPor: U.email, moderadoEm: fs.serverTimestamp()});
        await lote.commit(); el.remove(); toast('Publicado e juntado à demanda.');
      } catch (e) { toast(msgErro(e)); }
    });
    const motivo = (st, tit) => abreModal(`<h2>${tit}</h2><label class="campo" for="mm">Motivo (aparece para quem registrou)</label><select class="inp" id="mms"><option>Aparecem pessoas ou placas de carro na foto.</option><option>A foto não mostra o que foi descrito.</option><option>O ponto no mapa parece estar no lugar errado.</option><option>Registro repetido: apoie o registro que já existe.</option><option>Conteúdo fora das regras do projeto.</option><option value="">Outro (escrever abaixo)</option></select><textarea class="inp" id="mm" rows="3" style="margin-top:8px" maxlength="300"></textarea><div class="linha-acoes"><button class="bt bt-leve" type="button" id="mc">Cancelar</button><button class="bt bt-esc" type="button" id="mo" style="flex:1">Confirmar</button></div>`) || (() => {
      $('#mc').onclick = fechaModal;
      $('#mo').onclick = async () => { const t = $('#mm').value.trim() || $('#mms').value; try { await fs.updateDoc(fs.doc(db, 'pm_registros', r.id), {status: st, motivo: t, moderadoPor: U.email, moderadoEm: fs.serverTimestamp()}); fechaModal(); el.remove(); toast('Feito.'); } catch (e) { toast(msgErro(e)); } };
    })();
    el.querySelector('[data-a=ajuste]').onclick = () => motivo('ajuste', 'Pedir ajuste');
    el.querySelector('[data-a=recusa]').onclick = () => motivo('recusado', 'Não publicar');
    el.querySelector('[data-a=editar]').onclick = () => editaRegistro(r.id);
  }
}


/* ---------- publicados: editar o que já está no mapa ---------- */
let buscaPub = '', catPub = '';
async function publicados() {
  const c = $('#corpo'); c.innerHTML = '<p class="vazio">Carregando…</p>';
  const {fs, db} = await fb();
  const s = await fs.getDocs(fs.query(fs.collection(db, 'pm_registros'), fs.where('status', 'in', ['publicado', 'ajuste', 'recusado', 'oculto']), fs.limit(3000)));
  const todos = s.docs.map(d => ({id: d.id, ...d.data()})).sort((a, b) => ts(b.criado) - ts(a.criado));
  const sem = x => String(x || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  c.innerHTML = `<p class="meta" style="margin-bottom:10px">Registros já moderados. Toque em um para corrigir categoria, texto, ponto no mapa ou foto, ou para tirar do mapa.</p>
    <input class="inp" id="pBusca" placeholder="Procurar por texto, localidade, escola, turma ou apelido" value="${esc(buscaPub)}">
    <select class="inp" id="pCat" style="margin-top:8px"><option value="">Todas as categorias</option>${D.categorias.map(k => `<option value="${k.id}" ${k.id === catPub ? 'selected' : ''}>${esc(k.nome)}</option>`).join('')}</select>
    <div id="pLista" style="margin-top:12px"></div>`;
  const desenha = () => {
    const q = sem(buscaPub);
    const l = todos.filter(r => (!catPub || r.cat === catPub) && (!q || sem([r.texto, r.loc, r.escolaNome, r.turma, r.apelido].join(' ')).includes(q))).slice(0, 200);
    $('#pLista').innerHTML = l.map(r => { const k = D.cat[r.cat] || D.cat.outro; return `<button type="button" class="item" data-r="${r.id}"><span class="item-mini" style="background:${k.cor}">${ico(k.id)}</span><span class="item-corpo"><b>${esc(k.nome)}${r.loc ? ' · ' + esc(r.loc) : ''}</b><span>${esc((r.texto || 'sem texto').slice(0, 80))} · ${quando(r.criado)}</span></span><span class="chip-st st-${r.status}">${STATUS[r.status] || r.status}</span></button>`; }).join('') || '<p class="vazio">Nenhum registro encontrado.</p>';
    $$('#pLista [data-r]').forEach(b => b.onclick = () => editaRegistro(b.dataset.r));
  };
  $('#pBusca').oninput = e => { buscaPub = e.target.value; desenha(); };
  $('#pCat').onchange = e => { catPub = e.target.value; desenha(); };
  desenha();
}
async function editaRegistro(id) {
  const {fs, db} = await fb();
  const sr = await fs.getDoc(fs.doc(db, 'pm_registros', id));
  if (!sr.exists()) { toast('Registro não encontrado.'); return; }
  const r = sr.data();
  let foto = null; try { const f = await fs.getDoc(fs.doc(db, 'pm_fotos', id)); if (f.exists()) foto = f.data().img; } catch (e) {}
  let dems = []; try { dems = (await fs.getDocs(fs.collection(db, 'pm_demandas'))).docs.map(d => ({id: d.id, ...d.data()})); } catch (e) {}
  const opt = (v, t, at) => `<option value="${v}" ${v === at ? 'selected' : ''}>${esc(t)}</option>`;
  abreModal(`<h2>Editar registro</h2>
    <p class="meta">${r.origem === 'campo' ? `Turma ${esc(r.turma)} · ${esc(r.escolaNome)}` : `Comunidade${r.apelido ? ' · ' + esc(r.apelido) : ''}`} · ${quando(r.criado)} · ${r.apoios || 0} apoio(s)</p>
    ${foto ? `<img class="mod-foto" src="${foto}" alt=""><label class="campo" style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="eSemFoto" style="width:22px;height:22px">Apagar a foto (por exemplo, se aparecer rosto ou placa)</label>` : '<p class="dica">Sem foto.</p>'}
    <label class="campo" for="eSt">Situação</label><select class="inp" id="eSt">${opt('publicado', 'Publicado no mapa', r.status)}${opt('oculto', 'Tirar do mapa (ocultar)', r.status)}${opt('ajuste', 'Pedir ajuste a quem registrou', r.status)}${opt('recusado', 'Não publicar', r.status)}</select>
    <label class="campo" for="eMot">Motivo (aparece para quem registrou, se não estiver publicado)</label><input class="inp" id="eMot" maxlength="300" value="${esc(r.motivo || '')}">
    <div class="grade2"><div><label class="campo" for="eCat">Categoria</label><select class="inp" id="eCat">${D.categorias.map(k => opt(k.id, k.nome, r.cat)).join('')}</select></div>
      <div><label class="campo" for="ePolo">O ponto é</label><select class="inp" id="ePolo">${opt('+', 'Positivo', r.polo)}${opt('-', 'Precisa melhorar', r.polo)}</select></div>
      <div><label class="campo" for="eSen">Sentimento</label><select class="inp" id="eSen">${D.sentimentos.map(k => opt(k.id, k.nome, r.sent)).join('')}</select></div>
      <div><label class="campo" for="eLoc">Localidade</label><input class="inp" id="eLoc" value="${esc(r.loc || '')}" maxlength="60"></div></div>
    <label class="campo" for="eTxt">Texto</label><textarea class="inp" id="eTxt" rows="3" maxlength="600">${esc(r.texto || '')}</textarea>
    ${r.origem !== 'campo' ? `<label class="campo" for="eApe">Apelido</label><input class="inp" id="eApe" maxlength="30" value="${esc(r.apelido || '')}">` : ''}
    <div class="grade2"><div><label class="campo" for="eLat">Latitude</label><input class="inp" id="eLat" inputmode="decimal" value="${r.lat}"></div><div><label class="campo" for="eLon">Longitude</label><input class="inp" id="eLon" inputmode="decimal" value="${r.lon}"></div></div>
    <p class="dica">Para mover o ponto, cole as coordenadas do Google Maps (ex.: -22.46550, -42.65250) no campo Latitude. <a href="https://www.google.com/maps?q=${r.lat},${r.lon}" target="_blank" rel="noopener">Ver o ponto atual</a></p>
    <label class="campo" for="eDem">Demanda</label><select class="inp" id="eDem"><option value="">Nenhuma</option>${dems.map(d => opt(d.id, d.titulo || d.id, r.demanda || '')).join('')}</select>
    <p class="erro" id="eErro"></p>
    <div class="linha-acoes"><a class="bt bt-leve" href="./#r=${id}" target="_blank" rel="noopener">${ico('mapa')}Ver no mapa</a><button class="bt bt-leve" type="button" id="eF">Cancelar</button><button class="bt bt-pri" type="button" id="eSalva" style="flex:1">Salvar</button></div>
    <div class="caixa" style="margin-top:16px;border-color:#e8b8a0"><b>Excluir de vez</b><p class="dica">Apaga o registro, a foto e os apoios. Não dá para desfazer. Para só tirar do mapa, use a situação "Tirar do mapa (ocultar)".</p><button class="bt bt-leve" type="button" id="eDel" style="color:#9a3412;border-color:#e8b8a0">Excluir registro</button></div>`);
  $('#eDel').onclick = async () => {
    if (!confirm('Excluir este registro de vez? A foto e os apoios também serão apagados e não dá para desfazer.')) return;
    try {
      const ap = await fs.getDocs(fs.collection(db, 'pm_registros', id, 'apoios'));
      const lote = fs.writeBatch(db);
      ap.docs.forEach(d => lote.delete(fs.doc(db, 'pm_registros', id, 'apoios', d.id)));
      lote.delete(fs.doc(db, 'pm_fotos', id));
      if (r.demanda && dems.some(d => d.id === r.demanda)) lote.update(fs.doc(db, 'pm_demandas', r.demanda), {registros: (dems.find(d => d.id === r.demanda).registros || []).filter(x => x !== id), atualizado: fs.serverTimestamp()});
      lote.delete(fs.doc(db, 'pm_registros', id));
      await lote.commit();
      fechaModal(); history.replaceState(null, '', location.pathname); toast('Registro excluído.');
      if (aba === 'pub') publicados(); else if (aba === 'mod') moderacao();
    } catch (e) { $('#eErro').textContent = msgErro(e); }
  };
  $('#eLat').oninput = e => { const m = e.target.value.match(/(-?\d+[.,]\d+)\s*[,;\s]\s*(-?\d+[.,]\d+)/); if (m) { e.target.value = m[1].replace(',', '.'); $('#eLon').value = m[2].replace(',', '.'); } };
  $('#eF').onclick = () => { fechaModal(); history.replaceState(null, '', location.pathname); };
  $('#eSalva').onclick = async () => {
    const lat = parseFloat($('#eLat').value.replace(',', '.')), lon = parseFloat($('#eLon').value.replace(',', '.'));
    if (!(lat > -23 && lat < -22 && lon > -43.2 && lon < -42.3)) return $('#eErro').textContent = 'Coordenadas fora de Cachoeiras de Macacu.';
    const novaDem = $('#eDem').value || null, antDem = r.demanda || null;
    const v = {status: $('#eSt').value, motivo: $('#eMot').value.trim(), cat: $('#eCat').value, polo: $('#ePolo').value, sent: $('#eSen').value, loc: $('#eLoc').value.trim(), texto: $('#eTxt').value.trim(), lat, lon, demanda: novaDem, editadoPor: U.email, editadoEm: fs.serverTimestamp()};
    if ($('#eApe')) v.apelido = $('#eApe').value.trim();
    if ($('#eSemFoto') && $('#eSemFoto').checked) v.temFoto = false;
    try {
      const lote = fs.writeBatch(db);
      lote.update(fs.doc(db, 'pm_registros', id), v);
      if (novaDem !== antDem) {
        if (antDem && dems.some(d => d.id === antDem)) lote.update(fs.doc(db, 'pm_demandas', antDem), {registros: (dems.find(d => d.id === antDem).registros || []).filter(x => x !== id), atualizado: fs.serverTimestamp()});
        if (novaDem) lote.update(fs.doc(db, 'pm_demandas', novaDem), {registros: fs.arrayUnion(id), atualizado: fs.serverTimestamp()});
      }
      await lote.commit();
      if ($('#eSemFoto') && $('#eSemFoto').checked) await fs.deleteDoc(fs.doc(db, 'pm_fotos', id));
      fechaModal(); history.replaceState(null, '', location.pathname); toast('Registro atualizado.');
      if (aba === 'pub') publicados();
    } catch (e) { $('#eErro').textContent = msgErro(e); }
  };
}

/* ---------- demandas ---------- */
let filtroDem = 'abertas';
async function demandas() {
  const c = $('#corpo'); c.innerHTML = '<p class="vazio">Carregando…</p>';
  const {fs, db} = await fb();
  const s = await fs.getDocs(fs.query(fs.collection(db, 'pm_demandas'), fs.limit(1000)));
  const todas = s.docs.map(d => ({id: d.id, ...d.data()}));
  const agora = Date.now();
  const atrasada = d => d.prazo && d.prazo.toDate && d.prazo.toDate().getTime() < agora && ['encaminhada', 'aguardando'].includes(d.status);
  const grupos = {abertas: d => !['resolvida', 'nao'].includes(d.status), atrasadas: atrasada, nova: d => d.status === 'nova', encaminhadas: d => ['encaminhada', 'aguardando'].includes(d.status), fechadas: d => ['resolvida', 'nao'].includes(d.status)};
  const nomes = {abertas: 'Abertas', atrasadas: 'Prazo vencido', nova: 'Só internas', encaminhadas: 'Aguardando resposta', fechadas: 'Encerradas'};
  const lista = todas.filter(grupos[filtroDem]).sort((a, b) => ts(b.atualizado) - ts(a.atualizado));
  c.innerHTML = `<p class="meta" style="margin-bottom:10px">Demandas são um acompanhamento interno da equipe: registros parecidos reunidos para estudo e para as atividades nas escolas. Encaminhar a um órgão é uma escolha da equipe, nunca uma obrigação, e nada disso aparece para o público.</p><div class="etiquetas" style="margin-bottom:12px">${Object.keys(grupos).map(k => `<button type="button" class="etq" data-g="${k}" style="border:2px solid ${k === filtroDem ? '#14231b' : 'transparent'}">${nomes[k]} (${todas.filter(grupos[k]).length})</button>`).join('')}</div>
    <div class="dem-col">${lista.map(d => { const k = D.cat[d.cat] || D.cat.outro; return `<button type="button" class="item" data-d="${d.id}"><span class="item-mini" style="background:${k.cor}">${ico(k.id)}</span><span class="item-corpo"><b>${esc(d.titulo || k.nome)}</b><span>${(d.registros || []).length} registro(s)${d.orgao ? ' · ' + esc(d.orgao) : ''}${d.prazo ? ' · prazo ' + quando(d.prazo) : ''}</span></span>${atrasada(d) ? '<span class="alerta">atrasada</span>' : `<span class="chip-st">${DEMANDA[d.status] || d.status}</span>`}</button>`; }).join('') || '<p class="vazio">Nenhuma demanda neste grupo.</p>'}</div>`;
  $$('[data-g]').forEach(b => b.onclick = () => { filtroDem = b.dataset.g; demandas(); });
  $$('[data-d]').forEach(b => b.onclick = () => editaDemanda(todas.find(x => x.id === b.dataset.d)));
}
async function editaDemanda(d) {
  const {fs, db} = await fb();
  let cont = [];
  try { cont = (await fs.getDocs(fs.collection(db, 'pm_contatos'))).docs.map(x => ({id: x.id, ...x.data()})); } catch (e) {}
  const sug = cont.filter(x => (x.cats || []).includes(d.cat));
  const regs = [];
  for (const id of (d.registros || [])) { try { const s = await fs.getDoc(fs.doc(db, 'pm_registros', id)); s.exists() && regs.push({id, ...s.data()}); } catch (e) {} }
  const apoios = regs.reduce((t, r) => t + (r.apoios || 0), 0);
  const k = D.cat[d.cat] || D.cat.outro;
  abreModal(`<h2>${esc(d.titulo || k.nome)}</h2>
    <p class="meta">${regs.length} registro(s) · ${apoios} apoio(s) · <a href="https://www.google.com/maps?q=${d.lat},${d.lon}" target="_blank" rel="noopener">ver o local</a></p>
    <details class="resp" style="margin-top:8px"><summary>Quem resolve: ${esc(k.quem)}</summary><div class="resp-corpo">${esc(k.responsabilidade)}<br><br><b>Como encaminhar:</b> ${esc(k.encaminhamento)}</div></details>
    <label class="campo" for="dTit">Título</label><input class="inp" id="dTit" value="${esc(d.titulo || '')}" maxlength="120">
    <label class="campo" for="dDesc">Descrição para o órgão</label><textarea class="inp" id="dDesc" rows="3" maxlength="1500">${esc(d.descricao || '')}</textarea>
    <label class="campo" for="dEnd">Endereço ou referência</label><input class="inp" id="dEnd" value="${esc(d.endereco || '')}" maxlength="160">
    <label class="campo" for="dOrg">Órgão responsável</label>
    <input class="inp" id="dOrg" list="orgs" value="${esc(d.orgao || '')}" maxlength="120"><datalist id="orgs">${cont.map(x => `<option value="${esc(x.orgao + (x.setor ? ' – ' + x.setor : ''))}">`).join('')}</datalist>
    ${sug.length ? `<div class="etiquetas">${sug.map(x => `<button type="button" class="etq" data-sug="${x.id}">${esc(x.orgao)}${x.setor ? ' – ' + esc(x.setor) : ''}</button>`).join('')}</div>` : '<p class="dica">Cadastre órgãos em Contatos para receber sugestões por categoria.</p>'}
    <label class="campo" for="dCon">Contato (pessoa, e-mail, telefone)</label><input class="inp" id="dCon" value="${esc(d.contato || '')}" maxlength="200">
    <div class="grade2"><div><label class="campo" for="dCanal">Canal</label><select class="inp" id="dCanal">${['', 'Ouvidoria (Fala.BR)', 'Ofício', 'E-mail', 'Telefone', 'Presencial', 'Conselho municipal'].map(o => `<option ${o === d.canal ? 'selected' : ''}>${o}</option>`).join('')}</select></div>
      <div><label class="campo" for="dProt">Protocolo</label><input class="inp" id="dProt" value="${esc(d.protocolo || '')}" maxlength="60"></div>
      <div><label class="campo" for="dEnc">Encaminhada em</label><input class="inp" type="date" id="dEnc" value="${dataInput(d.encaminhadoEm)}"></div>
      <div><label class="campo" for="dPrazo">Prazo de resposta</label><input class="inp" type="date" id="dPrazo" value="${dataInput(d.prazo)}"></div></div>
    <label class="campo" for="dSt">Situação</label><select class="inp" id="dSt">${Object.entries(DEMANDA).map(([v, t]) => `<option value="${v}" ${v === (d.status || 'nova') ? 'selected' : ''}>${t}</option>`).join('')}</select>
    <label class="campo" for="dDev">Devolutiva pública (aparece para quem registrou e no mapa)</label><textarea class="inp" id="dDev" rows="3" maxlength="1500">${esc(d.devolutiva || '')}</textarea>
    <label class="campo" for="dNota">Anotação interna (vai para o histórico)</label><input class="inp" id="dNota" maxlength="300">
    ${(d.historico || []).length ? `<details style="margin-top:10px"><summary class="meta">Histórico (${d.historico.length})</summary><ol class="tempo">${d.historico.slice().reverse().map(h => `<li class="feito"><b>${esc(h.texto)}</b><span class="meta">${new Date(h.em).toLocaleString('pt-BR')} · ${esc(h.por)}</span></li>`).join('')}</ol></details>` : ''}
    <p class="erro" id="dErro"></p>
    <div class="linha-acoes"><a class="bt bt-leve" href="imprimir.html?d=${d.id}" target="_blank" rel="noopener">${ico('imprimir')}Ficha de encaminhamento</a><button class="bt bt-leve" type="button" id="dFecha">Fechar</button><button class="bt bt-pri" type="button" id="dSalva" style="flex:1">Salvar</button></div>`);
  $$('[data-sug]').forEach(b => b.onclick = () => { const x = cont.find(c => c.id === b.dataset.sug); $('#dOrg').value = x.orgao + (x.setor ? ' – ' + x.setor : ''); $('#dCon').value = [x.responsavel, x.email, x.telefone].filter(Boolean).join(' · '); if (x.canal) $('#dCanal').value = x.canal; });
  $('#dSt').onchange = e => { if (['encaminhada', 'aguardando'].includes(e.target.value)) { if (!$('#dEnc').value) $('#dEnc').value = new Date().toISOString().slice(0, 10); if (!$('#dPrazo').value) { const p = new Date($('#dEnc').value + 'T12:00'); p.setDate(p.getDate() + 30); $('#dPrazo').value = p.toISOString().slice(0, 10); } } };
  $('#dFecha').onclick = fechaModal;
  $('#dSalva').onclick = async () => {
    const st = $('#dSt').value, hist = (d.historico || []).slice();
    if (st !== (d.status || 'nova')) hist.push({em: new Date().toISOString(), por: U.email, texto: 'Situação: ' + DEMANDA[st]});
    if ($('#dNota').value.trim()) hist.push({em: new Date().toISOString(), por: U.email, texto: $('#dNota').value.trim()});
    const dt = v => v ? fs.Timestamp.fromDate(new Date(v + 'T12:00')) : null;
    try {
      await fs.updateDoc(fs.doc(db, 'pm_demandas', d.id), {titulo: $('#dTit').value.trim(), descricao: $('#dDesc').value.trim(), endereco: $('#dEnd').value.trim(), orgao: $('#dOrg').value.trim(), contato: $('#dCon').value.trim(), canal: $('#dCanal').value, protocolo: $('#dProt').value.trim(), encaminhadoEm: dt($('#dEnc').value), prazo: dt($('#dPrazo').value), status: st, devolutiva: $('#dDev').value.trim(), historico: hist.slice(-80), atualizado: fs.serverTimestamp()});
      fechaModal(); toast('Demanda salva.'); demandas();
    } catch (e) { $('#dErro').textContent = msgErro(e); }
  };
}

/* ---------- contatos ---------- */
async function contatos() {
  const c = $('#corpo'); c.innerHTML = '<p class="vazio">Carregando…</p>';
  const {fs, db} = await fb();
  const l = (await fs.getDocs(fs.collection(db, 'pm_contatos'))).docs.map(x => ({id: x.id, ...x.data()})).sort((a, b) => a.orgao.localeCompare(b.orgao, 'pt'));
  c.innerHTML = `<p class="meta" style="margin-bottom:12px">Agenda dos órgãos que recebem as demandas. Mudou o contato? Atualize aqui e ele passa a valer para os próximos encaminhamentos.</p>
    <div class="linha-acoes" style="margin-bottom:12px"><button class="bt bt-pri" type="button" id="cNovo">${ico('mais')}Novo contato</button></div>
    ${l.map(x => `<button type="button" class="item" data-c="${x.id}"><span class="item-corpo"><b>${esc(x.orgao)}${x.setor ? ' – ' + esc(x.setor) : ''}</b><span>${esc([x.responsavel, x.email, x.telefone, x.canal].filter(Boolean).join(' · '))}<br>${(x.cats || []).map(k => esc((D.cat[k] || {}).nome || k)).join(', ')}</span></span></button>`).join('') || '<p class="vazio">Nenhum contato cadastrado.</p>'}`;
  $('#cNovo').onclick = () => editaContato({});
  $$('[data-c]').forEach(b => b.onclick = () => editaContato(l.find(x => x.id === b.dataset.c)));
}
function editaContato(x) {
  abreModal(`<h2>${x.id ? 'Editar contato' : 'Novo contato'}</h2>
    <label class="campo" for="kO">Órgão</label><input class="inp" id="kO" value="${esc(x.orgao || '')}" placeholder="Ex.: Secretaria Municipal do Ambiente">
    <label class="campo" for="kS">Setor</label><input class="inp" id="kS" value="${esc(x.setor || '')}" placeholder="Ex.: Fiscalização">
    <label class="campo" for="kR">Responsável</label><input class="inp" id="kR" value="${esc(x.responsavel || '')}">
    <div class="grade2"><div><label class="campo" for="kE">E-mail</label><input class="inp" id="kE" type="email" value="${esc(x.email || '')}"></div><div><label class="campo" for="kT">Telefone</label><input class="inp" id="kT" value="${esc(x.telefone || '')}"></div></div>
    <label class="campo" for="kC">Canal preferido</label><select class="inp" id="kC">${['', 'Ouvidoria (Fala.BR)', 'Ofício', 'E-mail', 'Telefone', 'Presencial', 'Conselho municipal'].map(o => `<option ${o === x.canal ? 'selected' : ''}>${o}</option>`).join('')}</select>
    <label class="campo">Categorias que este órgão recebe</label><div class="etiquetas">${D.categorias.map(k => `<label class="etq" style="cursor:pointer"><input type="checkbox" value="${k.id}" ${(x.cats || []).includes(k.id) ? 'checked' : ''}> ${esc(k.nome)}</label>`).join('')}</div>
    <label class="campo" for="kN">Observações</label><textarea class="inp" id="kN" rows="2">${esc(x.obs || '')}</textarea>
    <p class="erro" id="kErro"></p>
    <div class="linha-acoes">${x.id ? '<button class="bt bt-leve" type="button" id="kDel">Excluir</button>' : ''}<button class="bt bt-leve" type="button" id="kF">Cancelar</button><button class="bt bt-pri" type="button" id="kSalva" style="flex:1">Salvar</button></div>`);
  $('#kF').onclick = fechaModal;
  $('#kSalva').onclick = async () => {
    const {fs, db} = await fb();
    const v = {orgao: $('#kO').value.trim(), setor: $('#kS').value.trim(), responsavel: $('#kR').value.trim(), email: $('#kE').value.trim(), telefone: $('#kT').value.trim(), canal: $('#kC').value, cats: $$('#modal input[type=checkbox]:checked').map(i => i.value), obs: $('#kN').value.trim(), atualizado: fs.serverTimestamp()};
    if (!v.orgao) return $('#kErro').textContent = 'Informe o órgão.';
    try { if (x.id) await fs.setDoc(fs.doc(db, 'pm_contatos', x.id), v); else await fs.addDoc(fs.collection(db, 'pm_contatos'), v); fechaModal(); contatos(); } catch (e) { $('#kErro').textContent = msgErro(e); }
  };
  const kd = $('#kDel'); kd && (kd.onclick = async () => { if (!confirm('Excluir este contato?')) return; const {fs, db} = await fb(); await fs.deleteDoc(fs.doc(db, 'pm_contatos', x.id)); fechaModal(); contatos(); });
}

/* ---------- dados abertos ---------- */
async function abertos() {
  const c = $('#corpo'); c.innerHTML = '<p class="vazio">Carregando…</p>';
  const {fs, db} = await fb();
  const [r, dm, cp] = await Promise.all([fs.getDocs(fs.query(fs.collection(db, 'pm_registros'), fs.where('status', '==', 'publicado'), fs.limit(5000))), fs.getDocs(fs.collection(db, 'pm_demandas')), fs.getDocs(fs.collection(db, 'pm_campos'))]);
  const regs = r.docs.map(x => ({id: x.id, ...x.data()})), dems = dm.docs.map(x => x.data());
  c.innerHTML = `<div class="numeros"><div class="num"><b>${regs.length}</b><span>registros publicados</span></div><div class="num"><b>${cp.size}</b><span>trabalhos de campo criados</span></div>
    <div class="num"><b>${dems.length}</b><span>demandas</span></div><div class="num"><b>${dems.filter(d => d.status === 'resolvida').length}</b><span>resolvidas</span></div></div>
    <div class="caixa" style="margin-top:12px"><h3>Baixar os dados abertos</h3><p class="meta">Registros publicados, sem nenhum dado de quem registrou: data, ponto, categoria, se é positivo, sentimento, texto, origem, escola e turma, apoios e demanda.</p>
    <button class="bt bt-esc" type="button" id="csv">Baixar planilha (CSV)</button></div>`;
  $('#csv').onclick = () => {
    const col = ['id', 'data', 'lat', 'lon', 'categoria', 'polo', 'sentimento', 'texto', 'origem', 'localidade', 'escola_inep', 'escola', 'turma', 'apoios', 'demanda'];
    const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const linhas = regs.map(x => [x.id, x.criado && x.criado.toDate ? x.criado.toDate().toISOString().slice(0, 10) : '', x.lat, x.lon, (D.cat[x.cat] || {}).nome || x.cat, x.polo === '+' ? 'positivo' : 'precisa melhorar', (D.sen[x.sent] || {}).nome || '', x.texto, x.origem, x.loc || '', x.escola || '', x.escolaNome || '', x.turma || '', x.apoios || 0, x.demanda || ''].map(q).join(','));
    const blob = new Blob(['﻿' + col.join(',') + '\n' + linhas.join('\n')], {type: 'text/csv'});
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'participa-macacu-registros.csv'; a.click();
  };
}

inicio().catch(e => { console.error(e); E.innerHTML = `<p class="vazio">${msgErro(e)}</p>`; });
