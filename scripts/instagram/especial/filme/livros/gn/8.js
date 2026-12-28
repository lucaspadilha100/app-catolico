// partes: 8-respiros 8-vento 8-pomba 8-terra 8-altar
const R8 = PARTES["8-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 8.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.2, "agua"], [1.9, "passaros"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 8", (t, d) => R8[0].d(t, d)) },
  ...trecho("8-vento", 1, 5, { tr: "luz" }),
  respiro(2.8, R8[1].d, { k: 1, som: [[0.3, "agua"], [1.4, "vento"]] }),
  ...trecho("8-pomba", 6, 9, { tr: "luz" }),
  respiro(2.8, R8[2].d, { k: 2, som: [[0.3, "passaros"], [1.3, "risada"]] }),
  ...trecho("8-pomba", 10, 12, { tr: "luz" }),
  ...trecho("8-terra", 13, 19, { tr: "luz" }),
  respiro(2.8, R8[3].d, { k: 3, som: [[0.3, "passaros"], [1.2, "passos"]] }),
  ...trecho("8-altar", 20, 20, { tr: "luz" }),
  respiro(3, R8[4].d, { k: 4, som: [[0.3, "coro"], [1.6, "vento"]] }),
  ...trecho("8-altar", 21, 22, { tr: "luz" }),
  fimDoCapitulo((t, d) => R8[0].d(t + 3, d + 3), "Continua no capítulo 9"),
];
