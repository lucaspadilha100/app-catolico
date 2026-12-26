// inclui: 22-pecas.js
const contempla22 = (n, i) => ({ cara: n === "judas" ? "serio" : "feliz", pose: ["ora", "peito", "maos"][i % 3], olhar: n === "judas" ? -0.3 : 0.8, cima: 0.2 });
const aflitos = (n, i) => ({ cara: i % 3 === 1 ? "surpresa" : "triste", pose: ["maos", "peito", "queixo"][i % 3], olhar: 0.6 });
const planos = [
  L22(14, 14, "Quando chegou a hora, Jesus se pôs à mesa,", (t, d) => {
    const u = ease((t - 0.2) / 1.2), c = zum(t, d, 1, 1.12, 540, 830), m = t < 1.4;
    return ceia22(t, c, {}, (n, i) => ({ cara: n === "judas" ? "serio" : "feliz", olhar: n === "judas" ? -0.3 : 0.7, cima: [[0, 0.5], [1.4, 0.1]], pose: i % 2 ? "maos" : "peito" }), { posta: 1, semJesus: 1, antes: J(540, lerp(1080, 1180, u), lerp(1.75, 2.05, u), t, { pose: m ? "maos" : "acolhe", anda: m && u < 0.97 ? "anda" : 0, olhar: [[0, 0], [1.5, -0.6], [2.2, 0.6]] }) });
  }, { tr: "luz", musica: "sereno", som: [[0.3, "passos"]] }),
  L22(14, 14, "e com ele os doze apóstolos.", (t, d) => {
    const c = [lerp(100, 980, ease(t / d)), 800, 1.22];
    return cenaculo(c, t) + cam(c, NOMES.map((n, i) => ap(n, -330 + i * 158, 1190 + (i % 2) * 22, 1.7, t, { cara: n === "judas" ? "serio" : i % 3 ? "feliz" : "riso", pose: ["maos", "peito", "ora"][i % 3], olhar: i < 6 ? 0.5 : -0.5, cima: 0.1 })).join("") + toalha(1080, posta(t, 1080)));
  }),
  L22(15, 15, "E lhes disse: “Desejei ansiosamente", QCE("E lhes disse: “Desejei ansiosamente"), { tr: "funde" }),
  L22(15, 15, "comer convosco esta Páscoa,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return cenaculo(c, t) + cam(c, clarao(420, 900, 560, 0.6) + ap("tome", 1240, 1190, 1.8, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("andre", 1040, 1200, 1.9, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + ap("bartolomeu", -120, 1190, 1.8, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + ap("pedro", 820, 1215, 2.05, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + J(480, 1225, 2.4, t, { pose: [[0, "maos"], [0.5, "acolhe"]], fala: 1, olhar: [[0, -0.5], [0.9, 0.6]] }) + ap("joao", 190, 1225, 2, t, { pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.2 }) + toalha(1100, posta(t, 1100)));
  }),
  L22(15, 15, "antes da minha Paixão.", QCE("antes da minha Paixão.”"), { som: [[0.3, "vento"]] }),
  L22(16, 16, "Porque eu vos digo que não a comerei mais,", (t, d) => fala22(t, d, { pose: [[0, "peito"], [1, "acolhe"]], olhar: [[0, -0.5], [1.3, 0.5]] })),
  L22(16, 16, "até que ela se cumpra no Reino de Deus.”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(860, 780, u), 1.03];
    return gloria22(c, t, 520, u) + cam(c, nuvens(t, 1000, 9, "#ffe3b0"), 0.7) + cam(c, gente22(t, [["idosa", -240, 1160, 1.7, { pose: "ora", olhar: 0.7 }], ["homem2", -70, 1170, 1.75, { pose: "peito", olhar: 0.7 }], ["mulher", 110, 1180, 1.8, { pose: "alegria", olhar: 0.7 }], ["menino", 270, 1190, 1.7, { pose: "maos", olhar: 0.7 }], ["menina", 810, 1190, 1.7, { dir: -1, pose: "maos", olhar: 0.7 }], ["homem", 970, 1180, 1.8, { dir: -1, pose: "alegria", olhar: 0.7 }], ["mulher2", 1150, 1170, 1.75, { dir: -1, pose: "peito", olhar: 0.7 }], ["idoso", 1320, 1160, 1.7, { dir: -1, pose: "ora", olhar: 0.7 }]]) + J(540, 1190, 2.2, t, { pose: "bencao", roupa: VESTE }) + `<path d="M-900 1070 H2000 V1150 H-900Z" fill="#fffaf0"/><path d="M-900 1066 H2000" stroke="${OURO}" stroke-width="12"/>` + nuvens(t, 1210));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L22(17, 17, "Depois tomou o cálice,", (t, d) => {
    const u = ease((t - 0.2) / 0.7), c = zum(t, d, 1.04, 1.16, 540, 850);
    return ceia22(t, c, { pose: [[0, "maos"], [0.3, "calice"]], cima: -0.3 }, contempla22, { posta: 1, sobre: g(540, lerp(1040, 985, u), 1.1, calice()) });
  }, { tr: "funde" }),
  L22(17, 17, "deu graças e disse:", (t, d) => salaPerto(t, { luz: 0.4 }) + feixe(540, -200, 540, 1300, 120, 560, 0.7 * ease(t / 0.6)) + clarao(540, 160, 760, 0.7 * ease(t / 0.6)) + clarao(540, 800, 760, 0.6) + J(540, 1420, 3, t, { pose: "calice", fala: [[0, 0], [1, 1]], olhar: 0, cima: [[0, 0.2], [0.4, 1], [1.2, 0.1]] }) + g(540, 1130, 1.6, calice()), { som: [[0.1, "coro"]] }),
  L22(17, 17, "“Tomai-o e reparti-o entre vós.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease((t - 0.2) / 1);
    return cenaculo(c, t, { luz: 0.5 }) + cam(c, ap("andre", 1090, 1195, 1.85, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + ap("tome", 1290, 1185, 1.8, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + ap("joao", 60, 1195, 1.85, t, { pose: "ora", cara: "feliz", olhar: 0.7 }) + ap("filipe", -160, 1185, 1.8, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + J(350, 1225, 2.4, t, { pose: "oferece", fala: 1, olhar: 0.7 }) + ap("pedro", 800, 1220, 2.15, t, { dir: -1, pose: [[0, "maos"], [0.4, "oferece"]], cara: "feliz", olhar: 0.7, cima: 0.1 }) + toalha(1100, posta(t, 1100).replace(/$/, "")) + g(lerp(555, 610, u), 985, 1.1, calice()));
  }, { tr: "funde" }),
  L22(18, 18, "Porque eu vos digo que não beberei mais", (t, d) => fala22(t, d, { pose: [[0, "maos"], [0.8, "peito"]], olhar: [[0, 0.5], [1.2, -0.5]] })),
  L22(18, 18, "do fruto da videira", CEI("deste fruto da videira")),
  L22(18, 18, "até que chegue o Reino de Deus.”", CEI("até aquele dia em que o beberei de novo"), { tr: "luz", som: [[0.6, "coro"]] }),
  L22(19, 19, "Depois tomou o pão,", (t, d) => {
    const u = ease((t - 0.25) / 0.7), c = zum(t, d, 1.06, 1.24, 540, 860);
    return ceia22(t, c, { pose: [[0, "maos"], [0.4, "mostra"]], cima: -0.4 }, (n, i) => ({ ...devotos(n, i), cara: n === "judas" ? "serio" : "feliz" }), { sobre: clarao(540, 920, 230 * u, 0.8) + g(540, lerp(1000, 915, u), 0.85, azimo(1)) });
  }, { tr: "luz", musica: "gloria" }),
  L22(19, 19, "deu graças,", QCE("deu graças,"), { tr: "funde", som: [[0.1, "coro"]] }),
  L22(19, 19, "partiu-o", (t, d) => { const u = ease((t - 0.25) / 0.6); return penumbra(t, [540, 760, 1.6], 0.35) + santo(t, 540, 820, 640, 0.95) + maosDele(540, 830, 1.05, 120 * u) + g(540 - 12 - 120 * u, 820, 3.1, meio(-1), -9 * u) + g(540 + 12 + 120 * u, 820, 3.1, meio(1), 9 * u); }, { silencio: 0.8 }),
  L22(19, 19, "e lhes deu, dizendo:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease((t - 0.15) / 0.8);
    return cenaculo(c, t, { luz: 0.5 }) + cam(c, ap("tadeu", 1240, 1180, 1.8, t, { dir: -1, ...adoram("", 1) }) + ap("tome", 1070, 1190, 1.85, t, { dir: -1, ...adoram("", 0) }) + ap("andre", -100, 1185, 1.8, t, adoram("", 0)) + ap("filipe", 90, 1190, 1.85, t, adoram("", 1)) + J(370, 1225, 2.4, t, { pose: [[0, "maos"], [0.15, "oferece"]], fala: [[0, 0], [0.9, 1]], olhar: 0.7 }) + ap("joao", 780, 1215, 2.05, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7, cima: 0.1 }) + toalha(1100, luzes(t, 1100, [-190, 250, 1060, 1330])) + clarao(lerp(600, 640, u), 930, 230, 0.8) + g(lerp(610, 650, u), 925, 0.85, meio(1)));
  }, { tr: "funde" }),
  L22(20, 19, "“Este é o meu corpo,", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1, 1.1, 540, 820);
    return penumbra(t, c, 0.55) + cam(c, clarao(540, 560, 1100 * (0.7 + 0.3 * u), 1) + raios(540, 540, 1500 * u, t, 36, 0.6) + doze(t, adoram) + santo(t, 540, 470, 320, 1) + J(540, 1200, 2.15, t, { pose: "eleva", fala: 1, olhar: 0 }) + toalha(1050, luzes(t, 1050)) + g(540, 474, 1.3, azimo()));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L22(20, 19, "que é dado por vós.", (t, d) => {
    const u = ease(t / d);
    return penumbra(t, [540, 760, 1.6], 0.5) + santo(t, 540, 700, 820, 1) + op(0.35 * u, g(540, 900, 1.9, cruz(1, "#fff3cf", "#ffe9b0"))) + maosDele(540, 860, 1.05) + paoSanto(t, 540, 760, lerp(2.5, 2.7, u));
  }, { silencio: 0.9 }),
  L22(20, 19, "Fazei isto em memória de mim.”", QCE("Fazei isto em memória de mim.”"), { tr: "luz", som: [[0.3, "coro"]] }),
  L22(21, 20, "Do mesmo modo, depois de cear,", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, 850);
    return ceia22(t, c, { pose: [[0, "maos"], [0.9, "peito"]], olhar: [[0, -0.5], [1, 0.5], [1.8, 0]] }, (n, i) => ({ ...devotos(n, i), ...(n === "judas" ? { cara: "triste", cima: -0.6 } : {}) }), { luz: 0.7 });
  }, { tr: "funde" }),
  L22(21, 20, "tomou também o cálice, dizendo:", (t, d) => {
    const u = ease((t - 0.2) / 0.7);
    return penumbra(t, [540, 700, 1.35], 0.35) + clarao(540, 820, 800, 0.8) + J(540, 1430, lerp(2.95, 3.1, ease(t / d)), t, { pose: "calice", fala: [[0, 0], [1.2, 1]], olhar: 0, cima: [[0, -0.3], [0.9, 0.7]] }) + clarao(540, 1090, 260 * u, 0.75) + raios(540, 1090, 420 * u, t, 26, 0.25) + g(540, 1130, 1.7, calice());
  }, { tr: "luz" }),
  L22(21, 20, "“Este cálice é a nova aliança no meu sangue,", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1, 1.1, 540, 820);
    return penumbra(t, c, 0.55) + cam(c, clarao(540, 540, 1100 * (0.7 + 0.3 * u), 1) + raios(540, 500, 1500 * u, t, 36, 0.6) + doze(t, adoram) + santo(t, 540, 440, 320, 1) + J(540, 1200, 2.15, t, { pose: "eleva", fala: 1, olhar: 0 }) + toalha(1050, luzes(t, 1050)) + g(540, 522, 1.4, calice()));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L22(21, 20, "que será derramado por vós.", (t, d) => {
    const u = ease(t / d);
    return penumbra(t, [540, 760, 1.6], 0.5) + santo(t, 540, 700, 820, 1) + op(0.35 * u, g(540, 880, 1.9, cruz(1, "#fff3cf", "#ffe9b0"))) + maosDele(540, 900, 1.05) + calizSanto(t, 540, 940, lerp(3, 3.2, u));
  }, { silencio: 1 }),
  L22(22, 21, "Contudo, eis que a mão daquele", (t, d) => fala22(t, d, { pose: [[0, "maos"], [0.8, "peito"]], cara: "triste", olhar: [[0, 0], [0.9, 0.6]], cima: [[0, 0], [1, -0.3]] }, multiplica("#5a4a78", 0.25)), { tr: "funde", musica: "noite" }),
  L22(22, 21, "que vai me entregar está comigo à mesa.", (t, d) => {
    const u = ease((t - 0.2) / 1.2), v = ease((t - 0.9) / 1);
    return `<rect x="-900" y="-300" width="2900" height="2700" fill="#efe3c8"/>` + vezes(16, (i) => `<path d="M${-880 + i * 190} -300 V2400" stroke="#d9c8a2" stroke-width="6" opacity=".6"/>`) + `<path d="M-900 480 H2000 M-900 1080 H2000" stroke="#b5454a" stroke-width="12" opacity=".75"/>` + clarao(200, 700, 700, 0.8) + multiplica("#5a4a78", 0.3) + clarao(200, 700, 560, 0.6) + maozona(lerp(60, 330, u), 700, 8, 1.5, TM, PM) + maozona(lerp(1200, 800, v), lerp(960, 880, v), 184, 1.5, "#6f6c56", PELE[1]);
  }, { som: [[1.2, "sombra"]] }),
  L22(23, 22, "O Filho do Homem vai, de fato,", CEI("O Filho do Homem vai,"), { tr: "funde" }),
  L22(23, 22, "segundo o que foi determinado.", CEI("conforme está escrito a seu respeito.")),
  L22(23, 22, "Mas ai daquele homem", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return salaPerto(t, { luz: 0.3 }) + multiplica("#5a4a78", 0.3) + clarao(330, 800, 760, 0.7) + cam(c, J(330, 1440, 2.95, t, { pose: [[0, "maos"], [0.6, "peito"]], fala: 1, cara: "triste", lagrima: 1, olhar: [[0, 0], [0.8, 0.7]] }) + ap("judas", 900, 1420, 2.5, t, { dir: -1, pose: "abraca", cara: "triste", olhar: [[0, 0.5], [0.9, -0.3]], cima: [[0, 0], [0.9, -0.7]] }));
  }, { tr: "funde" }),
  L22(23, 22, "por quem ele será entregue!”", CEI("por quem o Filho do Homem será entregue!")),
  L22(24, 23, "Então começaram a perguntar entre si", (t, d) => {
    const c = zum(t, d, 1.14, 1.02, 540, 850);
    return ceia22(t, c, { pose: "maos", cara: "triste", olhar: 0, cima: -0.3 }, (n, i) => ({ ...aflitos(n, i), dir: i % 2 ? 1 : -1, olhar: 0.7, fala: n === "judas" ? 0 : [[0, 0], [0.4 + (i % 4) * 0.5, 1], [1 + (i % 4) * 0.5, 0]] }), {});
  }, { tr: "funde" }),
  L22(24, 23, "qual deles seria o que ia fazer isso.", (t, d) => {
    const c = [lerp(330, 760, ease(t / d)), 790, 1.3];
    return cenaculo(c, t) + multiplica("#5a4a78", 0.2) + cam(c, ["filipe", "tome", "joao", "pedro", "tiago", "judas", "andre"].map((n, i) => ap(n, -70 + i * 205, 1200 + (i % 2) * 20, 2.05, t, { dir: i % 2 ? -1 : 1, cara: n === "judas" ? "triste" : i % 2 ? "surpresa" : "triste", pose: ["maos", "peito", "queixo", "peito", "maos", "abraca", "queixo"][i], olhar: n === "judas" ? 0 : 0.7, cima: n === "judas" ? -0.8 : 0 })).join("") + toalha(1090, luzes(t, 1090, [-190, 340, 750, 1280])));
  }, { som: [[0.3, "vento"]] }),
];
