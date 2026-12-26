// partes: ../../roteiros/mc-7-1-13 ../mc/7-coracao ../mc/7-efata ../mc/8-paes 15-respiros 15-maos 15-coracao 15-cananeia 15-monte 15-paes
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p; };
for (const n of ["15-maos", "15-coracao", "15-cananeia", "15-monte", "15-paes"]) PARTES[n] = PARTES[n].map(({ usa, g: _, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d }; });
const R = PARTES["15-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 15.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "agua"], [1.2, "risada"]], d: capa("MATEUS", 15, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 135)) },
  ...trecho("15-maos", 1, 9, { musica: "caminho" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "agua"], [1, "passaros"]] }),
  ...trecho("15-coracao", 10, 20, { musica: "caminho" }),
  respiro(2.8, R[2].d, { k: 2, som: [[0.1, "passos"], [0.8, "agua"]] }),
  ...trecho("15-cananeia", 21, 28, { musica: "caminho" }),
  respiro(2.8, R[3].d, { k: 3, som: [[0.1, "risada"], [0.9, "agua"]] }),
  ...trecho("15-monte", 29, 31, { musica: "caminho" }),
  respiro(2.8, R[4].d, { k: 4, som: [[0.3, "vento"]] }),
  ...trecho("15-paes", 32, 39, { musica: "sereno" }),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 16"),
];
