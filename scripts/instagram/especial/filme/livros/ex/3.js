// partes: 3-respiros 3-sarca 3-envio 3-nome 3-sinais
const RE3 = PARTES["3-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 3.", limpo: 1, musica: "noite", pausa: 1, som: [[0.3, "coro"], [1.2, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 3", (t, d, x) => RE3[0].d(t, d, x)) },
  ...trecho("3-sarca", 1, 1, { tr: "luz", musica: "caminho" }),
  respiro(2.8, RE3[1].d, { k: 1, tr: "funde", som: [[0.4, "vento"], [1.3, "passos"]] }),
  ...trecho("3-sarca", 2, 3, { tr: "luz", musica: "gloria" }),
  respiro(3, RE3[2].d, { k: 2, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("3-sarca", 4, 5, { tr: "luz", musica: "sereno" }),
  respiro(3, RE3[3].d, { k: 3, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("3-sarca", 6, 6, { tr: "luz" }),
  ...trecho("3-envio", 7, 8, { tr: "luz", musica: "noite", ajustes: { 6: { musica: "sereno" } } }),
  respiro(3.2, RE3[4].d, { k: 4, tr: "funde", som: [[0.3, "passaros"]] }),
  ...trecho("3-envio", 9, 12, { tr: "luz", musica: "caminho" }),
  ...trecho("3-nome", 13, 15, { tr: "luz", musica: "gloria" }),
  ...trecho("3-nome", 16, 18, { tr: "luz", musica: "sereno" }),
  ...trecho("3-sinais", 19, 20, { tr: "luz", musica: "tenso" }),
  ...trecho("3-sinais", 21, 22, { tr: "luz", musica: "caminho" }),
  respiro(3.6, RE3[5].d, { k: 5, tr: "funde", musica: "gloria", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => RE3[5].d(t + 3.6, d + 3.6), "Continua no capítulo 4"),
];
