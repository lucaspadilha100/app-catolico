// partes: 10-setenta 10-volta 10-samaritano 10-marta 10-respiros
const R = PARTES["10-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 10.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "coro"]], d: capa("LUCAS", 10, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("10-setenta", 1, 9, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.2, "vento"], [1, "passaros"]] }),
  ...trecho("10-setenta", 10, 16, { tr: "funde", musica: "tenso" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.2, "passos"], [0.9, "passos"], [1.6, "passos"]] }),
  ...trecho("10-volta", 17, 24, { tr: "funde" }),
  respiro(2.8, R[3].d, { k: 3, som: [[0.2, "vento"], [1, "passaros"]] }),
  ...trecho("10-samaritano", 25, 37, { tr: "funde" }),
  respiro(2.8, R[4].d, { k: 4, som: [[0.2, "passos"], [0.9, "passos"], [1.6, "passos"]] }),
  ...trecho("10-marta", 38, 42, { tr: "funde" }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 11"),
];
