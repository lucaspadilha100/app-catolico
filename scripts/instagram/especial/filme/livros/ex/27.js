// partes: 27-respiros 27-altar 27-atrio 27-entrada 27-azeite
const RE27 = PARTES["27-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 27.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.0, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 27", (t, d, x) => RE27[0].d(t, d, x)) },
  ...trecho("27-altar", 1, 8),
  respiro(3.8, RE27[1].d, { k: 1, tr: "luz", som: [[0.3, "vento"], [1.0, "coro"]] }),
  ...trecho("27-atrio", 9, 11),
  respiro(3.8, RE27[2].d, { k: 2, tr: "funde", som: [[0.4, "vento"], [1.8, "risada"]] }),
  ...trecho("27-atrio", 12, 15),
  ...trecho("27-entrada", 16, 16),
  respiro(4, RE27[3].d, { k: 3, tr: "funde", som: [[0.4, "papel"], [1.2, "coro"]] }),
  ...trecho("27-entrada", 17, 19),
  respiro(4.4, RE27[4].d, { k: 4, tr: "luz", som: [[0.3, "coro"], [1.4, "vento"]] }),
  ...trecho("27-azeite", 20, 20),
  respiro(3.4, RE27[5].d, { k: 5, tr: "funde", som: [[0.3, "agua"]] }),
  ...trecho("27-azeite", 21, 21),
  fimDoCapitulo((t, d) => RE27[6].d(t, d), "Continua no capítulo 28"),
];
