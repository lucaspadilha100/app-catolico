// partes: 11-respiros 11-graca 11-noite 11-fim
const RE11 = PARTES["11-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 11.", limpo: 1, musica: "noite", pausa: 1, som: [[0.3, "vento"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 11", (t, d, x) => RE11[0].d(t, d, x)) },
  ...trecho("11-graca", 1, 1, { tr: "luz", musica: "tenso" }),
  ...trecho("11-graca", 2, 3, { tr: "luz", musica: "sereno" }),
  respiro(3.6, RE11[1].d, { k: 1, tr: "funde", som: [[0.4, "agua"]] }),
  ...trecho("11-noite", 4, 6, { tr: "luz", musica: "noite" }),
  respiro(4, RE11[2].d, { k: 2, tr: "funde", som: [[0.4, "agua"]] }),
  ...trecho("11-noite", 7, 8, { tr: "luz", musica: "sereno" }),
  ...trecho("11-fim", 9, 10, { tr: "luz", musica: "tenso" }),
  respiro(3.8, RE11[3].d, { k: 3, tr: "funde", musica: "noite", som: [[0.4, "passos"]] }),
  fimDoCapitulo((t, d) => RE11[3].d(t + 3.8, d + 3.8), "Continua no capítulo 12"),
];
