// partes: 15-videira 15-amor 15-amigos 15-mundo 15-lei 15-testemunho 15-respiros
const R = PARTES["15-respiros"];
const CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330);
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 15.", limpo: 1, musica: "sereno", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("JOÃO", 15, CENA) },
  ...trecho("15-videira", 1, 8, { tr: "luz" }),
  respiro(3, R[1].d, { k: 1, som: [[0.2, "vento"], [1, "passaros"]] }),
  ...trecho("15-amor", 9, 13),
  respiro(2.8, R[2].d, { k: 2, som: [[0.2, "passaros"]] }),
  ...trecho("15-amigos", 14, 17),
  respiro(2.8, R[3].d, { k: 3, som: [[0, "passos"]] }),
  ...trecho("15-mundo", 18, 21),
  respiro(2.8, R[4].d, { k: 4, som: [[0, "vento"]] }),
  ...trecho("15-lei", 22, 25),
  respiro(2.8, R[5].d, { k: 5, som: [[0, "vento"], [0.4, "coro"]] }),
  ...trecho("15-testemunho", 26, 27),
  fimDoCapitulo((t, d) => R[2].d(t, d), "Continua no capítulo 16"),
];
