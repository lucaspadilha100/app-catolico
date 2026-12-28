# Releitura do Novo Testamento (28/12/2026)

Os 27 livros lidos versículo por versículo com uma pergunta só: quem ouve uma vez entende? O dono aprovou as 297 em 28/12/2026, e elas estão no app, nos desenhos e nas vozes.

- `aplicar.json`: 297 versículos revistos (livro, capítulo, versículo, antes, depois, motivo). Aplicados e conferidos com `scripts/conferir-capitulo.mjs`.
- `marcos.json`, `mateus.json`, `lucas.json`, `joao.json`, `atos.json` e `cartas.json` (cartas e Apocalipse): segunda passada, versículo a versículo (antes e depois).
- `esperam.json`: 35 versículos que encostam em ponto de fé. NÃO aplicados: esperam o sim do dono. `frase_nova` é a mesma troca já na linguagem da segunda passada.

Para aplicar os que faltam: trocar o "antes" pelo "depois" em `fontes/biblia/revisao/<LIVRO>/<cap>.json`, conferir, `npm run gerar:biblia`, e passar a mesma troca aos roteiros, vozes e legendas ainda não publicados.
