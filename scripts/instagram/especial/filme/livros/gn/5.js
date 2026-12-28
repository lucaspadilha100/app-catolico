// partes: 5-respiros 5-pai 5-oficios 5-aguas 5-enoc 5-noe
const R5 = PARTES["5-respiros"], P5 = trecho("5-pai", 1, 5, { tr: "luz", musica: "sereno" });
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 5.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "risada"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 5", (t, d, x) => R5[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...P5,
  ...trecho("5-oficios", 6, 11, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R5[1].d, { k: 1, som: [[0.4, "vento"], [1, "passaros"]] }),
  ...trecho("5-oficios", 12, 14, { tr: "luz", musica: "caminho" }),
  ...trecho("5-aguas", 15, 20, { tr: "luz" }),
  respiro(2.8, R5[2].d, { k: 2, som: [[0.4, "vento"], [1, "passaros"]] }),
  ...trecho("5-enoc", 21, 24, { tr: "luz" }),
  respiro(3.2, R5[3].d, { k: 3, som: [[0.3, "coro"], [1.2, "passaros"]] }),
  ...trecho("5-noe", 25, 29, { tr: "luz" }),
  respiro(2.7, R5[4].d, { k: 4, som: [[0.3, "agua"], [0.9, "risada"], [1.6, "agua"]] }),
  ...trecho("5-noe", 30, 32, { tr: "luz" }),
  respiro(3, R5[5].d, { k: 5, som: [[0.4, "coro"], [1.2, "risada"]] }),
  fimDoCapitulo((t, d) => R5[5].d(t + 3, d + 3), "Continua no capítulo 6"),
];
planos.forEach((p) => { if (p.t === "e morreu.") p.pausa = 0.9; });
planos.find((p) => p.t === "porque o Senhor o levou.").pausa = 1;
