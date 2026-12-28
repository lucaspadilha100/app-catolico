// inclui: 21-pecas.js
const planos = [
  N21("a", 9, "Logo que desceram em terra,", (t, d) => {
    const u = cl(t / 0.8), c = [540, 780, 1.04];
    const salto = (n, x, i) => { const v = cl((t - i * 0.25) / 0.6); return D(n, lerp(x - 190, x, v), 1240 - 4 * 150 * v * (1 - v) + (i % 2) * 14, 2.05, t, { pose: v < 1 ? "alegria" : "maos", cara: "riso", olhar: 0.7 }); };
    return praia(c, t, "ouro") + cam(c, g(80, 1140, 1.45, barco(t, "", { semVela: 1 })) + salto("tiago", 350, 1) + salto("joao", 620, 0) + salto("natanael", 110, 2) + salto("pedro", 880, 0.5)) + respingo(420, 1160, t, 0.3, 14, 200);
  }, { tr: "desliza", musica: "sereno", som: [[0.1, "agua"], [0.7, "passos"]] }),
  N21("a", 9, "viram umas brasas acesas,", (t, d) => {
    const c = zum(t, d, 1.05, 1.2, 540, 850);
    return praia([540, 700, 1.3], t, "ouro") + clarao(540, 960, 720, 0.7) + cam(c, fogo21(540, 1050, 2.2, t, { vazio: 1 }));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  N21("a", 9, "com um peixe em cima, e pão.", (t, d) => {
    const c = chaves(t, [[0, 500, 850, 1.3], [d, 550, 830, 1.05]]);
    return praia([540, 700, 1.3], t, "ouro") + clarao(560, 960, 720, 0.7) + cam(c, fogo21(440, 1040, 1.75, t));
  }, { som: [[0.8, "vento"]] }),
  N21("a", 10, "Jesus lhes disse:", (t, d) => praia([560, 700, 1.4], t, "ouro") + clarao(540, 700, 900, 0.7) + jesus(540, 1490, lerp(3.05, 3.25, ease(t / d)), t, { pose: [[0, "maos"], [0.4, "acolhe"]], cara: "riso", fala: [[0, 0], [0.5, 1]], olhar: [[0, -0.4], [0.8, 0.4]], luz: 0.8 }), { tr: "funde" }),
  N21("a", 10, "“Trazei alguns dos peixes que acabastes de pescar.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return praia21([600, 770, 1.08], t, { barco: 0 }) + cam(c, g(1010, 1120, 1.4, barco(t, "", { semVela: 1 })) + jesus(300, 1260, 2.45, t, { pose: "leva", cara: "riso", fala: 1, olhar: 0.7, luz: 0.7 }) + D("pedro", 780, 1260, 2.3, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + D("tiago", 1040, 1250, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + D("tome", 1290, 1245, 2.05, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + fogo21(-90, 1240, 0.9, t));
  }),
  N21("a", 11, "Simão Pedro subiu ao barco e puxou a rede para a terra.", (t, d) => {
    const u = ease(t / (d * 0.7)), c = zum(t, d, 1.02, 1.08);
    return praia([540, 770, 1.05], t, "ouro") + cam(c, g(600, 1160, 1.6, barco(t, D("pedro", lerp(-260, -40, u), lerp(40, -6, u) - S(u * PI) * 90, 1.2, t, { anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "puxa21", cara: "riso", olhar: 0.6 }), { semVela: 1 })) + D("joao", 60, 1250, 2, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + D("natanael", 1230, 1250, 2, t, { dir: -1, pose: "ergue", cara: "riso", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "agua"]] }),
  N21("a", 11, "Ela estava cheia:", (t, d) => {
    const q = S(t * 6), u = ease(t / d), c = [540, 780, 1.05], x = lerp(520, 400, u);
    return praia(c, t, "ouro") + cam(c, g(1290, 1090, 1.2, barco(t, "", { semVela: 1 })) + D("pedro", x - 180, 1255, 2.4, t, { pose: "puxa21", tomba: -13 + q * 4, cara: "bravo", olhar: 0.6 }) + `<path d="M${n1(x + 40)} 985 Q${n1(x + 130)} 960 ${n1(x + 290)} 970" stroke="#f3e6c4" stroke-width="13" fill="none"/>` + g(x + 330, 990, 0.82, redeCheia(t, 250, 280, 26)) + D("tiago", x - 640, 1250, 2.1, t, { pose: "ergue", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.2, "agua"], [1, "passos"]] }),
  N21("a", 11, "eram cento e cinquenta e três peixes grandes.", (t, d) => {
    const u = cl(t / (d * 0.72)), n = Math.round(153 * u), c = zum(t, d, 1.02, 1);
    return praia([540, 700, 1.3], t, "ouro") + cam(c, vezes(153, (i) => { if (i >= n) return ""; const f = 8 - Math.floor(i / 17), x = 540 + ((i % 17) - 8) * 112 + (f % 2) * 50, y = 655 + f * 62; return g(x, y + S(t * 6 + i) * 3, [(i % 3 ? 1 : -1) * 0.78, 0.78], peixe(1, ["#7fa8c9", "#f0b35a", "#8fc6b0", "#d98a86", "#b7c4e6"][(i * 7) % 5]), S(t * 5 + i) * 6); })) + letreiro(String(Math.max(1, n)), 540, 500, 230, 2, 0, "#fff");
  }, { tr: "funde", som: [[0.1, "agua"], [1, "estouro"], [2, "estouro"]] }),
  N21("b", 11, "E, mesmo com peixes tão grandes,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return praia([540, 700, 1.25], t, "ouro") + cam(c, D("tome", 170, 1280, 2.35, t, { pose: "peito", cara: "surpresa", olhar: 0.6 }) + D("natanael", 920, 1280, 2.35, t, { dir: -1, pose: "tapa", cara: "surpresa", olhar: 0.6 }) + g(555, 985, 3, peixe(1, "#7fa8c9"), S(t * 6) * 5));
  }, { som: [[0.4, "risada"]] }),
  N21("b", 11, "a rede não se rasgou.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return praia([540, 700, 1.3], t, "ouro") + clarao(540, 820, 760, 0.7) + raios(540, 820, 900, t, 24, 0.25) + cam(c, D("tiago", 130, 1280, 2.2, t, { pose: "segura", cara: "riso", olhar: 0.7 }) + D("pedro", 960, 1280, 2.25, t, { dir: -1, pose: "segura", cara: "riso", olhar: 0.7 }) + g(545, 850, 1, redeCheia(t, 270, 330, 34)));
  }, { som: [[0.3, "coro"]] }),
  N21("a", 12, "Jesus lhes disse: “Vinde comer.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return praia21([540, 770, 1.1], t, { barco: 0 }) + cam(c, jesus(540, 1230, 2.6, t, { pose: [[0, "maos"], [0.6, "acolhe"]], cara: "riso", fala: [[0, 0], [0.6, 1]], olhar: [[0, -0.4], [1.1, 0.4]], luz: 0.8 }) + D("joao", 130, 1260, 2.15, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + D("pedro", 950, 1260, 2.2, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + D("tome", -130, 1250, 2.05, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + D("natanael", 1210, 1250, 2.05, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + fogo21(540, 1240, 0.85, t));
  }, { tr: "funde" }),
  N21("b", 12, "Nenhum dos que estavam à mesa tinha coragem de perguntar:", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.06], [d, 640, 790, 1.06]]);
    return praia21(c, t, { bx: 1500 }) + cam(c, [["filipe", -260, 1.95], ["tome", -40, 2.05], ["pedro", 190, 2.2], ["joao", 890, 2.15], ["natanael", 1120, 2.05], ["tiago", 1340, 1.95]].map(([n, x, s], i) => D(n, x, 1270, s, t, { ajoelha: 1, dir: x < 540 ? 1 : -1, pose: ["queixo", "maos", "peito"][i % 3], cara: ["surpresa", "feliz"][i % 2], olhar: [[0, 0.7], [0.8 + i * 0.12, -0.6], [1.7, 0.7]] })).join("") + fogo21(540, DEITADO ? 1075 : 1180, 1.2, t, { dois: 1 }));
  }),
  N21("b", 12, "“Quem és tu?”,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return praia([460, 760, 1.2], t, "ouro") + cam(c, D("tome", 310, 1320, 2.6, t, { pose: "cochicha", cara: "surpresa", olhar: 0.6 }) + D("andre", 790, 1320, 2.55, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.6 }) + g(545, 560, pop(t, 0.2, 0.4), `<text font-family="Literata" font-weight="700" font-size="250" fill="#fff" stroke="#2a1608" stroke-width="16" paint-order="stroke" text-anchor="middle">?</text>`, S(t * 3) * 5));
  }, { som: [[0.2, "estouro"]] }),
  N21("b", 12, "porque sabiam que era o Senhor.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return praia21([540, 770, 1.08], t, { barco: 0 }) + cam(c, jesus(540, 1200, 2.4, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.4, luz: 0.9 }) + [["pedro", 230, 2.1], ["joao", 850, 2.1], ["tome", 0, 2], ["natanael", 1080, 2], ["filipe", -230, 1.95], ["tiago", 1310, 1.95]].map(([n, x, s]) => D(n, x, 1285, s, t, { ajoelha: 1, dir: x < 540 ? 1 : -1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.4 })).join(""));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  N21("a", 13, "Jesus se aproximou,", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.06];
    return praia21(c, t, { barco: 0 }) + cam(c, jesus(lerp(180, 420, u), 1240, 2.45, t, { anda: "anda", cara: "feliz", olhar: 0.6, luz: 0.7 }) + D("joao", 880, 1285, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.3 }) + D("pedro", 1120, 1285, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.3 }) + D("tome", 1350, 1280, 2, t, { dir: -1, ajoelha: 1, pose: "peito", cara: "riso", olhar: 0.7 }) + fogo21(DEITADO ? 640 : 690, DEITADO ? 1085 : 1250, 0.7, t));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  N21("a", 13, "pegou o pão e lhes deu,", (t, d) => {
    const c = zum(t, d, 1.03, 1.11);
    return praia([540, 740, 1.2], t, "ouro") + clarao(560, 900, 700, 0.8) + cam(c, jesus(300, 1290, 2.6, t, { pose: [[0, "ora"], [0.9, "oferece"]], cara: "feliz", olhar: 0.7, cima: -0.2, luz: 0.7, mao: g(6, -4, 0.62, paoPartido(0, 0, 1, 0.6)) }) + D("pedro", 830, 1330, 2.35, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "riso", lagrima: 1, olhar: 0.7, cima: 0.3 }) + D("tiago", 1120, 1310, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.3 }) + D("joao", -110, 1300, 2.1, t, { ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.3 }));
  }, { som: [[0.6, "coro"]] }),
  N21("a", 13, "e fez o mesmo com o peixe.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return praia([640, 740, 1.2], t, "ouro") + cam(c, jesus(760, 1290, 2.55, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7, cima: -0.2, luz: 0.7, mao: g(8, -6, 0.62, `<ellipse cy="10" rx="80" ry="20" fill="#b5703f"/>` + peixe(1, "#d99a5a")) }) + D("tome", 250, 1330, 2.35, t, { ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.3 }) + D("natanael", -20, 1310, 2.15, t, { ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.3 }) + D("filipe", 1190, 1310, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7 }));
  }),
  N21("a", 14, "Esta foi a terceira vez", (t, d) => {
    const c = zum(t, d, 0.96, 1), y = (i) => 700 + S(t * 1.5 + i) * 10;
    const quadro = (x, i, c2) => { const p = pop(t, 0.05 + i * 0.3, 0.4); return g(x, y(i) + (i === 1 ? -170 : 0), p * 0.92, `<rect x="-172" y="-212" width="344" height="424" rx="40" fill="#fff"/><clipPath id="q21${i}"><rect x="-158" y="-198" width="316" height="396" rx="30"/></clipPath><g clip-path="url(#q21${i})">${c2}</g>`); };
    return ret("#ffdf9c") + clarao(540, 700, 1300, 1) + raios(540, 700, 1700, t, 30, 0.4) + cam(c, quadro(175, 0, ret("#d9b98a") + `<path d="M-70 130 V-60 Q0 -190 70 -60 V130Z" fill="#8a5a34"/>` + jesus(0, 220, 1.5, t, { pose: "acolhe", cara: "riso", luz: 0.5 })) + quadro(540, 1, ret("#cfa9b0") + jesus(-60, 220, 1.4, t, { pose: "oferece", cara: "feliz", luz: 0.5 }) + D("tome", 110, 230, 1.15, t, { dir: -1, pose: "ora", cara: "riso" })) + quadro(905, 2, ret("#f0c27a") + `<rect x="-200" y="60" width="400" height="60" fill="#4f9fc0"/><rect x="-200" y="118" width="400" height="120" fill="#efd6a0"/>` + jesus(-20, 210, 1.4, t, { pose: "acolhe", cara: "riso", luz: 0.5 }) + g(100, 190, 0.42, brasas18(t)))) + ["1", "2", "3"].map((n, i) => letreiro(n, [175, 540, 905][i], i === 1 ? 850 : 1000, 130, t, 0.1 + i * 0.4, "#fff")).join("");
  }, { tr: "luz", musica: "gloria", som: [[0.1, "estouro"], [0.5, "estouro"], [0.9, "estouro"]] }),
  N21("a", 14, "que Jesus apareceu aos seus discípulos,", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.06], [d, 620, 780, 1]]);
    return praia21(c, t, { bx: 1500 }) + clarao(540, 740, 1000, 0.7) + cam(c, jesus(540, 1215, 2.4, t, { pose: "acolhe", cara: "riso", olhar: [[0, -0.5], [1, 0.5]] }) + roda(t, [["pedro", 250, 1250, 2.1], ["joao", 830, 1250, 2.1], ["tome", 20, 1245, 2], ["natanael", 1060, 1245, 2], ["tiago", -200, 1240, 1.95], ["andre", 1280, 1240, 1.95]], (n, i) => ({ pose: ["ora", "noPeito"][i % 2], cara: "riso" })));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  N21("a", 14, "depois de ressuscitar dos mortos.", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.02, 1.1);
    return horto(c, t, "ouro", { tumulo: [560, 1150, 1.5, 1, 0.8], semCruz: 1 }) + cam(c, jesus(540, 1215, 2.35, t, { pose: "acolhe", cara: "riso", cima: 0.2 }) + florido(t, 1310, 12, 1.6)) + bando(200 + 400 * u, 360, t, 5, "#fff");
  }, { tr: "luz" }),
];
