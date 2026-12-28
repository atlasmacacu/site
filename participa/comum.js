/* Participa, Macacu! — módulo comum (Firebase, dados, utilidades)
 *
 * Coleções no Firestore (projeto atlasmacacu-d2fd3):
 *   pm_registros/{id}          registro (sem a foto). status: pendente | revisado | publicado | ajuste | recusado | oculto
 *   pm_registros/{id}/apoios/{uid}   um apoio por pessoa
 *   pm_fotos/{id}              a foto do registro (mesmo id), reduzida no aparelho
 *   pm_campos/{codigo}         trabalho de campo criado pelo professor (código da turma)
 *   pm_demandas/{id}           demanda: registros agrupados pela equipe, encaminhamento e devolutiva
 *   pm_contatos/{id}           agenda de contatos dos órgãos (só a equipe)
 */
export const FB = {
  apiKey: "AIzaSyACOSS9vga1Nw6uEbksOYhZMm2_tFE6eNQ",
  authDomain: "atlasmacacu-d2fd3.firebaseapp.com",
  projectId: "atlasmacacu-d2fd3",
  storageBucket: "atlasmacacu-d2fd3.firebasestorage.app",
  messagingSenderId: "998354576277",
  appId: "1:998354576277:web:8cf3240035277cab888c9c"
};
const VER = '10.12.2';
export const EQUIPE = ['atlasmacacu@gmail.com', 'joaogaspar1409@gmail.com', 'angelinairibarrem@gmail.com', 'lerocha@id.uff.br', 'danielroberti@id.uff.br'];

let _fb = null;
export async function fb() {
  if (_fb) return _fb;
  const app = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-app.js`);
  const au = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-auth.js`);
  const fs = await import(`https://www.gstatic.com/firebasejs/${VER}/firebase-firestore.js`);
  const a = app.getApps().length ? app.getApp() : app.initializeApp(FB);
  const auth = au.getAuth(a);
  try { await au.setPersistence(auth, au.browserLocalPersistence); } catch (e) {}
  _fb = {au, fs, auth, db: fs.getFirestore(a)};
  return _fb;
}

/* espera o estado de login inicial */
export async function usuario() {
  const {au, auth} = await fb();
  if (auth.currentUser) return auth.currentUser;
  return new Promise(ok => { const off = au.onAuthStateChanged(auth, u => { off(); ok(u); }); });
}
/* garante alguém conectado: visitante anônimo se ninguém entrou */
export async function garanteUsuario() {
  const {au, auth} = await fb();
  const u = await usuario();
  if (u) return u;
  const r = await au.signInAnonymously(auth);
  return r.user;
}
/* entrar com Google; se for visitante, tenta manter o mesmo usuário (os registros continuam dele) */
export async function entrarGoogle() {
  const {au, auth} = await fb();
  const prov = new au.GoogleAuthProvider();
  prov.setCustomParameters({prompt: 'select_account'});
  const u = auth.currentUser;
  if (u && u.isAnonymous) {
    try { return (await au.linkWithPopup(u, prov)).user; }
    catch (e) {
      if (e && /credential-already-in-use|email-already-in-use/.test(e.code || '')) return (await au.signInWithPopup(auth, prov)).user;
      throw e;
    }
  }
  return (await au.signInWithPopup(auth, prov)).user;
}
export async function sair() { const {au, auth} = await fb(); await au.signOut(auth); }
export const ehEquipe = u => !!(u && !u.isAnonymous && EQUIPE.includes((u.email || '').toLowerCase()));
export function msgErro(e) {
  const c = (e && e.code) || '';
  if (/popup-closed|cancelled-popup/.test(c)) return 'A janela de login foi fechada antes de terminar.';
  if (/popup-blocked/.test(c)) return 'O navegador bloqueou a janela de login. Permita janelas para este site e tente de novo.';
  if (/network/.test(c)) return 'Sem conexão com a internet.';
  if (/admin-restricted|operation-not-allowed/.test(c)) return 'Este tipo de acesso ainda não foi ativado no Firebase.';
  if (/permission-denied/.test(c)) return 'Sem permissão para isso.';
  return 'Não foi possível concluir agora. Tente de novo.';
}

/* dados do projeto */
let _dados = null;
export async function dados(base = './') {
  if (_dados) return _dados;
  const [c, e] = await Promise.all([fetch(base + 'dados/categorias.json').then(r => r.json()), fetch(base + 'dados/escolas.json').then(r => r.json())]);
  c.cat = Object.fromEntries(c.categorias.map(x => [x.id, x]));
  c.sen = Object.fromEntries(c.sentimentos.map(x => [x.id, x]));
  c.escolas = e.sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
  c.escola = Object.fromEntries(e.map(x => [x.inep, x]));
  _dados = c;
  return c;
}

/* utilidades */
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
export function quando(ts) {
  const d = ts && ts.toDate ? ts.toDate() : (ts ? new Date(ts) : null);
  return d ? d.toLocaleDateString('pt-BR', {day: '2-digit', month: 'short', year: 'numeric'}) : '';
}
export function distancia(a, b) {
  const R = 6371000, r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lon - a.lon) * r;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
export const STATUS = {
  pendente: 'Aguardando a equipe', revisado: 'Revisado pelo professor', publicado: 'Publicado no mapa',
  ajuste: 'Precisa de ajuste', recusado: 'Não publicado', oculto: 'Ocultado pelo professor'
};
export const DEMANDA = {
  nova: 'Só acompanhamento interno', encaminhada: 'Encaminhada (por decisão da equipe)', aguardando: 'Aguardando resposta',
  respondida: 'Respondida', andamento: 'Em andamento', resolvida: 'Resolvida',
  nao: 'Não será feito', semresposta: 'Sem resposta no prazo'
};

/* ícones (traço, 24×24) */
const P = {
  lixo: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
  agua: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
  verde: '<path d="M12 21v-7M12 14c-4 0-7-3-7-7 4 0 7 3 7 7zM12 12c0-4 3-8 7-8 0 4-3 8-7 8z"/>',
  ruas: '<path d="M8 3 5 21M16 3l3 18M12 4v3M12 10v3M12 16v3"/>',
  drenagem: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 5v14M12 5v14M16 5v14"/>',
  luz: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  transito: '<rect x="8" y="2" width="8" height="15" rx="2"/><circle cx="12" cy="6" r="1.4"/><circle cx="12" cy="10" r="1.4"/><circle cx="12" cy="14" r="1.4"/><path d="M12 17v5"/>',
  risco: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>',
  animais: '<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5-2 3-4 3-4 0-4-3z"/>',
  saude: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/><path d="M12 9v5M9.5 11.5h5"/>',
  cultura: '<path d="M3 21h18M5 21V10M19 21V10M9 21v-7M15 21v-7M3 10l9-6 9 6z"/>',
  lazer: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  escola: '<path d="M3 9l9-5 9 5-9 5-9-5z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/>',
  rural: '<path d="M3 20h18M5 20v-8l7-5 7 5v8M10 20v-5h4v5"/>',
  outro: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01"/>',
  mapa: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
  mais: '<path d="M12 5v14M5 12h14"/>',
  lista: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  turma: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 11a3 3 0 1 0 0-6M17 14c2.5.5 4 2.8 4 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="4"/>',
  galeria: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/>',
  alvo: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
  voltar: '<path d="M15 5l-7 7 7 7"/>',
  filtro: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  camadas: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  local: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  apoio: '<path d="M7 11v9H4v-9zM7 11l4-7c1.7 0 2.5 1 2.2 2.6L12.6 10H19a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.8 20H7"/>',
  positivo: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  negativo: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
  ok: '<path d="M5 12.5 10 17 19 7"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  imprimir: '<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z"/>',
  compartilhar: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>',
  escolaPin: '<path d="M4 10l8-5 8 5v10H4z"/><path d="M10 20v-5h4v5"/>'
};
export const ico = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.outro}</svg>`;

/* carinhas dos sentimentos (padrão, sem personagem) */
const BOCA = {
  alegria: 'M8 14c1.2 2 6.8 2 8 0', orgulho: 'M8.5 14.5c1.5 1.3 5.5 1.3 7 0', tranquilidade: 'M9 15h6',
  curiosidade: 'M11 15.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0', tristeza: 'M8.5 16.5c1.5-1.6 5.5-1.6 7 0',
  medo: 'M9 16.5c1-1.2 2-1.2 3 0s2 1.2 3 0', raiva: 'M8.5 16c1.5-1 5.5-1 7 0', nojo: 'M8.5 15.5l2-1 1.5 1 1.5-1 2 1'
};
const OLHOS = {
  alegria: '<path d="M8 10c.5-1 1.5-1 2 0M14 10c.5-1 1.5-1 2 0"/>', orgulho: '<path d="M8 10.5h2M14 10.5h2"/><path d="M7.5 8l2.5.5M16.5 8l-2.5.5"/>',
  tranquilidade: '<path d="M8 10.5c.6.6 1.4.6 2 0M14 10.5c.6.6 1.4.6 2 0"/>', curiosidade: '<circle cx="9" cy="10" r="1.2" fill="currentColor"/><circle cx="15" cy="10" r="1.6" fill="currentColor"/><path d="M13.5 7.2l3-.6"/>',
  tristeza: '<circle cx="9" cy="10.5" r="1" fill="currentColor"/><circle cx="15" cy="10.5" r="1" fill="currentColor"/><path d="M7.5 8.3l2.5-1M16.5 8.3l-2.5-1"/>',
  medo: '<circle cx="9" cy="10" r="1.6"/><circle cx="15" cy="10" r="1.6"/>',
  raiva: '<circle cx="9" cy="11" r="1" fill="currentColor"/><circle cx="15" cy="11" r="1" fill="currentColor"/><path d="M7.5 8l3 1.5M16.5 8l-3 1.5"/>',
  nojo: '<path d="M8 10.5h2.5M13.5 10.5H16"/>'
};
export function carinha(id, cor = 'currentColor', tam = 40) {
  return `<svg viewBox="0 0 24 24" width="${tam}" height="${tam}" fill="none" stroke="#14231b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="${cor}" stroke="none"/>${OLHOS[id] || ''}<path d="${BOCA[id] || 'M9 15h6'}"/></svg>`;
}

/* contorno simplificado do município (logo) */
export const CONTORNO = 'M0 67L3 56L18 60L26 55L29 45L39 41L38 36L60 29L58 21L65 19L64 14L84 17L97 10L98 3L105 0L114 4L114 13L123 20L129 22L142 18L146 24L165 18L182 0L193 2L200 18L196 41L187 50L189 55L200 57L199 65L193 65L192 75L172 108L192 155L181 157L160 176L152 166L140 168L137 164L124 167L125 174L120 179L95 193L72 163L42 164L9 175L13 165L7 154L9 143L19 138L31 124L20 112L13 96L18 88L9 83L0 67Z';
export const PINO = '<path d="M20 0 C31 0 40 9 40 20 C40 34 27 50 20 72 C13 50 0 34 0 20 C0 9 9 0 20 0Z" fill="#de824c"></path><circle cx="20" cy="20" r="7" fill="#fff"></circle><circle cx="20" cy="93" r="10" fill="#de824c"></circle>';
export function logo(claro = false) {
  const tinta = claro ? '#ffffff' : '#14231b';
  return `<span class="logo-pm" aria-label="Participa, Macacu!" role="img"><svg viewBox="-6 -6 212 205" class="logo-pm-mapa" aria-hidden="true"><path d="${CONTORNO}" fill="${tinta}"></path><circle cx="62" cy="80" r="14" fill="#de824c"></circle><circle cx="142" cy="50" r="13" fill="#c9b247"></circle><circle cx="120" cy="120" r="15" fill="#6da7d3"></circle><circle cx="68" cy="140" r="10" fill="#85cf42"></circle></svg><span class="logo-pm-txt" style="color:${tinta}"><b>PARTICIPA,</b><b>MACACU<svg viewBox="0 0 40 104" class="logo-pm-pino" aria-hidden="true">${PINO.replace('fill="#fff"', `fill="${claro ? '#14231b' : '#fff'}"`)}</svg></b></span></span>`;
}

/* limite do município (para conferir se o ponto está dentro) */
let _limite = null;
export async function limite(base = '../patrimonios/dados/base.json') {
  if (_limite) return _limite;
  const b = await fetch(base).then(r => r.json());
  _limite = b;
  return b;
}
export function dentro(lat, lon, geo) {
  const feats = geo.features ? geo.features : [geo];
  for (const f of feats) {
    const g = f.geometry || f;
    const polys = g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates];
    for (const p of polys) {
      const ring = p[0]; let ins = false;
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i], [xj, yj] = ring[j];
        if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) ins = !ins;
      }
      if (ins) return true;
    }
  }
  return false;
}

/* reduz a foto no aparelho (JPEG, até 1280 px, menos de ~600 mil caracteres) */
export async function reduzFoto(arquivo) {
  const url = URL.createObjectURL(arquivo);
  const im = await new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = erro; i.src = url; });
  URL.revokeObjectURL(url);
  let lado = 1280, q = .8, dado = '', w = 0, h = 0;
  for (let t = 0; t < 8; t++) {
    const k = Math.min(1, lado / Math.max(im.naturalWidth, im.naturalHeight));
    w = Math.round(im.naturalWidth * k); h = Math.round(im.naturalHeight * k);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    c.getContext('2d').drawImage(im, 0, 0, w, h);
    dado = c.toDataURL('image/jpeg', q);
    if (dado.length < 600000) break;
    if (q > .6) q -= .08; else lado = Math.round(lado * .85);
  }
  return {dado, w, h};
}

/* código de turma: 6 letras/números sem os que confundem */
export function novoCodigo() {
  const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let s = ''; const r = crypto.getRandomValues(new Uint32Array(6));
  for (const n of r) s += A[n % A.length];
  return s;
}
