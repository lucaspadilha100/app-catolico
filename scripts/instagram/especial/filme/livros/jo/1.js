// partes: 1-respiros 1-cordeiro 1-natanael ../../roteiros/jo-1-1-18 ../../roteiros/jo-1-19-28 ../../roteiros/jo-1-35-42
const R = PARTES["1-respiros"];
const borda = (faixas, x0 = 2, x1 = 1078) => faixas.map(([cor, a, b]) => `<path d="M-900 ${a} H${x0} V${b} H-900Z M${x1} ${a} H2100 V${b} H${x1}Z" fill="${cor}"/>`).join("");
const comBorda = (nome, i, faixas, x0, x1) => ({ d: (t, d) => PARTES[nome][i].d(t, d) + (DEITADO ? borda(faixas, x0, x1) : "") });
const marLados = (t) => borda([["#2b86bd", 940, 1940]]) + vezes(4, (r) => [[-900, 2], [1078, 2100]].map(([a, b]) => { let p = `M${a} ${1050 + r * 90}`; for (let x = a; x <= b + 20; x += 40) p += ` L${Math.min(x, b)} ${n1(1050 + r * 90 + S(Math.min(x, b) / 80 + t * (4 - r * 0.6) + r * 2) * 15)}`; return `<path d="${p} V1940 H${a}Z" fill="${["#3b9bd0", "#2f8cc2", "#267bb0", "#1e6a9c"][r]}"/>`; }).join(""));
const VERBO = "jo-1-1-18";
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 1.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("JOÃO", 1, R[0].d) },
  ...trecho(VERBO, 1, 18, { tr: "luz", ajustes: {
    6: { d: (t, d) => PARTES[VERBO][6].d(t, d) + (DEITADO ? marLados(t) : "") },
    9: comBorda(VERBO, 9, [["#7a4a2a", 1118, 1930], ["#7fb95c", 1118, 1153]]),
    13: { musica: "caminho" },
    21: { larga: [540, 850, 0.8] },
    27: comBorda(VERBO, 27, [["#43406b", 1190, 2000]], -95, 1195),
    28: { musica: "gloria", ...comBorda(VERBO, 28, [["#d99c62", 100, 1101], ["#94602f", 1100, 2000]], -296, 1396) },
    33: { larga: [540, 640, 0.86] },
    34: { musica: "noite" },
    36: comBorda(VERBO, 36, [["#5c3b22", 1160, 2000], ["#8a5a34", 1140, 1180]], -98, 1178),
    37: { larga: [540, 650, 0.84] },
    38: comBorda(VERBO, 38, [["#e7bf66", 985, 2000]], -235, 1330),
    42: { larga: [540, 640, 0.84] },
    46: { larga: [540, 620, 0.84] },
    49: { musica: "gloria" },
  } }),
  respiro(2.8, R[1].d, { k: 1, musica: "caminho", som: [[0.2, "vento"], [1.2, "passaros"]] }),
  ...trecho("jo-1-19-28", 19, 28),
  respiro(2.8, R[2].d, { k: 2, musica: "sereno", som: [[0.3, "agua"], [1.4, "risada"]] }),
  ...trecho("1-cordeiro", 29, 34, { ajustes: { 3: { musica: "gloria" } } }),
  respiro(2.8, R[3].d, { k: 3, musica: "noite", som: [[0.3, "vento"]] }),
  ...trecho("jo-1-35-42", 35, 42, { musica: "caminho", ajustes: { 27: { larga: [540, 900, 0.9] } } }),
  respiro(3, R[4].d, { k: 4, som: [[0.2, "passos"], [1.3, "passaros"]] }),
  ...trecho("1-natanael", 43, 51, { ajustes: { 17: { musica: "sereno" }, 21: { musica: "gloria" } } }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 2"),
];
