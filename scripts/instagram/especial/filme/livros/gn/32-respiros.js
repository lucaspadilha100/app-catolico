// inclui: 32-pecas.js
const planos = [
  { d: (t, d, x = 540, b = 0) => { const s = b ? 1.55 : 1.8; return jaboc32(t, d, homem32(t, x + 150, 1280, s * 1.1, { dir: -1, pose: "abencoaG", raios: 1 }) + q30("jaco", x - 130, 1310, s, t, { ajoelha: 1, pose: "maosJuntas21G", cara: "sereno", cima: 0.6, olhar: 0.5 }), { h: 0.16, estr: 0.8, c: [540, 770 - b * 0.4, 1 + 0.05 * (t / d)] }); } },
  { d: (t, d) => jaboc32(t, d, vai31(t, d, xG(560, 700), xG(760, 960), 1300, xG(0.62, 0.72), ["camelo:raquel", "camelo:lia", "jumento", "ovelha", "cabra"]), { h: 0.36, luzes: bando(lerp(300, 620, t / d), xG(420, 480), t, 5, "#5a4a3c"), c: [540, xG(860, 920), lerp(1.12, 1.02, ease(t / d))] }) },
  { d: (t, d) => acampa32(t, d, "", { h: 0.02, lua: [xG(330, 200), 380], c: panG(t, d, 490, 590, 1.05, xG(850, 910)) }) },
  { d: (t, d) => jaboc32(t, d, g(xG(320, 200), 1310, 1.2, ovelha(t * 0.4, 1)) + g(xG(720, 800), 1290, [-1, 1], cordeiroG(t * 0.4, 2)) + fogo31(t, xG(530, 520), 1290, 0.7), { h: 0.92, estr: 0.6, fundo: "", c: [lerp(500, 580, t / d), xG(860, 920), 1.05] }) },
  { d: (t, d) => jaboc32(t, d, "", { h: 0.04, estr: 1, lua: [xG(700, 860), 360], c: [540, lerp(xG(820, 870), xG(880, 940), ease(t / d)), 1.05] }) },
  { d: (t, d) => deserto31(t, d, manca32(t, lerp(xG(420, 420), xG(560, 600), (t % 6) / 6), 1310, 1.8), { h: 0.33, sol: [xG(870, 1180), 620] }) },
];
