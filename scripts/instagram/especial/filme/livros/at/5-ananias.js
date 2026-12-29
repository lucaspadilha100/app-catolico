// inclui: 5-pecas.js
// Ananias e Safira: a luz baixa, o manto no chão, o rosto de quem vê. Ninguém aparece morto.
const testemunhas5 = (t, y, s, f = () => ({})) => todos4(t, [["andre", -290, y, s], ["m2", -80, y + 14, s], ["tiago", 130, y, s], ["joao", 760, y, s], ["v1", 970, y + 14, s], ["h3", 1180, y, s], ["mateus", 1390, y, s]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, cara: "serio", olhar: 0.6, pose: ["queixo", "maos", "peito"][i % 3], ...f(q, i, x) }));
const choro5 = (q, i) => ({ pose: ["tapa", "nosOlhos", "noPeito", "tapa"][i % 4], cara: i % 2 ? "triste" : "surpresa", lagrima: i % 3 === 1 ? 1 : 0, cima: -0.4 });
const casal5 = (t, x, y, s, a = {}, b = {}) => at("ananias", x - 78 * s, y, s, t, { cara: "serio", olhar: 0.7, ...a }) + at("safira", x + 78 * s, y, s * 0.96, t, { dir: -1, cara: "serio", olhar: 0.7, ...b });
const deNoite5 = (c, t) => casaDentro(c, t, { noite: 1 });
const cova5 = (c, t, n, k) => cam(c, ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 90, 800), 0.1) : "") + cam(c, monte(980, 60, 1.1, n === "noite" ? "#33406a" : "#9a7a78"), 0.4) + cam(c, `<path d="M-1200 1110 Q540 1040 2300 1110 V2400 H-1200Z" fill="${n === "noite" ? "#2a355c" : "#8a6a62"}"/>` + g(540, 1130, 2.3, oliveira15(t, 1, n === "noite" ? ["#2f3a66", "#3a4676", "#4c598a"] : ["#5f6a5a", "#6f7a62", "#84906e"])) + vezes(k, (i) => { const x = k === 1 ? 760 : 700 + i * 170; return `<ellipse cx="${x}" cy="1180" rx="80" ry="22" fill="${n === "noite" ? "#3a466e" : "#a08070"}"/>` + g(x + 10, 1176, 0.62, lirio(0, 0, 1)) + g(x - 30, 1178, 0.6, lamparina(t + i)); }));

const planos = [
  A5(1, 1, "Um homem chamado Ananias,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return rua4([540, 740, 1.2], t, "dia") + cam(c, at("ananias", 540, 1400, 2.75, t, { pose: [[0, "maos"], [0.5, "acena"], [1.3, "peito"]], cara: "riso", olhar: [[0, -0.5], [1.1, 0.5]] })) + nome4("Ananias", 540, 420, t, 0.3, 124);
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passaros"]] }),
  A5(1, 1, "junto com a sua mulher, Safira,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return rua4([540, 740, 1.2], t, "dia") + cam(c, at("ananias", 300, 1320, 2.4, t, { pose: "leva", cara: "riso", olhar: 0.7 }) + at("safira", 730, 1330, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.5, "peito"]], cara: "riso", olhar: 0.6 })) + nome4("Safira", 690, 480, t, 0.2, 112);
  }),
  A5(1, 1, "vendeu um campo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.07), u = ease((t - 0.4) / 0.5);
    return campo4(c, t, "ouro") + cam(c, at("h2", 130, 1250, 2.1, t, { pose: [[0, "oferece"], [1, "acena"]], cara: "riso", olhar: 0.7 }) + at("ananias", 560, 1255, 2.15, t, { dir: -1, pose: [[0, "estende"], [0.5, "oferece"]], cara: "riso", olhar: 0.7 }) + at("safira", 860, 1255, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + g(lerp(270, 440, u), 1000 - 30 * S(u * PI), 0.9, bolsinha(1.2)));
  }, { tr: "desliza" }),
  A5(2, 2, "Com o consentimento dela,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return deNoite5([540, 740, 1.2], t) + multiplica("#7a6a9a", 0.35) + clarao(540, 1080, 520, 0.8) + cam(c, casal5(t, 540, 1290, 2.3, { pose: "cochicha", fala: 1 }, { pose: [[0, "queixo"], [1.1, "maos"]], cara: [[0, "serio"], [1.1, "feliz"]], inclina: [[0, 0], [1.1, 7], [1.4, 0], [1.7, 7], [2, 0]] }));
  }, { tr: "funde", musica: "noite" }),
  A5(2, 2, "guardou escondida uma parte do dinheiro.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return deNoite5([540, 740, 1.25], t) + multiplica("#7a6a9a", 0.35) + clarao(560, 1050, 560, 0.8) + cam(c, at("safira", 880, 1220, 2.1, t, { dir: -1, pose: "maos", cara: "serio", olhar: [[0, 0.7], [1.4, -0.7]] }) + at("ananias", 250, 1220, 2.15, t, { pose: [[0, "estende"], [1.2, "leva"], [2, "pousa4"]], cara: "serio", olhar: [[0, 0.7], [1.8, -0.6], [2.2, 0.7]], cima: -0.3 }) + g(540, 1200, 1.05, mesa(500, g(-190, -30, 1, bolsinha(1.1)) + g(330, -58, 0.95, jarra5(1, t > 1)) + g(-20, -26, 1, moedas4(Math.max(1, 9 - Math.floor(t * 2.6)))))) + vezes(4, (i) => { const u = cl((t - 0.5 - i * 0.5) / 0.5); return u <= 0 || u >= 1 ? "" : `<ellipse cx="${n1(lerp(540, 886, u))}" cy="${n1(1160 - 130 * S(u * PI) - 100 * u)}" rx="19" ry="11" fill="${OURO}" stroke="#b5822a" stroke-width="4"/>`; }));
  }, { som: [[0.9, "sombra"]] }),
  A5(3, 2, "Levou só o resto e o pôs", (t, d) => {
    const x = lerp(180, 640, t / d), c = [lerp(470, 580, t / d), 780, 1.03];
    return rua4(c, t, "dia") + cam(c, at("ananias", x, 1250, 2.3, t, { anda: "anda", cara: "feliz", olhar: [[0, 0.6], [0.9, -0.7], [1.4, 0.6]], ...saco4(0.62) }) + at("v2", 1010, 1220, 1.95, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A5(3, 2, "aos pés dos apóstolos.", (t, d) => {
    const u = ease((t - 0.2) / 0.6), c = zum(t, d, 1.02, 1.08);
    return casaDosIrmaos5(c, t) + cam(c, testemunhas5(t, 1160, 1.8, (q) => ({ cara: "feliz", pose: "maos", cima: -0.2 })) + pedroAt(440, 1175, 1.95, t, { pose: "queixo", cara: "serio", olhar: 0.5, cima: -0.2 }) + at("ananias", 640, 1345, 2, t, { dir: -1, ajoelha: [[0, 0], [0.5, 1]], pose: [[0, "oferece"], [0.4, "pousa4"], [1.2, "peito"]], cara: "riso", olhar: 0.7, cima: 0.3 }) + g(lerp(620, 510, u), lerp(1130, 1235, u), 0.8, bolsinha(1.1)));
  }, { larga: [540, 900, 0.96] }),

  A5(4, 3, "Pedro disse: “Ananias,", (t, d) => casaDosIrmaos5([540, 740, 1.3], t, 0.15) + pedroAt(540, lerp(1450, 1480, ease(t / d)), 2.95, t, { pose: [[0, "maos"], [0.6, "noPeito"]], cara: "triste", fala: [[0, 0], [0.4, 1]], olhar: 0.3, cima: -0.3 }), { tr: "funde", musica: "tenso" }),
  A5(5, 3, "por que Satanás encheu o teu coração,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease(t / 1.2);
    return deNoite5([540, 740, 1.25], t) + multiplica("#5a4f86", 0.55) + clarao(500, 900, 420, 0.4) + cam(c, `<g opacity="${(0.62 * u).toFixed(2)}"><path d="M-300 1300 Q${n1(120 + S(t * 1.6) * 20)} 1180 ${n1(700 + S(t * 1.3) * 14)} 1180 Q1010 1080 ${n1(930 + S(t * 1.8) * 16)} 760 Q880 520 ${n1(690 + S(t * 1.5) * 16)} 560 Q600 590 660 650 Q780 640 800 800 Q820 1010 560 1060 Q160 1100 -300 1180Z" fill="#1a1230"/></g>` + at("ananias", 470, 1330, 2.5, t, { pose: [[0, "queixo"], [1.4, "peito"]], cara: "serio", olhar: [[0, -0.3], [1, 0.8]], cima: -0.2 }));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  A5(5, 3, "para mentires ao Espírito Santo", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return casaDosIrmaos5([540, 740, 1.2], t, 0.35) + feixe(600, -300, 600, 1300, 60, 240, 0.35) + pombaDeLuz(620, 420 + S(t * 2) * 8, 0.95, t) + cam(c, at("ananias", 320, 1330, 2.45, t, { dir: -1, pose: [[0, "peito"], [0.9, "esconde"]], cara: [[0, "serio"], [0.9, "triste"]], olhar: 0.5, cima: -0.4 }));
  }),
  A5(5, 3, "e guardares uma parte do dinheiro do campo?", (t, d) => {
    const c = zum(t, d, 1, 1.14, 540, 940);
    return deNoite5([540, 740, 1.35], t) + multiplica("#6a5a92", 0.45) + clarao(540, 960, 380, 0.9) + cam(c, g(540, 1150, 1.15, mesa(420, "")) + g(540, 1068, 2.1, jarra5()) + g(840, 1120, 1, `<g transform="scale(-1 1)">${gato4(t)}</g>`)) + cam(c, vezes(3, (i) => estrelinha(480 + i * 66, 830 - (i % 2) * 34, 0.6 + 0.4 * Math.abs(S(t * 3 + i * 2)), 0)));
  }, { tr: "funde" }),
  A5(6, 4, "O campo não era teu, e não podias ficar com ele?", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return moldura(campo4(c, t, "ouro", { cidade: 900 }) + cam(c, at("ananias", 370, 1255, 2.15, t, { pose: [[0, "leva"], [1, "abre"]], cara: "riso", olhar: 0.4 }) + at("safira", 720, 1255, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }) + g(970, 1262, 0.9, ovelha(t))), 0.7);
  }, { tr: "luz" }),
  A5(7, 4, "E, mesmo depois da venda,", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 900);
    return casaDosIrmaos5([540, 740, 1.3], t, 0.2) + cam(c, clarao(540, 1000, 420, 0.7) + g(540, 1200, 1.15, mesa(420, "")) + g(540, 1130, 1.6, bolsinha(1.2)) + g(330, 1168, 1.3, moedas4(3)) + g(760, 1168, 1.3, moedas4(2)) + vezes(3, (i) => estrelinha(450 + i * 90, 880 - (i % 2) * 40, 0.6 + 0.4 * Math.abs(S(t * 3 + i * 2)), 0)));
  }, { tr: "funde" }),
  A5(7, 4, "o dinheiro não era teu?", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return casaDosIrmaos5([540, 740, 1.25], t, 0.2) + cam(c, pedroAt(310, 1340, 2.5, t, { pose: [[0, "leva"], [1, "noPeito"]], fala: 1, cara: "triste", olhar: 0.6 }) + at("ananias", 800, 1345, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.7, "esconde"]], cara: "triste", olhar: [[0, 0.6], [0.7, -0.5]], cima: -0.4 }));
  }, { tr: "funde" }),
  A5(8, 4, "Por que resolveste no teu coração fazer uma coisa dessas?", (t, d) => casaDosIrmaos5([540, 740, 1.35], t, 0.35) + at("ananias", 540, lerp(1470, 1510, ease(t / d)), 3, t, { pose: [[0, "maos"], [1, "peito"], [2.1, "tapa"]], cara: [[0, "surpresa"], [1, "triste"]], olhar: [[0, 0.5], [1, -0.4], [2.1, 0]], cima: [[0, 0.1], [1, -0.7]] })),
  A5(9, 4, "Tu não mentiste aos homens,", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return casaDosIrmaos5(c, t, 0.35) + cam(c, testemunhas5(t, 1200, 1.9, (q, i) => ({ cara: "triste", pose: ["maos", "peito", "queixo"][i % 3] })) + pedroAt(450, 1235, 2.15, t, { pose: [[0, "noPeito"], [1.4, "maos"]], fala: 1, cara: "triste", olhar: 0.4 }));
  }),
  A5(9, 4, "mas a Deus.”", (t, d) => {
    const u = ease(t / 0.9);
    return casaDosIrmaos5([540, 740, 1.2], t, 0.5) + doAlto(t, 540, u, 1.4) + raios(540, 260, 1100 * u, t, 26, 0.3) + pedroAt(540, 1420, 2.6, t, { pose: [[0, "maos"], [0.3, "apontaAlto"]], fala: [[0, 1], [0.9, 0]], cara: "triste", olhar: 0.1, cima: 0.8 });
  }, { tr: "funde", pausa: 0.5 }),
  A5(10, 5, "Quando ouviu essas palavras, Ananias caiu morto.", (t, d) => {
    const u = ease((t - 1.1) / 1), c = chaves(t, [[0, 540, 760, 1.04], [d, 560, 860, 1.14]]);
    return casaDosIrmaos5(c, t, 0.35 + 0.45 * u) + cam(c, luzQueBaixa5(930, 690, 1.2, t, u) + testemunhas5(t, 1160, 1.8, (q, i) => (t > 1.4 + (i % 3) * 0.15 ? choro5(q, i) : { cara: "triste" })) + pedroAt(445, 1180, 1.98, t, { pose: [[0, "maos"], [1.6, "nosOlhos"]], cara: "triste", olhar: 0.3, cima: -0.5 })) + cam(c, op(ease((t - 1.3) / 0.7), mantoNoChao5(560, 1232 - 60 * (1 - u), 1, "#6f7f4f", "#efe0c2")));
  }, { tr: "funde", musica: "noite", som: [[1.2, "vento"]], pausa: 0.6, larga: [540, 925, 1] }),
  A5(11, 5, "E um grande temor tomou conta de todos", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return casaDosIrmaos5([540, 740, 1.2], t, 0.6) + cam(c, at("m2", 150, 1320, 2.3, t, { pose: "tapa", cara: "surpresa", olhar: 0.5, cima: -0.3 }) + at("joao", 540, 1340, 2.4, t, { pose: [[0, "tapa"], [1, "ora"]], cara: "triste", lagrima: 1, olhar: 0.1, cima: -0.4 }) + at("h3", 930, 1320, 2.3, t, { dir: -1, pose: "noPeito", cara: "surpresa", olhar: 0.5, cima: -0.3 }) + at("v1", -240, 1310, 2.2, t, { pose: "ora", cara: "reza" }) + at("mateus", 1320, 1310, 2.2, t, { dir: -1, pose: "queixo", cara: "triste" }));
  }, { tr: "funde" }),
  A5(11, 5, "os que souberam disso.", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return rua4(c, t, "tarde", 0.4) + multiplica("#8a7ab0", 0.35) + cam(c, todos4(t, [["h1", -200, 1235, 1.95], ["m1", 60, 1240, 2], ["h4", 330, 1235, 2], ["m3", 720, 1240, 2], ["h5", 990, 1235, 2], ["m4", 1260, 1240, 1.95]], (q, i) => ({ dir: i % 2 ? -1 : 1, pose: ["cochicha", "tapa", "queixo", "tapa", "noPeito", "maos"][i], cara: i % 2 ? "surpresa" : "serio", olhar: 0.8 })));
  }, { tr: "funde" }),
  A5(12, 6, "Então alguns jovens se levantaram, envolveram o corpo num pano,", (t, d) => {
    const u = ease((t - 0.8) / 1.6), c = zum(t, d, 1.02, 1.07);
    return porta4(c, t, 1, { tipo: "noite", ceu: "tarde", luz: 0.4, dentro: at("mo1", lerp(432, 445, u), lerp(1140, 1100, u), lerp(1.7, 1.45, u), t, { pose: "maos", cara: "triste", olhar: 0.2, cima: -0.6 }) + at("mo2", lerp(650, 637, u), lerp(1140, 1100, u), lerp(1.7, 1.45, u), t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.2, cima: -0.6 }) }) + multiplica("#7a70a8", 0.35) + cam(c, pedroAt(120, 1250, 2.15, t, { pose: "ora", cara: "reza", olhar: 0.4 }) + at("joao", 960, 1250, 2.05, t, { dir: -1, pose: "ora", cara: "reza", olhar: 0.4 }));
  }, { tr: "funde", som: [[0.6, "passos"]] }),
  A5(12, 6, "levaram-no para fora e o enterraram.", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return cova5(c, t, "tarde", 1) + multiplica("#8a7ab0", 0.3) + cam(c, at("mo1", 125, 1235, 1.9, t, { pose: "ora", cara: "reza", olhar: 0.5 }) + at("mo2", 385, 1245, 1.9, t, { pose: "maos", cara: "triste", olhar: 0.5, cima: -0.4 }) + at("h6", 980, 1240, 1.95, t, { dir: -1, pose: "noPeito", cara: "triste", olhar: 0.5, cima: -0.4 }));
  }, { tr: "funde", som: [[0.3, "vento"]], pausa: 0.6, larga: [540, 880, 1] }),
  A5(13, 7, "Umas três horas depois,", (t, d) => {
    const u = t / d, c = zum(t, d, 1, 1.04), a = lerp(PI * 0.75, PI * 0.3, ease(u));
    return cam(c, ceu("dia"), 0.05) + op(ease(u) * 0.75, cam(c, ceu("tarde"), 0.05)) + cam(c, clarao(540 + C(a) * 560, 900 - S(a) * 520, 420, 0.95) + `<circle cx="${n1(540 + C(a) * 560)}" cy="${n1(900 - S(a) * 520)}" r="66" fill="#fff2c8"/>`, 0.1) + cam(c, vezes(3, (i) => nuvem(-260 + i * 480 + u * 380, 330 + i * 110, 1 + i * 0.15, 0.9)), 0.15) + cam(c, g(540, 1010, 1.15, cidade15("#ecd2a2", "#d6b684")), 0.5) + cam(c, `<path d="M-1200 1000 Q540 960 2300 1010 V2400 H-1200Z" fill="#a9b06e"/>` + g(210, 1160, 1.7, oliveira15(t, 1)) + `<path d="M210 1160 Q${n1(210 - C(a) * 330)} 1190 ${n1(210 - C(a) * 560)} 1186 L${n1(210 - C(a) * 520)} 1210 Q${n1(210 - C(a) * 300)} 1206 236 1172Z" fill="#000" opacity=".14"/>` + g(760, 1190, 0.95, ovelha(t)) + g(900, 1200, 0.8, ovelha(t, 2)));
  }, { tr: "funde" }),
  A5(14, 7, "chegou também a mulher de Ananias,", (t, d) => {
    const u = ease(t / 1.1), c = zum(t, d, 1.02, 1.08);
    return porta4(c, t, ease(t / 0.6), { tipo: "casa", dentro: `<rect x="300" y="440" width="480" height="700" fill="url(#ceu-tarde)"/>` + at("safira", 540, lerp(1110, 1140, u), lerp(1.35, 1.75, u), t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : "maos", cara: "feliz", olhar: S(t * 2) * 0.5 }) }) + multiplica("#8f86b8", 0.25);
  }, { tr: "funde", som: [[0.1, "porta"]] }),
  A5(14, 7, "sem saber o que tinha acontecido.", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return casaDosIrmaos5(c, t, 0.35) + cam(c, todos4(t, [["andre", -180, 1190, 1.9], ["tiago", 40, 1200, 1.95], ["v1", 1000, 1195, 1.9], ["h3", 1220, 1190, 1.9]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, pose: ["maos", "nosOlhos", "tapa", "maos"][i], cara: "triste", olhar: [[0, 0.6], [1 + i * 0.2, -0.5]], cima: -0.5 })) + at("safira", 700, 1265, 2.25, t, { dir: [[0, 1], [1.1, -1]].filter(([k]) => t >= k).at(-1)[1], pose: [[0, "maos"], [0.8, "acena"]], cara: "riso", olhar: 0.6 }) + pedroAt(320, 1245, 2.2, t, { pose: "maos", cara: "triste", olhar: 0.7 }));
  }),
  A5(15, 8, "Pedro lhe perguntou: “Dize-me, mulher:", (t, d) => casaDosIrmaos5([540, 740, 1.3], t, 0.3) + pedroAt(540, lerp(1450, 1475, ease(t / d)), 2.95, t, { pose: [[0, "maos"], [0.8, "estende"]], cara: "triste", fala: [[0, 0], [0.8, 1]], olhar: 0.5 }), { tr: "funde", musica: "tenso" }),
  A5(15, 8, "foi por esse preço que vendestes o campo?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return casaDosIrmaos5([540, 740, 1.2], t, 0.3) + cam(c, pedroAt(290, 1310, 2.4, t, { pose: "oferece", mao: g(-20, -16, 0.72, bolsinha()), fala: 1, cara: "serio", olhar: 0.6 }) + at("safira", 790, 1315, 2.3, t, { dir: -1, pose: [[0, "maos"], [1.2, "queixo"]], cara: [[0, "feliz"], [1.1, "serio"]], olhar: [[0, 0.6], [1.2, -0.5]] }));
  }),
  A5(16, 8, "Ela respondeu: “Sim, foi por esse preço.”", (t, d) => casaDosIrmaos5([540, 740, 1.25], t, 0.4) + at("safira", 340, 1400, 2.7, t, { pose: [[0, "maos"], [0.9, "peito"]], fala: [[0, 0], [0.7, 1], [1.9, 0]], cara: [[0, "feliz"], [1.9, "serio"]], olhar: [[0, 0.5], [1.4, -0.7]] }) + op(ease((t - 0.8) / 0.4), balao(790, 600, 1.55, g(4, 24, 1.05, jarra5()))), { tr: "funde", pausa: 0.5 }),
  A5(17, 9, "Pedro lhe disse: “Por que combinastes entre vós", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), k = d * 0.42;
    return t < k ? casaDosIrmaos5([540, 740, 1.3], t, 0.45) + pedroAt(540, 1470, 2.95, t, { pose: "noPeito", cara: "triste", fala: 1, olhar: 0.4 }) : imaginado(deNoite5([540, 740, 1.2], t) + multiplica("#7a6a9a", 0.35) + clarao(540, 1080, 520, 0.7) + cam(c, casal5(t, 540, 1290, 2.3, { pose: "cochicha", fala: 1 }, { pose: "cochicha", olhar: 0.8 })));
  }, { tr: "funde" }),
  A5(17, 9, "pôr à prova o Espírito do Senhor?", (t, d) => {
    const u = ease(t / 1);
    return casaDosIrmaos5([540, 740, 1.2], t, 0.55) + doAlto(t, 540, u, 1.1) + pombaDeLuz(540, 420 + S(t * 2) * 8, 1, t) + pedroAt(330, 1370, 2.4, t, { pose: "apontaAlto", cara: "triste", fala: 1, olhar: 0.4, cima: 0.6 }) + at("safira", 790, 1380, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.8, "tapa"]], cara: [[0, "serio"], [0.8, "surpresa"]], olhar: 0.4, cima: [[0, 0], [0.8, 0.6]] });
  }),
  A5(18, 9, "Os que enterraram o teu marido", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return casaDosIrmaos5([540, 740, 1.25], t, 0.55) + cam(c, pedroAt(290, 1330, 2.4, t, { pose: [[0, "maos"], [0.4, "leva"]], fala: 1, cara: "triste", olhar: 0.6 }) + at("safira", 780, 1340, 2.35, t, { dir: t < 0.7 ? -1 : 1, pose: [[0, "tapa"], [0.8, "noPeito"]], cara: "surpresa", olhar: [[0, 0.4], [0.7, 0.8]] }));
  }, { tr: "funde", som: [[0.6, "passos"]] }),
  A5(18, 9, "já estão chegando à porta,", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.05], [d, 540, 960, 1.35]]);
    return porta4(c, t, 0, { tipo: "noite", tochas: 0 }) + multiplica("#6a6298", 0.4) + cam(c, `<rect x="330" y="1120" width="420" height="26" fill="#ffd98a"/>` + clarao(540, 1140, 340, 0.85) + [400, 470, 600, 670].map((x, i) => `<ellipse cx="${n1(x + (i % 2 ? 1 : -1) * 3 * Math.max(0, S(t * 3 + i)))}" cy="1134" rx="30" ry="14" fill="#3a2418"/>`).join("") + `<path d="M330 1146 L240 1290 H840 L750 1146Z" fill="#ffd98a" opacity=".22"/>` + [435, 635].map((x) => `<path d="M${x - 50} 1146 L${x - 96} 1290 H${x + 96} L${x + 50} 1146Z" fill="#2a2048" opacity=".3"/>`).join(""));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  A5(18, 9, "e vão levar-te também.”", (t, d) => casaDosIrmaos5([540, 740, 1.3], t, 0.6) + pedroAt(540, lerp(1470, 1500, ease(t / d)), 3, t, { pose: [[0, "noPeito"], [1.1, "nosOlhos"]], cara: "triste", lagrima: 1, fala: [[0, 1], [1.2, 0]], olhar: 0.2, cima: -0.5 }), { tr: "funde", pausa: 0.5 }),
  A5(19, 10, "Na mesma hora ela caiu morta aos pés de Pedro.", (t, d) => {
    const u = ease((t - 0.7) / 1), c = chaves(t, [[0, 540, 760, 1.05], [d, 500, 860, 1.14]]);
    return casaDosIrmaos5(c, t, 0.4 + 0.42 * u) + cam(c, luzQueBaixa5(150, 690, 1.2, t, u) + testemunhas5(t, 1160, 1.8, (q, i) => (t > 0.9 ? choro5(q, i + 1) : { cara: "triste", cima: -0.3 })) + pedroAt(445, 1180, 1.98, t, { pose: [[0, "estende"], [1.1, "nosOlhos"]], cara: "triste", lagrima: 1, olhar: 0.3, cima: -0.5 }) + op(ease((t - 0.9) / 0.7), mantoNoChao5(570, 1232 - 60 * (1 - u), 0.95, "#d9a04a", "#8a4a5f")));
  }, { tr: "funde", musica: "noite", som: [[0.8, "vento"]], pausa: 0.6, larga: [540, 925, 1] }),
  A5(20, 10, "Os jovens entraram e a encontraram morta.", (t, d) => {
    const u = ease(t / 1), c = zum(t, d, 1.02, 1.08);
    return porta4(c, t, u, { tipo: "noite", ceu: "noite", luz: 0.5, tochas: 0, dentro: at("mo1", 430, 1135, 1.55, t, { pose: [[0, "maos"], [1.3, "tapa"]], cara: [[0, "serio"], [1.3, "surpresa"]], olhar: 0.2, cima: -0.7 }) + at("mo2", 650, 1135, 1.55, t, { dir: -1, pose: [[0, "maos"], [1.4, "noPeito"]], cara: [[0, "serio"], [1.4, "triste"]], olhar: 0.2, cima: -0.7 }) }) + multiplica("#7a72a8", 0.3);
  }, { tr: "funde", som: [[0.1, "porta"]] }),
  A5(20, 10, "Então a levaram e a enterraram ao lado do marido.", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return cova5(c, t, "noite", 2) + cam(c, at("mo1", 125, 1240, 1.9, t, { pose: "ora", cara: "reza", olhar: 0.5 }) + at("mo2", 385, 1250, 1.9, t, { pose: "ora", cara: "triste", olhar: 0.5, cima: -0.4 }) + `<circle cx="850" cy="400" r="54" fill="#fdf3cf"/>` + clarao(850, 400, 260, 0.6));
  }, { tr: "funde", som: [[0.3, "vento"]], pausa: 0.7, larga: [540, 880, 1] }),
  A5(21, 11, "E um grande temor tomou conta de toda a Igreja", (t, d) => {
    const c = zum(t, d, 1.08, 1), u = ease(t / d);
    return casaDosIrmaos5(c, t, 0.6 - 0.35 * u) + doAlto(t, 540, u, 0.8) + cam(c, todos4(t, [["m5", -300, 1220, 1.85], ["h3", -90, 1230, 1.85], ["joao", 130, 1225, 1.9], ["pedro", 380, 1235, 2.05], ["m2", 640, 1230, 1.85], ["tiago", 860, 1225, 1.9], ["v1", 1080, 1230, 1.85], ["andre", 1300, 1225, 1.85]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, ajoelha: [[0.2 + i * 0.12, 0], [0.8 + i * 0.12, 1]], pose: "ora", cara: i % 3 ? "reza" : "triste", olhar: 0.3, cima: i % 3 ? 0 : 0.5 })));
  }, { tr: "funde", musica: "sereno", som: [[0.5, "coro"]] }),
  A5(21, 11, "e de todos os que souberam do que tinha acontecido.", (t, d) => {
    const c = chaves(t, [[0, 420, 780, 1.08], [d, 660, 780, 1.05]]);
    return rua4(c, t, "madrugada", 0.7) + cam(c, todos4(t, [["h2", -260, 1235, 1.95], ["m4", 0, 1240, 2], ["h1", 260, 1235, 2], ["c4", 430, 1290, 1.8], ["m1", 620, 1240, 2], ["h4", 870, 1235, 2], ["m3", 1120, 1240, 2], ["h6", 1370, 1235, 1.95]], (q, i, x) => ({ dir: i % 2 ? -1 : 1, pose: ["noPeito", "ora", "queixo", "maos", "ora", "noPeito", "cochicha", "maos"][i], cara: ["surpresa", "sereno", "triste"][i % 3], olhar: 0.6, cima: i % 3 ? 0.2 : 0.6 })));
  }, { tr: "funde", pausa: 0.8 }),
];
