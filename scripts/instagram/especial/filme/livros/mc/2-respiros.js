// inclui: ../../roteiros/mc-1-14-20.js
const CURADO = { tunica: "#a9c3d6", manto: "#7f9cb5", faixa: "#54708a", pele: 0, cabelo: "#6b4a2a" };
const rolo2 = (s = 1) => g(0, 0, s, `<rect x="-120" y="-34" width="240" height="68" rx="34" fill="#d9a45c"/><path d="M-60 -34 V34 M50 -34 V34" stroke="#8a5a2e" stroke-width="9"/><circle cx="120" r="33" fill="#b9823f"/><circle cx="120" r="18" fill="#d9a45c"/>`);
const planos = [
  { d: (t, d, x, pe) => { const c = [540, 760, lerp(1, 1.05, t / d)], h = pe * 330, u = sai((t - 0.2) / 0.8), y = 1250 + h - Math.abs(S(t * 5)) * 34 * u;
    return aldeia(c, t, "dia") + cam(c, clarao(x, 880 + h, 760, 0.8) + raios(x, 820 + h, 1100, t, 26, 0.4)
      + P("homem2", x - 370, 1190 + h, 1.7, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + P("homem", x + 440, 1180 + h, 1.7, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6, k: 3, roupa: { turbante: "#f1e2c0" } })
      + P("homem", x + 265, y, 2.4, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.5, roupa: CURADO }) + g(x + 265, y - 810, 1.15, rolo2(), S(t * 5) * 5)
      + P("jesus", x - 110, 1290 + h, 3, t, { dir: -1, pose: [[0, "peito"], [0.8, "acena"]], cara: "riso" })); } },
  { d: (t, d) => { const u = t / d, x = lerp(200, 760, u); return ceu("tarde") + aldeia([540, 760, 1], t, "tarde") + cam([540, 760, 1], P("homem", x, 1215, 2, t, { anda: "anda", pose: "ergue", cara: "riso", olhar: 0.7, roupa: CURADO }) + g(x - 20, 1215 - 715 + S(t * 8) * 5, 0.9, rolo2(), S(t * 4) * 4) + P("menino", x + 270, 1235, 1.7, t, { anda: "anda", cara: "riso", olhar: -0.6, k: 2 }) + g(x - 290, 1240, 1.1, galinha(t, 0, { bica: 0 }))) + bando(900 - t * 100, 380, t, 5, "#5a3b3a"); } },
  { d: (t, d) => { const c = [540, lerp(820, 740, t / d), lerp(1.12, 1, t / d)]; return aldeia(c, t, "noite", 1) + `<circle cx="820" cy="430" r="86" fill="#fdf3cf"/>` + clarao(820, 430, 420, 0.4) + cam(c, g(360, 1240, 1.3, jumento(t * 0.4)) + g(680, 1250, 1.1, ovelha(t * 0.4)) + roncos(420, 1040, t)); } },
];
