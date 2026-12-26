// inclui: 28-pecas.js
const planos = [
  N28(11, 11, "Enquanto elas iam,", (t, d) => {
    const u = t / d, c = [lerp(560, 680, u), 780, 1.03];
    return estrada(c, t, "ouro") + cam(c, asDuas(t, [lerp(520, 820, u), lerp(300, 600, u)], 1235, 1.9, () => ({ anda: "corre", cara: "riso", olhar: 0.7 }))) + bando(300 + t * 200, 400, t, 4, "#fff");
  }, { tr: "funde", som: [[0.1, "passos"], [0.6, "passos"]] }),
  N28(11, 11, "alguns dos guardas foram à cidade", (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 780, 1.03], x = lerp(180, 440, u);
    return viela(c, t, "dia") + cam(c, sold(3, x - 240, 1220, 1.95, t, { anda: "corre", cara: "surpresa", olhar: -0.6 }) + sold(1, x + 60, 1240, 2.1, t, { anda: "corre", cara: "surpresa", olhar: 0.7 }) + sold(2, x + 350, 1225, 2, t, { anda: "corre", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "desliza", musica: "tenso", som: [[0.1, "passos"], [0.6, "passos"], [1.1, "passos"]] }),
  N28(11, 11, "e contaram aos chefes dos sacerdotes", (t, d) => {
    const c = zum(t, d, 1, 1.07, 520, 780);
    return conselho(c, t) + cam(c, sold(3, -20, 1215, 1.95, t, { pose: "abraca", cara: "surpresa", olhar: 0.7 }) + sold(1, 260, 1240, 2.15, t, { pose: [[0, "abre"], [1, "leva"]], fala: 2, cara: "surpresa", olhar: 0.8 }) + chefe(0, 740, 1235, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + chefe(3, 1010, 1215, 2, t, { dir: -1, pose: "queixo", olhar: 0.7 }) + chefe(1, 1240, 1205, 1.9, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "porta"]] }),
  N28(11, 11, "tudo o que tinha acontecido.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 600, 800);
    return moldura(horto(c, t, "madrugada", { tumulo: [TUM[0], TUM[1], TUM[2], 1, 1], semCruz: 1, flor: 0.8 }) + cam(c, sentadoNaPedra(t, { cara: "sereno" }) + caido(1, 1130, 1220, 1.4, t, 1) + caido(3, -20, 1215, 1.35, t, -1)), 0.75, "mold-g");
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  N28(12, 12, "Estes se reuniram com os anciãos", (t, d) => {
    const c = zum(t, d, 1.06, 1);
    return conselho(c, t) + cam(c, chefe(4, -160, 1205, 1.85, t, { pose: "maos", olhar: 0.7 }) + P("idoso", 90, 1220, 2, t, { k: 3, pose: "queixo", cara: "sereno", olhar: 0.6 }) + chefe(1, 330, 1235, 2.1, t, { pose: "cochicha", cara: "sereno", olhar: 0.7 }) + chefe(0, 620, 1240, 2.2, t, { dir: -1, pose: "prega", fala: 1, olhar: [[0, 0.7], [1, -0.5]] }) + chefe(3, 890, 1225, 2.05, t, { dir: -1, pose: "maos", olhar: 0.7 }) + chefe(2, 1150, 1210, 1.9, t, { dir: -1, pose: "queixo", cara: "triste", olhar: 0.7 }));
  }, { tr: "funde" }),
  N28(12, 12, "e, depois de tomarem conselho,", (t, d) => conselho([560, 740, 1.4], t) + clarao(540, 900, 800, 0.35) + chefe(3, 210, 1420, 2.65, t, { pose: "queixo", cara: "serio", olhar: 0.6 }) + chefe(0, 850, 1430, 2.8, t, { dir: -1, pose: [[0, "queixo"], [1, "oferece"]], fala: [[0, 0], [1, 1]], cara: "serio", olhar: 0.6 })),
  N28(12, 12, "deram uma grande soma de dinheiro aos soldados,", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.02], [d, 540, 860, 1.18]]), k = 1, u = ease((t - 0.4) / 0.9);
    return conselho(c, t) + cam(c, chefe(0, 270, 1245, 2.25, t, { pose: "leva", cara: "serio", olhar: 0.7, cima: -0.2 }) + sold(1, 820, 1245, 2.2, t, { dir: -1, pose: "estende", cara: "surpresa", olhar: 0.7, cima: -0.3 }) + sold(3, 1110, 1225, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + saquinho(lerp(500, 590, u), 945, 1.5, t) + (t > k ? vezes(7, (i) => { const v = (t * 0.8 + i / 7) % 1; return prata(575 + (sem(i) - 0.5) * 90, lerp(970, 1240, v * v), 0.8, v * 260); }) : "") + vezes(9, (i) => (t > k + i * 0.12 ? prata(500 + (i % 5) * 42, 1268 - Math.floor(i / 5) * 16, 0.75, 70) : "")));
  }, { som: [[0.9, "batida"], [1.4, "batida"]] }),
  N28(13, 13, "com esta ordem:", (t, d) => conselho([560, 740, 1.4], t) + clarao(500, 880, 800, 0.35) + sold(1, 830, 1410, 2.6, t, { dir: -1, pose: "bolsaNaMao", mao: bolsinha(0.8), cara: "surpresa", olhar: 0.7 }) + chefe(0, 260, 1430, 2.8, t, { pose: [[0, "peito"], [0.6, "pare"]], cara: "sereno", olhar: 0.7 }), { tr: "funde" }),
  N28(13, 13, "“Dizei que os seus discípulos vieram de noite", (t, d) => {
    const c = zum(t, d, 1, 1.06, 520, 780);
    return conselho(c, t) + cam(c, chefe(1, 60, 1220, 2, t, { pose: "maos", olhar: 0.7 }) + chefe(0, 350, 1245, 2.3, t, { pose: "cochicha", fala: 1, cara: "sereno", olhar: 0.7 }) + sold(1, 760, 1245, 2.15, t, { dir: -1, pose: "bolsaNaMao", mao: bolsinha(0.8), cara: "surpresa", olhar: 0.8 }) + sold(3, 1050, 1225, 2, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7 }));
  }),
  N28(13, 13, "e o roubaram enquanto nós estávamos dormindo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = t / d;
    return imaginado(horto(c, t, "madrugada", { tumulo: [700, 1160, 1.4, 1, 0], semCruz: 1, flor: 0 }) + multiplica("#4a4f96", 0.6) + cam(c, vulto(P("homem", lerp(760, 660, u), 1215, 1.6, t, { dir: -1, anda: "anda", pose: "tapa" }) + P("homem2", lerp(400, 300, u), 1215, 1.6, t, { dir: -1, anda: "anda", pose: "tapa" }), "#4a4f78") + sold(1, 1000, 1240, 1.9, t * 0.5, { dir: -1, ajoelha: 1, pose: "maos", cara: "reza", tomba: 12 }) + sold(3, 10, 1240, 1.9, t * 0.5, { ajoelha: 1, pose: "maos", cara: "reza", tomba: 12 })));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  N28(14, 14, "Se isso chegar aos ouvidos do governador,", (t, d) => {
    const c = zum(t, d, 1.06, 1);
    return sala(c, t, "dia") + cam(c, pilatosSentado(540, 1130, 2.35, t, { pose: [[0, "maos"], [0.9, "queixo"]], cara: "serio", olhar: [[0, 0.5], [1, -0.6]] }) + guarda(2, 60, 1215, 2, t, { olhar: 0.5 }) + guarda(4, 1020, 1215, 2, t, { dir: -1, olhar: 0.5 }));
  }, { tr: "funde" }),
  N28(14, 14, "nós o convenceremos e cuidaremos da vossa segurança.”", (t, d) => conselho([500, 740, 1.4], t) + clarao(400, 860, 700, 0.3) + sold(1, 900, 1410, 2.6, t, { dir: -1, pose: "bolsaNaMao", mao: bolsinha(0.8), cara: [[0, "surpresa"], [1.6, "serio"]], olhar: 0.7 }) + chefe(0, 340, 1440, lerp(2.85, 3, ease(t / d)), t, { pose: [[0, "peito"], [1.4, "leva"]], fala: 1, cara: "sereno", olhar: 0.7 }), {}),
  N28(15, 15, "Eles receberam o dinheiro", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return conselho([540, 760, 1.15], t) + cam(c, sold(3, 200, 1330, 2.4, t, { pose: "bolsaNaMao", mao: bolsinha(0.8), cara: "serio", olhar: 0.5, cima: -0.5 }) + sold(2, 880, 1330, 2.4, t, { dir: -1, pose: "bolsaNaMao", mao: bolsinha(0.8), cara: "serio", olhar: 0.5, cima: -0.5 }) + sold(1, 540, 1370, 2.65, t, { pose: "bolsaNaMao", mao: bolsinha(0.9), cara: [[0, "serio"], [0.9, "triste"]], olhar: [[0, -0.4], [0.9, 0.2]], cima: -0.6 }));
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  N28(15, 15, "e fizeram conforme as instruções que tinham.", (t, d) => {
    const c = zum(t, d, 1, 1.05), u = t / d;
    return viela(c, t, "tarde") + cam(c, P("homem2", 760, 1230, 2.05, t, { dir: -1, k: 4, pose: "queixo", cara: "surpresa", olhar: 0.7 }) + P("idosa", 1030, 1215, 1.95, t, { dir: -1, k: 2, pose: "maos", cara: "surpresa", olhar: 0.7 }) + sold(1, lerp(300, 370, u), 1240, 2.15, t, { pose: "cochicha", fala: 1, cara: "serio", olhar: 0.7 }) + sold(3, 40, 1220, 2, t, { pose: "esconde28", mao: bolsinha(0.7), cara: "serio", olhar: [[0, -0.6], [1.2, 0.6]] }));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  N28(15, 15, "E esse boato, que se espalhou entre os judeus,", (t, d) => {
    const c = [lerp(480, 600, t / d), 780, 1.03];
    return aldeia(c, t, "tarde", 0.3) + cam(c, [["homem2", -300, 1], ["idoso", -60, -1], ["mulher", 240, 1], ["pastor", 480, -1], ["mulher2", 780, 1], ["homem", 1010, -1], ["idosa", 1270, 1], ["menino", 1450, -1]].map(([q, x, l], i) => P(q, x, 1225 + (i % 3) * 16, 1.85, t, { k: i * 2 + 1, dir: l, pose: i % 2 ? ["queixo", "maos"][(i >> 1) % 2] : "cochicha", fala: i % 2 ? 0 : 1, cara: i % 2 ? "surpresa" : "sereno", olhar: 0.7 })).join(""));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  N28(15, 15, "dura até o dia de hoje.", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.2], [d, 540, 780, 1]]), u = ease(t / 1.2);
    return horto(c, t, "ouro", { tumulo: [560, 1155, 1.5, 1, 0.5 + 0.5 * u], semCruz: 1, flor: 0.8 + 0.5 * u }) + cam(c, florido(t, 1330, 12, 1.4)) + borboletas(t, 3, 180, 600);
  }, { tr: "luz", pausa: 0.5, som: [[0.4, "passaros"]] }),
];
