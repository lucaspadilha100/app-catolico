// partes: 2-respiros 2-cesto 2-fuga 2-poco 2-clamor
const RE2 = PARTES["2-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 2.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "agua"], [1.2, "passaros"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 2", (t, d, x) => RE2[0].d(t, d, x)) },
  ...trecho("2-cesto", 1, 4, { tr: "luz" }),
  respiro(3.2, RE2[1].d, { k: 1, tr: "funde", som: [[0.3, "agua"], [1.4, "passaros"]] }),
  ...trecho("2-cesto", 5, 10, { tr: "luz", musica: "caminho" }),
  respiro(2.8, RE2[2].d, { k: 2, tr: "funde" }),
  ...trecho("2-fuga", 11, 15, { tr: "luz", musica: "tenso" }),
  respiro(3.2, RE2[3].d, { k: 3, tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),
  ...trecho("2-poco", 16, 20, { tr: "luz", musica: "caminho" }),
  ...trecho("2-poco", 21, 22, { tr: "luz", musica: "sereno" }),
  respiro(3, RE2[4].d, { k: 4, tr: "funde", som: [[0.3, "passos"]] }),
  ...trecho("2-clamor", 23, 25, { tr: "luz", musica: "noite", ajustes: { 8: { musica: "gloria" } } }),
  respiro(3.4, RE2[5].d, { k: 5, tr: "funde", som: [[0.4, "vento"], [1.4, "passaros"]] }),
  fimDoCapitulo((t, d) => RE2[5].d(t + 3.4, d + 3.4), "Continua no capítulo 3"),
];
