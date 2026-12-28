// partes: 43-respiros 43-casa 43-egito 43-banquete
const R43 = PARTES["43-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 43.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 43", (t, d, x) => R43[0].d(t, d, x)) },
  ...trecho("43-casa", 1, 1, { tr: "luz" }),
  ...trecho("43-casa", 2, 5, { tr: "funde" }),
  respiro(2.6, R43[1].d, { k: 1, tr: "funde", som: [[0.6, "vento"]] }),
  ...trecho("43-casa", 6, 13, { tr: "luz" }),
  respiro(3, R43[2].d, { k: 2, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("43-casa", 14, 14, { tr: "luz" }),
  ...trecho("43-egito", 15, 15, { tr: "luz" }).slice(0, 2),
  respiro(2.8, R43[3].d, { k: 3, tr: "luz", som: [[0.2, "passos"], [1, "vento"]] }),
  ...trecho("43-egito", 15, 15, { tr: "luz" }).slice(2),
  ...trecho("43-egito", 16, 23, { tr: "luz" }),
  respiro(2.6, R43[4].d, { k: 4, som: [[0.4, "risada"]] }),
  ...trecho("43-egito", 24, 25, { tr: "luz" }),
  ...trecho("43-banquete", 26, 30, { tr: "luz" }),
  respiro(3, R43[5].d, { k: 5, tr: "funde", som: [[0.5, "vento"]] }),
  ...trecho("43-banquete", 31, 34, { tr: "funde" }),
  respiro(2.6, R43[6].d, { k: 6, tr: "luz", som: [[0.6, "risada"]] }),
  respiro(2.8, R43[7].d, { k: 7, tr: "luz", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R43[7].d(t + 3, d + 3), "Continua no capítulo 44"),
];
