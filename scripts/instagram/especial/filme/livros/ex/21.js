// partes: 21-respiros 21-casa 21-juizo 21-cura 21-touro
const RE21 = PARTES["21-respiros"];
const planos = [
  { f: 0, t: "Livro do Êxodo. Capítulo 21.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "passos"], [1.2, "passaros"]], d: cartaz("LIVRO DO", "ÊXODO", "Capítulo 21", (t, d, x) => RE21[0].d(t, d, x)) },
  ...trecho("21-casa", 1, 3, { tr: "luz", musica: "caminho" }),
  ...trecho("21-casa", 4, 6, { tr: "luz" }),
  respiro(3.6, RE21[1].d, { k: 1, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("21-casa", 7, 11, { tr: "luz" }),
  respiro(3.4, RE21[2].d, { k: 2, tr: "funde", som: [[0.3, "passaros"]] }),
  ...trecho("21-juizo", 12, 17, { tr: "luz" }),
  respiro(3.6, RE21[3].d, { k: 3, tr: "funde", musica: "caminho", som: [[0.2, "passos"], [1, "passos"]] }),
  ...trecho("21-cura", 18, 19, { tr: "luz" }),
  respiro(3.4, RE21[4].d, { k: 4, tr: "funde", som: [[0.4, "risada"]] }),
  ...trecho("21-cura", 20, 25, { tr: "luz" }),
  respiro(3.8, RE21[5].d, { k: 5, tr: "funde", musica: "sereno", som: [[0.9, "coro"]] }),
  ...trecho("21-cura", 26, 27, { tr: "luz" }),
  respiro(3.2, RE21[6].d, { k: 6, tr: "funde", som: [[0.2, "passaros"]] }),
  ...trecho("21-touro", 28, 32, { tr: "luz" }),
  respiro(3.4, RE21[7].d, { k: 7, tr: "funde", som: [[0.4, "vento"]] }),
  ...trecho("21-touro", 33, 37, { tr: "luz" }),
  fimDoCapitulo((t, d) => RE21[8].d(t, d), "Continua no capítulo 22"),
];
