/* Os jogos na sala de aula: uma ficha por jogo, com atividades interdisciplinares.
   Cada atividade parte de uma pergunta, passa pelo Atlas impresso, pelo site e pelo jogo, e termina num produto.
   As disciplinas aparecem como etiquetas: a mesma atividade serve a vários componentes. Aberto a todos os cursistas. */
(function () {
const S = "https://atlasmacacu.com.br/";
const at = (titulo, pergunta, livro, site, jogo, depois, comp, seg, tempo, cods) => ({ titulo, pergunta, livro, site, jogo, depois, comp, seg, tempo, cods });
window.JOGOS_GUIA = {
  intro: "<p>Cada ficha traz o que o jogo pede, o que ele ensina e atividades que juntam <b>o Atlas impresso</b>, <b>o site</b> e <b>o jogo</b>. As atividades partem de uma pergunta e terminam num produto da turma. As disciplinas aparecem como etiquetas, porque a mesma atividade costuma servir a várias: escolha a que faz sentido para você e convide colegas de outras áreas.</p><p>Os jogos funcionam no navegador do computador, do tablet e do celular. Toda atividade tem uma parte que se faz só com o livro, para os dias sem internet.</p>",
  passos: [["Pergunta", "Um problema ou uma curiosidade do lugar"], ["Livro", "Leitura e investigação no Atlas impresso"], ["Site", "Ampliar: mapas, fotos, dados"], ["Jogo", "Usar, testar, errar e acertar"], ["Produto", "Voltar ao livro, discutir e criar algo"]],
  jogos: [
  { id: "ondefica", nome: "Onde fica?", url: S + "ondefica/", img: "img/jogos/onde-fica.webp", cor: "azul",
    sobre: "Recebe-se o nome de um lugar e uma dica, e é preciso clicar nele no mapa. São 10 rodadas, com cronômetro e ranking, em quatro escalas: localidades de Cachoeiras de Macacu, municípios do RJ, estados do Brasil e países do mundo.",
    ensina: "Localização, escalas geográficas, leitura de mapa, nomes de lugares", tempo: "10 a 20 min por partida",
    atlas: "Localizando nosso município (p. 14 e 15) e mapa de localidades (p. 23)",
    ativ: [
      at("Primeiro com o Atlas, depois de memória", "Conseguimos localizar as localidades do município sem olhar o mapa?", "Em duplas, com o Atlas aberto no mapa de localidades (p. 23): uma pessoa joga, a outra procura cada nome no livro antes de responder.", "No projetor, o mapa de localidades em alta resolução para conferir as dúvidas.", "Uma ou duas rodadas com consulta ao Atlas; depois, rodadas sem consulta. No fim, cada dupla anota as localidades que errou.", "As duplas voltam ao mapa, marcam as que erraram e explicam por que confundiram: distância da escola, nomes parecidos, lugares que ninguém conhece.", ["Geografia", "História"], "Do 3º ano ao Ensino Médio", "1 aula"),
      at("Mapa afetivo da turma", "Que lugares do município fazem parte da nossa vida?", "Cada estudante marca no mapa de localidades (p. 23) onde mora, onde estuda, onde trabalham os familiares e onde passeia, com símbolos combinados pela turma.", "No projetor, o mapa ampliado recebe os símbolos de todos; a turma observa onde há mais marcas e onde não há nenhuma.", "Partidas na escala das localidades, com a meta de acertar as localidades que apareceram no mapa da turma.", "Mapa coletivo com legenda e um texto curto \"O meu lugar\", lido em voz alta.", ["Geografia", "Língua Portuguesa", "Arte", "Matemática"], "Do 2º ano ao 9º ano e EJA", "3 aulas"),
      at("De onde vem o que a gente consome?", "De que lugares vêm a água, os alimentos e os produtos da nossa casa?", "Leitura da página de atividades econômicas (p. 94), que mostra o município como maior produtor de água mineral do estado.", "Rótulos e embalagens trazidos de casa; pesquisa da origem dos produtos em sites oficiais e das empresas.", "Localizar a origem de cada produto nas escalas dos municípios do RJ, dos estados e dos países.", "Mapa de fluxos (setas da origem até a casa) e um gráfico com a quantidade de produtos por origem.", ["Geografia", "Matemática", "Ciências", "Língua Portuguesa"], "Do 4º ano ao Ensino Médio e EJA", "3 a 4 aulas"),
      at("O mundo nas notícias", "Onde acontecem as notícias que ouvimos?", "O mapa de localização (p. 14) para situar o município no estado e no país.", "Uma notícia por semana, de um jornal local, estadual ou internacional.", "Antes de ler a notícia, a turma localiza o lugar no jogo, na escala certa.", "Mural \"O mundo nas notícias\", com o recorte, o mapa e uma frase sobre por que aquilo importa para nós.", ["Língua Portuguesa", "Geografia", "História", "Língua Inglesa"], "Do 5º ano ao Ensino Médio", "15 min por semana"),
      at("Países e línguas", "Onde se fala a língua que estamos aprendendo?", "O mapa de localização (p. 14) para começar pelo nosso lugar no mundo.", "Pesquisa sobre os países onde a língua é oficial.", "Partidas na escala dos países, com a meta de achar os países pesquisados.", "Cartaz bilíngue com os países, as bandeiras e uma frase de cumprimento em cada variante.", ["Língua Inglesa", "Língua Espanhola", "Geografia"], "Do 6º ano ao Ensino Médio", "2 aulas")
    ] },
  { id: "palavras", nome: "Palavras do Atlas", url: S + "palavras/", img: "img/jogos/palavras.webp", cor: "lilas",
    sobre: "Uma palavra secreta por dia, tirada do Atlas: localidades, rios, rochas, patrimônios. As cores mostram as letras certas no lugar certo, as certas no lugar errado e as que não existem. Cada resposta abre um cartão para saber mais.",
    ensina: "Vocabulário do município, ortografia, raciocínio com letras, pesquisa", tempo: "5 a 15 min",
    atlas: "O cartão de cada palavra indica o capítulo para ler",
    ativ: [
      at("Dicionário ilustrado do município", "Que palavras precisamos conhecer para falar do nosso lugar?", "Depois de descobrir a palavra, a turma lê o trecho do Atlas indicado no cartão.", "Fotos da página Patrimônios ou dos mapas ampliados para ilustrar.", "A palavra do dia, sempre no começo da aula.", "Um verbete por palavra (definição com as próprias palavras, frase de exemplo, desenho ou foto, página do Atlas). No fim do bimestre, o dicionário da turma.", ["Língua Portuguesa", "Arte", "Geografia", "Ciências", "História"], "Do 3º ano ao 9º ano e EJA", "15 min por dia"),
      at("As letras do nosso lugar", "Quais letras aparecem mais nos nomes dos lugares do município?", "A lista de localidades (p. 22 a 29) como fonte das palavras.", "Uma planilha para contar as letras de todos os nomes.", "Usar a contagem como estratégia: começar pelas letras mais frequentes dá mais pistas?", "Gráfico de barras da frequência das letras e um texto explicando a melhor estratégia para o jogo.", ["Matemática", "Língua Portuguesa", "Geografia"], "Do 5º ano ao 9º ano", "2 aulas"),
      at("Nomes que contam histórias", "O que os nomes das localidades contam sobre o passado?", "As versões para o nome Macacu (p. 16) e a lista de localidades.", "Pesquisa em dicionários de tupi e em fontes sobre a história local.", "Partidas com palavras que são nomes de lugares.", "Fichas \"Nome, origem provável, o que ele conta\", com a fonte de cada informação, e uma roda de conversa com familiares.", ["História", "Língua Portuguesa", "Geografia"], "Do 3º ano ao Ensino Médio", "3 aulas"),
      at("A turma cria o próprio jogo", "Conseguimos fazer um jogo de palavra secreta com o capítulo que estamos estudando?", "Cada grupo escolhe dez palavras de um capítulo do Atlas e escreve uma dica para cada.", "Os cartões do jogo como modelo de texto curto.", "Jogar o Palavras para entender as regras.", "Versão em papel ou no quadro, com as palavras do grupo, jogada pela turma vizinha.", ["Língua Portuguesa", "Ciências", "Geografia", "História"], "Do 4º ano ao 9º ano", "2 aulas")
    ] },
  { id: "olhares", nome: "Olhares de Macacu", url: S + "olhares/", img: "img/jogos/olhares.webp", cor: "verde",
    sobre: "Quebra-cabeças com as fotos dos patrimônios de Cachoeiras de Macacu enviadas pela comunidade. Ao montar cada foto, descobre-se no mapa onde fica o lugar e quem fez a foto.",
    ensina: "Patrimônio, paisagem, observação, localização, crédito de imagens", tempo: "10 a 20 min",
    atlas: "Patrimônios municipais (p. 46 a 50) e a página Patrimônios do site",
    ativ: [
      at("Antes e depois", "Como as paisagens do município mudaram?", "Fotos e mapas antigos do capítulo de história (p. 17 a 21) e o capítulo de patrimônios.", "As fotos atuais da página Patrimônios.", "Montar a foto atual do lugar.", "Painel \"Antes e depois\" com fotos antigas da família ou do Atlas ao lado das atuais e uma legenda sobre o que mudou e por quê.", ["História", "Geografia", "Arte", "Língua Portuguesa"], "Do 4º ano ao Ensino Médio e EJA", "3 aulas"),
      at("Fotógrafos do lugar", "Como fazer uma boa foto de um patrimônio e usá-la com respeito?", "As fotos do Atlas como referência de enquadramento e luz; o crédito que acompanha cada uma.", "Enviar a melhor foto da turma pela página Patrimônios, com crédito.", "Montar fotos de outros autores e observar o crédito no fim.", "Exposição de fotos com legenda e crédito, e uma conversa sobre direitos autorais e autorização de imagem.", ["Arte", "Língua Portuguesa", "Geografia"], "Do 5º ano ao Ensino Médio", "2 aulas + saída fotográfica"),
      at("Partes de um todo", "Quantas peças tem a imagem e que fração cada uma representa?", "Um mapa do Atlas recortado em quadrados iguais, montado em grupo.", "A foto inteira na página Patrimônios.", "Montar o quebra-cabeça e contar linhas, colunas e peças.", "Registro com frações, multiplicação e área, e uma releitura da imagem em mosaico.", ["Matemática", "Arte"], "Do 3º ao 6º ano", "2 aulas"),
      at("O que eu vejo?", "O que cada criança enxerga numa paisagem?", "Fotos de cachoeiras e igrejas do Atlas, mostradas em roda.", "A foto ampliada no projetor.", "Montar a foto juntos, com o professor no projetor, cada criança indicando uma peça.", "Desenho do lugar e uma frase ditada ao professor.", ["Educação Infantil", "Arte", "Linguagem oral"], "Educação Infantil e 1º ano", "1 aula")
    ] },
  { id: "trilhadasesferas", nome: "Trilha das Esferas", url: S + "trilhadasesferas/", img: "img/jogos/trilhadasesferas.webp", cor: "ouro",
    sobre: "Combinar três peças iguais (gotas, pedrinhas, folhas, magmas, nuvens, goiabas) e atravessar Cachoeiras de Macacu em 120 fases, com Desafio do dia e cartões do Atlas.",
    ensina: "As esferas da Terra (água, rochas, vida, atmosfera, fogo), leitura dos cartões, estratégia", tempo: "10 a 15 min",
    atlas: "Geodiversidade (p. 51 a 86)",
    ativ: [
      at("Uma paisagem, cinco esferas", "O que há de água, rocha, vida, ar e fogo numa paisagem do município?", "Escolher uma foto de paisagem do Atlas e identificar os elementos de cada esfera, com o capítulo de geodiversidade.", "A mesma paisagem no mapa ampliado e nas fotos da página Patrimônios.", "Jogar observando as peças de cada esfera e ler os cartões ganhos.", "Esquema com setas mostrando como as esferas se influenciam naquele lugar (a chuva desgasta a rocha, a floresta segura o solo).", ["Ciências", "Geografia", "Arte"], "Do 4º ano ao Ensino Médio", "2 aulas"),
      at("A água em movimento", "Para onde vai a água da chuva?", "O mapa de hidrografia (p. 76 e 77) e o texto sobre a serra e as nascentes (p. 16).", "Os dados de chuva da sede (p. 68) numa planilha.", "Fases com gotas e nuvens, ligando o jogo ao ciclo da água.", "Experimento simples de evaporação e condensação, com medidas e registro, e um cartaz do ciclo da água em Cachoeiras de Macacu.", ["Ciências", "Matemática", "Geografia"], "Do 3º ao 7º ano", "3 aulas"),
      at("Cartões viram aula", "Conseguimos explicar uma descoberta em um minuto?", "Cada estudante procura no Atlas o assunto do cartão que ganhou.", "Imagens do site para apoiar a fala.", "Jogar até ganhar um cartão novo.", "Apresentações de um minuto, gravadas ou ao vivo, formando a \"enciclopédia falada\" da turma.", ["Língua Portuguesa", "Ciências", "Geografia"], "Do 4º ano ao 9º ano e EJA", "2 aulas")
    ] },
  { id: "naometoque", nome: "Não me Toque!", url: S + "naometoque/", img: "img/jogos/naometoque.webp", cor: "vermelho",
    sobre: "Quebra-cabeça de lógica com a Lontrilha e os personagens das esferas: um por linha, por coluna e por cor, sem que ninguém encoste em ninguém. Fases infinitas, desafio do dia e ranking.",
    ensina: "Raciocínio lógico, dedução, organização espacial, argumentação", tempo: "10 a 20 min",
    atlas: "Os personagens são as esferas do capítulo de geodiversidade (p. 51 a 86)",
    ativ: [
      at("Explicar o raciocínio", "Como provar que uma jogada é a única possível?", "—", "—", "Resolver uma fase em dupla, falando em voz alta cada dedução.", "Passo a passo escrito da solução, com conectivos de causa e conclusão (porque, então, portanto), lido por outra dupla que tenta seguir.", ["Matemática", "Língua Portuguesa"], "Do 5º ano ao Ensino Médio", "1 a 2 aulas"),
      at("Regras para ocupar o território", "Onde se pode construir, e onde não se deve?", "Mapas de uso do solo (p. 81), hidrografia (p. 77) e unidades de conservação (p. 89 a 91).", "Os mapas ampliados para observar margens de rios e encostas.", "Jogar para entender como regras de distância e de posição limitam as escolhas.", "Em papel quadriculado, a turma cria um desafio com regras de ocupação (não construir perto do rio, uma escola por região, um posto de saúde a certa distância) e troca com outro grupo.", ["Geografia", "Matemática", "Ciências", "Sociologia"], "Do 7º ano ao Ensino Médio e EJA", "3 aulas"),
      at("Os personagens contam histórias", "Quem são os personagens das esferas e o que fazem no município?", "O capítulo de geodiversidade, para saber o que cada esfera representa.", "Imagens dos personagens nos jogos do site.", "Jogar e observar os personagens.", "História em quadrinhos em que os personagens resolvem um problema real do município (uma enchente, uma queimada).", ["Língua Portuguesa", "Arte", "Ciências"], "Do 3º ao 7º ano", "3 aulas"),
      at("A grade no pátio", "Conseguimos resolver a fase com o corpo?", "—", "—", "Uma fase projetada como referência.", "Grade de giz no pátio; estudantes ocupam as casas seguindo as regras, em equipes e com tempo.", ["Educação Física", "Matemática"], "Do 2º ao 7º ano", "1 aula")
    ] },
  { id: "travessia", nome: "Travessia de Macacu", url: S + "travessia/", img: "img/jogos/travessia.webp", cor: "laranja",
    sobre: "Atravessar o município fase a fase, da baixada à serra, respondendo às perguntas dos postos com o que está no Atlas.",
    ensina: "Perfil do relevo, paisagens do município, leitura do Atlas para responder", tempo: "15 a 30 min",
    atlas: "Padrão de relevo (p. 64) e as páginas indicadas nas perguntas",
    ativ: [
      at("O perfil do caminho", "Como muda o terreno da baixada até a serra?", "Mapa de relevo (p. 64): escolher uma linha reta entre dois lugares e anotar as altitudes.", "Mapa ampliado para ler as cores com precisão.", "Jogar a travessia e comparar as fases com o perfil.", "Perfil topográfico em papel quadriculado, com escala vertical e horizontal, e um texto sobre o que muda (vegetação, temperatura, ocupação).", ["Geografia", "Matemática", "Ciências"], "Do 6º ano ao Ensino Médio", "3 aulas"),
      at("Diário de travessia", "Como seria atravessar o município a pé?", "Os capítulos de caminhos (p. 39 a 45) e de paisagens.", "Fotos da página Patrimônios ao longo do trajeto.", "Jogar e anotar o que aparece em cada posto.", "Crônica ou diário de viagem em primeira pessoa, com mapa do trajeto desenhado.", ["Língua Portuguesa", "História", "Geografia", "Arte"], "Do 5º ano ao Ensino Médio e EJA", "2 a 3 aulas"),
      at("O corpo na subida", "O que acontece com o corpo quando subimos uma serra?", "O mapa de relevo para entender a diferença de altitude.", "—", "Jogar observando a subida.", "Medição da frequência cardíaca antes e depois de subir escadas ou uma ladeira perto da escola, gráfico da turma e conversa sobre hidratação e segurança em trilhas.", ["Educação Física", "Ciências", "Matemática"], "Do 6º ano ao Ensino Médio", "2 aulas")
    ] },
  { id: "expedicao", nome: "Expedição Macacu", url: S + "expedicao/", img: "img/jogos/expedicao.webp", cor: "verde",
    sobre: "Explorar o relevo de Cachoeiras de Macacu em 3D com a Lontrilha, encontrar os personagens das geoesferas e cumprir os desafios de cada capítulo, com modo carreira.",
    ensina: "Relevo, águas, clima, fogo e vida; relações entre as esferas", tempo: "30 a 50 min por capítulo",
    atlas: "Geodiversidade (p. 51 a 86), hidrografia (p. 76 e 77), clima (p. 68 e 69), Mata Atlântica (p. 87 e 88)",
    ativ: [
      at("Antes e depois do trabalho de campo", "O que vamos ver na saída de campo, e o que vimos de fato?", "Os mapas do Atlas do lugar visitado: relevo, hidrografia, vegetação.", "Fotos do lugar na página Patrimônios.", "Explorar no 3D o trajeto e o lugar antes de ir.", "Caderno de campo com croqui, fotos, observações e a comparação entre o que se esperava e o que se viu.", ["Geografia", "Ciências", "Arte", "Língua Portuguesa"], "Do 5º ano ao Ensino Médio", "2 aulas + saída"),
      at("Maquete do relevo", "Como representar a serra em três dimensões?", "Mapa de relevo (p. 64) como base.", "O relevo em 3D no jogo como referência visual.", "Explorar a área escolhida antes de construir.", "Maquete em camadas de papelão ou isopor, com escala, legenda e os rios principais.", ["Geografia", "Matemática", "Arte"], "Do 6º ano ao Ensino Médio", "3 a 4 aulas"),
      at("Chuva forte: estamos preparados?", "O que pode acontecer no município numa chuva muito forte?", "Clima (p. 68 e 69), relevo e hidrografia: onde a água se concentra?", "Mapas ampliados das áreas próximas da escola.", "Capítulos da Hidrosfera e da Atmosfera.", "Mapa de áreas de atenção perto da escola e um cartaz com o que fazer numa chuva forte, feito com orientações oficiais da Defesa Civil.", ["Geografia", "Ciências", "Língua Portuguesa"], "Do 6º ano ao Ensino Médio e EJA", "3 aulas"),
      at("Quem vive na floresta?", "Que seres vivos encontramos na Mata Atlântica do município?", "Capítulo da Mata Atlântica (p. 87 e 88).", "Pesquisa sobre as espécies em fontes confiáveis.", "Capítulo da Biosfera, registrando as espécies encontradas.", "Fichas de espécies (onde vive, do que se alimenta, ameaças) e uma cadeia alimentar ilustrada.", ["Ciências", "Língua Portuguesa", "Arte"], "Do 3º ao 9º ano", "3 aulas")
    ] },
  { id: "corre", nome: "Corre, Lontrilha!", url: S + "corre/", img: "img/jogos/corre.webp", cor: "azul",
    sobre: "Fugir da tromba d'água com a Lontrilha pelos trilhos da antiga Leopoldina: pular, rolar, trocar de trilho, pegar goiabas e fichas do Atlas, passando por Cachoeiras de Macacu, pela cidade do Rio de Janeiro e pelo Brasil.",
    ensina: "Caminhos e ferrovia, cheias e trombas d'água, informações do Atlas nas fichas", tempo: "10 a 20 min",
    atlas: "Os caminhos de Macacu (p. 39 a 45)",
    ativ: [
      at("Quando o trem passava", "Como os caminhos mudaram a vida no município?", "Capítulo dos caminhos (p. 39 a 45): o rio como estrada, a Estrada de Ferro de Cantagalo, as rodovias.", "Fotos e mapas antigos; patrimônios ligados à ferrovia na página Patrimônios.", "Correr pelos trilhos e ler as fichas.", "Linha do tempo dos caminhos e entrevistas com moradores mais velhos sobre o trem e as estradas, transformadas em podcast ou texto.", ["História", "Geografia", "Língua Portuguesa"], "Do 4º ano ao Ensino Médio e EJA", "3 a 4 aulas"),
      at("Tromba d'água: sinais e cuidados", "O que é uma tromba d'água e como se proteger?", "Clima (p. 68 e 69) e hidrografia (p. 77): chuva na serra e rios que sobem rápido.", "Fotos de cachoeiras do município na página Patrimônios.", "Jogar e conversar: por que a água chega de repente?", "Cartaz ou vídeo curto de alerta para frequentadores de cachoeiras, com os sinais de perigo e o que fazer.", ["Ciências", "Geografia", "Língua Portuguesa", "Educação Física"], "Do 4º ano ao Ensino Médio", "2 aulas"),
      at("Mais rápido, mais longe", "Por que o jogo fica mais difícil com o tempo?", "—", "Uma planilha para registrar as partidas.", "Cada estudante joga três partidas e anota distância, pontos e tempo.", "Tabela e gráfico das partidas, cálculo de médias e da velocidade média, e uma explicação sobre aceleração.", ["Matemática", "Física"], "Do 6º ano ao Ensino Médio", "2 aulas")
    ] },
  { id: "conquista", nome: "Conquista de Macacu", url: S + "conquista/", img: "img/jogos/conquista.webp", cor: "laranja",
    sobre: "Equipes disputam as 61 localidades do município respondendo a desafios com o Atlas, impresso ou digital, cuidando juntas do equilíbrio do município. Dá para jogar on-line, na turma (projetor e tablets) ou treinar contra o computador, sem internet. Ao fim, há um relatório para o professor.",
    ensina: "Leitura do Atlas, localidades, trabalho em equipe, argumentação", tempo: "40 a 50 min",
    atlas: "Todo o Atlas: os desafios mandam procurar no livro",
    ativ: [
      at("Revisão com relatório", "O que a turma já sabe sobre o município, e o que ainda não sabe?", "Um Atlas impresso por equipe, consultado durante a partida.", "O relatório do fim da partida, com os temas mais errados.", "Partida no modo Jogar na turma.", "Aula de retomada dos temas do relatório, com as páginas do Atlas, e nova partida para comparar.", ["Geografia", "História", "Ciências"], "Do 5º ano ao Ensino Médio e EJA", "2 aulas"),
      at("Conselho municipal simulado", "Como decidir o que é melhor para o município?", "Cada equipe estuda a sua localidade no Atlas: população, rios, patrimônios, atividades.", "Dados do IBGE Cidades e fotos da página Patrimônios.", "Partida em que cada equipe defende a sua região e cuida do equilíbrio do município.", "Assembleia simulada: cada equipe propõe uma ação para a sua localidade, com orçamento limitado, e a turma vota com argumentos.", ["Geografia", "Sociologia", "Língua Portuguesa", "Matemática", "História"], "Do 8º ano ao Ensino Médio e EJA", "3 a 4 aulas"),
      at("Gincana da escola", "Quem conhece mais o município?", "Cada disciplina prepara desafios com o capítulo que trabalhou.", "Os desafios podem incluir mapas e fotos do site.", "Final da gincana com o Conquista no projetor.", "Gincana com turmas misturadas e um painel com o que cada equipe aprendeu.", ["Escola toda"], "Anos finais, Ensino Médio e EJA", "1 dia")
    ] },
  { id: "quemestapoluindo", nome: "Quem está poluindo?", url: S + "quemestapoluindo/", img: "img/jogos/quemestapoluindo.webp", cor: "lilas",
    sobre: "Jogo em grupo no mapa 3D do município. Os Guardiões fazem tarefas ambientais em lugares reais e tentam descobrir o Sabotador, que polui e provoca crises. Salas privadas com código (o chat livre só existe se quem criou ativar), jogo com o computador e modo treino.",
    ensina: "Problemas ambientais e soluções, cooperação, argumentação", tempo: "20 a 40 min",
    atlas: "Uso e cobertura do solo (p. 81), unidades de conservação (p. 89 a 91), coleta de resíduos (p. 104 a 106)",
    ativ: [
      at("Investigação ambiental do entorno", "Que problemas e que boas práticas existem perto da escola?", "Uso do solo (p. 81), hidrografia (p. 77) e coleta de resíduos (p. 104 a 106).", "Mapa ampliado do entorno para planejar o percurso.", "Uma partida para levantar os tipos de problema ambiental.", "Levantamento com fotos e localização, gráfico dos problemas mais frequentes e uma carta à Prefeitura ou à direção, com propostas.", ["Ciências", "Geografia", "Matemática", "Língua Portuguesa"], "Do 6º ano ao Ensino Médio e EJA", "4 aulas"),
      at("Acusar com provas", "Como saber se uma acusação é justa?", "—", "Agências de checagem (Lupa, Aos Fatos, Boatos.org) para comparar com boatos reais.", "Partida em sala privada, seguida de conversa sobre como cada um decidiu em quem votar.", "Debate regrado e um texto argumentativo sobre evidências, boatos e responsabilidade ao acusar alguém.", ["Língua Portuguesa", "Sociologia", "Ética e cidadania"], "Do 8º ano ao Ensino Médio", "2 aulas"),
      at("Quem resolve?", "De quem é a responsabilidade por cada problema ambiental?", "Unidades de conservação (p. 89 a 91) e serviços públicos no Atlas.", "Sites oficiais da Prefeitura e dos órgãos ambientais.", "Anotar as crises do jogo.", "Quadro \"problema, quem resolve, o que eu posso fazer\" e um mural para a escola.", ["Geografia", "Ciências", "História"], "Do 5º ano ao Ensino Médio e EJA", "2 aulas")
    ] },
  { id: "patrimonios", nome: "Patrimônios no mapa (ferramenta)", url: S + "patrimonios/", img: "img/patr-jogo.jpg", cor: "verde",
    sobre: "Cachoeiras, picos, igrejas, ruínas, praças e engenhos no mapa, com foto, história e como chegar. Qualquer pessoa pode enviar fotos, com crédito.",
    ensina: "Patrimônio, pesquisa, localização, participação", tempo: "Livre",
    atlas: "Patrimônios municipais (p. 46 a 50)",
    ativ: [
      at("Adote um patrimônio", "O que sabemos, e o que ainda não sabemos, sobre um patrimônio do município?", "O capítulo de patrimônios e o de história.", "A ficha do patrimônio no site, com fotos e como chegar.", "Montar a foto no Olhares de Macacu.", "Dossiê do patrimônio (história, estado de conservação, entrevistas, fotos novas enviadas ao site) apresentado à escola.", ["História", "Arte", "Língua Portuguesa", "Geografia"], "Do 5º ano ao Ensino Médio e EJA", "4 aulas"),
      at("Roteiro de visita", "Como planejar uma visita a três patrimônios?", "Mapas de localidades e de caminhos.", "Distâncias e rotas a partir da página Patrimônios.", "Localizar os patrimônios no Onde fica?, quando houver.", "Roteiro com mapa, horários, distâncias, custos e o que observar em cada parada.", ["Geografia", "Matemática", "Língua Portuguesa"], "Do 6º ano ao Ensino Médio", "2 aulas")
    ] },
  { id: "participa", nome: "Participa, Macacu! (ferramenta)", url: S + "participa/", img: "img/jogos/participa.webp", cor: "laranja",
    sobre: "Mapa colaborativo de Cachoeiras de Macacu. Com a conta do Atlas, estudantes, professores e moradores registram com foto o que vale cuidar e o que precisa melhorar, marcam o lugar no mapa, escolhem o tema e o sentimento e podem apoiar o registro de outra pessoa (“Eu também vi”). A equipe do Atlas revisa cada registro antes de ele aparecer no mapa.",
    apoio: "Na aba Turma, o professor cria o trabalho de campo e passa o código para a turma; os registros ficam juntos, o professor revisa os da turma e imprime um relatório com resumo, gráficos, mapa numerado e galeria de fotos. A tela Saber mais mostra quem é responsável por cada tema, com os links oficiais. Combine com a turma: registrar lugares, não pessoas (sem rostos e sem placas de carro).",
    ensina: "Observação do lugar, cartografia participativa, responsabilidades do poder público, cidadania", tempo: "1 a 3 aulas, com saída de campo",
    atlas: "Bairros e localidades (p. 22 a 29), Patrimônios municipais (p. 46 a 50), Uso e cobertura do solo (p. 81) e Coleta de resíduos sólidos (p. 104 a 106)",
    ativ: [
      at("Trabalho de campo no entorno da escola", "O que a turma observa no caminho e no entorno da escola: o que vale cuidar e o que precisa melhorar?", "Bairros e localidades (p. 22 a 29) e uso do solo (p. 81) para conhecer o lugar antes de sair.", "No Participa, aba Turma: o professor cria o trabalho de campo e cada dupla registra com o código (foto, lugar no mapa, tema e sentimento).", "Antes de sair, uma partida do Onde fica? com as localidades perto da escola.", "Relatório do trabalho de campo impresso (gráficos, mapa numerado e galeria) e roda de conversa sobre o que mais apareceu e por quê.", ["Geografia", "Ciências", "Matemática", "Língua Portuguesa"], "Do 4º ano ao Ensino Médio e EJA", "3 aulas (uma de campo)"),
      at("Quem cuida de quê?", "De quem é a responsabilidade por cada situação que a turma registrou, e por onde a população pode participar?", "Coleta de resíduos sólidos (p. 104 a 106) e os serviços públicos citados no Atlas.", "A tela Saber mais do Participa: quem é responsável por cada tema, com os links oficiais.", "Comparar com as crises que aparecem no Quem está poluindo?", "Quadro com a situação, o responsável e o canal de participação, e uma carta coletiva ou apresentação ao conselho escolar.", ["Geografia", "História", "Língua Portuguesa"], "Do 4º ano ao Ensino Médio e EJA", "2 aulas"),
      at("O que vale cuidar", "Que lugares bonitos, importantes ou queridos a turma quer mostrar no mapa?", "Patrimônios municipais (p. 46 a 50) e Mata Atlântica (p. 87 e 88).", "Registros com “Algo positivo” no Participa e a página Patrimônios do site.", "Pintar o lugar no Pinta Macacu (Anos Iniciais) ou montar a foto no Olhares de Macacu.", "Mapa da turma exposto na escola, com as fotos e uma frase de cada estudante sobre o lugar.", ["Geografia", "Arte", "Língua Portuguesa"], "Do 2º ano ao 9º ano e EJA", "2 aulas")
    ] },
  { id: "brincando", nome: "Brincando e Aprendendo em Macacu", url: S + "brincando/", img: "img/jogos/brincando.webp", cor: "ouro",
    sobre: "Dez jogos curtos para a Educação Infantil e os Anos Iniciais, com a Lontrilha e os personagens das esferas: feira da roça, sons dos bichos e das pessoas, o tempo de hoje, memória dos bichos, onde o bicho mora, separar o lixo, plantio, quebra-cabeça e pintar e desenhar os patrimônios. Tem figurinhas, folhas para imprimir e um guia do professor com as habilidades da BNCC e as sugestões do Referencial Curricular do município.",
    apoio: "A página Para professores do Brincando traz um guia de cada jogo; há folhas para imprimir, e os desenhos do Desenha Macacu aparecem em Meus desenhos e, depois de aprovados pela equipe, na galeria.",
    ensina: "Contagem e classificação, seres vivos e ambiente, tempo e clima, resíduos, patrimônio, expressão artística", tempo: "5 a 15 min por jogo",
    atlas: "Mata Atlântica (p. 87 e 88), Patrimônios municipais (p. 46 a 50), Atividades econômicas (p. 94 a 96) e Coleta de resíduos sólidos (p. 104 a 106)",
    ativ: [
      at("O bicho que mora aqui", "Que bichos vivem perto da escola e onde eles moram?", "As fotos da Mata Atlântica e das unidades de conservação (p. 87 a 91), folheadas em roda.", "As fotos e os sons dos bichos no jogo Sons do Macacu.", "Ouvir os sons e jogar Onde o bicho mora? e a Memória dos Bichos.", "Mural da turma com desenhos dos bichos no lugar onde vivem e um passeio de escuta no pátio.", ["Educação Infantil", "Ciências", "Arte"], "Educação Infantil ao 3º ano", "2 a 3 encontros"),
      at("Pintar o nosso patrimônio", "Que lugares de Cachoeiras de Macacu a turma conhece?", "As fotos dos patrimônios municipais (p. 46 a 50).", "As fotos da página Patrimônios do site.", "Pintar o mesmo lugar no Pinta Macacu, na versão Fofinho ou Realista.", "Exposição das pinturas, impressas ou na tela, ao lado da foto do lugar e de uma frase ditada ou escrita pela criança.", ["Educação Infantil", "Arte", "História", "Geografia"], "Educação Infantil ao 3º ano", "2 aulas"),
      at("Da roça à feira", "De onde vem a comida que a gente come?", "As fotos das atividades econômicas e da agricultura do município (p. 94 a 96).", "—", "Jogar a Feira da Lontrilha e Do plantio à colheita.", "Horta em potes acompanhada pela turma e uma feirinha de sala com contagem dos produtos.", ["Educação Infantil", "Matemática", "Ciências", "Geografia"], "Educação Infantil ao 3º ano", "3 encontros e a horta ao longo do mês"),
      at("Que tempo faz hoje?", "Como está o céu hoje e o que vestir?", "O gráfico de chuva da sede do município (p. 68): em que meses chove mais?", "—", "Conferir o tempo pela janela, vestir a Lontrilha e marcar o diário do tempo.", "Diário do tempo da semana impresso e conversa sobre roupas e brincadeiras de cada tempo.", ["Educação Infantil", "Geografia", "Ciências"], "Educação Infantil e 1º ano", "5 a 10 min por dia, na rotina")
    ] },
  { id: "mutirao", nome: "Mutirão Macacu", url: S + "mutirao/", img: "img/jogos/mutirao.webp", cor: "verde",
    sobre: "Um mundo em blocos feito com o relevo, os rios, os solos e as rochas reais de Cachoeiras de Macacu. Escolhe-se a localidade onde mora e segue-se uma trilha de missões em capítulos: primeiros passos, minha localidade, água, solo e roça, mata e bichos, história e patrimônio, riscos e cuidados e, por fim, o mutirão coletivo para equilibrar a bacia. Dá para jogar sozinho ou com a turma, ao mesmo tempo, no mesmo mundo.",
    ensina: "Relevo e bacias hidrográficas, nascente e foz, solos e uso da terra, mata ciliar, fauna, patrimônio, riscos ambientais, trabalho coletivo", tempo: "30 a 50 min por partida",
    atlas: "Geodiversidade: rochas, relevo, solos e hidrografia (p. 51 a 86), Mata Atlântica (p. 87 e 88), Patrimônios municipais (p. 46 a 50) e Bairros e localidades (p. 22 a 29)",
    ativ: [
      at("Da nascente à foz", "Para onde vai a água do rio que passa perto da escola?", "Os mapas de relevo e hidrografia do capítulo de geodiversidade, com o rio da escola marcado a lápis.", "Os mapas ampliados no site, para seguir o rio até a Baía de Guanabara.", "Ler a placa da nascente e a da foz do mesmo rio e as placas das pontes do Macacu e do Guapiaçu.", "Perfil do rio desenhado pela turma, da serra à baixada, com as localidades por onde ele passa.", ["Geografia", "Ciências", "Matemática"], "Do 6º ao 9º ano e EJA", "3 aulas"),
      at("Cada planta no seu solo", "Por que a roça dá melhor em uns lugares do que em outros?", "O mapa de solos e as páginas de rochas do capítulo de geodiversidade.", "O mapa de solos ampliado no site.", "Cavar até achar duas camadas de solo, preparar canteiros e plantar onde a planta prefere.", "Quadro comparando os solos encontrados no jogo e no mapa, com amostras de solo trazidas de casa.", ["Geografia", "Ciências"], "Do 6º ao 9º ano", "2 aulas"),
      at("Mutirão pelo rio", "O que deixa um rio turvo e o que a comunidade pode fazer?", "As fotos da Mata Atlântica e o capítulo de coleta de resíduos sólidos (p. 104 a 106).", "—", "Em grupo, recolher lixo das margens e plantar mudas nativas até o trecho turvo ficar limpo; observar quando a lontra aparece.", "Plano de ação da turma para um trecho de rio ou córrego perto da escola, com tarefas divididas como num mutirão.", ["Geografia", "Ciências", "Língua Portuguesa"], "Do 6º ano ao Ensino Médio e EJA", "3 aulas"),
      at("Patrimônio no mapa", "Onde ficam os patrimônios do município e o que eles contam?", "O capítulo de patrimônios (p. 46 a 50) e o de história (p. 17 a 21).", "A página Patrimônios do site, com fotos e localização.", "Visitar as Ruínas da Igreja de São José da Boa Morte, a Estação de Papucaia e um engenho de farinha, lendo as placas.", "Roteiro ilustrado de visita aos patrimônios, conferindo no Atlas o que o jogo mostra certo e o que precisa melhorar.", ["História", "Geografia", "Arte"], "Do 6º ano ao Ensino Médio", "2 aulas")
    ] },
  { id: "mapas", nome: "Mapas e capítulos em PDF (ferramenta)", url: S + "#mapas", img: "img/localidades.webp", cor: "azul",
    sobre: "Os mapas do Atlas em alta resolução e cada capítulo em PDF, para projetar, imprimir ou ler no aparelho.",
    ensina: "Leitura de mapas, pesquisa, comparação", tempo: "Livre",
    atlas: "O livro inteiro, em versão digital",
    ativ: [
      at("Mapas sobrepostos", "O que acontece quando comparamos mapas da mesma área?", "Relevo, hidrografia, vegetação e uso do solo no livro, lado a lado.", "Os mesmos mapas ampliados no projetor, alternando entre eles.", "—", "Texto explicando duas relações encontradas (onde há floresta, há serra; onde há cidade, há baixada).", ["Geografia", "Ciências"], "Do 6º ano ao Ensino Médio", "2 aulas"),
      at("Distâncias reais", "Qual é a distância real entre a escola e outros lugares?", "Escala dos mapas do Atlas.", "Mapa ampliado para medir com mais precisão.", "—", "Tabela de distâncias calculadas com a escala, conferidas depois com uma ferramenta de mapas.", ["Matemática", "Geografia"], "Do 5º ao 9º ano", "1 a 2 aulas")
    ] }
  ]
};
// ---------- Habilidades com que cada atividade conversa (BNCC). São pistas para o planejamento, não uma lista fechada:
// confira a descrição na página Atlas e os currículos, que mostra também como cada uma aparece no currículo do município.
const COD = {
  "Primeiro com o Atlas, depois de memória": ["EF04GE10", "EF03GE06", "EF06GE08"],
  "Mapa afetivo da turma": ["EF01GE08", "EF02GE09", "EF03GE07", "EF06GE01"],
  "De onde vem o que a gente consome?": ["EF04GE08", "EF07GE06", "EF05MA24"],
  "O mundo nas notícias": ["EF04GE05", "EF05LP15", "EM13CHS106"],
  "Países e línguas": ["EF06LI09", "EF07LI22", "EF04GE05"],
  "Dicionário ilustrado do município": ["EF35LP12", "EF15LP18", "EF15AR04"],
  "As letras do nosso lugar": ["EF05MA24", "EF06MA33", "EF09MA22"],
  "Nomes que contam histórias": ["EF03HI06", "EF03HI02", "EF04HI01"],
  "A turma cria o próprio jogo": ["EF15LP05", "EF04CO03", "EF35LP17"],
  "Antes e depois": ["EF02GE05", "EF05GE08", "EF06GE01", "EF04HI03"],
  "Fotógrafos do lugar": ["EF15AR04", "EF69AR34", "EF15AR25"],
  "Partes de um todo": ["EF04MA09", "EF04MA16", "EF15AR05"],
  "O que eu vejo?": ["EI03EF01", "EI03TS02", "EI03EO04"],
  "Uma paisagem, cinco esferas": ["EF04GE11", "EF06GE05", "EF06CI11"],
  "A água em movimento": ["EF05CI02", "EF06GE04", "EF05MA24"],
  "Cartões viram aula": ["EF35LP20", "EF15LP09", "EF67LP21"],
  "Explicar o raciocínio": ["EF15CO02", "EF06LP12", "EF05CO03"],
  "Regras para ocupar o território": ["EF06GE10", "EF06GE11", "EF04MA16"],
  "Os personagens contam histórias": ["EF35LP25", "EF15AR04", "EF03CI07"],
  "A grade no pátio": ["EF35EF01", "EF04MA16", "EF35EF02"],
  "O perfil do caminho": ["EF06GE09", "EF06GE05", "EF06MA24"],
  "Diário de travessia": ["EF04LP21", "EF04HI07", "EF04GE11"],
  "O corpo na subida": ["EF67EF07", "EF07MA35", "EF06MA32"],
  "Antes e depois do trabalho de campo": ["EF06GE01", "EF04GE11", "EF03LP26"],
  "Maquete do relevo": ["EF06GE09", "EF03GE06", "EF06MA24"],
  "Chuva forte: estamos preparados?": ["EF07CI08", "EF06GE04", "EF06GE13"],
  "Quem vive na floresta?": ["EF04CI04", "EF07CI07", "EF03CI04"],
  "Quando o trem passava": ["EF04HI06", "EF04HI07", "EF05GE06", "EF07GE07"],
  "Tromba d'água: sinais e cuidados": ["EF07CI08", "EF05CI02", "EF35LP20"],
  "Mais rápido, mais longe": ["EF07MA35", "EF06MA32", "EF09MA22"],
  "Revisão com relatório": ["EF04GE05", "EF03HI05", "EF15LP03"],
  "Conselho municipal simulado": ["EF04GE03", "EF05GE12", "EF69LP13", "EM13CHS606"],
  "Gincana da escola": ["EF04GE05", "EF06GE11", "EF15LP09"],
  "Investigação ambiental do entorno": ["EF05GE11", "EF09CI13", "EF06MA33"],
  "Acusar com provas": ["EF69LP13", "EF35LP15", "EM13CHS103"],
  "Quem resolve?": ["EF05GE12", "EF04GE03", "EM13CHS304"],
  "Adote um patrimônio": ["EF03HI04", "EF05HI10", "EF15AR25"],
  "Roteiro de visita": ["EF06GE08", "EF05MA19", "EF03HI09"],
  "Trabalho de campo no entorno da escola": ["EF05GE11", "EF04GE11", "EF06MA33"],
  "Quem cuida de quê?": ["EF04GE03", "EF05GE12", "EF35LP15"],
  "O que vale cuidar": ["EF02GE09", "EF15AR25", "EF01GE08"],
  "O bicho que mora aqui": ["EF02CI04", "EI03ET03", "EF03CI04"],
  "Pintar o nosso patrimônio": ["EI03TS02", "EF15AR04", "EF03HI04"],
  "Da roça à feira": ["EF03GE05", "EI03ET07", "EF02CI05"],
  "Que tempo faz hoje?": ["EF01GE10", "EF01GE11", "EI03ET04"],
  "Da nascente à foz": ["EF06GE12", "EF06GE04", "EF06GE09"],
  "Cada planta no seu solo": ["EF03CI09", "EF03CI10", "EF06GE10"],
  "Mutirão pelo rio": ["EF05GE10", "EF09CI13", "EF05CI05"],
  "Mapas sobrepostos": ["EF06GE05", "EF04GE10", "EM13CHS106"],
  "Distâncias reais": ["EF06GE08", "EF05MA19", "EF06MA24"],
  "Patrimônio no mapa": ["EF03HI04", "EF06GE09", "EF69AR34"]
};
// ---------- Mais atividades por jogo
const MAIS = {
  ondefica: [
    at("Do lugar ao mundo", "Onde estamos no estado, no país e no mundo?", "Localizando nosso município (p. 14 e 15): o município no estado, no Brasil e na América do Sul.", "O mapa de localização ampliado no projetor.", "Uma rodada em cada escala, começando pelas localidades e terminando nos países.", "Esquema de círculos, do lugar ao mundo (localidade, município, estado, país, continente), com um fato sobre cada um.", ["Geografia", "História"], "Do 3º ao 6º ano", "1 aula", ["EF04GE05", "EF03GE06", "EF04GE10"]),
    at("Para que lado fica?", "Em que direção ficam as localidades a partir da escola?", "A rosa dos ventos e a escala do mapa de localidades (p. 23).", "O mapa ampliado no projetor, com a escola marcada.", "Antes de clicar, a dupla diz em que direção e a que distância aproximada a localidade fica da escola.", "Tabela com direção e distância estimada pela escala e, no pátio, uma brincadeira de comandos com os pontos cardeais.", ["Geografia", "Matemática", "Educação Física"], "Do 4º ao 6º ano", "2 aulas", ["EF04GE09", "EF06GE08", "EF04MA16"])
  ],
  palavras: [
    at("Palavras em família", "Que palavras do Atlas nascem umas das outras (rio, riacho, ribeirinho)?", "Os trechos do Atlas indicados nos cartões ganhos na semana.", "O dicionário on-line para conferir a grafia e os significados.", "A palavra do dia, anotada no caderno da turma.", "Árvores de famílias de palavras afixadas na sala, com uma frase sobre o município para cada palavra.", ["Língua Portuguesa", "Geografia"], "Do 3º ao 6º ano", "15 min por dia, ao longo de duas semanas", ["EF35LP12", "EF06LP12", "EF15LP03"]),
    at("Glossário em outra língua", "Como apresentar o nosso lugar a quem fala inglês ou espanhol?", "As palavras dos cartões e as fotos do Atlas que as ilustram.", "Dicionário bilíngue on-line.", "Jogar e escolher dez palavras do município.", "Glossário ilustrado bilíngue para um visitante estrangeiro, com a pronúncia ensaiada em duplas.", ["Língua Inglesa", "Língua Espanhola", "Geografia"], "Do 6º ano ao Ensino Médio", "2 aulas", ["EF06LI05", "EF06LI09", "EF07LI22"])
  ],
  olhares: [
    at("Natural, cultural ou os dois?", "O que faz um lugar ser patrimônio?", "Os patrimônios municipais (p. 46 a 50): cachoeiras, igrejas, ruínas, picos.", "As fichas de cada lugar na página Patrimônios.", "Montar as fotos e classificar cada lugar enquanto joga.", "Quadro com os patrimônios separados em natural, cultural e os dois, com o argumento de cada escolha, e uma votação do patrimônio que falta no Atlas.", ["História", "Geografia", "Arte"], "Do 3º ao 9º ano", "2 aulas", ["EF03HI04", "EF05HI10", "EF69AR34"]),
    at("A foto conta uma história", "O que uma foto mostra, e o que ela deixa de fora?", "Uma foto do Atlas observada com calma: enquadramento, luz, o que está perto e o que está longe.", "A mesma foto em tamanho grande na página Patrimônios.", "Montar a foto devagar, peça por peça, anotando o que aparece primeiro.", "Legenda descritiva e uma pequena narrativa de quem estaria naquele lugar, lidas para a turma.", ["Língua Portuguesa", "Arte", "História"], "Do 3º ao 7º ano", "2 aulas", ["EF15LP18", "EF35LP25", "EF15AR01"])
  ],
  trilhadasesferas: [
    at("Quais são as chances?", "Qual peça tem mais chance de aparecer?", "—", "Uma planilha para registrar as peças que aparecem.", "Em duplas, contar as peças de cada tipo no começo de dez fases.", "Tabela e gráfico com a frequência de cada peça e uma conversa sobre o que é provável, improvável e impossível.", ["Matemática"], "Do 4º ao 7º ano", "2 aulas", ["EF05MA22", "EF05MA24", "EF06MA33"]),
    at("Fogo na serra", "O que provoca as queimadas e o que elas mudam na paisagem?", "Mata Atlântica (p. 87 e 88) e uso do solo (p. 81).", "Notícias e dados oficiais sobre queimadas no estado.", "Fases com magmas e folhas, observando o que acontece com as outras esferas.", "Cartaz de prevenção para a Semana da Primavera sem Queimadas, com causas, efeitos sobre o solo, a água e o ar e o que cada um pode fazer.", ["Ciências", "Geografia", "Língua Portuguesa"], "Do 5º ano ao Ensino Médio", "2 aulas", ["EF07CI08", "EF06GE11", "EF09CI13"])
  ],
  naometoque: [
    at("Um algoritmo para a fase", "Dá para escrever um passo a passo que resolva qualquer fase?", "—", "—", "Resolver fases pequenas e anotar as regras que sempre funcionam (se uma linha só tem uma casa livre, então…).", "Algoritmo em linguagem escrita ou em cartões, testado por outra dupla numa fase nova, e conversa sobre os erros encontrados.", ["Matemática", "Computação", "Língua Portuguesa"], "Do 4º ao 9º ano", "2 aulas", ["EF04CO03", "EF05CO03", "EF07CO02"])
  ],
  travessia: [
    at("Mais alto, mais frio?", "Por que a serra é mais fria do que a baixada?", "Padrão de relevo (p. 64) e clima (p. 68 e 69).", "Temperaturas do dia em lugares de altitudes diferentes, em sites oficiais de previsão do tempo.", "Jogar e anotar a altitude aproximada de cada fase.", "Gráfico altitude e temperatura e um texto explicando a relação, com exemplos de lugares do município.", ["Geografia", "Ciências", "Matemática"], "Do 6º ano ao Ensino Médio", "2 aulas", ["EF06GE05", "EF06GE03", "EF06MA32"]),
    at("Novos postos para a travessia", "Que perguntas sobre o município a turma faria para outros jogadores?", "Cada grupo escolhe um capítulo do Atlas e lê com atenção.", "Fotos e mapas do site para ilustrar as perguntas.", "Jogar para ver como são as perguntas dos postos.", "Banco de perguntas com resposta e página do Atlas, enviado à equipe do Atlas pelo e-mail atlasmacacu@gmail.com.", ["Língua Portuguesa", "Geografia", "História"], "Do 5º ano ao Ensino Médio e EJA", "2 aulas", ["EF15LP03", "EF69LP14", "EF04GE11"])
  ],
  expedicao: [
    at("As esferas conversam", "Como a água, as rochas, o ar, o fogo e a vida dependem uns dos outros?", "Geodiversidade (p. 51 a 86) e Mata Atlântica (p. 87 e 88).", "Os mapas de relevo, hidrografia e vegetação lado a lado.", "Jogar um capítulo de cada esfera e anotar o que cada personagem ensina.", "Mapa conceitual coletivo ligando as esferas com setas e exemplos do município.", ["Ciências", "Geografia"], "Do 6º ano ao Ensino Médio", "3 aulas", ["EF06GE05", "EF06CI11", "EM13CNT105"]),
    at("Guia de trilha virtual", "Como apresentar um lugar do município a quem nunca esteve lá?", "Os capítulos sobre o lugar escolhido: relevo, rios, patrimônios.", "Fotos da página Patrimônios.", "Percorrer o lugar no 3D e escolher as paradas da trilha.", "Vídeo ou áudio narrado da trilha, com roteiro escrito, mapa e créditos das imagens.", ["Língua Portuguesa", "Geografia", "Arte"], "Do 6º ano ao Ensino Médio", "3 aulas", ["EF69LP35", "EF67LP21", "EF06GE09"])
  ],
  corre: [
    at("Do Rio a Cachoeiras", "O que muda na paisagem entre a cidade do Rio de Janeiro e Cachoeiras de Macacu?", "Rural e urbano (p. 30 a 38) e o mapa de localização (p. 14).", "Fotos atuais dos dois lugares em sites oficiais.", "Correr nas duas paisagens do jogo e listar o que aparece em cada uma.", "Quadro comparativo (construções, vegetação, transporte, trabalho) e um texto sobre as ligações entre a capital e o município.", ["Geografia", "História"], "Do 5º ao 9º ano", "2 aulas", ["EF05GE04", "EF04GE04", "EF06GE01"]),
    at("Fichas viram quiz", "Que informações do Atlas a turma descobriu correndo?", "Cada estudante confere no Atlas a ficha que pegou no jogo.", "—", "Jogar até colecionar três fichas diferentes.", "Quiz da turma com as fichas, com resposta e página do Atlas, jogado em equipes.", ["Língua Portuguesa", "Geografia", "História"], "Do 4º ao 9º ano", "1 a 2 aulas", ["EF15LP03", "EF35LP17", "EF15LP09"])
  ],
  conquista: [
    at("Quanto do município conquistamos?", "Que parte do território cada equipe ocupou?", "O mapa de localidades (p. 23), impresso para cada equipe.", "O placar final da partida.", "Partida no modo Jogar na turma, com as localidades pintadas no mapa impresso.", "Cálculo da fração e da porcentagem das localidades de cada equipe e um gráfico de setores do resultado.", ["Matemática", "Geografia"], "Do 5º ao 9º ano", "2 aulas", ["EF05MA06", "EF06MA13", "EF09MA22"]),
    at("O que deixa o município em equilíbrio?", "Quais serviços e cuidados fazem uma localidade viver bem?", "População, economia, saúde, educação e resíduos (p. 92 a 106).", "Dados do IBGE Cidades sobre o município.", "Partida observando as crises que aparecem e como a turma resolve.", "Quadro de indicadores de uma localidade (escola, saúde, coleta de lixo, transporte) com uma proposta de melhoria.", ["Geografia", "Sociologia", "Matemática"], "Do 7º ano ao Ensino Médio e EJA", "3 aulas", ["EF05GE12", "EF07CI09", "EM13CHS606"])
  ],
  quemestapoluindo: [
    at("Para onde vai o lixo?", "O que acontece com o lixo depois que sai da escola?", "Coleta de resíduos sólidos (p. 104 a 106).", "Informações oficiais sobre a coleta no município.", "Partida anotando as crises de lixo e como foram resolvidas.", "Fluxograma do caminho do lixo da escola, com o que pode ser reduzido, reaproveitado ou reciclado, e uma campanha para a escola.", ["Ciências", "Geografia", "Matemática"], "Do 3º ano ao Ensino Médio", "2 aulas", ["EF03GE08", "EF05CI05", "EF06MA34", "EM13CHS301"]),
    at("O rio pede socorro", "O que acontece com um rio quando alguém polui lá em cima?", "Hidrografia (p. 76 e 77) e uso do solo (p. 81).", "Os mapas ampliados para seguir o rio da nascente à foz.", "Partida observando onde o Sabotador age e para onde a poluição vai.", "Esquema de causa e consequência ao longo do rio e uma carta à comunidade com cuidados possíveis.", ["Ciências", "Geografia", "Língua Portuguesa"], "Do 5º ao 9º ano", "2 aulas", ["EF05GE10", "EF06GE12", "EF09CI13"])
  ],
  patrimonios: [
    at("Uma foto nova para o site", "Como contribuir com o acervo de patrimônios do município?", "As fotos do Atlas como referência de enquadramento e de crédito.", "O envio de foto, com crédito, pela página Patrimônios.", "—", "Foto enviada com legenda e crédito e um relato curto de como foi a escolha do lugar e do ângulo.", ["Arte", "Língua Portuguesa", "Geografia"], "Do 6º ano ao Ensino Médio e EJA", "1 aula + saída", ["EF15AR25", "EF69AR34", "EF04LP21"]),
    at("Patrimônio que não está no mapa", "Que festas, saberes e modos de fazer da comunidade também são patrimônio?", "Os patrimônios municipais (p. 46 a 50) e a história do município (p. 17 a 21).", "A página Patrimônios, para ver o que já está registrado.", "—", "Inventário da turma com festas, receitas, ofícios e brincadeiras, a partir de entrevistas com familiares, apresentado à escola.", ["História", "Arte", "Língua Portuguesa"], "Do 4º ano ao Ensino Médio e EJA", "3 aulas", ["EF05HI10", "EF03HI04", "EF02HI08"])
  ],
  brincando: [
    at("Contar na feira", "Quantas frutas cabem na cesta?", "As fotos da agricultura do município (p. 94 a 96).", "—", "Jogar a Feira da Lontrilha, contando em voz alta.", "Feirinha de sala com frutas de verdade ou de papel, contagem e comparação de quantidades.", ["Educação Infantil", "Matemática"], "Educação Infantil e 1º ano", "2 encontros", ["EI03ET07", "EI03ET05", "EF01MA02"]),
    at("Brincadeiras de antes e de agora", "Do que as crianças brincavam antigamente em Cachoeiras de Macacu?", "Fotos antigas do capítulo de história (p. 17 a 21).", "—", "Brincar com os jogos do Brincando e comparar com as brincadeiras dos avós.", "Roda de brincadeiras antigas no pátio, ensinadas por familiares, e um livro da turma com desenhos.", ["Educação Infantil", "História", "Educação Física"], "Educação Infantil ao 2º ano", "2 encontros", ["EF01HI05", "EF12EF01", "EI03EO06"])
  ],
  mutirao: [
    at("Riscos e cuidados na minha localidade", "Que riscos existem perto de casa e da escola em dias de chuva forte?", "Relevo, hidrografia e uso do solo no capítulo de geodiversidade.", "Os mapas ampliados da localidade.", "Capítulo Riscos e cuidados, anotando cada risco encontrado no mundo do jogo.", "Mapa de riscos da localidade com legenda e orientações oficiais da Defesa Civil, apresentado às famílias.", ["Geografia", "Ciências", "Língua Portuguesa"], "Do 6º ano ao Ensino Médio e EJA", "3 aulas", ["EF07CI08", "EF06GE04", "EF06GE11"]),
    at("Construir juntos", "Como dividir as tarefas para fazer algo grande em grupo?", "—", "—", "Partida com a turma no mesmo mundo, com papéis combinados (quem planta, quem limpa, quem constrói).", "Roda de conversa sobre como o grupo se organizou e um plano de mutirão real para a escola.", ["Educação Física", "Língua Portuguesa", "Geografia"], "Do 4º ano ao Ensino Médio", "2 aulas", ["EF35EF02", "EF69LP13", "EF04GE03"])
  ],
  mapas: [
    at("O mapa do nosso problema", "Onde, no município, acontece o problema que a turma estuda?", "Os mapas do Atlas ligados ao tema (resíduos, saúde, uso do solo, hidrografia).", "Os mapas em alta resolução, impressos em folhas grandes.", "—", "Mapa temático feito pela turma, com título, legenda, orientação, escala e fonte.", ["Geografia", "Matemática", "Ciências"], "Do 6º ano ao Ensino Médio", "3 aulas", ["EF07GE09", "EF08GE18", "EM13CHS106"])
  ]
};
window.JOGOS_GUIA.jogos.forEach(j => {
  (MAIS[j.id] || []).forEach(a => j.ativ.push(a));
  j.ativ.forEach(a => { if (!a.cods) a.cods = COD[a.titulo] || []; });
});
})();
