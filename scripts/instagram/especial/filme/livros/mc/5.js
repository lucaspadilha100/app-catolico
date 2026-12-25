// partes: 5-jairo 5-respiros ../../roteiros/mc-5-1-20
const R = PARTES["5-respiros"];
const em = (txt, o) => ({ [PARTES["5-jairo"].findIndex((p) => p.t.startsWith(txt))]: o });
const conserta = (i, trocas) => (t, d) => trocas.reduce((s, [a, b]) => s.replaceAll(a, b), PARTES["mc-5-1-20"][i].d(t, d));
const FUNDO = [["M-50 300 L300 180", "M-1500 300 L-1100 190 L-700 330 L-350 210 L-50 300 L300 180"], ["L1130 320 V1300 H-50Z", "L1130 320 L1450 190 L1800 320 L2600 200 V1300 H-1500Z"], ["M-100 1130 H1200 V1920 H-100Z", "M-1500 1130 H2600 V1920 H-1500Z"]];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 5.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("MARCOS", 5, R[4].d) },
  ...trecho("mc-5-1-20", 1, 20, { musica: "sereno", tr: "luz", ajustes: { 12: { larga: [540, 640, 0.85], d: conserta(12, [["M-300 1000 L0 780", "M-1500 900 L-1100 740 L-700 940 L-300 1000 L0 780"], ["L1500 760 V1400 H-300Z", "L1500 760 L1900 940 L2600 780 V1400 H-1500Z"], ["M-900 1120 H2100", "M-1500 1120 H2600"], ["V2400 H-900Z", "V2400 H-1500Z"]]) },
    28: { d: conserta(28, FUNDO) }, 29: { d: conserta(29, FUNDO) }, 42: { d: conserta(42, [[/M-100 ([\d.]+) ([^"]*?)V1920 H-100Z/g, "M-1500 $1 L-100 $1 $2 H2600 V1920 H-1500Z"]]) }, 44: { larga: [540, 640, 0.85] }, 53: { larga: [540, 640, 0.85] }, 54: { larga: [540, 640, 0.82] }, 58: { larga: [540, 640, 0.85] }, 5: { musica: "tenso" }, 25: { musica: "gloria" }, 32: { musica: "caminho" }, 47: { musica: "sereno" } } }),
  respiro(2.8, R[0].d, { k: 1, musica: "caminho", som: [[0.2, "agua"], [1.6, "risada"]] }),
  ...trecho("5-jairo", 21, 24),
  respiro(2.9, R[1].d, { k: 2, som: [[0.5, "risada"]] }),
  ...trecho("5-jairo", 25, 34, { musica: "noite", ajustes: em("No mesmo instante", { musica: "gloria" }) }),
  respiro(2.8, R[2].d, { k: 3, som: [[0.3, "passaros"]] }),
  ...trecho("5-jairo", 35, 37, { ajustes: em("quando chegaram", { musica: "tenso" }) }),
  respiro(2.7, R[3].d, { k: 4, som: [[1.4, "estouro"]] }),
  ...trecho("5-jairo", 38, 43, { ajustes: { ...em("Ele entrou", { musica: "sereno" }), ...em("Tomou a mão", { musica: "gloria" }) } }),
  fimDoCapitulo((t, d) => R[4].d(t + 2, d + 2, 540), "Continua no capítulo 6"),
];
