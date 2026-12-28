// inclui: 28-pecas.js
const planos = [
  { d: (t, d, x = 540, b = 0) => { const k = { x0: x, x1: x, y1: b ? 640 : 330, w0: b ? 210 : 250 }; return noiteVivaG([540, 760 - b * 0.4, 1 + 0.05 * (t / d)], t, { n: 300, tinta: 0.2, meio: escadaJ(t, k) + anjosJ(t, { n: 8, v: 0.055, ...k, s0: b ? 0.95 : 1.15 }) + g(x + 10, 1310, 1.1, jacoDormeJ(t, 1)), luzes: diante18G(t, x, b ? 620 : 310, b ? 200 : 230) }); } },
  { d: (t, d) => sulG(panG(t, d, 470, 610, 1.05, xG(850, 890)), t, { h: 0.68, sol: [xG(220, -40), 640], meio: viaja28("jacoMoco", lerp(xG(420, 400), xG(640, 700), t / d), 1240, 1.15, t) }) },
  { d: (t, d) => sonho28(t, d, { c: [540, lerp(xG(860, 880), xG(720, 760), ease(t / d)), 1.06], at: 20 }) },
  { d: (t, d) => betel28(t, d, g(xG(540, 540), 1290, 1.25, marcoJ(t, 1, { oleo: 1 })) + costas21G("jacoMoco", xG(800, 880), lerp(1270, 1220, t / d), lerp(1.5, 1.2, t / d), t, { anda: 1 }), { h: 0.3, sol: [xG(230, -40), 620], seco: 0.2 }) },
];
