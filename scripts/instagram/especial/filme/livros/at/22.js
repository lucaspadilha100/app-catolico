// partes: 22-respiros 22-defesa 22-luz 22-batismo 22-templo 22-romano
const R22 = PARTES["22-respiros"];
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 22.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "vento"], [1.2, "coro"]], d: capaDeAtos(22, (t, d, x) => R22[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("22-defesa", 1, 2),
  respiro(2.8, R22[1].d, { k: 1, som: [[0.5, "vento"]] }),
  ...trecho("22-defesa", 3, 5),
  ...trecho("22-luz", 6, 11),
  respiro(2.8, R22[2].d, { k: 2, som: [[0.4, "vento"]] }),
  ...trecho("22-batismo", 12, 16),
  respiro(2.8, R22[3].d, { k: 3, som: [[0.6, "risada"]] }),
  respiro(2.8, R22[4].d, { k: 4, musica: "caminho", som: [[0.4, "passaros"]] }),
  ...trecho("22-templo", 17, 21),
  ...trecho("22-romano", 22, 23),
  respiro(2.8, R22[5].d, { k: 5, som: [[0.4, "vento"]] }),
  ...trecho("22-romano", 24, 30),
  fimDoCapitulo((t, d) => R22[6].d(t + 1, d + 2), "Continua no capítulo 23"),
];
