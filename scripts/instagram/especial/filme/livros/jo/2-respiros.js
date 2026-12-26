// inclui: 2-pecas.js
const PEC2 = VISTA[0] ? 0 : 390;
const capaJoao2 = (t, d, x0 = 540) => {
  const lado = x0 > 600, x = lado ? x0 - 60 : x0, c = [540, 790 - PEC2 / lerp(1, 1.04, t / d), lerp(1, 1.04, t / d)], q = 0.7;
  return cana(c, t, "ouro") + cam(c, clarao(x, 860, 640, 0.8)
    + (lado ? "" : noivo(x - 370, 1190, 1.95, t, { pose: "palmas", olhar: 0.6 }))
    + mae(x + 335, 1200, 2.05, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 })
    + (VISTA[0] ? noivo(x + 565, 1200, 2, t, { dir: -1, pose: "palmas", olhar: 0.6 }) : "")
    + J2(x, 1225, 2.7, t, { pose: [[0, "maos"], [q, "peito"], [2.4, "maos"]], cara: "riso", olhar: [[0, 0], [2, -0.5], [3, 0.5], [4, 0]] })
    + talhaPedra(x - 240, 1330, 1.05, t, { cor: "#8a1f35" }) + talhaPedra(x + 235, 1345, 1.05, t, { cor: "#8a1f35" })) + flores(t, 14);
};
const planos = [
  { d: (t, d, x) => capaJoao2(t, d, x) },
  { d: (t, d) => { const c = [540, 780, lerp(1, 1.07, t / d)], N = [["menina", 0], ["menino", 1], ["menina2", 2], ["menino2", 3], ["menina", 4], ["menino", 5]]; return cana(c, t, "noite") + cam(c, clarao(540, 960, 700, 0.6) + N.map(([n, i]) => { const a = t * 1.3 + i * PI / 3; return [S(a), P(n, 540 + C(a) * 470, 1215 + S(a) * 60 + salto(t % 0.6, 0.02 * i, 26, 0.4), 2.1 + S(a) * 0.2, t, { dir: S(a) > 0 ? -1 : 1, pose: "alegria", cara: "riso", k: i * 2, olhar: 0.3 })]; }).sort((a, b) => a[0] - b[0]).map((z) => z[1]).join("") + P("homem2", -280, 1210, 2, t, { pose: "ergue", cara: "riso", mao: pandeiro(t, 0.9) }) + P("idosa", 1350, 1210, 2, t, { dir: -1, pose: "palmas", cara: "riso" })) + flores(t, 10); } },
  { d: (t, d) => { const u = t / d, x = t * 90, c = [540 + x, 780, 1.02]; return campo(c, t, "madrugada") + cam(c, g(980 + x * 0.5, 1090, 1.05, cidade(1.05, "ouro")), 1) + cam(c, [["homem", 40], ["mulher", 210], ["idoso", 560], ["menino2", 390]].map(([n, px], i) => P(n, px + x, 1235 + (i % 2) * 20, 1.7, t, { anda: "anda", cara: "riso", olhar: 0.6, k: i * 2, pose: i === 2 ? "lampada" : 0 })).join("") + g(-120 + x, 1270, 1.2, ovelha(t * 2)) + g(-330 + x, 1262, 1.3, ovelha(t * 2, 1))) + bando(180 + 500 * u, 420, t, 5, "#fff"); } },
  { d: (t, d) => { const u = t / d, c = [540, lerp(720, 800, u), lerp(1.1, 1, u)]; return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 100, 900), 0.12) + `<circle cx="300" cy="400" r="78" fill="#fdf3cf"/>` + clarao(300, 400, 380, 0.4) + cam(c, g(540, 1130, 1.5, cidade(1.5, "noite")) + `<path d="M-1200 1130 Q540 1090 2300 1130 V2500 H-1200Z" fill="#3a4270"/>` + clarao(540, 1000, 700, 0.45) + g(200, 1260, 1.2, ovelha(t * 0.4)) + g(930, 1230, 1.3, oliveira(t, 1, OLIVA.madrugada)) + g(-240, 1220, 1.4, oliveira(t, 2, OLIVA.madrugada))); } },
];
