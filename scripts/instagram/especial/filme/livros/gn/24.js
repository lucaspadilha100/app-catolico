// partes: 24-respiros 24-juramento 24-poco 24-presente 24-relato 24-sim 24-encontro
const R24 = PARTES["24-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 24.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 24", (t, d, x) => R24[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("24-juramento", 1, 9, { tr: "luz" }),
  ...trecho("24-poco", 10, 11, { tr: "luz" }),
  respiro(3, R24[1].d, { k: 1, som: [[0.4, "vento"], [1.2, "passos"]] }),
  ...trecho("24-poco", 12, 21, { tr: "luz" }),
  respiro(3, R24[2].d, { k: 2, som: [[0.3, "agua"], [1.6, "agua"]] }),
  ...trecho("24-presente", 22, 32, { tr: "luz" }),
  respiro(3, R24[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("24-relato", 33, 49, { tr: "luz" }),
  ...trecho("24-sim", 50, 60, { tr: "luz" }),
  respiro(3, R24[4].d, { k: 4, som: [[0.3, "passos"], [1.3, "passos"]] }),
  ...trecho("24-encontro", 61, 67, { tr: "luz" }),
  respiro(3, R24[5].d, { k: 5, musica: "gloria", som: [[0.3, "coro"]] }),
  fimDoCapitulo((t, d) => R24[5].d(t + 3, d + 3), "Continua no capítulo 25"),
];
