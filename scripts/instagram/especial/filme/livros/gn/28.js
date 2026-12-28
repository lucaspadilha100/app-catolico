// partes: 28-respiros 28-despedida 28-maelet 28-escada 28-betel
const R28 = PARTES["28-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 28.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 28", (t, d, x) => R28[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("28-despedida", 1, 5, { tr: "luz" }),
  ...trecho("28-maelet", 6, 9, { tr: "luz" }),
  respiro(2.8, R28[1].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("28-escada", 10, 15, { tr: "luz" }),
  respiro(3, R28[2].d, { k: 2, som: [[0.4, "coro"]] }),
  ...trecho("28-betel", 16, 22, { tr: "luz" }),
  fimDoCapitulo((t, d) => R28[3].d(t + 3, d + 3), "Continua no capítulo 29"),
];
