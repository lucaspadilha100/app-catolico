// inclui: 5-pecas.js
// a capa: Jesus sentado no monte, com o povo à volta
const capaM5 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)];
  return cam(c, ceu("ouro"), 0.08) + cam(c, nuvem(-200 + t * 10, 330, 1) + nuvem(980 + t * 8, 420, 0.9), 0.2)
    + cam(c, clarao(x, 860 + pe, 820, 0.9) + raios(x, 820 + pe, 900, t, 28, 0.3) + `<path d="M-1500 ${960 + pe} L-760 ${790 + pe} L-300 ${860 + pe} L200 ${760 + pe} L700 ${850 + pe} L1200 ${770 + pe} L2600 ${960 + pe}Z" fill="#e0b98a"/><rect x="-1500" y="${930 + pe}" width="4200" height="220" fill="#e6c58e"/>` + vezes(12, (i) => `<path d="M${n1(((sem(i) * 3000 + t * 30) % 3200) - 1100)} ${n1(950 + pe + sem(i + 8) * 70)} q34 -8 68 0" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none"/>`)
      + `<path d="M-1500 ${1180 + pe} Q${x - 700} ${1010 + pe} ${x} ${1030 + pe} T2700 ${1180 + pe} V3300 H-1500Z" fill="#a9b456"/><path d="M-1500 ${1270 + pe} Q${x - 500} ${1150 + pe} ${x} ${1156 + pe} T2700 ${1270 + pe} V3300 H-1500Z" fill="#94a048"/>` + (DEITADO ? g(-330, 1180, 1.6, oliveira(t, 1, OLIVA.ouro)) + g(1480, 1180, 1.5, oliveira(t, 3, OLIVA.ouro)) : "")
      + vezes(14, (i) => g(-560 + i * 170, 1225 + pe + (i % 3) * 30, 0.8, flor(t, i, ["#fff", "#f6c95c", "#e8737a"][i % 3])))
      + quem("menina2", x - 295, 1235 + pe, 2, t, { ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.6, cima: 0.5 }) + quem("rapaz", x + 300, 1235 + pe, 2, t, { dir: -1, ajoelha: 1, pose: "peito", cara: "riso", olhar: 0.6, cima: 0.5 }))
    + cam(c, mestre5(x, 1190 + pe, 2, t, { pose: "acolhe", fala: 1, cara: "riso", olhar: S(t * 1.8) * 0.6 }));
};
const planos = [
  { d: capaM5 },
  { d: (t, d) => monte5(zum(t, d, 1.02, 1.08), t, "ouro", vezes(7, (i) => g(170 + i * 130 + S(t * 1.4 + i) * 46, 780 + S(t * 2 + i * 2) * 150, 1.2, borboleta(t + i, ["#f6c95c", "#e8737a", "#8fd3f5"][i % 3]))) + g(330, 1262, 1.8, lirio12(t, 1)) + g(760, 1270, 1.5, lirio12(t + 1, 1))) },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.12, 540, 860); return serra(c, t, "noite", { semVila: 1 }) + cam(c, g(540, 1200, 1.7, casaPobre12(t, 1)) + clarao(540, 960, 420, 0.7) + g(180, 1262, 1.2, ovelha(t)) + g(310, 1280, 1, ovelha(t, 2)) + g(960, 1230, 1.4, oliveira(t, 1, OLIVA.noite))); } },
  { d: (t, d) => { const c = zum(t, d, 1.04, 1.12); return salaZ(c, t, "ouro") + cam(c, clarao(540, 1000, 420, 0.6) + g(540, 1180, 1.6, mesa(330, g(0, -44, 1.5, pao(1)) + g(-150, -40, 1.2, copo15(1)) + g(150, -40, 1.2, copo15(1, "#8a6a3a")))) + g(lerp(200, 380, ease(t / 1.4)), 760, 1, borboleta(t, "#f6c95c"))); } },
  { d: (t, d) => { const c = vai(t, d, 480, 600, 1.04); return relva(c, t, "ouro") + bando(120 + t * 200, 480, t, 6, "#fff") + cam(c, g(170, 1230, 1.5, oliveira(t, 2, OLIVA.ouro)) + g(840, 1262, 1.2, passaro12(t, 1)) + g(950, 1268, 1.1, passaro12(t, 4))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.08); return cam(c, ceu("dia"), 0.08) + cam(c, `<path d="M-1300 1030 Q540 960 2400 1030 V2600 H-1300Z" fill="#a9c76a"/>`, 0.7) + cam(c, nuvem(280, 380, 1.5) + nuvem(540, 340, 1.7) + nuvem(80, 360, 1.3)) + chuva(t, 50, 0.5) + clarao(900, 420, 420, 0.9) + cam(c, `<path d="M-1300 1190 Q540 1120 2400 1190 V2600 H-1300Z" fill="#7fae55"/>` + vezes(9, (i) => g(-300 + i * 200, 1230 + (i % 2) * 34, 1.4 * pop(t, 0.2 + i * 0.12, 0.7), flor(t, i, ["#fff", "#f6c95c", "#e8737a"][i % 3])))); } },
];
