// partes: 25-respiros 25-ofertas 25-arca 25-querubins 25-mesa 25-candelabro
const RE25 = PARTES["25-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 25.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.0, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 25", (t, d, x) => RE25[0].d(t, d, x)) },
  ...trecho("25-ofertas", 1, 7),
  respiro(3.8, RE25[1].d, { k: 1, tr: "funde", som: [[0.3, "passos"], [1.0, "passos"], [1.8, "risada"]] }),
  ...trecho("25-ofertas", 8, 9),
  ...trecho("25-arca", 10, 10),
  respiro(3.6, RE25[2].d, { k: 2, tr: "funde", som: [[0.6, "passos"], [2.2, "risada"]] }),
  ...trecho("25-arca", 11, 12),
  respiro(3.4, RE25[3].d, { k: 3, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("25-arca", 13, 16),
  ...trecho("25-querubins", 17, 22),
  respiro(4.2, RE25[4].d, { k: 4, tr: "luz", som: [[0.3, "coro"], [1.6, "vento"]] }),
  ...trecho("25-mesa", 23, 29),
  respiro(3.8, RE25[5].d, { k: 5, tr: "funde", som: [[0.3, "batida"], [1.2, "batida"], [2.4, "risada"]] }),
  ...trecho("25-mesa", 30, 30),
  ...trecho("25-candelabro", 31, 37),
  respiro(4.2, RE25[6].d, { k: 6, tr: "funde", som: [[0.4, "coro"]] }),
  ...trecho("25-candelabro", 38, 40),
  fimDoCapitulo((t, d) => RE25[7].d(t, d), "Continua no capítulo 26"),
];
