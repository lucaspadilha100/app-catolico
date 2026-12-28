// inclui: sabado-pecas.js
// a morada dos mortos: os justos esperam no escuro e a luz desce até eles
const JUSTOS = [["idoso", 250, 1235, 1.85, { tunica: "#b79f7c", manto: "#7d6a4f", calvo: 0, longo: 1, pele: 1 }], ["idosa", 60, 1225, 1.75, { tunica: "#b9a68e", manto: "#8a6f5f", veu: "#d9ccb8", pele: 1 }], ["moises", 830, 1235, 1.9, {}], ["rei", 1010, 1225, 1.8, { tunica: "#4a6aa6", manto: "#8f2f3f", pele: 0, cabelo: "#7a4322", longo: 1 }], ["joao", 1190, 1235, 1.8, {}], ["simeao", -130, 1235, 1.8, {}], ["mulher", -310, 1220, 1.65, { tunica: "#a99a86", manto: "#6f6a80", veu: "#c9bfae" }], ["homem2", 1370, 1225, 1.7, { tunica: "#8f8a78", manto: "#6a6f86" }]];
const fundura = (c, t, u) => ret("#0c0d22") + cam(c, `<path d="M-900 -500 H2000 V2400 H-900Z" fill="#171833"/><path d="M-900 -500 H330 Q260 200 20 520 Q-300 860 -900 940Z M2000 -500 H750 Q820 200 1060 520 Q1380 860 2000 940Z" fill="#23244a"/>${vezes(14, (i) => `<path d="M${n1(-420 + sem(i) * 520 + (i % 2) * 1180)} ${n1(230 + sem(i + 9) * 560)} q50 -30 110 0" stroke="#34356a" stroke-width="14" fill="none" stroke-linecap="round"/>`)}`, 0.7) + `<g opacity="${cl(u).toFixed(2)}">` + feixe(540, -250, 540, lerp(500, 1320, cl(u)), 100, lerp(160, 620, cl(u)), 0.75) + clarao(540, 220, 760, 0.9) + `</g>` + cam(c, `<path d="M-900 1160 Q540 1110 2000 1160 V2400 H-900Z" fill="#1d1e3e"/>`);
const esperam = (t, u, f = () => ({})) => { const gente = (q) => JUSTOS.map(([n, x, y, s, r], i) => P(n, x, y, s, t, { k: i * 1.7, dir: x < 540 ? 1 : -1, pose: "ora", cara: "triste", olhar: 0.6, cima: -0.4, roupa: r, ...f(i, x) })).join(""); return gente() + op(0.68 * (1 - u), vulto(gente(), "#14152f")); };
const dentroS = (c, t, luz, extra = "") => dentro(c, t, { semPanos: 1, luz: 0 }) + cam(c, `<path d="M-900 480 H-46 V1160 H-900Z" fill="#6f5f78"/><path d="M-430 1150 V680 Q-420 480 -240 480 Q-60 480 -50 680 V1150" fill="#5a4c66" stroke="#4a3f58" stroke-width="22"/>`, 0.8) + multiplica("#5a5296", 0.62) + cam(c, clarao(920, 930, 360 + 420 * luz, 0.45 + 0.5 * luz) + g(920, 960, 1.55, envolto()) + extra);

const planos = [
  Q(35, "1Pd 3,18", "Porque também Cristo morreu uma vez pelos nossos pecados,", profecia("pedro", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return [cam(c, monte(1010, 40, 1.2, "#cfc0a0") + g(-120, 1120, 0.8, cidade15("#b8a27a", "#a8926a")) + `<path d="M-900 1130 Q540 1000 2000 1130 V1600 H-900Z" fill="#a8926a"/>` + [["mulher", 160, 1150, 1.15], ["homem", 300, 1140, 1.2], ["idoso", 790, 1140, 1.2], ["menina", 930, 1150, 1.2]].map(([q, x, y, s], i) => P(q, x, y, s, t, { k: i, dir: x < 540 ? 1 : -1, ajoelha: 1, pose: "ora", cara: "reza", inclina: 6 })).join("")), cam(c, clarao(540, 700, 480, 0.85) + raios(540, 690, 620, t, 24, 0.4) + `<path d="M522 500 H558 V600 H650 V636 H558 V1050 H522 V636 H430 V600 H522Z" fill="${OURO}"/>`)];
  }, { abre: 1 }), { tr: "funde", som: [[0.3, "vento"], [0.9, "coro"]] }),
  Q(35, "1Pd 3,18", "o justo pelos injustos, para nos oferecer a Deus.", (t, d) => {
    const c = zum(t, d, 1, 1.07), u = ease(t / 1.2);
    return cam(c, ceu("madrugada"), 0.06) + op(0.7, cam(c, estrelas(t, 70, 700), 0.1)) + feixe(540, -250, 540, 1200, 160, 560, 0.7 * u) + clarao(540, 120, 760, u) + cam(c, monte(1010, 40, 1.2, "#6a5a8a"), 0.4) + cam(c, `<path d="M-900 1140 Q540 1080 2000 1140 V2400 H-900Z" fill="#544c78"/>` + clarao(540, 860, 560, 0.9) + J(540, 1160, 2.1, t, { pose: [[0, "acolhe"], [1, "abre"]], cara: "sereno", cima: 0.7 }) + [["homem2", 90, 1235, 1.7], ["mulher", 270, 1255, 1.75], ["idoso", 830, 1255, 1.75], ["menino", 990, 1260, 1.8], ["mulher2", -120, 1225, 1.65], ["pastor", 1190, 1230, 1.7]].map(([q, x, y, s], i) => P(q, x, y, s, t, { k: i, dir: x < 540 ? 1 : -1, ajoelha: 1, pose: "ora", cara: i % 2 ? "triste" : "sereno", olhar: 0.8, cima: 0.5 })).join(""));
  }, { tr: "funde" }),
  Q(35, "1Pd 3,18", "Foi morto na carne, mas ressuscitado pelo espírito.", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, 900), u = ease((t - d * 0.3) / (d * 0.45));
    return horto(c, t, "madrugada", { tumulo: [560, 1165, 1.55, 0, 0], semCruz: 0, flor: 0.7 }) + noiteFunda(0.55 - 0.15 * u) + cam(c, fresta(560, 1165, 1.55, u, t) + vaga(t, 560, 1000, u));
  }, { tr: "funde", som: [[0.3, "vento"], [2, "coro"]] }),
  Q(38, "1Pd 3,19", "Nesse espírito, ele também foi pregar", (t, d) => {
    const u = ease(t / (d * 0.95)), c = [540, lerp(700, 800, u), 1.03];
    return fundura(c, t, u) + clarao(540, lerp(200, 760, u), 420, 0.95) + estrelinha(540, lerp(200, 760, u), 2.6, t * 20) + poeira(t, 20, "#ffe9ae");
  }, { tr: "sobe", som: [[0.3, "vento"]] }),
  Q(38, "1Pd 3,19", "aos espíritos que estavam na prisão.", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1.06, 1);
    return fundura(c, t, 0.5 + 0.5 * u) + cam(c, esperam(t, u, (i) => ({ cima: [[0, -0.6], [0.6 + (i % 4) * 0.2, 0.6]], cara: [[0, "triste"], [0.8 + (i % 4) * 0.2, "feliz"]], pose: [[0, "ora"], [1 + (i % 3) * 0.2, i % 2 ? "ora" : "ergue"]] })) + figura(540, lerp(960, 1060, u), 1.45, t)) + poeira(t, 20, "#ffe9ae");
  }, { som: [[0.5, "coro"]] }),
  Q(40, "Sl 15(16),9", "Por isso o meu coração se alegrou,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return noiteAntiga(c, t, { estrela: [830, 380] }) + cam(c, clarao(500, 900, 600, 0.65) + g(-190, 1290, 1.7, ovelha(t)) + g(1210, 1300, 1.8, ovelha(t, 2)) + autor("davi", 500, 1390, 2.8, t, { pose: "carrega", cara: "feliz", olhar: 0.3, cima: 0.4 }) + g(595, 1132, 2.4, harpa(1)) + `<circle cx="${n1(660 + 26 * S(t * 3))}" cy="${n1(1120 + 34 * C(t * 3))}" r="42" fill="${PELE[0]}"/>`);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q(40, "Sl 15(16),9", "e a minha língua cantou de alegria;", (t, d) => {
    const c = zum(t, d, 1, 1.05), u = ease(t / d);
    return noiteAntiga([540, 760, 1.2], t, { semArvore: 1 }) + clarao(540, 1050, 900, 0.6 * u) + cam(c, clarao(540, 800, 680, 0.6) + autor("davi", 540, 1500, 3.25, t, { pose: "noPeito", cara: "riso", fala: 1, olhar: S(t) * 0.4, cima: 0.7 }));
  }),
  Q(40, "Sl 15(16),9", "e até a minha carne", (t, d) => dentroS(zum(t, d, 1, 1.06, 760, 880), t, 0.15), { tr: "funde", som: [[0.4, "vento"]] }),
  Q(40, "Sl 15(16),9", "repousará na esperança,", (t, d) => {
    const u = ease(t / d);
    return dentroS([lerp(790, 860, u), 880, lerp(1.1, 1.22, u)], t, 0.2 + 0.35 * u, vezes(5, (i) => estrelinha(700 + i * 110, 850 - ((t * 40 + i * 50) % 190), 0.8, t * 30, 0.5 + 0.4 * S(t * 2 + i))));
  }),
  Q(44, "Sl 15(16),10", "porque não deixarás a minha alma no inferno,", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.1, 540, 830);
    return fundura(c, t, 1) + cam(c, figura(540, 1120, 1.95, t, { pose: [[0, "acolhe"], [0.8, "abre"]] }) + JUSTOS.map(([n, x, y, s, r], i) => { const e = x < 540 ? 1 : -1; return P(n, x + e * 60 * u, y + 20, s * 1.08, t, { k: i, dir: e, pose: i % 2 ? "ora" : "oferece", cara: "feliz", olhar: 0.8, cima: 0.5, roupa: r }); }).join("")) + poeira(t, 28, "#ffe9ae");
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  Q(44, "Sl 15(16),10", "nem permitirás que o teu Santo experimente a corrupção.", (t, d) => {
    const u = ease(t / d);
    return dentroS(zum(t, d, 1.08, 1, 800, 880), t, 0.45 + 0.4 * u, raios(920, 930, 700 * u, t, 22, 0.35 * u) + vezes(4, (i) => { const x = 560 + i * 240, q = pop(t, 0.4 + i * 0.25, 0.7); return q <= 0 ? "" : g(x, 1190, 1.1 * q, `<path d="M0 0 Q6 -60 0 -118" stroke="#7fa86a" stroke-width="9" fill="none"/><path d="M0 -34 q34 -30 50 -8 q-22 22 -50 8Z" fill="#8fb878"/><path d="M0 -112 Q-46 -128 -36 -176 Q-12 -166 0 -142 Q12 -166 36 -176 Q46 -128 0 -112Z" fill="#fffdf4"/><path d="M0 -114 Q-18 -146 0 -186 Q18 -146 0 -114Z" fill="#f1ead2"/>`); }));
  }, { tr: "funde" }),
  Q(44, "Sl 15(16),10", "Tu me mostraste os caminhos da vida e me encherás de alegria com a tua presença.", (t, d) => {
    const u = ease(t / d), c = [lerp(480, 560, u), 790, lerp(1.08, 1, u)];
    return horto(c, t, "madrugada", { tumulo: [170, 1150, 1.2, 0, 0], semCruz: 1, flor: 0.001, sol: [790, lerp(1080, 900, u)] }) + cam(c, `<path d="M770 1088 Q850 1130 680 1180 Q470 1240 500 1400 Q520 1700 400 2400 H980 Q780 1700 740 1400 Q720 1250 850 1190 Q930 1130 806 1088Z" fill="#fbe3a6"/>` + [[430, 1215], [900, 1225], [330, 1290], [1010, 1300], [260, 1190], [1180, 1240], [-60, 1260], [1330, 1290], [-260, 1230], [1480, 1230]].map(([x, y], i) => g(x, y, 1.15 * pop(t, 0.3 + i * 0.14, 0.6), flor(t, i, ["#fff", "#ffe9b0", "#cfc0ff"][i % 3]))).join("")) + multiplica("#6a6ab0", 0.4 * (1 - u));
  }, { tr: "luz", som: [[0.4, "passaros"]] }),
];
const vaga = (t, x, y, u) => vezes(9, (i) => { const v = (t * 0.22 + i / 9) % 1; return `<circle cx="${n1(x + S(i * 2.3 + t) * 230)}" cy="${n1(y + 120 - 420 * v)}" r="${n1(4 + (i % 3) * 2)}" fill="#fff3c0" opacity="${(0.8 * S(v * PI) * u).toFixed(2)}"/>`; });
