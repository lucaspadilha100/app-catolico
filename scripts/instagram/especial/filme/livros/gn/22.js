// partes: 22-respiros 22-chamado 22-subida 22-anjo 22-promessa 22-nomes
const R22 = PARTES["22-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 22.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 22", (t, d, x) => R22[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("22-chamado", 1, 2, { tr: "luz" }),
  respiro(2.7, R22[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("22-chamado", 3, 5, { tr: "luz" }),
  ...trecho("22-subida", 6, 6, { tr: "luz" }),
  respiro(3, R22[2].d, { k: 2, som: [[0.2, "passos"], [1.3, "passos"]] }),
  ...trecho("22-subida", 7, 10, { tr: "luz" }),
  ...trecho("22-anjo", 11, 12, { tr: "luz" }),
  respiro(3.9, R22[3].d, { k: 3, som: [[0.3, "coro"]] }),
  ...trecho("22-anjo", 13, 15, { tr: "luz" }),
  ...trecho("22-promessa", 16, 19, { tr: "luz" }),
  respiro(2.7, R22[4].d, { k: 4, som: [[0.4, "risada"]] }),
  ...trecho("22-promessa", 20, 20, { tr: "luz" }),
  ...trecho("22-nomes", 21, 24, { tr: "luz" }),
  respiro(2.9, R22[5].d, { k: 5, musica: "gloria", som: [[0.3, "coro"]] }),
  fimDoCapitulo((t, d) => R22[5].d(t + 2.9, d + 2.9), "Continua no capítulo 23"),
];
