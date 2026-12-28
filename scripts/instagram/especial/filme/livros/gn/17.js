// partes: 17-respiros 17-nome 17-sinal 17-sara 17-casa
const R17 = PARTES["17-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 17.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "passaros"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 17", (t, d, x) => R17[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("17-nome", 1, 3, { tr: "luz" }),
  respiro(2.6, R17[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("17-nome", 4, 8, { tr: "luz" }),
  respiro(2.7, R17[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("17-sinal", 9, 14, { tr: "luz" }),
  respiro(2.7, R17[3].d, { k: 3, som: [[0.3, "passaros"]] }),
  ...trecho("17-sara", 15, 18, { tr: "luz" }),
  respiro(2.6, R17[4].d, { k: 4, som: [[0.2, "passos"], [0.8, "risada"]] }),
  ...trecho("17-sara", 19, 22, { tr: "luz" }),
  ...trecho("17-casa", 23, 23, { tr: "luz" }),
  respiro(2.8, R17[5].d, { k: 5, som: [[0.3, "vento"]] }),
  ...trecho("17-casa", 24, 27, { tr: "luz" }),
  respiro(2.9, R17[6].d, { k: 6, musica: "gloria", som: [[0.3, "coro"]] }),
  fimDoCapitulo((t, d) => R17[6].d(t + 2.9, d + 2.9), "Continua no capítulo 18"),
];
