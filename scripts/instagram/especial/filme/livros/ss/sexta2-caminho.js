// inclui: sexta2-pecas.js
const FILHAS = [["mulher", { tunica: "#e8c9a4", manto: "#8f5f7a", veu: "#8f5f7a", faixa: "#6b4258" }], ["mulher2", {}], ["idosa", {}], ["mulher", { tunica: "#d8dcc0", manto: "#7f9a78", veu: "#7f9a78", faixa: "#566b50", pele: 3, cabelo: "#2a1a10" }]];
const filha = (i, x, y, s, t, o = {}) => P(FILHAS[i][0], x, y, s, t, { k: i * 1.9 + 1, cara: "triste", ...o, roupa: FILHAS[i][1] });
const cireneu2 = (x, y, s, t, o = {}) => simao(x, y, s, t, { mao: g(6, 0, 0.9, enxada2(1, 12)), pose: "leva", ...o });
// um fardo cinzento, o peso que cada um carrega
const fardo = (s = 1, o = 1) => g(0, 0, s, `<g opacity="${cl(o).toFixed(2)}"><path d="M-62 34 Q-84 -22 -40 -52 Q6 -78 48 -46 Q86 -12 62 34 Q0 56 -62 34Z" fill="#4a4038"/><path d="M-40 -52 Q6 -78 48 -46 Q10 -34 -40 -52Z" fill="#7d7166"/><path d="M-66 -4 Q0 22 74 -8 M-6 -66 Q-14 0 6 46" stroke="#2a221c" stroke-width="7" fill="none"/></g>`);

const planos = comPausas([
  V2("Jo 19,17", "Carregando a sua cruz,", (t, d) => {
    const x = 640 + t * 26, c = [lerp(520, 570, t / d), 800, lerp(1.02, 1.09, t / d)];
    return viela(c, t, "tarde") + cam(c, vulto(P("mulher", 90, 1140, 1.5, t, { pose: "ora", k: 3 }) + P("idoso", 985, 1140, 1.5, t, { dir: -1, pose: "maos", k: 6 }) + P("homem", -250, 1140, 1.5, t, { pose: "maos", k: 2 }) + P("mulher", 1320, 1140, 1.5, t, { dir: -1, pose: "ora", k: 5 }), "#8f5f5c") + clarao(x, 800, 620, 0.85) + comCruz2(x, 1225, 2.05, t, { cara: "triste", olhar: 0.3, cima: -0.2 }));
  }, { musica: "caminho", tr: "funde", som: [[0.2, "passos"], [1.1, "vento"]] }),
  V2("Jo 19,17", "ele saiu para o lugar chamado Calvário,", (t, d) => {
    const x = 330 + t * 62, c = [lerp(500, 590, t / d), 790, 1.03];
    return saida2(c, t) + cam(c, sold(2, x + 270, 1186, 1.35, t, { anda: "anda", olhar: -0.2 }) + clarao(x, 960, 420, 0.8) + comCruz2(x, 1200, 1.4, t, { cara: "triste" }) + sold(1, x - 400, 1192, 1.35, t, { anda: "anda", olhar: 0.3 }));
  }, { som: [[0.1, "passos"], [1.5, "passos"]] }),
  V2("Jo 19,17", "em hebraico Gólgota,", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 440, 940, 1.35], [d, 540, 790, 1.02]]), x = lerp(150, 230, u), y = lerp(1160, 1118, u);
    return calvario(c, t, "tarde", { luz: [540, 760, 760] }) + cam(c, jesusVulto(x, y, 0.62, t, { anda: "anda", pose: "segura", tomba: 6, cor: "#3a2438" }) + vulto(g(0, 0, 1, comMadeiro(x, y, 0.62, -5)) + sold(1, x + 130, y - 12, 0.6, t, { anda: "anda" }), "#3a2438")) + rajada(t, 3) + letras("Gólgota", 540, 440, 140, t, 0.15, "#fff0d0");
  }, { tr: "funde", pausa: 0.9, som: [[0.3, "vento"]] }),

  V2("Is 53,7", "Será levado como uma ovelha ao matadouro,", profecia("isaias", (t, d) => {
    const x = 270 + t * 26;
    return [`<path d="M-600 960 Q400 920 900 860 Q1300 820 1900 880 V1400 H-600Z" fill="#9a8a6a"/>` + g(930, 880, 0.9, `<path d="M-160 20 Q-40 -120 60 -130 Q170 -120 260 20Z" fill="#7d6e54"/>`) + `<path d="M${n1(x + 200)} 830 Q${n1(x + 270)} 880 ${n1(x + 350)} 800" stroke="#5a4630" stroke-width="7" fill="none"/>` + P("pastor", x + 430, 985, 1.7, t, { anda: "anda", olhar: 0.4 }), clarao(x + 30, 860, 330, 0.85) + g(x, 965, 2.2, ovelha(t))];
  }, { abre: 1 }), { tr: "funde", som: [[0.1, "vento"]] }),
  V2("Is 53,7", "e como um cordeiro diante do tosquiador", profecia("isaias", (t, d) => [
    `<path d="M-600 1010 H1900 V1400 H-600Z" fill="#9a8a6a"/>` + P("pastor", 850, 1010, 2.1, t, { dir: -1, ajoelha: 1, cara: "sereno", pose: "oferece", olhar: 0.6, cima: -0.4, mao: g(8, -10, 1.1, `<path d="M0 0 L-64 -30 M0 0 L-66 ${n1(4 + 14 * Math.abs(S(t * 3)))}" stroke="#6a6a6a" stroke-width="12" stroke-linecap="round"/><circle cx="14" cy="6" r="13" fill="none" stroke="#6a6a6a" stroke-width="8"/>`) }),
    clarao(370, 850, 440, 0.8) + g(330, 1010, lerp(2.75, 2.9, t / d), ovelha(t * 0.5)),
  ])),
  V2("Is 53,7", "ficará mudo e não abrirá a boca.", (t, d) => viela([620, 740, 1.5], t, "tarde") + multiplica("#8a6a90", 0.3) + vulto(sold(1, 60, 1360, 2.7, t, { pose: "apontaAlto", fala: 1, olhar: 0.6 }) + P("homem", 1090, 1380, 2.7, t, { dir: -1, pose: "prega", k: 4 }), "#5a3f58") + clarao(570, 740, 780, 0.9) + comMadeiro(570, 1500, 3.1) + jesus2(570, 1500, lerp(3.1, 3.25, ease(t / d)), t, { pose: "segura", cara: "triste", olhar: [[0, 0.3], [1.2, 0]], cima: [[0, 0], [1.2, -0.35]] }), { tr: "luz", pausa: 1, som: [[0.1, "sombra"]] }),

  V2("Mc 15,21", "Um homem de Cirene,", (t, d) => {
    const x = 860 - t * 95, c = [540, 790, lerp(1.02, 1.06, t / d)];
    return LADEIRA(c, t, "tarde", { luz: [260, 520, 760] }) + cam(c, jesusVulto(230 + t * 26, 1120, 0.95, t, { anda: "anda", pose: "segura", tomba: 4, cor: "#6b4450" }) + vulto(comMadeiro(230 + t * 26, 1120, 0.95) + sold(1, 420 + t * 26, 1108, 0.9, t, { anda: "anda" }), "#6b4450") + cireneu2(x, 1230, 2.15, t, { dir: -1, anda: "anda", olhar: 0.5, cara: [[0, "sereno"], [1.2, "surpresa"]] }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  V2("Mc 15,21", "chamado Simão,", (t, d) => LADEIRA([620, 760, 1.5], t, "tarde", { luz: [300, 520, 700] }) + clarao(520, 720, 640, 0.6) + cireneu2(610, 1510, lerp(3.2, 3.35, t / d), t, { dir: -1, cara: "surpresa", olhar: [[0, 0.1], [0.8, 0.7]] }) + letras("Simão", 540, 400, 140, t, 0.1, OURO)),
  V2("Mc 15,21", "pai de Alexandre e de Rufo,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)], r = (x, tu, k, o) => P("menino2", x, 1240, 2.4, t, { k, cara: "feliz", ...o, roupa: { tunica: tu, manto: tu, pele: 2, cabelo: "#17100a", faixa: "#5a3a2a" } });
    return memoria(lavoura2(c, t) + cam(c, clarao(540, 860, 620, 0.5) + simao(540, 1210, 2.3, t, { pose: "acolhe2", cara: "feliz", olhar: S(t * 2) * 0.7, cima: -0.3 }) + r(270, "#c9583f", 2, { pose: "abraca", olhar: 0.7, cima: 0.6 }) + r(815, "#3f8fa0", 5, { dir: -1, pose: "abraca", olhar: 0.7, cima: 0.6 }))) + letras("Alexandre", 260, 420, 82, t, 0.15, "#fff") + letras("Rufo", 850, 420, 82, t, 0.75, "#fff");
  }, { tr: "luz" }),
  V2("Mc 15,21", "vinha do campo e passava por ali.", (t, d) => {
    const x = 420 + t * 90, c = [lerp(500, 570, t / d), 790, 1.04];
    return lavoura2(c, t) + cam(c, cireneu2(x, 1220, 2.1, t, { anda: "anda", cara: "sereno", olhar: 0.4 })) + bando(820 - t * 60, 420, t, 4, "#8a5a50");
  }, { tr: "funde", som: [[0.1, "passaros"]] }),
  V2("Mc 15,21", "Eles o obrigaram a carregar", (t, d) => {
    const u = sai(t / 0.6), c = [540, 790, lerp(1.04, 1.12, t / d)];
    return LADEIRA(c, t, "tarde", { luz: [820, 520, 700] }) + cam(c, vulto(vezes(4, (i) => P(["mulher", "homem", "idoso", "mulher"][i], [-330, -140, 1190, 1380][i], 1160, 1.6, t, { k: i * 2, pose: "maos", dir: i > 1 ? -1 : 1 })), "#6b4450") + simao(360, 1225, 2.3, t, { pose: [[0, "maos"], [0.4, "peito"]], cara: "surpresa", olhar: [[0, 0.7], [1, 0.3]] }) + sold(1, lerp(960, 760, u), 1225, 2.25, t, { dir: -1, pose: [[0, "leva"], [0.8, "aponta"]], fala: 1, olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  V2("Mc 15,21", "a cruz de Jesus.", (t, d) => {
    const u = ease(t / (d * 0.7)), x = 700 + t * 8, c = [lerp(480, 560, u), 800, lerp(1.16, 1.04, u)];
    return LADEIRA(c, t, "ouro", { luz: [700, 560, 900] }) + cam(c, clarao(x - 60, 850, 700, 0.85) + juntos2(x, 1215, 1.75, t, { anda: t > d * 0.55 ? 1 : 0, jesus: { olhar: [[0, 0.3], [0.8, -0.8]], cara: "sereno" }, simao: { cara: [[0, "surpresa"], [1, "sereno"]], olhar: 0.8 } }));
  }, { tr: "luz", pausa: 1, som: [[0.2, "coro"], [1.3, "passos"]] }),

  V2("Lc 23,27", "Uma grande multidão do povo o seguia,", (t, d) => {
    const c = chaves(t, [[0, 640, 840, 1.22], [d, 540, 790, 1.02]]), x = 640 + t * 24, y = 1085 - t * 9;
    return LADEIRA(c, t, "tarde", { luz: [860, 520, 800] }) + cam(c, clarao(x, y - 130, 330, 0.9) + juntos2(x, y, 0.82, t, {}) + sold(2, x + 150, y - 24, 0.8, t, { anda: "anda" }) + `<g transform="translate(${n1(t * 14)} 0)">${plateia(t, FILAS, { k: 3 })}</g>`);
  }, { tr: "funde", som: [[0.1, "passos"], [1.2, "passos"]] }),
  V2("Lc 23,27", "e também mulheres, que batiam no peito,", (t, d) => {
    const c = [lerp(480, 600, t / d), 790, 1.05], h = t * 26;
    return LADEIRA(c, t, "tarde", { luz: [900, 460, 700] }) + cam(c, filha(2, 120 + h, 1215, 2.05, t, { anda: "anda", pose: "batePeito", olhar: 0.5 }) + filha(1, -160 + h, 1225, 2, t, { anda: "anda", pose: "batePeito", olhar: 0.5 }) + filha(0, 450 + h, 1230, 2.2, t, { anda: "anda", pose: "batePeito", olhar: 0.5, lagrima: 1 }) + filha(3, 790 + h, 1225, 2.1, t, { anda: "anda", pose: "batePeito", olhar: 0.5, lagrima: 1 }) + P("idosa", 1120 + h, 1220, 2, t, { k: 9, cara: "triste", anda: "anda", pose: "batePeito", olhar: 0.5, roupa: { tunica: "#cdbfae", manto: "#8a6a5a", veu: "#cdb8a0" } }));
  }, { som: [[0.3, "sombra"]] }),
  V2("Lc 23,27", "chorando e lamentando por ele.", (t, d) => LADEIRA([560, 760, 1.4], t, "tarde", { luz: [820, 460, 700] }) + clarao(640, 620, 560, 0.5) + filha(3, 560, 1480, lerp(3, 3.15, t / d), t, { pose: "maoNoRosto", lagrima: 1, olhar: [[0, 0], [1.1, 0.6]], cima: [[0, -0.3], [1.1, 0.3]] }) + P("menina", 235, 1430, 3.3, t, { k: 3, cara: "triste", lagrima: 1, pose: "abraca", olhar: 0.5, cima: 0.5 }), { tr: "funde", som: [[0.2, "vento"]] }),
  V2("Lc 23,28", "Jesus, voltando-se para elas, disse:", (t, d) => {
    const v = t > 0.9, c = [540, 800, lerp(1.02, 1.12, ease(t / d))];
    return LADEIRA(c, t, "tarde", { luz: [700, 520, 900] }) + cam(c, clarao(730, 820, 640, 0.9) + simao(415, 1212, 1.6, t, { pose: "levanta", olhar: 0.7, cara: "triste" }) + comMadeiro(760, 1225, 1.95) + jesus2(760, 1225, 1.95, t, v ? { dir: -1, pose: [[0, "levanta"], [1, "acolhe2"]], cara: "triste", olhar: 0.7 } : { anda: 0, pose: "segura", cara: "triste", olhar: [[0, 0.4], [0.8, -0.7]] }) + filha(0, -60, 1250, 2, t, { pose: "noPeito", olhar: 0.7, cima: 0.2 }) + filha(1, 130, 1265, 2.05, t, { pose: "ora", olhar: 0.7, cima: 0.2 }));
  }, { tr: "funde", musica: "sereno" }),
  V2("Lc 23,28", "“Filhas de Jerusalém, não choreis por mim,", (t, d) => LADEIRA([700, 740, 1.5], t, "ouro", { luz: [600, 440, 900] }) + clarao(560, 700, 860, 0.95) + comMadeiro(600, 1500, 3.1) + jesus2(600, 1500, lerp(3.1, 3.28, ease(t / d)), t, { dir: -1, pose: [[0, "acolhe2"], [1.4, "noPeito"]], cara: "triste", fala: 1, olhar: 0.55, cima: -0.05 }), { tr: "funde", som: [[0.2, "coro"]] }),
  V2("Lc 23,28", "mas chorai por vós mesmas", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return LADEIRA(c, t, "ouro", { luz: [900, 460, 900] }) + cam(c, clarao(760, 800, 700, 0.6) + filha(2, 210, 1225, 2.25, t, { pose: "ora", olhar: 0.6, cima: 0.2 }) + filha(0, 540, 1235, 2.4, t, { pose: "noPeito", lagrima: 1, olhar: 0.6, cima: 0.2 }) + filha(1, 870, 1225, 2.25, t, { pose: "noPeito", olhar: 0.4, cima: 0.2 }) + filha(3, -110, 1230, 2.2, t, { pose: "ora", olhar: 0.6, cima: 0.2 }) + P("idosa", 1190, 1230, 2.1, t, { k: 9, cara: "triste", pose: "ora", dir: -1 }));
  }, { tr: "funde" }),
  V2("Lc 23,28", "e pelos vossos filhos.”", (t, d) => {
    const c = [540, 800, lerp(1.14, 1.04, t / d)];
    return LADEIRA(c, t, "ouro", { luz: [900, 460, 900] }) + cam(c, clarao(560, 900, 660, 0.7) + filha(3, 330, 1225, 2.35, t, { colo: { manta: "#f3e2c0", pele: PELE[3] }, olhar: 0.2, cima: -0.5 }) + filha(1, 800, 1225, 2.3, t, { dir: -1, pose: "abraca", olhar: 0.5, cima: -0.5 }) + P("menino2", 610, 1250, 2.35, t, { k: 4, cara: "triste", pose: "abraca", olhar: 0.4, cima: 0.5 }) + P("menina", 60, 1250, 2.3, t, { k: 7, cara: "triste", pose: "maos", olhar: 0.7, cima: 0.4 }) + P("menino", 1040, 1250, 2.3, t, { k: 2, dir: -1, cara: "triste", pose: "maos", olhar: 0.6, cima: 0.3 }) + filha(2, -190, 1225, 2.1, t, { pose: "noPeito", olhar: 0.6 }) + filha(0, 1290, 1225, 2.1, t, { dir: -1, pose: "noPeito", olhar: 0.6 }));
  }, { tr: "funde", pausa: 1.2 }),

  V2("Lc 23,33", "Quando chegaram ao lugar chamado Calvário,", (t, d) => {
    const u = t / d, c = [lerp(480, 560, u), 790, lerp(1.1, 1.02, u)], x = lerp(330, 540, u), y = lerp(1085, 1000, ease(u));
    return calvario(c, t, "tarde", { luz: [540, 680, 900] }) + cam(c, halo(x + 6, y - 226 * 0.95, 82 * 0.95) + vulto(simao(x - 290, y + 60, 0.92, t, { anda: "anda", pose: "levanta" }) + g(0, 0, 1, comMadeiro(x, y, 0.95, -5)) + P("jesus", x, y, 0.95, t, { anda: "anda", pose: "segura", tomba: 4, roupa: { aureola: 0 } }) + sold(2, x + 200, y + 10, 0.9, t, { anda: "anda" }) + sold(1, x - 460, y + 130, 0.92, t, { anda: "anda" }), "#3a2438")) + rajada(t, 4);
  }, { tr: "funde", som: [[0.2, "vento"], [1, "passos"]] }),
  V2("Lc 23,33", "ali o crucificaram,", (t, d) => {
    const u = ease(t / (d * 0.95)), c = [540, 800, lerp(1.02, 1.08, t / d)], k = lerp(-64, 0, u);
    return calvario([540, 940, 1.35], t, "tarde", { luz: [540, 480, 900], semCidade: 1 }) + cam(c, clarao(540, 460, 700, 0.7) + dama(0, 215, 1225, 2, t, { cara: "triste", pose: [[0, "maos"], [0.5, "noPeito"]], olhar: [[0, -0.5], [d * 0.9, 0.5]], cima: 0.7 }) + maria2(545, 1215, 2.1, t, { pose: "ora", olhar: [[0, -0.5], [d * 0.9, 0.1]], cima: 0.7 }) + joao2(860, 1225, 2.1, t, { pose: [[0, "maos"], [0.5, "noPeito"]], olhar: [[0, -0.6], [d * 0.9, -0.2]], cima: 0.7 }) + P("homem", -120, 1235, 2, t, { cara: "triste", pose: "maos", k: 3, olhar: 0.4, cima: 0.7 }) + P("idosa", 1190, 1235, 2, t, { cara: "triste", pose: "ora", k: 5, dir: -1, cima: 0.7 }) + sombraDaCruz(540, 1560, 1.15, k, 0.55)) + multiplica("#6a4a80", 0.25 * u);
  }, { tr: "funde", som: [[0.1, "sombra"]] }),
  V2("Lc 23,33", "e também os ladrões,", (t, d) => {
    const c = chaves(t, [[0, 540, 690, 1.35], [d, 540, 770, 1.02]]);
    return calvario(c, t, "tarde", { luz: [540, 560, 1000] }) + cam(c, raios(540, 520, 1000, t, 24, 0.18) + tres2(540, 1000, 1.05, t));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V2("Lc 23,33", "um à direita e outro à esquerda.", (t, d) => {
    const c = chaves(t, [[0, 300, 740, 1.4], [d * 0.3, 310, 740, 1.4], [d * 0.72, 770, 740, 1.4], [d, 780, 740, 1.4]]);
    return calvario(c, t, "tarde", { luz: [540, 560, 1000] }) + cam(c, tres2(540, 1000, 1.05, t) + vulto(P("mulher", 170, 1210, 0.95, t, { pose: "ora", inclina: 8 }) + P("homem", 930, 1210, 0.95, t, { dir: -1, pose: "noPeito", inclina: 8, k: 4 }), "#3a2438"));
  }, { pausa: 0.9 }),

  V2("Sl 21(22),17", "Eles traspassaram", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.08, t / d)];
    return noiteAntiga(c, t, { estrela: [700, 420] }) + cam(c, clarao(400, 860, 460, 0.45) + autor("davi", 400, 1225, 2.4, t, { pose: "maos", cara: "triste", olhar: 0.6, cima: 0.7 }) + g(480, 1010, 2, harpa(1), 6) + `<path d="M${n1(520 + S(t * 3) * 30)} 1000 l-40 30" stroke="${PELE[0]}" stroke-width="44" stroke-linecap="round"/>`);
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V2("Sl 21(22),17", "as minhas mãos e os meus pés.", (t, d) => {
    const u = ease((t - 0.2) / 1), X = 600, Y = 1000, s = 1.05, c = [540, 770, lerp(1.02, 1.08, t / d)], p = (x, y, q) => { const v = ease((t - q) / 0.5); return clarao(X + x * s, Y + y * s, 190 * v, 0.95 * v) + estrelinha(X + x * s, Y + y * s, 3 * v, t * 14, v); };
    return noiteAntiga(c, t, { semArvore: 1 }) + cam(c, clarao(X, 640, 640, 0.5 * u) + op(u, cruz2(X, Y, s, t, { mad: "#2a2550", pele: "#231c3c", cabelo: "#191430", tabua: "#5a5078" })) + p(-164, -442, 0.35) + p(164, -442, 0.65) + p(2, -100, 1.05) + autor("davi", 130, 1235, 1.75, t, { pose: "noPeito", cara: "triste", lagrima: 1, olhar: 0.7, cima: 0.8 }));
  }, { tr: "luz", pausa: 1, som: [[0.3, "coro"]] }),

  V2("Lc 23,34", "Jesus dizia:", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return calvario(c, t, "tarde", { luz: [540, 540, 900] }) + cam(c, cruz2(540, 975, 1, t, { cabeca: 9 }) + vulto(sold(1, 200, 1230, 1.6, t, { pose: "cruzados" }) + sold(2, 900, 1235, 1.6, t, { dir: -1, pose: "cochicha" }) + chefe(1, -60, 1235, 1.6, t, { pose: "aponta" }) + chefe(0, 1180, 1235, 1.6, t, { dir: -1, pose: "apontaAlto" }), "#3a2438"));
  }, { tr: "funde" }),
  V2("Lc 23,34", "“Pai, perdoa-lhes,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(680, 600, u), lerp(1.25, 1.55, u)];
    return calvario(c, t, "tarde", { luz: [540, 420, 1000], semCidade: 1 }) + cam(c, doAlto2(540, 1000, 0.3 + 0.6 * u, t) + cruz2(540, 1000, 1.1, t, { cabeca: lerp(9, 0, u), corAro: "#fff0c0" }));
  }, { musica: "gloria", tr: "luz", som: [[0.2, "coro"]] }),
  V2("Lc 23,34", "porque não sabem o que fazem.”", (t, d) => {
    const u = ease(t / d), c = chaves(t, [[0, 540, 620, 1.2], [d, 540, 830, 1.12]]);
    return calvario(c, t, "tarde", { luz: [540, 460, 1000] }) + cam(c, doAlto2(540, 1000, 0.9, t) + cruz2(540, 960, 0.92, t, { cabeca: 0, corAro: "#fff0c0" }) + clarao(540, 1080, 700 * u, 0.7 * u) + sold(1, 235, 1255, 1.85, t, { cara: "sereno", pose: "maos", olhar: 0.6, cima: -0.5, mao: g(0, 0, 0.55, pano2("#b5332f", "#8f2624")) }) + sold(3, 850, 1255, 1.85, t, { dir: -1, pose: "maos", olhar: [[0, 0.6], [d * 0.7, 0.5]], cima: [[0, -0.5], [d * 0.55, -0.4], [d * 0.9, 0.8]], cara: [[0, "serio"], [d * 0.7, "triste"]] }));
  }, { tr: "funde" }),
  calado("Lc 23,34", 4, (t, d) => {
    const c = chaves(t, [[0, 250, 780, 1.12], [d, 850, 780, 1.12]]), acende = (x) => ease((t - 0.2 - (x + 40) / 620) / 0.8), rosto = (x, f) => clarao(x, 780, 420 * acende(x), 0.95 * acende(x)) + f;
    return calvario([lerp(480, 620, ease(t / d)), 800, 1.25], t, "tarde", { luz: [540, 300, 1000], semCidade: 1 }) + multiplica("#7a5a90", 0.45) + cam(c, feixe(lerp(150, 950, ease(t / d)), -300, lerp(150, 950, ease(t / d)), 1300, 120, 420, 0.42) + [[-190, (x) => pessoa2(0, x, t, acende(x))], [90, (x) => sold(3, x, 1245, 2.3, t, { cara: "triste", lagrima: 1, pose: "noPeito", cima: 0.7, olhar: 0.2 })], [390, (x) => chefe(1, x, 1240, 2.2, t, { cara: "triste", pose: "maos", cima: 0.6 })], [680, (x) => pessoa2(1, x, t, acende(x))], [960, (x) => sold(1, x, 1245, 2.3, t, { cara: "triste", pose: "maos", cima: 0.7, dir: -1 })], [1230, (x) => pessoa2(2, x, t, acende(x))]].map(([x, f]) => rosto(x, f(x))).join(""));
  }, { som: [[0.6, "coro"]] }),

  V2("Is 53,12", "Ele carregou os pecados de muitos", profecia("isaias", (t, d) => {
    const jx = 830, vai = (i) => ease((t - 0.35 - i * 0.3) / 1.1), gente = [["homem", 170], ["idosa", 390], ["mulher2", 590]];
    return [`<path d="M-600 985 Q400 960 1900 985 V1400 H-600Z" fill="#9a8a6a"/>` + gente.map(([n, x], i) => P(n, x, 1000, 1.6, t, { k: i * 2, cara: "triste", pose: i % 2 ? "ora" : "maos", inclina: lerp(12, 0, vai(i)), olhar: 0.5, cima: lerp(-0.5, 0.5, vai(i)) })).join("") + gente.map(([, x], i) => g(lerp(x - 60, jx - 130 + i * 50, vai(i)), lerp(790, 640 - i * 30, vai(i)) - 270 * S(vai(i) * PI), 0.9 - 0.35 * vai(i), fardo(1, 1.15 - 0.9 * ease((vai(i) - 0.6) / 0.4)))).join(""), clarao(jx, 800, 480, 0.85) + comCruz2(jx, 1005, 1.55, t, { anda: 0, cara: "triste", olhar: -0.5 })];
  }, { abre: 1 }), { musica: "sereno", tr: "funde", som: [[0.3, "vento"]] }),
  V2("Is 53,12", "e rogou pelos que transgrediram a lei.", profecia("isaias", (t, d) => [
    `<path d="M-600 985 Q540 930 1900 985 V1400 H-600Z" fill="#9a8a6a"/>` + [["homem", 190, 1], ["mulher", 350, 1], ["pastor", 800, -1], ["idoso", 950, -1], ["homem2", -120, 1], ["idosa", 1240, -1]].map(([n, x, l], i) => P(n, x, 985 + (i % 2) * 14, 1.45, t, { k: i * 1.7, dir: l, ajoelha: 1, cara: i % 2 ? "reza" : "triste", pose: i % 2 ? "ora" : "noPeito", olhar: 0.4, cima: 0.6 })).join(""),
    clarao(575, 560, 620, 0.9) + raios(575, 540, 520 + 260 * ease(t / d), t, 24, 0.5) + cruz2(575, 990, 0.98, t, { cabeca: lerp(8, -4, ease(t / d)) }),
  ]), { pausa: 1.1, som: [[0.4, "coro"]] }),
]);
const pessoa2 = (i, x, t) => [P("homem", x, 1240, 2.2, t, { k: 3, cara: "triste", pose: "noPeito", olhar: 0.3, cima: 0.7 }), P("menino", x, 1255, 2.5, t, { k: 5, cara: "triste", pose: "ora", cima: 0.8 }), P("mulher2", x, 1240, 2.2, t, { k: 7, cara: "triste", lagrima: 1, pose: "ora", dir: -1, olhar: 0.3, cima: 0.7 })][i];
