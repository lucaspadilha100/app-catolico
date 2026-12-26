// partes: 9-doze 9-paes 9-cruz 9-transfiguracao 9-menino 9-caminho 9-respiros
const R = PARTES["9-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 9.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "coro"]], d: capa("LUCAS", 9, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("9-doze", 1, 6, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.2, "passos"], [0.9, "passos"]] }),
  ...trecho("9-doze", 7, 9, { tr: "funde" }),
  ...trecho("9-paes", 10, 17, { tr: "funde" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "risada"]] }),
  ...trecho("9-cruz", 18, 27, { tr: "funde" }),
  respiro(2.8, R[3].d, { k: 3, som: [[0.2, "vento"]] }),
  ...trecho("9-transfiguracao", 28, 36, { tr: "funde" }),
  respiro(2.8, R[4].d, { k: 4, som: [[0.2, "passaros"]] }),
  ...trecho("9-menino", 37, 43, { tr: "funde" }),
  respiro(2.8, R[5].d, { k: 5, som: [[0.2, "risada"], [1.2, "risada"]] }),
  ...trecho("9-menino", 44, 50, { tr: "funde" }),
  ...trecho("9-caminho", 51, 62, { tr: "funde" }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 10"),
];
