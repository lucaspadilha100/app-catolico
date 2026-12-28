// partes: 46-respiros 46-visao 46-viagem 46-lia 46-zelfa 46-raquel 46-abraco 46-pastores
const R46 = PARTES["46-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 46.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "coro"], [1.2, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 46", (t, d, x) => R46[0].d(t, d, x)) },
  ...trecho("46-visao", 1, 4, { tr: "luz" }),
  ...trecho("46-viagem", 5, 5, { tr: "luz" }),
  respiro(3, R46[1].d, { k: 1, tr: "funde", musica: "noite", som: [[0.4, "vento"], [1, "passos"]] }),
  ...trecho("46-viagem", 6, 7, { tr: "luz" }),
  ...trecho("46-lia", 8, 15, { tr: "luz" }),
  ...trecho("46-zelfa", 16, 18, { tr: "luz" }),
  respiro(2.8, R46[2].d, { k: 2, tr: "funde", som: [[0.3, "agua"], [1, "risada"]] }),
  ...trecho("46-raquel", 19, 25, { tr: "luz" }),
  ...trecho("46-abraco", 26, 30, { tr: "luz" }),
  respiro(3, R46[3].d, { k: 3, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("46-pastores", 31, 32, { tr: "luz" }),
  respiro(2.6, R46[4].d, { k: 4, tr: "funde", som: [[0.3, "agua"]] }),
  ...trecho("46-pastores", 33, 34, { tr: "luz" }),
  respiro(3, R46[5].d, { k: 5, tr: "luz", musica: "noite", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R46[5].d(t + 3, d + 3), "Continua no capítulo 47"),
];
