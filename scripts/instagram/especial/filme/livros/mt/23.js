// partes: ../../roteiros/mt-23-1-12 ../lc/11-ais ../lc/20-escribas ../lc/13-jerusalem ../mc/13-dores 15-coracao 23-respiros 23-cadeira 23-ais 23-copo 23-asas
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p; };
for (const n of ["23-cadeira", "23-ais", "23-copo", "23-asas"]) PARTES[n] = PARTES[n].map(({ usa, g: _, ...p }) => { if (!usa) return p; const { d, larga, lados } = cena(...usa); return { ...(larga ? { larga } : {}), ...(lados ? { lados } : {}), ...p, d }; });
const R = PARTES["23-respiros"];
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 23.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.2, "passaros"], [1.2, "coro"]], d: capa("MATEUS", 23, (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 130)) },
  ...trecho("23-cadeira", 1, 12, { musica: "caminho" }),
  respiro(3, R[1].d, { k: 1, som: [[0.5, "risada"]] }),
  ...trecho("23-ais", 13, 15, {}),
  respiro(2.8, R[2].d, { k: 2, musica: "sereno", som: [[0.2, "coro"]] }),
  ...trecho("23-ais", 16, 22, {}),
  ...trecho("23-copo", 23, 26, {}),
  respiro(2.6, R[4].d, { k: 3, som: [[0.2, "agua"]] }),
  ...trecho("23-copo", 27, 28, {}),
  respiro(4.2, R[3].d, { k: 4, som: [[0.2, "batida"]] }),
  ...trecho("23-copo", 29, 36, {}),
  ...trecho("23-asas", 37, 39, {}),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2), "Continua no capítulo 24"),
];
const MUSICA = {};
for (const p of planos) if (MUSICA[p.t]) p.musica = MUSICA[p.t];
