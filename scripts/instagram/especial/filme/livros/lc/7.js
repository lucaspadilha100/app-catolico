// partes: 7-centuriao 7-naim 7-joao 7-perfume 7-respiros
const R = PARTES["7-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 7.", limpo: 1, musica: "caminho", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("LUCAS", 7, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("7-centuriao", 1, 10, { tr: "luz" }),
  respiro(3, R[1].d, { k: 1, som: [[0.3, "passos"], [0.9, "risada"], [1.5, "passos"]] }),
  ...trecho("7-naim", 11, 15),
  respiro(3, R[2].d, { k: 2, som: [[0.6, "risada"]] }),
  ...trecho("7-naim", 16, 17),
  ...trecho("7-joao", 18, 23),
  respiro(2.8, R[3].d, { k: 3, som: [[0.2, "passaros"], [1.1, "risada"]] }),
  ...trecho("7-joao", 24, 35),
  respiro(3, R[5].d, { k: 4, som: [[0.2, "passaros"], [0.7, "risada"], [1.4, "passos"]] }),
  ...trecho("7-perfume", 36, 38),
  respiro(2.8, R[4].d, { k: 5, som: [[0.2, "vento"], [1, "risada"]] }),
  ...trecho("7-perfume", 39, 50),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 8"),
];
