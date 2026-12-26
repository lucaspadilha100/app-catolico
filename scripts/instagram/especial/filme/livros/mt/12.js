// partes: 12-respiros 12-espigas 12-mao 12-servo 12-belzebu 12-arvore 12-jonas 12-casa 12-mae ../lc/6-sabado ../lc/6-trave ../lc/11-belzebu ../mc/3-casa ../../roteiros/mc-3-1-6 ../../roteiros/lc-11-29-32
// Mateus 12 inteiro: o texto é o da nossa Bíblia, do primeiro ao último versículo
const R = PARTES["12-respiros"];
const cena = (parte, frase) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return p.d; };
for (const n of ["12-espigas", "12-mao", "12-servo", "12-belzebu", "12-arvore", "12-jonas", "12-casa", "12-mae"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => (usa ? { ...p, d: cena(...usa) } : p));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 12.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "passaros"], [1.1, "coro"]], d: capa("MATEUS", 12, (t, d, x) => R[0].d(t, d, x)) },
  ...trecho("12-espigas", 1, 8), respiro(2.8, R[1].d, { k: 1, som: [[0.4, "passaros"]] }),
  ...trecho("12-mao", 9, 14), respiro(2.8, R[2].d, { k: 1, musica: "sereno", som: [[0.2, "passos"], [0.9, "passaros"]] }),
  ...trecho("12-servo", 15, 21), respiro(2.8, R[3].d, { k: 1, som: [[0.3, "vento"], [1, "passaros"]] }),
  ...trecho("12-belzebu", 22, 32), ...trecho("12-arvore", 33, 37),
  ...trecho("12-jonas", 38, 42), respiro(2.8, R[4].d, { k: 1, som: [[0.2, "agua"], [1, "agua"]] }),
  ...trecho("12-casa", 43, 45), respiro(2.8, R[5].d, { k: 1, som: [[0.4, "passaros"]] }),
  ...trecho("12-mae", 46, 50),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 13"),
];
