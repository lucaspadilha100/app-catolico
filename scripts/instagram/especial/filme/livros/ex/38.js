// partes: 38-respiros 38-altar 38-bacia 38-atrio 38-contas
const RE38 = PARTES["38-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 38.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "batida"], [1.0, "coro"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 38", (t, d, x) => RE38[0].d(t, d, x)) },
  ...trecho("38-altar", 1, 7),
  respiro(3.6, RE38[1].d, { k: 1, tr: "funde", som: [[0.4, "passaros"], [1.6, "agua"]] }),
  ...trecho("38-bacia", 8, 8),
  respiro(3.8, RE38[2].d, { k: 2, tr: "luz", som: [[0.4, "vento"], [1.6, "agua"]] }),
  respiro(3.8, RE38[3].d, { k: 3, tr: "funde", som: [[0.3, "agua"], [1.6, "risada"]] }),
  ...trecho("38-atrio", 9, 15),
  respiro(3.6, RE38[4].d, { k: 4, tr: "funde", som: [[0.4, "vento"], [2.0, "risada"]] }),
  ...trecho("38-atrio", 16, 20),
  respiro(4.2, RE38[5].d, { k: 5, tr: "luz", musica: "noite", som: [[0.3, "vento"], [1.4, "coro"]] }),
  ...trecho("38-contas", 21, 23),
  respiro(3.4, RE38[6].d, { k: 6, tr: "funde", som: [[0.6, "risada"], [1.8, "passos"]] }),
  ...trecho("38-contas", 24, 31),
  fimDoCapitulo((t, d) => RE38[7].d(t, d), "Continua no capítulo 39"),
];
