// partes: 29-respiros 29-poco 29-raquel 29-sete 29-festa 29-lia
const R29 = PARTES["29-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 29.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 29", (t, d, x) => R29[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("29-poco", 1, 8, { tr: "luz" }),
  respiro(2.8, R29[1].d, { k: 1, som: [[0.4, "passos"]] }),
  ...trecho("29-raquel", 9, 15, { tr: "luz" }),
  ...trecho("29-sete", 16, 20, { tr: "luz" }),
  respiro(2.8, R29[2].d, { k: 2, som: [[0.4, "vento"]] }),
  ...trecho("29-festa", 21, 30, { tr: "luz" }),
  respiro(2.8, R29[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("29-lia", 31, 35, { tr: "luz" }),
  fimDoCapitulo((t, d) => R29[4].d(t + 3, d + 3), "Continua no capítulo 30"),
];
