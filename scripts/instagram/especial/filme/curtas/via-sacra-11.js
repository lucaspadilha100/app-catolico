// inclui: pecas-viasacra.js
const TITULO = "XI estação: Jesus é pregado na cruz";
const [A, B] = ["menina2", "homem"];

const planos = [
  capa(11, "Décima primeira estação. Jesus é pregado na cruz.", "Jesus é pregado", "na cruz", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 540, 1000);
    return calvario([540, 600, 1.05], t, "ouro", { luz: [540, 1000, 1100] }) + cam(c, clarao(540, 1060, 760, 0.9) + raios(540, 1060, 900, t, 24, 0.2) + cruz2(540, 1760, 1.2, t, { cabeca: 0, corAro: "#fff0c0" }));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "“Quando chegaram ao lugar chamado Calvário,", (t, d) => {
    const x = 380 + t * 56, c = [lerp(490, 580, t / d), 790, 1.03];
    return calvario(c, t, "tarde", { luz: [760, 500, 900] }) + cam(c, clarao(x, 900, 580, 0.85) + comCruz2(x, 1225, 1.8, t, { cara: "triste" }) + soldadoV(1, x + 430, 1200, 1.65, t, { anda: "anda", olhar: -0.3 }));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  Q(1, "ali crucificaram Jesus.”", (t, d) => {
    const u = ease(t / (d * 0.95)), c = [540, 800, lerp(1.02, 1.08, t / d)], k = lerp(-64, 0, u);
    return calvario([540, 940, 1.35], t, "tarde", { luz: [540, 480, 900], semCidade: 1 }) + cam(c, clarao(540, 460, 700, 0.7) + dama(0, 215, 1225, 2, t, { cara: "triste", pose: [[0, "maos"], [0.5, "noPeito"]], olhar: [[0, -0.5], [d * 0.9, 0.5]], cima: 0.7 }) + maria2(545, 1215, 2.1, t, { pose: "ora", olhar: [[0, -0.5], [d * 0.9, 0.1]], cima: 0.7 }) + joao2(860, 1225, 2.1, t, { pose: [[0, "maos"], [0.5, "noPeito"]], olhar: [[0, -0.6], [d * 0.9, -0.2]], cima: 0.7 }) + sombraDaCruz(540, 1560, 1.15, k, 0.55)) + multiplica("#6a4a80", 0.25 * u);
  }, { tr: "funde", som: [[0.1, "sombra"]] }),
  Q(2, "E Jesus reza pelos que o crucificam:", (t, d) => {
    const c = zoom(t, d, 1.04, 1.18, 540, 780);
    return calvario(c, t, "tarde", { luz: [540, 460, 1000] }) + cam(c, cruz2(540, 960, 0.92, t, { cabeca: -6 }) + soldadoV(1, 230, 1255, 1.8, t, { cara: "sereno", pose: "maos", olhar: 0.6, cima: -0.4 }) + soldadoV(3, 855, 1255, 1.8, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.6, cima: -0.4 }));
  }, { tr: "funde" }),
  Q(2, "“Pai, perdoa-lhes,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(680, 600, u), lerp(1.25, 1.55, u)];
    return calvario(c, t, "tarde", { luz: [540, 420, 1000], semCidade: 1 }) + cam(c, doAlto2(540, 1000, 0.3 + 0.6 * u, t) + cruz2(540, 1000, 1.1, t, { cabeca: lerp(9, 0, u), corAro: "#fff0c0" }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q(2, "porque não sabem o que fazem.”", (t, d) => {
    const u = ease(t / d), c = chaves(t, [[0, 540, 620, 1.2], [d, 540, 830, 1.12]]);
    return calvario(c, t, "tarde", { luz: [540, 460, 1000] }) + cam(c, doAlto2(540, 1000, 0.9, t) + cruz2(540, 960, 0.92, t, { cabeca: 0, corAro: "#fff0c0" }) + clarao(540, 1080, 700 * u, 0.7 * u) + soldadoV(1, 235, 1255, 1.85, t, { cara: "sereno", pose: "maos", olhar: 0.6, cima: -0.5 }) + soldadoV(3, 850, 1255, 1.85, t, { dir: -1, pose: "maos", olhar: 0.55, cima: [[0, -0.5], [d * 0.55, -0.4], [d * 0.9, 0.8]], cara: [[0, "sereno"], [d * 0.7, "triste"]] }));
  }, { tr: "funde" }),
  Q(3, "Ao ladrão arrependido, ele promete:", (t, d) => {
    const c = chaves(t, [[0, 540, 700, 1.24], [d, 620, 700, 1.4]]);
    return calvario(c, t, "ouro", { luz: [540, 520, 1000] }) + cam(c, raios(540, 520, 1000, t, 24, 0.2) + tres2(540, 1000, 1.05, t));
  }, { tr: "funde", som: [[0.1, "vento"]] }),
  Q(3, "“hoje estarás comigo no paraíso.”", (t, d) => {
    const u = ease((t - 0.2) / (d * 0.6));
    return calvario([400, 720, 1.45], t, "ouro", { luz: [900, 420, 1000], semCidade: 1 }) + clarao(930, 520, 900, 0.9) + feixe(930, 420, 380, 1500, 60, 420, 0.65 * u) + cruz2(925, 950, 0.75, t, { cabeca: -14, corAro: "#fff0c0" }) + clarao(430, 780, 700 * u, 0.85 * u) + ladrao2(1, 430, 1520, lerp(3.2, 3.35, u), t, { cara: [[0, "triste"], [d * 0.45, "feliz"]], lagrima: 1, olhar: 0.75, cima: 0.4 });
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  Q(4, "Quem você precisa perdoar?", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12);
    return aldeia(c, t, "tarde") + cam(c, P("mulher", 290, 1240, 2.3, t, { dir: -1, pose: "cruzados", cara: "triste", olhar: [[0, 0.3], [1, -0.6]], cima: -0.2, k: 3 }) + P("mulher2", 800, 1240, 2.3, t, { pose: "maos", cara: "triste", olhar: [[0, 0.2], [0.7, -0.6]], cima: -0.3, k: 7 }));
  }, { tr: "funde" }),
  Q(4, "Comece rezando por essa pessoa.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.16, 500, 800);
    return naIgreja(c, t) + cam(c, ajoelhado("mulher", 230, 1262, 2.2, t, { cara: "reza", cima: 0.3, k: 3 }));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  Q(5, "Senhor Jesus, pregado na cruz por nós,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(760, 700, u), lerp(1, 1.14, u)];
    return calvario(c, t, "ouro", { luz: [540, 520, 1200] }) + cam(c, clarao(540, 500, 900, 1) + raios(540, 500, 1200, t, 30, 0.25 + 0.3 * u) + cruz2(540, 1000, 1.1, t, { cabeca: 0, corAro: "#fff0c0" }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(5, "lembrai-vos de nós quando entrardes no vosso reino.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 800);
    return JARDIM_DE_LUZ(c, t) + cam(c, clarao(540, 700, 900, 1) + raios(540, 700, 1100, t, 28, 0.35) + J(540, 1190, 2.2, t, { pose: "acolhe2", cara: "sereno", olhar: 0, cima: 0.1 }) + ajoelhado("homem", 170, 1255, 1.9, t, { cima: 0.6, k: 3 }) + ajoelhado("menina2", 905, 1258, 2.4, t, { dir: -1, cima: 0.6, k: 6 }));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  ...resposta(A, B),
];
