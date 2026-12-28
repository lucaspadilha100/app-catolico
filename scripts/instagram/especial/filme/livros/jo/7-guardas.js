// inclui: 7-pecas.js
const doTemplo = (t, d, n = "dia", o = {}) => fala(t, d, (c) => galeriaFesta(c, t, n, { semLuz: 1 }), o);
const noAtrio = (t, d, n = "dia", o = {}) => fala(t, d, (c) => atrioFesta(c, t, n), o);
const CAMINHO = "M-900 1200 Q500 1160 2200 1210 V1290 Q500 1250 -900 1290Z";

const planos = [
  V7("a", 25, "Alguns moradores de Jerusalém diziam:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return porta(c, t, "dia") + cam(c, elenco(t, [["noe", 270, 1245, 2.3, { pose: "maos", cara: "surpresa", fala: fala2(t), olhar: 0.7 }], ["mulher", 560, 1250, 2.2, { dir: -1, pose: "ouvido", cara: "surpresa", olhar: 0.7 }], ["idoso", 830, 1245, 2.25, { dir: -1, pose: "queixo", cara: "surpresa", fala: fala2(t, 1), olhar: 0.7 }], ["homem2", -20, 1245, 2.05, { pose: "peito", cara: "surpresa", olhar: 0.7 }], ["mulher2", 1100, 1245, 2.1, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }]]) + cabana(-330, 1140, 1.1, t, { k: 1 }) + cabana(1420, 1140, 1.1, t, { k: 2 }));
  }, { tr: "luz" }),
  V7("b", 25, "“Não é este o homem que querem matar?", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 560);
    return atrioFesta(c, t, "dia") + cam(c, clarao(860, 860, 380, 0.7) + J(890, 1200, 2.1, t, { pose: "prega", cara: "feliz", fala: 1, olhar: 0.6 }) + povo(t, 1190, 1215, 1, 0.95, 0.95, { de: () => 960, ate: 1720 }) + quem("noe", 190, 1250, 2.4, t, { pose: "aponta", cara: "surpresa", fala: 1, olhar: 0.7 }) + quem("mulher", -20, 1250, 2.2, t, { pose: "boca", cara: "surpresa", olhar: 0.7 }) + quem("idoso", -270, 1245, 2.05, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V7("b", 26, "Ele está falando em público,", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, ease(t / d))];
    return atrioFesta(c, t, "dia") + cam(c, clarao(540, 840, 520, 0.7) + g(0, 0, 1, degrau(540, 1190, 420)) + J(540, 1170, 2.3, t, { pose: "abre", cara: "feliz", fala: 1, olhar: [[0, -0.6], [1.2, 0.6]] }) + povo(t, 1230, 1290, 2, 1.15, 1.3, LADOS));
  }, { tr: "luz" }),
  V7("b", 26, "e não lhe dizem nada!", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return galeriaFesta(c, t, "tarde") + cam(c, elenco(t, [["ch1", 230, 1245, 2.35, { pose: "cruzados", cara: "triste", olhar: [[0, 0.6], [0.8, -0.5]] }], ["ch0", 540, 1240, 2.4, { pose: "queixo", cara: "triste", olhar: 0.6 }], ["ch3", 850, 1245, 2.35, { dir: -1, pose: "maos", cara: "triste", olhar: [[0, 0.6], [1, -0.4]] }], ["ch2", -90, 1240, 2.1, { pose: "maos", cara: "triste", olhar: 0.6 }], ["mestre", 1170, 1240, 2.1, { dir: -1, pose: "queixo", cara: "triste", olhar: 0.6 }]]));
  }, { tr: "funde" }),
  V7("b", 26, "Será que as autoridades", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return salaChefes(c, t, "tarde") + cam(c, elenco(t, [["ch3", 230, 1240, 2.25, { pose: "maos", cara: "surpresa", olhar: 0.6 }], ["ch0", 540, 1235, 2.35, { pose: "queixo", cara: "surpresa", olhar: [[0, -0.5], [0.8, 0.5]] }], ["ch1", 850, 1240, 2.25, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.6 }], ["ch2", -70, 1240, 2.1, { pose: "queixo", cara: "surpresa", olhar: 0.6 }], ["mestre", 1150, 1240, 2.1, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }]]));
  }, { tr: "funde" }),
  V7("b", 26, "reconheceram mesmo", (t, d) => vila([540, 740, 1.4], t, "tarde") + quem("mulher", -200, 1430, 2.7, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + quem("idoso", 1290, 1430, 2.7, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }) + quem("noe", 540, 1500, lerp(3.2, 3.4, t / d), t, { pose: "coca", cara: "surpresa", fala: 1, olhar: [[0, 0.6], [1.2, -0.6]], cima: 0.2 }), { tr: "desliza" }),
  V7("b", 26, "que ele é o Cristo?", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return atrioFesta(c, t, "ouro") + cam(c, clarao(540, 800, 760, 1) + raios(540, 800, 950, t, 26, 0.35) + J(540, 1240, 2.6, t, { pose: "acolhe", cara: "feliz", olhar: 0 }) + alas(t, ["mara", "curado", "rute", "eli"], 1240, 2, { cara: "surpresa" }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V7("b", 27, "Mas nós sabemos de onde este homem é.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), a = pop(t, 0.2, 0.4);
    return porta(c, t, "tarde") + cam(c, quem("noe", 230, 1245, 2.3, t, { pose: "fala7", cara: "surpresa", fala: 1, olhar: 0.6 }) + quem("idoso", 860, 1250, 2.25, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6, cima: 0.3 }) + alas(t, ["homem2", "mulher", "mulher2", "moco"], 1245, 2.05, { cara: "surpresa" })) + quadro(560, 410, 0.94 * a, "q7n", `<rect x="-300" y="-220" width="600" height="440" fill="#a9d8f0"/><path d="M-300 60 Q-60 -30 300 40 V220 H-300Z" fill="#8fbf62"/>${cidadezinha(0, 70, 0.72, "dia")}<path d="M-300 130 H300 V220 H-300Z" fill="#b9c462"/>` + J(-40, 200, 0.8, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + g(150, 200, 0.6, ovelha(t)), -1);
  }, { tr: "funde" }),
  V7("b", 27, "Quando o Cristo vier,", (t, d) => {
    const c = [540, 780, lerp(1, 1.07, t / d)], u = ease(t / d);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 110, 900), 0.12) + clarao(540, 560, 800 * u, 0.8) + g(540, 520, 1, estrelinha(0, 0, 6 + 0.6 * S(t * 4), t * 14, 1)) + raios(540, 520, 700, t, 16, 0.3) + cam(c, monte(1060, 40, 1, "#2a2f5c") + [["mulher", 230, 1], ["menino", 430, 1], ["idoso", 670, -1], ["homem2", 890, -1], ["idosa", -10, 1], ["homem", -240, 1], ["mulher2", 1120, -1], ["menina", 1330, -1]].map(([n, x, e], i) => P(n, x, 1240 + (i % 2) * 22, TIPOS[n].crianca ? 2.1 : 2, t, { dir: e, pose: i % 3 ? "ora" : "peito", cara: "surpresa", olhar: 0.4, cima: 1, k: i })).join(""));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V7("b", 27, "ninguém saberá de onde ele é.”", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return porta(c, t, "tarde") + cam(c, elenco(t, [["idoso", 330, 1245, 2.4, { pose: "nega", cara: "surpresa", fala: 1, olhar: 0.6 }], ["noe", 700, 1250, 2.4, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.6 }], ["mulher", 985, 1250, 2.15, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }], ["homem2", 40, 1250, 2.1, { pose: "queixo", cara: "surpresa", olhar: 0.6 }], ["moco", -210, 1245, 2, { pose: "maos", cara: "surpresa", olhar: 0.6 }], ["mulher2", 1250, 1245, 2.05, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.6 }]]));
  }, { tr: "funde" }),
  V7("a", 28, "Jesus, que ensinava no Templo,", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, ease(t / d))];
    return galeriaFesta(c, t, "ouro") + cam(c, clarao(540, 860, 560, 0.7) + J(540, 1160, 2.3, t, { pose: "prega", cara: "feliz", fala: 1, olhar: [[0, -0.5], [0.9, 0.5]] }) + [["menino2", 250, 1], ["mulher", 60, 1], ["homem2", 840, -1], ["menina", 1010, -1], ["idosa", -150, 1], ["dan", -350, 1], ["eli", 1220, -1], ["rute", 1420, -1]].map(([n, x, e], i) => quem(n, x, 1275 + (i % 2) * 10, TIPOS[n]?.crianca ? 2.2 : 1.95, t, { dir: e, ajoelha: 1, pose: ["maos", "peito", "queixo"][i % 3], cara: i % 2 ? "surpresa" : "feliz", olhar: 0.7, cima: 0.6, k: i * 2 })).join(""));
  }, { tr: "luz", som: [[0.3, "passaros"]], musica: "gloria" }),
  V7("a", 28, "disse em voz alta:", (t, d) => {
    const c = zum(t, d, 1.04, 1.18);
    return atrioFesta(c, t, "ouro") + cam(c, clarao(540, 820, 620, 0.85) + J(540, 1230, 2.5, t, { pose: [[0, "maos"], [0.4, "brado"]], cara: "feliz", fala: [[0, 0], [0.4, 2]], olhar: 0, cima: 0.3 }) + alas(t, ["dan", "mulher2", "mestre", "mara"], 1240, 2, { cara: "surpresa" }) + quem("eli", 160, 1250, 2.05, t, { pose: "ouvido", cara: "surpresa", olhar: 0.7 }) + quem("rute", 930, 1250, 2.05, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }));
  }, { som: [[0.4, "vento"]] }),
  V7("b", 28, "“Vós me conheceis", (t, d) => noAtrio(t, d, "ouro", { j: { pose: "oferece", olhar: [[0, -0.5], [0.8, 0.4]] } })),
  V7("b", 28, "e sabeis de onde eu sou.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return relva(c, t, "ouro", { semArvore: 1 }) + cam(c, cidadezinha(560, 1070, 1.35, "ouro"), 0.85) + cam(c, P("maria", 300, 1240, 2.3, t, { pose: "peito", cara: "riso", olhar: 0.6 }) + J(690, 1240, 2.45, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.6 }) + g(1050, 1240, 1.3, ovelha(t)) + quem("par1", 1290, 1235, 2, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.6 }) + quem("mara", -60, 1240, 2.05, t, { pose: "maos", cara: "riso", olhar: 0.6 }) + quem("rapaz", -280, 1255, 2.1, t, { pose: "alegria", cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  V7("b", 28, "Mas eu não vim por mim mesmo.", (t, d) => noAtrio(t, d, "ouro", { luz: 0.7, j: { pose: "peito", olhar: [[0, 0.4], [1, 0]], cima: [[0, 0], [1, 0.3]] } }), { tr: "funde" }),
  V7("b", 28, "Aquele que me enviou é verdadeiro,", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.1, t / d)];
    return ouroVivo(c, t, 540, 180, 1300) + feixe(540, -200, 540, 1300, 130, 430, 0.6) + cam(c, nuvens6(t, 1150, 9, "#ffffff") + clarao(540, 900, 460, 0.8) + J(540, 1235, 2.4, t, { pose: "acolhe", cara: "feliz", olhar: 0, cima: 0.9 }) + nuvens6(t + 3, 1290, 9));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V7("b", 28, "e vós não o conheceis.", (t, d) => {
    const c = chaves(t, [[0, 440, 800, 1.07], [d, 640, 800, 1.07]]);
    return atrioFesta(c, t, "tarde") + cam(c, elenco(t, [["ch3", 210, 1245, 2.25, { pose: "maos", cara: "triste", olhar: 0.6, cima: -0.3 }], ["ch0", 490, 1240, 2.3, { pose: "peito", cara: "surpresa", olhar: 0.4 }], ["ch1", 780, 1245, 2.25, { dir: -1, pose: "cruzados", cara: "triste", olhar: 0.5, cima: -0.3 }], ["mestre", 1040, 1240, 2.15, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.5 }], ["ch2", -80, 1240, 2.05, { pose: "queixo", cara: "triste", olhar: 0.6 }], ["moco", 1290, 1240, 2.05, { dir: -1, pose: "maos", cara: "triste", olhar: 0.6 }]]));
  }, { tr: "funde" }),
  V7("b", 29, "Eu o conheço,", (t, d) => noAtrio(t, d, "ouro", { luz: 0.95, j: { pose: "peito", cara: "riso", fala: 0, olhar: 0, cima: [[0, 0], [0.6, 0.5]] } }), { tr: "luz" }),
  V7("b", 29, "porque sou dele, e foi ele que me enviou.”", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return presepio(c, t, { dentro: "" }) + poeira(t, 24);
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V7("a", 30, "Os judeus queriam prender Jesus,", (t, d) => {
    const u = sai(t / 1.6), c = zum(t, d, 1.02, 1.1);
    return atrioFesta(c, t, "tarde") + multiplica("#6a5a80", 0.25) + cam(c, clarao(540, 860, 440, 0.75) + J(540, 1240, 2.4, t, { pose: "maos", cara: "serio", olhar: [[0, -0.6], [1, 0.6]] }) + elenco(t, [["ch1", lerp(-60, 170, u), 1245, 2.2, { anda: "anda", pose: "leva7", cara: "triste", olhar: 0.7 }], ["ch3", lerp(1140, 910, u), 1245, 2.2, { dir: -1, anda: "anda", pose: "leva7", cara: "triste", olhar: 0.7 }], ["mestre", lerp(-330, -60, u), 1240, 2.05, { anda: "anda", cara: "triste", olhar: 0.7 }], ["ch0", lerp(1400, 1140, u), 1240, 2.05, { dir: -1, anda: "anda", cara: "triste", olhar: 0.7 }]]));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "sombra"]], musica: "tenso" }),
  V7("a", 30, "mas ninguém pôs as mãos nele,", (t, d) => {
    const c = zum(t, d, 1.12, 1.04), u = ease((t - 0.4) / 0.9);
    return atrioFesta(c, t, "tarde") + cam(c, clarao(540, 860, 560, 0.95) + J(540, 1240, 2.45, t, { anda: t > 0.6 ? "anda" : 0, pose: "peito", cara: "feliz", olhar: 0 }) + elenco(t, [["ch1", lerp(170, 100, u), 1245, 2.2, { pose: [[0, "leva7"], [0.5, "maos"]], cara: "surpresa", olhar: 0.7 }], ["ch3", lerp(910, 990, u), 1245, 2.2, { dir: -1, pose: [[0, "leva7"], [0.5, "maos"]], cara: "surpresa", olhar: 0.7 }], ["mestre", -140, 1240, 2.05, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["ch0", 1230, 1240, 2.05, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }]]));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V7("a", 30, "porque a sua hora ainda não tinha chegado.", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.06, u)];
    return atrio(c, t, "tarde") + clarao(540, 900, 700, 0.7) + g(540, 1290, 1, `<path d="M-120 0 L-96 -240 H96 L120 0Z" fill="#c9a878"/><path d="M30 0 L24 -240 H96 L120 0Z" fill="#000" opacity=".1"/>`) + g(540, 1080, 1.2, `<path d="M-260 0 H260 L230 -70 H-230Z" fill="#d3b98c"/><ellipse cy="-70" rx="230" ry="46" fill="#efdcb4"/>${vezes(9, (i) => { const a = PI + (i / 8) * PI; return `<path d="M${n1(C(a) * 160)} ${n1(-70 + S(a) * 30)} L${n1(C(a) * 205)} ${n1(-70 + S(a) * 40)}" stroke="#8a6a3e" stroke-width="9" stroke-linecap="round"/>`; })}<path d="M0 -56 L${n1(lerp(-190, 40, u))} -96 L14 -66Z" fill="#6b4a34" opacity=".55"/><path d="M-12 -52 L0 -300 L60 -58Z" fill="#b5822a"/>`) + cam(c, clarao(540, 640, 300, 0.4)) + `<circle cx="${n1(lerp(760, 640, u))}" cy="${n1(lerp(470, 420, u))}" r="80" fill="#fff0bd"/>` + clarao(lerp(760, 640, u), lerp(470, 420, u), 420, 0.8);
  }, { tr: "funde" }),
  V7("a", 31, "Muitos do povo creram nele e diziam:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return atrioFesta(c, t, "ouro") + cam(c, clarao(540, 840, 700, 0.6) + elenco(t, [["curado", 250, 1245, 2.3, { pose: "peito", cara: "riso", fala: fala2(t), olhar: 0.6 }], ["rute", 530, 1250, 2.25, { pose: "ora", cara: "riso", olhar: 0.6, cima: 0.5 }], ["dan", 810, 1245, 2.3, { dir: -1, pose: "peito", cara: "riso", fala: fala2(t, 1), olhar: 0.6 }], ["eli", -40, 1240, 2.1, { pose: "peito", cara: "riso", olhar: 0.6 }], ["mulher2", -280, 1245, 2.05, { pose: "alegria", cara: "riso", olhar: 0.6 }], ["mara", 1080, 1245, 2.1, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }], ["homem2", 1310, 1240, 2.05, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }]]));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V7("b", 31, "“Quando o Cristo vier,", (t, d) => atrioFesta([540, 740, 1.4], t, "ouro") + quem("dan", -200, 1430, 2.7, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + quem("mara", 1290, 1430, 2.7, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + quem("rute", 540, 1500, lerp(3.2, 3.4, t / d), t, { pose: "peito", cara: "riso", fala: 1, olhar: [[0, -0.4], [0.7, 0.5]] })),
  V7("b", 31, "será que vai fazer mais milagres", (t, d) => {
    const u = ease(t / 1), c = zum(t, d, 1.02, 1.08);
    return atrio(c, t, "ouro") + cam(c, clarao(330, 960, 420, 0.8) + J(330, 1240, 2.35, t, { pose: "oferece", cara: "riso", olhar: 0.7, cima: -0.2 }) + P("mulher", 700, 1190, 1.85, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }) + P("homem2", 930, 1190, 1.9, t, { dir: -1, pose: "ergue", cara: "riso", olhar: 0.6 }) + vezes(4, (i) => g(610 + i * 145, 1262 + (i % 2) * 20, 0.8, talha7(i, t, "#8f2a44"))) + P("idoso", 60, 1240, 2, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + alas(t, ["homem", "", "idosa", "mulher2"], 1240, 2, { cara: "riso" })) + faiscas(800, 1080, t, 0.2, 22, 380);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V7("b", 31, "do que este homem faz?”", (t, d) => {
    const c = chaves(t, [[0, 460, 790, 1.04], [d, 620, 790, 1.04]]);
    return relva(c, t, "ouro") + cam(c, clarao(540, 900, 620, 0.8) + J(540, 1235, 2.4, t, { pose: "acolhe", cara: "riso", olhar: [[0, -0.5], [1, 0.5]] }) + quem("curado", 230, 1245 - Math.abs(S(t * 6)) * 24, 2.15, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + quem("rapaz", 830, 1262, 2.3, t, { dir: -1, pose: "leva7", cara: "riso", olhar: 0.7, mao: g(0, 20, 0.62, cesto(pilha(6, 3))) }) + P("homem2", 1050, 1240, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + P("menina2", 30, 1262, 2.2, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + alas(t, ["idosa", "homem", "mulher", "idoso"], 1240, 2, { cara: "riso" }));
  }, { tr: "desliza" }),
  V7("a", 32, "Os fariseus ouviram", (t, d) => {
    const c = zum(t, d, 1.04, 1.13);
    return galeriaFesta(c, t, "tarde") + cam(c, `<rect x="560" y="200" width="130" height="1000" fill="#d9b88a"/><rect x="660" y="200" width="30" height="1000" fill="#000" opacity=".12"/>` + elenco(t, [["ch1", 440, 1245, 2.4, { pose: "ouvido", cara: "surpresa", olhar: 0.8 }], ["ch3", 160, 1245, 2.25, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["mestre", -90, 1240, 2.1, { pose: "maos", cara: "surpresa", olhar: 0.7 }], ["ch2", -320, 1240, 2, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["dan", 860, 1245, 2.15, { dir: 1, pose: "cochicha", cara: "riso", fala: fala2(t), olhar: 0.6 }], ["eli", 1080, 1245, 2.1, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }], ["mulher2", 1310, 1245, 2, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }]]));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  V7("a", 32, "o povo dizer essas coisas de Jesus.", (t, d) => {
    const c = [540, 790, lerp(1.1, 1, t / d)];
    return ruaDaFesta(c, t, "tarde") + cam(c, povo(t, 1130, 1280, 3, 0.95, 1.3, LADOS));
  }),
  V7("a", 32, "Então os chefes dos sacerdotes e os fariseus", (t, d) => {
    const c = chaves(t, [[0, 440, 800, 1.05], [d, 640, 800, 1.05]]);
    return salaChefes(c, t, "tarde") + cam(c, elenco(t, [["ch0", 540, 1235, 2.4, { pose: "fala7", cara: "triste", fala: 1, olhar: [[0, -0.6], [1.2, 0.6]] }], ["ch1", 250, 1245, 2.25, { pose: "maos", cara: "triste", olhar: 0.7 }], ["ch3", 840, 1245, 2.25, { dir: -1, pose: "cruzados", cara: "triste", olhar: 0.7 }], ["ch2", -20, 1245, 2.1, { pose: "queixo", cara: "triste", olhar: 0.7 }], ["mestre", 1100, 1245, 2.1, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }]]));
  }, { tr: "desliza" }),
  V7("a", 32, "mandaram guardas para prendê-lo.", (t, d) => {
    const c = vai(t, d, 460, 620, 1.05), u = t / d;
    return atrio(c, t, "tarde") + cam(c, quem("ch0", -120, 1240, 2.1, t, { pose: "aponta", cara: "triste", olhar: 0.7 }) + quem("ch1", -330, 1240, 2, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + ["g3", "g1", "g0", "g2"].map((n, i) => quem(n, 180 + i * 225 + u * 160, 1240 + (i % 2) * 18, 2.15, t, { anda: "anda", pose: "lanca", mao: bastao, cara: i % 2 ? "surpresa" : "triste", olhar: 0.6 })).join(""));
  }, { som: [[0.2, "passos"], [0.8, "passos"], [1.4, "passos"]] }),
  V7("a", 33, "Jesus lhes disse:", (t, d) => {
    const c = zum(t, d, 1.04, 1.13), u = sai(t / 1.2);
    return atrioFesta(c, t, "tarde") + cam(c, clarao(500, 860, 460, 0.7) + J(430, 1240, 2.45, t, { pose: [[0, "maos"], [0.5, "oferece"]], cara: "feliz", fala: [[0, 0], [0.5, 1]], olhar: 0.7 }) + elenco(t, [["g0", lerp(1100, 780, u), 1245, 2.2, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: "peito", cara: "surpresa", olhar: 0.7 }], ["g1", lerp(1350, 1010, u), 1240, 2.15, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["g2", lerp(1600, 1260, u), 1240, 2.05, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["rute", 130, 1250, 2.1, { pose: "peito", cara: "surpresa", olhar: 0.7 }], ["eli", -110, 1245, 2.05, { pose: "maos", cara: "surpresa", olhar: 0.7 }], ["dan", -330, 1245, 2, { pose: "peito", cara: "surpresa", olhar: 0.7 }]]));
  }, { tr: "funde", som: [[0.2, "passos"]], musica: "sereno" }),
  V7("b", 33, "“Vou ficar convosco só mais um pouco de tempo.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return relva(c, t, "tarde") + cam(c, clarao(540, 860, 520, 0.7) + J(540, 1235, 2.4, t, { pose: "abraco", cara: "feliz", fala: 1, olhar: [[0, -0.6], [1.4, 0.6]] }) + ap("joao", 300, 1245, 2.15, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + ap("pedro", 800, 1245, 2.15, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + P("menina", 130, 1265, 2.2, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + P("maria", 1040, 1245, 2.1, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + ap("andre", -110, 1240, 2, t, { pose: "maos", olhar: 0.7 }) + ap("tiago", -330, 1240, 2, t, { pose: "peito", olhar: 0.7 }) + ap("filipe", 1290, 1240, 2, t, { dir: -1, pose: "maos", olhar: 0.7 }));
  }, { tr: "luz" }),
  V7("b", 33, "Depois vou para aquele que me enviou.", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.02], y = lerp(1100, 900, u);
    return ouroVivo(c, t, 540, 200, 1200) + feixe(540, -200, 540, 1300, 110, 380, 0.55) + clarao(540, y - 240, 560, 1) + J(540, y, 2.05, t, { ...alva({ tunica: "#ffffff" }), voa: 1, pose: "acolhe", cara: "feliz", olhar: 0, cima: 0.8 }) + g(540, y + 26, 1, nuvem(0, 0, 1.6)) + g(430, y + 34, 0.9, nuvem(0, 0, 1.5)) + cam(c, nuvens6(t, 1240, 9, "#ffffff"));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V7("b", 34, "Vós me procurareis e não me encontrareis.", (t, d) => {
    const c = vai(t, d, 470, 610, 1.05);
    return atrio(c, t, "noite") + cam(c, elenco(t, [["ch1", 200, 1245, 2.25, { pose: "lampada", mao: g(0, 46, 0.72, lanterna(t, 1)), cara: "surpresa", olhar: S(t * 2.4) * 0.8 }], ["g1", 640, 1240, 2.2, { pose: "coca", cara: "surpresa", olhar: S(t * 2.8 + 1) * 0.8 }], ["ch3", 920, 1245, 2.25, { dir: -1, pose: "maos", cara: "surpresa", olhar: S(t * 2.2 + 2) * 0.8 }], ["g0", -60, 1240, 2.1, { pose: "maos", cara: "surpresa", olhar: S(t * 3) * 0.8 }], ["mestre", 1140, 1240, 2.1, { dir: -1, pose: "queixo", cara: "surpresa", olhar: S(t * 2.6) * 0.8 }]]) + clarao(400, 1060, 300, 0.7));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V7("b", 34, "E, onde eu estou, vós não podeis ir.”", (t, d) => doTemplo(t, d, "tarde", { luz: 0.9, j: { pose: "peito", cara: "triste", olhar: [[0, 0.4], [1.2, 0]], cima: [[0, 0], [1.4, 0.3]] } }), { tr: "funde" }),
  V7("a", 35, "Os judeus disseram uns aos outros:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return atrioFesta(c, t, "dia") + cam(c, elenco(t, [["ch1", 250, 1245, 2.3, { pose: "maos", cara: "surpresa", fala: fala2(t), olhar: 0.7 }], ["ch0", 540, 1240, 2.35, { pose: "queixo", cara: "surpresa", olhar: S(t * 3) * 0.6 }], ["ch3", 830, 1245, 2.3, { dir: -1, pose: "coca", cara: "surpresa", fala: fala2(t, 1), olhar: 0.7 }], ["ch2", -60, 1245, 2.1, { pose: "maos", cara: "surpresa", olhar: 0.7 }], ["mestre", 1130, 1245, 2.1, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }]]));
  }, { tr: "luz", musica: "caminho" }),
  V7("b", 35, "“Para onde ele vai,", (t, d) => atrioFesta([540, 740, 1.4], t, "dia") + quem("ch0", -200, 1430, 2.7, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }) + quem("ch1", 1290, 1430, 2.7, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + quem("ch3", 540, 1500, lerp(3.2, 3.4, t / d), t, { pose: "coca", cara: "surpresa", fala: 1, olhar: [[0, 0.7], [0.7, -0.5]] })),
  V7("b", 35, "que não poderemos encontrá-lo?", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), k = t < 0.9;
    return ruaDaFesta(c, t, "dia", { cabanas: [[560, 1170, 1.35], [-330, 1140, 1.1], [1420, 1140, 1.1]], dentro: [P("menino2", 40, 6, 0.95, t, { pose: "alegria", cara: "riso" })] }) + cam(c, quem("ch2", 190, 1250, 2.3, t, { pose: "leva7", cara: "surpresa", olhar: k ? 0.8 : 0.4, cima: -0.2 }) + quem("ch1", 950, 1250, 2.25, t, { dir: -1, pose: "ombros", cara: "surpresa", olhar: 0.6 }) + alas(t, ["mulher", "homem2", "idosa", "homem"], 1245, 2, { cara: "riso" }));
  }, { tr: "desliza", som: [[0.5, "risada"]] }),
  V7("b", 35, "Será que vai aos que vivem espalhados", (t, d) => {
    const c = vai(t, d, 440, 640, 1.03), u = t / d;
    return campo(c, t, "ouro") + cam(c, `<path d="${CAMINHO}" fill="#efd9a0"/>` + [["mulher", 120], ["homem", 330], ["menina", 510], ["idoso", 690]].map(([n, x], i) => P(n, x + u * 90, 1240 + (i % 2) * 24, TIPOS[n].crianca ? 2.15 : 2.05, t, { anda: "anda", pose: i === 1 ? "cajado" : undefined, mao: i === 1 ? cajado : undefined, cara: "feliz", olhar: 0.5, k: i })).join("") + g(960 + u * 90, 1240, 1.4, jumento(t, 1)) + P("mulher2", -150 + u * 90, 1240, 2, t, { anda: "anda", cara: "feliz", olhar: 0.5 }) + P("homem2", -360 + u * 90, 1240, 2, t, { anda: "anda", cara: "feliz", olhar: 0.5 }));
  }, { tr: "luz", som: [[0.2, "passos"]] }),
  V7("b", 35, "entre os gentios,", (t, d) => {
    const c = [540, 800, lerp(1, 1.06, t / d)], u = t / d;
    return mar(c, t, { ceu: "ouro", frente: "" }) + cam(c, [[-260, 0.7, 0], [260, 0.85, 1], [820, 0.85, 2], [1330, 0.7, 3]].map(([x, s, k]) => g(x, 970 + (k % 2) * 20, s, `<path d="M-230 40 Q0 -40 230 40Z" fill="#e0c07a"/>${vezes(4, (i) => g(-130 + i * 84, 6, 0.5, casa(150, 150 + ((i + k) % 3) * 70, ["#f1dcb8", "#e8b8a0", "#cfe0d8", "#e3d0f0"][(i + k) % 4])))}${g(170, 14, 0.5, palmeira(t, k))}`)).join(""), 0.7) + cam(c, g(lerp(420, 640, u), 1200, 1.25, barco(t, P("homem", -60, -30, 0.85, t, { pose: "aponta", cara: "feliz" }) + P("mulher", 60, -30, 0.85, t, { pose: "maos", cara: "feliz" }), { vela: 1 })));
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  V7("b", 35, "para ensinar os gentios?", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), r = [{ tunica: "#f4f0e8", manto: "#5a8fb8", faixa: OURO, pele: 0, cabelo: "#c99a4a", barba: 0 }, { tunica: "#e8b04a", manto: "#b5452c", faixa: "#5a2a1a", pele: 4, cabelo: "#17100a", barba: 1, turbante: "#d9663a" }, { tunica: "#cfe6dc", manto: "#6a4a8a", faixa: OURO, pele: 3, cabelo: "#17100a", barba: 0 }];
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(120 + t * 14, 300, 1) + nuvem(800 + t * 9, 220, 0.8), 0.2) + cam(c, `<path d="M-700 1100 H1800 V980 H-700Z" fill="#e8dcc6"/>${vezes(9, (i) => g(-560 + i * 270, 1000, 1.1, `<rect x="-26" y="-380" width="52" height="380" fill="#f6efdf"/><path d="M-10 -370 V-6 M8 -370 V-6" stroke="#d8ccb4" stroke-width="6"/><rect x="-42" y="-404" width="84" height="28" rx="6" fill="#e8dcc6"/><rect x="-42" y="-14" width="84" height="22" rx="6" fill="#e8dcc6"/>`))}<rect x="-700" y="500" width="2500" height="60" fill="#e8dcc6"/><path d="M-700 1090 H1800 V2400 H-700Z" fill="#e6d3a8"/>`, 0.75) + cam(c, `<path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#dcc79a"/>` + P("homem", 260, 1245, 2.3, t, { roupa: r[0], pose: "queixo", cara: "surpresa", olhar: 0.7 }) + P("homem", 560, 1250, 2.25, t, { roupa: r[1], pose: "maos", cara: "riso", olhar: 0.5, k: 3 }) + P("mulher", 850, 1245, 2.25, t, { dir: -1, roupa: { ...r[2], veu: 0, longo: 1 }, pose: "peito", cara: "surpresa", olhar: 0.6, k: 5 }) + alas(t, ["homem2", "mulher2", "menina", "idoso"], 1245, 2, { cara: "surpresa" }));
  }, { tr: "desliza" }),
  V7("a", 36, "O que ele quis dizer com estas palavras:", (t, d) => {
    const c = zum(t, d, 1.05, 1.14);
    return atrioFesta(c, t, "tarde") + cam(c, elenco(t, [["ch0", 340, 1245, 2.4, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["ch1", 730, 1245, 2.4, { dir: -1, pose: "maos", cara: "surpresa", fala: 1, olhar: 0.7 }], ["ch3", 40, 1245, 2.15, { pose: "coca", cara: "surpresa", olhar: 0.7 }], ["ch2", 1020, 1245, 2.15, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["mestre", -210, 1240, 2.05, { pose: "maos", cara: "surpresa", olhar: 0.7 }], ["moco", 1270, 1240, 2.05, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }]]));
  }, { tr: "funde" }),
  V7("b", 36, "‘Vós me procurareis e não me encontrareis’,", (t, d) => {
    const c = zum(t, d, 1.03, 1.12), a = pop(t, 0.1, 0.4);
    return atrio(c, t, "tarde") + cam(c, quem("ch1", 250, 1250, 2.35, t, { pose: "queixo", cara: "triste", olhar: 0.5, cima: 0.4 }) + quem("ch0", 850, 1250, 2.3, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.5, cima: 0.4 }) + alas(t, ["mestre", "ch3", "ch2", "moco"], 1245, 2.05, { cara: "surpresa" })) + quadro(550, 410, 0.94 * a, "q7b", `<rect x="-300" y="-220" width="600" height="440" fill="#ffd9a0"/>${clarao(0, -20, 280, 0.9)}<path d="M-300 130 Q0 90 300 130 V220 H-300Z" fill="#d9a860"/>` + op(cl(1.3 - t / d * 1.3 + 0.1), J(lerp(-40, 160, t / d), 180, 1.05, t, { anda: "anda", cara: "feliz", olhar: 0.6 })), -1);
  }),
  V7("b", 36, "e: ‘Onde eu estou, vós não podeis ir’?”", (t, d) => {
    const c = [540, 780, lerp(1.1, 1.01, t / d)];
    return atrio(c, t, "noite") + cam(c, elenco(t, [["ch3", 230, 1245, 2.2, { pose: "maos", cara: "triste", olhar: 0.3, cima: 0.8 }], ["ch1", 530, 1240, 2.25, { pose: "queixo", cara: "surpresa", fala: 1, olhar: 0.2, cima: 0.9 }], ["ch0", 840, 1245, 2.2, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.3, cima: 0.9 }], ["mestre", -60, 1240, 2.05, { pose: "queixo", cara: "surpresa", olhar: 0.3, cima: 0.8 }], ["ch2", 1120, 1240, 2.05, { dir: -1, pose: "maos", cara: "triste", olhar: 0.3, cima: 0.8 }]])) + clarao(540, 330, 420, 0.55) + estrelinha(540, 330, 4 + 0.5 * S(t * 4), t * 12, 1);
  }, { tr: "funde", som: [[0.4, "vento"]] }),
];
