// inclui: 2-pecas.js
const chamas2 = (l, t) => fogos2(l.filter(([n]) => ELENCO[n]), t);
const planos = [
  A2("5a", "Moravam então em Jerusalém judeus piedosos,", (t, d) => {
    const c = [lerp(440, 640, ease(t / d)), 790, 1.05];
    return temploA("ouro", { x: 540 })(c, t) + cam(c, turmaA(t, [["parto", 150, 1245, 2.1, { pose: "ora", cara: "reza" }], ["arabe", 420, 1255, 2.1, { pose: "ergue", cara: "feliz", cima: 1 }], ["capadocio", 720, 1245, 2.1, { pose: "ora", cara: "reza" }], ["egipcio", 990, 1255, 2.1, { pose: "peito", cara: "reza" }], ["elamita", -130, 1240, 2.05, { pose: "ora", cara: "reza" }], ["cretense", 1260, 1240, 2.05, { pose: "maos", cima: 0.6 }]]) + g(560, 1290, 1, pomba15(t)));
  }, { tr: "luz", musica: "caminho", som: [[0.3, "passaros"]] }),
  A2("5a", "vindos de todas as nações que há debaixo do céu.", (t, d) => {
    const c = [lerp(640, 420, ease(t / d)), 790, 1.05];
    return olivalA("dia", { x: 560, z: 0.8, trilha: 1 })(c, t) + cam(c, g(560 - 20 + t * 34, 1210, 1.15, camelo2(t, 1)) + g(130 + t * 34, 1200, 1.05, camelo2(t, 1, 2, "#3f8f8a")) + andaA(t, [["mesopotamio", 860, 1240, 2], ["libio", 340, 1250, 1.95], ["romana", -150, 1245, 1.95], ["romano", -360, 1240, 1.95]], 34, { cara: "feliz" }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "passos"]] }),
  A2("6a", "Quando se ouviu esse estrondo,", (t, d) => {
    const c = [lerp(420, 700, ease(t / d)), 790, 1.05];
    return viela(c, t, "dia") + cam(c, turmaA(t, [["meda", 110, 1240, 2.05, { pose: "cochicha", cara: "surpresa", fala: 1 }], ["asiana", 340, 1250, 2.05, { cara: "surpresa", pose: "tapa", dir: -1 }], ["frigio", 1020, 1240, 2.05, { cara: "surpresa", pose: "queixo", dir: -1 }], ["avo1", 1260, 1245, 2, { cara: "surpresa" }]]) + quemA("menino", 520 + t * 90, 1265, 2.1, t, { dir: 1, anda: "corre", cara: "riso", fala: 1, pose: "aponta" }) + g(430 + t * 95, 1285, 1.1, caoA(t, 0, { anda: 1, lingua: 1 })));
  }, { tr: "funde", som: [[0.1, "passos"], [0.6, "risada"]] }),
  A2("6a", "muita gente se juntou", (t, d) => {
    const c = [540, 790, lerp(1.1, 1, ease(t / d))];
    return sobradoA("dia", { luz: 1 })(c, t) + cam(c, turmaA(t, [["romano", 760 - t * 40, 1200, 1.7], ["panfilia", 940 - t * 40, 1205, 1.7], ["libio", 1120 - t * 40, 1200, 1.7], ["pontico", 1300 - t * 40, 1205, 1.7]], { dir: -1, anda: "corre", cara: "surpresa" }) + turmaA(t, [["egipcia", 40 + t * 50, 1290, 2], ["arabe", 260 + t * 50, 1280, 2], ["parto", -190 + t * 50, 1285, 2], ["menina2", 460 + t * 55, 1290, 2.05]], { dir: 1, anda: "corre", cara: "surpresa" })) + folhasA(t, 7);
  }, { tr: "desliza", som: [[0, "passos"], [0.6, "passos"]] }),
  A2("6a", "e ficou espantada,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return viela(c, t, "ouro") + cam(c, turmaA(t, [["egipcio", 210, 1340, 2.8, { pose: "tapa" }], ["panfilia", 860, 1340, 2.8, { pose: "pasmoA" }], ["mesopotamio", -240, 1310, 2.6, { pose: "queixo" }], ["libio", 1310, 1310, 2.6, { pose: "tapa" }]], { cara: "surpresa", olhar: 0.3, cima: 0.4 }));
  }, { tr: "luz" }),
  A2("6a", "porque cada um ouvia os discípulos falarem na sua própria língua.", (t, d) => {
    const c = [lerp(460, 640, ease(t / d)), 760, 1.05], l = [["andre", 160, 1280, 2.25, { fala: 1, pose: "maos", cara: "riso", dir: 1 }], ["egipcio", 470, 1290, 2.2, { dir: -1, cara: "surpresa", pose: "peito" }], ["filipeApostolo", 790, 1280, 2.25, { fala: 1, pose: "maos", cara: "riso", dir: 1 }], ["arabe", 1100, 1290, 2.2, { dir: -1, cara: "riso", pose: "peito" }], ["asiana", -140, 1275, 2.1, { cara: "surpresa" }], ["capadocio", 1380, 1275, 2.1, { cara: "riso" }]];
    return sobradoA("dia", { luz: 1 })(c, t) + cam(c, turmaA(t, l, { olhar: 0.7 }) + chamas2(l, t));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  A2("7a", "Todos estavam admirados e diziam, com espanto:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return vila(c, t, "dia") + cam(c, rodaA(t, 0, 7, { x0: -280, passo: 250, y: 1250, s: 2.15, p: (i) => ({ fala: i % 2 }) }));
  }, { tr: "desliza" }),
  A2("7a", "“Não são galileus", lembraA((t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvensA(t, "dia"), 0.15) + cam(c, monte(960, 60, 1.2, "#a9cfa0"), 0.35) + cam(c, agua2(t, 1000, 1400, "#4fa8d2") + g(540, 1190 + S(t * 2) * 8, 1.35, barco(t, turmaA(t, [["andre", -130, -56, 1.45, { cara: "riso", pose: "abraca" }], ["pedro", 130, -56, 1.45, { cara: "riso", pose: "acena" }]]))) + g(-160 + t * 30, 1130 - Math.abs(S(t * 2)) * 90, 1.2, peixe(1.2)) + g(1210, 1150 - Math.abs(S(t * 2 + 1)) * 80, 1.1, peixe(1.2, "#c9a05c"))) + bando(100 + t * 90, 480, t, 4, "#fff");
  }), { tr: "luz", som: [[0.2, "agua"]] }),
  A2("7a", "todos estes homens que estão falando?", (t, d) => {
    const c = [540, 770, 1.06], l = [["tome", 40, 1180, 1.8], ["joao", 250, 1185, 1.8], ["tiagoAlfeu", 460, 1180, 1.8], ["mateus", 670, 1185, 1.8], ["simaoZelote", -170, 1185, 1.8]];
    return sobradoA("dia", { luz: 1 })(c, t) + cam(c, turmaA(t, l, (i) => ({ fala: 1, cara: "riso", pose: varia(i, ["maos", "abre", "peito"]) })) + chamas2(l, t) + turmaA(t, [["romano", 960, 1300, 2.4, { dir: -1, pose: "pasmoA", cara: "surpresa", fala: 1, olhar: 0.7 }], ["romana", 1290, 1290, 2.2, { dir: -1, cara: "surpresa" }]]));
  }),
  A2("8a", "Como é, então, que cada um de nós os ouve falar", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return viela(c, t, "dia") + cam(c, turmaA(t, [["frigio", 170, 1330, 2.6, { pose: "contaA", dir: -1, fala: 1, cara: "surpresa" }], ["cretense", 560, 1345, 2.6, { pose: "ouvidos", cara: "surpresa" }], ["meda", 950, 1330, 2.6, { pose: "queixo", cara: "surpresa" }], ["pontico", -260, 1300, 2.4, { cara: "surpresa" }], ["parto", 1330, 1300, 2.4, { cara: "surpresa", pose: "peito" }]]));
  }, { tr: "funde" }),
  A2("8a", "na língua da terra em que nascemos?", lembraA((t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 860);
    return quartoA(1, { noite: 1, breu: 0.5, velas: [-330, 1400] })(c, t) + cam(c, clarao(540, 960, 520, 0.9) + g(600, 1180, 1.7, berco2(t, g(10, -138, 0.95, `<ellipse rx="86" ry="40" fill="#f3e6c8"/><circle cx="-50" cy="-14" r="38" fill="#c98f63"/><path d="M-64 -18 q7 6 14 0 M-44 -18 q7 6 14 0" stroke="${TINTA}" stroke-width="4.5" fill="none"/><path d="M-56 0 q7 5 14 0" stroke="${TINTA}" stroke-width="4" fill="none"/>`), S(t * 2) * 7)) + quemA("egipcia", 250, 1240, 2.4, t, { dir: 1, cara: "feliz", fala: 1, olhar: 0.6, cima: -0.5, pose: "leva" }) + quemA("egipcio", 960, 1230, 2.2, t, { dir: -1, cara: "feliz", olhar: 0.6, cima: -0.4, pose: "peito" }));
  }, 0.85), { tr: "funde", musica: "sereno", som: [[0.3, "vento"]] }),
  A2("9a", "Entre nós há gente da Pártia,", (t, d) => {
    const c = [lerp(400, 680, ease(t / d)), 790, 1.05];
    return TERRAS_2.oriente(c, t) + cam(c, turmaA(t, [["parto", 200, 1240, 2.3, { pose: "peito", cara: "riso" }], ["meda", 540, 1250, 2.3, { pose: "maos", cara: "riso" }], ["elamita", 880, 1240, 2.3, { dir: -1, pose: "acena", cara: "riso" }]]) + g(-240, 1230, 1.1, camelo2(t, 0)) + g(1290, 1240, 1.4, ovelha(t)));
  }, { tr: "luz", musica: "caminho", som: [[0.3, "vento"]] }),
  A2("9a", "da Média e do Elão, moradores da Mesopotâmia,", (t, d) => {
    const c = zum(t, d, 1, 1.09);
    return TERRAS_2.mesopotamia(c, t) + cam(c, turmaA(t, [["mesopotamio", 220, 1250, 2.4, { pose: "estende", cara: "riso" }], ["menino", 850, 1260, 2.2, { pose: "alegria", cara: "riso" }]]) + trigo2(t, -420, 40, 1240, 7, 1.1) + trigo2(t, 1000, 1500, 1240, 7, 1.1));
  }, { tr: "desliza", som: [[0.3, "agua"]] }),
  A2("9a", "da Judeia e da Capadócia,", doisLados2((c, t) => cam(c, ceu("ouro"), 0.08) + cam(c, nuvensA(t, "ouro"), 0.15) + cam(c, chao2("#c9c06c", "#b3b05a"), 0.9), (t) => g(150, 1010, 0.62, jerusA("ouro")) + `<path d="M480 1130 V640 H2300 V1130Z" fill="none"/>` + quemA("homemA", 170, 1240, 2.2, t, { pose: "acena", cara: "riso", dir: 1 }) + g(-190, 1240, 1.3, ovelha(t)), (t) => g(700, 1090, 1, chamine2(1.3, 0)) + g(890, 1070, 1, chamine2(1.7, 2)) + g(1110, 1090, 1, chamine2(1.25, 1)) + g(1330, 1080, 1, chamine2(1.5, 2)) + quemA("capadocio", 860, 1250, 2.2, t, { dir: -1, pose: "maos", cara: "riso" }) + g(1160, 1250, 1.2, `<path d="M-60 -20 v20 M-34 -20 v20 M30 -20 v20 M56 -20 v20" stroke="#6b5440" stroke-width="11"/><ellipse cy="-46" rx="74" ry="34" fill="#f3e6cf"/><circle cx="76" cy="-86" r="24" fill="#f3e6cf"/><path d="M66 -106 Q50 -140 78 -146 M84 -108 Q80 -140 104 -142" stroke="#8a6a4a" stroke-width="8" fill="none"/><circle cx="84" cy="-88" r="4" fill="${TINTA}"/>`)), { tr: "desliza", som: [[0.3, "passaros"]] }),
  A2("9a", "do Ponto e da Ásia,", doisLados2((c, t) => cam(c, ceu("dia"), 0.08) + cam(c, nuvensA(t, "dia"), 0.15) + cam(c, agua2(t, 930, 300, "#3f8fc0"), 0.7) + cam(c, chao2("#b9cf86", "#9fbc6c", 1110)), (t) => g(150 + S(t) * 10, 1010, 1.25, naveA(t)) + quemA("pontico", 210, 1250, 2.2, t, { pose: "acena", cara: "riso", dir: 1 }) + g(-170, 1255, 1.2, cesto(g(-30, -46, 0.7, peixe()) + g(26, -56, 0.7, peixe(1, "#c9a05c")))), (t) => `<path d="M560 1130 Q700 1000 900 990 Q1200 990 1500 1130Z" fill="#a9c47a"/>` + g(910, 1010, 1, grego2(0.95)) + quemA("asiana", 850, 1255, 2.2, t, { dir: -1, pose: "maos", cara: "riso" }) + g(1210, 1150, 1.2, oliveira15(t, 1))), { tr: "desliza", som: [[0.2, "agua"]] }),
  A2("10a", "da Frígia e da Panfília,", doisLados2((c, t) => cam(c, ceu("ouro"), 0.08) + cam(c, nuvensA(t, "ouro"), 0.15) + cam(c, montes2("#c9a07a", "#d9b48a", 970), 0.4) + cam(c, chao2("#d9c06c", "#c4ab58", 1010)), (t) => trigo2(t, -460, 440, 1130, 16, 1.35) + quemA("frigio", 220, 1250, 2.2, t, { pose: "abraca", mao: g(10, 10, 1, feixe2), cara: "riso", dir: 1 }), (t) => agua2(t, 1040, 60) + `<path d="M620 1060 Q720 900 860 920 Q1000 880 1130 1060Z" fill="#b9a07a"/><path d="M700 1000 Q800 910 900 920 Q820 960 700 1000Z" fill="#8fae62"/>` + g(1240, 1080, 1, naveA(t + 1, 0.9, "#f3c98a")) + `<path d="M560 1100 H2300 V1130 H560Z" fill="#f0dca8"/>` + quemA("panfilia", 860, 1250, 2.2, t, { dir: -1, pose: "maos", cara: "riso" }) + g(1180, 1240, 1.3, cesto(vezes(5, (i) => `<circle cx="${-56 + i * 28}" cy="${-46 - (i % 2) * 16}" r="22" fill="#e8963f"/>`)))), { tr: "desliza", som: [[0.3, "vento"]] }),
  A2("10a", "do Egito", (t, d) => {
    const c = zum(t, d, 1, 1.1);
    return TERRAS_2.egito(c, t) + cam(c, turmaA(t, [["egipcio", 540, 1280, 2.4, { pose: "acena", cara: "riso", dir: -1 }], ["egipcia", 860, 1275, 2.3, { pose: "maos", cara: "riso" }]]) + g(120, 1290, 1.15, gatoA(t, 0, { cor: "#5a4a4a" })));
  }, { tr: "desliza", som: [[0.2, "agua"]] }),
  A2("10a", "e das partes da Líbia vizinhas de Cirene.", (t, d) => {
    const c = [lerp(440, 700, ease(t / d)), 790, 1.05];
    return TERRAS_2.libia(c, t) + cam(c, turmaA(t, [["libio", 230, 1250, 2.4, { pose: "acena", cara: "riso", dir: 1 }], ["menino2", 480, 1265, 2.2, { pose: "alegria", cara: "riso" }]]) + g(790, 1260, 1.15, camelo2(t, 0, 1, "#c9703a")) + g(-170, 1240, 1.1, ovelha(t)));
  }, { tr: "desliza", som: [[0.3, "vento"]] }),
  A2("10a", "Há também os que vieram de Roma,", (t, d) => {
    const c = [lerp(640, 440, ease(t / d)), 790, 1.05];
    return TERRAS_2.roma(c, t) + cam(c, andaA(t, [["romano", 640, 1250, 2.3, { cara: "riso" }], ["romana", 330, 1255, 2.3, { cara: "riso" }], ["servo", -160, 1250, 2.2, { pose: "carrega" }]], 34) + g(60 + t * 34, 1270, 1.2, jumento(t, 1)) + g(1180, 1250, 1, passaroA(t)));
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  A2("11a", "judeus e pessoas convertidas ao judaísmo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 770);
    return temploA("dia", { x: 540 })(c, t) + cam(c, turmaA(t, [["homemA", 250, 1300, 2.6, { pose: "estende", cara: "riso", olhar: 0.6 }], ["libio", 830, 1300, 2.6, { pose: "peito", cara: "riso", olhar: 0.6 }], ["avoh", -180, 1280, 2.3, { cara: "riso" }], ["romana", 1260, 1280, 2.3, { cara: "riso", pose: "maos" }]]));
  }, { tr: "luz", som: [[0.3, "risada"]] }),
  A2("11a", "cretenses e árabes.", doisLados2((c, t) => cam(c, ceu("dia"), 0.08) + cam(c, nuvensA(t, "dia"), 0.15) + cam(c, agua2(t, 960, 400, "#3f9fc9"), 0.8), (t) => `<path d="M-900 1130 Q-300 1000 200 1110 Q400 1120 500 1240 V2400 H-900Z" fill="#a9c47a"/>` + g(420, 1070, 1.15, naveA(t)) + quemA("cretense", 160, 1260, 2.25, t, { pose: "acena", cara: "riso", dir: 1 }), (t) => `<path d="M470 2400 Q520 1140 760 1110 Q1100 1040 2400 1120 V2400Z" fill="#f0cf8f"/>` + g(1130, 1190, 1.15, tenda2("#c9853f")) + quemA("arabe", 830, 1265, 2.25, t, { dir: -1, pose: "maos", cara: "riso" }) + g(1430, 1230, 1.05, camelo2(t, 0, 2))), { tr: "desliza", som: [[0.2, "agua"], [0.9, "vento"]] }),
  A2("11a", "E todos nós os ouvimos falar, nas nossas línguas,", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, ease(t / d))], l = [["pedro", 100, 1130, 1.7], ["joao", 300, 1135, 1.7], ["andre", 500, 1130, 1.7], ["tiago", -100, 1135, 1.7]];
    return sobradoA("ouro", { luz: 1 })(c, t) + cam(c, turmaA(t, l, (i) => ({ fala: 1, cara: "riso", pose: varia(i, ["maos", "acena"]) })) + chamas2(l, t) + rodaA(t, 2, 7, { x0: -270, passo: 262, y: 1300, s: 1.95, p: { cara: "riso" } }));
  }, { tr: "luz", som: [[0.4, "risada"]] }),
  A2("11a", "das maravilhas de Deus!”", (t, d) => {
    const c = [540, lerp(820, 720, ease(t / d)), 1.05];
    return ceuA("ouro", 540, 480, 1100)(c, t) + cam(c, chao2("#c9c06c", "#b3b05a", 1060) + pombaDeLuz(540, 440 + S(t * 2) * 12, 1.2, t) + rodaA(t, 9, 7, { x0: -260, passo: 262, y: 1260, s: 2, p: (i) => ({ cima: 1, cara: "riso", pose: varia(i, ["alegria", "maos", "peito"]) }) })) + bando(80 + t * 120, 620, t, 6, "#fff");
  }, { tr: "luz", som: [[0.1, "coro"], [0.7, "passaros"]] }),
  A2("12a", "Todos estavam espantados e não sabiam o que pensar,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return viela(c, t, "ouro") + cam(c, turmaA(t, [["capadocio", 180, 1330, 2.7, { pose: "pasmoA" }], ["egipcia", 540, 1345, 2.7, { pose: "tapa" }], ["frigio", 900, 1330, 2.7, { pose: "maos" }], ["arabe", -240, 1300, 2.5, {}], ["romano", 1320, 1300, 2.5, {}]], { cara: "surpresa", cima: 0.5, olhar: 0.4 }));
  }, { tr: "funde" }),
  A2("12a", "e diziam uns aos outros: “O que quer dizer isto?”", (t, d) => {
    const c = [lerp(470, 610, ease(t / d)), 780, 1.05];
    return vila(c, t, "dia") + cam(c, turmaA(t, [["mesopotamio", 220, 1280, 2.4, { dir: 1, fala: t < 1.4 ? 1 : 0, pose: "maos", cara: "surpresa" }], ["cretense", 560, 1290, 2.4, { dir: 1, pose: "queixo", cara: "serio", olhar: [[0, -0.6], [1.4, 0.6]] }], ["panfilia", 890, 1280, 2.4, { dir: -1, fala: t > 1.4 ? 1 : 0, pose: "pasmoA", cara: "surpresa" }], ["elamita", -140, 1265, 2.2, { cara: "surpresa", pose: "queixo" }], ["menina", 1220, 1270, 2.2, { cara: "surpresa" }]], { olhar: 0.7 }) + g(1010, 1300, 1.05, galinha(t, 1, { bica: 5 })));
  }, { tr: "desliza" }),
  A2("13a", "Mas outros zombavam e diziam:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return viela(c, t, "dia") + cam(c, turmaA(t, [["homemB", 230, 1270, 2.35, { dir: 1, pose: "cochicha", cara: "riso", fala: 1 }], ["homemC", 570, 1280, 2.35, { dir: -1, pose: "tapa", cara: "riso" }], ["pontico", 900, 1270, 2.35, { dir: -1, cara: "riso", pose: "peito" }], ["avo1", -160, 1250, 2.1, { cara: "serio", pose: "cruzados" }]], { olhar: 0.7 }) + g(1230, 1280, 1.15, caoA(t, 0, { cima: 0.3 })));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  A2("13a", "“Eles beberam vinho demais!”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return vila(c, t, "dia") + cam(c, g(840, 1240, 1.5, potesA([[-90, 0, 1.4, "#9a5a3f"], [70, 0, 1.6, "#b5653f"], [220, 0, 1.3, "#8f5038"]])) + g(640, 1272, 1, cesto(vezes(5, (i) => `<circle cx="${-60 + i * 30}" cy="${-46 - (i % 2) * 14}" r="22" fill="${["#8a4a7a", "#7a3f6a", "#a85a7a"][i % 3]}"/>`))) + turmaA(t, [["homemB", 240, 1290, 2.6, { dir: 1, pose: "aponta", cara: "riso", fala: 1, olhar: 0.7 }], ["homemC", -140, 1270, 2.4, { cara: "riso", olhar: 0.6 }], ["meda", 1260, 1270, 2.3, { cara: "serio", pose: "cruzados", olhar: 0.6 }]]));
  }, { tr: "desliza", som: [[0.3, "risada"]] }),
];
