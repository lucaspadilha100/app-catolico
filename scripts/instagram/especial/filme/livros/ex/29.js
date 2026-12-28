// partes: 29-respiros 29-prepara 29-altar 29-ofertas 29-gloria
const RE29 = PARTES["29-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 29.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "vento"], [1.0, "coro"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 29", (t, d, x) => RE29[0].d(t, d, x)) },
  ...trecho("29-prepara", 1, 7),
  respiro(3.4, RE29[1].d, { k: 1, tr: "funde", som: [[0.5, "vento"]] }),
  ...trecho("29-prepara", 8, 9),
  ...trecho("29-altar", 10, 14),
  respiro(3.2, RE29[2].d, { k: 2, tr: "funde", som: [[0.3, "vento"]] }),
  ...trecho("29-altar", 15, 21),
  respiro(3.2, RE29[3].d, { k: 3, tr: "desliza", som: [[0.5, "risada"]] }),
  ...trecho("29-ofertas", 22, 28),
  respiro(3.4, RE29[4].d, { k: 4, tr: "desliza", som: [[0.4, "sombra"], [1.4, "risada"]] }),
  ...trecho("29-ofertas", 29, 34),
  respiro(3.2, RE29[5].d, { k: 5, tr: "funde", som: [[0.2, "passaros"], [1.4, "passos"]] }),
  ...trecho("29-gloria", 35, 39),
  respiro(3.2, RE29[6].d, { k: 6, tr: "desliza", som: [[0.2, "passos"], [0.8, "risada"]] }),
  ...trecho("29-gloria", 40, 44),
  respiro(3.4, RE29[7].d, { k: 7, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("29-gloria", 45, 46),
  fimDoCapitulo((t, d) => RE29[8].d(t, d), "Continua no capítulo 30"),
];
