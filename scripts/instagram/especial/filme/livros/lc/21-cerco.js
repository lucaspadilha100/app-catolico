// inclui: 21-pecas.js
const capinha = (t, k) => `<path d="M0 0 Q${n1(S(t * 2 + k) * 6)} -36 0 -64" stroke="#6f7a4a" stroke-width="7" fill="none"/><path d="M-26 -66 Q-20 -104 0 -92 Q20 -104 26 -66 Q0 -46 -26 -66Z" fill="#fff6e6"/><circle cy="-70" r="8" fill="#e6b23c"/>`;
const planos = [
  L21(1, 20, "Quando virdes Jerusalém cercada por um exército,", (t, d) => {
    const u = t / d, c = [540, lerp(720, 780, u), lerp(1.12, 1.02, u)];
    return campo(c, t, "tarde", { cidade: [560, 880, 1.25], semEstrada: 1, semArvore: 1 }) + cam(c, g(0, 1030, 1.1, cerco(t, u + 0.35)), 0.75) + cam(c, encosta("#7a4a3c", 1130) + g(-170, 1170, 2, oliveira(t, 1, OLIVA.tarde)) + g(1290, 1170, 2, oliveira(t, 2, OLIVA.tarde))) + multiplica("#8a6a8a", 0.3);
  }, { tr: "funde", musica: "tenso", som: [[0.3, "vento"]] }),
  L21(1, 20, "sabei que está próxima a sua destruição.", (t, d) => {
    const c = chaves(t, [[0, 620, 780, 1.04], [d, 480, 790, 1.14]]);
    return campo(c, t, "tarde", { cidade: [900, 880, 1], semEstrada: 1, semArvore: 1 }) + multiplica("#8a6a8a", 0.25) + cam(c, clarao(360, 830, 580, 0.95) + P("jesus", 360, 1225, 2.6, t, { pose: "peito", fala: [[0, 1], [d - 0.8, 0]], cara: "triste", olhar: 0.7, cima: 0.1, lagrima: 1 }) + ap("joao", 860, 1235, 2.1, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }));
  }),
  L21(2, 21, "Então os que estiverem na Judeia fujam para os montes;", PRO("então os que estiverem na Judeia fujam para os montes."), { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  L21(2, 21, "os que estiverem dentro da cidade saiam dela;", (t, d) => {
    const u = t / d, c = [540, 790, lerp(1.1, 1.02, u)];
    return porta(c, t, "madrugada", { luzPorta: 0.8 }) + cam(c, clarao(540, 960, 460, 0.7) + [["homem2", 0, { pose: "lampada", mao: g(0, 6, 0.9, lanterna(t, 1)) }], ["mulher", 1, { pose: "carrega" }], ["menino", 2, {}], ["idoso", 3, {}]].map(([n, i, o]) => { const v = cl(u * 1.05 - i * 0.12 + 0.42), l = i % 2 ? 1 : -1; return P(n, 540 + l * v * (170 + i * 60), lerp(1090, 1260, v), lerp(1, n === "menino" ? 2.1 : 2.15, v), t, { dir: l, anda: "anda", cara: "triste", olhar: 0.5, k: i * 2, ...o }); }).reverse().join(""));
  }, { som: [[0.3, "porta"], [0.8, "passos"]] }),
  L21(2, 21, "e os que estiverem nos campos não entrem nela.", PRO("Quem estiver no campo não volte atrás"), { som: [[1.3, "passos"]] }),
  L21(3, 22, "Porque esses são dias de vingança,", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.1, t / d)];
    return nuvemEscura(c, t) + cam(c, g(560, 1010, 1.25, cidade(1, "madrugada")), 0.6) + multiplica("#5f5a86", 0.5) + cam(c, encosta("#4c4a66", 1040)) + chuva(t, 34, 0.3);
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  L21(3, 22, "para que se cumpra tudo o que está escrito.", (t, d) => {
    const c = [540, 770, lerp(1.04, 1.12, t / d)], linhas = vezes(6, (i) => { const u = cl((t - 0.2 - i * 0.32) / 0.4), l = [460, 400, 440, 360, 420, 240][i]; return `<path d="M-230 ${-130 + i * 50} h${l}" stroke="#a5855a" stroke-width="13" stroke-linecap="round"/>` + (u > 0 ? `<path d="M-230 ${-130 + i * 50} h${n1(l * u)}" stroke="#e0961f" stroke-width="13" stroke-linecap="round"/>` : ""); });
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 760, 760, 0.95) + g(540, 780, 1.35, pergaminho(1, 1, linhas)) + g(80, 1130, 1.6, lamparina(t)) + g(1000, 1130, 1.6, lamparina(t + 1)));
  }),
  L21(4, 23, "Ai das que estiverem grávidas", PRO("Ai das mulheres que, naqueles dias, estiverem grávidas"), { tr: "funde", som: [[0.4, "passos"]] }),
  L21(4, 23, "e das que estiverem amamentando naqueles dias!", PRO("ou amamentando!")),
  L21(5, 23, "Porque haverá grande angústia sobre a terra", PRO("ninguém se salvaria;"), { tr: "funde", som: [[0.3, "vento"]] }),
  L21(5, 23, "e ira contra este povo.", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.14, t / d)];
    return vila(c, t, "tarde", { casas: [-560, -240, 1290, 1600] }) + multiplica("#6f668f", 0.45) + cam(c, clarao(540, 960, 540, 0.8) + P("idosa", 150, 1215, 2.05, t, { pose: "ora", cara: "reza", olhar: 0.4 }) + P("idoso", 940, 1215, 2.05, t, { dir: -1, pose: "ora", cara: "reza", olhar: 0.4 }) + P("mulher", 545, 1225, 2.3, t, { pose: "abraco", cara: "triste", olhar: S(t * 1.3) * 0.5, cima: -0.4 }) + P("menina2", 345, 1275, 2, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + P("menino", 745, 1275, 2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 })) + rajada(t, 6);
  }),
  L21(6, 24, "Cairão ao fio da espada", (t, d) => {
    const c = [540, 800, lerp(1.02, 1.12, t / d)];
    return campo(c, t, "tarde", { semArvore: 1, semEstrada: 1 }) + multiplica("#8a6a8a", 0.35) + cam(c, clarao(540, 900, 460, 0.6) + g(560, 1200, 2.1, `<ellipse cy="4" rx="70" ry="10" fill="#000" opacity=".2"/><path d="M-13 0 V-190 H13 V0 L0 10Z" fill="#cfd6e0"/><path d="M2 0 V-190 H13 V0Z" fill="#8f98a8"/><rect x="-52" y="-206" width="104" height="18" rx="8" fill="#8a6a3a"/><rect x="-10" y="-270" width="20" height="66" rx="8" fill="#5a3a22"/><circle cy="-276" r="15" fill="#8a6a3a"/>`, 6) + [[300, 1210, 1.4], [400, 1240, 1.1], [760, 1230, 1.5], [860, 1205, 1.1], [180, 1245, 1.1], [980, 1250, 1.3]].map(([x, y, s], i) => g(x, y, s, capinha(t, i))).join(""));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L21(6, 24, "e serão levados como prisioneiros", (t, d) => {
    const x = lerp(-90, 60, t / d), c = [540, 790, 1.04];
    return cam(c, ceu("tarde"), 0.08) + cam(c, `<circle cx="760" cy="860" r="150" fill="#ffd98a"/>` + clarao(760, 860, 640, 0.9), 0.3) + cam(c, encosta("#8a5040", 1130) + silh("#4a2f3c", ["idoso", "mulher", "menino", "homem", "mulher2", "menina", "homem2", "idosa"].map((n, i) => P(n, x - 520 + i * 235, 1165 + (i % 2) * 12, 1.4, t, { anda: "anda", pose: i % 3 === 1 ? "carrega" : "maos", inclina: 7, k: i * 1.7 })).join(""), 24));
  }, { som: [[0.3, "passos"], [1.1, "passos"]] }),
  L21(6, 24, "para todas as nações,", (t, d) => {
    const u = t / d, c = [540, lerp(820, 760, u), lerp(1.12, 1.02, u)];
    return terra(c, t, "tarde", u * 0.8) + cam(c, `<path d="M540 1240 Q300 1100 -200 1130 M540 1240 Q560 1100 700 1010 M540 1240 Q860 1130 1300 1130 M540 1240 Q420 1100 330 1010" stroke="#ffe3a0" stroke-width="13" stroke-dasharray="4 30" stroke-linecap="round" fill="none" stroke-dashoffset="${n1(-t * 60)}"/>` + [[90, 1130], [370, 1010], [710, 1010], [1000, 1130]].map(([x, y], i) => { const v = cl(u * 1.3); return P(["homem", "mulher", "idoso", "mulher2"][i], lerp(540, x, v), lerp(1250, y + 50, v), lerp(1.6, 1.3, v), t, { dir: x > 540 ? 1 : -1, anda: "anda", cara: "triste", k: i * 2 }); }).join(""));
  }),
  L21(6, 24, "e Jerusalém será pisada pelos gentios,", (t, d) => {
    const u = t / d, c = [540, 790, lerp(1.02, 1.08, u)];
    return porta(c, t, "tarde", { luzPorta: 0.15 }) + multiplica("#7a6a90", 0.35) + cam(c, silh("#33263a", vezes(9, (i) => P("soldado", -420 + i * 215 + u * 80, 1110 + (i % 2) * 12, 1.02, t, { anda: "anda", pose: "lampada", mao: `<path d="M0 -190 V190" stroke="#2c2238" stroke-width="10"/><path d="M-15 -190 L0 -236 L15 -190Z"/>`, k: i * 1.3 })), 25)) + cam(c, op(0.6, clarao(540, 940, 260, 0.6)));
  }, { som: [[0.2, "passos"], [0.9, "passos"], [1.6, "passos"]] }),
  L21(6, 24, "até que se completem os tempos das nações.", (t, d) => {
    const u = ease(t / d), c = [540, lerp(820, 760, u), lerp(1.1, 1.02, u)];
    return campo(c, t, "madrugada", { cidade: [540, 880, 1.2], luz: u, semEstrada: 0, semArvore: 1, atras: clarao(540, lerp(980, 700, u), 900, 1) + raios(540, lerp(980, 700, u), 1300, t, 30, 0.5 * u) + `<circle cx="540" cy="${n1(lerp(1000, 640, u))}" r="120" fill="#ffe9b0"/>` }) + cam(c, clarao(540, 1000, 560, 0.7) + [1, 4, 0, 6, 3, 5].map((k, i) => nacao(k, [30, 240, 440, 640, 850, 1060][i], 1240 + (i % 2) * 26, 1.85, t, { dir: i < 3 ? 1 : -1, pose: ["maos", "peito", "ora", "peito", "maos", "ora"][i], cara: "feliz", olhar: 0.4, cima: 0.4 })).join(""));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
];
