// partes: 26-respiros 26-gerara 26-pocos 26-bersabeia 26-esau
const R26 = PARTES["26-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 26.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "agua"], [1.4, "passaros"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 26", (t, d, x) => R26[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("26-gerara", 1, 7, { tr: "luz" }),
  respiro(3, R26[1].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("26-gerara", 8, 11),
  respiro(3, R26[2].d, { k: 1, som: [[0.4, "vento"], [1.4, "passaros"]] }),
  ...trecho("26-pocos", 12, 22),
  respiro(3, R26[3].d, { k: 1, som: [[0.4, "agua"], [1.4, "passaros"]] }),
  ...trecho("26-bersabeia", 23, 25),
  respiro(3, R26[4].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("26-bersabeia", 26, 33),
  ...trecho("26-esau", 34, 35),
  fimDoCapitulo((t, d) => R26[5].d(t + 3, d + 3), "Continua no capítulo 27"),
];
