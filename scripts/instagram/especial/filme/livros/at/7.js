// partes: 7-respiros 7-pausas 7-conselho 7-abraao 7-jose 7-moises 7-deserto 7-martirio
const R7 = PARTES["7-respiros"], P7 = PARTES["7-pausas"];
const ORDEM7 = (n) => { const [, v, f, q] = n.match(/^(\d+)([a-z])(\d)$/); return +v * 1000 + f.charCodeAt(0) * 10 - 970 + +q; };
PARTES["7-tudo"] = ["7-conselho", "7-abraao", "7-jose", "7-moises", "7-deserto", "7-martirio"].flatMap((p) => PARTES[p]).sort((a, b) => ORDEM7(a.n) - ORDEM7(b.n));
// uma trilha por parte do discurso
const TRILHA7 = { "1a1": "tenso", "2b1": "sereno", "9a1": "tenso", "12a1": "caminho", "18a1": "tenso", "20a1": "sereno", "24a1": "tenso", "30a1": "sereno", "35b1": "gloria", "39a1": "tenso", "44a1": "sereno", "51a1": "tenso", "55a1": "gloria", "57a1": "tenso", "59a2": "sereno" };
PARTES["7-tudo"] = PARTES["7-tudo"].map((p) => ({ ...p, musica: TRILHA7[p.n] }));
const planos = [
  { f: 0, t: "Atos dos Apóstolos. Capítulo 7.", limpo: 1, musica: "gloria", pausa: 1, som: [[0.3, "coro"]], d: capaDeAtos(7, (t, d, x) => R7[0].d(t, d, x)) },
  ...trecho("7-tudo", 1, 8, { tr: "luz" }),
  respiro(2.8, R7[1].d, { k: 1, som: [[0.3, "sombra"], [1.4, "risada"]] }),
  ...trecho("7-tudo", 9, 16),
  respiro(2.8, P7[0].d, { k: 2, som: [[0.2, "agua"], [1, "passaros"]] }),
  ...trecho("7-tudo", 17, 29),
  respiro(2.8, P7[1].d, { k: 3, som: [[0.3, "vento"], [1.2, "risada"]] }),
  ...trecho("7-tudo", 30, 38),
  respiro(2.8, R7[2].d, { k: 4, som: [[0.4, "vento"]] }),
  ...trecho("7-tudo", 39, 50),
  respiro(2.8, R7[3].d, { k: 5, som: [[0.2, "passaros"]] }),
  ...trecho("7-tudo", 51, 60),
  respiro(3, R7[4].d, { k: 6, som: [[0.4, "vento"]] }),
  fimDoCapitulo((t, d) => R7[4].d(t + 3, d + 3), "Continua no capítulo 8"),
];
