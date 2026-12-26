// inclui: 3-pecas.js
const PEC3 = VISTA[0] ? 0 : 370;
const capa3 = (t, d, x0 = 540) => {
  const lado = x0 > 600, z = lerp(1, 1.03, t / d), x = lado ? x0 - 5 : x0, c = [540, 790 - PEC3 / z, z], q = lado ? 290 : 245;
  return terraco(c, t, "noite", { lua: lado ? 700 : 1010, semVasos: !lado }) + luzVela(x, 1010 + PEC3, 780, t) + cam(c, almofada(x - q, 1345, 2.3, "#a5483c") + almofada(x + q, 1345, 2.3, "#4f7f86") + nico(x + q, 1170, 2.2, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "feliz", olhar: 0.6, k: 2.3 }) + J3(x - q, 1170, 2.4, t, { ajoelha: 1, pose: [[0, "maos"], [0.6, "segue3"]], cara: "riso", olhar: 0.5 }) + mesinha(t, x, 1250, 1));
};
const planos = [
  { d: (t, d, x) => capa3(t, d, x) },
  { d: (t, d) => { const c = [lerp(400, 700, t / d), 760, 1.02]; return porta(c, t, "noite", { luz: 0.8 }) + cam(c, [[60, 1.9], [1030, 2], [-330, 1.8], [1400, 1.9]].map(([x, s], i) => g(x, 1250, s, `<g transform="skewX(${n1(-8 + S(t * 5 + i) * 4)})">${oliveira(t * 3, i, OLIVA.madrugada)}</g>`)).join("") + g(520, 1290, 1.6, vira(burrico(t)))) + sopro(t, 10, 0.75) + folhas3(t, 16); } },
  { d: (t, d) => { const u = t / d, x = lerp(420, 640, u), c = [540, 790, 1.02]; return vila(c, t, "madrugada") + op(u, cam(c, ceu("ouro"), 0.08)) + op(u, vila(c, t, "ouro")) + clarao(860, lerp(900, 640, u), 800, 0.9) + cam(c, nico(x, 1230, 2.25, t, { anda: "anda", pose: "lampada", cara: [[0, "feliz"], [1.2, "riso"]], olhar: [[0, 0.5], [1, -0.3], [1.8, 0.5]], cima: [[0, 0], [1.2, 0.6]], mao: lanterna(t, 0.7) }) + g(900, 1270, 1.5, vira(galo(t))) + g(110, 1280, 1.3, galinha(t))); } },
  { d: (t, d) => { const c = [540, 800, lerp(1.08, 1, t / d)]; return jordao(c, t, "ouro") + cam(c, [[180, 1210, 1.8, 0], [420, 1260, 1.9, 1], [880, 1220, 1.8, 2], [-180, 1250, 1.8, 3], [1240, 1260, 1.9, 4]].map(([x, y, s, i]) => g(x, y, s, i % 2 ? vira(ovelha(t, i)) : ovelha(t + i, i))).join("") + P("menina", 650, 1255, 2.4, t, { pose: "acena", cara: "riso", olhar: 0.4, k: 3 })) + bando(150 + t * 170, 400, t, 6, "#fff"); } },
];
