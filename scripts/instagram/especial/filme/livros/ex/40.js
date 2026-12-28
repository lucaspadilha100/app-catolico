// partes: 40-respiros 40-ordem 40-morada 40-santo 40-atrio 40-gloria
const RE40 = PARTES["40-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 40.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.2, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 40", (t, d, x) => RE40[0].d(t, d, x)) },
  ...trecho("40-ordem", 1, 15),
  ...trecho("40-morada", 16, 21),
  respiro(3.2, RE40[1].d, { k: 1, tr: "luz", som: [[0.3, "coro"], [1.8, "coro"]] }),
  ...trecho("40-santo", 22, 27),
  respiro(3.4, RE40[2].d, { k: 2, tr: "luz", som: [[0.4, "vento"], [2.2, "risada"]] }),
  ...trecho("40-atrio", 28, 33),
  respiro(3.2, RE40[3].d, { k: 3, tr: "luz", musica: "sereno", som: [[0.3, "vento"], [1.8, "vento"]] }),
  ...trecho("40-gloria", 34, 34),
  respiro(4.8, RE40[4].d, { k: 4, tr: "luz", som: [[0.2, "coro"], [1.8, "coro"], [3.2, "coro"]] }),
  ...trecho("40-gloria", 35, 38),
  respiro(4, RE40[5].d, { k: 5, tr: "luz", som: [[0.3, "passos"], [1.2, "passos"], [2.0, "vento"], [2.6, "coro"]] }),
  respiro(3, RE40[6].d, { k: 6, tr: "funde", som: [[0.3, "coro"], [1.6, "vento"]] }),
  fimDoCapitulo((t, d) => RE40[6].d(t + 3, d + 3), "Fim do Livro do Êxodo"),
];
