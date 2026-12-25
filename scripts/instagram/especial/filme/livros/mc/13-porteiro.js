// inclui: 13-pecas.js
const SERVOS = [["mulher2", {}], ["homem", {}], ["idoso", { barba: 1 }], ["menina2", {}]];
const servo = (i, x, y, s, t, o = {}) => P(SERVOS[i][0], x, y, s, t, { k: i * 2.3 + 1, ...o, roupa: SERVOS[i][1] });
const cantaro = `<path d="M-30 -120 H30 V-98 Q76 -66 64 -22 Q54 10 0 10 Q-54 10 -64 -22 Q-76 -66 -30 -98Z" fill="#c9663f"/><path d="M-62 -40 Q0 -20 62 -40" stroke="#fff" stroke-opacity=".5" stroke-width="8" fill="none"/>`;
const comLanterna = (t) => g(0, 6, 0.9, lanterna(t, 1));
const luaCheia = (x, y, r = 84) => clarao(x, y, r * 5, 0.5) + `<circle cx="${x}" cy="${y}" r="${r}" fill="#fdf3cf"/><circle cx="${x - 24}" cy="${y - 22}" r="${r * 0.18}" fill="#e6d9a8"/><circle cx="${x + 26}" cy="${y + 20}" r="${r * 0.24}" fill="#e6d9a8"/>`;

const planos = [
  V13(33, 33, "Ficai atentos, vigiai e orai,", (t, d) => {
    const c = [540, 800, lerp(1.04, 1.14, t / d)], q = d / 3;
    return morro(c, t, "noite", { s: 1.1, luz: 0.9 }) + cam(c, clarao(540, 900, 620, 0.9) + ap("tiago", 130, 1215, 1.95, t, { pose: "olheiro", cara: "serio", olhar: S(t * 3) * 0.6 }) + ap("andre", 960, 1215, 1.95, t, { dir: -1, pose: "lampada", cara: "feliz", olhar: 0.5, mao: comLanterna(t) }) + P("jesus", 545, 1205, 2.3, t, { pose: [[0, "peito"], [q * 2, "ora"]], fala: [[0, 1], [d * 0.9, 0]], cara: "feliz", olhar: 0.1 }) + noChao("pedro", 330, 1290, 2, t, { pose: "ora", cara: "reza" }) + noChao("joao", 770, 1290, 2, t, { dir: -1, pose: "ora", cara: "reza" }));
  }, { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  V13(33, 33, "porque não sabeis quando chegará esse tempo.", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.06], [d, 640, 780, 1.1]]);
    return campo(c, t, "madrugada", { atras: clarao(900, 800, 560, 0.7) }) + cam(c, ap("pedro", 300, 1235, 2.2, t, { pose: "olheiro", cara: "surpresa", olhar: [[0, 0.7], [d * 0.6, 0.2]], cima: 0.2 }) + g(540, 1265, 1.5, cabra(t)) + g(560, 1150, 1.1, pomba(t))) + pergunta(850, 500, 190, t, 0.5);
  }, { som: [[0.5, "batida"]] }),
  V13(34, 34, "É como um homem que partiu para longe,", (t, d) => {
    const u = t / d, x = lerp(330, 800, u), c = [lerp(480, 640, u), 800, 1.04];
    return campo(c, t, "dia") + cam(c, g(x - 340, 1200, 1.6, burrico(t, { anda: 1, mantas: ["#d9583c"] })) + g(x - 350, 950, 0.9, trouxa13("#e0a63a"), S(t * 9) * 4) + senhor(x + 20, 1215, 2.1, t, { anda: "anda", pose: "acena", cara: "riso", olhar: [[0, -0.6], [d * 0.6, 0.6]] })) + bando(400 + t * 140, 400, t, 5, "#fff");
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passos"], [1.1, "passos"]] }),
  V13(34, 34, "deixou a sua casa,", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, t / d)];
    return solar(c, t, "dia", { aberta: 0.6 }) + cam(c, servo(0, 250, 1215, 1.75, t, { pose: "acena", cara: "riso", olhar: 0 }) + servo(1, 430, 1230, 1.75, t, { pose: "acena", cara: "feliz", olhar: 0 }) + servo(2, 640, 1230, 1.75, t, { pose: "acena", cara: "feliz", olhar: 0 }) + servo(3, 800, 1240, 1.95, t, { pose: "alegria", cara: "riso", olhar: 0 }) + porteiro(970, 1215, 1.75, t, { pose: "acena", cara: "triste", olhar: 0 }) + g(90, 1270, 1.2, galinha(t, 2)));
  }, { som: [[0.3, "porta"], [0.9, "risada"]] }),
  V13(34, 34, "deu a cada um dos seus servos", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.1], [d, 620, 800, 1.06]]), h = 0.6;
    return solar(c, t, "dia", { aberta: 0.8 }) + cam(c, senhor(250, 1235, 2.2, t, { pose: [[0, "peito"], [0.3, "oferece"]], fala: 1, cara: "riso", olhar: 0.7 }) + servo(0, 570, 1235, 1.95, t, { dir: -1, pose: "lampada", cara: "riso", olhar: 0.7, mao: t > h ? vassoura : "" }) + servo(1, 780, 1215, 1.95, t, { dir: -1, pose: "carrega", cara: "feliz", olhar: 0.7 }) + (t > h + 0.4 ? g(780, 1080, 0.95 * pop(t, h + 0.4, 0.35), cantaro) : "") + servo(3, 980, 1260, 2.1, t, { dir: -1, pose: "ergue", cara: "riso", olhar: 0.7 }) + (t > h + 0.8 ? g(965, 800, 0.62 * pop(t, h + 0.8, 0.35), cesto(vezes(4, (i) => g(-45 + i * 30, -40, 0.6, pao())))) : ""));
  }, { tr: "funde", som: [[0.6, "batida"], [1, "batida"], [1.4, "batida"]] }),
  V13(34, 34, "o trabalho que devia fazer", (t, d) => {
    const c = [540, 800, 1.04], v = S(t * 7);
    return solar(c, t, "dia", { aberta: 0.8 }) + cam(c, servo(0, 230, 1230, 2, t, { pose: "abraco", cara: "riso", olhar: 0.6, tomba: v * 4 }) + g(400 + v * 34, 1100, 1.35, vassoura, -12 - v * 12) + po11(470, 1260, t, 0.2, 7, 0.8, "#fff3d0") + po11(480, 1260, t, 1.1, 7, 0.8, "#fff3d0") + servo(1, lerp(980, 640, t / d), 1200, 1.95, t, { dir: -1, anda: "anda", pose: "ergue", cara: "surpresa", olhar: 0.5 }) + g(lerp(980, 640, t / d), 600, 1.05, cantaro, S(t * 8) * 7) + servo(3, 830 + t * 90, 1280, 2, t, { anda: "corre", pose: "estende", cara: "riso", olhar: 0.7 }) + g(1010 + t * 100, 1290, 1.4, galinha(t * 1.4, 0, { anda: 1 })));
  }, { som: [[0.2, "passos"], [0.9, "risada"]] }),
  V13(34, 34, "e mandou ao porteiro que vigiasse.", (t, d) => {
    const c = [540, 790, lerp(1.06, 1.16, t / d)], h = 0.7;
    return solar(c, t, "tarde") + cam(c, senhor(300, 1235, 2.3, t, { pose: [[0, "peito"], [0.3, "lampada"]], fala: 1, cara: "feliz", olhar: 0.7, mao: t < h ? g(0, 14, 0.9, chave(1, S(t * 6) * 12)) : "" }) + porteiro(780, 1235, 2.25, t, { dir: -1, pose: [[0, "maos"], [h, "lampada"]], cara: [[0, "surpresa"], [h, "riso"]], olhar: 0.7, mao: t < h ? "" : g(0, 14, 1, chave(1, S(t * 6) * 12)) }) + g(1000, 1250, 1.4, pomba(t)));
  }, { tr: "funde", som: [[0.7, "batida"]] }),
  V13(35, 35, "Vigiai, portanto,", (t, d) => morro([540, 760, 1.3], t, "noite", { s: 1.1, x: 860, luz: 0.9 }) + clarao(540, 760, 820, 0.95) + P("jesus", 540, 1470, lerp(3, 3.2, t / d), t, { pose: [[0, "maos"], [0.3, "oferece"]], fala: 1, cara: "feliz", olhar: [[0, -0.4], [d * 0.6, 0.3]] }), { tr: "funde", musica: "sereno" }),
  V13(35, 35, "pois não sabeis quando virá o senhor da casa:", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1], [d, 560, 800, 1.12]]);
    return solar(c, t, "tarde", { luz: 0.6 }) + cam(c, porteiro(560, 1235, 2.15, t, { pose: "olheiro", cara: "feliz", olhar: [[0, -0.7], [d * 0.45, 0.7], [d * 0.9, 0]] }) + g(860, 1270, 1.4, galinha(t, 1)));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V13(35, 35, "se à tarde,", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.1, t / d)];
    return solar(c, t, "tarde", { luz: 0.7, atras: `<circle cx="270" cy="${n1(285 + t * 40)}" r="74" fill="#ffe3a0"/>` + clarao(270, 300, 520, 0.8) }) + cam(c, porteiro(540, 1235, 2.15, t, { pose: "acena", cara: "riso", olhar: -0.4, mao: "" }) + g(830, 1250, 1.5, ovelha(t)));
  }, { som: [[0.2, "passaros"]] }),
  V13(35, 35, "se à meia-noite,", (t, d) => {
    const c = [540, 790, lerp(1.1, 1.04, t / d)], cai = Math.max(0, S(t * 3.4)) * 13;
    return solar(c, t, "noite", { luz: 1, atras: luaCheia(270, 275, 58) }) + cam(c, clarao(560, 960, 420, 0.8) + porteiro(540, 1235, 2.15, t, { pose: "lampada", cara: [[0, "dorme"], [0.95, "surpresa"], [1.3, "feliz"]], olhar: 0.1, cima: t < 0.95 ? -0.8 : 0.3, inclina: t < 0.95 ? cai : 0, mao: comLanterna(t) }) + g(840, 1250, 1.5, ovelha(t * 0.4))) + (t < 0.9 ? roncos(700, 760, t, 2) : "");
  }, { tr: "funde", musica: "noite", som: [[0.9, "batida"]] }),
  V13(35, 35, "se ao cantar do galo,", (t, d) => {
    const c = [540, 780, 1.06], h = 0.45;
    return solar(c, t, "madrugada", { luz: 0.8 }) + cam(c, clarao(560, 960, 380, 0.6) + g(860, 440, 1.15, vira(galo(t, 0, t > h ? 1 : 0))) + vezes(3, (i) => (t > h ? `<path d="M${748 - i * 40} ${340 - i * 14} q-26 46 0 92" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity="${(0.9 - ((t * 3 + i) % 3) * 0.28).toFixed(2)}"/>` : "")) + porteiro(480, 1235 + salto(t, h, 110, 0.45), 2.1, t, { pose: [[0, "maos"], [h, "ergue"]], cara: [[0, "dorme"], [h, "surpresa"]], olhar: 0.4, cima: 0.6 }));
  }, { tr: "funde", som: [[0.45, "batida"], [0.7, "risada"]] }),
  V13(35, 35, "se de manhã,", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return solar(c, t, "ouro", { atras: clarao(810, 420, 700, 1) + raios(810, 420, 900, t, 22, 0.5) + `<circle cx="810" cy="${n1(460 - t * 40)}" r="100" fill="#ffe9b0"/>` }) + cam(c, porteiro(500, 1235, 2.15, t, { pose: "alegria", cara: "riso", olhar: 0.2, cima: 0.4 }) + servo(0, 860, 1225, 1.9, t, { dir: -1, pose: "lampada", cara: "riso", olhar: 0.5, mao: vassoura }) + g(200, 1270, 1.4, galinha(t, 1, { anda: 0 })));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  V13(36, 36, "para que não aconteça que, vindo de repente,", (t, d) => {
    const u = ease(t / d), c = [540, 790, lerp(1.02, 1.1, u)];
    return campo(c, t, "madrugada", { atras: clarao(540, 820, 760, 0.9) + `<circle cx="540" cy="820" r="110" fill="#ffe9b0"/>` }) + cam(c, clarao(540, 900, 460, 0.6) + senhor(540, lerp(1110, 1240, u), lerp(1, 2.15, u), t, { anda: "anda", pose: "lampada", cara: "riso", olhar: 0, mao: g(0, 0, 1, BASTAO) }) + g(lerp(640, 850, u), lerp(1105, 1220, u), lerp(0.7, 1.5, u), burrico(t, { anda: 1, mantas: ["#d9583c"] })));
  }, { tr: "funde", musica: "caminho", som: [[0.2, "passos"], [1, "passos"]] }),
  V13(36, 36, "vos encontre dormindo.", (t, d) => {
    const c = [540, 810, lerp(1.04, 1.14, t / d)];
    return solar(c, t, "madrugada", { luz: 0.5 }) + cam(c, servo(1, 300, 1280, 2.1, t * 0.4, { ajoelha: 1, pose: "abraco", cara: "dorme", tomba: 7, inclina: 9 }) + g(520, 1080, 1.1, vassoura, 14) + servo(2, 800, 1280, 2.1, t * 0.4, { dir: -1, ajoelha: 1, pose: "barriga", cara: "dorme", tomba: 6, inclina: 8 }) + g(305, 806, 1.1, galinha(t * 0.12, 0, { cor: "#d98f5a" })) + g(560, 1290, 1.4, ovelha(t * 0.3))) + roncos(430, 700, t, 3) + roncos(900, 740, t + 0.4, 3);
  }, { som: [[0.4, "risada"]] }),
  V13(37, 37, "O que vos digo, digo a todos:", (t, d) => {
    const c = chaves(t, [[0, 540, 770, 1.14], [d, 540, 800, 1]]);
    return morro(c, t, "ouro", { s: 1.1 }) + raios(540, 760, 1100, t, 26, 0.35) + cam(c, clarao(540, 850, 640, 0.95) + [0, 1, 2, 3, 4, 5].map((i) => nacao(i, [-260, -70, 110, 970, 1150, 1340][i], 1130 + (i % 3) * 14, 1.7, t, { dir: i < 3 ? 1 : -1, pose: "maos", cara: "feliz", olhar: 0.6 })).join("") + P("jesus", 540, 1210, 2.4, t, { pose: [[0, "peito"], [d * 0.45, "abre"]], fala: 1, cara: "riso", olhar: S(t * 2) * 0.5 }) + P("menina", 290, 1280, 2.1, t, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.7 }) + P("menino2", 800, 1280, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.7 }));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  V13(37, 37, "vigiai!”", (t, d) => morro([540, 760, 1.3], t, "madrugada", { s: 1.1, x: 860, luz: 0.8, atras: clarao(300, 760, 700, 0.9) }) + clarao(540, 760, 900, 1) + raios(540, 720, 1300, t, 30, 0.4) + P("jesus", 540, 1470, lerp(3, 3.25, t / d), t, { pose: "lampada", fala: [[0, 1], [0.9, 0]], cara: "riso", olhar: 0, mao: g(0, 0, 0.9, lamparina(t)) }), { tr: "funde", som: [[0.2, "coro"]] }),
];
const trouxa13 = (cor) => `<path d="M-52 10 Q-70 -58 -14 -74 L-30 -104 Q0 -88 26 -108 L16 -74 Q72 -58 52 10Z" fill="${cor}"/><path d="M-18 -74 Q0 -62 18 -74" stroke="#fff" stroke-opacity=".6" stroke-width="8" fill="none"/>`;
