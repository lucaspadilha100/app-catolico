// inclui: pecas-viasacra.js
const TITULO = "XII estação: Jesus morre na cruz";
const [A, B] = ["homem2", "mulher2"];

const planos = [
  capa(12, "Décima segunda estação. Jesus morre na cruz.", "Jesus morre", "na cruz", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 540, 960);
    return calvario([540, 560, 1.15], t, "tarde", { luz: [540, 900, 1000], semCidade: 1 }) + cam(c, clarao(540, 1130, 640, 0.8) + cruz2(540, 1610, 1.08, t, { cabeca: -4 }) + maria2(205, 1690, 1.75, t, { pose: "ora", olhar: 0.6, cima: 0.8 }) + joao2(885, 1690, 1.8, t, { dir: -1, pose: "noPeito", olhar: 0.5, cima: 0.8 }));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "Junto à cruz estão a sua Mãe", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 790);
    return calvario(c, t, "tarde", { luz: [540, 520, 900] }) + cam(c, cruz2(540, 985, 1, t, { cabeca: -10 }) + clarao(260, 930, 440, 0.7) + maria2(230, 1225, 1.75, t, { pose: "ora", lagrima: 1, olhar: 0.6, cima: 0.7 }) + dama(0, 1090, 1215, 1.6, t, { dir: -1, cara: "triste", pose: "noPeito", olhar: 0.5, cima: 0.7 }) + joao2(850, 1230, 1.8, t, { dir: -1, pose: "noPeito", olhar: 0.5, cima: 0.7 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q(1, "e o discípulo amado.", (t, d) => calvario([600, 720, 1.45], t, "tarde", { luz: [540, 300, 1000], semCidade: 1 }) + clarao(520, 720, 700, 0.7) + raios(540, 600, 1000, t, 22, 0.25) + joao2(540, 1490, lerp(2.7, 3.2, t / d), t, { dir: -1, pose: "noPeito", olhar: 0.3, cima: 0.9 }), { tr: "funde" }),
  Q(2, "Jesus diz a ela:", (t, d) => calvario([480, 720, 1.45], t, "ouro", { luz: [640, 300, 1000], semCidade: 1 }) + clarao(560, 700, 760, 0.8) + maria2(540, 1490, lerp(2.9, 3.05, t / d), t, { pose: "ora", lagrima: 1, olhar: 0.4, cima: 0.9 }), { tr: "funde" }),
  Q(2, "“Mulher, eis aí o teu filho”,", (t, d) => {
    const c = zoom(t, d, 1, 1.1, 540, 780);
    return calvario(c, t, "ouro", { luz: [540, 500, 1000] }) + cam(c, feixe(540, 500, 210, 1260, 26, 170, 0.45) + cruz2(540, 985, 1.05, t, { cabeca: -15, corAro: "#fff0c0" }) + maria2(215, 1225, 1.55, t, { pose: "noPeito", olhar: 0.6, cima: 0.9 }) + joao2(875, 1230, 1.6, t, { dir: -1, pose: "ora", olhar: 0.6, cima: 0.9 }));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q(2, "e ao discípulo: “Eis aí a tua mãe”.", (t, d) => {
    const u = ease((t - 0.4) / 1);
    return calvario([lerp(500, 580, t / d), 720, 1.45], t, "ouro", { luz: [540, 300, 1000], semCidade: 1 }) + clarao(540, 640, 820, 0.8) + maria2(lerp(190, 300, u), 1510, 2.75, t, { pose: [[0, "noPeito"], [1.2, "leva"]], lagrima: 1, olhar: 0.7, cima: 0.05 }) + joao2(lerp(860, 765, u), 1510, 2.85, t, { dir: -1, pose: [[0, "ora"], [1.2, "noPeito"]], olhar: [[0, 0.1], [1, 0.75]], cima: [[0, 0.9], [1.1, 0]] });
  }, { tr: "funde" }),
  Q(3, "Depois diz: “Tudo está consumado.”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(720, 660, u), lerp(1.08, 1.24, u)];
    return calvario(c, t, "breu", { ...TREVA2, treva: 0.75 - 0.35 * u }) + cam(c, clarao(540, 540, 500 + 460 * u, 0.9 * u) + raios(540, 540, 1100 * u, t, 26, 0.35) + cruz2(540, 1000, 1.12, t, { ...MADE, cabeca: lerp(8, 0, u) }));
  }, { tr: "funde", pausa: 0.3, som: [[0.2, "coro"]] }),
  Q(4, "E, inclinando a cabeça,", (t, d) => expiraVia(t, 3.6, 0), { tr: "funde" }),
  Q(4, "entregou o espírito.", (t, d) => expiraVia(t * 1.2 + 1.2, 3.6, 0), { pausa: 0.05 }),
  { f: "silencio", t: "", mudo: 1.6, limpo: 1, tr: "funde", d: (t, d) => expiraVia(t, d, 1), som: [[0.3, "vento"]] },
  Q(5, "Diante de quem deu a vida por nós,", (t, d) => {
    const c = zoom(t, d, 1.12, 1, 540, 780);
    return calvario(c, t, "noite", { luz: [540, 480, 900] }) + cam(c, clarao(540, 520, 700, 0.8) + cruz2(540, 985, 1.02, 0, { quieto: 1, cabeca: -16 }) + ajoelhado("homem2", 190, 1240, 1.6, t, { cima: 0.7, k: 3 }) + ajoelhado("mulher2", 900, 1240, 1.6, t, { dir: -1, cima: 0.7, k: 6 }));
  }, { tr: "funde" }),
  Q(5, "a gente se cala e agradece.", (t, d) => calvario([540, 740, 1.4], t, "noite", { luz: [540, 300, 1000], semCidade: 1 }) + clarao(540, 760, 700, 0.7) + P("mulher2", 330, 1450, lerp(2.55, 2.75, t / d), t, { cara: "reza", pose: "noPeito", inclina: 6, olhar: 0.2, k: 6 }) + P("menino", 790, 1460, lerp(3, 3.2, t / d), t, { dir: -1, cara: "reza", pose: "ora", inclina: 6, k: 3 }), { tr: "funde", pausa: 0.3 }),
  Q(6, "Senhor Jesus, que morrestes para nos dar a vida,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(760, 700, u), lerp(1, 1.12, u)];
    return calvario(c, t, "ouro", { luz: [540, 520, 1200] }) + cam(c, clarao(540, 500, 900, 1) + raios(540, 500, 1200, t, 30, 0.25 + 0.3 * u) + cruz2(540, 1000, 1.1, 0, { quieto: 1, cabeca: -16, corAro: "#fff0c0" }));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(6, "nas vossas mãos entregamos a nossa vida", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 800);
    return naIgreja(c, t) + cam(c, rezando("mulher", "menino2", t));
  }, { tr: "funde" }),
  Q(6, "e a nossa morte.", (t, d) => {
    const c = zoom(t, d, 1.1, 1.24, 540, 800);
    return naIgreja(c, t) + cam(c, rezando("idoso", "idosa", t));
  }, { tr: "funde" }),
  ...resposta(A, B),
];
