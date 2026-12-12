// ===== Ajustes da Travessia de Macacu (editáveis pelo editor) =====
// Velocidade, vidas, tamanho das fases, obstáculos e cores dos cenários.
window.AJUSTES = {
  // comprimento de cada fase (em pixels do jogo; 14000 ≈ 1 minuto e meio no Normal)
  comprimentoFase: 14000,
  dificuldades: {
  facil: { vidas: 5, vel: 0.86, gap: 1.3, mult: 1, nome: "Fácil" },
  normal: { vidas: 4, vel: 1, gap: 1.05, mult: 1.2, nome: "Normal" },
  dificil: { vidas: 3, vel: 1.15, gap: 0.9, mult: 1.5, nome: "Difícil" }
},
  // obstáculos de cada fase: "inicio" na primeira parte e "fim" depois da fração "troca" (repetir um nome = aparece mais)
  obstaculosPorFase: {
    "lavouras": {
      "inicio": [
        "trator",
        "carroca",
        "carroca",
        "agrotoxico",
        "brejo",
        "trator"
      ]
    },
    "ferrovia": {
      "troca": 0.5,
      "inicio": [
        "vagao",
        "dormentes",
        "cancela",
        "vagao",
        "dormentes"
      ],
      "fim": [
        "carro",
        "bicicleta",
        "bicicleta",
        "carro",
        "buraco"
      ]
    },
    "japuiba": {
      "inicio": [
        "moto",
        "quebramola",
        "buraco",
        "carroca",
        "moto"
      ]
    },
    "rio": {
      "inicio": [
        "tronco",
        "pedra",
        "galho",
        "tronco",
        "pedra"
      ]
    },
    "industria": {
      "troca": 0.5,
      "inicio": [
        "caminhao",
        "empilhadeira",
        "placa",
        "palete",
        "galoes"
      ],
      "fim": [
        "galoes",
        "galoes",
        "palete",
        "empilhadeira",
        "placa"
      ]
    },
    "cachoeiras": {
      "troca": 0.38,
      "inicio": [
        "carro",
        "carro",
        "placa",
        "buraco"
      ],
      "fim": [
        "pedra",
        "riacho",
        "tronco",
        "galho",
        "riacho"
      ]
    },
    "serra": {
      "inicio": [
        "rolante",
        "enxurrada",
        "galho",
        "rocha",
        "fenda",
        "rolante"
      ]
    },
    "x_lontrilha": {
      "inicio": [
        "raiz",
        "pedra",
        "poco",
        "galho",
        "raiz",
        "poco",
        "rocha"
      ]
    },
    "x_litosfera": {
      "inicio": [
        "matacao",
        "fenda",
        "rocha",
        "matacao",
        "rolante",
        "fenda"
      ]
    },
    "x_hidrosfera": {
      "inicio": [
        "tronco",
        "lixo",
        "onda",
        "galho",
        "lixo",
        "pedra"
      ]
    },
    "x_pirosfera": {
      "inicio": [
        "jato",
        "magma",
        "rocha",
        "jato",
        "magma",
        "pedra"
      ]
    }
  },
  // tamanho e comportamento de cada obstáculo (w = largura, h = altura, vx = velocidade própria, alt = altura no ar)
  obstaculos: {
  trator:     { w: 112, h: 74, tipo: "chao" },
  carroca:    { w: 96, h: 58, tipo: "chao" },
  agrotoxico: { w: 120, h: 70, tipo: "ar", alt: 62 },
  brejo:      { w: 150, tipo: "buraco" },
  vagao:      { w: 150, h: 84, tipo: "chao" },
  dormentes:  { w: 64, h: 34, tipo: "chao" },
  cancela:    { w: 26, h: 30, tipo: "ar", alt: 60, barra: true },
  carro:      { w: 124, h: 56, tipo: "chao", vx: 110 },
  bicicleta:  { w: 64, h: 54, tipo: "chao", vx: 170 },
  moto:       { w: 84, h: 54, tipo: "chao", vx: 150 },
  quebramola: { w: 74, h: 20, tipo: "chao" },
  buraco:     { w: 96, tipo: "buraco" },
  tronco:     { w: 116, h: 32, tipo: "chao", vx: 40 },
  pedra:      { w: 72, h: 46, tipo: "chao" },
  galho:      { w: 140, h: 40, tipo: "ar", alt: 62 },
  palete:     { w: 74, h: 52, tipo: "chao" },
  galoes:     { w: 66, h: 62, tipo: "chao" },
  caminhao:   { w: 186, h: 86, tipo: "chao" },
  empilhadeira: { w: 92, h: 78, tipo: "chao", vx: 50 },
  placa:      { w: 28, h: 30, tipo: "ar", alt: 60, barra: true },
  riacho:     { w: 124, tipo: "buraco" },
  rolante:    { w: 56, h: 56, tipo: "chao", vx: 230, rola: true },
  enxurrada:  { w: 140, h: 42, tipo: "chao", vx: 90 },
  fenda:      { w: 112, tipo: "buraco" },
  rocha:      { w: 82, h: 66, tipo: "chao" },
  // fases extras
  raiz:       { w: 92, h: 28, tipo: "chao" },
  poco:       { w: 130, tipo: "buraco" },
  matacao:    { w: 74, h: 66, tipo: "chao", cai: true },
  lixo:       { w: 86, h: 42, tipo: "chao", vx: 30 },
  onda:       { w: 150, h: 46, tipo: "chao", vx: 120 },
  magma:      { w: 120, tipo: "buraco" },
  jato:       { w: 54, h: 175, tipo: "chao", periodo: 2.4, dur: 0.9 }
},
  // placar desenhado no alto da tela (posições em pixels do jogo, que tem 960 × 540; s = tamanho; oc = escondido)
  hud: {
    faixa: { alt: 44 },                      // faixa escura atrás do placar
    vidas: { x: 22, y: 22, s: 1 },
    pontos: { x: null, y: 22, s: 1 },        // x vazio = logo depois dos corações
    tempo: { x: 360, y: 22, s: 1 },
    cartas: { x: 470, y: 11, s: 1 },
    progresso: { x: 548, y: 15, s: 1, larg: 290 }
  },
  // botões em HTML (som, pausa, setas de toque): posição própria no celular e no computador (o editor preenche)
  telaHTML: { celular: {}, pc: {} },
  // cores dos cenários: céu (3 tons, de cima para baixo), serras (fundo e frente), chão e grama
  cores: {
  lavouras:   { ceu: ["#69b9e8", "#bfe6f5", "#fff4d6"], serra: ["#6f9fb0", "#5b8a6a"], chao: "#a8643a", grama: "#6fa63a" },
  ferrovia:   { ceu: ["#5fb2e6", "#b7e2f4", "#fdf3da"], serra: ["#7aa3b5", "#62906f"], chao: "#8d8478", grama: "#78a845" },
  japuiba:    { ceu: ["#58a9e0", "#a9dcf2", "#fde9c8"], serra: ["#7f9fb8", "#5d8a68"], chao: "#7d7d7d", grama: "#74a443" },
  rio:        { ceu: ["#4fa3dc", "#9fd6ef", "#f6f0d0"], serra: ["#6e9bb0", "#4f845d"], chao: "#3c8fc4", grama: "#3f8a3e" },
  industria:  { ceu: ["#73b0d8", "#c3e0ee", "#f2ead8"], serra: ["#89a7b8", "#6a917a"], chao: "#5f6266", grama: "#7a9e4a" },
  cachoeiras: { ceu: ["#3f98d6", "#94d0ee", "#e8f6e0"], serra: ["#5f8ea8", "#3f7a4c"], chao: "#7a5a3a", grama: "#4f9a3a" },
  serra:      { ceu: ["#2f6fb2", "#7fb5e0", "#ffd9a8"], serra: ["#58708c", "#3f5f50"], chao: "#7b7b78", grama: "#6f9a4a" },
  x_lontrilha:  { ceu: ["#3c9a8a", "#9fdcc8", "#eef8e0"], serra: ["#4f8a7a", "#2f6a44"], chao: "#7a5a3a", grama: "#3f8a35" },
  x_litosfera:  { ceu: ["#d98a4a", "#f2c48a", "#fbe8c8"], serra: ["#a8704a", "#7a5034"], chao: "#8a5f3c", grama: "#9a7a4a" },
  x_hidrosfera: { ceu: ["#4d6478", "#8ea4b4", "#c8d6de"], serra: ["#5a7484", "#3f6a54"], chao: "#3c8fc4", grama: "#3f8a3e" },
  x_pirosfera:  { ceu: ["#2a0f12", "#6e1f14", "#e0582a"], serra: ["#3a1a18", "#24100e"], chao: "#2e2422", grama: "#4a2a22" },
  x_atmosfera:  { ceu: ["#2a7fd0", "#8ccaf2", "#eaf6ff"], serra: ["#7a9ab8", "#5a8a7a"], chao: "#4f8a4a", grama: "#5fa04a" }
}
};
