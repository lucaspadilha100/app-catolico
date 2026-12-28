// partes: 9-respiros 9-bencao 9-alianca 9-vinha
const R9 = PARTES["9-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 9.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.2, "passaros"], [1.9, "risada"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 9", (t, d) => R9[0].d(t, d)) },
  ...trecho("9-bencao", 1, 7, { tr: "luz" }),
  respiro(2.8, R9[1].d, { k: 1, som: [[0.3, "risada"], [1.3, "passos"]] }),
  ...trecho("9-alianca", 8, 17, { tr: "luz" }),
  respiro(3, R9[2].d, { k: 2, som: [[0.3, "coro"], [1.5, "agua"]] }),
  ...trecho("9-vinha", 18, 20, { tr: "luz" }),
  respiro(2.8, R9[3].d, { k: 3, som: [[0.3, "passaros"], [1.4, "vento"]] }),
  ...trecho("9-vinha", 21, 23, { tr: "funde" }),
  respiro(2.8, R9[4].d, { k: 4, som: [[0.4, "vento"]] }),
  ...trecho("9-vinha", 24, 29, { tr: "luz" }),
  fimDoCapitulo((t, d) => R9[0].d(t + 3, d + 3), "Continua no capítulo 10"),
];
