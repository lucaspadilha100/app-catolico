// partes: 13-penitencia 13-encurvada 13-reino 13-porta 13-jerusalem 13-respiros
const R = PARTES["13-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 13.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "coro"]], d: capa("LUCAS", 13, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330)) },
  ...trecho("13-penitencia", 1, 5, { tr: "luz", musica: "noite" }),
  respiro(2.8, R[1].d, { k: 1, tr: "luz", som: [[0.2, "vento"], [1, "passaros"]] }),
  ...trecho("13-penitencia", 6, 9, { tr: "luz", musica: "caminho" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "passaros"]] }),
  ...trecho("13-encurvada", 10, 17, { tr: "luz", musica: "sereno" }),
  respiro(3, R[3].d, { k: 3, som: [[0.2, "vento"]] }),
  ...trecho("13-reino", 18, 21, { tr: "luz", musica: "caminho" }),
  respiro(2.6, R[4].d, { k: 4, som: [[0.6, "risada"]] }),
  ...trecho("13-porta", 22, 30, { tr: "luz" }),
  respiro(2.8, R[5].d, { k: 5, som: [[0.2, "passos"], [0.9, "passos"], [1.6, "passos"]] }),
  ...trecho("13-jerusalem", 31, 35, { tr: "luz", musica: "tenso" }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 14"),
];
