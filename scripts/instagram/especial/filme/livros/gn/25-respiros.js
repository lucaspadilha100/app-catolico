// inclui: 25-pecas.js
const planos = [
  { d: (t, d, x = 540, b = 0) => { const c = [540, 760 - b * 0.4, 1 + 0.05 * (t / d)], s = b ? 1.7 : 1.9; return casa25(c, t, { h: 0.7, tx: x - 330, ts: 1.05, t2: 0, meio: G24("jaco", x - 210, x - 210, 1268, s, t, "mexe25G sereno 0.4 -0.3") + g(x + 40, 1280, 1.05, panela25(t)) + G24("esau", x + 300, x + 300, 1268, s, t, "vira peito feliz 0.5") }); } },
  { d: (t, d) => mambreG(zumG(t, d, 1.02, 1.1, 540, xG(850, 880)), t, { h: 0.72, luz: 1, meio: g(xG(250, 100), 1290, 1.3, ovelha(t * 0.6)) + g(xG(430, 330), 1310, 1, cordeiroG(t)) + g(lerp(200, 720, t / d), 520, 0.8, ave(t, "#fff")) }) },
  { d: (t, d) => campo23G(zumG(t, d, 1.02, 1.1, 540, xG(850, 880)), t, { h: 0.29, fech: 1, meio: canteirinhoG(t, xG(-60, -480), xG(1140, 1560), 1290, 16, { k: 5, dy: 60, s: 1 }) + g(lerp(720, 420, t / d), 560, 0.8, viraG(ave(t, "#fff"))) }) },
  { d: (t, d) => acampa25(panG(t, d, 440, 640, 1.05, xG(850, 880)), t, { h: 0.88, acesa: 1, meio: g(xG(560, 540), 1290, 1.2, fogueiraG(t)) + cam24(t, 240, 80, 1290, 1.1, "deita", { k: 1 }) + cam24(t, 870, 1020, 1290, 1.1, "deita", { k: 3, vira: 1, manta: "#4f8a80" }), luzes: luaG(xG(800, 1060), 430, 66, t) }) },
  { d: (t, d) => tenda24(zumG(t, d, 1.02, 1.12, 540, xG(880, 910)), t, { h: 0.3, porta: xG(850, 1200), lamp: xG(260, 60), meio: g(540, 1270, xG(1.7, 1.75), berco25(t)), luzes: luz24(540, 1020, 380, 0.4) + poG(t, 16, { w: 900 }) }) },
  { d: (t, d) => casa25(panG(t, d, 470, 620, 1.05, xG(850, 880)), t, { h: 0.9, estr: 1, acesa: 1, meio: g(xG(560, 520), 1285, 1.15, panela25(t)) + g(xG(820, 860), 1290, 1.2, caoDorme18G(t)), luzes: luaG(xG(800, 1060), 420, 64, t) }) },
];
