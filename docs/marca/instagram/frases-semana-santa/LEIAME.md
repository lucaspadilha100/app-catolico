# Frases da Semana Santa (21 a 28/3/2027)

28 frases em `frases.json`, 3 ou 4 por dia, feed e stories, além de tudo o que já sai na grade. O dono pediu mais posts nessa semana, com frases de santos, padres antigos e papas.

- Cada frase foi achada na página de origem (campo `fonte`), palavra por palavra. `traducao: oficial` = texto português do vatican.va, sem mudança. `traducao: nossa` = traduzida por nós do texto em `original`.
- Frase que só aparece em site de frases não entra.
- Padre brasileiro recente só entra com o livro ou a homilia em mãos.
- Pintura: só domínio público ou CC0 (ou a cruz em papel), de preferência de pintor católico. Obra, autor, ano, acervo e licença vão na legenda; dados em `pinturas.json`.
- Artes prontas em `<data>/<n>-feed.jpg` e `<n>-stories.jpg`, legenda em `<n>.txt`. Gerador: `scripts/instagram/frases/gerar.mjs` (as pinturas originais ficam fora do repositório; o endereço de cada uma está em `imagem`).
- Quem publica: `docs/marca/instagram/especiais/<data>/especial.json`, nos horários extras (09:25, 13:40, 16:10 e 19:20). Mudou a legenda ou a ordem, mude lá também.
