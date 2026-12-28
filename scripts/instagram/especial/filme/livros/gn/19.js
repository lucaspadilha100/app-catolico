// partes: 19-respiros 19-chegada 19-porta 19-aviso 19-fuga 19-fogo 19-gruta
const R19 = PARTES["19-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 19.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "coro"], [1.4, "passos"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 19", (t, d, x) => R19[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("19-chegada", 1, 3, { tr: "luz" }),
  respiro(2.6, R19[1].d, { k: 1, som: [[0.4, "risada"]] }),
  ...trecho("19-porta", 4, 11, { tr: "luz" }),
  respiro(2.7, R19[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("19-aviso", 12, 14, { tr: "luz" }),
  ...trecho("19-fuga", 15, 23, { tr: "luz" }),
  respiro(2.7, R19[3].d, { k: 3, som: [[0.3, "passaros"]] }),
  ...trecho("19-fogo", 24, 29, { tr: "luz" }),
  respiro(2.8, R19[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("19-gruta", 30, 38, { tr: "luz" }),
  respiro(2.9, R19[5].d, { k: 5, som: [[0.3, "vento"]] }),
  fimDoCapitulo((t, d) => R19[5].d(t + 2.9, d + 2.9), "Continua no capítulo 20"),
];
