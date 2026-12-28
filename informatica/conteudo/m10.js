/* Módulo 10 · Cidadania digital */
window.CURSO = window.CURSO || { unidades: [] };
(function () {
const T = (aluno, crianca, profTrilha) => ({ aluno, crianca, profTrilha });
const L = (url, txt) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
CURSO.unidades.push({
  id: "m10", num: 10, cor: "laranja", tipo: "Cidadania", titulo: "Cidadania digital",
  medalha: { nome: "Cidadão(ã) digital", sigla: "M10" },
  resumo: T("Checar notícias, privacidade e respeito, direitos autorais e inteligência artificial com cuidado.", "Seja legal e seguro na internet."),
  apresentacao: T("<p>Na internet, a gente também convive com outras pessoas, tem direitos e deveres. Neste módulo, você aprende a <b>checar notícias</b> antes de compartilhar, a <b>proteger seus dados</b> e respeitar os dos outros, a usar imagens e textos dando o <b>crédito</b> a quem fez e a usar a <b>inteligência artificial</b> com cuidado.</p>", "<p>Vamos aprender a não espalhar mentiras, a guardar nossos segredos e a respeitar os colegas na internet.</p>"),
  fechamento: {
    pontos: ["Boato tem título exagerado, pede para repassar e não diz a fonte. Na dúvida, não compartilhe.", "Agências de checagem, como Lupa, Aos Fatos e Boatos.org, investigam boatos e mostram o que é verdade.", "Dados pessoais (endereço, telefone, escola, localização) não vão para perfis públicos. O que vai para a internet pode ficar lá para sempre.", "Respeito vale na internet também. Viu algo errado? Não compartilhe, guarde a prova e conte a um adulto.", "Imagens e textos têm autor: use com permissão e sempre cite a fonte.", "A inteligência artificial pode errar e inventar. Confira em fontes confiáveis, não passe seus dados e diga quando usou."],
    cola: [["Lupa", "agencialupa.org"], ["Aos Fatos", "aosfatos.org"], ["Boatos.org", "boatos.org"], ["Na dúvida", "não compartilhe"], ["Dado pessoal", "endereço, telefone, escola, localização"], ["SaferNet", "canaldeajuda.org.br: orientação sobre problemas na internet"], ["Citar a fonte", "Foto: acervo do Atlas Macacu"], ["IA", "conferir, não copiar, contar que usou"]]
  },
  licoes: [
  { id: "m10-l1", titulo: "Checar notícias", minutos: 25,
    resumo: T("Os sinais de um boato e como checar em agências de checagem.", "Mentira na internet: como descobrir."),
    objetivos: ["Reconhecer os sinais de um boato", "Usar agências de checagem", "Decidir quando não compartilhar"],
    blocos: [
      { t: "ilus", svg: ILUS.checar, leg: "Quatro passos antes de acreditar e compartilhar." },
      { t: "txt", x: T("<p><b>Boato</b> (ou fake news) é uma informação falsa ou enganosa que se espalha como se fosse verdade. Os sinais mais comuns: título alarmante, pedido para \"repassar para todo mundo\", nenhuma fonte, nenhuma data, erros de português, e um assunto que mexe com o medo ou com a raiva.</p><p>Para checar: leia além do título; procure se jornais conhecidos e sites oficiais falam do assunto; e consulte as <b>agências de checagem</b>, que investigam boatos e publicam o resultado: " + L("https://www.agencialupa.org", "Lupa") + ", " + L("https://www.aosfatos.org", "Aos Fatos") + " e " + L("https://www.boatos.org", "Boatos.org") + ".</p>", "<p>Nem tudo o que chega no celular é verdade. Se a mensagem pede para mandar para todo mundo, desconfie e pergunte a um adulto antes de repassar.</p>") },
      { t: "h3", x: "Investigue boatos de verdade" },
      { t: "txt", x: T("<p>Estes boatos circularam de verdade e foram checados. Leia a mensagem, pense se é verdade e depois abra a checagem para conferir.</p>", "<p>Com o professor, leiam estes boatos e descubram o que as agências de checagem disseram.</p>") },
      { t: "tab", cab: ["O que dizia a mensagem", "Quem checou", "Abra e confira"], linhas: [
        ["Que o WhatsApp ia cobrar 37 centavos por mensagem, e que repassar o aviso livraria da cobrança", "Boatos.org", L("https://www.boatos.org/tecnologia/whatsapp-cobrar-0-37-centavos-mensagem-amanha.html", "Checagem do Boatos.org")],
        ["Que o Pix acima de R$ 5.000 passaria a ser taxado pela Receita Federal", "Aos Fatos", L("https://www.aosfatos.org/noticias/falso-pix-acima-de-5000-sera-taxado/", "Checagem do Aos Fatos")],
        ["Que a Nasa tinha descoberto que a Lua é colorida, com fotos da missão Artemis II", "Lupa", L("https://www.agencialupa.org/verificacao/2026/04/09/nasa-nao-descobriu-que-a-lua-e-colorida-imagens-foram-editadas/", "Checagem da Lupa")]
      ] },
      { t: "nota", tipo: "dica", x: "<p>Quando a mensagem traz uma foto, dá para fazer uma <b>busca reversa de imagem</b>: no Chrome, toque e segure na imagem (ou clique com o botão direito) e escolha pesquisar a imagem. Muitas vezes aparece a foto original, de outro lugar ou de anos atrás.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Proposta de aula: em grupos, cada um recebe um dos boatos da tabela, procura a checagem nas agências, apresenta para a turma quais sinais o boato tinha e o que a checagem descobriu. Depois, a turma cria um cartaz \"Antes de compartilhar\" para a escola.</p>" },
      { t: "sim", id: "sim-checar", missao: "checar", titulo: "Missão: checar antes de compartilhar", xp: 25 },
      { t: "quiz", q: "Uma mensagem diz: \"URGENTE! Repasse para todos os seus grupos antes que apaguem!\" O que isso indica?", ops: ["Sinais típicos de boato: pressa e pedido para repassar", "Que a notícia é importante e já foi conferida", "Que a mensagem veio de uma fonte oficial"], certa: 0, exp: "Pressa e pedido de repasse são marcas de boato. Cheque antes." },
      { t: "conf", id: "conf-m10-checar", x: "Abri uma checagem numa agência (Lupa, Aos Fatos ou Boatos.org) e entendi por que a mensagem era falsa", xp: 15 }
    ] },
  { id: "m10-l2", titulo: "Privacidade e respeito", minutos: 15,
    resumo: T("Dados pessoais, pegada digital e convivência na internet.", "Guarde seus segredos e respeite os colegas."),
    objetivos: ["Reconhecer dados pessoais", "Entender a pegada digital", "Saber o que fazer diante de cyberbullying"],
    blocos: [
      { t: "txt", x: T("<p><b>Dados pessoais</b> são informações que identificam você: nome completo, endereço, telefone, escola, documentos, fotos com uniforme, a sua localização. Não coloque esses dados em perfis públicos nem passe para desconhecidos. Revise as configurações de privacidade das redes sociais e dos aplicativos.</p><p>Tudo o que vai para a internet deixa uma <b>pegada digital</b>: mesmo apagado, alguém pode ter feito captura ou cópia. Antes de postar, pense: eu mostraria isso para a minha família e para a minha professora?</p><p>No Brasil, a <b>Lei Geral de Proteção de Dados</b> (LGPD, Lei nº 13.709/2018) diz que empresas e órgãos só podem usar dados pessoais com regras, e dá mais proteção aos dados de crianças e adolescentes.</p>", "<p>Seu endereço, seu telefone e o nome da sua escola são segredos da internet: não conte para quem você não conhece. E o que vai para a internet fica lá, mesmo se você apagar.</p>") },
      { t: "h3", x: "Respeito também na internet" },
      { t: "txt", x: T("<p><b>Cyberbullying</b> é humilhar, ameaçar ou expor alguém pela internet: apelidos, montagens, grupos para zoar um colega, espalhar fotos. Quem curte e compartilha também participa. Se acontecer com você ou com alguém: não responda com mais ofensas, guarde a prova (captura de tela), bloqueie e conte para um adulto de confiança. A " + L("https://canaldeajuda.org.br", "SaferNet Brasil") + " tem um canal de ajuda e orientação para problemas na internet.</p>", "<p>Zoar ou ameaçar alguém pela internet machuca de verdade. Se acontecer com você ou com um colega, conte para um adulto de confiança.</p>") },
      { t: "nota", tipo: "prof", x: "<p>Ao trabalhar fotos e trabalhos da turma na internet, siga as regras da escola sobre uso de imagem de estudantes e peça autorização dos responsáveis. Combinados construídos com a turma (o que pode ser postado, como falar nos grupos) funcionam melhor do que listas prontas.</p>" },
      { t: "sim", id: "sim-privacidade", missao: "privacidade", titulo: "Missão: permissões dos aplicativos", xp: 20 },
      { t: "quiz", q: "Qual destas informações é mais seguro deixar fora de um perfil público?", ops: ["O endereço da sua casa e o nome da sua escola", "A sua cor preferida", "O nome do seu jogo favorito"], certa: 0, exp: "Endereço e escola dizem onde você está. São dados pessoais." },
      { t: "quiz", q: "Um grupo da turma está zoando um colega com uma montagem. O que fazer?", ops: ["Não compartilhar, guardar a prova e contar a um adulto", "Curtir para não ficar de fora do grupo", "Mandar a montagem para o colega ver"], certa: 0, exp: "Curtir e repassar espalham a humilhação. Ajude a parar." }
    ] },
  { id: "m10-l3", titulo: "Direitos autorais", minutos: 15,
    resumo: T("Usar imagens e textos dando crédito ao autor.", "Diga quem fez a foto."),
    objetivos: ["Entender que imagens e textos têm autor", "Citar a fonte", "Conhecer licenças livres"],
    blocos: [
      { t: "txt", x: T("<p>Estar na internet não quer dizer que é livre para usar. Fotos, textos, músicas e vídeos têm <b>autor</b>, e a lei de direitos autorais (Lei nº 9.610/1998) protege o trabalho dessas pessoas. Na escola, para estudar, você pode usar trechos e imagens, mas sempre <b>citando a fonte</b>: quem fez e onde encontrou.</p><p>Copiar o texto de outra pessoa e entregar como seu é <b>plágio</b>. Melhor: leia, entenda e escreva com as suas palavras, citando de onde tirou as ideias.</p>", "<p>Toda foto e todo texto têm um dono. Quando usar, escreva de onde veio. Copiar e dizer que é seu não vale!</p>") },
      { t: "tab", cab: ["Situação", "Como citar"], linhas: [["Foto do site do Atlas", "Foto: acervo do Atlas Macacu"], ["Mapa do Atlas impresso", "Fonte: Atlas Macacu, página do mapa"], ["Dado do IBGE", "Fonte: IBGE, Censo Demográfico 2022"], ["Texto de um site", "Nome do site, título da página e endereço"]] },
      { t: "nota", tipo: "dica", x: "<p>Algumas obras têm <b>licenças livres</b> (como as Creative Commons), que já autorizam o uso com algumas condições, quase sempre citar o autor. Obras muito antigas, cujo prazo de proteção acabou, ficam em <b>domínio público</b>.</p>" },
      { t: "sim", id: "sim-creditos", missao: "creditos", titulo: "Missão: usar uma foto com crédito", xp: 20 },
      { t: "quiz", q: "Você colocou no trabalho uma foto da Cachoeira de São Joaquim tirada do site do Atlas. O que escreve embaixo?", ops: ["Foto: acervo do Atlas Macacu", "Nada: foto da internet é de todo mundo", "Foto: tirada por mim"], certa: 0, exp: "Citar a fonte dá crédito a quem fez e mostra de onde veio." }
    ] },
  { id: "m10-l4", titulo: "Inteligência artificial com cuidado", minutos: 15,
    resumo: T("O que a IA faz, por que ela erra e como usar com responsabilidade.", "A IA é um robô que conversa, mas pode errar."),
    objetivos: ["Entender o que é IA generativa", "Conferir o que a IA responde", "Usar a IA com ética e segurança"],
    blocos: [
      { t: "txt", x: T("<p>A <b>inteligência artificial generativa</b> são programas que escrevem textos, criam imagens e respondem perguntas, como os assistentes de conversa. Eles aprenderam com uma quantidade enorme de textos e imagens e produzem respostas que <b>parecem</b> certas, mas podem estar erradas ou inventadas.</p><p>Para usar bem:</p><ul><li><b>confira</b> o que a IA responder em fontes confiáveis, como o Atlas Macacu, livros e sites oficiais;</li><li><b>não passe dados pessoais</b> (seus ou de colegas) nem fotos de outras pessoas;</li><li>use para <b>aprender</b>: pedir explicações, exemplos e revisões, e não para entregar pronto;</li><li><b>diga quando usou</b> IA num trabalho;</li><li>muitos serviços têm idade mínima: use só com orientação do professor e da família.</li></ul>", "<p>Existem programas que conversam e fazem desenhos, chamados de inteligência artificial. Eles ajudam, mas às vezes inventam coisas. Por isso, confira sempre com o professor e com os livros, como o Atlas.</p>") },
      { t: "nota", tipo: "atencao", x: "<p>A IA também cria imagens e vídeos falsos que parecem reais. A Lupa mostrou, por exemplo, que um vídeo da Lua e da Terra vistas da nave da missão Artemis II tinha sido gerado por IA (" + L("https://www.agencialupa.org/verificacao/2026/04/16/video-que-mostra-lua-e-terra-vista-de-nave-foi-gerado-por-ia/", "veja a checagem") + "). Por isso, os passos de checagem do começo deste módulo valem também para imagens e vídeos.</p>" },
      { t: "nota", tipo: "prof", x: "<p>Atividade com o Atlas impresso: a turma faz a mesma pergunta sobre Cachoeiras de Macacu a um assistente de IA (por exemplo, quais são os distritos ou o nome dos rios principais) e compara a resposta com o Atlas. Onde a IA acertou, errou ou inventou? A conversa mostra por que conferir é indispensável.</p>" },
      { t: "quiz", q: "Uma IA respondeu que um rio de Cachoeiras de Macacu tem um nome que você nunca ouviu. O que faz?", ops: ["Confere no Atlas Macacu ou em outra fonte confiável", "Copia a resposta: a IA sabe tudo", "Pergunta de novo até ela repetir a mesma coisa"], certa: 0, exp: "A IA pode inventar. Repetir a pergunta não prova nada. Confira numa fonte confiável." },
      { t: "quiz", q: "O que não se deve contar para um assistente de IA?", ops: ["Seu endereço, telefone e dados de colegas", "A matéria que você está estudando", "Que você quer uma explicação mais simples"], certa: 0, exp: "Dados pessoais ficam com você. O resto é ótimo para pedir ajuda." },
      { t: "conf", id: "conf-m10-fim", x: "Combinei com a turma regras para usar a internet e a IA com responsabilidade", xp: 15 }
    ] },
  { id: "m10-l5", titulo: "Desafio final", minutos: 25,
    resumo: T("Um trabalho completo sobre o clima do município: pesquisar, escrever, calcular e apresentar.", "Um trabalho com tudo o que você aprendeu."),
    objetivos: ["Pesquisar numa fonte confiável", "Escrever um documento com título", "Somar dados numa planilha", "Montar um slide com imagem e fonte"],
    blocos: [
      { t: "txt", x: T("<p>Hora de juntar tudo. Você vai fazer um pequeno trabalho sobre o clima de Cachoeiras de Macacu, usando o Navegador, o Editor de texto, as Planilhas e as Apresentações. As informações vêm do Atlas Macacu: no Atlas impresso, o clima está nas páginas 68 e 69.</p>", "<p>Agora você vai fazer um trabalho inteiro sobre a chuva e o calor em Cachoeiras de Macacu, usando tudo o que aprendeu.</p>") },
      { t: "txt", trilha: ["jovens", "prof"], x: T("<p><b>Como fazer bem o desafio.</b> Planeje antes: que informação você vai buscar, onde (uma fonte confiável, como o Atlas), que arquivos vai criar e com que nomes. Salve tudo numa pasta só, com nomes claros. Confira os números duas vezes e indique a fonte em cada arquivo.</p>", "") },
      { t: "sim", id: "sim-final", missao: "final", titulo: "Desafio final", xp: 40 },
      { t: "nota", tipo: "prof", x: "<p>O desafio final pode virar um trabalho de verdade: a turma faz a mesma coisa nos aplicativos reais e apresenta para a escola. Cada grupo pode escolher outro tema do Atlas (rios, patrimônios, população).</p>" },
      { t: "conf", id: "conf-m10-final", x: "Fiz o mesmo trabalho nos aplicativos de verdade (documento, planilha e apresentação)", xp: 20 }
    ] }
  ]
});
})();
