// inclui: 5-pecas.js
const FESTA5 = ["alegria", "ora", "ergue", "peito"];
const alegres5 = (t, l) => todos4(t, l, (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: FESTA5[i % 4], cara: "riso", olhar: 0.7 }));
const muletas5 = (u, x, y) => g(x + 150 * u, y, 1, `<path d="M0 0 V-240" stroke="#7d5230" stroke-width="16" stroke-linecap="round"/><path d="M-32 -240 H32" stroke="#7d5230" stroke-width="16" stroke-linecap="round"/>`, 84 * u);
const planos = [
  A5(22, 12, "Pelas mãos dos apóstolos", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease((t - 0.4) / 0.8);
    return galeria4([540, 740, 1.15], t, "dia") + clarao(560, 960, 560 * u, 0.8) + cam(c, pedroAt(330, 1290, 2.4, t, { pose: [[0, "ora"], [0.5, "impoe4"]], cara: [[0, "reza"], [1.2, "sereno"]], olhar: 0.5, cima: -0.2 }) + at("v2", 640, 1340, 2, t, { dir: -1, ajoelha: 1, pose: "ora", cara: [[0, "reza"], [1.4, "riso"]], olhar: 0.3, cima: [[0, 0], [1.4, 0.6]] }) + at("joao", 930, 1285, 2.2, t, { dir: -1, pose: "ora", cara: "reza", olhar: 0.6 }));
  }, { tr: "luz", musica: "gloria", som: [[0.4, "coro"]] }),
  A5(22, 12, "aconteciam muitos milagres e prodígios entre o povo.", (t, d) => {
    const c = chaves(t, [[0, 400, 780, 1.1], [d, 680, 780, 1.06]]), k = 1.1, u = sai((t - k) / 0.5);
    return rua4(c, t, "dia") + cam(c, at("andre", -60, 1250, 2.05, t, { pose: "leva", cara: "riso", olhar: 0.7 }) + at("h4", 200, 1255, 2.05, t, { pose: [[0, "maos"], [k, "ergue"]], cara: [[0, "triste"], [k, "riso"]], cima: [[0, 0], [k, 0.7]] }) + muletas5(u, 300, 1262) + at("tiago", 560, 1250, 2.1, t, { pose: "leva", cara: "riso", olhar: 0.7 }) + at("m3", 820, 1255, 2.05, t, { dir: -1, pose: [[0, "nosOlhos"], [1.7, "noPeito"]], cara: [[0, "triste"], [1.7, "riso"]], olhar: [[0, 0], [1.9, 0.6]], cima: [[0, 0], [1.8, 0.7]] }) + at("c1", 1030, 1270, 1.95, t, { dir: -1, pose: "alegria", cara: "riso" }) + at("mateus", 1260, 1250, 2.05, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }));
  }, { tr: "desliza", som: [[1.2, "batida"], [2, "risada"]] }),
  A5(23, 12, "E todos os que criam se reuniam, bem unidos, no Pórtico de Salomão.", (t, d) => {
    const c = zum(t, d, 1.12, 1);
    return galeria4(c, t, "ouro") + cam(c, doze5(t, (i, q) => ({ pose: q === "pedro" ? "acolhe" : i % 3 ? "maos" : "noPeito", cara: "riso", fala: q === "pedro" ? 1 : 0 }), { y: 1230, s: 1.75 }));
  }, { tr: "funde" }),
  A5(24, 13, "Dos outros, ninguém tinha coragem de se juntar a eles,", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), e = 34 * S(t * 2.2);
    return galeria4([540, 740, 1.05], t, "dia") + cam(c, at("h1", 90 + e * 0.4, 1230, 1.95, t, { pose: [[0, "maos"], [1.2, "peito"]], cara: "surpresa", olhar: 0.8 }) + at("h6", 325 + e * 0.4, 1250, 2, t, { pose: "queixo", cara: "surpresa", olhar: 0.8 }) + g(550, 1262, 1.35, coluna4(0, 0, 700, 1, "dia")) + at("m4", -160, 1245, 1.95, t, { pose: "cochicha", cara: "surpresa", olhar: 0.8 }) + g(880, 1130, 0.78, pedroAt(-40, 0, 1.7, t, { pose: "prega", fala: 1, cara: "riso", olhar: -0.4 }) + at("joao", 210, 0, 1.6, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 })));
  }, { tr: "funde", musica: "caminho" }),
  A5(24, 13, "mas o povo os elogiava muito.", (t, d) => {
    const c = zum(t, d, 1.05, 1);
    return rua4(c, t, "dia") + cam(c, alegres5(t, [["m1", -300, 1200, 1.85], ["h5", -90, 1215, 1.85], ["v1", 120, 1205, 1.85], ["h2", 960, 1205, 1.85], ["m2", 1170, 1215, 1.85], ["h3", 1380, 1200, 1.85]]) + pedroAt(430, 1250, 2.1, t, { pose: [[0, "maos"], [0.8, "apontaAlto"]], cara: "feliz", olhar: 0.2, cima: [[0, 0], [0.8, 0.6]] }) + at("joao", 690, 1250, 2, t, { dir: -1, pose: [[0, "maos"], [0.8, "ora"]], cara: "riso", olhar: 0.4 }) + todos4(t, [["c2", 250, 1320, 1.8], ["c3", 870, 1320, 1.8]], (q, i) => ({ dir: i ? -1 : 1, pose: "alegria", cara: "riso" })));
  }, { tr: "funde", som: [[0.3, "risada"]] }),
  A5(25, 14, "E crescia cada vez mais o número de homens e mulheres", (t, d) => {
    const c = chaves(t, [[0, 440, 780, 1.1], [d, 640, 780, 1.04]]);
    return atrio4(c, t, "dia") + cam(c, muitos4(t, [[1040, 0.9], [1100, 1.02]], { bracos: 0.15 }) + todos4(t, [["h3", -240, 1240, 1.95], ["m2", 10, 1250, 1.95], ["h5", 270, 1240, 2], ["m5", 540, 1255, 2], ["h1", 810, 1240, 2], ["m3", 1070, 1250, 1.95], ["h2", 1320, 1240, 1.95]], (q, i, x) => ({ dir: i % 2 ? -1 : 1, pose: ["leva", "maos", "peito", "ora"][i % 4], cara: "riso", olhar: 0.7 })));
  }, { tr: "funde" }),
  A5(25, 14, "que acreditavam no Senhor.", (t, d) => {
    const c = chaves(t, [[0, 540, 1010, 1.75], [0.9, 540, 1010, 1.65], [d, 540, 740, 0.98]]);
    return cam(c, ceu("dia"), 0.06) + cam(c, g(540, 700, 0.95, cidade15("#f0d9ac", "#d9bb86")), 0.4) + cam(c, `<path d="M-1200 700 Q540 640 2300 700 V2400 H-1200Z" fill="#b9c07a"/>` + muitos4(t, [[760, 0.5], [820, 0.6], [890, 0.72], [975, 0.86], [1080, 1.02], [1210, 1.22], [1370, 1.5]], { bracos: 0.35, k: 9 }) + vezes(26, (i) => brasa(-420 + (i % 13) * 160, 1010 + Math.floor(i / 13) * 130 + (i % 3) * 20, 0.24, t + i, ease((t - 0.2 - (i % 7) * 0.12) / 0.4))));
  }, { tr: "funde", som: [[0.4, "passaros"]] }),

  A5(26, 15, "Por isso levavam os doentes para as ruas", (t, d) => {
    const x = lerp(-60, 260, t / d), c = [540, 780, 1.03], b = S(t * 9) * 6;
    return rua4(c, t, "dia") + cam(c, at("h1", x - 60, 1220, 2, t, { anda: "anda", cara: "sereno", olhar: 0.6 }) + at("mo2", x + 640, 1220, 2, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + g(0, b, 1, leito4("idoso", x + 290, 1130, 0.98, t, { cara: "triste", manta: "#8fae9a" }) + `<path d="M${x - 60} 1132 H${x + 640}" stroke="#7d5230" stroke-width="15" stroke-linecap="round"/>`) + at("c4", x - 330, 1265, 1.9, t, { anda: "anda", pose: "carrega", cara: "feliz", mao: g(20, -20, 0.5, jarro()) }) + at("m2", 1200, 1220, 1.95, t, { dir: -1, pose: "leva", cara: "feliz", olhar: 0.6 }));
  }, { tr: "desliza", musica: "sereno", som: [[0.1, "passos"]] }),
  A5(26, 15, "e os punham em camas e esteiras, para que,", (t, d) => {
    const c = chaves(t, [[0, 320, 780, 1.06], [d, 740, 780, 1.06]]);
    return rua4(c, t, "dia") + cam(c, at("m1", 20, 1130, 1.8, t, { pose: "maos", cara: "sereno", olhar: 0.5, cima: -0.4 }) + at("h4", 800, 1130, 1.8, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.5, cima: -0.4 }) + leito4("idosa", 120, 1210, 0.92, t, { cara: "triste", manta: "#b58fb0" }) + leito4("homem", 780, 1210, 0.92, t, { cara: "triste", manta: "#8fa6c0" }) + leito4("menino", 1430, 1210, 0.8, t, { cara: "triste", manta: "#d9b06a" }) + leito4("mulher", -520, 1210, 0.9, t, { cara: "triste", manta: "#a9c08a" }) + g(445, 1215, 0.8, gato4(t)));
  }, { tr: "funde", larga: [540, 900, 1] }),
  A5(27, 15, "quando Pedro passasse,", (t, d) => {
    const x = lerp(120, 470, t / d), c = zum(t, d, 1.02, 1.06);
    return rua4(c, t, "ouro") + cam(c, clarao(100, 620, 520, 0.7) + sombra5(x, 1190, 2.1, 0.8) + pedroAt(x, 1190, 2.2, t, { anda: "anda", cara: "riso", olhar: [[0, 0.6], [1, -0.2]], cima: -0.2 }) + at("joao", x - 300, 1180, 2, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + at("m2", 930, 1180, 1.95, t, { dir: -1, pose: "ora", cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.7 }) + at("h5", 1190, 1180, 1.95, t, { dir: -1, pose: "apontaAlto", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A5(27, 15, "ao menos a sombra dele cobrisse algum deles,", (t, d) => {
    const u = ease(t / (d * 0.9)), c = zum(t, d, 1.05, 1.15, 560, 960), x = lerp(230, 640, u);
    return rua4([540, 740, 1.35], t, "ouro") + cam(c, `<rect x="-900" y="965" width="2900" height="1000" fill="#e8c890"/>` + pedroAt(x + 60, 1060, 1.8, t, { anda: "anda", cara: "feliz", olhar: 0.4, cima: -0.5 }) + leito4("idoso", 560, 1240, 1.05, t, { cara: [[0, "triste"], [d * 0.55, "surpresa"]], manta: "#8fae9a" }) + sombra5(x + 60, 1060, 2.9, 1) + clarao(330, 1130, 300 * ease((t - d * 0.5) / 0.6), 0.55));
  }, { som: [[0.1, "passos"], [1.4, "coro"]] }),
  A5(27, 15, "e ficassem livres das suas doenças.", (t, d) => {
    const c = zum(t, d, 1.02, 1.06), k = 0.8;
    return rua4(c, t, "ouro") + cam(c, g(560, 1240, 1.3, `<path d="M-300 -14 H300 L320 26 H-320Z" fill="#c98f52"/><path d="M-300 -14 H300 L304 -4 H-304Z" fill="#e6b478"/>`) + at("h4", 440, 1235 + salto(t, 1.1, 110, 0.55) + salto(t, 1.8, 130, 0.55), 2.15, t, { ajoelha: [[0.1, 1], [k, 0]], pose: [[0, "maos"], [k, "alegria"]], cara: [[0, "surpresa"], [0.6, "riso"]], cima: [[0, 0], [k, 0.4]] }) + at("m1", 780, 1245, 2.05, t, { dir: -1, pose: [[0, "tapa"], [1, "abraca"]], cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.7, lagrima: t < 1.4 ? 1 : 0 }) + at("c4", 130, 1270, 1.95, t, { pose: "alegria", cara: "riso", olhar: 0.6 }) + g(1010, 1215, 0.62, pedroAt(0, 0, 1.9, t, { anda: "anda", cara: "riso", olhar: -0.6 })));
  }, { tr: "luz", som: [[0.7, "risada"], [1.4, "risada"]] }),
  A5(28, 16, "Das cidades vizinhas também vinha muita gente a Jerusalém,", (t, d) => {
    const c = zum(t, d, 1.08, 1), F = [[1050, 0.5, -80], [1110, 0.7, -160], [1190, 0.95, -60], [1290, 1.25, -140]];
    return cam(c, ceu("dia"), 0.07) + cam(c, nuvem(-160 + t * 14, 330, 1) + nuvem(760 + t * 10, 270, 0.9), 0.2) + cam(c, monte(860, 60, 0.7, "#c3d6a4"), 0.35) + cam(c, g(880, 900, 0.72, cidade15("#f3dfb4", "#dcc08c")), 0.5) + cam(c, `<path d="M-1200 900 Q540 840 2300 900 V2400 H-1200Z" fill="#a9c27a"/><path d="M860 890 Q560 990 300 1100 Q0 1230 -500 1420 V1700 H900 Q500 1420 720 1180 Q880 1020 960 890Z" fill="#ead6a0"/>` + F.map(([y, s, x0], r) => vezes(6, (i) => at(["h2", "m4", "h5", "v2", "h1", "m3", "mo1", "m1"][(i + r * 3) % 8], x0 + 700 - r * 150 + i * -190 * s * 1.1 + t * 40 * s, y + i * 13 * s, s * 1.45, t, { anda: "anda", cara: "riso", olhar: 0.5 }))).join(""));
  }, { tr: "desliza", musica: "caminho", som: [[0.2, "passos"], [1.6, "passos"]] }),
  A5(28, 16, "trazendo os doentes", (t, d) => {
    const x = lerp(260, 520, t / d), c = [lerp(480, 600, t / d), 780, 1.03];
    return estrada(c, t, "dia") + cam(c, at("h3", x + 320, 1235, 2.05, t, { anda: "anda", cara: "feliz", olhar: -0.4 }) + g(x, 1255, 1.35, jumento(t, 1)) + g(x - 40, 1255 - 158 + S(t * 8) * 4, 1, at("v1", 0, 0, 1.4, t, { ajoelha: 1, pose: "maos", cara: "triste", olhar: 0.6 })) + at("c3", x - 300, 1265, 1.95, t, { anda: "anda", cara: "feliz", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.2, "passos"]], larga: [540, 880, 1] }),
  A5(28, 16, "e os que eram atormentados por espíritos impuros.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 1.2) / 0.9);
    return rua4([540, 740, 1.2], t, "tarde") + multiplica("#7a6aa0", 0.5 * (1 - u)) + cam(c, clarao(300, 900, 560 * (0.4 + 0.6 * u), 0.7) + op(0.75 * (1 - u), `<path d="M${n1(520 - 200 * u)} 1290 Q470 1000 560 760 Q700 ${n1(560 + S(t * 3) * 20)} 860 740 Q980 980 900 1290Z" fill="#1f1636"/>`) + pedroAt(240, 1270, 2.3, t, { pose: [[0, "ora"], [0.8, "estende"]], cara: "sereno", olhar: 0.6 }) + at("h6", 720, 1280, 2.2, t, { dir: -1, pose: [[0, "cobre"], [1.6, "noPeito"]], cara: [[0, "triste"], [1.6, "feliz"]], olhar: 0.6, cima: [[0, -0.4], [1.6, 0.4]] }));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  A5(28, 16, "E todos eram curados.", (t, d) => {
    const c = zum(t, d, 1.05, 1);
    return rua4(c, t, "ouro") + cam(c, alegres5(t, [["h2", -290, 1215, 1.9], ["m3", -60, 1225, 1.9], ["h6", 170, 1215 + salto(t % 0.9, 0.1, 50, 0.6), 1.95], ["v1", 420, 1230, 1.95], ["h4", 670, 1215 + salto((t + 0.4) % 0.9, 0.1, 70, 0.6), 1.95], ["m4", 920, 1225, 1.9], ["mo1", 1150, 1215, 1.9], ["m1", 1370, 1225, 1.9]]) + todos4(t, [["c1", 290, 1320, 1.8], ["c4", 800, 1320, 1.8]], (q, i) => ({ dir: i ? -1 : 1, pose: "alegria", cara: "riso" }))) + bando(200 + t * 180, 400, t, 6, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0.2, "risada"], [0.9, "coro"]], pausa: 0.8 }),
];
