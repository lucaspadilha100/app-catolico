// inclui: 2-pecas.js
const mesaDeCasa2 = (t, x = 540, y = 1230, l = 330, itens = "") => g(x, y, 1, `<path d="M${-l} -110 H${l} L${l + 24} -60 H${-l - 24}Z" fill="#fbf3df"/><path d="M${-l - 24} -60 H${l + 24} V-34 H${-l - 24}Z" fill="#e9d9b4"/><path d="M${-l - 24} -46 H${l + 24}" stroke="#b5454a" stroke-width="5" stroke-dasharray="16 12"/><path d="M${-l + 20} -34 V60 M${l - 20} -34 V60" stroke="#7d5230" stroke-width="26" stroke-linecap="round"/>` + itens);
const planos = [
  A2("42a", "Eles perseveravam na doutrina dos apóstolos,", (t, d) => {
    const c = [lerp(470, 610, ease(t / d)), 790, 1.05];
    return quartoA(2)(c, t) + cam(c, turmaA(t, [["mateus", 540, 1180, 2.05, { pose: "segura28", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.5 }], ["pedro", 250, 1175, 1.95, { pose: "maos", olhar: 0.6 }], ["joao", 830, 1175, 1.95, { pose: "peito", olhar: 0.6 }]]) + g(540, 1000, 0.75, rolo(t, 1, 1, 6)) + turmaA(t, [["libio", 60, 1330, 1.9], ["menina2", 300, 1335, 1.9], ["meda", 780, 1335, 1.9], ["capadocio", 1010, 1330, 1.9], ["romano", -200, 1325, 1.9], ["egipcia", 1270, 1325, 1.9]], (i) => ({ ajoelha: 1, cima: 0.7, olhar: 0.6, cara: varia(i, ["feliz", "surpresa"]), pose: varia(i, ["maos", "peito", "queixo"]) })));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "papel"]] }),
  A2("42a", "na comunhão da fração do pão", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800), l = [["maria", 60, 1250, 2.05, { pose: "ora", cara: "reza" }], ["joao", 1010, 1250, 2.05, { pose: "ora", cara: "reza" }], ["arabe", -190, 1240, 2, { pose: "ora", cara: "reza" }], ["dama0", 1260, 1240, 2, { pose: "ora", cara: "reza" }]];
    return quartoA(0, { noite: 1, breu: 0.25 })(c, t) + cam(c, doAlto(t, 540, 0.9) + clarao(540, 960, 520, 0.9) + turmaA(t, l, { olhar: 0.6 }) + at("pedro", 540, 1240, 2.45, t, { pose: "parte", cara: "reza", mao: "" }) + metadesA2(540, 905, 1.5, t) + mesaDeCasa2(t, 540, 1290, 330, g(-230, -100, 1.3, vela15(t)) + g(230, -100, 1.3, vela15(t + 1)) + g(100, -96, 1, copo)));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  A2("42a", "e nas orações.", (t, d) => {
    const c = [540, 780, lerp(1.1, 1.01, ease(t / d))];
    return quartoA(3, { noite: 1, breu: 0.35 })(c, t) + cam(c, doAlto(t, 540, 0.9) + turmaA(t, [["cretense", 100, 1130, 1.65], ["parto", 780, 1125, 1.65], ["romana", 990, 1130, 1.65], ["tome", -110, 1125, 1.65], ["dama1", 1200, 1125, 1.65]], { cara: "reza", pose: "ora" }) + turmaA(t, [["pedro", 540, 1290, 2.2, { pose: "ergue", cima: 0.8 }], ["maria", 270, 1300, 2.05, { cara: "reza", pose: "ora" }], ["menino2", 800, 1310, 2.05, { cara: "reza", pose: "ora" }], ["avo1", 1030, 1290, 2.05, { cara: "reza", pose: "ora" }], ["libio", 20, 1290, 2.05, { cara: "reza", pose: "ora" }], ["capadocio", -220, 1280, 2, { cara: "reza", pose: "ora" }], ["asiana", 1270, 1280, 2, { cara: "reza", pose: "ora" }]]));
  }, { tr: "funde" }),
  A2("43a", "Em todos havia temor.", (t, d) => {
    const c = [540, lerp(820, 750, ease(t / d)), 1.05];
    return temploA("ouro", { x: 540 })(c, t) + cam(c, clarao(540, 420, 700, 0.9) + turmaA(t, [["frigio", 130, 1260, 2.2, { pose: "noPeito" }], ["asiana", 380, 1270, 2.2, { pose: "ora" }], ["mesopotamio", 640, 1260, 2.2, { pose: "peito" }], ["menino", 870, 1275, 2.2, { pose: "maos" }], ["avoh", 1090, 1260, 2.15, { pose: "ora" }], ["egipcio", -120, 1255, 2.15, { pose: "noPeito" }], ["meda", 1330, 1255, 2.1, { pose: "ora" }]], (i) => ({ cima: 0.9, olhar: 0.2, cara: varia(i, ["surpresa", "feliz"]) })));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  A2("43a", "Muitos prodígios e sinais eram feitos", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 790), u = ease((t - 0.6) / 0.6);
    return viela(c, t, "dia") + cam(c, clarao(600, 880, 420 * (0.4 + 0.6 * u), 0.9) + turmaA(t, [["andre", 300, 1280, 2.35, { dir: 1, pose: "leva", cara: "feliz", olhar: 0.7 }], ["avo1", 700, 1290, 2.25, { dir: -1, cara: u > 0.4 ? "riso" : "triste", pose: u > 0.4 ? "ergue" : "apoia2", cima: 0.3 * u, mao: u > 0.4 ? undefined : g(0, 0, 0.9, `<path d="M0 -40 V190" stroke="#7a4e29" stroke-width="16" stroke-linecap="round"/>`) }], ["menina", 960, 1290, 2.1, { cara: "riso", pose: "alegria" }], ["tiago", 40, 1265, 2.2, { dir: 1, pose: "ora", cara: "reza" }], ["homemB", 1210, 1265, 2.15, { cara: "surpresa", pose: "pasmoA" }], ["romana", -210, 1255, 2.1, { cara: "surpresa" }]]) + (u > 0.4 ? g(800, 1300, 0.9, `<path d="M-110 -10 L110 6" stroke="#7a4e29" stroke-width="16" stroke-linecap="round"/>`) : ""));
  }, { tr: "funde", som: [[0.6, "coro"], [1.1, "risada"]] }),
  A2("43a", "pelos apóstolos em Jerusalém,", (t, d) => {
    const c = [lerp(420, 660, ease(t / d)), 790, 1.05];
    return vila(c, t, "dia") + cam(c, andaA(t, [["joao", 560, 1250, 2.2, { cara: "riso" }], ["pedro", 310, 1255, 2.25, { cara: "riso" }], ["filipeApostolo", 60, 1250, 2.15], ["tome", -190, 1245, 2.1]], 34) + turmaA(t, [["menino2", 900, 1265, 2.1, { pose: "alegria", cara: "riso" }], ["moca1", 1120, 1250, 2.1, { pose: "acena", cara: "riso" }], ["avoh", 1340, 1245, 2.05, { cara: "riso", pose: "ora" }]], { dir: -1 }) + g(760, 1290, 1.1, galinha(t, 1, { bica: 5 })));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.8, "passaros"]] }),
  A2("43a", "e um grande medo tomava conta de todos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return viela(c, t, "ouro") + cam(c, turmaA(t, [["homemA", 200, 1330, 2.6, { pose: "noPeito" }], ["moca2", 550, 1345, 2.6, { pose: "ora" }], ["homemC", 890, 1330, 2.6, { pose: "tapa" }], ["parto", -220, 1300, 2.4, { pose: "peito" }], ["arabe", 1310, 1300, 2.4, { pose: "ora" }]], { cara: "surpresa", cima: 0.6, olhar: 0.3 }));
  }, { tr: "funde" }),
  A2("44a", "Todos os que acreditavam viviam unidos,", (t, d) => {
    const c = [540, 790, lerp(1.1, 1, ease(t / d))];
    return sobradoA("ouro", { luz: 1 })(c, t) + cam(c, turmaA(t, [["libio", 80, 1050, 1.75], ["romana", 290, 1045, 1.75], ["mateus", 500, 1050, 1.75], ["meda", 710, 1045, 1.75], ["capadocio", 920, 1050, 1.75], ["elamita", -130, 1045, 1.7], ["panfilia", 1140, 1045, 1.7]], { cara: "riso" }) + turmaA(t, [["arabe", 60, 1290, 2.05, { pose: "abraca" }], ["joao", 290, 1295, 2.05, { pose: "maos" }], ["avo1", 540, 1300, 2.05, { pose: "peito" }], ["egipcio", 790, 1295, 2.05, { pose: "abraca", dir: -1 }], ["menina", 1010, 1300, 2.1, { pose: "alegria" }], ["cretense", -190, 1280, 2], ["menino", 1240, 1290, 2.05, { pose: "alegria" }]], { cara: "riso", olhar: 0.5 }));
  }, { tr: "luz", musica: "caminho", som: [[0.3, "risada"]] }),
  A2("44a", "e tudo o que cada um tinha era de todos em comum.", (t, d) => {
    const c = [lerp(440, 640, ease(t / d)), 800, 1.05];
    return quartoA(1)(c, t) + cam(c, turmaA(t, [["romano", 40, 1160, 1.9, { pose: "oferece", dir: 1, mao: g(10, 0, 0.7, cesto(g(-26, -44, 0.8, pao()) + g(28, -48, 0.8, pao()))) }], ["egipcia", 340, 1155, 1.9, { pose: "maos" }], ["homemB", 630, 1155, 1.9, { pose: "peito", dir: -1 }], ["avoh", 1000, 1160, 1.9, { pose: "oferece", dir: -1, mao: g(20, 4, 0.9, jarro("#6a8f7a", 1)) }], ["menina2", -170, 1165, 1.9, { cara: "riso" }], ["moca1", 1260, 1160, 1.9, { cara: "riso", pose: "ora" }]], { cara: "riso", olhar: 0.6 }) + mesaDeCasa2(t, 540, 1290, 430, g(-330, -100, 1, cesto(vezes(5, (i) => `<circle cx="${-56 + i * 28}" cy="${-46 - (i % 2) * 16}" r="22" fill="#e8963f"/>`))) + g(-130, -100, 1, pao(1)) + g(-30, -104, 1, pao(1)) + g(110, -146, 1, jarro("#b5653f", 1)) + g(290, -100, 1, `<path d="M-90 0 H90 V-30 H-90Z" fill="#8fb3c9"/><path d="M-84 -30 H84 V-58 H-84Z" fill="#e9c46a"/><path d="M-88 -58 H86 V-84 H-88Z" fill="#c98aa0"/>`)));
  }, { tr: "funde", som: [[0.3, "batida"], [0.9, "risada"]] }),
  A2("45a", "Vendiam as suas propriedades e os seus bens", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 790);
    return olivalA("dia", { x: 1200, z: 0.6 })(c, t) + cam(c, trigo2(t, -460, 60, 1120, 9, 1.1) + g(860, 1110, 1.1, casa(300, 260, "#f1dcb8")) + turmaA(t, [["cretense", 270, 1270, 2.3, { dir: 1, pose: "estende", cara: "feliz", olhar: 0.6 }], ["homemA", 720, 1270, 2.3, { dir: -1, pose: "estende", cara: "feliz", olhar: 0.6 }], ["asiana", -20, 1260, 2.15, { cara: "riso", dir: 1, pose: "maos" }]]) + g(496, 1000, 0.62, bolsinha(1)) + g(1050, 1270, 1.2, jumento(t, 0)) + g(-230, 1260, 1.2, ovelha(t)));
  }, { tr: "desliza", som: [[0.4, "batida"]] }),
  A2("45a", "e os repartiam entre todos,", (t, d) => {
    const c = [lerp(630, 450, ease(t / d)), 790, 1.05];
    return vila(c, t, "ouro") + cam(c, turmaA(t, [["serva", 170, 1285, 2.1, { dir: 1, pose: "maos", cara: "riso" }], ["menino", -40, 1295, 2.1, { dir: 1, pose: "alegria", cara: "riso" }], ["avo1", 1170, 1280, 2.1, { dir: -1, pose: "maos", cara: "riso" }], ["avoh", -230, 1275, 2.05, { cara: "riso", pose: "ora" }], ["servo", 1390, 1270, 2.05, { cara: "riso" }], ["cretense", 560, 1290, 2.3, { dir: -1, pose: "oferece", mao: g(0, -10, 0.95, pao(1)), cara: "riso", cima: -0.3 }], ["andre", 850, 1285, 2.25, { dir: 1, pose: "oferece", mao: g(4, -6, 0.6, bolsinha(1)), cara: "riso" }]], { olhar: 0.7 }));
  }, { som: [[0.3, "risada"]] }),
  A2("45a", "segundo a necessidade de cada um.", (t, d) => {
    const c = zum(t, d, 1.02, 1.11, 540, 800);
    return viela(c, t, "ouro") + cam(c, turmaA(t, [["dama1", 270, 1280, 2.4, { dir: 1, pose: "estende", cara: "feliz", olhar: 0.6, cima: -0.4 }], ["avoh", 700, 1290, 2.2, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6, roupa: { manto: "#4f8f86" } }], ["joao", 1010, 1275, 2.2, { dir: -1, pose: "abraca", mao: g(8, 0, 0.7, cesto(g(-26, -44, 0.8, pao()) + g(28, -48, 0.8, pao()))), cara: "riso" }], ["menina", -40, 1285, 2.1, { pose: "abraca", mao: g(0, 0, 0.8, `<path d="M-70 24 V-20 H70 V24Z" fill="#8fb3c9"/><path d="M-66 -20 V-44 H66 V-20Z" fill="#e9c46a"/>`), cara: "riso" }], ["romano", 1260, 1265, 2.1, { cara: "riso" }]]) + g(850, 1315, 0.95, caoA(t, 0, { lingua: 1 })));
  }, { tr: "funde" }),
  A2("46a", "Todos os dias perseveravam unânimes no templo", (t, d) => {
    const c = [540, lerp(860, 760, ease(t / d)), lerp(1.14, 1, ease(t / d))];
    return temploA("dia", { x: 540 })(c, t) + cam(c, [[1090, 1.05, 21], [1160, 1.35, 18], [1260, 1.75, 14]].map(([y, s, n]) => vezes(n, (i) => gentA(-540 + (i + 0.5) * (2160 / n), y + sem(i + y) * 14, s, i + y, t, { bracos: (i + y) % 4 === 0 }))).join("") + g(980, 1300, 1.1, pomba15(t)) + g(1070, 1310, 1, pomba15(t, 2))) + bando(120 + t * 110, 430, t, 5, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"], [0.8, "passaros"]] }),
  A2("46a", "e, partindo o pão nas casas,", (t, d) => {
    const c = [lerp(470, 600, ease(t / d)), 800, 1.06];
    return quartoA(3, { noite: 1, breu: 0.25 })(c, t) + cam(c, doAlto(t, 540, 0.8) + clarao(540, 960, 480, 0.9) + turmaA(t, [["romana", 80, 1240, 2, { pose: "ora", cara: "reza" }], ["libio", 300, 1235, 2, { pose: "ora", cara: "reza" }], ["meda", 790, 1235, 2, { pose: "ora", cara: "reza" }], ["menino", 1000, 1250, 2.1, { pose: "ora", cara: "reza" }], ["egipcio", -140, 1235, 1.95, { pose: "ora", cara: "reza" }], ["avo1", 1220, 1235, 1.95, { pose: "ora", cara: "reza" }]], { olhar: 0.5 }) + at("andre", 540, 1240, 2.3, t, { pose: "parte", cara: "reza" }) + metadesA2(540, 925, 1.4, t) + mesaDeCasa2(t, 540, 1290, 360, g(-250, -100, 1.3, vela15(t)) + g(250, -100, 1.3, vela15(t + 1)) + g(110, -96, 1, copo)));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  A2("46a", "tomavam a refeição com alegria", (t, d) => {
    const c = [lerp(620, 460, ease(t / d)), 800, 1.05];
    return casaDentro(c, t) + cam(c, turmaA(t, [["arabe", 60, 1200, 2, { pose: "maos" }], ["menina2", 270, 1220, 2, { pose: "alegria" }], ["avoh", 480, 1200, 2, { pose: "maos" }], ["filipeApostolo", 720, 1200, 2, { pose: "peito" }], ["asiana", 940, 1200, 2, { pose: "maos" }], ["cretense", -170, 1195, 1.95, { pose: "peito" }], ["avo1", 1190, 1195, 1.95, { pose: "maos" }]], { cara: "riso", olhar: 0.6 }) + mesaDeCasa2(t, 540, 1300, 470, g(-350, -100, 1, cesto(vezes(5, (i) => `<circle cx="${-56 + i * 28}" cy="${-46 - (i % 2) * 16}" r="22" fill="${["#8a4a7a", "#7a3f6a", "#a85a7a"][i % 3]}"/>`))) + g(-140, -112, 1.1, peixe()) + g(40, -104, 1.1, pao(1)) + g(140, -104, 1.1, pao(1)) + g(320, -146, 1, jarro("#b5653f", 1))) + g(880, 1330, 1, gatoA(t, 0, { cima: -0.5 })));
  }, { tr: "funde", musica: "caminho", som: [[0.2, "risada"], [1, "risada"]] }),
  A2("46a", "e simplicidade de coração,", (t, d) => {
    const c = zum(t, d, 1.02, 1.11, 540, 790);
    return casaDentro(c, t) + cam(c, clarao(540, 940, 300 * (1 + 0.08 * S(t * 5)), 0.8) + turmaA(t, [["avo1", 330, 1290, 2.5, { dir: 1, pose: "oferece", mao: g(0, -10, 1, pao(1)), cara: "riso", olhar: 0.6, cima: -0.3 }], ["menino2", 800, 1300, 2.4, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6, cima: 0.3 }], ["capadocio", 1110, 1275, 2.2, { cara: "riso", pose: "noPeito", olhar: 0.6 }], ["panfilia", 10, 1275, 2.2, { cara: "riso", pose: "noPeito", olhar: 0.6 }]]));
  }),
  A2("47a", "louvando a Deus", (t, d) => {
    const c = [540, lerp(830, 750, ease(t / d)), 1.05];
    return sobradoA("ouro", { luz: 1 })(c, t) + cam(c, clarao(400, 360, 640, 0.9) + turmaA(t, [["elamita", 100, 1260, 2.15, { pose: "ergue" }], ["moca2", 330, 1265, 2.15, { pose: "maos" }], ["joao", 560, 1265, 2.2, { pose: "ergue" }], ["romana", 790, 1265, 2.15, { pose: "maos" }], ["menino", 1000, 1275, 2.15, { pose: "alegria" }], ["parto", -140, 1255, 2.1, { pose: "ergue" }], ["panfilia", 1220, 1260, 2.1, { pose: "ora" }]], { cima: 0.9, fala: 1, cara: "riso", olhar: 0.2 })) + bando(150 + t * 120, 460, t, 6, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"], [0.7, "passaros"]] }),
  A2("47a", "e achando graça diante de todo o povo.", (t, d) => {
    const c = [lerp(450, 640, ease(t / d)), 790, 1.05];
    return viela(c, t, "dia") + cam(c, turmaA(t, [["homemA", 60, 1245, 2.1, { pose: "acena", dir: 1 }], ["avoh", 290, 1250, 2.1, { pose: "maos", dir: 1 }], ["andre", 600, 1255, 2.2, { pose: "maos", dir: -1 }], ["menina2", 1230, 1275, 2, { pose: "maos", dir: -1 }], ["moca1", 1430, 1245, 2.05, { dir: -1 }], ["homemC", -180, 1240, 2.05, { dir: 1 }], ["libio", 830, 1265, 2.15, { pose: "oferece", mao: g(0, -10, 0.9, pao(1)), dir: 1 }]], { cara: "riso", olhar: 0.7 }) + g(440, 1300, 1.05, caoA(t, 0, { lingua: 1 })));
  }, { tr: "desliza", som: [[0.3, "risada"]] }),
  A2("47a", "E o Senhor aumentava cada dia", (t, d) => {
    const c = [540, 780, 1.05], u = (t / d) * 2.2;
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(lerp(140, 940, (t / d)), 700 - S(t / d * PI) * 320, 420, 1) + `<circle cx="${n1(lerp(140, 940, t / d))}" cy="${n1(700 - S(t / d * PI) * 320)}" r="80" fill="#fff6cf"/>`, 0.15) + cam(c, chao2("#c9c06c", "#b3b05a", 1000) + g(540, 1070, 0.95, casa(330, 330, "#f3dfb4", { luz: 1 })) + vezes(16, (i) => { const lado = i % 2 ? -1 : 1, v = ease((t * 1.1 - i * 0.12) / 0.9); return v <= 0 ? "" : gentA(540 + lado * lerp(1100, 130 + (i >> 1) * 100, v), 1130 + (i % 4) * 44, 1.2 + (i % 4) * 0.12, i + 40, t); }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.7, "passos"]] }),
  A2("47a", "o número dos que haviam de ser salvos,", (t, d) => {
    const c = [lerp(460, 620, ease(t / d)), 790, 1.05];
    return tanque2("dia")(c, t) + cam(c, batiza2(t, "filipeApostolo", 330, "romana", 1250, 2.2) + turmaA(t, [["menina", 790, 1210, 1.9, { pose: "ora", cara: "reza", dir: -1 }], ["mesopotamio", 980, 1205, 1.9, { pose: "maos", cara: "riso", dir: -1 }], ["avo1", 1180, 1205, 1.9, { pose: "ora", cara: "riso", dir: -1 }], ["pontico", 1390, 1205, 1.9, { cara: "riso", dir: -1 }], ["matias", -140, 1205, 1.95, { cara: "riso", pose: "maos", dir: 1 }]]) + rio(t, 1160));
  }, { tr: "funde", som: [[0.2, "agua"]] }),
  A2("47a", "encaminhando-os à unidade do mesmo corpo.", (t, d) => {
    const c = [540, 790, lerp(1.12, 1, ease(t / d))];
    return ceuA("ouro", 540, 460, 1200)(c, t) + cam(c, pombaDeLuz(540, 330 + S(t * 2) * 10, 0.9, t) + chao2("#c9c06c", "#b3b05a", 1030) + turmaA(t, [["elamita", 0, 1005, 1.6], ["asiana", 180, 1000, 1.6], ["bartolomeu", 360, 1005, 1.6], ["romano", 720, 1005, 1.6], ["meda", 900, 1000, 1.6], ["cretense", 1080, 1005, 1.6], ["egipcio", -180, 1000, 1.6], ["frigio", 1260, 1000, 1.6]], { cara: "riso", pose: "maos" }) + turmaA(t, [["maria", 370, 1230, 1.95, { pose: "ora" }], ["pedro", 660, 1235, 2, { pose: "maos" }], ["libio", 130, 1240, 1.9], ["panfilia", 890, 1240, 1.9], ["arabe", -110, 1235, 1.9], ["capadocio", 1130, 1235, 1.9]], { cara: "riso" }) + turmaA(t, [["menino2", 260, 1320, 1.9, { pose: "alegria" }], ["menina2", 520, 1325, 1.9, { pose: "maos" }], ["menino", 780, 1320, 1.9, { pose: "alegria" }], ["menina", 1010, 1315, 1.9, { pose: "alegria" }], ["avo1", 0, 1315, 1.8, {}]], { cara: "riso" }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
];
