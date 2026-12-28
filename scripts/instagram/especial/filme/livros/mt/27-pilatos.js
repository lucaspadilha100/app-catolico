// inclui: 27-pecas.js
const planos = [
  M27("11a", 11, "Jesus foi apresentado ao governador,", (t, d) => {
    const c = z27(t, d, 1.03, 1.1), u = sai(t / 1.5);
    return sala(c, t, "madrugada") + cam(c, `<path d="M-1200 1150 H2300 V2400 H-1200Z" fill="#7a5a5f" opacity=".35"/>` + pilatosSentado(780, 1060, 2.1, t, { dir: -1, pose: [[0, "maos"], [1, "queixo"]], olhar: 0.7 }) + clarao(330, 860, 460, 0.75) + sold(1, lerp(-120, 60, u), 1190, 1.95, t, { anda: u < 0.97 ? "anda" : 0 }) + preso(lerp(80, 340, u), 1215, 2.25, t, { anda: u < 0.97 ? "anda" : 0, olhar: 0.6 }));
  }, { tr: "funde", musica: "tenso", som: [[0.1, "passos"]] }),
  M27("11a", 11, "e o governador lhe perguntou:", 0, { usa: ["sexta1-pilatos", "chamou Jesus e lhe perguntou:", { v: 1, z: 1.08 }] }),
  M27("11a", 11, "“Tu és o rei dos judeus?”", 0, { usa: ["15-pilatos", "“Tu és o rei dos judeus?”", { v: 1, z: 1.05 }] }),
  M27("11b", 11, "Jesus lhe respondeu: “Tu o dizes.”", (t, d) => {
    const u = ease((t - 0.6) / 1.4);
    return sala([400, 740, 1.55], t, "madrugada") + multiplica("#8a7ab0", 0.2) + clarao(540, 640, 1000, 0.9) + op(0.5 * u, raios(540, 640, 1200, t, 30, 0.7)) + preso(540, 1490, lerp(3.15, 3.35, ease(t / d)), t, { olhar: [[0, 0.5], [1.4, 0]], cima: 0.1, fala: [[0, 0], [0.9, 1], [d - 0.4, 0]] });
  }, { tr: "funde", pausa: 0.8, som: [[0.7, "coro"]] }),
  M27(12, 12, "Mas, quando os chefes dos sacerdotes", (t, d) => {
    const c = z27(t, d, 1.08, 1);
    return pretorio(c, t, "dia") + multiplica("#8a7a9a", 0.2) + cam(c, clarao(540, 820, 480, 0.8) + preso(540, 1200, 2.2, t, { olhar: 0, cima: -0.1 }) + chefe(0, 80, 1225, 2.05, t, { pose: "aponta", fala: 1, olhar: 0.7 }) + chefe(3, -140, 1210, 2, t, { pose: "cochicha", olhar: 0.7 }) + chefe(1, 1010, 1225, 2.05, t, { dir: -1, pose: "pare", fala: [[0, 0], [0.7, 1]], olhar: 0.7 }) + chefe(4, 1230, 1210, 2, t, { dir: -1, pose: "cochicha", olhar: 0.7 }));
  }, { tr: "funde" }),
  M27(12, 12, "e os anciãos o acusavam,", (t, d) => {
    const c = z27(t, d, 1.02, 1.1);
    return pretorio([660, 760, 1.4], t, "dia") + multiplica("#8a7a9a", 0.2) + cam(c, chefe(2, 300, 1330, 2.6, t, { pose: "oferece", mao: g(4, -20, 0.34, rolo(t, 1, 0.9, 4)), fala: 1, olhar: 0.6 }) + P("idoso", 800, 1330, 2.6, t, { dir: -1, k: 3, pose: "queixo", cara: "sereno", olhar: 0.5, cima: -0.3 }));
  }),
  M27(12, 12, "Jesus não respondia nada.", (t, d) => pretorio([540, 740, 1.5], t, "dia") + multiplica("#7a6a90", 0.35) + clarao(540, 700, 900, 0.95) + preso(540, 1480, lerp(3.2, 3.4, ease(t / d)), t, { cara: "reza", olhar: 0, cima: -0.2 }), { tr: "funde", pausa: 1.1, som: [[0.3, "vento"]] }),
  M27(13, 13, "Então Pilatos lhe disse:", 0, { usa: ["15-pilatos", "Pilatos o interrogou de novo:", { v: 1, z: 1.06 }], tr: "funde" }),
  M27(13, 13, "“Não ouves de quantos crimes te acusam?”", (t, d) => {
    const c = z27(t, d, 1, 1.07);
    return pretorio([660, 780, 1.25], t, "dia") + cam(c, clarao(780, 860, 480, 0.8) + preso(810, 1330, 2.4, t, { dir: -1, olhar: 0.5, cima: 0 }) + pilatos(270, 1330, 2.5, t, { pose: [[0, "maos"], [0.4, "oferece"]], fala: 1, olhar: [[0, -0.6], [1.1, 0.7]], cara: "surpresa" }) + [[1, -140, 1.5], [0, 60, 1.5]].map(([i, x, s]) => op(0.95, chefe(i, x, 1130, s, t, { pose: "aponta", fala: 1, olhar: 0.7 }))).join(""));
  }, { pausa: 0.6 }),
  M27(14, 14, "Mas Jesus não lhe respondeu nenhuma palavra,", 0, { usa: ["15-pilatos", "Mas Jesus não respondeu", { v: 1, z: 1.1 }], tr: "funde", som: [[0.3, "vento"]] }),
  M27(14, 14, "de modo que o governador ficou muito admirado.", 0, { usa: ["15-pilatos", "de modo que Pilatos ficou admirado.", { v: 1, z: 1.05 }], pausa: 0.8 }),
  M27(15, 15, "No dia da festa,", 0, { usa: ["sexta1-povo", "No dia da festa,", { v: 1, z: 1.05 }], tr: "luz",  }),
  M27(15, 15, "o governador costumava soltar um preso, aquele que o povo quisesse.", 0, { usa: ["sexta1-povo", "o governador costumava soltar um preso, aquele que o povo quisesse.", { v: 1, z: 1.05 }] }),
  M27(16, 16, "Naquela ocasião, havia um preso famoso,", 0, { usa: ["sexta1-povo", "Naquela ocasião, havia um preso famoso,", { v: 1, z: 1.05 }] }),
  M27(16, 16, "chamado Barrabás.", (t, d) => cela([540, 760, 1.4], t, "") + clarao(300, 520, 700, 0.6) + feixe(180, -100, 560, 1300, 60, 340, 0.35) + barrabas(540, 1470, lerp(3.1, 3.25, ease(t / d)), t, { pose: "maos", cara: [[0, "triste"], [0.9, "surpresa"]], olhar: [[0, 0], [0.8, -0.6]], cima: [[0, -0.6], [0.8, 0.6]] }) + letras("Barrabás", 540, 400, 110, t, 0.3, "#fff0d0"), { pausa: 0.6 }),
  M27("17a", 17, "Quando todos estavam reunidos,", 0, { usa: ["sexta1-povo", "Quando todos estavam reunidos,", { v: 1, z: 1.05 }], tr: "funde" }),
  M27("17a", 17, "Pilatos lhes perguntou:", (t, d) => pretorio([420, 740, 1.4], t, "dia") + pilatos(540, 1470, lerp(3.05, 3.2, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.4, "abre"]], fala: [[0, 0], [0.5, 1]], olhar: 0.3, cima: -0.3 })),
  M27("17b", 17, "“Quem quereis que eu vos solte:", 0, { usa: ["sexta1-povo", "“Quem quereis que eu vos solte:", { v: 1, z: 1.05 }] }),
  M27("17b", 17, "Barrabás ou Jesus, que é chamado Cristo?”", (t, d) => {
    const c = z27(t, d, 1, 1.07), u = ease((t - 1.1) / 0.9);
    return pretorio(c, t, "dia") + cam(c, clarao(780, 800, 560 * (0.7 + 0.5 * u), 0.95) + raios(780, 800, 760 * u, t, 22, 0.45 * u) + barrabas(280, 1215, 2.3, t, { pose: "maos", cara: "triste", olhar: [[0, 0], [1.2, 0.7]], cima: -0.2 }) + preso(790, 1215, 2.4, t, { olhar: [[0, 0], [1.6, -0.4]] }) + sold(2, 40, 1200, 2, t, { olhar: 0.4 }) + sold(0, 1060, 1200, 2, t, { dir: -1, olhar: 0.4 }));
  }, { pausa: 0.7 }),
  M27(18, 18, "Pois ele sabia que tinham entregado Jesus", (t, d) => {
    const c = z27(t, d, 1.03, 1.09);
    return pretorio([300, 760, 1.3], t, "dia") + multiplica("#8a7a9a", 0.25) + cam(c, clarao(860, 900, 320, 0.7) + sold(1, 730, 1130, 1.3, t, {}) + preso(880, 1135, 1.45, t, { dir: -1, olhar: 0.3 }) + sold(0, 1030, 1130, 1.3, t, { dir: -1 }) + pilatos(340, 1390, 2.9, t, { pose: "queixo", olhar: [[0, 0.7], [1.3, -0.7]], cima: 0, cara: "sereno" }));
  }, { tr: "funde", musica: "noite" }),
  M27(18, 18, "por inveja.", (t, d) => {
    const c = z27(t, d, 1.02, 1.08), u = ease(t / d);
    return pretorio([540, 780, 1.2], t, "tempestade") + cam(c, clarao(540, 700, 420, 0.8) + op(0.95, memoria15(t)) + op(0.4 + 0.4 * u, vulto([[90, 1], [990, -1]].map(([x, l], i) => P("fariseu", x, 1330, 2.4, t, { dir: l < 0 ? -1 : 1, k: i * 2, pose: i % 2 ? "cochicha" : "cruzados", inclina: 5 })).join(""), "#2f2740")));
  }, { pausa: 0.8, som: [[0.2, "sombra"]] }),
  M27("19a", 19, "Enquanto Pilatos estava sentado no tribunal,", 0, { usa: ["sexta1-povo", "Enquanto Pilatos estava sentado no tribunal,", { v: 1, z: 1.05 }], tr: "funde" }),
  M27("19a", 19, "sua mulher lhe mandou dizer:", 0, { usa: ["sexta1-povo", "sua mulher lhe mandou dizer:", { v: 1, z: 1.05 }] }),
  M27("19b", 19, "“Não te envolvas com esse justo,", 0, { usa: ["sexta1-povo", "“Não te envolvas com esse justo,", { v: 1, z: 1.04 }] }),
  M27("19b", 19, "porque hoje, em sonho,", 0, { usa: ["sexta1-povo", "porque hoje, em sonho,", { v: 1, z: 1.04 }], tr: "luz" }),
  M27("19b", 19, "sofri muito por causa dele.”", 0, { usa: ["sexta1-povo", "sofri muito por causa dele.”", { v: 1, z: 1.06 }], pausa: 0.8 }),
  M27(20, 20, "Mas os chefes dos sacerdotes e os anciãos", 0, { usa: ["sexta1-povo", "Mas os chefes dos sacerdotes e os anciãos", { v: 1, z: 1.05 }], tr: "funde", musica: "tenso" }),
  // cochichos: um se deixa levar, outros não
  M27(20, 20, "convenceram o povo a pedir Barrabás", (t, d) => {
    const c = z27(t, d, 1.02, 1.09);
    return pretorio([420, 780, 1.2], t, "dia") + cam(c, um27(4, 30, 1150, 1.7, t, { cara: "triste", olhar: 0.6 }) + um27(2, 1080, 1150, 1.7, t, { dir: -1, cara: "triste", pose: "maos", olhar: 0.6 }) + chefe(1, 330, 1240, 2.3, t, { pose: "cochicha", fala: 1, olhar: 0.7 }) + um27(5, 640, 1250, 2.25, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: [[0, 0.7], [1.6, -0.3]] }) + um27(3, 890, 1245, 2.2, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.6 }));
  }),
  M27(20, 20, "e a pedir a morte de Jesus.", 0, { usa: ["sexta1-povo", "e a pedir a morte de Jesus.", { v: 1, z: 1.06 }], pausa: 0.6 }),
  M27("21a", 21, "O governador tornou a perguntar:", (t, d) => {
    const c = z27(t, d, 1.08, 1);
    return pretorio(c, t, "dia") + cam(c, pilatos(540, 1062, 2.05, t, { pose: [[0, "maos"], [0.5, "pare"]], fala: [[0, 0], [0.7, 1]], olhar: 0.1, cima: -0.4 }) + sold(1, 260, 1062, 1.75, t, {}) + sold(2, 820, 1062, 1.75, t, { dir: -1 }) + plateia(t, FILAS, { k: 9, bracos: 0.15 }));
  }, { tr: "funde", som: [[0.3, "batida"]] }),
  M27("21a", 21, "“Qual dos dois quereis que eu vos solte?”", (t, d) => {
    const c = z27(t, d, 1, 1.06);
    return pretorio(c, t, "dia") + cam(c, pilatos(540, 1110, 2.05, t, { pose: [[0, "abre"]], fala: 1, olhar: [[0, -0.7], [1.3, 0.7]], cima: 0 }) + clarao(230, 860, 460, 0.8) + preso(220, 1235, 2.25, t, { olhar: 0.3 }) + barrabas(860, 1235, 2.2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.4, cima: -0.3 }));
  }),
  M27("21b", 21, "Eles responderam: “Barrabás.”", (t, d) => {
    const c = z27(t, d, 1.02, 1.08);
    return pretorio([540, 800, 1.3], t, "dia") + multiplica("#8a7a9a", 0.25) + cam(c, um27(9, -90, 1140, 1.7, t, { cara: "triste", pose: "noPeito" }) + um27(6, 1180, 1140, 1.7, t, { dir: -1, cara: "triste", pose: "noPeito" }) + um27(0, 180, 1240, 2.25, t, { pose: "apontaAlto", fala: 1, olhar: 0.3, cima: 0.5 }) + um27(1, 440, 1250, 2.15, t, { pose: "abraca", cara: "triste", olhar: -0.4, cima: -0.4 }) + um27(8, 680, 1240, 2.25, t, { pose: "ergue", fala: 1, olhar: 0.1, cima: 0.5 }) + um27(2, 920, 1250, 2.2, t, { dir: -1, cara: "triste", pose: "maos", olhar: 0.4, cima: -0.5 }));
  }, { pausa: 0.7, som: [[0.6, "batida"]] }),
  M27(22, 22, "Pilatos lhes disse: “Então, que farei de Jesus,", 0, { usa: ["sexta1-povo", "Pilatos lhes disse: “Então, que farei de Jesus,", { v: 1, z: 1.05 }], tr: "funde" }),
  M27(22, 22, "que é chamado Cristo?”", (t, d) => pretorio([660, 740, 1.5], t, "dia") + clarao(540, 700, 1000, 0.95) + op(0.6 * ease(t / 1.2), raios(540, 660, 1200, t, 30, 0.7)) + preso(540, 1480, lerp(3.15, 3.35, ease(t / d)), t, { olhar: [[0, -0.4], [1, 0]], cima: 0.1 }), { pausa: 0.8, som: [[0.2, "coro"]] }),
  M27("23a", 23, "Todos responderam: “Seja crucificado!”", 0, { usa: ["sexta1-povo", "Todos responderam: “Seja crucificado!”", { v: 1, z: 1.04 }] }),
  M27("23b", 23, "O governador disse: “Mas que mal ele fez?”", 0, { usa: ["sexta1-povo", "O governador disse: “Mas que mal ele fez?”", { v: 1, z: 1.05 }], pausa: 0.5 }),
  M27("23c", 23, "Eles, porém, gritavam ainda mais:", 0, { usa: ["sexta1-povo", "Eles, porém, gritavam ainda mais:", { v: 1, z: 1.05 }] }),
  M27("23c", 23, "“Seja crucificado!”", 0, { usa: ["sexta1-povo", "“Seja crucificado!”", { v: 1, z: 1.04 }], pausa: 0.8 }),
  M27("24a", 24, "Pilatos viu que não conseguia nada", (t, d) => {
    const c = z27(t, d, 1.02, 1.1);
    return pretorio(c, t, "tempestade") + cam(c, pilatosSentado(540, 975, 2.1, t, { pose: [[0, "maos"], [1.2, "queixo"]], cara: "triste", olhar: [[0, 0.6], [0.8, -0.6], [1.5, 0]], cima: [[0, 0], [1.4, -0.6]] }) + clarao(220, 800, 320, 0.7) + preso(220, 1062, 1.85, t, { olhar: 0.2 }) + sold(1, 880, 1062, 1.75, t, { dir: -1, pose: "cruzados" }) + plateia(t, FILAS, { k: 9, bracos: 0.2 }));
  }, { tr: "funde", musica: "noite" }),
  M27("24a", 24, "e que o tumulto aumentava cada vez mais.", (t, d) => {
    const c = z27(t, d, 1.1, 1);
    return pretorio(c, t, "tempestade") + multiplica("#5a5a88", 0.3) + cam(c, clarao(540, 740, 480, 0.85) + preso(540, 1064, 2.05, t, { olhar: 0 }) + pilatos(850, 1062, 1.9, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: -0.2, cima: -0.4 }) + plateia(t * 1.6, FILAS, { k: 9, bracos: lerp(0.2, 0.7, t / d) }));
  }, { som: [[0.2, "trovao"]] }),
  M27("24b", 24, "Então mandou trazer água e lavou as mãos diante do povo,", 0, { usa: ["sexta1-homem", "Então mandou trazer água e lavou as mãos diante do povo,", { v: 1, z: 1.04 }], som: [[1.5, "agua"]] }),
  M27("24c", 24, "dizendo: “Eu sou inocente do sangue deste justo.", (t, d) => pretorio([540, 740, 1.4], t, "tempestade") + multiplica("#5a5a88", 0.2) + clarao(VISTA[0] ? 120 : 220, 760, 420, 0.8) + preso(VISTA[0] ? 120 : 190, 1330, 2.1, t, { olhar: 0.5 }) + pilatos(VISTA[0] ? 660 : 700, 1450, 2.85, t, { dir: -1, pose: [[0, "maos"], [0.7, "oferece"], [2.6, "maos"]], fala: [[0, 0], [0.9, 1], [d - 0.4, 0]], cara: "triste", olhar: [[0, -0.3], [2.4, 0.7]], cima: [[0, 0], [2.6, -0.4]] })),
  M27("24c", 24, "A responsabilidade é vossa.”", (t, d) => {
    const c = z27(t, d, 1, 1.07), u = ease(t / d);
    return pretorio(c, t, "tempestade") + cam(c, clarao(330, 800, 440, 0.8) + preso(330, 1100, 2.05, t, { olhar: 0.5, cima: 0 }) + pilatos(lerp(700, 800, u), 1105, 2.05, t, { anda: t > 0.8 ? "anda" : 0, pose: "maos", cara: "triste", olhar: [[0, -0.5], [0.9, 0.4]], cima: -0.5, fala: [[0, 1], [1, 0]] }) + g(560, 1150, 0.85, bacia27(t)) + plateia(t, FILAS, { k: 9, bracos: 0.1 }));
  }, { pausa: 0.8, som: [[0.8, "passos"]] }),
  // são só alguns que gritam, junto dos chefes; os outros calam, choram ou protegem os filhos
  M27(25, 25, "E todo o povo respondeu:", (t, d) => {
    const c = z27(t, d, 1.08, 1);
    return pretorio([540, 820, 1.15], t, "tempestade") + cam(c, chefe(1, 60, 1130, 1.65, t, { pose: "cruzados", olhar: 0.4 }) + chefe(3, 250, 1130, 1.65, t, { pose: "maos", olhar: 0.4 }) + um27(5, 440, 1140, 1.7, t, { pose: "grita", fala: 1, cima: 0.4 }) + um27(8, 630, 1140, 1.7, t, { pose: "grita", fala: [[0, 0], [0.5, 1]], cima: 0.4 }) + um27(6, 830, 1145, 1.65, t, { dir: -1, pose: "maoNoRosto", cara: "triste", olhar: 0.3 }) + um27(7, 1030, 1140, 1.7, t, { dir: -1, pose: "noPeito", cara: "triste", cima: -0.6 }) + um27(4, 130, 1270, 2, t, { cara: "triste", pose: "ora", cima: -0.4 }) + um27(2, 390, 1275, 2, t, { cara: "triste", pose: "maos", olhar: 0.3, cima: -0.7 }) + um27(1, 660, 1275, 2, t, { cara: "triste", colo: { manta: "#f3e2c0" }, olhar: -0.3, cima: -0.4 }) + um27(3, 930, 1270, 2, t, { dir: -1, cara: "triste", pose: "abraca", olhar: 0.3, cima: -0.5 }));
  }, { tr: "funde" }),
  M27(25, 25, "“O seu sangue caia sobre nós", (t, d) => {
    const c = z27(t, d, 1.02, 1.08);
    return pretorio([420, 780, 1.3], t, "tempestade") + multiplica("#5a5a88", 0.2) + cam(c, clarao(560, 790, 380, 0.95) + preso(560, 1130, 1.7, t, { olhar: [[0, -0.4], [1, 0.4]], cima: -0.2 }) + um27(0, 170, 1330, 2.5, t, { pose: "grita", fala: 1, olhar: 0.5 }) + um27(5, 900, 1330, 2.5, t, { dir: -1, pose: "grita", fala: [[0, 0], [0.4, 1]], olhar: 0.5 }) + um27(9, 1190, 1300, 2.2, t, { dir: -1, cara: "triste", pose: "noPeito", cima: -0.4 }) + um27(2, -110, 1300, 2.2, t, { cara: "triste", pose: "maos", cima: -0.5 }));
  }),
  M27(25, 25, "e sobre os nossos filhos!”", (t, d) => {
    const u = ease(t / d), c = z27(t, d, 1.06, 1);
    return pretorio([540, 800, 1.2], t, "tempestade") + multiplica("#5a5a88", 0.3 * (1 - u)) + cam(c, doAlto2(720, 1200, 0.6 * u, t) + clarao(740, 820, 620, 0.95) + preso(760, 1190, 2.4, t, { dir: -1, olhar: 0.6, cima: -0.4 }) + um27(9, 260, 1230, 2.15, t, { cara: "triste", colo: { manta: "#f3e2c0" }, olhar: 0.6, cima: 0.2 }) + P("menino", 460, 1250, 2.1, t, { k: 3, cara: "sereno", pose: "noPeito", olhar: 0.6, cima: 0.6 }));
  }, { tr: "luz", pausa: 1.1, som: [[0.4, "coro"]] }),
  M27(26, 26, "Então Pilatos soltou-lhes Barrabás", (t, d) => {
    const u = ease(t / d), c = [540, 785, lerp(1, 1.06, u)];
    return viela(c, t, "tempestade") + cam(c, clarao(540, 900, 360, 0.4) + barrabas(lerp(400, 560, u), 1225, 2.2, t, { anda: "anda", cara: "triste", olhar: [[0, 0.3], [1, -0.7]], cima: [[0, -0.4], [1, 0]] }) + um27(6, 930, 1220, 1.9, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }) + g(lerp(300, 300, u), 1250, 1.4, `<path d="M-60 0 Q-20 -34 30 -8 Q70 14 20 18 Q-40 22 -60 0" stroke="#a87f4a" stroke-width="12" fill="none" stroke-linecap="round"/>`));
  }, { tr: "funde", pausa: 0.5, som: [[0.3, "passos"]] }),
  M27(26, 26, "e, depois de mandar açoitar Jesus,", 0, { usa: ["sexta1-homem", "e, depois de mandar açoitar Jesus,", { v: 1, z: 1.05 }] }),
  M27(26, 26, "entregou-o para ser crucificado.", 0, { usa: ["15-pilatos", "entregou-o para ser crucificado.", { v: 1, z: 1.05 }], pausa: 1, som: [[0.4, "sombra"]] }),
];
const bacia27 = (t) => `<path d="M-130 -46 Q-120 40 -50 52 H50 Q120 40 130 -46Z" fill="#c9954a"/><ellipse cy="-46" rx="130" ry="30" fill="#e6bd6c"/><ellipse cy="-43" rx="108" ry="22" fill="#8fc4dc"/><path d="M-60 ${n1(-44 + S(t * 3) * 2)} q30 -8 60 0" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>`;
// o que eles invejam: o povo indo atrás de Jesus
const memoria15 = (t) => clarao(540, 760, 380, 0.9) + J(540, 1080, 1.6, t, { cara: "feliz", pose: "acolhe2" }) + [["menina", 400], ["mulher", 290], ["menino2", 670], ["homem2", 790]].map(([n, x], i) => P(n, x, 1095, 1.3, t, { k: i * 2, dir: x > 540 ? -1 : 1, cara: "feliz", olhar: 0.6, cima: 0.3 })).join("");
