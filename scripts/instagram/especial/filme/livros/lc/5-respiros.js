// inclui: 5-pecas.js
const capaL5 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)], m = S(t * 1.6) * 10;
  return cam(c, ceu("ouro"), 0.08) + cam(c, nuvem(-200 + t * 10, 330, 1) + nuvem(980 + t * 8, 420, 0.9), 0.2) + cam(c, monte(930 + pe, 40, 1, "#a98a6a") + clarao(x, 860 + pe, 760, 0.9) + raios(x, 940 + pe, 900, t, 26, 0.35) + `<rect x="-1500" y="${1010 + pe}" width="4200" height="2200" fill="#d98f5a"/>${vezes(16, (i) => `<path d="M${n1(-600 + (i * 263) % 2200 + S(t + i) * 20)} ${1040 + pe + (i % 5) * 46} q40 -12 80 0" stroke="#ffe2b0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`)}`
    + g(x, 1130 + pe + m, 1.75, barco(t, quem("jesus", -72, -6, 1.12, t, { pose: "peito", cara: "riso", olhar: 0.5 }) + quem("pedro", 78, -6, 1.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.5 }) + g(0, 4, 0.9, pilha5(t, 150, 54, 16)), { semVela: 1 }).replace(/^<path[^>]*>/, ""), S(t * 1.6 + 1) * 1.6)
    + onda5(t, 1190 + pe, "#c97c4a", 1, 10) + salta5(x - 330, 1200 + pe, 170, 260, t, 0.4, 1.1, 1.5, PEIXES[1]) + salta5(x + 330, 1200 + pe, -150, 230, t, 1.2, 1.1, 1.4, PEIXES[2]) + salta5(x - 300, 1200 + pe, 140, 220, t, 2.2, 1.1, 1.4, PEIXES[3]));
};

const planos = [
  { d: capaL5 },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.08); return areia5(c, t, "ouro", [[780, 1.2, 1], [1330, 1, -1]]) + cam(c, g(300, 1215, 1.5, tarrafa5(150, 0.35, 90)) + g(lerp(420, 640, t / d), 1250, 1.5, siri5(t)) + g(250, 1080, 1.1, gaivota5(t)) + g(-160, 1240, 1.4, pilha5(t, 200, 120, 22))) + bando(200 + 260 * t / d, 460, t, 5, "#fff"); } },
  { d: (t, d) => { const c = zum(t, d, 1.08, 1); return telhado5(c, t) + cam(c, g(lerp(250, 520, t / d), 985, 1.6, galinha(t * 1.4, 1)) + g(860, 960, 1.1, ave(t, "#fffdf5")) + g(1200, 985, 1.4, galinha(t, 3))); } },
  { d: (t, d) => { const c = zum(t, d, 1, 1.07), u = t / d; return vila(c, t, "ouro") + cam(c, `<rect x="250" y="1110" width="580" height="60" rx="14" fill="#8a5a34"/><rect x="280" y="1166" width="520" height="90" fill="#a5703f"/>` + g(420, 1092, 1.3, montinho(9)) + g(660, 1092, 1.3, montinho(6)) + moeda11(540, 1080 - 120 * Math.abs(S(t * 4)), 1.2, t * 200) + g(lerp(60, 210, u), 1255, 1.5, galinha(t * 1.5, 2)) + g(1180, 1245, 1.5, burrico(t))); } },
  { d: (t, d) => { const c = zum(t, d, 1.05, 1); return vila(c, t, "noite", { luz: 1 }) + cam(c, vezes(8, (i) => g(-400 + i * 260, 470 + 50 * S(i * 1.8), 0.9, lanterna(t + i, 1), S(t * 1.5 + i) * 7)) + g(620, 1245, 1.6, ovelha(t)) + g(380, 1255, 1.4, galinha(t, 1))); } },
];
