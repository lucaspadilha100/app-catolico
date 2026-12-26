// inclui: pecas-viasacra.js
const TITULO = "VII estação: Jesus cai pela segunda vez";
const [A, B] = ["idosa", "homem"];

const planos = [
  capa(7, "Sétima estação. Jesus cai pela segunda vez.", "Jesus cai", "pela segunda vez", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 560, 960);
    return LADEIRA([540, 700, 1.1], t, "tarde", { luz: [700, 560, 900] }) + cam(c, clarao(580, 1300, 760, 0.9) + caido(2, 450, 1640, 2.7, t));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "A tradição medita uma segunda queda:", (t, d) => {
    const x = 380 + t * 34, c = [lerp(490, 570, t / d), 790, 1.04];
    return LADEIRA(c, t, "tarde", { luz: [820, 520, 800] }) + cam(c, clarao(x, 860, 560, 0.85) + comCruz2(x, 1225, 1.95, t, { cara: "triste", olhar: 0.2, cima: -0.5, tomba: 9 }) + simao(x + 460, 1190, 1.7, t, { anda: "anda", pose: "maos", cara: "triste", olhar: -0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  Q(1, "Jesus está mais fraco, e cai de novo.", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 560, 860);
    return LADEIRA(c, t, "tarde", { luz: [820, 520, 800] }) + cam(c, simao(925, 1195, 1.8, t, { dir: -1, pose: "tapa", cara: "triste", olhar: 0.6, cima: -0.5 }) + clarao(520, 980, 620, 0.9) + caido(2, 400, 1235, 2.1, t));
  }, { tr: "funde", som: [[0.1, "batida"], [0.4, "vento"]] }),
  Q(2, "É como no salmo:", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 800);
    return noiteAntiga(c, t, { estrela: [760, 430] }) + cam(c, clarao(460, 880, 520, 0.6) + autor("davi", 440, 1240, 2.4, t, { pose: "maos", cara: "triste", fala: 1, olhar: 0.5, cima: 0.4 }) + g(560, 1030, 1.9, harpa(1), 6));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q(2, "“Todos os que me viam zombavam de mim.”", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 840);
    return LADEIRA(c, t, "tarde", { luz: [540, 560, 800] }) + multiplica("#6a5a88", 0.3) + cam(c, vulto(P("homem", 130, 1190, 1.8, t, { pose: "aponta", k: 2 }) + P("homem2", 960, 1190, 1.8, t, { dir: -1, pose: "cochicha", k: 5 }) + P("idoso", -110, 1180, 1.8, t, { pose: "cruzados", k: 7 }) + P("soldado", 1200, 1190, 1.8, t, { dir: -1, pose: "cruzados", k: 9 }), "#4a3448") + clarao(560, 960, 560, 0.95) + caido(2, 440, 1240, 1.95, t, { cara: "reza" }));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  Q(3, "Ele desce até o fundo da nossa miséria,", (t, d) => LADEIRA([560, 760, 1.4], t, "ouro", { luz: [620, 460, 900] }) + clarao(600, 940, 800, 0.95) + caido(2, 400, 1300, lerp(2.55, 2.8, ease(t / d)), t, { olhar: 0.3, cima: 0 }), { tr: "luz", som: [[0.1, "coro"]] }),
  Q(3, "para que ninguém se sinta longe do seu amor.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 820, 760, 0.95) + raios(540, 800, 900, t, 24, 0.25) + J(540, 1225, 2.4, t, { pose: "acolhe2", cara: "sereno", olhar: S(t * 1.6) * 0.5, cima: -0.3 }) + P("homem", 190, 1245, 2.05, t, { ajoelha: [[0.4, 1], [1.4, 0]], pose: "ora", cara: [[0, "triste"], [1.2, "feliz"]], olhar: 0.7, cima: 0.6, k: 3 }) + P("mulher2", 890, 1245, 2.05, t, { dir: -1, pose: "noPeito", cara: [[0, "triste"], [1.2, "feliz"]], olhar: 0.7, cima: 0.4, k: 5 }));
  }, { tr: "funde" }),
  Q(4, "Voltou a cair na mesma falta?", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 880, 520, 0.5) + ajoelhado("homem", 520, 1250, 2.5, t, { pose: "nosOlhos", cara: "triste", cima: -0.6, olhar: 0.1, k: 3 }));
  }, { tr: "funde" }),
  Q(4, "Não desanime: recomece.", (t, d) => {
    const x = 270 + t * 90, c = [lerp(480, 600, t / d), 800, 1.04];
    return adro(c, t, "ouro", 850, 0.85) + cam(c, clarao(850, 1000, 420, 0.8) + P("homem", x, 1240, 2.2, t, { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.3, k: 3 }));
  }, { tr: "luz", som: [[0.1, "passos"], [0.4, "passaros"]] }),
  Q(5, "Senhor Jesus, humilhado por amor de nós,", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 860);
    return LADEIRA(c, t, "ouro", { luz: [600, 520, 900] }) + cam(c, clarao(560, 960, 760, 1) + raios(560, 920, 900, t, 24, 0.3) + caido(2, 420, 1235, 2.25, t, { cima: 0 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(5, "não nos deixeis desanimar no caminho.", (t, d) => {
    const x = 760 + t * 34, c = [lerp(500, 580, t / d), 790, 1.04];
    return LADEIRA(c, t, "ouro", { luz: [860, 520, 900] }) + cam(c, clarao(x, 900, 560, 0.9) + comCruz2(x, 1200, 1.6, t, { olhar: [[0, 0.3], [1, -0.7]], cara: "sereno" }) + P("homem", x - 420, 1240, 1.85, t, { anda: "anda", cara: "feliz", olhar: 0.7, cima: 0.2, k: 3 }) + P("idosa", x - 610, 1240, 1.75, t, { anda: "anda", cara: "feliz", olhar: 0.7, cima: 0.2, k: 7 }));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  ...resposta(A, B),
];
