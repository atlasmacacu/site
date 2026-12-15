// ===== CORRE, LONTRILHA! · CONTEÚDO DO JOGO =====
// Tudo o que o editor (editor.html) pode mudar. O jogo aplica por cima disto o que a conta atlasmacacu@gmail.com publicar.
// Fichas e painéis de Cachoeiras de Macacu: com a página do Atlas Macacu. Placas das localidades: as 61 localidades do Atlas.
// Trajeto: Papucaia → Japuíba → Sede (Cachoeiras de Macacu) → bairros da cidade do Rio → estados do Brasil.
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
  "velInicial": 12,
  "velMax": 27,
  "aceleracao": 2600,
  "dificuldadeAte": 4000,
  "distRJ": 2500,
  "distBrasil": 6000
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
   "Papucaia"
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
    "ate": 850,
    "estacao": "Papucaia"
   },
   {
    "id": "japuiba",
    "nome": "Japuíba",
    "ate": 1700,
    "estacao": "Japuíba"
   },
   {
    "id": "cachoeiras",
    "nome": "Cachoeiras de Macacu (Sede)",
    "ate": 2500,
    "estacao": "Cachoeiras"
   }
  ]
 },
 "brasil": {
  "cada": 650,
  "estados": [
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
   }
  ]
 }
};
