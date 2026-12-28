// partes: 49-respiros 49-chama 49-juda 49-terra 49-jose 49-lobo 49-gruta
const R49 = PARTES["49-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 49.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "coro"], [1.2, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 49", (t, d, x) => R49[0].d(t, d, x)) },
  ...trecho("49-chama", 1, 7, { tr: "luz" }),
  respiro(2.8, R49[1].d, { k: 1, tr: "funde", som: [[0.3, "passaros"], [1.4, "vento"]] }),
  ...trecho("49-juda", 8, 10, { tr: "luz" }),
  respiro(3, R49[2].d, { k: 2, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("49-juda", 11, 12, { tr: "luz" }),
  ...trecho("49-terra", 13, 21, { tr: "luz" }),
  respiro(2.8, R49[4].d, { k: 3, tr: "funde", som: [[0.3, "agua"], [1.4, "passaros"]] }),
  ...trecho("49-jose", 22, 26, { tr: "luz" }),
  ...trecho("49-lobo", 27, 28, { tr: "luz" }),
  respiro(2.8, R49[3].d, { k: 4, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("49-gruta", 29, 33, { tr: "luz" }),
  respiro(3, R49[5].d, { k: 5, tr: "funde", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R49[5].d(t + 3, d + 3), "Continua no capítulo 50"),
];
