// inclui: 6-pecas.js
const roda6 = [["liberto", 90, 1.95], ["cireneu", -150, 1.9], ["alexandrino", 980, 1.95], ["cilicio", 1220, 1.9]];
const debate6 = (t, f = () => ({}), e = {}) => todos4(t, roda6.map(([q, x, s]) => [q, x, 1245, s]), (q, i, x) => ({ dir: x < 540 ? 1 : -1, cara: "serio", olhar: 0.7, pose: ["leva", "queixo", "maos", "cruzados"][i], ...f(q, i, x) })) + at("estevao", 540, 1260, 2.2, t, { pose: "acolhe", fala: 1, cara: "sereno", olhar: S(t * 1.8) * 0.6, ...e });
const reuNoConselho6 = (t, o = {}) => at("estevao", 540, 1262, 2.05, t, { pose: "maos", cara: "sereno", olhar: 0.1, ...o });
const falsa6 = (q, x, y, s, t, o = {}) => at(q, x, y, s, t, { cara: "serio", fala: 1, pose: "leva", olhar: [[0, 0.6], [1, -0.6], [1.5, 0.6]], ...o });

const MOISES6 = (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sinai6([540, 740, 1.05], t) + cam(c, P("moises", 540, 1290, 2.4, t, { k: 2, pose: "segura", cara: "sereno", olhar: 0.1 }) + g(540, 1050, 1.25, tabuas6()));
};
const GLORIA6 = (t, d) => {
    const u = ease(t / 0.8), c = zum(t, d, 1, 1.09);
    return cam(c, ceu("ouro"), 0.05) + clarao(540, 520, 1200, 1) + raios(540, 480, 1700, t, 34, 0.45 * u) + cam(c, nuvens(t, 1080, 10, "#fff3d6", 1.7) + nuvens(t + 9, 1220, 10, "#ffe6b8", 2));
};

const planos = [
  A6(11, 7, "A palavra do Senhor crescia,", (t, d) => {
    const u = ease(t / (d * 0.85)), c = chaves(t, [[0, 540, 900, 1.25], [d, 540, 760, 1]]);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 700, 800, 0.8) + g(540, 940, 0.9, cidade15("#f3dfb4", "#dcc08c")), 0.45) + cam(c, `<path d="M-1200 1010 Q540 950 2300 1010 V2400 H-1200Z" fill="#c9a860"/>` + vezes(3, (r) => vezes(24, (i) => { const x = -640 + i * 104 + (r % 2) * 52, y = 1080 + r * 80, h = (150 + sem(i + r * 9) * 50) * cl(u * 1.5 - Math.abs(x - 540) / 1900), a = S(t * 1.8 + i * 0.5 + r) * 10; return h < 6 ? "" : `<path d="M${x} ${y} Q${n1(x + a * 0.4)} ${n1(y - h * 0.5)} ${n1(x + a)} ${n1(y - h)}" stroke="#6f9a4a" stroke-width="9" fill="none"/><ellipse cx="${n1(x + a)}" cy="${n1(y - h - 20)}" rx="${n1(14 * u)}" ry="${n1(34 * u)}" fill="#f4d06a"/>`; }))) + poeira(t, 20);
  }, { tr: "luz", musica: "gloria", som: [[0.2, "vento"], [0.8, "passaros"]] }),
  A6(11, 7, "e o número dos discípulos se multiplicava", (t, d) => {
    const c = chaves(t, [[0, 540, 1000, 1.7], [d, 540, 750, 1]]);
    return cam(c, ceu("dia"), 0.06) + cam(c, g(540, 700, 0.95, cidade15("#f0d9ac", "#d9bb86")), 0.4) + cam(c, `<path d="M-1200 700 Q540 640 2300 700 V2400 H-1200Z" fill="#b9c07a"/>` + muitos4(t, [[760, 0.5], [820, 0.6], [890, 0.72], [975, 0.86], [1080, 1.02], [1210, 1.22], [1370, 1.5]], { bracos: 0.4, k: 57 }));
  }, { tr: "funde", som: [[0.5, "risada"]] }),
  A6(11, 7, "muito em Jerusalém;", (t, d) => {
    const c = zum(t, d, 1.08, 1), J = [[-330, 900], [-150, 960], [30, 880], [210, 950], [390, 870], [560, 940], [740, 880], [920, 960], [1090, 890], [1270, 950], [1440, 900]];
    return cam(c, ceu("noite"), 0.06) + cam(c, estrelas(t, 90, 800), 0.1) + cam(c, g(540, 820, 1.3, cidade15("#46507f", "#3a4470")), 0.6) + cam(c, J.map(([x, y], i) => { const u = ease((t - 0.1 - i * 0.12) / 0.3); return g(x, y + 260, 1, `<rect x="-84" y="-150" width="168" height="290" fill="${i % 2 ? "#525c8c" : "#5d6799"}"/><rect x="-92" y="-164" width="184" height="24" fill="#3f4876"/><path d="M-26 -30 V-74 Q0 -106 26 -74 V-30Z" fill="${u > 0.1 ? "#ffd98a" : "#2a315c"}"/>`) + clarao(x, y + 200, 170 * u, 0.7); }).join("") + `<path d="M-1200 1240 H2300 V2400 H-1200Z" fill="#2a315c"/>`);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  A6(12, 7, "também uma grande multidão de sacerdotes", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return atrio4(c, t, "tarde") + cam(c, vezes(8, (i) => at(["sacer", "sacer2", "sacer3"][i % 3], -355 + i * 260, 1105, 1.65, t + i, { dir: i < 4 ? 1 : -1, pose: ["maos", "peito", "ora"][i % 3], cara: i % 2 ? "feliz" : "sereno", olhar: 0.5 })) + todos4(t, [["sacer2", 165, 1255, 1.95], ["sacer", 425, 1265, 1.95], ["sacer3", 685, 1255, 1.95], ["sacer2", 945, 1265, 1.95], ["sacer3", -95, 1265, 1.95], ["sacer", 1205, 1255, 1.95]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: [[0, "maos"], [0.4 + i * 0.15, i % 2 ? "ora" : "maos"]], cara: "feliz", olhar: 0.5 })));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  A6(12, 7, "obedecia à fé.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = ease(t / 0.8);
    return galeria4([540, 740, 1.15], t, "ouro") + doAlto(t, 540, u, 1) + cam(c, todos4(t, [["sacer", 200, 1320, 2.15], ["sacer3", 540, 1335, 2.2], ["sacer2", 880, 1320, 2.15], ["sacer3", -130, 1310, 2.05], ["sacer", 1210, 1310, 2.05]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, ajoelha: [[0.1 + i * 0.1, 0], [0.7 + i * 0.1, 1]], pose: i % 2 ? "noPeito" : "ora", cara: "riso", olhar: 0.2, cima: 0.7 })));
  }, { som: [[0.3, "coro"]], pausa: 0.6 }),

  A6(13, 8, "Estêvão, cheio de graça e de fortaleza,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return rua4([540, 740, 1.2], t, "ouro") + clarao(540, 900, 700, 0.6) + cam(c, at("estevao", 540, 1380, 2.65, t, { anda: t < 0.8 ? "anda" : 0, pose: t < 0.8 ? undefined : [[0, "maos"], [1, "acolhe"]], cara: "feliz", olhar: S(t * 1.6) * 0.5 }) + at("m1", 110, 1290, 2, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + at("h2", 990, 1290, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", musica: "gloria" }),
  A6(13, 8, "fazia grandes prodígios e milagres", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), k = 1, u = ease((t - k) / 0.6);
    return rua4([540, 740, 1.1], t, "ouro") + cam(c, clarao(690, 1030, 420 * u, 0.9) + at("estevao", 300, 1270, 2.3, t, { pose: [[0, "ora"], [0.5, "estende"]], cara: [[0, "reza"], [0.5, "sereno"], [1.6, "feliz"]], olhar: 0.6 }) + at("v2", 760, 1275, 2.1, t, { dir: -1, inclina: [[0, 14], [k, 14], [k + 0.5, 0]], pose: [[0, "maos"], [1.7, "ergue"]], cara: [[0, "triste"], [k + 0.3, "surpresa"], [k + 0.8, "riso"]], olhar: 0.6, cima: [[0, -0.6], [k + 0.4, 0.4]] }) + at("c2", 1030, 1300, 1.9, t, { dir: -1, pose: [[0, "maos"], [k + 0.6, "alegria"]], cara: [[0, "triste"], [k + 0.6, "riso"]], olhar: 0.7 }));
  }, { tr: "funde", som: [[1.1, "coro"]] }),
  A6(13, 8, "entre o povo.", (t, d) => {
    const c = zum(t, d, 1.06, 1);
    return rua4(c, t, "ouro") + cam(c, todos4(t, [["h2", -290, 1215, 1.9], ["m1", -60, 1225, 1.9], ["h4", 140, 1215, 1.9], ["m3", 910, 1225, 1.95], ["h1", 1150, 1215, 1.9], ["m4", 1370, 1225, 1.9]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: ["ergue", "ora", "alegria", "noPeito"][i % 4], cara: "riso", olhar: 0.7 })) + at("estevao", 430, 1250, 2.05, t, { pose: "apontaAlto", cara: "feliz", olhar: 0.2, cima: 0.7 }) + at("v2", 690, 1260, 2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.4 }));
  }, { som: [[0.1, "risada"]], pausa: 0.6 }),

  A6(14, 9, "Alguns da sinagoga chamada dos Libertos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sinagoga6([540, 740, 1.15], t) + cam(c, at("liberto", 350, 1310, 2.4, t, { pose: [[0, "queixo"], [1.4, "cruzados"]], cara: "serio", olhar: 0.6 }) + at("liberto2", 760, 1305, 2.3, t, { dir: -1, pose: "cochicha", fala: 1, cara: "serio", olhar: 0.7 }));
  }, { tr: "funde", musica: "tenso" }),
  A6(14, 9, "dos cireneus, dos alexandrinos", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sinagoga6([540, 740, 1.15], t) + cam(c, at("cireneu", 300, 1310, 2.4, t, { pose: [[0, "maos"], [0.5, "cruzados"]], cara: "serio", olhar: 0.5 }) + at("alexandrino", 780, 1310, 2.4, t, { dir: -1, pose: "lendo4", cara: "serio", olhar: [[0, 0], [1.2, 0.6]], cima: [[0, -0.4], [1.2, 0.1]] }) + g(780, 1060, 0.7, rolo(9)));
  }, { tr: "desliza", som: [[0.7, "papel"]] }),
  A6(14, 9, "e dos que eram da Cilícia e da Ásia", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sinagoga6([540, 740, 1.15], t) + cam(c, at("cilicio", 170, 1310, 2.3, t, { pose: "queixo", cara: "serio", olhar: 0.6 }) + at("h5", 545, 1325, 2.35, t, { pose: [[0, "maos"], [1, "peito"]], cara: "serio", olhar: 0.4 }) + at("h1", 920, 1310, 2.3, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.6 }));
  }, { tr: "desliza" }),
  A6(14, 9, "levantaram-se para discutir com Estêvão.", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return sinagoga6(c, t) + cam(c, debate6(t, (q, i) => ({ fala: i % 2 ? 0 : 1, pose: [[0, "maos"], [0.3 + i * 0.25, ["leva", "umDedo4", "leva", "cruzados"][i]]] }), { fala: 0, pose: "maos" }));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  A6(15, 10, "Mas não podiam resistir à sabedoria", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return sinagoga6([540, 740, 1.15], t) + cam(c, clarao(540, 900, 620, 0.6) + at("cireneu", 130, 1300, 2.1, t, { pose: [[0, "leva"], [0.9, "queixo"]], fala: [[0, 1], [0.8, 0]], cara: [[0, "serio"], [0.9, "surpresa"]], olhar: 0.7 }) + at("alexandrino", 950, 1300, 2.1, t, { dir: -1, pose: [[0, "maos"], [1.3, "nosOlhos"]], cara: [[0, "serio"], [1.2, "surpresa"]], olhar: 0.7 }) + at("estevao", 540, 1340, 2.45, t, { pose: "acolhe", fala: 1, cara: "sereno", olhar: S(t * 2) * 0.6 }));
  }, { tr: "funde", musica: "sereno" }),
  A6(15, 10, "e ao Espírito que nele falava.", (t, d) => {
    const u = ease(t / 1);
    return sinagoga6([540, 740, 1.25], t) + multiplica("#7a6a9a", 0.35) + doAlto(t, 540, u, 1.4) + pombaDeLuz(540, lerp(320, 430, u) + S(t * 2) * 8, 1.3, t) + estevaoDeLuz6(540, 1440, 2.75, t, u * 0.6, { pose: [[0, "noPeito"], [1.1, "leva"]], fala: 1, cara: "sereno", cima: 0.2 });
  }, { tr: "luz", som: [[0.1, "vento"], [0.7, "coro"]], pausa: 0.5 }),

  A6(16, 11, "Então subornaram alguns homens", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.5) / 0.8);
    return rua4([540, 740, 1.2], t, "noite", 0.35) + multiplica("#5a5490", 0.35) + cam(c, clarao(540, 1040, 420, 0.7) + at("cilicio", 270, 1300, 2.35, t, { pose: [[0, "oferece"], [1.4, "umDedo4"]], cara: "serio", olhar: [[0, -0.7], [0.5, 0.7]] }) + at("falso1", 800, 1300, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.6, "oferece"]], cara: [[0, "surpresa"], [1.2, "serio"]], olhar: [[0, 0.6], [1.6, -0.7]] }) + g(lerp(430, 640, u), 1085 - 36 * S(u * PI), 0.85, bolsinha(1.1)) + g(545, 1300, 0.9, gato4(t)));
  }, { tr: "funde", musica: "tenso", som: [[0.4, "sombra"]] }),
  A6(16, 11, "para dizerem que o tinham ouvido", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return rua4([540, 740, 1.25], t, "noite", 0.35) + multiplica("#5a5490", 0.35) + cam(c, clarao(540, 940, 460, 0.6) + at("cilicio", 170, 1320, 2.3, t, { pose: "cochicha", fala: 1, cara: "serio", olhar: 0.7, inclina: 6 }) + at("falso1", 545, 1330, 2.35, t, { pose: [[0, "queixo"], [1.1, "maos"]], cara: "serio", olhar: -0.6 }) + at("falso2", 920, 1320, 2.3, t, { dir: -1, pose: "ouvidos", cara: "serio", olhar: 0.7 }));
  }),
  A6(16, 11, "proferir palavras de blasfêmia", (t, d) => casaDosIrmaos5([540, 740, 1.1], t, 0.75) + multiplica("#5a5490", 0.3) + falsa6("falso1", 330, 1400, 2.65, t, { pose: [[0, "leva"], [0.9, "tapa"]], cara: [[0, "serio"], [0.9, "surpresa"]] }) + op(ease((t - 0.3) / 0.4), balao(790, 610, 1.6, g(0, 92, 0.62, multiplica("#fff", 0) + at("estevao", 0, 0, 1.1, t, { cara: "sereno", pose: "maos", olhar: 0 })))), { tr: "funde" }),
  A6(16, 11, "contra Moisés e contra Deus.", emDois(0.5, MOISES6, GLORIA6), { tr: "luz", musica: "sereno", som: [[0.9, "vento"]], pausa: 0.5 }),
  A6(17, 12, "Assim amotinaram o povo, os anciãos e os escribas;", (t, d) => {
    const c = chaves(t, [[0, 360, 780, 1.1], [d, 720, 780, 1.04]]);
    return rua4(c, t, "tarde") + multiplica("#8a6a7a", 0.25) + cam(c, falsa6("falso1", 150, 1245, 2.05, t, { pose: "leva", olhar: 0.7 }) + todos4(t, [["falso2", 400, 1240, 2], ["m3", 640, 1245, 1.95], ["ch4", 890, 1240, 2.05], ["escriba", 1140, 1240, 2], ["cilicio", -110, 1240, 2], ["h1", 1390, 1240, 1.95]], (q, i, x) => ({ dir: x < 640 ? (i % 2 ? 1 : -1) : -1, pose: [[0, "maos"], [0.4 + i * 0.3, ["tapa", "ouvidos", "nega", "umDedo4", "cochicha", "ergue"][i]]], cara: [[0, "surpresa"], [0.8 + i * 0.3, i === 1 ? "triste" : "bravo"]], fala: i % 2 ? 1 : 0, olhar: 0.7 })));
  }, { tr: "funde", musica: "tenso", som: [[0.5, "batida"]] }),
  A6(17, 12, "e, juntos, caíram sobre ele,", (t, d) => {
    const u = ease(t / 1), c = zum(t, d, 1.02, 1.1);
    return rua4([540, 740, 1.15], t, "tarde") + multiplica("#7a5a72", 0.35) + cam(c, clarao(540, 980, 420, 0.7) + at("estevao", 540, 1250, 2.15, t, { pose: [[0, "acolhe"], [0.6, "maos"]], cara: [[0, "feliz"], [0.5, "surpresa"], [1.1, "sereno"]], olhar: [[0, 0.3], [0.5, -0.6], [1, 0]] }) + todos4(t, [["cilicio", lerp(-420, 200, u), 1262, 2.1], ["falso2", lerp(-650, -60, u), 1250, 2.05], ["liberto", lerp(1500, 880, u), 1262, 2.1], ["falso1", lerp(1730, 1140, u), 1250, 2.05]], (q, i, x) => ({ dir: i < 2 ? 1 : -1, anda: u < 0.96 ? "corre" : 0, pose: u < 0.96 ? undefined : "maos", cara: "bravo", olhar: 0.7 })));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A6(17, 12, "agarraram-no e o levaram ao conselho.", (t, d) => {
    const x = anda4(t, d, 380, 620), c = [lerp(480, 590, t / d), 780, 1.05];
    return rua4(c, t, "tarde") + multiplica("#7a5a72", 0.35) + cam(c, at("falso2", x - 480, 1235, 2, t, { anda: "anda", cara: "bravo", olhar: 0.6 }) + at("liberto", x - 250, 1255, 2.1, t, { anda: "anda", cara: "bravo", olhar: 0.6 }) + at("cilicio", x + 260, 1255, 2.1, t, { anda: "anda", cara: "bravo", olhar: -0.4 }) + at("falso1", x + 490, 1235, 2, t, { anda: "anda", cara: "serio", olhar: 0.6 }) + clarao(x, 950, 260, 0.5) + at("estevao", x, 1250, 2.15, t, { anda: "anda", pose: "amarrado", cara: "sereno", olhar: 0.3, cima: 0.3 }));
  }, { tr: "funde", som: [[0.1, "passos"], [1.2, "passos"]], pausa: 0.5 }),

  A6(18, 13, "Apresentaram falsas testemunhas,", (t, d) => {
    const c = zum(t, d, 1.08, 1), u = ease(t / 1);
    return plenario4(c, t, () => ({ olhar: 0.3 }), { vao: [330, 330] }) + cam(c, reuNoConselho6(t) + falsa6("falso1", lerp(-60, 170, u), 1262, 2, t, { fala: 0, anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "maos", olhar: S(t * 4) * 0.7 }) + falsa6("falso2", lerp(-300, -80, u), 1255, 1.95, t, { fala: 0, anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "maos" }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A6(18, 13, "que diziam: “Este homem não cessa", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaPerto4(t, 540, 1.25) + cam(c, at("estevao", 800, 1330, 2.3, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.5 }) + falsa6("falso1", 300, 1330, 2.4, t, { pose: [[0, "maos"], [0.5, "leva"]], cara: "bravo" }));
  }, { tr: "funde" }),
  A6(18, 13, "de proferir palavras contra o lugar santo", (t, d) => {
    const c = zum(t, d, 1, 1.09);
    return atrio4(c, t, "ouro") + cam(c, clarao(540, 700, 700, 0.6) + at("sacer", 330, 1240, 1.75, t, { pose: "ora", cara: "reza", olhar: 0.4 }) + at("sacer3", 750, 1240, 1.75, t, { dir: -1, pose: "ergue", cara: "sereno", olhar: 0.3, cima: 0.8 })) + bando(240 + t * 150, 420, t, 5, "#fff");
  }, { tr: "luz", musica: "sereno" }),
  A6(18, 13, "e contra a lei.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return salaPerto4(t, 540, 1.2) + clarao(540, 900, 640, 0.9) + cam(c, g(540, 1160, 1.2, mesa(300)) + g(540, 925, 1.6, rolo(t + 0.5))) + cam(c, at("escriba", 130, 1330, 2.1, t, { pose: "peito", cara: "serio", olhar: 0.7, cima: 0.3 }) + at("ch4", 960, 1330, 2.1, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7, cima: 0.3 }));
  }, { tr: "funde", som: [[0.1, "papel"]] }),
  A6(19, 14, "Nós o ouvimos dizer que esse Jesus Nazareno", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaPerto4(t, 540, 1.25) + multiplica("#6a6090", 0.25) + cam(c, op(ease((t - 1) / 0.8), clarao(330, 640, 460, 1) + jesus(330, 780, 1.45, t, { pose: "acolhe", cara: "feliz", luz: 1, olhar: 0.2 }) + nuvens(t, 800, 5, "#fff3d6", 0.9)) + at("estevao", 330, 1330, 2.2, t, { pose: [[0, "maos"], [1.2, "noPeito"]], cara: [[0, "sereno"], [1.4, "feliz"]], olhar: [[0, 0.4], [1.2, 0]], cima: [[0, 0], [1.2, 0.8]] }) + falsa6("falso2", 830, 1330, 2.25, t, { dir: -1, pose: "leva", cara: "bravo" }));
  }, { tr: "funde", som: [[1.1, "coro"]] }),
  A6(19, 14, "há de destruir este lugar", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaPerto4(t, 540, 1.25) + cam(c, falsa6("falso1", 350, 1400, 2.55, t, { pose: [[0, "leva"], [0.9, "abre"]], cara: "bravo" }) + balao(800, 600, 1.6, g(0, 62, 0.4, fachada4(1, "ouro"), S(t * 14) * 2.5)));
  }, { tr: "funde", som: [[0.4, "batida"]] }),
  A6(19, 14, "e mudar as tradições que Moisés nos deixou.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return moldura(sinai6([540, 740, 1.05], t) + cam(c, P("moises", 270, 1250, 2.2, t, { k: 2, pose: "oferece", mao: g(-6, -34, 0.62, tabuas6()), cara: "sereno", olhar: 0.6 }) + todos4(t, [["h4", 800, 1262, 2], ["m1", 1030, 1255, 1.95], ["h1", 1250, 1250, 1.9]], (q, i) => ({ dir: -1, ajoelha: 1, pose: i % 2 ? "ora" : "noPeito", cara: "feliz", olhar: 0.7, cima: 0.5 }))), 0.7);
  }, { tr: "luz", musica: "sereno", pausa: 0.5 }),

  A6(20, 15, "Todos os que estavam sentados no conselho", (t, d) => {
    const c = chaves(t, [[0, 260, 730, 1.2], [d, 820, 730, 1.2]]);
    return plenario4(c, t, (i) => ({ pose: ["cruzados", "maos", "queixo", "peito"][i % 4], cara: i % 3 ? "serio" : "sereno", olhar: 0.6 }));
  }, { tr: "funde", musica: "sereno" }),
  A6(20, 15, "fixaram nele os olhos", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), v = (k) => [[0, "serio"], [k, "surpresa"]];
    return salaPerto4(t, 540, 1.3) + clarao(540, 1150, 900 * ease(t / 1), 0.7) + cam(c, at("ch1", 170, 1350, 2.4, t, { pose: [[0, "cruzados"], [0.7, "maos"]], cara: v(0.6), olhar: 0.4 }) + at("caifas", 540, 1370, 2.5, t, { pose: [[0, "maos"], [0.9, "noPeito"]], cara: v(0.8), olhar: 0 }) + at("gamaliel", 915, 1350, 2.4, t, { dir: -1, pose: [[0, "queixo"], [1, "maos"]], cara: [[0, "sereno"], [0.7, "surpresa"]], olhar: 0.4 }));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  A6(20, 15, "e viram o seu rosto", (t, d) => {
    const c = zum(t, d, 1.08, 1.14, 540, 780), u = ease(t / 1.1);
    return plenario4(c, t, (i) => ({ pose: i % 2 ? "maos" : "tapa", cara: "surpresa", olhar: 0.3 }), { vao: [540, 150] }) + multiplica("#5a5490", 0.4 * u) + doAlto(t, 540, u, 1) + cam(c, estevaoDeLuz6(540, 1262, 2.1, t, u, { cima: 0.3 }));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  A6(20, 15, "como o rosto de um anjo.", (t, d) => {
    const u = ease((t + 0.6) / 1.2);
    return salaPerto4(t, 540, 1.4) + multiplica("#5a5490", 0.5) + feixe(540, -300, 540, 1500, 120, 560, 0.7) + estevaoDeLuz6(540, lerp(1520, 1560, ease(t / d)), 3.3, t, u, { pose: "noPeito", cara: "feliz", olhar: 0, cima: 0.4 }) + poeira(t, 30, "#fff6d0");
  }, { tr: "luz", som: [[0.3, "coro"]], pausa: 1.2 }),
];
