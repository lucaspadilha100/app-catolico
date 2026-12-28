// inclui: ../ss/sexta2-pecas.js
const J19 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 19,${v}`, t, d, ...o });
const JA19 = (f, v, t, usa, o = {}) => ({ f, ref: `Jo 19,${v}`, t, usa: [usa[0], usa[1] ?? t, usa[2]], d: () => ret("#20264f"), ...o });
const MORTE = ["sexta2-morte"];
const TREVA19 = { treva: 0.85, luzTreva: [540, 520, 600, 0.8] };
const NOITE19 = { mad: "#1c1a33" };
const talha19 = `<ellipse cy="4" rx="130" ry="16" fill="#000" opacity=".25"/><path d="M-70 -230 H70 L62 -196 Q150 -150 132 -58 Q116 6 0 6 Q-116 6 -132 -58 Q-150 -150 -62 -196Z" fill="#a3663f"/><path d="M62 -196 Q150 -150 132 -58 Q116 6 0 6 Q84 -30 82 -96 Q80 -160 30 -196Z" fill="#000" opacity=".14"/><path d="M-130 -92 Q0 -66 130 -92" stroke="#7d4428" stroke-width="10" fill="none"/><ellipse cy="-230" rx="72" ry="18" fill="#7d4428"/><ellipse cy="-228" rx="58" ry="12" fill="#6b2436"/>`;
// o ramo de hissopo, com as folhinhas, e a esponja na ponta
const hissopo19 = (h, esp = 1) => `<path d="M0 60 Q10 ${-h / 2} 0 ${-h}" stroke="#8f7f4a" stroke-width="13" fill="none" stroke-linecap="round"/>${vezes(9, (i) => { const y = -h * (0.16 + i * 0.085), l = i % 2 ? 1 : -1; return `<ellipse cx="${l * 20}" cy="${n1(y)}" rx="20" ry="8" fill="${i % 3 ? "#8fae6a" : "#7a9a58"}" transform="rotate(${l * -32} ${l * 20} ${n1(y)})"/>`; })}${esp ? esponja2(-h - 6) : `<ellipse cy="${-h - 14}" rx="11" ry="22" fill="#a99ad0"/>`}`;
const expira19 = (t, d, n) => {
  const u = n ? 1 : ease(t / (d * 0.85)), w = n > 1 ? ease(t / d) : 0, T = n * 3 + t, c = [540, lerp(620, 800, w), lerp(1.2, 0.95, w)];
  return calvario(c, T * 0.3, "breu", { treva: lerp(0.45, 0.75, u), luzTreva: [540, 520, 640, 0.85] }) + cam(c, clarao(540, 520, 620, lerp(0.8, 0.4, u)) + (n === 1 ? doAlto2(540, 1090, 0.45 * S(cl(t / d) * PI), t) : "") + cruz2(540, 1000, 1.12, 0, { ...NOITE19, quieto: 1, cabeca: lerp(-3, -17, u), aro: 0.7 }) + clarao(540, 1130, 420, 0.25 * w) + op(ease(w * 1.7), maria2(255, 1235, 1.4, T * 0.5, { pose: "noPeito", inclina: 8, olhar: 0.5, cima: lerp(0.6, -0.4, w) }) + joao2(820, 1240, 1.45, T * 0.5, { dir: -1, pose: "noPeito", inclina: 8, olhar: 0.4, cima: lerp(0.6, -0.5, w) }))) + multiplica("#5a5a90", 0.35);
};
const GENTE19 = [["mulher", 1], ["idoso", 1], ["homem", 0], ["menina", 1], ["homem2", 1], ["idosa", 1], ["menino", 1], ["mulher2", 1]];
const parado19 = { quieto: 1, cabeca: -16 };

const planos = [
  JA19(20, 28, "Depois disso, Jesus sabia que tudo já estava cumprido.", MORTE, { tr: "funde", som: [[0.4, "coro"]] }),
  JA19(20, 28, "E, para se cumprir uma palavra da Escritura", MORTE, { tr: "funde" }),
  JA19(20, 28, "que ainda restava, ele disse: “Tenho sede.”", MORTE, { tr: "funde", pausa: 1 }),
  J19(21, 29, "Havia ali uma vasilha cheia de vinagre.", (t, d) => {
    const c = zoom2(t, d, 1.02, 1.12, 540, 860);
    return calvario([540, 900, 1.25], t, "breu", { ...TREVA19, treva: 0.6 }) + cam(c, op(0.9, cruz2(800, 960, 0.6, t, { ...NOITE19, cabeca: 6 })) + clarao(420, 1000, 420, 0.65) + g(420, 1175, 1.75, talha19));
  }, { tr: "funde" }),
  J19(22, 29, "Os soldados molharam uma esponja no vinagre,", (t, d) => {
    const u = ease(t / 1), v = ease((t - 1.5) / 0.8), c = zoom2(t, d, 1.02, 1.08);
    return calvario([540, 940, 1.35], t, "breu", { ...TREVA19, treva: 0.5, semCidade: 1 }) + cam(c, clarao(540, 900, 560, 0.7) + sold(1, 220, 1235, 2.2, t, { pose: "oferece", cara: "triste", olhar: 0.7, cima: -0.5 }) + sold(3, 880, 1235, 2.1, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7, cima: -0.4 }) + g(545, lerp(800, 905, u) - 90 * v, 1.05, esponja2()) + g(545, 1235, 1.35, talha19) + vezes(3, (i) => { const q = cl((t - 2 - i * 0.25) / 0.45); return q <= 0 || q >= 1 ? "" : `<circle cx="${525 + i * 20}" cy="${n1(lerp(860, 920, q))}" r="7" fill="#6b2436"/>`; }));
  }, { tr: "funde", som: [[0.9, "agua"]] }),
  J19(22, 29, "prenderam a esponja num ramo de hissopo", (t, d) => {
    const u = ease(t / (d * 0.6)), c = zoom2(t, d, 1.02, 1.1);
    return calvario([540, 900, 1.4], t, "breu", { ...TREVA19, treva: 0.45, semCidade: 1 }) + cam(c, clarao(600, 700, 560, 0.7) + g(655, 1190, 1.05, hissopo19(500, 0)) + g(655, lerp(500, 655, u), 1.25, esponja2()) + op(cl((t - d * 0.55) / 0.3), `<path d="M641 716 L669 722 M641 728 L669 734 M641 740 L669 746" stroke="#5a4632" stroke-width="7" fill="none" stroke-linecap="round"/>`) + sold(1, 345, 1300, 2.6, t, { pose: "leva", cara: "triste", olhar: 0.7, cima: 0.5 }));
  }, { tr: "funde" }),
  J19(22, 29, "e a levaram até a boca de Jesus.", (t, d) => {
    const u = ease(t / (d * 0.85)), c = [540, 760, lerp(1.02, 1.08, t / d)];
    return calvario(c, t, "breu", { ...TREVA19, treva: 0.65 }) + cam(c, cruz2(540, 1000, 1.1, t, { ...NOITE19, cabeca: lerp(4, 9, u) }) + vulto(sold(1, 850, 1160, 1.35, t, { dir: -1, pose: "ergue", cima: 0.7 }) + P("mulher", 150, 1165, 1.1, t, { pose: "ora", k: 3 }) + P("homem2", 300, 1170, 1.1, t, { pose: "noPeito", k: 5 }), "#0e1026") + g(840, 845, 0.72, hissopo19(470), lerp(10, -38, u)));
  }, { tr: "funde", som: [[0.4, "vento"]] }),

  JA19(23, 30, "Depois de tomar o vinagre,", MORTE, { tr: "funde", pausa: 0.6 }),
  JA19(24, 30, "Jesus disse: “Tudo está cumprido.”", MORTE, { tr: "funde", pausa: 1.6, som: [[0.5, "coro"]] }),
  J19(25, 30, "E, inclinando a cabeça,", (t, d) => expira19(t, d, 0), { tr: "funde", pausa: 0.3 }),
  J19(25, 30, "entregou o espírito.", (t, d) => expira19(t, d, 1), { tr: undefined, pausa: 0.05 }),
  { f: "m19s", ref: "Jo 19,30", t: "", mudo: 5, limpo: 1, d: (t, d) => expira19(t, d, 2) },

  J19(26, 31, "Era o dia da preparação, e aquele sábado era muito solene.", (t, d) => {
    const c = zoom2(t, d, 1.02, 1.09);
    return viela(c, t, "tarde") + multiplica("#7a6a9a", 0.4) + cam(c, clarao(540, 800, 560, 0.45) + chefe(1, 230, 1235, 2.15, t, { pose: "queixo", cara: "serio", olhar: 0.5, cima: 0.7 }) + chefe(0, 540, 1250, 2.3, t, { pose: "maos", cara: "serio", olhar: 0.3, cima: 0.8 }) + chefe(3, 860, 1235, 2.15, t, { dir: -1, pose: "noPeito", cara: "triste", olhar: 0.3, cima: -0.6 }));
  }, { tr: "funde" }),
  J19(26, 31, "Os judeus não queriam que os corpos ficassem na cruz no sábado.", (t, d) => {
    const c = [540, 780, lerp(1.08, 1, ease(t / d))];
    return calvario(c, t, "tarde", { luz: [540, lerp(700, 860, t / d), 900] }) + multiplica("#8a7ab8", 0.3) + cam(c, clarao(540, 640, 560, 0.55) + tres2(540, 990, 0.9, 0, { ...parado19, ladroes: { quieto: 1 } }) + vulto(P("maria", 330, 1185, 0.95, t, { pose: "ora", inclina: 8, roupa: { aureola: 0 } }) + P("evangelista", 750, 1190, 1, t, { dir: -1, pose: "noPeito", inclina: 8, roupa: { aureola: 0 } }), "#3a2438"));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  J19(26, 31, "Por isso pediram a Pilatos", (t, d) => {
    const c = zoom2(t, d, 1.02, 1.09);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 940, 640, 0.75) + P("mulher", 300, 1190, 2, t, { pose: "ora", cara: "reza", olhar: 0.5, cima: -0.3, k: 2 }) + P("menina", 520, 1190, 1.7, t, { pose: "maos", cara: "sereno", olhar: -0.3, cima: 0.4, k: 3 }) + P("idoso", 800, 1190, 1.95, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.6, k: 4 }) + P("menino", 985, 1190, 1.7, t, { dir: -1, pose: "ora", cara: "sereno", olhar: 0.6, k: 5 }) + `<path d="M-300 1090 H1400 V2000 H-300Z" fill="#f1e6d2"/><path d="M-300 1090 H1400 V1108 H-300Z" fill="#fffaf0"/>` + g(420, 1096, 1.7, vela15(t)) + g(650, 1096, 1.7, vela15(t + 1)));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  J19(26, 31, "que mandasse quebrar as pernas dos crucificados", (t, d) => {
    const c = zoom2(t, d, 1.03, 1.1);
    return sala(c, t, "tarde", { vista: "tarde" }) + cam(c, chefe(3, 30, 1215, 1.95, t, { pose: "maos", olhar: 0.7 }) + chefe(1, 290, 1225, 2.15, t, { pose: "peito", fala: 1, cara: "serio", olhar: 0.7 }) + clarao(790, 860, 420, 0.5) + pilatosSentado(790, 1130, 2.1, t, { dir: -1, pose: [[0, "maos"], [1.2, "queixo"]], cara: "triste", olhar: 0.7 }));
  }, { tr: "funde" }),
  J19(26, 31, "e tirá-los dali.", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.1, t / d)];
    return calvario(c, t, "tarde", { luz: [540, 620, 850], semCidade: 1 }) + multiplica("#8a7ab8", 0.35) + cam(c, clarao(540, 560, 560, 0.6) + cruz2(540, 985, 1, 0, parado19) + g(690, 1010, 1.05, escada(500), -7) + maria2(230, 1225, 1.6, t, { pose: "ora", olhar: 0.6, cima: 0.8 }) + joao2(900, 1230, 1.65, t, { dir: -1, pose: "noPeito", olhar: 0.5, cima: 0.8 }));
  }, { tr: "funde" }),
  J19(27, 32, "Então os soldados vieram", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.08, t / d)], x = lerp(1180, 900, ease(t / d));
    return calvario(c, t, "tarde", { luz: [440, 560, 850], semCidade: 1 }) + multiplica("#8a7ab8", 0.3) + cam(c, cruz2(330, 960, 0.8, 0, parado19) + sold(1, x, 1220, 1.9, t, { dir: -1, anda: "anda", cara: "serio", olhar: 0.5, cima: 0.3 }) + sold(3, x + 290, 1225, 1.9, t, { dir: -1, anda: "anda", cara: "serio", olhar: 0.5 }) + sold(0, x - 270, 1230, 1.9, t, { dir: -1, anda: "anda", cara: "triste", olhar: 0.4, cima: 0.4 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.9, "passos"]] }),
  J19(27, 32, "e quebraram as pernas do primeiro,", (t, d) => {
    const c = zoom2(t, d, 1.03, 1.1), u = ease(t / 0.9);
    return calvario([540, 900, 1.35], t, "tarde", { luz: [540, 440, 800], semCidade: 1 }) + multiplica("#7a6aa8", 0.45) + cam(c, clarao(540, 820, 620, 0.55) + dama(0, 120, 1235, 2, t, { cara: "triste", pose: "ora", olhar: -0.2, cima: -0.6, inclina: 8 }) + maria2(430, 1240, 2.25, t, { pose: "abraca", olhar: lerp(-0.3, 0.6, u), cima: -0.7, inclina: 9 * u }) + joao2(690, 1245, 2.3, t, { dir: -1, pose: "abraca", olhar: 0.6, cima: -0.6, inclina: 8 * u }) + dama(1, 990, 1235, 2, t, { dir: -1, cara: "triste", pose: "noPeito", olhar: 0.2, cima: -0.6, inclina: 6 }));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  J19(27, 32, "e depois as do outro que tinha sido crucificado com Jesus.", (t, d) => {
    const c = [540, 780, lerp(1, 1.07, t / d)];
    return calvario(c, t, "tarde", { luz: [540, 560, 1000] }) + multiplica("#8a7ab8", 0.3) + cam(c, clarao(540, 600, 640, 0.75) + tres2(540, 1000, 0.95, 0, { ...parado19, ladroes: { quieto: 1 } })) + poeira(t, 16);
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  JA19(28, 33, "Mas, quando chegaram a Jesus,", MORTE, { tr: "funde", som: [[0.1, "passos"]] }),
  JA19(28, 33, "viram que ele já estava morto.", MORTE, { tr: "funde" }),
  JA19(28, 33, "Por isso não quebraram as pernas dele.", MORTE, { tr: "funde", pausa: 0.8 }),
  JA19(29, 34, "Mas um dos soldados abriu o lado de Jesus com uma lança,", MORTE, { tr: "funde", som: [[0.6, "vento"]] }),
  JA19(29, 34, "e imediatamente saiu sangue e água.", MORTE, { tr: "luz", pausa: 1.6, som: [[0.4, "coro"]] }),

  J19(30, 35, "Quem viu isso deu testemunho,", (t, d) => {
    const u = ease(t / d);
    return calvario([420, 740, 1.4], t, "tarde", { luz: [820, 420, 900], semCidade: 1 }) + clarao(820, 520, 560, 0.6) + cruz2(VISTA[0] ? 1010 : 880, 960, 0.72, 0, parado19) + joao2(400, 1480, lerp(2.9, 3.05, u), t, { pose: "noPeito", lagrima: 1, olhar: 0.7, cima: [[0, 0.8], [d * 0.8, 0.4]] });
  }, { tr: "funde" }),
  J19(30, 35, "e o seu testemunho é verdadeiro.", (t, d) => {
    const c = zoom2(t, d, 1.02, 1.1);
    return casaDentro(c, t) + cam(c, clarao(560, 900, 620, 0.7) + joao2(250, 1230, 2.3, t, { pose: "leva", cara: "sereno", fala: 1, olhar: 0.6 }) + [["mulher", 640, 1.95], ["homem", 860, 2.05], ["menino", 1010, 1.65], ["idosa", 1200, 1.9]].map(([q, x, s], i) => P(q, x, 1230 + (i % 2) * 14, s, t, { k: i * 2 + 1, dir: -1, cara: "sereno", pose: i % 2 ? "noPeito" : "ora", olhar: 0.7, cima: 0.1 })).join(""));
  }, { tr: "luz" }),
  J19(30, 35, "Ele sabe que diz a verdade,", (t, d) => casaDentro([640, 730, 1.4], t) + clarao(540, 760, 700, 0.75) + joao2(540, 1480, lerp(2.95, 3.05, ease(t / d)), t, { pose: "noPeito", cara: "sereno", fala: 1, olhar: [[0, 0.4], [0.7, 0]], cima: 0.1 })),
  J19(30, 35, "para que vós também creiais.", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.08, 1, u)];
    return colinas(c, t, "ouro") + cam(c, clarao(540, 620, 900, 0.9) + raios(540, 560, 1100, t, 28, 0.3 * u) + g(540, 1000, 0.9, `<rect x="-15" y="-640" width="30" height="640" rx="6" fill="#8a5a34"/><rect x="-170" y="-500" width="340" height="30" rx="6" fill="#9a683e"/>`) + GENTE19.map(([q], i) => { const l = i % 2 ? 1 : -1, k = Math.floor(i / 2); return P(q, 540 + l * (135 + k * 215), 1235 - (k % 2) * 34, 1.75, t, { k: i * 1.7 + 1, dir: -l, cara: i % 3 ? "sereno" : "feliz", pose: i % 3 ? "ora" : "noPeito", olhar: 0.4, cima: 0.8 }); }).join(""));
  }, { tr: "luz", som: [[0.3, "coro"]] }),

  JA19(31, 36, "Tudo isso aconteceu", MORTE, { tr: "funde" }),
  JA19(31, 36, "para se cumprir esta palavra da Escritura:", MORTE, { tr: "funde" }),
  JA19(31, 36, "“Não quebrareis nenhum dos seus ossos.”", MORTE, { tr: "luz", som: [[0.3, "coro"]] }),
  JA19(32, 37, "E outra passagem da Escritura diz ainda:", MORTE, { tr: "funde" }),
  JA19(32, 37, "“Eles verão aquele a quem traspassaram.”", MORTE, { tr: "luz", som: [[0.3, "coro"]] }),
];
