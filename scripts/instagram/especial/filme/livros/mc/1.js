// partes: 1-inicio 1-respiros ../../roteiros/mc-1-7-11 ../../roteiros/mc-1-12-15 ../../roteiros/mc-1-14-20 ../../roteiros/mc-1-21-28 ../../roteiros/mc-1-29-39 ../../roteiros/mc-1-40-45
const R = PARTES["1-respiros"];
const PE = DEITADO ? 0 : 330;
const jordaoDaCapa = (t, d, x) => { const c = [540, 760, lerp(1, 1.05, t / d)], v = sai((t - 0.3) / 1.2); return jordao(c, t, "ouro") + cam(c, clarao(x, 900 + PE, 760, 0.95) + raios(x, 800 + PE, 1100, t, 26, 0.5) + P("joao", x + 270, 1240 + PE, 2.3, t, { dir: -1, pose: "abre", cara: "riso", olhar: 0.6 }) + P("jesus", x - 90, 1290 + PE, 3, t, { dir: -1, pose: [[0, "peito"], [0.9, "acena"]], cara: "riso" }) + g(x + 270 + 200 * (1 - v), lerp(200, 440, v) + PE * 1.08 + S(t * 3) * 8, 1.1, ave(t))); };
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 1.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [1.2, "coro"]], d: capa("MARCOS", 1, jordaoDaCapa) },
  ...trecho("1-inicio", 1, 6, { tr: "luz" }),
  ...trecho("mc-1-7-11", 7, 8, { tr: "funde" }),
  respiro(2.8, R[0].d, { k: 1, musica: "sereno", som: [[0.2, "passaros"]] }),
  ...trecho("mc-1-7-11", 9, 11, { ajustes: { 11: { musica: "gloria" } } }),
  ...trecho("mc-1-12-15", 12, 13, { tr: "luz", ajustes: { 4: { musica: "tenso" }, 6: { musica: "sereno" } } }),
  respiro(2.8, R[1].d, { k: 2, som: [[0.1, "vento"]] }),
  ...trecho("mc-1-14-20", 14, 20, { musica: "caminho" }),
  respiro(3, R[2].d, { k: 3, som: [[0.3, "agua"], [1.4, "risada"]] }),
  ...trecho("mc-1-21-28", 21, 28, { musica: "sereno", ajustes: { 7: { musica: "tenso" }, 16: { musica: "caminho" } } }),
  ...trecho("mc-1-29-39", 29, 34, { ajustes: { 4: { musica: "sereno" } } }),
  respiro(3, R[3].d, { k: 4, musica: "noite" }),
  ...trecho("mc-1-29-39", 35, 39, { ajustes: { 24: { larga: [540, 650, 0.9] }, 25: { musica: "caminho" } } }),
  respiro(2.8, R[4].d, { k: 5, som: [[0.4, "passaros"]] }),
  ...trecho("mc-1-40-45", 40, 45, { musica: "sereno", ajustes: { 3: { larga: [540, 670, 0.9] }, 7: { musica: "gloria" }, 14: { larga: [540, 640, 0.88] }, 16: { musica: "caminho" } } }),
  fimDoCapitulo((t, d) => jordaoDaCapa(t + 2, d + 2, 540), "Continua no capítulo 2"),
];
