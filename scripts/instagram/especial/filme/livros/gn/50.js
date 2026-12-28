// partes: 50-respiros 50-luto 50-cortejo 50-perdao 50-promessa
const R50 = PARTES["50-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 50.", limpo: 1, musica: "noite", pausa: 1, som: [[0.3, "coro"], [1.2, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 50", (t, d, x) => R50[0].d(t, d, x)) },
  ...trecho("50-luto", 1, 6, { tr: "luz" }),
  ...trecho("50-cortejo", 7, 9, { tr: "luz" }),
  respiro(2.8, R50[1].d, { k: 1, tr: "funde", som: [[0.3, "agua"], [1.4, "passaros"]] }),
  ...trecho("50-cortejo", 10, 14, { tr: "luz" }),
  respiro(2.8, R50[2].d, { k: 2, tr: "funde", som: [[0.4, "passaros"]] }),
  ...trecho("50-perdao", 15, 21, { tr: "luz" }),
  respiro(3, R50[3].d, { k: 3, tr: "funde", som: [[0.4, "vento"], [1.4, "passaros"]] }),
  ...trecho("50-promessa", 22, 26, { tr: "luz" }),
  respiro(3, R50[4].d, { k: 4, tr: "funde", musica: "gloria", som: [[0.3, "coro"], [1.4, "passaros"]] }),
  fimDoCapitulo((t, d) => R50[4].d(t + 3, d + 3), "Fim do Livro do Gênesis"),
];
