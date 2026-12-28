// partes: 33-respiros 33-encontro 33-familia 33-caminho 33-tendas
const R33 = PARTES["33-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 33.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 33", (t, d, x) => R33[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("33-encontro", 1, 4, { tr: "luz" }),
  respiro(3, R33[1].d, { k: 1, som: [[0.3, "coro"], [1, "passaros"]] }),
  ...trecho("33-familia", 5, 11, { tr: "luz" }),
  respiro(2.6, R33[2].d, { k: 2, som: [[0.5, "risada"]] }),
  ...trecho("33-caminho", 12, 16, { tr: "luz" }),
  respiro(2.8, R33[3].d, { k: 3, som: [[0.3, "passos"]] }),
  ...trecho("33-tendas", 17, 18, { tr: "luz" }),
  respiro(2.6, R33[4].d, { k: 4, som: [[0.4, "vento"]] }),
  ...trecho("33-tendas", 19, 20, { tr: "luz" }),
  fimDoCapitulo((t, d) => R33[5].d(t + 3, d + 3), "Continua no capítulo 34"),
];
