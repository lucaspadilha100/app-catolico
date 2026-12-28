// partes: 39-respiros 39-efode 39-peitoral 39-tunica 39-entrega
const RE39 = PARTES["39-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 39.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.2, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 39", (t, d, x) => RE39[0].d(t, d, x)) },
  ...trecho("39-efode", 1, 5),
  respiro(4.0, RE39[1].d, { k: 1, tr: "luz", som: [[0.3, "vento"], [2.1, "risada"]] }),
  ...trecho("39-efode", 6, 7),
  ...trecho("39-peitoral", 8, 14),
  respiro(4.2, RE39[2].d, { k: 2, tr: "luz", som: [[0.4, "coro"], [1.6, "risada"]] }),
  ...trecho("39-peitoral", 15, 19),
  ...trecho("39-tunica", 20, 24),
  respiro(3.6, RE39[3].d, { k: 3, tr: "funde", som: [[0.4, "passos"], [2.0, "risada"]] }),
  ...trecho("39-tunica", 25, 30),
  ...trecho("39-tunica", 31, 31),
  respiro(4.0, RE39[4].d, { k: 4, tr: "luz", som: [[0.4, "vento"]] }),
  ...trecho("39-entrega", 32, 42),
  respiro(3.4, RE39[5].d, { k: 5, tr: "luz", som: [[0.6, "vento"], [1.6, "risada"]] }),
  ...trecho("39-entrega", 43, 43),
  fimDoCapitulo((t, d) => RE39[6].d(t, d), "Continua no capítulo 40"),
];
