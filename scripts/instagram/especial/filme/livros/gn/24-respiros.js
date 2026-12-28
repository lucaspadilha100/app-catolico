// inclui: 24-pecas.js
const planos = [
  { d: (t, d, x = 540, b = 0) => { const c = [540, 760 - b * 0.4, 1 + 0.05 * (t / d)], s = b ? 1.8 : 2.05; return fora24(c, t, { h: 0.71, cx: x + 220, vy: 980, sol: [x - 330, 720], meio: g(x - 330, 1240, 0.95, cam24(t, 0, 0, 0, 1, "", { carga: 1 })) + g(x + 340, 1262, 1.1, pocoG(t)) + comCantaro24("rebeca", x + 70, x + 70, 1275, s, t + 0.7, "feliz 0.4") }); } },
  { d: (t, d) => imenso21G(panG(t, d, 460, 620, 1.05, xG(850, 880)), t, { h: 0.95, meio: carav24(t, lerp(xG(560, 560), xG(740, 860), t / d), 1285, 1.1), luzes: luaG(xG(260, 60), 440, 70, t) + estrelinha(xG(820, 1100), 420, 4 + 0.4 * S(t * 4), t * 8) }) },
  { d: (t, d) => fora24(zumG(t, d, 1.02, 1.1, 540, xG(870, 890)), t, { h: 0.77, estr: 0.6, cx: xG(700, 1000), vs: 1.15, meio: mocas24(t, xG(120, -260), xG(960, 1100), 1285, 1.5, t * 34) }) },
  { d: (t, d) => casa24(zumG(t, d, 1.1, 1.02, 540, xG(840, 880)), t, { h: 0.94, aceso: 1, estr: 1, px: xG(700, 1000), meio: g(xG(240, 60), 1285, 1.3, caoDorme18G(t)) + g(xG(430, 380), 1290, 1.2, feno24()), luzes: luaG(xG(300, 160), 430, 66, t) + clarao(xG(700, 1000), 1080, 300, 0.35) }) },
  { d: (t, d) => imenso21G(panG(t, d, 460, 640, 1.05, xG(850, 880)), t, { h: 0.28, sol: [xG(840, 1100), 860], meio: caravanaG(t, lerp(xG(700, 700), xG(880, 1040), t / d), 1285, 1.15, ["servo24", "camelo:rebeca", "camelo:ama24", "camelo"]) + g(lerp(xG(300, 0), xG(560, 420), t / d), 520, 0.8, ave(t, "#fff")) }) },
  { d: (t, d) => noiteVivaG(zumG(t, d, 1.02, 1.1, 540, xG(840, 880)), t, { n: 280, tinta: 0.2, fundo: tendaAbG(xG(540, 540), 1150, 1.3, t, { cor: 3, luz: 1 }), meio: g(xG(200, 60), 1285, 1.1, ovelha(t * 0.4)) + cam24(t, 880, 1080, 1262, 1.05, "deita", { vira: 1, manta: "#8a5a94" }), luzes: clarao(540, 1090, 380, 0.5) }) },
];
