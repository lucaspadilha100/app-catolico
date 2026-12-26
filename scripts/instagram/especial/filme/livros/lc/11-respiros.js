// inclui: 11-pecas.js
const capaL11 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)];
  return cam(c, ceu("madrugada"), 0.08) + cam(c, nuvem(-200 + t * 10, 330, 1, 0.8, "#ffe3c4") + nuvem(980 + t * 8, 430, 0.9, 0.8, "#ffe3c4"), 0.2) + cam(c, `<path d="M-1500 ${1010 + pe} L-600 ${700 + pe} L-120 ${880 + pe} L300 ${640 + pe} L760 ${880 + pe} L1500 ${720 + pe} L2600 ${1010 + pe}Z" fill="#8f7a9a"/>` + clarao(x, 860 + pe, 760, 0.95) + raios(x, 900 + pe, 900, t, 26, 0.3) + `<path d="M-1500 ${1060 + pe} Q540 ${960 + pe} 2700 ${1060 + pe} V3200 H-1500Z" fill="#7f8a5a"/>`
    + g(x + 640, 1090 + pe, 1.5, oliveira(t, 1)) + g(x - 660, 1100 + pe, 1.6, oliveira(t, 3))
    + ap("joao", x - 290, 1215 + pe, 1.75, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.6, cima: 0.4 }) + ap("pedro", x + 290, 1215 + pe, 1.75, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.6, cima: 0.4 })
    + J(x, 1200 + pe, 2.05, t, { pose: "ergue", cara: "reza", cima: 0.6 }));
};

const planos = [
  { d: capaL11 },
  { d: (t, d) => { const c = zum(t, d, 1.08, 1); return vila(c, t, "noite", { luz: 0.6 }) + cam(c, g(850, 420, 1, `<circle r="64" fill="#fff6d8"/><circle r="170" fill="url(#clarao)" opacity=".6"/>`)) + cam(c, g(300, 1235, 1.5, lanterna(t, 1)) + g(560, 1250, 1.6, ovelha(t)) + g(740, 1255, 1.3, ovelha(t + 1))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.08); return casaDentro(c, t) + cam(c, clarao(540, 1000, 420, 0.6) + g(540, 1220, 1.7, mesa(330, g(-200, -40, 1.05, pao(1)) + g(-90, -44, 1.05, pao(1)) + g(-145, -84, 1.05, pao(1)) + g(90, -34, 1, prato5(vezes(3, (i) => g(-34 + i * 34, -16, 0.55, ovo11(1))))) + g(230, -30, 1, vaso(0.7, "#c2703f"))))); } },
  { d: (t, d) => { const c = vai(t, d, 480, 600, 1.03); return praia(c, t, "ouro") + cam(c, g(620, 1070, 0.55, barco(t)) + bando(300 + 160 * t / d, 470, t, 5, "#7a5a4a") + g(250, 1260, 1, `<path d="M0 0 q40 -26 80 0 q-40 26 -80 0Z" fill="#f3dcc0"/>`)); } },
  { d: (t, d) => { const c = zum(t, d, 1, 1.09); return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 800, 620, 0.7) + g(540, 1235, 1.7, castical11(t))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.07); return salaZ(c, t, "ouro") + cam(c, clarao(540, 980, 520, 0.5) + g(540, 1220, 1.6, banquete11(400)) + g(540, 1120, 1, lamparina(t))); } },
];
