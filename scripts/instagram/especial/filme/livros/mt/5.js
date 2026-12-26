// partes: 5-respiros 5-felizes 5-sal-luz 5-lei 5-ira ../../roteiros/mt-5-20-26 5-olhar 5-juramento 5-face ../../roteiros/mt-5-43-48
const R = PARTES["5-respiros"];
// os dois roteiros do Evangelho do dia abriam e fechavam aspas; no capítulo a fala continua
const D = PARTES["5-ira"];
const IRA = "mt-5-20-26", AMAI = "mt-5-43-48";
const semAspas = (n, extra = {}) => Object.fromEntries(PARTES[n].map((p, i) => [i, { ...(p.ref ? { t: n === AMAI ? p.t.replace("“", "") : p.t.replace(/[“”]/g, "") } : {}), ...(extra[i] ?? {}) }]));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 5.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("MATEUS", 5, R[0].d) },
  ...trecho("5-felizes", 1, 12),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("5-sal-luz", 13, 16),
  respiro(2.8, R[2].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("5-lei", 17, 19),
  ...trecho(IRA, 20, 26, { ajustes: semAspas(IRA, { 3: { d: D[0].d }, 4: { d: D[1].d }, 5: { d: D[2].d }, 9: { musica: "tenso" }, 14: { d: D[3].d }, 15: { musica: "sereno" }, 18: { d: D[4].d }, 26: { d: D[5].d }, 27: { d: D[6].d }, 28: { d: D[7].d } }) }),
  respiro(2.8, R[3].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("5-olhar", 27, 32),
  respiro(2.8, R[4].d, { k: 1, som: [[0.4, "passaros"]] }),
  ...trecho("5-juramento", 33, 37),
  ...trecho("5-face", 38, 42),
  respiro(2.8, R[5].d, { k: 1, som: [[0.3, "agua"]] }),
  ...trecho(AMAI, 43, 48, { ajustes: semAspas(AMAI, { 8: { musica: "gloria" } }) }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 6"),
];
