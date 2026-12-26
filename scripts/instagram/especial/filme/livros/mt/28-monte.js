// inclui: 28-pecas.js
const lado = (x) => (x < 540 ? 1 : -1);
const OS_ONZE = [[7, -400, 1230, 1.5], [4, -240, 1250, 1.6], [5, -80, 1230, 1.55], [2, 90, 1265, 1.75], [0, 250, 1300, 1.85], [3, 830, 1300, 1.85], [1, 990, 1265, 1.75], [6, 1140, 1230, 1.55], [8, 1290, 1250, 1.6], [9, 1430, 1230, 1.5], [10, 1550, 1250, 1.5]];
const POVOS = [["mulher2", { tunica: "#d96a4a", manto: "#f0b84a" }], ["homem", { tunica: "#4f7fae", manto: "#e8d6ae", pele: 4, cabelo: "#120c08" }], ["idosa", {}], ["homem2", { tunica: "#7a9b5f", manto: "#c9583f", pele: 2, cabelo: "#17100a" }], ["mulher", { tunica: "#8f6ab0", manto: "#f3dcb8", pele: 2 }], ["menina2", {}], ["idoso", {}], ["menino", { pele: 4, cabelo: "#120c08" }]];
const deLonge = (i, x, y, s, t, o = {}) => P(POVOS[i][0], x, y, s, t, { k: i * 2.1 + 1, cara: "feliz", ...o, roupa: POVOS[i][1] });
const planos = [
  N28(16, 16, "Os onze discípulos partiram para a Galileia,", (t, d) => {
    const u = t / d, c = [lerp(470, 610, u), 780, 1.02], x = lerp(-60, 170, u);
    return estrada(c, t, "dia") + cam(c, g(-330, 1130, 1.3, cidadinha) + grupo(t, [[9, x - 540, 1200, 1.6], [10, x - 390, 1235, 1.65], [7, x - 250, 1200, 1.6], [8, x - 100, 1235, 1.65], [4, x + 40, 1200, 1.65], [5, x + 180, 1240, 1.7], [6, x + 320, 1200, 1.65], [2, x + 460, 1240, 1.75], [1, x + 610, 1205, 1.7], [3, x + 760, 1240, 1.8]], () => ({ anda: "anda", cara: "feliz", olhar: 0.6 })) + apostolo(0, x + 940, 1225, 1.85, t, { anda: "anda", cara: "riso", olhar: 0.6 }));
  }, { tr: "funde", musica: "caminho", som: [[0.1, "passos"], [0.7, "passos"], [1.3, "passaros"]] }),
  N28(16, 16, "para o monte", (t, d) => {
    const u = t / d, c = [lerp(500, 560, u), 770, 1.12];
    return monteDaGalileia(c, t, "ouro") + cam(c, [[4, 60, 1290, 1.7], [2, 250, 1300, 1.8], [1, 440, 1285, 1.75], [3, 640, 1300, 1.85], [0, 840, 1290, 1.9]].map(([i, x, y, s]) => apostolo(i, x - 90 + 130 * u, y - u * 12, s, t, { anda: "anda", cara: i % 2 ? "riso" : "feliz", olhar: 0.7, cima: 0.6 })).join(""));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  N28(16, 16, "onde Jesus lhes tinha mandado que estivessem.", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 540, 700, 1], [d, 540, 780, 1.06]]);
    return monteDaGalileia(c, t, "ouro") + cam(c, [10, 8, 9, 6, 7, 5, 4, 1, 2, 3, 0].map((i, k) => { const x = lerp(-820, -260, u) + k * 108; return apostolo(i, x, 1290 - Math.max(0, x + 300) * 0.09 + (k % 2) * 18, 1.35, t, { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.4 }); }).join("")) + bando(400 + t * 150, 400, t, 5, "#fff");
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"], [2, "vento"]] }),
  N28(17, 17, "Quando o viram, o adoraram;", (t, d) => {
    const u = sai(t / 0.8), c = zum(t, d, 1.06, 1);
    return monteDaGalileia(c, t, "ouro", { luz: u }) + cam(c, jesus(540, 1170, 2.1, t, { pose: "acolhe", cara: "riso", cima: -0.3, luz: 0.5 + 0.5 * u }) + OS_ONZE.map(([i, x, y, s]) => apostolo(i, x, y + 20, s, t, { dir: lado(x), ajoelha: [[0.2, 0], [0.8, 1]], inclina: [[0.3, 0], [0.9, 10]], pose: i % 3 ? "ora" : "peito", cara: i % 2 ? "reza" : "riso", olhar: 0.6, cima: 0.3 })).join(""));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  N28(17, 17, "alguns, porém, tiveram dúvida.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return monteDaGalileia([540, 740, 1.3], t, "ouro") + feixe(1500, 160, 300, 1300, 80, 560, 0.35) + cam(c, apostolo(6, -110, 1290, 2.1, t, { ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.4 }) + apostolo(8, 230, 1340, 2.5, t, { pose: [[0, "maos"], [0.7, "queixo"]], cara: "surpresa", olhar: [[0, 0.7], [1.1, 0.2]], cima: 0.2 }) + apostolo(4, 720, 1355, 2.6, t, { pose: [[0, "peito"], [0.9, "nosOlhos"]], cara: "surpresa", olhar: 0.7, cima: 0.2 }) + apostolo(7, 1150, 1290, 2.1, t, { ajoelha: 1, pose: "peito", cara: "riso", olhar: 0.7, cima: 0.4 }));
  }, { tr: "funde" }),
  N28(18, 18, "Jesus se aproximou e lhes falou:", (t, d) => {
    const u = ease(t / (d * 0.9)), c = zum(t, d, 1, 1.08);
    return monteDaGalileia(c, t, "ouro", { luz: 1 }) + cam(c, jesus(540, lerp(1150, 1225, u), lerp(1.7, 2.4, u), t, { anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "maos", cara: "riso", olhar: S(t * 2) * 0.5, cima: -0.2 }) + grupo(t, [[2, -60, 1290, 1.8], [4, -300, 1270, 1.7], [0, 170, 1320, 2], [3, 920, 1320, 2], [1, 1140, 1290, 1.8], [8, 1370, 1270, 1.7]], (i, x) => ({ dir: lado(x), ajoelha: i === 8 || i === 4 ? 0 : 1, pose: i % 2 ? "ora" : "peito", cara: i === 4 || i === 8 ? "feliz" : "riso", olhar: 0.7, cima: 0.5 })));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  N28(18, 18, "“Foi-me dado todo o poder no céu e na terra.", (t, d) => {
    const u = ease(t / d), c = [540, 760, lerp(1.08, 1, u)];
    return cam(c, ceu("madrugada"), 0.06) + op(0.7, cam(c, ceu("ouro"), 0.06)) + op(0.8, estrelas(t, 70, 640)) + clarao(540, 560, 1300, 1) + raios(540, 560, 1900, t, 34, 0.5) + jesus(540, 1180, 2.9, t, { pose: [[0, "maos"], [0.9, "abre"]], fala: [[0, 1], [d - 0.4, 0]], cara: "riso", olhar: 0 }) + cam(c, monte(1090, 40, 1.6, "#6f9fb0"), 0.4) + cam(c, `<path d="M-1200 1180 Q540 1060 2400 1180 V2500 H-1200Z" fill="#84b862"/>` + florido(t, 1290, 12, 1.2) + g(-250, 1160, 0.8, cidadinha) + g(1330, 1160, 0.8, cidadinha));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  N28(19, 19, "Ide, pois, e ensinai todas as nações,", (t, d) => {
    const u = t / d, c = zum(t, d, 1, 1.05);
    return estrada(c, t, "dia") + cam(c, deLonge(3, -330, 1205, 1.8, t, { pose: "maos", olhar: 0.7 }) + deLonge(1, -110, 1225, 1.95, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + deLonge(0, 110, 1210, 1.85, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + deLonge(7, 270, 1290, 2, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + apostolo(0, lerp(640, 520, u), 1240, 2.2, t, { dir: -1, pose: "prega", fala: 1, cara: "riso", olhar: 0.6 }) + apostolo(3, lerp(720, 800, u), 1235, 2.1, t, { pose: "abre", fala: 2, cara: "riso", olhar: 0.6 }) + deLonge(5, 960, 1290, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + deLonge(4, 1110, 1215, 1.9, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + deLonge(6, 1330, 1210, 1.85, t, { dir: -1, pose: "maos", olhar: 0.7 }));
  }, { tr: "desliza", som: [[0.2, "passos"], [1, "passaros"]] }),
  N28(19, 19, "batizando-as em nome do Pai,", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return monteDaGalileia([540, 700, 1.1], t, "ouro") + clarao(540, 130, 900 * sai(t / 0.8), 1) + raios(540, 130, 1500 * sai(t / 0.8), t, 28, 0.6) + feixe(540, -200, 540, 1300, 90, 380, 0.5) + cam(c, apostolo(0, 330, 1300, 2.3, t, { pose: "batiza28", mao: conchaD, cara: "feliz", olhar: 0.7 }) + deLonge(1, 720, 1360, 2.2, t, { dir: -1, pose: "ora", cara: "reza" }) + gotas(620, 790, 1120, 260, t) + deLonge(4, 1010, 1340, 2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + deLonge(2, -60, 1330, 1.9, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + rio(t, 1190));
  }, { tr: "luz", som: [[0.3, "agua"]] }),
  N28(19, 19, "e do Filho,", (t, d) => ceu("ouro") + clarao(540, 260, 1000, 1) + raios(540, 260, 1700, t, 32, 0.5) + jesus(540, 1450, lerp(2.95, 3.1, ease(t / d)), t, { pose: "abre", cara: "riso", olhar: 0 }) + poeira(t, 20), { tr: "luz", som: [[0.1, "coro"]] }),
  N28(19, 19, "e do Espírito Santo,", (t, d) => {
    const u = ease(t / 0.8), c = zum(t, d, 1.05, 1);
    return cam(c, ceu("ouro"), 0.06) + clarao(540, 130, 1000, 1) + raios(540, 130, 1700, t, 32, 0.5) + jesus(540, 1330, 2.35, t, { pose: "abre", cara: "riso", olhar: 0 }) + pombaDeLuz(540, lerp(300, 410, u) + S(t * 2) * 8, 1, t) + cam(c, deLonge(1, 150, 1390, 1.7, t, { pose: "ora", cara: "riso", cima: 0.9 }) + deLonge(4, 930, 1390, 1.7, t, { dir: -1, pose: "ora", cara: "riso", cima: 0.9 }) + deLonge(0, -170, 1390, 1.7, t, { pose: "ora", cara: "riso", cima: 0.9 }) + deLonge(3, 1240, 1390, 1.7, t, { dir: -1, pose: "ora", cara: "riso", cima: 0.9 }) + rio(t, 1245));
  }, { tr: "funde", pausa: 0.3, som: [[0.2, "vento"], [0.8, "agua"]] }),
  N28(20, 20, "ensinando-as a observar tudo o que vos mandei.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return casaDentro(c, t) + clarao(540, 700, 800, 0.6) + cam(c, apostolo(3, 540, 1240, 2.4, t, { pose: "segura28", mao: g(0, 0, 0.42, rolo(t)), fala: 1, cara: "riso", olhar: S(t * 2.2) * 0.7, cima: -0.3 }) + deLonge(4, 170, 1290, 2.05, t, { ajoelha: 1, pose: "peito", cara: "riso", olhar: 0.7, cima: 0.4 }) + deLonge(1, 910, 1290, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.4 }) + deLonge(0, -120, 1240, 1.95, t, { pose: "maos", olhar: 0.7 }) + deLonge(6, 1200, 1240, 1.95, t, { dir: -1, pose: "queixo", olhar: 0.7 }) + deLonge(5, 350, 1370, 1.9, t, { ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.6, cima: 0.8 }) + deLonge(7, 740, 1370, 1.9, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.6, cima: 0.8 }));
  }, { tr: "funde", som: [[0.3, "papel"]] }),
];
