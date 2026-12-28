// inclui: 2-pecas.js
const chagas2 = (x, y, s, t, o = {}) => turmaA(t, [["jesus", x, y, s, o]]);
const planos = [
  A2("22a", "Israelitas, ouvi estas palavras:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return sobradoA("dia", { luz: 1 })(c, t) + cam(c, turmaA(t, [["andre", 40, 1290, 2.2], ["joao", 1030, 1290, 2.2], ["mateus", -230, 1275, 2.1], ["matias", 1300, 1275, 2.1]], { olhar: 0.7 }) + at("pedro", 540, 1390, 3, t, { fala: 1, cara: "feliz", pose: [[0, "maos"], [0.5, "suspende"]], olhar: S(t * 1.6) * 0.6 }));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "passos"]] }),
  A2("22a", "Jesus Nazareno foi um homem aprovado por Deus", lembraA((t, d) => {
    const c = [lerp(450, 630, ease(t / d)), 790, 1.05];
    return colinas(c, t, "dia") + cam(c, trilha + clarao(520 + t * 34, 850, 460, 0.6) + quemA("menino", 200 + t * 34, 1255, 2.05, t, { dir: 1, anda: "corre", cara: "riso", pose: "alegria" }) + J(520 + t * 34, 1240, 2.4, t, { anda: "anda", cara: "feliz", pose: "leva", olhar: 0.4 }) + turmaA(t, [["moca1", 930, 1245, 2.1, { cara: "riso", pose: "maos" }], ["avoh", 1190, 1240, 2.05, { cara: "riso", pose: "ora" }], ["homemC", -160, 1245, 2.05, { cara: "feliz" }]]) + bando(200 + t * 80, 460, t, 5, "#fff"));
  }), { tr: "luz", som: [[0.2, "passos"], [0.8, "passaros"]] }),
  A2("22a", "diante de vós com milagres, prodígios e sinais", lembraA((t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780), u = ease((t - 0.7) / 0.6);
    return vila(c, t, "dia") + cam(c, clarao(420, 880, 460, 0.7) + J(330, 1270, 2.5, t, { dir: 1, cara: "feliz", pose: "leva", olhar: 0.6 }) + clarao(690, 800, 260 * u, 0.9) + quemA("homemC", 790, 1270, 2.4, t, { dir: -1, pose: u < 0.3 ? "nosOlhos" : "alegria", cara: u < 0.3 ? "reza" : "riso", olhar: 0.6 }) + turmaA(t, [["menina", 1090, 1265, 2.1, { cara: "riso", pose: "alegria" }], ["avo1", -60, 1250, 2.1, { cara: "surpresa", pose: "ora" }], ["homemA", 1330, 1250, 2.1, { cara: "surpresa" }]]));
  }), { tr: "funde", som: [[0.7, "coro"], [1.2, "risada"]] }),
  A2("22a", "que Deus realizou por meio dele no meio de vós,", lembraA((t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 780);
    return olivalA("ouro", { x: 1300 })(c, t) + cam(c, clarao(540, 850, 460, 0.8) + turmaA(t, [["homemA", 20, 1090, 1.5], ["moca1", 200, 1095, 1.5], ["avo1", 880, 1090, 1.5], ["homemB", 1060, 1095, 1.5], ["menina2", -160, 1100, 1.5], ["menino2", 1230, 1100, 1.5]], { cara: "riso", pose: "maos" }) + turmaA(t, [["filipeApostolo", 170, 1280, 2, { pose: "abraca", mao: g(10, 0, 0.8, cesto(g(-26, -44, 0.8, pao()) + g(28, -48, 0.8, pao()))), cara: "riso", olhar: 0.6 }], ["andre", 910, 1280, 2, { pose: "abraca", mao: g(10, 0, 0.8, cesto(g(-20, -46, 0.8, peixe()) + g(20, -58, 0.8, pao()))), cara: "riso", olhar: 0.6 }]]) + J(540, 1260, 2.4, t, { pose: "ergue", cara: "feliz", cima: 0.9 }) + g(540, 1290, 0.95, cesto(vezes(5, (i) => g(-56 + i * 28, -44 - (i % 2) * 18, 0.7, pao(1))))));
  }), { tr: "funde", som: [[0.5, "risada"]] }),
  A2("22a", "como vós mesmos sabeis.", (t, d) => {
    const c = [lerp(470, 610, ease(t / d)), 780, 1.05];
    return viela(c, t, "dia") + cam(c, turmaA(t, [["homemC", 210, 1290, 2.4, { pose: "maos", cara: "riso" }], ["menina", 500, 1290, 2.3, { pose: "alegria", cara: "riso" }], ["avo1", 780, 1285, 2.4, { pose: "noPeito", cara: "feliz" }], ["parto", 1080, 1280, 2.3, { pose: "queixo", cara: "serio" }], ["romano", -120, 1275, 2.2, { cara: "surpresa" }], ["libio", 1370, 1270, 2.2, { cara: "surpresa" }]], { olhar: 0.4 }));
  }, { tr: "funde" }),
  A2("23a", "Este homem foi entregue segundo o desígnio determinado", lembraA((t, d) => {
    const c = [540, lerp(830, 760, ease(t / d)), 1.05];
    return olivalA("noite", { x: 1000 })(c, t) + cam(c, doAlto(t, 540, 1) + clarao(540, 900, 420, 0.6) + J(540, 1260, 2.4, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.8 }) + g(-60, 1200, 1.7, oliveira15(t, 1, ["#35456a", "#425378", "#506288"])) + g(1180, 1200, 1.7, oliveira15(t, 2, ["#35456a", "#425378", "#506288"])));
  }, 0.8), { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  A2("23a", "e a presciência de Deus,", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 640);
    return noiteAntiga(c, t, { semArvore: 1 }) + cam(c, clarao(540, 460, 760, 1) + raios(540, 460, 1200, t, 30, 0.45) + crucificado(540, 1140, 0.8, t, { vazia: 1, mad: "#2a2348", tabua: "#2a2348" }) + vezes(9, (i) => { const u = (t * 0.3 + i / 9) % 1; return estrelinha(540 + S(i * 2.1) * 300 * (1 - u), lerp(460, 1000, u), 0.8, t * 40, S(u * PI)); }));
  }, { tr: "luz" }),
  A2("23a", "e vós lhe tirastes a vida,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return viela(c, t, "tarde") + cam(c, turmaA(t, [["homemA", 210, 1330, 2.6, { cara: "triste", pose: "noPeito", cima: -0.4 }], ["homemB", 880, 1330, 2.6, { cara: "triste", pose: "tapa", cima: -0.3 }], ["pedro", 545, 1290, 2.4, { cara: "triste", fala: 1, pose: "maos" }], ["moca1", -190, 1300, 2.4, { cara: "triste", pose: "ora" }], ["avoh", 1270, 1300, 2.4, { cara: "triste" }]], { olhar: 0.3 }));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "sombra"]] }),
  A2("23a", "crucificando-o por mãos de homens maus.", (t, d) => {
    const c = [540, lerp(800, 760, ease(t / d)), lerp(1.12, 1.02, ease(t / d))];
    return calvario(c, t, "tarde", { luz: [540, 620, 700] }) + cam(c, crucificado(540, 1010, 0.98, t, { rosto: 1 }) + [[120, 1240, 1.7, 0], [960, 1240, 1.7, 1]].map(([x, y, s, i]) => vulto(sold(i, x, y, s, t, { dir: i ? -1 : 1 }), "#3a2238")).join("") + turmaA(t, [["maria", 330, 1200, 1.55, { pose: "ora", cara: "triste", cima: 0.6 }], ["joao", 740, 1200, 1.55, { pose: "noPeito", cara: "triste", cima: 0.6 }]]));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  A2("24a", "Mas Deus o ressuscitou,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800), u = ease(t / 0.9);
    return horto(c, t, "dia", { tumulo: [300, 1140, 1.3, u, u], flor: 1 }) + cam(c, op(ease((t - 0.5) / 0.6), turmaA(t, [["jesus", 700, 1260, 2.45, { pose: "bencao", cara: "feliz" }]])) + borboletas(t, 3, 150, 440));
  }, { tr: "luz", musica: "gloria", som: [[0, "batida"], [0.4, "coro"]] }),
  A2("24a", "livrando-o das dores do inferno,", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 780), u = ease(t / 0.9);
    return caverna2(t, 0.5 + 0.5 * u) + cam(c, portao2(t, u) + turmaA(t, [["jesus", 540, lerp(1160, 1240, u), 2.45, { voa: 1, pose: "acolhe", cara: "feliz" }], ["abraao", 170, 1300, 1.95, { dir: 1, cara: "riso", pose: "ergue", olhar: 0.7 }], ["avo1", 910, 1300, 1.9, { dir: -1, cara: "riso", pose: "ora", olhar: 0.7 }], ["avoh", -90, 1290, 1.85, { dir: 1, cara: "riso", pose: "ora", olhar: 0.7 }], ["joel", 1160, 1290, 1.9, { dir: -1, cara: "riso", pose: "ergue", olhar: 0.7 }]]));
  }, { tr: "luz", som: [[0, "estouro"], [0.4, "coro"]] }),
  A2("24a", "porque não era possível que este o retivesse.", (t, d) => {
    const c = [540, lerp(860, 740, ease(t / d)), 1.05];
    return ceuA("ouro", 540, 700, 1200)(c, t) + cam(c, nuvem(-120, 1120, 2.2, 1, "#fff8e6") + nuvem(560, 1170, 2.4, 1, "#fff8e6") + nuvem(1180, 1120, 2.2, 1, "#fff8e6") + turmaA(t, [["jesus", 540, 1130 - 40 * ease(t / d), 2.7, { voa: 1, pose: "bencao", cara: "feliz" }]]) + vezes(5, (i) => { const u = ease((t - i * 0.06) / 1), a = (i - 2) * 0.7; return op(1 - u * 0.7, g(540 + S(a) * 520 * u, 940 + 200 * u * u, 1.3, `<ellipse rx="34" ry="22" fill="none" stroke="#6b5f78" stroke-width="13"/>`, u * 200 * (i - 2))); }));
  }, { tr: "luz", som: [[0.1, "batida"], [0.5, "coro"]] }),
  A2("25a", "Pois Davi diz a respeito dele:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780);
    return noiteAntiga(c, t, {}) + cam(c, clarao(540, 760, 620, 0.7) + autor("davi", 470, 1260, 2.6, t, { pose: "abraca", cara: "feliz", fala: 1, olhar: 0.3 }) + g(655, 970, 1.7, harpa(1)) + g(-150, 1240, 1.3, ovelha(t)) + g(960, 1250, 1.2, ovelha(t, 1)) + g(1160, 1235, 1.3, ovelha(t, 2))) + nomeA("Davi", 470, 330, t, 0.2, 100);
  }, { tr: "luz", musica: "noite", som: [[0.3, "vento"]] }),
  A2("25a", "‘Eu via sempre o Senhor diante de mim,", (t, d) => {
    const c = [540, lerp(820, 760, ease(t / d)), 1.05];
    return noiteAntiga(c, t, {}) + cam(c, clarao(860, 640, 700, 1) + raios(860, 640, 900, t, 26, 0.4) + autor("davi", 300, 1260, 2.4, t, { dir: 1, cara: "feliz", pose: "pasmoA", olhar: 0.8, cima: 0.6 }) + g(-140, 1240, 1.2, ovelha(t)) + vezes(8, (i) => estrelinha(860 + C(i + t * 0.4) * 300, 640 + S(i * 1.7 + t * 0.4) * 240, 0.9, t * 50, 0.8)));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  A2("25a", "porque ele está à minha direita,", (t, d) => {
    const c = [lerp(440, 640, ease(t / d)), 790, 1.05];
    return colinas(c, t, "ouro") + cam(c, trilha + clarao(740 + t * 30, 880, 420, 1) + raios(740 + t * 30, 880, 560, t, 24, 0.4) + autor("davi", 420 + t * 30, 1245, 2.3, t, { dir: 1, anda: "anda", cara: "riso", olhar: 0.7 }) + g(140 + t * 30, 1240, 1.25, ovelha(t)) + g(-40 + t * 30, 1260, 1.15, ovelha(t, 1)) + g(-230 + t * 30, 1240, 1.2, ovelha(t, 2)));
  }, { tr: "luz", som: [[0.2, "passos"]] }),
  A2("25a", "para que eu não seja abalado.", (t, d) => {
    const c = [540 + S(t * 24) * 4, 790, 1.05];
    return cam(c, ceu("tempestade"), 0.08) + cam(c, nuvens15(t * 2, "#4a5368", 0.9, 260), 0.2) + ventoA(t, 11, "#cfd8e6") + cam(c, clarao(660, 760, 460, 0.9) + `<path d="M120 1300 L220 1080 L420 1010 L700 1020 L880 1110 L980 1300Z" fill="#8a7a78"/><path d="M420 1010 L700 1020 L880 1110 L600 1090Z" fill="#a8968e"/>` + autor("davi", 540, 1050, 2.1, t, { cara: "feliz", pose: "cruzados", cima: 0.4 }) + `<path d="M-1200 1210 ${vezes(20, (i) => `q90 ${n1(-60 + S(t * 4 + i) * 24)} 180 0 `)} V2400 H-1200Z" fill="#3f6f8f" opacity=".95"/>`);
  }, { tr: "funde", som: [[0.1, "vento"], [0.7, "agua"]] }),
  A2("26a", "Por isso se alegrou o meu coração", (t, d) => {
    const c = zum(t, d, 1.02, 1.11, 540, 780);
    return olivalA("dia", { x: 540, z: 0.8 })(c, t) + cam(c, autor("davi", 540, 1290, 2.7, t, { pose: "noPeito", cara: "riso" }) + clarao(540, 960, 260 * (1 + 0.1 * S(t * 6)), 0.9) + g(120, 1240, 1.25, ovelha(t)) + g(930, 1240, 1.25, ovelha(t, 1)) + g(-170, 1230, 1.2, ovelha(t, 2)) + borboletas(t, 4, 160, 430));
  }, { tr: "luz", musica: "caminho", som: [[0.3, "passaros"]] }),
  A2("26a", "e exultou a minha língua;", (t, d) => {
    const c = [lerp(470, 610, ease(t / d)), 790, 1.05];
    return vila(c, t, "ouro") + cam(c, autor("davi", 540, 1260 - Math.abs(S(t * 5)) * 26, 2.4, t, { pose: "alegria", cara: "riso", fala: 1 }) + turmaA(t, [["menina", 220, 1260, 2.15, { pose: "alegria" }], ["menino", 850, 1260, 2.15, { pose: "alegria" }], ["moca2", -60, 1245, 2.1, { pose: "maos" }], ["avoh", 1130, 1245, 2.1, { pose: "maos" }]], { cara: "riso" }));
  }, { som: [[0.2, "risada"], [0.9, "passos"]] }),
  A2("26a", "e até a minha carne repousará na esperança,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 850);
    return noiteAntiga(c, t, { estrela: [800, 420] }) + cam(c, clarao(540, 1000, 480, 0.7) + g(540, 1200, 1.5, `<ellipse cy="10" rx="270" ry="26" fill="#000" opacity=".2"/><rect x="-250" y="-26" width="500" height="36" rx="16" fill="#8a6a4a"/>` + deitado("rei", t, { cara: "dorme", roupa: QUEM.davi.roupa, manta: "#8f2f3f" })) + g(160, 1240, 1.2, ovelha(t)) + g(1000, 1240, 1.15, ovelha(t, 1)) + g(560, 1290, 1, flor(t, 1, "#fff1a0")));
  }, { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  A2("27a", "porque não deixarás a minha alma no inferno,", (t, d) => {
    const c = [540, lerp(840, 760, ease(t / d)), 1.05], u = ease(t / (d * 0.8));
    return caverna2(t, 0.3 + 0.7 * u) + cam(c, doAlto(t, 540, u) + turmaA(t, [["avoh", 160, 1270, 2], ["moca1", 370, 1280, 2], ["abraao", 750, 1275, 2.05], ["avo1", 970, 1270, 1.95], ["homemC", -80, 1265, 1.95], ["joel", 1220, 1265, 1.95]], (i) => ({ cima: 1, olhar: 0.4, cara: u > 0.4 ? "riso" : "feliz", pose: varia(i, ["ora", "maos", "ergue"]) })));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  A2("27a", "nem permitirás que o teu santo experimente a corrupção.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 900);
    return ret("#8f7a78") + cam(c, `<path d="M-1200 -400 H2300 V1120 H-1200Z" fill="#a8928a"/><path d="M160 1120 V560 Q540 260 920 560 V1120Z" fill="#fff3c8"/>`+ clarao(540, 680, 620, 1) + raios(540, 680, 900, t, 26, 0.4) + `<path d="M-1200 1110 H2300 V2400 H-1200Z" fill="#8a746c"/><rect x="120" y="960" width="840" height="170" rx="12" fill="#a58d7c"/><rect x="90" y="930" width="900" height="44" rx="14" fill="#c2ab97"/><path d="M220 930 Q300 880 420 906 Q560 870 700 910 Q800 890 860 930Z" fill="#fffaf0"/><path d="M300 922 Q400 896 520 918 M560 912 Q680 890 790 922" stroke="#b9a88f" stroke-width="7" fill="none"/>` + g(880, 926, 1, `<rect x="-52" y="-34" width="104" height="34" rx="10" fill="#fffaf0"/><path d="M-52 -17 H52" stroke="#d9cdb8" stroke-width="5"/>`)) + poeira(t, 22, "#fff3c4");
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A2("28a", "Tu me fizeste conhecer os caminhos da vida", (t, d) => {
    const c = [540, lerp(860, 740, ease(t / d)), 1.05];
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 560, 800, 1) + raios(540, 560, 1200, t, 26, 0.4), 0.15) + cam(c, chao2("#a9c97a", "#93bb62", 980) + `<path d="M500 966 H580 Q600 1040 460 1100 Q300 1190 420 1420 L520 2400 H1040 L900 1420 Q760 1190 700 1100 Q640 1040 580 966Z" fill="#f3e0ac"/>` + g(170, 1090, 1.2, oliveira15(t, 1)) + g(930, 1080, 1.15, oliveira15(t, 2)) + g(-230, 1110, 1.4, oliveira15(t, 3)) + g(1310, 1110, 1.4, oliveira15(t, 4)) + autor("davi", 560, 1250, 1.9, t, { cima: 0.8, pose: "maos", cara: "riso", olhar: S(t) * 0.5 }) + g(330, 1240, 1.1, ovelha(t)) + g(820, 1250, 1.1, ovelha(t, 1)) + bando(150 + t * 120, 480, t, 6, "#fff"));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "passaros"]] }),
  A2("28a", "e me encherás de alegria,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 770);
    return ceuA("ouro", 540, 640, 1000)(c, t) + cam(c, chao2("#c9c06c", "#b3b05a", 1080) + vezes(18, (i) => { const u = (t * 0.4 + sem(i)) % 1; return g(-400 + sem(i + 8) * 1900, lerp(250, 1200, u), 0.7, flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff", "#fff"][i % 4]), u * 200); }) + autor("davi", 540, 1310, 2.8, t, { pose: "ergue", cara: "riso", cima: 0.8 }));
  }, { tr: "funde", som: [[0.3, "risada"]] }),
  A2("28a", "mostrando-me a tua face.’", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 740);
    return ceuA("ouro", 640, 700, 1200)(c, t) + cam(c, nuvem(-200, 1230, 2.2, 1, "#fff8e6") + nuvem(1200, 1230, 2.2, 1, "#fff8e6") + turmaA(t, [["jesus", 730, 1330, 2.9, { dir: -1, cara: "feliz", pose: "leva", olhar: 0.6 }]]) + autor("davi", 230, 1330, 2.3, t, { dir: 1, cara: "riso", pose: "ora", olhar: 0.8, cima: 0.4 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
];
