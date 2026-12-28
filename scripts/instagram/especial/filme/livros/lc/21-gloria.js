// inclui: 21-pecas.js
const figo = (s = 1, r = 0) => g(0, 0, s, `<path d="M0 -34 Q8 -46 4 -58" stroke="#6b543c" stroke-width="8" fill="none"/><path d="M0 -44 Q12 -26 32 -4 Q50 40 0 44 Q-50 40 -32 -4 Q-12 -26 0 -44Z" fill="#7f5a78"/><path d="M2 -40 Q12 -26 32 -4 Q50 40 0 44 Q30 24 2 -40Z" fill="#000" opacity=".14"/><path d="M-20 -6 q-4 16 4 28" stroke="#fff" stroke-opacity=".4" stroke-width="6" fill="none" stroke-linecap="round"/>`, r);
const romazeira = (t) => arvore(t, 2, "#5fa35a", "#478a48") + [[-60, -190], [10, -250], [60, -180], [-10, -160], [40, -230]].map(([x, y], i) => g(x + S(t * 1.6 + i) * 3, y, 0.9, `<circle r="20" fill="#d9483f"/><path d="M-8 -18 l2 -12 l6 6 l6 -6 l2 12Z" fill="#b5352f"/>`)).join("");
const planos = [
  L21(1, 25, "Haverá sinais no sol, na lua e nas estrelas.", (t, d) => {
    const c = [540, lerp(700, 770, t / d), 1.04];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 120, 1000), 0.12) + clarao(250, 480, 380, 1) + raios(250, 480, 420, t, 18, 0.5) + `<circle cx="250" cy="480" r="98" fill="#ffd772"/>` + clarao(800, 440, 260, 0.8) + g(800, 440, 1, `<circle r="80" fill="#f3efdc"/><circle cx="-22" cy="-18" r="13" fill="#d8d2bb"/><circle cx="24" cy="20" r="18" fill="#d8d2bb"/><circle cx="20" cy="-34" r="8" fill="#d8d2bb"/>`) + [[510, 330], [580, 620], [420, 700], [940, 640], [130, 720], [690, 730]].map(([x, y], i) => estrelinha(x, y, 1.8 + S(t * 3 + i * 1.7) * 0.7, t * 20 + i * 30)).join("") + cam(c, encosta("#26315e", 1090) + clarao(540, 1090, 420, 0.5) + g(130, 1180, 1.4, ovelha(t * 0.5)) + g(960, 1190, 1.4, vira(ovelha(t * 0.5, 2))));
  }, { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  L21(1, 25, "Na terra, as nações ficarão angustiadas", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.08], [d, 660, 790, 1.08]]);
    return campo(c, t, "madrugada", { semArvore: 1 }) + multiplica("#6f6a96", 0.35) + cam(c, clarao(540, 880, 640, 0.75) + [4, 1, 3, 0, 2, 6, 5].map((k, i) => nacao(k, [-190, 50, 260, 470, 690, 900, 1130][i], 1215 + (i % 2) * 34, 2.05, t, { dir: i < 4 ? 1 : -1, pose: ["abraco", "peito", "maos", "abraco", "queixo", "peito", "maos"][i], cara: "surpresa", olhar: S(t * 1.5 + i) * 0.6, cima: 0.4 })).join(""));
  }),
  L21(1, 25, "e confusas com o barulho do mar e das ondas.", (t, d) => {
    const c = [540, 770, lerp(1.02, 1.1, t / d)], onda = (y, a, cor, v, k) => { const x = (t * v + k * 170) % 420; return `<path d="M${n1(-1500 + x)} ${y} ${vezes(10, () => `q70 ${-a} 190 ${-a} q-60 46 10 ${a * 0.72} q90 ${a * 0.4} 220 ${a * 0.28} `)} V2400 H-1500Z" fill="${cor}"/><path d="M${n1(-1500 + x)} ${y} ${vezes(10, () => `q70 ${-a} 190 ${-a} q-60 46 10 ${a * 0.72} q90 ${a * 0.4} 220 ${a * 0.28} `)}" stroke="#dff3ff" stroke-width="9" stroke-opacity=".75" fill="none" stroke-linecap="round"/>`; };
    return nuvemEscura(c, t) + cam(c, onda(820, 130, "#3f6286", 60, 0) + onda(960, 170, "#345476", 110, 1), 0.7) + cam(c, clarao(540, 1130, 480, 0.6) + gente21(t, [["homem2", 330, 1250, 2, { pose: "abraco", olhar: 0.6 }], ["mulher2", 560, 1275, 2, { pose: "peito", olhar: -0.4 }], ["idosa", 780, 1250, 2, { dir: -1, pose: "maos", olhar: 0.5 }]].map(([n, x, y, s, o]) => [n, x, y, s, { cara: "surpresa", cima: 0.3, ...o }]))) + chuva(t, 30, 0.35) + rajada(t, 5);
  }, { som: [[0.2, "agua"], [1.1, "agua"], [1.6, "vento"]] }),
  L21(2, 26, "Os homens desmaiarão de medo,", (t, d) => {
    const c = [540, 800, lerp(1.06, 1.14, t / d)];
    return vila(c, t, "tarde", { casas: [-560, -240, 1290, 1600] }) + multiplica("#6f668f", 0.4) + cam(c, clarao(540, 960, 500, 0.8) + P("homem", 790, 1230, 2.3, t, { dir: -1, pose: "oferece", cara: "triste", olhar: 0.7, cima: -0.3 }) + P("homem2", 470, 1265, 2.3, t, { ajoelha: 1, pose: "abraco", cara: [[0, "surpresa"], [0.9, "dorme"]], olhar: 0.2, tomba: 8 }) + P("mulher", 170, 1215, 2.1, t, { pose: "ora", cara: "surpresa", olhar: 0.5, cima: 0.5 }));
  }, { tr: "funde" }),
  L21(2, 26, "esperando o que virá sobre o mundo inteiro,", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1.08, 1, u)];
    return terra(c, t, "noite", 0.35) + cam(c, clarao(540, 1050, 520, 0.7) + [2, 0, 4, 1, 3].map((k, i) => nacao(k, [60, 300, 540, 780, 1020][i], 1235 + (i % 2) * 28, 1.95, t, { dir: i < 3 ? 1 : -1, pose: ["maos", "peito", "ora", "peito", "queixo"][i], cara: "surpresa", olhar: 0.1, cima: 0.9 })).join(""));
  }),
  L21(2, 26, "porque os poderes dos céus serão abalados.", GLO("e os poderes que estão nos céus serão abalados."), { som: [[0.3, "sombra"]] }),
  L21(3, 27, "Então verão o Filho do Homem", GLO("Então verão o Filho do Homem"), { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  L21(3, 27, "vindo numa nuvem", GLO("vindo sobre as nuvens,")),
  L21(3, 27, "com grande poder e majestade.", GLO("com grande poder e majestade.")),
  L21(4, 28, "Quando essas coisas começarem a acontecer,", (t, d) => {
    const u = ease(t / d), c = [540, 800, lerp(1.12, 1.06, u)];
    return nuvemEscura(c, t) + feixe(540, -400, 540, 1300, 50 + 90 * u, 260 + 260 * u, 0.45 * u) + cam(c, encosta("#565272") + clarao(540, 900, 560, 0.5 + 0.4 * u) + gente21(t, [["idosa", 90, 1215, 2, { pose: "maos" }], ["homem", 310, 1235, 2.15, { pose: "abraco" }], ["mulher", 770, 1235, 2.15, { dir: -1, pose: "ora" }], ["idoso", 990, 1215, 2, { dir: -1, pose: "maos" }], ["menina", 545, 1285, 2.1, { pose: "peito" }]].map(([n, x, y, s, o]) => [n, x, y, s, { cara: "triste", olhar: 0.2, cima: -0.9, inclina: 9, ...o }])));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L21(4, 28, "levantai os olhos e erguei a cabeça,", (t, d) => {
    const u = ease((t - 0.25) / 0.9), c = [540, lerp(810, 770, u), 1.06];
    return campo(c, t, "ouro", { semArvore: 1, atras: clarao(540, 420, 1000, u) + raios(540, 400, 1500, t, 34, 0.75 * u) }) + multiplica("#8a7fa6", 0.5 * (1 - u)) + feixe(540, -400, 540, 1320, 180, 760, 0.55 * u) + cam(c, clarao(540, 850, 640, u) + gente21(t, [["idosa", 90, 1215, 2, { pose: [[0, "maos"], [0.7, "peito"]] }], ["homem", 310, 1235, 2.15, { pose: [[0, "abraco"], [0.6, "ergue"]] }], ["mulher", 770, 1235, 2.15, { dir: -1, pose: [[0, "ora"], [0.8, "peito"]] }], ["idoso", 990, 1215, 2, { dir: -1, pose: [[0, "maos"], [0.9, "ergue"]] }], ["menina", 545, 1285, 2.1, { pose: [[0, "peito"], [0.5, "alegria"]] }]].map(([n, x, y, s, o]) => [n, x, y, s, { cara: [[0, "triste"], [0.6, "riso"]], olhar: 0.2, cima: lerp(-0.9, 1, u), inclina: lerp(9, -7, u), ...o }])));
  }, { som: [[0.4, "coro"]] }),
  L21(4, 28, "porque a vossa redenção está perto.”", (t, d) => {
    const u = sai(t / 1.4), c = [540, 780, lerp(1.02, 1.1, t / d)];
    return campo(c, t, "ouro", { semArvore: 1, atras: clarao(540, 600, 1100, 1) + raios(540, 600, 1500, t, 36, 0.75) }) + op(0.75 * u, `<path d="M518 210 H562 V340 H690 V384 H562 V1080 H518 V384 H390 V340 H518Z" fill="#fffbe6"/>`) + cam(c, clarao(540, 820, 720, 1) + P("jesus", 540, lerp(1130, 1190, u), lerp(1.9, 2.35, u), t, { anda: u < 0.96 ? "anda" : 0, pose: "abre", cara: "riso", olhar: 0, cima: -0.2 }) + gente21(t, [["idosa", 40, 1245, 1.95, { pose: "peito" }], ["homem", 215, 1275, 2.05, { pose: "ergue" }], ["mulher", 870, 1275, 2.05, { dir: -1, pose: "ora" }], ["idoso", 1050, 1245, 1.95, { dir: -1, pose: "peito" }]].map(([n, x, y, s, o]) => [n, x, y, s, { cara: "riso", olhar: 0.7, cima: 0.7, ...o }])));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L21(5, 29, "Jesus lhes contou ainda esta comparação:", (t, d) => {
    const c = [540, 790, lerp(1.1, 1.02, t / d)];
    return atrio(c, t, "ouro") + cam(c, clarao(540, 860, 620, 0.85) + ap("pedro", 90, 1220, 2, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + P("mulher", 990, 1220, 2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + sentado(540, 1225, 2.45, t, { pose: [[0, "maos"], [1, "oferece"]], fala: 1, olhar: [[0, -0.5], [1.2, 0.5]] }) + P("menino", 290, 1290, 2.05, t, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.5 }) + P("menina", 790, 1290, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.5 }));
  }, { tr: "funde", musica: "caminho", som: [[0.3, "passaros"]] }),
  L21(5, 29, "“Olhai a figueira", GLO("Aprendei com a comparação da figueira:")),
  L21(5, 29, "e todas as árvores.", (t, d) => {
    const c = chaves(t, [[0, 330, 780, 1.06], [d, 760, 780, 1.06]]);
    return campo(c, t, "dia", { semArvore: 1 }) + cam(c, g(-230, 1190, 2, oliveira(t, 0)) + g(200, 1200, 2.2, romazeira(t)) + g(620, 1190, 1.9, palmeira(t, 1)) + g(1010, 1200, 2.1, arvore(t, 3)) + g(1420, 1190, 2, oliveira(t, 2)) + g(420, 1275, 1.4, ovelha(t)) + P("menino2", 800, 1290, 2, t, { pose: "apontaAlto", cara: "riso", olhar: 0.4, cima: 0.7 }) + vezes(9, (i) => g(-300 + i * 200, 1290 + (i % 2) * 20, 0.8, flor(t, i, ["#ff8fa6", "#fff1a0", "#fff"][i % 3])))) + bando(200 + t * 90, 380, t, 5, "#fff");
  }, { som: [[0.3, "passaros"]] }),
  L21(6, 30, "Quando elas começam a dar fruto,", (t, d) => {
    const c = chaves(t, [[0, 460, 740, 1.06], [d, 600, 740, 1.16]]);
    return cam(c, ceu("dia"), 0.08) + clarao(860, 300, 560, 0.9) + raios(860, 300, 900, t, 22, 0.35) + cam(c, monte(1150, 40, 1.2, "#a9cf7a"), 0.5) + cam(c, `<path d="M-900 620 Q100 540 540 640 Q900 720 1700 600" stroke="#8a6f52" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M330 590 Q420 480 560 440 M700 680 Q820 560 960 520" stroke="#8a6f52" stroke-width="24" fill="none" stroke-linecap="round"/>` + [[-250, 590, 40], [-60, 560, -30], [160, 560, 20], [400, 520, -30], [560, 440, 14], [760, 620, 30], [960, 520, 4], [1200, 670, -24]].map(([x, y, r], i) => g(x, y, 1.9, folhaFigo(["#5f9f52", "#7dbb62", "#6aa954"][i % 3], 1, r + S(t * 2 + i) * 5))).join("") + [[60, 640], [280, 660], [480, 700], [690, 740], [900, 740]].map(([x, y], i) => g(x, y, 1.55 * Math.min(1.08, pop(t, 0.15 + i * 0.25, 0.5)), figo(1, S(t * 2 + i) * 5))).join(""));
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  L21(6, 30, "sabeis que o verão está perto.", GLO("sabeis que o verão está perto."), { som: [] }),
  L21(7, 31, "Assim também, quando virdes acontecer essas coisas,", GLO("Assim também, quando virdes acontecer essas coisas,"), { tr: "funde", som: [] }),
  L21(7, 31, "sabei que o Reino de Deus está perto.", (t, d) => {
    const u = t / d, c = [540, lerp(820, 760, u), lerp(1.08, 1.02, u)];
    return campo(c, t, "ouro", { atras: clarao(540, 640, 1100, 1) + raios(540, 660, 1500, t, 34, 0.7) }) + cam(c, clarao(540, 820, 560, 1) + P("jesus", 540, 1075, 1.9, t, { pose: "abre", cara: "riso", olhar: 0 }) + [["menina2", 220, 1295, 1.9, 1], ["idosa", -10, 1265, 1.95, 1], ["homem2", 930, 1265, 1.95, -1], ["menino2", 760, 1295, 1.9, -1]].map(([n, x, y, s, l], i) => P(n, x + l * u * 60, y - u * 24, s, t, { dir: l, anda: "anda", pose: ["maos", "peito", "peito", "alegria"][i], cara: "riso", olhar: 0.6, cima: 0.4, k: i * 2 })).join("")) + bando(300 + t * 60, 380, t, 5, "#fff");
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L21(8, 32, "Em verdade vos digo:", GLO("Em verdade vos digo:"), { tr: "funde", som: [] }),
  L21(8, 32, "não passará esta geração", GLO("não passará esta geração"), { som: [] }),
  L21(8, 32, "sem que tudo isso se cumpra.", GLO("sem que tudo isso se cumpra."), { som: [] }),
  L21(9, 33, "O céu e a terra passarão,", GLO("O céu e a terra passarão,"), { tr: "funde" }),
  L21(9, 33, "mas as minhas palavras não passarão.", GLO("mas as minhas palavras não passarão."), { tr: "luz", som: [[0.2, "coro"]] }),
];
