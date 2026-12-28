// partes: 26-respiros 26-cortinas 26-cabra 26-tabuas 26-travessas 26-veu
const RE26 = PARTES["26-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 26.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.0, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 26", (t, d, x) => RE26[0].d(t, d, x)) },
  ...trecho("26-cortinas", 1, 6),
  respiro(3.8, RE26[1].d, { k: 1, tr: "funde", som: [[0.4, "vento"], [1.6, "risada"]] }),
  ...trecho("26-cabra", 7, 14),
  ...trecho("26-tabuas", 15, 19),
  respiro(3.6, RE26[2].d, { k: 2, tr: "funde", som: [[0.4, "risada"], [1.8, "passos"]] }),
  ...trecho("26-tabuas", 20, 25),
  respiro(3.6, RE26[3].d, { k: 3, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("26-travessas", 26, 30),
  respiro(4, RE26[4].d, { k: 4, tr: "luz", som: [[0.3, "coro"]] }),
  ...trecho("26-veu", 31, 35),
  respiro(4, RE26[5].d, { k: 5, tr: "luz", som: [[0.3, "coro"]] }),
  ...trecho("26-veu", 36, 37),
  fimDoCapitulo((t, d) => RE26[6].d(t, d), "Continua no capítulo 27"),
];
