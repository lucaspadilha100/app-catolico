// partes: 36-respiros 36-demais 36-cortinas 36-cobertas 36-tabuas 36-travessas 36-veus
const RE36 = PARTES["36-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 36.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "batida"], [0.8, "batida"], [1.3, "coro"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 36", (t, d, x) => RE36[0].d(t, d, x)) },
  ...trecho("36-demais", 1, 7),
  respiro(3.6, RE36[1].d, { k: 1, tr: "funde", musica: "sereno", som: [[0.5, "risada"]] }),
  ...trecho("36-cortinas", 8, 13),
  ...trecho("36-cobertas", 14, 16),
  respiro(3.6, RE36[2].d, { k: 2, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("36-cobertas", 17, 19),
  ...trecho("36-tabuas", 20, 24),
  respiro(3.6, RE36[3].d, { k: 3, tr: "funde", som: [[0.5, "agua"], [1.4, "risada"]] }),
  ...trecho("36-tabuas", 25, 30),
  ...trecho("36-travessas", 31, 34),
  respiro(4.2, RE36[4].d, { k: 4, tr: "funde", som: [[0.3, "papel"], [1.0, "papel"], [1.7, "papel"], [2.6, "risada"]] }),
  ...trecho("36-veus", 35, 38),
  fimDoCapitulo((t, d) => RE36[5].d(t, d), "Continua no capítulo 37"),
];
