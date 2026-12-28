// inclui: sabado-pecas.js
const fila = (t, x, y, s, n, l, f = (i) => ({})) => vezes(n, (i) => vigia(i, x + l * i * 170, y - (i % 2) * 14, s, t + i, { dir: -l, ...f(i) }));
const vaoSombra = (c) => vulto(c, "#4a4f78");

const planos = [
  Q(22, "Mt 27,62", "No dia seguinte, o que vem depois do dia da preparação,", (t, d) => {
    const c = zum(t, d, 1.08, 1, 480, 860), u = ease(t / d);
    return horto(c, t, "ouro", { tumulo: [430, 1165, 1.5, 0, 0], semCruz: 0, flor: 0.9, sol: [930, lerp(900, 700, u)] }) + cam(c, g(860, 1240, 1, pomba15(t)));
  }, { tr: "funde", som: [[0.4, "passaros"]] }),
  Q(22, "Mt 27,62", "os chefes dos sacerdotes e os fariseus", (t, d) => {
    const c = [lerp(480, 600, t / d), 780, 1.03], x = lerp(-10, 150, t / d);
    return viela(c, t, "dia") + cam(c, [[4, 480, 1200, 1.85], [2, 20, 1200, 1.85], [3, 700, 1235, 2], [1, 220, 1240, 2.05], [0, 450, 1255, 2.15]].map(([i, dx, y, s]) => chefe(i, x + dx, y, s, t, { anda: "anda", olhar: 0.6 })).join(""));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  Q(22, "Mt 27,62", "foram juntos à casa de Pilatos", (t, d) => {
    const c = zum(t, d, 1, 1.06), u = t / d;
    return pretorio(c, t, "dia") + cam(c, vigia(1, 150, 1062, 1.6, t, { olhar: 0.5 }) + vigia(3, 930, 1062, 1.6, t, { dir: -1, olhar: 0.5 }) + pilatos(540, 1062, 1.7, t, { pose: "cruzados", cara: "serio", cima: -0.3 }) + [[2, 180], [3, 360], [0, 540], [1, 720], [4, 900]].map(([i, x], k) => vulto(chefe(i, x, lerp(1400, 1365, u) + (k % 2) * 20, 1.7, t, { anda: "anda" }), ["#5a4a6a", "#6a5876"][k % 2])).join(""));
  }, { som: [[0.3, "passos"]] }),
  Q(25, "Mt 27,63", "e disseram: “Senhor, lembramo-nos", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sala(c, t, "dia") + cam(c, pilatosSentado(230, 1130, 2.1, t, { pose: "maos", cara: "serio", olhar: 0.7 }) + chefe(3, 1230, 1205, 1.95, t, { dir: -1, pose: "maos", olhar: 0.7 }) + chefe(1, 1010, 1215, 2.05, t, { dir: -1, pose: "queixo", olhar: 0.7 }) + chefe(0, 750, 1230, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.6, "oferece"]], fala: [[0, 0], [0.6, 1]], olhar: 0.7 }));
  }, { tr: "funde" }),
  Q(25, "Mt 27,63", "de que aquele impostor, quando ainda vivia, disse:", (t, d) => sala([620, 740, 1.45], t, "dia") + clarao(500, 800, 700, 0.35) + chefe(1, 1010, 1430, 2.5, t, { dir: -1, pose: "maos", olhar: 0.5 }) + chefe(0, 480, 1490, lerp(3.05, 3.2, ease(t / d)), t, { dir: -1, pose: [[0, "peito"], [1, "pare"]], fala: [[0, 1], [d - 0.3, 0]], olhar: [[0, 0.6], [1.6, 0.2]] })),
  Q(25, "Mt 27,63", "‘Depois de três dias ressuscitarei.’", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return lembranca(colinas([540, 740, 1.15], t, "ouro") + cam(c, P("andre", 960, 1300, 2.05, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + P("pedro", 110, 1300, 2.1, t, { pose: "queixo", cara: "sereno", olhar: 0.7 }) + clarao(540, 840, 680, 0.95) + J(540, 1360, 2.75, t, { pose: [[0, "peito"], [0.6, "acolhe"]], fala: 1, cara: "feliz", cima: 0.2 })), 0.75);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q(28, "Mt 27,64", "Manda, pois, guardar o sepulcro até o terceiro dia,", (t, d) => {
    const c = zum(t, d, 1.06, 1);
    return sala(c, t, "dia") + cam(c, pilatosSentado(230, 1130, 2.1, t, { pose: [[0, "maos"], [0.9, "queixo"]], cara: "serio", olhar: 0.7 }) + chefe(4, 1220, 1205, 1.95, t, { dir: -1, pose: "maos", olhar: 0.7 }) + chefe(3, 1010, 1215, 2.05, t, { dir: -1, pose: "maos", olhar: 0.7 }) + chefe(1, 730, 1230, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.4, "pare"]], fala: 1, olhar: 0.7 }));
  }, { tr: "funde" }),
  Q(28, "Mt 27,64", "para que os seus discípulos não venham roubá-lo", (t, d) => {
    const x = lerp(700, 480, t / d), c = [540, 780, 1.04], b = Math.abs(S(t * 5)) * 6;
    return op(1, horto(c, t, "madrugada", { tumulo: [900, 1150, 1.3, 1, 0], semCruz: 0, flor: 0 })) + noiteFunda(0.6) + cam(c, clarao(x, 1000, 460, 0.35) + vaoSombra(P("homem", x - 330, 1235, 1.7, t, { dir: -1, anda: "anda", pose: "carrega" }) + P("homem2", x + 330, 1230, 1.7, t, { dir: -1, anda: "anda", pose: "carrega" })) + op(0.75, g(x, 1075 - b, 1.45, envolto(1, -2)))) + `<radialGradient id="ideia-s" cx=".5" cy=".42" r=".7"><stop offset=".5" stop-color="#d9d2ec" stop-opacity="0"/><stop offset="1" stop-color="#d9d2ec" stop-opacity=".65"/></radialGradient><rect ${QUADRO} fill="url(#ideia-s)"/>`;
  }, { tr: "funde", som: [[0.4, "passos"]] }),
  Q(28, "Mt 27,64", "e digam ao povo: ‘Ressuscitou dos mortos.’”", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return sala([620, 740, 1.35], t, "dia") + cam(c, chefe(3, 60, 1330, 2.3, t, { pose: "cochicha", olhar: 0.7 }) + chefe(1, 1010, 1330, 2.35, t, { dir: -1, pose: "maos", olhar: 0.7 }) + chefe(4, 1260, 1310, 2.2, t, { dir: -1, pose: "maos", olhar: 0.7 }) + chefe(0, 540, 1390, 2.75, t, { dir: -1, pose: [[0, "maos"], [0.4, "oferece"], [1.7, "nega"]], fala: 1, olhar: [[0, 0.7], [1.4, 0.4]] }));
  }),
  Q(31, "Mt 27,65", "Pilatos lhes respondeu: “Tendes aí guardas;", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 520, 790);
    return sala([520, 740, 1.2], t, "dia") + cam(c, vigia(2, -170, 1200, 1.9, t, { olhar: 0.5 }) + vigia(0, 830, 1210, 2, t, { dir: -1, olhar: 0.5 }) + vigia(3, 1040, 1200, 1.95, t, { dir: -1, olhar: 0.5 }) + pilatosSentado(400, 1160, 2.45, t, { pose: [[0, "queixo"], [0.8, "leva"]], fala: [[0, 0], [0.8, 1]], cara: "serio", olhar: [[0, 0.2], [0.8, 0.7]] }));
  }, { tr: "funde" }),
  Q(31, "Mt 27,65", "ide e guardai-o como achardes melhor.”", (t, d) => sala([640, 720, 1.6], t, "dia") + clarao(540, 780, 700, 0.35) + pilatos(540, 1500, lerp(3.2, 3.35, ease(t / d)), t, { pose: [[0, "leva"], [1.3, "cruzados"]], fala: [[0, 1], [d - 0.4, 0]], cara: "serio", olhar: [[0, 0.6], [1.4, -0.5]], cima: [[0, 0], [1.4, 0.2]] })),
  Q(33, "Mt 27,66", "Eles foram e trataram de deixar o sepulcro seguro,", (t, d) => {
    const c = [540, 780, 1.02], x = lerp(-150, 0, t / d);
    return horto(c, t, "dia", { tumulo: [960, 1160, 1.4, 0, 0], semCruz: 0, flor: 0.9 }) + cam(c, chefe(1, x + 640, 1215, 1.75, t, { anda: "anda", pose: "leva", olhar: 0.6 }) + fila(t, x + 480, 1245, 1.85, 4, -1, () => ({ dir: 1, anda: "anda", olhar: 0.6 })));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"], [1.8, "passos"]] }),
  Q(33, "Mt 27,66", "selando a pedra e colocando guardas.", (t, d) => {
    const u = ease((t - 0.1) / 0.7), v = pop(t, 0.8, 0.35), c = chaves(t, [[0, 540, 900, 1.22], [d * 0.45, 540, 900, 1.2], [d, 540, 800, 1]]);
    return horto(c, t, "tarde", { tumulo: [560, 1165, 1.55, 0, 0], semCruz: 0, flor: 0.8 }) + cam(c, `<path d="M${n1(530 - 330 * u)} 905 Q530 ${n1(950)} ${n1(530 + 330 * u)} 905 M${n1(530 - 300 * u)} 1050 Q530 1000 ${n1(530 + 300 * u)} 1050" stroke="#d9b98a" stroke-width="15" fill="none" stroke-linecap="round"/>` + g(530, 970, 1.5 * v, selo(0, 0, 1)) + vigia(1, 130, 1235, 2, t, { olhar: -0.3 }) + vigia(3, 960, 1235, 2, t, { dir: -1, olhar: -0.3 }) + vigia(0, -130, 1215, 1.85, t, {}) + vigia(4, 1220, 1215, 1.85, t, { dir: -1 }));
  }, { tr: "funde", som: [[0.9, "batida"]] }),
];
