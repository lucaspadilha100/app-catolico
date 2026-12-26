// inclui: pecas-viasacra.js
const TITULO = "IX estação: Jesus cai pela terceira vez";
const [A, B] = ["homem", "menino"];

const planos = [
  capa(9, "Nona estação. Jesus cai pela terceira vez.", "Jesus cai", "pela terceira vez", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 560, 960);
    return LADEIRA([560, 700, 1.15], t, "tempestade", { luz: [640, 700, 900] }) + cam(c, clarao(640, 1360, 760, 0.95) + caido(3, 400, 1620, 2.6, t));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "A tradição conta ainda uma terceira queda,", (t, d) => {
    const x = 520 + t * 24, c = [lerp(500, 560, t / d), 800, 1.04];
    return LADEIRA(c, t, "tarde", { luz: [820, 480, 800] }) + cam(c, clarao(x, 880, 640, 0.85) + juntos2(x + 60, 1225, 1.8, t, { jesus: { cara: "triste", olhar: 0.2, cima: -0.6, tomba: 8 }, simao: { cara: "triste", olhar: 0.7 } }));
  }, { tr: "funde", som: [[0.1, "passos"], [1.1, "passos"]] }),
  Q(1, "já perto do Calvário.", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 560, 880);
    return LADEIRA(c, t, "tarde", { luz: [820, 480, 800] }) + cam(c, simao(930, 1190, 1.8, t, { dir: -1, pose: "oferece", cara: "triste", olhar: 0.7, cima: -0.6 }) + clarao(520, 1010, 640, 0.95) + caido(3, 330, 1235, 2, t));
  }, { tr: "funde", som: [[0.1, "batida"], [0.4, "vento"]] }),
  Q(2, "São Paulo escreve:", (t, d) => {
    const c = zoom(t, d, 1.02, 1.16, 560, 820);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 880, 560, 0.7) + autor("paulo", 400, 1240, 2.4, t, { pose: "leva", cara: "sereno", fala: 1, olhar: 0.5, cima: -0.1 }) + g(790, 1010, 0.85, rolo(t, 1, ease(t / 0.7), 5)));
  }, { tr: "funde" }),
  Q(2, "“Humilhou-se a si mesmo,", (t, d) => LADEIRA([560, 780, 1.4], t, "tarde", { luz: [640, 460, 900] }) + clarao(620, 1000, 820, 0.95) + caido(3, 330, 1310, lerp(2.4, 2.65, ease(t / d)), t, { cara: "reza", olhar: 0.2 }), { tr: "luz" }),
  Q(2, "fazendo-se obediente até a morte,", (t, d) => {
    const x = 340 + t * 60, c = [lerp(490, 580, t / d), 790, 1.03];
    return LADEIRA(c, t, "tarde", { luz: [860, 480, 900] }) + multiplica("#6a5a88", 0.2) + cam(c, clarao(x, 960, 520, 0.95) + comCruz2(x, 1225, 1.75, t, { cara: "triste", olhar: 0.4, cima: 0.2 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.9, "passos"]] }),
  Q(2, "e morte de cruz.”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(780, 700, u), lerp(1, 1.16, u)];
    return calvario(c, t, "ouro", { luz: [540, 500, 1100], semCidade: 1 }) + cam(c, clarao(540, 520, 800, 0.9) + raios(540, 520, 1000, t, 26, 0.3) + cruz2(540, 1010, 1.1, t, { cabeca: -8, corAro: "#fff0c0" }));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  Q(3, "Jesus conhece por dentro o nosso cansaço.", (t, d) => LADEIRA([600, 720, 1.5], t, "ouro", { luz: [560, 440, 900] }) + clarao(560, 760, 860, 0.95) + comMadeiro(550, 1500, 2.95) + jesus2(550, 1500, lerp(2.95, 3.18, ease(t / d)), t, { pose: "segura", cara: "triste", olhar: [[0, 0.3], [1, 0]], cima: [[0, -0.3], [1, 0]] }), { tr: "luz" }),
  Q(3, "Na doença, na velhice, na última hora,", (t, d) => {
    const c = [lerp(460, 600, ease(t / d)), 820, 1.1];
    return casaDentro(c, t) + cam(c, clarao(540, 900, 560, 0.6) + g(450, 1190, 1.25, cama(deitado("idoso", t, { cara: "triste", olhar: 0.4 }))) + P("idosa", 900, 1245, 2.15, t, { dir: -1, pose: "ora", cara: "triste", olhar: 0.7, cima: -0.3, k: 4 }));
  }, { tr: "funde" }),
  Q(3, "ele está perto.", (t, d) => {
    const u = ease(t / 0.8), c = zoom(t, d, 1.1, 1.22, 560, 840);
    return casaDentro(c, t) + cam(c, clarao(700, 820, 760, 0.95 * u) + op(u, J(690, 1165, 2.05, t, { dir: -1, pose: "oferece", cara: "sereno", olhar: 0.6, cima: -0.5 })) + g(450, 1190, 1.25, cama(deitado("idoso", t, { cara: "feliz", olhar: 0.5 }))) + P("idosa", 960, 1255, 2.1, t, { dir: -1, pose: "ora", cara: "sereno", olhar: 0.7, cima: -0.1, k: 4 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(4, "Senhor Jesus, obediente até a morte,", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 880);
    return LADEIRA(c, t, "ouro", { luz: [600, 520, 900] }) + cam(c, clarao(600, 980, 780, 1) + raios(620, 960, 900, t, 24, 0.3) + caido(3, 340, 1235, 2.15, t, { cima: 0, olhar: 0.1 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(4, "sustentai-nos até o fim do nosso caminho.", (t, d) => {
    const x = 760 + t * 30, c = [lerp(510, 580, t / d), 790, 1.04];
    return LADEIRA(c, t, "ouro", { luz: [860, 500, 900] }) + cam(c, clarao(x, 880, 560, 0.95) + J(x, 1200, 1.9, t, { anda: "anda", pose: "leva", cara: "sereno", olhar: [[0, 0.3], [0.9, -0.7]] }) + P("homem", x - 330, 1240, 1.95, t, { anda: "anda", pose: "leva", cara: "feliz", olhar: 0.7, cima: 0.2, k: 3 }) + P("idosa", x - 580, 1240, 1.85, t, { anda: "anda", pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.2, k: 7 }));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  ...resposta(A, B),
];
