// inclui: 7-pecas.js
const PAR = ["par1", "par0", "par2"];
// Jesus de um lado, os parentes do outro
const comParentes = (t, c, o = {}) => cam(c, clarao(230, 860, 400, 0.55) + J(265, 1235, 2.3, t, { pose: "maos", cara: "feliz", olhar: 0.7, ...(o.j ?? {}) }) + PAR.map((n, i) => quem(n, [590, 825, 1055][i], 1235 + (i % 2) * 18, 2.1, t, { dir: -1, pose: ["maos", "peito", "queixo"][i], cara: "surpresa", olhar: 0.7, ...(o.p ? o.p(i) : {}) })).join("") + (o.semAlas ? "" : ap("joao", -30, 1230, 2, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + ap("pedro", -260, 1230, 2, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + quem("mara", 1310, 1235, 2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 })));

const planos = [
  V7("a", 1, "Depois disso, Jesus andava pela Galileia,", (t, d) => {
    const u = t / d, c = vai(t, d, 480, 600, 1.05);
    return relva(c, t, "dia") + cam(c, g(980, 1015, 0.9, cidadezinha(0, 0, 0.8, "dia")), 0.7) + cam(c, `<path d="M-900 1200 Q500 1160 2200 1210 V1290 Q500 1250 -900 1290Z" fill="#e6d3a2" opacity=".8"/>` + ap("andre", lerp(-150, -10, u), 1215, 1.95, t, { anda: "anda", olhar: 0.6 }) + ap("pedro", lerp(80, 220, u), 1240, 2.05, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + J(lerp(420, 560, u), 1240, 2.35, t, { anda: "anda", pose: "oferece", cara: "riso", olhar: 0.6 }) + quem("rapaz", lerp(690, 830, u), 1262, 2.3, t, { anda: "anda", dir: 1, cara: "riso", olhar: -0.6, cima: 0.4 }) + ap("joao", lerp(-380, -240, u), 1220, 1.9, t, { anda: "anda", olhar: 0.6 }) + quem("rute", 1240, 1220, 2, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.6 })) + bando(140 + 400 * u, 430, t, 5, "#fff");
  }, { tr: "luz", som: [[0.2, "passaros"], [0.8, "passos"]] }),
  V7("a", 1, "porque não queria andar pela Judeia,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return campo(c, t, "tarde", { cidade: [720, 960, 0.85] }) + cam(c, clarao(260, 860, 420, 0.6) + J(280, 1240, 2.5, t, { pose: [[0, "maos"], [0.8, "peito"]], cara: "serio", olhar: 0.8, cima: 0.2 }) + ap("tiago", 20, 1230, 2.1, t, { pose: "queixo", cara: "triste", olhar: 0.8 }) + ap("filipe", -210, 1230, 2, t, { pose: "maos", cara: "surpresa", olhar: 0.8 }) + g(1240, 1235, 1.3, ovelha(t)));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V7("a", 1, "visto que os judeus procuravam matá-lo.", (t, d) => {
    const c = zum(t, d, 1.05, 1.14);
    return salaChefes(c, t, "noite") + cam(c, elenco(t, [["ch0", 250, 1235, 2.3, { pose: "maos", cara: "triste", fala: fala2(t, 0), olhar: 0.7 }], ["ch1", 560, 1225, 2.25, { pose: "queixo", cara: "triste", olhar: S(t * 2) * 0.6, dir: -1 }], ["ch3", 850, 1235, 2.3, { dir: -1, pose: "cochicha", cara: "triste", fala: fala2(t, 1), olhar: 0.7 }], ["ch2", -80, 1240, 2.15, { pose: "cruzados", cara: "triste", olhar: 0.7 }], ["mestre", 1160, 1240, 2.15, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }]])) + multiplica("#4a4a7a", 0.25);
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V7("a", 2, "Estava chegando a festa dos judeus", (t, d) => {
    const c = chaves(t, [[0, 440, 790, 1.04], [d, 600, 780, 1.1]]), u = ease((t - 0.2) / 1.1);
    return vila(c, t, "ouro") + cam(c, cabana(560, 1190, 1.45, t, { k: 1 }) + P("menina", 520, 1235, 1.7, t, { pose: "alegria", cara: "riso", cima: 0.6 }) + quem("dan", lerp(60, 180, u), 1250, 2.2, t, { anda: u < 0.98 ? "anda" : 0, pose: "leva7", cara: "riso", olhar: 0.7, mao: g(-60, 0, 1.1, ramo7(190, 2), -20) }) + quem("mara", 940, 1250, 2.15, t, { dir: -1, pose: "ergue", cara: "riso", olhar: 0.6, cima: 0.7, mao: g(-40, -10, 0.9, ramo7(160, 1), 10) }) + P("homem2", -200, 1240, 2, t, { pose: "leva7", cara: "riso", olhar: 0.7, mao: g(-60, 0, 1, ramo7(190, 3), -14) }) + P("idosa", 1290, 1240, 2, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.4, "risada"], [1.2, "batida"]] }),
  V7("a", 2, "chamada dos Tabernáculos.", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)], n = "noite";
    return ruaDaFesta(c, t, n, { cabanas: [[250, 1165, 1.12], [830, 1165, 1.12], [-330, 1175, 1.12], [1410, 1175, 1.12]], dentro: [P("mulher", -62, 0, 0.84, t, { pose: "peito", cara: "riso" }) + P("menino", 62, 8, 0.92, t, { pose: "alegria", cara: "riso" }), P("idoso", -62, 0, 0.84, t, { pose: "conta", cara: "riso", fala: 1 }) + P("menina2", 64, 8, 0.92, t, { dir: -1, pose: "ouvido", cara: "surpresa" }), P("homem2", 0, 0, 0.84, t, { pose: "maos", cara: "riso" }), P("mulher2", 0, 0, 0.78, t, { pose: "ora" })] }) + `<circle cx="540" cy="420" r="74" fill="#fdf3cf"/>` + clarao(540, 420, 420, 0.5) + poeira(t, 20);
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  V7("a", 3, "Os seus irmãos lhe disseram:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 600), u = sai(t / 0.8);
    return vila(c, t, "dia") + cam(c, clarao(230, 860, 400, 0.5) + J(250, 1235, 2.3, t, { pose: [[0, "maos"], [0.7, "peito"]], cara: "riso", olhar: 0.7 }) + PAR.map((n, i) => quem(n, lerp(900, 570, u) + i * 235, 1235 + (i % 2) * 18, 2.2, t, { dir: -1, anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : ["peito", "maos", "peito"][i], cara: "feliz", fala: i === 0 && t > 0.8 ? 1 : 0, olhar: 0.7 })).join("") + ap("joao", -40, 1230, 2, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("pedro", -270, 1230, 2, t, { pose: "peito", cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.1, "passos"]] }),
  V7("b", 3, "“Sai daqui e vai para a Judeia,", (t, d) => {
    const c = zum(t, d, 1.05, 1.14, 600);
    return vila(c, t, "dia") + comParentes(t, c, { p: (i) => (i === 0 ? { pose: "fala7", fala: 1, cara: "feliz", olhar: 0.7 } : i === 1 ? { cara: "feliz", pose: "maos" } : { cara: "feliz", pose: "peito" }) });
  }),
  V7("b", 3, "para que também os teus discípulos", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.06], [d, 660, 800, 1.06]]);
    return vila(c, t, "dia") + cam(c, elenco(t, [["tome", -260, 1230, 2, { pose: "maos" }], ["andre", -30, 1235, 2.1, { pose: "peito" }], ["pedro", 210, 1240, 2.2, { pose: "coca", cara: "surpresa" }], ["joao", 460, 1235, 2.2, { pose: "maos", cara: "feliz" }], ["tiago", 710, 1240, 2.2, { dir: -1, pose: "queixo", cara: "surpresa" }], ["filipe", 960, 1235, 2.15, { dir: -1, pose: "maos", cara: "feliz" }], ["mateus", 1210, 1230, 2.05, { dir: -1, pose: "peito" }], ["bartolomeu", 1430, 1230, 2, { dir: -1, pose: "maos" }]].map((q) => [...q.slice(0, 4), { olhar: S(t * 1.6 + q[1]) * 0.7, ...q[4] }])));
  }, { tr: "desliza" }),
  V7("b", 3, "vejam as obras que fazes.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.4) / 0.6);
    return vila(c, t, "ouro") + cam(c, clarao(700, 1000, 460 * u, 0.9) + alas(t, ["homem2", "rute", "eli", "mara"], 1230, 2, { cara: "riso" }) + J(320, 1235, 2.4, t, { pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.3 }) + quem("curado", 720, 1240 - Math.abs(S(t * 6)) * 34 * u, 2.25, t, { dir: -1, ajoelha: [[0.3, 1], [0.8, 0]], pose: [[0, "maos"], [0.8, "alegria"]], cara: [[0, "triste"], [0.7, "riso"]], olhar: 0.6, cima: 0.3 }) + g(960, 1235, 1.2, esteira7)) + faiscas(620, 860, t, 0.5, 18, 380);
  }, { tr: "luz", som: [[0.5, "coro"]] }),
  V7("b", 4, "Ninguém que deseja ser conhecido em público", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return mercado(c, t) + cam(c, quem("par0", 540, 1250, 2.5, t, { pose: [[0, "maos"], [0.5, "abre"]], cara: "riso", fala: 1, olhar: [[0, -0.6], [1.2, 0.6]] }) + P("menina", 170, 1270, 2.4, t, { pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.4 }) + P("menino", 930, 1270, 2.4, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.4 }) + alas(t, ["mulher2", "homem", "idosa", "homem2"], 1240, 2, { cara: "surpresa" }));
  }, { tr: "desliza", som: [[0.3, "risada"]] }),
  V7("b", 4, "faz coisa alguma em segredo.", (t, d) => {
    const c = zum(t, d, 1.08, 1.16, 560), e = S(t * 2.4);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 960, 420, 0.7) + quem("par2", 545, 1245, 2.6, t, { pose: "boca", cara: "surpresa", olhar: e * 0.8, cima: -0.2 }) + `<path d="M-600 200 H${n1(250 + e * 14)} Q${n1(330 + e * 20)} 760 ${n1(240 + e * 14)} 1330 H-600Z" fill="#8a4a5a"/><path d="M1700 200 H${n1(830 - e * 14)} Q${n1(750 - e * 20)} 760 ${n1(840 - e * 14)} 1330 H1700Z" fill="#8a4a5a"/>${vezes(5, (i) => `<path d="M${200 - i * 150} 200 V1330 M${880 + i * 150} 200 V1330" stroke="#6b3647" stroke-width="16"/>`)}`);
  }, { tr: "funde", som: [[0.3, "porta"]] }),
  V7("b", 4, "Já que fazes estas coisas,", (t, d) => vila([540, 740, 1.45], t, "dia") + quem("par2", -190, 1430, 2.75, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + quem("par0", 1285, 1430, 2.75, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 }) + quem("par1", 540, 1500, lerp(3.3, 3.5, t / d), t, { dir: -1, pose: "fala7", cara: "feliz", fala: 1, olhar: [[0, 0.7], [0.7, 0.3]] }), { tr: "funde" }),
  V7("b", 4, "mostra-te ao mundo.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), a = pop(t, 0.1, 0.4);
    return vila(c, t, "dia") + cam(c, quem("par1", 200, 1240, 2.3, t, { pose: "acena", cara: "riso", fala: 1, olhar: 0.5, cima: 0.4 }) + J(880, 1235, 2.35, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }) + ap("joao", 1160, 1230, 2, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.6 }) + quem("par0", -80, 1235, 2.05, t, { pose: "maos", cara: "riso", olhar: 0.6 }) + quem("par2", -310, 1235, 2, t, { pose: "peito", cara: "riso", olhar: 0.6 }) + ap("andre", 1390, 1230, 2, t, { dir: -1, pose: "maos", olhar: 0.6 })) + quadro(560, 410, 0.94 * a, "q7m", `<rect x="-300" y="-220" width="600" height="440" fill="#ffe3a0"/>${clarao(0, -60, 300, 0.9)}` + J(0, 190, 1.05, t, { pose: "acolhe", cara: "riso" }) + vezes(9, (i) => gentinha(-270 + i * 68, 216, 0.72, i * 3, t, { bracos: 1 })), -1);
  }),
  V7("a", 5, "Pois nem mesmo os seus irmãos acreditavam nele.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return vila(c, t, "tarde") + multiplica("#8a7a9a", 0.18) + cam(c, clarao(230, 860, 420, 0.6) + J(270, 1235, 2.3, t, { pose: "peito", cara: "triste", olhar: 0.7 }) + PAR.map((n, i) => quem(n, [590, 825, 1055][i], 1235 + (i % 2) * 18, 2.1, t, { dir: i === 1 ? -1 : 1, pose: ["maos", "queixo", "peito"][i], cara: ["triste", "surpresa", "triste"][i], olhar: i === 1 ? 0.2 : 0.4, cima: -0.2 })).join("") + ap("joao", -40, 1230, 2, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + ap("pedro", -270, 1230, 2, t, { pose: "queixo", cara: "triste", olhar: 0.7 }) + quem("mara", 1310, 1235, 2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V7("a", 6, "Jesus lhes disse:", (t, d) => {
    const c = zum(t, d, 1.05, 1.13, 480);
    return vila(c, t, "tarde") + comParentes(t, c, { j: { pose: [[0, "peito"], [0.4, "oferece"]], cara: "feliz", fala: [[0, 0], [0.4, 1]] }, p: () => ({ cara: "surpresa" }) });
  }),
  V7("b", 6, "“O meu tempo ainda não chegou,", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.06, u)];
    return cam(c, ceu("madrugada"), 0.08) + clarao(540, 1010, 900, 0.95) + raios(540, 1010, 1200, t, 28, 0.3) + `<circle cx="540" cy="${n1(lerp(1150, 1060, u))}" r="150" fill="#ffe9b0"/>` + cam(c, monte(1010, 60, 1.1, "#6b5a86"), 0.5) + cam(c, `<path d="M-1200 1130 Q540 1060 2300 1130 V2400 H-1200Z" fill="#4c4470"/>` + clarao(540, 900, 460, 0.7) + J(540, 1200, 2.3, t, { pose: "peito", cara: "feliz", fala: 1, olhar: 0, cima: 0.4 }) + g(-120, 1130, 1.1, oliveira(t, 2, OLIVA.noite)) + g(1220, 1130, 1.2, oliveira(t, 5, OLIVA.noite)));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  V7("b", 6, "mas o vosso tempo está sempre pronto.", (t, d) => {
    const c = vai(t, d, 460, 620, 1.05), u = t / d;
    return vila(c, t, "dia") + cam(c, PAR.map((n, i) => quem(n, [250, 520, 790][i], 1240 + (i % 2) * 16, 2.2, t, { dir: 1, pose: ["carrega", "leva7", "carrega"][i], cara: "riso", olhar: S(t * 2 + i) * 0.6 }) + g([250, 520, 790][i] + 8, 1085 - Math.abs(S(t * 4 + i)) * 8, 1.05, `<path d="M-58 46 Q-76 -30 -18 -52 H18 Q76 -30 58 46Z" fill="${["#b5894f", "#8f6cb8", "#5f8a9a"][i]}"/><path d="M-24 -50 Q0 -84 24 -50" stroke="#7d5230" stroke-width="10" fill="none"/>`)).join("") + g(1080 + 30 * u, 1240, 1.35, jumento(t)) + P("menina2", -20, 1255, 2.2, t, { pose: "alegria", cara: "riso", olhar: 0.6 }) + P("idoso", -260, 1235, 2, t, { pose: "acena", cara: "riso", olhar: 0.6 }));
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  V7("b", 7, "O mundo não pode odiar-vos,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return mercado(c, t) + cam(c, quem("par0", 380, 1240, 2.3, t, { pose: "abraco", cara: "riso", olhar: 0.7 }) + P("homem2", 640, 1245, 2.3, t, { dir: -1, pose: "abraco", cara: "riso", olhar: 0.7 }) + P("mulher2", 120, 1245, 2.15, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + quem("par1", 920, 1240, 2.2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + alas(t, ["idoso", "mulher", "homem", "idosa"], 1235, 2, { cara: "riso" }));
  }, { tr: "luz", som: [[0.4, "risada"]] }),
  V7("b", 7, "mas a mim ele odeia,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), u = ease(t / 1.2);
    return vila(c, t, "tarde") + multiplica("#5a5078", 0.4 * u) + cam(c, clarao(540, 860, 480, 0.85) + J(540, 1240, 2.55, t, { pose: "peito", cara: "triste", fala: 1, olhar: [[0, -0.6], [1, 0.6]] }) + elenco(t, [["moco", lerp(230, 140, u), 1235, 2.15, { dir: -1, pose: "cruzados", cara: "triste", olhar: 0.4, cima: -0.4 }], ["mestre", lerp(850, 950, u), 1235, 2.15, { pose: "nega", cara: "triste", olhar: 0.4, cima: -0.4 }], ["homem2", lerp(-60, -140, u), 1230, 2, { dir: -1, pose: "maos", cara: "triste", olhar: 0.4 }], ["mulher", lerp(1160, 1260, u), 1230, 2, { pose: "cruzados", cara: "triste", olhar: 0.4 }]]));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V7("b", 7, "porque eu dou testemunho", (t, d) => fala(t, d, (c) => vila(c, t, "tarde"), { luz: 0.8, j: { pose: "peito", cara: "serio", olhar: [[0, 0], [0.8, 0.4]] } })),
  V7("b", 7, "de que as suas obras são más.", (t, d) => {
    const c = zum(t, d, 1.04, 1.14), y = ease((t - 0.4) / 0.9);
    return mercado(c, t) + multiplica("#5a4a78", 0.4) + cam(c, `<rect x="250" y="1090" width="600" height="26" rx="8" fill="#8a5a34"/><path d="M300 1110 V1290 M800 1110 V1290" stroke="#6b4426" stroke-width="26"/>` + quem("moco", 215, 1240, 2.2, t, { pose: "maos", cara: "feliz", olhar: 0.8, cima: -0.6 }) + P("idosa", 880, 1240, 2.1, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7, cima: -0.4 }) + g(545, 1085, 1.35, `<path d="M0 0 V-190" stroke="#b5822a" stroke-width="14"/>${g(0, -186, 1, `<path d="M-120 0 H120" stroke="#b5822a" stroke-width="13" stroke-linecap="round"/><path d="M-118 0 l-34 70 h68Z M118 0 l-34 70 h68Z" fill="none" stroke="#b5822a" stroke-width="5"/><path d="M-160 70 Q-118 110 -76 70Z M76 70 Q118 110 160 70Z" fill="${OURO}"/><circle cx="-118" cy="58" r="20" fill="#8a8278"/>${vezes(4, (i) => `<circle cx="${100 + i * 12}" cy="${62 - (i % 2) * 10}" r="9" fill="#ffe28a"/>`)}`, -13 * y)}`) + alas(t, ["homem", "mulher", "homem2", "idoso"], 1235, 2, { cara: "triste" }));
  }, { tr: "funde", som: [[0.5, "sombra"]] }),
  V7("b", 8, "Subi vós a esta festa;", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 560);
    return campo(c, t, "tarde", { cidade: [560, 930, 0.7], semArvore: 1 }) + cam(c, clarao(230, 860, 420, 0.6) + J(240, 1240, 2.45, t, { pose: "aponta", cara: "feliz", fala: 1, olhar: 0.7 }) + PAR.map((n, i) => quem(n, [640, 860, 1080][i], 1240 + (i % 2) * 18, 2.1, t, { dir: -1, pose: ["maos", "peito", "maos"][i], cara: "surpresa", olhar: 0.7 })).join("") + ap("joao", -40, 1230, 2, t, { pose: "maos", olhar: 0.7 }) + ap("pedro", -270, 1230, 2, t, { pose: "peito", olhar: 0.7 }) + g(1350, 1240, 1.3, jumento(t)));
  }, { tr: "luz" }),
  V7("b", 8, "eu ainda não subo a esta festa,", (t, d) => fala(t, d, (c) => campo(c, t, "tarde"), { luz: 0.7, j: { pose: [[0, "peito"], [0.5, "maos"]], cara: "feliz", olhar: [[0, 0.5], [1, 0.2]] } })),
  V7("b", 8, "porque o meu tempo ainda não se cumpriu.”", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.1, 1.02, u)];
    return cam(c, ceu("madrugada"), 0.08) + cam(c, estrelas(t, 46, 600), 0.12) + clarao(700, 760, 900, 0.7 * u) + raios(700, 720, 1000, t, 24, 0.28 * u) + cam(c, monte(980, 60, 1.2, "#7a6a94"), 0.4) + cam(c, `<path d="M-1200 1130 Q300 1090 700 900 Q1000 1040 2300 1130 V2400 H-1200Z" fill="#544a76"/>` + g(700, 915, 0.8, cruz(1, "#5f4a5a", "#4a3848")) + clarao(300, 900, 400, 0.6) + J(300, 1235, 2.3, t, { pose: "peito", cara: "serio", fala: 1, olhar: 0.7, cima: 0.4 }) + ap("joao", 40, 1240, 2, t, { pose: "maos", cara: "surpresa", olhar: 0.6 }) + ap("andre", -190, 1240, 1.95, t, { pose: "maos", cara: "surpresa", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V7("a", 9, "Dito isso, ele ficou na Galileia.", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1.08, 1.01, u)];
    return relva(c, t, "tarde", { semArvore: 1 }) + cam(c, `<path d="M560 1500 Q700 1220 980 1120 T1500 1020 L1580 1030 Q1200 1140 1060 1200 Q860 1290 820 1500Z" fill="#e0cba0"/>` + [["par1", 860, 1.15], ["par0", 1010, 1.0], ["par2", 1140, 0.88]].map(([n, x, s], i) => quem(n, x + u * 60, 1168 - i * 26 - u * 10, s, t, { anda: "anda", cara: "feliz", olhar: 0.5, k: i })).join("") + g(1270 + u * 60, 1090, 0.62, jumento(t, 1)) + clarao(330, 860, 420, 0.7) + J(340, 1240, 2.4, t, { pose: "acena", cara: "feliz", olhar: 0.7 }) + ap("joao", 70, 1235, 2.05, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("pedro", -170, 1235, 2, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  V7("a", 10, "Mas depois que os seus irmãos subiram,", (t, d) => {
    const c = vai(t, d, 440, 640, 1.05), u = t / d;
    return campo(c, t, "ouro", { cidade: [700, 950, 0.95] }) + cam(c, [["idoso", -330], ["mulher", -120], ["menino", 40], ["par1", 260], ["par0", 480], ["par2", 700], ["menina", 880], ["homem2", 1080], ["mulher2", 1290]].map(([n, x], i) => quem(n, x + u * 90, 1225 + (i % 2) * 34, TIPOS[n]?.crianca ? 2.15 : 2.05, t, { anda: "anda", dir: 1, cara: "riso", fala: fala2(t, i) && i % 2 ? 1 : 0, olhar: 0.4, cima: 0.2, k: i * 1.7, ...(i % 3 === 0 ? { pose: "leva7", mao: g(0, -20, 0.62, feixeDeRamos, 8) } : {}) })).join(""));
  }, { tr: "luz", som: [[0.2, "passos"], [0.7, "risada"]] }),
  V7("a", 10, "ele também subiu à festa,", (t, d) => {
    const c = vai(t, d, 480, 580, 1.06), u = t / d;
    return campo(c, t, "noite", { cidade: [760, 950, 0.85], luz: 0.9 }) + `<circle cx="300" cy="400" r="68" fill="#fdf3cf"/>` + clarao(300, 400, 380, 0.45) + cam(c, clarao(lerp(420, 560, u), 900, 480, 0.75) + J(lerp(420, 560, u), 1240, 2.4, t, { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.2 }) + ap("joao", lerp(150, 290, u), 1235, 2.05, t, { anda: "anda", pose: "lampada", mao: g(0, 40, 0.7, lanterna(t, 1)), cara: "feliz", olhar: 0.6 }) + ap("pedro", lerp(-90, 50, u), 1245, 2.05, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + g(1180, 1130, 1.3, oliveira(t, 3, OLIVA.noite)));
  }, { tr: "funde", som: [[0.3, "passos"], [1, "vento"]], musica: "noite" }),
  V7("a", 10, "não abertamente, mas como que em segredo.", (t, d) => {
    const c = chaves(t, [[0, 470, 790, 1.05], [d, 610, 790, 1.12]]), u = t / d;
    return porta(c, t, "noite", { luz: 0.8 }) + cam(c, cabana(-240, 1130, 1.15, t, { k: 2, luz: 1, dentro: P("homem2", 0, 0, 0.84, t, { pose: "maos", cara: "dorme" }) }) + cabana(1330, 1130, 1.15, t, { k: 1, luz: 1, dentro: P("mulher", 0, 0, 0.84, t, { pose: "ora", cara: "reza" }) }) + clarao(lerp(300, 520, u), 900, 380, 0.6) + J(lerp(300, 520, u), 1230, 2.25, t, { anda: "anda", pose: "peito", cara: "feliz", olhar: 0.5 }) + ap("joao", lerp(60, 270, u), 1245, 1.95, t, { anda: "anda", pose: "boca", cara: "surpresa", olhar: S(t * 3) * 0.6 }));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  V7("a", 11, "Os judeus o procuravam no dia da festa", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.06], [d, 660, 790, 1.06]]);
    return atrioFesta(c, t, "dia") + cam(c, povo(t, 1090, 1130, 2, 0.8, 0.95, LADOS) + elenco(t, [["ch3", 230, 1240, 2.25, { pose: "coca", cara: "surpresa", olhar: S(t * 3) * 0.8, cima: 0.2 }], ["ch1", 560, 1245, 2.3, { pose: "queixo", cara: "surpresa", olhar: S(t * 2.4 + 2) * 0.8 }], ["ch0", 890, 1240, 2.25, { dir: -1, pose: "maos", cara: "surpresa", olhar: S(t * 2.8 + 1) * 0.8 }], ["mestre", -110, 1235, 2.1, { pose: "maos", cara: "surpresa", olhar: S(t * 2 + 4) * 0.8 }], ["ch2", 1220, 1235, 2.1, { dir: -1, pose: "queixo", cara: "surpresa", olhar: S(t * 2.2) * 0.8 }]]));
  }, { tr: "luz", som: [[0.2, "passos"]], musica: "caminho" }),
  V7("a", 11, "e diziam:", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return ruaDaFesta(c, t, "dia") + cam(c, quem("ch1", 300, 1245, 2.4, t, { pose: "fala7", cara: "surpresa", fala: 1, olhar: 0.7 }) + P("mulher2", 740, 1245, 2.35, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + P("menino2", 985, 1262, 2.3, t, { dir: -1, pose: "ombros", cara: "surpresa", olhar: 0.7 }) + alas(t, ["homem2", "ch3", "idoso", "mulher"], 1240, 2.05, { cara: "surpresa" }));
  }, { tr: "desliza" }),
  V7("b", 11, "“Onde está ele?”", (t, d) => ruaDaFesta([540, 740, 1.35], t, "dia", { cabanas: [[60, 1130, 1], [1040, 1130, 1]] }) + quem("ch3", -200, 1430, 2.7, t, { pose: "maos", cara: "surpresa", olhar: S(t * 3) * 0.8 }) + quem("ch0", 1290, 1430, 2.7, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: S(t * 3 + 1) * 0.8 }) + quem("ch1", 540, 1500, lerp(3.3, 3.5, t / d), t, { pose: "coca", cara: "surpresa", fala: 1, olhar: [[0, -0.8], [0.5, 0.8], [1, 0]] }), { som: [[0.2, "estouro"]] }),
  V7("a", 12, "E havia muito murmúrio a respeito dele", (t, d) => {
    const c = chaves(t, [[0, 430, 800, 1.1], [d, 650, 800, 1.1]]), l = [["idoso", -300, 1], ["mulher", -90, -1], ["dan", 150, 1], ["rute", 370, -1], ["noe", 640, 1], ["eli", 870, -1], ["homem", 1130, 1], ["idosa", 1350, -1]];
    return ruaDaFesta(c, t, "tarde") + cam(c, l.map(([n, x, e], i) => quem(n, x, 1240 + (i % 3) * 8, 2.15, t, { dir: e, pose: e > 0 ? "cochicha" : "ouvido", cara: "surpresa", fala: e > 0 ? fala2(t, i) : 0, olhar: 0.7, k: i * 2 })).join(""));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V7("a", 12, "no meio do povo.", (t, d) => {
    const c = [540, 790, lerp(1.12, 1, ease(t / d))];
    return atrioFesta(c, t, "tarde") + cam(c, povo(t, 1090, 1270, 4, 0.8, 1.25, LADOS)) + vezes(7, (i) => { const v = (t * 0.5 + i / 7) % 1; return g([120, 330, 560, 760, 960, -160, 1240][i], 1000 - v * 120, 0.32 * S(v * PI), balao(0, 0, 1, vezes(3, (j) => `<circle cx="${-60 + j * 60}" cy="-40" r="17" fill="#8a7a6a"/>`), i % 2)); });
  }, { som: [[0.2, "batida"]] }),
  V7("b", 12, "Uns diziam: “Ele é bom.”", (t, d) => {
    const c = zum(t, d, 1.05, 1.14);
    return ruaDaFesta(c, t, "ouro", { cabanas: [[40, 1130, 1], [1060, 1130, 1], [-420, 1140, 1.1], [1500, 1140, 1.1]] }) + cam(c, clarao(460, 900, 420, 0.5) + quem("curado", 440, 1245, 2.45, t, { pose: "peito", cara: "riso", fala: 1, olhar: 0.7 }) + g(560, 1215, 0.9, esteira7) + quem("rute", 770, 1245, 2.35, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + P("menina", 160, 1265, 2.35, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + alas(t, ["eli", "mulher", "homem2", "idosa"], 1240, 2.05, { cara: "riso" }));
  }, { tr: "luz" }),
  V7("b", 12, "Outros diziam: “Não é;", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return ruaDaFesta(c, t, "tarde", { cabanas: [[40, 1130, 1], [1060, 1130, 1], [-420, 1140, 1.1], [1500, 1140, 1.1]] }) + cam(c, quem("moco", 380, 1245, 2.45, t, { pose: "nega", cara: "triste", fala: 1, olhar: 0.7 }) + quem("noe", 730, 1245, 2.4, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }) + quem("mara", 110, 1245, 2.15, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + quem("mestre", 990, 1245, 2.15, t, { dir: -1, pose: "cruzados", cara: "triste", olhar: 0.7 }) + alas(t, ["homem", "idoso", "mulher2", "homem2"], 1240, 2, { cara: "surpresa" }));
  }, { tr: "desliza" }),
  V7("b", 12, "ao contrário, engana o povo.”", (t, d) => vila([540, 740, 1.4], t, "tarde") + quem("noe", -200, 1430, 2.7, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }) + quem("mara", 1290, 1430, 2.7, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.6 }) + quem("moco", 540, 1500, lerp(3.25, 3.45, t / d), t, { pose: [[0, "maos"], [0.5, "nega"]], cara: "triste", fala: 1, olhar: [[0, 0.6], [0.9, -0.6]] }), {}),
  V7("a", 13, "Ninguém, porém, ousava falar dele em público,", (t, d) => {
    const c = chaves(t, [[0, 620, 800, 1.08], [d, 460, 800, 1.08]]), calou = t > 1;
    return ruaDaFesta(c, t, "tarde") + cam(c, elenco(t, [["rute", 160, 1245, 2.25, { pose: [[0, "maos"], [0.9, "boca"]], cara: "surpresa", fala: calou ? 0 : 1, olhar: [[0, 0.6], [1, 0.8]] }], ["curado", 420, 1240, 2.25, { dir: -1, pose: [[0, "peito"], [1, "boca"]], cara: "surpresa", fala: calou ? 0 : fala2(t), olhar: [[0, 0.6], [1, -0.8]] }], ["ch3", lerp(1150, 860, sai(t / 1.5)), 1245, 2.35, { dir: -1, anda: t < 1.4 ? "anda" : 0, pose: t < 1.4 ? undefined : "maos", cara: "triste", olhar: 0.5 }], ["ch1", lerp(1400, 1110, sai(t / 1.5)), 1240, 2.2, { dir: -1, anda: t < 1.4 ? "anda" : 0, pose: t < 1.4 ? undefined : "cruzados", cara: "triste", olhar: 0.5 }], ["eli", -110, 1240, 2.1, { pose: "boca", cara: "surpresa", olhar: 0.8 }], ["mulher", -330, 1240, 2, { pose: "maos", cara: "triste", olhar: 0.8 }]]));
  }, { tr: "funde", som: [[0.4, "passos"]] }),
  V7("a", 13, "por medo dos judeus.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease(t / 1.4);
    return vila(c, t, "tarde", { casas: [-560, -240, 1290, 1600] }) + multiplica("#4a4270", 0.3) + cam(c, `<path d="M-300 1090 H1500 L1700 1500 H-600Z" fill="#241c38" opacity="${n1(3.4 * u) / 10}"/>` + g(560, 1190, 1.55, `<rect x="-170" y="-330" width="340" height="330" fill="#c2855c"/><path d="M-90 0 V-190 Q0 -270 90 -190 V0Z" fill="#3a2430"/><rect x="-186" y="-344" width="372" height="28" rx="8" fill="#a56a44"/>`) + P("mulher", 520, 1195, 1.62, t, { pose: "boca", cara: "surpresa", olhar: S(t * 2.2) * 0.8 }) + P("menino", 640, 1200, 1.6, t, { pose: "maos", cara: "surpresa", olhar: S(t * 2.2) * 0.8 }) + quem("dan", 140, 1245, 2.15, t, { dir: -1, pose: "cruzados", cara: "triste", olhar: 0.3, cima: -0.5 }) + quem("rute", 975, 1245, 2.15, t, { pose: "ora", cara: "triste", olhar: 0.3, cima: -0.5 }) + quem("eli", -140, 1240, 2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.3, cima: -0.4 }) + P("homem2", 1240, 1240, 2, t, { pose: "maos", cara: "triste", olhar: 0.3, cima: -0.4 }));
  }, { tr: "funde", som: [[0.3, "sombra"], [0.8, "porta"]] }),
];
