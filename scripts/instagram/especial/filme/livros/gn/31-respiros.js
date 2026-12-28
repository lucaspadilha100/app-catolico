// inclui: 31-pecas.js
const planos = [
  { d: (t, d, x = 540, b = 0) => { const s = b ? 0.82 : 0.95; return galaad31(t, d, g(x + (b ? 210 : 260), 1300, s, montadoG("raquel", t, { anda: 1, k: 1 }, { cara: "sereno", olhar: 0.4 })) + g(x - (b ? 180 : 170), 1310, s * 0.95, montadoG("lia", t, { anda: 1, k: 3, manta: "#4f8a80" }, { cara: "sereno", olhar: 0.4 })) + q30("jaco", x + (b ? 10 : 20), 1360, b ? 1.5 : 1.6, t, { anda: "anda", pose: "bastaoAndaG", mao: cajadoAbG, cara: "sereno", olhar: 0.4 }), { h: 0.36, c: [540, 760 - b * 0.4, 1 + 0.05 * (t / d)] }); } },
  { d: (t, d) => haraG(cz31(t, d, {}), t, { h: 0.22, estr: 0.5, luz: 1, meio: costas21G("jaco", xG(360, 320), 1310, 1.9, t, { olhar: 0.3 }) + g(xG(720, 780), 1310, 1.15, cameloAbG(t, { carga: 2 })) }) },
  { d: (t, d) => galaad31(t, d, "", { h: 0.03, estr: 1, escuro: 0.6, fundo: tendasJ31(t, { luz: 1 }) + tendasL31(t, { luz: 1 }), lua: [xG(560, 620), 380], c: panG(t, d, 490, 590, 1.05, xG(860, 920)) }) },
  { d: (t, d) => tenda31(t, d, sentada31(t, xG(400, 380), 1330, 2.1, { cara: "triste", olhar: -0.3, cima: -0.5 }), { h: 0.72, porta: xG(860, 1080) }) },
  { d: (t, d) => galaad31(t, d, "", { h: lerp(0.95, 1.2, t / d) % 1, estr: 0.6 * (1 - t / d), fundo: tendasJ31(t) + tendasL31(t), c: panG(t, d, 590, 490, 1.05, xG(840, 900)) }) },
  { d: (t, d) => galaad31(t, d, g(xG(620, 660), 1300, 1.15, monteJ2(t, 1, 1)) + g(xG(230, 200), 1290, 1.05, marcoJ(t, 1, {})), { h: 0.03, estr: 1, escuro: 0.5, lua: [xG(300, 160), 400], fundo: tendaAbG(xG(960, 1240), 1130, 0.6, t, { luz: 1 }) }) },
];
