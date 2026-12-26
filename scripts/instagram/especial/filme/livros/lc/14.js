// partes: 14-sabado 14-lugares 14-ceia 14-cruz 14-respiros
const R = PARTES["14-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 14.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "coro"]], d: capa("LUCAS", 14, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 310)) },
  ...trecho("14-sabado", 1, 6, { tr: "luz", musica: "sereno" }),
  respiro(2.8, R[1].d, { k: 1, tr: "luz", som: [[0.2, "passos"], [0.9, "passos"], [1.5, "risada"]] }),
  ...trecho("14-lugares", 7, 11, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.4, "passaros"]] }),
  ...trecho("14-lugares", 12, 14, { tr: "luz" }),
  respiro(2.8, R[3].d, { k: 3, som: [[0.3, "porta"]] }),
  ...trecho("14-ceia", 15, 24, { tr: "luz", musica: "sereno" }),
  respiro(2.8, R[4].d, { k: 4, tr: "luz", som: [[0.2, "vento"], [0.8, "passaros"]] }),
  ...trecho("14-cruz", 25, 27, { tr: "luz", musica: "sereno" }),
  respiro(2.8, R[5].d, { k: 5, som: [[0.3, "passaros"]] }),
  ...trecho("14-cruz", 28, 35, { tr: "luz", musica: "caminho" }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 15"),
];
