/* Os jogos e as ferramentas do Atlas na sala de aula: uma ficha por jogo, com atividades em várias disciplinas
   que combinam o Atlas impresso, o Atlas digital (site) e o jogo. Aberto a todos os cursistas. */
(function () {
const S = "https://atlasmacacu.com.br/";
window.JOGOS_GUIA = {
  intro: "<p>Cada ficha traz o que o jogo ensina, quanto tempo leva e atividades para várias disciplinas. Todas seguem o mesmo caminho: <b>o Atlas impresso</b> abre a pergunta, <b>o site</b> (mapas, capítulos em PDF, Patrimônios) amplia, e <b>o jogo</b> coloca a turma para usar o que leu. Depois, volte ao livro para registrar.</p><p>Os jogos funcionam no navegador do computador, do tablet e do celular, sem instalar nada. Onde a internet for fraca, toda atividade tem uma parte que se faz só com o livro.</p>",
  passos: [["Antes", "Uma pergunta com o Atlas impresso aberto"], ["Durante", "O jogo, em duplas ou grupos; o professor observa e anota"], ["Depois", "De volta ao livro e ao site: conferir, discutir, registrar"]],
  jogos: [
  { id: "ondefica", nome: "Onde fica?", url: S + "ondefica/", img: "img/jogos/onde-fica.webp", cor: "azul",
    sobre: "Recebe-se o nome de um lugar e uma dica, e é preciso clicar nele no mapa. São 10 rodadas, com cronômetro e ranking, em quatro escalas: localidades de Cachoeiras de Macacu, municípios do RJ, estados do Brasil e países do mundo.",
    ensina: "Localização, escalas geográficas, leitura de mapa, vocabulário de lugares", tempo: "10 a 20 min", seg: "Do 3º ano ao Ensino Médio e EJA",
    atlas: "Localizando nosso município (p. 14 e 15) e mapa de localidades (p. 23)",
    ativ: [
      ["Geografia", "Com o mapa de localidades (p. 23), cada dupla marca a localidade onde mora e as vizinhas. Depois joga a escala de localidades e anota as que errou; no fim, a turma confere no livro e monta a lista das mais difíceis."],
      ["História", "Escolha cinco localidades com nome de origem indígena, religiosa ou de antigas fazendas e investigue a origem dos nomes com as famílias e no capítulo de história (p. 17 a 21). A turma joga procurando essas localidades."],
      ["Matemática", "Use o ranking: cada dupla joga três vezes e registra acertos e tempo numa tabela. Calcule a média, compare as rodadas e faça um gráfico de barras da evolução."],
      ["Língua Portuguesa", "Cada estudante escreve uma dica no estilo do jogo para uma localidade (\"fica perto do rio..., tem uma igreja de...\"). As dicas viram um jogo de adivinhar na sala, conferido no mapa do Atlas."],
      ["Inglês", "Na escala de países, a turma joga e depois monta um cartaz com o nome dos países em inglês e em português, ligando ao mapa-múndi."],
      ["Anos iniciais", "Do bairro ao município: cada criança diz onde mora; a turma desenha o caminho de casa até a escola e depois procura a localidade no mapa do Atlas e no jogo, com o professor no projetor."]
    ] },
  { id: "palavras", nome: "Palavras do Atlas", url: S + "palavras/", img: "img/jogos/palavras.webp", cor: "lilas",
    sobre: "Uma palavra secreta por dia, tirada do Atlas: localidades, rios, rochas, patrimônios. Cada resposta abre um cartão para saber mais no livro.",
    ensina: "Vocabulário do município, ortografia, leitura e pesquisa", tempo: "5 a 15 min", seg: "Do 3º ano ao Ensino Médio e EJA",
    atlas: "O cartão de cada palavra indica o capítulo para ler",
    ativ: [
      ["Língua Portuguesa", "Palavra do dia na entrada da aula. Depois de descobrir, a turma lê o cartão, procura a palavra no Atlas impresso e escreve uma frase própria com ela. No fim do mês, o glossário da turma vira um painel."],
      ["Geografia", "Classifique as palavras descobertas na semana em grupos: relevo, águas, vegetação, lugares, patrimônio. Cada grupo localiza as suas no mapa do Atlas."],
      ["Ciências", "Quando a palavra for uma rocha, um rio ou um bicho, a turma pesquisa no capítulo de geodiversidade (p. 51 a 86) e explica o que é, com desenho."],
      ["História", "Para palavras de patrimônio, leia o trecho do capítulo de patrimônios (p. 46 a 50) e veja a foto na página Patrimônios do site: quando foi construído? por quem? para quê?"],
      ["Matemática", "Conte em quantas tentativas a turma acerta a cada dia e registre num gráfico de linha ao longo do mês."],
      ["Sem internet", "O professor escolhe uma palavra do Atlas e a turma joga no quadro, com as mesmas regras de cores."]
    ] },
  { id: "olhares", nome: "Olhares de Macacu", url: S + "olhares/", img: "img/jogos/olhares.webp", cor: "verde",
    sobre: "Quebra-cabeças com as fotos dos patrimônios de Cachoeiras de Macacu enviadas pela comunidade. Ao montar cada foto, descobre-se no mapa onde fica o lugar.",
    ensina: "Patrimônio, paisagem, observação, localização", tempo: "10 a 20 min", seg: "Da Educação Infantil ao Ensino Médio e EJA",
    atlas: "Patrimônios municipais (p. 46 a 50) e a página Patrimônios do site",
    ativ: [
      ["Arte", "Depois de montar uma foto, a turma faz uma releitura do lugar (desenho, pintura ou colagem) e compara com a foto do Atlas. Quem puder, fotografa um lugar do bairro e envia pela página Patrimônios."],
      ["História", "Cada grupo escolhe um patrimônio montado no jogo e pesquisa no Atlas e com as famílias: o que era, o que é hoje, o que mudou na paisagem."],
      ["Geografia", "Com o mapa de atrativos (p. 47 e 49), a turma localiza os patrimônios montados e discute por que estão onde estão: perto do rio, da estrada, da serra."],
      ["Língua Portuguesa", "Escrever a legenda e um pequeno texto de divulgação do patrimônio, como num guia turístico."],
      ["Educação Infantil", "No projetor, as crianças montam juntas a foto de uma cachoeira ou de uma igreja; depois contam o que veem e desenham o lugar."],
      ["Matemática", "Explorar as peças: quantas peças tem o quebra-cabeça? quantas por linha e por coluna? Relacionar com multiplicação e área."]
    ] },
  { id: "trilhadasesferas", nome: "Trilha das Esferas", url: S + "trilhadasesferas/", img: "img/jogos/trilhadasesferas.webp", cor: "ouro",
    sobre: "Combinar três peças iguais (gotas, pedrinhas, folhas, magmas, nuvens, goiabas) e atravessar Cachoeiras de Macacu em 120 fases, com Desafio do dia e cartões do Atlas.",
    ensina: "As esferas da Terra, raciocínio, leitura dos cartões", tempo: "10 a 15 min", seg: "Do 2º ano ao 9º ano e EJA",
    atlas: "Geodiversidade (p. 51 a 86)",
    ativ: [
      ["Ciências", "Relacione cada peça a uma esfera (água, rochas, vida, atmosfera, fogo). Com o capítulo de geodiversidade, a turma monta um esquema mostrando como as esferas se encontram em um lugar do município."],
      ["Geografia", "Os cartões ganhos viram fichas de estudo: cada dupla lê um cartão, procura o assunto no Atlas e apresenta em um minuto."],
      ["Matemática", "Estratégia: em grupo, discutir qual jogada rende mais pontos e por quê. Registrar pontuações e comparar estratégias."],
      ["Língua Portuguesa", "Cada estudante escolhe um cartão e escreve um texto curto, \"Você sabia?\", para o mural da escola."],
      ["Anos iniciais", "Brincar de classificar: separar figuras de água, pedra, planta e ar, e depois jogar uma fase juntos."]
    ] },
  { id: "naometoque", nome: "Não me Toque!", url: S + "naometoque/", img: "img/jogos/naometoque.webp", cor: "vermelho",
    sobre: "Quebra-cabeça de lógica com a Lontrilha e os personagens das esferas: um por linha, por coluna e por cor, sem que ninguém encoste em ninguém. Fases infinitas, desafio do dia e ranking.",
    ensina: "Raciocínio lógico, dedução, organização espacial", tempo: "10 a 20 min", seg: "Do 4º ano ao Ensino Médio e EJA",
    atlas: "Os personagens são as esferas do capítulo de geodiversidade (p. 51 a 86)",
    ativ: [
      ["Matemática", "Linhas, colunas e regiões: a turma resolve uma fase no papel quadriculado antes de jogar e explica a estratégia em voz alta (\"se aqui não pode, então...\")."],
      ["Língua Portuguesa", "Escrever o passo a passo da solução de uma fase, usando conectivos de causa e conclusão (porque, então, portanto)."],
      ["Ciências", "Quem são os personagens? Cada dupla escolhe uma esfera e, com o Atlas, explica o que ela representa no município."],
      ["Educação Física", "Versão no pátio: uma grade de giz no chão e estudantes no lugar das peças, seguindo as mesmas regras."],
      ["Para toda a escola", "Desafio do dia na entrada: quem resolve registra o tempo, e a turma acompanha a evolução ao longo da semana."]
    ] },
  { id: "travessia", nome: "Travessia de Macacu", url: S + "travessia/", img: "img/jogos/travessia.webp", cor: "laranja",
    sobre: "Atravessar o município fase a fase, da baixada à serra, respondendo às perguntas dos postos com o que está no Atlas.",
    ensina: "Perfil do relevo, leitura do Atlas para responder, paisagens do município", tempo: "15 a 30 min", seg: "Do 4º ano ao Ensino Médio e EJA",
    atlas: "Padrão de relevo (p. 64) e as páginas indicadas nas perguntas",
    ativ: [
      ["Geografia", "Antes de jogar, a turma desenha o perfil do caminho da baixada até a serra usando o mapa de relevo (p. 64). Depois de jogar, compara o desenho com as fases."],
      ["Ciências", "Em cada fase, anote como a vegetação e a temperatura mudam com a altitude e confira no Atlas (vegetação, p. 88; clima, p. 68 e 69)."],
      ["Educação Física", "Relacione o esforço de subir a serra com o corpo: frequência cardíaca, respiração, hidratação. Se possível, uma caminhada curta no entorno da escola."],
      ["Matemática", "Altitude e escala: calcule a diferença de altitude entre a baixada e a serra com os números do mapa de relevo."],
      ["Atlas impresso", "Deixe um Atlas por dupla: as respostas dos postos ficam mais fáceis e a turma aprende a procurar no livro."]
    ] },
  { id: "expedicao", nome: "Expedição Macacu", url: S + "expedicao/", img: "img/jogos/expedicao.webp", cor: "verde",
    sobre: "Explorar o relevo de Cachoeiras de Macacu em 3D com a Lontrilha, encontrar os personagens das geoesferas e cumprir os desafios de cada capítulo, com modo carreira.",
    ensina: "Relevo, águas, clima, fogo e vida; relações entre as esferas", tempo: "30 a 50 min (um capítulo)", seg: "Do 5º ano ao Ensino Médio e EJA",
    atlas: "Geodiversidade (p. 51 a 86), hidrografia (p. 76 e 77), clima (p. 68 e 69), Mata Atlântica (p. 87 e 88)",
    ativ: [
      ["Geografia", "Um capítulo por aula. Antes, a turma lê a página do Atlas sobre o tema (relevo, águas ou clima); depois de jogar, explica com as próprias palavras a relação entre serra, chuva e nascentes."],
      ["Ciências", "Capítulo da vida: as espécies do jogo viram fichas de pesquisa (onde vivem, do que se alimentam, que ameaças sofrem), conferidas no capítulo da Mata Atlântica."],
      ["História", "Durante a exploração, a turma registra os patrimônios que encontra e pesquisa a história de dois deles no Atlas."],
      ["Arte", "Fazer uma maquete simples do relevo do entorno da escola com papelão ou argila, usando o mapa de relevo como base."],
      ["Língua Portuguesa", "Diário de expedição: cada estudante escreve o que viu e descobriu, como um explorador."],
      ["Atenção", "É em 3D: teste antes nos aparelhos da escola."]
    ] },
  { id: "corre", nome: "Corre, Lontrilha!", url: S + "corre/", img: "img/jogos/corre.webp", cor: "azul",
    sobre: "Fugir da tromba d'água com a Lontrilha pelos trilhos da antiga Leopoldina: pular, rolar, trocar de trilho, pegar goiabas e fichas do Atlas, passando por Cachoeiras de Macacu, pela cidade do Rio de Janeiro e pelo Brasil.",
    ensina: "Caminhos e ferrovia, cheias e trombas d'água, informações do Atlas nas fichas", tempo: "10 a 20 min", seg: "Do 3º ano ao Ensino Médio e EJA",
    atlas: "Os caminhos de Macacu (p. 39 a 45)",
    ativ: [
      ["História", "Com o capítulo dos caminhos, a turma monta uma linha do tempo: o rio como estrada, a ferrovia, as rodovias. O que ligava o município ao Rio de Janeiro em cada época?"],
      ["Geografia", "O que é uma tromba d'água? Relacione com a chuva na serra e os rios (clima, p. 68 e 69; hidrografia, p. 77) e discuta o que fazer em caso de cheia."],
      ["Ciências", "As fichas pegas no jogo viram perguntas para a turma responder com o Atlas aberto."],
      ["Matemática", "Pontos e velocidade: compare pontuações, calcule diferenças e médias, e discuta por que fica mais difícil com o tempo."],
      ["Educação Física", "Circuito no pátio inspirado no jogo: pular, abaixar e mudar de pista ao comando."]
    ] },
  { id: "conquista", nome: "Conquista de Macacu", url: S + "conquista/", img: "img/jogos/conquista.webp", cor: "laranja",
    sobre: "Equipes disputam as 61 localidades do município respondendo a desafios com o Atlas, impresso ou digital, cuidando juntas do equilíbrio do município. Dá para jogar on-line, na turma (projetor e tablets) ou treinar contra o computador, sem internet. Ao fim, há um relatório para o professor.",
    ensina: "Leitura do Atlas, localidades, trabalho em equipe, argumentação", tempo: "40 a 50 min", seg: "Do 5º ano ao Ensino Médio e EJA",
    atlas: "Todo o Atlas: os desafios mandam procurar no livro",
    ativ: [
      ["Geografia e História", "Revisão de unidade: cada equipe com um Atlas impresso. O relatório do fim mostra os temas que a turma mais errou, para retomar na aula seguinte."],
      ["Matemática", "Estratégia e probabilidade: que localidade vale mais a pena disputar? Registrar as jogadas e analisar em tabela."],
      ["Língua Portuguesa", "Depois da partida, cada equipe escreve uma notícia da \"conquista\", com título, lide e fatos tirados do Atlas."],
      ["Projeto interdisciplinar", "Cada professor prepara a turma num capítulo (Ciências: águas; História: patrimônios; Matemática: população) e a partida final junta tudo."],
      ["Formação de professores", "Ótimo para abrir encontros: uma partida no modo Jogar na turma apresenta o Atlas e os jogos de uma vez."]
    ] },
  { id: "quemestapoluindo", nome: "Quem está poluindo?", url: S + "quemestapoluindo/", img: "img/jogos/quemestapoluindo.webp", cor: "lilas",
    sobre: "Jogo em grupo no mapa 3D do município. Os Guardiões fazem tarefas ambientais em lugares reais e tentam descobrir o Sabotador, que polui e provoca crises. Salas privadas com código (o chat livre só existe se quem criou ativar), jogo com o computador e modo treino.",
    ensina: "Problemas ambientais e soluções, cooperação, argumentação", tempo: "20 a 40 min", seg: "Do 6º ano ao Ensino Médio e EJA",
    atlas: "Uso e cobertura do solo (p. 81), unidades de conservação (p. 89 a 91), coleta de resíduos (p. 104 a 106)",
    ativ: [
      ["Ciências", "Cada crise do jogo vira um tema: lixo, queimada, esgoto, desmatamento. A turma pesquisa causas e soluções no Atlas e propõe uma ação para a escola."],
      ["Geografia", "Localize no mapa do Atlas os lugares das tarefas e discuta quem é responsável por cada problema (moradores, empresas, poder público)."],
      ["Língua Portuguesa", "Argumentação: depois da partida, cada um defende por escrito quem era o Sabotador, com provas do que viu."],
      ["Educação para a convivência", "Combine as regras do chat antes; depois, converse sobre acusar sem provas e trabalhar em equipe."],
      ["Ligação com o Participa", "Os problemas do jogo podem virar um levantamento real no entorno da escola, registrado com fotos."]
    ] },
  { id: "patrimonios", nome: "Patrimônios no mapa (ferramenta)", url: S + "patrimonios/", img: "img/patr-jogo.jpg", cor: "verde",
    sobre: "Cachoeiras, picos, igrejas, ruínas, praças e engenhos no mapa, com foto, história e como chegar. Qualquer pessoa pode enviar fotos, com crédito.",
    ensina: "Patrimônio, pesquisa, localização, participação", tempo: "Livre", seg: "Todos",
    atlas: "Patrimônios municipais (p. 46 a 50)",
    ativ: [
      ["História e Arte", "Cada grupo adota um patrimônio: pesquisa no Atlas e no site, entrevista moradores e produz um cartaz ou vídeo curto."],
      ["Geografia", "Planejar um roteiro de visita a três patrimônios: distâncias, caminhos e o que observar na paisagem."],
      ["Língua Portuguesa", "Escrever o texto que falta em um patrimônio, ou melhorar um existente, e enviar sugestões para a equipe."],
      ["Arte e Tecnologia", "Saída fotográfica: a turma fotografa um patrimônio e envia pela página, com crédito para a escola."]
    ] },
  { id: "mapas", nome: "Mapas e capítulos em PDF (ferramenta)", url: S + "#mapas", img: "img/localidades.webp", cor: "azul",
    sobre: "Os mapas do Atlas em alta resolução e cada capítulo em PDF, para projetar, imprimir ou ler no aparelho.",
    ensina: "Leitura de mapas, pesquisa", tempo: "Livre", seg: "Todos",
    atlas: "O livro inteiro, em versão digital",
    ativ: [
      ["Todas as disciplinas", "Projete o mapa do capítulo enquanto a turma acompanha no livro: aproximar no digital ajuda a ver detalhes que o impresso não mostra."],
      ["Matemática", "Use a escala dos mapas para calcular distâncias reais entre a escola e lugares conhecidos."],
      ["Geografia", "Sobreponha mapas: relevo, hidrografia e uso do solo da mesma área, e explique as relações."],
      ["Sem laboratório", "Baixe e imprima o capítulo antes da aula."]
    ] }
  ]
};
})();
