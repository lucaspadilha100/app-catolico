// inclui: 13-pecas.js
const planos = [
  V13(1, 1, "Quando Jesus saía do Templo,", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 540, 640, 1.08], [d, 540, 790, 1.02]]);
    return atrio(c, t) + cam(c, povo(t, 1050, 1080, 1, 0.8, 0.9, LADOS) + [["tiago", 200, 40], ["andre", 880, 40], ["pedro", 340, 110], ["joao", 740, 110]].map(([n, x, y], i) => ap(n, lerp(lerp(540, x, 0.5), x, u), lerp(1100, 1130 + y, u), lerp(1.3, 1.8, u), t, { anda: "anda", cara: i % 2 ? "riso" : "feliz", olhar: x < 540 ? -0.5 : 0.5, cima: 0.5 })).join("") + clarao(540, 900, 420, 0.7) + P("jesus", 540, lerp(1130, 1265, u), lerp(1.45, 2.2, u), t, { anda: "anda", cara: "feliz", olhar: 0 })) + bando(850 - 220 * u, 380, t, 5, "#fff");
  }, { tr: "luz", som: [[0.2, "passos"], [1.1, "passos"]] }),
  V13(1, 1, "um dos seus discípulos lhe disse:", (t, d) => {
    const c = [540, 790, lerp(1.1, 1.18, t / d)];
    return atrio(c, t) + cam(c, clarao(730, 860, 440, 0.6) + ap("tadeu", 90, 1190, 1.8, t, { pose: "maos", cara: "feliz", olhar: 0.5 }) + ap("filipe", 320, 1230, 2.2, t, { pose: [[0, "maos"], [0.4, "apontaAlto"]], fala: [[0, 0], [0.5, 1]], cara: "surpresa", olhar: [[0, 0.6], [0.8, 0.2]], cima: [[0, 0], [0.7, 0.9]] }) + P("jesus", 840, 1225, 2.35, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }));
  }),
  V13(1, 1, "“Olha, Mestre, que pedras", (t, d) => {
    const c = chaves(t, [[0, 420, 820, 1.12], [d, 560, 790, 1.04]]), h = d * 0.5;
    return atrio(c, t) + cam(c, g(860, 1235, 1, `${[[-190, 0, 380], [-190, -196, 380], [-190, -392, 380]].map(([x, y, w], i) => `<rect x="${x}" y="${y - 190}" width="${w}" height="190" rx="16" fill="${["#cfae72", "#dcc088", "#c7a468"][i]}"/><rect x="${x}" y="${y - 40}" width="${w}" height="40" rx="14" fill="#000" opacity=".09"/><rect x="${x + 22}" y="${y - 168}" width="${w - 44}" height="146" rx="10" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="7"/>`).join("")}`) + ap("filipe", 480, 1240, 2.2, t, { pose: [[0, "bate"], [h, "abraco"]], fala: [[0, 1], [d * 0.85, 0]], cara: "riso", olhar: 0.7, cima: 0.3, tomba: 4 * ease((t - h) / 0.4) }) + ap("tadeu", 150, 1230, 1.95, t, { pose: "ergue", cara: "surpresa", cima: 0.9, olhar: 0.7 }) + g(860, 636, 1.1, pomba(t)));
  }, { som: [[0.3, "batida"], [0.7, "batida"]] }),
  V13(1, 1, "e que construções!”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(1040, 700, u), 1.08], pe = DEITADO ? -110 : 0;
    return cam(c, ceu("dia"), 0.08) + nuvens11(c, t, "dia") + clarao(540, 420, 700, 0.7) + cam(c, g(540, 1140, 2.7, fachada(1, "dia")) + lajes("dia") + ap("filipe", 300, 1290 + pe, 1.3, t, { pose: "ergue", cara: "surpresa", cima: 1, olhar: 0.4 }) + ap("tadeu", 510, 1300 + pe, 1.3, t, { pose: "ombros", cara: "surpresa", cima: 1 }) + P("menino", 740, 1300 + pe, 1.5, t, { dir: -1, pose: "alegria", cara: "riso", cima: 1 })) + bando(300 + t * 170, 330, t, 5, "#fff");
  }, { som: [[0.2, "vento"], [0.7, "coro"]] }),
  V13(2, 2, "Jesus lhe respondeu:", (t, d) => atrio([540, 760, 1.35], t) + clarao(560, 760, 700, 0.6) + ap("filipe", 120, 1430, 2.6, t, { pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.3 }) + P("jesus", 610, 1490, lerp(3.05, 3.2, t / d), t, { dir: -1, pose: [[0, "maos"], [0.4, "abraco"]], fala: [[0, 0], [0.4, 1]], cara: "feliz", olhar: 0.5 }), { tr: "funde", musica: "sereno" }),
  V13(2, 2, "“Vês todos esses grandes edifícios?", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.1], [d, 620, 770, 1]]);
    return porta(c, t, "dia") + cam(c, ap("filipe", 710, 1200, 1.95, t, { pose: "maos", cara: "surpresa", olhar: 0.6, cima: 0.7 }) + clarao(330, 860, 460, 0.7) + P("jesus", 340, 1225, 2.3, t, { pose: [[0, "maos"], [0.3, "apontaAlto"]], fala: 1, cara: "feliz", olhar: 0.7, cima: 0.4 })) + bando(620 + t * 130, 420, t, 5, "#fff");
  }),
  V13(2, 2, "Não ficará pedra sobre pedra", (t, d) => {
    const c = [540, 800, lerp(1.02, 1.12, t / d)], gir = S(t * 9) * 1.6 * cl(t / 0.8);
    return morro(c, t, "tarde", { s: 1.1, x: 760 }) + cam(c, clarao(560, 1000, 520, 0.6) + vezes(6, (i) => g(560 + S(t * 7 + i) * i * 3.4 * cl(t / 0.6), 1220 - i * 92, 1, `<rect x="${-120 + i * 9}" y="-88" width="${240 - i * 18}" height="88" rx="22" fill="${["#b5a48a", "#c9b898", "#a8977e"][i % 3]}"/><rect x="${-120 + i * 9}" y="-24" width="${240 - i * 18}" height="24" rx="12" fill="#000" opacity=".12"/>`, gir * i * 0.7)) + P("menino", 250, 1250, 2.2, t, { pose: "ergue", cara: "surpresa", olhar: 0.7, cima: 0.7 }) + P("menina2", 870, 1250, 2.2, t, { dir: -1, pose: "grita", cara: "surpresa", olhar: 0.7, cima: 0.7 }));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V13(2, 2, "que não seja derrubada.”", (t, d) => {
    const c = [540, 800, 1.12], h = 0.25;
    return morro(c, t, "tarde", { s: 1.1, x: 760 }) + cam(c, vezes(6, (i) => { const v = Math.max(0, t - h - (5 - i) * 0.05), l = i % 2 ? 1 : -1, y0 = 1220 - i * 92, y = Math.min(1200 + (i % 3) * 22, y0 + 1100 * v * v), k = cl((y - y0) / Math.max(1, 1200 - y0)); return g(560 + l * (30 + i * 34) * k, i ? y : 1210, 1, `<rect x="${-120 + i * 9}" y="-88" width="${240 - i * 18}" height="88" rx="22" fill="${["#b5a48a", "#c9b898", "#a8977e"][i % 3]}"/><rect x="${-120 + i * 9}" y="-24" width="${240 - i * 18}" height="24" rx="12" fill="#000" opacity=".12"/>`, l * k * 16); }) + po11(560, 1240, t, h + 0.35, 13, 1.7, "#f3dcb8") + P("menino", 150, 1250, 2.2, t, { dir: 1, pose: "cobre8", cara: "surpresa", olhar: 0.7 }) + P("menina2", 960, 1250, 2.2, t, { dir: -1, pose: "grita", cara: "surpresa", olhar: 0.7 }) + (t > 1.2 ? g(560, 1130, 0.2 + 0.9 * pop(t, 1.2, 0.4), flor(t, 1, "#ff9b9b", 1.6)) : ""));
  }, { som: [[0.45, "batida"], [0.65, "batida"], [0.8, "estouro"]] }),
  V13(3, 3, "Estando ele sentado no monte das Oliveiras,", (t, d) => {
    const c = chaves(t, [[0, 700, 700, 1.12], [d, 540, 790, 1.02]]);
    return morro(c, t, "ouro", { s: 1.35, x: 760 }) + cam(c, clarao(330, 880, 480, 0.7) + sentado(330, 1225, 2.35, t, { olhar: 0.6, cima: 0.2 }) + g(770, 1235, 1.4, cabra(t, 0, { come: 1 })) + g(960, 1255, 1, cabra(t, 3))) + bando(900 - t * 130, 400, t, 5, "#fff");
  }, { tr: "luz", som: [[0.3, "vento"], [1, "passaros"]] }),
  V13(3, 3, "em frente do Templo,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(860, 770, u), lerp(1, 1.25, u)];
    return morro(c, t, "ouro", { s: 2, x: 540, y: 960 }) + clarao(540, 620, 700, 0.6) + cam(c, clarao(290, 1000, 420, 0.7) + sentado(290, 1180, 1.6, t, { olhar: 0.7, cima: 0.7 })) + bando(300 + t * 150, 360, t, 5, "#fff");
  }),
  V13(3, 3, "Pedro, Tiago, João e André", (t, d) => {
    const q = d / 4.4, i0 = Math.min(3, Math.floor(t / q)), xs = [150, 405, 675, 930], c = [540, 800, 1.06];
    return morro(c, t, "ouro", { s: 1.1 }) + cam(c, ["pedro", "tiago", "joao", "andre"].map((n, i) => ap(n, xs[i], 1225 + (i % 2) * 16 + salto(t, i * q, 60, 0.34), 2.05, t, { pose: i === i0 ? "acena" : "maos", cara: i === i0 ? "riso" : "feliz", olhar: i === i0 ? 0 : i < i0 ? 0.6 : -0.6 })).join("")) + ["Pedro", "Tiago", "João", "André"].map((n, i) => { const [X] = [540 + (xs[i] - 540) * 1.06]; return t > i * q ? letreiro(n, X, 545, 66, t, i * q, "#fff", 0.02) : ""; }).join("");
  }, { som: [[0.1, "batida"], [0.7, "batida"], [1.3, "batida"], [1.9, "batida"]] }),
  V13(3, 3, "lhe perguntaram em particular:", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.14, t / d)];
    return morro(c, t, "ouro", { s: 1.1 }) + cam(c, clarao(540, 880, 480, 0.7) + sentado(540, 1215, 2.25, t, { olhar: [[0, -0.5], [d * 0.6, 0.5]] }) + noChao("tiago", 90, 1235, 1.85, t) + noChao("andre", 990, 1235, 1.85, t, { dir: -1 }) + noChao("pedro", 270, 1290, 2, t, { pose: "cochicha", fala: 1, cara: "surpresa" }) + noChao("joao", 810, 1290, 2, t, { dir: -1, pose: "queixo", cara: "surpresa" }));
  }, { tr: "funde" }),
  V13(4, 4, "“Dize-nos: quando vão acontecer essas coisas?", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.16], [d, 600, 790, 1.06]]);
    return morro(c, t, "ouro", { s: 1.1, x: 860 }) + cam(c, clarao(860, 880, 440, 0.7) + sentado(860, 1220, 2.3, t, { dir: -1, olhar: 0.6 }) + ap("andre", 50, 1200, 1.9, t, { pose: "peito", cara: "serio", olhar: 0.7 }) + ap("pedro", 380, 1235, 2.25, t, { pose: [[0, "oferece"], [d * 0.45, "maos"]], fala: 1, cara: "surpresa", olhar: 0.7 })) + pergunta(590, 420, 200, t, d * 0.4);
  }, { som: [[1, "batida"]] }),
  V13(4, 4, "E qual será o sinal", (t, d) => {
    const c = [540, 800, lerp(1.06, 1.16, t / d)];
    return morro(c, t, "ouro", { s: 1.1, x: 300 }) + cam(c, ap("tiago", 760, 1220, 2.15, t, { dir: -1, pose: "olheiro", cara: "serio", olhar: [[0, 0.7], [d * 0.6, -0.5]], cima: 0.6 }) + ap("joao", 380, 1235, 2.3, t, { pose: [[0, "maos"], [0.3, "apontaAlto"]], fala: 1, cara: "surpresa", olhar: 0.4, cima: 0.8 })) + bolhaCeu(t);
  }),
  V13(4, 4, "de que todas elas estão para começar a se cumprir?”", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1], [d, 540, 800, 1.16]]);
    return morro(c, t, "tarde", { s: 1.1 }) + cam(c, clarao(540, 880, 520, 0.8) + sentado(540, 1215, 2.3, t, { olhar: [[0, 0.5], [d * 0.5, -0.4], [d, 0]], pose: [[0, "maos"], [d * 0.55, "peito"]] }) + ap("tiago", 60, 1205, 1.8, t, { pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.2 }) + ap("andre", 1020, 1205, 1.8, t, { dir: -1, pose: "ombros", cara: "surpresa", olhar: 0.7 }) + noChao("pedro", 250, 1290, 2, t, { pose: "peito", cara: "surpresa" }) + noChao("joao", 830, 1290, 2, t, { dir: -1, pose: "oferece", fala: 1, cara: "surpresa" })) + pergunta(230, 420, 140, t, 0.4) + pergunta(850, 400, 160, t, 0.9);
  }, { tr: "funde", som: [[0.4, "batida"], [0.9, "batida"]] }),
];
const bolhaCeu = (t) => vezes(3, (i) => estrelinha(300 + i * 240, 380 + (i % 2) * 90, (1.6 + 0.5 * S(t * 4 + i)) * pop(t, 0.3 + i * 0.25, 0.4), t * 40 + i * 30, 1));
