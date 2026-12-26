// inclui: 28-pecas.js
const planos = [
  N28(1, 1, "Na tarde do sábado,", (t, d) => {
    const u = ease(t / d), c = chaves(t, [[0, 540, 700, 1], [d, 540, 780, 1.08]]);
    return vila(c, t, "tarde", 0.6) + multiplica("#7a78b8", 0.15 + 0.3 * u) + cam(c, clarao(900, 520, 260, 0.6 * u) + clarao(540, 960, 520, 0.7) + dama(1, 330, 1235, 2.1, t, { pose: "abraca", cara: "triste", olhar: 0.6, cima: -0.2 }) + dama(0, 700, 1245, 2.2, t, { dir: -1, pose: "lampada", mao: g(0, -14, 0.9, lamparina(t)), cara: "triste", olhar: [[0, 0.5], [1, -0.3]], cima: [[0, 0], [1, 0.4]] }));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  N28(1, 1, "ao amanhecer o primeiro dia da semana,", (t, d) => {
    const u = ease(t / d), c = [540, 770, lerp(1.08, 1, u)], y = lerp(1000, 740, u);
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + op(1 - u, estrelas(t, 50, 700)) + cam(c, clarao(540, y, 900 * (0.4 + 0.6 * u), 1) + raios(540, y, 1100 * u, t, 26, 0.4) + `<circle cx="540" cy="${n1(y)}" r="96" fill="#fff6d2"/>`, 0.3) + cam(c, monte(950, 50, 1.3, "#a58aa6"), 0.4) + cam(c, g(540, 1130, 2.6, cidadinha), 0.6) + cam(c, `<path d="M-1200 1120 Q540 1080 2400 1120 V2500 H-1200Z" fill="#8fae66"/>` + g(-280, 1150, 1.5, oliveira15(t, 2)) + g(1330, 1150, 1.6, oliveira15(t, 4)) + g(250, 1230, 1.4, ovelha(t)) + g(880, 1250, [-1.5, 1.5], ovelha(t, 2))) + bando(160 + 420 * u, 440, t, 6, "#fff");
  }, { tr: "funde", som: [[0.5, "passaros"]] }),
  N28(1, 1, "Maria Madalena e a outra Maria", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return vila([540, 720, 1.3], t, "madrugada", 0.4) + clarao(540, 800, 900, 0.5) + cam(c, dama(1, 800, 1360, 2.75, t, { dir: -1, pose: "peito", cara: "triste", olhar: [[0, 0.6], [1.4, 0.2]] }) + dama(0, 300, 1380, 2.85, t, { pose: [[0, "maos"], [1, "leva"]], cara: [[0, "triste"], [1, "feliz"]], olhar: 0.6 }));
  }),
  N28(1, 1, "foram ver o sepulcro.", (t, d) => {
    const u = t / d, c = [lerp(470, 560, u), 780, 1.02], x = lerp(-60, 170, u);
    return horto(c, t, "madrugada", { tumulo: [900, 1160, 1.1, 0, 0], cruz: 120, flor: 0.8 }) + cam(c, guarda(1, 700, 1185, 1.15, t, { olhar: -0.4 }) + guarda(3, 1190, 1185, 1.15, t, { dir: -1, olhar: -0.4 }) + asDuas(t, [x + 230, x], 1240, 1.95, () => ({ anda: "anda", cara: "triste", olhar: 0.7 })));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passos"]] }),
  N28(5, 5, "Mas o anjo tomou a palavra e disse às mulheres:", (t, d) => {
    const c = zum(t, d, 1, 1.08, 600, 780);
    return noPe(c, t) + cam(c, caido(3, 1160, 1215, 1.3, t, 1) + sentadoNaPedra(t, { pose: [[0, "maos"], [1.2, "leva"]], fala: [[0, 0], [1.2, 1]] }) + asDuas(t, [330, 95], 1265, 1.75, () => ({ pose: "abraca", cara: "surpresa", olhar: 0.8, cima: 0.5 })));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  N28(5, 5, "“Vós não tenhais medo,", (t, d) => horto([720, 700, 1.5], t, "ouro", { semCruz: 1, flor: 0 }) + clarao(540, 740, 900, 0.95) + raios(540, 740, 1300, t, 28, 0.45) + P("anjo", 540, 1480, lerp(3, 3.2, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.5, "acolhe"]], fala: 1, cara: "feliz", olhar: 0.4, cima: -0.2 }) + poeira(t, 20), { tr: "funde" }),
  N28(5, 5, "porque sei que procurais Jesus,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return horto([360, 760, 1.2], t, "ouro", { semCruz: 1, flor: 0.4 }) + feixe(1500, 200, 300, 1300, 70, 560, 0.4) + cam(c, dama(1, 220, 1340, 2.6, t, { pose: [[0, "abraca"], [1.1, "peito"]], cara: "triste", olhar: 0.7, cima: 0.4 }) + dama(0, 790, 1360, 2.75, t, { pose: [[0, "tapa"], [0.8, "cobre"]], cara: [[0, "surpresa"], [0.9, "triste"]], lagrima: 1, olhar: 0.7, cima: 0.5 }));
  }),
  N28(5, 5, "que foi crucificado.", (t, d) => {
    const c = zum(t, d, 1, 1.09);
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 700, 800, 0.9), 0.3) + cam(c, nuvens15(t, "#8a5f80", 0.7), 0.25) + cam(c, `<path d="M-1200 1230 Q540 860 2300 1230 V2500 H-1200Z" fill="#4a3450"/>` + cruzes(540, 1050, 1.4, "#3a2842")) + feixe(540, 60, 540, 1100, 60, 230, 0.6);
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  N28(6, 6, "Ele não está aqui,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 600, 790);
    return noPe(c, t, { luz: 0.9 }) + cam(c, clarao(TUM[0], 1000, 520, 0.7) + sentadoNaPedra(t, { pose: "leva", cara: "riso", fala: 1 }, 1.65) + dama(0, 160, 1290, 2, t, { pose: "peito", cara: "surpresa", olhar: 0.8, cima: 0.4 }));
  }, { tr: "luz" }),
  N28(6, 6, "porque ressuscitou, como tinha dito.", (t, d) => {
    const u = sai(t / 0.8), c = chaves(t, [[0, 540, 820, 1.16], [d, 540, 770, 1]]);
    return horto(c, t, "ouro", { semCruz: 1, flor: 0.6 + 0.8 * u }) + clarao(540, 760, 1200 * u, 1) + raios(540, 760, 1600 * u, t, 34, 0.6) + cam(c, florido(t, 1330, 12, 1.5 * u) + jesus(540, 1240, 2.6, t, { pose: [[0, "maos"], [0.4, "abre"]], cara: "riso", olhar: 0 })) + bando(200 + t * 240, 390, t, 6, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  N28(6, 6, "Vinde e vede o lugar", (t, d) => {
    const u = ease(t / d), c = [lerp(150, 300, u), 800, 1.05];
    return dentro(c, t, { panos: 700 }) + cam(c, clarao(500, 900, 560, 0.9) + P("anjo", 510, 1200, 1.9, t, { pose: "leva", cara: "riso", fala: 1, olhar: 0.7 }) + asDuas(t, [lerp(-120, 190, u), lerp(-340, -60, u)], 1250, 2, () => ({ anda: "anda", cara: "surpresa", olhar: 0.8 })));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  N28(6, 6, "onde o Senhor estava posto.", (t, d) => {
    const c = chaves(t, [[0, 760, 860, 1.12], [d, 790, 900, 1.32]]);
    return dentro(c, t, { semPanos: 1 }) + cam(c, feixe(800, 200, 800, 1010, 130, 320, 0.75) + clarao(800, 960, 560, 0.9) + g(755, 992, 1.7, lencois) + [560, 1010, 1130].map((x, i) => lirio(x, 1230, 1.3 * pop(t, 0.3 + i * 0.2, 0.5))).join("")) + poeira(t, 28);
  }, { som: [[0.3, "vento"]] }),
  N28(7, 7, "Ide depressa e dizei aos seus discípulos", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 640, 780);
    return noPe(c, t) + cam(c, sentadoNaPedra(t, { dir: -1, pose: "aponta", cara: "riso", fala: 1 }, 1.7) + asDuas(t, [330, 95], 1275, 1.75, (i) => ({ pose: i ? "noPeito" : "ora", cara: "riso", lagrima: 1, olhar: 0.8, cima: 0.5 })));
  }, { tr: "funde" }),
  N28(7, 7, "que ele ressuscitou.", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return cenaculo(c, t, { escuro: 0.3 }) + clarao(540, 420, 900 * ease(t / 0.8), 0.9) + cam(c, grupo(t, [[4, -230, 1200, 1.8], [2, 60, 1215, 1.95], [1, 1020, 1215, 1.95], [6, 1310, 1200, 1.8]], (i, x) => ({ dir: x < 540 ? 1 : -1, pose: "peito", cara: [[0, "triste"], [0.7, "surpresa"]], olhar: 0.5, cima: [[0, -0.4], [0.7, 0.7]] })) + apostolo(3, 690, 1250, 2.2, t, { dir: -1, pose: [[0, "ora"], [0.7, "ergue"]], cara: [[0, "triste"], [0.7, "riso"]], cima: [[0, -0.4], [0.7, 0.8]] }) + apostolo(0, 370, 1255, 2.3, t, { pose: [[0, "queixo"], [0.8, "abre"]], cara: [[0, "triste"], [0.8, "riso"]], cima: [[0, -0.4], [0.8, 0.8]] }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  N28(7, 7, "Eis que ele vai adiante de vós para a Galileia;", (t, d) => {
    const u = t / d, x = lerp(330, 720, u), c = [lerp(500, 640, u), 780, 1.02];
    return estrada(c, t, "ouro") + cam(c, jesus(x, 1220, 2.2, t, { anda: "anda", pose: [[0, "parado"], [1.1, "acena"]], cara: "riso", olhar: [[0, 0.6], [1.1, -0.7]] }) + vezes(8, (i) => { const q = -300 + i * 190; return g(q, 1345, 1.4 * cl((x - q) / 200 + 0.3), flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3])); }) + [0, 1, 2].map((i) => g(x - 380 - i * 180, 1250 - Math.abs(S(t * 6 + i)) * 18, 1.1, ovelha(t * 3, i))).join("")) + bando(500 + t * 160, 380, t, 5, "#fff");
  }, { tr: "desliza", som: [[0.1, "passos"], [1, "passaros"]] }),
  N28(7, 7, "lá o vereis.", (t, d) => {
    const u = ease(t / 0.8), c = zum(t, d, 1.06, 1);
    return monteDaGalileia(c, t, "ouro", { luz: 1 }) + cam(c, jesus(540, 1170, 1.9, t, { pose: [[0, "maos"], [0.4, "abre"]], cara: "riso", luz: 0.6 + 0.4 * u }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  N28(7, 7, "Eis que eu vos avisei.”", (t, d) => horto([720, 700, 1.5], t, "ouro", { semCruz: 1, flor: 0 }) + clarao(540, 740, 900, 0.95) + raios(540, 740, 1300, t, 28, 0.45) + P("anjo", 540, 1480, lerp(3.2, 3.05, ease(t / d)), t, { dir: -1, pose: [[0, "noPeito"], [0.9, "maos"]], fala: [[0, 1], [d - 0.4, 0]], cara: "riso", olhar: 0.4 }) + poeira(t, 20), { tr: "funde", pausa: 0.4 }),
];
