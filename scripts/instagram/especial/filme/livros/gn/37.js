// partes: 37-respiros 37-sonhos 37-caminho 37-cisterna 37-luto
const R37 = PARTES["37-respiros"];
const planos = [
  { f: 0, t: "Livro do Gênesis. Capítulo 37.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"], [1.4, "vento"]], d: cartaz("LIVRO DO", "GÊNESIS", "Capítulo 37", (t, d, x) => R37[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("37-sonhos", 1, 8, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R37[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("37-sonhos", 9, 11, { tr: "luz" }),
  respiro(2.7, R37[2].d, { k: 2, musica: "sereno", som: [[0.3, "passaros"]] }),
  ...trecho("37-caminho", 12, 17, { tr: "luz" }),
  ...trecho("37-cisterna", 18, 24, { tr: "luz", musica: "tenso" }),
  respiro(3, R37[3].d, { k: 3, som: [[0.5, "coro"]] }),
  ...trecho("37-cisterna", 25, 28, { tr: "luz" }),
  respiro(2.8, R37[4].d, { k: 4, som: [[0.2, "passos"], [1, "vento"]] }),
  ...trecho("37-luto", 29, 36, { tr: "luz" }),
  respiro(2.8, R37[5].d, { k: 5, som: [[0.4, "coro"]] }),
  fimDoCapitulo((t, d) => R37[5].d(t + 2.8, d + 2.8), "Continua no capítulo 38"),
];
