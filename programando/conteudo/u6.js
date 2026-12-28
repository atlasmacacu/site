/* Unidade 6 · Por dentro do Atlas: como o site e os jogos de verdade funcionam, e como programar fora da plataforma */
window.CURSO = window.CURSO || { unidades: [] };
CURSO.unidades.push({
  id: "u6", num: 6, cor: "vermelho", tipo: "Bastidores", titulo: "Por dentro do Atlas",
  medalha: { nome: "Bastidores do Atlas", sigla: "U6" },
  resumo: { aluno: "Descubra como o site e os jogos de verdade são organizados: pastas, mapas, ranking, planilha, GitHub e inteligência artificial.", prof: "Unidade de leitura e investigação: estrutura de um projeto real, origem dos dados geográficos, banco de dados com regras, conteúdo vindo de planilha, versionamento e uso responsável de IA." },
  apresentacao: {
    aluno: "<p>Até aqui você construiu versões menores dos jogos. Agora é hora de abrir a caixa dos jogos de verdade, os que estão em <b>atlasmacacu.com.br</b>. Você vai descobrir de onde vêm os mapas, como o ranking guarda as partidas de todo mundo sem deixar ninguém trapacear, como a equipe muda o site sem mexer no código e como a inteligência artificial ajudou (e onde ela não pode decidir sozinha). Você abre arquivos, observa e responde. No fim, sai da plataforma: monta um projeto num editor de verdade e aprende a achar erros com as ferramentas do navegador.</p>",
    prof: "<p>Unidade de fechamento, conceitual. Fecha a pergunta que motivou o curso: <i>como fizeram os jogos?</i> Trata de temas que não cabem num editor de uma página: organização de pastas de um projeto real, dados geográficos (shapefile, GeoJSON, caminhos SVG, modelo digital de elevação), serviço de banco de dados na nuvem (Firebase/Firestore) e regras de segurança, conteúdo editável por planilha publicada como CSV, versionamento com Git e GitHub, domínio próprio, aplicativo instalável (PWA) e programação com apoio de IA. Funciona bem como roda de conversa no laboratório, com os alunos abrindo os jogos e o repositório. Duração sugerida: 4 a 5 aulas de 50 minutos.</p>"
  },
  licoes: [

  /* ------------------------------------------------------------------ */
  { id: "u6-l1", titulo: "As pastas de um projeto de verdade", minutos: 15,
    resumo: { aluno: "Veja como o site e os jogos do Atlas estão organizados em pastas e arquivos.", prof: "Estrutura de diretórios, separação de responsabilidades (estrutura, visual, comportamento, dados) e caminhos relativos." },
    blocos: [
      { t: "txt", x: { aluno: "<p>Nas práticas do curso, tudo cabia em três caixinhas: HTML, CSS e JavaScript. Um projeto de verdade tem muito mais arquivos, mas segue a <b>mesma ideia</b>: cada tipo de coisa fica no seu lugar. O site do Atlas inteiro é uma pasta. Dentro dela, cada jogo é outra pasta.</p>", prof: "<p>O site do Atlas é estático: só arquivos HTML, CSS, JS, imagens e dados, sem servidor próprio rodando programa. Cada jogo é uma subpasta independente, o que permite publicar, testar e consertar um sem quebrar os outros.</p>" } },
      { t: "html", x: `<div class="arvore"><ul>
<li><b>site/</b> <small>a pasta do site inteiro</small><ul>
<li><b>index.html</b> <small>a página inicial</small></li>
<li><b>assets/</b> <small>visual e funcionamento comum</small><ul><li>css/site.css</li><li>js/site.js</li><li>atlas/paginas/ <small>as 108 páginas do Atlas</small></li></ul></li>
<li><b>data/</b> <small>o conteúdo: mapas, jogos, eventos, equipe…</small></li>
<li><b>ondefica/</b> <small>o jogo Onde fica?</small><ul><li>index.html</li><li>css/style.css</li><li>js/jogo.js · js/ranking.js · js/config.js</li><li>js/escalas/ <small>um arquivo de mapa por escala</small></li><li>firestore.rules</li></ul></li>
<li><b>palavras/</b> · <b>travessia/</b> · <b>expedicao/</b> · …</li>
<li><b>programando/</b> <small>este curso!</small></li>
</ul></li></ul></div>` },
      { t: "tab", cab: ["Arquivo", "O que guarda", "Você já viu na…"], linhas: [
        ["index.html", "A estrutura da página: títulos, botões, o canvas do jogo", "Unidade 1"],
        ["css/style.css", "O visual: cores, letras, tamanhos, posição", "Unidade 1"],
        ["js/jogo.js", "As regras e o funcionamento do jogo", "Unidades 2 a 5"],
        ["js/config.js", "Números fáceis de mudar: quantas rodadas, em qual banco salvar o ranking", "Esta unidade"],
        ["js/escalas/*.js", "Os desenhos dos mapas, em forma de dados", "Unidade 3"],
        ["README.md", "Um texto explicando o projeto para quem vai mexer nele", "Esta unidade"]
      ] },
      { t: "nota", tipo: "dica", x: "<p><b>README</b> quer dizer “leia-me”. Todo jogo do Atlas tem um. É o primeiro arquivo que uma pessoa nova na equipe deve abrir. Escrever um bom README é parte do trabalho de quem programa.</p>" },
      { t: "nota", tipo: "curio", x: "<p>O jogo Onde fica? só baixa o mapa da escala que você escolhe. Quem joga Cachoeiras de Macacu não precisa esperar o mapa do mundo inteiro carregar. Separar em arquivos também deixa o jogo mais rápido.</p>" },
      { t: "quiz", q: "Você quer trocar a cor dos botões do jogo Onde fica?. Qual arquivo abriria primeiro?", ops: ["css/style.css", "js/config.js", "js/escalas/cachoeiras.js"], certa: 0, exp: "Cor é visual, e o visual fica no CSS." },
      { t: "quiz", q: "E se quisesse que o jogo tivesse 15 rodadas em vez de 10?", ops: ["index.html", "js/config.js", "css/style.css"], certa: 1, exp: "O config.js reúne os números fáceis de mudar, como <code>rodadas: 10</code>. Assim ninguém precisa procurar no meio das regras do jogo." },
      { t: "conf", id: "u6-pastas", x: "Abri um jogo do Atlas e reconheci o HTML, o CSS e o JavaScript", xp: 15 }
    ]
  },

  /* ------------------------------------------------------------------ */
  { id: "u6-l2", titulo: "De onde vêm os mapas", minutos: 15,
    resumo: { aluno: "Entenda como um mapa feito por geógrafos vira um desenho que o jogo entende.", prof: "Dados vetoriais (shapefile, GeoJSON) convertidos em caminhos SVG; dados matriciais (modelo digital de elevação) guardados como imagem." },
    blocos: [
      { t: "txt", x: { aluno: "<p>Os mapas dos jogos não foram desenhados à mão, ponto por ponto. Eles vêm de <b>dados geográficos</b> de verdade, os mesmos que geógrafos usam em programas de mapas. O trabalho foi transformar esses dados num formato que o navegador entende.</p>", prof: "<p>Os jogos usam bases oficiais e do próprio Atlas: limites do IBGE, shapefiles de localidades e de escolas cedidos pela prefeitura e pelo Estado, rede hidrográfica, uso e cobertura do solo de 2019 (UERJ/FFP) e curvas de nível do IBGE (base RJ25).</p>" } },
      { t: "h", x: "Dois jeitos de guardar um mapa" },
      { t: "tab", cab: ["", "Vetor", "Imagem (matriz)"], linhas: [
        ["Como é", "Pontos ligados por linhas, formando contornos", "Uma grade de quadradinhos, cada um com um valor"],
        ["Bom para", "Limites de bairros, municípios, países, rios", "Altitude, temperatura, uso do solo"],
        ["Arquivo do geógrafo", "Shapefile (.shp)", "Modelo digital de elevação (MDE)"],
        ["No jogo do Atlas", "Caminho SVG no Onde fica?", "altitude.png na Expedição Macacu"]
      ] },
      { t: "h", x: "Do shapefile ao Onde fica?" },
      { t: "passos", itens: [
        { h: "O dado original", x: "<p>A prefeitura tem um <b>shapefile</b> com o contorno de cada localidade de Cachoeiras de Macacu. As coordenadas são de verdade: latitude e longitude.</p>" },
        { h: "Simplificar", x: "<p>O contorno original tem milhares de pontos. Para o jogo, guardamos só os necessários para o desenho ficar bonito. O arquivo fica bem menor.</p>" },
        { h: "Trocar coordenadas por pixels", x: "<p>Latitude e longitude viram posições numa tela de 1000 de largura. É a mesma ideia da escala de um mapa: tudo é reduzido na mesma proporção.</p>" },
        { h: "Virar caminho SVG", x: "<p>Cada localidade vira um texto que começa com <code>M</code> (mova até) e segue com <code>L</code> (faça uma linha até). Você usou isso na Unidade 3.</p>" }
      ] },
      { t: "cod", lang: "js", x: `{"id":1,"nome":"Agrobrasil","d":"M520.3,795.7L519.6,795.1L519.5,793.9 ..."}`, legenda: "Começo da localidade Agrobrasil no arquivo js/escalas/cachoeiras.js do jogo real" },
      { t: "h", x: "O relevo em 3D da Expedição" },
      { t: "txt", x: { aluno: "<p>Na Expedição Macacu, as serras têm a altura certa porque o jogo lê uma imagem chamada <b>altitude.png</b>. Ela foi feita a partir das curvas de nível do IBGE. Cada pixel é um pedaço do município: quanto mais claro, mais alto. Você usou uma grade assim na Unidade 5, quando a Lontrilha subiu as serras.</p>", prof: "<p>As curvas de nível foram interpoladas num modelo digital de elevação (MDE) e gravadas como imagem. No jogo, 1 unidade corresponde a cerca de 40,5 m, ajustada pelo limite municipal do IBGE. Outras imagens fazem papel de camadas: <code>agua.png</code> diz onde há rio e <code>clima.png</code> guarda, em cada canal de cor, as unidades climáticas e as áreas de risco redesenhadas das figuras do Atlas.</p>" } },
      { t: "nota", tipo: "prof", x: "<p><b>Para outras disciplinas.</b> Matemática: escala, proporção e coordenadas. Ciências: relevo, bacias e uso do solo. Arte: o que se perde e o que se mantém quando um desenho é simplificado.</p>" },
      { t: "quiz", q: "Qual formato de dado combina mais com o mapa de altitude do município?", ops: ["Imagem (matriz), em que cada quadradinho guarda uma altura", "Vetor, em que cada ponto se liga ao próximo por uma linha", "Texto, em que cada linha guarda o nome de uma localidade"], certa: 0, exp: "A altitude muda um pouco em cada lugar, então uma grade de valores (matriz) guarda bem essa informação." },
      { t: "quiz", q: "Por que os contornos foram simplificados antes de ir para o jogo?", ops: ["Para o arquivo ficar menor e o jogo carregar mais rápido", "Para o mapa ficar com os limites errados de propósito", "Para o navegador conseguir ler as letras dos nomes"], certa: 0, exp: "Milhares de pontos a mais quase não mudam o desenho na tela, mas deixam o arquivo pesado." }
    ]
  },

  /* ------------------------------------------------------------------ */
  { id: "u6-l3", titulo: "O ranking on-line e as regras", minutos: 15,
    resumo: { aluno: "Descubra como as partidas de todo mundo ficam guardadas num só lugar e como o ranking se protege de trapaça.", prof: "Banco de dados na nuvem (Firebase/Firestore), coleções e documentos, leitura e escrita, regras de segurança." },
    blocos: [
      { t: "txt", x: { aluno: "<p>Na Unidade 3, o recorde ficava no <b>localStorage</b>: só no seu navegador. O ranking dos jogos do Atlas mostra partidas de alunos de várias escolas. Para isso, as partidas vão para um <b>banco de dados na internet</b>, um lugar onde todos os aparelhos conseguem escrever e ler. O Atlas usa um serviço gratuito do Google chamado <b>Firebase</b>.</p>", prof: "<p>O Firestore guarda documentos (objetos parecidos com JSON) dentro de coleções. Cada jogo tem a sua: <code>ranking_localidades</code>, <code>ranking_palavras</code>, <code>ranking_expedicao</code>… O código do jogo usa a biblioteca do Firebase para criar documentos e para buscar os melhores resultados.</p>" } },
      { t: "tab", cab: ["", "localStorage", "Banco on-line (Firebase)"], linhas: [
        ["Onde fica", "No seu navegador", "Num servidor na internet"],
        ["Quem vê", "Só você, só nesse aparelho", "Todo mundo que joga"],
        ["Precisa de internet", "Não", "Sim"],
        ["Usado para", "Recorde pessoal, progresso", "Ranking geral, certificados"]
      ] },
      { t: "h", x: "Uma partida vira um objeto" },
      { t: "cod", lang: "js", x: `{
  nome: "Ana",
  turma: "701",
  acertos: 9,
  total: 10,
  tempo: 84.2,
  escala: "cachoeiras"
}`, legenda: "Uma partida do Onde fica?, do jeito que vai para o banco" },
      { t: "h", x: "E se alguém mandar 1.000 acertos?" },
      { t: "txt", x: { aluno: "<p>Qualquer pessoa pode abrir o Console e tentar mandar uma partida falsa. Por isso, o banco tem <b>regras</b>, que funcionam como um porteiro. Antes de guardar, ele confere cada partida. Se algo estiver errado, a partida é recusada.</p>", prof: "<p>As regras ficam no arquivo <code>firestore.rules</code> e rodam no servidor do Firebase, não no navegador. Por isso, o aluno não consegue desligá-las pelo Console. Elas validam campos, tipos e intervalos e impedem que alguém edite partidas de outras pessoas.</p>" } },
      { t: "cod", lang: "js", x: `allow create: if
     request.resource.data.nome.size() <= 30
  && request.resource.data.acertos <= request.resource.data.total
  && request.resource.data.total <= 30
  && request.resource.data.tempo >= request.resource.data.total * 1.0;
allow update: if false;`, legenda: "Trecho simplificado das regras do Onde fica?" },
      { t: "tab", cab: ["Regra", "O que impede"], linhas: [
        ["nome com até 30 letras", "Nomes gigantes que quebram a tabela"],
        ["acertos menor ou igual ao total", "Acertar 15 de 10"],
        ["total até 30", "Partidas com 1.000 perguntas"],
        ["tempo de pelo menos 1 segundo por pergunta", "Partidas impossíveis de tão rápidas"],
        ["update: false", "Mudar uma partida que já foi guardada"]
      ] },
      { t: "nota", tipo: "atencao", x: "<p><b>Nunca confie só no navegador.</b> Tudo o que roda no seu computador pode ser mudado por quem está usando. A verificação que importa de verdade é a do servidor.</p>" },
      { t: "quiz", q: "Por que as regras ficam no Firebase e não no arquivo jogo.js?", ops: ["Porque quem joga pode mudar o que roda no navegador, mas não o servidor", "Porque o arquivo jogo.js não consegue guardar números com vírgula", "Porque o Firebase deixa o jogo mais bonito e mais rápido"], certa: 0, exp: "O código do navegador está nas mãos de quem joga. O servidor, não." },
      { t: "quiz", leitura: true, q: "Esta partida seria aceita pelas regras acima?", cod: `{ nome: "Rafa", acertos: 10, total: 10, tempo: 4 }`, ops: ["Não, porque o tempo é menor que 1 segundo por pergunta", "Não, porque ninguém pode acertar todas as perguntas", "Sim, porque o nome tem menos de 30 letras"], certa: 0, exp: "Dez perguntas pedem pelo menos 10 segundos. Quatro segundos é impossível, então o porteiro recusa." }
    ]
  },

  /* ------------------------------------------------------------------ */
  { id: "u6-l4", titulo: "O site que a equipe muda pela planilha", minutos: 15,
    resumo: { aluno: "Veja como a equipe do Atlas muda notícias, eventos e mapas do site sem mexer no código.", prof: "Separação entre conteúdo e código; planilha Google publicada como CSV; arquivo de reserva em JSON." },
    blocos: [
      { t: "txt", x: { aluno: "<p>Nem todo mundo da equipe do Atlas programa. Mesmo assim, qualquer pessoa da equipe consegue colocar uma notícia nova no site. O segredo: o <b>conteúdo</b> fica numa planilha Google, e o <b>código</b> só lê essa planilha e monta a página.</p>", prof: "<p>Cada aba da planilha (mapas, notícias, eventos, jogos, equipe, menu…) é publicada na web como CSV. O <code>site.js</code> baixa esse CSV a cada visita, transforma cada linha num objeto e monta a página. Se a planilha falhar, o site usa a cópia guardada em <code>data/*.json</code>.</p>" } },
      { t: "html", x: `<div class="arvore"><ul><li><b>Planilha Google</b> <small>a equipe escreve aqui</small><ul><li>publicada como <b>CSV</b> <small>texto com vírgulas</small><ul><li><b>site.js</b> lê e transforma em lista de objetos<ul><li><b>a página</b> mostra as notícias, os mapas, os eventos</li></ul></li></ul></li></ul></li></ul></div>` },
      { t: "h", x: "Uma linha da planilha vira um objeto" },
      { t: "tab", cab: ["titulo", "data", "link"], linhas: [["Atlas chega às escolas", "2026-11-20", "#p-noticia-1"]] },
      { t: "cod", lang: "js", x: `{ titulo: "Atlas chega às escolas", data: "2026-11-20", link: "#p-noticia-1" }`, legenda: "Depois que o site.js lê a linha, ela fica assim" },
      { t: "txt", x: { aluno: "<p>Você já fez isso! Na Unidade 2, as palavras do jogo estavam numa <b>lista</b>. Se a lista viesse de uma planilha, qualquer professor poderia trocar as palavras sem abrir o código.</p>", prof: "<p>A mesma ideia serve para muitos projetos escolares: um quiz cujas perguntas vêm de uma planilha que o professor edita, um mural de trabalhos, uma agenda de eventos da escola.</p>" } },
      { t: "nota", tipo: "curio", x: "<p>O menu do site também vem da planilha. Uma coluna <b>mostrar</b> com “sim” ou “não” liga e desliga cada item. Foi assim que este curso ficou escondido do menu enquanto era testado.</p>" },
      { t: "quiz", q: "Por que é bom separar o conteúdo (planilha) do código (site.js)?", ops: ["Porque quem não programa pode atualizar o site sem risco de quebrar o código", "Porque o código fica mais rápido quando não tem nenhum texto dentro", "Porque o navegador não consegue mostrar textos escritos no JavaScript"], certa: 0, exp: "Cada pessoa mexe no que sabe. Quem escreve notícias não precisa tocar no código." },
      { t: "quiz", q: "A planilha ficou fora do ar. O que o site do Atlas faz?", ops: ["Usa a cópia de reserva guardada em data/*.json", "Mostra a página em branco até a planilha voltar", "Apaga as notícias antigas para não mostrar nada errado"], certa: 0, exp: "Ter um plano B é uma boa prática: o site continua funcionando com a última cópia." }
    ]
  },

  /* ------------------------------------------------------------------ */
  { id: "u6-l5", titulo: "GitHub: o histórico de tudo", minutos: 15,
    resumo: { aluno: "Entenda como o GitHub guarda cada mudança dos jogos e como o site chega ao endereço atlasmacacu.com.br.", prof: "Versionamento (commits, histórico, voltar atrás), hospedagem no GitHub Pages, domínio próprio e aplicativo instalável (PWA)." },
    blocos: [
      { t: "txt", x: { aluno: "<p>Na Unidade 1, você publicou uma página no GitHub Pages. O site do Atlas é publicado do mesmo jeito. A diferença é que o GitHub também guarda o <b>histórico</b>: cada vez que alguém muda algo, fica registrado o que mudou, quando e por quê. Cada registro se chama <b>commit</b>.</p>", prof: "<p>O repositório do site tem dezenas de commits, cada um com uma mensagem descrevendo a mudança. Se uma mudança quebrar um jogo, dá para comparar com a versão anterior ou voltar atrás. O GitHub Pages publica o site, e o domínio atlasmacacu.com.br aponta para ele.</p>" } },
      { t: "h", x: "Alguns commits reais do site do Atlas" },
      { t: "tab", cab: ["Data", "Mensagem do commit"], linhas: [
        ["22/12/2026", "Modo sem internet: jogos usados no aparelho ficam sempre na versão mais nova"],
        ["22/12/2026", "Progresso dos jogos igual em todos os aparelhos e fila de reenvio dos rankings"],
        ["21/12/2026", "Expedição: capítulo 5 (A teia da vida, com a Biosfera)"],
        ["07/12/2026", "Ranking geral, progresso do curso na conta, certificados e acesso de professor"]
      ] },
      { t: "nota", tipo: "dica", x: "<p>Uma boa mensagem de commit diz <b>o que muda para quem usa</b>. “Conserta coisa” não ajuda ninguém. “Ranking aceita partidas das escalas novas” ajuda muito.</p>" },
      { t: "h", x: "Do repositório ao seu celular" },
      { t: "passos", itens: [
        { h: "Mudança no código", x: "<p>Alguém da equipe muda um arquivo e faz um commit no repositório.</p>" },
        { h: "GitHub Pages publica", x: "<p>Em poucos minutos, o GitHub Pages coloca a nova versão no ar.</p>" },
        { h: "O domínio aponta para lá", x: "<p>Quem digita <b>www.atlasmacacu.com.br</b> é levado ao site do GitHub Pages. O domínio é como um apelido fácil para o endereço.</p>" },
        { h: "O jogo vira aplicativo", x: "<p>Cada jogo tem um arquivo <code>manifest.webmanifest</code> com nome e ícone. Com ele, dá para instalar o jogo no celular, como um aplicativo, sem loja.</p>" }
      ] },
      { t: "quiz", q: "Uma mudança quebrou o jogo Travessia. O que o histórico do GitHub permite fazer?", ops: ["Ver o que mudou e voltar para a versão que funcionava", "Descobrir automaticamente a linha certa e consertar sozinho", "Impedir que qualquer pessoa jogue até alguém consertar"], certa: 0, exp: "O histórico guarda todas as versões. Comparar e voltar atrás é a grande vantagem." },
      { t: "quiz", q: "Qual mensagem de commit ajuda mais quem vai ler o histórico depois?", ops: ["Lontrilha pula mais alto na fase 3 da Travessia", "Mudanças feitas hoje à tarde no arquivo do jogo", "Arrumei umas coisas que estavam meio estranhas"], certa: 0, exp: "Ela diz o que mudou e onde. As outras não contam nada." }
    ]
  },

  /* ------------------------------------------------------------------ */
  { id: "u6-l6", titulo: "Programar com inteligência artificial", minutos: 15,
    resumo: { aluno: "Saiba como a inteligência artificial ajudou a fazer os jogos e por que quem decide é sempre uma pessoa.", prof: "Uso responsável de IA generativa na programação: autoria, verificação, dados reais, testes e o papel do conhecimento de quem pede." },
    blocos: [
      { t: "txt", x: { aluno: "<p>Muitos jogos do Atlas foram feitos com a ajuda de uma <b>inteligência artificial</b> que escreve código. Então para que aprender a programar? Porque a IA escreve muito rápido, mas <b>quem sabe o que o jogo precisa é você</b>. E só quem entende o código consegue perceber quando a IA errou.</p>", prof: "<p>Os jogos do Atlas foram desenvolvidos em parceria entre o professor e uma IA. As decisões pedagógicas, a escolha dos dados, a revisão dos textos e os testes com as turmas foram humanos. O curso existe justamente para que estudantes e professores consigam ler, conferir e modificar o que foi produzido.</p>" } },
      { t: "tab", cab: ["A IA ajuda a…", "Mas uma pessoa precisa…"], linhas: [
        ["Escrever o código rapidamente", "Dizer com clareza o que o jogo deve fazer"],
        ["Sugerir formas de resolver um problema", "Escolher a que faz sentido para a turma"],
        ["Converter dados de mapas", "Conferir se os dados são de fontes confiáveis"],
        ["Escrever perguntas e textos", "Revisar se estão corretos e adequados à idade"],
        ["Encontrar erros", "Testar o jogo de verdade, com gente jogando"]
      ] },
      { t: "h", x: "Um bom pedido tem…" },
      { t: "passos", itens: [
        { h: "O objetivo", x: "<p>“Quero que a Lontrilha pule quando aperto a barra de espaço.” Melhor que “melhora o pulo”.</p>" },
        { h: "O contexto", x: "<p>Qual jogo, qual arquivo, o que já funciona. Cole o trecho de código que importa.</p>" },
        { h: "O que não pode mudar", x: "<p>“Não mexa no ranking.” “Mantenha as cores do Atlas.”</p>" },
        { h: "Como conferir", x: "<p>Depois da resposta, rode, teste e leia o código. Se não entender uma linha, pergunte o que ela faz.</p>" }
      ] },
      { t: "nota", tipo: "atencao", x: "<p><b>A IA pode inventar.</b> Ela pode criar uma informação que parece certa, mas não é: o nome de uma localidade, a altitude de uma serra, uma função que não existe. Nos jogos do Atlas, todo dado geográfico veio de fonte oficial ou do próprio Atlas, e não da memória da IA.</p>" },
      { t: "nota", tipo: "prof", x: "<p><b>Para conversar com a turma.</b> Quem é o autor de um jogo feito com IA? O que muda quando a IA entra na escola? Que dados pessoais nunca devem ser colados numa conversa com IA (nome completo de colegas, notas, endereços)?</p>" },
      { t: "quiz", q: "A IA escreveu a altitude de uma serra do município para uma carta do jogo. O que fazer antes de publicar?", ops: ["Conferir numa fonte confiável, como o Atlas ou o IBGE", "Publicar logo, porque a IA não costuma errar números", "Perguntar de novo à IA até ela repetir o mesmo número"], certa: 0, exp: "Perguntar de novo à mesma IA não é conferir. Fonte confiável é o Atlas, o IBGE, um mapa oficial." },
      { t: "quiz", q: "Qual pedido tem mais chance de dar certo?", ops: ["“No jogo.js da Travessia, faça a Lontrilha pular com a barra de espaço, sem mudar o ranking.”", "“Deixa o jogo da Travessia mais legal e mais divertido para os meus alunos jogarem.”", "“Faz um jogo igual à Travessia, mas melhor, com tudo o que você achar interessante.”"], certa: 0, exp: "Ele diz onde, o quê e o que não pode mudar." },
      { t: "conf", id: "u6-fim", x: "Terminei o curso e sei explicar como os jogos do Atlas funcionam por dentro", xp: 30 }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u6-l7", titulo: "Fora da plataforma: um editor de verdade", minutos: 15,
    resumo: { aluno: "Monte um projeto com pastas e arquivos num editor de verdade, abra no navegador e publique.", prof: "Transição do editor guiado para o ambiente real: VS Code (computador) ou github.dev (tablet), estrutura de pastas, abrir o index.html no navegador, ciclo editar-salvar-recarregar e publicação no GitHub Pages." },
    blocos: [
      { t: "txt", x: { aluno: "<p>Até aqui, você programou dentro do curso, com o código e o resultado lado a lado e a correção automática. Quem faz ferramentas de verdade trabalha num <b>editor de código</b>, com uma pasta para o projeto e um arquivo para cada parte. É o que a equipe do Atlas faz. Agora é a sua vez.</p>", prof: "<p>Esta lição tira a rede de proteção. O objetivo é que o estudante consiga, sozinho, criar a pasta do projeto, escrever os três arquivos, abrir no navegador e publicar. Reserve tempo de laboratório: a primeira vez costuma travar em detalhes (extensão .txt escondida, arquivo salvo fora da pasta).</p>" } },
      { t: "tab", cab: ["Onde você está", "Editor", "Como abrir o resultado"], linhas: [
        ["Computador da escola ou de casa", "<b>Visual Studio Code</b> (gratuito, code.visualstudio.com) ou, sem instalar, <b>vscode.dev</b> no navegador", "Dois cliques no index.html, ou a extensão Live Server, que recarrega sozinha"],
        ["Tablet ou celular", "<b>github.dev</b>: abra o seu repositório no GitHub e troque github.com por github.dev no endereço", "Publique no GitHub Pages e abra o endereço do site"]
      ] },
      { t: "passos", itens: [
        { h: "Crie a pasta do projeto", x: "<p>Uma pasta com um nome sem espaços nem acentos, como <code>minha-localidade</code>. Tudo do projeto fica dentro dela.</p>" },
        { h: "Crie os três arquivos", x: "<p><code>index.html</code>, <code>estilo.css</code> e <code>jogo.js</code>. No index.html, ligue os outros dois: <code>&lt;link rel=\"stylesheet\" href=\"estilo.css\"&gt;</code> e <code>&lt;script src=\"jogo.js\"&gt;&lt;/script&gt;</code>.</p>" },
        { h: "Copie um projeto seu", x: "<p>Abra a lição de projeto da Unidade 1 ou 2, copie o seu código (o botão <b>Meu código</b> mostra tudo) e cole nos arquivos.</p>" },
        { h: "Abra no navegador", x: "<p>Dê dois cliques no index.html. Mudou o código? Salve (Ctrl + S) e recarregue a página (F5).</p>" },
        { h: "Publique", x: "<p>Suba os arquivos para um repositório no GitHub e ligue o GitHub Pages, como na última lição da Unidade 1.</p>" }
      ] },
      { t: "nota", tipo: "atencao", x: "<p>No Windows, ative <b>Exibir › Extensões de nomes de arquivos</b> no Explorador. Assim você não cria, sem perceber, um <code>index.html.txt</code>.</p>" },
      { t: "quiz", q: "Você mudou o jogo.js, mas a página continua igual. O que conferir primeiro?", ops: ["Se salvou o arquivo e recarregou a página", "Se precisa comprar um editor melhor", "Se o computador está conectado à impressora"], certa: 0, exp: "No editor de verdade, nada muda até você salvar o arquivo e recarregar o navegador." },
      { t: "conf", id: "conf-u6-fora", x: "Montei um projeto meu num editor de verdade, abri no navegador e publiquei", xp: 30 }
    ] },

  /* ------------------------------------------------------------------ */
  { id: "u6-l8", titulo: "Achar erros: Console e Inspecionar", minutos: 35,
    resumo: { aluno: "Use o Console e o Inspecionar do navegador para descobrir onde o código quebrou.", prof: "Depuração sem correção automática: ler mensagens de erro (ReferenceError, TypeError), número da linha, console.log para conferir valores, inspecionar elementos e CSS." },
    blocos: [
      { t: "txt", x: { aluno: "<p>Fora do curso, ninguém avisa \"teste 3 falhou\". Quem avisa é o próprio navegador. Aperte <b>F12</b> (ou clique com o botão direito na página e escolha <b>Inspecionar</b>). Na aba <b>Console</b> aparecem os erros em vermelho, com o arquivo e o número da linha. Na aba <b>Elementos</b>, você vê o HTML da página e o CSS de cada parte.</p>", prof: "<p>Ensinar a ler a mensagem de erro é o passo mais importante para a autonomia. Peça que a turma leia a mensagem em voz alta e diga o que ela significa antes de mexer no código.</p>" } },
      { t: "tab", cab: ["Mensagem", "O que quer dizer", "O que fazer"], linhas: [
        ["<code>ReferenceError: x is not defined</code>", "Você usou um nome que não existe", "Confira se escreveu o nome igual a onde ele foi criado"],
        ["<code>TypeError: Cannot read properties of null</code>", "Você procurou um elemento que não está na página", "Confira o id no HTML e no querySelector"],
        ["<code>SyntaxError: Unexpected token</code>", "Falta ou sobra um sinal: ( ) { } \" ,", "Olhe a linha indicada e a anterior"],
        ["Nada aparece, sem erro", "O código roda, mas faz outra coisa", "Use <code>console.log(variavel)</code> para ver os valores"]
      ] },
      { t: "pratica", id: "u6-p1", titulo: "Conserte o código quebrado", xp: 40,
        inst: { aluno: "<p>Este código deveria listar três núcleos urbanos e o total, mas está cheio de erros. Abra o <b>Console</b> do resultado, leia as mensagens e conserte uma por uma.</p>", prof: "<p>Três erros clássicos: laço que passa do fim da lista (aparece undefined), nome de variável errado (ReferenceError) e objeto escrito errado (ReferenceError). O estudante precisa ler o Console.</p>" },
        arqs: { "index.html": `<h1>Núcleos urbanos</h1>
<ul id="lista"></ul>
<p id="total"></p>`, "jogo.js": `const nucleos = ["Sede", "Japuíba", "Papucaia"];
const lista = document.querySelector("#lista");

for (let i = 0; i <= nucleos.length; i++) {
  const item = document.createElement("li");
  item.textContent = nucleos[i];
  lista.appendChild(item);
}

document.querySelector("#total").textContent = "Total: " + nucleo.length;
docment.title = "Núcleos urbanos";
` },
        edit: ["jogo.js"], cssExtra: "h1{color:#c0392b;text-transform:uppercase}li{font-size:18px}",
        desafio: { x: "<p>1. A lista deve ter exatamente 3 itens, sem nenhum <b>undefined</b>.<br>2. A página deve mostrar <b>Total: 3</b>.<br>3. O título da aba do navegador deve ser <b>Núcleos urbanos</b>.</p>",
          testes: [
            ["A lista tem exatamente 3 itens", d => d.querySelectorAll("#lista li").length === 3],
            ["Nenhum item diz undefined", d => ![...d.querySelectorAll("#lista li")].some(li => /undefined/.test(li.textContent))],
            ["A página mostra Total: 3", d => /Total: 3/.test((d.querySelector("#total") || {}).textContent || "")],
            ["O título da aba é Núcleos urbanos", d => d.title === "Núcleos urbanos"]
          ], dica: "O Console aponta a linha de cada erro. No laço, a última posição de uma lista com 3 itens é a 2: use <code>&lt;</code> em vez de <code>&lt;=</code>." },
        solucao: { "jogo.js": `const nucleos = ["Sede", "Japuíba", "Papucaia"];
const lista = document.querySelector("#lista");

for (let i = 0; i < nucleos.length; i++) {
  const item = document.createElement("li");
  item.textContent = nucleos[i];
  lista.appendChild(item);
}

document.querySelector("#total").textContent = "Total: " + nucleos.length;
document.title = "Núcleos urbanos";
` } },
      { t: "nota", tipo: "dica", x: "<p>Ninguém decora tudo. Quem programa pesquisa o tempo todo. A melhor referência em português é a <b>MDN</b> (developer.mozilla.org/pt-BR). Pesquise a mensagem de erro, ou o nome do comando seguido de MDN.</p>" },
      { t: "quiz", q: "O Console mostra: ReferenceError: pontuacao is not defined (jogo.js:12). O que isso indica?", ops: ["Na linha 12 do jogo.js, o nome pontuacao foi usado sem ter sido criado, ou foi escrito diferente", "O computador está sem internet e não carregou a pontuação", "O arquivo jogo.js tem só 12 linhas e precisa de mais"], certa: 0, exp: "ReferenceError aponta um nome desconhecido, com o arquivo e a linha." }
    ]
  }
  ]
});
