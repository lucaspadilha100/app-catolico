// partes: 22-respiros 22-ladrao 22-serio 22-coracao
const RE22 = PARTES["22-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 22.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "passaros"], [1.2, "risada"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 22", (t, d, x) => RE22[0].d(t, d, x)) },
  ...trecho("22-ladrao", 1, 4, { tr: "luz" }),
  respiro(3.6, RE22[1].d, { k: 1, tr: "funde", som: [[0.4, "risada"], [1.2, "passos"]] }),
  ...trecho("22-ladrao", 5, 6, { tr: "luz" }),
  respiro(3.4, RE22[2].d, { k: 2, tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),
  ...trecho("22-ladrao", 7, 8, { tr: "luz" }),
  respiro(3.6, RE22[3].d, { k: 3, tr: "funde", musica: "caminho", som: [[0.5, "risada"]] }),
  ...trecho("22-ladrao", 9, 12, { tr: "luz" }),
  respiro(3.4, RE22[4].d, { k: 4, tr: "funde", som: [[0.3, "passos"]] }),
  ...trecho("22-ladrao", 13, 14, { tr: "luz" }),
  respiro(3.4, RE22[5].d, { k: 5, tr: "funde", som: [[0.5, "risada"]] }),
  ...trecho("22-serio", 15, 19, { tr: "luz" }),
  respiro(3.8, RE22[6].d, { k: 6, tr: "funde", som: [[0.3, "passaros"]] }),
  ...trecho("22-coracao", 20, 21, { tr: "luz" }),
  respiro(4, RE22[7].d, { k: 7, tr: "funde", som: [[0.3, "passos"], [1.2, "coro"]] }),
  ...trecho("22-coracao", 22, 26, { tr: "luz" }),
  respiro(3.8, RE22[8].d, { k: 8, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("22-coracao", 27, 30, { tr: "luz" }),
  fimDoCapitulo((t, d) => RE22[9].d(t, d), "Continua no capítulo 23"),
];
