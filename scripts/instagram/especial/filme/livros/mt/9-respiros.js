// inclui: 9-pecas.js
// a capa: Jesus estende a mão a Mateus, que se levanta da banca de impostos
const capaM9 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)], l = DEITADO ? 0 : 60;
  return F5.vila("ouro")([c[0], c[1] - pe * 0.98, c[2]], t, d) + cam(c, clarao(x, 760 + pe, 760, 0.9) + raios(x, 740 + pe, 820, t, 26, 0.22)
    + `<g transform="translate(0 ${pe})">${posto9(x + 260 - l, t, ap("mateus", x + 250 - l, 1080, 1.95, t, { dir: -1, pose: [[0, "maos"], [0.9, "noPeito5"]], cara: [[0, "surpresa"], [1.2, "riso"]], olhar: 0.7, cima: 0.2 }), { a: 190 })}${J(x - 250 + l, 1262, 2.4, t, { pose: "acolhe", cara: "riso", olhar: 0.7 })}</g>`);
};
const planos = [
  { d: capaM9 },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.12); return F5.vila("ouro")(c, t, d) + cam(c, g(540, 1240, 1.8, rolinho9) + g(300, 1262, 1.2, flor(t, 1, "#ff8fa6")) + g(800, 1262, 1.3, flor(t, 2, "#fff1a0")) + g(560, 1170 - Math.abs(S(t * 4)) * 30, 1.5, passaro12(t, 1))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.12, 540, 1000); return F5.vila("tarde")(c, t, d) + cam(c, posto9(540, t, "", { a: 120 }) + g(700, 1004, 0.8, moeda11(0, -36, 1, 0)) + g(400, 996 - Math.abs(S(t * 3)) * 40, 1.3, passaro12(t, 2))); } },
  { d: (t, d) => { const c = vai(t, d, 600, 480, 1.04); return colinas(c, t, "ouro") + cam(c, g(300, 1262, 1.5, vaso(1, "#b9703f")) + g(560, 1262, 1.9, vaso(1, "#c9854f")) + g(820, 1262, 1.4, vaso(1, "#a8653f")) + g(lerp(420, 640, ease(t / 1.6)), 760, 1.2, borboleta(t, "#e8737a"))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.12, 540, 900); return salaZ(c, t, "ouro") + cam(c, clarao(400, 900, 420, 0.7) + g(500, 1240, 1.5, cama(`<ellipse cx="-190" cy="-78" rx="92" ry="34" fill="#fff8e8"/><path d="M-60 -62 Q100 -110 300 -62Z" fill="#8fb0d8"/>`)) + g(880, 1240, 1.2, lirio12(t, 1)) + g(200, 700 + S(t * 2) * 20, 1.1, borboleta(t, "#f6c95c"))); } },
  { d: (t, d) => { const c = vai(t, d, 470, 600, 1.04); return serra(c, t, "dia") + cam(c, `<path d="M300 1262 L360 880" stroke="#7d5230" stroke-width="16" stroke-linecap="round"/>` + g(620, 1262, 1.7, oliveira(t, 2, OLIVA.dia))) + bando(200 + t * 90, 420, t, 6, "#fff"); } },
];
