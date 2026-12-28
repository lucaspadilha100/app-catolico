// inclui: pecas-viasacra.js
const TITULO = "II estação: Jesus carrega a cruz";
const [A, B] = ["idoso", "menina"];

const planos = [
  capa(2, "Segunda estação. Jesus carrega a cruz.", "Jesus carrega", "a cruz", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 560, 960);
    return saida2([600, 700, 1.1], t) + cam(c, clarao(560, 1200, 760, 0.9) + comCruz2(530, 1720, 2.7, t, { anda: 0, cara: "triste", olhar: 0.3 }));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "“Eles tomaram Jesus", (t, d) => {
    const c = zoom(t, d, 1, 1.12);
    return patio(c, t, "tarde", { luz: 0.6 }) + cam(c, clarao(540, 840, 600, 0.9) + soldadoV(1, 210, 1200, 2.05, t, { olhar: 0.6 }) + preso(540, 1230, 2.4, t, { olhar: [[0, 0.3], [1, 0]] }) + soldadoV(0, 870, 1200, 2.05, t, { dir: -1, olhar: 0.6 }));
  }, { tr: "funde" }),
  Q(1, "e o levaram para fora.”", (t, d) => {
    const x = 330 + t * 90, c = [lerp(480, 600, t / d), 790, 1.03];
    return saida2(c, t) + cam(c, soldadoV(1, x - 250, 1190, 1.75, t, { anda: "anda", olhar: 0.4 }) + clarao(x, 900, 460, 0.8) + preso(x, 1215, 2, t, { anda: "anda", olhar: 0.4 }) + soldadoV(0, x + 260, 1190, 1.75, t, { anda: "anda", olhar: 0.2 }));
  }, { som: [[0, "passos"], [0.8, "passos"]] }),
  Q(2, "“Carregando a sua cruz,", (t, d) => {
    const x = 560 + t * 30, c = [lerp(500, 580, t / d), 790, lerp(1.02, 1.1, t / d)];
    return viela(c, t, "tarde") + cam(c, vulto(P("mulher", 90, 1140, 1.5, t, { pose: "ora", k: 3 }) + P("idoso", 1010, 1140, 1.5, t, { dir: -1, pose: "maos", k: 6 }), "#8f5f5c") + clarao(x, 800, 620, 0.85) + comCruz2(x, 1225, 2.2, t, { cara: "triste", olhar: 0.3, cima: -0.2 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  Q(2, "Jesus saiu para o lugar chamado Calvário.”", (t, d) => {
    const x = 300 + t * 62, c = [lerp(500, 590, t / d), 790, 1.03];
    return LADEIRA(c, t, "tarde", { luz: [820, 520, 800] }) + cam(c, clarao(x, 960, 460, 0.85) + comCruz2(x, 1205, 1.6, t, { cara: "triste" }) + soldadoV(2, x + 360, 1165, 1.35, t, { anda: "anda", olhar: -0.2 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.6, "vento"]] }),
  Q(3, "Ele a leva sem queixa,", (t, d) => viela([620, 740, 1.5], t, "tarde") + clarao(570, 740, 780, 0.9) + comMadeiro(560, 1500, 2.95) + jesus2(560, 1500, lerp(2.95, 3.15, ease(t / d)), t, { pose: "segura", cara: "triste", olhar: [[0, 0.3], [1, 0]], cima: [[0, -0.3], [1, 0]] }), { tr: "funde" }),
  Q(3, "com o peso dos nossos pecados.", (t, d) => {
    const c = zoom(t, d, 1, 1.08), jx = 790, vai = (i) => ease((t - 0.15 - i * 0.25) / 1), gente = [["homem", 110], ["idosa", 310], ["mulher2", 500]];
    return LADEIRA(c, t, "ouro", { luz: [800, 560, 900] }) + cam(c, gente.map(([n, x], i) => P(n, x, 1225, 1.75, t, { k: i * 2, cara: "triste", pose: i % 2 ? "ora" : "maos", olhar: 0.6, cima: lerp(-0.4, 0.4, vai(i)) })).join("") + clarao(jx, 860, 560, 0.9) + comCruz2(jx, 1225, 1.95, t, { anda: 0, cara: "triste", olhar: -0.5 }) + gente.map(([, x], i) => g(lerp(x, jx - 170 + i * 60, vai(i)), lerp(1000, 900 - i * 30, vai(i)) - 430 * S(vai(i) * PI), 0.9 - 0.3 * vai(i), fardo(1, 1.15 - 1.1 * ease((vai(i) - 0.6) / 0.4)))).join(""));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  Q(4, "Todos temos uma cruz:", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 500, 830);
    return casaDentro(c, t) + cam(c, clarao(540, 900, 520, 0.5) + g(480, 1190, 1.25, cama(deitado("homem", t, { cara: "triste", olhar: 0.4 }))) + P("menina", 900, 1250, 2.6, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7, cima: -0.2, k: 4 }));
  }, { tr: "funde" }),
  Q(4, "uma doença, um cansaço, uma saudade.", (t, d) => {
    const c = [lerp(400, 680, ease(t / d)), 810, 1.12];
    return casaDentro(c, t) + cam(c, clarao(540, 860, 620, 0.5) + P("mulher", 290, 1240, 2.3, t, { cara: "triste", pose: "carrega", colo: { manta: "#ffe3a3" }, olhar: 0.1, cima: -0.5, k: 3 }) + P("idoso", 790, 1240, 2.25, t, { cara: "triste", pose: "maos", olhar: 0.1, cima: -0.6, lagrima: 1, k: 5, mao: g(-44, 14, 0.72, quadroDeSaudade()) }));
  }, { tr: "funde" }),
  Q(5, "Senhor Jesus, que carregastes a cruz", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 560, 790);
    return LADEIRA(c, t, "ouro", { luz: [560, 560, 1000] }) + cam(c, clarao(560, 820, 800, 1) + raios(560, 800, 900, t, 24, 0.3) + comCruz2(560, 1230, 2.3, t, { anda: 0, cara: "triste", olhar: 0, cima: 0 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(5, "por amor de nós,", (t, d) => LADEIRA([560, 720, 1.45], t, "ouro", { luz: [560, 420, 1000] }) + clarao(560, 760, 900, 1) + raios(560, 760, 1000, t + 3, 24, 0.35) + comMadeiro(550, 1500, 2.95) + jesus2(550, 1500, lerp(2.95, 3.15, ease(t / d)), t, { pose: "segura", cara: "sereno", olhar: 0, cima: 0 }), { tr: "funde" }),
  Q(5, "dai-nos força para levar a nossa com paciência.", (t, d) => {
    const x = 790 + t * 26, c = [lerp(520, 580, t / d), 790, 1.03];
    return LADEIRA(c, t, "ouro", { luz: [860, 520, 900] }) + cam(c, clarao(x, 900, 520, 0.9) + comCruz2(x, 1190, 1.55, t, { olhar: 0.3 }) + comCruzinha("homem2", x - 440, 1235, 1.75, t, { k: 3 }) + comCruzinha("menino", x - 650, 1245, 2, t, { k: 6 }) + comCruzinha("idosa", x - 860, 1230, 1.65, t, { k: 8 }));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  ...resposta(A, B),
];
