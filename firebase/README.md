# Regras do Firebase (projeto atlasmacacu-d2fd3)

O Firebase aceita **um único** arquivo de regras para o Firestore e **um único** para o Realtime Database.
Por isso, todos os jogos usam estes dois arquivos (as cópias em `conquista/` e `quemestapoluindo/` são iguais):

- `firestore.rules` → Firestore Database › Regras (site, login, rankings de todos os jogos, passaporte, editor, fotos).
- `database.rules.json` → Realtime Database › Regras (salas em tempo real do Quem está poluindo? `qep/` e da Conquista de Macacu `cq/`).

Sempre que mudar uma regra, mude aqui e copie para as outras pastas. Colar um arquivo antigo apaga as regras dos jogos mais novos.
