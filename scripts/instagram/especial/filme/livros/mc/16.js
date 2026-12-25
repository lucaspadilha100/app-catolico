// partes: 16-respiros 16-manha 16-vivo ../../roteiros/mc-16-15-18
const R = PARTES["16-respiros"], CENA = (t, d, x) => R[0].d(t, d, x, DEITADO ? 0 : 1);
// depois da Ressurreição Jesus veste branco também nas cenas já desenhadas
const deBranco = (d) => (...a) => { const antes = TIPOS.jesus; TIPOS.jesus = { ...antes, tunica: "#ffffff", manto: "#fffbea", faixa: "#ffe28a" }; try { return d(...a); } finally { TIPOS.jesus = antes; } };
const RESSUSCITADO = Object.fromEntries(PARTES["mc-16-15-18"].map((p, i) => [i, { d: deBranco(p.d) }]));
const planos = [
  { f: 0, t: "Evangelho de Jesus Cristo segundo São Marcos. Capítulo 16.", limpo: 1, musica: "gloria", pausa: 0.9, som: [[0.2, "passaros"], [1.1, "coro"]], d: capa("MARCOS", 16, CENA) },
  ...trecho("16-manha", 1, 4, { tr: "funde" }),
  respiro(2.8, R[1].d, { k: 1, som: [[0.2, "passaros"], [1.4, "coro"]] }),
  ...trecho("16-manha", 5, 8),
  respiro(2.8, R[2].d, { k: 2, som: [[0.2, "passaros"]] }),
  ...trecho("16-vivo", 9, 11, { tr: "luz" }),
  respiro(2.8, R[3].d, { k: 3, musica: "caminho", som: [[0.2, "passos"], [1.2, "passaros"]] }),
  ...trecho("16-vivo", 12, 13),
  respiro(2.8, R[4].d, { k: 4, som: [[0.2, "vento"]] }),
  ...trecho("16-vivo", 14, 14),
  ...trecho("mc-16-15-18", 15, 18, { tr: "luz", musica: "caminho", ajustes: RESSUSCITADO }),
  respiro(3, R[5].d, { k: 5, musica: "gloria", som: [[0.2, "passos"], [1.2, "passaros"]] }),
  ...trecho("16-vivo", 19, 20, { tr: "luz" }),
  fimDoCapitulo((t, d) => CENA(t + 2, d + 2, 540), "Fim do Evangelho de Marcos"),
];
