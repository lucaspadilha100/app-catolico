// partes: 33-respiros 33-ordem 33-tenda 33-amigo 33-gloria
const RE33 = PARTES["33-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 33.", limpo: 1, musica: "sereno", pausa: 1, som: [[0.3, "vento"], [1.0, "coro"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 33", (t, d, x) => RE33[0].d(t, d, x)) },
  ...trecho("33-ordem", 1, 4),
  respiro(3.8, RE33[1].d, { k: 1, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("33-ordem", 5, 6),
  ...trecho("33-tenda", 7, 7),
  respiro(3.8, RE33[2].d, { k: 2, tr: "funde", som: [[0.3, "vento"], [1.2, "passaros"]] }),
  ...trecho("33-tenda", 8, 10),
  respiro(4, RE33[3].d, { k: 3, tr: "funde", som: [[0.4, "coro"]] }),
  ...trecho("33-tenda", 11, 11),
  ...trecho("33-amigo", 12, 14),
  respiro(3.6, RE33[4].d, { k: 4, tr: "funde", som: [[0.3, "passos"], [1.2, "passos"]] }),
  ...trecho("33-amigo", 15, 17),
  respiro(3.6, RE33[5].d, { k: 5, tr: "funde", som: [[0.3, "vento"], [1.0, "passos"]] }),
  ...trecho("33-gloria", 18, 22),
  respiro(4.4, RE33[6].d, { k: 6, tr: "luz", som: [[0.3, "vento"], [1.2, "coro"]] }),
  ...trecho("33-gloria", 23, 23),
  fimDoCapitulo((t, d) => RE33[7].d(t, d), "Continua no capítulo 34"),
];
