/* Atlas Macacu — site estático (GitHub Pages)
   O conteúdo vem de data/*.json. Se em data/config.json houver o link CSV de uma aba
   da planilha publicada no Google Sheets, essa aba substitui o JSON correspondente. */
{
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(3, '0');
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const TOTAL = 108;

const PARTES = {
  abertura: {nome: 'Abertura', cor: 'var(--laranja)'},
  apresentacao: {nome: 'Apresentação', cor: 'var(--laranja)'},
  historia: {nome: 'História', cor: 'var(--azul)'},
  patrimonios: {nome: 'Patrimônios municipais', cor: 'var(--verde)'},
  formacao: {nome: 'Formação socioespacial', cor: 'var(--ouro)'},
  consideracoes: {nome: 'Considerações finais', cor: 'var(--lima)'}
};
const COR_TEMA = {'História': 'var(--azul)', 'Patrimônios': 'var(--verde)', 'Formação socioespacial': 'var(--ouro)', 'Apresentação': 'var(--laranja)'};

const S = {
  cfg: {}, caps: [], mapas: [], jogos: [], eventos: [], faq: [], equipe: [], noticias: [], 
  atalhos: [], pibic: [], textos: {}, paginas: [], atividades: [], historicos: [], 
  busca: null, pagina: 1, filtro: 'Todos', lista: [], idx: 0
};

/* ---------- dados ---------- */
async function json(nome) {
  try { const r = await fetch('data/' + nome + '.json'); return r.ok ? await r.json() : []; } catch (e) { return []; }
}
function csv(txt) {
  const linhas = []; let campo = '', linha = [], aspas = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (aspas) { if (c === '"') { if (txt[i + 1] === '"') { campo += '"'; i++; } else aspas = false; } else campo += c; }
    else if (c === '"') aspas = true;
    else if (c === ',') { linha.push(campo); campo = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && txt[i + 1] === '\n') i++; linha.push(campo); linhas.push(linha); linha = []; campo = ''; }
    else campo += c;
  }
  if (campo || linha.length) { linha.push(campo); linhas.push(linha); }
  const cab = (linhas.shift() || []).map(h => norm(h).trim().replace(/\s+/g, '_'));
  return linhas.filter(l => l.some(x => x.trim())).map(l => Object.fromEntries(cab.map((h, i) => [h, (l[i] || '').trim()])));
}
// leitura da planilha: primeiro pelo script da planilha (Apps Script, sem a espera de minutos do Google), depois pelo endereço público
const paraCsv = linhas => linhas.map(l => l.map(c => '"' + String(c ?? '').replace(/"/g, '""') + '"').join(',')).join('\n');
let pedidoScript = null;
function lerScript() {
  const u = S.cfg.planilha_script;
  if (!u) return Promise.resolve(null);
  if (!pedidoScript) {
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 8000);
    pedidoScript = fetch(u + (u.includes('?') ? '&' : '?') + 't=' + Date.now(), {signal: ctrl.signal})
      .then(r => r.ok ? r.json() : null).then(d => (d && d.abas) || null).catch(() => null);
  }
  return pedidoScript;
}
async function aba(nome, reserva) {
  const sc = await lerScript();
  if (sc && Array.isArray(sc[nome])) { const d = csv(paraCsv(sc[nome])); return d.length ? d : reserva; }
  const id = S.cfg.planilha_id;
  const url = (S.cfg.planilha && S.cfg.planilha[nome]) ||
    (id ? `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(nome)}` : '');
  if (!url) return reserva;
  try {
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 8000);
    const r = await fetch(url, {signal: ctrl.signal}); if (!r.ok) throw 0; const d = csv(await r.text()); return d.length ? d : reserva;
  } catch (e) { return reserva; }
}
// junta a lista dos arquivos do site com a da planilha: a planilha preenche campos e acrescenta itens novos, mas não apaga nenhum
function mescla(base, extra, chave) {
  if (!Array.isArray(base)) return extra; if (!Array.isArray(extra) || !extra.length) return base;
  const l = base.map(x => ({...x})), idx = new Map(l.map((x, i) => [String(chave(x) || ''), i]));
  extra.forEach(x => {
    const k = String(chave(x) || '').trim(); if (!k) return;
    const cheio = Object.fromEntries(Object.entries(x).filter(([, v]) => String(v ?? '').trim() !== ''));
    if (idx.has(k)) Object.assign(l[idx.get(k)], cheio); else { idx.set(k, l.length); l.push(cheio); }
  });
  return l;
}
const driveId = v => (String(v || '').match(/[-\w]{25,}/) || [''])[0];
const img = v => { const id = /drive\.google\.com/.test(v || '') ? driveId(v) : ''; return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w800` : (v || ''); };
const tx = (k, padrao) => (S.textos[k] ?? padrao ?? '');
function md(t) {
  const inl = x => esc(x).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[(.+?)\]\((https?:[^)\s]+|mailto:[^)\s]+|#[\w-]+)\)/g, (m, a, u) => `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${a}</a>`);
  return String(t || '').replace(/\r/g, '').split(/\n\s*\n/).map(b => {
    b = b.trim(); if (!b) return '';
    const hm = b.match(/^(#{2,3}) /); if (hm) { const [h, ...r] = b.split('\n'); const n = hm[1].length; return `<h${n}>${inl(h.slice(n + 1))}</h${n}>` + (r.length ? md(r.join('\n')) : ''); }
    const ls = b.split('\n');
    if (ls.every(l => /^\[bot[aã]o:\s*.+?\]\(.+?\)$/i.test(l.trim()))) return '<p class="botoes">' + ls.map(l => { const m = l.trim().match(/^\[bot[aã]o:\s*(.+?)\]\((.+?)\)$/i); const u = m[2].trim(); const ok = /^(https?:|mailto:|#)/.test(u); return ok ? `<a class="bt" href="${esc(u)}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${esc(m[1])}</a>` : ''; }).join(' ') + '</p>';
    const im = b.trim().match(/^!\[(.*?)\]\((\S+?)\)$/);
    if (im) return `<figure class="fig-txt"><img src="${esc(img(im[2]))}" alt="${esc(im[1])}" loading="lazy">${im[1] ? `<figcaption>${esc(im[1])}</figcaption>` : ''}</figure>`;
    if (ls.every(l => /^- /.test(l))) return '<ul>' + ls.map(l => `<li>${inl(l.slice(2))}</li>`).join('') + '</ul>';
    return `<p>${ls.map(inl).join('<br>')}</p>`;
  }).join('');
}
function avatar(p) {
  const ini = String(p.nome || '?').split(/\s+/).filter(w => w.length > 2 || /^[A-ZÁÉÍÓÚ]/.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const f = img(p.foto);
  return f ? `<span class="av"><img src="${esc(f)}" alt="Foto de ${esc(p.nome)}" loading="lazy" onerror="this.parentNode.textContent='${esc(ini)}'"></span>` : `<span class="av" aria-hidden="true">${esc(ini)}</span>`;
}
function pessoa(p, extra) {
  return `<li class="pessoa">${avatar(p)}<div><b>${esc(p.nome)}</b>${extra || ''}<span>${esc(p.descricao || p.bio || '')}</span>
    ${p.lattes ? `<a class="lattes" href="${esc(p.lattes)}" target="_blank" rel="noopener">Currículo Lattes</a>` : ''}</div></li>`;
}
function slug(s) { return norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

function prepMapas(lista, locais) {
  const ids = new Set((locais || []).map(m => m.id));
  return lista.map(m => {
    const id = m.id || slug(m.titulo);
    const alta = driveId(m.drive_alta || m.drive_id || m.drive), redes = driveId(m.drive_redes);
    const local = ids.has(id);
    return {
      id, titulo: m.titulo, tema: m.tema || 'Outros', capitulo: m.capitulo || '', pagina: +m.pagina || 0, descricao: m.descricao || '', did: alta,
      mini: local ? `assets/mapas/mini/${id}.webp` : `https://drive.google.com/thumbnail?id=${redes || alta}&sz=w640`,
      social: local ? `assets/mapas/social/${id}.jpg` : (redes ? `https://drive.google.com/thumbnail?id=${redes}&sz=w2000` : `https://drive.google.com/thumbnail?id=${alta}&sz=w1920`),
      baixarRedes: local ? `assets/mapas/social/${id}.jpg` : (redes ? `https://drive.google.com/uc?export=download&id=${redes}` : `https://drive.google.com/thumbnail?id=${alta}&sz=w1920`),
      alta: alta ? `https://drive.google.com/uc?export=download&id=${alta}` : (S.cfg.pasta_mapas || '')
    };
  });
}

/* ---------- utilidades ---------- */
function aviso(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), 2400); }
function capDe(p) { return S.caps.find(c => p >= c.inicio && p <= c.fim) || S.caps[0]; }
function iso(d) { const m = String(d || '').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/); return m ? `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}` : String(d || '').trim(); }
function dataBR(d) { d = iso(d); const [a, m, dia] = String(d).split('-'); return dia ? `${dia}/${m}/${a}` : esc(d); }
function cartaoMapa(m) {
  return `<button class="cartao-mapa" data-mapa="${esc(m.id)}" style="--c:${COR_TEMA[m.tema] || 'var(--ink2)'}">
    <span class="moldura"><img src="${esc(m.mini)}" alt="Miniatura do mapa ${esc(m.titulo)}" loading="lazy" width="640" height="452"></span>
    <b>${esc(m.titulo)}</b><small>${esc(m.tema)}${m.pagina ? ' · pág. ' + m.pagina : ''}</small></button>`;
}

function cartaoMaterial(item, corFallback = 'var(--ouro)') {
  const f = img(item.imagem);
  const dl = item.arquivo_download || item.download || item.arquivo || item.link || '';
  const did = driveId(dl);
  const linkBaixar = did ? `https://drive.google.com/uc?export=download&id=${did}` : dl;
  return `
    <article class="cartao-mapa" style="--c:${corFallback}; cursor:default;">
      <span class="moldura">
        ${f ? `<img src="${esc(f)}" alt="${esc(item.titulo)}" loading="lazy" width="640" height="452">` : '<span style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--ink3);">Sem imagem</span>'}
      </span>
      <b style="font-size:1.05rem; margin-top:.4rem;">${esc(item.titulo)}</b>
      ${item.descricao ? `<p style="margin:.3rem 0 .8rem; font-size:.9rem; color:var(--ink2); line-height:1.4;">${esc(item.descricao)}</p>` : ''}
      ${linkBaixar ? `<a class="bt" href="${esc(linkBaixar)}" target="_blank" rel="noopener" style="display:inline-block; margin-top:auto; text-align:center;">Baixar arquivo</a>` : ''}
    </article>`;
}

/* ---------- render ---------- */
function aplicarTextos() {
  $$('[data-t]').forEach(e => { const v = tx(e.dataset.t); if (v) e.textContent = v; });
  $$('[data-tmd]').forEach(e => { const v = tx(e.dataset.tmd); if (v) e.innerHTML = md(v); });
  $$('[data-tph]').forEach(e => { const v = tx(e.dataset.tph); if (v) e.placeholder = v; });
  $$('[data-timg]').forEach(e => { const v = tx(e.dataset.timg); if (v) e.src = img(v); });
  if (tx('instagram')) $('#insta').href = tx('instagram');
}
function renderAtalhos() {
  const cor = {azul: 'var(--azul)', verde: 'var(--verde)', laranja: 'var(--laranja)', ouro: 'var(--ouro)', lima: 'var(--lima)'};
  const l = (S.atalhos || []).filter(a => a.titulo);
  if (!l.length) return;
  $('.atalhos').innerHTML = l.map(a => { const u = String(a.link || '#inicio').trim(); return `<a class="atalho" href="${esc(/^(https?:|mailto:|#)/.test(u) ? u : '#' + u)}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''} style="--c:${cor[a.cor] || 'var(--verde)'}"><b>${esc(a.titulo)}</b><span>${esc(a.texto)}</span></a>`; }).join('');
}
function renderInicio() {
  renderAtalhos();
  const grupos = {};
  S.caps.forEach(c => { if (c.parte !== 'abertura') (grupos[c.parte] = grupos[c.parte] || []).push(c); });
  $('#partesInicio').innerHTML = Object.entries(grupos).map(([k, cs]) => `
    <div class="parte" style="--c:${PARTES[k].cor}"><h3>${esc(PARTES[k].nome)}</h3>
    ${cs.map(c => `<a href="#pagina-${c.inicio}">${esc(c.titulo)}</a>`).join('')}</div>`).join('');
  if (tx('inicio_sugestoes')) $('.heroi-sug').innerHTML = 'Experimente: ' + tx('inicio_sugestoes').split(',').map(w => w.trim()).filter(Boolean).map(w => `<a href="#" data-q="${esc(w)}">${esc(w)}</a>`).join(' ');
  const dest = tx('mapas_destaque') ? tx('mapas_destaque').split(',').map(w => w.trim()) : ['localidades', 'geologico', 'uso-cobertura', 'ucs', 'escolas', 'atrativos-naturais'];
  $('#destaques').innerHTML = dest.map(id => S.mapas.find(m => m.id === id)).filter(Boolean).map(cartaoMapa).join('');
  $('#noticias').innerHTML = [...S.noticias].sort((a, b) => iso(b.data).localeCompare(iso(a.data))).map(n => `<li><time>${dataBR(n.data)}</time><a href="${esc(n.link || '#inicio')}">${esc(n.titulo)}</a>${esc(n.texto)}</li>`).join('') || '<li>Sem novidades por enquanto.</li>';
}

function renderSumario() {
  let html = '', ultima = '';
  S.caps.forEach(c => {
    if (c.parte !== ultima) { html += `<h4 style="--c:${PARTES[c.parte].cor}">${esc(PARTES[c.parte].nome)}</h4>`; ultima = c.parte; }
    html += `<a href="#pagina-${c.inicio}" data-cap="${esc(c.id)}" style="--c:${PARTES[c.parte].cor}">${esc(c.titulo)}<span>${c.inicio === c.fim ? 'p. ' + c.inicio : c.inicio + '–' + c.fim}</span></a>`;
  });
  $('#sumario').innerHTML = html;
  $('#listaCaps').innerHTML = S.caps.map(c => `<li style="--c:${PARTES[c.parte].cor}"><span><a href="${esc(c.pdf)}" download>${esc(c.titulo)}</a>
    ${c.extra ? `<a class="ex" href="${esc(c.extra)}" target="_blank" rel="noopener">Material complementar dos autores</a>` : ''}</span><small>pág. ${c.inicio}–${c.fim} · ${String(c.mb).replace('.', ',')} MB</small></li>`).join('');
  const leve = $('#dlLeve'); leve.href = S.cfg.pdf_leve || '#'; leve.setAttribute('download', 'Atlas_Macacu_leve.pdf');
  $('#dlLeveMb').textContent = `${S.cfg.pdf_leve_mb || 21} MB · bom para celular e e-mail`;
  $('#dlCompleto').href = S.cfg.pdf_completo || '#';
  $('#dlCompletoMb').textContent = `${S.cfg.pdf_completo_mb || 60} MB · qualidade de impressão (Google Drive)`;
}

function irPagina(p, rolar) {
  p = Math.min(TOTAL, Math.max(1, +p || 1)); S.pagina = p;
  const c = capDe(p);
  const img = $('#pgImg'); img.src = `assets/atlas/paginas/p${pad(p)}.webp`; img.alt = `Página ${p} do Atlas Macacu — ${c.titulo}`;
  $('#pgIn').value = p;
  $('#folhaCap').textContent = PARTES[c.parte].nome === c.titulo ? c.titulo : `${PARTES[c.parte].nome} · ${c.titulo}`;
  $('#pgPdfCap').href = c.pdf; $('#pgPdfCap').setAttribute('download', '');
  $$('#sumario a').forEach(a => a.setAttribute('aria-current', a.dataset.cap === c.id));
  const tiras = [];
  for (let i = c.inicio; i <= c.fim; i++) tiras.push(`<button data-p="${i}" aria-current="${i === p}" aria-label="Página ${i}"><img src="assets/atlas/mini/p${pad(i)}.webp" alt="" loading="lazy" width="260" height="180"><span>${i}</span></button>`);
  $('#tiras').innerHTML = tiras.join('');
  const atual = $(`#tiras button[data-p="${p}"]`); if (atual) atual.scrollIntoView({block: 'nearest', inline: 'center'});
  if (rolar) $('.leitor').scrollIntoView({behavior: 'smooth'});
  [p - 1, p + 1].forEach(n => { if (n >= 1 && n <= TOTAL) new Image().src = `assets/atlas/paginas/p${pad(n)}.webp`; });
}

async function buscar(q) {
  q = q.trim(); const box = $('#resultados');
  if (q.length < 2) { box.hidden = true; return; }
  if (!S.busca) { box.hidden = false; box.innerHTML = '<p>Carregando o índice do Atlas…</p>'; S.busca = await json('busca'); }
  const nq = norm(q), achados = [];
  for (const pg of S.busca) {
    const nt = norm(pg.t); let i = nt.indexOf(nq), n = 0, pos = i;
    while (i > -1) { n++; i = nt.indexOf(nq, i + nq.length); }
    if (n) achados.push({p: pg.p, n, pos, t: pg.t});
  }
  achados.sort((a, b) => b.n - a.n || a.p - b.p);
  const trecho = r => {
    const ini = Math.max(0, r.pos - 90), fim = Math.min(r.t.length, r.pos + nq.length + 120);
    const s = r.t.slice(ini, fim);
    return (ini ? '…' : '') + esc(s.slice(0, r.pos - ini)) + '<mark>' + esc(s.slice(r.pos - ini, r.pos - ini + q.length)) + '</mark>' + esc(s.slice(r.pos - ini + q.length)) + (fim < r.t.length ? '…' : '');
  };
  box.hidden = false;
  box.innerHTML = `<h3><span>${achados.length ? achados.length + (achados.length > 1 ? ' páginas citam' : ' página cita') : 'Nenhuma página cita'} “${esc(q)}”</span><button class="bt-sec" id="fecharRes">Fechar busca</button></h3>` +
    achados.slice(0, 40).map(r => { const c = capDe(r.p); return `<a class="res" href="#pagina-${r.p}"><img src="assets/atlas/mini/p${pad(r.p)}.webp" alt="" loading="lazy" width="260" height="180"><span><b>Página ${r.p} · ${esc(c.titulo)}</b> <small>(${r.n}×)</small><p>${trecho(r)}</p></span></a>`; }).join('') +
    (achados.length > 40 ? `<p>Mostrando as 40 páginas com mais ocorrências.</p>` : '') +
    (!achados.length ? '<p>Tente outra grafia ou uma palavra mais curta. A busca ignora acentos.</p>' : '');
  $('#fecharRes').onclick = () => { box.hidden = true; };
}

function renderGaleria() {
  const temas = ['Todos', ...new Set(S.mapas.map(m => m.tema))];
  $('#chips').innerHTML = temas.map(t => `<button class="chip" data-tema="${esc(t)}" aria-pressed="${t === S.filtro}" style="--c:${COR_TEMA[t] || 'var(--ink2)'}">${t !== 'Todos' ? '<i></i>' : ''}${esc(t)}</button>`).join('');
  const q = norm($('#qMapas').value);
  S.lista = S.mapas.filter(m => (S.filtro === 'Todos' || m.tema === S.filtro) && (!q || norm(m.titulo + ' ' + m.capitulo + ' ' + m.descricao).includes(q)));
  $('#galeria').innerHTML = S.lista.map(cartaoMapa).join('') || '<p class="vazio">Nenhum mapa com esse filtro.</p>';
}

// ordem dos jogos: do mais jogado para o menos jogado (contagem anônima em assets/js/jogadas.js; o número não aparece).
// Sem a contagem (sem internet, ainda sem dados), fica a ordem da planilha.
const idJogo = j => String(j.url || '').replace(/^\.?\//, '').split('/')[0].toLowerCase();
function ordemJogos(l) {
  let c = {}; try { c = JSON.parse(localStorage.getItem('atlas_ordem_jogos') || '{}'); } catch (e) {}
  if (!Object.keys(c).length) return l;
  const base = l.map((j, i) => ({j, i, n: c[idJogo(j)] || 0}));
  return base.sort((a, b) => b.n - a.n || a.i - b.i).map(x => x.j);
}
async function atualizarOrdemJogos() {
  if (!window.AtlasJogadas) return;
  const c = await window.AtlasJogadas.ler(); if (!Object.keys(c).length) return;
  const antes = localStorage.getItem('atlas_ordem_jogos');
  try { localStorage.setItem('atlas_ordem_jogos', JSON.stringify(c)); } catch (e) {}
  if (antes !== JSON.stringify(c)) renderJogos();
}
function renderJogos() {
  const cor = {azul: 'var(--azul)', verde: 'var(--verde)', laranja: 'var(--laranja)', ouro: 'var(--ouro)', lima: 'var(--lima)'};
  $('#listaJogos').innerHTML = ordemJogos(S.jogos).map(j => `<a class="jogo" href="${esc(j.url)}" target="_blank" rel="noopener" style="--c:${cor[j.cor] || 'var(--verde)'}">
    <img src="${esc(img(j.imagem))}" alt="Tela do jogo ${esc(j.titulo)}" loading="lazy" width="1200" height="800">
    <div><small>${esc(j.tags)}</small><h2>${esc(j.titulo)}</h2><p>${esc(j.descricao)}</p><span class="bt">Jogar</span></div></a>`).join('');
  // convite para instalar os jogos como aplicativo (página jogar/)
  if (!$('#instalarJogos')) $('#listaJogos').insertAdjacentHTML('afterend', `<a id="instalarJogos" class="instalar-jogos" href="jogar/">
    <span class="ics">${['ondefica', 'palavras', 'travessia', 'expedicao', 'quemestapoluindo', 'trilhadasesferas', 'conquista', 'corre', 'naometoque', 'olhares', 'mutirao', 'brincando'].map(i => `<img src="assets/app/jogos/${i}-192.png" alt="" width="40" height="40">`).join('')}</span>
    <span><b>Instale os jogos no celular</b><br>Cada jogo ganha o seu ícone e abre como aplicativo, com o mesmo ranking do site.</span></a>`);
}

function renderAtividades() {
  const el = $('#listaAtividades');
  if (!el) return;
  el.innerHTML = S.atividades.length ? S.atividades.map(item => cartaoMaterial(item, 'var(--ouro)')).join('') : '<p class="vazio">Nenhuma atividade cadastrada no momento.</p>';
}

function renderHistoricos() {
  const el = $('#listaHistoricos');
  if (!el) return;
  el.innerHTML = S.historicos.length ? S.historicos.map(item => cartaoMaterial(item, 'var(--azul)')).join('') : '<p class="vazio">Nenhum material histórico cadastrado no momento.</p>';
}

function renderEquipe() {
  const ordem = ['Organização', 'Autoria', 'Bolsistas', 'Colaboração', 'Revisão'];
  const g = {}; S.equipe.forEach(p => (g[p.grupo] = g[p.grupo] || []).push(p));
  const nomes = [...ordem.filter(o => g[o]), ...Object.keys(g).filter(k => !ordem.includes(k))];
  const pibic = S.pibic.length || tx('pibic_intro') ? `<section class="pibic">
      <h2>${esc(tx('pibic_titulo', 'Projeto PIBIC em andamento'))}</h2>${md(tx('pibic_intro'))}
      <ul class="pessoas grandes">${S.pibic.map(p => pessoa(p, p.funcao ? `<em>${esc(p.funcao)}</em>` : '')).join('')}</ul></section>` : '';
  $('#listaEquipe').innerHTML = pibic + `<h2 class="sec-tit">${esc(tx('equipe_atlas_titulo', 'Quem elaborou o Atlas'))}</h2>${md(tx('equipe_atlas_intro'))}` +
    nomes.map(k => `<div class="grupo"><h3>${esc(k)}</h3><ul class="pessoas">${g[k].map(p => pessoa(p)).join('')}</ul></div>`).join('');
}
function renderPaginas() {
  const ps = [...S.paginas].filter(p => p.titulo).sort((a, b) => (+a.ordem || 99) - (+b.ordem || 99));
  const cor = {azul: 'var(--azul)', verde: 'var(--verde)', laranja: 'var(--laranja)', ouro: 'var(--ouro)', lima: 'var(--lima)'};
  $$('#menu a[data-extra]').forEach(a => a.remove());
  ps.filter(p => /^s/i.test(p.menu)).forEach(p => { const a = document.createElement('a'); a.href = '#p-' + (p.id || slug(p.titulo)); a.textContent = p.titulo; a.dataset.extra = '1'; $('#menu').insertBefore(a, $('#menu a[href="#duvidas"]')); });
  $('#maisPaginas').innerHTML = ps.map(p => `<a href="#p-${esc(p.id || slug(p.titulo))}">${esc(p.titulo)}</a><br>`).join('');
  S.paginasMap = Object.fromEntries(ps.map(p => [p.id || slug(p.titulo), {...p, c: cor[p.cor] || 'var(--ink2)'}]));
}
function mostrarPagina(id) {
  const p = S.paginasMap && S.paginasMap[id]; const v = $('[data-vista="pagina"]');
  if (!p) { v.innerHTML = '<div class="faixa"><h1>Página não encontrada</h1><p><a href="#inicio">Voltar ao início</a></p></div>'; return; }
  const f = img(p.imagem);
  v.innerHTML = `<div class="faixa cab-pagina" style="--c:${p.c}"><h1></h1></div>
    <div class="faixa duas pag-livre"><div class="texto">${md(p.texto)}
    ${p.botao_link ? `<p><a class="bt" href="${esc(p.botao_link)}"${/^https?:/.test(p.botao_link) ? ' target="_blank" rel="noopener"' : ''}>${esc(p.botao_texto || 'Saiba mais')}</a></p>` : ''}</div>
    ${f ? `<figure><img src="${esc(f)}" alt="${esc(p.legenda || p.titulo)}" loading="lazy"><figcaption>${esc(p.legenda)}</figcaption></figure>` : ''}</div>`;
  $('h1', v).textContent = p.titulo; document.title = p.titulo + ' · Atlas Macacu';
}
function renderEventos() {
  $('#listaEventos').innerHTML = [...S.eventos].sort((a, b) => iso(b.data).localeCompare(iso(a.data))).map(e => `<li><time>${dataBR(e.data)}</time><h3>${esc(e.titulo)}</h3><p>${esc(e.local)}${e.descricao ? ' — ' + esc(e.descricao) : ''}</p></li>`).join('');
}
function renderFaq() {
  $('#listaFaq').innerHTML = S.faq.map(f => `<details><summary>${esc(f.pergunta)}</summary><p>${esc(f.resposta)}</p></details>`).join('');
}

/* ---------- visualizador ---------- */
function abrirMapa(id) {
  const lista = S.lista.length ? S.lista : S.mapas;
  let i = lista.findIndex(m => m.id === id);
  if (i < 0) { S.lista = S.mapas; i = S.mapas.findIndex(m => m.id === id); }
  if (i < 0) return;
  S.idx = i; mostrarMapa();
}
function mostrarMapa() {
  const lista = S.lista.length ? S.lista : S.mapas, m = lista[S.idx];
  const v = $('#vis'); v.hidden = false; document.body.style.overflow = 'hidden';
  $('#visPalco').classList.remove('zoom');
  $('#visImg').src = m.social; $('#visImg').alt = 'Mapa: ' + m.titulo;
  $('#visTema').textContent = m.tema + (m.capitulo ? ' · ' + m.capitulo : ''); $('#visTema').style.setProperty('--c', COR_TEMA[m.tema] || '#bfe39a');
  $('#visTit').textContent = m.titulo; $('#visDesc').textContent = m.descricao;
  $('#visAcoes').innerHTML = `
    <a class="prim" href="${esc(m.alta)}" target="_blank" rel="noopener"><b>Baixar em alta resolução</b><span>${m.did ? 'Arquivo original, tamanho máximo · Google Drive' : 'Pasta de mapas no Google Drive'}</span></a>
    <a href="${esc(m.baixarRedes)}" download="atlas-macacu-${esc(m.id)}.jpg" target="_blank" rel="noopener"><b>Baixar para redes e e-mail</b><span>JPG 1920 px, leve e nítido</span></a>
    ${m.pagina ? `<a href="#pagina-${m.pagina}" data-fecha><b>Ver no Atlas</b><span>Página ${m.pagina}, com o texto do capítulo</span></a>` : ''}
    <button type="button" id="copiar"><b>Copiar link deste mapa</b><span>Para enviar a alunos e colegas</span></button>`;
  $('#copiar').onclick = async () => {
    const url = location.href.split('#')[0] + '#mapa-' + m.id;
    try { await navigator.clipboard.writeText(url); aviso('Link copiado'); } catch (e) { aviso(url); }
  };
  $$('[data-fecha]', v).forEach(a => a.addEventListener('click', fecharVis));
  if (location.hash !== '#mapa-' + m.id) history.replaceState(null, '', '#mapa-' + m.id);
  $('#visFechar').focus();
}
function abrirPaginaGrande() {
  const v = $('#vis'); v.hidden = false; document.body.style.overflow = 'hidden';
  const c = capDe(S.pagina);
  $('#visImg').src = `assets/atlas/paginas/p${pad(S.pagina)}.webp`; $('#visImg').alt = 'Página ' + S.pagina;
  $('#visTema').textContent = PARTES[c.parte].nome; $('#visTit').textContent = `Página ${S.pagina}`; $('#visDesc').textContent = c.titulo;
  $('#visAcoes').innerHTML = `<a href="${esc(c.pdf)}" download><b>Baixar este capítulo</b><span>PDF · ${String(c.mb).replace('.', ',')} MB</span></a>`;
  S.modoPagina = true; $('#visFechar').focus();
}
function fecharVis() {
  $('#vis').hidden = true; document.body.style.overflow = ''; S.modoPagina = false;
  if (location.hash.startsWith('#mapa-')) history.replaceState(null, '', '#mapas');
}
function passo(d) {
  if (S.modoPagina) { irPagina(S.pagina + d); abrirPaginaGrande(); return; }
  const lista = S.lista.length ? S.lista : S.mapas; S.idx = (S.idx + d + lista.length) % lista.length; mostrarMapa();
}

/* ---------- rotas ---------- */
function rota() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'inicio';
  let vista = h, extra = null;
  if (h.startsWith('pagina-')) { vista = 'atlas'; extra = () => irPagina(h.slice(7), true); }
  else if (h.startsWith('mapa-')) { vista = 'mapas'; extra = () => abrirMapa(h.slice(5)); }
  else if (h.startsWith('p-')) { vista = 'pagina'; extra = () => { mostrarPagina(h.slice(2)); window.scrollTo(0, 0); }; }
  else if (h === 'baixar') { vista = 'atlas'; extra = () => $('#baixar').scrollIntoView(); }
  if (!$(`[data-vista="${vista}"]`)) vista = 'inicio';
  if (!h.startsWith('mapa-') && !$('#vis').hidden) fecharVis();
  $$('.vista').forEach(s => s.hidden = s.dataset.vista !== vista);
  $$('#menu a').forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + (vista === 'pagina' ? h : vista) ? 'page' : 'false'));
  $('#menu').classList.remove('aberto'); $('#menuBt').setAttribute('aria-expanded', 'false');
  if (extra) extra(); else window.scrollTo(0, 0);
  if (vista !== 'pagina') document.title = vista === 'inicio' ? 'Atlas Macacu' : ($(`[data-vista="${vista}"] h1`)?.textContent || '') + ' · Atlas Macacu';
}

/* ---------- eventos ---------- */
function ligar() {
  $('#menuBt').onclick = () => { const m = $('#menu'); m.classList.toggle('aberto'); $('#menuBt').setAttribute('aria-expanded', m.classList.contains('aberto')); };
  $('#buscaHeroi').onsubmit = e => { e.preventDefault(); const q = $('#qHeroi').value; $('#qAtlas').value = q; location.hash = 'atlas'; buscar(q); };
  document.addEventListener('click', e => { const a = e.target.closest('[data-q]'); if (!a) return; e.preventDefault(); $('#qHeroi').value = a.dataset.q; $('#buscaHeroi').requestSubmit(); });
  $('#buscaAtlas').onsubmit = e => { e.preventDefault(); buscar($('#qAtlas').value); };
  $('#pgAnt').onclick = () => irPagina(S.pagina - 1);
  $('#pgProx').onclick = () => irPagina(S.pagina + 1);
  $('#pgIn').onchange = e => irPagina(e.target.value);
  $('#tiras').onclick = e => { const b = e.target.closest('button'); if (b) irPagina(b.dataset.p); };
  $('#pgAmpliar').onclick = abrirPaginaGrande;
  $('.folha-img').onclick = abrirPaginaGrande;
  $('#chips').onclick = e => { const b = e.target.closest('.chip'); if (b) { S.filtro = b.dataset.tema; renderGaleria(); } };
  $('#qMapas').oninput = renderGaleria;
  document.addEventListener('click', e => { const b = e.target.closest('[data-mapa]'); if (b) { if (!b.closest('#galeria')) S.lista = S.mapas; abrirMapa(b.dataset.mapa); } });
  $('#visFechar').onclick = fecharVis;
  $('#visAnt').onclick = () => passo(-1); $('#visProx').onclick = () => passo(1);
  $('#visPalco').onclick = e => {
    const p = $('#visPalco'), img = $('#visImg');
    if (p.classList.contains('zoom')) { p.classList.remove('zoom'); return; }
    const r = img.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    p.classList.add('zoom');
    requestAnimationFrame(() => { p.scrollLeft = fx * img.scrollWidth - p.clientWidth / 2; p.scrollTop = fy * img.scrollHeight - p.clientHeight / 2; });
  };
  document.addEventListener('keydown', e => {
    if ($('#vis').hidden) {
      if ($('[data-vista="atlas"]').hidden || e.target.matches('input')) return;
      if (e.key === 'ArrowLeft') irPagina(S.pagina - 1); if (e.key === 'ArrowRight') irPagina(S.pagina + 1); return;
    }
    if (e.key === 'Escape') fecharVis(); if (e.key === 'ArrowLeft') passo(-1); if (e.key === 'ArrowRight') passo(1);
  });
  window.addEventListener('hashchange', rota);
}

/* ---------- menu (aba "menu" da planilha) ---------- */
// colunas: id, titulo, link, cor, mostrar (sim/nao), ordem. "nao" esconde o item sem apagar a página.
function renderMenu(lista, reserva) {
  const valida = l => Array.isArray(l) && l.length && l.every(m => 'titulo' in m && 'link' in m);
  const l = valida(lista) ? lista : (valida(reserva) ? reserva : null);
  if (!l) return;
  const vis = l.filter(m => m.titulo && m.link && !/^n(ã|a)o$/i.test(String(m.mostrar || '').trim()))
    .map((m, i) => ({...m, _o: parseFloat(m.ordem) || i + 100})).sort((a, b) => a._o - b._o);
  if (!vis.length) return;
  $('#menu').innerHTML = vis.map(m => `<a${m.cor ? ` data-cor="${esc(m.cor)}"` : ''} href="${esc(m.link)}"${/^https?:/.test(m.link) ? ' target="_blank" rel="noopener"' : ''}>${esc(m.titulo)}</a>`).join('');
}

/* ---------- início ---------- */
// O site aparece na hora com as cópias guardadas nos arquivos (pasta data/). Quando a planilha responde,
// ela tem prioridade: o que estiver nela substitui o dos arquivos e a página se atualiza sozinha.
// Menu e jogos: a planilha corrige, esconde (mostrar = nao) ou acrescenta, mas não apaga o que está nos arquivos.
async function iniciar() {
  S.cfg = await json('config');
  const cfgBase = {...S.cfg};
  const nomes = ['mapas', 'jogos', 'eventos', 'faq', 'equipe', 'noticias', 'pibic', 'textos', 'paginas', 'atalhos', 'atividades', 'materiais_historicos', 'menu'];
  const [caps, ...listas] = await Promise.all(['capitulos', ...nomes].map(json));
  const arq = Object.fromEntries(nomes.map((n, i) => [n, listas[i]]));
  S.caps = caps;
  let ligado = false, ultimo = '';
  const aplicar = d => {
    const chave = JSON.stringify(d); if (chave === ultimo) return; ultimo = chave;
    renderMenu(d.menu, arq.menu);
    S.textos = Object.fromEntries((d.textos || []).filter(t => t.chave && String(t.texto || '').trim()).map(t => [t.chave.trim(), t.texto]));
    S.cfg = {...cfgBase};
    ['email', 'instagram', 'versao', 'pdf_completo', 'pdf_completo_mb', 'pdf_leve', 'pdf_leve_mb', 'pasta_mapas'].forEach(k => { if (tx(k)) S.cfg[k] = tx(k); });
    S.mapas = prepMapas(d.mapas, arq.mapas); S.jogos = d.jogos || [];
    [S.eventos, S.faq, S.equipe, S.noticias, S.pibic, S.paginas, S.atalhos, S.atividades, S.historicos] =
      [d.eventos, d.faq, d.equipe, d.noticias, d.pibic, d.paginas, d.atalhos, d.atividades, d.materiais_historicos];
    aplicarTextos();
    if (S.cfg.email) { $('#email').href = 'mailto:' + S.cfg.email; $('#email').textContent = S.cfg.email; }
    if (S.cfg.versao) $('#versao').textContent = S.cfg.versao;
    renderInicio(); renderSumario(); renderGaleria();
    renderJogos(); atualizarOrdemJogos();
    renderAtividades(); renderHistoricos(); renderEquipe(); renderEventos(); renderFaq(); renderPaginas();
    if (!ligado) { ligado = true; irPagina(1); ligar(); rota(); }
  };
  aplicar(arq);
  // a planilha chega depois, sem segurar a abertura do site
  const pl = Object.fromEntries(await Promise.all(nomes.map(async n => [n, await aba(n, arq[n])])));
  pl.menu = mescla(arq.menu, pl.menu, m => m.id || m.link);
  pl.jogos = mescla(arq.jogos, pl.jogos, j => j.url);
  const tf = new Map((arq.textos || []).map(t => [t.chave, t]));
  (pl.textos || []).forEach(t => { if (t.chave) tf.set(t.chave, {...(tf.get(t.chave) || {}), ...t}); });
  pl.textos = [...tf.values()];
  try { aplicar(pl); } catch (e) { console.warn(e); }
}
iniciar();
}
