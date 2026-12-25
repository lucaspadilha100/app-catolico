// partes: 14-betania 14-ceia 14-getsemani 14-prisao 14-sinedrio 14-pedro 14-respiros
const R = PARTES["14-respiros"], CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330);
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 14.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("MARCOS", 14, CENA) },
  ...trecho("14-betania", 1, 9, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.2, "passaros"], [1.2, "coro"]] }),
  ...trecho("14-betania", 10, 11, { tr: "funde" }),
  respiro(2.6, R[2].d, { k: 2, som: [[0.2, "passaros"]] }),
  ...trecho("14-ceia", 12, 26, { tr: "luz" }).map((p) => (p.silencio ? { ...p, pausa: p.silencio } : p)),
  respiro(3, R[3].d, { k: 3, som: [[0.3, "vento"]] }),
  ...trecho("14-getsemani", 27, 42, { tr: "funde" }),
  ...trecho("14-prisao", 43, 52, { tr: "funde" }),
  respiro(3, R[4].d, { k: 4, som: [[0.2, "vento"]] }),
  ...trecho("14-sinedrio", 53, 65, { tr: "funde" }),
  respiro(3, R[5].d, { k: 5, som: [[0.2, "vento"]] }),
  ...trecho("14-pedro", 66, 72, { tr: "funde" }),
  respiro(3, R[6].d, { k: 6, som: [[0.2, "passaros"], [1.2, "coro"]] }),
  fimDoCapitulo((t, d) => CENA(t + 2, d + 2, 540), "Continua no capítulo 15"),
];
