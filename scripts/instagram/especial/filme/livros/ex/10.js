// partes: 10-respiros 10-aviso 10-corte 10-nuvem 10-vento 10-trevas 10-ruptura
const RE10 = PARTES["10-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 10.", limpo: 1, musica: "tenso", pausa: 1, som: [[0.3, "vento"], [1.4, "sombra"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 10", (t, d, x) => RE10[0].d(t, d, x)) },
  ...trecho("10-aviso", 1, 2, { tr: "luz", musica: "sereno" }),
  ...trecho("10-aviso", 3, 6, { tr: "luz", musica: "tenso" }),
  respiro(3.4, RE10[1].d, { k: 1, tr: "funde", musica: "sereno", som: [[0.4, "agua"]] }),
  ...trecho("10-corte", 7, 11, { tr: "luz", musica: "caminho" }),
  ...trecho("10-nuvem", 12, 15, { tr: "luz", musica: "tenso" }),
  respiro(3.6, RE10[2].d, { k: 2, tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),
  ...trecho("10-vento", 16, 18, { tr: "luz" }),
  ...trecho("10-vento", 19, 19, { tr: "luz", musica: "gloria" }),
  respiro(3.4, RE10[3].d, { k: 3, tr: "funde", som: [[0.3, "agua"], [1.2, "passaros"]] }),
  ...trecho("10-vento", 20, 20, { tr: "luz", musica: "tenso" }),
  ...trecho("10-trevas", 21, 23, { tr: "luz", musica: "noite" }),
  respiro(3.6, RE10[4].d, { k: 4, tr: "funde", musica: "sereno", som: [[0.5, "vento"]] }),
  ...trecho("10-ruptura", 24, 29, { tr: "luz", musica: "tenso" }),
  respiro(3.6, RE10[5].d, { k: 5, tr: "funde", musica: "noite", som: [[0.4, "passos"]] }),
  fimDoCapitulo((t, d) => RE10[5].d(t + 3.6, d + 3.6), "Continua no capítulo 11"),
];
