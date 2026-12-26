// partes: 21-respiros 21-pesca 21-brasas 21-amas 21-fim
const R = PARTES["21-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 21.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "agua"], [1.1, "coro"]], d: capa("JOÃO", 21, R[0].d) },
  ...trecho("21-pesca", 1, 8),
  respiro(2.6, R[1].d, { k: 1, som: [[0.3, "agua"]] }),
  ...trecho("21-brasas", 9, 14),
  respiro(2.6, R[3].d, { k: 3, som: [[0.4, "agua"], [1.1, "agua"]] }),
  ...trecho("21-amas", 15, 19),
  respiro(2.6, R[2].d, { k: 2, som: [[0.3, "passos"]] }),
  ...trecho("21-fim", 20, 25),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Fim do Evangelho de João"),
];
