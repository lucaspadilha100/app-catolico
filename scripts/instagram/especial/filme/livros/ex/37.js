// partes: 37-respiros 37-arca 37-oraculo 37-mesa 37-candelabro 37-perfume
const RE37 = PARTES["37-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 37.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.2, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 37", (t, d, x) => RE37[0].d(t, d, x)) },
  ...trecho("37-arca", 1, 5),
  respiro(4.0, RE37[1].d, { k: 1, tr: "funde", musica: "noite", som: [[0.3, "vento"], [1.4, "papel"]] }),
  ...trecho("37-oraculo", 6, 9),
  respiro(4.4, RE37[2].d, { k: 2, tr: "luz", som: [[0.3, "coro"], [1.6, "vento"]] }),
  ...trecho("37-mesa", 10, 16),
  respiro(3.8, RE37[3].d, { k: 3, tr: "funde", som: [[0.5, "batida"], [1.4, "batida"], [2.4, "risada"]] }),
  ...trecho("37-candelabro", 17, 24),
  respiro(4.6, RE37[4].d, { k: 4, tr: "funde", musica: "sereno", som: [[0.4, "vento"], [1.6, "coro"]] }),
  ...trecho("37-perfume", 25, 28),
  respiro(3.6, RE37[5].d, { k: 5, tr: "funde", som: [[0.3, "passaros"], [1.0, "passos"], [1.8, "passos"]] }),
  ...trecho("37-perfume", 29, 29),
  fimDoCapitulo((t, d) => RE37[6].d(t, d), "Continua no capítulo 38"),
];
