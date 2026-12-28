// partes: 10-respiros 10-jafe 10-cam 10-canaa 10-sem
// Gênesis 10: a viagem pelos povos da terra, todos da mesma família
const R10 = PARTES["10-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 10.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "agua"], [1.6, "risada"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 10", (t, d) => R10[0].d(t, d)) },
  ...trecho("10-jafe", 1, 5, { tr: "luz" }),
  respiro(2.8, R10[1].d, { k: 1, som: [[0.2, "agua"], [0.9, "agua"], [1.3, "risada"]] }),
  ...trecho("10-cam", 6, 7, { tr: "luz" }),
  respiro(2.8, R10[2].d, { k: 2, som: [[0.9, "estouro"], [1.9, "risada"]] }),
  ...trecho("10-cam", 8, 12),
  respiro(2.6, R10[3].d, { k: 3, som: [[0.5, "passos"], [1.3, "risada"]] }),
  ...trecho("10-canaa", 13, 20),
  respiro(2.8, R10[4].d, { k: 4, som: [[0.3, "risada"], [1.4, "passos"]] }),
  ...trecho("10-sem", 21, 29, { tr: "luz" }),
  respiro(2.8, R10[5].d, { k: 5, som: [[0.5, "vento"], [1.5, "risada"]] }),
  ...trecho("10-sem", 30, 32),
  fimDoCapitulo((t, d) => R10[0].d(t + 3, d + 3), "Continua no capítulo 11"),
];
