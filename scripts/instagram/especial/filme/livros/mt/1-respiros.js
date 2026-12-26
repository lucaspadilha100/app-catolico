// inclui: 1-pecas.js
// a capa: São Mateus escreve o seu Evangelho; o anjo é o seu símbolo
const capaM1 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)], v = DEITADO ? 250 : 220;
  return estudo(c, t, {}) + cam(c, clarao(x + v, 640 + pe, 560, 0.95) + raios(x + v, 700 + pe, 700, t, 26, 0.35)
    + gab(x + v, 1130 + pe + S(t * 1.6) * 8, 2.3, t, { dir: -1, pose: "mostra", cara: "riso", olhar: 0.6, cima: -0.3 })
    + mateus(x - v, 1240 + pe, 2.55, t, { pose: "escreve", cara: "riso", olhar: 0.5, cima: [[0, 0.6], [1.6, -0.5], [2.6, 0.5]] })
    + g(x - v + 90, 1215 + pe, 1.35, mesa(270, `<path d="M-190 -36 H70 V-22 H-190Z" fill="#f8ecc9"/><path d="M-170 -30 H50" stroke="#7d5a38" stroke-width="4"/>` + g(-90 + S(t * 9) * 30, -42, 0.66, pena, S(t * 9) * 8) + g(170, -34, 0.95, lamparina(t)))));
};
const planos = [
  { d: capaM1 },
  { d: (t, d) => { const c = [540, 780, lerp(1.1, 1, ease(t / d))]; return deserto(c, t, "noite") + estrelas(t, 180, 1050) + cam(c, tenda(300, 1140, 1.5) + tenda(800, 1130, 1.2, "#d3b08a") + clarao(300, 1080, 300, 0.6) + g(560, 1240, 1.2, ovelha(t)) + g(900, 1250, 1.2, ovelha(t, 3)) + P("menino", 420, 1250, 2.1, t, { pose: "apontaAlto", cara: "riso", cima: 0.8, olhar: 0.4 }) + quem("abraao", 180, 1245, 2.15, t, { pose: "abracaL", cara: "riso", cima: 0.6, olhar: 0.4 })); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1); return palacioDavi(c, t) + multiplica("#3a2a5a", 0.35) + cam(c, clarao(540, 900, 620, 0.9) + `<path d="M400 1260 V1060 H680 V1260Z" fill="#8a4f3e"/><path d="M370 1066 H710 V1030 H370Z" fill="${OURO}"/>` + g(540, 990, 1, lampM(t, 2.2)) + g(250, 1250, 1.5, harpa) + P("menina2", 900, 1255, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 })); } },
  { d: (t, d) => { const c = vai(t, d, 470, 620, 1.04), u = t / d; return serra(c, t, "ouro", { longe: g(870, 780, 0.5, cidade(1, "ouro", 0)) }) + cam(c, g(lerp(150, 330, u), 1240, 1.5, jumento(t, 1)) + quem("noe", lerp(450, 640, u), 1240, 2.1, t, { anda: "anda", pose: "alegria", cara: "riso", olhar: 0.5 }) + P("menina", lerp(720, 920, u), 1250, 2, t, { anda: "anda", pose: "alegria", cara: "riso" })) + bando(200 + 400 * u, 470, t, 5, "#fff"); } },
  { d: (t, d) => { const c = [540, 780, lerp(1, 1.1, ease(t / d))]; return nazare(c, t, "noite") + clarao(760, 380, 380, 0.5) + `<circle cx="780" cy="380" r="66" fill="#fdf3cf"/>` + vezes(6, (i) => estrelinha(180 + i * 95, 300 + ((i * 61) % 180), 1.2, t * 40 + i * 25, 0.5 + 0.5 * S(t * 3 + i))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.08), u = t / d; return oficinaM(c, t) + cam(c, bancadaM(1200, 540, 330, `<rect x="-270" y="-50" width="520" height="28" rx="6" fill="#ecc992"/>` + g(lerp(-160, 160, 0.5 + 0.5 * S(t * 4)), -58, 1, plainaM(t)) + vezes(5, (i) => `<path d="M${n1(-200 + i * 90)} ${n1(-70 - ((t * 90 + i * 30) % 70))} q12 -18 24 0" stroke="#fbe6bd" stroke-width="7" fill="none"/>`)) + g(930, 1245, 1.4, lirio(t)) + g(190, 1250, 1, rolinha(t))) + ""; } },
  { d: (t, d) => { const c = [540, 780, lerp(1.08, 1, ease(t / d))]; return nazare(c, t, "madrugada", { luz: 0.3 }) + clarao(880, 480, 520, 0.9) + cam(c, g(260, 1240, 1.5, galo(t, 0, t > 1 ? 1 : 0)) + g(640, 1245, 1.1, galinha(t)) + vezes(4, (i) => g(760 + i * 64 + S(t * 3 + i) * 10, 1252 + (i % 2) * 12, 0.5, galinha(t + i, i)))); } },
];
