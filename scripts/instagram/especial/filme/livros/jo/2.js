// partes: 2-respiros 2-cana ../../roteiros/jo-2-13-25
const R = PARTES["2-respiros"];
const borda = (faixas, x0 = 2, x1 = 1078) => faixas.map(([cor, a, b]) => `<path d="M-900 ${a} H${x0} V${b} H-900Z M${x1} ${a} H2100 V${b} H${x1}Z" fill="${cor}"/>`).join("");
const TEMPLO = "jo-2-13-25";
const comBorda = (i, faixas) => ({ d: (t, d) => PARTES[TEMPLO][i].d(t, d) + (DEITADO ? borda(typeof faixas === "function" ? faixas(t, d) : faixas, -18, 1098) : "") });
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São João. Capítulo 2.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "risada"], [1.2, "coro"]], d: capa("JOÃO", 2, R[0].d) },
  ...trecho("2-cana", 1, 10, { tr: "luz" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.2, "risada"], [1.3, "risada"]] }),
  ...trecho("2-cana", 11, 12),
  respiro(3, R[2].d, { k: 3, som: [[0.2, "passos"], [1.2, "passaros"]] }),
  ...trecho(TEMPLO, 13, 22, { ajustes: {
    5: { larga: [540, 860, 0.9] },
    6: { musica: "tenso", larga: [540, 880, 0.88] },
    8: { larga: [540, 860, 0.86] },
    10: { larga: [540, 880, 0.86] },
    13: { musica: "sereno" },
    22: { musica: "gloria", ...comBorda(22, (t, d) => [[["#33405f", "#6a7a6a", "#84c46a"][Math.min(2, Math.floor((t / d) * 3))], 1126, 2000]]) },
    23: { musica: "tenso" },
    27: { musica: "gloria", ...comBorda(27, [["#84c46a", 1186, 2000]]) },
  } }),
  respiro(2.8, R[3].d, { k: 4, musica: "noite", som: [[0.3, "vento"]] }),
  ...trecho(TEMPLO, 23, 25, { ajustes: {
    33: { musica: "caminho" },
    34: comBorda(34, [["#fbf3df", 1190, 1420], ["#c9824a", 1184, 1224]]),
    37: { musica: "sereno" },
    38: { larga: [540, 820, 0.92] },
  } }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 3"),
];
