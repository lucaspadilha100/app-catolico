// inclui: pecas-viasacra.js
const TITULO = "I estação: Jesus é condenado à morte";
const [A, B] = ["mulher2", "homem2"];

const planos = [
  capa(1, "Primeira estação. Jesus é condenado à morte.", "Jesus é condenado", "à morte", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 540, 960);
    return pretorio([540, 700, 1.15], t, "tarde") + cam(c, soldadoV(1, 130, 1690, 2.35, t, { olhar: 0.4 }) + soldadoV(0, 950, 1690, 2.35, t, { dir: -1, olhar: 0.4 }) + clarao(540, 1200, 700, 0.95) + preso(540, 1740, 2.8, t, { olhar: 0, cima: -0.1 }));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "Pilatos pergunta:", (t, d) => pretorio([640, 720, 1.45], t, "tarde") + clarao(540, 760, 700, 0.6) + pilatos(540, 1490, lerp(2.85, 3, t / d), t, { dir: -1, pose: "maos", cara: "triste", fala: 1, olhar: [[0, 0], [0.8, 0.6]], cima: 0.1 }), { tr: "funde" }),
  Q(1, "“Mas que mal ele fez?”", (t, d) => {
    const c = zoom(t, d, 1.02, 1.1);
    return pretorio([540, 740, 1.25], t, "tarde") + cam(c, clarao(270, 840, 520, 0.8) + preso(270, 1240, 2.3, t, { olhar: 0.3 }) + pilatos(800, 1240, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.9, "leva"]], fala: [[0, 0], [0.8, 1]], olhar: [[0, 0.7], [1.4, 0]] }));
  }, { tr: "funde" }),
  Q(1, "Ele sabe que Jesus é inocente,", (t, d) => pretorio([660, 720, 1.5], t, "tarde") + clarao(200, 760, 560, 0.7) + preso(170, 1330, 2.1, t, { olhar: 0.4 }) + pilatos(650, 1450, lerp(2.9, 3.1, t / d), t, { dir: -1, pose: "queixo", cara: "triste", olhar: [[0, 0.7], [0.9, 0.7], [1.4, 0]], cima: [[0, 0], [1.4, -0.5]] }), { tr: "funde" }),
  Q(1, "mas cede, lava as mãos", (t, d) => {
    const c = zoom(t, d, 1, 1.35, 540, 780), q = t * 900;
    return parede(t, "tarde") + cam(c, clarao(540, 820, 640, 0.6) + g(540, 1010, 2.7, bacia(t)) + g(760, 330, [-1.9, 1.9], jarra, 62) + `<path d="M612 392 Q548 420 540 860" stroke="#bfe2f0" stroke-width="30" fill="none" stroke-linecap="round" opacity=".9"/><path d="M600 398 Q540 430 534 860" stroke="#fff" stroke-width="7" fill="none" stroke-dasharray="70 50" stroke-dashoffset="${n1(-q)}" opacity=".7"/>` + g(540, 700, 1, lavando(t)));
  }, { tr: "funde", som: [[0.1, "agua"]] }),
  Q(1, "e o entrega “para ser crucificado”.", (t, d) => {
    const u = ease(t / d), c = [540, 790, lerp(1.02, 1.08, u)], x = lerp(430, 560, u);
    return pretorio(c, t, "tarde") + cam(c, pilatos(lerp(800, 960, u), 1062, 1.9, t, { anda: "anda", pose: "maos", cara: "triste", olhar: 0.2, cima: -0.6 }) + clarao(x, 860, 520, 0.9) + soldadoV(1, x - 270, 1200, 2, t, { anda: "anda", olhar: 0.4 }) + preso(x, 1230, 2.3, t, { anda: "anda", olhar: 0 }) + soldadoV(0, x + 260, 1200, 2, t, { anda: "anda", olhar: 0.3 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1.1, "passos"]] }),
  Q(2, "Jesus não se defende:", (t, d) => pretorio([540, 700, 1.6], t, "tarde") + clarao(540, 760, 900, 0.95) + preso(540, 1480, lerp(2.7, 2.95, ease(t / d)), t, { olhar: [[0, -0.3], [1, 0]], cima: -0.5 }), { tr: "funde" }),
  Q(2, "aceita, por amor de nós.", (t, d) => pretorio([540, 700, 1.6], t, "ouro") + clarao(540, 760, 900, 0.95) + raios(540, 760, 1100, t * 1.5, 24, 0.35) + feixe(540, -40, 540, 1400, 90, 400, 0.4) + preso(540, 1500, lerp(2.95, 3.3, ease(t / d)), t, { olhar: 0, cima: 0.1 }), { tr: "luz", som: [[0.1, "coro"]] }),
  Q(3, "Quantas vezes nós também julgamos depressa", (t, d) => {
    const c = [lerp(500, 580, t / d), 800, 1.04];
    return viela(c, t, "dia") + cam(c, P("mulher2", 160, 1235, 2.1, t, { pose: "cochicha", fala: 1, cara: "triste", olhar: 0.7, k: 3 }) + P("homem2", 400, 1245, 2.15, t, { pose: [[0, "maos"], [0.7, "aponta"]], cara: "triste", olhar: 0.7, k: 6 }) + P("menino2", 890, 1250, 2.5, t, { dir: -1, pose: "maos", cara: "triste", olhar: [[0, 0.5], [1.2, 0]], cima: [[0, 0.2], [1.3, -0.7]], k: 2 }));
  }, { tr: "funde" }),
  Q(3, "ou nos calamos por medo!", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12);
    return viela(c, t, "tarde") + cam(c, vulto(P("homem", 60, 1215, 2, t, { pose: "cruzados", k: 2 }) + P("mulher", 1010, 1215, 2, t, { dir: -1, pose: "cochicha", k: 4 }), "#7a4f52") + clarao(540, 820, 480, 0.5) + P("homem2", 540, 1250, 2.5, t, { pose: [[0, "maos"], [0.5, "tapa"]], cara: "triste", olhar: [[0, -0.6], [0.7, 0.6], [1.3, 0]], cima: -0.3, k: 6 }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  Q(4, "Senhor Jesus, condenado em nosso lugar,", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 540, 760);
    return pretorio([540, 720, 1.4], t, "ouro") + cam(c, clarao(540, 800, 760, 1) + raios(540, 780, 900, t, 26, 0.4) + preso(540, 1240, 2.55, t, { olhar: 0, cima: 0.2 }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(4, "livrai-nos de julgar com dureza o nosso próximo.", (t, d) => {
    const u = ease((t - 0.3) / 0.9), c = zoom(t, d, 1, 1.1);
    return viela(c, t, "ouro") + cam(c, clarao(560, 860, 560, 0.7) + P("homem2", lerp(250, 380, u), 1240, 2.3, t, { anda: u > 0.02 && u < 0.95 ? "anda" : 0, pose: u < 0.9 ? undefined : "leva", cara: "feliz", olhar: 0.7, cima: -0.3, k: 6 }) + P("menino2", 760, 1250, 2.7, t, { dir: -1, pose: [[0, "maos"], [1.3, "leva"]], cara: [[0, "triste"], [1.1, "feliz"]], olhar: 0.7, cima: 0.4, k: 2 }));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  ...resposta(A, B),
];
