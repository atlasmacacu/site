/* Atlas Macacu — envio de fotos pelo público (Firebase / Firestore)
 *
 * Quem envia: qualquer pessoa, sem login. A foto é reduzida no próprio aparelho (até 1600 px)
 * e fica em "fotos_enviadas" como pendente. A equipe aprova em patrimonios/equipe.html,
 * e a foto passa para "fotos_publicadas", que a página lê.
 */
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
  fb = {fs, db: fs.getFirestore(app.getApps().length ? app.getApp() : app.initializeApp(FB))};
  return fb;
}

/* fotos aprovadas */
async function indice() {
  try {
    const {fs, db} = await firebase();
    const s = await fs.getDoc(fs.doc(db, 'fotos_publicadas', 'indice'));
    return s.exists() ? (s.data().itens || {}) : {};
  } catch (e) { return {}; }
}
async function foto(id) {
  const {fs, db} = await firebase();
  const s = await fs.getDoc(fs.doc(db, 'fotos_publicadas', id));
  return s.exists() ? s.data() : null;
}

/* reduz a foto no aparelho: JPEG até 1600 px e menos de ~900 mil caracteres */
function carregaImagem(arquivo) {
  return new Promise((ok, erro) => {
    const url = URL.createObjectURL(arquivo), im = new Image();
    im.onload = () => { URL.revokeObjectURL(url); ok(im); };
    im.onerror = () => { URL.revokeObjectURL(url); erro(new Error('imagem')); };
    im.src = url;
  });
}
async function reduz(arquivo) {
  const im = await carregaImagem(arquivo);
  let lado = 1600, q = .85, dado = '', w = 0, h = 0;
  for (let t = 0; t < 8; t++) {
    const k = Math.min(1, lado / Math.max(im.naturalWidth, im.naturalHeight));
    w = Math.round(im.naturalWidth * k); h = Math.round(im.naturalHeight * k);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    c.getContext('2d').drawImage(im, 0, 0, w, h);
    dado = c.toDataURL('image/jpeg', q);
    if (dado.length < 900000) break;
    if (q > .62) q -= .08; else lado = Math.round(lado * .85);
  }
  return {dado, w, h};
}

/* janela de envio */
const $ = s => document.querySelector(s);
let reduzida = null;
function abrir(lugarId) {
  const dlg = $('#envioDlg'); if (!dlg) return;
  const sel = $('#envLugar');
  if (!sel.options.length) {
    const itens = (window.ATLAS_PATRIMONIOS || []).slice().sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
    sel.innerHTML = '<option value="">Escolha o lugar</option>' + itens.map(i => `<option value="${i.id}">${i.nome.replace(/</g, '&lt;')}</option>`).join('');
  }
  sel.value = lugarId || '';
  $('#envForm').hidden = false; $('#envOk').hidden = true; $('#envErro').textContent = '';
  try { const j = JSON.parse(localStorage.getItem('atlasmacacu_fotografo') || 'null'); if (j) { $('#envNome').value = j.nome || ''; $('#envInsta').value = j.insta || ''; } } catch (e) {}
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
}
function fechar() { const d = $('#envioDlg'); d.close ? d.close() : d.removeAttribute('open'); }

function liga() {
  const dlg = $('#envioDlg'); if (!dlg) return;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-enviar]'); if (!b) return;
    e.preventDefault(); abrir(b.dataset.enviar);
  });
  $('#envFechar').onclick = fechar;
  $('#envFechar2').onclick = fechar;
  $('#envArquivo').onchange = async e => {
    const f = e.target.files[0]; reduzida = null; $('#envPrevia').hidden = true; $('#envErro').textContent = '';
    if (!f) return;
    if (!/^image\//.test(f.type)) { $('#envErro').textContent = 'Escolha um arquivo de imagem (foto).'; return; }
    $('#envErro').textContent = 'Preparando a foto…';
    try { reduzida = await reduz(f); $('#envPrevia').src = reduzida.dado; $('#envPrevia').hidden = false; $('#envErro').textContent = ''; }
    catch (err) { $('#envErro').textContent = 'Não foi possível abrir esta foto. Tente outra.'; }
  };
  $('#envForm').onsubmit = async e => {
    e.preventDefault();
    const lugar = $('#envLugar'), nome = $('#envNome').value.trim(), insta = $('#envInsta').value.trim().replace(/^@/, ''), contato = $('#envContato').value.trim();
    if (!lugar.value) return $('#envErro').textContent = 'Escolha o lugar da foto.';
    if (!reduzida) return $('#envErro').textContent = 'Escolha a foto.';
    if (nome.length < 2) return $('#envErro').textContent = 'Escreva o seu nome para os créditos.';
    if (!$('#envAutorizo').checked) return $('#envErro').textContent = 'Para enviar, marque a autorização.';
    const bt = $('#envEnviar'); bt.disabled = true; bt.textContent = 'Enviando…'; $('#envErro').textContent = '';
    try {
      const {fs, db} = await firebase();
      await fs.addDoc(fs.collection(db, 'fotos_enviadas'), {
        lugar_id: lugar.value, lugar_nome: lugar.options[lugar.selectedIndex].text.slice(0, 120),
        nome: nome.slice(0, 60), instagram: insta.slice(0, 40), contato: contato.slice(0, 80),
        img: reduzida.dado, largura: reduzida.w, altura: reduzida.h,
        autorizo: true, status: 'pendente', data: fs.serverTimestamp()
      });
      try { localStorage.setItem('atlasmacacu_fotografo', JSON.stringify({nome, insta})); } catch (e) {}
      $('#envForm').hidden = true; $('#envOk').hidden = false;
      $('#envArquivo').value = ''; $('#envPrevia').hidden = true; reduzida = null; $('#envAutorizo').checked = false;
      window.gtag && gtag('event', 'foto_enviada', {lugar: lugar.value});
    } catch (err) {
      console.error(err);
      $('#envErro').innerHTML = 'Não foi possível enviar agora. Tente de novo mais tarde ou mande a foto para <b>atlasmacacu@gmail.com</b>.';
    } finally { bt.disabled = false; bt.textContent = 'Enviar foto'; }
  };
}

window.AtlasFotos = {abrir, indice, foto};
liga();
window.dispatchEvent(new Event('atlasfotos'));
