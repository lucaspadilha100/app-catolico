// inclui: 19-pecas.js
const capaL19 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)], s = DEITADO ? 1.18 : 1.16;
  return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-240 + t * 12, 330, 1.1) + nuvem(1050 + t * 8, 420, 0.9), 0.2) + cam(c, `<path d="M-1500 ${1020 + pe} Q300 ${970 + pe} 2700 ${1030 + pe} V3200 H-1500Z" fill="#b9cf7e"/><path d="M-1500 ${1110 + pe} H2700 V3200 H-1500Z" fill="#e3c890"/>`
    + g(x + 180, 1150 + pe * 1.28, s, sicomoro19(t, zaqueu19(DEITADO ? -10 : 86, -404, DEITADO ? 1.18 : 0.98, t, { dir: -1, voa: 1, pose: "agarra19", cara: "riso", olhar: 0.6, cima: -0.7 })))
    + clarao(x - 230, 900 + pe, 400, 0.7) + J(x - 230, 1245 + pe, 2.05, t, { dir: 1, pose: "ergue7", cara: "riso", olhar: 0.5, cima: 0.8 }));
};
const planos = [
  { d: capaL19 },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1); return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 960, 460, 0.7) + g(540, 1190, 1.6, mesinha15(270, "")) + g(400, 1072, 1.1, copo15()) + g(680, 1072, 1.1, copo15()) + g(540, 1072, 1.2, pao(1)) + g(860, 1090, 1.4, lamparina(t))); } },
  { d: (t, d) => { const c = zum(t, d, 1.04, 1.12); return igreja(c, t) + cam(c, clarao(540, 820, 560, 0.8) + P("padre", 740, 1225, 2.1, t, { dir: -1, pose: "bencao", cara: "feliz", olhar: 0.6, cima: -0.3, roupa: { estola: "#7a4a94" } }) + quem("moco", 330, 1262, 2.1, t, { dir: 1, ajoelha: 1, pose: "ora", cara: "sereno", olhar: 0.6, cima: 0.2 })); } },
  { d: (t, d) => { const c = vai(t, d, 480, 600, 1.04), n = "tarde"; return ermo(c, t, n) + cam(c, vezes(3, (i) => g(lerp(-160, 200, t / d) + i * 390, 1150, 1.05, camelo19(t + i * 0.3, i, 1)))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1); return vila(c, t, "dia") + cam(c, g(540, 1225, 1.5, mesinha15(230, "")) + g(540, 1100, 0.8, pergaminho(1)) + quem("rute", 270, 1255, 2.05, t, { dir: 1, pose: "aponta7", cara: "feliz", olhar: 0.6, cima: -0.3 }) + quem("menino2", 790, 1255, 1.95, t, { dir: -1, pose: "queixo", cara: "riso", olhar: 0.5, cima: -0.4 }) + quem("menina", 960, 1262, 1.95, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.5, cima: -0.4 })); } },
  { d: (t, d) => { const c = vai(t, d, 600, 480, 1.03); return campo(c, t, "ouro", { cidade: [600, 930, 1.05] }) + cam(c, bando(300, 480, t, 6, "#fff") + g(170, 1240, 1.3, ovelha(t, 1)) + g(330, 1262, 1.2, ovelha(t, 2))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1); return campo(c, t, "ouro") + cam(c, g(560, 1235, 1.9, burrico(t, { mantas: ["#d9583c", "#3f8fb0"], orelha: 20 * S(t * 4) })) + quem("menina2", 250, 1262, 2, t, { dir: 1, pose: "afaga", cara: "riso", olhar: 0.7 }) + quem("menino", 900, 1262, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 })); } },
  { d: (t, d) => { const c = vai(t, d, 480, 600, 1.02); return campo(c, t, "noite", { cidade: [560, 900, 1.25], luz: 1 }) + cam(c, clarao(560, 800, 600, 0.35)) + g(lerp(180, 760, t / d), 520 + S(t * 2) * 20, 1.4, ave(t) + g(56, 0, 0.45, ramoOliva(1, 70))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1); return igreja(c, t) + cam(c, clarao(540, 760, 620, 0.8) + [["idosa", 220], ["moco", 430], ["menina", 660], ["noe", 860], ["mulher2", 1100], ["idoso", -20]].map(([n, x], i) => quem(n, x, 1262 + (i % 2) * 12, 1.9, t, { dir: x < 540 ? 1 : -1, ajoelha: 1, pose: "ora", cara: "reza", cima: 0.5, k: i })).join("")); } },
];
