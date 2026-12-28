// partes: 15-respiros 15-cantico 15-direita 15-povos 15-maria 15-mara 15-elim
const RE15 = PARTES["15-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 15.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "batida"], [1, "batida"], [1.7, "batida"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 15", (t, d, x) => RE15[0].d(t, d, x)) },
  ...trecho("15-cantico", 1, 3, { tr: "luz" }),
  ...trecho("15-cantico", 4, 5, { tr: "luz", musica: "sereno" }),
  respiro(4, RE15[1].d, { k: 1, tr: "funde", som: [[0.4, "agua"], [1.4, "agua"], [2.4, "passaros"]] }),
  ...trecho("15-direita", 6, 8, { tr: "luz", musica: "gloria" }),
  ...trecho("15-direita", 9, 10, { tr: "luz", musica: "tenso" }),
  ...trecho("15-direita", 11, 12, { tr: "luz", musica: "gloria" }),
  respiro(4, RE15[2].d, { k: 2, tr: "funde", som: [[0.3, "passos"], [1.3, "coro"], [2.6, "passos"]] }),
  ...trecho("15-povos", 13, 16, { tr: "luz", musica: "caminho" }),
  ...trecho("15-povos", 17, 18, { tr: "luz", musica: "gloria" }),
  ...trecho("15-maria", 19, 19, { tr: "luz", musica: "noite" }),
  ...trecho("15-maria", 20, 21, { tr: "luz", musica: "gloria" }),
  respiro(4.6, RE15[3].d, { k: 3, tr: "funde", som: [[0.3, "batida"], [1, "batida"], [1.7, "batida"], [2.4, "coro"], [3.4, "batida"]] }),
  ...trecho("15-mara", 22, 24, { tr: "luz", musica: "caminho" }),
  ...trecho("15-mara", 25, 25, { tr: "luz", musica: "sereno" }),
  respiro(4, RE15[4].d, { k: 4, tr: "funde", som: [[0.3, "agua"], [1.4, "risada"], [2.4, "agua"]] }),
  ...trecho("15-elim", 26, 27, { tr: "luz", musica: "sereno" }),
  respiro(4, RE15[5].d, { k: 5, tr: "funde", som: [[0.4, "agua"], [1.8, "vento"]] }),
  fimDoCapitulo((t, d) => RE15[5].d(t + 4, d + 4), "Continua no capítulo 16"),
];
