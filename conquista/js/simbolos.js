// ===== CONQUISTA DE MACACU · SÍMBOLOS (desenhados para o jogo, no traço dos mapas do Atlas) =====
const P = {
  agua: '<path d="M12 2.8c3.2 4.6 6.4 7.7 6.4 11.4a6.4 6.4 0 0 1-12.8 0c0-3.7 3.2-6.8 6.4-11.4z"/><path d="M9.2 14.6a3 3 0 0 0 2.6 3" opacity=".7"/>',
  solo: '<path d="M2.5 15.5c3-1.2 6-1.2 9.5 0s6.5 1.2 9.5 0"/><path d="M2.5 19.2c3-1.2 6-1.2 9.5 0s6.5 1.2 9.5 0"/><path d="M12 14V8.5"/><path d="M12 10c-3.2 0-4.6-2.2-4.6-4.6 3.2 0 4.6 2.2 4.6 4.6z"/><path d="M12 9c3.2 0 4.6-2.2 4.6-4.6-3.2 0-4.6 2.2-4.6 4.6z"/>',
  ar: '<path d="M2.5 9h11a3.2 3.2 0 1 0-3.2-3.2"/><path d="M2.5 13.2h15.2a3.2 3.2 0 1 1-3.2 3.2"/><path d="M2.5 17.4h7"/>',
  energia: '<path d="M12.6 2.5c.8 4.2 5.4 5.6 5.4 10.9a6 6 0 0 1-12 0c0-3.3 2-4.6 2.4-7.4 1.3 1.1 2.1 2.4 2.6 4 .9-2.3.6-5 1.6-7.5z"/><path d="M12 20a2.4 2.4 0 0 1-2.4-2.4c0-1.6 1.3-2.2 2.4-3.8 1.1 1.6 2.4 2.2 2.4 3.8A2.4 2.4 0 0 1 12 20z"/>',
  vida: '<path d="M4.5 19.5C4.5 10.6 10.2 4.5 20 4.5c0 9.6-5.7 15.4-14.6 15"/><path d="M4.5 19.5l8.8-8.8"/><path d="M9.6 14.4h3.6M12.4 11.6V8.6"/>',
  montanha: '<path d="M1.8 20.2 8.6 8.4l3.6 5.6 3-4.2 7 10.4z"/><path d="M6.6 11.8l2 2.4 1.8-1.6"/>',
  nuvem: '<path d="M6.8 18.5h10.6a4.1 4.1 0 0 0 .5-8.2 5.7 5.7 0 0 0-11-1A4.6 4.6 0 0 0 6.8 18.5z"/><path d="M10.4 14.6a1.6 1.6 0 1 1 1.6 1.6c-1.7 0-3-1.3-3-3"/>',
  explorar: '<circle cx="10.4" cy="10.4" r="6.2"/><path d="M15 15l6 6"/><path d="M7.6 9.2a3 3 0 0 1 2.4-2" opacity=".7"/>',
  conquistar: '<path d="M5.5 21.5V3"/><path d="M5.5 4c3.2-1.6 5.4 1.6 8.6 0s4.4-.6 5.4 0v8.4c-1-.6-2.2-1.6-5.4 0s-5.4-1.6-8.6 0"/>',
  disputar: '<path d="M3 8h13l-3.2-3.2"/><path d="M21 16H8l3.2 3.2"/>',
  cuidar: '<path d="M12 13.5V7.8"/><path d="M12 9.6c-3 0-4.4-2-4.4-4.4 3 0 4.4 2 4.4 4.4z"/><path d="M12 8.6c3 0 4.4-2 4.4-4.4-3 0-4.4 2-4.4 4.4z"/><path d="M2.8 15.2c2.4-.2 4.6.9 6.4 2.6h5c1.2 0 1.2 1.8 0 1.8H9.6"/><path d="M14.2 19.6l5-2.4c1.2-.6 2.2.9 1.1 1.7L14.6 22H7.2l-4.4-2"/>',
  extrair: '<path d="M4.2 20.4 14.8 9.8"/><path d="M11.6 4.4c3.6-1.6 7.4-.4 9 2.8-3.2-1.2-5.4-.6-7.6 1.4"/><path d="M13 8.6l2.6 2.6"/>',
  negociar: '<path d="M3 9.5h12.5l-3-3"/><path d="M21 14.5H8.5l3 3"/><circle cx="19.2" cy="9.5" r="1.4"/><circle cx="4.8" cy="14.5" r="1.4"/>',
  missao: '<rect x="3" y="5.5" width="18" height="13" rx="1.6"/><path d="M3.4 6.2 12 12.6l8.6-6.4"/>',
  relogio: '<circle cx="12" cy="12.6" r="8"/><path d="M12 8.4v4.4l3 1.8"/><path d="M9.6 2.6h4.8"/>',
  escudo: '<path d="M12 2.8 19.6 5.6v6.2c0 4.6-3.2 8-7.6 9.6-4.4-1.6-7.6-5-7.6-9.6V5.6z"/>',
  bussola: '<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4 13.4 13.4 8.4 15.6 10.6 10.6z"/>',
  livro: '<path d="M12 6.4C9.6 4.8 6.6 4.4 3 4.8v13.6c3.6-.4 6.6 0 9 1.6 2.4-1.6 5.4-2 9-1.6V4.8c-3.6-.4-6.6 0-9 1.6z"/><path d="M12 6.4V20"/>',
  carimbo: '<path d="M9 3.4h6v5.2l3.2 3.2H5.8L9 8.6z"/><path d="M4.2 14h15.6v3.4H4.2z"/><path d="M6 20.6h12"/>',
  trofeu: '<path d="M7.6 4h8.8v4.6a4.4 4.4 0 0 1-8.8 0z"/><path d="M7.6 6H4.4c0 2.6 1.4 4 3.4 4.2M16.4 6h3.2c0 2.6-1.4 4-3.4 4.2"/><path d="M12 13v3.8M8.4 20.4h7.2M9.6 16.8h4.8v3.6H9.6z"/>',
  som: '<path d="M4 9.4h3.6L12.4 5v14l-4.8-4.4H4z"/><path d="M15.6 9.2a4 4 0 0 1 0 5.6M18.2 6.6a7.6 7.6 0 0 1 0 10.8"/>',
  semsom: '<path d="M4 9.4h3.6L12.4 5v14l-4.8-4.4H4z"/><path d="M16 9.6l4.8 4.8M20.8 9.6 16 14.4"/>',
  fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
  voltar: '<path d="M14.6 5.6 8.2 12l6.4 6.4"/>',
  mapa: '<path d="M3 6.2 8.6 4l6.8 2.4L21 4.2v13.6L15.4 20l-6.8-2.4L3 19.8z"/><path d="M8.6 4v13.6M15.4 6.4V20"/>',
  alerta: '<path d="M12 3.4 21.4 20H2.6z"/><path d="M12 9.6v4.6"/><circle cx="12" cy="17.2" r=".6"/>',
  pessoa: '<circle cx="12" cy="8" r="3.6"/><path d="M4.6 20.4c.8-4 3.6-6 7.4-6s6.6 2 7.4 6"/>',
  robo: '<rect x="5" y="8" width="14" height="11" rx="2.4"/><path d="M12 4.4V8M9.2 13h.01M14.8 13h.01M9.4 16.4h5.2"/><circle cx="12" cy="3.6" r="1"/>',
  ok: '<path d="M4.6 12.6 9.6 17.4 19.4 6.6"/>',
  replay: '<path d="M4.2 12a7.8 7.8 0 1 0 2.4-5.6"/><path d="M4.2 3.6v4.6h4.6"/>',
  relatorio: '<path d="M6 3h9l4 4v14H6z"/><path d="M14.6 3v4.4H19M9 12.4h7M9 15.8h7M9 9h3"/>',
  enchente: '<path d="M2.6 16.6c1.6-1.2 3-1.2 4.6 0s3 1.2 4.6 0 3-1.2 4.6 0 3 1.2 4.6 0"/><path d="M2.6 20.4c1.6-1.2 3-1.2 4.6 0s3 1.2 4.6 0 3-1.2 4.6 0 3 1.2 4.6 0"/><path d="M6 13V8.6L12 4l6 4.6V13"/>',
  deslizamento: '<path d="M2.6 20.4h18.8L9.4 5.4z"/><circle cx="16.4" cy="9" r="1.6"/><circle cx="19" cy="13.4" r="1.2"/><path d="M8.4 12.6l2.4 1.6M11 16.2l2.6.6"/>',
  fogo: '<path d="M12.6 2.5c.8 4.2 5.4 5.6 5.4 10.9a6 6 0 0 1-12 0c0-3.3 2-4.6 2.4-7.4 1.3 1.1 2.1 2.4 2.6 4 .9-2.3.6-5 1.6-7.5z"/>',
  seca: '<circle cx="12" cy="8.6" r="3.6"/><path d="M12 1.8v1.4M5.4 8.6H4M20 8.6h-1.4M7.4 4l1 1M16.6 4l-1 1"/><path d="M3 20.4l3.4-3 2.6 2 3-3.4 2.6 2.4 2.8-2.2 3.6 4.2z"/>',
  lixo: '<path d="M5 7h14l-1.3 13a1.6 1.6 0 0 1-1.6 1.4H7.9a1.6 1.6 0 0 1-1.6-1.4z"/><path d="M3.5 7h17"/><path d="M9.5 7V4.4h5V7"/><path d="M10 11v6.6M14 11v6.6"/>',
};
export const SIMBOLO_LIDER = { lontrilha: "bussola", hidrosfera: "agua", atmosfera: "ar", litosfera: "montanha", pirosfera: "energia", biosfera: "vida" };
export const SIMBOLO_REC = { agua: "agua", solo: "solo", ar: "ar", energia: "energia", vida: "vida" };
export function icone(nome, cls = "", larg = 2) {
  return `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${larg}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[nome] || P.mapa}</svg>`;
}
// estandarte (bandeira de tecido) com o símbolo do líder
export function estandarte(cor, simbolo, larg = 64) {
  return `<svg class="estandarte" viewBox="0 0 64 92" width="${larg}" aria-hidden="true"><defs><linearGradient id="dobra${cor.slice(1)}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".3" stop-color="#fff" stop-opacity=".10"/><stop offset=".6" stop-color="#000" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs>
  <path d="M6 4h52" stroke="#5a3d22" stroke-width="4" stroke-linecap="round"/><circle cx="6" cy="4" r="3.4" fill="#c9a24a"/><circle cx="58" cy="4" r="3.4" fill="#c9a24a"/>
  <path d="M10 6h44v66l-22 14-22-14z" fill="${cor}"/><path d="M10 6h44v66l-22 14-22-14z" fill="url(#dobra${cor.slice(1)})"/>
  <path d="M14 10h36v59l-18 11.6L14 69z" fill="none" stroke="#fff6dd" stroke-width="1.6" stroke-dasharray="3 2.4" opacity=".75"/>
  <g transform="translate(16 26) scale(1.33)" fill="none" stroke="#fff6dd" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${P[simbolo] || ""}</g></svg>`;
}
