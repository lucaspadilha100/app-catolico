// inclui: 1-pecas.js
const A1 = atosA(1);
const salaCheia = (t, f = () => "") => turmaA(t, [["moca1", -300, 1120, 1.55], ["homemA", -110, 1110, 1.55], ["avo1", 90, 1120, 1.55], ["homemC", 290, 1110, 1.55], ["parente2", 790, 1110, 1.55], ["dama2", 980, 1120, 1.55], ["avoh", 1170, 1110, 1.55], ["homemB", 1370, 1120, 1.55]], (i) => ({ olhar: 0.7, cara: varia(i, ["feliz", "serio", "feliz"]) })) + f();
const pedroFala = (t, x, y, s, o = {}) => at("pedro", x, y, s, t, { fala: 1, olhar: S(t * 1.4) * 0.6, pose: "contaA", ...o });
const campoA = (n, o = {}) => (c, t) => { const [a, b] = o.cor ?? ["#a98a52", "#8f7444"]; return cam(c, ceu(n), 0.08) + (n === "breu" ? "" : cam(c, nuvensA(t, n), 0.15)) + cam(c, g(o.x ?? 540, 1000, 0.34, jerusA(PEDRA_A[n] ? n : "noite")), 0.4) + cam(c, `<path d="M-1300 1000 Q400 960 2400 1010 V2400 H-1300Z" fill="${b}"/><path d="M-1300 1110 Q700 1050 2400 1120 V2400 H-1300Z" fill="${a}"/>${vezes(9, (i) => `<path d="M${-1200 + i * 60} ${1150 + i * 26} Q540 ${1090 + i * 34} ${2300} ${1150 + i * 26}" stroke="#000" stroke-opacity=".08" stroke-width="10" fill="none"/>`)}` + vezes(10, (i) => `<path d="M${-520 + i * 230} ${1140 + (i % 3) * 60} q${n1(-6 + S(t * 2 + i) * 5)} -34 ${n1(-16 + S(t * 2 + i) * 8)} -52 M${-512 + i * 230} ${1140 + (i % 3) * 60} q4 -30 ${n1(12 + S(t * 2 + i) * 8)} -44" stroke="#c9b06a" stroke-width="7" fill="none" stroke-linecap="round"/>`)); };
const planos = [
  A1("15a", "Naqueles dias, estavam reunidas ali umas cento e vinte pessoas.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), u = ease((t - 0.3) / 0.6);
    return quartoA(0)(c, t) + cam(c, salaCheia(t) + at("pedro", 540, 1290 - 40 * u, 2.5, t, { ajoelha: [[0, 1], [0.3, 1], [0.8, 0]], pose: [[0, "ora"], [0.9, "maos"]], cara: [[0, "reza"], [0.6, "feliz"]], olhar: 0.2 }) + turmaA(t, [["joao", 190, 1290, 2.1, { olhar: 0.7, cima: 0.2 }], ["andre", 890, 1290, 2.1, { olhar: 0.7, cima: 0.2 }], ["maria", 1240, 1270, 2.05, { olhar: 0.6, pose: "ora" }], ["tiago", -160, 1270, 2.05, { olhar: 0.7 }]]));
  }, { tr: "luz", musica: "sereno", som: [[0.4, "passos"]] }),
  A1("15a", "Pedro se levantou no meio dos irmãos e disse:", (t, d) => {
    const c = [540, lerp(860, 800, ease(t / d)), lerp(1.16, 1, ease(t / d))];
    return quartoA(1)(c, t) + cam(c, clarao(540, 860, 520, 0.6) + `<rect x="330" y="1010" width="420" height="120" rx="12" fill="#8a5a34"/><rect x="310" y="990" width="460" height="34" rx="10" fill="#a8703f"/>` + pedroFala(t, 540, 1000, 1.55, { cara: "feliz" }) + [[-300, 1050], [-120, 1040], [60, 1050], [230, 1040], [850, 1040], [1020, 1050], [1200, 1040], [1380, 1050]].map(([x, y], i) => gentA(x, y + 30, 1.2, i + 60, t, { frente: 1 })).join("") + povoA(t, 1160, 1.35, 20) + povoA(t, 1250, 1.65, 17) + povoA(t, 1360, 1.95, 15));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  A1("16a", "“Irmãos, era preciso que se cumprisse o que está na Escritura.", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 760);
    return quartoA(2)(c, t) + cam(c, pedroFala(t, 540, 1330, 2.9, { pose: "segura28", cara: "serio", cima: [[0, -0.5], [1.2, 0.1]] }) + g(540, 1066 + S(t * 2) * 4, 1.05, rolo(t, 1, ease(t / 0.6), 6)) + turmaA(t, [["joao", 60, 1310, 2.4, { olhar: 0.7 }], ["mateus", 1030, 1310, 2.4, { olhar: 0.7 }]]));
  }, { som: [[0.2, "papel"]] }),
  A1("16a", "O Espírito Santo, pela boca de Davi,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return noiteAntiga(c, t, {}) + cam(c, clarao(540, 700, 620, 0.7) + pombaDeLuz(760, 480 + S(t * 2) * 10, 0.75, t) + autor("davi", 470, 1250, 2.6, t, { pose: "abraca", cara: "reza", fala: 1, olhar: 0.4, cima: 0.5 }) + g(655, 960, 1.7, harpa(1)) + g(-160, 1240, 1.3, ovelha(t)) + g(1120, 1240, 1.3, ovelha(t, 2)));
  }, { tr: "luz", som: [[0.2, "vento"], [0.6, "coro"]] }),
  A1("16b", "já tinha falado de Judas,", (t, d) => {
    const c = [540, 790, lerp(1.12, 1, ease(t / d))];
    return viela(c, t, "noite", { luz: 0.6 }) + multiplica("#5a5a98", 0.35) + cam(c, vulto(judas(540 + t * 26, 1200, 1.9, t, { anda: "anda", pose: "esconde", olhar: 0.6 }), "#1c1733") + g(150, 1150, 1.1, gatoA(t, 2, { cor: "#4a4766" })));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "sombra"], [0.5, "passos"]] }),
  A1("16b", "que foi o guia dos que prenderam Jesus.", (t, d) => {
    const c = [lerp(480, 620, ease(t / d)), 790, 1.05], v = t * 26;
    return olivalA("noite", { x: 1300, trilha: 1 })(c, t) + cam(c, vulto(judas(800 + v, 1230, 1.95, t, { anda: "anda", pose: "aponta", olhar: 0.5 }) + [0, 1, 2, 3, 4].map((i) => sold(i, 540 + v - i * 210, 1215 + (i % 2) * 24, 1.85, t, { anda: "anda", pose: "lampada" })).join(""), "#171433") + [0, 1, 2, 3, 4].map((i) => { const x = 540 + v - i * 210 + 92 * 1.85, y = 1215 + (i % 2) * 24 - 156 * 1.85; return clarao(x, y - 40, 190, 0.9) + g(x, y, 1, `<path d="M0 60 V-20" stroke="#2a1c22" stroke-width="13" stroke-linecap="round"/>` + g(0, -20, 1.1, chama(t + i))); }).join(""));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.8, "passos"]] }),
  A1("17a", "Judas era um de nós", lembraA((t, d) => {
    const c = [lerp(470, 610, ease(t / d)), 790, 1.05];
    return colinas(c, t, "tarde") + cam(c, trilha + andaA(t, [["pedro", 640, 1240, 2.05], ["joao", 430, 1250, 2], ["andre", 210, 1240, 2], ["tome", -260, 1240, 2]], 34) + J(880 + t * 34, 1235, 2.25, t, { anda: "anda", olhar: 0.4 }) + judas(-20 + t * 34, 1255, 2, t, { anda: "anda", cara: "serio", olhar: [[0, 0.3], [1, -0.4]] }));
  }, 0.85), { tr: "luz", som: [[0.2, "passos"]] }),
  A1("17a", "e tinha recebido a sua parte neste ministério.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return quartoA(3)(c, t) + cam(c, turmaA(t, [["pedro", 540, 1380, 3.1, { fala: 1, pose: "noPeito", cara: "triste", olhar: [[0, 0.3], [1, -0.3]], cima: -0.3 }], ["joao", 60, 1340, 2.5, { cara: "triste", olhar: 0.7, cima: -0.2 }], ["tiago", 1030, 1340, 2.5, { cara: "triste", olhar: 0.6, cima: -0.3 }]]));
  }, { tr: "funde" }),
  A1("18a", "Com o dinheiro do seu pecado, esse homem comprou um campo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 1000);
    return campoA("tarde", { x: 960 })(c, t) + cam(c, g(540, 1150, 2.1, bolsinha(1)) + vezes(12, (i) => { const u = ease((t - 0.2 - i * 0.07) / 0.5); return u <= 0 ? "" : prata(560 + (i - 5) * 62 * u, lerp(1090, 1180 + (i % 3) * 26, u) - 90 * S(u * PI), 1.05, i * 30); }) + g(-210, 1120, 1.4, secaA(t)) + g(1310, 1120, 1.2, secaA(t + 2)));
  }, { tr: "funde", som: [[0.3, "batida"], [0.6, "vento"]] }),
  A1("18a", "Depois caiu de cabeça para a frente, o seu corpo se partiu ao meio,", (t, d) => {
    const c = [540, lerp(820, 780, ease(t / d)), lerp(1.12, 1, ease(t / d))];
    return campoA("noite", { x: 260, cor: ["#3b3a4e", "#2f2e44"] })(c, t) + cam(c, nuvens15(t * 3, "#2a2c44", 0.8, 330) + g(780, 1090, 0.9, vulto(secaA(t), "#15131f")) + `<path d="M-1200 1140 H2300" stroke="#1d1b2c" stroke-width="8"/>${vezes(18, (i) => `<rect x="${-1100 + i * 190}" y="1090" width="16" height="70" fill="#1d1b2c"/>`)}`) + multiplica("#8a8ac0", 0.15);
  }, { tr: "funde", musica: "noite", som: [[0.2, "vento"], [1.1, "trovao"]] }),
  A1("18a", "e todas as suas entranhas se derramaram.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 780);
    return quartoA(0, { noite: 1, breu: 0.5 })(c, t) + cam(c, turmaA(t, [["joao", 200, 1290, 2.3, { pose: "cobre", cara: "triste" }], ["pedro", 540, 1300, 2.5, { pose: "noPeito", cara: "reza", cima: -0.5 }], ["andre", 880, 1290, 2.3, { pose: "ora", cara: "reza", cima: -0.4 }], ["dama0", -160, 1270, 2.15, { pose: "tapa", cara: "triste" }], ["tome", 1240, 1270, 2.15, { pose: "nosOlhos", cara: "reza" }]], { olhar: 0.1 }));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  A1("19a", "Todos os moradores de Jerusalém ficaram sabendo disso.", (t, d) => {
    const c = [lerp(420, 660, ease(t / d)), 790, 1.05];
    return viela(c, t, "dia") + cam(c, turmaA(t, [["moca2", 170, 1240, 2.1, { pose: "cochicha", cara: "surpresa", fala: 1, olhar: 0.7 }], ["moca1", 430, 1250, 2.1, { pose: "pasmoA", cara: "surpresa", olhar: 0.6, dir: -1 }], ["homemA", 740, 1240, 2.1, { dir: 1, pose: "cochicha", cara: "serio", fala: 1, olhar: 0.7 }], ["homemC", 1010, 1250, 2.1, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["avoh", -170, 1235, 2, { cara: "surpresa", olhar: 0.7 }], ["menino", 1280, 1240, 2.1, { cara: "surpresa", olhar: 0.7 }]]) + g(590, 1270, 1.1, galinha(t, 1, { bica: 6 })));
  }, { tr: "luz", som: [[0.3, "passos"]] }),
  A1("19a", "Por isso aquele campo passou a ser chamado, na língua deles,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return campoA("dia", { x: 200, cor: ["#c9a868", "#b39356"] })(c, t) + cam(c, g(900, 1090, 0.9, secaA(t)) + `<path d="M560 1130 H1900" stroke="#8a6a44" stroke-width="16"/>${vezes(9, (i) => `<rect x="${570 + i * 150}" y="1070" width="20" height="90" fill="#8a6a44"/>`)}` + turmaA(t, [["homemA", 170, 1260, 2.25, { pose: "aponta", fala: 1, cara: "serio", olhar: 0.7 }], ["menina2", 600, 1280, 2.2, { dir: 1, cara: "surpresa", pose: "maos", olhar: 0.6 }], ["avo1", -130, 1245, 2.1, { cara: "triste", pose: "noPeito", olhar: 0.6 }]]) + g(1200, 1220, 1.2, jumento(t, 0)));
  }, { tr: "desliza", som: [[0.3, "vento"]] }),
  A1("19a", "Haceldama, isto é, Campo de Sangue.", (t, d) => {
    const c = [540, lerp(760, 830, ease(t / d)), 1.05];
    return campoA("tarde", { x: 760, cor: ["#9a5a3c", "#7f4832"] })(c, t) + cam(c, g(-250, 1120, 1.4, secaA(t)) + g(1330, 1120, 1.2, secaA(t + 1)) + vezes(16, (i) => g(-440 + i * 128 + sem(i) * 40, 1190 + (i % 3) * 50, 0.8, flor(t, i, "#d9483a")))) + nomeA("Haceldama", 540, 640, t, 0.1, 130);
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  A1("20a", "Pois está escrito no Livro dos Salmos:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return quartoA(2, { noite: 1, breu: 0.25 })(c, t) + cam(c, clarao(540, 900, 620, 0.9) + turmaA(t, [["pedro", 130, 1280, 2.3, { pose: "maos", fala: 1, cara: "serio", olhar: 0.7, cima: -0.3 }], ["mateus", 950, 1280, 2.3, { pose: "segura", cara: "feliz", olhar: 0.6, cima: -0.3 }]]) + g(540, 990 + S(t * 2) * 5, 0.95, rolo(t, 1.1, ease(t / 0.7), 6)));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "papel"]] }),
  A1("20a", "‘Fique deserta a morada dele,", (t, d) => {
    const c = zum(t, d, 1, 1.08), b = S(t * 5) * 0.12;
    return cam(c, ceu("madrugada"), 0.08) + cam(c, nuvensA(t, "madrugada"), 0.15) + cam(c, `<path d="M-1300 1080 H2400 V2400 H-1300Z" fill="#b99a86"/><rect x="190" y="520" width="700" height="580" fill="#c9a89c"/><path d="M190 520 V470 H250 V520 M340 520 V440 H470 V520 M600 520 V480 H680 V520 M810 520 V450 H890 V520" fill="#c9a89c"/><path d="M700 520 L660 640 L720 730 L690 860" stroke="#8f6f70" stroke-width="9" fill="none"/><path d="M280 780 V660 Q340 600 400 660 V780Z M690 780 V660 Q750 600 810 660 V780Z" fill="#4a3a4c"/><path d="M450 1100 V800 Q540 710 630 800 V1100Z" fill="#3a2e40"/><g transform="translate(450 0) scale(${n1(3 + b * 10) / 10} 1)"><path d="M0 1100 V800 Q90 710 180 800 V1100Z" fill="#7a5a48"/></g>` + g(-200, 1110, 1.2, secaA(t)) + g(1280, 1110, 1.3, secaA(t + 2))) + ventoA(t, 8, "#f3e6e0") + folhasA(t, 12);
  }, { tr: "funde", som: [[0.1, "vento"], [0.9, "porta"]] }),
  A1("20a", "e não haja quem more nela’; e também:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860);
    return casaDentro(c, t) + multiplica("#7a7a9c", 0.65) + cam(c, feixe(760, 520, 520, 1240, 60, 190, 0.5) + g(540, 1190, 1, mesa(300, g(-120, -40, 0.9, copo))) + `<path d="M-60 330 L130 330 M-60 330 L-60 520 M-60 330 L90 480 M-20 330 Q-10 380 -60 372 M40 330 Q40 430 -60 436 M100 330 Q90 480 -60 500" stroke="#e9e4f0" stroke-width="4" fill="none" opacity=".8"/>` + g(250 + t * 24, 1290, 0.8, `<ellipse cy="-18" rx="34" ry="20" fill="#8d8894"/><circle cx="32" cy="-24" r="14" fill="#8d8894"/><circle cx="30" cy="-40" r="8" fill="#b5a9b8"/><circle cx="38" cy="-26" r="3" fill="${TINTA}"/><path d="M-32 -14 Q-70 ${n1(-10 + S(t * 9) * 10)} -84 -26" stroke="#b5a9b8" stroke-width="5" fill="none"/>`)) + poeira(t, 26);
  }, { som: [[0.3, "vento"]] }),
  A1("20a", "‘Que outro receba o seu bispado.’", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 800), u = ease((t - 0.4) / 0.8);
    return quartoA(0)(c, t) + cam(c, doAlto(t, 540, u) + turmaA(t, [["pedro", 230, 1270, 2.2], ["joao", 850, 1270, 2.2], ["andre", -90, 1255, 2.1], ["tiago", 1170, 1255, 2.1], ["bartolomeu", -390, 1240, 2], ["filipeApostolo", 1470, 1240, 2]], (i) => ({ olhar: 0.7, cima: -0.3, cara: i % 2 ? "surpresa" : "feliz", pose: varia(i, ["estende", "maos", "peito"]) })) + esteiraA(540, 1280, 1.05) + clarao(540, 1230, 260 * u, 0.9));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  A1("21a", "Por isso,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 760);
    return quartoA(1)(c, t) + cam(c, turmaA(t, [["dama0", -20, 1320, 2.4, { olhar: 0.7 }], ["tiago", 1100, 1320, 2.5, { olhar: 0.7 }], ["pedro", 540, 1390, 3, { fala: 1, pose: "maos", cara: "serio", olhar: [[0, -0.4], [0.7, 0.5]] }]]));
  }, { tr: "funde" }),
  A1("21a", "é preciso escolher um dos homens que estiveram conosco", (t, d) => {
    const c = [lerp(430, 650, ease(t / d)), 790, 1.05];
    return quartoA(3)(c, t) + cam(c, turmaA(t, [["parente1", 640, 1120, 1.6], ["homemA", 860, 1115, 1.6], ["parente3", 1080, 1120, 1.6]], { olhar: 0.7 }) + turmaA(t, [["pedro", 210, 1270, 2.4, { pose: "estende", fala: 1, olhar: 0.7 }], ["homemC", 560, 1280, 2.1], ["barsabas", 800, 1280, 2.15, { pose: "maos" }], ["matias", 1050, 1280, 2.15, { pose: "peito" }], ["homemB", 1310, 1265, 2.1], ["joao", -110, 1255, 2.1]], { olhar: 0.7 }));
  }, { som: [[0.4, "passos"]] }),
  A1("21a", "durante todo o tempo em que o Senhor Jesus viveu no meio de nós,", lembraA((t, d) => {
    const c = [lerp(440, 640, ease(t / d)), 790, 1.05], v = t * 36;
    return colinas(c, t, "dia") + cam(c, trilha + clarao(700 + v, 850, 460, 0.6) + andaA(t, [["pedro", 430, 1245, 2.05], ["matias", 190, 1255, 2.05, { cara: "riso" }], ["barsabas", -50, 1245, 2.05], ["joao", 960, 1250, 2, { dir: -1, anda: 0, pose: "alegria", cara: "riso" }]], 36) + J(700 + v, 1240, 2.3, t, { anda: "anda", pose: "leva", cara: "feliz", olhar: [[0, 0.4], [1.2, -0.4]] }) + quemA("menina", -280 + v, 1260, 2.1, t, { anda: "corre", cara: "riso", pose: "alegria" }));
  }), { tr: "luz", som: [[0.2, "passos"], [0.8, "risada"]] }),
  A1("22a", "desde o batismo de João", lembraA((t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return jordao(c, t, "ouro") + cam(c, doAlto(t, 700, 0.6) + J(690, 1270, 2.25, t, { dir: -1, cara: "reza", pose: "ora" }) + quemA("batista", 370, 1245, 2.3, t, { pose: "batiza28", mao: conchaD, cara: "feliz", olhar: 0.6 }) + gotas(655, 640, 760, 70, t, 10) + rio(t, 1130) + turmaA(t, [["matias", 1030, 1110, 1.6, { pose: "peito", cara: "surpresa" }], ["barsabas", 1250, 1115, 1.6, { pose: "ora" }], ["andre", 20, 1110, 1.6, { cara: "surpresa" }], ["homemC", -210, 1115, 1.6]]) + pombaDeLuz(700, 420, 0.5, t));
  }), { tr: "funde", som: [[0.2, "agua"], [0.6, "coro"]] }),
  A1("22a", "até o dia em que Jesus foi elevado do meio de nós.", lembraA((t, d) => {
    const c = [540, lerp(820, 700, ease(t / d)), 1.04], y = lerp(900, 700, ease(t / d));
    return olivalA("ouro", { x: 900 })(c, t) + cam(c, clarao(540, y - 200, 620, 1) + raios(540, y - 220, 760, t, 26, 0.5) + P("jesus", 540, y, 1.5, t, { voa: 1, pose: "bencao", cara: "feliz", cima: -0.3, roupa: GLORIA }) + turmaA(t, [["matias", 170, 1280, 2.2, { cara: "surpresa", pose: "pasmoA" }], ["barsabas", 900, 1280, 2.2, { cara: "feliz", pose: "ora" }], ["dama0", 1190, 1260, 2.1, { pose: "noPeito" }], ["pedro", -130, 1260, 2.1, { pose: "maos" }]], { cima: 1, olhar: 0.3 }));
  }), { tr: "luz", som: [[0.2, "vento"]] }),
  A1("22a", "Um deles deve ser, conosco,", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 740);
    return quartoA(0)(c, t) + clarao(540, 700, 700, 0.6) + cam(c, turmaA(t, [["pedro", 540, 1440, 3.4, { fala: 1, cara: [[0, "serio"], [1.2, "riso"]], pose: [[0, "maos"], [1.2, "noPeito"]], olhar: [[0, -0.4], [1.2, 0.4]] }], ["joao", -40, 1390, 2.6, { cara: "riso", olhar: 0.7 }], ["andre", 1130, 1390, 2.6, { cara: "riso", olhar: 0.7 }]]));
  }, { tr: "luz" }),
  A1("22a", "testemunha da sua Ressurreição.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return horto(c, t, "ouro", { tumulo: [540, 1150, 1.25, 1, 1], cruz: -200, flor: 1 }) + cam(c, turmaA(t, [["pedro", 90, 1270, 2.1, { pose: "pasmoA", cara: "riso", olhar: 0.7 }], ["joao", 990, 1270, 2.1, { pose: "peito", cara: "riso", olhar: 0.7 }], ["dama0", -200, 1250, 2, { cara: "riso", pose: "ora", olhar: 0.7 }], ["dama1", 1280, 1250, 2, { cara: "riso", pose: "maos", olhar: 0.7 }]]) + borboletas(t, 3, 220, 640));
  }, { tr: "luz", som: [[0.2, "coro"], [0.7, "passaros"]] }),
];
