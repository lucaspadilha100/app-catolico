// partes: 7-respiros 7-ordem 7-entrada 7-aguas
const R7 = PARTES["7-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 7.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "agua"], [1, "coro"], [1.8, "agua"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 7", (t, d, x) => R7[0].d(t, d, x)) },
  ...trecho("7-ordem", 1, 3, { tr: "luz" }),
  respiro(2.8, R7[1].d, { k: 1, som: [[0.2, "passaros"], [1.4, "passaros"]] }),
  ...trecho("7-ordem", 4, 6, { tr: "luz" }),
  ...trecho("7-entrada", 7, 9, { tr: "luz" }),
  respiro(2.8, R7[2].d, { k: 2, som: [[0.3, "passos"], [1, "passos"], [1.8, "vento"]] }),
  ...trecho("7-aguas", 10, 12, { tr: "luz" }),
  respiro(2.8, R7[3].d, { k: 3, som: [[0.2, "agua"], [1.5, "agua"]] }),
  ...trecho("7-entrada", 13, 16, { tr: "luz" }),
  ...trecho("7-aguas", 17, 20, { tr: "luz" }),
  respiro(3, R7[4].d, { k: 4, som: [[0.3, "agua"], [1.6, "agua"]] }),
  ...trecho("7-aguas", 21, 24, { tr: "luz" }),
  fimDoCapitulo((t, d) => R7[0].d(t + 3, d + 3), "Continua no capítulo 8"),
];
