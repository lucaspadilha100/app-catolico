// partes: 13-respiros 13-volta 13-separa 13-promessa
const R13 = PARTES["13-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 13.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 13", (t, d, x) => R13[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("13-volta", 1, 4, { tr: "luz" }),
  respiro(2.8, R13[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("13-separa", 5, 6, { tr: "luz" }),
  respiro(2.7, R13[2].d, { k: 2, som: [[0.2, "passos"], [1, "risada"]] }),
  ...trecho("13-separa", 7, 9, { tr: "luz" }),
  ...trecho("13-separa", 10, 10, { tr: "luz" }),
  respiro(2.7, R13[3].d, { k: 3, som: [[0.3, "agua"], [1.1, "passaros"]] }),
  ...trecho("13-separa", 11, 13, { tr: "luz" }),
  ...trecho("13-promessa", 14, 17, { tr: "luz" }),
  ...trecho("13-promessa", 18, 18, { tr: "luz" }),
  respiro(2.9, R13[4].d, { k: 4, som: [[0.3, "vento"], [1, "coro"]] }),
  fimDoCapitulo((t, d) => R13[4].d(t + 2.9, d + 2.9), "Continua no capítulo 14"),
];
