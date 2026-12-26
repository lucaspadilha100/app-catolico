// inclui: 6-pecas.js
const capaL6 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)];
  return cam(c, ceu("ouro"), 0.08) + cam(c, nuvem(-200 + t * 10, 330, 1) + nuvem(980 + t * 8, 420, 0.9), 0.2) + cam(c, `<path d="M-1500 ${1010 + pe} L-600 ${640 + pe} L-120 ${880 + pe} L300 ${560 + pe} L760 ${880 + pe} L1500 ${700 + pe} L2600 ${1010 + pe}Z" fill="#c99a7a"/>` + clarao(x, 860 + pe, 760, 0.9) + raios(x, 900 + pe, 900, t, 26, 0.3) + `<rect x="-1500" y="${985 + pe}" width="4200" height="2200" fill="#9cc672"/><path d="M-1500 ${1120 + pe} Q540 ${1080 + pe} 2700 ${1120 + pe} V3200 H-1500Z" fill="#86b45e"/>`
    + quem("menino", x - 285, 1215 + pe, 1.8, t, { ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.6, cima: 0.4 }) + quem("menina2", x + 285, 1215 + pe, 1.8, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.6, cima: 0.4 })
    + J(x, 1205 + pe, 2.05, t, { pose: "acolhe", fala: 1, cara: "riso", olhar: S(t * 1.8) * 0.6 }) + vezes(12, (i) => g(-560 + i * 200, 1250 + pe + (i % 2) * 24, 0.9, flor(t, i, ["#fff", "#f6c95c", "#e8737a"][i % 3]))));
};

const planos = [
  { d: capaL6 },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.08); return serra(c, t, "noite") + cam(c, g(300, 1220, 1.8, oliveira(t, 2, ["#3a4a5a", "#46586a", "#52667a"])) + g(700, 1245, 1.5, ovelha(t)) + g(860, 1255, 1.2, ovelha(t + 1)) + g(560, 1250, 1.4, lamparina(t)) + vezes(9, (i) => `<circle cx="${n1(-300 + i * 200 + S(t * 1.3 + i) * 60)}" cy="${n1(960 + S(t * 1.7 + i * 2) * 120)}" r="8" fill="#fff3a0" opacity="${n1((0.5 + 0.5 * S(t * 4 + i)) * 10) / 10}"/>`)); } },
  { d: (t, d) => { const c = zum(t, d, 1.08, 1); return planicie6(c, t, "ouro", vezes(9, (i) => g(-420 + i * 230, 1250 + (i % 2) * 26, 1.9, flor(t, i, ["#fff", "#f6c95c", "#e8737a"][i % 3]))) + vezes(6, (i) => g(160 + i * 170 + S(t * 1.4 + i) * 50, 720 + S(t * 2 + i * 2) * 120, 1.1, borboleta(t + i, ["#f6c95c", "#e8737a", "#8fd3f5"][i % 3])))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.08); return salaRica6(c, t, 0) + multiplica("#7a86b0", 0.35) + cam(c, clarao(540, 1020, 360, 0.5) + g(540, 1210, 1.7, mesa(330, g(-170, -34, 1, taca5(1, 0)) + g(60, -30, 1, prato5()) + g(210, -34, 0.9, lamparina(t))))); } },
  { d: (t, d) => { const c = vai(t, d, 480, 600, 1.03); return trigal6(c, t, "dia", g(300, 1240, 1.2, medida6(1.7, t, { id: 9 })) + g(lerp(560, 720, t / d), 1255, 1.6, galinha(t * 1.5, 1)) + g(lerp(820, 940, t / d), 1262, 1.1, galinha(t * 1.5 + 1, 2)) + g(-180, 1245, 1.4, burrico(t))) + bando(200 + 260 * t / d, 420, t, 5, "#8a5a34"); } },
];
