// partes: 18-respiros 18-oficina 18-noite 18-tribunal 18-apolo
const R18 = PARTES["18-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 18.", limpo: 1, musica: "caminho", pausa: 1, som: [[0.3, "passaros"], [1.2, "coro"]], d: capaDeAtos(18, (t, d, x) => R18[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("18-oficina", 1, 3),
  respiro(2.8, R18[1].d, { k: 1, som: [[0.5, "vento"], [1.6, "risada"]] }),
  ...trecho("18-oficina", 4, 6),
  ...trecho("18-noite", 7, 10),
  respiro(2.8, R18[2].d, { k: 2, som: [[0.4, "passaros"]] }),
  ...trecho("18-noite", 11, 11),
  ...trecho("18-tribunal", 12, 17),
  ...trecho("18-apolo", 18, 18),
  respiro(2.8, R18[3].d, { k: 3, som: [[0.3, "agua"], [1.3, "agua"]] }),
  ...trecho("18-apolo", 19, 26),
  respiro(2.8, R18[4].d, { k: 4, som: [[0.8, "risada"]] }),
  ...trecho("18-apolo", 27, 28),
  fimDoCapitulo((t, d) => R18[5].d(t + 1, d + 2), "Continua no capítulo 19"),
];
