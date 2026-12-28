// partes: 14-respiros 14-guerra 14-campanha 14-resgate 14-pao
const R14 = PARTES["14-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 14.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 14", (t, d, x) => R14[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("14-guerra", 1, 3, { tr: "luz" }),
  respiro(2.6, R14[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("14-guerra", 4, 4, { tr: "luz" }),
  ...trecho("14-campanha", 5, 7, { tr: "luz" }),
  respiro(2.6, R14[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("14-campanha", 8, 12, { tr: "luz" }),
  respiro(2.8, R14[3].d, { k: 3, som: [[0.2, "passos"], [1.2, "vento"]] }),
  ...trecho("14-resgate", 13, 16, { tr: "luz" }),
  respiro(2.8, R14[4].d, { k: 4, som: [[0.3, "passaros"]] }),
  ...trecho("14-resgate", 17, 17, { tr: "luz" }),
  ...trecho("14-pao", 18, 18, { tr: "luz" }),
  respiro(3, R14[5].d, { k: 5, som: [[0.3, "coro"]] }),
  ...trecho("14-pao", 19, 24, { tr: "luz" }),
  respiro(2.9, R14[6].d, { k: 6, som: [[0.3, "vento"], [1, "coro"]] }),
  fimDoCapitulo((t, d) => R14[6].d(t + 2.9, d + 2.9), "Continua no capítulo 15"),
];
