// partes: 18-respiros 18-visita 18-caminho 18-oracao
const R18 = PARTES["18-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 18.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "passaros"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 18", (t, d, x) => R18[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("18-visita", 1, 5, { tr: "luz" }),
  respiro(2.6, R18[1].d, { k: 1, som: [[0.2, "passos"], [0.9, "risada"]] }),
  ...trecho("18-visita", 6, 8, { tr: "luz" }),
  respiro(2.6, R18[2].d, { k: 2, som: [[0.3, "passaros"]] }),
  ...trecho("18-visita", 9, 15, { tr: "luz" }),
  respiro(2.8, R18[3].d, { k: 3, som: [[0.3, "vento"], [1.2, "passos"]] }),
  ...trecho("18-caminho", 16, 22, { tr: "luz" }),
  ...trecho("18-oracao", 23, 26, { tr: "luz" }),
  respiro(2.7, R18[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("18-oracao", 27, 33, { tr: "luz" }),
  respiro(2.9, R18[5].d, { k: 5, som: [[0.3, "vento"]] }),
  fimDoCapitulo((t, d) => R18[5].d(t + 2.9, d + 2.9), "Continua no capítulo 19"),
];
