// partes: 6-respiros 6-tempo 6-noe 6-arca 6-alianca
const R6 = PARTES["6-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 6.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "risada"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 6", (t, d, x) => R6[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("6-tempo", 1, 7, { tr: "luz", musica: "caminho" }),
  ...trecho("6-noe", 8, 13, { tr: "luz", musica: "gloria" }),
  ...trecho("6-arca", 14, 14, { tr: "luz", musica: "gloria" }),
  respiro(2.8, R6[1].d, { k: 1, som: [[0.3, "batida"], [0.9, "batida"], [1.5, "risada"], [2.1, "batida"]] }),
  ...trecho("6-arca", 15, 16, { tr: "luz" }),
  respiro(2.8, R6[2].d, { k: 2, som: [[0.3, "passos"], [1, "batida"], [1.6, "risada"]] }),
  ...trecho("6-alianca", 17, 20, { tr: "luz" }),
  respiro(3, R6[3].d, { k: 3, som: [[0.3, "passos"], [1, "passos"], [1.8, "passaros"]] }),
  ...trecho("6-alianca", 21, 22, { tr: "luz" }),
  respiro(3.2, R6[4].d, { k: 4, som: [[0.4, "coro"], [1.6, "vento"]] }),
  fimDoCapitulo((t, d) => R6[4].d(t + 3, d + 3), "Continua no capítulo 7"),
];
const mudo6 = (t, p) => { const x = planos.find((q) => q.t === t); if (x) x.pausa = p; };
mudo6("porque me pesa tê-los criado.”", 0.9);
mudo6("diante do Senhor.", 0.8);
