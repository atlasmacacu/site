// ===== CORRE, LONTRILHA! · CONTEÚDO DO JOGO =====
// Tudo o que o editor (editor.html) pode mudar. O jogo aplica por cima disto o que a conta atlasmacacu@gmail.com publicar.
// Fichas e painéis de Cachoeiras de Macacu: com a página do Atlas Macacu. Placas das localidades: as 61 localidades do Atlas.
// Trajeto: Papucaia → Japuíba → Sede (Cachoeiras de Macacu) → Boca do Mato → bairros da cidade do Rio → todos os estados do Brasil.
window.CORRE = {
 "textos": {
  "subtitulo": "Fuja da tromba d’água pelos trilhos da antiga Leopoldina",
  "alertaTitulo": "ALERTA DA DEFESA CIVIL",
  "alertaTexto": "Risco de tromba d’água no rio Macacu.",
  "alertaDetalhe": "Afaste-se imediatamente das margens e procure um lugar alto e seguro.",
  "dicaInicio": "Deslize para os lados, para cima e para baixo!",
  "pego": "A água te pegou!"
 },
 "ritmo": {
  "velInicial": 14,
  "velMax": 40,
  "aceleracao": 5000,
  "dificuldadeAte": 10000,
  "distRJ": 4000,
  "distBrasil": 8500
 },
 "temas": {
  "macacu": {
   "nome": "Cachoeiras de Macacu",
   "ceu": [
    "#6fb7e6",
    "#cfeaf5",
    "#fff3d6"
   ],
   "chao": "#7fae4e",
   "serra": "#5f8a6a"
  },
  "rj": {
   "nome": "Cidade do Rio de Janeiro",
   "ceu": [
    "#4aa3df",
    "#bfe3f5",
    "#ffe9c9"
   ],
   "chao": "#8cb85a",
   "serra": "#5c7f72"
  },
  "brasil": {
   "nome": "Brasil",
   "ceu": [
    "#f0a35e",
    "#f7d39b",
    "#fff0d2"
   ],
   "chao": "#b9a35a",
   "serra": "#a66f4c"
  }
 },
 "padroes": {
  "pular": 22,
  "rolar": 18,
  "vagoes": 30,
  "trem": 12,
  "misto": 18,
  "desviar": 10
 },
 "obstaculos": [
  {
   "id": "cerca",
   "nome": "Barreira listrada",
   "acao": "pular",
   "modelo": "cerca",
   "ativo": true,
   "peso": 2,
   "temas": [
    "macacu",
    "rj",
    "brasil"
   ]
  },
  {
   "id": "cavalete",
   "nome": "Cavalete de obra",
   "acao": "pular",
   "modelo": "cavalete",
   "ativo": true,
   "peso": 2,
   "temas": [
    "macacu",
    "rj",
    "brasil"
   ]
  },
  {
   "id": "porteira",
   "nome": "Porteira",
   "acao": "rolar",
   "modelo": "porteira",
   "ativo": true,
   "peso": 2,
   "temas": [
    "macacu",
    "rj",
    "brasil"
   ]
  },
  {
   "id": "caixas",
   "nome": "Caixas de goiaba",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "caixas",
   "cor1": "#ff8a1f",
   "cor2": "#ffd23f",
   "largura": 1.8,
   "altura": 0.9,
   "profundidade": 0.9,
   "listras": false,
   "texto": "GOIABA",
   "imagem": "",
   "ativo": true,
   "peso": 1,
   "temas": [
    "macacu"
   ]
  },
  {
   "id": "onibus",
   "nome": "Ônibus parado",
   "acao": "desviar",
   "modelo": "personalizado",
   "forma": "veiculo",
   "cor1": "#f2c230",
   "cor2": "#1f8fe0",
   "largura": 2,
   "altura": 2.9,
   "profundidade": 9,
   "listras": false,
   "texto": "RIO",
   "imagem": "",
   "ativo": true,
   "peso": 1,
   "temas": [
    "rj"
   ]
  },
  {
   "id": "faixa",
   "nome": "Faixa de aviso",
   "acao": "rolar",
   "modelo": "personalizado",
   "forma": "faixa",
   "cor1": "#e8302a",
   "cor2": "#ffffff",
   "largura": 2.2,
   "altura": 2.5,
   "profundidade": 0.3,
   "listras": true,
   "texto": "PERIGO",
   "imagem": "",
   "ativo": true,
   "peso": 1,
   "temas": [
    "macacu",
    "rj",
    "brasil"
   ]
  },
  {
   "id": "tronco",
   "nome": "Tronco caído",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "tronco",
   "cor1": "#8a5a34",
   "cor2": "#e0c08a",
   "largura": 2.1,
   "altura": 0.8,
   "profundidade": 0.8,
   "listras": false,
   "texto": "",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "bocadomato",
    "cachoeiras"
   ]
  },
  {
   "id": "pedras",
   "nome": "Pedras na linha",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "pedra",
   "cor1": "#9a948a",
   "cor2": "#7a756c",
   "largura": 2,
   "altura": 0.85,
   "profundidade": 0.9,
   "listras": false,
   "texto": "",
   "imagem": "",
   "ativo": true,
   "peso": 2,
   "temas": [
    "bocadomato"
   ]
  },
  {
   "id": "aipim",
   "nome": "Carrinho de aipim",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "caixas",
   "cor1": "#c8a066",
   "cor2": "#7a4e2c",
   "largura": 1.8,
   "altura": 0.85,
   "profundidade": 0.8,
   "listras": false,
   "texto": "AIPIM",
   "imagem": "",
   "ativo": true,
   "peso": 2,
   "temas": [
    "papucaia",
    "japuiba"
   ]
  },
  {
   "id": "faixa_festa",
   "nome": "Faixa da Festa da Goiaba",
   "acao": "rolar",
   "modelo": "personalizado",
   "forma": "faixa",
   "cor1": "#ff8a1f",
   "cor2": "#3fae49",
   "largura": 2.2,
   "altura": 2.5,
   "profundidade": 0.3,
   "listras": false,
   "texto": "FESTA DA GOIABA",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "papucaia"
   ]
  },
  {
   "id": "caminhao_goiaba",
   "nome": "Ônibus Verdinho",
   "acao": "desviar",
   "modelo": "personalizado",
   "forma": "veiculo",
   "cor1": "#3fae49",
   "cor2": "#ffd23f",
   "largura": 2,
   "altura": 2.8,
   "profundidade": 7,
   "listras": false,
   "texto": "VERDINHO",
   "imagem": "",
   "ativo": true,
   "peso": 2,
   "temas": [
    "papucaia",
    "japuiba"
   ]
  },
  {
   "id": "onibus_cachoeiras",
   "nome": "Ônibus municipal",
   "acao": "desviar",
   "modelo": "personalizado",
   "forma": "veiculo",
   "cor1": "#f4f4f4",
   "cor2": "#1f8fe0",
   "largura": 2,
   "altura": 2.9,
   "profundidade": 9,
   "listras": false,
   "texto": "CACHOEIRAS",
   "imagem": "",
   "ativo": true,
   "peso": 2,
   "temas": [
    "japuiba",
    "cachoeiras"
   ]
  },
  {
   "id": "mate",
   "nome": "Galão de mate",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "caixas",
   "cor1": "#ff8a1f",
   "cor2": "#ffffff",
   "largura": 1.8,
   "altura": 0.85,
   "profundidade": 0.8,
   "listras": false,
   "texto": "MATE",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "rj-copacabana",
    "rj-ipanema",
    "rj-leblon",
    "rj-barra-da-tijuca",
    "rj-botafogo",
    "rj-urca"
   ]
  },
  {
   "id": "cadeiras",
   "nome": "Cadeiras de praia",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "caixa",
   "cor1": "#1f8fe0",
   "cor2": "#ffffff",
   "largura": 1.9,
   "altura": 0.8,
   "profundidade": 0.8,
   "listras": true,
   "texto": "PRAIA",
   "imagem": "",
   "ativo": true,
   "peso": 2,
   "temas": [
    "rj-copacabana",
    "rj-ipanema",
    "rj-leblon",
    "rj-barra-da-tijuca"
   ]
  },
  {
   "id": "carnaval",
   "nome": "Faixa de bloco de carnaval",
   "acao": "rolar",
   "modelo": "personalizado",
   "forma": "faixa",
   "cor1": "#ffd23f",
   "cor2": "#3fae49",
   "largura": 2.2,
   "altura": 2.5,
   "profundidade": 0.3,
   "listras": true,
   "texto": "CARNAVAL",
   "imagem": "",
   "ativo": true,
   "peso": 2,
   "temas": [
    "rj"
   ]
  },
  {
   "id": "bonde",
   "nome": "Bondinho parado",
   "acao": "desviar",
   "modelo": "personalizado",
   "forma": "veiculo",
   "cor1": "#ffd23f",
   "cor2": "#e8302a",
   "largura": 2,
   "altura": 2.6,
   "profundidade": 6,
   "listras": false,
   "texto": "BONDE",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "rj-santa-teresa",
    "rj-lapa"
   ]
  },
  {
   "id": "vlt",
   "nome": "VLT",
   "acao": "desviar",
   "modelo": "personalizado",
   "forma": "veiculo",
   "cor1": "#f2f2f2",
   "cor2": "#1f8fe0",
   "largura": 2,
   "altura": 2.9,
   "profundidade": 12,
   "listras": false,
   "texto": "VLT",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "rj-centro"
   ]
  },
  {
   "id": "moqueca",
   "nome": "Panelas de barro",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "caixas",
   "cor1": "#3a2a22",
   "cor2": "#7a4e2c",
   "largura": 1.8,
   "altura": 0.8,
   "profundidade": 0.8,
   "listras": false,
   "texto": "MOQUECA",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "br-es"
   ]
  },
  {
   "id": "queijo",
   "nome": "Queijos de Minas",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "caixas",
   "cor1": "#ffe08a",
   "cor2": "#e0a21c",
   "largura": 1.8,
   "altura": 0.8,
   "profundidade": 0.8,
   "listras": false,
   "texto": "QUEIJO",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "br-mg"
   ]
  },
  {
   "id": "onibus_sp",
   "nome": "Ônibus de São Paulo",
   "acao": "desviar",
   "modelo": "personalizado",
   "forma": "veiculo",
   "cor1": "#e8302a",
   "cor2": "#f4f4f4",
   "largura": 2,
   "altura": 2.9,
   "profundidade": 10,
   "listras": false,
   "texto": "SÃO PAULO",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "br-sp"
   ]
  },
  {
   "id": "pinhao",
   "nome": "Sacos de pinhão",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "caixas",
   "cor1": "#7a4e2c",
   "cor2": "#c8a066",
   "largura": 1.8,
   "altura": 0.8,
   "profundidade": 0.8,
   "listras": false,
   "texto": "PINHÃO",
   "imagem": "",
   "ativo": true,
   "peso": 2,
   "temas": [
    "br-pr",
    "br-sc",
    "br-rs"
   ]
  },
  {
   "id": "cones_df",
   "nome": "Cones",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "cone",
   "cor1": "#ff8a1f",
   "cor2": "#ffffff",
   "largura": 2,
   "altura": 0.9,
   "profundidade": 0.6,
   "listras": false,
   "texto": "",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "br-df"
   ]
  },
  {
   "id": "acaraje",
   "nome": "Tabuleiro de acarajé",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "caixas",
   "cor1": "#ffd23f",
   "cor2": "#e8302a",
   "largura": 1.8,
   "altura": 0.85,
   "profundidade": 0.8,
   "listras": false,
   "texto": "ACARAJÉ",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "br-ba"
   ]
  },
  {
   "id": "bonfim",
   "nome": "Fitas do Bonfim",
   "acao": "rolar",
   "modelo": "personalizado",
   "forma": "faixa",
   "cor1": "#1f8fe0",
   "cor2": "#ffd23f",
   "largura": 2.2,
   "altura": 2.5,
   "profundidade": 0.3,
   "listras": true,
   "texto": "FITAS DO BONFIM",
   "imagem": "",
   "ativo": true,
   "peso": 2,
   "temas": [
    "br-ba"
   ]
  },
  {
   "id": "frevo",
   "nome": "Faixa de frevo",
   "acao": "rolar",
   "modelo": "personalizado",
   "forma": "faixa",
   "cor1": "#e8302a",
   "cor2": "#ffd23f",
   "largura": 2.2,
   "altura": 2.5,
   "profundidade": 0.3,
   "listras": true,
   "texto": "FREVO",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "br-pe"
   ]
  },
  {
   "id": "caju",
   "nome": "Caixas de caju",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "caixas",
   "cor1": "#ff6a3a",
   "cor2": "#ffd23f",
   "largura": 1.8,
   "altura": 0.8,
   "profundidade": 0.8,
   "listras": false,
   "texto": "CAJU",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "br-ce",
    "br-rn",
    "br-pi"
   ]
  },
  {
   "id": "bumba",
   "nome": "Faixa do bumba meu boi",
   "acao": "rolar",
   "modelo": "personalizado",
   "forma": "faixa",
   "cor1": "#7a4fc2",
   "cor2": "#ffd23f",
   "largura": 2.2,
   "altura": 2.5,
   "profundidade": 0.3,
   "listras": true,
   "texto": "BUMBA MEU BOI",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "br-ma"
   ]
  },
  {
   "id": "acai",
   "nome": "Cestos de açaí",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "caixas",
   "cor1": "#5a2a6e",
   "cor2": "#3fae49",
   "largura": 1.8,
   "altura": 0.8,
   "profundidade": 0.8,
   "listras": false,
   "texto": "AÇAÍ",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "br-pa",
    "br-ap",
    "br-am"
   ]
  },
  {
   "id": "parintins",
   "nome": "Faixa de Parintins",
   "acao": "rolar",
   "modelo": "personalizado",
   "forma": "faixa",
   "cor1": "#e8302a",
   "cor2": "#1f8fe0",
   "largura": 2.2,
   "altura": 2.5,
   "profundidade": 0.3,
   "listras": true,
   "texto": "PARINTINS",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "br-am"
   ]
  },
  {
   "id": "pequi",
   "nome": "Caixas de pequi",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "caixas",
   "cor1": "#e0c040",
   "cor2": "#3f8a3a",
   "largura": 1.8,
   "altura": 0.8,
   "profundidade": 0.8,
   "listras": false,
   "texto": "PEQUI",
   "imagem": "",
   "ativo": true,
   "peso": 3,
   "temas": [
    "br-go",
    "br-to",
    "br-mt"
   ]
  },
  {
   "id": "tronco_br",
   "nome": "Tronco caído",
   "acao": "pular",
   "modelo": "personalizado",
   "forma": "tronco",
   "cor1": "#7a4e2c",
   "cor2": "#d9b77a",
   "largura": 2.1,
   "altura": 0.8,
   "profundidade": 0.8,
   "listras": false,
   "texto": "",
   "imagem": "",
   "ativo": true,
   "peso": 2,
   "temas": [
    "br-ms",
    "br-mt",
    "br-ro",
    "br-ac",
    "br-am",
    "br-pa",
    "br-ap"
   ]
  }
 ],
 "itens": {
  "duracao": {
   "botas": 10,
   "cesto": 10,
   "dobro": 10,
   "nuvem": 7
  },
  "porNivel": 2.5,
  "poderCada": [
   420,
   700
  ],
  "fichaCada": [
   700,
   1100
  ],
  "letraCada": [
   380,
   600
  ],
  "chanceBoia": 3,
  "precoBoia": 300,
  "continuar": 300,
  "bonusPalavra": 1500,
  "precosLoja": [
   500,
   1000,
   2000,
   4000,
   8000
  ]
 },
 "palavras": [
  "MACACU",
  "GOIABA",
  "SERRA",
  "TRILHA",
  "LONTRA",
  "ATLAS",
  "JAPUIBA",
  "NASCENTE",
  "MATA",
  "PAPUCAIA",
  "CASCATA",
  "GUAPIACU"
 ],
 "fichas": {
  "macacu": {
   "nome": "Cachoeiras de Macacu",
   "lista": [
    {
     "t": "O nome Cachoeiras faz referência às inúmeras quedas d'água espalhadas pelo município.",
     "p": 16
    },
    {
     "t": "A primeira seção da ferrovia, entre Porto das Caixas e Cachoeiras de Macacu, foi inaugurada em 23 de abril de 1860.",
     "p": 39
    },
    {
     "t": "A ferrovia começou como Estrada de Ferro de Cantagalo e depois virou a Leopoldina.",
     "p": 39
    },
    {
     "t": "Hoje as rodovias RJ-116 e RJ-122 são as principais ligações do município.",
     "p": 44
    },
    {
     "t": "A produção de goiaba de Cachoeiras de Macacu está entre as maiores do Brasil.",
     "p": 35
    },
    {
     "t": "Mandioca e batata-doce do município estão entre as maiores produções do estado do Rio.",
     "p": 35
    },
    {
     "t": "Grande parte da produção agrícola vai para a Ceasa, na cidade do Rio de Janeiro.",
     "p": 35
    },
    {
     "t": "A goiaba é a lavoura com maior produção do município.",
     "p": 95
    },
    {
     "t": "Município é mais que cidade: inclui a área urbana e a área rural.",
     "p": 15
    },
    {
     "t": "A Igreja de Sant'Anna é um importante patrimônio histórico do município.",
     "p": 15
    },
    {
     "t": "Há muitas queimadas no município, principalmente em áreas de capoeira.",
     "p": 87
    },
    {
     "t": "Os maiores riscos de inundação estão nas planícies da baixada.",
     "p": 82
    },
    {
     "t": "Os deslizamentos ocorrem nas encostas da serra e nas escarpas.",
     "p": 82
    },
    {
     "t": "As nascentes são surgências de água subterrânea.",
     "p": 78
    },
    {
     "t": "Trilhas, rapel e montanhismo acontecem nas áreas preservadas do município.",
     "p": 80
    },
    {
     "t": "Os Ecopontos recebem os materiais da coleta seletiva.",
     "p": 105
    },
    {
     "t": "O relevo do município vai da baixada, perto do nível do mar, a mais de 2.000 metros na Serra dos Órgãos.",
     "p": 64
    },
    {
     "t": "A Mata Atlântica cobre boa parte das serras do município.",
     "p": 81
    },
    {
     "t": "Os rios Macacu e Guapiaçu formam as principais bacias do município.",
     "p": 76
    },
    {
     "t": "A APA protege as margens dos rios do município.",
     "p": 91
    }
   ]
  },
  "rj": {
   "nome": "Estado do Rio",
   "lista": [
    {
     "t": "O estado do Rio de Janeiro tem 92 municípios.",
     "p": ""
    },
    {
     "t": "A capital do estado é a cidade do Rio de Janeiro.",
     "p": ""
    },
    {
     "t": "O Pico das Agulhas Negras, em Itatiaia, é o ponto mais alto do estado do Rio.",
     "p": ""
    },
    {
     "t": "O Parque Nacional da Tijuca tem uma das maiores florestas urbanas do mundo.",
     "p": ""
    },
    {
     "t": "O Cristo Redentor fica no alto do morro do Corcovado.",
     "p": ""
    },
    {
     "t": "O Pão de Açúcar é um morro de granito na entrada da Baía de Guanabara.",
     "p": ""
    },
    {
     "t": "A Ponte Rio-Niterói atravessa a Baía de Guanabara.",
     "p": ""
    },
    {
     "t": "O Parque Nacional de Itatiaia foi o primeiro parque nacional do Brasil, criado em 1937.",
     "p": ""
    },
    {
     "t": "A Serra dos Órgãos tem picos famosos como o Dedo de Deus.",
     "p": ""
    },
    {
     "t": "O rio Paraíba do Sul abastece grande parte da Região Metropolitana do Rio.",
     "p": ""
    },
    {
     "t": "Niterói fica do outro lado da Baía de Guanabara, em frente à cidade do Rio.",
     "p": ""
    },
    {
     "t": "Petrópolis, na serra, foi a cidade de veraneio do imperador Dom Pedro II.",
     "p": ""
    },
    {
     "t": "Paraty, no litoral sul do estado, tem um centro histórico colonial.",
     "p": ""
    },
    {
     "t": "A Região dos Lagos tem cidades como Cabo Frio, Búzios e Araruama.",
     "p": ""
    },
    {
     "t": "A Lagoa de Araruama é uma das maiores lagoas salgadas do mundo.",
     "p": ""
    },
    {
     "t": "Nova Friburgo, vizinha de Cachoeiras, foi colonizada por suíços e alemães.",
     "p": ""
    },
    {
     "t": "O Maracanã é um dos estádios de futebol mais famosos do mundo.",
     "p": ""
    },
    {
     "t": "A cidade do Rio de Janeiro foi capital do Brasil até 1960.",
     "p": ""
    },
    {
     "t": "A Mata Atlântica originalmente cobria quase todo o estado do Rio.",
     "p": ""
    },
    {
     "t": "Teresópolis e Petrópolis ficam na Região Serrana, como Nova Friburgo.",
     "p": ""
    }
   ]
  },
  "brasil": {
   "nome": "Brasil",
   "lista": [
    {
     "t": "O Brasil tem 26 estados e o Distrito Federal.",
     "p": ""
    },
    {
     "t": "Brasília é a capital do Brasil desde 1960.",
     "p": ""
    },
    {
     "t": "O Brasil é o maior país da América do Sul.",
     "p": ""
    },
    {
     "t": "O rio Amazonas é o maior rio do mundo em volume de água.",
     "p": ""
    },
    {
     "t": "A Amazônia é a maior floresta tropical do mundo.",
     "p": ""
    },
    {
     "t": "O Pico da Neblina, no Amazonas, é o ponto mais alto do Brasil.",
     "p": ""
    },
    {
     "t": "O Brasil faz fronteira com quase todos os países da América do Sul, menos Chile e Equador.",
     "p": ""
    },
    {
     "t": "O Pantanal é uma das maiores planícies alagáveis do mundo.",
     "p": ""
    },
    {
     "t": "O Cerrado é chamado de berço das águas por abrigar nascentes de grandes rios.",
     "p": ""
    },
    {
     "t": "A Caatinga é um bioma que só existe no Brasil.",
     "p": ""
    },
    {
     "t": "As Cataratas do Iguaçu ficam na fronteira entre o Brasil e a Argentina.",
     "p": ""
    },
    {
     "t": "O Brasil tem seis biomas: Amazônia, Cerrado, Caatinga, Mata Atlântica, Pampa e Pantanal.",
     "p": ""
    },
    {
     "t": "O ipê-amarelo é uma árvore símbolo do Brasil.",
     "p": ""
    },
    {
     "t": "A língua oficial do Brasil é o português.",
     "p": ""
    },
    {
     "t": "O litoral brasileiro tem mais de 7 mil quilômetros.",
     "p": ""
    },
    {
     "t": "O Aquífero Guarani, um dos maiores do mundo, fica em parte sob o Brasil.",
     "p": ""
    },
    {
     "t": "A Mata Atlântica é um dos biomas com mais espécies do planeta.",
     "p": ""
    },
    {
     "t": "O Brasil é dividido em cinco regiões: Norte, Nordeste, Centro-Oeste, Sudeste e Sul.",
     "p": ""
    },
    {
     "t": "O Rio de Janeiro fica na Região Sudeste.",
     "p": ""
    },
    {
     "t": "O rio São Francisco é chamado de Velho Chico.",
     "p": ""
    }
   ]
  }
 },
 "placas": {
  "cada": [
   380,
   520
  ],
  "macacu": {
   "sub": "Cachoeiras de Macacu",
   "lista": [
    {
     "n": "Agrobrasil"
    },
    {
     "n": "Anil"
    },
    {
     "n": "Areal"
    },
    {
     "n": "Areia Branca"
    },
    {
     "n": "Belém de Tauá"
    },
    {
     "n": "Bengala"
    },
    {
     "n": "Bertholdo Duarte"
    },
    {
     "n": "Boa Sorte"
    },
    {
     "n": "Boca do Mato"
    },
    {
     "n": "Bom Jardim"
    },
    {
     "n": "Castália"
    },
    {
     "n": "Cavada"
    },
    {
     "n": "Derribada"
    },
    {
     "n": "Duas Barras"
    },
    {
     "n": "Estreito"
    },
    {
     "n": "Faraó de Baixo"
    },
    {
     "n": "Faraó de Cima"
    },
    {
     "n": "Funchal"
    },
    {
     "n": "Gleba Colégio"
    },
    {
     "n": "Gleba Ribeira"
    },
    {
     "n": "Granada"
    },
    {
     "n": "Guapiaçu"
    },
    {
     "n": "Imbira"
    },
    {
     "n": "Ipiranga"
    },
    {
     "n": "Itaperiti"
    },
    {
     "n": "Jaguari"
    },
    {
     "n": "Japuíba"
    },
    {
     "n": "João Paulo"
    },
    {
     "n": "Lagoinha"
    },
    {
     "n": "Maraporã"
    },
    {
     "n": "Marubaí"
    },
    {
     "n": "Matumbo"
    },
    {
     "n": "Meio da Serra"
    },
    {
     "n": "Morro do Céu"
    },
    {
     "n": "Morro Frio"
    },
    {
     "n": "Nova Ribeira"
    },
    {
     "n": "Papucaia"
    },
    {
     "n": "Papucainha"
    },
    {
     "n": "Patis"
    },
    {
     "n": "Pedreira"
    },
    {
     "n": "Pena"
    },
    {
     "n": "Porto Taboado"
    },
    {
     "n": "Quizanga"
    },
    {
     "n": "Rabelo"
    },
    {
     "n": "Raiz da Serra"
    },
    {
     "n": "Rio do Mato"
    },
    {
     "n": "Santa Fé"
    },
    {
     "n": "Santa Maria"
    },
    {
     "n": "Santo Amaro"
    },
    {
     "n": "São Joaquim"
    },
    {
     "n": "São José da Boa Morte"
    },
    {
     "n": "São Miguel"
    },
    {
     "n": "Sebastiana"
    },
    {
     "n": "Sede"
    },
    {
     "n": "Serra Queimada"
    },
    {
     "n": "Setenta"
    },
    {
     "n": "Soarinho"
    },
    {
     "n": "Tocas"
    },
    {
     "n": "Três Manilhas"
    },
    {
     "n": "Valério"
    },
    {
     "n": "Vecchi"
    }
   ]
  },
  "rj": {
   "sub": "Cidade do Rio de Janeiro",
   "lista": [
    {
     "n": "Centro",
     "marco": "centro"
    },
    {
     "n": "Lapa",
     "marco": "arcos"
    },
    {
     "n": "Santa Teresa",
     "marco": "bonde"
    },
    {
     "n": "São Cristóvão",
     "marco": "palacio"
    },
    {
     "n": "Maracanã",
     "marco": "estadio"
    },
    {
     "n": "Tijuca",
     "marco": "floresta"
    },
    {
     "n": "Jardim Botânico",
     "marco": "palmeiras"
    },
    {
     "n": "Botafogo",
     "marco": "enseada"
    },
    {
     "n": "Urca",
     "marco": "enseada"
    },
    {
     "n": "Copacabana",
     "marco": "praia"
    },
    {
     "n": "Ipanema",
     "marco": "praia2"
    },
    {
     "n": "Leblon",
     "marco": "praia2"
    },
    {
     "n": "Barra da Tijuca",
     "marco": "praia"
    },
    {
     "n": "Madureira",
     "marco": "viaduto"
    }
   ]
  }
 },
 "paineis": {
  "cada": [
   260,
   420
  ],
  "lista": [
   {
    "titulo": "Estrada de Ferro de Cantagalo: 1860",
    "texto": "",
    "pagina": "39",
    "tema": "macacu",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Goiaba: entre as maiores produções do Brasil",
    "texto": "",
    "pagina": "35",
    "tema": "macacu",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Chuva forte? Fique longe dos rios",
    "texto": "",
    "pagina": "82",
    "tema": "macacu",
    "cor": "#e8302a",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Mais de 2.500 nascentes",
    "texto": "",
    "pagina": "9",
    "tema": "macacu",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Da roça de Cachoeiras para a Ceasa",
    "texto": "",
    "pagina": "35",
    "tema": "rj",
    "cor": "#ff8a1f",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Colônia Agrícola de Papucaia: 1951",
    "texto": "",
    "pagina": "37",
    "tema": "papucaia",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Estação de Papucaia: a única que restou",
    "texto": "",
    "pagina": "40",
    "tema": "papucaia",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Voo livre na Serra do Soarinho",
    "texto": "",
    "pagina": "59",
    "tema": "papucaia",
    "cor": "#ff8a1f",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Japuíba: sede até os anos 1920",
    "texto": "",
    "pagina": "36",
    "tema": "japuiba",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Rio, trem e RJ-116 lado a lado",
    "texto": "",
    "pagina": "44",
    "tema": "japuiba",
    "cor": "#ff8a1f",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Oficinas da ferrovia",
    "texto": "",
    "pagina": "36",
    "tema": "cachoeiras",
    "cor": "#e8302a",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Arcos da Lapa: antigo aqueduto",
    "texto": "",
    "pagina": "",
    "tema": "rj-lapa",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Maracanã: inaugurado em 1950",
    "texto": "",
    "pagina": "",
    "tema": "rj-maracana",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Jardim Botânico: desde 1808",
    "texto": "",
    "pagina": "",
    "tema": "rj-jardim-botanico",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Calçadão de ondas",
    "texto": "",
    "pagina": "",
    "tema": "rj-copacabana",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Ouro Preto e o barroco mineiro",
    "texto": "",
    "pagina": "",
    "tema": "br-mg",
    "cor": "#d9a21f",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Brasília: capital desde 1960",
    "texto": "",
    "pagina": "",
    "tema": "br-df",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Salvador: primeira capital do Brasil",
    "texto": "",
    "pagina": "",
    "tema": "br-ba",
    "cor": "#e8302a",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Recife, cidade das pontes",
    "texto": "",
    "pagina": "",
    "tema": "br-pe",
    "cor": "#ff8a1f",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Dunas e jangadas do Ceará",
    "texto": "",
    "pagina": "",
    "tema": "br-ce",
    "cor": "#ff8a1f",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Lençóis Maranhenses",
    "texto": "",
    "pagina": "",
    "tema": "br-ma",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Belém e o Ver-o-Peso",
    "texto": "",
    "pagina": "",
    "tema": "br-pa",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Teatro Amazonas: 1896",
    "texto": "",
    "pagina": "",
    "tema": "br-am",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Chapada dos Guimarães",
    "texto": "",
    "pagina": "",
    "tema": "br-mt",
    "cor": "#e8302a",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Pantanal: terra do tuiuiú",
    "texto": "",
    "pagina": "",
    "tema": "br-ms",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Cataratas do Iguaçu",
    "texto": "",
    "pagina": "",
    "tema": "br-pr",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Ponte Hercílio Luz",
    "texto": "",
    "pagina": "",
    "tema": "br-sc",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Pampa gaúcho",
    "texto": "",
    "pagina": "",
    "tema": "br-rs",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   }
  ]
 },
 "cenario": {
  "estacoes": [
   "Cachoeiras",
   "Japuíba",
   "Papucaia",
   "Boca do Mato"
  ],
  "cachoeiraCada": [
   260,
   420
  ],
  "estacaoCada": [
   900,
   1400
  ],
  "casas": 18,
  "predios": 45,
  "igreja": 1.2,
  "pedras": 8
 },
 "macacu": {
  "fases": [
   {
    "id": "papucaia",
    "nome": "Papucaia",
    "ate": 1000,
    "estacao": "Papucaia"
   },
   {
    "id": "japuiba",
    "nome": "Japuíba",
    "ate": 2000,
    "estacao": "Japuíba"
   },
   {
    "id": "cachoeiras",
    "nome": "Cachoeiras de Macacu (Sede)",
    "ate": 3000,
    "estacao": "Cachoeiras"
   },
   {
    "id": "bocadomato",
    "nome": "Boca do Mato",
    "ate": 4000,
    "estacao": "Boca do Mato"
   }
  ]
 },
 "brasil": {
  "cada": 600,
  "estados": [
   {
    "id": "es",
    "nome": "Espírito Santo",
    "cidades": [
     "Vitória",
     "Vila Velha",
     "Guarapari",
     "Domingos Martins"
    ],
    "ceu": [
     "#4aa3df",
     "#bfe3f5",
     "#ffe9c9"
    ],
    "chao": "#86b058",
    "serra": "#5c7f62",
    "relevo": "morros",
    "vegetacao": "mata",
    "marco": "igreja",
    "extra": "rio"
   },
   {
    "id": "mg",
    "nome": "Minas Gerais",
    "cidades": [
     "Belo Horizonte",
     "Ouro Preto",
     "Diamantina",
     "Tiradentes",
     "Juiz de Fora"
    ],
    "ceu": [
     "#6fb2e0",
     "#cfe6f2",
     "#fff1d6"
    ],
    "chao": "#86a94e",
    "serra": "#5f7f5a",
    "relevo": "serra",
    "vegetacao": "mata",
    "marco": "igrejaBarroca",
    "extra": "cafezal"
   },
   {
    "id": "sp",
    "nome": "São Paulo",
    "cidades": [
     "São Paulo",
     "Santos",
     "Campinas",
     "Ubatuba"
    ],
    "ceu": [
     "#7fa9c9",
     "#d3e2ec",
     "#f7ead6"
    ],
    "chao": "#8aa85a",
    "serra": "#6a7f62",
    "relevo": "colinas",
    "vegetacao": "mata",
    "marco": "",
    "extra": "cidade"
   },
   {
    "id": "pr",
    "nome": "Paraná",
    "cidades": [
     "Curitiba",
     "Foz do Iguaçu",
     "Londrina",
     "Paranaguá"
    ],
    "ceu": [
     "#6fb2e0",
     "#d6ebf7",
     "#f7f4e6"
    ],
    "chao": "#6f9f4a",
    "serra": "#4f7f5a",
    "relevo": "morros",
    "vegetacao": "araucaria",
    "marco": "cataratas",
    "extra": ""
   },
   {
    "id": "sc",
    "nome": "Santa Catarina",
    "cidades": [
     "Florianópolis",
     "Blumenau",
     "Joinville",
     "Chapecó"
    ],
    "ceu": [
     "#6fb2e0",
     "#d6ebf7",
     "#f7f4e6"
    ],
    "chao": "#6f9f4a",
    "serra": "#4f7f5a",
    "relevo": "serra",
    "vegetacao": "araucaria",
    "marco": "ponte",
    "extra": "enxaimel"
   },
   {
    "id": "rs",
    "nome": "Rio Grande do Sul",
    "cidades": [
     "Porto Alegre",
     "Gramado",
     "Pelotas",
     "Santa Maria"
    ],
    "ceu": [
     "#7fb7e0",
     "#dcecf5",
     "#f4f2ea"
    ],
    "chao": "#8cbf5a",
    "serra": "#6f9f6a",
    "relevo": "colinas",
    "vegetacao": "campo",
    "marco": "",
    "extra": "pampa"
   },
   {
    "id": "ms",
    "nome": "Mato Grosso do Sul",
    "cidades": [
     "Campo Grande",
     "Corumbá",
     "Bonito",
     "Dourados"
    ],
    "ceu": [
     "#5aa6e6",
     "#d6ebf7",
     "#fff0d6"
    ],
    "chao": "#8fb85a",
    "serra": "#6f8f5a",
    "relevo": "plano",
    "vegetacao": "buriti",
    "marco": "",
    "extra": "pantanal"
   },
   {
    "id": "mt",
    "nome": "Mato Grosso",
    "cidades": [
     "Cuiabá",
     "Chapada dos Guimarães",
     "Cáceres",
     "Sinop"
    ],
    "ceu": [
     "#5aa6e6",
     "#d6ebf7",
     "#ffe9c9"
    ],
    "chao": "#a9a24e",
    "serra": "#b5663a",
    "relevo": "chapada",
    "vegetacao": "cerrado",
    "marco": "",
    "extra": "soja"
   },
   {
    "id": "go",
    "nome": "Goiás",
    "cidades": [
     "Goiânia",
     "Pirenópolis",
     "Cidade de Goiás",
     "Caldas Novas"
    ],
    "ceu": [
     "#5aa9e0",
     "#cfe6f2",
     "#fbe8c8"
    ],
    "chao": "#a9a456",
    "serra": "#8a7a4c",
    "relevo": "colinas",
    "vegetacao": "cerrado",
    "marco": "igrejaBarroca",
    "extra": "casario"
   },
   {
    "id": "df",
    "nome": "Distrito Federal",
    "cidades": [
     "Brasília",
     "Taguatinga",
     "Planaltina",
     "Ceilândia"
    ],
    "ceu": [
     "#5aa6e6",
     "#cde6f7",
     "#fff4dc"
    ],
    "chao": "#b98a4e",
    "serra": "#a07a52",
    "relevo": "plano",
    "vegetacao": "cerrado",
    "marco": "congresso",
    "extra": ""
   },
   {
    "id": "to",
    "nome": "Tocantins",
    "cidades": [
     "Palmas",
     "Mateiros (Jalapão)",
     "Araguaína",
     "Porto Nacional"
    ],
    "ceu": [
     "#f0a35e",
     "#f7d39b",
     "#fff0d2"
    ],
    "chao": "#d9b066",
    "serra": "#c08a4c",
    "relevo": "dunas",
    "vegetacao": "cerrado",
    "marco": "",
    "extra": "dunas"
   },
   {
    "id": "ba",
    "nome": "Bahia",
    "cidades": [
     "Salvador",
     "Porto Seguro",
     "Ilhéus",
     "Feira de Santana",
     "Lençóis"
    ],
    "ceu": [
     "#3fa3e6",
     "#bfe6f7",
     "#fff0c9"
    ],
    "chao": "#9cbf58",
    "serra": "#6f8f5a",
    "relevo": "morros",
    "vegetacao": "palmeira",
    "marco": "elevador",
    "extra": "casario"
   },
   {
    "id": "se",
    "nome": "Sergipe",
    "cidades": [
     "Aracaju",
     "São Cristóvão",
     "Laranjeiras",
     "Estância"
    ],
    "ceu": [
     "#4fb0e6",
     "#c4e8f7",
     "#fff0d2"
    ],
    "chao": "#a8b85a",
    "serra": "#7f8f5a",
    "relevo": "plano",
    "vegetacao": "palmeira",
    "marco": "",
    "extra": "rio"
   },
   {
    "id": "al",
    "nome": "Alagoas",
    "cidades": [
     "Maceió",
     "Maragogi",
     "Penedo",
     "Marechal Deodoro"
    ],
    "ceu": [
     "#3fb0ea",
     "#bfeaf8",
     "#fff2d6"
    ],
    "chao": "#a2bd5a",
    "serra": "#7a8f5a",
    "relevo": "plano",
    "vegetacao": "palmeira",
    "marco": "",
    "extra": "rio"
   },
   {
    "id": "pe",
    "nome": "Pernambuco",
    "cidades": [
     "Recife",
     "Olinda",
     "Caruaru",
     "Petrolina"
    ],
    "ceu": [
     "#3fa3e6",
     "#bfe6f7",
     "#fff0c9"
    ],
    "chao": "#a7bf5a",
    "serra": "#7f8f5a",
    "relevo": "colinas",
    "vegetacao": "palmeira",
    "marco": "casario",
    "extra": "ponte"
   },
   {
    "id": "pb",
    "nome": "Paraíba",
    "cidades": [
     "João Pessoa",
     "Campina Grande",
     "Cabedelo",
     "Areia"
    ],
    "ceu": [
     "#4fb0e6",
     "#c4e8f7",
     "#fff0d2"
    ],
    "chao": "#a8b058",
    "serra": "#86804e",
    "relevo": "colinas",
    "vegetacao": "palmeira",
    "marco": "",
    "extra": "rio"
   },
   {
    "id": "rn",
    "nome": "Rio Grande do Norte",
    "cidades": [
     "Natal",
     "Mossoró",
     "Tibau do Sul",
     "Caicó"
    ],
    "ceu": [
     "#5ab8ea",
     "#cdeaf7",
     "#fff2d6"
    ],
    "chao": "#d8c486",
    "serra": "#c2a46a",
    "relevo": "dunas",
    "vegetacao": "palmeira",
    "marco": "",
    "extra": "dunas"
   },
   {
    "id": "ce",
    "nome": "Ceará",
    "cidades": [
     "Fortaleza",
     "Sobral",
     "Juazeiro do Norte",
     "Aracati"
    ],
    "ceu": [
     "#2f9fe6",
     "#bfe9f7",
     "#fff3cf"
    ],
    "chao": "#e8d29a",
    "serra": "#d9c08a",
    "relevo": "dunas",
    "vegetacao": "cacto",
    "marco": "",
    "extra": "dunas"
   },
   {
    "id": "pi",
    "nome": "Piauí",
    "cidades": [
     "Teresina",
     "Parnaíba",
     "São Raimundo Nonato",
     "Piripiri"
    ],
    "ceu": [
     "#f0a35e",
     "#f7d39b",
     "#fff0d2"
    ],
    "chao": "#c2a45a",
    "serra": "#a66f4c",
    "relevo": "chapada",
    "vegetacao": "cacto",
    "marco": "",
    "extra": ""
   },
   {
    "id": "ma",
    "nome": "Maranhão",
    "cidades": [
     "São Luís",
     "Barreirinhas",
     "Alcântara",
     "Imperatriz"
    ],
    "ceu": [
     "#2f9fe6",
     "#c9ecf7",
     "#fffbe6"
    ],
    "chao": "#f4ead2",
    "serra": "#e8dcc0",
    "relevo": "dunas",
    "vegetacao": "buriti",
    "marco": "",
    "extra": "lencois"
   },
   {
    "id": "pa",
    "nome": "Pará",
    "cidades": [
     "Belém",
     "Santarém",
     "Marabá",
     "Soure"
    ],
    "ceu": [
     "#4aa3d9",
     "#cfe9f2",
     "#fff1d6"
    ],
    "chao": "#5f9a3f",
    "serra": "#3f6f3a",
    "relevo": "plano",
    "vegetacao": "floresta",
    "marco": "verOPeso",
    "extra": "rio"
   },
   {
    "id": "ap",
    "nome": "Amapá",
    "cidades": [
     "Macapá",
     "Oiapoque",
     "Santana",
     "Laranjal do Jari"
    ],
    "ceu": [
     "#5aa9d0",
     "#c9e4ec",
     "#f3efd9"
    ],
    "chao": "#5f9a4a",
    "serra": "#4f7f4a",
    "relevo": "plano",
    "vegetacao": "floresta",
    "marco": "",
    "extra": "rio"
   },
   {
    "id": "rr",
    "nome": "Roraima",
    "cidades": [
     "Boa Vista",
     "Pacaraima",
     "Caracaraí",
     "Rorainópolis"
    ],
    "ceu": [
     "#5aa9e0",
     "#cfe6f2",
     "#fbe8c8"
    ],
    "chao": "#9fae58",
    "serra": "#7a6f5a",
    "relevo": "chapada",
    "vegetacao": "cerrado",
    "marco": "",
    "extra": ""
   },
   {
    "id": "am",
    "nome": "Amazonas",
    "cidades": [
     "Manaus",
     "Parintins",
     "Tefé",
     "Barcelos"
    ],
    "ceu": [
     "#4aa3d9",
     "#cfe9f2",
     "#f4f7e6"
    ],
    "chao": "#4f8f36",
    "serra": "#2f5f34",
    "relevo": "plano",
    "vegetacao": "floresta",
    "marco": "teatroAmazonas",
    "extra": "rio"
   },
   {
    "id": "ac",
    "nome": "Acre",
    "cidades": [
     "Rio Branco",
     "Cruzeiro do Sul",
     "Xapuri",
     "Brasiléia"
    ],
    "ceu": [
     "#5aa9d0",
     "#c9e4ec",
     "#f3efd9"
    ],
    "chao": "#5a964a",
    "serra": "#4a7a48",
    "relevo": "plano",
    "vegetacao": "floresta",
    "marco": "",
    "extra": "rio"
   },
   {
    "id": "ro",
    "nome": "Rondônia",
    "cidades": [
     "Porto Velho",
     "Ji-Paraná",
     "Guajará-Mirim",
     "Vilhena"
    ],
    "ceu": [
     "#5aa9d0",
     "#c9e4ec",
     "#f3efd9"
    ],
    "chao": "#62a04c",
    "serra": "#4f7f4a",
    "relevo": "plano",
    "vegetacao": "floresta",
    "marco": "",
    "extra": "rio"
   }
  ]
 },
 "perguntas": {
  "tempo": 12,
  "semGoiabas": false,
  "lista": [
   {
    "p": "Em que época do ano chove mais em Cachoeiras de Macacu?",
    "op": [
     "No verão",
     "No inverno",
     "No outono"
    ],
    "pag": "68",
    "tema": "Clima"
   },
   {
    "p": "Qual é o clima na maior parte do município?",
    "op": [
     "Tropical",
     "Semiárido",
     "Temperado"
    ],
    "pag": "68",
    "tema": "Clima"
   },
   {
    "p": "O norte do município, mais alto, tem clima…",
    "op": [
     "Subtropical",
     "Semiárido",
     "Equatorial"
    ],
    "pag": "68",
    "tema": "Clima"
   },
   {
    "p": "Por que a serra faz chover tanto no município?",
    "op": [
     "Barra a umidade que vem do mar",
     "Esquenta o ar seco da baixada",
     "Afasta as nuvens para o oceano"
    ],
    "pag": "16",
    "tema": "Clima"
   },
   {
    "p": "Onde deságua o rio Macacu?",
    "op": [
     "Na Baía de Guanabara",
     "Na Lagoa de Araruama",
     "No rio Paraíba do Sul"
    ],
    "pag": "75",
    "tema": "Hidrografia"
   },
   {
    "p": "As nascentes são surgências naturais de…",
    "op": [
     "águas subterrâneas",
     "águas do mar",
     "águas de lagoas"
    ],
    "pag": "78",
    "tema": "Hidrografia"
   },
   {
    "p": "Qual destes rios é afluente do rio Macacu?",
    "op": [
     "Rio Guapiaçu",
     "Rio Paraíba do Sul",
     "Rio Piraí"
    ],
    "pag": "8",
    "tema": "Hidrografia"
   },
   {
    "p": "Quantas nascentes o Atlas identificou no município?",
    "op": [
     "Mais de 2.500",
     "Cerca de 250",
     "Cerca de 25"
    ],
    "pag": "9",
    "tema": "Hidrografia"
   },
   {
    "p": "Quantas pessoas bebem a água que vem de Cachoeiras de Macacu?",
    "op": [
     "Mais de 2 milhões",
     "Cerca de 60 mil",
     "Cerca de 10 mil"
    ],
    "pag": "8",
    "tema": "Hidrografia"
   },
   {
    "p": "O que piora a água do Macacu no médio e no baixo curso?",
    "op": [
     "Esgotos e agrotóxicos",
     "O excesso de nascentes",
     "A falta de chuvas"
    ],
    "pag": "75",
    "tema": "Hidrografia"
   },
   {
    "p": "O canal de Imunana desviou o rio Macacu para a bacia do rio…",
    "op": [
     "Guapimirim",
     "Paraíba do Sul",
     "São João"
    ],
    "pag": "75",
    "tema": "Hidrografia"
   },
   {
    "p": "Qual é o ponto mais alto do município?",
    "op": [
     "Pico da Caledônia",
     "Pedra do Colégio",
     "Serra do Soarinho"
    ],
    "pag": "84",
    "tema": "Relevo"
   },
   {
    "p": "Qual é a altitude do Pico da Caledônia?",
    "op": [
     "2.219 metros",
     "1.219 metros",
     "3.219 metros"
    ],
    "pag": "84",
    "tema": "Relevo"
   },
   {
    "p": "Qual é o formato da serra que cerca o município?",
    "op": [
     "Ferradura",
     "Linha reta",
     "Círculo fechado"
    ],
    "pag": "16",
    "tema": "Relevo"
   },
   {
    "p": "Onde ficam os maiores riscos de inundação?",
    "op": [
     "Nas planícies da baixada",
     "Nos topos das serras",
     "Nas escarpas íngremes"
    ],
    "pag": "82",
    "tema": "Relevo"
   },
   {
    "p": "Onde é maior o risco de deslizamento de encostas?",
    "op": [
     "Nas serras e escarpas",
     "Nas planícies da baixada",
     "Nas várzeas dos rios"
    ],
    "pag": "82",
    "tema": "Relevo"
   },
   {
    "p": "Onde se formou a maioria dos núcleos urbanos do município?",
    "op": [
     "Nas planícies dos rios",
     "No alto das serras",
     "Nas escarpas da serra"
    ],
    "pag": "82",
    "tema": "Núcleos urbanos"
   },
   {
    "p": "Qual localidade foi sede do município até a década de 1920?",
    "op": [
     "Japuíba",
     "Papucaia",
     "Guapiaçu"
    ],
    "pag": "36",
    "tema": "Núcleos urbanos"
   },
   {
    "p": "Até quando a maior parte da população viveu na área rural?",
    "op": [
     "Até os anos 1970",
     "Até os anos 1900",
     "Até os anos 2010"
    ],
    "pag": "36",
    "tema": "Núcleos urbanos"
   },
   {
    "p": "O que foi criado em Papucaia em 1951?",
    "op": [
     "Uma colônia agrícola",
     "Uma fábrica de tecidos",
     "Um porto fluvial"
    ],
    "pag": "36",
    "tema": "Núcleos urbanos"
   },
   {
    "p": "Para onde vai grande parte da produção agrícola do município?",
    "op": [
     "Para a Ceasa, no Rio",
     "Para o porto de Santos",
     "Para Brasília"
    ],
    "pag": "35",
    "tema": "Núcleos urbanos"
   },
   {
    "p": "Qual produção coloca o município entre os maiores do Brasil?",
    "op": [
     "Goiaba",
     "Uva",
     "Maçã"
    ],
    "pag": "35",
    "tema": "Núcleos urbanos"
   },
   {
    "p": "Onde nascem os rios Macacu e Guapiaçu?",
    "op": [
     "No Parque Estadual dos Três Picos",
     "No Monumento Natural do Soarinho",
     "Na Reserva da Baía de Guanabara"
    ],
    "pag": "91",
    "tema": "Questões ambientais"
   },
   {
    "p": "Como a Mata Atlântica ajuda as águas do município?",
    "op": [
     "Ajuda a água a entrar no solo",
     "Faz a água escorrer mais rápido",
     "Impede a formação de nascentes"
    ],
    "pag": "16",
    "tema": "Questões ambientais"
   },
   {
    "p": "O que a retirada da floresta causou nos rios no século XIX?",
    "op": [
     "Assoreamento",
     "Mais nascentes",
     "Água mais limpa"
    ],
    "pag": "80",
    "tema": "Questões ambientais"
   },
   {
    "p": "Onde as queimadas são mais comuns no município?",
    "op": [
     "Em áreas de capoeira",
     "Em áreas urbanas",
     "Em áreas alagadas"
    ],
    "pag": "87",
    "tema": "Questões ambientais"
   },
   {
    "p": "Quem cuida da Mata Atlântica na bacia do rio Guapiaçu?",
    "op": [
     "A REGUA",
     "O IBGE",
     "O DNOS"
    ],
    "pag": "80",
    "tema": "Questões ambientais"
   },
   {
    "p": "Qual é o mês mais chuvoso na Sede do município?",
    "op": [
     "Fevereiro",
     "Junho",
     "Agosto"
    ],
    "pag": "68",
    "tema": "Clima"
   },
   {
    "p": "Qual é o mês mais quente na Sede, com média de 27 °C?",
    "op": [
     "Fevereiro",
     "Julho",
     "Setembro"
    ],
    "pag": "68",
    "tema": "Clima"
   },
   {
    "p": "Qual é o mês mais frio na Sede, com média de 21 °C?",
    "op": [
     "Julho",
     "Fevereiro",
     "Dezembro"
    ],
    "pag": "68",
    "tema": "Clima"
   },
   {
    "p": "No verão, de onde vêm mais os ventos no município?",
    "op": [
     "Do norte",
     "Do oeste",
     "Do leste"
    ],
    "pag": "68",
    "tema": "Clima"
   },
   {
    "p": "Qual é o domínio climático das áreas mais altas da Serra dos Órgãos?",
    "op": [
     "Subtropical Frio",
     "Tropical Úmido",
     "Semiárido Quente"
    ],
    "pag": "68",
    "tema": "Clima"
   },
   {
    "p": "Em algumas áreas do município, a chuva acumulada no ano pode passar de…",
    "op": [
     "1.750 mm",
     "175 mm",
     "17.500 mm"
    ],
    "pag": "68",
    "tema": "Clima"
   },
   {
    "p": "O que é um mês seco?",
    "op": [
     "Chove menos do que a água que evapora",
     "Não cai nenhuma gota de chuva",
     "Faz mais frio do que o normal"
    ],
    "pag": "68",
    "tema": "Clima"
   },
   {
    "p": "Em que zona climática do planeta fica Cachoeiras de Macacu?",
    "op": [
     "Zona Quente",
     "Zona Fria",
     "Zona Polar"
    ],
    "pag": "68",
    "tema": "Clima"
   },
   {
    "p": "Como se chama o maior sistema de rios da região metropolitana do Rio?",
    "op": [
     "Bacia Guapi-Macacu",
     "Bacia do Paraíba do Sul",
     "Bacia do São Francisco"
    ],
    "pag": "75",
    "tema": "Hidrografia"
   },
   {
    "p": "Quem construiu o canal de Imunana, na década de 1940?",
    "op": [
     "O DNOS",
     "A REGUA",
     "O IBGE"
    ],
    "pag": "75",
    "tema": "Hidrografia"
   },
   {
    "p": "Depois do canal de Imunana, qual rio ganhou saída própria na Baía de Guanabara?",
    "op": [
     "Caceribu",
     "Guapiaçu",
     "Batatal"
    ],
    "pag": "75",
    "tema": "Hidrografia"
   },
   {
    "p": "No alto da bacia do rio Macacu, os rios correm retos porque seguem…",
    "op": [
     "as fraturas das rochas",
     "as estradas antigas",
     "os canais de irrigação"
    ],
    "pag": "75",
    "tema": "Hidrografia"
   },
   {
    "p": "Onde ficam as cachoeiras no alto curso do rio Macacu?",
    "op": [
     "Onde a rocha é mais fraturada",
     "Onde o solo é mais arenoso",
     "Onde a mata foi derrubada"
    ],
    "pag": "75",
    "tema": "Hidrografia"
   },
   {
    "p": "No extremo leste do município, na Serra do Sambê, nascem rios da bacia do rio…",
    "op": [
     "São João",
     "Paraíba do Sul",
     "Guandu"
    ],
    "pag": "75",
    "tema": "Hidrografia"
   },
   {
    "p": "De onde vem a água das indústrias de águas minerais do município?",
    "op": [
     "De poços profundos nas rochas",
     "Da Baía de Guanabara",
     "Do canal de Imunana"
    ],
    "pag": "78",
    "tema": "Hidrografia"
   },
   {
    "p": "Nos vales dos rios, os sedimentos que guardam água podem ter até…",
    "op": [
     "100 metros de espessura",
     "1 metro de espessura",
     "10 quilômetros de espessura"
    ],
    "pag": "78",
    "tema": "Hidrografia"
   },
   {
    "p": "O Poço Samambaia, o Poço das Bruxas e a Lagoa Azul foram esculpidos…",
    "op": [
     "pela erosão dos rios",
     "por máquinas de mineração",
     "pelo vento do mar"
    ],
    "pag": "85",
    "tema": "Hidrografia"
   },
   {
    "p": "Sobre qual rocha corre a Cachoeira das Sete Quedas?",
    "op": [
     "Gnaisse",
     "Arenito",
     "Calcário"
    ],
    "pag": "85",
    "tema": "Hidrografia"
   },
   {
    "p": "O que a Mata Atlântica, os brejos e os manguezais fazem com a água?",
    "op": [
     "Armazenam e escoam",
     "Esquentam e secam",
     "Salgam e poluem"
    ],
    "pag": "74",
    "tema": "Hidrografia"
   },
   {
    "p": "Com que outro município fica a divisa no Pico da Caledônia?",
    "op": [
     "Nova Friburgo",
     "Itaboraí",
     "Guapimirim"
    ],
    "pag": "84",
    "tema": "Relevo"
   },
   {
    "p": "Qual é a altitude da Pedra do Focinho de Porco?",
    "op": [
     "1.763 metros",
     "763 metros",
     "2.763 metros"
    ],
    "pag": "84",
    "tema": "Relevo"
   },
   {
    "p": "Qual destas é Monumento Natural Municipal, com 300 m de altura?",
    "op": [
     "Pedra do Colégio",
     "Pico da Caledônia",
     "Pedra do Faraó"
    ],
    "pag": "84",
    "tema": "Relevo"
   },
   {
    "p": "De onde vem o nome Serra dos Órgãos?",
    "op": [
     "Dos tubos dos órgãos das igrejas",
     "Dos órgãos do corpo humano",
     "Dos órgãos do governo"
    ],
    "pag": "63",
    "tema": "Relevo"
   },
   {
    "p": "Os picos da Mulher de Pedra são sustentados por qual rocha?",
    "op": [
     "Granito",
     "Argila",
     "Areia"
    ],
    "pag": "58",
    "tema": "Relevo"
   },
   {
    "p": "Quais são as rochas mais antigas do município?",
    "op": [
     "Os gnaisses do Grupo São Fidélis",
     "Os granitos do Pico da Caledônia",
     "Os sienitos da Serra do Soarinho"
    ],
    "pag": "56",
    "tema": "Relevo"
   },
   {
    "p": "Como se chama o supercontinente que juntou a América do Sul e a África?",
    "op": [
     "Gondwana",
     "Pangeia Norte",
     "Atlântida"
    ],
    "pag": "56",
    "tema": "Relevo"
   },
   {
    "p": "Que rocha aparece na rampa de voo livre da Serra do Soarinho?",
    "op": [
     "Sienito",
     "Mármore",
     "Arenito"
    ],
    "pag": "85",
    "tema": "Relevo"
   },
   {
    "p": "Os diques de diabásio registram a abertura de qual oceano?",
    "op": [
     "Atlântico Sul",
     "Pacífico",
     "Índico"
    ],
    "pag": "58",
    "tema": "Relevo"
   },
   {
    "p": "Os maciços do Soarinho, de Tanguá e de Rio Bonito foram formados por…",
    "op": [
     "um ponto quente no interior da Terra",
     "um meteoro que caiu na região",
     "um antigo vulcão no fundo do mar"
    ],
    "pag": "62",
    "tema": "Relevo"
   },
   {
    "p": "Como se chamam os blocos de rocha e terra acumulados no pé das escarpas?",
    "op": [
     "Tálus",
     "Dunas",
     "Recifes"
    ],
    "pag": "60",
    "tema": "Relevo"
   },
   {
    "p": "Quanto a escarpa da Serra do Mar recua, a cada 10 milhões de anos?",
    "op": [
     "Cerca de 10 km",
     "Cerca de 10 m",
     "Cerca de 1.000 km"
    ],
    "pag": "63",
    "tema": "Relevo"
   },
   {
    "p": "No degrau mais baixo do relevo do município, entre 50 e 250 m, ficam…",
    "op": [
     "colinas e morros baixos",
     "altos platôs",
     "picos aguçados"
    ],
    "pag": "66",
    "tema": "Relevo"
   },
   {
    "p": "Quais horizontes do solo são mais escuros, por causa da matéria orgânica?",
    "op": [
     "O e A",
     "B e C",
     "C e D"
    ],
    "pag": "70",
    "tema": "Solos"
   },
   {
    "p": "Qual solo, muito profundo, é muito usado para pastagens no município?",
    "op": [
     "Latossolo",
     "Cambissolo",
     "Gleissolo"
    ],
    "pag": "72",
    "tema": "Solos"
   },
   {
    "p": "Por que o Gleissolo fica acinzentado?",
    "op": [
     "Fica encharcado e o ferro não oxida",
     "Recebe cinzas das queimadas",
     "É formado por areia da praia"
    ],
    "pag": "73",
    "tema": "Solos"
   },
   {
    "p": "Onde os solos do município têm mais aptidão para a agricultura?",
    "op": [
     "Nas áreas mais baixas",
     "Nas escarpas da serra",
     "Nos topos dos picos"
    ],
    "pag": "71",
    "tema": "Solos"
   },
   {
    "p": "Qual é a cobertura de Mata Atlântica que resta no município?",
    "op": [
     "Cerca de 50%",
     "Cerca de 5%",
     "Cerca de 95%"
    ],
    "pag": "74",
    "tema": "Questões ambientais"
   },
   {
    "p": "No ranking dos municípios fluminenses de mata preservada, Cachoeiras fica em…",
    "op": [
     "4º lugar",
     "40º lugar",
     "último lugar"
    ],
    "pag": "74",
    "tema": "Questões ambientais"
   },
   {
    "p": "Como se chama a vegetação no começo da recuperação da mata?",
    "op": [
     "Capoeira",
     "Restinga",
     "Manguezal"
    ],
    "pag": "74",
    "tema": "Questões ambientais"
   },
   {
    "p": "Em 2022, onde desceu uma corrida de detritos com lama, pedras e troncos?",
    "op": [
     "No rio Xixá, em Faraó de Cima",
     "No rio Macacu, na Sede",
     "No canal de Imunana"
    ],
    "pag": "82",
    "tema": "Questões ambientais"
   },
   {
    "p": "Em 2022, onde houve inundação no município?",
    "op": [
     "Em São José da Boa Morte",
     "No Pico da Caledônia",
     "Na Pedra do Faraó"
    ],
    "pag": "82",
    "tema": "Questões ambientais"
   },
   {
    "p": "Quem recupera matas ciliares do rio Macacu no Setenta?",
    "op": [
     "O INEA",
     "O DNOS",
     "A Ceasa"
    ],
    "pag": "74",
    "tema": "Questões ambientais"
   },
   {
    "p": "Além da goiaba, quais produções do município estão entre as maiores do estado?",
    "op": [
     "Aipim e batata-doce",
     "Uva e maçã",
     "Trigo e cevada"
    ],
    "pag": "35",
    "tema": "Núcleos urbanos"
   },
   {
    "p": "Em que ano foi inaugurada a primeira seção da ferrovia até Cachoeiras de Macacu?",
    "op": [
     "1860",
     "1960",
     "1760"
    ],
    "pag": "39",
    "tema": "Núcleos urbanos"
   },
   {
    "p": "Como a ferrovia se chamava antes de virar Leopoldina?",
    "op": [
     "Estrada de Ferro de Cantagalo",
     "Estrada de Ferro Central",
     "Estrada de Ferro Madeira-Mamoré"
    ],
    "pag": "39",
    "tema": "Núcleos urbanos"
   }
  ],
  "porPartida": 5
 }
};
