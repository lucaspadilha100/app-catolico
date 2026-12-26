// inclui: pecas-viasacra.js
const TITULO = "V estação: Simão Cireneu ajuda Jesus a carregar a cruz";
const [A, B] = ["homem2", "menina2"];

const planos = [
  capa(5, "Quinta estação. Simão Cireneu ajuda Jesus a carregar a cruz.", "Simão Cireneu", "ajuda Jesus", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 540, 960);
    return LADEIRA([540, 700, 1.1], t, "tarde", { luz: [700, 560, 900] }) + cam(c, clarao(640, 1240, 760, 0.9) + juntos2(745, 1700, 1.85, t, { anda: 0, jesus: { olhar: -0.7, cara: "sereno" }, simao: { olhar: 0.8 } }));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "“Pegaram um homem de Cirene,", (t, d) => {
    const u = sai(t / 0.6), c = [540, 790, lerp(1.04, 1.12, t / d)];
    return LADEIRA(c, t, "tarde", { luz: [820, 520, 700] }) + cam(c, simao(350, 1225, 2.3, t, { pose: [[0, "maos"], [0.4, "peito"]], cara: "surpresa", olhar: [[0, 0.7], [1, 0.3]] }) + soldadoV(1, lerp(980, 800, u), 1225, 2.2, t, { dir: -1, pose: "leva", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  Q(1, "chamado Simão, que vinha do campo,", (t, d) => {
    const x = 380 + t * 90, c = [lerp(500, 570, t / d), 790, 1.04];
    return memoria(lavoura2(c, t) + cam(c, cireneu2(x, 1220, 2.1, t, { anda: "anda", cara: "sereno", olhar: 0.4 })) + bando(820 - t * 60, 420, t, 4, "#8a5a50"));
  }, { tr: "luz", som: [[0.1, "passaros"]] }),
  Q(1, "e puseram a cruz sobre ele,", (t, d) => LADEIRA([560, 740, 1.4], t, "tarde", { luz: [760, 460, 800] }) + clarao(560, 760, 640, 0.6) + comMadeiro(560, 1470, 2.8) + simao(560, 1470, lerp(2.8, 3, ease(t / d)), t, { pose: "segura", cara: [[0, "surpresa"], [0.9, "triste"]], olhar: [[0, 0], [0.9, 0.6]], cima: -0.1 }), { tr: "funde", som: [[0.1, "batida"]] }),
  Q(1, "para que a carregasse atrás de Jesus.”", (t, d) => {
    const x = 640 + t * 24, c = [lerp(500, 570, t / d), 800, lerp(1.02, 1.08, t / d)];
    return LADEIRA(c, t, "tarde", { luz: [760, 540, 900] }) + cam(c, clarao(x, 860, 640, 0.85) + juntos2(x, 1220, 1.75, t, { jesus: { olhar: 0.4, cara: "triste" }, simao: { olhar: 0.7 } }));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  Q(2, "Simão não escolheu aquele peso,", (t, d) => LADEIRA([420, 740, 1.4], t, "tarde", { luz: [820, 460, 700] }) + clarao(540, 740, 600, 0.5) + simao(540, 1480, lerp(2.85, 3.05, ease(t / d)), t, { pose: "noPeito", cara: "triste", olhar: [[0, -0.3], [1, 0.4]], cima: -0.3 }), { tr: "funde" }),
  Q(2, "mas ajudou o próprio Jesus!", (t, d) => {
    const c = zoom(t, d, 1.02, 1.16, 500, 800);
    return LADEIRA(c, t, "ouro", { luz: [620, 560, 900] }) + cam(c, clarao(620, 850, 760, 0.95) + raios(620, 820, 800, t, 24, 0.25) + juntos2(700, 1220, 1.85, t, { anda: 0, jesus: { olhar: -0.8, cara: "sereno" }, simao: { olhar: 0.8 } }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(3, "Quando você ajuda alguém a levar um peso,", (t, d) => {
    const x = 380 + t * 40, c = [lerp(500, 580, t / d), 800, 1.04], saca = g(0, -8, 0.95, `<path d="M-58 40 Q-74 -30 -44 -62 H44 Q74 -30 58 40Z" fill="#b9793f"/><path d="M-52 -58 Q-24 -92 0 -60 Q24 -92 52 -58" stroke="#7d4c22" stroke-width="9" fill="none"/><path d="M-20 -66 q-8 -26 8 -36 M14 -66 q4 -24 22 -26" stroke="#5f9a4a" stroke-width="12" fill="none" stroke-linecap="round"/>`);
    return aldeia(c, t, "ouro") + cam(c, P("idosa", x, 1230, 2.05, t, { anda: "anda", pose: "maos", cara: "feliz", olhar: 0.6, cima: 0.1, k: 3 }) + P("menino2", x + 330, 1240, 2.7, t, { anda: "anda", pose: "oferece", cara: "feliz", olhar: -0.6, k: 5, mao: g(0, 26, 1.25, saca) }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  Q(3, "é a Cristo que você ajuda.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.1);
    return aldeia(c, t, "ouro") + cam(c, clarao(540, 800, 760, 0.95) + J(540, 1220, 2.4, t, { pose: "acolhe2", cara: "sereno", olhar: S(t * 1.5) * 0.5, cima: -0.3 }) + P("idosa", 190, 1240, 2, t, { pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.3, k: 3 }) + P("menino2", 880, 1250, 2.6, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.6, k: 5 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(4, "Senhor Jesus, fazei-nos atentos", (t, d) => LADEIRA([560, 720, 1.4], t, "ouro", { luz: [560, 420, 1000] }) + clarao(540, 760, 900, 1) + raios(540, 760, 1000, t, 24, 0.35) + comMadeiro(540, 1480, 2.85) + jesus2(540, 1480, lerp(2.85, 3.1, ease(t / d)), t, { pose: "segura", cara: "sereno", olhar: 0, cima: 0 }), { tr: "luz", som: [[0.1, "coro"]] }),
  Q(4, "ao peso que os outros carregam", (t, d) => {
    const c = [lerp(480, 600, t / d), 800, 1.05];
    return viela(c, t, "ouro") + cam(c, P("homem2", 220, 1240, 2.2, t, { pose: "noPeito", cara: "surpresa", olhar: 0.7, k: 6 }) + P("mulher2", 590, 1235, 2.15, t, { pose: "carrega", cara: "triste", colo: { manta: "#ffe3a3" }, olhar: 0.1, cima: -0.4, k: 3 }) + P("idoso", 910, 1235, 2.1, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.1, cima: -0.5, k: 8 }));
  }, { tr: "funde" }),
  Q(4, "e prontos a ajudá-los.", (t, d) => {
    const u = ease(t / 0.9), c = zoom(t, d, 1.02, 1.12);
    return viela(c, t, "ouro") + cam(c, clarao(560, 900, 600, 0.7) + P("homem2", lerp(180, 330, u), 1240, 2.3, t, { anda: u < 0.95 ? "anda" : 0, pose: "leva", cara: "feliz", olhar: 0.7, k: 6 }) + P("idoso", 770, 1240, 2.2, t, { dir: -1, pose: [[0, "maos"], [0.9, "leva"]], cara: [[0, "triste"], [0.8, "feliz"]], olhar: 0.7, cima: 0.1, k: 8 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  ...resposta(A, B),
];
