// inclui: ../ss/sabado-pecas.js
const J19 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 19,${v}`, t, d, ...o });
const JA19 = (f, v, t, usa, o = {}) => ({ f, ref: `Jo 19,${v}`, t, usa: [usa[0], usa[1] ?? t, usa[2]], d: () => ret("#20264f"), ...o });
const SEPULTURA = ["sabado-sepultura"], MORTE = ["sexta2-morte"];
const zoom19 = (t, d, a, b, x = 540, y = 785) => [x, y, lerp(a, b, ease(t / d))];

const planos = [
  JA19(40, 38, "Depois disso, José de Arimateia", ["sabado-sepultura", "Havia um homem chamado José,"], { tr: "luz", som: [[0.3, "vento"]] }),
  J19(40, 38, "(que era discípulo de Jesus,", (t, d) => {
    const c = zoom19(t, d, 1.02, 1.1);
    return lembranca(colinas(c, t, "ouro") + cam(c, clarao(420, 780, 620, 0.85) + J(330, 1240, 2.3, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: 0.6 }) + jose(780, 1240, 2.2, t, { dir: -1, pose: "noPeito", cara: "sereno", olhar: 0.7, cima: 0.1 }) + P("mulher", 1080, 1225, 1.9, t, { dir: -1, pose: "ora", cara: "sereno", olhar: 0.7, k: 3 }) + P("menino", 40, 1235, 1.7, t, { pose: "maos", cara: "feliz", olhar: 0.6, cima: 0.4, k: 5 })), 0.75);
  }, { tr: "luz" }),
  J19(40, 38, "mas às ocultas, por medo dos judeus)", (t, d) => {
    const c = zoom19(t, d, 1.03, 1.1), u = ease(t / 1.1);
    return viela(c, t, "noite", { luz: 0.4 }) + noiteFunda(0.25) + cam(c, vulto(chefe(1, 1010, 1130, 1.35, t, { dir: -1, pose: "maos" }) + chefe(3, 1130, 1135, 1.3, t, { dir: -1, pose: "maos" }), "#2a2850") + clarao(430, 900, 460, 0.45) + jose(lerp(520, 400, u), 1250, 2.35, t, { dir: 1, anda: u < 0.9 ? "anda" : 0, pose: "abraca", cara: "triste", olhar: [[0, 0.7], [1.2, 0.8], [1.8, 0]], cima: [[0, 0], [1.8, -0.4]] }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  J19(41, 38, "pediu a Pilatos que o deixasse", (t, d) => {
    const u = ease(t / d), c = [540, lerp(810, 775, u), lerp(1.1, 1.03, u)];
    return pretorio(c, t, "tarde") + crepusculo(0.2) + cam(c, vigia(1, 190, 1062, 1.6, t, { olhar: 0.4 }) + vigia(4, 890, 1062, 1.6, t, { dir: -1, olhar: 0.4 }) + clarao(540, 900, 380, 0.7) + jose(540, lerp(1270, 1140, u), lerp(2.25, 1.8, u), t, { anda: "anda", cara: "sereno", olhar: 0.1, cima: 0.5 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  JA19(41, 38, "retirar o corpo de Jesus.", ["sabado-sepultura", "e lhe pediu o corpo de Jesus."]),
  J19(42, 38, "Pilatos o permitiu.", (t, d) => {
    const c = zoom19(t, d, 1.04, 1.12, 500);
    return sala(c, t, "tarde", { vista: "tarde" }) + cam(c, clarao(420, 860, 560, 0.6) + pilatosSentado(330, 1130, 2.25, t, { pose: [[0, "queixo"], [0.6, "leva"]], cara: "triste", fala: [[0, 0], [0.6, 1], [d - 0.2, 0]], olhar: 0.7, cima: [[0, -0.4], [0.5, 0.1]] }) + jose(810, 1230, 2.25, t, { dir: -1, pose: "noPeito", cara: "triste", olhar: 0.7, cima: [[0, 0.1], [1, -0.4]], inclina: 5 }));
  }, { tr: "funde" }),
  J19(43, 38, "Ele foi, então,", (t, d) => {
    const c = [lerp(500, 580, t / d), 790, 1.04], x = 330 + t * 60;
    return calvario(c, t, "tarde", { luz: [820, 620, 800] }) + crepusculo(0.35) + cam(c, crucificado(880, 960, 0.75, 0, { quieto: 1, cabeca: -16 }) + clarao(x, 900, 460, 0.6) + jose(x, 1240, 2.15, t, { anda: "anda", pose: "carrega", mao: "", cara: "triste", olhar: 0.6, cima: 0.5 }) + g(x + 14, 1050, 0.95, `<rect x="-104" y="-40" width="208" height="80" rx="20" fill="#fffaf0"/><path d="M-100 0 H100" stroke="#dccfb8" stroke-width="8"/>`));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  JA19(43, 38, "e retirou o corpo de Jesus.", ["sabado-sepultura", "Depois de descê-lo da cruz,"], { tr: "funde", som: [[0.3, "vento"]] }),

  JA19(44, 39, "Veio também Nicodemos,", SEPULTURA, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  JA19(44, 39, "aquele que antes tinha ido de noite procurar Jesus,", SEPULTURA, { tr: "luz", som: [[0.4, "vento"]] }),
  JA19(44, 39, "trazendo uma mistura de mirra e aloés,", SEPULTURA, { tr: "funde" }),
  JA19(44, 39, "de quase cem medidas.", SEPULTURA, { som: [[0.2, "batida"]] }),

  J19(45, 40, "Tomaram, então, o corpo de Jesus", (t, d) => {
    const c = zoom19(t, d, 1.02, 1.09, 540, 830);
    return calvario(c, t, "tarde", { luz: [540, 520, 900], semCidade: 1 }) + crepusculo(0.4) + cam(c, crucificado(540, 880, 0.55, t, { vazia: 1, lencol: 1 }) + clarao(540, 980, 640, 0.75) + P("maria", 540, 1170, 1.95, t, { ajoelha: 1, pose: "ora", cara: "triste", lagrima: 1, olhar: 0, cima: -0.7, k: 2 }) + jose(180, 1195, 2, t, { ajoelha: 1, pose: "junto", cara: "triste", olhar: 0.6, cima: -0.6, inclina: 6 }) + nicodemos(900, 1195, 2, t, { dir: -1, ajoelha: 1, pose: "junto", cara: "triste", olhar: 0.6, cima: -0.6, inclina: 6 }) + g(540, 1130, 1.5, envolto()));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  J19(45, 40, "e, depois de o embalsamarem com os aromas,", (t, d) => {
    const c = zoom19(t, d, 1.03, 1.12, 540, 850);
    return horto([540, 740, 1.2], t, "tarde", { flor: 0.7 }) + crepusculo(0.45) + cam(c, clarao(540, 980, 660, 0.85) + `<rect x="150" y="1130" width="780" height="70" rx="20" fill="#b8a39c"/>` + g(540, 1100, 1.75, envolto()) + g(20, 1215, 1.35, vaso("#c2703f")) + g(1050, 1215, 1.35, vaso("#8a5a7a")) + g(-210, 1215, 1.2, vaso("#5f8f9a")) + g(1290, 1215, 1.2, vaso("#b5894a")) + aroma(540, 980, t, 9, 640, 300));
  }, { tr: "funde" }),
  JA19(45, 40, "o envolveram em lençóis,", ["sabado-sepultura", "envolveu-o num lençol"], { tr: "funde", som: [[0.3, "vento"]] }),
  J19(45, 40, "conforme o costume dos judeus de sepultar os mortos.", (t, d) => {
    const c = zoom19(t, d, 1, 1.08);
    return horto(c, t, "tarde", { tumulo: [860, 1090, 0.9, 1, 0], semCruz: 0, flor: 0.7 }) + crepusculo(0.45) + cam(c, clarao(540, 1000, 620, 0.7) + dama(0, 190, 1160, 1.75, t, { cara: "triste", lagrima: 1, pose: "ora", olhar: 0.5, cima: -0.4 }) + P("evangelista", 430, 1150, 1.8, t, { cara: "triste", pose: "noPeito", olhar: 0.3, cima: -0.5, k: 5, roupa: { aureola: 0 } }) + P("maria", 650, 1150, 1.75, t, { dir: -1, cara: "triste", pose: "ora", olhar: 0.3, cima: -0.5, k: 2 }) + dama(1, 890, 1160, 1.75, t, { dir: -1, cara: "triste", pose: "noPeito", olhar: 0.5, cima: -0.4 }) + jose(-70, 1200, 1.85, t, { pose: "noPeito", olhar: 0.5, cima: -0.4 }) + nicodemos(1150, 1200, 1.8, t, { dir: -1, pose: "lampada", mao: lanterna(t, 0.8), olhar: 0.5, cima: -0.4 }) + clarao(540, 1050, 300, 0.4) + `<rect x="215" y="1114" width="650" height="112" rx="20" fill="#b8a39c"/>` + g(540, 1090, 1.45, envolto()));
  }, { tr: "funde", som: [[0.3, "coro"]] }),

  JA19(46, 41, "No lugar onde Jesus tinha sido crucificado havia um horto,", MORTE, { tr: "funde", som: [[0.4, "vento"]] }),
  JA19(46, 41, "e nesse horto, um sepulcro novo,", MORTE, { tr: "funde" }),
  JA19(46, 41, "onde ainda ninguém tinha sido depositado.", MORTE, { tr: "funde" }),
  J19(47, 42, "Ali, então, por ser o dia da preparação dos judeus,", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.02, 1.08, u)];
    return cam(c, ceu("tarde"), 0.08) + op(u * 0.85, cam(c, ceu("noite"), 0.08)) + cam(c, clarao(760, lerp(900, 1010, u), 760, 0.9 - 0.3 * u), 0.25) + cam(c, estrelinha(330, 420, 1.7 * u, 0, 0.9) + estrelinha(620, 330, 1 * cl(u * 1.4 - 0.4), 0, 0.8), 0.1) + cam(c, monte(1010, 50, 1.2, "#5f4a78") + g(420, 1020, 1.3, cidade15("#6a5084", "#574270", 1)) + `<rect x="-1400" y="1000" width="3900" height="400" fill="#574270"/>`, 0.5) + cam(c, `<path d="M-1200 1130 Q540 1090 2300 1130 V2600 H-1200Z" fill="#3f3358"/>`);
  }, { tr: "funde" }),
  JA19(47, 42, "e porque o sepulcro estava perto,", ["sabado-sepultura", "e o colocou num sepulcro cavado na rocha,"], { tr: "funde", som: [[0.3, "passos"], [1.3, "passos"]] }),
  JA19(47, 42, "depositaram Jesus.", ["sabado-sepultura", "onde ninguém ainda tinha sido posto."], { tr: "funde", som: [[0.4, "coro"]] }),
];
