// partes: 32-respiros 32-bezerro 32-suplica 32-tabuas 32-aarao 32-livro
const RE32 = PARTES["32-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 32.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "vento"], [1.0, "coro"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 32", (t, d, x) => RE32[0].d(t, d, x)) },
  ...trecho("32-bezerro", 1, 1),
  respiro(3.6, RE32[1].d, { k: 1, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("32-bezerro", 2, 6),
  ...trecho("32-suplica", 7, 14),
  respiro(3.8, RE32[2].d, { k: 2, tr: "funde", som: [[0.4, "vento"], [1.4, "coro"]] }),
  ...trecho("32-tabuas", 15, 16),
  respiro(3.6, RE32[3].d, { k: 3, tr: "funde", som: [[0.3, "passos"], [1.5, "passos"]] }),
  ...trecho("32-tabuas", 17, 19),
  respiro(4.2, RE32[4].d, { k: 4, tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),
  ...trecho("32-tabuas", 20, 20),
  respiro(3.6, RE32[5].d, { k: 5, tr: "funde", som: [[0.3, "agua"]] }),
  ...trecho("32-aarao", 21, 28),
  respiro(4.4, RE32[6].d, { k: 6, tr: "funde", som: [[0.5, "vento"]] }),
  ...trecho("32-aarao", 29, 29),
  ...trecho("32-livro", 30, 32),
  respiro(4.4, RE32[7].d, { k: 7, tr: "luz", som: [[0.4, "coro"]] }),
  ...trecho("32-livro", 33, 35),
  fimDoCapitulo((t, d) => RE32[8].d(t, d), "Continua no capítulo 33"),
];
