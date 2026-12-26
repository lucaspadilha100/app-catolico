// inclui: pecas-viasacra.js
const TITULO = "IV estação: Jesus encontra a sua Mãe";
const [A, B] = ["mulher", "menino"];
const encontro = (x, y, s, t, o = {}) => comCruz2(x, y, s, t, { anda: 0, cara: "triste", olhar: 0.8, cima: -0.1, ...(o.filho ?? {}) }) + maria2(x + 205 * s, y + 8, s * 0.98, t, { dir: -1, pose: "ora", olhar: 0.7, cima: 0.15, ...(o.mae ?? {}) });

const planos = [
  capa(4, "Quarta estação. Jesus encontra a sua Mãe.", "Jesus encontra", "a sua Mãe", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 560, 960);
    return viela([540, 700, 1.15], t, "tarde") + cam(c, clarao(560, 1280, 720, 0.9) + encontro(380, 1720, 2.3, t, { mae: { lagrima: 1 } }));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "A tradição conta que, no caminho do Calvário,", (t, d) => {
    const x = 470 + t * 50, c = [lerp(500, 580, t / d), 790, 1.04];
    return viela(c, t, "tarde") + cam(c, vulto(P("mulher", 60, 1130, 1.5, t, { pose: "ora", k: 3 }) + P("idoso", 1090, 1130, 1.5, t, { dir: -1, pose: "maos", k: 6 }), "#8f5f5c") + soldadoV(1, x - 420, 1190, 1.8, t, { anda: "anda", olhar: 0.3 }) + clarao(x, 840, 560, 0.85) + comCruz2(x, 1225, 2, t, { cara: "triste", olhar: 0.3, cima: -0.2 }));
  }, { tr: "funde", som: [[0.1, "passos"], [1.1, "passos"]] }),
  Q(1, "Maria encontrou o seu Filho.", (t, d) => {
    const u = ease(t / (d * 0.7)), c = zoom(t, d, 1, 1.1, 580, 800);
    return viela(c, t, "tarde") + cam(c, clarao(600, 840, 660, 0.9) + comCruz2(430, 1235, 2.05, t, { anda: 0, cara: "triste", olhar: [[0, 0.3], [0.8, 0.8]], cima: -0.1 }) + maria2(lerp(1080, 850, u), 1245, 2.05, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? "noPeito" : "ora", olhar: 0.7, lagrima: 1 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  Q(2, "Quando ele era pequenino, Simeão tinha dito a ela:", (t, d) => {
    const c = zoom(t, d, 1.02, 1.1);
    return memoria(templo(c, t) + cam(c, clarao(420, 900, 520, 0.8) + maria2(330, 1240, 2.4, t, { cara: "sereno", colo: { santo: 1, acordado: 1 }, pose: "carrega", olhar: 0.7 }) + P("simeao", 780, 1240, 2.4, t, { dir: -1, k: 6, pose: [[0, "maos"], [1, "leva"]], fala: [[0, 0], [1.2, 1]], cara: "triste", olhar: 0.7 })));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(2, "“uma espada traspassará a tua própria alma”.", (t, d) => memoria(templo([540, 760, 1.4], t) + clarao(540, 780, 760, 0.8) + maria2(540, 1500, lerp(2.95, 3.25, ease(t / d)), t, { cara: "triste", colo: { santo: 1 }, pose: "carrega", olhar: [[0, 0.6], [1.2, 0]], cima: [[0, 0.1], [1.4, -0.6]] })), { tr: "funde", som: [[0.6, "sombra"]] }),
  Q(3, "Ela não pode tirar a dor do Filho,", (t, d) => viela([720, 740, 1.5], t, "tarde") + clarao(600, 760, 800, 0.8) + maria2(560, 1490, lerp(2.95, 3.2, ease(t / d)), t, { dir: -1, pose: "noPeito", lagrima: 1, olhar: 0.6, cima: 0 }), { tr: "funde", som: [[0.2, "vento"]] }),
  Q(3, "mas fica perto dele, com amor e com fé.", (t, d) => {
    const x = 330 + t * 34, c = [lerp(520, 590, t / d), 800, lerp(1.04, 1.1, t / d)];
    return saida2(c, t) + cam(c, clarao(x + 200, 850, 660, 0.95) + comCruz2(x, 1225, 1.75, t, { cara: "triste", olhar: 0.7 }) + maria2(x + 390, 1245, 1.85, t, { anda: "anda", pose: "ora", olhar: -0.8, cima: 0.1 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.4, "coro"]] }),
  Q(4, "Às vezes não dá para acabar", (t, d) => casaDentro([640, 760, 1.4], t) + clarao(540, 780, 640, 0.5) + P("mulher2", 540, 1430, lerp(2.7, 2.9, ease(t / d)), t, { dir: -1, pose: "noPeito", cara: "triste", olhar: 0.7, cima: -0.3, k: 4 }), { tr: "funde" }),
  Q(4, "com o sofrimento de alguém.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 820);
    return casaDentro(c, t) + cam(c, cruzNaParede(540, 480, 1) + clarao(540, 900, 520, 0.5) + g(500, 1190, 1.25, cama(deitado("idosa", t, { cara: "triste", olhar: 0.4 }))) + P("mulher2", 930, 1250, 2.2, t, { dir: -1, pose: "noPeito", cara: "triste", olhar: 0.7, cima: -0.4, k: 4 }));
  }, { tr: "funde" }),
  Q(4, "Mas dá para ficar perto.", (t, d) => {
    const c = zoom(t, d, 1.1, 1.24, 600, 880);
    return casaDentro(c, t) + cam(c, cruzNaParede(540, 480, 1) + clarao(640, 900, 640, 0.8) + g(500, 1190, 1.25, cama(deitado("idosa", t, { cara: "feliz", olhar: 0.6 }))) + ajoelhado("mulher2", 850, 1260, 2.2, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.2, k: 4 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q(5, "Virgem Maria, Mãe das dores,", (t, d) => viela([540, 720, 1.4], t, "ouro") + clarao(540, 760, 900, 1) + raios(540, 760, 1000, t, 24, 0.35) + maria2(540, 1500, lerp(2.95, 3.2, ease(t / d)), t, { cara: "sereno", pose: "ora", olhar: 0, cima: 0.2 }), { tr: "luz", som: [[0.1, "coro"]] }),
  Q(5, "acompanhai-nos nas horas de aflição", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 800);
    return naIgreja(c, t) + cam(c, rezando("homem2", "menina", t, { cara: "triste" }));
  }, { tr: "funde" }),
  Q(5, "e levai-nos sempre a Jesus.", (t, d) => {
    const x = 330 + t * 40, c = [lerp(520, 580, t / d), 790, 1.04];
    return calvario(c, t, "ouro", { luz: [760, 520, 900] }) + cam(c, cruz2(800, 960, 0.85, t, { corAro: "#fff0c0" }) + clarao(x, 1000, 460, 0.7) + maria2(x + 60, 1225, 1.75, t, { anda: "anda", cara: "sereno", pose: "leva", olhar: 0.6, cima: 0.3 }) + P("menina", x - 110, 1235, 1.9, t, { anda: "anda", cara: "sereno", olhar: 0.6, cima: 0.5, k: 3 }) + P("homem2", x - 280, 1230, 1.7, t, { anda: "anda", cara: "sereno", olhar: 0.6, cima: 0.5, k: 6 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  ...resposta(A, B),
];
