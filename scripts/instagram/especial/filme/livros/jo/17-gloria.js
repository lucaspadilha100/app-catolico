// inclui: 17-pecas.js
const planos = [
  Q17(1, 1, "Assim falou Jesus.", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return cenaculo(c, t, { luz: 0.6 }) + cam(c, clarao(540, 880, 560, 0.7) + G14(t, [["andre", 40, 1205, 1.9, { cara: "feliz" }], ["filipe", 1050, 1205, 1.9, { cara: "feliz" }], ["joao", 240, 1245, 2.05, { cara: "feliz", olhar: 0.8, pose: "peito" }], ["pedro", 850, 1245, 2.05, { cara: "feliz", olhar: 0.8 }], ["J", 540, 1230, 2.4, { pose: [[0, "acolhe"], [0.7, "peito"]], cara: "feliz", olhar: [[0, -0.6], [0.8, 0.4]], cima: [[0, 0], [1, 0.4]] }], ["mateus", -180, 1200, 1.85, {}], ["simao", 1270, 1200, 1.85, {}]]));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  Q17(2, 2, "assim como lhe deste poder sobre todos os homens,", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return ceuAberto(t, "madrugada", 160, 0.6) + cam(c, chao17(1120, "#7a62a0") + clarao(540, 820, 620, 0.9) + J(540, 1110, 2.35, t, { pose: [[0, "peito"], [0.5, "cobre17"]], cara: "serio", cima: 0.3, olhar: 0 }) + fileira(t, ["escriba", "mulher2", "homem", "irma", "jovem", "pastor", "mulher", "frade"], LARGO ? [-340, -140, 60, 250, 830, 1020, 1220, 1420] : [60, 250, 830, 1020], 1265, 1.8, (i) => ({ pose: ["ora", "peito", "maos"][i % 3], cara: "feliz", cima: 0.8, olhar: 0.8 })));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q17(2, 2, "para que ele dê a vida eterna", (t, d) => {
    const c = Z(t, d, 1, 1.1);
    return casaDoPai([540, 740, 1], t, {}) + cam(c, chaoDeNuvem(t, 1160) + J(350, 1235, 2.35, t, { dir: 1, pose: "leva", cara: "riso", olhar: 0.8, roupa: VESTE }) + quem("avo", 800, 1245, 2.05, t, { dir: -1, pose: [[0, "maos"], [0.7, "oferece"]], cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.7, cima: 0.4, roupa: { ...FUTURO.avo[1], tunica: "#ffffff", manto: "#fff3d6" } }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q17(2, 2, "a todos aqueles que lhe deste.", (t, d) => {
    const c = Z(t, d, 1.12, 1);
    return campo(c, t, "ouro", {}) + clarao(540, 420, 1000, 0.8) + cam(c, J(540, 1210, 2.4, t, { pose: "abre14", cara: "riso", olhar: [[0, -0.6], [1, 0.6]], cima: -0.2 }) + [["pedro", 150, 1235, 2], ["menina", 320, 1290, 2], ["irma", 930, 1235, 2], ["menino2", 760, 1290, 2], ["idosa", -60, 1220, 1.95], ["joao", 1130, 1220, 1.95], ["homem2", -260, 1210, 1.9], ["mae", 1330, 1210, 1.9]].sort((a, b) => a[2] - b[2]).map(([n, x, y, s]) => quem(n, x, y, s, t, { dir: x < 540 ? 1 : -1, cara: "riso", olhar: 0.8, cima: 0.3, pose: "ora" })).join(""));
  }, { tr: "funde", pausa: 0.7 }),
  Q17(3, 3, "E a vida eterna consiste nisto:", (t, d) => oracao(t, d, "noite", { pose: "peito", cima: [[0, 0.4], [0.8, 0.9]] }, { lados: ["andre", "tome"] }), { tr: "luz" }),
  Q17(3, 3, "que te conheçam a ti como o único Deus verdadeiro,", (t, d) => {
    const c = Z(t, d, 1, 1.1), u = ease(t / 1.6);
    return cam(c, ceu("noite"), 0.1) + op(u, cam(c, ceu("ouro"), 0.1)) + estrelas(t, 60, 800) + clarao(540, 200, 500 + 900 * u, 1) + raios(540, 200, 600 + 1100 * u, t, 36, 0.6) + cam(c, monte(1000, 90, 1.2, "#8a6a9a") + chao17(1130, "#6a5488") + fileira(t, ["avo", "homem", "menina2", "freira", "escriba", "mulher"], LARGO ? [-220, 60, 320, 600, 900, 1200] : [100, 380, 640, 930], 1250, 2, (i) => ({ pose: ["ceu14", "ora", "peito"][i % 3], cara: "feliz", cima: 1, olhar: 0.3 })));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  Q17(3, 3, "e a Jesus Cristo, que tu enviaste.", (t, d) => {
    const c = Z(t, d, 1.03, 1.15);
    return colinas(c, t, "dia") + feixe(540, -200, 540, 1300, 80, 380, 0.55) + cam(c, clarao(540, 880, 520, 0.8) + J(540, 1235, 2.4, t, { pose: "acolhe", cara: "riso", olhar: [[0, 0.6], [1, -0.6]], cima: -0.3 }) + quem("menino", 270, 1285, 2.05, t, { dir: 1, cara: "riso", pose: "alegria", olhar: 0.8 }) + quem("menina", 810, 1285, 2.05, t, { dir: -1, cara: "riso", pose: "ora", olhar: 0.8 }) + quem("mulher", 60, 1220, 1.95, t, { dir: 1, cara: "feliz", olhar: 0.8 }) + quem("pastor", 1030, 1220, 1.95, t, { dir: -1, cara: "feliz", olhar: 0.8 }) + (LARGO ? quem("idoso", -190, 1210, 1.9, t, { cara: "feliz" }) + quem("jovem", 1270, 1210, 1.9, t, { cara: "feliz" }) : ""));
  }, { tr: "luz", som: [[0.2, "passaros"]], pausa: 0.7 }),
  Q17(4, 4, "Eu te glorifiquei sobre a terra;", (t, d) => {
    const c = Z(t, d, 1.03, 1.14, 560), u = ease((t - 0.6) / 0.7);
    return colinas(c, t, "tarde") + clarao(540, 120, 800, 0.8) + cam(c, J(300, 1235, 2.35, t, { dir: 1, pose: "leva", cara: "feliz", olhar: 0.8 }) + g(840, 1270, 0.9, `<path d="M-170 0 H170 V-22 H-170Z" fill="#c9a062"/><path d="M-150 -22 V0 M150 -22 V0" stroke="#7d4f2a" stroke-width="12"/>`) + P("homem", 760, lerp(1330, 1235, u), 2.15, t, { dir: -1, pose: [[0, "maos"], [0.9, "ceu14"]], cara: [[0, "triste"], [0.8, "riso"]], cima: [[0, 0], [1, 0.8]], olhar: 0.5, ajoelha: [[0, 1], [0.7, 0]] }) + P("mulher", 1040, 1225, 1.95, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.8 }) + P("fariseu", 40, 1220, 1.9, t, { dir: 1, cara: "feliz", pose: "peito", olhar: 0.8 }) + (LARGO ? P("menino", -200, 1240, 1.9, t, { pose: "alegria", cara: "riso" }) + P("idosa", 1260, 1215, 1.9, t, { dir: -1, pose: "ora", cara: "riso" }) : ""));
  }, { tr: "funde", som: [[0.9, "coro"]] }),
  Q17(4, 4, "concluí a obra que me encarregaste de fazer.", (t, d) => {
    const c = Z(t, d, 1, 1.06), ps = LARGO ? [[-120, 620, 280], [540, 660, 310], [1200, 620, 280]] : [[270, 430, 220], [810, 430, 220], [540, 850, 260]];
    const cs = [
      (x, y) => ret("#8fd0ea") + g(x, y + 230, 1, `<path d="M-400 -20 Q0 -60 400 -20 V200 H-400Z" fill="#7cc46a"/>`) + J(x - 70, y + 210, 1.35, t, { dir: 1, pose: "leva", cara: "feliz", olhar: 0.7 }) + P("menina2", x + 130, y + 220, 1.35, t, { dir: -1, cara: "riso", pose: "ora", olhar: 0.7 }),
      (x, y) => ret("#ffd98a") + g(x, y + 230, 1, `<path d="M-400 -20 Q0 -60 400 -20 V200 H-400Z" fill="#d9a85a"/>`) + J(x, y + 220, 1.45, t, { pose: "reza17", cara: "serio", cima: 0.8 }) + g(x - 150, y + 190, 0.8, cesto(g(-30, -30, 0.9, pao()) + g(34, -34, 0.9, pao()))) + g(x + 160, y + 190, 0.8, cesto(g(0, -34, 0.8, peixe()))),
      (x, y) => ret("#7f8fd0") + estrelas(t, 30, 900) + g(x, y + 230, 1, `<path d="M-400 -20 Q0 -60 400 -20 V200 H-400Z" fill="#5a5f98"/>`) + J(x - 10, y + 230, 1.5, t, { pose: "carrega", cara: "riso", cima: -0.4, mao: g(4, 14, 0.56, ovelha(t)) }) + g(x + 190, y + 210, 0.8, ovelha(t + 1)) + g(x - 200, y + 215, 0.8, ovelha(t + 2)),
    ];
    return cam([540, 740, 1], ceu("madrugada"), 1) + estrelas(t, 90, 1300) + clarao(540, 640, 1100, 0.7) + cam(c, ps.map(([x, y, r], i) => { const u = pop(t, 0.1 + i * 0.55, 0.45); return u <= 0.01 ? "" : disco(x, y, r * u, `obra${i}`, cs[i](x, y)); }).join("")) + chaoDeNuvem(t, LARGO ? 1120 : 1190);
  }, { tr: "luz", som: [[0.1, "coro"]], pausa: 0.8 }),
  Q17(5, 5, "Agora, pois, Pai, glorifica-me em ti mesmo,", (t, d) => oracao(t, d, "madrugada", { pose: [[0, "peito"], [0.6, "reza17"]], cima: 1, cara: "feliz" }, { luz: 0.95, lados: ["joao", "filipe"] }), { tr: "luz" }),
  Q17(5, 5, "com aquela glória que eu tive em ti", (t, d) => {
    const u = ease(t / d);
    return ceuAberto(t, "ouro", 640, 0.7) + clarao(540, 640, 800 + 500 * u, 1) + vezes(3, (i) => `<circle cx="540" cy="640" r="${n1(240 + i * 170 + S(t * 1.5 + i) * 14 + u * 60)}" fill="none" stroke="#fff" stroke-width="${10 - i * 2}" opacity="${(0.55 - i * 0.13).toFixed(2)}"/>`) + clarao(540, 640, 420, 1) + chuvaDeLuz(t, 30, 0.9);
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q17(5, 5, "antes que houvesse mundo.", (t, d) => {
    const u = ease(t / d);
    return ret("#05081c") + clarao(540, 600, 700 + 300 * u, 1) + raios(540, 600, 700 + 700 * u, t, 30, 0.45) + vezes(120, (i) => { const a = i * 2.4, r = (120 + sem(i) * 1100) * (0.25 + 0.75 * u), q = pop(t, 0.2 + sem(i + 5) * 1.2, 0.4); return q <= 0 ? "" : `<circle cx="${n1(540 + C(a) * r)}" cy="${n1(600 + S(a) * r)}" r="${n1((2.5 + sem(i + 2) * 5) * q)}" fill="${["#fff", "#ffe9ae", "#bcd6ff"][i % 3]}"/>`; }) + clarao(540, 600, 260, 1);
  }, { tr: "funde", som: [[0.3, "vento"]], pausa: 0.9 }),
];
