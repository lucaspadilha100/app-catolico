// inclui: 9-pecas.js

const planos = [
  V9(1, 13, "Levaram aos fariseus", (t, d) => {
    const x = lerp(250, 560, t / d), c = [lerp(480, 590, t / d), 790, 1.05];
    return rua9(c, t) + cam(c, g(980, 1180, 1.7, vira(burrico(t, { mantas: ["#d9583c"] }))) + cre("avo", x + 270, 1200, 2.1, t, { anda: "anda", pose: "puxaMao", cara: "serio", olhar: 0.5 }) + ele(x, 1210, 2.2, t, { anda: "anda", pose: "segueMao", cara: [[0, "riso"], [0.9, "surpresa"]], olhar: [[0, -0.7], [0.9, 0.9]], cima: [[0, 0.6], [0.9, 0]] }) + G(t, [["ze", x - 270, 1200, 2.05, { anda: "anda", dir: 1 }], ["rute", x - 470, 1205, 2, { anda: "anda", dir: 1 }], ["menino", x - 130, 1275, 1.8, { anda: "corre", dir: 1, cara: "riso" }]]));
  }, { tr: "desliza", musica: "caminho", som: [[0.1, "passos"], [0.6, "passos"]] }),
  V9(1, 13, "o homem que tinha sido cego.", (t, d) => {
    const c = [540, 780, lerp(1.12, 1, ease(t / d))];
    return conselho(c, t) + clarao(540, 760, 700, 0.6) + cam(c, fila(t, [[2, 60, 1180, 2.1], [0, -170, 1200, 2.1], [3, 1020, 1180, 2.1], [1, 1250, 1200, 2.1]]) + ele(540, 1220, 2.4, t, { pose: "ombros", cara: "surpresa", olhar: [[0, -0.9], [d * 0.4, 0.9]], cima: 0.9 }));
  }, { tr: "funde", som: [[0.3, "porta"]] }),
  V9(2, 14, "Era sábado o dia", (t, d) => {
    const u = t / d, c = [540, lerp(760, 800, u), lerp(1.1, 1.02, u)];
    return rua9(c, t, "tarde", { luz: 1 }) + cam(c, g(200, 1215, 1.9, burrico(t * 0.4, { mantas: ["#7a5a8a"] })) + `<path d="M820 1220 L880 920 M940 1220 L880 920" stroke="#7d5230" stroke-width="18" stroke-linecap="round"/><path d="M860 930 Q880 860 940 850" stroke="#9aa2ad" stroke-width="20" fill="none" stroke-linecap="round"/>` + g(700, 1235, 1.6, gato(t, 0, { dorme: 1 })) + g(1080, 1230, 1.4, jarrao9()) + g(-190, 1235, 1.5, jarrao9()) + g(-330, 1235, 1.2, jarrao9()) + G(t, [["avozinha", 1290, 1205, 1.9, { pose: "ora", cara: "reza" }]])) + clarao(700, 1000, 500, 0.4);
  }, { tr: "funde", musica: "sereno", som: [[0.3, "vento"]] }),
  V9(2, 14, "em que Jesus fez a lama", (t, d) => {
    const c = zum(t, d, 1.05, 1.14, 540, 850);
    return rua9(c, t, "ouro") + cam(c, muroDaRua(760, 1130, 900, 230) + clarao(470, 900, 560, 0.7) + eleSentado(860, 1230, 2, t, { dir: -1, pose: "maos", cara: "reza", cima: 0.2 }) + baixo("jesus", 360, 1225, 2.5, t, { pose: "amassa", cara: "feliz", olhar: 0.6, cima: -0.8, tomba: 6 }, 60) + lama(610, 1262, 1.2 + S(t * 6) * 0.06) + ap("joao", 20, 1200, 1.95, t, { cara: "surpresa", olhar: 0.7 }) + ap("pedro", -190, 1210, 1.95, t, { olhar: 0.7 }));
  }, { som: [[0.3, "agua"]] }),
  V9(2, 14, "e abriu os olhos do cego.", (t, d) => {
    const z = 4.6, u = ease((t - 0.45) / 0.5);
    return siloe([540, 700, 1.3], t, "ouro") + clarao(540, 720, 900 * (0.5 + u * 0.6), 1) + raios(540, 720, 1300 * u, t, 24, 0.35) + ele(540, 760 + 212 * z, z, t, { pose: "soltos", cara: [[0, "reza"], [0.5, "surpresa"], [1.2, "riso"]], olhar: [[0, 0], [1, -0.6], [1.5, 0.6]], cima: [[0, 0], [0.6, 0.5]] }) + olhosComLama(540, 760 + 212 * z, z, 1 - cl(t / 0.45), 1) + respingos(540, 640, t, 0, 12, 420);
  }, { tr: "luz", som: [[0, "agua"], [0.6, "coro"]] }),
  V9(3, 15, "Os fariseus também perguntaram ao homem", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return conselho(c, t) + cam(c, ele(700, 1210, 2.35, t, { dir: -1, pose: "soltos", cara: "feliz", olhar: 0.6 }) + fila(t, [[1, 330, 1205, 2.4, { fala: 1, pose: "oferece" }], [2, 80, 1190, 2.25, { pose: "queixo" }], [3, -160, 1205, 2.2, { pose: "cruzados" }], [0, 980, 1200, 2.2, { pose: "queixo" }]]) + G(t, [["ze", 1230, 1205, 2.05, {}]]));
  }, { tr: "desliza", musica: "caminho" }),
  V9(3, 15, "como ele tinha começado a ver.", (t, d) => {
    const a = S(t * 3.6), c = zum(t, d, 1.05, 1.12, 540, 790);
    return conselho([540, 760, 1.35], t) + cam(c, ele(740, 1450, 3, t, { dir: -1, pose: "soltos", cara: "riso", olhar: 0.2 - a * 0.8, inclina: a * 5 }) + ch(1, 270, 1450, 2.9, t, { pose: "umAnda", cara: "surpresa", olhar: 0.7 }) + fila(t, [[3, 1130, 1440, 2.7, { pose: "queixo", cara: "surpresa" }], [2, -170, 1440, 2.7, { pose: "queixo" }], [0, 1400, 1440, 2.6, {}]]));
  }),
  V9(4, 15, "Ele lhes disse: “Jesus pôs lama nos meus olhos,", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return conselho(c, t) + clarao(540, 760, 620, 0.5) + cam(c, fila(t, [[2, 130, 1180, 2.15], [1, -110, 1195, 2.1], [3, 960, 1180, 2.15, { cara: "surpresa" }], [0, 1200, 1195, 2.1]]) + ele(540, 1220, 2.5, t, { pose: "apontaOlhos", fala: 1, cara: "riso", olhar: S(t * 3) * 0.7 }));
  }),
  V9(4, 15, "eu me lavei", (t, d) => {
    const c = zum(t, d, 1.08, 1.18, 540, 880);
    return siloe(c, t, "dia") + cam(c, clarao(540, 900, 460, 0.6) + baixo("homem2", 540, 1240, 2.6, t, { k: 2.2, pose: "lavaRosto", cara: "reza", cima: -0.5, tomba: 6 * S(t * 4), roupa: ELE }, 64) + respingos(540, 850, t, 0, 18, 330) + g(860, 1172, 1.4, vira(pomba(t))) + g(250, 1172, 1.3, pomba(t, 2)));
  }, { tr: "luz", som: [[0.1, "agua"], [0.6, "agua"]] }),
  V9(4, 15, "e agora vejo.”", (t, d) => {
    const u = ease((t - 0.2) / 0.4), c = [540, 780, 1.04];
    return conselho([540, 760, 1.35], t) + cam(c, ch(3, 760, 1450, 2.95, t, { dir: -1, pose: "soltos", cara: "surpresa", olhar: 0.5, inclina: -8 * u }) + ele(lerp(230, 370, u), 1455, 3.05, t, { pose: "peito", fala: 1, cara: "riso", olhar: 0.6, inclina: 8 * u }) + fila(t, [[1, 1150, 1440, 2.7, { cara: "surpresa" }], [2, 1400, 1440, 2.6, {}], [0, -170, 1440, 2.7, { cara: "surpresa" }]]));
  }, { tr: "funde", som: [[0.4, "risada"]] }),
  V9(5, 16, "Por isso, alguns fariseus diziam:", (t, d) => {
    const c = zum(t, d, 1.04, 1.1);
    return portico(c, t, "dia") + cam(c, fila(t, [[2, 540, 1200, 2.4, { fala: 1, pose: "cochicha", cara: "serio", dir: 1 }], [1, 800, 1190, 2.3, { pose: "queixo" }], [4, 270, 1190, 2.25, { pose: "ouvido" }], [0, 1060, 1205, 2.2, { pose: "cruzados" }], [3, 20, 1205, 2.2, {}]]) + g(-220, 1240, 1.5, pomba(t)) + g(1290, 1240, 1.5, vira(pomba(t, 2))));
  }, { tr: "funde", musica: "tenso" }),
  V9(5, 16, "“Esse homem não é de Deus, porque não guarda o sábado.”", (t, d) => {
    const u = pop(t, 0.1, 0.5);
    return portico([540, 760, 1.35], t, "dia") + ch(2, 540, 1330, 3, t, { pose: "segura", fala: 1, cara: "serio", cima: -0.2, olhar: S(t * 2) * 0.6 }) + g(540, 1090, 0.95 * (0.7 + 0.3 * u), pergaminho(1, u)) + maozona(600 + S(t * 3) * 70, 1090 + ease(t / d) * 40, 215, 0.62, "#6a3f5f", PELE[1]) + fila(t, [[1, -150, 1420, 2.7, { cima: -0.2 }], [0, 1240, 1420, 2.7, { cima: -0.2 }]]);
  }),
  V9(5, 16, "Mas outros diziam:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return portico(c, t, "dia") + cam(c, fila(t, [[2, 400, 1205, 2.5, { fala: 1, pose: "nega" }], [1, 130, 1195, 2.3, { pose: "cruzados" }], [0, -120, 1205, 2.2, { pose: "nega" }], [3, 760, 1200, 2.4, { pose: "queixo", cara: "triste", olhar: 0.3, cima: -0.4 }]]) + cre("levita", 1030, 1200, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + G(t, [["avozinha", 1240, 1205, 2, { cara: "triste" }]]));
  }),
  V9(6, 16, "“Como pode um pecador", (t, d) => {
    const c = zum(t, d, 1.03, 1.12);
    return conselho(c, t) + clarao(600, 760, 700, 0.5) + cam(c, fila(t, [[3, 560, 1215, 2.55, { fala: 1, pose: "ombros", cara: "surpresa", olhar: -0.4, dir: 1 }], [2, 160, 1195, 2.2, { pose: "cruzados" }], [1, -90, 1205, 2.2, { pose: "cruzados" }]]) + cre("levita", 860, 1195, 2.25, t, { dir: -1, pose: "aplaude", cara: "feliz", olhar: 0.6 }) + G(t, [["avo", 1110, 1200, 2.1, { cara: "feliz" }], ["rute", 1330, 1205, 2.05, {}]]));
  }, { musica: "sereno" }),
  V9(6, 16, "fazer estes milagres?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.3) / 0.5);
    return rua9(c, t, "ouro") + clarao(430, 760, 900, 0.8) + raios(430, 740, 1200, t, 24, 0.3) + cam(c, J(400, 1205, 2.5, t, { pose: "daMao", cara: "riso", olhar: 0.7 }) + P("homem", 760, 1210 - 70 * S(cl((t - 0.7) / 0.6) * PI), 2.2, t, { dir: -1, pose: [[0, "maos"], [0.5, "ergue"]], cara: [[0, "surpresa"], [0.5, "riso"]], olhar: 0.6, k: 4 }) + `<g opacity="${(1 - u * 0.4).toFixed(2)}"><path d="M910 1210 L${n1(lerp(960, 1080, u))} ${n1(lerp(900, 1190, u))}" stroke="#7d5230" stroke-width="20" stroke-linecap="round"/></g>` + G(t, [["avozinha", 1060, 1195, 2, { cara: "riso", pose: "aplaude" }], ["tia", 1280, 1200, 2, { cara: "riso", pose: "ergue" }], ["*andre", 100, 1195, 2.05, { cara: "riso" }], ["*filipe", -130, 1205, 2, { cara: "riso" }]]));
  }, { tr: "luz", som: [[0.4, "coro"], [0.9, "risada"]] }),
  V9(7, 16, "E não havia acordo entre eles.", (t, d) => {
    const u = ease(t / 0.7), c = zum(t, d, 1.06, 0.98);
    return conselho(c, t, "tarde") + cam(c, `<path d="M${540 - 60 * u} 1130 L${540 - 30 * u} 1500 L${540 + 40 * u} 1500 L${540 + 50 * u} 1130Z" fill="#fff" opacity=".16"/>` + ele(540, 1190, 1.95, t, { pose: "soltos", cara: "surpresa", olhar: t % 1.2 < 0.6 ? -0.9 : 0.9 }) + fila(t, [[2, 260 - 40 * u, 1215, 2.35, { fala: 1, pose: "oferece" }], [1, 0 - 40 * u, 1200, 2.2, { pose: "cruzados" }], [0, -230 - 20 * u, 1210, 2.2, { pose: "nega" }], [3, 830 + 40 * u, 1215, 2.35, { fala: 1, pose: "oferece" }]]) + cre("levita", 1080 + 40 * u, 1200, 2.2, t, { dir: -1, pose: "maos", fala: 1, cara: "serio" }) + G(t, [["avo", 1330, 1210, 2.05, {}]]));
  }, { tr: "funde", som: [[0.1, "passos"]], pausa: 0.6 }),
  V9(8, 17, "Perguntaram de novo ao cego:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return conselho(c, t) + cam(c, ele(540, 1220, 2.3, t, { pose: "soltos", cara: "surpresa", olhar: S(t * 3) * 0.8 }) + fila(t, [[2, 200, 1210, 2.3, { fala: 1, inclina: 8 * ease(t / 0.6) }], [1, -50, 1200, 2.2], [3, 890, 1210, 2.3, { inclina: 8 * ease(t / 0.6) }], [0, 1140, 1200, 2.2], [4, 1370, 1210, 2.1]]));
  }, { musica: "caminho", som: [[0.2, "passos"]] }),
  V9(8, 17, "“E tu, o que dizes", (t, d) => conselho([540, 760, 1.35], t) + ch(2, 540, 1490, lerp(3.2, 3.35, t / d), t, { pose: [[0, "queixo"], [0.4, "aponta"]], fala: 1, cara: "serio", olhar: 0.6 }) + fila(t, [[1, -170, 1470, 2.8, { pose: "cruzados" }], [3, 1260, 1470, 2.8, { pose: "queixo" }]])),
  V9(8, 17, "daquele que te abriu os olhos?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 800);
    return ceu("ouro") + clarao(720, 640, 1000, 1) + raios(720, 640, 1400, t, 26, 0.4) + cam(c, monte(1130, 30, 1, "#d6b264") + J(790, 1215, 2.55, t, { dir: -1, pose: "daMao", cara: "feliz", olhar: 0.7 }) + ele(330, 1215, 2.4, t, { pose: "peito", cara: [[0, "reza"], [0.8, "riso"]], olhar: 0.7, cima: 0.2 }) + vezes(9, (i) => g(-460 + i * 240, 1270 + (i % 2) * 30, 1.3, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  V9(9, 17, "Ele respondeu:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return conselho(c, t) + cam(c, fila(t, [[2, 200, 1190, 2.2], [1, -40, 1200, 2.15], [0, 1190, 1200, 2.15]]) + ch(3, 930, 1190, 2.2, t, { dir: -1, cara: "surpresa", olhar: 0.6 }) + ele(560, 1215, 2.45, t, { pose: [[0, "maos"], [0.4, "peito"]], cara: [[0, "surpresa"], [0.5, "feliz"]], olhar: [[0, 0.7], [0.5, 0]], cima: [[0, 0.7], [0.5, 0.1]] }));
  }, { tr: "funde" }),
  V9(9, 17, "“Digo que é um profeta.”", (t, d) => conselho([540, 760, 1.35], t) + clarao(540, 700, 1000, 0.9) + feixe(980, -100, 540, 1300, 90, 420, 0.4) + ele(540, 1490, lerp(3.2, 3.4, t / d), t, { pose: "um", fala: 1, cara: "riso", olhar: 0, cima: 0.15 }) + ch(1, -180, 1470, 2.7, t, { cara: "surpresa", olhar: 0.7 }) + cre("levita", 1270, 1470, 2.7, t, { dir: -1, cara: "riso", olhar: 0.7 }), { musica: "gloria", som: [[0.4, "coro"]], pausa: 0.8 }),
];
POSES.umAnda = (t) => ({ d: [150 + S(t * 3.6) * 34, -190], e: [-60, -84], frente: 1 });
