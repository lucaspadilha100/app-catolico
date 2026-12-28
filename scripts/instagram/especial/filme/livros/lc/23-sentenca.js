// inclui: 23-pecas.js
// quem incita são os chefes; no meio do povo há sempre quem chore e quem se cale. O açoite nunca aparece
const planos = [
  L23(20, 13, "Pilatos, então, chamou os chefes dos sacerdotes,", (t, d) => {
    const u = sai((t - 0.6) / 1.4), c = zum(t, d, 1.02, 1.08);
    return pretorio(c, t, "dia") + cam(c, pilatos(540, 1062, 2.1, t, { pose: "estende", fala: 1, olhar: 0.4, cima: -0.2 }) + sold(0, 240, 1060, 1.7, t, { pose: "cruzados" }) + sold(4, 850, 1060, 1.7, t, { dir: -1, pose: "cruzados" }) + chefe(0, lerp(-420, 170, u), 1300, 2, t, { anda: u < 0.95 ? "anda" : 0, olhar: 0.6, cima: 0.3 }) + chefe(1, lerp(-700, -180, u), 1290, 1.95, t, { anda: u < 0.95 ? "anda" : 0, olhar: 0.6, cima: 0.3 }) + chefe(2, lerp(1500, 910, u), 1300, 2, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, olhar: 0.6, cima: 0.3 }) + chefe(4, lerp(1780, 1270, u), 1290, 1.95, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, olhar: 0.6, cima: 0.3 }));
  }, { tr: "funde", musica: "caminho", som: [[0.4, "passos"]] }),
  L23(20, 13, "os magistrados e o povo", POV("Quando todos estavam reunidos,"), { som: [[0.1, "passos"]] }),
  L23(21, 14, "e lhes disse: “Vós me apresentastes este homem", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pretorio([540, 740, 1.3], t, "dia") + cam(c, clarao(720, 800, 540, 0.8) + preso(740, 1270, 2.55, t, { dir: -1, olhar: 0.1 }) + pilatos(330, 1265, 2.5, t, { pose: [[0, "maos"], [0.9, "leva"]], fala: 1, olhar: [[0, -0.4], [1, 0.6]] }) + sold(1, 1090, 1240, 2.1, t, { dir: -1, pose: "cruzados" }) + sold(0, -60, 1240, 2.1, t, { pose: "cruzados" }));
  }, { tr: "funde" }),
  L23(21, 14, "como alguém que agita o povo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return viela(c, t, "dia") + cam(c, [[6, 160, 1], [0, 410, 1], [4, 670, -1], [3, 920, -1], [2, -190, 1], [9, 1290, -1], [5, -430, 1]].map(([n, x, l], i) => um(n, x, 1205 + (i % 2) * 34, 1.95, t, { dir: l, pose: i % 2 ? "maos" : "cochicha", cara: i % 3 ? "surpresa" : "sereno", fala: i % 2 === 0 && t % 1.4 < 0.8 ? 1 : 0, olhar: 0.7, k: i * 2 })).join(""));
  }, { som: [[0.2, "passos"]] }),
  L23(22, 14, "Pois bem, eu o interroguei diante de vós", (t, d) => {
    const c = [lerp(560, 520, t / d), 780, 1.08];
    return sala(c, t, "madrugada", { vista: "dia" }) + cam(c, cadeira(890, 1220, 2.1) + sentado(pilatos(870, 1150, 2.2, t, { dir: -1, ajoelha: 1, pose: "estende", fala: 1, olhar: 0.7 }), 870, 1150, 2.2, "#fbf6ea", "#d9a94a") + clarao(330, 820, 520, 0.7) + preso(330, 1255, 2.4, t, { olhar: 0.6 }) + chefe(1, -20, 1235, 2.05, t, { pose: "cruzados", olhar: 0.6 }) + chefe(2, -270, 1230, 2, t, { pose: "maos", olhar: 0.6 }));
  }, { tr: "funde" }),
  L23(22, 14, "e não encontrei nele nenhuma culpa", (t, d) => pretorio([420, 730, 1.45], t, "dia") + clarao(860, 700, 620, 0.6) + pilatos(560, 1470, 3, t, { pose: [[0, "maos"], [0.5, "abre"]], fala: 1, cara: "sereno", olhar: [[0, 0.5], [1.2, -0.4]] }), { tr: "funde" }),
  L23(22, 14, "daquelas de que o acusais.", (t, d) => {
    const c = zum(t, d, 1.1, 1.02);
    return pretorio([540, 740, 1.3], t, "dia") + sombrear(0.3) + cam(c, [[1, 180, 1], [0, 540, 1], [2, 890, -1], [3, -170, 1], [4, 1240, -1]].map(([i, x, l], k) => chefe(i, x, 1240 + (k === 1 ? 30 : 0), k === 1 ? 2.35 : 2.15, t, { dir: l, pose: k % 2 ? "cruzados" : "queixo", olhar: [[0, 0], [0.8, k % 2 ? -0.6 : 0.6]], cima: [[0, 0.4], [1.2, -0.2]] })).join(""));
  }),
  L23(23, 15, "Nem Herodes, pois eu vos mandei a ele,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return lembra23(corte(c, t, g(540, 1150, 2.1, trono) + herodes(540, 1125, 2.15, t, { pose: [[0, "queixo"], [0.8, "abre"]], cara: "sereno", olhar: [[0, -0.5], [1.2, 0.5]] }) + sold(1, 130, 1200, 1.9, t, { pose: "cruzados", olhar: 0.4 }) + sold(2, 950, 1200, 1.9, t, { dir: -1, pose: "cruzados", olhar: 0.4 })), 0.6);
  }, { tr: "luz" }),
  L23(23, 15, "e nada se provou contra ele que mereça a morte.", (t, d) => {
    const u = ease(t / (d * 0.6)), c = zum(t, d, 1, 1.07);
    return parede(t, "dia") + cam(c, clarao(540, 700, 800, 0.9) + rolo23(540, lerp(700, 610, u), 1.35, u) + `<path d="M-900 1160 H2000 V2400 H-900Z" fill="#8a5a34"/><path d="M-900 1160 H2000 V1196 H-900Z" fill="#a9713f"/>` + g(180, 1170, 1.4, vela15(t)));
  }, { tr: "funde" }),
  L23(24, 16, "Por isso, vou soltá-lo depois de castigá-lo.”", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.08, t / d)];
    return pretorio(c, t, "dia") + cam(c, clarao(740, 740, 460, 0.8) + pilatos(400, 1062, 2.1, t, { pose: [[0, "maos"], [1, "pare"]], fala: 1, olhar: [[0, 0.6], [1, -0.4]], cima: -0.3 }) + preso(740, 1064, 2.15, t, { dir: -1, olhar: 0.2, cima: -0.2 }) + sold(1, 1010, 1062, 1.8, t, { dir: -1, pose: "cruzados" }) + sold(0, 100, 1062, 1.8, t, { pose: "cruzados" }) + plateia(t, FILAS, { k: 9 }));
  }, { tr: "funde", pausa: 0.6 }),
  L23(25, 17, "Pilatos tinha a obrigação de lhes soltar um preso", POV("o governador costumava soltar um preso, aquele que o povo quisesse."), { tr: "funde", som: [[0.3, "porta"]] }),
  L23(25, 17, "por ocasião da festa.", POV("No dia da festa,"), { pausa: 0.5, som: [[0.2, "passos"]] }),
  L23(26, 18, "Por isso todo o povo gritou a uma só voz:", POV("Todos responderam: “Seja crucificado!”"), { tr: "funde", musica: "tenso", som: [[1.3, "trovao"]] }),
  L23(26, 18, "“Mata este,", POV("e a pedir a morte de Jesus."), { som: [[0.2, "sombra"]] }),
  L23(26, 18, "e solta-nos Barrabás!”", PIL15("a pedir que Pilatos soltasse Barrabás, e não Jesus."), { pausa: 0.5 }),
  L23(27, 19, "Barrabás tinha sido preso", POV("Naquela ocasião, havia um preso famoso,"), { tr: "funde", som: [[0.3, "sombra"]] }),
  L23(27, 19, "por causa de uma revolta acontecida na cidade", PIL15("porque num motim tinha"), { tr: "funde", som: [[0.1, "passos"], [0.6, "passos"]] }),
  L23(27, 19, "e por causa de um homicídio.", PIL15("cometido um assassinato."), { tr: "funde", pausa: 0.6, som: [[0.5, "vento"]] }),
  L23(28, 20, "Pilatos, que desejava soltar Jesus,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pretorio([600, 740, 1.3], t, "tempestade") + cam(c, clarao(730, 800, 560, 0.85) + preso(750, 1270, 2.55, t, { dir: -1, olhar: 0.4 }) + pilatos(330, 1265, 2.5, t, { pose: [[0, "queixo"], [1.1, "mao23"]], cara: "triste", olhar: 0.7 }));
  }, { tr: "funde" }),
  L23(28, 20, "falou de novo aos judeus.", POV("Pilatos lhes disse: “Então, que farei de Jesus,"), { som: [[0.2, "passos"]] }),
  L23(29, 21, "Mas eles voltaram a gritar:", HOM("Quando os chefes dos sacerdotes e os guardas o viram,"), { tr: "funde" }),
  L23(29, 21, "“Crucifica-o!", HOM("gritaram: “Crucifica-o!"), { som: [[0.1, "trovao"]] }),
  L23(29, 21, "Crucifica-o!”", POV("“Seja crucificado!”"), { pausa: 0.7, som: [[0.1, "sombra"]] }),
  L23(30, 22, "Pela terceira vez Pilatos lhes disse:", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.02], [d, 540, 740, 1.14]]);
    return pretorio(c, t, "tempestade") + cam(c, pilatos(540, 1062, 2.2, t, { pose: [[0, "cruzados"], [0.5, "pare"]], fala: [[0, 0], [0.7, 1]], cara: "serio", olhar: [[0, -0.5], [1.4, 0.5]], cima: -0.2 }) + sold(0, 220, 1060, 1.75, t, { pose: "cruzados" }) + sold(4, 870, 1060, 1.75, t, { dir: -1, pose: "cruzados" }) + plateia(t, FILAS, { k: 21, bracos: 0.15 }));
  }, { tr: "funde" }),
  L23(30, 22, "“Mas que mal ele fez?", PIL15("“Mas que mal ele fez?”"), { tr: "luz", som: [[0.2, "coro"]] }),
  L23(31, 22, "Não encontro nele nenhum motivo de morte.", HOM("porque eu não encontro nele crime algum.”"), { tr: "funde" }),
  L23(31, 22, "Vou castigá-lo e depois o soltarei.”", (t, d) => {
    const c = [lerp(600, 500, t / d), 780, 1.1];
    return pretorio([500, 740, 1.3], t, "tempestade") + cam(c, clarao(290, 800, 520, 0.8) + preso(290, 1270, 2.5, t, { olhar: 0.1, cima: -0.2 }) + pilatos(740, 1265, 2.45, t, { dir: -1, pose: [[0, "maos"], [0.7, "acolhe1"]], fala: 1, cara: "triste", olhar: [[0, 0.7], [1.2, -0.5]] }) + centuriao(1050, 1240, 2.1, t, { dir: -1, pose: "maos", olhar: 0.6 }));
  }, { pausa: 0.6 }),
  L23(32, 23, "Mas eles insistiam, pedindo aos gritos", PIL15("Eles gritaram de novo:"), { tr: "funde", som: [[0.1, "trovao"]] }),
  L23(32, 23, "que fosse crucificado,", PIL15("“Crucifica-o!”", 4), { som: [[0.1, "sombra"]] }),
  L23(32, 23, "e os seus gritos cresciam cada vez mais.", POV("Eles, porém, gritavam ainda mais:"), { tr: "funde", pausa: 0.7, som: [[0.2, "trovao"]] }),
  L23(33, 24, "Por fim, Pilatos ordenou", (t, d) => {
    const u = ease((t - 0.7) / 0.5), c = zum(t, d, 1.02, 1.12);
    return pretorio(c, t, "tempestade") + cam(c, pilatosSentado(540, 985, 2.3, t, { pose: [[0, "queixo"], [0.8, "leva"]], cara: "triste", olhar: [[0, 0], [0.8, 0.6]], cima: -0.4 }) + centuriao(910, 1062, 1.9, t, { dir: -1, pose: [[0, "maos"], [1.2, "peito"]], olhar: 0.7 }) + sold(0, 170, 1062, 1.8, t, { pose: "cruzados" })) + multiplica("#5a5a88", 0.2 + 0.15 * u);
  }, { tr: "funde", musica: "noite", som: [[0.3, "sombra"]] }),
  L23(33, 24, "que se fizesse o que eles pediam.", (t, d) => pretorio([660, 720, 1.5], t, "tempestade") + multiplica("#5a5a88", 0.3) + pilatos(540, 1470, lerp(3.05, 3.2, ease(t / d)), t, { dir: -1, pose: "noPeito", cara: "triste", olhar: [[0, 0.5], [1, 0.8]], cima: [[0, 0], [1, -0.6]], inclina: 5 }), { pausa: 0.8 }),
  L23(34, 25, "Ao mesmo tempo, soltou-lhes o que tinha sido preso", PIL15("soltou-lhes Barrabás"), { tr: "funde", som: [[0.3, "batida"]] }),
  L23(34, 25, "por causa do homicídio e da revolta,", (t, d) => pretorio([420, 720, 1.45], t, "tempestade") + clarao(960, 640, 640, 0.6) + barrabas(520, 1450, lerp(2.95, 3.08, ease(t / d)), t, { pose: "maos", cara: [[0, "surpresa"], [1.3, "triste"]], olhar: [[0, 0], [1.2, 0.8]], cima: [[0, -0.7], [1.2, 0.1]] }), { tr: "funde" }),
  L23(34, 25, "que era quem eles pediam,", (t, d) => {
    const x = 560 - t * 70, c = [lerp(600, 540, t / d), 790, 1.05];
    return viela(c, t, "tempestade") + multiplica("#6a6a98", 0.2) + cam(c, vulto(vezes(6, (i) => gente15(-420 + i * 380, 1130, 1.9, i + 3, t)), "#4a4a6e") + barrabas(x, 1215, 2.15, t, { dir: -1, anda: "anda", cara: "triste", olhar: -0.5 }) + chora(9, 900, 1235, 2, t, { dir: 1, pose: "noPeito" }) + um(2, 1300, 1225, 2, t, { cara: "triste", pose: "maos", cima: -0.5 }));
  }, { som: [[0.2, "passos"]] }),
  L23(35, 25, "e lhes entregou Jesus", (t, d) => pretorio([540, 700, 1.6], t, "tempestade") + multiplica("#5a5a88", 0.25) + clarao(540, 740, 800, 0.95) + feixe(540, 0, 540, 1400, 90, 330, 0.45) + preso(540, 1480, lerp(3.05, 3.25, ease(t / d)), t, { olhar: 0, cima: [[0, -0.2], [0.9, 0.5]], cara: [[0, "reza"], [0.7, "sereno"]] }), { tr: "funde" }),
  L23(35, 25, "para que fizessem com ele o que quisessem.", PIL15("entregou-o para ser crucificado."), { tr: "funde", pausa: 1.1, som: [[0.5, "passos"], [1.4, "coro"]] }),
];
