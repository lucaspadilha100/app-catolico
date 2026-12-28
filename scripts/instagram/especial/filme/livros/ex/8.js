// partes: 8-respiros 8-ras 8-mosquitos 8-moscas 8-prece
const RE8 = PARTES["8-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 8.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "agua"], [1.2, "agua"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 8", (t, d, x) => RE8[0].d(t, d, x)) },
  ...trecho("8-ras", 1, 3, { tr: "luz" }),
  respiro(3.2, RE8[1].d, { k: 1, tr: "funde", som: [[0.4, "agua"], [1.4, "agua"]] }),
  ...trecho("8-ras", 4, 7, { tr: "luz" }),
  ...trecho("8-ras", 8, 10, { tr: "luz", musica: "gloria" }),
  ...trecho("8-ras", 11, 11, { tr: "luz", musica: "tenso" }),
  respiro(3, RE8[2].d, { k: 2, tr: "funde", som: [[0.3, "vento"]] }),
  ...trecho("8-mosquitos", 12, 15, { tr: "luz" }),
  respiro(3.4, RE8[3].d, { k: 3, tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),
  ...trecho("8-moscas", 16, 17, { tr: "luz" }),
  ...trecho("8-moscas", 18, 19, { tr: "luz", musica: "sereno" }),
  ...trecho("8-moscas", 20, 20, { tr: "luz", musica: "tenso" }),
  respiro(3.4, RE8[4].d, { k: 4, tr: "funde", musica: "sereno", som: [[0.3, "passaros"], [1.2, "risada"]] }),
  ...trecho("8-prece", 21, 25, { tr: "luz", musica: "caminho" }),
  ...trecho("8-prece", 26, 27, { tr: "luz", musica: "gloria" }),
  ...trecho("8-prece", 28, 28, { tr: "luz", musica: "noite" }),
  respiro(3.6, RE8[5].d, { k: 5, tr: "funde", som: [[0.5, "vento"]] }),
  fimDoCapitulo((t, d) => RE8[5].d(t + 3.6, d + 3.6), "Continua no capítulo 9"),
];
