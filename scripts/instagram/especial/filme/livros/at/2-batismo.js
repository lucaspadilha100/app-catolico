// inclui: 2-pecas.js
const planos = [
  A2("37a", "Quando ouviram isso, ficaram com o coração ferido de arrependimento", (t, d) => {
    const c = zum(t, d, 1.02, 1.11, 540, 770);
    return sobradoA("tarde", { luz: 1 })(c, t) + cam(c, turmaA(t, [["libio", 190, 1330, 2.6, { pose: "noPeito", cima: -0.5 }], ["meda", 540, 1345, 2.6, { pose: "tapa", cima: -0.3 }], ["mesopotamio", 890, 1330, 2.6, { pose: "noPeito", cima: -0.5 }], ["avoh", -220, 1300, 2.4, { pose: "nosOlhos" }], ["romana", 1310, 1300, 2.4, { pose: "ora" }]], { cara: "triste", olhar: 0.2 }));
  }, { tr: "funde", musica: "sereno", som: [[0.4, "vento"]] }),
  A2("37a", "e disseram a Pedro e aos outros apóstolos:", (t, d) => {
    const c = [lerp(460, 640, ease(t / d)), 790, 1.05];
    return sobradoA("tarde", { luz: 1 })(c, t) + cam(c, turmaA(t, [["capadocio", 20, 1245, 2.1, { dir: 1, pose: "estende", cara: "triste", fala: 1 }], ["egipcia", 250, 1255, 2.1, { dir: 1, pose: "ora", cara: "triste", fala: 1 }], ["romano", -210, 1240, 2.05, { dir: 1, cara: "triste", pose: "noPeito" }], ["pedro", 620, 1260, 2.3, { dir: -1, pose: "maos", olhar: 0.7 }], ["joao", 850, 1255, 2.15, { dir: -1, pose: "peito", olhar: 0.7 }], ["andre", 1070, 1250, 2.15, { dir: -1, pose: "maos", olhar: 0.7 }], ["tiago", 1290, 1245, 2.1, { dir: -1, olhar: 0.7 }]]));
  }, { tr: "desliza", som: [[0.3, "passos"]] }),
  A2("37a", "“Irmãos, o que devemos fazer?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return viela(c, t, "tarde") + cam(c, turmaA(t, [["arabe", 540, 1390, 3, { fala: 1, pose: "maos", cara: "triste", cima: 0.5 }], ["panfilia", 60, 1330, 2.5, { cara: "triste", pose: "ora", olhar: 0.6 }], ["frigio", 1020, 1330, 2.5, { cara: "triste", pose: "peito", olhar: 0.6 }], ["menino", -230, 1310, 2.3, { cara: "surpresa" }], ["avo1", 1300, 1310, 2.4, { cara: "triste", pose: "noPeito" }]]));
  }, { tr: "funde" }),
  A2("38a", "Pedro lhes respondeu: “Fazei penitência,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780);
    return sobradoA("ouro", { luz: 1 })(c, t) + cam(c, turmaA(t, [["pedro", 690, 1290, 2.6, { dir: -1, fala: 1, pose: "pousa2", cara: "feliz", olhar: 0.6, cima: -0.4 }], ["arabe", 330, 1290, 2.3, { dir: 1, ajoelha: 1, pose: "noPeito", cara: "reza", cima: 0.2 }], ["egipcia", 60, 1290, 2.15, { dir: 1, ajoelha: 1, pose: "ora", cara: "reza" }], ["joao", 1030, 1280, 2.25, { dir: -1, pose: "ora" }], ["libio", -190, 1280, 2.1, { dir: 1, ajoelha: 1, pose: "ora", cara: "reza" }], ["andre", 1290, 1270, 2.2, { dir: -1, pose: "maos" }]]));
  }, { tr: "luz", musica: "sereno" }),
  A2("38a", "e cada um de vós seja batizado", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780);
    return tanque2("ouro")(c, t) + cam(c, clarao(560, 760, 460, 0.7) + turmaA(t, [["romana", 1150, 1190, 1.9, { pose: "ora", dir: -1 }], ["cretense", -150, 1190, 1.9, { pose: "maos", dir: 1 }], ["menino", 1350, 1195, 1.95, { dir: -1 }]]) + batiza2(t, "pedro", 530, "arabe", 1260, 2.4) + rio(t, 1150));
  }, { tr: "luz", som: [[0.2, "agua"], [0.6, "coro"]] }),
  A2("38a", "em nome de Jesus Cristo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 740);
    return ceuA("ouro", 540, 640, 1200)(c, t) + cam(c, turmaA(t, [["jesus", 540, 1390, 3, { pose: "abre", cara: "feliz" }]]) + nuvem(-180, 1290, 2.2, 1, "#fff8e6") + nuvem(1230, 1290, 2.2, 1, "#fff8e6"));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A2("38a", "para o perdão dos vossos pecados,", (t, d) => {
    const c = [540, 800, lerp(1.1, 1.02, ease(t / d))], u = ease((t - 0.3) / 1.2);
    return tanque2("dia")(c, t) + cam(c, clarao(540, 800, 520 * (0.5 + 0.5 * u), 0.9) + turmaA(t, [["libio", 540, 1290, 2.6, { pose: u > 0.6 ? "ergue" : "noPeito", cara: u > 0.6 ? "riso" : "reza", cima: 0.6 * u }], ["avo1", 60, 1190, 1.85, { cara: "riso", pose: "ora" }], ["asiana", 1010, 1190, 1.85, { cara: "riso", pose: "maos" }], ["parto", -180, 1190, 1.85, {}], ["menina", 1250, 1195, 1.9, { cara: "riso", pose: "alegria" }]]) + gotas(540, 560, 1100, 420, t, 16) + rio(t, 1160));
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  A2("38a", "e recebereis o dom do Espírito Santo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 760);
    return quartoA(0)(c, t) + cam(c, doAlto(t, 400, 0.9) + pombaDeLuz(400, 420 + S(t * 2) * 8, 0.85, t) + quemA("arabe", 400, 1310, 2.3, t, { ajoelha: 1, dir: 1, pose: "ora", cara: "reza" }) + at("pedro", 720, 1290, 2.45, t, { dir: -1, pose: "pousa2", cara: "feliz", olhar: 0.6, cima: -0.4 }) + turmaA(t, [["egipcia", 60, 1300, 2.1, { ajoelha: 1, dir: 1, pose: "ora", cara: "reza" }], ["joao", 1070, 1280, 2.2, { dir: -1, pose: "ora", cara: "reza" }], ["romano", -190, 1290, 2.05, { ajoelha: 1, dir: 1, pose: "ora", cara: "reza" }], ["maria", 1300, 1270, 2.1, { dir: -1, pose: "ora", cara: "reza" }]]));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A2("39a", "Pois a promessa é para vós e para os vossos filhos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 790);
    return vila(c, t, "ouro") + cam(c, turmaA(t, [["cretense", 150, 1280, 2.4, { dir: 1, pose: "maos", cara: "riso", cima: -0.3 }], ["menina", 365, 1300, 1.85, { cara: "riso", pose: "alegria" }], ["menino", 555, 1300, 1.85, { cara: "riso", pose: "maos" }], ["asiana", 975, 1280, 2.4, { dir: -1, pose: "abraca", mao: g(6, 0, 0.8, `<ellipse rx="60" ry="34" fill="#f7ecd2"/><circle cx="-34" cy="-14" r="30" fill="#f3cba4"/><path d="M-48 -16 q7 6 13 0 M-32 -16 q7 6 13 0" stroke="${TINTA}" stroke-width="4" fill="none"/>`), cara: "riso", cima: -0.4 }], ["avoh", -150, 1265, 2.2, { cara: "riso", pose: "ora" }], ["avo1", 1260, 1265, 2.2, { cara: "riso", pose: "ora" }]]) + g(560, 1310, 1, caoA(t, 0, { lingua: 1, cima: 0.4 })));
  }, { tr: "funde", musica: "caminho", som: [[0.3, "risada"]] }),
  A2("39a", "e para todos os que estão longe,", (t, d) => {
    const c = [lerp(480, 620, ease(t / d)), 780, 1.05];
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(840, 520, 600, 0.9) + nuvensA(t, "ouro"), 0.15) + cam(c, agua2(t, 950, 500, "#4fa8d2"), 0.7) + cam(c, g(300 + t * 26, 1090, 1.5, naveA(t)) + g(900 + t * 20, 1010, 0.9, naveA(t + 1, 1, "#f3c98a")) + g(-160 + t * 22, 1020, 0.8, naveA(t + 2, 1, "#c9d9a0")) + g(1260 + t * 12, 990, 0.6, naveA(t + 3)) + turmaA(t, [["pontico", 270 + t * 26, 1050, 1.15, { pose: "acena", cara: "riso" }], ["romana", 380 + t * 26, 1050, 1.15, { cara: "riso", pose: "maos" }]]) + `<path d="M${n1(150 + t * 26)} 1030 H${n1(460 + t * 26)} L${n1(420 + t * 26)} 1120 H${n1(190 + t * 26)}Z" fill="#8a5a34"/><path d="M-1300 1210 Q500 1150 2400 1220 V2400 H-1300Z" fill="#e8cf9a"/>`) + bando(120 + t * 110, 520, t, 6, "#fff");
  }, { tr: "desliza", som: [[0.2, "agua"], [0.8, "passaros"]] }),
  A2("39a", "para todos os que o Senhor, nosso Deus, chamar.”", (t, d) => {
    const c = [540, lerp(860, 730, ease(t / d)), 1.05];
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 480, 800, 1) + raios(540, 480, 1300, t, 28, 0.45), 0.2) + cam(c, chao2("#c9c06c", "#b3b05a", 1000) + `<path d="M500 980 H580 L900 2400 H180Z" fill="#f6dfa4"/>` + [[540, 1060, 0.62], [470, 1100, 0.78], [610, 1110, 0.8], [400, 1160, 1], [560, 1170, 1.05], [710, 1165, 1.02], [300, 1240, 1.4], [500, 1255, 1.45], [700, 1250, 1.42], [880, 1240, 1.4], [90, 1235, 1.38], [-140, 1240, 1.4], [1110, 1240, 1.4], [1340, 1245, 1.4]].map(([x, y, s], i) => gentA(x, y - ((t * 12) % 26) * s * 0.3, s, i + 20, t, { bracos: i % 4 === 1 })).join(""));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"], [0.8, "passos"]] }),
  A2("40a", "Com muitas outras palavras Pedro dava testemunho", (t, d) => {
    const c = [lerp(470, 610, ease(t / d)), 780, 1.05];
    return temploA("tarde", { x: 540 })(c, t) + cam(c, turmaA(t, [["pedro", 330, 1270, 2.5, { dir: 1, fala: 1, pose: "contaA", dir: -1, cara: "feliz", olhar: -0.4 }], ["mesopotamio", 700, 1260, 2.15, { dir: -1, cara: "feliz", pose: "queixo" }], ["egipcia", 920, 1265, 2.15, { dir: -1, pose: "maos" }], ["capadocio", 1150, 1255, 2.1, { dir: -1, pose: "peito" }], ["menino2", 540, 1290, 1.9, { cima: 0.6, cara: "surpresa" }], ["joao", 60, 1255, 2.15, { dir: 1 }], ["romano", 1370, 1250, 2.1, { dir: -1 }]], { olhar: 0.7 }) + g(-140, 1240, 1.3, vela15(t)) + g(1010, 1300, 1, pomba15(t)));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "passaros"]] }),
  A2("40a", "e os aconselhava:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return temploA("tarde", { x: 540 })(c, t) + cam(c, at("pedro", 540, 1400, 3.1, t, { fala: 1, pose: "maos", cara: [[0, "serio"], [0.9, "feliz"]], olhar: S(t * 2) * 0.5 }) + turmaA(t, [["tiago", -70, 1320, 2.4, { olhar: 0.6 }], ["matias", 1140, 1320, 2.4, { olhar: 0.6 }]]));
  }),
  A2("40a", "“Salvai-vos desta geração perversa.”", (t, d) => {
    const c = [lerp(420, 660, ease(t / d)), 790, 1.05];
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(1000, 560, 800, 1) + raios(1000, 560, 1100, t, 26, 0.35), 0.2) + cam(c, `<rect x="-1200" y="-200" width="1330" height="2600" fill="#3a3350" opacity=".85"/><path d="M130 -200 L-20 2400 H230 L330 -200Z" fill="#3a3350" opacity=".4"/>`) + cam(c, `<path d="M-1300 1110 Q540 1060 2400 1110 V2400 H-1300Z" fill="#c9a868"/>` + clarao(1020, 1000, 520, 0.8) + g(-260, 1120, 1.2, vulto(secaA(t), "#221d33")) + [[-150, 1190, 1.5], [-300, 1210, 1.6]].map(([x, y, s], i) => vulto(gentA(x, y, s, i + 5, t), "#262038")).join("") + andaA(t, [["frigio", 640, 1245, 2.1], ["panfilia", 420, 1255, 2.1, { pose: "ora" }], ["menina2", 230, 1265, 2.1]], 38, { cara: "feliz", olhar: 0.7, cima: 0.3 }) + turmaA(t, [["andre", 1010, 1250, 2.2, { dir: -1, pose: "estende", cara: "riso" }], ["joao", 1240, 1245, 2.15, { dir: -1, pose: "maos", cara: "riso" }]]));
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  A2("41a", "Os que acolheram a palavra de Pedro foram batizados,", (t, d) => {
    const c = [lerp(420, 660, ease(t / d)), 790, 1.05];
    return tanque2("ouro")(c, t) + cam(c, turmaA(t, [["menina2", -260, 1195, 1.8, { cara: "riso" }], ["avoh", 545, 1150, 1.5, { cara: "riso", pose: "ora" }]]) + batiza2(t, "joao", 200, "egipcia", 1245, 2.1) + batiza2(t + 0.6, "andre", 860, "capadocio", 1250, 2.1) + (DEITADO ? batiza2(t + 1.1, "tiago", 1400, "panfilia", 1240, 1.9) + batiza2(t + 0.3, "tome", -330, "parto", 1240, 1.9) : "") + rio(t, 1150));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "agua"], [0.7, "coro"]] }),
  A2("41a", "e naquele dia umas três mil pessoas", (t, d) => {
    const c = [540, 790, lerp(1.08, 1, ease(t / d))];
    return tanque2("ouro")(c, t) + cam(c, `<path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#e8cf9a"/>` + turmaA(t, [["pedro", 540, 1200, 1.95, { pose: "acolhe", cara: "riso" }], ["maria", 760, 1195, 1.85, { cara: "feliz", pose: "ora" }], ["joao", 330, 1195, 1.85, { cara: "riso", pose: "maos" }]]) + turmaA(t, [["libio", lerp(-90, 130, sai(t / 1)), 1285, 2, { anda: t < 1 ? "anda" : 0, dir: 1 }], ["arabe", lerp(-330, -110, sai(t / 1)), 1280, 2, { anda: t < 1 ? "anda" : 0, dir: 1 }], ["romana", lerp(1170, 950, sai(t / 1)), 1285, 2, { anda: t < 1 ? "anda" : 0, dir: -1 }], ["cretense", lerp(1410, 1190, sai(t / 1)), 1280, 2, { anda: t < 1 ? "anda" : 0, dir: -1 }]], { cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "risada"]] }),
  A2("41a", "se juntaram a eles.", (t, d) => {
    const c = [540, lerp(900, 760, ease(t / d)), lerp(1.24, 1, ease(t / d))];
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 420, 900, 0.9) + nuvensA(t, "ouro"), 0.15) + cam(c, g(540, 900, 0.95, jerusA("ouro")), 0.6) + cam(c, chao2("#e8cf9a", "#d9bd84", 900) + [[925, 0.55, 34], [965, 0.68, 30], [1012, 0.84, 26], [1070, 1.05, 23], [1140, 1.3, 20], [1225, 1.6, 17], [1330, 2, 14]].map(([y, s, n]) => vezes(n, (i) => gentA(-560 + (i + 0.5) * (2200 / n) + sem(i + y) * 30, y + sem(i * 3 + y) * 14, s, i + y, t, { bracos: (i + y) % 5 === 0 }))).join("")) + bando(80 + t * 110, 420, t, 7, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"], [0.9, "risada"]] }),
];
