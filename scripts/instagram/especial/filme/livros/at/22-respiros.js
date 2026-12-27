// inclui: 22-pecas.js
const planos = [
  // capa: a luz do céu na estrada de Damasco
  { d: (t, d, x = 540, b = 0) => { const y = b * 0.62, c = [540, 760, 1]; return estrada9("dia", { cidade: [x + 460, 0.8] })(c, t) + multiplica("#8a88c0", 0.25) + luzDoCeu9(t, 0.95, x) + cam(c, clarao(x, 960 + y, 620, 0.6) + TURMA9[1](x - 360, 1200 + y, 1.75, t, { dir: 1, pose: "cobre", cara: "surpresa", cima: 0.6 }) + TURMA9[0](x + 370, 1200 + y, 1.75, t, { dir: -1, pose: "nosOlhos", cara: "surpresa", cima: 0.6 }) + paulo(x, 1250 + y, 2.2, t, { ajoelha: 1, dir: 1, pose: "maos", cara: "surpresa", cima: 0.8 })); } },
  // o muro da escada: os pombos também escutam
  { d: (t, d) => { const c = [540, lerp(800, 770, t / d), lerp(1.04, 1.12, t / d)]; return ESC22.ouro(c, t) + cam(c, [[330, 1020, 1], [470, 1096, 2], [640, 1096, 3], [760, 1020, 4]].map(([x, y, k]) => g(x, y, 1.15, pombo21(t, k, { bica: k % 2 }))).join("") + gente9(t, ["c1", 230, 1290, 2, "queixo", "surpresa", { dir: 1, cima: 0.4 }], ["menino2", 850, 1290, 2, "dedo12", "riso", { dir: -1 }])); } },
  // a estrada de Damasco sozinha, com o jumento que ficou
  { d: (t, d) => { const c = [lerp(470, 610, t / d), 790, 1.02]; return estrada9("tarde", { cidade: [1050, 0.85] })(c, t) + cam(c, g(lerp(300, 430, t / d), 1260, 1.7, jumento(t, 1) + g(0, -150, 0.8, saco11("#c49a62")))) + borboletas(t); } },
  // Ananias e Saulo à mesa
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1, 540, 840); return casaJ22()(c, t) + cam(c, gente9(t, [(x, y, s, tt, o) => at("ananiasDeDamasco", x, y, s, tt, o), 250, 1240, 2.05, "oferece", "riso", { dir: 1, mao: g(-6, 0, 0.6, pao()) }], [paulo, 720, 1245, 2.1, "come9", "riso", { dir: -1 }]) + g(500, 1255, 1.2, mesaDePao(320, g(-110, -44, 0.8, pao()) + g(0, -30, 1, copo) + g(100, -44, 0.8, pao()))) + g(960, 1310, 1.3, gato9(t, 4, { cor: "#d99a5a" }))); } },
  // o Templo ao amanhecer
  { d: (t, d) => { const c = [540, lerp(820, 760, t / d), lerp(1, 1.08, t / d)]; return templo21("ouro")(c, t) + clarao(540, 620, 900, 0.5) + bando(140 + t * 170, 400, t, 6, "#fff") + cam(c, g(330, 1300, 1.3, pombo21(t, 1, { bica: 1 })) + g(700, 1320, 1.3, pombo21(t, 2)) + g(860, 1290, 1.2, pombo21(t, 3, { bica: 1 }))); } },
  // a poeira que baixa, e a galinha que se sacode
  { d: (t, d) => { const c = [lerp(580, 500, t / d), 790, 1.03]; return muralha9("tarde", { topo: 300 })(c, t) + cam(c, g(420, 1290, 1.7, galinha(t, 1, { bica: 1 })) + g(760, 1300, 1.6, galinha(t + 1, 0)) + poeiraNoAr22(t, 420, 1230, 2)) + poeira(t, 40, "#f0d6a8"); } },
  // Paulo solto diante do conselho
  { d: (t, d) => { const c = [540, 790, lerp(1.02, 1.12, t / d)]; return conselho(c, t) + clarao(540, 800, 620, 0.4) + cam(c, paulo(540, 1255, 2.2, t, { dir: 1, pose: "peito", cara: "feliz", olhar: S(t) * 0.5 })); } },
];
