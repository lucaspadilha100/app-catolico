// inclui: 11-pecas.js
const planos = [
  // capa: Antioquia, e Barnabé com Saulo no meio do povo
  { d: (t, d, x = 540, b = 0) => { const y = b * 0.62; return antioquia11("ouro")([540, 760 - y * 0.6, lerp(1, 1.04, t / d)], t) + clarao(x, 520 + y, 800, 0.45) + gente9(t, [ANT11[1], x - 400, 1235 + y, 1.75, "alegria", "riso", { dir: 1 }], ["barnabe", x - 190, 1255 + y, 1.95, "acena", "riso", { dir: 1 }], [paulo, x + 40, 1255 + y, 1.95, "peito", "riso", { olhar: 0 }], [CIRENE11[0], x + 260, 1245 + y, 1.85, "peito", "riso", { dir: -1 }], [ANT11[4], x + 440, 1235 + y, 1.75, "ora", "riso", { dir: -1 }], [ANT11[5], x + 150, 1310 + y, 1.65, "alegria", "riso"]); } },
  // a noite em Jerusalém: a conversa continua, a coruja escuta
  { d: (t, d) => { const c = zum(t, d, 1, 1.08, 600, 780); return ceu9(c, t, "noite") + cam(c, porta9(620, 0.5, { luz: 1 }) + `<path d="M-1300 1134 H2400 V2500 H-1300Z" fill="#4a4f74"/>` + clarao(620, 1000, 420, 0.5) + g(390, 440, 1.4, coruja9(t, 1)) + g(230, 1260, 1.5, gato9(t, 2)) + sombra11(op(0.5, DISCUTE11[0](600, 1130, 1.2, t, { pose: "queixo" })))); } },
  // o rio de Antioquia, crianças na ponte
  { d: (t, d) => { const u = t / d, c = [lerp(480, 600, u), 800, 1.04]; return antioquia11("dia")(c, t) + cam(c, gente9(t, [ANT11[5], lerp(120, 480, u), 1290, 1.75, "corre", "riso", { dir: 1, pose: "alegria" }], [ANT11[6], lerp(-80, 280, u), 1300, 1.7, "corre", "riso", { dir: 1, pose: "alegria" }], ["idosa", 900, 1280, 1.75, "carrega", "riso", { dir: -1, mao: g(20, 0, 0.6, cesto("#c98a4a")) }]) + g(lerp(300, 700, u), 1330, 1.2, galinha(t, 2, { corre: 1, susto: 1 }))); } },
  // Barnabé pergunta por Saulo a quem não pode responder
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1, 560, 830); return tarso11("tarde")(c, t) + cam(c, at("barnabe", 250, 1245, 2, t, { dir: 1, pose: [[0, "maos"], [1.5, "queixo"]], cara: [[0, "feliz"], [1.4, "surpresa"]], olhar: 0.7, fala: [[0, 1], [1.2, 0]] }) + g(690, 1255, 1.4, camelo9(t, 0, 2))); } },
  // a oficina de tendas ao pôr do sol
  { d: (t, d) => { const u = t / d, c = [lerp(480, 600, u), 790, 1.03]; return oficina11("tarde")(c, t) + cam(c, paulo(620, 1245, 2.1, t, { dir: -1, pose: "costura9", cara: "sereno", olhar: 0.2, cima: -0.4 }) + g(300, 1270, 1.4, cabra9(t, 1, { come: 1 })) + g(930, 1300, 1.35, gato9(t, 3))); } },
];
