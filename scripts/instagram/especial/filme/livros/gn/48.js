// partes: 48-respiros 48-visita 48-filhos 48-abraco 48-bencao 48-protesto 48-adeus
const R48 = PARTES["48-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 48.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.2, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 48", (t, d, x) => R48[0].d(t, d, x)) },
  ...trecho("48-visita", 1, 1, { tr: "luz" }),
  respiro(2.8, R48[1].d, { k: 1, tr: "funde", som: [[0.3, "passos"], [1.2, "vento"]] }),
  ...trecho("48-visita", 2, 4, { tr: "luz" }),
  ...trecho("48-filhos", 5, 7, { tr: "luz" }),
  respiro(3, R48[2].d, { k: 2, tr: "funde", som: [[0.3, "passaros"], [1.4, "vento"]] }),
  ...trecho("48-abraco", 8, 10, { tr: "luz" }),
  respiro(2.8, R48[3].d, { k: 3, tr: "funde", som: [[0.4, "risada"]] }),
  ...trecho("48-abraco", 11, 12, { tr: "luz" }),
  ...trecho("48-bencao", 13, 16, { tr: "luz" }),
  ...trecho("48-protesto", 17, 19, { tr: "luz" }),
  ...trecho("48-adeus", 20, 20, { tr: "luz" }),
  respiro(2.8, R48[4].d, { k: 4, tr: "funde", som: [[0.4, "agua"], [1, "risada"]] }),
  ...trecho("48-adeus", 21, 22, { tr: "luz" }),
  respiro(3, R48[5].d, { k: 5, tr: "luz", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R48[5].d(t + 3, d + 3), "Continua no capítulo 49"),
];
