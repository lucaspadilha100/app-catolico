// partes: 5-respiros 5-pesca ../../roteiros/lc-5-12-16 5-telhado ../../roteiros/lc-5-27-32 5-odres
const R = PARTES["5-respiros"];
const doRoteiro = (nome, fala, troca) => { const l = PARTES[nome], i = l.findIndex((p) => p.t.startsWith(fala)); return { [i]: { d: (t, d) => troca(l[i].d(t, d), t, d) } }; };
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Lucas. Capítulo 5.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "vento"], [0.6, "agua"], [1.1, "coro"]], d: capa("LUCAS", 5, R[0].d) },
  ...trecho("5-pesca", 1, 11),
  respiro(2.8, R[1].d, { k: 1, som: [[0.2, "agua"], [0.8, "passaros"]] }),
  ...trecho("lc-5-12-16", 12, 16, { musica: "sereno", ajustes: doRoteiro("lc-5-12-16", "o que Moisés", (s) => s.replaceAll("#c9563f", "#8a6a45")) }),
  respiro(2.6, R[2].d, { k: 2, som: [[0.4, "risada"]] }),
  ...trecho("5-telhado", 17, 26),
  respiro(2.6, R[3].d, { k: 3, som: [[0.3, "batida"], [0.9, "passos"]] }),
  ...trecho("lc-5-27-32", 27, 32, { musica: "caminho", ajustes: doRoteiro("lc-5-27-32", "mas os pecadores", (s, t) => s.replace(vezes(3, (i) => { const w = (t * 0.7 + i / 3) % 1; return op(1 - w, coracao(330 + i * 210, 480 - 240 * w, 0.8, t + i)); }), "")) }),
  respiro(2.6, R[4].d, { k: 4, som: [[0.4, "vento"], [0.9, "risada"]] }),
  ...trecho("5-odres", 33, 39),
  fimDoCapitulo((t, d) => R[0].d(t + 2, d + 2, 540), "Continua no capítulo 6"),
];
