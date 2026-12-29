// ===== Botão e janela da conta opcional do Brincando =====
import { el, fala } from "./base.js";
import { iniciar, entrar, sair, aoMudar, usuario } from "./conta-b.js?v=1";

export const NUVEM = '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a1e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M7 18h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.2 4.4 4.4 0 0 0 7 18z" fill="#8fd3ff"/><path d="M12 15v-4.5M9.8 12.5 12 10.3l2.2 2.2"/></svg>';

// janela para o adulto: explica, entra ou sai. Devolve a conta (ou null)
export function janelaConta({ motivo = "" } = {}) {
  return new Promise(ok => {
    const u = usuario();
    const f = el("div", { class: "premio conta-b", role: "dialog", "aria-label": "Guardar na conta" });
    f.innerHTML = `<div class="cartao envio">
      <h2>${u ? "Guardando na conta" : "Guardar na conta"}</h2>
      ${u ? `<p>As figurinhas, as pinturas e os desenhos guardados estão na conta <b>${u.email}</b>. Em outro aparelho, é só entrar com a mesma conta.</p>`
          : `<p>${motivo || "Não é preciso entrar para brincar."} Se um <b>adulto</b> entrar com uma conta Google, as figurinhas do álbum, as pinturas do Pinta Macacu e os desenhos guardados no Desenha Macacu ficam na conta e aparecem em qualquer aparelho.</p><p class="cb-nota">É a mesma conta dos outros jogos do Atlas Macacu. Não pedimos o nome da criança.</p>`}
      <p class="msg" aria-live="polite"></p>
      <div class="cb-bts">${u ? `<a class="grande-btn claro" href="meus.html">Meus desenhos</a><button class="grande-btn claro" type="button" data-sair>Sair da conta</button>`
          : `<button class="grande-btn" type="button" data-entra>Entrar com Google</button>`}
        <button class="grande-btn claro" type="button" data-fecha>Voltar</button></div>
    </div>`;
    const fim = r => { f.remove(); ok(r); };
    f.onclick = e => { if (e.target === f) fim(usuario()); };
    f.querySelector("[data-fecha]").onclick = () => fim(usuario());
    const be = f.querySelector("[data-entra]");
    if (be) be.onclick = async () => {
      const m = f.querySelector(".msg"); be.disabled = true; m.textContent = "Abrindo a janela do Google...";
      try { const r = await entrar(); fala("Pronto! Agora tudo fica guardado na conta."); fim(r); }
      catch (e) { be.disabled = false; m.textContent = /popup-closed|cancelled/.test(String(e.code || e)) ? "A janela foi fechada. Tente de novo." : /popup-blocked/.test(String(e.code || e)) ? "O navegador bloqueou a janela do Google. Libere as janelas deste site e tente de novo." : "Não deu para entrar agora. Confira a internet e tente de novo."; }
    };
    const bs = f.querySelector("[data-sair]");
    if (bs) bs.onclick = async () => { await sair(); fim(null); };
    document.body.append(f);
  });
}
// botão "Guardar na conta" (tela inicial); atualiza o texto quando a conta muda
export function botaoConta(btn, aoTrocar) {
  if (!btn) return;
  const poe = u => { btn.innerHTML = `<span class="ic">${NUVEM}</span>${u ? "Guardando na conta" : "Guardar na conta"}`; btn.classList.toggle("ligada", !!u); aoTrocar && aoTrocar(u); };
  poe(null); aoMudar(poe); iniciar();
  btn.onclick = () => janelaConta();
}
