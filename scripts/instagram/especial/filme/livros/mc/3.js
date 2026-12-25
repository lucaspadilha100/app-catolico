// partes: 3-casa 3-respiros ../../roteiros/mc-3-1-6 ../../roteiros/mc-3-7-12 ../../roteiros/mc-3-13-19 ../../roteiros/mc-3-20-21
const R = PARTES["3-respiros"];
const conserta = (nome, i, trocas, f = (t) => t) => (t, d) => trocas.reduce((s, [a, b]) => s.replaceAll(a, b), PARTES[nome][i].d(f(t, d), d));
const semCorte = (m) => (t, d) => (DEITADO && t > d * m && t < d * m + 0.17 ? d * m + 0.17 : t);
const chao = [["M-60 780", "M-1500 780 H-60"], ["1140 780 V2000 H-60Z", "1140 780 H2600 V2000 H-1500Z"], ["-60 830Z", "-60 830 H-1500Z"], ["1140 780 V830", "1140 780 H2600 V830 H1140"]];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 3.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("MARCOS", 3, R[5].d) },
  ...trecho("mc-3-1-6", 1, 6, { musica: "sereno", tr: "luz", ajustes: {
    6: { musica: "tenso", larga: [540, 650, 0.88] }, 11: { d: conserta("mc-3-1-6", 11, [[`<rect x="-20" y="-20" width="560"`, `<rect x="-1500" y="-20" width="2040"`]]) }, 12: { d: conserta("mc-3-1-6", 12, chao) }, 18: { musica: "gloria" },
  } }),
  respiro(2.8, R[0].d, { k: 1, musica: "caminho", som: [[0.2, "agua"], [1.3, "risada"]] }),
  ...trecho("mc-3-7-12", 7, 12, { ajustes: { 4: { larga: [540, 880, 0.8] }, 5: { larga: [540, 880, 0.8] } } }),
  respiro(2.8, R[1].d, { k: 2, musica: "sereno", som: [[0.1, "vento"]] }),
  ...trecho("mc-3-13-19", 13, 19, { ajustes: {
    2: { larga: [540, 900, 0.82] }, 14: { d: conserta("mc-3-13-19", 14, [["translate(10.0 20.0) rotate(0.00) scale(0.950)", "translate(40.0 86.0) rotate(0.00) scale(0.700)"]], semCorte(0.46)) },
    15: { d: conserta("mc-3-13-19", 15, [], semCorte(0.55)) }, 16: { d: conserta("mc-3-13-19", 16, [], semCorte(0.34)) }, 17: { d: conserta("mc-3-13-19", 17, [], semCorte(0.4)) },
  } }),
  respiro(2.9, R[2].d, { k: 3, musica: "caminho", som: [[0.3, "passaros"]] }),
  ...trecho("mc-3-20-21", 20, 21, { ajustes: { 2: { larga: [540, 640, 0.88] } } }),
  respiro(2.8, R[3].d, { k: 4, som: [[0.5, "passaros"], [1.4, "risada"]] }),
  ...trecho("3-casa", 22, 30, { musica: "tenso", ajustes: { 17: { musica: "gloria" }, 22: { musica: "noite" } } }),
  respiro(2.8, R[4].d, { k: 5, musica: "sereno", som: [[0.3, "passaros"]] }),
  ...trecho("3-casa", 31, 35, { ajustes: { 39: { musica: "gloria" } } }),
  fimDoCapitulo((t, d) => R[5].d(t + 2, d + 2, 540), "Continua no capítulo 4"),
];
