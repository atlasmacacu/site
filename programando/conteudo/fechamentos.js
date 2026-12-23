/* Resumo e folha de consulta de cada unidade (aparecem na página da unidade). */
(function () {
const F = {
  u0: {
    pontos: [
      "Programar é escrever instruções que o computador segue ao pé da letra, na ordem.",
      "Um site é uma pasta de arquivos guardada num servidor; o navegador pega uma cópia e mostra.",
      "HTML diz o que existe, CSS diz como aparece e JavaScript faz a página reagir.",
      "Errar é normal: leia a mensagem, ache a linha, mude uma coisa por vez e teste."
    ],
    cola: [
      ["<h1>Título</h1>", "um título grande (HTML)"],
      ["<p>Texto</p>", "um parágrafo (HTML)"],
      ["color: #de824c;", "muda a cor do texto (CSS)"],
      ["const nome = \"Ana\";", "guarda um valor numa caixa com nome (JavaScript)"],
      ["Ctrl + U", "mostra o código de um site no navegador"],
      ["F12", "abre as ferramentas do desenvolvedor, com o Console"]
    ]
  },
  u1: {
    pontos: [
      "Toda página tem a mesma estrutura: <html>, <head> (informações) e <body> (o que aparece).",
      "Etiquetas organizam o conteúdo: títulos, parágrafos, listas, links, imagens e as partes da página.",
      "O CSS escolhe a quem se aplica (seletor) e o que muda (propriedade: valor;).",
      "Cada elemento é uma caixa com conteúdo, padding, borda e margin; flex e grid organizam as caixas.",
      "Variáveis de CSS e @media deixam o site organizado e bonito também no celular.",
      "O GitHub Pages publica o site de graça, com um endereço que qualquer pessoa pode abrir."
    ],
    cola: [
      ["<!DOCTYPE html>", "primeira linha de toda página"],
      ["<h1> ... <h6>", "títulos, do mais importante ao menos importante"],
      ["<a href=\"endereço\">texto</a>", "um link"],
      ["<img src=\"img/foto.jpg\" alt=\"descrição\">", "uma imagem, com descrição para quem não enxerga"],
      ["<ul><li>item</li></ul>", "uma lista com marcadores (<ol> numera)"],
      ["<header> <nav> <main> <section> <footer>", "as partes da página"],
      ["seletor { propriedade: valor; }", "o formato de toda regra de CSS"],
      [".classe   #id", "seletores de classe e de id"],
      ["padding / border / margin", "espaço de dentro, borda e espaço de fora"],
      ["display: flex; gap: 10px;", "coloca os filhos lado a lado"],
      ["display: grid; grid-template-columns: ...", "organiza em colunas"],
      ["--principal: #de824c;  var(--principal)", "cria e usa uma variável de CSS"],
      ["@media (max-width: 600px) { ... }", "regras só para telas pequenas"]
    ]
  },
  u2: {
    pontos: [
      "Variáveis guardam valores: textos, números, verdadeiro ou falso, listas e objetos.",
      "O JavaScript encontra elementos da página (querySelector) e muda o que aparece (textContent).",
      "Laços repetem tarefas; condições (if e else) tomam decisões.",
      "Funções dão nome a um conjunto de passos, recebem parâmetros e devolvem resultados com return.",
      "Eventos fazem o jogo esperar o jogador: clique, tecla, formulário enviado.",
      "console.log mostra o que o programa está pensando e ajuda a achar erros."
    ],
    cola: [
      ["const x = 1;   let y = 2;", "caixa que não muda e caixa que muda"],
      ["\"texto\" + 5", "junta texto e número: \"texto5\""],
      ["typeof x", "diz o tipo do valor"],
      ["[\"A\", \"B\"]   lista[0]   lista.length", "lista, primeiro item e tamanho"],
      ["{ nome: \"Ana\" }   ficha.nome", "objeto e um campo dele"],
      ["document.querySelector(\"#id\")", "encontra um elemento da página"],
      ["elemento.textContent = \"...\"", "troca o texto do elemento"],
      ["document.createElement(\"div\")   pai.appendChild(filho)", "cria um elemento e coloca na página"],
      ["for (let i = 0; i < 5; i++) { }", "repete 5 vezes"],
      ["if (a === b) { } else { }", "decide (=== compara, !== diferente)"],
      ["function f(a) { return a * 2; }", "função com parâmetro e resultado"],
      ["el.addEventListener(\"click\", function () { })", "espera um evento"],
      ["Math.floor(Math.random() * n)", "sorteia um número de 0 até n − 1"],
      ["console.log(valor)", "mostra o valor no Console"]
    ]
  },
  u3: {
    pontos: [
      "O SVG desenha com números: retângulos, círculos, linhas, textos e formas livres (path).",
      "Mapas de verdade são listas de dados (id, nome, forma) desenhadas com um laço.",
      "Um só ouvinte de clique no mapa descobre qual localidade foi clicada (closest e data-id).",
      "Embaralhar e pegar os primeiros itens sorteia sem repetir.",
      "O estado do jogo (fila, rodada, acertos) e as funções proxima e responder organizam as rodadas.",
      "setInterval conta o tempo; localStorage e JSON guardam o ranking no navegador."
    ],
    cola: [
      ["<svg viewBox=\"0 0 400 300\">", "a janela do desenho (mudar é dar zoom)"],
      ["<rect> <circle> <line> <text>", "formas básicas do SVG"],
      ["<path d=\"M 10 10 L 50 10 Z\">", "forma livre: move, linha, fecha"],
      ["document.createElementNS(NS, \"path\")", "cria uma forma do SVG pelo JavaScript"],
      ["p.dataset.id = 7", "guarda uma etiqueta escondida (data-id)"],
      ["evento.target.closest(\".loc\")", "o elemento clicado com aquela classe"],
      ["lista.map(x => x.nome)", "nova lista transformando cada item"],
      ["lista.slice(0, 10)", "os 10 primeiros itens"],
      ["setTimeout(f, 1500)   setInterval(f, 250)", "chama uma vez depois de um tempo; chama de novo e de novo"],
      ["clearInterval(relogio)", "para o relógio"],
      ["String(s).padStart(2, \"0\")", "completa com zero: 5 vira 05"],
      ["localStorage.setItem(chave, JSON.stringify(lista))", "guarda no navegador"],
      ["JSON.parse(localStorage.getItem(chave) || \"[]\")", "lê o que foi guardado"],
      ["lista.sort((a, b) => b.acertos - a.acertos)", "ordena do maior para o menor"]
    ]
  },
  u4: {
    pontos: [
      "O canvas é um quadro onde o JavaScript pinta; o que vem depois fica por cima.",
      "O laço do jogo atualiza e desenha cerca de 60 vezes por segundo; posição += velocidade × tempo.",
      "A gravidade muda a velocidade e a velocidade muda a posição; o chão segura a personagem.",
      "Quem anda é o mundo: obstáculos e itens vêm da direita e são criados em distâncias sorteadas.",
      "Duas caixas batem quando se sobrepõem nos dois eixos; a proteção evita perder várias vidas.",
      "Fases guardadas como dados e o modo do jogo (correndo, pergunta, fim) organizam a corrida."
    ],
    cola: [
      ["const ctx = tela.getContext(\"2d\")", "o pincel do canvas"],
      ["ctx.fillStyle = \"#cor\"; ctx.fillRect(x, y, l, a)", "pinta um retângulo"],
      ["ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()", "pinta um círculo"],
      ["ctx.fillText(\"texto\", x, y)", "escreve na tela"],
      ["requestAnimationFrame(laco)", "pede o próximo quadro da animação"],
      ["x += vel * dt", "anda conforme o tempo que passou"],
      ["vy += GRAVIDADE * dt; y += vy * dt", "gravidade"],
      ["lista = lista.filter(o => o.x + o.w > 0)", "tira da lista o que saiu da tela"],
      ["a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y", "as caixas a e b se sobrepõem"],
      ["document.addEventListener(\"keydown\", ...)", "espera uma tecla"]
    ]
  },
  u5: {
    pontos: [
      "Um objeto teclas guarda o que está apertado; o movimento acontece no laço, também na diagonal.",
      "A câmera mostra um pedaço do mundo e segue a personagem (translate, save e restore).",
      "Mapas em blocos são listas de letras; cada letra diz se dá para passar.",
      "Math.hypot mede distâncias para coletar itens e achar personagens por perto.",
      "Conversas, missões e salvamento usam objetos, índices e localStorage.",
      "No 3D, a Three.js monta cena, câmera e luz; o relevo vem de uma grade de altitudes."
    ],
    cola: [
      ["teclas[e.key] = true / false", "acende e apaga as teclas apertadas"],
      ["Math.max(a, Math.min(b, x))", "prende x entre a e b"],
      ["ctx.save(); ctx.translate(-cam.x, -cam.y); ... ctx.restore()", "desenha no lugar do mundo"],
      ["Math.floor(x / TAM)", "em que coluna do mapa fica o ponto x"],
      ["Math.hypot(dx, dy)", "distância entre dois pontos (Pitágoras)"],
      ["mochila[it.tipo]++", "soma 1 no contador daquele tipo"],
      ["Object.assign(destino, origem)", "copia os valores de um objeto para outro"],
      ["new THREE.Mesh(geometria, material)", "um objeto 3D"],
      ["cena.add(objeto); renderer.render(cena, cam)", "coloca na cena e desenha"],
      ["Math.sin(a) e Math.cos(a)", "posição num círculo (câmera em volta da personagem)"]
    ]
  },
  u6: {
    pontos: [
      "Um projeto real é uma pasta com subpastas: HTML para a estrutura, CSS para o visual, JS para o funcionamento e arquivos de dados.",
      "Os mapas vêm de dados geográficos: contornos (vetor) viram caminhos SVG e a altitude (matriz) vira uma imagem.",
      "O ranking fica num banco de dados na internet (Firebase); as regras do servidor recusam partidas impossíveis.",
      "O conteúdo do site vem de uma planilha publicada como CSV; o código só lê e monta a página.",
      "O GitHub guarda cada mudança (commit) e publica o site; o domínio leva ao endereço certo.",
      "A IA ajuda a programar, mas uma pessoa decide, confere os dados e testa."
    ],
    cola: [
      ["index.html · css/ · js/ · data/", "estrutura, visual, funcionamento e conteúdo"],
      ["README.md", "o texto que explica o projeto para quem vai mexer"],
      ["js/config.js", "números e endereços fáceis de mudar"],
      ["\"d\": \"M520,795 L519,795 ...\"", "contorno de uma localidade em caminho SVG"],
      ["altitude.png", "relevo guardado como imagem: claro é alto"],
      ["firestore.rules", "o porteiro do banco de dados"],
      ["allow update: if false", "ninguém muda uma partida já guardada"],
      ["planilha › CSV › site.js › página", "como o conteúdo chega ao site"],
      ["commit", "uma mudança registrada, com data e mensagem"],
      ["manifest.webmanifest", "nome e ícone para instalar o jogo como aplicativo"]
    ]
  }
};
for (const u of (window.CURSO || { unidades: [] }).unidades) if (F[u.id] && !u.fechamento) u.fechamento = F[u.id];
})();
