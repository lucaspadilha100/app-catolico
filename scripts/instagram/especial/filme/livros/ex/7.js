// partes: 7-respiros 7-envio 7-varas 7-rio 7-sede
const RE7 = PARTES["7-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 7.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "coro"], [1.2, "agua"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 7", (t, d, x) => RE7[0].d(t, d, x)) },
  ...trecho("7-envio", 1, 5, { tr: "luz", musica: "gloria" }),
  ...trecho("7-envio", 6, 7, { tr: "luz", musica: "caminho" }),
  respiro(3, RE7[1].d, { k: 1, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("7-envio", 8, 9, { tr: "luz", musica: "noite" }),
  ...trecho("7-varas", 10, 13, { tr: "luz", musica: "tenso" }),
  respiro(3.4, RE7[2].d, { k: 2, tr: "funde", musica: "sereno", som: [[0.4, "agua"], [1.4, "passos"]] }),
  ...trecho("7-rio", 14, 16, { tr: "luz" }),
  ...trecho("7-rio", 17, 19, { tr: "luz", musica: "gloria" }),
  ...trecho("7-rio", 20, 21, { tr: "luz", musica: "tenso" }),
  respiro(3.4, RE7[3].d, { k: 3, tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),
  ...trecho("7-sede", 22, 23, { tr: "luz" }),
  ...trecho("7-sede", 24, 25, { tr: "luz", musica: "sereno" }),
  respiro(3.2, RE7[4].d, { k: 4, tr: "funde", som: [[0.3, "passaros"]] }),
  ...trecho("7-sede", 26, 26, { tr: "luz", musica: "caminho" }),
  ...trecho("7-sede", 27, 29, { tr: "luz" }),
  respiro(3.6, RE7[5].d, { k: 5, tr: "funde", som: [[0.5, "agua"], [1.6, "agua"]] }),
  fimDoCapitulo((t, d) => RE7[5].d(t + 3.6, d + 3.6), "Continua no capítulo 8"),
];
