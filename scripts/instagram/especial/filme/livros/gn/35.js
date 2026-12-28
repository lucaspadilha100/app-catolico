// partes: 35-respiros 35-idolos 35-betel 35-raquel 35-filhos
const R35 = PARTES["35-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 35.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.5, "coro"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 35", (t, d, x) => R35[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("35-idolos", 1, 5, { tr: "luz" }),
  respiro(2.8, R35[1].d, { k: 1, som: [[0.3, "passos"]] }),
  ...trecho("35-betel", 6, 8, { tr: "luz" }),
  respiro(2.8, R35[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("35-betel", 9, 15, { tr: "luz" }),
  respiro(2.8, R35[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("35-raquel", 16, 20, { tr: "luz" }),
  respiro(2.8, R35[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("35-raquel", 21, 22, { tr: "luz" }),
  ...trecho("35-filhos", 22, 29, { tr: "luz" }),
  fimDoCapitulo((t, d) => R35[5].d(t + 3, d + 3), "Continua no capítulo 36"),
];
