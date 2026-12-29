// partes: ../../roteiros/mc-6-14-29 ../../roteiros/mc-6-30-34 ../../roteiros/mc-6-34-44 ../../roteiros/mc-6-45-52 ../../roteiros/mc-6-53-56 ../jo/6-paes 14-respiros 14-herodes 14-paes 14-aguas 14-orla
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p; };
for (const n of ["14-herodes", "14-paes", "14-aguas", "14-orla"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d }; });
const R = PARTES["14-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 14.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "agua"], [1.1, "coro"]], d: capa("MATEUS", 14, R[0].d) },
  ...trecho("14-herodes", 1, 12),
  respiro(3, R[5].d, { k: 5, som: [[0.4, "vento"]] }),
  ...trecho("14-paes", 13, 14),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("14-paes", 15, 18),
  respiro(2.8, R[2].d, { k: 2, som: [[0.3, "passaros"]] }),
  ...trecho("14-paes", 19, 21),
  ...trecho("14-aguas", 22, 23),
  respiro(2.8, R[3].d, { k: 3, som: [[0.3, "agua"]] }),
  ...trecho("14-aguas", 24, 33),
  respiro(2.8, R[4].d, { k: 4, som: [[0.3, "agua"]] }),
  ...trecho("14-orla", 34, 36),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 15"),
];
const MUSICA = {
  "Naquele tempo, o tetrarca Herodes": "tenso",
  "Mas, no dia do aniversário de Herodes,": "caminho",
  "Ela, instruída pela mãe, disse:": "noite",
  "Os discípulos de João vieram,": "sereno",
  "O povo soube para onde ele ia, saiu das cidades": "caminho",
  "Tomou os cinco pães e os dois peixes,": "gloria",
  "Depois de despedir o povo, subiu ao monte": "sereno",
  "O barco, já longe da terra, era sacudido pelas ondas,": "tenso",
  "Mas Jesus logo lhes falou:": "sereno",
  "No mesmo instante, Jesus estendeu a mão,": "gloria",
  "Depois de atravessarem,": "caminho",
};
for (const p of planos) if (p.f) { delete p.musica; if (MUSICA[p.t]) p.musica = MUSICA[p.t]; }
