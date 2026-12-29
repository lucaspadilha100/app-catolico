// inclui: 4-pecas.js
const contente4 = (t, x, y, s, o = {}) => at("curado", x, y + salto(t % 1.1, 0.15, 26 * s, 0.45), s, t, { cara: "riso", ...o });
const mar4 = (c, t, gente, o = {}) => mar(c, t, { barco: 1.7, gente, ...o });
const PES4 = { olhar: 0, cima: -0.9 };
const janela4 = (c, t, dentro) => ret("#6d6288") + cam(c, `<rect x="-1200" y="-500" width="3500" height="2000" fill="#6d6288"/>${vezes(20, (i) => `<rect x="${-1120 + (i % 5) * 700 + (Math.floor(i / 5) % 2) * 330}" y="${120 + Math.floor(i / 5) * 260}" width="280" height="96" rx="14" fill="#5a5078" opacity=".7"/>`)}<clipPath id="jan4"><path d="M120 1020 V520 Q540 250 960 520 V1020Z"/></clipPath><g clip-path="url(#jan4)"><rect x="100" y="240" width="880" height="800" fill="url(#ceu-dia)"/>${dentro}</g><path d="M120 1020 V520 Q540 250 960 520 V1020Z" fill="none" stroke="#a698b2" stroke-width="42"/><rect x="60" y="1006" width="960" height="44" rx="10" fill="#a698b2"/><path d="M-1200 1180 H2300 V2400 H-1200Z" fill="#574e70"/>`);

const ADMIRAM4 = (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return salaPerto4(t, 540, 1.2) + cam(c, at("ch4", 150, 1330, 2.4, t, { pose: [[0, "cruzados"], [0.4, "queixo"]], cara: "surpresa", olhar: 0.5 }) + at("gamaliel", 540, 1350, 2.5, t, { pose: [[0, "maos"], [0.3, "peito"]], cara: [[0, "surpresa"], [0.8, "feliz"]], olhar: 0.2 }) + at("ch3", 930, 1330, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.5, "tapa"]], cara: "surpresa", olhar: 0.5 }) + at("ch2", -230, 1330, 2.3, t, { pose: "queixo", cara: "surpresa", olhar: 0.5 }) + at("ch1", 1310, 1330, 2.3, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.5 }));
};
const COMJESUS4 = (t, d) => {
    const x = lerp(380, 560, t / d), c = [x + 40, 780, 1.04];
    return moldura(praia(c, t, "dia") + cam(c, clarao(x, 850, 560, 0.7) + pedroAt(x - 335, 1240, 2.05, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + at("joao", x + 325, 1240, 1.95, t, { anda: "anda", cara: "riso", olhar: -0.6 }) + J(x, 1230, 2.2, t, { anda: "anda", cara: "feliz", olhar: S(t * 1.8) * 0.6 }) + g(x - 640, 1190, 0.9, ovelha(t * 2))) + bando(200 + t * 150, 400, t, 5, "#fff"), 0.8);
};
const planos = [
  A4(19, 13, "Eles viram a firmeza de Pedro e de João", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 820);
    return salaPerto4(t, 540, 1.25) + clarao(540, 820, 720, 0.5) + cam(c, pedroAt(370, 1330, 2.6, t, { pose: "parado", cara: "sereno", olhar: 0.2, cima: 0.1 }) + at("joao", 730, 1330, 2.5, t, { pose: [[0, "maos"], [0.8, "noPeito"]], cara: "sereno", olhar: [[0, -0.5], [1.2, 0]] }));
  }, { tr: "funde", musica: "caminho" }),
  A4(19, 13, "e sabiam que eram homens simples, sem estudo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), k = d * 0.52;
    return t < k ? imaginado(mar4(c, t, pedroAt(-120, -6, 1.25, t, { pose: "suspende", cara: "riso", olhar: 0.6 }) + at("joao", 120, -6, 1.15, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + g(-10, -290, 0.7, peixe(1.1), 20 + S(t * 12) * 16)))
      : imaginado(casaDentro([540, 740, 1.15], t) + cam(c, at("escriba", 860, 1250, 2.1, t, { dir: -1, pose: "leva", cara: "serio", olhar: 0.7 }) + pedroAt(380, 1290, 2.4, t - k, { pose: "lendo4", cara: [[0, "serio"], [0.8, "surpresa"]], olhar: S(t * 3) * 0.3, cima: -0.5, inclina: [[0, 0], [0.4, 0], [0.9, 13]] }) + g(380, 1010, 0.86, rolo(9), 180)));
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  A4(19, 13, "Por isso ficaram admirados, e reconheciam", ADMIRAM4, { tr: "funde" }),
  A4(19, 13, "que os dois tinham estado com Jesus.", COMJESUS4, { tr: "luz", som: [[0.2, "agua"], [0.8, "coro"]] }),
  A4(20, 14, "Mas viam também ali, de pé, ao lado deles, o homem que tinha sido curado,", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1.4], [d * 0.8, 540, 790, 1.04]]);
    return salaPerto4(t, 540, 1.2) + cam(c, clarao(540, 900, 520, 0.5) + pedroAt(190, 1255, 2.15, t, { pose: "leva", cara: "riso", olhar: 0.7 }) + at("joao", 890, 1255, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + at("curado", 540, 1260 + salto(t, 0.3, 30, 0.35) + salto(t, 0.8, 30, 0.35), 2.35, t, { pose: [[0, "maos"], [1.6, "acena"]], cara: "riso", olhar: 0, cima: [[0, -0.7], [1.6, 0]] }));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  A4(20, 14, "e não podiam dizer nada contra isso.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return salaPerto4(t, 540, 1.25) + cam(c, at("ch1", 180, 1350, 2.45, t, { pose: [[0, "umDedo4"], [0.9, "queixo"]], cara: [[0, "bravo"], [0.9, "surpresa"]], fala: [[0, 1], [0.35, 0], [0.6, 1], [0.8, 0]], olhar: 0.5 }) + at("caifas", 580, 1370, 2.5, t, { pose: [[0, "cruzados"], [1.2, "ombros4"]], cara: "serio", olhar: [[0, 0.3], [1.2, -0.7]] }) + at("alexandre", 985, 1350, 2.4, t, { dir: -1, pose: [[0, "maos"], [1.5, "nosOlhos"]], cara: "surpresa", olhar: 0.5 }) + at("joaoS", -200, 1340, 2.4, t, { pose: "queixo", cara: "surpresa", olhar: 0.5 }));
  }, { pausa: 0.7 }),

  A4(21, 15, "Então mandaram que os dois saíssem do conselho", (t, d) => {
    const u = t / d, c = zum(t, d, 1.05, 1);
    return porta4(c, t, 0.9 - 0.75 * ease((t - 1.4) / 0.8), { tipo: "conselho", luz: 0.6 }) + cam(c, todos4(t, [["g1", lerp(330, -110, u), 1200, 1.95], ["pedro", lerp(540, 170, u), 1230, 2.05], ["joao", lerp(700, 480, u), 1235, 1.95], ["curado", lerp(860, 800, u), 1245, 2]], (q) => ({ dir: q === "curado" ? 1 : -1, anda: "anda", cara: q[0] === "g" ? "serio" : "sereno", olhar: 0.5 })));
  }, { tr: "funde", som: [[0.1, "passos"], [2, "porta"]] }),
  A4(21, 15, "e começaram a discutir entre si:", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return plenario4(c, t, (i) => ({ pose: ["prega", "cochicha", "ombros4", "umDedo4", "prega"][i % 5], fala: (Math.floor(t * 2) + i) % 3 ? 0 : 1, olhar: i % 2 ? 0.8 : -0.8, cara: i % 3 ? "serio" : "bravo" })) + cam(c, at("escriba", 215, 1290, 1.95, t, { pose: "ouvidos", cara: "triste", olhar: 0.6 }));
  }),
  A4(22, 16, "“O que vamos fazer com estes homens?", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return salaPerto4(t, 540, 1.28) + cam(c, at("anas", 200, 1350, 2.5, t, { pose: "queixo", cara: "serio", olhar: 0.7 }) + at("ch4", 990, 1350, 2.5, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.7 }) + at("joaoS", 590, 1390, 2.75, t, { pose: [[0, "maos"], [0.7, "ombros4"]], fala: 1, cara: "triste", olhar: S(t * 2.4) * 0.8 }));
  }, { tr: "funde" }),
  A4(23, 16, "Eles fizeram um milagre", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return salaPerto4(t, 200, 1.3) + cam(c, at("gamaliel", 280, 1370, 2.65, t, { pose: [[0, "peito"], [0.8, "leva"]], fala: 1, cara: "sereno", olhar: 0.5 })) + balao(800, 640, 1.75, `<clipPath id="mil4"><rect x="-140" y="-160" width="290" height="240" rx="60"/></clipPath><g clip-path="url(#mil4)"><rect x="-200" y="-200" width="420" height="320" fill="#fbdc9a"/><path d="M-200 50 H220 V120 H-200Z" fill="#cfa86a"/>${at("curado", 0, 66 + salto(t % 0.9, 0.1, 26, 0.5), 0.6, t, { pose: "alegria", cara: "riso" })}</g>`);
  }),
  A4(23, 16, "conhecido de todos os moradores de Jerusalém.", (t, d) => {
    const c = chaves(t, [[0, 380, 780, 1.1], [d, 700, 780, 1.1]]);
    return rua4(c, t, "dia") + cam(c, todos4(t, [["m4", -260, 1230, 2], ["h6", -20, 1240, 2], ["v1", 240, 1225, 2], ["m1", 470, 1245, 2.05], ["h2", 740, 1230, 2.05], ["h4", 980, 1245, 2], ["m3", 1210, 1230, 2], ["h1", 1420, 1240, 2]], (q, i) => ({ dir: i % 2 ? -1 : 1, pose: ["cochicha", "tapa", "leva", "alegria", "prega", "ouvidos", "cochicha", "tapa"][i], fala: i % 2 ? 0 : 1, cara: i % 2 ? "surpresa" : "riso", olhar: 0.8 })) + at("c1", lerp(60, 900, t / d), 1310, 2, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: 0.6 }));
  }, { tr: "desliza", som: [[0.3, "risada"]] }),
  A4(23, 16, "Está claro, e não podemos negar.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return janela4(c, t, g(540, 1010, 0.62, cidade15("#f0d9ac", "#d9bb86")) + contente4(t, lerp(300, 620, t / d), 1030, 1.3, { pose: "acena" }) + at("c2", lerp(180, 500, t / d), 1040, 1.2, t, { anda: "corre", pose: "alegria", cara: "riso" })) + cam(c, at("ch3", 130, 1370, 2.4, t, { pose: [[0, "cruzados"], [1, "nosOlhos"]], cara: "surpresa", olhar: 0.7, cima: 0.3 }) + at("ch2", 960, 1370, 2.4, t, { dir: -1, pose: [[0, "leva"], [1, "ombros4"]], fala: 1, cara: "triste", olhar: 0.7, cima: 0.2 }));
  }, { tr: "funde" }),
  A4(24, 17, "Mas, para que isto não se espalhe ainda mais entre o povo,", (t, d) => {
    const c = zum(t, d, 1.12, 1), P0 = [[-300, 760], [60, 800], [330, 640], [640, 610], [900, 780], [1260, 700]];
    return rua4(c, t, "tarde", 0.5) + cam(c, vezes(5, (i) => fioDeLuz(P0[i][0], P0[i][1], P0[i + 1][0], P0[i + 1][1], cl((t - 0.2 - i * 0.45) / 0.6), t + i, 90)) + todos4(t, [["m2", 60, 1240, 1.9], ["h5", 330, 1230, 1.9], ["m5", 640, 1240, 1.9], ["h3", 900, 1230, 1.9], ["h2", -300, 1230, 1.9], ["v2", 1260, 1235, 1.9]], (q, i) => ({ dir: i % 2 ? -1 : 1, pose: [[0, "maos"], [0.4 + i * 0.4, "cochicha"]], cara: [[0, "feliz"], [0.4 + i * 0.4, "riso"]], fala: [[0, 0], [0.4 + i * 0.4, 1]], olhar: 0.7 })));
  }, { tr: "funde" }),
  A4(24, 17, "vamos ameaçá-los.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return salaPerto4(t, 540, 1.3) + multiplica("#8a7ab0", 0.3) + clarao(540, 800, 640, 0.35) + cam(c, at("ch1", 180, 1360, 2.45, t, { pose: "maos", cara: "serio", olhar: 0.7, inclina: 6 }) + at("alexandre", 910, 1360, 2.45, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7, inclina: 6 }) + at("caifas", 545, 1400, 2.7, t, { pose: [[0, "cochicha"], [1.1, "umDedo4"]], fala: 1, cara: "serio", olhar: S(t * 2) * 0.7 }));
  }, { tr: "funde", musica: "tenso" }),
  A4(24, 17, "Que nunca mais falem a ninguém neste nome!”", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return plenario4(c, t, (i) => ({ pose: [[0, "maos"], [0.4 + (i % 9) * 0.1, i % 3 ? "peito" : "umDedo4"]], inclina: 6 * Math.max(0, S(t * 3 + i * 0.4)), cara: i === 6 ? "triste" : "serio", olhar: i === 6 ? -0.3 : 0.4 }));
  }),

  A4(25, 18, "Então chamaram os dois e lhes ordenaram", (t, d) => {
    const u = ease(t / 0.9), c = zum(t, d, 1.02, 1.07);
    return porta4(c, t, u, { tipo: "conselho", luz: 0.7, dentro: at("g1", 540, 1130, 1.6, t, { pose: [[0, "maos"], [0.5, "leva"]], fala: [[0, 0], [0.4, 1]], cara: "serio", olhar: 0.3 }) }) + cam(c, pedroAt(185, 1270, 2.05, t, { pose: "ora", cara: [[0, "reza"], [0.6, "sereno"]], olhar: 0.6 }) + at("joao", 895, 1270, 2, t, { dir: -1, pose: "ora", cara: [[0, "reza"], [0.7, "sereno"]], olhar: 0.6 }));
  }, { tr: "funde", som: [[0.1, "porta"]] }),
  A4(25, 18, "que nunca mais falassem nem ensinassem", (t, d) => salaPerto4(t, 540, 1.35) + at("caifas", 540, lerp(1500, 1540, ease(t / d)), 3.2, t, { pose: [[0, "maos"], [0.4, "umDedo4"], [1.4, "nega"]], fala: 1, cara: "bravo", olhar: S(t * 1.8) * 0.5 })),
  A4(25, 18, "em nome de Jesus.", (t, d) => {
    const c = zum(t, d, 1.12, 1.04, 540, 840);
    return plenario4(c, t, (i) => ({ pose: i % 2 ? "aponta" : "umDedo4", cara: "bravo", olhar: 0.3 })) + cam(c, clarao(540, 960, 560, 0.7) + pedroAt(400, 1275, 2.15, t, { pose: "maos", cara: "sereno", olhar: 0.3 }) + at("joao", 700, 1275, 2.05, t, { pose: "noPeito", cara: "sereno", olhar: -0.3 }));
  }),
  A4(26, 19, "Mas Pedro e João lhes responderam:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 820);
    return salaPerto4(t, 540, 1.25) + feixe(540, -200, 540, 1400, 90, 380, 0.4 * ease(t / 1)) + cam(c, at("joao", 750, 1330, 2.45, t, { dir: -1, pose: "ombro4a", cara: "sereno", olhar: 0.6 }) + pedroAt(370, 1340, 2.6, t, { pose: [[0, "maos"], [0.9, "acolhe"]], cara: "sereno", fala: [[0, 0], [1.4, 1]], olhar: [[0, 0.7], [0.9, 0]] }));
  }, { tr: "funde", musica: "sereno" }),
  A4(27, 19, "“Julgai vós mesmos se é justo, diante de Deus,", (t, d) => {
    const u = ease((t - 0.8) / 1.2), c = chaves(t, [[0, 540, 820, 1.1], [d, 540, 700, 1]]);
    return plenario4(c, t, (i) => ({ olhar: 0.3, cima: 0.7 * u, cara: i % 4 === 2 ? "surpresa" : "serio" })) + doAlto(t, 470, u) + cam(c, pedroAt(420, 1275, 2.15, t, { pose: [[0, "leva"], [1.1, "apontaAlto"]], fala: 1, cara: "sereno", olhar: 0.3, cima: [[0, 0], [1.2, 0.7]] }) + at("joao", 700, 1275, 2.05, t, { pose: "ora", cara: "sereno", olhar: -0.3, cima: [[0, 0], [1.2, 0.7]] }));
  }),
  A4(27, 19, "obedecer mais a vós do que a Deus.", (t, d) => salaPerto4(t, 540, 1.3) + clarao(540, 820, 700, 0.6) + at("joao", 540, lerp(1450, 1480, ease(t / d)), 2.95, t, { pose: [[0, "leva"], [1, "noPeito"]], fala: [[0, 1], [d - 0.4, 0]], cara: "sereno", olhar: [[0, 0.5], [1, 0]], cima: [[0, 0], [1, 0.5]] })),
  A4(28, 20, "Nós não podemos deixar de falar", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return salaPerto4(t, 540, 1.25) + clarao(540, 760, 800, 0.55) + cam(c, at("joao", 780, 1320, 2.35, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + pedroAt(380, 1330, 2.6, t, { pose: [[0, "noPeito"], [0.9, "acolhe"]], fala: 2, cara: "riso", olhar: S(t * 2) * 0.6 }) + brasa(380, 1330 - 118 * 2.6, 0.7, t, ease((t - 0.2) / 0.7) * (t < 0.9 ? 1 : cl(1.6 - t))));
  }),
  A4(28, 20, "do que vimos e ouvimos.”", (t, d) => {
    const c = zum(t, d, 1.03, 1.08), k = d * 0.5;
    return moldura(t < k ? colinas(c, t, "dia") + cam(c, clarao(560, 820, 620, 0.7) + J(560, 1200, 2.25, t, { pose: "prega", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.5 }) + pedroAt(130, 1290, 1.9, t, { ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.4 }) + at("joao", 960, 1290, 1.9, t, { dir: -1, ajoelha: 1, pose: "queixo", cara: "riso", olhar: 0.7, cima: 0.4 }) + todos4(t, [["c2", 330, 1330, 1.8], ["c3", 800, 1330, 1.8]], (q, i) => ({ dir: i ? -1 : 1, ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.6, cima: 0.7 })))
      : noPe(c, t, { luz: 1 }) + cam(c, jesus(680, 1220, 2.2, t, { pose: "acolhe", cara: "riso" }) + pedroAt(260, 1300, 2, t, { ajoelha: 1, pose: "noPeito", cara: "riso", olhar: 0.7, cima: 0.4 }) + at("joao", 1010, 1310, 1.95, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.4 })), 0.8);
  }, { tr: "luz", som: [[0.2, "coro"]] }),

  A4(29, 21, "Eles fizeram ainda mais ameaças", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return salaPerto4(t, 540, 1.28) + cam(c, at("ch1", 130, 1350, 2.35, t, { pose: [[0, "umDedo4"], [1.2, "cruzados"]], fala: [[0, 1], [1.2, 0]], cara: "bravo", olhar: 0.7 }) + at("caifas", 545, 1390, 2.65, t, { pose: [[0, "cruzados"], [0.9, "umDedo4"]], fala: [[0, 0], [0.9, 1]], cara: "bravo", olhar: S(t * 2.4) * 0.6 }) + at("ch4", 950, 1350, 2.35, t, { dir: -1, pose: "umDedo4", fala: 1, cara: "bravo", olhar: 0.7 }));
  }, { tr: "funde" }),
  A4(29, 21, "e depois soltaram os dois.", (t, d) => {
    const u = t / d, c = zum(t, d, 1, 1.06);
    return porta4(c, t, 1, { tipo: "conselho", luz: 0.3 }) + feixe(60, 0, 180, 1400, 120, 420, 0.4) + cam(c, pedroAt(lerp(400, 160, u), 1250, 2.1, t, { dir: -1, anda: "anda", cara: "riso", olhar: 0.5, cima: 0.3 }) + at("joao", lerp(650, 440, u), 1255, 2, t, { dir: -1, anda: "anda", cara: "riso", olhar: 0.5 }) + contente4(t, lerp(880, 735, u), 1260, 1.95, { dir: -1, pose: "alegria", olhar: 0.5 }) + at("g3", 1080, 1230, 1.95, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.6 }));
  }, { tr: "funde", musica: "caminho", som: [[0.2, "passos"]] }),
  A4(29, 21, "Não achavam como castigá-los,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), a = (k) => cl((t * 1.4 + k) % 1);
    return salaPerto4(t, 540, 1.2) + cam(c, at("ch4", 900, 1280, 2.2, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7, cima: -0.3 }) + at("escriba", 400, 1290, 2.4, t, { pose: "lendo4", cara: [[0, "serio"], [1.3, "surpresa"]], olhar: S(t * 5) * 0.5, cima: -0.5 }) + g(400, 1040, 0.8, rolo(9)) + g(540, 1200, 1, mesa(560, "")) + g(180, 1160, 0.5, rolo(9, 1, 0.12), 80) + g(300, 1172, 0.5, rolo(9, 1, 0.12), 96) + g(830, 1165, 0.5, rolo(9, 1, 0.12), 84) + [0, 1, 2].map((i) => g(560 + S(t * 3 + i * 2) * 90, 900 - ((t * 120 + i * 90) % 330), 0.4, borboleta(t + i, "#d9cfb8"))).join(""));
  }, { som: [[0.2, "papel"], [1.2, "papel"]] }),
  A4(29, 21, "por medo do povo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return janela4(c, t, g(540, 900, 0.62, cidade15("#f0d9ac", "#d9bb86")) + `<path d="M100 860 H980 V1100 H100Z" fill="#dcc08e"/>` + muitos4(t, [[910, 0.62], [970, 0.74], [1040, 0.9]], { bracos: 0.6 })) + cam(c, at("magistrado", 100, 1360, 2.4, t, { pose: [[0, "maos"], [0.5, "roer4"]], cara: "surpresa", olhar: 0.7, cima: 0.2 }) + at("caifas", 990, 1370, 2.4, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7, cima: 0.2 }));
  }, { tr: "funde" }),
  A4(29, 21, "porque todos glorificavam a Deus", (t, d) => {
    const c = zum(t, d, 1.06, 1);
    return rua4(c, t, "dia") + cam(c, todos4(t, [["h2", -260, 1215, 1.9], ["m3", -40, 1230, 1.95], ["h5", 1110, 1230, 1.95], ["m1", 1340, 1215, 1.9], ["v1", 170, 1220, 1.9], ["h4", 900, 1220, 1.9]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: i % 3 === 2 ? "ora" : "alegria", cara: "riso", olhar: 0.7 })) + [["c1", 0], ["c2", 1], ["c3", 2], ["c4", 3]].map(([q, i]) => { const a = t * 1.9 + i * PI / 2; return [S(a), at(q, 540 + C(a) * 260, 1262 + S(a) * 40, 1.8 + S(a) * 0.12, t, { anda: "corre", pose: "alegria", cara: "riso", dir: S(a) > 0 ? -1 : 1 })]; }).sort((a, b) => a[0] - b[0]).map((q) => q[1]).join("") + at("curado", 540, 1230 + salto(t % 0.9, 0.1, 80, 0.55), 2.1, t, { pose: "alegria", cara: "riso", olhar: S(t * 3) * 0.5 })) + bando(900 - t * 200, 420, t, 5, "#fff");
  }, { tr: "funde", musica: "gloria", som: [[0.2, "risada"], [1.2, "risada"]] }),
  A4(29, 21, "pelo que tinha acontecido.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), q = lerp(0, 1, ease((t - 0.3) / 1));
    return atrio4([540, 760, 1.2], t, "dia") + cam(c, `<g opacity="${n1(1 - 0.75 * q)}">${g(540, 1225, 2.2, `<path d="M-150 -8 H150 L166 14 H-166Z" fill="#c98f52"/>`)}</g>` + at("curado", 330, 1250, 2.2, t, { pose: [[0, "leva"], [1, "ergue"]], cara: "riso", olhar: [[0, 0.7], [1, 0]], cima: [[0, -0.6], [1, 0.8]] }) + at("v2", 790, 1250, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + at("h3", 1040, 1235, 2, t, { dir: -1, pose: "ergue", cara: "riso", olhar: 0.5, cima: 0.8 }) + at("m2", 40, 1235, 2, t, { pose: "peito", cara: "riso", olhar: 0.7 }));
  }, { pausa: 0.6 }),
  A4(30, 22, "Pois o homem que tinha sido curado", (t, d) => {
    const x = lerp(140, 860, t / d), y = 1290 - Math.floor((t / d) * 6) * 34, c = [lerp(480, 600, t / d), 780, 1.03];
    return atrio4(c, t, "dia") + cam(c, vezes(7, (i) => `<rect x="${200 + i * 118}" y="${1290 - i * 34}" width="1800" height="400" fill="${i % 2 ? "#e2cfa2" : "#efe0b8"}"/><path d="M${200 + i * 118} ${1290 - i * 34} H1700" stroke="#cbb486" stroke-width="5"/>`) + at("curado", x, y + salto(t % 0.55, 0, 46, 0.5), 2, t, { anda: "anda", pose: "alegria", cara: "riso", olhar: 0.6 }) + at("h4", 1090, 1086, 1.7, t, { dir: -1, pose: "tapa", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1.6, "passos"]] }),
  A4(30, 22, "por esse milagre já passava dos quarenta anos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.06);
    return atrio4([540, 740, 1.3], t, "dia") + cam(c, at("curado", 470, 1420, 2.85, t, { pose: [[0, "maos"], [0.4, "queixo"], [1.4, "ombros4"]], cara: [[0, "feliz"], [1.3, "riso"]], olhar: [[0, 0], [0.6, 0.6]], cima: -0.2 }) + at("c1", 870, 1370, 2.5, t, { dir: -1, pose: [[0, "maos"], [0.9, "alegria"]], cara: "riso", olhar: 0.6, cima: 0.8 }));
  }, { som: [[1.3, "risada"]], pausa: 0.7 }),
];
