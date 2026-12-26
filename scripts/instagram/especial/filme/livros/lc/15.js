// partes: 15-respiros 15-ovelha 15-dracma 15-prodigo 15-velho
const R = PARTES["15-respiros"];
// "Correu" e o beijo ganham um tempo a mais antes da frase seguinte
const comTempo = (l) => l.map((p) => (p.solta ? { ...p, pausa: p.solta } : p));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 15.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("LUCAS", 15, R[0].d) },
  ...trecho("15-ovelha", 1, 3),
  respiro(2.6, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("15-ovelha", 4, 7),
  respiro(2.4, R[2].d, { k: 2, som: [[0.3, "vento"]] }),
  ...trecho("15-dracma", 8, 10),
  respiro(2.6, R[3].d, { k: 3, som: [[0.3, "passaros"]] }),
  ...trecho("15-prodigo", 11, 14),
  respiro(3.4, R[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("15-prodigo", 15, 19),
  respiro(3, R[5].d, { k: 5, som: [[0.3, "vento"]] }),
  ...comTempo(trecho("15-prodigo", 20, 24)),
  respiro(2.6, R[6].d, { k: 6, som: [[0.3, "vento"]] }),
  ...trecho("15-velho", 25, 32),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 16"),
];
