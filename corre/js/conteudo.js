// ===== CORRE, LONTRILHA! · CONTEÚDO DO JOGO =====
// Tudo o que o editor (editor.html) pode mudar. O jogo aplica por cima disto o que a conta atlasmacacu@gmail.com publicar.
// Fichas de Cachoeiras de Macacu: com a página do Atlas Macacu. Placas das localidades: as 61 localidades do Atlas.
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
     "n": "Centro"
    },
    {
     "n": "Lapa"
    },
    {
     "n": "Santa Teresa"
    },
    {
     "n": "Copacabana"
    },
    {
     "n": "Ipanema"
    },
    {
     "n": "Leblon"
    },
    {
     "n": "Botafogo"
    },
    {
     "n": "Urca"
    },
    {
     "n": "Tijuca"
    },
    {
     "n": "Maracanã"
    },
    {
     "n": "São Cristóvão"
    },
    {
     "n": "Madureira"
    },
    {
     "n": "Barra da Tijuca"
    },
    {
     "n": "Jardim Botânico"
    }
   ]
  },
  "brasil": {
   "sub": "Brasil",
   "lista": [
    {
     "n": "Amazônia"
    },
    {
     "n": "Cerrado"
    },
    {
     "n": "Caatinga"
    },
    {
     "n": "Pantanal"
    },
    {
     "n": "Pampa"
    },
    {
     "n": "Mata Atlântica"
    },
    {
     "n": "Brasília"
    },
    {
     "n": "Foz do Iguaçu"
    },
    {
     "n": "Chapada Diamantina"
    },
    {
     "n": "Lençóis Maranhenses"
    },
    {
     "n": "Rio São Francisco"
    },
    {
     "n": "Pico da Neblina"
    }
   ]
  }
 },
 "paineis": {
  "cada": [
   320,
   520
  ],
  "lista": [
   {
    "titulo": "Estrada de Ferro de Cantagalo",
    "texto": "Estes trilhos lembram a ferrovia que começou como Estrada de Ferro de Cantagalo e depois virou a Leopoldina. O primeiro trecho, entre Porto das Caixas e Cachoeiras, foi inaugurado em 1860.",
    "pagina": "39",
    "tema": "macacu",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Terra da goiaba",
    "texto": "A produção de goiaba de Cachoeiras de Macacu está entre as maiores do Brasil.",
    "pagina": "35",
    "tema": "macacu",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Atenção às chuvas",
    "texto": "Os maiores riscos de inundação estão nas planícies da baixada. Em alerta da Defesa Civil, afaste-se dos rios e procure um lugar alto.",
    "pagina": "82",
    "tema": "macacu",
    "cor": "#e8302a",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Nascentes",
    "texto": "As nascentes são surgências de água subterrânea.",
    "pagina": "78",
    "tema": "macacu",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Do campo para a cidade",
    "texto": "Grande parte da produção agrícola de Cachoeiras de Macacu vai para a Ceasa, na cidade do Rio de Janeiro.",
    "pagina": "35",
    "tema": "rj",
    "cor": "#ff8a1f",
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
 }
};
