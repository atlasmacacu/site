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
   },
   {
    "titulo": "Colônia Agrícola de Papucaia",
    "texto": "Em 1951, o Governo Federal criou a Colônia Agrícola de Papucaia, para aumentar o cinturão verde da capital.",
    "pagina": "37",
    "tema": "papucaia",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Estação de Papucaia",
    "texto": "Cachoeiras chegou a ter três estações: a da Sede, a de Sant’Anna (atual Japuíba) e a de Papucaia. A única que ainda existe é a de Papucaia.",
    "pagina": "40",
    "tema": "papucaia",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Voo livre no Soarinho",
    "texto": "Na rampa de voo livre da Serra do Soarinho, perto de Papucaia, há blocos de sienito, uma rocha ígnea.",
    "pagina": "59",
    "tema": "papucaia",
    "cor": "#ff8a1f",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Japuíba, antiga sede",
    "texto": "Japuíba foi sede administrativa até a década de 1920 e concentrava as principais atividades econômicas, culturais e os serviços públicos.",
    "pagina": "36",
    "tema": "japuiba",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Rio, trem e estrada",
    "texto": "Em Japuíba, o rio Macacu, a ferrovia e a RJ-116 passam lado a lado.",
    "pagina": "44",
    "tema": "japuiba",
    "cor": "#ff8a1f",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Oficinas da ferrovia",
    "texto": "As oficinas e a escola técnica do SENAI, que formava trabalhadores para a ferrovia, ficavam na atual Sede.",
    "pagina": "36",
    "tema": "cachoeiras",
    "cor": "#e8302a",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Arcos da Lapa",
    "texto": "Os Arcos da Lapa foram um aqueduto: levavam água para o Centro do Rio no século XVIII.",
    "pagina": "",
    "tema": "rj-lapa",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Maracanã",
    "texto": "O estádio do Maracanã foi inaugurado em 1950, para a Copa do Mundo.",
    "pagina": "",
    "tema": "rj-maracana",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Jardim Botânico",
    "texto": "O Jardim Botânico do Rio foi criado em 1808, por D. João VI.",
    "pagina": "",
    "tema": "rj-jardim-botanico",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Copacabana",
    "texto": "O calçadão de Copacabana tem o famoso desenho de ondas em pedras portuguesas.",
    "pagina": "",
    "tema": "rj-copacabana",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Minas Gerais",
    "texto": "Ouro Preto, em Minas Gerais, é uma cidade histórica com igrejas barrocas do século XVIII. A capital do estado é Belo Horizonte.",
    "pagina": "",
    "tema": "br-mg",
    "cor": "#d9a21f",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Distrito Federal",
    "texto": "Brasília, a capital do Brasil, foi inaugurada em 1960. O Congresso Nacional fica na Praça dos Três Poderes.",
    "pagina": "",
    "tema": "br-df",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Bahia",
    "texto": "Salvador foi a primeira capital do Brasil. O Elevador Lacerda liga a Cidade Baixa à Cidade Alta.",
    "pagina": "",
    "tema": "br-ba",
    "cor": "#e8302a",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Pernambuco",
    "texto": "Recife é cortada por rios e tem muitas pontes. Olinda, vizinha, é Patrimônio Mundial.",
    "pagina": "",
    "tema": "br-pe",
    "cor": "#ff8a1f",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Ceará",
    "texto": "O litoral do Ceará tem dunas, falésias e jangadas. A capital é Fortaleza.",
    "pagina": "",
    "tema": "br-ce",
    "cor": "#ff8a1f",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Maranhão",
    "texto": "Os Lençóis Maranhenses têm dunas de areia branca e lagoas formadas pela chuva. A capital é São Luís.",
    "pagina": "",
    "tema": "br-ma",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Pará",
    "texto": "Belém é a capital do Pará. O Ver-o-Peso é um dos mercados mais antigos do Brasil.",
    "pagina": "",
    "tema": "br-pa",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Amazonas",
    "texto": "O Teatro Amazonas, em Manaus, foi inaugurado em 1896, no meio da Floresta Amazônica.",
    "pagina": "",
    "tema": "br-am",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Mato Grosso",
    "texto": "A Chapada dos Guimarães, perto de Cuiabá, tem grandes paredões de pedra.",
    "pagina": "",
    "tema": "br-mt",
    "cor": "#e8302a",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Mato Grosso do Sul",
    "texto": "O Pantanal é uma das maiores áreas alagáveis do mundo. O tuiuiú é a ave símbolo do Pantanal.",
    "pagina": "",
    "tema": "br-ms",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Paraná",
    "texto": "As Cataratas do Iguaçu ficam em Foz do Iguaçu. A araucária é a árvore símbolo do Paraná.",
    "pagina": "",
    "tema": "br-pr",
    "cor": "#3fae49",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Santa Catarina",
    "texto": "Florianópolis fica numa ilha, ligada ao continente pela Ponte Hercílio Luz. Blumenau tem casas no estilo enxaimel.",
    "pagina": "",
    "tema": "br-sc",
    "cor": "#1f8fe0",
    "imagem": "",
    "ativo": true
   },
   {
    "titulo": "Rio Grande do Sul",
    "texto": "O Pampa é o bioma dos campos abertos do Rio Grande do Sul. A capital é Porto Alegre.",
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
 }
};
