// partes: 25-respiros 25-cetura 25-ismael 25-gemeos 25-lentilhas
const R25 = PARTES["25-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 25.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 25", (t, d, x) => R25[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("25-cetura", 1, 6, { tr: "luz" }),
  respiro(3, R25[1].d, { k: 1, som: [[0.4, "vento"], [1.4, "passaros"]] }),
  ...trecho("25-cetura", 7, 11, { tr: "luz" }),
  respiro(3, R25[2].d, { k: 2, som: [[0.4, "vento"]] }),
  ...trecho("25-ismael", 12, 18, { tr: "luz" }),
  respiro(3, R25[3].d, { k: 3, som: [[0.4, "vento"]] }),
  ...trecho("25-gemeos", 19, 26, { tr: "luz" }),
  respiro(3, R25[4].d, { k: 4, som: [[0.6, "risada"]] }),
  ...trecho("25-gemeos", 27, 28, { tr: "luz" }),
  ...trecho("25-lentilhas", 29, 34, { tr: "luz" }),
  respiro(3, R25[5].d, { k: 5, som: [[0.3, "vento"]] }),
  fimDoCapitulo((t, d) => R25[5].d(t + 3, d + 3), "Continua no capítulo 26"),
];
