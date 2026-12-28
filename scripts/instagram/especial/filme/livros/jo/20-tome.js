// inclui: 20-pecas.js
const DEMAIS = FUNDO20.map(([n, ...r]) => [n, ...r]);
const planos = [
  N20("a", 24, "Tomé, porém, um dos Doze, chamado Dídimo,", (t, d) => {
    const u = t / d, c = vai(t, d, 480, 590, 1.08);
    return vila(c, t, "noite", 0.8) + `<circle cx="960" cy="330" r="58" fill="#fdf3cf"/>` + clarao(960, 330, 320, 0.4) + cam(c, D("tome", lerp(360, 600, u), 1245, 2.4, t, { anda: "anda", pose: "queixo", cara: "triste", olhar: 0.3, cima: -0.4 })) + letreiroP("Tomé", 540, 420, t, 0.25, 150);
  }, { tr: "funde", musica: "sereno", som: [[0.3, "passos"], [1, "vento"]] }),
  N20("a", 24, "não estava com eles quando Jesus veio.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return vila(c, t, "noite", 0.8) + cam(c, clarao(760, 900, 520, 0.9) + g(760, 1140, 1.9, casa(420, 440, "#d8c4b4")) + `<path d="M560 1060 V780 Q760 610 960 780 V1060Z" fill="#fff0b8"/>` + `<clipPath id="jan20"><path d="M560 1060 V780 Q760 610 960 780 V1060Z"/></clipPath><g clip-path="url(#jan20)">` + clarao(760, 880, 420, 0.9) + P("jesus", 760, 1150, 1.5, t, { pose: "acolhe", roupa: GLORIA }) + D("pedro", 625, 1180, 1.25, t, { pose: "ora", cara: "riso" }) + D("joao", 895, 1180, 1.25, t, { dir: -1, pose: "ora", cara: "riso" }) + `</g><path d="M560 1060 V780 Q760 610 960 780 V1060Z" fill="none" stroke="#8a5a34" stroke-width="16"/>` + D("tome", lerp(260, 120, t / d), 1250, 2.2, t, { dir: -1, anda: "anda", pose: "maos", cara: "triste", olhar: 0.5, cima: -0.4 }));
  }),
  N20("a", 25, "Os outros discípulos lhe disseram:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sala20(c, t, { velas: 1 }) + cam(c, clarao(540, 940, 560, 0.7) + D("tome", 230, 1250, 2.35, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + D("andre", 1050, 1225, 2.05, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + D("joao", 810, 1240, 2.2, t, { dir: -1, pose: "oferece", cara: "riso", fala: 1, olhar: 0.7 }) + D("pedro", 570, 1255, 2.25, t, { dir: -1, pose: "fala7", cara: "riso", fala: 1, olhar: 0.7 }) + D("filipe", 1280, 1235, 2.05, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + D("mateus", -60, 1240, 2.05, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + D("tadeu", -290, 1240, 2, t, { pose: "ora", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0, "porta"]] }),
  N20("a", 25, "“Vimos o Senhor!”", (t, d) => {
    const c = zum(t, d, 1.05, 1.14), s = (i) => Math.abs(S(t * 6 + i)) * 26;
    return sala20([540, 740, 1.2], t) + clarao(540, 700, 900, 0.8) + raios(540, 720, 1100, t, 26, 0.3) + cam(c, D("pedro", 540, 1330 - s(0), 2.7, t, { pose: "noPeito", cara: "riso", fala: 2, lagrima: 1, olhar: [[0, -0.4], [0.7, 0.3]] }) + D("joao", 170, 1310 - s(1), 2.4, t, { pose: "alegria", cara: "riso", olhar: 0.6 }) + D("tiago", 920, 1310 - s(2), 2.4, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }) + D("simao", -160, 1290 - s(3), 2.2, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + D("natanael", 1240, 1290 - s(4), 2.2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", pausa: 0.5, som: [[0.1, "coro"]] }),
  N20("a", 25, "Mas ele lhes disse:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 500, 780);
    return sala20(c, t, { escuro: 0.2 }) + cam(c, D("tome", 470, 1290, 2.6, t, { pose: [[0, "cruzados"], [0.7, "queixo"]], cara: "triste", fala: [[0, 0], [0.8, 1]], olhar: [[0, -0.4], [0.7, 0.6]], cima: -0.2 }) + D("pedro", 940, 1275, 2.2, t, { dir: -1, pose: "maos", cara: [[0, "riso"], [0.8, "surpresa"]], olhar: 0.7 }) + D("joao", 1190, 1265, 2.1, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + D("mateus", 60, 1265, 2.1, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + D("tadeu", -190, 1255, 2, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde" }),
  N20("b", 25, "“Se eu não vir nas suas mãos a abertura dos cravos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), y = 560 + S(t * 1.4) * 8;
    return sala20([540, 700, 1.3], t, { escuro: 0.35 }) + cam(c, D("tome", 330, 1400, 2.8, t, { pose: [[0, "maos"], [0.9, "para"]], cara: "triste", fala: 1, olhar: 0.6, cima: 0.5 }) + sonho(790, y, 0.95, "s25a", ret("#ffeab8") + palmaLuz(-110, 20, 0.95, -6, 1, t) + palmaLuz(120, 20, 0.95, 6, -1, t)));
  }),
  N20("b", 25, "se não puser o meu dedo no lugar dos cravos", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 560, 800), u = ease((t - 0.4) / 0.9);
    return sala20([540, 640, 1.6], t, { escuro: 0.3 }) + clarao(660, 760, 620, 0.7) + cam(c, op(0.85, palmaLuz(720, 780, 2.1, 4, -1, t)) + g(lerp(120, 520, u), lerp(1010, 830, u), 1.5, `<path d="M-420 150 L-60 24 L-44 88 L-380 260Z" fill="#5f8f9a"/><path d="M-70 18 Q-10 -30 60 -20 L70 40 Q20 90 -50 90Z" fill="${PELE[1]}"/><path d="M40 -4 L128 -30" stroke="${PELE[1]}" stroke-width="28" stroke-linecap="round"/><path d="M48 24 q28 4 26 22 M36 48 q28 4 22 22" stroke="#b98257" stroke-width="6" fill="none" stroke-linecap="round"/>`));
  }, { tr: "funde" }),
  N20("b", 25, "e se não puser a minha mão no seu lado,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), y = 560 + S(t * 1.4) * 8;
    return sala20([600, 700, 1.3], t, { escuro: 0.35 }) + cam(c, D("tome", 760, 1400, 2.8, t, { dir: -1, pose: "noPeito", cara: "triste", fala: 1, olhar: 0.6, cima: 0.5 }) + sonho(300, y, 0.95, "s25b", ret("#ffeab8") + jesus(0, 330, 1.75, t, { pose: "noLado", cara: "feliz", luz: 0.6 }) + chagas(0, 330, 1.75, t, { maos: 0, lado: 1 }), 1));
  }),
  N20("b", 25, "não crerei.”", (t, d) => sala20([540, 700, 1.45], t, { escuro: 0.4 }) + clarao(540, 760, 560, 0.4) + D("tome", 540, 1490, lerp(3.2, 3.4, ease(t / d)), t, { pose: "cruzados", cara: "triste", fala: [[0, 1], [d - 0.5, 0]], olhar: [[0, 0.3], [0.6, -0.4]], cima: [[0, 0], [0.8, -0.5]] }), { pausa: 0.6, som: [[0.3, "vento"]] }),
  N20("a", 26, "Oito dias depois,", (t, d) => {
    const c = [540, 780, 1.02], n = Math.min(7.999, t / d * 9), q = n % 1, i = Math.floor(n);
    const noite = Math.abs(q - 0.5) * 2;
    return vila(c, t, "ouro") + op(0.72 * noite, ret("#1a2050")) + `<circle cx="${n1(-300 + q * 1700)}" cy="${n1(760 - S(q * PI) * 380)}" r="70" fill="#fff0bd"/>` + clarao(-300 + q * 1700, 760 - S(q * PI) * 380, 380, 0.8) + cam(c, vezes(8, (k) => g(155 + k * 110, DEITADO ? 1146 : 1262, (DEITADO ? 1.7 : 1.2) * (k <= i ? 1 : 0.001), flor(t, k, ["#ff8fa6", "#fff1a0", "#b9a2ff", "#fff"][k % 4], 1.2))));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  N20("a", 26, "os seus discípulos estavam outra vez lá dentro,", (t, d) => {
    const c = chaves(t, [[0, 660, 800, 1.05], [d, 420, 800, 1.05]]);
    return sala20(c, t) + cam(c, clarao(540, 1000, 620, 0.7) + roda(t, DEMAIS, (n, i) => ({ pose: ["peito", "maos", "ora"][i % 3], cara: ["feliz", "riso"][i % 2], fala: i === 1 ? 1 : 0 })) + D("pedro", 430, 1275, 2.1, t, { pose: "fala7", cara: "riso", fala: 1, olhar: 0.7 }) + D("joao", 680, 1275, 2.1, t, { dir: -1, pose: "noPeito", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde" }),
  N20("a", 26, "e Tomé com eles.", (t, d) => {
    const c = zum(t, d, 1.04, 1.13);
    return sala20([540, 760, 1.15], t) + cam(c, D("andre", 190, 1290, 2.3, t, { pose: "leva", cara: "feliz", olhar: 0.7 }) + D("filipe", 900, 1290, 2.3, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + D("tome", 540, 1310, 2.6, t, { pose: "maos", cara: "triste", olhar: [[0, -0.5], [0.8, 0.4]], cima: -0.2 }) + D("menor", -110, 1270, 2.1, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + D("simao", 1190, 1270, 2.1, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }));
  }),
  N20("b", 26, "Jesus veio, estando as portas fechadas,", (t, d) => {
    const u = sai((t - 0.7) / 0.9), c = zum(t, d, 1.16, 1.02, 540, 760);
    return sala20(c, t, { escuro: 0.25 * (1 - u) }) + clarao(540, 760, 1000 * u, 0.95) + raios(540, 740, 1200 * u, t, 28, 0.4) + cam(c, op(cl(u * 1.6), jesus(540, 1200, 2.3, t, { pose: "maos", cara: "feliz" })) + D("tome", 60, 1290, 2.1, t, { pose: [[0, "maos"], [0.9, "tapa"]], cara: "surpresa", olhar: 0.8, cima: 0.2 }) + D("pedro", 1020, 1290, 2.1, t, { dir: -1, pose: "ora", cara: [[0, "surpresa"], [1.2, "riso"]], olhar: 0.8, cima: 0.2 }));
  }, { tr: "luz", musica: "gloria", som: [[0.6, "coro"]] }),
  N20("b", 26, "pôs-se de pé no meio deles", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.08], [d, 540, 780, 1]]);
    return sala20(c, t) + clarao(540, 740, 1100, 0.8) + cam(c, roda(t, DEMAIS, (n, i) => ({ pose: ["ora", "noPeito"][i % 2], cara: "riso" })) + jesus(540, 1225, 2.5, t, { pose: [[0, "maos"], [0.7, "acolhe"]], cara: "riso", olhar: [[0, -0.5], [0.9, 0.5]], luz: 0.35 }));
  }),
  N20("b", 26, "e disse: “A paz esteja convosco.”", (t, d) => sala20([540, 700, 1.4], t) + clarao(540, 740, 1100, 0.8) + jesus(540, 1490, lerp(3.3, 3.1, ease(t / d)), t, { pose: "acolhe", cara: "riso", fala: [[0, 0], [0.4, 1], [d - 0.3, 0]], olhar: [[0, 0.4], [1.1, -0.3]], luz: 0.8 })),
  N20("a", 27, "Depois disse a Tomé:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return sala20([540, 770, 1.08], t) + cam(c, jesus(330, 1270, 2.55, t, { pose: [[0, "maos"], [0.6, "leva"]], cara: "feliz", fala: [[0, 0], [0.5, 1]], olhar: 0.7, luz: 0.8 }) + D("tome", 800, 1290, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.7, "peito"]], cara: "surpresa", olhar: 0.7, cima: 0.2 }) + D("joao", 1100, 1260, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + D("pedro", -20, 1260, 2.1, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + D("andre", 1330, 1250, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + D("mateus", -260, 1250, 2.05, t, { pose: "peito", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", musica: "sereno" }),
  N20("a", 27, "“Põe aqui o teu dedo", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return sala20([540, 740, 1.2], t) + clarao(500, 860, 760, 0.7) + cam(c, jesus(300, 1330, 2.75, t, { pose: "oferece", cara: "feliz", fala: 1, olhar: 0.7, cima: -0.1, luz: 0.7 }) + clarao(300 + 116 * 2.75, 1330 - 132 * 2.75, 90, 1) + D("tome", 850, 1350, 2.5, t, { dir: -1, pose: [[0, "peito"], [0.8, "maos"]], cara: "surpresa", lagrima: 1, olhar: 0.7, cima: -0.3 }));
  }),
  N20("a", 27, "e vê as minhas mãos;", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 780);
    return sala20([540, 640, 1.6], t) + clarao(540, 720, 1100, 0.8) + raios(540, 720, 1200, t, 26, 0.3) + cam(c, palmaLuz(290, 720, 2, -8, 1, t) + palmaLuz(800, 720, 2, 8, -1, t));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  N20("a", 27, "aproxima também a tua mão", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return sala20([540, 740, 1.2], t) + cam(c, clarao(420, 860, 640, 0.7) + jesus(340, 1290, 2.6, t, { pose: "acolhe", cara: "feliz", fala: 1, olhar: 0.7, luz: 0.7 }) + D("tome", lerp(930, 830, ease(t / d)), 1300, 2.4, t, { dir: -1, anda: t < d * 0.6 ? "anda" : 0, pose: "oferece", cara: "surpresa", lagrima: 1, olhar: 0.7 }) + D("joao", 1170, 1270, 2.1, t, { dir: -1, pose: "noPeito", cara: "feliz", olhar: 0.7 }) + D("pedro", -20, 1270, 2.1, t, { pose: "noPeito", cara: "feliz", olhar: 0.7 }));
  }),
  N20("a", 27, "e põe-na no meu lado.", (t, d) => {
    const c = zum(t, d, 1.05, 1.14, 520, 800);
    return sala20([540, 740, 1.25], t) + clarao(430, 860, 760, 0.7) + cam(c, jesus(380, 1320, 2.75, t, { dir: 1, pose: "noLado", cara: "feliz", olhar: 0.6, cima: -0.4, luz: 0.7 }) + chagas(380, 1320, 2.75, t, { maos: 0, lado: 1, dir: -1 }) + D("tome", 820, 1350, 2.35, t, { dir: -1, ajoelha: 1, pose: "toca", cara: "triste", lagrima: 1, olhar: 0.7, cima: 0.3 }));
  }),
  N20("a", 27, "E não sejas incrédulo, mas homem de fé.”", (t, d) => sala20([540, 700, 1.4], t) + clarao(540, 740, 1100, 0.7) + jesus(540, 1490, lerp(3.1, 3.3, ease(t / d)), t, { pose: [[0, "leva"], [1.1, "noPeito"]], cara: "feliz", fala: [[0, 1], [d - 0.4, 0]], olhar: [[0, 0.5], [1.2, 0.2]], cima: -0.2, luz: 0.8 })),
  N20("a", 28, "Tomé lhe respondeu:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return sala20(c, t) + cam(c, jesus(740, 1235, 2.45, t, { dir: -1, pose: "acolhe", cara: "feliz", olhar: 0.6, cima: -0.4, luz: 0.9 }) + D("tome", 300, 1285, 2.35, t, { ajoelha: [[0.1, 0], [0.7, 1]], pose: [[0, "tapa"], [0.6, "ora"]], cara: "triste", lagrima: 1, olhar: 0.7, cima: 0.6 }) + D("pedro", 10, 1240, 2, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + D("joao", 1060, 1240, 2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + D("andre", -220, 1240, 1.95, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + D("filipe", 1290, 1240, 1.95, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde" }),
  N20("b", 28, "“Senhor meu e Deus meu!”", (t, d) => {
    const u = ease(t / 1);
    return sala20([420, 700, 1.4], t) + clarao(900, 520, 1300, 0.6 + 0.4 * u) + raios(900, 460, 1600, t, 30, 0.45 * u) + D("tome", 540, 1470, lerp(3.2, 3.45, ease(t / d)), t, { pose: [[0, "ora"], [1, "noPeito"]], cara: [[0, "surpresa"], [0.9, "riso"]], lagrima: 1, fala: [[0, 1], [d - 0.5, 0]], olhar: 0.3, cima: 0.8 }) + poeira(t, 24);
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  N20("a", 29, "Jesus lhe disse:", (t, d) => sala20([540, 700, 1.4], t) + clarao(540, 740, 1100, 0.8) + jesus(540, 1490, lerp(3.05, 3.2, ease(t / d)), t, { dir: -1, pose: "noPeito", cara: "riso", olhar: 0.5, cima: -0.3, luz: 0.8 }), { tr: "funde" }),
  N20("a", 29, "“Tomé, tu creste porque me viste.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return sala20([600, 750, 1.15], t) + cam(c, jesus(700, 1300, 2.6, t, { dir: -1, pose: [[0, "noPeito"], [0.7, "leva"]], cara: "riso", fala: 1, olhar: 0.7, cima: -0.4, luz: 0.8 }) + D("tome", 230, 1330, 2.35, t, { ajoelha: 1, pose: "ora", cara: "riso", lagrima: 1, olhar: 0.7, cima: 0.7 }));
  }),
  N20("b", 29, "Bem-aventurados os que não viram", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return igreja20(c, t) + clarao(540, 560, 640, 0.8) + raios(540, 560, 900, t, 26, 0.35) + cam(c, P("idosa", 260, 1255, 2.15, t, { ajoelha: 1, pose: "ora", cara: "reza", mao: `<path d="M-8 6 Q-34 60 -8 100 M8 6 Q30 60 -8 100 V128 M-20 116 H4" stroke="#7d4f2a" stroke-width="6" fill="none" stroke-dasharray="5 6"/>` }) + P("menina", 540, 1280, 2.4, t, { ajoelha: 1, pose: "ora", cara: "feliz", cima: 0.7 }) + P("homem2", 830, 1255, 2.15, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "feliz", cima: 0.6, roupa: { tunica: "#e8e2d4", manto: "#5a7aa0" } }) + P("mulher2", 30, 1240, 2, t, { ajoelha: 1, pose: "noPeito", cara: "reza" }) + P("idoso", 1070, 1240, 2, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "feliz", cima: 0.6 }) + P("menino", -190, 1260, 2.1, t, { ajoelha: 1, pose: "ora", cara: "feliz", cima: 0.6 }) + P("mulher", 1300, 1240, 1.95, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza" }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  N20("b", 29, "e creram!”", (t, d) => {
    const c = zum(t, d, 1.05, 1), s = (i) => Math.abs(S(t * 5 + i * 1.2)) * 24;
    return colinas(c, t, "ouro") + clarao(540, 520, 1100, 0.9) + raios(540, 480, 1600, t, 30, 0.45) + cam(c, g(540, 1000, 1.05, `<path d="M-200 0 V-150 L0 -260 L200 -150 V0Z" fill="#d9b483"/><path d="M-60 -200 V-360 L0 -430 L60 -360 V-200Z" fill="#ecd0a2"/><path d="M-7 -430 V-520 H7 V-430Z M-34 -498 H34 V-484 H-34Z" fill="#8a5a34"/><path d="M-40 0 V-80 Q0 -124 40 -80 V0Z" fill="#a56d3f"/>`), 0.8) + cam(c, [["mulher", 60, 1240, 2], ["homem", 290, 1250, 2.1], ["idosa", 800, 1250, 2.05], ["homem2", 1020, 1240, 2.05], ["mulher2", -170, 1235, 1.95], ["idoso", 1250, 1235, 1.95]].map(([q, x, y, z], i) => P(q, x, y - s(i), z, t, { k: i * 2, dir: x < 540 ? 1 : -1, pose: ["ora", "noPeito", "ora"][i % 3], cara: "riso", olhar: 0.4, cima: 0.5 })).join("") + P("menina2", 460, 1280 - s(7), 2.2, t, { pose: "alegria", cara: "riso", k: 3 }) + P("menino2", 650, 1280 - s(8), 2.2, t, { dir: -1, pose: "alegria", cara: "riso", k: 7 })) + bando(260 + t * 200, 380, t, 6, "#fff");
  }, { som: [[0.1, "coro"]] }),
  N20("a", 30, "Jesus fez ainda,", (t, d) => {
    const u = ease(t / 0.9), c = zum(t, d, 1.02, 1.1);
    return casaDentro([540, 760, 1.1], t, { noite: 1 }) + clarao(540, 820, 900, 0.7) + cam(c, op(u, g(540, 760, 1.05, livroAberto(1, "", "", 1))) + g(810 + S(t * 9) * 14, 830 + C(t * 7) * 8, 1.4, pena));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  N20("a", 30, "na presença dos seus discípulos,", (t, d) => {
    const c = vai(t, d, 480, 600, 1.03);
    return colinas(c, t, "ouro") + cam(c, trilha + jesus(540, 1230, 2.35, t, { anda: "anda", cara: "riso", olhar: S(t * 2) * 0.5, luz: 0.8 }) + roda(t, [["pedro", 270, 1245, 2.1], ["joao", 810, 1245, 2.1], ["tome", 40, 1240, 2.05], ["andre", 1040, 1240, 2.05], ["tiago", -190, 1235, 2], ["filipe", 1270, 1235, 2]], (n, i) => ({ dir: 1, anda: "anda", cara: "riso", olhar: i % 2 ? -0.6 : 0.6 })));
  }),
  N20("a", 30, "muitos outros prodígios,", (t, d) => {
    const c = zum(t, d, 1.03, 1), CENAS = [[-250, 700, () => peixe(1.4) + g(0, 60, 1.3, pao())], [220, 640, () => g(0, 88, 0.78, `<path d="M-46 0 Q-112 -60 -90 -150 Q-80 -190 -52 -200 V-226 H52 V-200 Q80 -190 90 -150 Q112 -60 46 0Z" fill="#cfc4b2"/><ellipse cy="-226" rx="52" ry="13" fill="#8f2a44"/>`)], [540, 420, () => barco(t, "", {}).replace(/^/, `<g transform="scale(.32) translate(0 200)">`) + "</g>"], [860, 640, () => coracao(0, 0, 1.3, t)], [1330, 700, () => g(0, 60, 0.9, lamparina(t))]];
    return noiteAntiga(c, t, { semArvore: 1 }) + cam(c, CENAS.map(([x, y, f], i) => { const p = pop(t, 0.1 + i * 0.16, 0.5); return clarao(x, y, 260 * p, 0.8) + g(x, y + S(t * 1.6 + i) * 12, p, `<circle r="150" fill="#fff3d0"/><circle r="150" fill="none" stroke="${OURO}" stroke-width="12"/>` + f()); }).join("") + jesus(540, 1270, 2, t, { pose: "acolhe", cara: "riso", cima: 0.4, luz: 0.7 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  N20("a", 30, "que não foram escritos neste livro.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return casaDentro([540, 760, 1.1], t, { noite: 1 }) + cam(c, clarao(540, 900, 720, 0.8) + joaoVelho(300, 1270, 2.5, t, { pose: "leva", cara: "feliz", olhar: 0.7, cima: -0.2 }) + g(760, 940, 0.75, livroAberto(1, "", "", 1)) + `<rect x="470" y="1110" width="600" height="40" rx="12" fill="#8a5a34"/><path d="M520 1150 V1330 M1020 1150 V1330" stroke="#6b4426" stroke-width="26"/>` + g(1010, 1100, 1.1, lamparina(t)));
  }, { tr: "funde" }),
  N20("a", 31, "Estes, porém, foram escritos", (t, d) => {
    const c = zum(t, d, 1.05, 1.16, 560, 800);
    return casaDentro([540, 760, 1.2], t, { noite: 1 }) + cam(c, clarao(560, 860, 760, 0.9) + joaoVelho(540, 1290, 2.7, t, { pose: "escreve", mao: g(6, 4, 0.62, pena), cara: "feliz", olhar: 0.1, cima: -0.7 }) + `<path d="M330 1090 H760 L800 1150 H290Z" fill="#fbf0d2"/>${vezes(3, (i) => `<path d="M${350 - i * 8} ${1104 + i * 15} h${n1(cl(t * 0.6 - i * 0.2) * 320)}" stroke="#7d5a38" stroke-width="6" stroke-linecap="round"/>`)}<rect x="200" y="1148" width="690" height="40" rx="12" fill="#8a5a34"/>`);
  }, { som: [[0.4, "vento"]] }),
  N20("a", 31, "para que creiais que Jesus é o Cristo,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return ret("#ffe2a0") + clarao(540, 700, 1500, 1) + raios(540, 700, 1800, t, 34, 0.5) + cam(c, nuvens(t, 1260, 10) + jesus(540, 1250, 2.7, t, { pose: "abre", cara: "feliz", olhar: [[0, -0.3], [1.2, 0.3]] }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  N20("a", 31, "o Filho de Deus,", (t, d) => ret("#ffe2a0") + clarao(540, 300, 1500, 1) + raios(540, 200, 1900, t, 34, 0.55) + doAlto(t, 540, 1, 1.6) + jesus(540, 1490, lerp(3.1, 3.3, ease(t / d)), t, { pose: "noPeito", cara: "feliz", cima: [[0, 0.7], [1, 0]] })),
  N20("a", 31, "e para que, crendo assim,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return casaDentro([540, 760, 1.1], t) + clarao(540, 880, 760, 0.8) + cam(c, P("homem2", 170, 1225, 2.3, t, { pose: "peito", cara: "feliz", olhar: 0.6, cima: -0.3 }) + P("mulher", 910, 1225, 2.3, t, { dir: -1, pose: "noPeito", cara: "riso", olhar: 0.6, cima: -0.3 }) + P("menina", 340, 1235, 2.1, t, { pose: "ora", cara: "riso", olhar: 0.5, cima: 0.1 }) + P("menino", 750, 1235, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.5, cima: 0.1 }) + clarao(545, 960, 300, 0.9) + `<rect x="400" y="1050" width="290" height="26" rx="10" fill="#8a5a34"/><path d="M545 1070 V1250" stroke="#6b4426" stroke-width="26"/>` + g(545, 965, 0.37, livroAberto(1, "", "", 1)) + P("idosa", -90, 1235, 2, t, { pose: "ora", cara: "feliz", olhar: 0.7 }) + P("idoso", 1170, 1235, 2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }));
  }, { tr: "funde" }),
  N20("a", 31, "tenhais a vida em seu nome.", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.06, 1, u)], s = (i) => Math.abs(S(t * 5 + i)) * 18;
    return cam(c, ceu("ouro"), 0.06) + clarao(540, 560, 1200, 1) + raios(540, 560, 1700, t, 32, 0.45) + cam(c, monte(1060, 40, 1.6, "#a9c97c"), 0.5) + cam(c, `<path d="M-900 1130 Q540 1070 2300 1130 V2400 H-900Z" fill="#84b862"/>` + florido(t, 1310, 14, 1.7) + jesus(540, 1215, 2.45, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.4 }) + [["homem2", 250, 1], ["mulher", 830, -1], ["idosa", 20, 1], ["idoso", 1060, -1], ["mulher2", -210, 1], ["homem", 1290, -1]].map(([q, x, l], i) => P(q, x, 1245 - s(i), 2.05, t, { dir: l, k: i * 2, pose: ["ora", "noPeito"][i % 2], cara: "riso", olhar: 0.6, cima: 0.3 })).join("") + P("menina", 390, 1290 - s(8), 2, t, { pose: "alegria", cara: "riso" }) + P("menino", 690, 1290 - s(9), 2, t, { dir: -1, pose: "alegria", cara: "riso" })) + bando(240 + 400 * u, 380, t, 6, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"]] }),
];
