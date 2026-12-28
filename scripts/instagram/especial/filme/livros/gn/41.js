// partes: 41-respiros 41-sonho 41-adivinhos 41-diante 41-conta 41-explica 41-escolha 41-fartura 41-fome
const R41 = PARTES["41-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 41.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 41", (t, d, x) => R41[0].d(t, d, x)) },
  ...trecho("41-sonho", 1, 4, { tr: "luz" }),
  respiro(2.6, R41[1].d, { k: 1, musica: "noite", som: [[0.3, "agua"]] }),
  ...trecho("41-sonho", 5, 7, { tr: "luz" }),
  ...trecho("41-adivinhos", 8, 13, { tr: "funde" }),
  ...trecho("41-diante", 14, 14, { tr: "luz", musica: "caminho" }),
  respiro(2.6, R41[2].d, { k: 2, som: [[0.3, "passaros"], [1, "vento"]] }),
  ...trecho("41-diante", 15, 16, { tr: "funde" }),
  ...trecho("41-conta", 17, 24, { tr: "funde", }),
  respiro(2.8, R41[3].d, { k: 3, som: [[0.6, "vento"]] }),
  ...trecho("41-explica", 25, 36, { tr: "luz", musica: "gloria" }),
  ...trecho("41-escolha", 37, 46, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R41[4].d, { k: 4, tr: "luz", som: [[0.3, "passos"], [1, "passos"]] }),
  ...trecho("41-fartura", 47, 52, { tr: "luz", musica: "gloria" }),
  respiro(2.6, R41[5].d, { k: 5, som: [[0.4, "risada"], [1.4, "passaros"]] }),
  ...trecho("41-fome", 53, 57, { tr: "luz", musica: "tenso" }),
  respiro(3, R41[6].d, { k: 6, tr: "luz", musica: "sereno", som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R41[6].d(t + 3, d + 3), "Continua no capítulo 42"),
];
