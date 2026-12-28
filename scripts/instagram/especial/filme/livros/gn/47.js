// partes: 47-respiros 47-farao 47-jaco 47-fome 47-terras 47-sementes 47-juramento
const R47 = PARTES["47-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 47.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "coro"], [1.2, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 47", (t, d, x) => R47[0].d(t, d, x)) },
  ...trecho("47-farao", 1, 6, { tr: "luz" }),
  ...trecho("47-jaco", 7, 10, { tr: "luz" }),
  respiro(2.8, R47[1].d, { k: 1, tr: "funde", som: [[0.3, "passos"], [1.2, "passaros"]] }),
  ...trecho("47-jaco", 11, 12, { tr: "luz" }),
  ...trecho("47-fome", 13, 17, { tr: "luz" }),
  respiro(2.8, R47[2].d, { k: 2, tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),
  ...trecho("47-terras", 18, 22, { tr: "luz" }),
  ...trecho("47-sementes", 23, 25, { tr: "luz" }),
  respiro(3, R47[3].d, { k: 3, tr: "funde", som: [[0.3, "vento"], [1.2, "risada"]] }),
  ...trecho("47-sementes", 26, 26, { tr: "luz" }),
  ...trecho("47-juramento", 27, 28, { tr: "luz" }),
  respiro(2.8, R47[4].d, { k: 4, tr: "funde", som: [[0.4, "agua"], [1, "risada"]] }),
  ...trecho("47-juramento", 29, 31, { tr: "luz" }),
  respiro(3, R47[5].d, { k: 5, tr: "luz", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R47[5].d(t + 3, d + 3), "Continua no capítulo 48"),
];
