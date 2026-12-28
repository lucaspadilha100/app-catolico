// inclui: 34-pecas.js
const planos = [
  { d: (t, d, x = 540, b = 0) => canaaG([540, 760 - b * 0.4, 1 + 0.05 * (t / d)], t, { h: 0.755, seco: 0.35, arv: 0, flor: 0, fundo: g(0, 60, 1, montes3) + tendaAbG(x - (b ? 330 : 420), 1140, 0.85, t, { luz: 1 }) + tendaAbG(x + (b ? 300 : 420), 1130, 0.78, t, { cor: 2, luz: 1 }), meio: quemG("jaco34", x, 1330, b ? 2 : 2.2, t, { ...cajado3, cara: "triste", olhar: -0.5, cima: -0.2 }) }) },
  { d: (t, d) => escuro34(t, d, { lua: 1, nn: 9, ap: -1, meio: vento34(t, 1200, 0.35) }) },
  { d: (t, d) => tendas34(t, d, quemG("jaco34", xG(540, 540), 1330, 1.7, t, { ajoelha: 1, pose: "ora", cara: "triste", cima: 0.5 }) + g(xG(800, 860), 1330, 1.1, fogueiraG(t)), { h: 0.93, luz: 1, estr: 1, z1: 1.05 }) },
  { d: (t, d) => longe34(t, d, { h: lerp(0.78, 0.92, cl(t / d)), luzC: 1, estr: 0.6, cs: xG(0.8, 1), z1: 1.05 }) },
  { d: (t, d) => canaaG(zumG(t, d, 1, 1.05, 540, xG(860, 880)), t, { h: 0.27, seco: 0.3, arv: 0, flor: 0, estr: 0.3, fundo: g(0, 60, 1, montes3) + tendaAbG(540, 1130, 0.8, t, { luz: 1 }), meio: vento34(t, 1180, 0.2) }) },
  { d: (t, d) => { const c = [540, lerp(xG(960, 940), xG(760, 800), ease(t / d)), 1.04]; return tendas34(t, d, costas21G("jaco34", 540, 1330, 1.5, t, { maos: [[96, -196], [-96, -196]] }), { c, h: 0.94, luz: 1, estr: 1 }); } },
];
