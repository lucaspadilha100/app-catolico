// partes: 31-respiros 31-conselho 31-fuga 31-queixa 31-protesto 31-alianca
const R31 = PARTES["31-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 31.", limpo: 1, musica: "noite", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 31", (t, d, x) => R31[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("31-conselho", 1, 16, { tr: "luz" }),
  respiro(2.6, R31[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("31-fuga", 17, 25, { tr: "luz" }),
  respiro(2.8, R31[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("31-queixa", 26, 35, { tr: "luz" }),
  respiro(2.8, R31[3].d, { k: 3 }),
  ...trecho("31-protesto", 36, 42, { tr: "luz" }),
  respiro(2.8, R31[4].d, { k: 4, som: [[0.4, "passaros"]] }),
  ...trecho("31-alianca", 43, 54, { tr: "luz" }),
  fimDoCapitulo((t, d) => R31[5].d(t + 3, d + 3), "Continua no capítulo 32"),
];
