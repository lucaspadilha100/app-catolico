// partes: 21-respiros 21-isaac 21-dor 21-deserto 21-poco
const R21 = PARTES["21-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 21.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "risada"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 21", (t, d, x) => R21[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("21-isaac", 1, 5, { tr: "luz" }),
  respiro(2.6, R21[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("21-isaac", 6, 8, { tr: "luz" }),
  respiro(2.8, R21[2].d, { k: 2, som: [[0.2, "risada"], [1.2, "risada"]] }),
  ...trecho("21-dor", 9, 13, { tr: "luz" }),
  ...trecho("21-deserto", 14, 14, { tr: "luz" }),
  respiro(2.7, R21[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("21-deserto", 15, 19, { tr: "luz" }),
  respiro(2.8, R21[4].d, { k: 4, som: [[0.2, "agua"], [0.9, "risada"]] }),
  ...trecho("21-deserto", 20, 21, { tr: "luz" }),
  respiro(2.6, R21[5].d, { k: 5, som: [[0.3, "vento"]] }),
  ...trecho("21-poco", 22, 34, { tr: "luz" }),
  respiro(2.9, R21[6].d, { k: 6, som: [[0.3, "passaros"]] }),
  fimDoCapitulo((t, d) => R21[6].d(t + 2.9, d + 2.9), "Continua no capítulo 22"),
];
