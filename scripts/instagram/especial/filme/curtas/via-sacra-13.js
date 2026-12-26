// inclui: pecas-viasacra.js
const TITULO = "XIII estação: Jesus é descido da cruz";
const [A, B] = ["idosa", "menino2"];

const planos = [
  capa(13, "Décima terceira estação. Jesus é descido da cruz.", "Jesus é descido", "da cruz", (t, d) => {
    const c = zoom(t, d, 1, 1.07, 540, 1000);
    return calvario([540, 560, 1.15], t, "tarde", { luz: [540, 900, 1000], semCidade: 1 }) + crepusculo(0.2) + cam(c, clarao(540, 1240, 760, 0.95) + nosBracos(540, 1690, 2.55, t));
  }, { som: [[0.2, "vento"]] }),
  ...adoramos(A, B),
  Q(1, "José de Arimateia pede o corpo de Jesus a Pilatos,", (t, d) => {
    const c = zoom(t, d, 1.03, 1.14, 560, 790);
    return sala(c, t, "tarde", { vista: "tarde" }) + cam(c, pilatosSentado(250, 1130, 2.1, t, { pose: [[0, "maos"], [1.2, "queixo"]], olhar: 0.7 }) + clarao(760, 900, 520, 0.7) + jose(760, 1225, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.4, "oferece"], [1.5, "noPeito"]], cara: "triste", fala: [[0, 1], [d - 0.4, 0]], olhar: 0.7, cima: [[0, 0.1], [1.6, -0.3]] }));
  }, { tr: "funde" }),
  Q(1, "e Nicodemos vem ajudá-lo.", (t, d) => {
    const x = lerp(520, 660, t / d), c = [540, 780, 1.04];
    return viela([lerp(480, 580, t / d), 780, 1.04], t, "tarde") + crepusculo(0.4) + cam(c, clarao(x, 900, 620, 0.75) + g(x + 250, 1240, 1.1, vaso("#8a5a7a")) + nicodemos(x, 1235, 2.3, t, { anda: "anda", pose: "lampada", mao: lanterna(t, 0.8), cara: "triste", olhar: 0.6 }) + jose(x - 340, 1235, 2.2, t, { anda: "anda", pose: "maos", cara: "triste", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  Q(2, "“Depois de descê-lo da cruz,", (t, d) => {
    const c = [540, 760, lerp(1.14, 1, ease(t / d))];
    return calvario(c, t, "tarde", { luz: [540, 520, 1000] }) + crepusculo(0.25) + cam(c, clarao(540, 540, 680, 0.8) + g(420, 1012, 1.05, escada(500), -12) + g(660, 1012, 1.05, escada(500), 12) + crucificado(540, 1000, 1.1, t, { vazia: 1, lencol: 1 }) + vulto(jose(210, 1115, 1.05, t, { pose: "suspende", cima: 0.8 }) + nicodemos(870, 1115, 1.05, t, { dir: -1, pose: "suspende", cima: 0.8 }) + P("maria", 60, 1135, 0.95, t, { pose: "ora", inclina: 8, roupa: { aureola: 0 } }) + P("evangelista", -60, 1135, 1, t, { pose: "abraca", roupa: { aureola: 0 } }) + dama(0, 1010, 1135, 0.95, t, { dir: -1, ajoelha: 1, pose: "ora" }), "#3a2438"));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q(2, "envolveu-o num lençol.”", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 860), u = ease((t - 0.1) / 0.8);
    return horto(c, t, "tarde", { flor: 0.7 }) + crepusculo(0.4) + cam(c, clarao(540, 980, 640, 0.9) + jose(270, 1150, 2, t, { ajoelha: 1, pose: "junto", cara: "triste", olhar: 0.6, cima: -0.6, inclina: 8 }) + nicodemos(810, 1150, 2, t, { dir: -1, ajoelha: 1, pose: "junto", cara: "triste", olhar: 0.6, cima: -0.6, inclina: 8 }) + g(540, 1120, 1.75, `<ellipse cy="40" rx="230" ry="22" fill="#000" opacity=".16"/><rect x="-220" y="14" width="440" height="40" rx="12" fill="#b8a39c"/>` + envolto()) + op(1 - u, g(540, 780 + 260 * u, 1.15, lencolAberto(t, 300, 210 * (1 - u) + 60))));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q(3, "A tradição contempla Jesus nos braços da Mãe,", (t, d) => {
    const c = zoom(t, d, 1, 1.14, 540, 880);
    return calvario(c, t, "ouro", { luz: [540, 460, 1000], semCidade: 1 }) + crepusculo(0.15) + cam(c, clarao(540, 860, 760, 1) + nosBracos(540, 1220, 2.45, t));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(3, "como em Belém.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.16, 540, 800);
    return memoria(casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 880, 760, 0.95) + maria2(540, 1235, 2.5, t, { cara: "sereno", colo: { santo: 1 }, pose: "carrega", olhar: 0.1, cima: -0.6 }) + g(150, 1200, 1.5, vela(t, 1, 1.4))));
  }, { tr: "luz" }),
  Q(4, "Nem nesta hora a fé de Maria se apaga.", (t, d) => calvario([540, 720, 1.4], t, "tarde", { luz: [540, 380, 1000], semCidade: 1 }) + crepusculo(0.25) + clarao(540, 760, 860, 1) + maria2(540, 1500, lerp(2.95, 3.2, ease(t / d)), t, { pose: "ora", cara: "triste", lagrima: 1, olhar: 0, cima: [[0, -0.3], [1.2, 0.7]] }), { tr: "funde", som: [[0.3, "coro"]] }),
  Q(5, "Você chora por alguém que morreu?", (t, d) => {
    const c = zoom(t, d, 1.04, 1.18, 540, 850);
    return casaDentro(c, t) + cam(c, clarao(540, 900, 520, 0.6) + P("idoso", 540, 1240, 2.5, t, { cara: "triste", pose: "maos", olhar: 0.1, cima: -0.6, lagrima: 1, k: 5, mao: g(-44, 14, 0.72, quadroDeSaudade()) }));
  }, { tr: "funde" }),
  Q(5, "Leve essa dor à Mãe de Jesus.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.14, 540, 800);
    return nave(c, t, 0.42) + cam(c, clarao(640, 760, 760, 0.95) + `<path d="M520 1180 V1040 H800 V1180Z" fill="#d8cbb8"/><path d="M500 1040 H820 V1010 H500Z" fill="#efe6d6"/>` + maria2(660, 1012, 1.75, 0, { cara: "sereno", pose: "acolhe", olhar: 0, cima: -0.3 }) + g(870, 1185, 1.4, vela(t, 1, 1.4)) + ajoelhado("idoso", 250, 1262, 2.15, t, { cima: 0.4, k: 5 }));
  }, { tr: "funde" }),
  Q(6, "Virgem Maria, que recebestes nos braços", (t, d) => {
    const c = zoom(t, d, 1, 1.12, 540, 880);
    return calvario(c, t, "ouro", { luz: [540, 460, 1100], semCidade: 1 }) + cam(c, clarao(540, 860, 820, 1) + raios(540, 800, 1000, t, 26, 0.3) + nosBracos(540, 1220, 2.5, t));
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q(6, "o vosso Filho morto,", (t, d) => calvario([540, 760, 1.4], t, "ouro", { luz: [540, 420, 1100], semCidade: 1 }) + clarao(560, 860, 900, 1) + nosBracos(500, 1330, lerp(2.95, 3.15, ease(t / d)), t), { tr: "funde" }),
  Q(6, "consolai os que choram os seus mortos.", (t, d) => {
    const c = zoom(t, d, 1.02, 1.12, 540, 820);
    return colinas(c, t, "ouro") + cam(c, clarao(560, 860, 760, 0.9) + sepultura(790, 1240, 1.7) + g(790, 1180, 1.1, flor(t, 1, "#ff8fa6")) + P("idoso", 230, 1240, 2.05, t, { pose: "maos", cara: "triste", olhar: 0.6, cima: -0.2, k: 5 }) + P("menino2", 480, 1250, 2.4, t, { pose: "ora", cara: "reza", olhar: 0.6, k: 7 }));
  }, { tr: "funde", som: [[0.2, "passaros"]] }),
  ...resposta(A, B),
];
