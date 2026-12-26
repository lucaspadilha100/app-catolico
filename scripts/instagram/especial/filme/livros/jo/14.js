// partes: 14-moradas 14-caminho 14-filipe 14-espirito 14-morada 14-paz 14-respiros
const R = PARTES["14-respiros"];
const CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 330);
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 14.", limpo: 1, musica: "sereno", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("JOÃO", 14, CENA) },
  ...trecho("14-moradas", 1, 4, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("14-caminho", 5, 7),
  respiro(2.8, R[2].d, { k: 2, som: [[0.2, "coro"]] }),
  ...trecho("14-filipe", 8, 14),
  respiro(2.8, R[3].d, { k: 3, som: [[0, "vento"]] }),
  ...trecho("14-espirito", 15, 20),
  respiro(2.8, R[4].d, { k: 4, som: [[0.2, "vento"]] }),
  ...trecho("14-morada", 21, 26),
  respiro(2.8, R[5].d, { k: 5, som: [[0, "agua"]] }),
  ...trecho("14-paz", 27, 31),
  fimDoCapitulo((t, d) => R[1].d(t, d), "Continua no capítulo 15"),
];
