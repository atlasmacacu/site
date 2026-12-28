# Participa, Macacu!

Página escondida do menu (como o /programando): atlasmacacu.com.br/participa/

- `index.html` + `participa.js` — app público: mapa, registrar (foto → lugar → o que é → sentimento), apoiar ("Eu também vi"), meus registros, turma (trabalho de campo) e Saber mais (Quem resolve o quê, com links oficiais).
- `equipe.html` — painel da equipe do Atlas: moderação, demandas (acompanhamento interno; encaminhar a um órgão é opcional e não aparece para o público), contatos dos órgãos e dados abertos (CSV).
- `imprimir.html?c=CÓDIGO` — relatório do trabalho de campo para imprimir (resumo, gráficos, mapa numerado, galeria).
- `imprimir.html?d=ID` — ficha de encaminhamento da demanda ao órgão.
- `dados/categorias.json` — categorias, responsabilidades e links oficiais (editar aqui).
- `dados/escolas.json` — escolas de Cachoeiras de Macacu (INEP).

Firebase: sem login anônimo. Registrar e apoiar exigem a conta Google (a mesma da tela Quem está jogando?, que abre ao entrar na página). Publicar `firebase/firestore.rules`.
Coleções: pm_registros (+ apoios), pm_fotos, pm_campos, pm_demandas, pm_contatos.
