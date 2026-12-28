// partes: 32-respiros 32-anjos 32-medo 32-presentes 32-luta
const R32 = PARTES["32-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 32.", limpo: 1, musica: "noite", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 32", (t, d, x) => R32[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("32-anjos", 1, 3, { tr: "luz" }),
  respiro(2.8, R32[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("32-medo", 4, 13, { tr: "luz" }),
  respiro(2.8, R32[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("32-presentes", 14, 22, { tr: "luz" }),
  respiro(2.8, R32[3].d, { k: 3, som: [[0.3, "agua"]] }),
  ...trecho("32-luta", 23, 24, { tr: "luz" }),
  respiro(2.8, R32[4].d, { k: 4, som: [[0.3, "agua"]] }),
  ...trecho("32-luta", 25, 33, { tr: "luz" }),
  fimDoCapitulo((t, d) => R32[5].d(t + 3, d + 3), "Continua no capítulo 33"),
];
