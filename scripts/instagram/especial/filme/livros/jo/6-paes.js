// inclui: 6-pecas.js
const doisPeixes = (y = -84) => g(-34, y, 0.85, peixe(), -14) + g(44, y - 4, 0.85, peixe(1, "#e0905a"), 12);
const daqueleRapaz = (s = 1, o = {}) => cesto((o.sem ? "" : doisPeixes(-92)) + g(0, -38, 0.76, cinco(1)), s);
const sobras = (k = 0, s = 1) => cesto(vezes(11, (i) => g(-72 + (i % 6) * 29, -32 - Math.floor(i / 6) * 24, 0.7, pedaco(1, (sem(i + k) - 0.5) * 120))), s);
const doente = { roupa: { tunica: "#b9ad9c", manto: "#93867a", pele: 1 } };
const moedas = (n, x, y, s = 1) => g(x, y, s, vezes(n, (i) => g((i % 5 - 2) * 42 + (Math.floor(i / 5) % 2) * 20, -Math.floor(i / 5) * 16, 1, `<ellipse rx="26" ry="10" fill="#dfe3ea" stroke="#9aa2b2" stroke-width="4"/>`)));

const planos = [
  V6("a", 1, "Depois disso,", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 540, 700, 1.14], [d, 540, 780, 1]]);
    return mar(c, t, { ceu: "madrugada" }) + clarao(300, lerp(960, 860, u), 720, 0.95) + `<circle cx="300" cy="${n1(lerp(980, 880, u))}" r="80" fill="#ffe9b0"/>` + cam(c, `<rect x="-900" y="1010" width="2900" height="40" fill="#fff" opacity=".12"/>`) + cam(c, g(700, 1150 + S(t * 2) * 5, 1.5, gaivota(t, 0))) + bando(120 + 420 * t, 430, t, 5, "#6a4a5a");
  }, { tr: "luz", som: [[0.2, "agua"]], musica: "caminho" }),
  V6("a", 1, "Jesus passou para o outro lado do mar da Galileia,", (t, d) => {
    const c = vai(t, d, 480, 620, 1.04), x = lerp(330, 760, t / d);
    return mar(c, t, { barco: 1.75, x, atras: `<path d="M1280 1070 Q1500 960 2100 960 V1200 H1280Z" fill="#8fce72"/>`, gente: aBordo(t, [["andre", -170, { cara: "riso", olhar: 0.6, pose: "rema" }], ["pedro", 170, { cara: "riso", olhar: 0.7, pose: "aponta" }], ["jesus", 10, { cara: "feliz", pose: "peito", olhar: 0.6 }]]) }) + vezes(2, (i) => { const v = (t * 0.55 + i * 0.5) % 1; return g(150 + i * 620 + 170 * v, 1230 - 230 * S(PI * v), 1, peixe(1, i ? "#f0a95a" : "#7fd0c9"), -40 + 80 * v); });
  }, { som: [[0.2, "agua"], [1.4, "passaros"]] }),
  V6("a", 1, "que é o de Tiberíades.", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.12], [d, 540, 780, 1]]);
    return mar(c, t, { atras: g(620, 1090, 1.5, cidadezinha(0, 0, 1, "dia", 0, 2)) + `<path d="M-60 1100 Q500 1060 1700 1090 V1130 H-60Z" fill="#dcc58c"/>` }) + cam(c, g(170, 1190 + S(t * 2) * 8, 0.8, barco(t, ap("tiago", 40, -30, 1.1, t, { pose: "rema", olhar: 0.5 })), S(t * 2) * 3)) + letreiro("Tiberíades", 540, 470, 150, t, 0.2);
  }, { tr: "funde", som: [[0.2, "agua"]] }),
  V6("a", 2, "Uma grande multidão o seguia,", (t, d) => {
    const x = 330 + t * 110, c = [x + 200, 790, 1.03];
    return praia(c, t) + cam(c, povo(t, 1090, 1130, 2, 0.75, 0.9, { ...LADOS, pula: 12, olhar: 0.8 }) + P("idoso", x - 560, 1190, 1.7, t, { anda: "anda", olhar: 0.7 }) + P("mulher2", x - 390, 1215, 1.8, t, { anda: "anda", cara: "riso", olhar: 0.7 }) + quem("noe", x - 210, 1190, 1.8, t, { anda: "anda", cara: "feliz", olhar: 0.7 }) + P("menina", x - 60, 1245, 2, t, { anda: "corre", cara: "riso", olhar: 0.7 }) + g(x + 85, 1255, 1, cabra(t, 1, { anda: 1 })) + J(x + 300, 1215, 2.1, t, { anda: "anda", olhar: 0.6 }) + ap("filipe", x + 490, 1200, 1.85, t, { anda: "anda", olhar: 0.5 }) + ap("pedro", x + 660, 1210, 1.85, t, { anda: "anda", olhar: 0.5 }));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.9, "passos"]] }),
  V6("a", 2, "porque via os milagres", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return relva(c, t) + cam(c, alas(t, ["idosa", "menino2", "homem", "mulher"], 1200, 1.8, { cara: "surpresa" }) + elenco(t, [["rute", 200, 1210, 2, { pose: "aponta", cara: "surpresa", olhar: 0.7 }], ["menino", 400, 1260, 2.3, { pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.4 }], ["eli", 910, 1210, 2, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.6 }]]) + P("homem2", 660, 1215 + salto(t, 0.5, 120, 0.5) + salto(t, 1.1, 90, 0.45), 2.1, t, { pose: "alegria", cara: "riso", cima: 0.4 }) + g(lerp(560, 330, ease((t - 0.4) / 0.6)), lerp(1080, 960, ease((t - 0.4) / 0.6)), 1.1, `<path d="M0 -130 V130 M-34 -130 H34" stroke="#7d5230" stroke-width="16" stroke-linecap="round"/>`, -200 * ease((t - 0.4) / 0.7)));
  }, { som: [[0.6, "risada"]] }),
  V6("a", 2, "que ele fazia nos doentes.", (t, d) => {
    const h = 0.7, u = ease((t - h) / 0.6), c = zum(t, d, 1.04, 1.16);
    return relva(c, t) + cam(c, clarao(560, 960, 300 + 420 * u, 0.4 + 0.5 * u) + alas(t, ["mulher2", "homem", "idoso", "menina2"]) + P("idosa", 940, 1210, 1.9, t, { dir: -1, pose: "ora", cara: [[0, "triste"], [h + 0.3, "riso"]], olhar: 0.7 }) + J(330, 1220, 2.4, t, { pose: [[0, "oferece"], [h + 0.4, "abre"]], olhar: 0.7, cima: [[0, -0.6], [h + 0.6, 0]] }) + `<path d="M500 1245 H830" stroke="#c98f4f" stroke-width="26" stroke-linecap="round"/>` + P("homem", 660, 1230, 2.05, t, { ...doente, dir: -1, ajoelha: [[0, 1], [h, 1], [h + 0.5, 0]], pose: [[0, "oferece"], [h + 0.5, "alegria"]], cara: [[0, "triste"], [h + 0.2, "surpresa"], [h + 0.7, "riso"]], olhar: 0.7, cima: 0.5 }) + faiscas(640, 960, t, h, 14, 260));
  }, { som: [[0.7, "coro"]] }),
  V6("a", 3, "Jesus subiu a um monte", (t, d) => {
    const u = ease(t / d), q = (v) => [lerp(-60, 760, v), lerp(1290, 900, v)], c = [lerp(480, 600, u), lerp(860, 760, u), 1.06], l = [["jesus", 0, 2], ["pedro", 0.2, 1.8], ["joao", 0.36, 1.75], ["filipe", 0.52, 1.75]];
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-60 + t * 14, 320, 1) + nuvem(760, 240, 0.8), 0.2) + cam(c, `<rect x="-900" y="960" width="2900" height="400" fill="#4aa9d8"/>` + reflexos(t, 975, 1100), 0.5) + cam(c, `<path d="M-1200 1420 L-300 1330 Q300 1190 700 940 Q960 780 1300 760 Q1800 760 2300 900 V2400 H-1200Z" fill="#7fc065"/><path d="M-1200 1450 L-300 1360 Q300 1220 700 970 L820 1010 Q400 1270 -260 1420Z" fill="#f0dca6"/>` + g(1010, 800, 1.2, arvore(t, 1)) + g(1400, 790, 1.4, arvore(t, 3)) + vezes(8, (i) => g(620 + i * 130, 1150 + (i % 3) * 60, 0.8, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))) + l.slice().reverse().map(([n, a, s]) => { const [x, y] = q(u * 0.75 + 0.3 - a * 0.62); return quem(n, x, y + 24, s, t, { anda: "anda", tomba: 6, olhar: 0.5, cima: 0.3 }); }).join(""));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passaros"]] }),
  V6("a", 3, "e ali se sentou com os seus discípulos.", (t, d) => {
    const c = zum(t, d, 1.1, 1), q = (i) => 0.2 + i * 0.13, aj = (i) => [[q(i), 0], [q(i) + 0.35, 1]];
    return relva(c, t) + cam(c, g(540, 1200, 1.3, pedra()) + clarao(540, 860, 480, 0.5) + ap("tiago", -220, 1215, 1.85, t, { ajoelha: 1, olhar: 0.6 }) + ap("tadeu", 1290, 1215, 1.85, t, { dir: -1, ajoelha: 1, olhar: 0.6 }) + [["andre", 40, 1225, 1], ["joao", 225, 1265, 2], ["filipe", 860, 1265, 3], ["pedro", 1040, 1225, 4]].map(([n, x, y, i]) => ap(n, x, y, 1.95, t, { dir: x < 540 ? 1 : -1, ajoelha: aj(i), pose: "maos", cara: "riso", olhar: 0.7, cima: 0.3 })).join("") + J(540, 1140, 2.2, t, { ajoelha: aj(0), pose: [[0, "maos"], [0.9, "acolhe"]], cara: "riso", olhar: [[0.8, 0], [1.3, -0.6], [2, 0.6]] }) + g(700, 1290, 0.8, cabra(t, 2, { come: 1 })));
  }, { som: [[0.6, "sombra"]] }),
  V6("a", 4, "Estava perto a Páscoa,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(720, 790, u), 1.04];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 100, 900), 0.12) + clarao(760, 440, 520, 0.5) + `<circle cx="760" cy="440" r="118" fill="#fdf3cf"/><circle cx="726" cy="410" r="20" fill="#efe0b0"/><circle cx="800" cy="480" r="15" fill="#efe0b0"/>` + cam(c, monte(960, 60, 0.8, "#24355f") + monte(1080, 30, 2.6, "#2c4468") + `<path d="M-1200 1150 H2300 V2400 H-1200Z" fill="#33506e"/>` + g(150, 1160, 1.6, casa(230, 240, "#8a86ae", { luz: 0.9 })) + g(-300, 1150, 1.3, casa(230, 260, "#77739c", { luz: 0.6 })) + g(1290, 1150, 1.4, casa(230, 240, "#77739c", { luz: 0.8 })) + P("menino2", 720, 1235, 2.2, t, { dir: -1, pose: "abraco", cara: "riso", olhar: 0.6 }) + g(545, 1240 - Math.abs(S(t * 3)) * 8, 1.6, ovelha(t)) + vezes(8, (i) => g(380 + i * 95, 1300 + (i % 2) * 24, 0.8, flor(t, i, ["#c9c0ff", "#ffe6c0"][i % 2]))));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V6("a", 4, "a festa dos judeus.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 820);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 940, 640, 0.6) + alas(t, ["idosa", "homem2", "mulher2", "menino2"], 1190, 1.8, { cara: "riso" }) + elenco(t, [["rute", 160, 1200, 1.95, { pose: "maos", cara: "riso", olhar: 0.6 }], ["menina", 355, 1230, 2.1, { pose: "alegria", cara: "riso", olhar: 0.5 }], ["eli", 560, 1190, 2.1, { pose: [[0, "maos"], [0.4, "eleva"]], cara: "feliz", fala: 1, cima: 0.4 }], ["menino", 745, 1230, 2.1, { dir: -1, pose: "ora", cara: "surpresa", olhar: 0.6, cima: 0.6 }], ["dan", 930, 1200, 1.95, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 }]]) + g(560, lerp(1040, 500, ease((t - 0.4) / 0.4)), 1, azimo(0.85)) + toalha(1090) + [-300, -80, 150, 400, 730, 950, 1180, 1380].map((x, i) => g(x, 1084, 1, i % 3 === 1 ? lamparina(t + i) : chato(1))).join(""));
  }, { som: [[0.4, "coro"]] }),
  V6("a", 5, "Jesus levantou os olhos", (t, d) => relva([540, 740, 1.45], t, "ouro") + clarao(540, 720, 760, 0.55) + J(540, 1500, lerp(3.4, 3.6, t / d), t, { pose: "maos", olhar: [[0, -0.2], [0.7, 0.8]], cima: [[0, -1], [0.7, 0.3]], cara: [[0, "feliz"], [0.9, "surpresa"], [1.3, "feliz"]] }), { tr: "funde", som: [[0.6, "vento"]] }),
  V6("a", 5, "e, vendo que uma enorme multidão vinha até ele,", (t, d) => {
    const c = chaves(t, [[0, 300, 860, 1.4], [d * 0.8, 600, 790, 0.99]]), u = t / d;
    return relva(c, t, "ouro", { semArvore: 1 }) + cam(c, vezes(5, (r) => vezes(17, (j) => { const v = r / 4, s = 0.6 + v * 0.75, x = lerp(1900, 640, v * 0.35) + j * 78 * s - u * 260 * (0.6 + v * 0.7) - (r % 2) * 40 - 340; return x < 520 ? "" : gentinha(x, 985 + r * 52, s, j + r * 20, t, { pula: 14, bracos: (j + r) % 3 === 0, olhar: -0.7 }); })) + clarao(220, 900, 380, 0.6) + J(210, 1235, 2.1, t, { pose: [[0, "procura"], [d * 0.6, "abre"]], cara: [[0, "surpresa"], [d * 0.5, "riso"]], olhar: 0.8 }) + ap("filipe", 20, 1215, 1.9, t, { pose: "cobre", cara: "surpresa", olhar: 0.8 }) + ap("andre", -210, 1220, 1.85, t, { pose: "maos", cara: "surpresa", olhar: 0.8 }));
  }, { som: [[0.3, "passos"], [1.2, "passos"], [2, "passos"]] }),
  V6("a", 5, "disse a Filipe:", (t, d) => {
    const c = zum(t, d, 1.1, 1.2);
    return relva(c, t, "ouro") + cam(c, alas(t, ["tome", "menor", "mateus", "bartolomeu"], 1210, 1.85) + clarao(370, 850, 420, 0.5) + J(350, 1230, 2.5, t, { pose: [[0, "maos"], [0.3, "ombro"]], fala: [[0, 0], [0.5, 1]], olhar: 0.7 }) + ap("filipe", 740, 1235, 2.4, t, { dir: -1, pose: "peito", cara: [[0, "feliz"], [0.7, "surpresa"]], olhar: 0.7 }));
  }),
  V6("b", 5, "“Com que compraremos o pão", (t, d) => {
    const c = zum(t, d, 1, 1.08), b = S(t * 10) * 5;
    return vila(c, t, "ouro") + cam(c, `<path d="M380 1130 V840 M900 1130 V840" stroke="#7d5230" stroke-width="18"/><path d="M340 850 Q640 770 940 850 V900 H340Z" fill="#d9583c"/>${vezes(10, (i) => `<path d="M${340 + i * 60} 898 a30 30 0 0 0 60 0Z" fill="${i % 2 ? "#fff3da" : "#d9583c"}"/>`)}` + dono(1, 640, 1130, 1.9, t, { pose: "oferece", cara: "feliz", olhar: -0.6 }) + `<rect x="350" y="1040" width="580" height="120" rx="12" fill="#a56d3f"/>` + vezes(15, (i) => g(420 + (i % 7) * 73, 1030 - Math.floor(i / 7) * 34, 1.05, pao())) + ap("filipe", 150, 1230, 2.25, t, { pose: "oferece", cara: "surpresa", olhar: 0.7, cima: -0.2 }) + g(320, 1010 + b, 1.2, saco(0.9), b) );
  }, { tr: "desliza", som: [[0.4, "batida"]] }),
  V6("b", 5, "de que estes precisam para comer?”", (t, d) => {
    const c = chaves(t, [[0, 380, 800, 1.18], [d, 700, 800, 1.18]]);
    return relva(c, t, "ouro") + cam(c, povo(t, 1060, 1130, 3, 0.8, 1, { ...LADOS, boca: "t" }) + elenco(t, [["idosa", 60, 1210, 2, { pose: "ora", cara: "triste", olhar: 0.5 }], ["menino2", 270, 1260, 2.4, { pose: "barriga", cara: "triste", cima: 0.4 }], ["mulher", 490, 1220, 2.1, { pose: "carrega", cara: "triste", olhar: 0.4, colo: { acordado: 1 } }], ["homem2", 720, 1215, 2.1, { dir: -1, pose: "barriga", cara: "surpresa", olhar: 0.4 }], ["menina2", 920, 1260, 2.4, { dir: -1, pose: "barriga", cara: "triste", olhar: 0.5, cima: 0.4 }], ["idoso", 1120, 1215, 2, { dir: -1, pose: "peito", cara: "triste", olhar: 0.5 }], ["mulher2", 1330, 1215, 2, { dir: -1, pose: "maos", cara: "triste" }]]));
  }),
  V6("a", 6, "Mas Jesus dizia isso para pô-lo à prova,", (t, d) => {
    const c = zum(t, d, 1.05, 1.16);
    return relva(c, t, "ouro") + cam(c, alas(t, ["tome", "menor", "mateus", "bartolomeu"], 1210, 1.85) + ap("filipe", 730, 1240, 2.5, t, { pose: [[0, "coca"], [1.2, "queixo"]], cara: [[0, "surpresa"], [1.2, "serio"]], olhar: [[0, 0.5], [0.8, -0.3], [1.6, 0.6]], cima: 0.7 }) + pergunta(860, 560, 120, t, 0.3) + clarao(340, 860, 420, 0.55) + J(330, 1235, 2.55, t, { pose: "peito", cara: [[0, "feliz"], [0.6, "riso"]], olhar: 0.7, inclina: [[0, 0], [0.8, 6]] }));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  V6("a", 6, "pois ele bem sabia o que ia fazer.", (t, d) => {
    const u = ease((t - 0.3) / 0.6);
    return relva([540, 740, 1.5], t, "ouro") + clarao(540, 740, 900, 0.7) + J(540, 1510, lerp(3.3, 3.5, t / d), t, { pose: [[0, "peito"], [0.3, "mostra"]], cara: "riso", olhar: [[0, 0.5], [0.6, 0]], cima: [[0, 0.2], [0.8, -0.3]] }) + clarao(540, 1110, 380 * u, 0.95) + raios(540, 1110, 460 * u, t, 22, 0.5) + g(540, 1085, 1.35 * pop(t, 0.35), cinco(1));
  }, { som: [[0.4, "coro"]] }),
  V6("a", 7, "Filipe lhe respondeu:", (t, d) => {
    const c = zum(t, d, 1.1, 1.2);
    return relva(c, t, "ouro") + cam(c, alas(t, ["tome", "menor", "mateus", "bartolomeu"], 1210, 1.85) + J(780, 1235, 2.4, t, { dir: -1, pose: "maos", olhar: 0.7 }) + ap("filipe", 360, 1240, 2.5, t, { pose: [[0, "conta"], [0.7, "oferece"]], fala: [[0, 0], [0.4, 1]], cara: "surpresa", olhar: [[0, 0.1], [0.6, 0.7]], cima: [[0, -0.5], [0.6, 0]] }));
  }, { tr: "funde" }),
  V6("b", 7, "“Duzentos denários de pão não bastam", (t, d) => {
    const u = cl(t / (d * 0.7)), c = zum(t, d, 1, 1.07);
    return relva(c, t, "ouro") + cam(c, povo(t, 1050, 1110, 2, 0.75, 0.9, { ...LADOS, boca: "a", olhar: -0.2 }) + moedas(Math.floor(5 + 45 * u), 330, 1230, 1.35) + vezes(5, (i) => { const v = (t * 2 + i / 5) % 1; return u < 1 ? g(230 + i * 50, lerp(620, 1090, v), 1, `<ellipse rx="26" ry="14" fill="#dfe3ea" stroke="#9aa2b2" stroke-width="4"/>`, v * 300) : ""; }) + g(770, 1220, 1, vezes(Math.floor(3 + 15 * u), (i) => { const f = i < 7 ? 0 : i < 13 ? 1 : 2, k = [0, 7, 13][f]; return g((i - k) * 62 - 180 + f * 32, -f * 46, 1.05, pao()); })) + ap("filipe", 545, 1180, 1.95, t, { pose: [[0, "abre"], [d * 0.6, "nega"]], cara: "surpresa", olhar: S(t * 4) * 0.8, cima: -0.3 })) + letreiro("200", 540, 420, 200, t, 0.3);
  }, { tr: "sobe", som: [[0.2, "batida"], [0.7, "batida"], [1.2, "batida"]] }),
  V6("b", 7, "para que cada um receba um pequeno pedaço.”", (t, d) => {
    const c = zum(t, d, 1.12, 1), l = [["menino", 90, 1270, 2.4], ["idoso", 300, 1225, 2.05], ["menina", 500, 1275, 2.4], ["mulher2", 730, 1225, 2.05], ["menino2", 950, 1270, 2.4]];
    return relva(c, t, "ouro") + cam(c, povo(t, 1050, 1120, 3, 0.75, 0.95, { ...LADOS, bracos: 1, olhar: 0 }) + alas(t, ["homem", "idosa", "mulher", "homem2"], 1215, 1.9, { pose: "oferece" }) + l.map(([n, x, y, s], i) => { const q = 0.15 + i * 0.28, k = TIPOS[n].crianca ? 0.68 : 1; return P(n, x, y, s, t, { dir: 1, pose: "maos", cara: [[0, "feliz"], [q + 0.3, "surpresa"]], olhar: 0.3, cima: [[0, 0.2], [q + 0.2, -0.8]], k: i * 2 }) + g(x, y - 150 * s * k, 0.5 * pop(t, q, 0.3), pedaco(1)); }).join(""));
  }, { som: [[0.3, "batida"], [0.9, "batida"], [1.6, "risada"]] }),
  V6("a", 8, "Um dos seus discípulos, André,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = sai(t / 0.9);
    return relva(c, t, "ouro") + cam(c, alas(t, ["tiago", "tome", "menor", "mateus"], 1210, 1.8) + ap("filipe", 160, 1205, 1.9, t, { pose: "peito", cara: "surpresa", olhar: 0.7 }) + J(900, 1220, 2.1, t, { dir: -1, pose: "maos", olhar: 0.7 }) + ap("andre", lerp(-60, 510, u), 1240, 2.4, t, { anda: u < 0.97 ? "corre" : 0, pose: u < 0.97 ? undefined : "acena", cara: "riso", olhar: 0.6 })) + letreiro("André", 540, 420, 150, t, 0.7);
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  V6("a", 8, "irmão de Simão Pedro, lhe disse:", (t, d) => {
    const c = zum(t, d, 1.16, 1.26);
    return relva(c, t, "ouro") + cam(c, alas(t, ["tiago", "tome", "menor", "mateus"], 1210, 1.8) + ap("pedro", 690, 1240, 2.4, t, { dir: -1, pose: "abraco", cara: "riso", olhar: 0.6 }) + ap("andre", 420, 1240, 2.4, t, { pose: [[0, "abraco"], [d * 0.55, "aponta"]], cara: "riso", fala: [[0, 0], [d * 0.5, 1]], olhar: [[0, 0.7], [d * 0.55, 0.3]] }));
  }, { som: [[0.4, "risada"]] }),
  V6("b", 9, "“Aqui está um rapaz", (t, d) => {
    const c = zum(t, d, 1, 1.12), u = sai((t - 0.1) / 0.7);
    return relva(c, t, "ouro") + cam(c, povo(t, 1050, 1110, 2, 0.8, 0.95, { ...LADOS }) + alas(t, ["mulher", "menina2", "homem", "idosa"]) + ap("andre", 240, 1215, 2.15, t, { pose: "leva", cara: "riso", olhar: 0.6, cima: -0.2, fala: 1 }) + quem("rapaz", lerp(1250, 620, u), 1260, 3, t, { dir: -1, anda: u < 0.96 ? "corre" : 0, pose: "carrega", cara: [[0, "feliz"], [0.9, "riso"]], olhar: [[0, 0.6], [1, 0]], cima: 0.2 }) + g(lerp(1250, 620, u) - 10, 1135, 0.95, daqueleRapaz()));
  }, { som: [[0.1, "passos"], [0.8, "estouro"]] }),
  V6("b", 9, "que tem cinco pães de cevada e dois peixes.", (t, d) => {
    const c = zum(t, d, 1, 1.05, 540, 800);
    return relva([540, 700, 1.7], t, "ouro") + clarao(540, 900, 720, 0.7) + cam(c, quem("rapaz", 540, 1330, 4.1, t, { pose: "abre", cara: "riso", olhar: S(t * 2) * 0.4, cima: -0.4 }) + g(540, 1160, 2.1, cesto("")) + [0, 1, 2, 3, 4].map((i) => { const q = 0.35 + i * 0.22, v = cl((t - q) / 0.25); return t < q ? "" : g(540 + (i - 2) * 82, lerp(560, 1080 - (i % 2) * 26, v * v), 1.45, pao(), (i - 2) * 7); }).join("") + [0, 1].map((i) => { const q = 1.6 + i * 0.35, v = cl((t - q) / 0.25); return t < q ? "" : g(lerp(i ? 1010 : 70, 430 + i * 220, v), 985 - 330 * S(v * PI) , 1.6, peixe(1, i ? "#e0905a" : "#7fa8c9"), i ? 14 : -14); }).join(""));
  }, { som: [[0.4, "batida"], [0.9, "batida"], [1.7, "batida"]] }),
  V6("c", 9, "Mas o que é isto para repartir entre tanta gente?”", (t, d) => {
    const c = chaves(t, [[0, 540, 940, 2.3], [d * 0.8, 540, 780, 0.99]]);
    return relva(c, t, "ouro", { semArvore: 1 }) + cam(c, povo(t, 960, 1130, 5, 0.62, 1.05, { ...LADOS, olhar: 0, pula: 8 }) + ap("andre", 370, 1215, 1.7, t, { pose: [[0, "maos"], [d * 0.4, "abre"]], cara: "surpresa", fala: 1, olhar: S(t * 4) * 0.8 }) + quem("rapaz", 560, 1235, 1.9, t, { pose: "carrega", cara: "surpresa", olhar: S(t * 3 + 1) * 0.7, cima: 0.2 }) + g(555, 1160, 0.6, daqueleRapaz()) + J(790, 1225, 1.85, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }));
  }, { som: [[0.6, "vento"]] }),
  V6("a", 10, "Jesus disse: “Fazei esse povo sentar-se.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return relva(c, t, "ouro") + cam(c, povo(t, 1040, 1110, 3, 0.75, 0.95, { ...LADOS, pula: 5 }) + clarao(540, 820, 560, 0.6) + ap("pedro", 170, 1225, 2, t, { pose: [[0, "maos"], [1.4, "acena"]], cara: "feliz", olhar: 0.7 }) + ap("filipe", 910, 1225, 2, t, { dir: -1, pose: [[0, "maos"], [1.6, "aponta"]], cara: "surpresa", olhar: 0.7 }) + J(540, 1230, 2.5, t, { pose: [[0, "maos"], [0.7, "acolhe"]], fala: [[0, 0], [0.6, 1]], olhar: [[0, -0.6], [1.2, 0.6]] }));
  }, { tr: "funde" }),
  V6("a", 10, "Havia muita relva naquele lugar.", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 860), u = sai(t / 1.2);
    return relva([540, 760, 1.3], t, "ouro") + cam(c, `<path d="M-900 1010 Q540 940 2000 1010 V2400 H-900Z" fill="#8fce72"/>` + g(lerp(-260, 270, u), 1090, 1, P("menino2", 0, 180, 2.8, t, { voa: 1, pose: "alegria", cara: "riso" }), lerp(-720, -12, u)) + P("menina", 780, 1240 + salto(t, 0.3, 230, 0.6), 2.9, t, { dir: -1, ajoelha: t > 0.8 ? 1 : 0, pose: "alegria", cara: "riso", olhar: 0.3 }) + g(1080, 1200, 1.5, vira(cabra(t, 0, { come: 1 }))) + g(-250, 1200, 1.7, ovelha(t)) + g(530 + S(t * 2.6) * 110, 640 + C(t * 2.2) * 60, 1.3, borboleta(t))) + vezes(22, (i) => tufo(-560 + i * 104, 1300 + (i % 2) * 44, 1.6 + sem(i) * 0.6, i, t)) + vezes(9, (i) => g(-430 + i * 235, 1250 + (i % 2) * 50, 1.25, flor(t, i, ["#ff8fa6", "#fff1a0", "#b9a2ff"][i % 3])));
  }, { som: [[0.3, "risada"], [0.9, "passaros"]] }),
  V6("a", 10, "Sentaram-se, então, para comer,", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.2], [d, 540, 790, 0.99]]), q = (x) => cl((t - 0.15 - Math.abs(x - 540) / 1300) / 0.3);
    return relva(c, t, "ouro") + cam(c, vezes(4, (r) => vezes(23, (j) => { const s = 0.82 + r * 0.14, x = -640 + j * 104 + (r % 2) * 50; return gentinha(x, 1020 + r * 40, s, j + r * 20, t, { senta: q(x) * 2 }); })) + [["mulher2", 110, 1230, 2], ["menino", 320, 1275, 2.3], ["idosa", 550, 1230, 2], ["menina2", 770, 1275, 2.3], ["homem", 980, 1230, 2]].map(([n, x, y, s], i) => P(n, x, y + 26 * ease((t - 0.2 - i * 0.14) / 0.3), s, t, { dir: i < 3 ? 1 : -1, ajoelha: [[0.2 + i * 0.14, 0], [0.5 + i * 0.14, 1]], pose: "maos", cara: "riso", olhar: 0.4, k: i * 2 })).join(""));
  }, { som: [[0.4, "sombra"]] }),
  V6("a", 10, "em número de cinco mil pessoas.", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1.5], [d, 540, 760, 1]]);
    return cam(c, `<rect x="-1200" y="-600" width="3500" height="3400" fill="#8fce72"/>` + vezes(26, (i) => `<ellipse cx="${n1(sem(i) * 2600 - 700)}" cy="${n1(sem(i + 9) * 1700)}" rx="${n1(90 + sem(i) * 90)}" ry="30" fill="#79bb5e" opacity=".5"/>`)) + cam(c, vezes(15, (r) => { const s = 0.42 + r * 0.045, dx = 92 * s, n = Math.ceil(2300 / dx); return vezes(n, (j) => { const x = -620 + j * dx + (r % 2) * dx * 0.5; return gentinha(x + (sem(j + r * 31) - 0.5) * 14, 480 + r * (26 + r * 1.6) + sem(j * 3 + r) * 10, s, j + r * 57, t, { senta: 1, pula: 3 }); }); }) + clarao(540, 1200, 260, 0.5) + J(540, 1230, 1.25, t, { pose: "acolhe", olhar: 0 })) + letreiro("5.000", 540, 330, 220, t, 0.25, OURO);
  }, { tr: "funde", som: [[0.3, "estouro"]] }),
  V6("a", 11, "Jesus tomou os pães", (t, d) => {
    const u = ease((t - 0.3) / 0.6), c = chaves(t, [[0, 580, 820, 1.06], [d, 500, 820, 1.2]]);
    return relva(c, t, "ouro") + cam(c, povo(t, 1040, 1080, 2, 0.75, 0.85, { ...LADOS, senta: 1.4 }) + alas(t, ["pedro", "joao", "andre", "filipe"], 1210, 1.85) + clarao(380, 860, 620, 0.65) + J(370, 1235, 2.55, t, { pose: [[0, "estende"], [0.8, "carrega"]], cara: "feliz", olhar: 0.6, cima: -0.4 }) + quem("rapaz", 800, 1275, 2.9, t, { dir: -1, pose: [[0, "oferece"], [1, "peito"]], cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.7, cima: 0.6 }) + g(lerp(690, 395, u), lerp(1120, 1030, u) - 50 * S(u * PI), 1.15, daqueleRapaz()));
  }, { tr: "luz", som: [[0.6, "coro"]] }),
  V6("a", 11, "e, depois de dar graças,", (t, d) => {
    const u = ease((t - 0.1) / 0.45), c = [540, 780, lerp(1.02, 1.1, t / d)];
    return relva(c, t, "ouro") + clarao(540, 160, 950 * u, 1) + raios(540, 160, 1300 * u, t, 26, 0.4) + feixe(540, -100, 540, 1260, 130, 430, 0.75 * u) + cam(c, povo(t, 1050, 1090, 2, 0.75, 0.85, { ...LADOS, senta: 1.4 }) + alas(t, ["pedro", "joao", "andre", "filipe"], 1215, 1.85, { pose: "ora", cara: "reza" }) + ap("tiago", 160, 1235, 1.95, t, { ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.6 }) + quem("rapaz", 905, 1270, 2.3, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.6, cima: 0.7 }) + J(540, 1240, 2.4, t, { pose: [[0, "carrega"], [0.05, "eleva"]], cima: [[0, 0], [0.4, 1]] }) + g(540, lerp(1050, 446, u), 1.05, bandeja(cinco(1)))) + poeira(t, 26);
  }, { som: [[0.1, "coro"]], musica: "gloria" }),
  V6("a", 11, "distribuiu-os aos que estavam sentados;", (t, d) => {
    const x = lerp(300, 700, t / d), c = [lerp(480, 600, t / d), 800, 1.08], l = [["idosa", 60], ["menino2", 260], ["mulher", 470], ["menina", 680], ["idoso", 880], ["homem2", 1080], ["mulher2", 1290], ["homem", -160]];
    return relva(c, t, "ouro") + cam(c, povo(t, 1050, 1090, 2, 0.8, 0.9, { ...LADOS, senta: 1.4, bracos: 1 }) + clarao(x, 850, 520, 0.6) + J(x, 1190, 2.3, t, { anda: "anda", pose: "oferece", cara: "riso", olhar: 0.5, cima: -0.4 }) + g(x + 90, 985, 0.9, bandeja(cinco(1))) + l.map(([n, a], i) => { const s = TIPOS[n].crianca ? 2.1 : 1.75, q = cl((x + 170 - a) / 120); return P(n, a, 1330, s, t, { ajoelha: 1, dir: a < x ? 1 : -1, pose: q > 0.5 ? "come" : "oferece", cara: q > 0.5 ? "riso" : "surpresa", olhar: 0.4, cima: q > 0.5 ? 0 : 0.6, k: i * 2, mao: q > 0.5 ? pedaco(0.8) : "" }); }).join(""));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "risada"]] }),
  V6("a", 11, "e fez o mesmo com os peixes,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), gt = [["menina2", 140, 1270, 2.4], ["homem", 330, 1330, 2], ["rapaz", 760, 1320, 2.4], ["mulher2", 950, 1270, 2]];
    return relva(c, t, "tarde") + cam(c, povo(t, 1050, 1090, 2, 0.8, 0.9, { ...LADOS, senta: 1.4 }) + alas(t, ["idoso", "mulher", "homem2", "idosa"], 1270, 1.85, { ajoelha: 1, pose: "oferece" }) + clarao(540, 830, 560, 0.7) + J(540, 1200, 2.4, t, { pose: [[0, "carrega"], [0.4, "abre"]], cara: "riso", olhar: [[0, -0.6], [1, 0.6]], cima: -0.4 }) + gt.map(([n, x, y, s], i) => { const q = 0.5 + i * 0.2, v = ease((t - q) / 0.35), e = x < 540 ? -1 : 1; return quem(n, x, y, s, t, { dir: -e, ajoelha: 1, pose: [[0, "oferece"], [q + 0.3, "maos"]], cara: [[0, "surpresa"], [q + 0.3, "riso"]], olhar: 0.6, cima: 0.4 }) + (t > q ? g(lerp(540 + e * 320, x, v), lerp(790, y - 112, v) - 60 * S(v * PI), 1.25, `<g transform="scale(${e} 1)">${peixe(1, i % 2 ? "#e0905a" : "#7fa8c9")}</g>`, S(t * 12 + i) * 5) : ""); }).join(""));
  }, { som: [[0.6, "estouro"], [1.1, "estouro"]] }),
  V6("a", 11, "quanto eles queriam.", (t, d) => relva([540, 740, 1.6], t, "tarde") + elenco(t, [["homem2", -260, 1400, 2.6, { pose: "come", cara: "riso", mao: pedaco() }], ["idosa", 1350, 1400, 2.6, { dir: -1, pose: "come", cara: "feliz", mao: pedaco() }], ["idoso", 180, 1400, 2.7, { pose: "come", cara: Math.floor(t * 6) % 2 ? "feliz" : "surpresa", inclina: S(t * 12) * 4, mao: pedaco() }], ["mulher2", 900, 1400, 2.7, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.6, mao: peixe(1, "#e0905a") }], ["rapaz", 540, 1440, 3.8, { pose: "come", cara: Math.floor(t * 5 + 1) % 2 ? "riso" : "feliz", olhar: S(t * 2) * 0.5, mao: pedaco(1.1) }]]), { som: [[0.4, "risada"]] }),
  V6("a", 12, "Quando ficaram satisfeitos,", (t, d) => {
    const c = zum(t, d, 1.12, 1.02);
    return relva(c, t, "tarde") + cam(c, povo(t, 1050, 1090, 2, 0.8, 0.9, { ...LADOS, senta: 1.4 }) + alas(t, ["mulher", "homem", "idosa", "menino"], 1250, 1.9, { ajoelha: 1, cara: "riso" }) + g(620, 1235, 2.5, ovelha(t * 0.5)) + P("menino2", 350, 1300, 3, t, { tomba: -8, pose: "barriga", cara: [[0, "feliz"], [0.6, "dorme"]], cima: 0.4 }) + P("idoso", 965, 1290, 2.2, t, { dir: -1, ajoelha: 1, pose: "barriga", cara: "riso", tomba: 5 }));
  }, { tr: "funde", som: [[0.7, "risada"]], musica: "sereno" }),
  V6("a", 12, "disse aos seus discípulos:", (t, d) => {
    const c = zum(t, d, 1.05, 1.14);
    return relva(c, t, "tarde") + cam(c, alas(t, ["tome", "menor", "mateus", "bartolomeu"], 1210, 1.85) + ap("andre", 130, 1215, 2, t, { pose: "maos", olhar: 0.7 }) + ap("joao", 320, 1245, 2.05, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + ap("filipe", 940, 1215, 2, t, { dir: -1, pose: "maos", cara: [[0, "surpresa"], [1, "riso"]], olhar: 0.7 }) + clarao(620, 840, 420, 0.5) + J(620, 1235, 2.4, t, { dir: -1, pose: [[0, "acena"], [0.7, "maos"]], fala: [[0, 0], [0.6, 1]], olhar: [[0, 0.7], [1, 0.2]] }));
  }),
  V6("b", 12, "“Recolhei os pedaços que sobraram,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 830), l = [["pedro", 200, 1], ["tome", 520, 1], ["menor", 830, -1], ["mateus", 1240, -1], ["simao", -200, 1]];
    return relva(c, t, "tarde") + cam(c, l.map(([n, x, e], i) => { const v = (t * 0.9 + i * 0.27) % 1; return g(x + e * 175, 1250, 1.05, sobras(i * 3)) + ap(n, x, 1230, 2.1, t, { dir: e, ajoelha: 0.8, pose: "oferece", cara: i % 2 ? "feliz" : "riso", olhar: 0.7, cima: -0.8, tomba: 8 * e }) + g(lerp(x + e * 40, x + e * 175, v), lerp(1230, 1180, v) - 170 * S(v * PI), 0.95, pedaco(), v * 200); }).join("") + vezes(9, (i) => g(-380 + i * 220, 1318 + (i % 2) * 20, 0.6, pedaco(1, i * 40))));
  }, { som: [[0.3, "batida"], [0.9, "batida"]] }),
  V6("b", 12, "para que não se percam.”", (t, d) => {
    const u = ease((t - 0.3) / 0.7), y = lerp(1130, 940, u);
    return relva([540, 860, 2.1], t, "tarde", { semArvore: 1 }) + clarao(540, y, 520, 0.85) + raios(540, y, 620, t, 22, 0.3 * u) + vezes(20, (i) => tufo(-540 + i * 112, 1290 + (i % 2) * 40, 1.7 + sem(i) * 0.5, i, t, ["#70783c", "#949048"])) + maozona(540 - 60, y + 58, -14, 1.5, "#b5332f", PELE[0]) + g(600, y - 26, 2.5, pedaco(1, -6)) + vezes(5, (i) => `<circle cx="${n1(620 + (i - 2) * 24)}" cy="${n1(y + 50 + 200 * ((t * 0.8 + i / 5) % 1))}" r="5" fill="#e8b468" opacity="${n1(1 - ((t * 0.8 + i / 5) % 1))}"/>`);
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  V6("a", 13, "Eles os recolheram", (t, d) => {
    const c = vai(t, d, 440, 640, 1.05), l = [["pedro", -40, 1], ["andre", 260, 1], ["tiago", 560, 1], ["filipe", 860, 1], ["joao", -340, 1]];
    return relva(c, t, "tarde") + cam(c, povo(t, 1050, 1090, 2, 0.8, 0.9, { ...LADOS, senta: 1.4 }) + l.map(([n, x], i) => { const px = x + t * 120; return ap(n, px, 1235 + (i % 2) * 20, 2, t, { anda: "anda", pose: "carrega", cara: i % 2 ? "riso" : "feliz", olhar: 0.5 }) + g(px + 6, 1080 + (i % 2) * 20 - Math.abs(S(t * 8.5 + i)) * 8, 0.95, sobras(i * 2)); }).join(""));
  }, { som: [[0.2, "passos"], [0.8, "passos"]] }),
  V6("a", 13, "e encheram doze cestos", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1.3], [d, 540, 780, 1]]);
    return relva(c, t, "tarde") + cam(c, NOMES.map((n, i) => { const x = i < 6 ? -230 + i * 308 : -76 + (i - 6) * 308, y = i < 6 ? 1105 : 1285, q = 0.08 + i * (d * 0.6 / 12), v = cl((t - q) / 0.22), s = i < 6 ? 1.5 : 1.8; return [ap(n, x, y - 30, s, t, { pose: v >= 1 ? "maos" : "ergue", cara: n === "judas" ? "serio" : v >= 1 ? "riso" : "surpresa", olhar: 0, cima: -0.2 }) + (t < q ? "" : g(x, lerp(y - 330, y - 30, v * v), s * 0.52, sobras(i)))]; }).join("")) + letreiro("12", 540, 390, 200, t, d * 0.55, OURO);
  }, { tr: "funde", som: [[0.2, "batida"], [0.6, "batida"], [1, "batida"]] }),
  V6("a", 13, "com os pedaços dos cinco pães de cevada", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.12], [d, 540, 800, 1.02]]), u = ease((t - 0.4) / 1);
    return relva([540, 760, 1.4], t, "tarde") + cam(c, clarao(540, 1000, 700, 0.75) + g(540, 1240, 3.4, sobras(3)) + vezes(5, (i) => { const a = -PI * (0.16 + 0.17 * i); return g(540 + C(a) * lerp(200, 420, u), 1000 + S(a) * lerp(160, 470, u) + S(t * 2 + i) * 8, 1.7, pao(), (i - 2) * 8) + (u > 0.2 ? vezes(4, (j) => { const v = (t * 0.9 + j / 4 + i * 0.1) % 1; return g(lerp(540 + C(a) * 420, 540 + (i - 2) * 80, v), lerp(1000 + S(a) * 470, 1110, v), 0.5, pedaco(1, v * 200)); }) : ""); }));
  }, { som: [[0.5, "coro"]] }),
  V6("a", 13, "que sobraram aos que tinham comido.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return relva(c, t, "tarde") + cam(c, povo(t, 1040, 1100, 3, 0.75, 0.95, { ...LADOS, senta: 1.2 }) + alas(t, ["idoso", "mulher2", "homem", "menina"], 1250, 1.9, { cara: "riso" }) + quem("rapaz", 540, 1270, 2.7, t, { pose: [[0, "cobre"], [0.9, "alegria"]], cara: [[0, "surpresa"], [0.9, "riso"]], olhar: [[0, -0.7], [0.6, 0.7], [1.2, 0]] }) + [[130, 2], [310, 5], [770, 7], [950, 1]].map(([x, k]) => g(x, 1245 + (k % 2) * 20, 1.25, sobras(k))).join("") + g(950, 1130 - Math.abs(S(t * 5)) * 30, 0.8, ave(t)));
  }, { som: [[0.9, "risada"]] }),
  V6("a", 14, "Vendo o milagre que Jesus tinha feito,", (t, d) => {
    const c = chaves(t, [[0, 300, 800, 1.2], [d, 700, 800, 1.12]]);
    return relva(c, t, "tarde") + cam(c, elenco(t, [["moco", -220, 1215, 2, { pose: "cobre", cara: "surpresa", olhar: 0.6 }], ["mestre", 0, 1220, 2.05, { pose: "queixo", cara: "surpresa", olhar: 0.6 }], ["noe", 220, 1220, 2.1, { pose: "cobre", cara: "surpresa", olhar: 0.6 }], ["dan", 430, 1235, 2.15, { pose: "aponta", cara: "surpresa", olhar: 0.7, fala: 1 }]]) + g(690, 1255, 1.3, sobras(2)) + clarao(960, 850, 420, 0.6) + J(960, 1225, 2.2, t, { dir: -1, pose: "maos", olhar: 0.2, cima: -0.2 }) + quem("rapaz", 1180, 1265, 2.2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }));
  }, { tr: "funde" }),
  V6("a", 14, "aqueles homens diziam:", (t, d) => {
    const c = zum(t, d, 1.08, 1.18);
    return relva(c, t, "tarde") + cam(c, alas(t, ["mestre", "homem", "moco", "homem2"], 1220, 1.95, { cara: "surpresa", fala: 1 }) + elenco(t, [["dan", 180, 1235, 2.3, { pose: "peito", cara: "riso", fala: 1, olhar: 0.7 }], ["eli", 870, 1235, 2.3, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["noe", 530, 1240, 2.4, { pose: [[0, "cobre"], [0.8, "maos"]], cara: [[0, "surpresa"], [0.7, "riso"]], fala: [[0, 0], [0.6, 1]], olhar: [[0, -0.7], [0.9, 0.7]] }]]));
  }),
  V6("b", 14, "“Este é verdadeiramente o Profeta", (t, d) => {
    const c = zum(t, d, 1, 1.08), u = ease(t / 1);
    return ermo(c, t, "madrugada") + clarao(860, 760, 800 * u, 0.95) + raios(860, 760, 1000 * u, t, 24, 0.4) + cam(c, moises(330, 1230, 2.6, t, { cara: "feliz", olhar: 0.8, cima: 0.2 }) + alas(t, ["idoso", "mulher", "", ""], 1220, 1.9, { olhar: 0.8 }) + `<path d="M640 1120 Q760 1090 900 1120 L960 1180 H600Z" fill="#b98f6a"/>` + g(770, 1010, 1.05, pergaminho(0.7, ease(t / 0.7)))) ;
  }, { tr: "luz", som: [[0.3, "vento"], [0.6, "coro"]] }),
  V6("b", 14, "que devia vir ao mundo.”", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.1, u)];
    return ouroVivo(c, t, 540, 740, 1000) + cam(c, `<path d="M-1200 1130 Q540 1040 2300 1130 V2400 H-1200Z" fill="#c9a24e"/><path d="M470 1086 H610 L900 2000 H180Z" fill="#fff0c4" opacity=".8"/>` + povo(t, 1190, 1290, 2, 1.1, 1.35, { de: () => -600, ate: 330, bracos: 1, olhar: 0.7 }) + povo(t, 1190, 1290, 2, 1.1, 1.35, { de: () => 800, ate: 1720, bracos: 1, olhar: -0.7, k: 30 }) + J(540, lerp(1130, 1230, u), lerp(1.7, 2.2, u), t, { anda: "anda", pose: "acolhe", olhar: 0 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  V6("a", 15, "Jesus, percebendo que viriam arrebatá-lo", (t, d) => {
    const c = zum(t, d, 1.02, 1.14), u = ease(t / d);
    return relva(c, t, "tarde") + multiplica("#b08aa8", 0.2) + cam(c, povo(t, 1050, 1110, 3, 0.8, 1, { ...LADOS, bracos: 1, pula: 16 }) + clarao(540, 840, 440, 0.5) + J(540, 1225, 2.4, t, { pose: [[0, "maos"], [1, "peito"]], cara: [[0, "feliz"], [0.8, "serio"]], olhar: [[0, -0.7], [0.9, 0.7], [1.7, 0]] }) + [["dan", -60, 150, 1], ["moco", -300, -130, 1], ["noe", 1140, 940, -1], ["homem2", 1400, 1220, -1]].map(([n, a, b, e], i) => quem(n, lerp(a, b, u), 1250, 2.1, t, { dir: e, anda: "anda", pose: i % 2 ? "alegria" : "oferece", cara: "riso", fala: 1, olhar: 0.7 })).join(""));
  }, { tr: "funde", som: [[0.2, "estouro"], [0.9, "passos"]] }),
  V6("a", 15, "para o fazer rei,", (t, d) => {
    const c = zum(t, d, 1.04, 1.14), y = 520 + S(t * 6) * 10;
    return relva(c, t, "tarde") + cam(c, povo(t, 1050, 1110, 3, 0.8, 1, { ...LADOS, bracos: 1, pula: 18 }) + alas(t, ["homem", "idoso", "moco", "mulher"], 1230, 1.95, { pose: "alegria", cara: "riso" }) + elenco(t, [["dan", 270, 1240, 2.4, { pose: "eleva", cara: "riso", fala: 1, cima: 0.6 }], ["noe", 540, 1255, 2.4, { pose: "ergue", cara: "riso", fala: 2, cima: 0.6 }], ["eli", 820, 1240, 2.3, { dir: -1, pose: "eleva", cara: "riso", cima: 0.6 }]]) + g(540, y - 10, 2, `<path d="M-70 30 L-78 -52 L-36 -8 L0 -66 L36 -8 L78 -52 L70 30 Q0 50 -70 30Z" fill="${OURO}" stroke="#b5822a" stroke-width="7"/><circle cx="-78" cy="-58" r="9" fill="#ffe28a"/><circle cy="-72" r="9" fill="#ffe28a"/><circle cx="78" cy="-58" r="9" fill="#ffe28a"/>`, S(t * 5) * 5));
  }, { som: [[0.2, "estouro"], [0.8, "estouro"]] }),
  V6("a", 15, "retirou-se outra vez para o monte,", (t, d) => {
    const u = ease(t / d), x = lerp(330, 640, u), y = lerp(1200, 985, u), c = [lerp(480, 560, u), 780, 1.03];
    return cam(c, ceu("tarde"), 0.08) + op(u * 0.7, cam(c, ceu("noite"), 0.08) + estrelas(t, 60, 700)) + cam(c, `<rect x="-900" y="985" width="2900" height="400" fill="#8a5f6a"/>` + reflexos(t, 1000, 1090, 16, 0.3), 0.5) + cam(c, `<path d="M-1200 1300 L-300 1270 Q340 1180 720 960 Q960 830 1300 810 Q1800 810 2300 940 V2400 H-1200Z" fill="#5f6a4a"/><path d="M-1200 1330 L-300 1300 Q340 1210 720 990 L820 1030 Q400 1270 -260 1370Z" fill="#b59a6a"/>` + g(1080, 850, 1.5, oliveira(t, 2, OLIVA.tarde)) + povo(t, 1210, 1240, 1, 0.55, 0.6, { de: () => -600, ate: 60, olhar: 0.6 }) + clarao(x, y - 200, 420, 0.7) + J(x, y + 30, lerp(2, 1.7, u), t, { anda: "anda", cara: "serio", olhar: 0.5, cima: 0.3, tomba: 5 }));
  }, { tr: "funde", som: [[0.3, "passos"], [1.6, "vento"]] }),
  V6("a", 15, "sozinho.", (t, d) => {
    const c = [540, 780, lerp(1, 1.1, ease(t / d))];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 110, 900), 0.12) + clarao(780, 420, 460, 0.45) + `<circle cx="780" cy="420" r="76" fill="#fdf3cf"/>` + cam(c, monte(960, 50, 0.8, "#24355f"), 0.5) + cam(c, `<path d="M-1200 1300 Q-100 1240 300 1110 Q560 1040 820 1110 Q1200 1240 2300 1290 V2400 H-1200Z" fill="#33506e"/>` + g(180, 1160, 1.7, oliveira(t, 2, OLIVA.noite)) + clarao(560, 900, 460, 0.75) + J(560, 1130, 1.9, t, { ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.3, cima: [[0, 0], [0.8, 0.7]] }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
];
