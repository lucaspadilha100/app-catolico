// partes: 36-respiros 36-familia 36-chefes 36-horeus 36-reis 36-terras
const R36 = PARTES["36-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 36.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.5, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 36", (t, d, x) => R36[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("36-familia", 1, 8, { tr: "luz" }),
  respiro(2.8, R36[1].d, { k: 1, som: [[0.3, "passos"]] }),
  ...trecho("36-chefes", 9, 14, { tr: "luz" }),
  respiro(2.6, R36[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("36-chefes", 15, 19, { tr: "luz" }),
  ...trecho("36-horeus", 20, 25, { tr: "luz" }),
  respiro(2.8, R36[3].d, { k: 3, som: [[0.3, "agua"]] }),
  ...trecho("36-horeus", 26, 30, { tr: "luz" }),
  ...trecho("36-reis", 31, 39, { tr: "luz" }),
  respiro(2.8, R36[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("36-terras", 40, 43, { tr: "luz" }),
  fimDoCapitulo((t, d) => R36[5].d(t + 3, d + 3), "Continua no capítulo 37"),
];
