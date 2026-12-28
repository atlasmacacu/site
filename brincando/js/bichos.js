// ===== Bichos de Cachoeiras de Macacu =====
// Do quintal à mata: bichos domésticos e bichos silvestres com registros em Cachoeiras de Macacu
// (observações do iNaturalist no município, base usada também pelo GBIF).
// Fotos e sons: observadores do iNaturalist (licenças CC0 ou CC BY), créditos em sons/CREDITOS.txt.
// grupo: casa (quintal e sítio), mata, ceu (aves), agua (rios, brejos e lagoas), bichinho (insetos e répteis)
// som: true quando há gravação real em sons/<id>.mp3

export const GRUPOS = {
  casa: { nome: "No quintal e no sítio", curto: "Quintal", cor: "#ffd38a" },
  mata: { nome: "Na mata", curto: "Mata", cor: "#9fd88a" },
  ceu: { nome: "Nas árvores e no céu", curto: "Aves", cor: "#a9dcff" },
  agua: { nome: "Na água e no brejo", curto: "Água", cor: "#8fd3e8" },
  bichinho: { nome: "Bichinhos e répteis", curto: "Bichinhos", cor: "#f5c6e0" }
};

const B = (id, nome, art, grupo, som, explica, onde = "") => ({ id, nome, art, grupo, som, explica, onde });

export const BICHOS = [
  // ---------- no quintal e no sítio ----------
  B("cachorro", "Cachorro", "o", "casa", true, "É o cachorro! Ele late: au, au! É um bicho de estimação que gosta de brincar e de carinho."),
  B("gato", "Gato", "o", "casa", true, "É o gato! Ele mia: miau! Os gatos dormem bastante e se limpam com a língua."),
  B("galinha", "Galinha", "a", "casa", true, "É a galinha! Ela cacareja e bota ovos. Muitas casas de Cachoeiras de Macacu têm galinhas no quintal."),
  B("pato", "Pato", "o", "casa", true, "É o pato! Ele faz quá, quá! Tem os pés como remos para nadar."),
  B("ganso", "Ganso", "o", "casa", true, "É o ganso! Ele é grande, tem o pescoço comprido e grita alto quando chega alguém."),
  B("peru", "Peru", "o", "casa", true, "É o peru! Ele faz glu-glu e abre as penas do rabo como um leque."),
  B("galinha-dangola", "Galinha-d'angola", "a", "casa", true, "É a galinha-d'angola! Ela tem penas cinzas com bolinhas brancas e grita: tô fraco, tô fraco!"),
  B("porco", "Porco", "o", "casa", true, "É o porco! Ele faz óinc, óinc! Gosta de rolar na lama para se refrescar."),
  B("boi", "Vaca", "a", "casa", true, "É a vaca! Ela muge: muuu! Nos sítios do município tem gado que dá leite."),
  B("cavalo", "Cavalo", "o", "casa", true, "É o cavalo! Ele relincha e corre bem rápido. Na roça, o cavalo ajuda no trabalho."),
  B("burro", "Burro", "o", "casa", true, "É o burro! Ele tem orelhas compridas e zurra bem alto: ió, ió!"),
  B("cabra", "Cabra", "a", "casa", true, "É a cabra! Ela bale: mééé! Adora subir nas pedras e dá leite."),
  B("ovelha", "Ovelha", "a", "casa", true, "É a ovelha! Ela bale: béé! A lã dela vira roupa quentinha."),
  B("pombo", "Pombo", "o", "casa", true, "É o pombo! Ele arrulha: ru-ru-ru! Vive nas praças e nos telhados da cidade."),
  B("coelho", "Coelho", "o", "casa", false, "É o coelho! Ele tem orelhas compridas, pula e adora comer folhas."),
  // ---------- na mata ----------
  B("sagui", "Sagui", "o", "mata", true, "É o sagui! Um macaquinho pequeno, com tufos de pelo nas orelhas. É fácil ver sagui nas árvores do município."),
  B("mico-leao", "Mico-leão-dourado", "o", "mata", true, "É o mico-leão-dourado! Ele tem o pelo cor de ouro e só vive nas matas do estado do Rio de Janeiro."),
  B("macaco-prego", "Macaco-prego", "o", "mata", true, "É o macaco-prego! Ele é muito esperto e usa pedras para quebrar coquinhos."),
  B("bugio", "Bugio", "o", "mata", true, "É o bugio! Esse macaco faz um ronco bem alto para o seu grupo saber onde ele está."),
  B("muriqui", "Muriqui", "o", "mata", true, "É o muriqui! O maior macaco das Américas. Ele vive na Mata Atlântica e está ameaçado: precisamos cuidar da mata."),
  B("anta", "Anta", "a", "mata", true, "É a anta! O maior bicho terrestre do Brasil. Ela come frutas e espalha as sementes pela mata."),
  B("preguica", "Preguiça", "a", "mata", true, "É a preguiça! Ela vive pendurada nas árvores e se mexe bem devagarinho."),
  B("gamba", "Gambá", "o", "mata", false, "É o gambá! Ele sai de noite e carrega os filhotes nas costas."),
  B("caxingue", "Caxinguelê", "o", "mata", false, "É o caxinguelê, o esquilo da Mata Atlântica! Ele guarda coquinhos para comer depois."),
  B("ourico", "Ouriço-cacheiro", "o", "mata", false, "É o ouriço-cacheiro! O corpo dele é coberto de espinhos para se proteger."),
  B("tatu", "Tatu", "o", "mata", false, "É o tatu! Ele tem uma casca dura e cava buracos no chão."),
  B("tamandua", "Tamanduá-mirim", "o", "mata", false, "É o tamanduá-mirim! Ele tem uma língua comprida para comer formigas e cupins."),
  B("onca", "Onça-parda", "a", "mata", true, "É a onça-parda! Um gato grande e forte que vive escondido nas matas das serras."),
  B("quati", "Quati", "o", "mata", true, "É o quati! Ele tem o focinho comprido e o rabo listrado, e anda em bando procurando comida. Bicho do mato não se alimenta!"),
  B("cachorro-do-mato", "Cachorro-do-mato", "o", "mata", false, "É o cachorro-do-mato! Ele parece um cachorro, mas é um bicho silvestre e sai de noite."),
  B("cutia", "Cutia", "a", "mata", false, "É a cutia! Ela enterra sementes e assim ajuda a plantar a mata."),
  B("morcego", "Morcego", "o", "mata", false, "É o morcego! Ele voa de noite. Esse morcego come frutas e espalha sementes."),
  // ---------- nas árvores e no céu ----------
  B("bem-te-vi", "Bem-te-vi", "o", "ceu", true, "É o bem-te-vi! Ele canta o próprio nome: bem-te-vi!"),
  B("sabia", "Sabiá", "o", "ceu", true, "É o sabiá-laranjeira! Ele tem a barriga cor de laranja e canta bem cedinho, de manhã."),
  B("saira", "Saíra-sete-cores", "a", "ceu", true, "É a saíra-sete-cores! Ela tem penas de muitas cores e vive na Mata Atlântica."),
  B("tie-sangue", "Tiê-sangue", "o", "ceu", true, "É o tiê-sangue! O macho é vermelhinho e só existe na Mata Atlântica do Brasil."),
  B("tucano", "Tucano", "o", "ceu", true, "É o tucano-de-bico-preto! Ele tem um bico enorme e come muitas frutas da mata."),
  B("beija-flor", "Beija-flor", "o", "ceu", true, "É o beija-flor! Ele bate as asas tão rápido que fica parado no ar para beber o néctar das flores."),
  B("araponga", "Araponga", "a", "ceu", true, "É a araponga! O canto dela parece um martelo batendo no ferro: pém! Dá para ouvir de longe na mata."),
  B("maritaca", "Maritaca", "a", "ceu", true, "É a maritaca! Ela é parente do papagaio e voa em bando, fazendo muito barulho."),
  B("jacu", "Jacu", "o", "ceu", true, "É o jacu! Uma ave grande da mata, com o papo vermelho."),
  B("quero-quero", "Quero-quero", "o", "ceu", true, "É o quero-quero! Ele grita alto quando alguém chega perto do ninho dele no gramado."),
  B("joao-de-barro", "João-de-barro", "o", "ceu", true, "É o joão-de-barro! Ele constrói a própria casinha com barro."),
  B("gaviao", "Gavião", "o", "ceu", true, "É o gavião-carijó! Uma ave caçadora que grita lá do alto: piiiu!"),
  B("anu-branco", "Anu-branco", "o", "ceu", true, "É o anu-branco! Ele anda em turma e tem um topete despenteado."),
  B("anu-preto", "Anu-preto", "o", "ceu", true, "É o anu-preto! Todo pretinho, ele vive em grupo nos pastos e come insetos."),
  B("urutau", "Urutau", "o", "ceu", true, "É o urutau! De dia ele fica paradinho e parece um pedaço de galho. De noite, canta."),
  B("sanhaco", "Sanhaço", "o", "ceu", true, "É o sanhaço! Um passarinho azulado que adora comer frutas nos quintais."),
  B("pica-pau", "Pica-pau", "o", "ceu", true, "É o pica-pau! Ele bate o bico na árvore: toc-toc-toc!"),
  B("seriema", "Seriema", "a", "ceu", true, "É a seriema! Ela tem pernas compridas e um canto alto que parece uma risada."),
  B("tiriba", "Tiriba", "a", "ceu", true, "É a tiriba! Um periquito verde com uma mancha vermelha na barriga. Ela voa em bandos barulhentos pela mata."),
  B("surucua", "Surucuá", "o", "ceu", true, "É o surucuá! Uma ave de barriga vermelha que fica quietinha no galho e canta bem devagar."),
  B("juruva", "Juruva", "a", "ceu", true, "É a juruva! Ela tem o rabo comprido e canta bem grave na mata: hu-hu, hu-hu."),
  B("aracari-poca", "Araçari-poca", "o", "ceu", true, "É o araçari-poca! Um parente pequeno do tucano, com o bico cheio de manchinhas."),
  B("juriti", "Juriti", "a", "ceu", true, "É a juriti! Uma pomba que anda pelo chão da mata e canta um uuuu bem grave."),
  B("macuco", "Macuco", "o", "ceu", true, "É o macuco! Uma ave grande que vive no chão da mata e assobia no fim da tarde. Ele precisa de proteção: caçar é proibido."),
  B("uru", "Uru", "o", "ceu", true, "É o uru! Ele vive em grupo no chão da mata e canta em dupla bem cedinho."),
  B("gralha", "Gralha", "a", "ceu", true, "É a gralha-do-campo! Ela é azul e branca, muito esperta, e vive em grupo."),
  B("coruja", "Corujinha-do-mato", "a", "ceu", true, "É a corujinha-do-mato! Ela acorda de noite, quando a gente vai dormir."),
  B("coruja-buraqueira", "Coruja-buraqueira", "a", "ceu", true, "É a coruja-buraqueira! Ela mora num buraco no chão e fica acordada de dia também."),
  B("carcara", "Carcará", "o", "ceu", true, "É o carcará! Uma ave de rapina que anda pelos pastos procurando comida."),
  B("urubu", "Urubu", "o", "ceu", false, "É o urubu! Ele voa bem alto e ajuda a limpar a natureza comendo bichos mortos."),
  B("lavadeira", "Lavadeira", "a", "ceu", true, "É a lavadeira-mascarada! Branca e preta, ela vive perto da água e balança o rabinho."),
  B("canario", "Canário-da-terra", "o", "ceu", true, "É o canário-da-terra! Amarelinho, ele canta bonito nos campos e quintais."),
  B("rolinha", "Rolinha", "a", "ceu", true, "É a rolinha! Ela anda pelo chão catando sementes e faz um canto baixinho."),
  B("aracari", "Araçari", "o", "ceu", true, "É o araçari! Ele é primo do tucano e também tem um bico grande."),
  B("tangara", "Tangará", "o", "ceu", true, "É o tangará! O macho é azul com um boné vermelho e faz uma dança para a fêmea."),
  B("periquito", "Periquitão", "o", "ceu", true, "É o periquitão! Verdinho, ele voa em bando gritando bem alto."),
  B("jacutinga", "Jacutinga", "a", "ceu", true, "É a jacutinga! Uma ave preta com o papo vermelho e azul que está ameaçada de desaparecer."),
  // ---------- na água e no brejo ----------
  B("capivara", "Capivara", "a", "agua", true, "É a capivara! O maior roedor do mundo. Ela vive perto dos rios e nada muito bem."),
  B("lontra", "Lontra", "a", "agua", false, "É a lontra! Ela nada nos rios limpos e come peixes. A Lontrilha é uma lontra!"),
  B("garca", "Garça-branca", "a", "agua", true, "É a garça-branca! Ela tem pernas compridas e pesca peixinhos na beira do rio."),
  B("garca-vaqueira", "Garça-vaqueira", "a", "agua", true, "É a garça-vaqueira! Ela anda junto do gado comendo os insetos que pulam do pasto."),
  B("soco-boi", "Socó-boi", "o", "agua", true, "É o socó-boi! Ele fica paradinho na beira da água e o canto dele parece o mugido de um boi."),
  B("jacana", "Jaçanã", "a", "agua", true, "É a jaçanã! Ela tem dedos bem compridos e anda por cima das plantas da lagoa."),
  B("galinha-dagua", "Galinha-d'água", "a", "agua", true, "É a galinha-d'água! Ela tem o bico vermelho e nada nos brejos e lagoas."),
  B("martim-pescador", "Martim-pescador", "o", "agua", true, "É o martim-pescador! Ele mergulha de bico no rio para pegar peixinhos."),
  B("pato-do-mato", "Pato-do-mato", "o", "agua", true, "É o pato-do-mato! Um pato grande e preto que vive nos rios e lagoas."),
  B("bigua", "Biguá", "o", "agua", true, "É o biguá! Ele nada mergulhando para pescar e depois abre as asas para secar."),
  B("sapo-cururu", "Sapo-cururu", "o", "agua", true, "É o sapo-cururu! Ele é grandão e canta de noite perto da água."),
  B("sapo-ferreiro", "Sapo-ferreiro", "o", "agua", true, "É o sapo-ferreiro! O canto dele parece um martelo batendo: tóc, tóc, tóc!"),
  B("dormideira", "Perereca-dormideira", "a", "agua", true, "É a perereca-dormideira! Ela vive perto dos riachos da mata e canta à noite."),
  B("pererequinha", "Pererequinha", "a", "agua", true, "É a pererequinha-do-brejo! Ela é bem pequenininha e canta à noite, perto da água."),
  B("ra-manteiga", "Rã-manteiga", "a", "agua", true, "É a rã-manteiga! Ela vive nos brejos e pula bem longe."),
  B("jacare", "Jacaré-do-papo-amarelo", "o", "agua", false, "É o jacaré-do-papo-amarelo! Ele vive nos rios e lagoas e toma sol na margem."),
  B("cagado", "Cágado", "o", "agua", false, "É o cágado! Parece uma tartaruga e vive nos rios e riachos de água limpa."),
  // ---------- bichinhos e répteis ----------
  B("cigarra", "Cigarra", "a", "bichinho", true, "É a cigarra! Ela canta bem alto nos dias quentes de verão."),
  B("grilo", "Grilo", "o", "bichinho", true, "É o grilo! Ele canta esfregando as asinhas: cri-cri-cri."),
  B("abelha", "Abelha jataí", "a", "bichinho", false, "É a abelha jataí! Uma abelha pequenininha, sem ferrão, que faz um mel gostoso e poliniza as flores."),
  B("borboleta", "Borboleta-88", "a", "bichinho", false, "É a borboleta-88! Olhe a asa dela: tem um desenho que parece o número 88."),
  B("borboleta-azul", "Borboleta-azul", "a", "bichinho", false, "É a borboleta-azul! As asas dela brilham num azul bem forte quando ela voa."),
  B("libelula", "Libélula", "a", "bichinho", false, "É a libélula! Ela voa perto da água e come mosquitos."),
  B("joaninha", "Joaninha", "a", "bichinho", false, "É a joaninha! Ela é vermelhinha e come os bichinhos que estragam as plantas da horta."),
  B("teiu", "Teiú", "o", "bichinho", false, "É o teiú! Um lagarto grande que gosta de tomar sol."),
  B("lagartixa", "Lagartixa", "a", "bichinho", false, "É a lagartixa! Ela sobe pelas paredes das casas e come mosquitos."),
  B("jiboia", "Jiboia", "a", "bichinho", false, "É a jiboia! Uma cobra grande que não tem veneno. Se encontrar uma cobra, fique longe e chame um adulto.")
];

const PASTA = new URL("../img/bichos/", import.meta.url).href;
for (const b of BICHOS) b.foto = PASTA + b.id + ".webp";
export const COM_SOM = BICHOS.filter(b => b.som);
export const porGrupo = g => BICHOS.filter(b => b.grupo === g);
export const achaBicho = id => BICHOS.find(b => b.id === id);
