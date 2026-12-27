// partes: 3-respiros 3-serpente 3-voz 3-promessa 3-saida
const R3 = PARTES["3-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 3.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 3", (t, d, x) => R3[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("3-serpente", 1, 3, { tr: "luz", musica: "tenso" }),
  respiro(2.8, R3[2].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("3-serpente", 4, 6, { tr: "luz" }),
  respiro(2.8, R3[1].d, { k: 2, musica: "noite", som: [[0.2, "vento"], [1, "trovao"]] }),
  ...trecho("3-voz", 7, 13, { tr: "luz" }),
  ...trecho("3-promessa", 14, 15, { tr: "luz", musica: "tenso" }),
  respiro(3, R3[3].d, { k: 3, som: [[0.4, "coro"]] }),
  ...trecho("3-promessa", 16, 17, { tr: "luz", musica: "sereno" }),
  respiro(2.7, R3[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("3-promessa", 18, 19, { tr: "luz" }),
  ...trecho("3-saida", 20, 24, { tr: "luz" }),
  respiro(2.8, R3[5].d, { k: 5, som: [[0.4, "coro"]] }),
  fimDoCapitulo((t, d) => R3[5].d(t + 2.8, d + 2.8), "Continua no capítulo 4"),
];
