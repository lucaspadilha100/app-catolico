// partes: 17-respiros 17-rocha 17-bracos
const RE17 = PARTES["17-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 17.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "vento"], [1.2, "coro"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 17", (t, d, x) => RE17[0].d(t, d, x)) },
  ...trecho("17-rocha", 1, 2, { tr: "luz", musica: "caminho" }),
  respiro(3.8, RE17[1].d, { k: 1, tr: "funde", som: [[0.4, "vento"], [1.8, "papel"]] }),
  ...trecho("17-rocha", 3, 4, { tr: "luz", musica: "tenso" }),
  ...trecho("17-rocha", 5, 6, { tr: "luz", musica: "sereno" }),
  respiro(4.8, RE17[2].d, { k: 2, tr: "funde", som: [[0.2, "agua"], [0.8, "risada"], [1.8, "agua"], [2.8, "risada"], [3.6, "agua"]] }),
  respiro(4, RE17[3].d, { k: 3, tr: "funde", som: [[0.4, "agua"], [2.0, "agua"], [2.8, "risada"]] }),
  ...trecho("17-rocha", 7, 7, { tr: "luz", musica: "sereno" }),
  ...trecho("17-bracos", 8, 11, { tr: "luz", musica: "tenso" }),
  ...trecho("17-bracos", 12, 12, { tr: "luz" }),
  respiro(4.6, RE17[4].d, { k: 4, tr: "funde", som: [[0.4, "vento"], [1.4, "coro"], [3, "vento"]] }),
  ...trecho("17-bracos", 13, 13, { tr: "luz" }),
  respiro(4, RE17[5].d, { k: 5, tr: "funde", som: [[0.4, "vento"], [1.6, "agua"]] }),
  ...trecho("17-bracos", 14, 16, { tr: "luz", musica: "sereno" }),
  respiro(4, RE17[6].d, { k: 6, tr: "funde", som: [[0.4, "vento"], [1.6, "coro"]] }),
  fimDoCapitulo((t, d) => RE17[6].d(t + 4, d + 4), "Continua no capítulo 18"),
];
