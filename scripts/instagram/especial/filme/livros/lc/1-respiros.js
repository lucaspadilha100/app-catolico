// inclui: 1-pecas.js
const capaL1 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)], v = DEITADO ? 290 : 250;
  return quartoM(c, t, "ouro", { semMoveis: 1 }) + cam(c, clarao(x, 700 + pe, 620, 0.95) + raios(x, 700 + pe, 760, t, 26, 0.35)
    + maria(x - v, 1240 + pe, 2.45, t, { pose: [[0, "ora"], [1.4, "recebe"]], cara: "riso", olhar: 0.7, cima: 0.2 })
    + gabR(x + v, 1240 + pe, 2.4, t, { dir: -1, inclina: [[0, 0], [0.8, 7]], pose: "saudaL", cara: "riso", olhar: 0.7, cima: 0.1 })
    + vezes(7, (i) => { const u = (t * 0.25 + i / 7) % 1; return estrelinha(x + S(i * 2.4) * 120, 1050 + pe - u * 520, 1.2, t * 60 + i * 40, S(u * PI)); }));
};
const planos = [
  { d: capaL1 },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.09); return estudo(c, t, { noite: 1 }) + cam(c, quem("lucas", 540, 1240, 2.3, t, { pose: "escreve", cara: "feliz", cima: [[0, -0.6], [1.4, 0.5]], olhar: 0.3 }) + g(620, 1210, 1.4, mesa(250, g(-60, -30, 0.8, rolinho()) + g(130, -30, 0.9, lamparina(t))))); } },
  { d: (t, d) => { const c = zum(t, d, 1, 1.08), u = t / d; return serra(c, t, "tarde") + cam(c, [[180, 0], [380, 2], [600, 1], [810, 4], [-60, 3], [1040, 5]].map(([x, k]) => g(x + 40 * u, 1235 + (k % 3) * 14, 1.35, ovelha(t, k))).join("") + P("pastor", 960, 1235, 2.1, t, { dir: -1, pose: "cajado", mao: cajado, cara: "feliz", olhar: 0.4 })) + bando(120 + 500 * u, 420, t, 5, "#fff"); } },
  { d: (t, d) => { const c = [540, 780, lerp(1.08, 1, ease(t / d))], u = t / d; return nazare(c, t, "tarde") + cam(c, P("menino2", lerp(280, 430, u), 1245, 2, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: 0.6 }) + g(lerp(560, 760, u), 1245, 1.3, cabra(t, 1, { anda: 1 })) + P("idosa", 130, 1240, 2, t, { pose: "acena", cara: "riso", olhar: 0.6 })); } },
  { d: (t, d) => { const c = zum(t, d, 1.06, 1), u = t / d; return patio(c, t, "madrugada") + cam(c, g(270, 1240, 1.6, galo(t, 0, u > 0.35 ? 1 : 0)) + g(620, 1240, 1.2, galinha(t)) + vezes(4, (i) => g(730 + i * 70 + S(t * 3 + i) * 12, 1250 + (i % 2) * 14, 0.5, galinha(t + i, i)))); } },
  { d: (t, d) => { const c = [540, 780, lerp(1, 1.08, ease(t / d))]; return serra(c, t, "noite") + `<circle cx="760" cy="400" r="74" fill="#fdf3cf"/>` + clarao(760, 400, 400, 0.45) + vezes(6, (i) => estrelinha(180 + i * 95, 320 + ((i * 61) % 200), 1.2, t * 40 + i * 25, 0.5 + 0.5 * S(t * 3 + i))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1); return salaZ(c, t, "ouro") + cam(c, clarao(540, 1040, 460, 0.8) + g(540, 1240, 1.6, berco(t, {}), S(t * 2) * 4) + P("menina", 230, 1250, 2.15, t, { pose: "peito", cara: "riso", olhar: 0.6, cima: -0.5 }) + quem("isa", 880, 1245, 2.15, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6, cima: -0.4 })); } },
];
