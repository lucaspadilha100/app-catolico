// partes: 11-respiros 11-torre 11-linguas 11-geracoes 11-ur 11-mapa 11-hara
// Gênesis 11: a torre de Babel, as gerações de Sem e a partida de Ur
const R11 = PARTES["11-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 11.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "vento"], [1.4, "batida"], [2, "batida"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 11", (t, d) => R11[0].d(t, d)) },
  ...trecho("11-torre", 1, 3, { tr: "luz" }),
  respiro(3, R11[1].d, { k: 1, som: [[0.4, "batida"], [1.1, "batida"], [2, "risada"]] }),
  ...trecho("11-torre", 4, 4, { tr: "luz" }),
  ...trecho("11-linguas", 5, 6),
  respiro(2.8, R11[2].d, { k: 2, som: [[0.4, "passos"], [1.2, "risada"]] }),
  ...trecho("11-linguas", 7, 7, { tr: "luz" }),
  respiro(3, R11[3].d, { k: 3, som: [[0.1, "estouro"], [1.1, "estouro"], [2.1, "risada"]] }),
  ...trecho("11-linguas", 8, 8, { tr: "luz" }),
  respiro(2.6, R11[4].d, { k: 4, som: [[0.3, "passaros"], [1.3, "passaros"]] }),
  ...trecho("11-linguas", 9, 9, { tr: "luz" }),
  ...trecho("11-geracoes", 10, 17),
  respiro(2.8, R11[5].d, { k: 5, som: [[0.3, "passos"], [1.8, "risada"]] }),
  ...trecho("11-geracoes", 18, 25),
  respiro(3, R11[6].d, { k: 6, som: [[0.3, "coro"], [1.2, "vento"]] }),
  ...trecho("11-ur", 26, 29, { tr: "luz" }),
  ...trecho("11-ur", 30, 31),
  ...trecho("11-mapa", 31, 31),
  ...trecho("11-hara", 31, 32),
  fimDoCapitulo((t, d) => R11[6].d(t + 3, d + 3), "Continua no capítulo 12"),
];
