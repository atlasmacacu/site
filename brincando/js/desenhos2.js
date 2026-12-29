// ===== Desenhos para pintar feitos pela equipe do Atlas Macacu (pasta "Atlas_Macacu_Desenhos_para_Colorir") =====
// Cada patrimônio tem duas versões: "fofinho" (traço grosso, poucas partes, com bichinhos e carinhas, para os pequenos)
// e "realista" (mais parecido com o lugar de verdade, com mais detalhes, para quem já tem mais coordenação).
// Arquivos: img/pintar/<id>-fofinho.webp e img/pintar/<id>-realista.webp (os arquivos originais da equipe, 864 x 1152, só em tons de cinza).
// "foto": quando o desenho foi feito a partir da foto de alguém, o nome aparece no jogo.
// "troca": id do desenho antigo (em desenhos.js) que este substitui.
export const VERSOES = { fofinho: { nome: "Fofinho", dica: "Traços grossos, para os pequenos" }, realista: { nome: "Realista", dica: "Mais detalhes, igual ao lugar" } };
const D = (id, nome, local, fala, extra = {}) => ({ id: "d-" + id, arq: id, nome, local, fala, tipo: "patrimonio", raster: true, ...extra });
export const DESENHOS2 = [
  D("quizanga", "Cachoeira da Quizanga", "Quizanga", "A Cachoeira da Quizanga fica no vale do rio Guapiaçu. Vamos pintar?", { troca: "quizanga" }),
  D("quizanga-jv", "Cachoeira da Quizanga (outro olhar)", "Quizanga", "Mais um jeito de ver a Cachoeira da Quizanga. Vamos pintar?", { foto: "João Victor" }),
  D("saojoaquim", "Cachoeira de São Joaquim", "São Joaquim", "A Cachoeira de São Joaquim corre sobre as rochas mais antigas do município. Vamos pintar?", { troca: "saojoaquim" }),
  D("messias", "Cachoeira do Messias", "Lagoinha", "A Cachoeira do Messias fica na Lagoinha. Vamos pintar?", { troca: "messias" }),
  D("tenebroso", "Cachoeira do Tenebroso", "Santa Fé", "A Cachoeira do Tenebroso fica em Santa Fé, no caminho das águas do rio Macacu. Vamos pintar?", { troca: "tenebroso" }),
  D("setequedas", "Cachoeira Sete Quedas", "Boca do Mato", "A Cachoeira Sete Quedas fica na Boca do Mato. A água desce pelas pedras, uma queda depois da outra! Vamos pintar?"),
  D("terceiradimensao", "Cachoeira Terceira Dimensão", "Santa Fé", "A Cachoeira Terceira Dimensão fica em Santa Fé. Vamos pintar?", { troca: "terceiradimensao" }),
  D("lagoaazul", "Lagoa Azul", "Santa Fé", "A Lagoa Azul é um poço do rio Macacu, em Santa Fé. Vamos pintar?", { troca: "lagoaazul" }),
  D("meninas", "Poço das Meninas", "Santa Fé", "O Poço das Meninas fica em Santa Fé. Vamos pintar?", { troca: "meninas" }),
  D("samambaia", "Poço Samambaia", "Santa Fé", "O Poço Samambaia é um dos poços do rio Macacu, em Santa Fé. Vamos pintar?"),
  D("samambaia-le", "Poço Samambaia (outro olhar)", "Santa Fé", "Mais um jeito de ver o Poço Samambaia. Vamos pintar?", { foto: "Letícia" }),
  D("jequitiba", "Jequitibá", "Boca do Mato", "O jequitibá é uma árvore gigante da Mata Atlântica. Ele dá nome ao Caminho do Jequitibá! Vamos pintar?", { troca: "jequitiba" }),
  D("colegio", "Pedra do Colégio", "Sede", "A Pedra do Colégio tem 300 metros de altura e fica pertinho da Sede. Vamos pintar?"),
  D("colegio-le", "Pedra do Colégio (outro olhar)", "Sede", "Mais um jeito de ver a Pedra do Colégio. Vamos pintar?", { foto: "Letícia" }),
  D("farao", "Pedra do Faraó", "Santa Fé", "A Pedra do Faraó é bem alta: tem 1.719 metros! Vamos pintar?", { troca: "farao" }),
  D("focinho", "Pedra do Focinho de Porco", "Santo Amaro", "A Pedra do Focinho de Porco fica em Santo Amaro. Ela parece mesmo um focinho! Vamos pintar?", { troca: "focinho" }),
  D("andre", "Pico do André e Pedra da Lagoinha", "Areal", "O Morro do André e a Pedra da Lagoinha ficam na Serra do Subaio. Vamos pintar?", { troca: "andre" }),
  D("caledonia", "Pico da Caledônia", "Divisa com Nova Friburgo", "O Pico da Caledônia é o lugar mais alto do município: 2.219 metros! Vamos pintar?", { troca: "caledonia" }),
  D("mirante-me", "Mirante do Meio da Serra", "Meio da Serra", "Do Mirante do Meio da Serra a gente vê as montanhas e a mata. Vamos pintar?", { foto: "Maria Eduarda" }),
  D("mirante-sa", "Mirante do Meio da Serra (outro olhar)", "Meio da Serra", "Mais um jeito de ver a paisagem do Mirante do Meio da Serra. Vamos pintar?", { foto: "Samara" }),
  D("parquecidade", "Parque da Cidade", "Sede", "O Parque da Cidade fica na beira do rio Macacu, na Sede. Vamos pintar?"),
  D("portal", "Portal da Cidade", "Sede", "O Portal da Cidade dá as boas-vindas a quem chega pela RJ-116. Vamos pintar?"),
  D("casarao", "Casarão de Japuíba", "Japuíba", "O Casarão de Japuíba é um centro cultural com um memorial sobre a história da escravidão. Vamos pintar?"),
  D("exposicoes", "Parque de Exposições", "Papucaia", "O Parque de Exposições de Papucaia recebe festas e exposições. Vamos pintar?"),
  D("santana", "Festa de Sant’Anna", "Japuíba", "A Festa de Sant’Anna acontece em Japuíba. A Igreja de Sant’Anna é de 1732! Vamos pintar?", { troca: "santana" }),
  D("carmo", "Festa de Nossa Senhora do Carmo", "Guapiaçu", "A Festa de Nossa Senhora do Carmo acontece na capela de Guapiaçu. Vamos pintar?"),
  D("carnaval", "Carnaval de Cachoeiras de Macacu", "Sede", "O Carnaval é uma das festas mais conhecidas do município! Vamos pintar?"),
  D("rocknoel", "Festival Rock Noel", "Sede", "O Festival Rock Noel é um festival de rock na época do Natal, na Sede. Vamos pintar?"),
  D("cawell", "Casa de Arte Wellington Lyra", "Sede", "A Casa de Arte Wellington Lyra, a CAWELL, tem espetáculos e apresentações. Vamos pintar?"),
  D("grucon", "Grupo Cultural Orgulho Negro (GRUCON)", "Sede", "O GRUCON valoriza a cultura negra em Cachoeiras de Macacu. Vamos pintar?")
];
export const TROCADOS_PINTA = new Set(DESENHOS2.map(d => d.troca).filter(Boolean));
// desenhos corrigidos depois de publicados (por exemplo, margem do rio fechada): o número novo faz o aparelho baixar de novo
const VERSAO_IMG = { "setequedas-fofinho": 2, "andre-fofinho": 2 };
export const arqDe = (P, v) => new URL(`../img/pintar/${P.arq}-${v}.webp${VERSAO_IMG[P.arq + "-" + v] ? "?v=" + VERSAO_IMG[P.arq + "-" + v] : ""}`, import.meta.url).href;
