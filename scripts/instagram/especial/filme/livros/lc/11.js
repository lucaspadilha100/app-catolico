// partes: 11-respiros 11-pai 11-amigo 11-belzebu ../../roteiros/lc-11-29-32 11-luz 11-ais
const R = PARTES["11-respiros"];
// a última frase do roteiro fechava aspas; no capítulo a fala continua
const JONAS = PARTES["lc-11-29-32"], FIM_JONAS = JONAS.findIndex((p) => p.t.endsWith("maior do que Jonas.”"));
// o tipo "tiago" é o rosto do apóstolo: aqui, onde é só um homem da multidão, muda a cor do manto; e a cruz lisa ao longe, atrás do túmulo, sai
const JONAS_AQUI = Object.fromEntries(JONAS.map((p, i) => [i, { d: (t, d) => p.d(t, d).replace(/#5d7fa8/g, "#7a6a4f").replace(/<path d="M985 720 V330 M895 420 H1075"[^>]*>/, ""), ...(i === FIM_JONAS ? { t: p.t.replace("”", "") } : {}) }]));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 11.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("LUCAS", 11, R[0].d) },
  ...trecho("11-pai", 1, 4),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("11-amigo", 5, 13),
  respiro(2.6, R[2].d, { k: 2, som: [[0.3, "passaros"]] }),
  ...trecho("11-belzebu", 14, 28),
  respiro(2.6, R[3].d, { k: 3, som: [[0.3, "agua"]] }),
  ...trecho("lc-11-29-32", 29, 32, { musica: "caminho", tr: "funde", ajustes: JONAS_AQUI }),
  respiro(2.6, R[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("11-luz", 33, 36),
  respiro(2.6, R[5].d, { k: 5, som: [[0.3, "vento"]] }),
  ...trecho("11-ais", 37, 54),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 12"),
];
