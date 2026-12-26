// partes: 18-viuva 18-publicano 18-criancas 18-rico 18-subida 18-cego 18-respiros
const R = PARTES["18-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 18.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "coro"]], d: capa("LUCAS", 18, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 310)) },
  ...trecho("18-viuva", 1, 8, { tr: "luz", musica: "sereno" }),
  respiro(2.8, R[1].d, { k: 1, tr: "luz", som: [[0.3, "passos"], [1, "passos"]] }),
  ...trecho("18-publicano", 9, 14, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "passaros"]] }),
  ...trecho("18-criancas", 15, 17, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R[3].d, { k: 3, som: [[0.3, "risada"], [1.4, "passos"]] }),
  ...trecho("18-rico", 18, 23, { tr: "luz", musica: "caminho" }),
  respiro(2.6, R[4].d, { k: 4, tr: "luz", som: [[0.3, "passaros"]] }),
  ...trecho("18-rico", 24, 30, { tr: "funde" }),
  respiro(2.8, R[5].d, { k: 5, tr: "luz", som: [[0.3, "vento"]] }),
  ...trecho("18-subida", 31, 34, { tr: "luz", musica: "caminho" }),
  ...trecho("18-cego", 35, 43, { tr: "luz", musica: "caminho" }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 19"),
];
