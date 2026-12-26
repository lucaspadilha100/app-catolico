// partes: 17-perdao 17-leprosos 17-reino 17-dias 17-respiros
const R = PARTES["17-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 17.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "coro"]], d: capa("LUCAS", 17, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 310)) },
  ...trecho("17-perdao", 1, 6, { tr: "luz", musica: "sereno" }),
  respiro(2.8, R[1].d, { k: 1, tr: "luz", som: [[0.3, "passaros"]] }),
  ...trecho("17-perdao", 7, 10, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "passos"], [1, "passos"]] }),
  ...trecho("17-leprosos", 11, 14, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R[3].d, { k: 3, tr: "luz", som: [[0.2, "passos"], [1, "risada"]] }),
  ...trecho("17-leprosos", 15, 19, { tr: "funde" }),
  ...trecho("17-reino", 20, 25, { tr: "luz", musica: "sereno" }),
  respiro(2.8, R[4].d, { k: 4, tr: "luz", som: [[0.3, "vento"]] }),
  ...trecho("17-dias", 26, 33, { tr: "luz", musica: "caminho" }),
  ...trecho("17-dias", 34, 37, { tr: "funde", musica: "noite" }),
  respiro(2.8, R[5].d, { k: 5, tr: "luz", som: [[0.3, "passaros"]] }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 18"),
];
