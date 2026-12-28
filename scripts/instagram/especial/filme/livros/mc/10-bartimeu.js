// inclui: 10-pecas.js
const GENTE = [["homem", { tunica: "#8fb05f", manto: "#b5653f", pele: 1 }], ["mulher2", {}], ["idoso", {}], ["mulher", {}], ["pastor", {}], ["homem2", {}], ["idosa", {}], ["homem", { tunica: "#7a9ad0", manto: "#e3b45a", turbante: "#f0e2c2", pele: 3 }]];
const gt = (i, x, y, s, t, o = {}) => P(GENTE[i % 8][0], x, y, s, t, { k: i * 1.9 + 1, cara: "feliz", ...o, roupa: GENTE[i % 8][1] });
const passando = (t, x, y, s, l, o = {}) => l.map((i, j) => gt(i, x + j * 165, y + (j % 2) * 22, s, t, { anda: "anda", cara: j % 2 ? "riso" : "feliz", olhar: 0.6, ...o })).join("");
const sentado = (x, y, s, t, o = {}) => bart(x, y, s, t, { ajoelha: 1, cara: "reza", ...o });
const pedraDele = (x, y) => g(x, y, 1.9, pedra(1.1));

const planos = [
  V10(1, 46, "Depois chegaram a Jericó.", (t, d) => {
    const x = lerp(120, 420, t / d), c = [540, 780, 1.02];
    return jerico(c, t, "dia", { porta: 900 }) + cam(c, juntos(t, x, 1195, 1.7, [["tiago", -380, 0], ["andre", -240, 24], ["pedro", -90, 0], ["jesus", 150, 10]]) + P("menino", x + 420, 1245, 1.9, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.7 })) + letreiro("Jericó", 540, 400, 170, t, 0.35);
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passos"], [1, "risada"]] }),
  V10(2, 46, "Quando Jesus saía de Jericó,", (t, d) => {
    const x = lerp(330, 640, t / d), c = [540, 790, 1.06];
    return jerico(c, t, "dia", { porta: 210 }) + cam(c, P("jesus", x, 1205, 2.35, t, { anda: "anda", cara: "feliz", olhar: [[0, 0.6], [0.9, -0.5]] }) + P("menina", x + 250, 1255, 2, t, { anda: "corre", cara: "riso", olhar: -0.6 }) + g(x - 260, 1255, 1.1, cabra(t, 1, { anda: 1 })));
  }, { tr: "funde", som: [[0.1, "passos"], [0.9, "passos"]] }),
  V10(2, 46, "com os seus discípulos e uma grande multidão,", (t, d) => {
    const x = 140 + 90 * t, c = chaves(t, [[0, 560, 800, 1.18], [d, 560, 780, 0.98]]);
    return jerico(c, t, "dia", { porta: -40 }) + cam(c, povo(t, 1040, 1110, 3, 0.95, 1.2, { de: () => -700, ate: 1800, bracos: 1, pula: 12, olhar: 0.7, boca: "a" }) + passando(t, x - 620, 1165, 1.6, [2, 3, 5, 1, 4, 0, 7, 6]) + juntos(t, x + 90, 1225, 1.8, [["filipe", -300, 0], ["joao", -140, 16], ["pedro", 40, 0], ["jesus", 300, 0]]) + P("menino2", x + 610, 1265, 2, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: -0.5 }));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.8, "passos"], [1.5, "risada"]] }),
  V10(2, 46, "Bartimeu, um cego, filho de Timeu,", (t, d) => jerico([540, 730, 1.4], t) + clarao(540, 720, 700, 0.45) + sentado(540, 1420, lerp(3.4, 3.65, t / d), t, { pose: "maos", cara: "reza", inclina: S(t * 1.6) * 5, cima: 0.2 }) + g(lerp(150, 330, t / d), 520 + S(t * 4) * 24, 1.2, borboleta(t, "#fff6d0")), { tr: "funde", som: [[0.3, "vento"]] }),
  V10(3, 46, "estava sentado à beira do caminho,", (t, d) => {
    const c = chaves(t, [[0, 330, 800, 1.3], [d, 540, 780, 1]]);
    return jerico(c, t) + cam(c, g(60, 1130, 1.9, arvore(t, 2)) + pedraDele(330, 1235) + sentado(330, 1215, 2.15, t, { pose: "maos", inclina: S(t * 1.8) * 5 }) + g(500, 1250, 1.1, cuia()) + g(700, 1260, 1.15, galinha(t, 1, { bica: 1 })) + g(1180, 1215, 1.3, vira(jumento(t)))) + folhasAoVento(t, 4);
  }, { som: [[0.8, "passaros"]] }),
  V10(3, 46, "pedindo esmola.", (t, d) => {
    const h = d * 0.5, u = cl((t - h + 0.35) / 0.35), c = [500, 790, 1.12], x = lerp(980, 720, sai(t / 0.6));
    return jerico(c, t) + cam(c, pedraDele(330, 1235) + sentado(330, 1215, 2.3, t, { pose: "esmola", fala: [[0, 1], [h, 0]], cara: [[0, "reza"], [h, "reza"]], cima: 0.4 }) + P("idosa", x, 1205, 2.1, t, { dir: -1, anda: t < 0.6 ? "anda" : 0, pose: t < 0.6 ? undefined : "estende", cara: "riso", olhar: 0.7, cima: -0.4 }) + g(575, 1010, 1.15, cuia(1, t > h ? 2 : 0)) + (u > 0 && u < 1 ? g(580, lerp(900, 985, u * u), 0.85, moeda(), 200 * u) : ""));
  }, { som: [[0.8, "batida"]] }),
  V10(4, 47, "Ao ouvir que era Jesus Nazareno que passava,", (t, d) => {
    const c = [540, 780, 1.05], h = d * 0.42;
    return jerico(c, t) + cam(c, passando(t, -420 + 130 * t, 1120, 1.45, [2, 7, 1, 5, 4, 3, 0, 6]) + pedraDele(330, 1245) + sentado(330, 1225, 2.35, t, { pose: [[0, "ouvido"], [h + 0.3, "maos"]], cara: "reza", inclina: [[0, 9], [h + 0.4, 0]], cima: 0.4 }) + P("menino", 640, 1260, 2.3, t, { dir: -1, pose: "boca", fala: 1, cara: "riso", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.8, "passos"], [1.5, "batida"]] }),
  V10(4, 47, "começou a gritar:", (t, d) => {
    const u = sai((t - 0.15) / 0.3);
    return jerico([540, 740, 1.4], t) + clarao(540, 780, 700, 0.5) + sentado(540, 1420, lerp(3.1, 3.45, u), t, { pose: [[0, "maos"], [0.15, "grita"]], fala: [[0, 0], [0.2, 2]], cara: "reza", cima: 0.6 }) + vezes(3, (i) => { const v = (t * 1.3 + i / 3) % 1; return `<path d="M${n1(750 + v * 210)} ${n1(930 - 60 * (0.4 + v))} Q${n1(800 + v * 250)} 930 ${n1(750 + v * 210)} ${n1(930 + 60 * (0.4 + v))}" stroke="#fff" stroke-width="${n1(17 * (1 - v))}" fill="none" stroke-linecap="round"/>`; }) + estouro(540, 760, t, 0.15, 420);
  }, { som: [[0.15, "estouro"]] }),
  V10(5, 47, "“Jesus, Filho de Davi,", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.1, t / d)];
    return jerico(c, t, "ouro") + cam(c, clarao(860, 780, 480, 0.8) + passando(t, 430 + 40 * t, 1090, 1.3, [2, 5, 1]) + P("jesus", 900 + 40 * t, 1130, 1.65, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + pedraDele(300, 1255) + sentado(300, 1235, 2.7, t, { pose: "alto", fala: 2, cara: "reza", cima: 0.6 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  V10(5, 47, "tem misericórdia de mim!”", (t, d) => jerico([540, 740, 1.45], t, "ouro") + clarao(540, 700, 760, 0.7) + sentado(540, 1430, lerp(3.4, 3.7, t / d), t, { pose: [[0, "alto"], [0.6, "ora"]], fala: 2, cara: "reza", cima: 0.6, inclina: S(t * 2.4) * 4 }), { som: [[0.6, "coro"]] }),
  V10(6, 48, "Muitos o repreendiam para que se calasse,", (t, d) => {
    const c = [540, 790, lerp(1, 1.1, t / d)];
    return jerico(c, t) + cam(c, [[0, 100, 1160], [2, 330, 1140], [7, 760, 1140], [3, 970, 1160], [4, -110, 1175], [6, 1180, 1175]].map(([i, x, y], j) => gt(i, x, y, 2, t, { dir: x < 540 ? 1 : -1, pose: j % 2 ? "nega" : "psiu", fala: j % 2 ? 1 : 0, cara: "serio", olhar: 0.8, cima: -0.5, tomba: 6 + S(t * 5 + j) * 3 })).join("") + pedraDele(540, 1270) + sentado(540, 1250, 2.15, t, { pose: [[0, "maos"], [0.5, "peito"]], cara: "reza", inclina: S(t * 3) * 6 }) + g(860, 1295, 1.15, galinha(t, 0, { bica: 1 })));
  }, { tr: "desliza", musica: "sereno", som: [[0.2, "sombra"], [1, "batida"], [1.8, "batida"]] }),
  V10(6, 48, "mas ele gritava cada vez mais:", (t, d) => {
    const k = 1 + 0.12 * Math.floor((t / d) * 3), p = salto(t % (d / 3), 0, 26, 0.3), c = [540, 790, 1.03 * k];
    return jerico(c, t) + cam(c, [[0, 60, 1160], [2, 270, 1140], [7, 820, 1140], [3, 1020, 1160]].map(([i, x, y], j) => gt(i, x, y, 1.95, t, { dir: x < 540 ? 1 : -1, pose: j % 2 ? "cobre" : "abre", cara: "surpresa", olhar: 0.6, tomba: -7 })).join("") + pedraDele(540, 1270) + sentado(540, 1250 + p, 2.45, t, { pose: "ergue", fala: 2, cara: "reza", cima: 0.7 })) + vezes(3, (i) => estouro(540, 800, t, (d / 3) * i, 380 + 90 * i)) + g(180, 1240 - 60 * Math.abs(S(t * 9)), 1.2, galinha(t, 0, { corre: 1, susto: 1 }));
  }, { som: [[0, "batida"], [0.7, "estouro"], [1.4, "estouro"]] }),
  V10(7, 48, "“Filho de Davi,", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, t / d)];
    return jerico(c, t, "ouro") + cam(c, povo(t, 1090, 1160, 2, 1, 1.2, { de: () => -640, ate: 1760, boca: "a", olhar: 0.2 }) + clarao(540, 820, 560, 0.7) + pedraDele(540, 1270) + bart(540, 1235, 2.7, t, { ajoelha: 1, pose: "ergue", fala: 2, cara: "reza", cima: 0.8 })) + bando(380 + 420 * t, 420 - 60 * t, t * 1.6, 7, "#33415c");
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  V10(7, 48, "tem misericórdia de mim!”", (t, d) => jerico([540, 720, 1.55], t, "ouro") + clarao(560, 700, 900, 0.85) + sentado(540, 1500, lerp(3.9, 4.2, t / d), t, { pose: "peito", fala: 1, cara: "reza", cima: 0.7, inclina: S(t * 2) * 4 }), { som: [[0.3, "coro"]] }),
  V10(8, 49, "Jesus parou e mandou chamá-lo.", (t, d) => {
    const h = 0.5, a = t < h, x = a ? lerp(560, 640, t / h) : 640, c = chaves(t, [[0, 600, 780, 1], [h, 600, 780, 1], [d, 620, 790, 1.14]]), q = t > h ? -7 * S(cl((t - h) / 0.4) * PI) : 0;
    return jerico(c, t) + cam(c, [[5, 190], [1, 20], [4, -160]].map(([i, X]) => gt(i, X + (a ? 60 * t : 30), 1170, 1.75, t, { anda: a ? "anda" : 0, pose: a ? undefined : "abre", cara: "surpresa", olhar: 0.7, tomba: q })).join("") + clarao(x, 840, 480, 0.6) + ap("andre", 400 + (a ? 80 * t : 40), 1200, 1.95, t, { anda: a ? "anda" : 0, pose: a ? undefined : "peito", cara: "surpresa", olhar: 0.7, tomba: q }) + P("jesus", x, 1210, 2.45, t, { dir: a ? 1 : -1, anda: a ? "anda" : 0, pose: a ? undefined : [[0, "parado"], [h + 0.5, "aponta"]], fala: [[0, 0], [h + 0.5, 1]], cara: "feliz", olhar: 0.7 }) + ap("pedro", 960, 1200, 2, t, { dir: -1, pose: a ? undefined : "maos", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.5, "batida"]] }),
  V10(9, 49, "Chamaram o cego, dizendo-lhe:", (t, d) => {
    const u = sai(t / 0.8), c = [540, 790, 1.05];
    return jerico(c, t) + cam(c, pedraDele(330, 1245) + sentado(330, 1225, 2.3, t, { pose: [[0, "peito"], [0.8, "ouvido"]], cara: "reza", cima: 0.4 }) + ap("andre", lerp(1300, 640, u), 1210, 2.15, t, { dir: -1, anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "oferece", fala: [[0, 0], [0.9, 1]], cara: "riso", olhar: 0.7, cima: -0.2 }) + gt(1, lerp(1600, 930, u), 1205, 2, t, { dir: -1, anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "maos", cara: "riso", olhar: 0.7 }) + P("menino2", lerp(-500, 90, u), 1260, 2, t, { anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "alegria", cara: "riso", olhar: 0.7 }));
  }, { som: [[0.1, "passos"], [0.9, "risada"]] }),
  V10(10, 49, "“Coragem, levanta-te,", (t, d) => jerico([540, 750, 1.35], t, "ouro") + clarao(400, 740, 700, 0.6) + sentado(300, 1430, 2.9, t, { pose: [[0, "maos"], [0.6, "peito"]], cara: "reza", cima: [[0, 0], [0.5, 0.6]], inclina: 5 }) + ap("andre", 790, 1470, 2.9, t, { dir: -1, pose: [[0, "oferece"], [0.7, "ergue"]], fala: 1, cara: "riso", olhar: 0.7, cima: -0.2 }), { tr: "funde", musica: "gloria", som: [[0.6, "batida"]] }),
  V10(10, 49, "ele te chama.”", (t, d) => {
    const c = chaves(t, [[0, 660, 790, 1.24], [d, 540, 780, 1.02]]);
    return jerico(c, t, "ouro") + cam(c, povo(t, 1060, 1110, 2, 0.9, 1.1, { de: (y) => -640, ate: 1760, bracos: 1, olhar: 0 }) + clarao(800, 780, 620, 0.95) + raios(800, 780, 800, t, 22, 0.4) + P("jesus", 800, 1195, 2.45, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }) + pedraDele(230, 1245) + sentado(230, 1225, 2.1, t, { pose: "ora", cara: "reza", cima: 0.4 }));
  }, { som: [[0.2, "coro"]] }),
  V10(11, 50, "Ele largou a capa,", (t, d) => {
    const u = cl((t - 0.3) / 0.8), c = [540, 780, 1.08];
    return jerico(c, t, "ouro") + cam(c, pedraDele(430, 1245) + (u > 0 ? "" : "") + bart(430, 1220, 2.5, t, { semCapa: u > 0, ajoelha: 1 - ease(u * 1.4), pose: [[0, "peito"], [0.3, "abre"]], cara: "reza", cima: 0.4 }) + (u > 0 ? g(lerp(560, 830, sai(u)), lerp(1130, 1235, u * u) - 330 * S(u * PI) * u, lerp(1.6, 1.35, u), capaDele(t), 160 * u * (1 - u) * 2) : "") + g(150, 1285, 1.1, cuia(1, 2)));
  }, { tr: "desliza", som: [[0.3, "estouro"], [1.1, "batida"]] }),
  V10(11, 50, "deu um salto", (t, d) => {
    const u = cl((t - 0.15) / (d * 0.75)), p = S(u * PI), c = [540, lerp(790, 690, p), 1.04];
    return jerico(c, t, "ouro") + cam(c, povo(t, 1080, 1130, 2, 1, 1.15, { de: () => -640, ate: 1760, bracos: 1, boca: "a", pula: 14 }) + `<ellipse cx="540" cy="1215" rx="${n1(110 - 50 * p)}" ry="16" fill="#000" opacity=".2"/>` + bart(540, 1210 - 340 * p, 2.3, t, { semCapa: 1, pose: "alegria", cara: "reza", cima: 0.6, voa: p > 0.05 ? 1 : 0, tomba: S(t * 6) * 5 }) + g(850, 1240, 1.3, capaDele(t)) + g(200, 1270 - 80 * p, 1.2, galinha(t, 0, { corre: 1, susto: 1 }))) + poeirao(540, 1210, t, 0.1, 9, 1.2);
  }, { som: [[0.15, "estouro"], [0.5, "risada"]] }),
  V10(11, 50, "e foi até Jesus.", (t, d) => {
    const u = sai(t / (d * 0.85)), x = lerp(80, 500, u), c = [540, 790, 1.06];
    return jerico(c, t, "ouro") + cam(c, clarao(850, 820, 560, 0.85) + P("jesus", 860, 1200, 2.4, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }) + ap("andre", x - 190, 1200, 1.95, t, { anda: u < 0.97 ? "anda" : 0, pose: "daMao", cara: "riso", olhar: 0.7 }) + bart(x, 1225, 2.25, t, { semCapa: 1, anda: u < 0.97 ? "corre" : 0, pose: "estende", cara: "reza", cima: 0.3 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.7, "passos"]] }),
  V10(12, 51, "Jesus lhe perguntou: “Que queres que eu te faça?”", (t, d) => jerico([540, 740, lerp(1.35, 1.48, t / d)], t, "ouro") + clarao(600, 730, 860, 0.8) + bart(140, 1560, 2.7, t, { semCapa: 1, pose: "ora", cara: "reza", cima: 0.6 }) + P("jesus", 640, 1500, 3.4, t, { dir: -1, pose: [[0, "maos"], [1.3, "peito"]], fala: [[0, 0], [1.1, 1]], cara: "feliz", olhar: 0.65, cima: -0.3, inclina: [[0, 0], [1.2, 6]] }), { tr: "funde" }),
  V10(13, 51, "O cego respondeu: “Mestre,", (t, d) => jerico([540, 730, 1.5], t, "ouro") + clarao(760, 720, 760, 0.7) + bart(500, 1470, lerp(3.4, 3.7, t / d), t, { semCapa: 1, pose: [[0, "maos"], [0.8, "peito"]], fala: [[0, 0], [0.9, 1]], cara: "reza", cima: 0.5, inclina: S(t * 2) * 4 })),
  V10(13, 51, "que eu possa ver.”", (t, d) => {
    const c = [540, 790, 1.12];
    return jerico(c, t, "ouro") + cam(c, clarao(760, 820, 640, 0.9) + P("jesus", 790, 1200, 2.5, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: -0.2 }) + bart(370, 1225, 2.45, t, { semCapa: 1, pose: [[0, "peito"], [0.3, "nosOlhos2"], [1.2, "ora"]], fala: 1, cara: "reza", cima: 0.6 }));
  }, { som: [[0.5, "coro"]] }),
  V10(14, 52, "Jesus lhe disse: “Vai, a tua fé te salvou.”", (t, d) => {
    const u = ease((t - 0.9) / 0.9), c = chaves(t, [[0, 560, 790, 1.06], [d, 560, 790, 1.2]]);
    return jerico(c, t, "ouro") + cam(c, clarao(560, 820, 800, 0.8 + 0.2 * u) + raios(560, 780, 1000 * u, t, 24, 0.55) + P("jesus", 770, 1200, 2.55, t, { dir: -1, pose: [[0, "maos"], [0.9, "alto"]], fala: 1, cara: "riso", olhar: 0.7, cima: -0.2 }) + bart(340, 1225, 2.4, t, { semCapa: 1, pose: "ora", cara: "reza", cima: 0.7 }));
  }, { tr: "luz", som: [[1, "coro"]] }),
  V10(15, 52, "No mesmo instante ele passou a ver,", (t, d) => {
    const u = ease((t - 0.35) / 1.1), v = 26 * (1 - ease((t - 0.7) / 1));
    return borrao("vista10", v, jerico([540, 770, 1.2], t, "ouro") + clarao(540, 740, 900, 1) + ap("pedro", 60, 1290, 2.1, t, { pose: "abre", cara: "riso", olhar: 0.7 }) + gt(1, 1030, 1290, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + P("jesus", 540, 1440, 3.1, t, { pose: "maos", cara: "riso", olhar: 0, cima: 0 })) + (u < 1 ? palpebras(u) : "");
  }, { tr: "funde", som: [[0.4, "coro"], [1.4, "passaros"]] }),
  V10(16, 52, "e foi seguindo Jesus", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)];
    return jerico(c, t, "ouro") + cam(c, povo(t, 1080, 1130, 2, 1, 1.15, { de: () => -640, ate: 1760, bracos: 1, boca: "a", pula: 16 }) + clarao(780, 800, 600, 0.9) + P("jesus", 800 + 30 * t, 1200, 2.3, t, { anda: "anda", cara: "riso", olhar: [[0, -0.7], [d * 0.6, -0.7], [d, 0.4]] }) + bart(310 + 30 * t, 1220, 2.2, t, { semCapa: 1, anda: "corre", pose: "alegria", cara: "riso", olhar: S(t * 5) * 0.9, cima: 0.3 }) + P("menino", 40 + 30 * t, 1262, 2, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.2, "risada"], [0.7, "passos"]] }),
  V10(16, 52, "pelo caminho.", (t, d) => {
    const x = 60 + t * 80, c = [x + 260, naLadeira(x) - 370, 1], l = [["idosa", -500, 1.5], ["filipe", -370, 1.55], ["mulher", -230, 1.5], ["andre", -90, 1.6], ["pedro", 60, 1.6]];
    return ladeira(c, t, "ouro", clarao(x + 800, naLadeira(x + 800) - 300, 900, 0.9) + g(1230, naLadeira(1230) + 60, 1, cidade(0, 0, 1.05, 1)) + l.map(([n, dx, s], i) => (DOZE[n] ? ap : P)(n, x + dx, naLadeira(x + dx) + 8, s, t, { anda: "anda", cara: "riso", olhar: 0.6, cima: 0.4 })).join("") + bart(x + 260, naLadeira(x + 260) + 8, 1.8, t, { semCapa: 1, anda: "corre", pose: "alegria", cara: "riso", olhar: S(t * 4) * 0.8, cima: 0.6 }) + P("jesus", x + 520, naLadeira(x + 520) + 8, 1.85, t, { anda: "anda", cara: "riso", olhar: [[0, -0.6], [1, 0.6]], cima: 0.3 })) + bando(120 + 120 * t, 400, t, 5, "#fff");
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "coro"]] }),
];
