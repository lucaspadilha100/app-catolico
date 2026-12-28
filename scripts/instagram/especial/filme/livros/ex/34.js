// partes: 34-respiros 34-tabuas 34-nome 34-alianca 34-festas 34-rosto
const RE34 = PARTES["34-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 34.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "vento"], [1.0, "coro"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 34", (t, d, x) => RE34[0].d(t, d, x)) },
  ...trecho("34-tabuas", 1, 3),
  respiro(3.8, RE34[1].d, { k: 1, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("34-tabuas", 4, 5),
  ...trecho("34-nome", 6, 7),
  respiro(4, RE34[2].d, { k: 2, tr: "luz", som: [[0.3, "coro"], [1.4, "passaros"]] }),
  ...trecho("34-nome", 8, 9),
  ...trecho("34-alianca", 10, 11),
  respiro(3.6, RE34[3].d, { k: 3, tr: "funde", som: [[0.3, "passos"], [1.2, "passos"]] }),
  ...trecho("34-alianca", 12, 17),
  respiro(3.8, RE34[4].d, { k: 4, tr: "funde", som: [[0.4, "coro"]] }),
  ...trecho("34-festas", 18, 22),
  respiro(3.8, RE34[5].d, { k: 5, tr: "funde", som: [[0.3, "passos"], [1.2, "passaros"]] }),
  ...trecho("34-festas", 23, 26),
  ...trecho("34-rosto", 27, 28),
  respiro(4, RE34[6].d, { k: 6, tr: "funde", som: [[0.4, "vento"], [1.4, "coro"]] }),
  ...trecho("34-rosto", 29, 32),
  respiro(3.4, RE34[7].d, { k: 7, tr: "desliza", som: [[0.3, "risada"], [0.9, "passos"]] }),
  ...trecho("34-rosto", 33, 35),
  fimDoCapitulo((t, d) => RE34[8].d(t, d), "Continua no capítulo 35"),
];
