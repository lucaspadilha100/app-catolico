// inclui: 3-pecas.js
const tres3 = (t, x, y, s, o = {}) => turmaA(t, [["pedro", x - 150 * s / 2, y - 10, s, { dir: 1, cara: "riso", ...o.pedro }], ["joao", x + 165 * s / 2, y - 10, s * 0.97, { dir: -1, cara: "riso", ...o.joao }]]) + quemA("coxo", x + 8, y + 26, s, t, { cara: "riso", pose: "agarra3", ...o.coxo });
const planos = [
  A3("9a", "Todo o povo o viu", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 770);
    return temploA("ouro", { x: 540 })(c, t) + cam(c, turmaA(t, [["homemB", 180, 1310, 2.4], ["menina", 440, 1320, 2.2], ["avoh", 690, 1310, 2.4, { pose: "pasmoA" }], ["moca2", 960, 1300, 2.4], ["parente2", -110, 1290, 2.3], ["avo1", 1240, 1290, 2.3, { pose: "ora" }]], { cara: "surpresa", dir: 1, olhar: 0.8 }));
  }, { tr: "funde", musica: "caminho", som: [[0.3, "passos"]] }),
  A3("9a", "andando e louvando a Deus.", (t, d) => {
    const c = [lerp(640, 460, ease(t / d)), 780, 1.05], x = 840 - t * 90;
    return portico3("ouro")(c, t) + cam(c, turmaA(t, [["pedro", x + 280, 1250, 2, { anda: "anda", dir: -1, cara: "riso", olhar: 0.7 }], ["joao", x + 480, 1245, 1.95, { anda: "anda", dir: -1, cara: "riso", olhar: 0.7 }]]) + quemA("coxo", x, 1280, 2.3, t, { anda: "anda", dir: -1, cara: "riso", fala: 1, pose: "ergue", cima: 0.8, inclina: S(t * 5) * 4 }) + turmaA(t, [["menino", x - 260, 1290, 2, { anda: "corre", dir: -1, cara: "riso", pose: "alegria" }]]) + g(x - 520, 1306, 1, caoA(t, 0, { anda: 1, lingua: 1 })));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "risada"]] }),
  A3("10a", "Reconheciam que ele era o mesmo homem", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, 760);
    return temploA("ouro", { x: 760 })(c, t) + cam(c, turmaA(t, [["parente1", 260, 1370, 2.7, { dir: 1, fala: 1, cara: "surpresa", pose: "cochicha", olhar: 0.7 }], ["homemA", 780, 1370, 2.7, { dir: -1, cara: "surpresa", pose: "queixo", olhar: 0.7 }], ["moca1", 1190, 1310, 2.4, { dir: -1, cara: "surpresa" }], ["avo1", -170, 1310, 2.4, { dir: 1, cara: "feliz", pose: "ora" }]]));
  }, { tr: "funde" }),
  A3("10a", "que ficava sentado à porta Formosa do templo,", lembraA((t, d) => {
    const c = [540, lerp(820, 780, ease(t / d)), 1.05];
    return formosa3("dia", { x: 620 })(c, t) + cam(c, turmaA(t, [["homemC", 760 + t * 30, 1230, 1.85, { anda: "anda", dir: 1 }], ["moca2", 1000 + t * 30, 1225, 1.8, { anda: "anda", dir: 1 }]]) + noChao3("coxo", 330, 1300, 2.15, t, { cara: "triste", pose: "maos", cima: -0.3 }) + g(560, 1306, 1, tigela3(1)) + g(80, 1300, 1, pomba15(t)));
  }), { tr: "luz", som: [[0.2, "vento"]] }),
  A3("10a", "pedindo esmola.", lembraA((t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, 820);
    return formosa3("tarde", { x: 160 })(c, t) + cam(c, quemA("avo1", 830, 1290, 2.2, t, { dir: -1, pose: "estende", cara: "feliz", olhar: 0.7, cima: -0.4 }) + noChao3("coxo", 330, 1320, 2.4, t, { dir: 1, cara: "triste", pose: "pede3", mao: g(8, 6, 0.85, tigela3(2)), olhar: 0.8, cima: 0.4 }));
  }), { tr: "funde" }),
  A3("10a", "E ficaram espantados", (t, d) => {
    const c = zum(t, d, 1.02, 1.13, 540, 740);
    return temploA("ouro", { x: 300 })(c, t) + cam(c, turmaA(t, [["moca2", 210, 1390, 2.75, { pose: "pasmoA" }], ["homemB", 560, 1405, 2.8, { pose: "pasmoA" }], ["menino2", 890, 1390, 2.5, { pose: "maos" }], ["avoh", -190, 1330, 2.5, { pose: "noPeito" }], ["parente3", 1270, 1330, 2.5, { pose: "tapa" }]], { cara: "surpresa", olhar: 0.4 }));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  A3("10a", "e maravilhados com o que tinha acontecido com ele.", (t, d) => {
    const c = [lerp(440, 640, ease(t / d)), 790, 1.05];
    return portico3("ouro")(c, t) + cam(c, turmaA(t, [["parente2", 60, 1260, 2.1, { pose: "sacodeA", dir: 1 }], ["menina2", 270, 1275, 2, { pose: "alegria", cara: "riso", dir: 1 }], ["homemA", 860, 1265, 2.15, { pose: "ouvidos", dir: -1 }], ["moca1", 1090, 1260, 2.1, { pose: "ora", dir: -1 }], ["avoh", -170, 1250, 2.05, { pose: "ergue", cara: "riso", dir: 1 }], ["homemC", 1320, 1250, 2.05, { dir: -1 }]], { cara: "surpresa", olhar: 0.7 }) + quemA("coxo", 555, 1270 - pulo3(t, 90, 4), 2.1, t, { voa: 1, cara: "riso", pose: "alegria" }));
  }, { tr: "desliza", som: [[0.4, "risada"], [1, "batida"]] }),
  A3("11a", "O homem não saía de perto de Pedro e João.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, 780);
    return patio3("ouro")(c, t) + cam(c, clarao(540, 820, 480, 0.6) + tres3(t, 540, 1310, 2.3, { pedro: { pose: "maos", olhar: 0.6 }, joao: { pose: "maos", olhar: 0.6 }, coxo: { olhar: S(t * 2.6) * 0.8 } }));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  A3("11a", "Então todo o povo, cheio de espanto, correu até eles,", (t, d) => {
    const c = [lerp(400, 660, ease(t / d)), 790, 1.05], v = 96;
    return temploA("ouro", { x: 900 })(c, t) + cam(c, vezes(9, (i) => { const u = (t * 1.5 + i / 9) % 1; return `<circle cx="${n1(-300 + i * 170 + t * v - u * 60)}" cy="${n1(1296 - u * 50)}" r="${n1(20 + u * 34)}" fill="#fff3d8" opacity="${(0.55 * (1 - u)).toFixed(2)}"/>`; }) + andaA(t, [["parente1", -200, 1215, 1.75], ["moca1", 20, 1210, 1.75], ["homemC", 240, 1215, 1.75], ["parente3", 460, 1210, 1.75], ["moca2", 680, 1215, 1.75], ["avo1", 900, 1210, 1.75]], v, { anda: "corre", cara: "surpresa", olhar: 0.7 }) + andaA(t, [["homemA", -320, 1290, 2], ["menino", -90, 1300, 2, { pose: "alegria", cara: "riso" }], ["avoh", 130, 1290, 2, { pose: "maos" }], ["homemB", 360, 1290, 2], ["parente2", 640, 1290, 2, { pose: "maos" }], ["menina2", 880, 1300, 2, { pose: "maos", cara: "riso" }]], v, { anda: "corre", cara: "surpresa", olhar: 0.7 }) + g(1010 + t * v, 1310, 1.1, galinha(t * 2, 1, {})));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.6, "passos"], [1.1, "passos"]] }),
  A3("11a", "no lugar chamado Pórtico de Salomão.", (t, d) => {
    const c = [540, lerp(720, 790, ease(t / d)), lerp(1.12, 1, ease(t / d))];
    return portico3("ouro")(c, t) + cam(c, tres3(t, 540, 1065, 1.65, { coxo: { olhar: 0.4 } }) + roda3(t, 2, 8, { x0: -260, dx: 230, y: 1290, s: 1.75 }, (i, q, x) => ({ cara: "surpresa" })));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  A3("12a", "Quando Pedro viu isso, disse ao povo:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 770);
    return portico3("ouro")(c, t) + cam(c, turmaA(t, [["joao", 1010, 1290, 2.2, { dir: -1, cara: "feliz", olhar: 0.6 }]]) + quemA("coxo", 200, 1300, 2.25, t, { dir: 1, cara: "riso", pose: "maos", olhar: 0.7, cima: 0.3 }) + at("pedro", 590, 1380, 2.85, t, { fala: 1, cara: "feliz", pose: [[0, "peito"], [0.7, "maos"]], olhar: S(t * 1.8) * 0.6 }) + turmaA(t, [["homemA", -190, 1290, 2.1, { dir: 1, cara: "surpresa" }], ["moca2", 1290, 1280, 2.1, { dir: -1, cara: "surpresa" }]]));
  }, { tr: "funde", musica: "sereno" }),
  A3("12a", "“Israelitas,", (t, d) => {
    const c = [lerp(450, 630, ease(t / d)), 780, 1.05];
    return patio3("ouro", { x: 640 })(c, t) + cam(c, turmaA(t, [["parente3", 20, 1300, 2.3, { pose: "queixo" }], ["moca1", 290, 1310, 2.3, { pose: "peito" }], ["menino2", 540, 1320, 2.2, { pose: "maos" }], ["homemB", 800, 1310, 2.3, { pose: "pasmoA" }], ["avo1", 1080, 1300, 2.3, { pose: "ora" }], ["parente1", -240, 1290, 2.2], ["homemC", 1340, 1290, 2.2]], { cara: "surpresa", cima: 0.3, olhar: S(t) * 0.3 }));
  }, { tr: "desliza" }),
  A3("12a", "por que vos espantais com isto?", (t, d) => {
    const c = zum(t, d, 1.02, 1.13, 540, 740);
    return portico3("ouro")(c, t) + cam(c, turmaA(t, [["joao", 850, 1370, 2.75, { dir: -1, cara: "feliz", pose: "maos", olhar: -0.5 }], ["pedro", 380, 1390, 2.9, { dir: 1, fala: 1, cara: "feliz", pose: "noPeito", olhar: -0.4 }]]) + turmaA(t, [["menina", -170, 1330, 2.3, { dir: 1, cara: "surpresa", olhar: 0.7 }], ["avoh", 1290, 1320, 2.3, { dir: -1, cara: "surpresa", olhar: 0.7 }]]));
  }, { tr: "funde" }),
  A3("12a", "Por que olhais para nós,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 770);
    return patio3("ouro", { x: 760 })(c, t) + cam(c, turmaA(t, [["joao", 900, 1290, 2.3, { dir: -1, cara: "feliz", pose: "nega", olhar: 0.5 }], ["homemB", -130, 1280, 2.1, { dir: 1, cara: "surpresa" }], ["parente2", 1230, 1280, 2.1, { dir: -1, cara: "surpresa" }]]) + at("pedro", 400, 1350, 2.7, t, { fala: 1, cara: "feliz", pose: "pasmoA", olhar: [[0, -0.6], [0.6, 0.6], [1.2, -0.4]] }));
  }),
  A3("12a", "como se tivéssemos feito este homem andar pela nossa própria força ou piedade?", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 790);
    return portico3("ouro")(c, t) + cam(c, quemA("coxo", 540, 1310 - pulo3(t, 36, 6), 2.5, t, { voa: 1, cara: "riso", pose: "abre", cima: -0.6, olhar: S(t * 3) * 0.5 }) + turmaA(t, [["pedro", 60, 1290, 2.2, { dir: 1, fala: 1, cara: "riso", pose: "maos", olhar: 0.7 }], ["joao", 1020, 1290, 2.2, { dir: -1, cara: "riso", pose: "maos", olhar: 0.7 }], ["menino", -190, 1300, 2, { dir: 1, cara: "riso", olhar: 0.7 }], ["moca1", 1290, 1285, 2.1, { dir: -1, cara: "riso", olhar: 0.7 }]]));
  }, { tr: "funde", som: [[0.3, "risada"], [0.6, "passos"]] }),
];
