// inclui: 7-pecas.js
const perto7 = (t, d, fundo, l, x, r) => fundo + quem(l[0], -200, 1430, 2.7, t, { pose: "maos", cara: "surpresa", olhar: 0.7, ...(l[2] ?? {}) }) + quem(l[1], 1290, 1430, 2.7, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7, ...(l[2] ?? {}) }) + quem(x, 540, 1500, lerp(3.2, 3.42, t / d), t, r);

const planos = [
  V7("a", 40, "Entretanto, alguns daquele povo,", (t, d) => {
    const c = chaves(t, [[0, 440, 800, 1.05], [d, 640, 800, 1.05]]);
    return ruaDaFesta(c, t, "ouro") + cam(c, elenco(t, [["dan", 210, 1245, 2.25, { pose: "peito", cara: "riso", olhar: 0.6 }], ["rute", 480, 1250, 2.2, { pose: "ora", cara: "riso", olhar: 0.5, cima: 0.4 }], ["eli", 770, 1245, 2.25, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }], ["mara", 1030, 1250, 2.1, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6 }], ["curado", -60, 1245, 2.1, { pose: "ora", cara: "riso", olhar: 0.6 }], ["rapaz", -280, 1262, 2.15, { pose: "alegria", cara: "riso", olhar: 0.6 }], ["mulher2", 1280, 1245, 2.05, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }]]));
  }, { tr: "luz", som: [[0.3, "risada"]], musica: "caminho" }),
  V7("a", 40, "tendo ouvido estas palavras, diziam:", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return atrioFesta(c, t, "ouro") + cam(c, clarao(160, 860, 360, 0.6) + J(150, 1235, 2.2, t, { pose: "prega", cara: "feliz", fala: 1, olhar: 0.7 }) + elenco(t, [["eli", 500, 1245, 2.3, { dir: -1, pose: "ouvido", cara: "surpresa", olhar: 0.7 }], ["dan", 790, 1245, 2.25, { dir: -1, pose: [[0, "peito"], [1.2, "fala7"]], cara: "riso", fala: [[0, 0], [1.2, 1]], olhar: 0.7 }], ["rute", 1030, 1250, 2.1, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }], ["mara", 1280, 1245, 2.05, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }]]));
  }, { tr: "funde" }),
  V7("b", 40, "“Este certamente é profeta.”", (t, d) => perto7(t, d, ruaDaFesta([540, 740, 1.35], t, "ouro", { cabanas: [[60, 1130, 1], [1040, 1130, 1]] }), ["dan", "mara", { cara: "riso" }], "eli", { pose: "um", cara: "riso", fala: 1, olhar: [[0, -0.5], [0.8, 0.5]] })),
  V7("b", 41, "Outros diziam: “Este é o Cristo.”", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return ruaDaFesta(c, t, "ouro") + clarao(540, 700, 900, 0.7) + cam(c, elenco(t, [["rute", 330, 1250, 2.4, { pose: "peito", cara: "riso", fala: 1, olhar: 0.6, cima: 0.3 }], ["curado", 700, 1245, 2.4, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6, cima: 0.3 }], ["menina2", 940, 1265, 2.3, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }], ["idosa", 80, 1250, 2.1, { pose: "ora", cara: "riso", olhar: 0.6 }]]) + alas(t, ["homem2", "mulher", "eli", "mulher2"], 1245, 2, { cara: "riso" }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V7("a", 41, "Mas alguns diziam:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return ruaDaFesta(c, t, "tarde") + cam(c, elenco(t, [["moco", 320, 1245, 2.35, { pose: "fala7", cara: "surpresa", fala: 1, olhar: 0.7 }], ["noe", 690, 1245, 2.35, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["mestre", 960, 1245, 2.15, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["mulher", 60, 1250, 2.1, { pose: "maos", cara: "surpresa", olhar: 0.7 }]]) + alas(t, ["homem", "", "", "homem2"], 1245, 2, { cara: "surpresa" }));
  }, { tr: "desliza" }),
  V7("b", 41, "“Por acaso é da Galileia", (t, d) => {
    const c = vai(t, d, 470, 610, 1.04);
    return relva(c, t, "dia") + cam(c, cidadezinha(700, 1050, 1, "dia"), 0.75) + cam(c, g(lerp(420, 560, t / d), 992, 0.68, barco(t, P("homem", -40, -30, 0.8, t, { pose: "redea", cara: "feliz" }) + P("homem2", 60, -30, 0.8, t, { pose: "acena", cara: "riso" }), { vela: 1 })), 0.8) + cam(c, `<path d="M-1200 1180 Q400 1140 2300 1190 V2400 H-1200Z" fill="#8fce72"/>` + g(120, 1250, 1.3, ovelha(t)) + g(960, 1255, 1.2, ovelha(t, 2)) + vezes(12, (i) => g(-420 + i * 165, 1290, 0.8, flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff"][i % 3]))));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  V7("b", 41, "que há de vir o Cristo?", (t, d) => perto7(t, d, vila([540, 740, 1.4], t, "tarde"), ["mulher", "mestre"], "moco", { pose: "queixo", cara: "surpresa", fala: 1, olhar: [[0, 0.6], [0.8, -0.4]], cima: 0.2 }), { tr: "funde" }),
  V7("b", 42, "Não diz a Escritura", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return galeria(c, t, "tarde") + cam(c, clarao(540, 880, 460, 0.6) + quem("mestre", 540, 1230, 2.55, t, { pose: "maos", cara: "surpresa", fala: 1, olhar: [[0, 0], [0.6, 0.5]], cima: -0.4 }) + g(540, 1110, 1.05, rolo(t, 1, ease(t / 0.4))) + quem("moco", 130, 1245, 2.2, t, { pose: "queixo", cara: "surpresa", olhar: 0.8, cima: -0.3 }) + quem("noe", 950, 1245, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.8, cima: -0.3 }) + alas(t, ["homem", "mulher", "mulher2", "idoso"], 1245, 2, { cara: "surpresa" }));
  }, { tr: "funde" }),
  V7("b", 42, "que o Cristo há de vir", (t, d) => {
    const c = [540, 780, lerp(1, 1.07, t / d)];
    return belem7(c, t, "noite") + clarao(540, 380, 620, 0.9) + g(540, 380, 1, estrelinha(0, 0, 6 + 0.6 * S(t * 4), t * 14, 1)) + raios(540, 380, 800, t, 14, 0.35) + feixe(540, 380, 540, 960, 20, 150, 0.55) + cam(c, g(180, 1230, 1.3, ovelha(t)) + g(900, 1240, 1.2, ovelha(t, 3)) + P("pastor", 400, 1240, 2, t, { pose: "cajado", mao: cajado, cara: "surpresa", olhar: 0.3, cima: 1 }) + P("menino", 690, 1262, 2.1, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.3, cima: 1 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V7("b", 42, "da descendência de Davi,", (t, d) => {
    const c = zum(t, d, 1.02, 1.11);
    return cam(c, ceu("tarde"), 0.08) + palacioDavi(c, t) + cam(c, clarao(540, 860, 560, 0.7) + quem("davi", 540, 1235, 2.6, t, { pose: "leva7", cara: "feliz", olhar: [[0, 0], [1, 0.5]], cima: 0.4 }) + g(630, 960, 1.35, harpa, S(t * 3) * 3) + P("menina", 230, 1265, 2.2, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + P("menino", 850, 1265, 2.2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + alas(t, ["idoso", "mulher", "homem2", "mulher2"], 1245, 2, { cara: "riso" }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V7("b", 42, "e da pequena cidade de Belém,", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, ease(t / d))];
    return belem7(c, t, "ouro") + cam(c, letreiroSeguro("Belém", t) + P("mulher", 300, 1235, 2, t, { anda: "anda", pose: "ombro", mao: g(0, -10, 0.8, vaso(1)), cara: "feliz", olhar: 0.5 }) + g(810, 1240, 1.5, jumento(t)) + P("idoso", -290, 1240, 2, t, { pose: "acena", cara: "riso", olhar: 0.6 }) + g(70, 1250, 1.2, ovelha(t)) + g(1300, 1245, 1.2, ovelha(t, 2)));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  V7("b", 42, "onde Davi morava?”", (t, d) => {
    const c = vai(t, d, 480, 600, 1.06);
    return belem7(c, t, "dia") + cam(c, quem("davizinho", 520, 1255, 2.9, t, { pose: "leva7", cara: "riso", olhar: 0.4, cima: 0.3 }) + g(600, 1060, 0.95, harpa, S(t * 4) * 4) + [[150, 1.45, 0], [860, 1.5, 2], [1080, 1.2, 4], [-90, 1.2, 5], [-330, 1.3, 1], [1330, 1.35, 3]].map(([x, s, k]) => g(x, 1245 + (k % 2) * 16 - Math.abs(S(t * 4 + k)) * 14, s, ovelha(t, k))).join(""));
  }, { som: [[0.3, "passaros"]] }),
  V7("a", 43, "Assim, houve divisão entre o povo", (t, d) => {
    const c = zum(t, d, 1, 1.05), a = lerp(30, 130, ease(t / 1.2));
    return ruaDaFesta(c, t, "tarde", { cabanas: [[-330, 1140, 1.1], [1420, 1140, 1.1]] }) + cam(c, `<path d="M540 1090 L${540 - 30} 1500 H${540 + 30}Z" fill="#fff" opacity=".12"/>` + elenco(t, [["dan", 440 - a, 1250, 2.15, { dir: 1, pose: "peito", cara: "feliz", fala: fala2(t), olhar: 0.7 }], ["rute", 210 - a, 1245, 2.1, { pose: "ora", cara: "feliz", olhar: 0.7 }], ["eli", -40 - a, 1245, 2.05, { pose: "maos", cara: "feliz", olhar: 0.7 }], ["curado", -270 - a, 1245, 2, { pose: "peito", cara: "feliz", olhar: 0.7 }], ["moco", 640 + a, 1250, 2.15, { dir: -1, pose: "maos", cara: "triste", fala: fala2(t, 1), olhar: 0.7 }], ["noe", 870 + a, 1245, 2.1, { dir: -1, pose: "cruzados", cara: "triste", olhar: 0.7 }], ["mulher", 1100 + a, 1245, 2.05, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["mestre", 1330 + a, 1245, 2, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }]]));
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  V7("a", 43, "por causa dele.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return atrioFesta(c, t, "tarde") + cam(c, clarao(540, 820, 620, 0.95) + J(540, 1200, 2.45, t, { pose: "peito", cara: "triste", olhar: [[0, -0.5], [0.9, 0.5]] }) + elenco(t, [["rute", 200, 1265, 2.05, { ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.6 }], ["dan", -30, 1255, 2, { ajoelha: 1, pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.6 }], ["eli", -260, 1255, 2, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.6 }], ["moco", 890, 1250, 2.05, { dir: 1, pose: "cruzados", cara: "triste", olhar: -0.4 }], ["mestre", 1120, 1245, 2, { dir: 1, pose: "maos", cara: "triste", olhar: -0.4 }], ["noe", 1350, 1245, 2, { dir: 1, pose: "maos", cara: "triste", olhar: -0.4 }]]));
  }, { tr: "funde" }),
  V7("a", 44, "Alguns deles queriam prendê-lo,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 580);
    return porta(c, t, "tarde") + cam(c, clarao(230, 860, 380, 0.7) + J(230, 1240, 2.3, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + elenco(t, [["moco", lerp(860, 690, sai(t / 1.4)), 1245, 2.2, { dir: -1, anda: t < 1.3 ? "anda" : 0, pose: "maos", cara: "triste", olhar: 0.7 }], ["noe", lerp(1100, 930, sai(t / 1.4)), 1245, 2.15, { dir: -1, anda: t < 1.3 ? "anda" : 0, pose: "peito", cara: "triste", olhar: 0.7 }], ["ch3", lerp(1340, 1170, sai(t / 1.4)), 1245, 2.05, { dir: -1, anda: t < 1.3 ? "anda" : 0, pose: "maos", cara: "triste", olhar: 0.7 }], ["rute", -30, 1250, 2.05, { pose: "boca", cara: "surpresa", olhar: 0.7 }], ["eli", -260, 1245, 2, { pose: "maos", cara: "surpresa", olhar: 0.7 }]]));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.8, "sombra"]], musica: "tenso" }),
  V7("a", 44, "mas ninguém pôs as mãos nele.", (t, d) => {
    const c = vai(t, d, 500, 590, 1.08), u = t / d;
    return porta(c, t, "tarde") + cam(c, clarao(lerp(420, 640, u), 860, 480, 0.9) + elenco(t, [["moco", 130, 1240, 2.1, { pose: "maos", cara: "surpresa", olhar: 0.7, cima: -0.2 }], ["noe", -110, 1240, 2.05, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["ch3", 960, 1240, 2.1, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["rute", 1200, 1245, 2.05, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }]]) + J(lerp(420, 640, u), 1250, 2.45, t, { anda: "anda", pose: "peito", cara: "feliz", olhar: 0.5 }));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  V7("a", 45, "Os guardas voltaram, então,", (t, d) => {
    const c = vai(t, d, 480, 600, 1.05), u = t / d;
    return atrio(c, t, "noite") + cam(c, [["g0", 230], ["g1", 500], ["g2", 770]].map(([n, x], i) => quem(n, x + u * 110, 1240 + (i % 2) * 18, 2.25, t, { anda: "anda", pose: i === 2 ? "lanca" : "peito", mao: i === 2 ? bastao : undefined, cara: "surpresa", olhar: 0.3, cima: [-0.3, 0.3, -0.2][i] })).join("") + quem("g3", -60 + u * 110, 1240, 2.1, t, { anda: "anda", pose: "queixo", cara: "surpresa", olhar: 0.3 })) + multiplica("#8a8ac0", 0.15);
  }, { tr: "luz", som: [[0.2, "passos"], [0.9, "passos"]] }),
  V7("a", 45, "aos chefes dos sacerdotes e aos fariseus,", (t, d) => {
    const c = chaves(t, [[0, 440, 800, 1.05], [d, 640, 800, 1.05]]);
    return salaChefes(c, t, "noite") + cam(c, elenco(t, [["ch0", 540, 1235, 2.4, { pose: "cruzados", cara: "triste", olhar: 0.3 }], ["ch1", 250, 1245, 2.25, { pose: "maos", cara: "triste", olhar: 0.7 }], ["ch3", 840, 1245, 2.25, { dir: -1, pose: "queixo", cara: "triste", olhar: 0.7 }], ["nico", 1110, 1245, 2.1, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.5, cima: -0.3 }], ["ch2", -30, 1245, 2.1, { pose: "queixo", cara: "triste", olhar: 0.7 }], ["mestre", -270, 1245, 2, { pose: "maos", cara: "surpresa", olhar: 0.7 }]]));
  }, { tr: "funde" }),
  V7("a", 45, "e estes lhes perguntaram:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return salaChefes(c, t, "noite") + cam(c, elenco(t, [["ch0", 230, 1240, 2.35, { pose: "fala7", cara: "surpresa", fala: 1, olhar: 0.7 }], ["ch1", -30, 1245, 2.15, { pose: "cruzados", cara: "triste", olhar: 0.7 }], ["ch3", -270, 1245, 2.05, { pose: "maos", cara: "triste", olhar: 0.7 }], ["g0", 640, 1245, 2.25, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7, cima: -0.3 }], ["g1", 880, 1240, 2.2, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: -0.3 }], ["g2", 1120, 1245, 2.1, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["g3", 1350, 1245, 2.05, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }]]));
  }),
  V7("b", 45, "“Por que não o trouxestes preso?”", (t, d) => perto7(t, d, salaChefes([540, 740, 1.3], t, "noite"), ["ch1", "ch3", { cara: "triste" }], "ch0", { pose: "ombros", cara: "surpresa", fala: 1, olhar: 0.5 }), { som: [[0.3, "batida"]] }),
  V7("a", 46, "Os guardas responderam:", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return salaChefes(c, t, "noite") + cam(c, elenco(t, [["g0", 540, 1240, 2.4, { dir: -1, pose: [[0, "maos"], [0.5, "peito"]], cara: "surpresa", fala: [[0, 0], [0.6, 1]], olhar: 0.5 }], ["g1", 250, 1245, 2.2, { pose: "peito", cara: "surpresa", olhar: 0.6 }], ["g2", 830, 1245, 2.2, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }], ["g3", 1080, 1245, 2.05, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.6 }], ["ch0", -40, 1245, 2.05, { pose: "queixo", cara: "triste", olhar: 0.7 }], ["ch1", -280, 1245, 2, { pose: "cruzados", cara: "triste", olhar: 0.7 }], ["nico", 1330, 1245, 2, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.7 }]]));
  }, { tr: "funde", musica: "sereno" }),
  V7("b", 46, "“Nunca homem algum falou", (t, d) => perto7(t, d, salaChefes([540, 740, 1.3], t, "noite") + clarao(540, 820, 620, 0.5), ["g1", "g2"], "g0", { pose: "peito", cara: "feliz", fala: 1, olhar: [[0, -0.4], [0.8, 0.2]], cima: 0.4 })),
  V7("b", 46, "como este homem.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.14);
    return atrioFesta(c, t, "ouro") + cam(c, clarao(540, 820, 720, 1) + raios(540, 820, 900, t, 24, 0.3) + J(540, 1230, 2.55, t, { pose: "acolhe", cara: "feliz", fala: 1, olhar: [[0, -0.5], [1, 0.5]] }) + elenco(t, [["g0", 150, 1250, 2.1, { pose: "peito", cara: "surpresa", olhar: 0.7 }], ["g1", 930, 1250, 2.1, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["g2", 1170, 1245, 2, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }], ["rute", -90, 1250, 2, { pose: "ora", cara: "riso", olhar: 0.7 }], ["eli", -310, 1245, 2, { pose: "maos", cara: "feliz", olhar: 0.7 }], ["dan", 1400, 1245, 2, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }]]));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V7("a", 47, "Os fariseus replicaram:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return salaChefes(c, t, "noite") + cam(c, elenco(t, [["ch1", 330, 1245, 2.4, { pose: "nega", cara: "triste", fala: 1, olhar: 0.7 }], ["ch3", 30, 1245, 2.2, { pose: "cruzados", cara: "triste", olhar: 0.7 }], ["g1", 740, 1245, 2.2, { dir: -1, pose: "maos", cara: "triste", olhar: 0.6, cima: -0.4 }], ["g0", 980, 1245, 2.15, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.6 }], ["mestre", -220, 1245, 2.05, { pose: "maos", cara: "triste", olhar: 0.7 }], ["g2", 1230, 1245, 2.05, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }]]));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V7("b", 47, "“Será que também vós vos deixastes enganar?", (t, d) => perto7(t, d, salaChefes([540, 740, 1.3], t, "noite"), ["ch3", "g1", { cara: "triste" }], "ch1", { pose: [[0, "maos"], [0.6, "nega"]], cara: "triste", fala: 1, olhar: 0.6 })),
  V7("b", 48, "Por acaso algum das autoridades", (t, d) => {
    const c = chaves(t, [[0, 380, 800, 1.1], [d, 680, 800, 1.1]]);
    return salaChefes(c, t, "noite") + cam(c, elenco(t, [["ch2", 120, 1240, 2.25, { pose: "cruzados", cara: "triste", olhar: 0.3 }], ["ch0", 400, 1240, 2.35, { pose: "peito", cara: "triste", olhar: 0.3 }], ["mestre", 680, 1240, 2.25, { dir: -1, pose: "maos", cara: "triste", olhar: 0.3 }], ["ch3", 960, 1240, 2.3, { dir: -1, pose: "queixo", cara: "triste", olhar: 0.3 }], ["ch1", -160, 1240, 2.15, { pose: "fala7", cara: "triste", fala: 1, olhar: 0.7 }], ["moco", 1230, 1240, 2.1, { dir: -1, pose: "maos", cara: "triste", olhar: 0.3 }]]));
  }, { tr: "desliza" }),
  V7("b", 48, "ou dos fariseus creu nele?", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 600);
    return salaChefes(c, t, "noite") + cam(c, clarao(700, 860, 380, 0.7) + elenco(t, [["ch1", 180, 1240, 2.3, { pose: "ombros", cara: "triste", fala: 1, olhar: [[0, 0.7], [1, -0.4]] }], ["nico", 700, 1240, 2.4, { pose: [[0, "maos"], [0.7, "peito"]], cara: "sereno", olhar: [[0, 0.4], [0.7, 0]], cima: -0.5 }], ["ch3", 980, 1240, 2.15, { dir: 1, pose: "cruzados", cara: "triste", olhar: 0.3 }], ["ch0", -90, 1240, 2.1, { pose: "cruzados", cara: "triste", olhar: 0.7 }], ["mestre", 1230, 1240, 2.05, { dir: -1, pose: "maos", cara: "triste", olhar: 0.4 }]]));
  }, { tr: "funde", som: [[0.6, "vento"]] }),
  V7("b", 49, "Quanto a essa gente,", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return ruaDaFesta(c, t, "tarde") + cam(c, clarao(540, 860, 520, 0.6) + P("mulher", 380, 1245, 2.25, t, { pose: "carrega", colo: { acordado: 1 }, cara: "feliz", olhar: 0.4 }) + P("idoso", 670, 1245, 2.2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.4 }) + P("menino2", 200, 1265, 2.2, t, { pose: "peito", cara: "feliz", olhar: 0.5 }) + quem("rute", 930, 1250, 2.1, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.4 }) + alas(t, ["dan", "mulher2", "homem2", "idosa"], 1245, 2, { cara: "feliz" }));
  }, { tr: "luz" }),
  V7("b", 49, "que não conhece a lei, são uns malditos.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 560);
    return salaChefes(c, t, "noite") + cam(c, `<path d="M740 1100 V520 Q860 380 980 520 V1100Z" fill="#f2b27c"/><path d="M740 1100 V520 Q860 380 980 520 V1100" fill="none" stroke="#3d3a60" stroke-width="22"/>` + P("idosa", 800, 1105, 1.35, t, { pose: "ora", cara: "triste", olhar: -0.3, cima: -0.3 }) + P("menino", 905, 1108, 1.4, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.3 }) + quem("ch1", 420, 1245, 2.4, t, { dir: -1, pose: "nega", cara: "triste", fala: 1, olhar: 0.5 }) + quem("ch3", 120, 1245, 2.25, t, { pose: "cruzados", cara: "triste", olhar: 0.6 }) + quem("ch0", -140, 1245, 2.1, t, { pose: "maos", cara: "triste", olhar: 0.6 }) + quem("nico", 1190, 1245, 2.15, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.4, "porta"]] }),
  V7("a", 50, "Nicodemos, que era um deles,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return salaChefes(c, t, "noite") + cam(c, clarao(540, 860, 480, 0.7) + quem("nico", 540, 1250, 2.55, t, { pose: [[0, "maos"], [0.5, "peito"]], cara: "sereno", olhar: [[0, 0.4], [0.7, 0]] }) + quem("ch2", 170, 1240, 2.15, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }) + quem("mestre", 920, 1240, 2.15, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + alas(t, ["ch0", "ch1", "ch3", "g0"], 1240, 2.05, { cara: "surpresa" })) + letreiro("Nicodemos", 540, 345, 130, t, 0.3);
  }, { tr: "luz", som: [[0.3, "estouro"]] }),
  V7("a", 50, "o mesmo que tinha ido de noite procurar Jesus,", (t, d) => {
    const c = vai(t, d, 490, 580, 1.05), u = sai(t / 1.8), x = lerp(90, 380, u);
    return vila(c, t, "noite", { luz: 0.7 }) + `<circle cx="230" cy="380" r="66" fill="#fdf3cf"/>` + clarao(230, 380, 340, 0.45) + cam(c, clarao(820, 900, 520, 0.8) + J(820, 1235, 2.35, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }) + quem("nico", x, 1245, 2.3, t, { anda: u < 0.97 ? "anda" : 0, pose: "lampada", mao: g(0, 46, 0.7, lanterna(t, 1)), cara: "sereno", olhar: 0.7 }) + clarao(x + 200, 1010, 300, 0.7) + g(-230, 1130, 1.2, oliveira(t, 2, OLIVA.noite)) + g(1250, 1130, 1.25, oliveira(t, 4, OLIVA.noite)));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "vento"]] }),
  V7("a", 50, "lhes disse:", (t, d) => {
    const c = zum(t, d, 1.08, 1.17);
    return salaChefes(c, t, "noite") + cam(c, clarao(540, 860, 460, 0.6) + quem("nico", 540, 1245, 2.5, t, { pose: [[0, "peito"], [0.3, "oferece"]], cara: "sereno", fala: [[0, 0], [0.3, 1]], olhar: 0.7 }) + quem("ch1", 900, 1245, 2.25, t, { dir: -1, pose: "cruzados", cara: "surpresa", olhar: 0.7 }) + quem("ch0", 1160, 1245, 2.1, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }) + quem("ch2", 200, 1245, 2.15, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + quem("g0", -60, 1245, 2.05, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde" }),
  V7("b", 51, "“Por acaso a nossa lei condena alguém", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return galeria(c, t, "ouro") + cam(c, clarao(540, 820, 560, 0.7) + g(540, 840 + S(t * 1.6) * 6, 2.5, tabuas(1)) + `<rect x="360" y="980" width="360" height="34" rx="8" fill="#e8d3ac"/><path d="M400 1012 H680 L654 1250 H426Z" fill="#d3b98c"/>` + quem("nico", 160, 1245, 2.35, t, { pose: "aponta7", cara: "sereno", fala: 1, olhar: 0.7 }) + P("homem", 910, 1250, 2.2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.6, cima: 0.2, roupa: { tunica: "#a59a88", manto: "#7f7466", faixa: "#5a5046" } }) + alas(t, ["ch0", "", "g1", "g0"], 1245, 2, { cara: "surpresa" }) + quem("ch2", -110, 1245, 2.05, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "luz" }),
  V7("b", 51, "antes de o ouvir", (t, d) => perto7(t, d, salaChefes([540, 740, 1.3], t, "noite") + clarao(540, 820, 700, 0.55), ["ch2", "g0"], "nico", { pose: "ouvido", cara: "sereno", fala: 1, olhar: [[0, 0.3], [0.7, -0.4]] }), { tr: "funde" }),
  V7("b", 51, "e de saber o que ele fez?”", (t, d) => {
    const c = chaves(t, [[0, 470, 790, 1.04], [d, 610, 790, 1.04]]);
    return relva(c, t, "ouro") + cam(c, clarao(540, 880, 620, 0.85) + J(540, 1235, 2.4, t, { pose: "abraco", cara: "riso", olhar: [[0, -0.5], [1, 0.5]], cima: -0.2 }) + quem("curado", 250, 1245, 2.15, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + P("menina", 750, 1262, 2.3, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + quem("rapaz", 940, 1262, 2.2, t, { dir: -1, pose: "leva7", cara: "riso", olhar: 0.7, mao: g(0, 20, 0.6, cesto(pilha(6, 3))) }) + P("idosa", 40, 1250, 2.05, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + alas(t, ["homem2", "mulher", "homem", "mulher2"], 1245, 2, { cara: "riso" }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V7("a", 52, "Eles lhe responderam:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return salaChefes(c, t, "noite") + cam(c, elenco(t, [["nico", 190, 1245, 2.3, { pose: "maos", cara: "sereno", olhar: 0.7 }], ["ch1", 600, 1240, 2.35, { dir: -1, pose: "nega", cara: "triste", fala: 1, olhar: 0.7 }], ["ch3", 890, 1245, 2.25, { dir: -1, pose: "cruzados", cara: "triste", olhar: 0.7 }], ["ch0", 1140, 1245, 2.1, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["g0", -70, 1245, 2.05, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["g1", -300, 1245, 2, { pose: "maos", cara: "surpresa", olhar: 0.7 }]]));
  }, { tr: "funde", som: [[0.2, "batida"]] }),
  V7("b", 52, "“Também tu és galileu?", (t, d) => perto7(t, d, salaChefes([540, 740, 1.3], t, "noite"), ["nico", "ch3", { cara: "triste" }], "ch1", { dir: -1, pose: "maos", cara: "surpresa", fala: 1, olhar: 0.7 })),
  V7("b", 52, "Examina as Escrituras e verás", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return salaChefes(c, t, "noite") + cam(c, clarao(540, 940, 520, 0.8) + `<rect x="250" y="1110" width="580" height="34" rx="10" fill="#a56d3f"/><path d="M300 1140 V1330 M780 1140 V1330" stroke="#6b4426" stroke-width="30"/>` + quem("ch3", 180, 1240, 2.3, t, { pose: "maos", cara: "surpresa", fala: 1, olhar: 0.8, cima: -0.5 }) + quem("mestre", 900, 1240, 2.3, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.8, cima: -0.5 }) + g(540, 980, 1.15, rolo(t, 1, ease(t / 0.5))) + g(330, 1106, 1.2, lamparina(t)) + quem("nico", -60, 1245, 2.1, t, { pose: "peito", cara: "sereno", olhar: 0.7 }) + quem("ch1", 1130, 1245, 2.1, t, { dir: -1, pose: "cruzados", cara: "triste", olhar: 0.7 }));
  }, { tr: "desliza" }),
  V7("b", 52, "que da Galileia não surge profeta.”", (t, d) => {
    const c = [540, 780, lerp(1.08, 1, ease(t / d))];
    return relva(c, t, "madrugada") + clarao(540, 900, 700, 0.8) + cam(c, clarao(540, 880, 460, 0.8) + J(540, 1235, 2.3, t, { pose: "ora", cara: "feliz", olhar: 0, cima: 0.7 }) + g(150, 1250, 1.2, ovelha(t)) + g(960, 1250, 1.15, ovelha(t, 2))) + bando(200 + 400 * (t / d), 430, t, 5, "#fff");
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V7("a", 53, "E cada um voltou para sua casa.", (t, d) => {
    const c = [540, 790, lerp(1.08, 1, ease(t / d))], u = t / d;
    return ruaDaFesta(c, t, "noite", { cabanas: [[-330, 1140, 1.1], [1420, 1140, 1.1]] }) + `<circle cx="540" cy="400" r="70" fill="#fdf3cf"/>` + clarao(540, 400, 380, 0.5) + cam(c, elenco(t, [["ch1", 380 - u * 110, 1210, 1.9, { dir: -1, anda: "anda", cara: "triste", olhar: 0.4, cima: -0.2 }], ["nico", 660 + u * 110, 1220, 1.95, { dir: 1, anda: "anda", pose: "lampada", mao: g(0, 46, 0.7, lanterna(t, 1)), cara: "sereno", olhar: 0.4 }], ["g0", 110 - u * 90, 1245, 2, { dir: -1, anda: "anda", cara: "feliz", olhar: 0.4 }], ["rute", 960 + u * 90, 1245, 2, { dir: 1, anda: "anda", cara: "feliz", olhar: 0.4 }], ["ch3", -140 - u * 90, 1240, 1.95, { dir: -1, anda: "anda", cara: "triste", olhar: 0.4 }], ["dan", 1200 + u * 90, 1240, 1.95, { dir: 1, anda: "anda", cara: "feliz", olhar: 0.4 }]]));
  }, { tr: "luz", som: [[0.2, "passos"], [1.2, "porta"]] }),
];
