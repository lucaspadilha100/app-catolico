// inclui: 21-pecas.js
const atrasDeles = (c, t, x, o = {}) => praia(c, t, "ouro") + cam(c, pegadas(-500, x - 60, 1240));
const gloriaVem = (t, d, a = 1.02, b = 1.1) => { const c = zum(t, d, a, b); return ret("#ffdf9c") + clarao(540, 560, 1500, 1) + raios(540, 520, 1900, t, 36, 0.5) + cam(c, nuvens(t, 1190, 10) + jesus(540, 1190, 2.7, t, { pose: "abre", cara: "riso", cima: -0.1 }) + nuvens(t + 3, 1290, 10)); };
const pilha = (x, y, n, s = 1, k = 0) => vezes(n, (i) => g(x + (sem(i + k) - 0.5) * 34 * s, y - i * 46 * s, s, `<rect x="-120" y="-44" width="240" height="44" rx="7" fill="${["#8f3f3a", "#3f6f8f", "#5f8f5a", "#b5793f", "#6a5088"][(i + k) % 5]}"/><rect x="-108" y="-36" width="222" height="28" fill="#f8ecc9"/><path d="M-120 -44 h26 v44 h-26Z" fill="#000" opacity=".16"/><path d="M-76 -28 H104 M-76 -18 H104" stroke="#d9c190" stroke-width="3"/>`));
const mundo = (x, y, s, t) => clarao(x, y, 460 * s, 1) + g(x, y, s, `<circle r="250" fill="url(#terra)"/><clipPath id="mundo21"><circle r="250"/></clipPath><g clip-path="url(#mundo21)" transform="translate(${n1(S(t * 0.6) * 26)} 0)"><path d="M-190 -150 Q-90 -220 -40 -150 Q-60 -90 -110 -70 Q-170 -80 -190 -150Z M-90 -30 Q-10 -50 10 30 Q-10 130 -50 180 Q-90 110 -110 40Z M60 -170 Q170 -210 230 -110 Q220 -40 140 -50 Q80 -80 60 -170Z M90 0 Q180 -30 200 60 Q170 150 120 130 Q80 70 90 0Z" fill="#74bf6b"/></g><circle r="250" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="8"/>`);

const planos = [
  N21("a", 20, "Pedro se voltou", (t, d) => {
    const u = t / d, c = [540, 780, 1.06], x = lerp(400, 500, u);
    return atrasDeles(c, t, x) + cam(c, jesus(x + 330, 1235, 2.4, t, { anda: "anda", cara: "feliz", olhar: 0.6, luz: 0.7 }) + D("pedro", x - 60, 1250, 2.4, t, { dir: t > d * 0.45 ? -1 : 1, anda: t > d * 0.45 ? 0 : "anda", pose: t > d * 0.45 ? "peito" : undefined, cara: [[0, "feliz"], [d * 0.45, "surpresa"]], olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "vento"]] }),
  N21("a", 20, "e viu que vinha atrás dele o discípulo que Jesus amava.", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 640, 780, 1.08], [d, 460, 780, 1.08]]);
    return atrasDeles(c, t, 200) + cam(c, jesus(1110, 1240, 2.35, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, luz: 0.6 }) + D("joao", lerp(130, 260, u), 1250, 2.35, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + D("pedro", 740, 1250, 2.35, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }));
  }, { som: [[0.3, "passos"]] }),
  N21("a", 20, "Era aquele que, na ceia, tinha se inclinado sobre o peito de Jesus", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return moldura(sala20([540, 760, 1.12], t) + cam(c, D("tiago", 60, 1250, 2.1, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + D("pedro", 1020, 1250, 2.15, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + D("mateus", -190, 1245, 2, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + D("andre", 1260, 1245, 2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + P("jesus", 620, 1250, 2.55, t, { dir: -1, pose: "leva", cara: "feliz", olhar: 0.4, cima: -0.5 }) + D("joao", 370, 1320, 2.2, t, { tomba: 9, inclina: 10, pose: "noPeito", cara: "dorme", olhar: 0.4 }) + g(540, 1220, 1.5, mesaDePao(600, g(-60, -46, 1.5, pao()) + g(150, -20, 1.1, copo) + g(-260, -20, 1.1, copo) + g(330, -24, 1, vela15(t))))), 0.55, "m21d");
  }, { tr: "luz", som: [[0.4, "vento"]] }),
  N21("a", 20, "e lhe tinha perguntado:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return moldura(sala20([540, 740, 1.3], t) + cam(c, P("jesus", 740, 1400, 2.9, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.6, cima: -0.3 }) + D("joao", 320, 1430, 2.75, t, { pose: "cochicha", cara: "surpresa", olhar: 0.7, cima: 0.3, fala: [[0, 0], [0.7, 1]] })), 0.55, "m21e");
  }),
  N21("a", 20, "“Senhor, quem é que vai te entregar?”", (t, d) => moldura(sala20([420, 700, 1.4], t, { escuro: 0.2 }) + D("joao", 540, 1490, lerp(3.1, 3.3, ease(t / d)), t, { pose: "peito", cara: "triste", fala: [[0, 1], [d - 0.5, 0]], olhar: 0.6, cima: 0.4 }), 0.5, "m21f")),
  N21("a", 21, "Quando viu esse discípulo, Pedro perguntou a Jesus:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return praia([540, 770, 1.08], t, "ouro") + cam(c, D("joao", 60, 1240, 2.1, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + jesus(870, 1255, 2.45, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, luz: 0.6 }) + D("pedro", 450, 1265, 2.45, t, { dir: 1, pose: [[0, "peito"], [0.9, "maos"]], cara: "surpresa", fala: [[0, 0], [0.8, 1]], olhar: [[0, -0.7], [0.8, 0.7]] }));
  }, { tr: "luz", som: [[0.3, "agua"]] }),
  N21("a", 21, "“Senhor, e este?”", (t, d) => {
    const c = zum(t, d, 1.05, 1.12, 500);
    return praia([460, 740, 1.25], t, "ouro") + cam(c, D("joao", 150, 1310, 2.35, t, { pose: "maos", cara: "surpresa", olhar: 0.6 }) + D("pedro", 800, 1370, 2.75, t, { dir: -1, pose: "aponta", cara: "surpresa", fala: 1, olhar: [[0, 0.6], [0.7, -0.5]] }));
  }),
  N21("a", 22, "Jesus respondeu:", (t, d) => {
    const c = zum(t, d, 1.03, 1.09);
    return praia([600, 770, 1.12], t, "ouro") + cam(c, jesus(730, 1280, 2.6, t, { dir: -1, pose: [[0, "maos"], [0.4, "leva"]], cara: "feliz", fala: [[0, 0], [0.5, 1]], olhar: 0.7, luz: 0.8 }) + D("pedro", 260, 1285, 2.35, t, { pose: "peito", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde" }),
  N21("a", 22, "“Eu quero que ele fique assim até que eu venha.", (t, d) => gloriaVem(t, d), { tr: "luz", som: [[0.3, "coro"]] }),
  N21("a", 22, "Que te importa isso?", (t, d) => {
    const c = zum(t, d, 1.05, 1.12, 560);
    return praia([540, 770, 1.12], t, "ouro") + cam(c, jesus(330, 1290, 2.6, t, { pose: "acolhe", cara: "riso", fala: 1, olhar: 0.7, luz: 0.7 }) + D("pedro", 800, 1300, 2.4, t, { dir: -1, pose: "tapa", cara: "surpresa", olhar: 0.6 }) + D("joao", 1180, 1250, 2.05, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde" }),
  N21("a", 22, "Tu, segue-me.”", (t, d) => {
    const u = t / d, c = vai(t, d, 480, 600, 1.05), x = lerp(520, 740, u);
    return prado21(c, t, "ouro") + clarao(980, 700, 800, 0.7) + cam(c, jesus(x + 60, 1235, 2.45, t, { anda: "anda", cara: "riso", fala: [[0, 1], [1, 0]], olhar: -0.5, luz: 0.8 }) + D("pedro", x - 290, 1250, 2.35, t, { anda: "corre", cara: "riso", olhar: 0.7 }) + D("joao", x - 570, 1245, 2.15, t, { anda: "anda", cara: "riso", olhar: 0.7 }));
  }, { pausa: 0.4, som: [[0.2, "passos"], [0.8, "passos"]] }),
  N21("a", 23, "Então se espalhou entre os irmãos a notícia", (t, d) => {
    const c = chaves(t, [[0, 360, 790, 1.06], [d, 700, 790, 1.06]]), l = [["homem2", -220], ["mulher", 30], ["homem", 280], ["idosa", 540], ["idoso", 800], ["mulher2", 1050], ["homem", 1300]];
    return vila(c, t, "ouro") + cam(c, l.map(([q, x], i) => { const v = t > i * 0.32; return P(q, x, 1240 + (i % 2) * 14, 2.05, t, { k: i * 2.1, dir: i % 2 ? -1 : 1, pose: v ? (i % 2 ? "ouvidos" : "cochicha") : "maos", cara: v ? "surpresa" : "feliz", olhar: 0.7 }); }).join("")) + vezes(6, (i) => { const u = cl((t - i * 0.32) / 0.4); return u <= 0 || u >= 1 ? "" : g(130 + i * 170, 700, 1, `<path d="M-30 0 q15 -24 30 0 t30 0" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity="${S(u * PI).toFixed(2)}"/>`); });
  }, { tr: "funde", som: [[0.3, "batida"], [1, "batida"]] }),
  N21("a", 23, "de que aquele discípulo não ia morrer.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return vila([640, 780, 1.1], t, "ouro") + cam(c, P("mulher2", 220, 1265, 2.3, t, { pose: "cochicha", cara: "surpresa", olhar: 0.7 }) + P("homem", 560, 1275, 2.35, t, { dir: -1, pose: "tapa", cara: "surpresa", olhar: 0.7 }) + D("joao", 960, 1245, 2.1, t, { dir: -1, pose: "ombros", cara: "surpresa", olhar: 0.5 }) + P("idoso", -80, 1250, 2.1, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }) + P("menina", 1230, 1260, 2.1, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }));
  }, { som: [[0.5, "risada"]] }),
  N21("b", 23, "Mas Jesus não disse: “Ele não vai morrer.”", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return casaDentro([540, 760, 1.12], t, { noite: 1 }) + cam(c, clarao(480, 860, 680, 0.8) + joaoVelho(480, 1300, 2.7, t, { pose: [[0, "maos"], [0.8, "nega"]], cara: "feliz", fala: [[0, 0], [0.5, 1]], olhar: [[0, 0.4], [1, 0]] }) + g(900, 1240, 1.6, lamparina(t)) + P("menino", 850, 1290, 2.1, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.4 }) + P("mulher", 1150, 1250, 2.05, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + P("homem2", 60, 1250, 2.05, t, { pose: "peito", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde" }),
  N21("b", 23, "Ele disse: “Eu quero que ele fique assim até que eu venha.", (t, d) => gloriaVem(t + 4, d, 1.12, 1.02), { tr: "luz" }),
  N21("b", 23, "Que te importa isso?”", (t, d) => pertoJ21(t, d)),
  N21("a", 24, "É esse o discípulo", (t, d) => {
    const u = ease((t - 0.3) / 0.9), c = zum(t, d, 1.03, 1.1);
    return casaDentro([540, 760, 1.1], t, { noite: 1 }) + clarao(540, 800, 800, 0.8) + cam(c, op(1 - u, D("joao", 540, 1280, 2.7, t, { pose: "noPeito", cara: "riso" })) + op(u, joaoVelho(540, 1280, 2.7, t, { pose: "noPeito", cara: "riso" }))) + letreiroP("João", 540, 365, t, 0.3, 150);
  }, { tr: "funde", som: [[0.3, "estouro"]] }),
  N21("a", 24, "que dá testemunho destas coisas", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return vila([540, 780, 1.06], t, "ouro") + cam(c, joaoVelho(520, 1225, 2.45, t, { pose: "prega", cara: "riso", fala: 1, olhar: S(t * 2) * 0.6 }) + [["mulher", 200, 2.05], ["homem2", 850, 2.05], ["idosa", -40, 1.95], ["homem", 1090, 1.95], ["mulher2", 1310, 1.9], ["idoso", -260, 1.9]].map(([q, x, s], i) => P(q, x, 1275, s, t, { ajoelha: 1, k: i * 2, dir: x < 540 ? 1 : -1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.4 })).join(""));
  }),
  N21("a", 24, "e que as escreveu.", (t, d) => {
    const c = zum(t, d, 1.05, 1.15, 560, 800);
    return casaDentro([560, 760, 1.2], t, { noite: 1 }) + cam(c, clarao(560, 860, 760, 0.9) + joaoVelho(540, 1290, 2.7, t, { pose: "escreve", mao: g(6, 4, 0.62, pena), cara: "feliz", olhar: 0.1, cima: -0.7 }) + `<path d="M330 1090 H760 L800 1150 H290Z" fill="#fbf0d2"/>${vezes(3, (i) => `<path d="M${350 - i * 8} ${1104 + i * 15} h${n1(cl(t * 0.6 - i * 0.2) * 320)}" stroke="#7d5a38" stroke-width="6" stroke-linecap="round"/>`)}<rect x="200" y="1148" width="690" height="40" rx="12" fill="#8a5a34"/>` + g(860, 1146, 1.1, lamparina(t)));
  }, { som: [[0.4, "vento"]] }),
  N21("a", 24, "E nós sabemos que o testemunho dele é verdadeiro.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return igreja20(c, t) + clarao(540, 700, 800, 0.8) + raios(540, 660, 1100, t, 28, 0.3) + cam(c, g(540, 760, 0.62, livroAberto(1, "", "", 1)) + `<path d="M400 930 H680 L650 960 H430Z M526 950 H554 V1180 H526Z" fill="#a56d3f"/>` + [["homem2", 200, 2.1], ["mulher", 880, 2.1], ["idosa", -40, 2], ["idoso", 1110, 2], ["mulher2", -270, 1.95], ["homem", 1340, 1.95]].map(([q, x, s], i) => P(q, x, 1250, s, t, { k: i * 2, dir: x < 540 ? 1 : -1, pose: i % 2 ? "ora" : "noPeito", cara: "riso", olhar: 0.6, cima: 0.3 })).join("") + P("menina", 390, 1290, 2.05, t, { pose: "ora", cara: "riso", olhar: 0.4, cima: 0.7 }) + P("menino", 690, 1290, 2.05, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.4, cima: 0.7 }));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  N21("a", 25, "Jesus fez ainda", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return casaDentro([540, 760, 1.15], t, { noite: 1 }) + clarao(540, 800, 800, 0.8) + cam(c, joaoVelho(540, 1290, 2.7, t, { pose: [[0, "maos"], [0.5, "leva"]], cara: "riso", fala: 1, olhar: [[0, -0.3], [0.7, 0.5]] }) + g(880, 1240, 1.6, lamparina(t)));
  }, { tr: "funde" }),
  N21("a", 25, "muitas outras coisas.", (t, d) => {
    const c = vai(t, d, 470, 610, 1.03);
    return prado21(c, t, "ouro") + clarao(540, 700, 900, 0.7) + cam(c, jesus(540, 1235, 2.4, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.6 }) + P("menina", 290, 1280, 2.1, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + P("menino", 790, 1280, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + P("idosa", 60, 1245, 2, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + P("homem", 1020, 1245, 2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + P("mulher2", -190, 1240, 1.95, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + P("idoso", 1260, 1240, 1.95, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 })) + bando(260 + 120 * t, 380, t, 5, "#fff");
  }, { tr: "funde", som: [[0.5, "passaros"]] }),
  N21("a", 25, "Se fossem escritas uma por uma,", (t, d) => {
    const u = cl(t / (d * 0.85)), c = zum(t, d, 1.04, 1);
    return casaDentro([540, 760, 1.05], t, { noite: 1 }) + clarao(540, 800, 900, 0.7) + cam(c, [[-250, 8], [90, 6], [990, 6], [1330, 8]].map(([x, n], i) => pilha(x, 1240, Math.round(n * u) + 1, 0.95, i * 3)).join("") + joaoVelho(540, 1260, 2.45, t, { pose: "escreve", mao: g(6, 4, 0.6, pena), cara: [[0, "feliz"], [1.1, "surpresa"]], olhar: S(t * 3) * 0.6 }) + `<path d="M360 1080 H720 L750 1130 H330Z" fill="#fbf0d2"/><rect x="290" y="1128" width="500" height="36" rx="12" fill="#8a5a34"/><path d="M330 1164 V1260 M750 1164 V1260" stroke="#6b4426" stroke-width="24"/>`);
  }, { som: [[0.4, "batida"], [1, "batida"], [1.6, "batida"]] }),
  N21("a", 25, "creio que nem no mundo inteiro", (t, d) => { const c = zum(t, d, 1, 1.1); return noiteAntiga(c, t, { semArvore: 1, semChao: 1 }) + cam(c, mundo(540, 720, 1.35, t)); }, { tr: "luz" }),
  N21("a", 25, "caberiam os livros", (t, d) => {
    const c = zum(t, d, 1.06, 1);
    return noiteAntiga(c, t, { semArvore: 1, semChao: 1 }) + cam(c, mundo(540, 720, 1.05, t) + vezes(16, (i) => { const a = i / 16 * 2 * PI + t * 0.35, p = pop(t, i * 0.07, 0.4), rx = DEITADO ? 760 : 430; return g(540 + C(a) * rx, 720 + S(a) * 400, p * 0.62, `<rect x="-90" y="-116" width="180" height="232" rx="12" fill="${["#8f3f3a", "#3f6f8f", "#5f8f5a", "#b5793f", "#6a5088"][i % 5]}"/><path d="M-66 -116 V116" stroke="#000" stroke-opacity=".2" stroke-width="10"/><path d="M12 -52 V44 M-22 -22 H46" stroke="${OURO}" stroke-width="13" stroke-linecap="round"/><path d="M82 -104 V104" stroke="#f8ecc9" stroke-width="9"/>`, S(t * 2 + i) * 14); }));
  }, { som: [[0.2, "vento"], [0.9, "coro"]] }),
  N21("a", 25, "que seria preciso escrever.", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.08, 1, u)];
    return ret("#ffe2a0") + clarao(540, 560, 1500, 1) + raios(540, 560, 1900, t, 36, 0.5) + cam(c, nuvens(t, 1230, 10) + jesus(540, 1130, 2.5, t, { pose: "acolhe", cara: "riso" }) + g(540, 1210, 0.95, livroAberto(1, "", "", 1)) + joaoVelho(-190, 1290, 2.1, t, { pose: "ora", cara: "riso", olhar: 0.7, cima: 0.4 }) + D("pedro", 1270, 1290, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.4 })) + poeira(t, 26, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"]] }),
];
