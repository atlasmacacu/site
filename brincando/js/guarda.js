// ===== Gaveta grande do aparelho (IndexedDB) para o Pinta e o Desenha =====
// O localStorage só aceita uns 5 MB para o site inteiro e, quando enche, para de salvar sem avisar.
// As pinturas e os desenhos em andamento ficam aqui, onde cabe muito mais.
let dbp = null;
function abre() {
  if (!dbp) dbp = new Promise((ok, erro) => {
    try {
      const r = indexedDB.open("brincando", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("kv");
      r.onsuccess = () => ok(r.result); r.onerror = () => erro(r.error);
    } catch (e) { erro(e); }
  });
  return dbp;
}
const pedido = (modo, faz) => abre().then(db => new Promise((ok, erro) => { const tx = db.transaction("kv", modo), r = faz(tx.objectStore("kv")); tx.oncomplete = () => ok(r?.result); tx.onerror = () => erro(tx.error); }));
export const pega = k => pedido("readonly", s => s.get(k)).catch(() => undefined);
export const poe = (k, v) => pedido("readwrite", s => s.put(v, k)).then(() => true).catch(e => { console.warn("guarda", e); return false; });
export const tira = k => pedido("readwrite", s => s.delete(k)).catch(() => {});
