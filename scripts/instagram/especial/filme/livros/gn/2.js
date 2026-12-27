// partes: 2-respiros 2-descanso 2-barro 2-rios 2-nomes 2-mulher
const R2 = PARTES["2-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 2.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.1, "passaros"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 2", (t, d, x) => R2[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("2-descanso", 1, 3, { tr: "luz", musica: "sereno" }),
  respiro(2.8, R2[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("2-barro", 4, 8, { tr: "luz", musica: "caminho" }),
  ...trecho("2-rios", 9, 10, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R2[2].d, { k: 2, som: [[0.2, "agua"]] }),
  ...trecho("2-rios", 11, 14, { tr: "luz" }),
  ...trecho("2-nomes", 15, 19, { tr: "luz", musica: "sereno" }),
  respiro(2.8, R2[3].d, { k: 3, som: [[0.3, "risada"]] }),
  ...trecho("2-nomes", 20, 20, { tr: "luz" }),
  respiro(2.8, R2[4].d, { k: 4, som: [[0.4, "vento"]] }),
  ...trecho("2-mulher", 21, 23, { tr: "luz", musica: "noite" }),
  respiro(2.8, R2[5].d, { k: 5, som: [[0.3, "passaros"]] }),
  ...trecho("2-mulher", 24, 25, { tr: "luz", musica: "caminho" }),
  fimDoCapitulo((t, d) => PARTES["2-mulher"].at(-1).d(t + 2, d + 2), "Continua no capítulo 3"),
];
