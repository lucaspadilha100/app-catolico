// inclui: 6-pecas.js
const escolhido6 = (q, x, y, s, t, o = {}) => clarao(x, y - 150 * s, 250 * s, 0.7) + at(q, x, y, s, t, { cara: "feliz", pose: "maos", olhar: 0.2, ...o });
const doisNomes6 = (a, b, na, nb, tam = 76) => (t, d) => {
  const c = zum(t, d, 1.02, 1.07);
  return casaDosIrmaos5([540, 740, 1.2], t) + cam(c, escolhido6(a, 285, 1330, 2.35, t, { pose: [[0, "maos"], [0.4, "noPeito"]], cara: "riso", olhar: 0.3 }) + escolhido6(b, 795, 1330, 2.35, t, { dir: -1, pose: [[0, "maos"], [d * 0.55, "noPeito"]], cara: [[0, "surpresa"], [d * 0.55, "riso"]], olhar: 0.3 })) + nome4(na, 280, 505, t, 0.05, tam) + nome4(nb, 800, 505, t, d * 0.3, tam);
};
const assembleia6 = (t, y, s, f = () => ({})) => todos4(t, [["vg1", -390, y, s], ["h1", -170, y + 14, s], ["grego2", 50, y, s], ["m2", 265, y + 14, s], ["h5", 815, y + 14, s], ["vh1", 1030, y, s], ["h3", 1250, y + 14, s], ["m4", 1465, y, s]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: ["maos", "queixo", "peito", "maos"][i % 4], cara: "feliz", olhar: 0.7, ...f(q, i, x) }));

const MAOS6 = [[-300, "andre", "procoro"], [40, "joao", "filipe"], [380, "pedro", "estevao"], [720, "tiago", "nicanor"], [1060, "mateus", "parmenas"], [1400, "tome", "timao"]];

const planos = [
  A6(1, 1, "Naqueles dias,", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return rua4(c, t, "madrugada", 0.4) + cam(c, clarao(860, 520, 560 * ease(t / d), 0.9) + at("m2", 150, 1240, 2, t, { pose: "carrega", mao: g(20, -10, 0.5, cestaDePao4()), anda: "anda", cara: "riso", olhar: 0.6 }) + at("h5", 900, 1235, 2.05, t, { dir: -1, pose: [[0, "maos"], [0.7, "acena"]], cara: "riso", olhar: 0.6 }) + at("c4", 470, 1290, 1.85, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: 0.6 }) + g(690, 1262, 0.95, pomba15(t)));
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passaros"]] }),
  A6(1, 1, "o número dos discípulos crescia.", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), u = t / d;
    return casaDosIrmaos5(c, t) + cam(c, todos4(t, [["h2", -330, 1020, 1.65], ["m5", -120, 1025, 1.65], ["grego1", 90, 1020, 1.65], ["h4", 300, 1025, 1.65], ["m1", 510, 1020, 1.65], ["h3", 720, 1025, 1.65], ["m3", 930, 1020, 1.65], ["mo1", 1140, 1025, 1.65], ["vh1", 1350, 1020, 1.65]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, cara: "riso", olhar: 0.6, pose: ["maos", "ora", "peito"][i % 3] })) + todos4(t, [["h1", 190 - (1 - u) * 90, 1260, 1.95], ["vg2", 420 - (1 - u) * 60, 1270, 1.95], ["grego2", 670 + (1 - u) * 60, 1260, 1.95], ["m4", 900 + (1 - u) * 90, 1270, 1.95]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, anda: "anda", cara: "riso", olhar: 0.6 })));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "risada"]] }),
  A6(2, 1, "Então os de língua grega", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return rua4([540, 740, 1.2], t, "dia") + cam(c, at("grego1", 300, 1310, 2.35, t, { pose: "cochicha", fala: 1, cara: "bravo", olhar: 0.7, inclina: 6 }) + at("grego2", 780, 1310, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.8, "cruzados"]], cara: "serio", olhar: 0.7 }) + g(545, 1300, 0.85, gato4(t)));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  A6(2, 1, "começaram a reclamar dos hebreus,", (t, d) => {
    const c = chaves(t, [[0, 520, 780, 1.1], [d, 660, 780, 1.06]]);
    return rua4(c, t, "dia") + cam(c, at("grego1", 130, 1245, 2.1, t, { pose: "cochicha", fala: 1, cara: "bravo", olhar: 0.7, inclina: 6 }) + at("grego2", 440, 1245, 2.1, t, { dir: -1, pose: [[0, "queixo"], [1, "cruzados"]], cara: "serio", olhar: [[0, 0.6], [1.2, -0.7]] }) + at("h4", 820, 1240, 2.05, t, { pose: [[0, "maos"], [0.5, "ombros4"]], cara: [[0, "feliz"], [0.4, "surpresa"]], olhar: -0.7 }) + at("m1", 1070, 1240, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + at("m3", -160, 1240, 2, t, { pose: "tapa", cara: "surpresa", olhar: 0.7 }));
  }),
  A6(3, 1, "porque as suas próprias viúvas eram deixadas de lado", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return distribuicao6([540, 740, 1.2], t) + cam(c, at("vg1", 240, 1340, 2.35, t, { ...comTigela6(), cara: "triste", olhar: 0.5, cima: -0.3 }) + at("vg2", 840, 1345, 2.3, t, { dir: -1, ...comTigela6(), cara: "triste", lagrima: 1, olhar: 0.4, cima: -0.4 }));
  }, { tr: "funde", musica: "sereno" }),
  A6(3, 1, "na ajuda de cada dia.", (t, d) => {
    const c = chaves(t, [[0, 380, 790, 1.06], [d, 660, 790, 1.06]]), k = 0.9;
    return distribuicao6(c, t) + cam(c, at("vh1", -60, 1180, 1.9, t, { ...comTigela6(1), cara: "riso", olhar: 0.4 }) + at("h1", 190, 1190, 2, t, { pose: [[0, "leva"], [k, "ombros4"]], cara: [[0, "feliz"], [k, "surpresa"]], olhar: 0.6, cima: -0.3 }) + g(430, 1200, 1.1, mesa(230, g(-60, -66, 0.95, cesto(t < k ? g(0, -40, 0.9, pao()) : "")))) + at("vg1", 740, 1200, 1.95, t, { dir: -1, ...comTigela6(), cara: "triste", olhar: 0.6 }) + at("vg2", 980, 1205, 1.95, t, { dir: -1, ...comTigela6(), cara: "triste", olhar: 0.6 }) + g(650, 1280, 0.9, pomba15(t, 1)));
  }, { som: [[0.9, "batida"]], pausa: 0.6, larga: [540, 840, 1] }),

  A6(4, 2, "Os doze apóstolos reuniram", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return casaDosIrmaos5(c, t) + cam(c, doze5(t, (i, q) => ({ pose: q === "pedro" ? [[0, "maos"], [0.5, "acolhe"]] : i % 2 ? "maos" : "noPeito", cara: i % 3 ? "feliz" : "sereno", olhar: 0.3 }), { y: 1240, s: 1.8 }));
  }, { tr: "luz", som: [[0.2, "passos"]] }),
  A6(4, 2, "todos os discípulos", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return casaDosIrmaos5(c, t) + cam(c, `<rect x="330" y="960" width="420" height="200" rx="16" fill="#8a5f3a"/><rect x="316" y="946" width="448" height="28" rx="12" fill="#b5824f"/>` + pedroAt(540, 960, 1.75, t, { pose: "acolhe", cara: "feliz", olhar: S(t * 2) * 0.6 }) + at("joao", 235, 1140, 1.7, t, { pose: "maos", cara: "feliz", olhar: 0.4 }) + at("tiago", 845, 1140, 1.7, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.4 }) + muitos4(t, [[1240, 1.25], [1370, 1.5], [1520, 1.8]], { bracos: 0.2, k: 31, frente: 0 }));
  }),
  A6(5, 2, "e disseram: “Não é justo que deixemos", (t, d) => casaDosIrmaos5([540, 740, 1.3], t) + pedroAt(540, lerp(1450, 1480, ease(t / d)), 2.9, t, { pose: [[0, "maos"], [0.8, "acolhe"]], cara: "sereno", fala: [[0, 0], [0.5, 1]], olhar: S(t * 1.7) * 0.4 }), { tr: "funde" }),
  A6(5, 2, "a palavra de Deus", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return casaDosIrmaos5([540, 740, 1.2], t) + clarao(540, 880, 620, 1) + raios(540, 880, 760, t, 26, 0.35) + cam(c, g(540, 1085, 1.1, mesa(300)) + g(540, 885, 1.3 * sai((t + 0.2) / 0.5), rolo(9)));
  }, { tr: "luz", som: [[0.1, "papel"], [0.4, "coro"]] }),
  A6(5, 2, "para servir às mesas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), b = S(t * 7) * 9;
    return imaginado(distribuicao6([540, 740, 1.1], t) + cam(c, pedroAt(540, 1210, 2.15, t, { pose: "equil6", cara: "surpresa", olhar: S(t * 5) * 0.8, cima: 0.3 }) + g(540 + b, 560, 0.8, cestaDePao4(), b * 0.8) + g(269, 795 - b * 1.4, 1.1, tigela6(1), -b) + g(811, 795 + b * 1.4, 1.1, tigela6(1), b) + g(540, 1240, 1.05, mesaPosta4(400, t)) + at("c1", 115, 1270, 1.8, t, { pose: "ora", cara: "riso", olhar: 0.7, cima: 0.6 }) + at("vh1", 985, 1265, 1.85, t, { dir: -1, pose: "tapa", cara: "surpresa", olhar: 0.7 })));
  }, { tr: "funde", som: [[0.4, "batida"], [1, "risada"]], larga: [540, 860, 1] }),
  A6(6, 3, "Portanto, irmãos,", (t, d) => {
    const c = zum(t, d, 1.05, 1);
    return casaDosIrmaos5(c, t) + cam(c, assembleia6(t, 1190, 1.85, (q, i) => ({ olhar: S(t * 1.6 + i) * 0.7, pose: [[0, "maos"], [0.5 + i * 0.12, ["queixo", "peito", "maos"][i % 3]]] })) + pedroAt(540, 1250, 2.15, t, { pose: [[0, "maos"], [0.5, "acolhe"]], fala: 1, cara: "feliz", olhar: S(t * 2) * 0.6 }));
  }, { tr: "funde" }),
  A6(6, 3, "escolhei entre vós sete homens de boa fama,", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return ceu("ouro") + clarao(540, 820, 1000, 0.8) + cam(c, `<path d="M-1200 1200 Q540 1130 2300 1200 V2400 H-1200Z" fill="#b9a86a"/>` + vezes(7, (i) => { const x = 105 + i * 145, y = 1210 + (i % 2) * 34, u = ease((t - 0.15 - i * 0.16) / 0.35); return op(u, clarao(x, y - 200, 190, 0.8) + vulto(at(SETE6[i], x, y, 1.25, t + i, { pose: ["maos", "noPeito"][i % 2] }), "#7a5a34")); }));
  }, { tr: "luz" }),
  A6(6, 3, "cheios do Espírito Santo", (t, d) => {
    const u = ease(t / 0.9), c = zum(t, d, 1.02, 1.08);
    return casaDosIrmaos5([540, 740, 1.1], t, 0.45) + doAlto(t, 540, u, 1.5) + pombaDeLuz(540, lerp(330, 460, u) + S(t * 2) * 8, 1.35, t) + cam(c, todos4(t, [["h1", 170, 1250, 2], ["vg1", 420, 1255, 1.95], ["h5", 670, 1250, 2], ["m2", 920, 1255, 1.95], ["h3", -90, 1245, 1.95], ["grego2", 1180, 1245, 1.95]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: i % 2 ? "ora" : "noPeito", cara: "riso", olhar: 0.3, cima: 0.8 })));
  }, { tr: "funde", som: [[0.2, "vento"], [0.6, "coro"]] }),
  A6(6, 3, "e de sabedoria,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return casaDentro([540, 740, 1.15], t) + cam(c, clarao(540, 1000, 520, 0.7) + at("h4", 520, 1290, 2.35, t, { pose: "lendo4", cara: "feliz", olhar: S(t * 2.4) * 0.5, cima: -0.2 }) + g(520, 1040, 0.76, rolo(9)) + at("mo2", 160, 1300, 2.1, t, { pose: "queixo", cara: "feliz", olhar: 0.7 }) + at("c2", 880, 1310, 2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.5 }));
  }, { tr: "funde", som: [[0.2, "papel"]] }),
  A6(6, 3, "e nós lhes daremos essa tarefa.", (t, d) => {
    const u = ease((t - 0.5) / 0.7), c = zum(t, d, 1.02, 1.08);
    return casaDosIrmaos5([540, 740, 1.2], t) + cam(c, clarao(540, 1000, 480, 0.7) + pedroAt(260, 1310, 2.35, t, { pose: [[0, "leva"], [1.2, "acolhe"]], fala: 1, cara: "feliz", olhar: 0.6 }) + vulto(at("filipe", 830, 1310, 2.25, t, { dir: -1, pose: "leva", olhar: 0.6 }), "#8a6a44") + g(lerp(430, 655, u), 1085 - 40 * S(u * PI), 0.9, cestaDePao4()));
  }),
  A6(7, 4, "Quanto a nós, vamos nos dedicar", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return casaDosIrmaos5([540, 740, 1.2], t) + cam(c, at("joao", 180, 1320, 2.25, t, { pose: "noPeito", cara: "sereno", olhar: 0.4 }) + at("tiago", 900, 1320, 2.25, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.4 }) + pedroAt(540, 1350, 2.5, t, { pose: [[0, "maos"], [0.6, "noPeito"]], fala: 1, cara: "feliz", olhar: S(t * 2) * 0.4 }));
  }, { tr: "funde" }),
  A6(7, 4, "sempre à oração", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease(t / 1.1);
    return casaDentro(c, t, { noite: 1 }) + doAlto(t, 540, u, 1.2) + cam(c, todos4(t, [["andre", -240, 1240, 1.95], ["joao", 60, 1250, 2], ["pedro", 330, 1260, 2.15], ["tiago", 640, 1250, 2], ["mateus", 910, 1250, 2], ["tome", 1190, 1240, 1.95]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, ajoelha: 1, pose: "ora", cara: i % 3 ? "reza" : "sereno", olhar: 0.2, cima: i % 3 ? 0 : 0.8 })));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "coro"]] }),
  A6(7, 4, "e ao ministério da palavra.”", (t, d) => {
    const c = zum(t, d, 1.05, 1);
    return galeria4(c, t, "dia") + cam(c, at("joao", 540, 1210, 2.15, t, { pose: [[0, "maos"], [0.4, "acolhe"]], fala: 1, cara: "riso", olhar: S(t * 2) * 0.7 }) + todos4(t, [["h2", 130, 1230, 1.95], ["m3", 950, 1230, 1.95], ["v2", -120, 1220, 1.9], ["grego2", 1200, 1220, 1.9]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: ["queixo", "ora", "maos", "peito"][i], cara: "riso", olhar: 0.7 })) + todos4(t, [["c4", 330, 1320, 1.85], ["c1", 750, 1320, 1.85]], (q, i) => ({ dir: i ? -1 : 1, ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.7 })));
  }, { tr: "funde", pausa: 0.5 }),

  A6(8, 5, "Todos gostaram da proposta.", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return casaDosIrmaos5(c, t) + cam(c, assembleia6(t, 1190, 1.9, (q, i) => ({ cara: "riso", inclina: 8 * Math.max(0, S(t * 5 - i * 0.6)), pose: [[0, "maos"], [0.4 + i * 0.1, ["ora", "ergue", "noPeito", "peito"][i % 4]]] })) + at("vg2", 540, 1250, 2.05, t, { pose: [[0, "maos"], [0.6, "ora"]], cara: "riso", olhar: 0.2, cima: 0.4 }) + todos4(t, [["c3", 330, 1325, 1.8], ["c2", 760, 1325, 1.8]], (q, i) => ({ dir: i ? -1 : 1, pose: "alegria", cara: "riso" })));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "risada"]] }),
  A6(8, 5, "Escolheram Estêvão,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return casaDosIrmaos5([540, 740, 1.3], t) + clarao(540, 860, 780, 0.7) + cam(c, at("estevao", 540, 1430, 2.75, t, { pose: [[0, "maos"], [0.7, "noPeito"]], cara: [[0, "sereno"], [0.7, "feliz"]], olhar: [[0, -0.3], [0.7, 0.1]] })) + nome4("Estêvão", 540, 440, t, 0.4, 124);
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  A6(8, 5, "homem cheio de fé e do Espírito Santo,", (t, d) => {
    const u = ease((t - 0.5) / 1), c = zum(t, d, 1.02, 1.08);
    return casaDosIrmaos5([540, 740, 1.2], t, 0.4) + doAlto(t, 540, u, 1.3) + pombaDeLuz(540, lerp(320, 440, u) + S(t * 2) * 8, 1.2 * u, t) + cam(c, brasa(540, 1050, 0.9, t, u) + at("estevao", 540, 1330, 2.4, t, { ajoelha: 1, pose: "ora", cara: [[0, "reza"], [1.1, "feliz"]], olhar: 0, cima: [[0, 0], [1.1, 0.8]] }));
  }, { tr: "funde", som: [[0.6, "vento"]] }),
  A6(9, 5, "e também Filipe, Prócoro,", doisNomes6("filipe", "procoro", "Filipe", "Prócoro"), { tr: "funde", musica: "caminho" }),
  A6(9, 5, "Nicanor, Timon,", doisNomes6("nicanor", "timao", "Nicanor", "Timão"), { tr: "desliza" }),
  A6(9, 5, "Pármenas e Nicolau de Antioquia,", doisNomes6("parmenas", "nicolau", "Pármenas", "Nicolau"), { tr: "desliza" }),
  A6(9, 5, "um convertido ao judaísmo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), x = anda4(t, d, 300, 470);
    return moldura(cam(c, ceu("ouro"), 0.08) + cam(c, clarao(820, 560, 460, 0.8) + monte(900, 70, 0.9, "#b9a884") + g(860, 960, 0.85, cidade15("#f0dcb4", "#d6bd90")), 0.4) + cam(c, `<path d="M-1200 1060 Q540 990 2300 1060 V2400 H-1200Z" fill="#c9b878"/><path d="M-1200 1200 Q200 1180 760 1010 L860 1010 Q420 1270 -1200 1330Z" fill="#ecd9a8"/>` + at("nicolau", x, 1245, 2.3, t, { anda: "anda", pose: "leva", mao: g(0, 30, 0.8, cajado), cara: "riso", olhar: 0.6 }) + g(x - 330, 1262, 1.2, jumento(t, 1))), 0.6);
  }, { tr: "luz", som: [[0.2, "passos"]], pausa: 0.4 }),

  A6(10, 6, "Apresentaram os sete aos apóstolos,", (t, d) => {
    const c = chaves(t, [[0, 330, 780, 1.06], [d, 640, 780, 1.06]]);
    return casaDosIrmaos5(c, t) + cam(c, [["timao", -330, 1100, 1.6], ["procoro", -95, 1095, 1.6], ["nicanor", 140, 1100, 1.6], ["parmenas", 375, 1095, 1.6], ["nicolau", -215, 1250, 1.75], ["filipe", 22, 1255, 1.75], ["estevao", 262, 1255, 1.85]].map(([q, x, y, s], i) => at(q, x, y, s, t, { pose: i % 2 ? "maos" : "noPeito", cara: "feliz", olhar: 0.6 })).join("") + pedroAt(780, 1250, 2.1, t, { dir: -1, pose: [[0, "maos"], [0.8, "acolhe"]], cara: "riso", olhar: 0.6 }) + at("joao", 1050, 1240, 1.95, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }) + at("tiago", 1290, 1240, 1.95, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }));
  }, { tr: "funde", musica: "sereno", som: [[0.2, "passos"]] }),
  A6(10, 6, "e os apóstolos rezaram", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / 0.8);
    return casaDosIrmaos5([540, 740, 1.2], t, 0.35) + doAlto(t, 540, u, 1.2) + cam(c, at("joao", 160, 1310, 2.2, t, { pose: "ora", cara: "reza", olhar: 0.2 }) + at("tiago", 920, 1310, 2.2, t, { dir: -1, pose: "ora", cara: "reza", olhar: 0.2 }) + pedroAt(540, 1340, 2.45, t, { pose: "ergue", cara: "sereno", fala: 1, olhar: 0, cima: 0.8 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  A6(10, 6, "e puseram as mãos sobre eles.", (t, d) => {
    const c = zum(t, d, 1.08, 1), u = ease((t - 0.3) / 1);
    return casaDosIrmaos5(c, t, 0.4) + doAlto(t, 540, 1, 1.5) + pombaDeLuz(540, 380 + S(t * 2) * 8, 1.15 * u, t) + cam(c, MAOS6.map(([x, a]) => at(a, x, 1165, a === "pedro" ? 1.95 : 1.85, t, { pose: [[0, "maos"], [0.3, "impoe4"]], cara: "reza", olhar: 0.4 })).join("") + MAOS6.map(([x, , b]) => clarao(x + 176, 1060, 150 * u, 0.6) + at(b, x + 176, 1305, 1.5, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.2 })).join(""));
  }, { tr: "luz", musica: "gloria", som: [[0.4, "coro"]], pausa: 0.8, larga: [540, 860, 0.93] }),
];
