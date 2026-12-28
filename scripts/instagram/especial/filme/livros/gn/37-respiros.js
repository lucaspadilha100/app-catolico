// inclui: 37-pecas.js
const planos = [
  // capa: o pai, o filho da túnica e, atrás, os irmãos
  { d: (t, d, x = 540, b = 0) => { const c = [540, 760 - b * 0.4, 1 + 0.05 * (t / d)]; return hebronG({ tendas: [[x - 420, 1096, 1, {}], [x + 430, 1096, 1, { cor: "#7a5240" }]] })(c, t, d, 0.74) + cam(c, clarao(x, 900, 620, 0.7) + filaJG(t, ["simeao", "levi", "ruben"], x - 420, 165, 1110, 1.2, () => ({ cara: "serio", olhar: 0.7 })) + filaJG(t, ["juda", "gad", "da"], x + 130, 165, 1110, 1.2, () => ({ cara: "serio", olhar: -0.7 })) + pG("jaco", x - 160, 1235, 2.05, t, { pose: "abracoG", cara: "riso", olhar: 0.6 }) + pG("jose", x + 90, 1250, 2.15, t, { pose: [[0, "peito"], [1.2, "alegria"]], cara: "riso", olhar: -0.2 })) + tomG(0.74, 0.3) + poG(t, 22); } },
  // a noite no acampamento; as onze estrelas
  { d: (t, d) => { const c = [540, lerp(860, 760, ease(t / d)), 1.05]; return canaaG(c, t, { h: 0.03, estr: 1, nuv: 0, tendas: [[180, 1100, 1.1, { luz: 0.8 }], [880, 1096, 0.9, { fechada: 1 }], [-330, 1096, 1, { fechada: 1 }], [1400, 1096, 1, { luz: 0.6 }]] }) + cam(c, estrelasSonhoG(t, 540, 800, LARGO_G ? 640 : 420, 400, 22, cl(t / 2)) + rebanhoG(t * 0.4, [[430, 1220, 0.9], [560, 1240, 0.95, -1], [690, 1220, 0.85]])); } },
  // o caminho entre Hebron e Siquém
  { d: (t, d) => { const c = [lerp(440, 660, t / d), 800, 1.06]; return siquemG({ sol: [LARGO_G ? 1100 : 820, 380], tendas: [] })(c, t, d, 0.4) + cam(c, bando(300 + t * 160, 480, t, 7, "#6a7a8a") + rebanhoG(t, [[180, 1200, 1.1], [380, 1230, 1.2], [900, 1210, 1.15, -1], [1180, 1230, 1.1], [-260, 1220, 1.1]]) + g(640, 1250, 1.3, `<g transform="translate(0 ${n1(-Math.abs(S(t * 5)) * 70)})">${ovelha(t, 3)}</g>`)); } },
  // de dentro da cisterna, a luz que não apaga
  { d: (t, d) => { const c = [540, lerp(900, 700, ease(t / d)), 1.06]; return fundoCisternaG(c, t, { h: 0.6 }) + cam(c, pG("joseTunica", 540, 1170, 1.6, t, { ajoelha: 1, pose: "orandoG", cara: "reza", cima: [[0, -0.3], [1, 0.5]] })) + poG(t, 24); } },
  // a caravana na noite do deserto
  { d: (t, d) => { const c = [lerp(460, 640, t / d), 800, 1.05]; return dunasG(c, t, { h: 0.95, estr: 1, lua: [LARGO_G ? 1000 : 800, 400] }) + cam(c, caravanaG(t, lerp(760, 960, t / d), 1200, 0.85, { n: 4 }) + pG("joseTunica", lerp(-60, 140, t / d), 1240, 1.25, t, { anda: "anda", cara: "triste", cima: 0.6, olhar: 0.2 })) + tomG(0.95, 0.35); } },
  // o Egito que o espera, ao amanhecer
  { d: (t, d) => { const u = ease(t / d), c = zumG(t, d, 1.12, 1, 540, 860); return egitoG(c, t, { h: lerp(0.24, 0.3, u), sol: [LARGO_G ? 860 : 720, lerp(900, 640, u)] }) + cam(c, pG("joseEscravo", 540, 1230, 1.8, t, { pose: "peito", cara: [[0, "triste"], [1.4, "sereno"]], cima: [[0, 0], [1.3, 0.8]], olhar: 0.3 })) + tomG(0.28, 0.25) + poG(t, 24); } },
];
