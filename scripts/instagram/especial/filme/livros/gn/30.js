// partes: 30-respiros 30-irmas 30-zelfa 30-mandragoras 30-jose 30-acordo 30-varas
const R30 = PARTES["30-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 30.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 30", (t, d, x) => R30[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("30-irmas", 1, 8, { tr: "luz" }),
  respiro(2.8, R30[1].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("30-zelfa", 9, 13, { tr: "luz" }),
  respiro(2.6, R30[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("30-mandragoras", 14, 21, { tr: "luz" }),
  respiro(2.8, R30[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("30-jose", 22, 24, { tr: "luz" }),
  ...trecho("30-acordo", 25, 36, { tr: "luz" }),
  respiro(2.6, R30[4].d, { k: 4, som: [[0.3, "passaros"]] }),
  ...trecho("30-varas", 37, 43, { tr: "luz" }),
  fimDoCapitulo((t, d) => R30[5].d(t + 3, d + 3), "Continua no capítulo 31"),
];
