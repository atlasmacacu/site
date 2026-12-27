/* Formação · Módulo 2 · Cachoeiras de Macacu pelo Atlas (8 h) */
(function () {
const F = window.FORMACAO, A = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
CURSO.unidades.push({
  id: "f2", num: 2, cor: "verde", tipo: "8 horas", carga: "8 h", titulo: "Cachoeiras de Macacu pelo Atlas",
  medalha: { nome: "Leitor(a) do município", sigla: "F2" },
  resumo: "Localidades, relevo, águas, clima, Mata Atlântica, história, população e economia, pelos capítulos e mapas do Atlas.",
  apresentacao: "<p>Para levar o município para a sala de aula, é preciso conhecê-lo. Este módulo percorre os grandes temas do Atlas e ensina a ler os seus mapas. Os números e as afirmações vêm do próprio Atlas, com a página, para você encontrar no livro. Tenha o <b>Atlas impresso</b> por perto: cada parte termina com algo para fazer com ele.</p>",
  fechamento: {
    pontos: ["Município não é cidade: o município inclui a área urbana e a rural.", "Desde 2015, o município tem distrito único; a Lei nº 2.428/2019 delimitou 61 localidades.", "A bacia do rio Macacu ocupa mais de 90% do território; a serra em ferradura segura a umidade e produz muita chuva.", "Cerca de metade do território ainda tem Mata Atlântica; há unidades de conservação federais, estaduais e municipais.", "O rio Macacu foi caminho de transporte do século XVII ao XIX; depois veio a ferrovia.", "O município mistura o rural e o urbano; menos de 15% da população vive na área rural.", "Todo dado tem fonte e ano: o Atlas traz o Censo 2010; o IBGE já publicou o Censo 2022."],
    cola: [["Mapa de localidades", "Atlas, p. 23"], ["Clima", "Atlas, p. 68 e 69"], ["Relevo", "Atlas, p. 64"], ["Bacias e hidrografia", "Atlas, p. 76 e 77"], ["Mata Atlântica", "Atlas, p. 87 e 88"], ["Unidades de conservação", "Atlas, p. 89 a 91"], ["População", "Atlas, p. 92 e 93"], ["Atividades econômicas", "Atlas, p. 94 a 96"]]
  },
  licoes: [
  { id: "f2-l1", titulo: "Como ler os mapas do Atlas", minutos: 60,
    resumo: "Os elementos do mapa e a diferença entre município e cidade.",
    objetivos: ["Reconhecer título, legenda, escala, orientação e fonte", "Diferenciar município e cidade", "Ler o mapa de localidades"],
    blocos: [
      { t: "img", src: "img/localidades.webp", alt: "Mapa das localidades de Cachoeiras de Macacu, do Atlas Macacu", leg: "Mapa de localidades (Atlas Macacu, p. 23)." },
      { t: "tab", cab: ["Elemento", "Para que serve", "Pergunta para a turma"], linhas: [["Título", "Diz o que o mapa mostra", "O que este mapa quer mostrar?"], ["Legenda", "Explica cores e símbolos", "O que quer dizer cada cor?"], ["Escala", "Relaciona o mapa e o tamanho real", "Quantos quilômetros cabem neste pedaço?"], ["Orientação", "Indica o norte", "Para que lado fica a serra?"], ["Fonte", "Diz quem fez e com que dados", "Em quem podemos confiar?"]] },
      { t: "txt", x: "<p>Um cuidado que o próprio Atlas destaca (p. 14 e 15): o mapa do <b>município</b> não é o mapa da <b>cidade</b>. A cidade é só a área urbana definida por lei; o município inclui também toda a área rural. Cachoeiras de Macacu tem três núcleos urbanos principais: Sede, Japuíba e Papucaia.</p>" },
      { t: "nota", tipo: "dica", titulo: "Com o livro em mãos", x: "<p>No mapa de localidades (p. 23), encontre a localidade da sua escola e as que fazem limite com ela. Em que direção fica a Sede?</p>" },
      { t: "quiz", q: "Qual destas frases está certa?", ops: ["O município inclui a área urbana e a rural", "Município e cidade são a mesma coisa", "A cidade é maior que o município"], certa: 0, exp: "A cidade é a área urbana; o município é todo o território, rural e urbano." }
    ] },
  { id: "f2-l2", titulo: "Onde estamos: localização, nome e localidades", minutos: 60,
    resumo: "O município nas escalas, a origem do nome e a divisão em localidades.",
    objetivos: ["Localizar o município em várias escalas", "Conhecer as versões para o nome", "Entender distrito, localidade e bairro"],
    blocos: [
      { t: "txt", x: "<p><b>Escalas (p. 14):</b> Cachoeiras de Macacu faz parte da Região Metropolitana do Rio de Janeiro desde dezembro de 2013; é um dos 92 municípios do estado.</p><p><b>O nome (p. 16):</b> \"cachoeiras\" lembra as inúmeras quedas d'água; para \"Macacu\" há pelo menos três versões: o macuco, ave apreciada como alimento (do tupi); uma árvore parente do pau-brasil; e um marisco abundante nos mangues da Baía de Guanabara. O rio principal, cuja bacia corresponde a mais de 90% do território, já se chamava Macacu no século XVI.</p><p><b>Localidades (p. 22 a 29):</b> até 2015 havia três distritos (Sede, Japuíba e Subaio); a Lei Complementar nº 039/2015 criou o distrito único. A Lei nº 2.428/2019 dividiu o município em <b>61 localidades</b>, que podem ter áreas rurais e urbanas; os bairros são subdivisões dos núcleos urbanos.</p>" },
      { t: "nota", tipo: "curio", x: "<p>Os limites das localidades seguem, de preferência, rios e córregos, espaços públicos, divisores de água e limites de propriedades e assentamentos (p. 22). Há localidades sem nenhum bairro, como Meio da Serra, e outras com vários, como Papucaia.</p>" },
      { t: "nota", tipo: "dica", titulo: "Com o livro em mãos", x: "<p>Leia com a turma as três versões para o nome (p. 16) e proponha: qual delas o grupo acha mais convincente, e por quê? Uma boa ponte entre História, Língua Portuguesa e Ciências.</p>" },
      { t: "quiz", q: "Segundo o Atlas, em quantas localidades a lei de 2019 dividiu o município?", ops: ["61", "3", "92"], certa: 0, exp: "São 61 localidades (Lei nº 2.428/2019). Três era o número de distritos até 2015; 92 é o número de municípios do estado." }
    ] },
  { id: "f2-l3", titulo: "Relevo, águas e clima", minutos: 90,
    resumo: "A serra em ferradura, a chuva, as nascentes e a importância das águas do município.",
    objetivos: ["Relacionar relevo, chuva e nascentes", "Ler o clima da sede", "Explicar por que as águas do município importam para a região"],
    blocos: [
      { t: "img", src: "img/relevo.webp", alt: "Mapa do relevo de Cachoeiras de Macacu, do Atlas Macacu", leg: "Mapa do relevo (Atlas Macacu, p. 64): a serra ao norte e as baixadas ao sul." },
      { t: "txt", x: "<p>O relevo tem uma serra elevada em formato de <b>ferradura</b>. Perto do mar, ela é uma barreira para a umidade: provoca chuvas intensas e faz a água escoar devagar até o mar, infiltrando no solo e saindo aos poucos em nascentes. A floresta funciona como uma esponja (p. 16).</p><p>Por isso, o município é a mais importante fonte de abastecimento de água do leste da Baía de Guanabara, pela bacia Guapi-Macacu, e da Região dos Lagos, pela nascente do rio São João (p. 16). O rio Macacu abastece mais de 2 milhões de pessoas no leste fluminense (p. 39 a 45).</p>" },
      { t: "tab", cab: ["Clima na sede (p. 68)", "Valor"], linhas: [["Mês mais chuvoso", "fevereiro, cerca de 200 mm"], ["Mês menos chuvoso", "junho, 41 mm"], ["Mês mais quente", "fevereiro, média de 27 °C"], ["Mês mais frio", "julho, média de 21 °C"]] },
      { t: "nota", tipo: "dica", titulo: "Com o livro em mãos", x: "<p>Compare o mapa do relevo (p. 64) com o de chuva anual (p. 68) e o de hidrografia (p. 77). Onde chove mais? Onde nascem os rios? A turma pode montar um perfil do caminho de uma gota, da serra até a Baía de Guanabara.</p>" },
      { t: "nota", tipo: "curio", x: "<p>A Informática básica usa os dados mensais de chuva do Atlas para ensinar planilhas e gráficos, no módulo 8.</p>" },
      { t: "quiz", q: "Por que chove tanto em Cachoeiras de Macacu, segundo o Atlas?", ops: ["A serra perto do mar segura a umidade que vem do oceano", "O município fica longe do mar, no interior seco", "Os rios evaporam e formam chuva só no inverno"], certa: 0, exp: "A serra em ferradura funciona como barreira para a umidade do oceano (p. 16)." }
    ] },
  { id: "f2-l4", titulo: "Mata Atlântica e unidades de conservação", minutos: 60,
    resumo: "A floresta que restou, por que restou e as áreas protegidas.",
    objetivos: ["Conhecer a situação da Mata Atlântica no município", "Explicar por que tanta floresta foi preservada", "Reconhecer as unidades de conservação"],
    blocos: [
      { t: "img", src: "img/vegetacao.webp", alt: "Mapa da vegetação de Cachoeiras de Macacu, do Atlas Macacu", leg: "Mapa de vegetação (Atlas Macacu)." },
      { t: "txt", x: "<p>A Mata Atlântica cobria todo o território no início da colonização e foi cedendo lugar à extração de madeira, à agricultura, ao café, à ferrovia, à retificação dos rios e à banana. Hoje, o município tem cerca de <b>50% de cobertura florestal</b>. Em números absolutos, é o município que mais preserva Mata Atlântica no estado do Rio de Janeiro (p. 87 e 88).</p><p>Entre os motivos que o Atlas aponta: áreas altas e de difícil acesso, o recuo de atividades nas encostas, o êxodo rural (menos de 15% da população vive na área rural) e políticas públicas de conservação.</p>" },
      { t: "tab", cab: ["Unidade de conservação (p. 89 a 91)", "Esfera", "Grupo"], linhas: [["Parque Estadual dos Três Picos", "Estadual", "Proteção integral"], ["APA da Bacia do Rio Macacu", "Estadual", "Uso sustentável"], ["APA da Bacia do Rio São João / Mico-Leão-Dourado", "Federal", "Uso sustentável"], ["Monumento Natural Municipal da Pedra do Colégio", "Municipal", "Proteção integral"], ["Refúgio de Vida Silvestre de Macacu", "Municipal", "Proteção integral"], ["Monumento Natural Municipal da Serra de Soarinho", "Municipal", "Proteção integral"]] },
      { t: "nota", tipo: "dica", titulo: "Com o livro em mãos", x: "<p>No mapa das unidades de conservação, qual fica mais perto da sua escola? O que se pode e o que não se pode fazer nela? A diferença entre proteção integral e uso sustentável rende um debate para Ciências e Geografia.</p>" },
      { t: "quiz", q: "Segundo o Atlas, em números absolutos, que lugar Cachoeiras de Macacu ocupa na preservação da Mata Atlântica no estado?", ops: ["É o município que mais preserva", "Está entre os que menos preservam", "Não tem mais Mata Atlântica"], certa: 0, exp: "Em números absolutos, é o primeiro do estado; em proporção, fica em 4º lugar (p. 87 e 88)." }
    ] },
  { id: "f2-l5", titulo: "História, caminhos e patrimônios", minutos: 60,
    resumo: "Das sesmarias ao rio como estrada, à ferrovia e aos patrimônios de hoje.",
    objetivos: ["Situar a história local na história do Brasil", "Relacionar caminhos e ocupação", "Conhecer os patrimônios municipais"],
    blocos: [
      { t: "txt", x: "<p><b>Ocupação (p. 17 a 21):</b> a história da região sempre esteve ligada à capitania do Rio de Janeiro e a Portugal. As terras da região foram doadas como sesmarias e ocupadas com engenhos e lavouras; o capítulo também mostra, em mapas antigos, como era a vila de Santo Antônio de Sá (p. 21).</p><p><b>Caminhos (p. 39 a 45):</b> o rio Macacu foi a principal via entre a região e a capital, com os anos de glória entre os séculos XVII e XIX: levava a produção agrícola e até ouro de Minas Gerais ao porto. A localidade do Taboado já foi área portuária. Depois, vieram a ferrovia e as rodovias.</p><p><b>Patrimônios (p. 46 a 50):</b> ruínas, igrejas, engenhos, cachoeiras, picos. A Igreja de Sant'Anna de Japuíba, por exemplo, data de 1732, segundo as informações reunidas pelo Atlas.</p>" },
      { t: "img", src: "img/patr-jogo.jpg", alt: "A página Patrimônios no mapa do site do Atlas", leg: "No site, a página Patrimônios no mapa reúne os patrimônios com fotos, histórias e como chegar." },
      { t: "nota", tipo: "dica", titulo: "Com o livro em mãos", x: "<p>Escolha um patrimônio do capítulo Patrimônios municipais que a turma conheça. Peça que os estudantes perguntem a familiares o que sabem dele e comparem com o Atlas. A memória da comunidade também é fonte.</p>" },
      { t: "quiz", q: "Segundo o Atlas, qual foi a principal via entre a região e a capital por muito tempo?", ops: ["O rio Macacu", "A rodovia RJ-116", "Um aeroporto regional"], certa: 0, exp: "O rio foi a grande estrada do século XVII ao XIX (p. 39 a 45)." }
    ] },
  { id: "f2-l6", titulo: "População, economia, campo e cidade", minutos: 60,
    resumo: "Quantos somos, do que vivemos e como o rural e o urbano se misturam.",
    objetivos: ["Ler os dados de população com fonte e ano", "Conhecer os setores da economia", "Discutir a relação entre rural e urbano"],
    blocos: [
      { t: "tab", cab: ["Dado", "Valor", "Fonte"], linhas: [["População (Censo 2010)", "54.273 pessoas", "Atlas, p. 92"], ["População (Censo 2022)", "56.943 pessoas", "IBGE"], ["Comércio e serviços privados", "36% das riquezas geradas", "Atlas, p. 94"], ["Indústria", "14% das atividades econômicas", "Atlas, p. 94"], ["Água mineral", "maior produtor do estado", "Atlas, p. 94"]] },
      { t: "txt", x: "<p><b>Rural e urbano (p. 30 a 38):</b> o Atlas mostra que não há separação rígida: há lugares urbanos com cara de rural e lugares rurais bem urbanos. Para classificar, combinam-se critérios como a lei, a densidade, as atividades econômicas, o tipo de construção e o modo de vida.</p><p><b>Educação (p. 100 a 103):</b> a localização das escolas revela escolhas de quem as planejou. A rede estadual tem sete escolas, só uma classificada como rural, o Colégio Estadual São José.</p>" },
      { t: "nota", tipo: "atencao", x: "<p>Os dados mudam. O Atlas traz o Censo de 2010; o IBGE publicou depois o Censo de 2022. Ensine a turma a sempre anotar a <b>fonte</b> e o <b>ano</b> de um número.</p>" },
      { t: "nota", tipo: "dica", titulo: "Com o livro em mãos", x: "<p>A sua escola é rural ou urbana? Usando os critérios do capítulo A relação entre o rural e o urbano, a turma pode investigar o entorno da escola e justificar a resposta.</p>" },
      { t: "quiz", q: "O Atlas diz que a população era de 54.273 pessoas, e o IBGE diz 56.943. O que explica a diferença?", ops: ["São censos de anos diferentes: 2010 e 2022", "Um dos dois está errado", "O IBGE contou só a área urbana"], certa: 0, exp: "Os dois estão certos para o ano de cada censo." }
    ] },
  { id: "f2-l7", titulo: "Com o Atlas impresso: o lugar da sua escola", minutos: 90,
    resumo: "Montar a ficha da localidade da escola a partir dos mapas do Atlas.",
    objetivos: ["Cruzar vários mapas do Atlas", "Produzir a ficha da localidade da escola", "Preparar material para o planejamento"],
    blocos: [
      { t: "txt", x: "<p>Com o livro em mãos, monte a <b>ficha da localidade da sua escola</b>. Ela vai servir de ponto de partida para o plano de aula do módulo 4.</p>" },
      { t: "tab", cab: ["Pergunta", "Onde procurar no Atlas"], linhas: [["Em que localidade fica a escola? Quais são as vizinhas?", "Mapa de localidades, p. 23"], ["Qual é a altitude e o tipo de relevo?", "Relevo, p. 64"], ["A que bacia pertence? Que rio passa perto?", "Bacias e hidrografia, p. 76 e 77"], ["Como é o uso do solo no entorno?", "Uso e cobertura do solo, p. 81"], ["Há unidade de conservação perto?", "Unidades de conservação, p. 89 a 91"], ["Que patrimônio fica perto?", "Patrimônios, p. 46 a 50, e a página Patrimônios no site"], ["A escola é rural ou urbana? Por quê?", "Rural e urbano, p. 30 a 38"]] },
      { t: "nota", tipo: "dica", x: "<p>Se quiser fazer em equipe, faça com colegas da mesma escola e dividam as perguntas. A ficha pode virar um cartaz na sala dos professores.</p>" },
      { t: "conf", id: "conf-f2-ficha", x: "Montei a ficha da localidade da minha escola com os mapas do Atlas", xp: 30 }
    ] }
  ]
});
})();
