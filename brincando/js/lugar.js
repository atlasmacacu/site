// ===== Sons do lugar: sons das pessoas, da cidade e da roça (Sons do Macacu) =====
// Sons de gravações reais (ESC-50, Freesound; créditos em sons/CREDITOS.txt). Desenhos simples, feitos aqui.
const S = (c) => `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">${c}</svg>`;
export const LUGAR = [
  { id: "sino", nome: "Sino da igreja", cor: "#f6ecd9",
    explica: "É o sino da igreja! Na Sede, a Igreja Matriz fica na praça central. A Igreja de Sant’Anna de Japuíba é bem antiga: é de 1732!",
    arte: S(`<rect x="34" y="40" width="52" height="70" rx="4" fill="#f4f1ea" stroke="#5b4a3a" stroke-width="3"/>
      <path d="M28 44 L60 12 L92 44 Z" fill="#c8553d" stroke="#5b4a3a" stroke-width="3" stroke-linejoin="round"/>
      <rect x="57" y="2" width="6" height="16" fill="#5b4a3a"/><rect x="52" y="6" width="16" height="5" fill="#5b4a3a"/>
      <path d="M46 78 Q46 52 60 52 Q74 52 74 78 L78 84 L42 84 Z" fill="#f2b93b" stroke="#8a5a12" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="60" cy="88" r="5" fill="#8a5a12"/><rect x="50" y="96" width="20" height="14" rx="3" fill="#8a6a4a"/>
      <path d="M18 66 q-6 8 0 16 M10 60 q-10 14 0 28 M102 66 q6 8 0 16 M110 60 q10 14 0 28" fill="none" stroke="#e08a2c" stroke-width="3" stroke-linecap="round"/>`) },
  { id: "trem", nome: "Trem", cor: "#e3eef7",
    explica: "É um trem! Antigamente o trem passava por Cachoeiras de Macacu. A Estação Ferroviária de Papucaia existe até hoje!",
    arte: S(`<rect x="4" y="100" width="112" height="5" fill="#6b5a4a"/><g fill="#8a7a6a"><rect x="12" y="104" width="8" height="6"/><rect x="40" y="104" width="8" height="6"/><rect x="68" y="104" width="8" height="6"/><rect x="96" y="104" width="8" height="6"/></g>
      <rect x="18" y="50" width="60" height="38" rx="5" fill="#2f7d4f" stroke="#1d4a30" stroke-width="3"/>
      <rect x="62" y="30" width="38" height="58" rx="5" fill="#c8553d" stroke="#7a2e20" stroke-width="3"/>
      <rect x="69" y="38" width="24" height="18" rx="3" fill="#cfe9ff" stroke="#7a2e20" stroke-width="2"/>
      <rect x="26" y="36" width="12" height="16" fill="#3a3a3a"/><rect x="22" y="30" width="20" height="8" rx="2" fill="#3a3a3a"/>
      <circle cx="34" cy="18" r="8" fill="#e6e6e6"/><circle cx="22" cy="10" r="6" fill="#efefef"/><circle cx="46" cy="12" r="5" fill="#ececec"/>
      <g fill="#333" stroke="#ddd" stroke-width="3"><circle cx="32" cy="92" r="9"/><circle cx="58" cy="92" r="9"/><circle cx="86" cy="92" r="9"/></g>
      <rect x="100" y="70" width="12" height="6" fill="#7a2e20"/>`) },
  { id: "palmas", nome: "Palmas", cor: "#fdeede",
    explica: "São palmas! A gente bate palmas para comemorar, para agradecer e até para chamar alguém no portão.",
    arte: S(`<g transform="rotate(-18 50 64)"><rect x="30" y="34" width="34" height="56" rx="16" fill="#e8a77a" stroke="#9a5a36" stroke-width="3"/><rect x="22" y="56" width="12" height="26" rx="6" fill="#e8a77a" stroke="#9a5a36" stroke-width="3"/></g>
      <g transform="rotate(18 72 64)"><rect x="56" y="34" width="34" height="56" rx="16" fill="#f0b48a" stroke="#9a5a36" stroke-width="3"/><rect x="86" y="56" width="12" height="26" rx="6" fill="#f0b48a" stroke="#9a5a36" stroke-width="3"/></g>
      <g stroke="#f2b93b" stroke-width="4" stroke-linecap="round"><path d="M60 8 v14"/><path d="M34 14 l8 12"/><path d="M86 14 l-8 12"/></g>`) },
  { id: "passos", nome: "Passos", cor: "#ece6dc",
    explica: "São passos! Alguém está caminhando. Nas trilhas da mata, a gente anda devagar, em silêncio, para ouvir os bichos.",
    arte: S(`<g fill="#6b4f3a"><ellipse cx="38" cy="86" rx="11" ry="17"/><circle cx="30" cy="62" r="4"/><circle cx="37" cy="59" r="4"/><circle cx="44" cy="61" r="3.5"/><circle cx="49" cy="66" r="3"/>
      <ellipse cx="78" cy="48" rx="11" ry="17"/><circle cx="70" cy="24" r="4"/><circle cx="77" cy="21" r="4"/><circle cx="84" cy="23" r="3.5"/><circle cx="89" cy="28" r="3"/></g>`) },
  { id: "risada", nome: "Risada de criança", cor: "#fff3c4",
    explica: "É uma risada! Brincar com os amigos na escola e na praça deixa todo mundo feliz.",
    arte: S(`<circle cx="60" cy="62" r="40" fill="#f3c08f" stroke="#9a5a36" stroke-width="3"/><path d="M22 52 Q24 18 60 18 Q98 18 98 52 Q86 34 60 34 Q36 34 22 52 Z" fill="#4a2f1f"/>
      <path d="M40 56 q6 -8 12 0 M68 56 q6 -8 12 0" fill="none" stroke="#3a2a1f" stroke-width="4" stroke-linecap="round"/>
      <path d="M38 70 Q60 100 82 70 Z" fill="#8a2a2a" stroke="#3a2a1f" stroke-width="3" stroke-linejoin="round"/><path d="M48 84 Q60 94 72 84 Q60 80 48 84 Z" fill="#e86a6a"/>
      <circle cx="32" cy="72" r="6" fill="#f29b8a" opacity=".7"/><circle cx="88" cy="72" r="6" fill="#f29b8a" opacity=".7"/>`) },
  { id: "galo", nome: "Galo cantando", cor: "#fde6d6",
    explica: "É o galo cantando! Na roça, o galo canta bem cedinho, quando o dia está começando.",
    arte: S(`<path d="M30 70 Q14 40 26 24 Q34 46 42 52 Z" fill="#2f6b4f"/><path d="M26 74 Q8 58 12 40 Q26 58 38 62 Z" fill="#c8553d"/>
      <ellipse cx="58" cy="74" rx="30" ry="24" fill="#f0e6d6" stroke="#7a5a3a" stroke-width="3"/><path d="M70 66 Q72 30 82 26 Q96 26 96 42 Q96 56 84 66 Z" fill="#f0e6d6" stroke="#7a5a3a" stroke-width="3"/>
      <path d="M78 26 q2 -12 8 -6 q3 -10 8 -2 q6 -6 6 4 Q92 22 78 26 Z" fill="#d93a2a"/><path d="M96 38 l12 4 l-12 4 Z" fill="#f2b93b" stroke="#8a5a12" stroke-width="2"/>
      <path d="M92 50 q4 8 -2 12 q-6 -4 -2 -12 Z" fill="#d93a2a"/><circle cx="88" cy="36" r="3" fill="#222"/>
      <path d="M50 96 v14 m-6 0 h12 M66 96 v14 m-6 0 h12" stroke="#e0a02a" stroke-width="4" stroke-linecap="round"/>
      <path d="M108 22 q8 4 6 14 M104 10 q14 6 12 24" fill="none" stroke="#e08a2c" stroke-width="3" stroke-linecap="round"/>`) },
  { id: "motosserra", nome: "Motosserra", cor: "#e9efe2",
    explica: "É uma motosserra cortando uma árvore. Derrubar a mata sem cuidado faz mal aos rios, ao solo e aos bichos.",
    arte: S(`<rect x="8" y="96" width="104" height="14" rx="4" fill="#8bb04a"/><rect x="18" y="62" width="30" height="40" fill="#9a6a3a" stroke="#5b3a1f" stroke-width="3"/><ellipse cx="33" cy="62" rx="15" ry="6" fill="#e8c890" stroke="#5b3a1f" stroke-width="3"/>
      <ellipse cx="33" cy="62" rx="8" ry="3" fill="none" stroke="#b08850" stroke-width="2"/>
      <rect x="56" y="40" width="34" height="24" rx="6" fill="#f08a24" stroke="#8a4a12" stroke-width="3"/><path d="M60 40 q4 -14 22 -10" fill="none" stroke="#333" stroke-width="5" stroke-linecap="round"/>
      <rect x="8" y="46" width="52" height="12" rx="6" fill="#c9ced3" stroke="#555" stroke-width="3"/><g fill="#555"><rect x="12" y="43" width="3" height="4"/><rect x="20" y="43" width="3" height="4"/><rect x="28" y="43" width="3" height="4"/><rect x="36" y="43" width="3" height="4"/><rect x="44" y="43" width="3" height="4"/></g>
      <g fill="#c8a060"><rect x="44" y="86" width="5" height="4"/><rect x="52" y="80" width="4" height="4"/><rect x="58" y="88" width="5" height="3"/></g>`) },
  { id: "fogos", nome: "Fogos de artifício", cor: "#e3def3",
    explica: "São fogos de artifício! O barulho forte assusta muito os bichos, como os cachorros, os gatos e os passarinhos.",
    arte: S(`<rect x="0" y="0" width="120" height="120" rx="14" fill="#2b2f5a"/>
      <g stroke-linecap="round" stroke-width="4"><g stroke="#f2b93b"><path d="M40 40 v-20 M40 40 v20 M40 40 h-20 M40 40 h20 M40 40 l-14 -14 M40 40 l14 14 M40 40 l14 -14 M40 40 l-14 14"/></g>
      <g stroke="#ff6b8a"><path d="M84 60 v-16 M84 60 v16 M84 60 h-16 M84 60 h16 M84 60 l-11 -11 M84 60 l11 11 M84 60 l11 -11 M84 60 l-11 11"/></g>
      <g stroke="#7fd3ff"><path d="M44 92 v-12 M44 92 v12 M44 92 h-12 M44 92 h12 M44 92 l-8 -8 M44 92 l8 8 M44 92 l8 -8 M44 92 l-8 8"/></g></g>
      <g fill="#fff"><circle cx="98" cy="22" r="2"/><circle cx="16" cy="78" r="2"/><circle cx="104" cy="98" r="2"/><circle cx="70" cy="14" r="1.6"/></g>`) }
];
