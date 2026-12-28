// partes: 15-respiros 15-visao 15-estrelas 15-pedras 15-futuro 15-alianca
const R15 = PARTES["15-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 15.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 15", (t, d, x) => R15[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("15-visao", 1, 4, { tr: "luz" }),
  respiro(2.7, R15[1].d, { k: 1, musica: "noite", som: [[0.3, "vento"]] }),
  ...trecho("15-estrelas", 5, 6, { tr: "luz" }),
  respiro(3, R15[2].d, { k: 2, som: [[0.3, "coro"]] }),
  ...trecho("15-estrelas", 7, 8, { tr: "luz" }),
  respiro(2.6, R15[3].d, { k: 3, som: [[0.2, "passaros"], [1, "passos"]] }),
  ...trecho("15-pedras", 9, 11, { tr: "luz" }),
  respiro(2.7, R15[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("15-pedras", 12, 12, { tr: "luz" }),
  ...trecho("15-futuro", 13, 16, { tr: "luz" }),
  respiro(2.8, R15[5].d, { k: 5, som: [[0.3, "vento"]] }),
  ...trecho("15-alianca", 17, 21, { tr: "luz" }),
  respiro(2.9, R15[6].d, { k: 6, musica: "gloria", som: [[0.3, "passaros"], [1, "coro"]] }),
  fimDoCapitulo((t, d) => R15[6].d(t + 2.9, d + 2.9), "Continua no capítulo 16"),
];
