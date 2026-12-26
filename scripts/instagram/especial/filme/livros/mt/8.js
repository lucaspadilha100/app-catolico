// partes: 8-respiros 8-descida 8-oficial 8-reino 8-sogra 8-escriba 8-mar 8-gadara ../../roteiros/lc-5-12-16 ../../roteiros/mc-1-29-39 ../lc/7-centuriao ../lc/13-porta ../lc/4-cafarnaum 3-deserto ../lc/9-caminho ../lc/8-tempestade ../lc/8-legiao
const R = PARTES["8-respiros"];
const cena = (parte, frase, de, para) => { const p = PARTES[parte].find((q) => q.t === frase); if (!p) throw new Error(`sem a cena "${frase}" em ${parte}`); return de ? (t, d) => p.d(t, d).replaceAll(de, para) : p.d; };
for (const n of ["8-descida", "8-oficial", "8-reino", "8-sogra", "8-escriba", "8-mar", "8-gadara"]) PARTES[n] = PARTES[n].map(({ usa, ...p }) => (usa ? { ...p, d: cena(...usa) } : p));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Mateus. Capítulo 8.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "agua"], [0.6, "passaros"], [1.1, "coro"]], d: capa("MATEUS", 8, (t, d, x) => R[0].d(t, d, x)) },
  ...trecho("8-descida", 1, 4),
  respiro(2.8, R[1].d, { k: 1, som: [[0.3, "passaros"]] }),
  ...trecho("8-oficial", 5, 10),
  ...trecho("8-reino", 11, 12),
  ...trecho("8-oficial", 13, 13),
  respiro(2.8, R[2].d, { k: 1, som: [[0.4, "vento"]] }),
  ...trecho("8-sogra", 14, 17),
  respiro(2.8, R[3].d, { k: 1, som: [[0.3, "vento"]] }),
  ...trecho("8-escriba", 18, 22),
  respiro(2.8, R[4].d, { k: 1, som: [[0.2, "agua"], [0.8, "passaros"]] }),
  ...trecho("8-mar", 23, 27),
  respiro(2.8, R[5].d, { k: 1, som: [[0.3, "agua"]] }),
  ...trecho("8-gadara", 28, 34),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 9"),
];
