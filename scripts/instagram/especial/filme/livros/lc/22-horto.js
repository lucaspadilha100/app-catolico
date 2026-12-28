// inclui: 22-pecas.js
const planos = [
  L22(42, 39, "Jesus saiu e foi, como de costume,", (t, d) => {
    const x = t * 55, c = chao(t, d, 1, 1.05);
    return rua(c, t, "noite", 0.6) + luar(0.25) + cam(c, clarao(760 + x, 900, 520, 0.6) + cabo(t, [["joao", 420 + x, 1225, 2, { anda: "anda", olhar: 0.6 }], ["pedro", 170 + x, 1235, 2.05, { anda: "anda", cara: "triste", olhar: 0.6 }], ["tiago", -70 + x, 1220, 1.95, { anda: "anda", olhar: 0.6 }], ["andre", -300 + x, 1215, 1.9, { anda: "anda", olhar: 0.6 }]]) + J(700 + x, 1225, 2.25, t, { anda: "anda", cara: "sereno", olhar: 0.5 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  L22(42, 39, "para o monte das Oliveiras,", CEI("saíram para o monte das Oliveiras.")),
  L22(42, 39, "e os discípulos também o seguiram.", (t, d) => {
    const x = t * 50, c = chao(t, d, 1.02, 1.08);
    return getsemani(c, t, { lua: [240, 380, 74] }) + luar(0.3) + cam(c, clarao(720 + x, 900, 520, 0.6) + cabo(t, [["filipe", -420 + x, 1200, 1.75], ["tome", -240 + x, 1215, 1.8], ["andre", -60 + x, 1205, 1.8], ["tiago", 120 + x, 1225, 1.9], ["pedro", 300 + x, 1215, 1.95], ["joao", 480 + x, 1230, 1.9]].map(([n, a, b, s], i) => [n, a, b, s, { anda: "anda", cara: i % 2 ? "triste" : "feliz", olhar: 0.6 }])) + J(710 + x, 1225, 2.2, t, { anda: "anda", cara: "sereno", olhar: 0.5 }));
  }, { som: [[0.2, "passos"], [1, "passos"]] }),
  L22(43, 40, "Quando chegou àquele lugar, disse-lhes:", GET("e Jesus disse aos seus discípulos:"), { tr: "funde" }),
  L22(43, 40, "“Orai para não entrardes em tentação.”", (t, d) => jardimPerto(t, 640) + luar(0.26) + clarao(540, 780, 780, 0.7) + J(540, 1450, lerp(3, 3.2, ease(t / d)), t, { pose: [[0, "acolhe"], [0.6, "ora"]], fala: 1, cara: "sereno", olhar: [[0, -0.5], [1.3, 0.5]] })),
  L22(44, 41, "Afastou-se deles mais ou menos", (t, d) => {
    const x = lerp(430, 700, t / d), c = chao(t, d, 1.03, 1.03, 540, 600);
    return getsemani(c, t, { lua: [780, 380, 74] }) + luar(0.32) + cam(c, halo(x, 1220, 2.1, 0.7) + ["tiago", "pedro", "joao"].map((n, i) => apDeJoelhos(n, -120 + i * 185, 1200 + (i % 2) * 16, 1.7, t, { pose: "ora", cara: "triste", olhar: 0.7 })).join("") + J(x, 1220, 2.1, t, { anda: "anda", cara: "triste", olhar: 0.4, cima: -0.3 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  L22(44, 41, "a distância de um tiro de pedra", (t, d) => {
    const c = [540, 800, lerp(1.1, 1, ease(t / d))];
    return noJardim(c, t, { luar: 0.34, lua: [560, 350, 74] }) + cam(c, ["tiago", "pedro", "joao"].map((n, i) => apDeJoelhos(n, 40 + i * 130, 1240 + (i % 2) * 12, 1.35, t, { pose: "ora", cara: "triste", olhar: 0.7 })).join("") + halo(940, 1130, 1.25, 0.9) + grave22(rezando(930, 1130, 1.25, t, { cara: "reza" })) + g(1080, 1130, 0.7, rocha()));
  }),
  L22(44, 41, "e, de joelhos, orava,", (t, d) => {
    const c = chao(t, d, 1.08, 1.18, 540, 570);
    return noJardim(c, t, { luar: 0.34, lua: [840, 380, 70] }) + cam(c, doCeu(520, 1230, t, 0.7 * ease(t / 0.8)) + g(960, 1225, 1.3, rocha()) + clarao(520, 1040, 480, 0.6) + grave22(rezando(500, 1235, 2.35, t, { cara: "reza", cima: 0.3 })));
  }, { som: [[0.3, "vento"]] }),
  L22(45, 42, "dizendo: “Pai, se é do teu agrado,", HOR("“Meu Pai, se é possível,"), { tr: "luz", som: [[0.2, "coro"]] }),
  L22(45, 42, "afasta de mim este cálice.", HOR("que este cálice se afaste de mim."), { tr: "luz", silencio: 0.6, som: [[0.3, "vento"]] }),
  L22(45, 42, "Contudo, não se faça a minha vontade,", HOR("Contudo, não se faça o que eu quero,"), { tr: "funde" }),
  L22(45, 42, "mas a tua.”", HOR("mas o que tu queres.”"), { tr: "luz", silencio: 1.1, som: [[0.1, "coro"]] }),
  L22(46, 43, "Então lhe apareceu um anjo do céu, que o confortava.", HOR("Então lhe apareceu um anjo do céu, que o confortava."), { tr: "luz", som: [[0, "coro"]] }),
  L22(47, 43, "E, estando em agonia,", HOR("E, estando em agonia,"), { tr: "funde", som: [[0.2, "vento"]] }),
  L22(47, 43, "Jesus orava com mais insistência.", HOR("Jesus orava com mais insistência.")),
  L22(48, 44, "Veio-lhe um suor como de gotas de sangue,", (t, d) => {
    const u = ease(t / d), s = lerp(3.2, 3.35, u);
    return jardimPerto(t, 640) + luar(0.4) + clarao(540, 760, 780, 0.95) + raios(540, 740, 1000, t, 26, 0.25) + grave22(J(540, 1450, s, t, { pose: "ora", cara: "reza", olhar: 0, cima: -0.2, inclina: 4 })) + [[-146, 0, 640], [142, 0.4, 650], [-84, 0.6, 940], [30, 0.95, 960], [104, 1.25, 940], [-30, 1.6, 960], [-120, 1.9, 930], [66, 2.2, 955], [-146, 1.7, 640], [142, 2, 650]].map(([x, q, y]) => { const v = cl((t - q) / 1.5); return t < q || v >= 1 ? "" : gota(540 + x, y + (y > 900 ? 190 : 50) * v * v, 1.7 * ease(v * 3), 1 - ease((v - 0.8) / 0.2)); }).join("");
  }, { tr: "luz", som: [[0.4, "vento"]] }),
  L22(48, 44, "que escorria até a terra.", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 860);
    return cam(c, `<rect x="-900" y="-300" width="2900" height="2700" fill="#3f4c74"/>${vezes(26, (i) => { const x = -420 + sem(i) * 1900, y = 480 + sem(i + 11) * 700; return `<path d="M${n1(x)} ${n1(y)} q-6 -26 -18 -38 M${n1(x + 5)} ${n1(y)} q2 -30 4 -46 M${n1(x + 10)} ${n1(y)} q8 -22 22 -32" stroke="#5f7c98" stroke-width="7" fill="none" stroke-linecap="round"/>`; })}` + g(170, 1010, 0.6, rocha()) + clarao(540, 880, 620, 0.85)) + feixe(540, -200, 540, 1000, 110, 420, 0.45) + cam(c, vezes(5, (i) => { const x = 360 + i * 92, y = 900 + (i % 2) * 56, q = i * 0.28, u = cl((t - q) / 0.5), w = ease((t - q - 0.45) / 0.6); return (u < 1 && t > q ? gota(x, lerp(240, y, u * u), 1.5) : "") + (w > 0 ? clarao(x, y, 130 * w, 0.9) + `<ellipse cx="${x}" cy="${y + 8}" rx="${n1(38 * w)}" ry="${n1(10 * w)}" fill="#ffe6ae" opacity=".7"/>` : ""); }) + g(770, 1030, 2, flor(t, 3, "#f3ecff", ease((t - 1.2) / 0.8))));
  }, { silencio: 1.1 }),
  L22(49, 45, "Depois de se levantar da oração,", (t, d) => {
    const u = ease((t - 0.3) / 0.9), c = chao(t, d, 1.06, 1.1);
    return noJardim(c, t, { luar: 0.32, lua: [830, 380, 70] }) + cam(c, g(960, 1225, 1.3, rocha()) + clarao(500, 940, 520, 0.7) + (u < 0.4 ? grave22(rezando(500, 1235, 2.25, t, { cara: "reza", cima: 0.3 * u })) : J(500, 1235, 2.25, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.6, ajoelha: 0.5 * (1 - u) })));
  }, { tr: "funde" }),
  L22(49, 45, "foi até os discípulos", (t, d) => {
    const x = lerp(1060, 800, t / d), c = chao(t, d, 1, 1.05);
    return getsemani(c, t, { lua: [240, 400, 70] }) + luar(0.32) + cam(c, dorme22("tiago", 20, 1215, 1.85, t, 14) + dorme22("joao", 215, 1235, 1.9, t, 18) + dorme22("pedro", 420, 1220, 1.95, t, -16) + halo(x, 1220, 2.1, 0.75) + J(x, 1220, 2.15, t, { dir: -1, anda: "anda", cara: "triste", olhar: 0.7, cima: -0.2 }));
  }, { som: [[0.1, "passos"], [0.8, "passos"]] }),
  L22(49, 45, "e os encontrou dormindo de tristeza.", (t, d) => {
    const c = [lerp(420, 640, ease(t / d)), 900, 1.24];
    return noJardim(c, t, { luar: 0.3 }) + cam(c, clarao(560, 1000, 620, 0.55) + dorme22("andre", 40, 1215, 1.95, t, 12) + dorme22("tiago", 290, 1235, 2, t, -14) + dorme22("pedro", 560, 1225, 2.1, t, 12) + dorme22("joao", 820, 1240, 2, t, -15) + dorme22("filipe", 1070, 1215, 1.95, t, 14)) + folhas(t, 8, "#6f8a90");
  }, { som: [[0.3, "vento"]] }),
  L22(50, 46, "E lhes disse: “Então vós dormis?", (t, d) => {
    const c = chao(t, d, 1.08, 1.16, 520);
    return noJardim(c, t, { luar: 0.3 }) + cam(c, dorme22("tiago", -20, 1215, 1.9, t, 14) + dorme22("joao", 190, 1235, 1.95, t, 18) + halo(740, 1220, 2.25, 0.8) + apDeJoelhos("pedro", 440, 1235, 2.05, t, { pose: "maos", cara: [[0, "dorme"], [1.4, "surpresa"]], inclina: [[0, -14], [1.3, -14], [1.6, 0]], olhar: [[0, 0], [1.4, 0.7]], cima: [[0, 0], [1.4, 0.6]] }) + J(760, 1225, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.7, "acorda"]], fala: [[0, 0], [0.8, 1]], cara: "triste", olhar: 0.7, cima: -0.4, tomba: 4 }));
  }, { tr: "funde" }),
  L22(50, 46, "Levantai-vos e orai,", GET("Vigiai e orai,")),
  L22(50, 46, "para não entrardes em tentação.”", (t, d) => {
    const c = chao(t, d, 1.03, 1.1);
    return noJardim(c, t, { semLua: 1, luar: 0.3 }) + cam(c, doCeu(540, 1230, t, 0.6) + clarao(540, 960, 640, 0.75) + cabo(t, [["andre", -180, 1200, 1.9], ["tiago", 40, 1220, 2], ["pedro", 260, 1235, 2.1], ["joao", 840, 1235, 2.1], ["filipe", 1070, 1220, 2], ["tome", 1290, 1200, 1.9]].map(([n, x, y, s], i) => [n, x, y, s, { dir: x < 540 ? 1 : -1, pose: "ora", cara: i % 2 ? "reza" : "triste", olhar: 0.7, cima: 0.4 }])) + J(550, 1225, 2.4, t, { pose: "ora", fala: [[0, 1], [d - 0.5, 0]], cara: "sereno", olhar: 0, cima: 0.4 }));
  }, { tr: "funde", silencio: 0.5 }),
];
