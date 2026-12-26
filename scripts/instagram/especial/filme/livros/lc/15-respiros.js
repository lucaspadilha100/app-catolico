// inclui: 15-pecas.js
const capaL15 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)];
  return cam(c, ceu("ouro"), 0.08) + cam(c, nuvem(-200 + t * 10, 330, 1) + nuvem(980 + t * 8, 430, 0.9), 0.2) + cam(c, clarao(x + 260, 860 + pe, 640, 0.9) + `<path d="M-1500 ${960 + pe} Q-200 ${860 + pe} 540 ${940 + pe} T2700 ${900 + pe} V3200 H-1500Z" fill="#b9bf68"/><path d="M-1500 ${1050 + pe} Q540 ${980 + pe} 2700 ${1050 + pe} V3200 H-1500Z" fill="#9fae5a"/><path d="M${x - 60} ${1300 + pe} Q${x + 220} ${1180 + pe} ${x + 330} ${1090 + pe} Q${x + 400} ${1020 + pe} ${x + 350} ${985 + pe} Q${x + 310} ${955 + pe} ${x + 390} ${925 + pe} L${x + 420} ${932 + pe} Q${x + 360} ${958 + pe} ${x + 400} ${988 + pe} Q${x + 470} ${1030 + pe} ${x + 400} ${1110 + pe} Q${x + 330} ${1200 + pe} ${x + 170} ${1330 + pe}Z" fill="#f3dfa8"/>`
    + pobre15(x + 372, 1045 + pe, 0.55, t, { dir: -1, anda: "anda", cara: "triste", olhar: 0.3 })
    + g(x - 400, 1090 + pe, 0.9, casarao15(1, { luz: 1 }))
    + pai15(x - 60, 1230 + pe, 2.15, t, { dir: 1, pose: "abre5", cara: "riso", olhar: 0.7 }));
};
const planos = [
  { d: capaL15 },
  { d: (t, d) => { const c = vai(t, d, 480, 600, 1.03); return colinas(c, t, "dia") + cam(c, rebanho15(t, -420, 1520, 1060, 1290, 40, 1.25, 2)); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1); return casaDentro(c, t, { noite: 1 }) + cam(c, g(540, 1160, 1.6, mesinha15(260, g(150, -26, 1, copo15()))) + g(470, 1106, 1.7, lamparina(t))); } },
  { d: (t, d) => { const c = zum(t, d, 1, 1.07); return sitio15("dia", { x: 540, s: 1.4 })(c, t) + cam(c, bando(620, 470, t, 4, "#5f5a50") + g(1130, 1220, 1.4, galinha(t, 2))); } },
  { d: (t, d) => { const c = zum(t, d, 1, 1.07); return terraco15(c, t, "noite") + cam(c, pai15(360, 1262, 2.35, t, { dir: 1, pose: "lampada", cara: "triste", olhar: 0.8, cima: 0.1, mao: g(6, -6, 0.95, lamparina(t)) })); } },
  { d: (t, d) => { const c = zum(t, d, 1.08, 1); return terraco15(c, t, "madrugada") + cam(c, pai15(320, 1262, 2.45, t, { dir: 1, pose: [[0, "noPeito5"], [1, "vigia15"]], cara: "triste", olhar: 0.8, cima: 0.1 })); } },
  { d: (t, d) => { const c = vai(t, d, 480, 600, 1.03); return trigal6(c, t, "ouro", "") + cam(c, g(330, 1200, 1.4, saco(1)) + g(800, 1190, 1.4, cesto(pao12(0))) + bando(620, 500, t, 4, "#7a5a3a")); } },
];
