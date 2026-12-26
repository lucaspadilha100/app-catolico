// inclui: pecas-viasacra.js
const TITULO = "VIII estação: Jesus consola as mulheres de Jerusalém";
const [A, B] = ["mulher", "menina2"];

const planos = [
  capa(8, "Oitava estação. Jesus consola as mulheres de Jerusalém.", "Jesus consola", "as mulheres", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 540, 960);
    return LADEIRA([540, 700, 1.1], t, "tarde", { luz: [700, 560, 900] }) + cam(c, clarao(740, 1240, 760, 0.9) + comMadeiro(815, 1690, 2.2) + jesus2(815, 1690, 2.2, t, { dir: -1, pose: "acolhe2", cara: "sereno", olhar: 0.7 }) + filha(1, 175, 1690, 2.05, t, { pose: "ora", olhar: 0.7, cima: 0.2 }) + filha(0, 440, 1710, 2.1, t, { pose: "noPeito", lagrima: 1, olhar: 0.7, cima: 0.2 }));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "“Uma grande multidão do povo o seguia,", (t, d) => {
    const x = 640 + t * 34, c = [lerp(500, 570, t / d), 790, 1.03], gente = [["homem", 40], ["idosa", 200], ["homem2", -130], ["mulher2", 330], ["idoso", -290]];
    return LADEIRA(c, t, "tarde", { luz: [820, 520, 800] }) + cam(c, gente.map(([n, X], i) => P(n, X + t * 34, 1165 + (i % 2) * 18, 1.6, t, { anda: "anda", cara: "triste", pose: i % 2 ? "ora" : "maos", olhar: 0.6, k: i * 2 })).join("") + clarao(x + 90, 900, 560, 0.85) + juntos2(x + 120, 1230, 1.65, t, { jesus: { cara: "triste" } }));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  Q(1, "e também mulheres, que batiam no peito,", (t, d) => {
    const c = [lerp(480, 600, t / d), 790, 1.05], h = t * 26;
    return LADEIRA(c, t, "tarde", { luz: [900, 460, 700] }) + cam(c, filha(2, 120 + h, 1215, 2.05, t, { anda: "anda", pose: "batePeito", olhar: 0.5 }) + filha(1, -160 + h, 1225, 2, t, { anda: "anda", pose: "batePeito", olhar: 0.5 }) + filha(0, 450 + h, 1230, 2.2, t, { anda: "anda", pose: "batePeito", olhar: 0.5, lagrima: 1 }) + filha(3, 790 + h, 1225, 2.1, t, { anda: "anda", pose: "batePeito", olhar: 0.5, lagrima: 1 }));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  Q(1, "chorando e lamentando por ele.”", (t, d) => LADEIRA([560, 760, 1.4], t, "tarde", { luz: [820, 460, 700] }) + clarao(640, 620, 560, 0.5) + P("menina", lerp(150, 235, t / d), 1430, 3.1, t, { k: 3, cara: "triste", lagrima: 1, pose: "abraca", olhar: 0.5, cima: 0.5 }) + filha(3, 640, 1480, lerp(2.8, 3.2, t / d), t, { pose: "maoNoRosto", lagrima: 1, olhar: [[0, 0], [1.1, 0.6]], cima: [[0, -0.3], [1.1, 0.3]] }), { tr: "funde", som: [[0.2, "vento"]] }),
  Q(2, "Jesus se volta para elas e diz:", (t, d) => {
    const v = t > 0.8, c = [540, 800, lerp(1.02, 1.14, ease(t / d))];
    return LADEIRA(c, t, "tarde", { luz: [700, 520, 900] }) + cam(c, clarao(730, 820, 640, 0.9) + comMadeiro(760, 1225, 1.95) + jesus2(760, 1225, 1.95, t, v ? { dir: -1, pose: [[0, "levanta"], [0.9, "acolhe2"]], cara: "triste", olhar: 0.7 } : { anda: 0, pose: "segura", cara: "triste", olhar: [[0, 0.4], [0.7, -0.7]] }) + filha(0, 110, 1250, 1.95, t, { pose: "noPeito", olhar: 0.7, cima: 0.2 }) + filha(1, 345, 1262, 1.95, t, { pose: "ora", olhar: 0.7, cima: 0.2 }));
  }, { tr: "funde" }),
  Q(2, "“Filhas de Jerusalém, não choreis por mim,", (t, d) => LADEIRA([700, 740, 1.5], t, "ouro", { luz: [600, 440, 900] }) + clarao(560, 700, 860, 0.95) + comMadeiro(600, 1500, 3.1) + jesus2(600, 1500, lerp(3.1, 3.28, ease(t / d)), t, { dir: -1, pose: [[0, "acolhe2"], [1.4, "noPeito"]], cara: "triste", fala: 1, olhar: 0.55, cima: -0.05 }), { tr: "funde", som: [[0.2, "coro"]] }),
  Q(2, "mas chorai por vós mesmas e pelos vossos filhos.”", (t, d) => {
    const c = [540, 800, lerp(1.16, 1.04, t / d)];
    return LADEIRA(c, t, "ouro", { luz: [900, 460, 900] }) + cam(c, clarao(560, 900, 660, 0.7) + filha(3, 330, 1225, 2.35, t, { colo: { manta: "#f3e2c0", pele: PELE[3] }, olhar: 0.2, cima: -0.5 }) + filha(1, 800, 1225, 2.3, t, { dir: -1, pose: "abraca", olhar: 0.5, cima: -0.5 }) + P("menino2", 610, 1250, 2.35, t, { k: 4, cara: "triste", pose: "abraca", olhar: 0.4, cima: 0.5 }) + P("menina", 60, 1250, 2.3, t, { k: 7, cara: "triste", pose: "maos", olhar: 0.7, cima: 0.4 }) + P("menino", 1040, 1250, 2.3, t, { k: 2, dir: -1, cara: "triste", pose: "maos", olhar: 0.6, cima: 0.3 }));
  }, { tr: "funde" }),
  Q(3, "Mesmo sofrendo,", (t, d) => LADEIRA([620, 740, 1.5], t, "ouro", { luz: [620, 420, 900] }) + clarao(560, 760, 860, 0.95) + comMadeiro(560, 1500, 2.95) + jesus2(560, 1500, lerp(2.95, 3.15, ease(t / d)), t, { pose: "segura", cara: "triste", olhar: [[0, 0.2], [0.7, -0.7]], cima: -0.1 }), { tr: "funde" }),
  Q(3, "Jesus pensa nos outros.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 520, 800);
    return LADEIRA(c, t, "ouro", { luz: [600, 500, 900] }) + cam(c, clarao(680, 840, 700, 0.95) + raios(680, 820, 800, t, 24, 0.25) + comMadeiro(690, 1230, 2.05) + jesus2(690, 1230, 2.05, t, { dir: -1, pose: "acolhe2", cara: "sereno", olhar: 0.7, cima: -0.1 }) + filha(0, 270, 1245, 2, t, { pose: "ora", cara: "sereno", olhar: 0.7, cima: 0.3 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(3, "Ele não quer só a nossa pena:", (t, d) => {
    const c = zoom(t, d, 1.02, 1.16, 540, 780);
    return naIgreja(c, t) + cam(c, P("homem", 230, 1262, 2.1, t, { pose: "noPeito", cara: "triste", olhar: 0.6, cima: 0.7, k: 3 }));
  }, { tr: "funde" }),
  Q(3, "quer que mudemos de vida.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 760);
    return nave(c, t) + cam(c, aoPadre("homem", 540, 1240, 0.98, t, { pose: "absolve", fala: 1 }, { cara: "reza" }));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  Q(4, "Senhor Jesus, dai-nos lágrimas", (t, d) => LADEIRA([560, 720, 1.4], t, "ouro", { luz: [540, 420, 1000] }) + clarao(540, 760, 900, 1) + raios(540, 760, 1000, t, 24, 0.35) + comMadeiro(540, 1490, 2.9) + jesus2(540, 1490, lerp(2.9, 3.12, ease(t / d)), t, { pose: "noPeito", cara: "sereno", olhar: 0, cima: 0 }), { tr: "luz", som: [[0.1, "coro"]] }),
  Q(4, "de verdadeiro arrependimento", (t, d) => {
    const c = zoom(t, d, 1.08, 1.24, 540, 860);
    return nave(c, t, 0.42) + cam(c, clarao(540, 900, 640, 0.7) + ajoelhado("mulher2", 540, 1255, 2.6, t, { pose: "noPeito", cara: "triste", lagrima: 1, cima: 0.2, olhar: 0.2, k: 4 }) + g(130, 1180, 1.6, vela(t, 1, 1.4)) + g(950, 1180, 1.6, vela(t + 2, 1, 1.4)));
  }, { tr: "funde" }),
  Q(4, "e um coração novo.", (t, d) => {
    const x = 330 + t * 60, c = [lerp(490, 580, t / d), 800, 1.05];
    return colinas(c, t, "ouro") + cam(c, clarao(x + 80, 860, 620, 0.9) + P("mulher2", x, 1240, 2.3, t, { anda: "anda", pose: "leva", cara: "feliz", olhar: 0.5, cima: 0.2, k: 4 }) + P("menina2", x + 270, 1250, 2.6, t, { anda: "anda", pose: "maos", cara: "feliz", olhar: -0.4, cima: 0.4, k: 7 }));
  }, { tr: "luz", som: [[0.1, "passaros"]] }),
  ...resposta(A, B),
];
