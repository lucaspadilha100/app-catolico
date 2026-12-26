// inclui: pecas-viasacra.js
const TITULO = "VI estação: Verônica enxuga o rosto de Jesus";
const [A, B] = ["menina", "mulher"];

const planos = [
  capa(6, "Sexta estação. Verônica enxuga o rosto de Jesus.", "Verônica enxuga", "o rosto de Jesus", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 540, 960);
    return viela([540, 700, 1.15], t, "tarde") + cam(c, clarao(400, 1220, 720, 0.9) + comCruz2(330, 1700, 2.3, t, { anda: 0, cara: "sereno", olhar: 0.7 }) + veronica(830, 1710, 2.3, t, { dir: -1, pose: "oferece", olhar: 0.7, cima: 0.1 }) + g(600, 1380, 0.62, lencolAberto(t, 130, 210)));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "A tradição conta que uma mulher, Verônica,", (t, d) => viela([460, 740, 1.4], t, "tarde") + clarao(540, 760, 640, 0.6) + veronica(540, 1470, lerp(2.8, 3, ease(t / d)), t, { pose: "maos", olhar: [[0, 0.1], [1.2, 0.7]], cima: -0.05, lagrima: 1, mao: g(-44, 10, 0.5, lencolAberto(t, 90, 150)) }), { tr: "funde" }),
  Q(1, "passou no meio do povo", (t, d) => {
    const x = 200 + t * 190, c = [lerp(470, 600, t / d), 790, 1.04];
    return viela(c, t, "tarde") + cam(c, vulto([["homem", -40, 1.7], ["mulher", 330, 1.6], ["idoso", 640, 1.65], ["homem2", 960, 1.7]].map(([n, X, s], i) => P(n, X, 1165, s, t, { k: i * 2, pose: i % 2 ? "maos" : "cruzados" })).join(""), "#8f5f5c") + clarao(x, 900, 420, 0.7) + veronica(x, 1240, 2.15, t, { anda: "anda", pose: "leva", olhar: 0.6, mao: g(0, 6, 0.5, lencolAberto(t, 80, 150)) }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  Q(1, "e enxugou o rosto de Jesus.", (t, d) => {
    const u = ease((t - 0.2) / 0.8), c = zoom(t, d, 1.02, 1.14, 520, 800);
    return viela(c, t, "tarde") + cam(c, clarao(370, 850, 660, 0.95) + comCruz2(320, 1235, 2.15, t, { anda: 0, cara: [[0, "triste"], [0.9, "sereno"]], olhar: 0.7 }) + veronica(lerp(880, 730, u), 1245, 2.15, t, { dir: -1, pose: "oferece", olhar: 0.7, cima: 0.1 }) + g(lerp(640, 455, u), lerp(900, 790, u) + S(t * 5) * 6 * u, 0.6, lencolAberto(t, 110, 170)));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  Q(2, "No pano, ficou o rosto dele.", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 760);
    return viela([540, 740, 1.4], t, "ouro") + cam(c, clarao(540, 740, 800, 1) + raios(540, 740, 900, t, 26, 0.4) + veronica(540, 1290, 2.5, t, { pose: "maos", olhar: 0, cima: -0.5, cara: "sereno" }) + g(540, 860, 1.3, veuDeVeronica(t, 1, ease((t - 0.1) / 0.9))) + [-1, 1].map((l) => `<circle cx="${540 + l * 196}" cy="872" r="36" fill="${PELE[1]}"/>`).join(""));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(3, "Foi um gesto pequeno, mas cheio de coragem.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 560, 800), x = 760 + t * 30;
    return LADEIRA(c, t, "ouro", { luz: [760, 540, 900] }) + cam(c, clarao(x, 940, 460, 0.8) + comCruz2(x, 1175, 1.35, t, { olhar: 0.3 }) + clarao(270, 940, 460, 0.6) + veronica(260, 1245, 2.2, t, { pose: "abraca", cara: "sereno", olhar: 0.7, cima: 0 }) + g(330, 990, 0.42, lencolAberto(t, 100, 150)));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  Q(4, "O rosto de Cristo está em quem sofre:", (t, d) => {
    const u = ease((t - 0.8) / 0.9), c = zoom(t, d, 1.02, 1.12);
    return viela(c, t, "dia") + cam(c, clarao(330, 860, 760, 0.95 * u) + op(u, J(250, 1215, 2.25, t, { pose: "abraca", cara: "sereno", olhar: 0.7, cima: -0.4 })) + P("homem", 560, 1250, 2.3, t, { ajoelha: 1, pose: "oferece", cara: "triste", olhar: 0.6, cima: 0.4, k: 3, roupa: { tunica: "#a08c70", manto: "#8a7a64", faixa: "#6b5a46", cabelo: "#5a4a3a", longo: 1 } }) + P("menina", 920, 1250, 2.55, t, { dir: -1, pose: "maos", cara: [[0, "triste"], [1.2, "surpresa"]], olhar: 0.7, cima: -0.1, k: 5 }));
  }, { tr: "funde" }),
  Q(4, "no pobre, no doente,", (t, d) => {
    const c = [lerp(440, 640, ease(t / d)), 820, 1.08];
    return casaDentro(c, t) + cam(c, clarao(500, 940, 560, 0.7) + g(400, 1190, 1.2, cama(deitado("idoso", t, { cara: "feliz", olhar: 0.4 }))) + P("menina", 800, 1250, 2.5, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.3, k: 5, mao: g(-10, 0, 0.8, flor(t, 1, "#ff8fa6")) }));
  }, { tr: "funde" }),
  Q(4, "em quem ficou esquecido.", (t, d) => {
    const u = ease(t / 0.9), c = zoom(t, d, 1.02, 1.12, 540, 800);
    return casaDentro(c, t) + cam(c, clarao(500, 900, 560, 0.7) + P("idosa", 380, 1240, 2.2, t, { pose: "maos", cara: [[0, "triste"], [0.7, "feliz"]], olhar: [[0, 0], [0.8, 0.6]], cima: -0.1, k: 7 }) + P("menina", lerp(980, 740, u), 1250, 2.6, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: "leva", cara: "feliz", olhar: 0.7, cima: 0.2, k: 5 }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  Q(5, "Senhor Jesus, gravai o vosso rosto", (t, d) => LADEIRA([560, 720, 1.4], t, "ouro", { luz: [540, 420, 1000] }) + clarao(540, 760, 900, 1) + raios(540, 760, 1000, t, 24, 0.35) + jesus2(540, 1480, lerp(2.85, 3.15, ease(t / d)), t, { pose: "noPeito", cara: "sereno", olhar: 0, cima: 0 }), { tr: "luz", som: [[0.1, "coro"]] }),
  Q(5, "no nosso coração", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 800);
    return naIgreja(c, t) + cam(c, rezando("menino", "mulher2", t, { pose: "noPeito" }));
  }, { tr: "funde" }),
  Q(5, "e fazei-nos reconhecer-vos em quem sofre.", (t, d) => {
    const u = ease(t / 0.9), c = zoom(t, d, 1.02, 1.12);
    return viela(c, t, "ouro") + cam(c, clarao(640, 900, 640, 0.85) + P("mulher", lerp(170, 300, u), 1245, 2.25, t, { anda: u < 0.95 ? "anda" : 0, pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.3, k: 6, mao: g(-20, 0, 0.9, pao(1)) }) + P("homem", 750, 1250, 2.3, t, { dir: -1, ajoelha: 1, pose: "oferece", cara: [[0, "triste"], [0.9, "feliz"]], olhar: 0.7, cima: 0.5, k: 3, roupa: { tunica: "#a08c70", manto: "#8a7a64", faixa: "#6b5a46", cabelo: "#5a4a3a", longo: 1 } }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  ...resposta(A, B),
];
