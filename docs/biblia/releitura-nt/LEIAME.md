# Releitura do Novo Testamento (28/12/2026)

Os 27 livros lidos versículo por versículo com uma pergunta só: quem ouve uma vez entende? Nada disto está no app ainda: espera o sim do dono.

- `aplicar.json`: 297 versículos revistos (livro, capítulo, versículo, antes, depois, motivo). Já conferidos com `scripts/conferir-capitulo.mjs`.
- `esperam.json`: 35 versículos que encostam em ponto de fé, para o dono ver antes.

Para aplicar: trocar o "antes" pelo "depois" em `fontes/biblia/revisao/<LIVRO>/<cap>.json`, conferir, `npm run gerar:biblia`, e passar a mesma troca aos roteiros, vozes e legendas ainda não publicados.
