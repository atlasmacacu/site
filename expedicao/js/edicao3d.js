// ===== Extras 3D da edição: modelos GLB, substituição de árvores/casas e texturas =====
// Usado pelo jogo (só o que foi publicado) e pelo editor (prévia ao vivo).
import { GLTFLoader } from "../mapa/GLTFLoader.js";
const ED = () => window.EDICAO;
const cacheGLB = new Map(), cacheTex = new Map();
let MODELOS = [];   // objetos colocados no mapa

export async function carregarGLB(M, id) {
  if (!cacheGLB.has(id)) cacheGLB.set(id, (async () => {
    const blob = await ED().asset(id), buf = await blob.arrayBuffer();
    const gltf = await new Promise((ok, erro) => new GLTFLoader().parse(buf, "", ok, erro));
    const obj = gltf.scene; obj.updateMatrixWorld(true);
    const box = new M.THREE.Box3().setFromObject(obj), tam = box.getSize(new M.THREE.Vector3()), cen = box.getCenter(new M.THREE.Vector3());
    const raiz = new M.THREE.Group(); obj.position.sub(new M.THREE.Vector3(cen.x, box.min.y, cen.z)); raiz.add(obj);   // base no chão, centrado
    raiz.traverse(o => { if (o.isMesh) { o.frustumCulled = true; const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => { if (m.map) m.map.anisotropy = 4; }); } });
    return { raiz, alt: Math.max(1e-6, tam.y), larg: Math.max(tam.x, tam.z), anims: gltf.animations || [] };
  })());
  return cacheGLB.get(id);
}

// junta todas as malhas do GLB em uma só geometria (para instanciar milhares de árvores/casas)
export function mesclar(M, raiz, alvoAlt, alvoLarg) {
  const T = M.THREE, P = [], N = [], C = [], U = []; let mapa = null, varias = false;
  raiz.updateMatrixWorld(true);
  raiz.traverse(o => {
    if (!o.isMesh || !o.geometry) return;
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.applyMatrix4(o.matrixWorld);
    if (!g.attributes.normal) g.computeVertexNormals();
    const mats = Array.isArray(o.material) ? o.material : [o.material], grupos = g.groups.length ? g.groups : [{ start: 0, count: g.attributes.position.count, materialIndex: 0 }];
    for (const gr of grupos) {
      const m = mats[gr.materialIndex] || mats[0], cor = m && m.color ? m.color : new T.Color(1, 1, 1);
      if (m && m.map) { if (mapa && mapa !== m.map) varias = true; mapa = mapa || m.map; }
      for (let i = gr.start; i < gr.start + gr.count; i++) {
        P.push(g.attributes.position.getX(i), g.attributes.position.getY(i), g.attributes.position.getZ(i));
        N.push(g.attributes.normal.getX(i), g.attributes.normal.getY(i), g.attributes.normal.getZ(i));
        const vc = g.attributes.color; C.push(cor.r * (vc ? vc.getX(i) : 1), cor.g * (vc ? vc.getY(i) : 1), cor.b * (vc ? vc.getZ(i) : 1));
        const uv = g.attributes.uv; U.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0);
      }
    }
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(P, 3)); geo.setAttribute("normal", new T.Float32BufferAttribute(N, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(C, 3)); geo.setAttribute("uv", new T.Float32BufferAttribute(U, 2));
  geo.computeBoundingBox(); const b = geo.boundingBox, s = new T.Vector3(); b.getSize(s);
  const k = Math.min(alvoAlt / Math.max(1e-6, s.y), alvoLarg ? alvoLarg / Math.max(1e-6, Math.max(s.x, s.z)) : Infinity);
  geo.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2); geo.scale(k, k, k);
  const mat = new T.MeshLambertMaterial({ vertexColors: true, map: varias ? null : mapa });
  return { geo, mat };
}

async function textura(M, id) {
  if (!cacheTex.has(id)) cacheTex.set(id, (async () => {
    const bmp = await createImageBitmap(await ED().asset(id)), t = new M.THREE.Texture(bmp);
    t.colorSpace = M.THREE.SRGBColorSpace; t.wrapS = t.wrapT = M.THREE.RepeatWrapping; t.anisotropy = 4; t.flipY = false; t.needsUpdate = true; return t;
  })());
  return cacheTex.get(id);
}

// texturas: { casa, telha, arv, rua, agua } com ids de arquivos (ou vazio para voltar ao padrão)
export async function aplicarTexturas(M, tex = {}) {
  const pegar = async id => id ? await textura(M, id) : null;
  const pares = [["casa", M.casas], ["telha", M.telhas], ["arv", M.arvores]];
  for (const [k, mesh] of pares) {
    if (!mesh) continue; const t = await pegar(tex[k]).catch(() => null);
    const ms = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of ms) { if (m.userData.mapaOrig === undefined) m.userData.mapaOrig = m.map || null; m.map = t || m.userData.mapaOrig; m.needsUpdate = true; }
  }
  const tr = await pegar(tex.rua).catch(() => null); M.TEXRUA.tex.value = tr; M.TEXRUA.usa.value = tr ? 1 : 0;
  const ta = await pegar(tex.agua).catch(() => null); M.AGUAS.uni.texAgua.value = ta; M.AGUAS.uni.usaTexAgua.value = ta ? 1 : 0;
}

// substituição: { arvore: { asset, alt, cores }, casa: { asset, alt, cores } }
export async function aplicarSubst(M, subst = {}) {
  const fazer = async (mesh, cfg, padraoAlt, larg) => {
    if (!mesh) return; mesh.userData.orig ??= { geo: mesh.geometry, mat: mesh.material };
    if (!cfg || !cfg.asset) { mesh.geometry = mesh.userData.orig.geo; mesh.material = mesh.userData.orig.mat; return; }
    const { raiz } = await carregarGLB(M, cfg.asset), { geo, mat } = mesclar(M, raiz, cfg.alt || padraoAlt, larg);
    mesh.geometry = geo; mesh.material = mat;
  };
  M.SUBST.arvore = subst.arvore && subst.arvore.asset ? subst.arvore : null;
  M.SUBST.casa = subst.casa && subst.casa.asset ? subst.casa : null;
  await fazer(M.arvores, M.SUBST.arvore, 2.3, null);
  await fazer(M.casas, M.SUBST.casa, 1.25, 1.2);
  if (M.telhas) M.telhas.visible = !M.SUBST.casa;
}

// modelos colocados: [{ id, asset, nome, x, z, rot, alt, dy }]
export function limparModelos(M) { for (const o of MODELOS) M.cena.remove(o); MODELOS = []; }
export async function criarModelo(M, m) {
  const { raiz, alt } = await carregarGLB(M, m.asset), o = raiz.clone(true);
  const k = (m.alt || 2) / alt; o.scale.setScalar(k); o.rotation.y = m.rot || 0;
  o.position.set(m.x, M.chao(m.x, m.z) + (m.dy || 0), m.z); o.userData.modelo = m; o.userData.altBase = alt; M.cena.add(o); MODELOS.push(o); return o;
}
export function posicionarModelo(M, o, m) {
  const k = (m.alt || 2) / (o.userData.altBase || 1);
  o.rotation.y = m.rot || 0; o.position.set(m.x, M.chao(m.x, m.z) + (m.dy || 0), m.z); if (o.userData.altBase) o.scale.setScalar(k);
}
export async function aplicarModelos(M, lista = []) {
  limparModelos(M);
  for (const m of lista) { try { await criarModelo(M, m); } catch (e) { console.warn("modelo", m.nome, e); } }
  return MODELOS;
}
export const modelos = () => MODELOS;

export async function aplicarExtras(M, E) {
  if (!E) return;
  if (E.estilo && E.estilo.tex) await aplicarTexturas(M, E.estilo.tex).catch(e => console.warn(e));
  if (E.subst) { await aplicarSubst(M, E.subst).catch(e => console.warn(e)); if (M.G) M.povoar(M.G.p.x, M.G.p.z); }
  if (E.modelos && E.modelos.length) {
    await aplicarModelos(M, E.modelos);
    if (!M.EDITOR) {   // no jogo, os modelos seguem a névoa (só aparecem nas áreas já exploradas)
      const ant = window.__aoPovoar; const vis = () => { for (const o of MODELOS) o.visible = M.visto(o.position.x, o.position.z); };
      window.__aoPovoar = (x, z) => { if (ant) ant(x, z); vis(); }; vis(); setInterval(vis, 1500);
    }
  }
}
