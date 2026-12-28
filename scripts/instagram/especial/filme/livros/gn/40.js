// partes: 40-respiros 40-prisao 40-copeiro 40-padeiro 40-festa
const R40 = PARTES["40-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 40.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 40", (t, d, x) => R40[0].d(t, d, x)) },
  ...trecho("40-prisao", 1, 4, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R40[1].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("40-prisao", 5, 8, { tr: "luz", musica: "noite" }),
  respiro(2.6, R40[2].d, { k: 2, som: [[0.3, "agua"], [1, "passaros"]] }),
  ...trecho("40-copeiro", 9, 11, { tr: "funde" }),
  respiro(2.8, R40[3].d, { k: 3, som: [[0.4, "passaros"]] }),
  ...trecho("40-copeiro", 12, 15, { tr: "luz", musica: "gloria" }),
  ...trecho("40-padeiro", 16, 19, { tr: "funde", }),
  respiro(3, R40[4].d, { k: 4, som: [[0.4, "vento"]] }),
  ...trecho("40-festa", 20, 22, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R40[5].d, { k: 5, som: [[0.4, "vento"]] }),
  ...trecho("40-festa", 23, 23, { tr: "luz", }),
  respiro(3.2, R40[6].d, { k: 6, tr: "luz", musica: "gloria", som: [[0.4, "coro"]] }),
  fimDoCapitulo((t, d) => R40[6].d(t + 3, d + 3), "Continua no capítulo 41"),
];
