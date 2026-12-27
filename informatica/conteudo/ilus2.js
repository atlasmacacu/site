/* Ilustrações dos módulos 5 a 10 (SVG desenhado para o curso, sem marcas). */
window.ILUS = window.ILUS || {};
Object.assign(window.ILUS, {
  endereco: `<svg viewBox="0 0 640 210" role="img" aria-label="Partes de um endereço da internet: o cadeado, o domínio e a página" font-family="Montserrat,Arial,sans-serif" font-size="14">
  <rect x="20" y="40" width="600" height="56" rx="28" fill="#f1f3f4" stroke="#c9ced3"/>
  <rect x="44" y="56" width="18" height="14" rx="2" fill="#2e7d32"/><path d="M47 56v-5a6 6 0 0 1 12 0v5" fill="none" stroke="#2e7d32" stroke-width="3"/>
  <text x="80" y="74" font-size="22" fill="#777">https://</text><text x="172" y="74" font-size="22" font-weight="700" fill="#1a5fb4">atlasmacacu.com.br</text><text x="398" y="74" font-size="22" fill="#a34d12">/mapas</text>
  <path d="M53 104v30M120 104v30M285 104v30M440 104v30" stroke="#999" stroke-dasharray="3 3"/>
  <g font-weight="700"><text x="22" y="156" fill="#2e7d32">Cadeado</text><text x="98" y="156" fill="#555">https</text><text x="220" y="156" fill="#1a5fb4">Domínio: de quem é o site</text><text x="400" y="156" fill="#a34d12">Página dentro do site</text></g>
  <g fill="#555" font-size="12"><text x="22" y="176">conexão protegida</text><text x="98" y="176">(o navegador</text><text x="98" y="192">esconde às vezes)</text><text x="220" y="176">.gov.br = governo · .edu.br = escolas</text><text x="400" y="176">muda a cada página</text></g>
</svg>`,
  resultados: `<svg viewBox="0 0 640 260" role="img" aria-label="Uma página de resultados de pesquisa com um anúncio patrocinado no alto" font-family="Montserrat,Arial,sans-serif" font-size="13">
  <rect x="10" y="10" width="620" height="240" rx="10" fill="#fff" stroke="#ccd"/>
  <rect x="30" y="24" width="360" height="30" rx="15" fill="#f1f3f4" stroke="#ccd"/><text x="48" y="44" fill="#333">população Cachoeiras de Macacu</text>
  <rect x="26" y="66" width="440" height="56" rx="8" fill="#fff8e1"/><text x="38" y="84" font-weight="800" fill="#7a5b00" font-size="11">PATROCINADO</text><text x="38" y="102" fill="#1a5fb4" font-size="15">Ganhe um tablet GRÁTIS hoje!</text><text x="38" y="116" fill="#666" font-size="11">premio-tablet.exemplo</text>
  <text x="38" y="146" fill="#1a5fb4" font-size="15">Cachoeiras de Macacu (RJ) | IBGE</text><text x="38" y="161" fill="#1e6b3a" font-size="11">ibge.gov.br/cidades/cachoeiras-de-macacu</text><text x="38" y="176" fill="#555" font-size="11">População no último censo, área e outros dados oficiais.</text>
  <text x="38" y="204" fill="#1a5fb4" font-size="15">10 CURIOSIDADES INCRÍVEIS!!!</text><text x="38" y="219" fill="#1e6b3a" font-size="11">curiosidadesincriveis.exemplo</text><text x="38" y="234" fill="#555" font-size="11">Você não vai acreditar na número 7!!!</text>
  <g font-weight="700" font-size="12"><path d="M470 94h30" stroke="#d13438" stroke-width="2"/><text x="506" y="90" fill="#d13438">Anúncio: alguém</text><text x="506" y="105" fill="#d13438">pagou para aparecer</text>
  <path d="M470 152h30" stroke="#2e7d32" stroke-width="2"/><text x="506" y="148" fill="#2e7d32">Fonte oficial</text><text x="506" y="163" fill="#2e7d32">(.gov.br)</text>
  <path d="M470 210h30" stroke="#a36b00" stroke-width="2"/><text x="506" y="206" fill="#a36b00">Sem autor, sem</text><text x="506" y="221" fill="#a36b00">fonte: desconfie</text></g>
</svg>`,
  golpe: `<svg viewBox="0 0 640 300" role="img" aria-label="Um e-mail de golpe com os sinais de alerta marcados" font-family="Montserrat,Arial,sans-serif" font-size="13">
  <rect x="10" y="10" width="400" height="280" rx="10" fill="#fff" stroke="#ccd"/>
  <text x="28" y="40" font-weight="700" font-size="15">URGENTE: sua conta será bloqueada!</text>
  <text x="28" y="62" fill="#555">De: Banco Seguro &lt;alerta@bancoseguro-atualiza.xyz&gt;</text>
  <text x="28" y="96">Prezado cliente,</text><text x="28" y="118">confirme seus dados e sua senha</text><text x="28" y="136">em até 24 horas para não perder</text><text x="28" y="154">o acesso à sua conta.</text>
  <rect x="28" y="172" width="250" height="30" rx="6" fill="#1a5fb4"/><text x="40" y="192" fill="#fff" font-weight="700">www.bancoseguro.com.br</text>
  <rect x="28" y="214" width="360" height="24" rx="4" fill="#f1f3f4"/><text x="36" y="231" fill="#a4262c" font-size="12">Este link leva para: bancoseguro-atualiza.xyz/login</text>
  <g font-size="12.5" font-weight="700" fill="#a4262c">
   <circle cx="436" cy="36" r="11" fill="#d13438"/><text x="432" y="41" fill="#fff">1</text><text x="454" y="34">Pressa e ameaça</text><text x="454" y="50" font-weight="400" fill="#333">"urgente", "24 horas"</text>
   <circle cx="436" cy="88" r="11" fill="#d13438"/><text x="432" y="93" fill="#fff">2</text><text x="454" y="86">Endereço estranho</text><text x="454" y="102" font-weight="400" fill="#333">não é o do banco (.xyz)</text>
   <circle cx="436" cy="140" r="11" fill="#d13438"/><text x="432" y="145" fill="#fff">3</text><text x="454" y="138">Pede senha ou dinheiro</text><text x="454" y="154" font-weight="400" fill="#333">ninguém sério pede assim</text>
   <circle cx="436" cy="192" r="11" fill="#d13438"/><text x="432" y="197" fill="#fff">4</text><text x="454" y="190">Link disfarçado</text><text x="454" y="206" font-weight="400" fill="#333">mostra um endereço,</text><text x="454" y="222" font-weight="400" fill="#333">leva para outro</text>
  </g>
  <path d="M424 36H300M424 88H330M424 140H250M424 192H290" stroke="#d13438" stroke-dasharray="3 3"/>
</svg>`,
  docbarra: `<svg viewBox="0 0 640 230" role="img" aria-label="A barra de ferramentas de um editor de texto, com as partes marcadas" font-family="Montserrat,Arial,sans-serif" font-size="13">
  <rect x="10" y="30" width="620" height="46" rx="23" fill="#edf2fa"/>
  <text x="34" y="59" font-size="18">↶</text><rect x="70" y="42" width="120" height="24" rx="4" fill="#fff" stroke="#ccd"/><text x="80" y="59">Texto normal ▾</text>
  <text x="214" y="60" font-size="18" font-weight="800">N</text><text x="246" y="60" font-size="18" font-style="italic">I</text><text x="272" y="60" font-size="18" text-decoration="underline">S</text>
  <path d="M320 46h16M320 52h10M320 58h16M320 64h10" stroke="#333" stroke-width="2"/><path d="M352 46h16M355 52h10M352 58h16M355 64h10" stroke="#333" stroke-width="2"/><path d="M384 46h16M390 52h10M384 58h16M390 64h10" stroke="#333" stroke-width="2"/>
  <text x="420" y="60" font-size="15">• ≡</text><text x="470" y="60">🖼 Imagem</text><text x="560" y="60">▦ Tabela</text>
  <rect x="80" y="110" width="480" height="110" fill="#fff" stroke="#ddd"/><text x="320" y="146" text-anchor="middle" font-size="22" font-weight="800">Feira de Ciências</text><text x="100" y="178">Venha conhecer os trabalhos sobre os rios.</text><text x="100" y="202" font-weight="800">Dia: 20 de novembro</text>
  <g font-size="11.5" font-weight="700" fill="#1a5fb4"><text x="18" y="22">desfazer</text><text x="78" y="22">estilo: Título, Subtítulo</text><text x="212" y="22">negrito · itálico · sublinhado</text><text x="318" y="22">alinhamento</text><text x="424" y="22">lista</text><text x="476" y="22">inserir imagem e tabela</text></g>
</svg>`,
  planilha: `<svg viewBox="0 0 640 270" role="img" aria-label="Uma planilha com colunas de letras, linhas de números e a célula B3 selecionada" font-family="Montserrat,Arial,sans-serif" font-size="13">
  <rect x="40" y="20" width="420" height="28" fill="#fff" stroke="#ccd"/><text x="52" y="39" fill="#555">B3</text><text x="96" y="39" fill="#999" font-style="italic">fx</text><text x="124" y="39">200</text>
  <g stroke="#d9d9d9" fill="#fff">${["", "A", "B", "C"].map((c, k) => `<rect x="${40 + (k ? 40 + (k - 1) * 140 : 0)}" y="56" width="${k ? 140 : 40}" height="26" fill="#f3f3f3"/>`).join("")}
  ${Array.from({ length: 6 }, (_, l) => `<rect x="40" y="${82 + l * 26}" width="40" height="26" fill="#f3f3f3"/>` + [0, 1, 2].map(c => `<rect x="${80 + c * 140}" y="${82 + l * 26}" width="140" height="26"/>`).join("")).join("")}</g>
  <g text-anchor="middle" fill="#555"><text x="150" y="74">A</text><text x="290" y="74">B</text><text x="430" y="74">C</text>${Array.from({ length: 6 }, (_, l) => `<text x="60" y="${100 + l * 26}">${l + 1}</text>`).join("")}</g>
  <g><text x="88" y="100" font-weight="800">Mês</text><text x="228" y="100" font-weight="800">Chuva (mm)</text><text x="88" y="126">jan</text><text x="88" y="152">fev</text><text x="88" y="178">mar</text><text x="88" y="204">abr</text><text x="88" y="230">mai</text>
  <g text-anchor="end"><text x="352" y="126">177</text><text x="352" y="152">200</text><text x="352" y="178">154</text><text x="352" y="204">120</text><text x="352" y="230">66</text></g></g>
  <rect x="220" y="134" width="140" height="26" fill="none" stroke="#1a73e8" stroke-width="3"/>
  <g font-size="12.5" font-weight="700"><path d="M480 69h-40" stroke="#a34d12" stroke-width="2"/><text x="486" y="66" fill="#a34d12">Coluna: uma letra</text>
  <path d="M480 113H86" stroke="#2e7d32" stroke-width="2" stroke-dasharray="4 3"/><text x="486" y="110" fill="#2e7d32">Linha: um número</text>
  <path d="M480 147h-118" stroke="#1a73e8" stroke-width="2"/><text x="486" y="144" fill="#1a73e8">Célula B3:</text><text x="486" y="160" fill="#1a73e8">coluna B, linha 3</text>
  <path d="M480 34h-18" stroke="#555" stroke-width="2"/><text x="486" y="31" fill="#555">Barra de fórmulas</text></g>
</svg>`,
  captura: `<svg viewBox="0 0 640 200" role="img" aria-label="Teclas para fazer captura de tela no computador e no tablet" font-family="Montserrat,Arial,sans-serif" font-size="14">
  <g font-weight="800" text-anchor="middle"><rect x="30" y="40" width="110" height="56" rx="8" fill="#fff" stroke="#8a8f96" stroke-width="2"/><text x="85" y="74">Windows</text>
  <text x="160" y="76" font-size="22">+</text><rect x="180" y="40" width="100" height="56" rx="8" fill="#fff" stroke="#8a8f96" stroke-width="2"/><text x="230" y="74">Shift</text>
  <text x="300" y="76" font-size="22">+</text><rect x="320" y="40" width="56" height="56" rx="8" fill="#fff" stroke="#8a8f96" stroke-width="2"/><text x="348" y="74">S</text></g>
  <text x="30" y="124" font-weight="700">No computador: escolhe a área e copia a captura.</text><text x="30" y="144" fill="#555" font-size="12.5">Também dá para usar a tecla PrtSc (Print Screen).</text>
  <rect x="440" y="24" width="160" height="110" rx="12" fill="#2b2f36"/><rect x="452" y="36" width="136" height="86" fill="#6da7d3"/><rect x="600" y="44" width="8" height="22" rx="2" fill="#d13438"/><rect x="600" y="74" width="8" height="30" rx="2" fill="#1a5fb4"/>
  <g font-size="12" font-weight="700"><text x="470" y="162" fill="#d13438">Energia</text><text x="534" y="162" fill="#1a5fb4">+ Volume −</text><text x="440" y="184" fill="#333">No tablet: aperte os dois juntos</text></g>
</svg>`,
  checar: `<svg viewBox="0 0 640 200" role="img" aria-label="Quatro passos para checar uma notícia" font-family="Montserrat,Arial,sans-serif" font-size="13">
  ${[["1", "Desconfie", "título exagerado,", "pede para repassar", "#d13438"], ["2", "Leia tudo", "não só o título;", "veja data e autor", "#e8a91f"], ["3", "Procure a fonte", "agências de checagem", "e sites oficiais", "#1a5fb4"], ["4", "Na dúvida,", "não compartilhe", "e avise quem mandou", "#2e7d32"]].map(([n, a, b, c, cor], k) => `<g transform="translate(${18 + k * 155} 20)"><rect width="140" height="160" rx="14" fill="#fff" stroke="${cor}" stroke-width="3"/><circle cx="70" cy="38" r="22" fill="${cor}"/><text x="70" y="46" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">${n}</text><text x="70" y="90" text-anchor="middle" font-weight="800" font-size="15">${a}</text><text x="70" y="114" text-anchor="middle" fill="#444" font-size="11.5">${b}</text><text x="70" y="131" text-anchor="middle" fill="#444" font-size="11.5">${c}</text></g>`).join("")}
</svg>`
});
