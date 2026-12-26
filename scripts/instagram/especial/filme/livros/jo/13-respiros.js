// inclui: ../ss/quinta-pecas.js
const salaVazia = (c, t, o = {}) => cenaculo(c, t, { semLampada: 1, luz: 0.5, ...o });
const planos = [
  // capa: o Mestre de joelhos, aos pés de Pedro
  { d: (t, d, x = 540, pe = 0) => { const z = 1.06, c = [540, 790 - (pe ? 330 : 0) / z, z]; return salaVazia(c, t, { luz: 0.9 }) + (pe ? "" : clarao(x, 780, 700, 0.8)) + cam(c, clarao(x, 980, 620, 0.9) + (pe ? "" : ap("joao", x + 520, 1190, 1.9, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 })) + sentado("pedro", x - 200, 1210, 2.05, t, { bacia: 1, cara: "riso", olhar: 0.7, cima: -0.3, pose: "peito" }) + servoDeJoelhos(x + 185, 1222, 2.15, t, { dir: -1, pose: "lavaPe", cara: "feliz", olhar: 0.4, cima: 0.3 })) + poeira(t, 18, "#fff3c8"); } },
  // a bacia e a toalha, à luz da lamparina
  { d: (t, d) => { const c = zum(t, d, 1, 1.14, 540, 900); return salaVazia(c, t) + cam(c, clarao(560, 1000, 620, 0.9) + g(640, 1190, 1.9, bacia(t, 1)) + g(960, 1215, 1.8, lamparina(t)) + banquinho(270, 1215, 1.9) + pano(270, 1080, 0.95, t, 4)) + poeira(t, 14, "#fff3c8"); } },
  // a lua cheia da Páscoa sobre Jerusalém
  { d: (t, d) => { const c = [lerp(500, 580, ease(t / d)), 790, lerp(1.02, 1.1, t / d)]; return jerusalem(c, t, "noite", { luz: 0.9 }) + cam(c, g(210, 1240, 1.4, ovelha(t)) + g(430, 1262, 1.1, ovelha(t, 2)) + g(880, 1250, 1.3, vira(ovelha(t, 3)))); } },
  // a rua vazia, e o vento
  { d: (t, d) => { const c = zum(t, d, 1.12, 1, 540, 820); return rua(c, t, "noite", 0.8) + vezes(9, (i) => { const x = -560 + ((t * (300 + sem(i) * 160) + sem(i + 3) * 2000) % 2200); return g(x, 900 + sem(i + 7) * 330 + S(t * 3 + i) * 26, 1, `<path d="M0 0 Q18 -16 38 0 Q18 14 0 0Z" fill="${i % 2 ? "#b58a4a" : "#8a9a5a"}"/>`, t * 160 + i * 50); }); } },
  // as oliveiras do outro lado do vale, à luz da lua
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.12, 540, 820); return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 760), 0.1) + cam(c, lua(300, 430, 84), 0.15) + cam(c, monte(980, 70, 1, "#3a4a72"), 0.4) + cam(c, `<path d="M-1200 1100 Q540 1010 2300 1100 V2600 H-1200Z" fill="#2f4058"/>` + [[-260, 1110, 1.5], [60, 1090, 1.3], [820, 1080, 1.3], [1130, 1110, 1.6], [1440, 1130, 1.5]].map(([x, y, s], i) => g(x, y, s, oliveira(t, i, 1))).join("") + g(430, 1200, 2.1, oliveira(t, 7, 1))) + poeira(t, 14); } },
  // no cenáculo a luz continua acesa
  { d: (t, d) => { const c = zum(t, d, 1, 1.12, 640, 760); return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 800), 0.1) + cam(c, lua(90, 380, 62), 0.12) + cam(c, `<path d="M-1200 1090 H2300 V2600 H-1200Z" fill="#23285a"/>` + g(-120, 1120, 1, casa(380, 520, "#474d86", { luz: 0.6 })) + g(1240, 1120, 1, casa(380, 660, "#474d86", { luz: 0.6 })) + clarao(620, 700, 640, 0.7) + sobrado(t, 620, 1130, 1.12, 1) + clarao(620, 620, 420, 0.5)); } },
];
