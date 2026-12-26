# Reels curtos em desenho (17:40)

Antes de gravar, passar a lista de `docs/imagens-conforme-a-igreja.md` cena por cena.

Um assunto por vídeo, de 35 a 55 segundos, de 14 a 20 planos. Modelo: `sao-bras.js`.

- Primeira linha `// inclui: pecas.js` (igreja, altar, velas, mitra). Peça que serve a mais de um vídeo entra em `pecas.js`.
- Abertura: uma pergunta ou uma frase que segura a pessoa em 2 segundos, com `abertura(linha 1, linha 2, cena, "Você sabia? Em desenho")`.
- Cada plano tem uma frase curta, de 1 a 3 segundos, e a cena mostra o que a frase diz. Planos com o mesmo número são narrados de uma vez.
- O texto é nosso, com a fonte conferida em `fontes.md`. O que é tradição, diz que é tradição.
- Rostos entre y 230 e 1230; na abertura, abaixo de y 600 (o título fica em cima). Legenda entre 1262 e 1620.
- Fecho com `fecho(cena, "frase do app")` e a última fala trocada em `t`.

```
python conferir.py <nome> - <pasta>                  folha de cenas, planos longos, curtos ou parados
python filme.py curtas/<nome>.js <pasta>             grava <pasta>/filme.mp4
```

O vídeo vai para `docs/marca/instagram/curiosidades/<data>-<tema>/reel.mp4`, com `legenda.txt` e `fontes.md`. O robô das 17:40 publica como Reels.
