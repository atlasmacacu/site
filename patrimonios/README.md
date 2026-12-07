# Patrimônios no mapa

Página: `atlasmacacu.com.br/patrimonios/`. Mapa de Cachoeiras de Macacu com os 74 atrativos dos mapas do Atlas (p. 47 e 49) e o patrimônio imaterial (p. 48).

## Atualizar sem programar (planilha)

1. Na planilha do site, crie uma aba chamada **patrimonios** e importe o arquivo `aba_patrimonios.csv` (Arquivo › Importar › Fazer upload › "Inserir nova página").
2. Pronto: a página lê essa aba a cada visita. Nada precisa mudar no GitHub.

Regras da aba:

| Coluna | Para que serve |
|---|---|
| `id` | Não mude. `h1`…`h26` = histórico-culturais, `n1`…`n48` = naturais. Para um lugar novo, invente um id (ex.: `novo1`). |
| `nome`, `descricao`, `localidade` | Textos do card. |
| `categoria` | `historico`, `lazer`, `engenho`, `aventura`, `aguas`, `cenica` ou `ambiental`. |
| `lat`, `lon` | Posição. Hoje são **aproximadas** (lidas nos mapas do Atlas). |
| `coordenadas` | Atalho: no Google Maps, clique com o botão direito no lugar exato, clique nos números para copiar e cole aqui (ex.: `-22.4627, -42.6528`). O card passa a mostrar "localização conferida". |
| `foto` | Link do Google Drive (arquivo compartilhado como "qualquer pessoa com o link") ou link direto da imagem. |
| `credito_foto` | Autor da foto. Sempre preencha. |
| `wikiloc`, `link_extra` | Links que viram botões no card. |
| `acesso`, `dificuldade`, `entrada`, `horario`, `acessibilidade`, `contato` | Só aparecem no card quando preenchidos. |
| `dicas` | Aviso em destaque (substitui o aviso de cabeça d'água nas cachoeiras). |
| `mostrar` | Escreva `nao` para tirar o ponto do mapa sem apagar a linha. |

Células vazias mantêm o texto que já está no site (`dados/patrimonios.json`).

## Arquivos

```
index.html            página
patrimonios.css       visual (usa as cores e fontes de assets/css/site.css)
patrimonios.js        funcionamento (mapa Leaflet, filtros, card, planilha)
dados/patrimonios.json  pontos, textos e fotos (padrão, se a planilha falhar)
dados/base.json       limite municipal, 61 localidades, rios e rodovias (mesma base do jogo Onde fica?)
fotos/                fotos do Atlas (p. 48, 50 e 85) em WebP
```

Fundos do mapa: satélite (Esri), ruas (OpenStreetMap) e relevo (OpenTopoMap), sem chave nem custo.
