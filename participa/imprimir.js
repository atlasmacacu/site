/* Participa, Macacu! — relatório da turma (?c=CÓDIGO) e ficha de encaminhamento (?d=ID) */
import {fb, usuario, entrarGoogle, ehEquipe, msgErro, dados, $, esc, quando, STATUS, DEMANDA, carinha, logo} from './comum.js?v=1';

const q = new URLSearchParams(location.search);
const saida = $('#saida');
const msg = h => saida.innerHTML = `<div class="msg">${h}</div>`;
const cab = (dir) => `<div class="cab">${logo()}<small>${dir}</small></div>`;

async function precisaLogin(motivo) {
  msg(`<p>${motivo}</p><button class="bt bt-esc" type="button" id="ent">Entrar com Google</button><p class="erro" id="er"></p>`);
  $('#ent').onclick = async () => { try { await entrarGoogle(); location.reload(); } catch (e) { $('#er').textContent = msgErro(e); } };
}

async function relatorio(cod) {
  const {fs, db} = await fb();
  const u = await usuario();
  if (!u || u.isAnonymous) return precisaLogin('Entre com a conta Google de professor(a) que criou este trabalho de campo.');
  const d = await dados();
  const cs = await fs.getDoc(fs.doc(db, 'pm_campos', cod));
  if (!cs.exists()) return msg('Trabalho de campo não encontrado.');
  const c = cs.data();
  if (c.uid !== u.uid && !ehEquipe(u)) return msg('Só o professor(a) que criou este trabalho de campo, ou a equipe do Atlas, pode gerar o relatório.');
  const s = await fs.getDocs(fs.query(fs.collection(db, 'pm_registros'), fs.where('campo', '==', cod), fs.limit(500)));
  const regs = s.docs.map(x => ({id: x.id, ...x.data()})).filter(r => !['recusado', 'oculto'].includes(r.status))
    .sort((a, b) => ((a.criado && a.criado.seconds) || 0) - ((b.criado && b.criado.seconds) || 0));
  regs.forEach((r, i) => r.n = i + 1);
  const pos = regs.filter(r => r.polo === '+').length, neg = regs.length - pos;
  const conta = (k, lista) => lista.map(x => [x, regs.filter(r => r[k] === x.id).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
  const porCat = conta('cat', d.categorias), porSen = conta('sent', d.sentimentos);
  const maxC = Math.max(1, ...porCat.map(x => x[1])), maxS = Math.max(1, ...porSen.map(x => x[1]));
  const sen = porSen[0] && porSen[0][0];
  const dir = `${esc(c.escolaNome)}<br>${esc(c.turma)} · ${c.data ? new Date(c.data + 'T12:00').toLocaleDateString('pt-BR') : ''}`;
  const rod = `<div class="rodape"><span>Participa, Macacu! · Atlas Macacu · atlasmacacu.com.br/participa</span><span>Professor(a): ${esc(c.prof)}</span></div>`;
  saida.innerHTML = `
  <section class="folhaA4">${cab(dir)}
    <h1 class="tit">${esc(c.titulo)}</h1><p class="sub">Trabalho de campo da turma ${esc(c.turma)}${c.tema ? ' · tema: ' + esc(c.tema) : ''}</p>
    <div class="grandes"><div><b>${regs.length}</b><span>registros feitos pela turma</span></div><div><b style="color:#2f6b3f">${pos}</b><span>pontos positivos</span></div><div><b style="color:#c96b35">${neg}</b><span>pontos que precisam melhorar</span></div></div>
    ${sen ? `<div style="display:flex;align-items:center;gap:5mm;border:2px solid #d9e0da;border-radius:4mm;padding:5mm;margin-bottom:6mm">${carinha(sen.id, sen.cor, 70)}<div><span style="font-size:12pt;color:#4b5a51">Sentimento que mais apareceu</span><br><b style="font:900 22pt Montserrat">${esc(sen.nome)}</b></div></div>` : ''}
    <div class="barras"><h3>O que a turma registrou</h3>${porCat.map(([k, n]) => `<div class="lb"><span>${esc(k.nome)}</span><i><em style="width:${n / maxC * 100}%;background:${k.cor}"></em></i><b>${n}</b></div>`).join('') || '<p>Sem registros.</p>'}
    <h3>O que a turma sentiu</h3>${porSen.map(([k, n]) => `<div class="lb"><span style="display:flex;align-items:center;gap:2mm">${carinha(k.id, k.cor, 22)}${esc(k.nome)}</span><i><em style="width:${n / maxS * 100}%;background:${k.cor}"></em></i><b>${n}</b></div>`).join('')}</div>
    ${rod}</section>
  <section class="folhaA4">${cab(dir)}<h1 class="tit" style="font-size:22pt">Mapa da turma</h1>
    <div id="mapaP"></div>
    <div class="legenda">${regs.map(r => { const k = d.cat[r.cat] || d.cat.outro; return `<div><b>${r.n}.</b> ${esc(k.nome)} · ${r.polo === '+' ? 'positivo' : 'precisa melhorar'}${r.texto ? ' · ' + esc(r.texto.slice(0, 60)) : ''}</div>`; }).join('')}</div>${rod}</section>
  <section class="folhaA4 galeria">${cab(dir)}<h1 class="tit" style="font-size:22pt">Galeria dos registros</h1>
    <div class="g">${regs.map(r => { const k = d.cat[r.cat] || d.cat.outro, se = d.sen[r.sent]; return `<div class="card"><div class="semfoto" data-foto="${r.id}"></div><div><b>${r.n}. ${esc(k.nome)}</b> · ${r.polo === '+' ? 'positivo' : 'precisa melhorar'}${se ? ' · ' + esc(se.nome) : ''}${r.texto ? `<br>${esc(r.texto)}` : ''}${r.status === 'publicado' ? '<br><small>Publicado no mapa</small>' : ''}</div></div>`; }).join('')}</div>${rod}</section>
  ${regs.some(r => r.demanda) ? `<section class="folhaA4 blocoA">${cab(dir)}<h1 class="tit" style="font-size:22pt">O que aconteceu depois</h1><div id="dems"></div>${rod}</section>` : ''}`;
  // mapa numerado
  const m = L.map('mapaP', {zoomControl: false, attributionControl: true});
  m.attributionControl.setPrefix(false);
  const t = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19, attribution: '© OpenStreetMap'}).addTo(m);
  regs.forEach(r => { const k = d.cat[r.cat] || d.cat.outro; L.marker([r.lat, r.lon], {icon: L.divIcon({className: '', html: `<div class="num-pino" style="background:${k.cor}">${r.n}</div>`, iconSize: [26, 26], iconAnchor: [13, 13]})}).addTo(m); });
  if (regs.length) m.fitBounds(L.latLngBounds(regs.map(r => [r.lat, r.lon])).pad(.15), {maxZoom: 18}); else m.setView([-22.52, -42.72], 11);
  // fotos
  await Promise.all(regs.map(async r => { try { const f = await fs.getDoc(fs.doc(db, 'pm_fotos', r.id)); const el = saida.querySelector(`[data-foto="${r.id}"]`); if (f.exists() && el) el.outerHTML = `<img src="${f.data().img}" alt="Foto do registro ${r.n}">`; } catch (e) {} }));
  // demandas
  const dems = [...new Set(regs.filter(r => r.demanda).map(r => r.demanda))];
  if (dems.length) {
    const h = [];
    for (const id of dems) { try { const x = await fs.getDoc(fs.doc(db, 'pm_demandas', id)); if (x.exists()) { const v = x.data(); h.push(`<div style="border:2px solid #d9e0da;border-radius:4mm;padding:5mm;margin-bottom:4mm;font-size:12pt"><b style="font:800 14pt Montserrat">${esc(v.titulo || '')}</b><br>Registros: ${regs.filter(r => r.demanda === id).map(r => r.n).join(', ')}<br>Situação: <b>${DEMANDA[v.status] || v.status}</b>${v.orgao ? ' · encaminhada a ' + esc(v.orgao) : ''}${v.encaminhadoEm ? ' em ' + quando(v.encaminhadoEm) : ''}${v.devolutiva ? `<br><br><i>${esc(v.devolutiva)}</i>` : ''}</div>`); } } catch (e) {} }
    $('#dems').innerHTML = h.join('');
  }
  t.once('load', () => $('#btImp').disabled = false); setTimeout(() => $('#btImp').disabled = false, 4000);
}

async function ficha(id) {
  const {fs, db} = await fb();
  const u = await usuario();
  if (!ehEquipe(u)) return precisaLogin('A ficha de encaminhamento é gerada pela equipe do Atlas. Entre com a conta da equipe.');
  const d = await dados();
  const x = await fs.getDoc(fs.doc(db, 'pm_demandas', id));
  if (!x.exists()) return msg('Demanda não encontrada.');
  const v = x.data(), k = d.cat[v.cat] || d.cat.outro;
  const regs = [];
  for (const rid of (v.registros || [])) { try { const s = await fs.getDoc(fs.doc(db, 'pm_registros', rid)); if (s.exists()) regs.push({id: rid, ...s.data()}); } catch (e) {} }
  const apoios = regs.reduce((t, r) => t + (r.apoios || 0), 0);
  const escolas = [...new Set(regs.filter(r => r.escolaNome).map(r => r.escolaNome))];
  const datas = regs.map(r => r.criado && r.criado.toDate ? r.criado.toDate() : null).filter(Boolean).sort((a, b) => a - b);
  const gm = `https://www.google.com/maps?q=${v.lat},${v.lon}`;
  const hoje = new Date().toLocaleDateString('pt-BR');
  saida.innerHTML = `<section class="folhaA4 ficha">${cab('Ficha de encaminhamento<br>nº ' + id.slice(0, 8).toUpperCase())}
    <p style="text-align:right">Cachoeiras de Macacu, ${hoje}.</p>
    <p><b>A</b> ${esc(v.orgao || '[órgão responsável]')}${v.contato ? '<br>' + esc(v.contato) : ''}</p>
    <p><b>Assunto:</b> ${esc(v.titulo || k.nome)}</p>
    <p>O projeto <b>Participa, Macacu!</b>, do Atlas Macacu, reúne registros feitos por estudantes, professores e moradores sobre o território de Cachoeiras de Macacu. Encaminhamos a demanda abaixo, verificada pela equipe do projeto, e solicitamos as providências cabíveis e uma resposta, que será publicada para a comunidade que fez os registros.</p>
    <table><tr><td>Categoria</td><td>${esc(k.nome)}</td></tr>
      <tr><td>Local</td><td>${v.lat ? `${(+v.lat).toFixed(5)}, ${(+v.lon).toFixed(5)}<br>${gm}` : ''}${v.endereco ? '<br>' + esc(v.endereco) : ''}</td></tr>
      <tr><td>Descrição</td><td>${esc(v.descricao || regs.map(r => r.texto).filter(Boolean).join(' / ') || '')}</td></tr>
      <tr><td>Registros e apoios</td><td>${regs.length} registro(s) e ${apoios} apoio(s) de pessoas que viram o mesmo problema${datas.length ? `, entre ${datas[0].toLocaleDateString('pt-BR')} e ${datas[datas.length - 1].toLocaleDateString('pt-BR')}` : ''}.</td></tr>
      ${escolas.length ? `<tr><td>Escolas envolvidas</td><td>${escolas.map(esc).join('; ')}</td></tr>` : ''}
      <tr><td>Responsabilidade</td><td>${esc(k.responsabilidade)}</td></tr>
      ${v.protocolo ? `<tr><td>Protocolo</td><td>${esc(v.protocolo)}${v.canal ? ' · ' + esc(v.canal) : ''}</td></tr>` : ''}</table>
    <div class="fotos" id="fotos"></div>
    <p style="margin-top:5mm">Pedimos que a resposta informe o que será feito e o prazo previsto. Quando a demanda é registrada na Ouvidoria, o prazo de resposta é de 30 dias, prorrogáveis por mais 30 (Lei nº 13.460/2017).</p>
    <p>Acompanhe esta e outras demandas em <b>atlasmacacu.com.br/participa</b>.</p>
    <p style="margin-top:10mm">Equipe Atlas Macacu · atlasmacacu@gmail.com</p></section>`;
  const fotos = [];
  for (const r of regs.slice(0, 6)) { try { const f = await fs.getDoc(fs.doc(db, 'pm_fotos', r.id)); if (f.exists()) fotos.push(`<img src="${f.data().img}" alt="">`); } catch (e) {} }
  $('#fotos').innerHTML = fotos.join('');
  $('#btImp').disabled = false;
}

$('#btImp').onclick = () => print();
(async () => {
  try {
    if (q.get('c')) await relatorio(q.get('c').toUpperCase());
    else if (q.get('d')) await ficha(q.get('d'));
    else msg('Nada para imprimir.');
  } catch (e) { console.error(e); msg(msgErro(e)); }
})();
