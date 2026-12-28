// partes: 9-respiros 9-gado 9-cinza 9-aviso 9-pedras 9-fim
const RE9 = PARTES["9-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 9.", limpo: 1, musica: "tenso", pausa: 1, som: [[0.3, "vento"], [1.4, "trovao"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 9", (t, d, x) => RE9[0].d(t, d, x)) },
  ...trecho("9-gado", 1, 5, { tr: "luz", musica: "caminho" }),
  ...trecho("9-gado", 6, 7, { tr: "luz", musica: "noite" }),
  respiro(3, RE9[1].d, { k: 1, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("9-cinza", 8, 12, { tr: "luz", musica: "tenso" }),
  respiro(3.4, RE9[2].d, { k: 2, tr: "funde", musica: "sereno", som: [[0.4, "agua"]] }),
  ...trecho("9-aviso", 13, 17, { tr: "luz", musica: "gloria" }),
  ...trecho("9-aviso", 18, 21, { tr: "luz", musica: "caminho" }),
  respiro(3.2, RE9[3].d, { k: 3, tr: "funde", musica: "noite", som: [[0.3, "vento"], [1.9, "trovao"]] }),
  ...trecho("9-pedras", 22, 25, { tr: "luz", musica: "tenso" }),
  ...trecho("9-pedras", 26, 26, { tr: "luz", musica: "sereno" }),
  respiro(3.4, RE9[4].d, { k: 4, tr: "funde", som: [[0.6, "trovao"]] }),
  ...trecho("9-fim", 27, 32, { tr: "luz", musica: "noite" }),
  ...trecho("9-fim", 33, 33, { tr: "luz", musica: "gloria" }),
  ...trecho("9-fim", 34, 35, { tr: "luz", musica: "tenso" }),
  respiro(3.6, RE9[5].d, { k: 5, tr: "funde", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => RE9[5].d(t + 3.6, d + 3.6), "Continua no capítulo 10"),
];
