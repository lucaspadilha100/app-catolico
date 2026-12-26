// partes: 9-lama 9-vizinhos 9-fariseus 9-pais 9-expulso 9-creio 9-respiros
const R = PARTES["9-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 9.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("JOÃO", 9, R[0].d) },
  ...trecho("9-lama", 1, 7, { tr: "luz", musica: "sereno" }),
  respiro(3, R[1].d, { k: 1, som: [[0.3, "agua"], [1.4, "passaros"]] }),
  ...trecho("9-vizinhos", 8, 12),
  respiro(2.6, R[2].d, { k: 2, som: [[0.3, "passos"], [1.3, "risada"]] }),
  ...trecho("9-fariseus", 13, 17, { ajustes: { 0: { musica: undefined } } }),
  respiro(2.6, R[3].d, { k: 3, musica: "sereno", som: [[0.5, "passos"]] }),
  ...trecho("9-pais", 18, 23),
  ...trecho("9-expulso", 24, 34, { ajustes: { 0: { musica: undefined } } }),
  respiro(2.8, R[4].d, { k: 4, musica: "noite", som: [[0.2, "vento"], [0.6, "passos"]] }),
  ...trecho("9-creio", 35, 41),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 10"),
];
