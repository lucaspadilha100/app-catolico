// partes: 1-respiros 1-luz 1-ceu 1-terra 1-luzeiros 1-mar 1-bichos 1-homem
const R1 = PARTES["1-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 1.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.1, "passaros"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 1", (t, d, x) => R1[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("1-luz", 1, 5, { tr: "luz", musica: "noite" }),
  respiro(2.8, R1[1].d, { k: 1, som: [[0.3, "agua"]] }),
  ...trecho("1-ceu", 6, 8, { tr: "luz" }),
  respiro(2.6, R1[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("1-terra", 9, 13, { tr: "luz" }),
  respiro(3, R1[3].d, { k: 3, som: [[0.3, "vento"], [1, "estouro"]] }),
  ...trecho("1-luzeiros", 14, 19, { tr: "luz" }),
  respiro(3, R1[4].d, { k: 4, som: [[0.4, "vento"]] }),
  ...trecho("1-mar", 20, 23, { tr: "luz" }),
  respiro(3, R1[5].d, { k: 5, som: [[0.2, "passaros"], [1.2, "passaros"]] }),
  ...trecho("1-bichos", 24, 25, { tr: "luz" }),
  ...trecho("1-homem", 26, 31, { tr: "luz" }),
  fimDoCapitulo((t, d) => PARTES["1-homem"].at(-1).d(t + 2.4, d + 2.4), "Continua no capítulo 2"),
];
