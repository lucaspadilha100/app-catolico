// inclui: 10-pecas.js
const TURMA = [["menino", {}], ["menina", {}], ["menino2", {}], ["menina2", {}], ["menino", { tunica: "#7a9ad0", manto: "#7a9ad0", pele: 2, cabelo: "#17100a", faixa: "#4a6aa0" }], ["menina", { tunica: "#f0a04a", manto: "#f0a04a", pele: 4, cabelo: "#17100a", faixa: "#a8642a" }]];
const pq = (i, x, y, s, t, o = {}) => P(TURMA[i][0], x, y, s, t, { k: i * 2.3 + 1, cara: "riso", ...o, roupa: TURMA[i][1] });
const planos = [
  { d: (t, d, x = 540, pe = 0) => {
    const c = [540, 760, lerp(1, 1.05, t / d)];
    return colinas(c, t, "ouro") + cam(c, `<path d="M-900 ${1150 + pe} Q540 ${1110 + pe} 2000 ${1150 + pe} V2600 H-900Z" fill="#9ccb7a"/>` + clarao(x, 860 + pe, 840, 1) + raios(x, 800 + pe, 1150, t, 26, 0.5) + pq(4, x - 425, 1190 + pe, 1.8, t, { pose: "maos", olhar: 0.6, cima: 0.5 }) + pq(3, x + 440, 1190 + pe, 1.8, t, { dir: -1, pose: "maos", olhar: 0.6, cima: 0.5 })
      + pq(1, x - 298, 1335 + pe, 2.5, t, { pose: "ora", olhar: 0.4, cima: 0.7 }) + pq(2, x + 298, 1335 + pe, 2.5, t, { dir: -1, pose: "ora", olhar: 0.4, cima: 0.7 }) + P("jesus", x, 1215 + pe, 2.85, t, { pose: "sobre", cara: "riso", olhar: S(t * 1.6 + 1) * 0.5, cima: -0.3 })) + bando(180 + 160 * t, 300 + pe * 0.2, t, 4, "#fff");
  } },
  { d: (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 790, 1.04];
    return aldeia(c, t, "tarde", 0.9) + clarao(540, 820, 700, 0.5) + cam(c, P("idoso", 330, 1195, 2.05, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + P("idosa", 590, 1200, 1.95, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + pq(3, lerp(1500, 830, ease(u * 1.5)), 1240, 1.9, t, { dir: -1, anda: u < 0.62 ? "corre" : 0, pose: "alegria", olhar: 0.7 }) + g(lerp(1700, 1010, ease(u * 1.5)), 1255, 1.05, cabra(t, 1, { anda: u < 0.62 ? 1 : 0 })) + g(110, 1270, 1.1, galinha(t, 0, { bica: 1 }))) + bando(900 - 180 * t, 400, t, 5, "#6a4a5a");
  } },
  { d: (t, d) => {
    const u = t / d, x = lerp(-60, 900, u), c = [540, 790, 1.02];
    return estrada(c, t, "dia") + cam(c, g(1080, 1140, 1.8, arvore(t, 2)) + g(-60, 1140, 1.5, arvore(t, 1)) + g(x + 330, 1235, 1.3, cabra(t, 0, { anda: 1, susto: 1 })) + [[1, 0], [2, -230], [0, -450], [5, -680]].map(([i, dx], j) => pq(i, x + dx, 1230 + (j % 2) * 24, 1.95, t, { anda: "corre", pose: "alegria", olhar: 0.7 })).join("") + passada(x - 760, 1225, t, 1)) + g(lerp(700, 300, u), 440 + S(t * 5) * 34, 1.1, borboleta(t, "#fff6d0"));
  } },
  { d: (t, d) => {
    const u = t / d, x = lerp(180, 640, u), c = [540, 790, 1];
    return estrada(c, t, "tarde") + clarao(820, 780, 800, 0.8) + cam(c, g(-120, 1140, 1.5, palmeira(t, 1)) + g(1200, 1140, 1.5, palmeira(t, 3)) + g(x, 1215, 1.25, camelo(t, 1, 0, "#3f7f8a")) + P("homem2", x + 430, 1225, 1.95, t, { anda: "anda", cara: "feliz", olhar: [[0, 0.5], [d * 0.5, -0.7]] }) + g(x - 380, 1262, 1.05, galinha(t, 0, { corre: 1 }))) + bando(200 + 200 * t, 400, t, 5, "#6a4a5a");
  } },
  { d: (t, d) => {
    const c = [540, lerp(730, 800, t / d), lerp(1, 1.1, t / d)];
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 90, 900) + clarao(250, 380, 420, 0.5) + `<circle cx="250" cy="380" r="74" fill="#fdf3cf"/>` + cam(c, monte(1000, 46, 1, "#1d2c55"), 0.4) + cam(c, `<path d="M-900 1110 Q540 1080 2000 1110 V2400 H-900Z" fill="#33405e"/>` + g(30, 1140, 1.8, arvore(t, 2, "#3f5f68", "#33505a")) + g(1180, 1140, 1.6, arvore(t, 1, "#3f5f68", "#33505a")) + clarao(560, 1080, 560, 0.8) + ap("andre", 250, 1190, 1.8, t, { pose: "maos", cara: "feliz", olhar: 0.6 }) + ap("tome", 860, 1190, 1.8, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.6 }) + g(560, 1235, 1.5, `<path d="M-60 0 L50 -22 M60 0 L-50 -22" stroke="#6b4426" stroke-width="18" stroke-linecap="round"/><path d="M-36 -14 Q-50 ${n1(-74 + S(t * 9) * 8)} ${n1(S(t * 7) * 10)} ${n1(-128 + S(t * 11) * 10)} Q${n1(46 + S(t * 8) * 8)} -70 36 -14Z" fill="#f08a2e"/><path d="M-18 -14 Q-24 -50 ${n1(S(t * 10) * 6)} ${n1(-78 + S(t * 13) * 7)} Q24 -46 18 -14Z" fill="#ffd35c"/>`));
  } },
  { d: (t, d) => {
    const u = t / d, c = [lerp(420, 640, u), 790, 1.03];
    return jerico(c, t, "ouro", { porta: 760 }) + cam(c, P("mulher2", lerp(-120, 260, u), 1210, 2, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + g(lerp(1300, 1000, u), 1230, 1.25, cabra(t, 1, { anda: 1 })) + P("homem", lerp(1560, 1230, u), 1205, 2, t, { dir: -1, anda: "anda", cara: "riso", olhar: 0.6 }) + g(500, 1275, 1.1, galinha(t, 0, { bica: 1 })) + g(610, 1290, 0.95, galinha(t, 2, { bica: 1 }))) + bando(900 - 200 * t, 420, t, 6, "#fff");
  } },
];
