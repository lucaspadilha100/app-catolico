// inclui: pascoa-pecas.js
const incredulos = (t, l, f = () => ({})) => grupo(t, l, (i, x) => ({ dir: x < 540 ? 1 : -1, ...f(i, x) }));
const noSepulcro = (c, t, o = {}) => dentro(c, t, o);

const planos = [
  Q(7, "Lc 24,1", "No primeiro dia da semana, bem cedo,", (t, d) => {
    const u = ease(t / d), x = lerp(150, 260, t / d), c = [lerp(500, 560, u), 780, 1.03];
    return vila(c, t, "madrugada", 0.5) + cam(c, clarao(900, 980, 520 * (0.5 + 0.5 * u), 0.7), 0.5) + cam(c, trio(t, [x, x + 270, x + 540], 1225, 2.1, (i) => ({ anda: "anda", cara: "triste", olhar: 0.6 })));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "passaros"], [1, "passos"]] }),
  Q(7, "Lc 24,1", "as mulheres foram ao sepulcro,", (t, d) => {
    const u = t / d, c = [lerp(480, 580, u), 780, 1.02], x = lerp(40, 190, u);
    return horto(c, t, "madrugada", { cruz: 860, sol: [250, lerp(1010, 900, u)] }) + cam(c, trio(t, [x, x + 215, x + 430], 1220, 1.75, () => ({ anda: "anda", cara: "triste", olhar: 0.7 })) + g(1210, 1165, 1.8, arvore(t, 2)));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  Q(7, "Lc 24,1", "levando os perfumes que tinham preparado.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 820);
    return horto([540, 720, 1.4], t, "ouro", { flor: 0 }) + clarao(540, 800, 800, 0.6) + cam(c, dama(1, 170, 1350, 2.5, t, { anda: "anda", pose: "jarro", mao: comJarro(1, 1), cara: "triste", olhar: 0.5, cima: -0.4 }) + dama(2, 910, 1350, 2.5, t, { dir: 1, anda: "anda", pose: "jarro", mao: comJarro(2, 1), cara: "triste", olhar: 0.5, cima: -0.3 }) + dama(0, 540, 1400, 2.85, t, { anda: "anda", pose: "jarro", mao: comJarro(0, 1), cara: "triste", olhar: [[0, 0.3], [1.2, -0.3]], cima: -0.4 })) + vezes(6, (i) => { const v = (t * 0.3 + i / 6) % 1; return `<path d="M${n1(230 + i * 125)} ${n1(960 - 190 * v)} q24 -30 0 -60 t0 -60" stroke="${["#ffe9b0", "#f6c7dc", "#fff"][i % 3]}" stroke-width="9" fill="none" stroke-linecap="round" opacity="${(0.65 * S(v * PI)).toFixed(2)}"/>`; });
  }),
  Q(10, "Lc 24,2", "Viram que a pedra do sepulcro tinha sido removida.", (t, d) => {
    const c = chaves(t, [[0, 700, 860, 1.28], [d * 0.8, 540, 790, 1], [d, 540, 790, 1]]);
    return horto(c, t, "ouro", { tumulo: [740, 1150, 1.4, 1, 0.4 + 0.08 * S(t * 3)], semCruz: 1 }) + cam(c, trio(t, [-140, 75, 290], 1270, 1.95, (i) => ({ cara: "surpresa", olhar: 0.8, cima: 0.2 })));
  }, { tr: "luz", som: [[0.4, "vento"]] }),
  Q(11, "Lc 24,3", "Entraram,", (t, d) => {
    const u = t / d, c = [lerp(180, 300, u), 810, 1.06];
    return noSepulcro(c, t, { semPanos: 1, luz: 0.7 }) + cam(c, trio(t, [lerp(-120, 330, u), lerp(-330, 90, u), lerp(-540, -150, u)], 1240, 2, () => ({ anda: "anda", cara: "surpresa", olhar: 0.7 })));
  }, { tr: "funde", som: [[0.1, "passos"], [0.7, "passos"]] }),
  Q(11, "Lc 24,3", "mas não encontraram o corpo do Senhor Jesus.", (t, d) => {
    const c = chaves(t, [[0, 860, 860, 1.2], [d * 0.5, 720, 820, 1.02], [d, 700, 820, 1.02]]);
    return noSepulcro(c, t, { semPanos: 1, luz: 0.8 }) + cam(c, feixe(860, 160, 900, 1000, 90, 300, 0.45) + dama(0, 640, 1270, 2.1, t, { pose: [[0, "peito"], [1, "estende"]], cara: "triste", olhar: 0.7, cima: -0.4 }) + dama(1, 360, 1250, 1.95, t, { pose: "jarro", mao: comJarro(1), cara: "surpresa", olhar: 0.8 }) + dama(2, 1180, 1270, 2, t, { dir: -1, pose: "cobre", cara: "surpresa", olhar: 0.7, cima: -0.3 }));
  }, { som: [[0.6, "vento"]] }),
  Q(13, "Lc 24,4", "Elas não sabiam o que pensar disso,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return noSepulcro([760, 780, 1.25], t, { semPanos: 1, luz: 0.5 }) + multiplica("#7a6aa0", 0.25) + cam(c, dama(1, 190, 1350, 2.55, t, { pose: "abraca", cara: "triste", olhar: 0.6 }) + dama(2, 900, 1350, 2.5, t, { dir: -1, pose: "queixo", cara: "triste", olhar: 0.6 }) + dama(0, 545, 1400, 2.8, t, { pose: "noPeito", cara: "triste", lagrima: 1, olhar: S(t * 2) * 0.6, cima: -0.2 }));
  }),
  Q(13, "Lc 24,4", "quando apareceram ao seu lado dois homens com roupas brilhantes.", (t, d) => {
    const k = 0.5, u = sai((t - k) / 0.7), c = chaves(t, [[0, 540, 800, 1.1], [d * 0.6, 540, 780, 1], [d, 540, 780, 1.04]]);
    return noSepulcro([640, 780, 1.05], t, { semPanos: 1, semLeito: 1, luz: 0.6 }) + clarao(540, 760, 1100 * u, 0.9) + cam(c, op(cl(u * 1.6), homemDeLuz(0, 300, 1195, 2.25, t, { pose: "maos", olhar: 0.4 }) + homemDeLuz(1, 780, 1195, 2.25, t, { dir: -1, pose: "maos", olhar: 0.4 })) + dama(1, 10, 1270, 1.95, t, { pose: [[0, "abraca"], [k + 0.1, "tapa"]], cara: [[0, "triste"], [k, "surpresa"]], olhar: 0.8 }) + dama(0, 540, 1370, 1.8, t, { pose: [[0, "peito"], [k + 0.1, "abraca"]], cara: [[0, "triste"], [k, "surpresa"]], olhar: [[0, 0], [k, -0.8], [1.6, 0.8]], cima: 0.6 }) + dama(2, 1070, 1270, 1.95, t, { dir: -1, pose: [[0, "queixo"], [k + 0.1, "tapa"]], cara: [[0, "triste"], [k, "surpresa"]], olhar: 0.8 }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  Q(15, "Lc 24,5", "Cheias de medo,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), q = S(t * 30) * 2.5;
    return noSepulcro([260, 780, 1.2], t, { luz: 0.8 }) + clarao(1150, 640, 900, 0.8) + cam(c, dama(1, 210 + q, 1330, 2.5, t, { pose: "abraca", cara: "surpresa", olhar: 0.8, cima: 0.2 }) + dama(2, 880 - q, 1330, 2.45, t, { pose: "tapa", cara: "surpresa", olhar: 0.8, cima: 0.2 }) + dama(0, 545, 1370, 2.65, t, { pose: "abraca", cara: "surpresa", olhar: 0.8, cima: 0.2 }));
  }, { som: [[0.3, "batida"]] }),
  Q(15, "Lc 24,5", "elas baixaram o rosto para o chão.", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return noSepulcro([640, 780, 1.05], t, { semPanos: 1, semLeito: 1, luz: 0.8 }) + cam(c, homemDeLuz(0, 250, 1180, 2, t, { pose: "acolhe", olhar: 0.5, cima: -0.4 }) + homemDeLuz(1, 830, 1180, 2, t, { dir: -1, pose: "acolhe", olhar: 0.5, cima: -0.4 }) + [[1, 30], [0, 540], [2, 1050]].map(([i, x]) => dama(i, x, 1290, 1.95, t, { ajoelha: 1, dir: x > 540 ? -1 : 1, pose: "ora", cara: "reza", inclina: 14, cima: -0.9 })).join(""));
  }, { tr: "funde" }),
  Q(17, "Lc 24,5", "Mas eles disseram: “Por que procurais entre os mortos", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 560, 780);
    return noSepulcro([760, 780, 1.12], t, { semPanos: 1, luz: 0.8 }) + cam(c, homemDeLuz(0, 330, 1300, 2.6, t, { pose: [[0, "maos"], [0.7, "leva"]], fala: 1, olhar: 0.5, cima: -0.2 }) + homemDeLuz(1, 800, 1290, 2.5, t, { dir: -1, pose: "maos", olhar: 0.5, cima: -0.2 }) + dama(0, 1130, 1330, 1.9, t, { ajoelha: 1, dir: -1, pose: "ora", cara: "triste", olhar: 0.7, cima: 0.5 }));
  }),
  Q(17, "Lc 24,5", "aquele que está vivo?", (t, d) => noSepulcro([640, 760, 1.5], t, { semPanos: 1, semLeito: 1, luz: 1 }) + homemDeLuz(1, 540, 1490, lerp(3.1, 3.3, ease(t / d)), t, { dir: 1, pose: "maos", cara: "riso", fala: 1, olhar: [[0, 0.3], [0.8, 0]], cima: 0.3 }) + poeira(t, 22), {}),
  Q(19, "Lc 24,6", "Ele não está aqui. Ressuscitou!”", (t, d) => {
    const k = d * 0.42, u = sai((t - k) / 0.8);
    if (t < k) { const c = zum(t, k, 1.1, 1.2, 860, 860); return noSepulcro(c, t, { semPanos: 1 }) + cam(c, g(755, 992, 1.7, lencois) + homemDeLuz(0, 480, 1190, 1.9, t, { pose: "leva", fala: 1, cara: "riso", olhar: 0.7 })); }
    const c = [540, 780, lerp(1.1, 1, u)];
    return horto(c, t, "ouro", { tumulo: [540, 1150, 1.7, 1, 0.55], semCruz: 1, flor: 0.5 + 0.9 * u }) + clarao(510, 930, 900 * u, 0.6) + raios(510, 930, 1900 * u, t, 36, 0.6) + cam(c, florido(t, 1290, 12, 1.5 * u)) + faiscas(520, 860, t, k, 30, 720) + bando(200 + (t - k) * 260, 380, t, 6, "#fff") + borboletas(t, 3, 180, 560);
  }, { tr: "luz", musica: "gloria", som: [[1.1, "explosao"], [1.3, "coro"]] }),
  Q(20, "Lc 24,9", "Voltaram do sepulcro", (t, d) => {
    const u = t / d, c = [lerp(460, 620, u), 780, 1.03], x = lerp(140, 470, u);
    return horto(c, t, "ouro", { tumulo: [-250, 1140, 1.05, 1, 0.8], semCruz: 1 }) + cam(c, florido(t, 1310) + [[2, -230], [1, 20], [0, 270]].map(([i, dx]) => dama(i, x + dx, 1230 + (i % 2) * 16, 2.05, t, { anda: "corre", cara: "riso", olhar: 0.6 })).join("")) + bando(300 + 500 * u, 380, t, 5, "#fff");
  }, { tr: "desliza", som: [[0.1, "passos"], [0.6, "passos"]] }),
  Q(20, "Lc 24,9", "e contaram tudo isso aos onze", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return cenaculo(c, t, { escuro: 0.25 }) + cam(c, clarao(270, 850, 640, 0.8) + dama(1, 0, 1215, 2, t, { pose: "abre", cara: "riso", fala: 2, olhar: 0.7 }) + dama(0, 290, 1245, 2.3, t, { pose: [[0, "abre"], [1.1, "apontaAlto"]], cara: "riso", fala: 1, olhar: 0.8 }) + incredulos(t, [[2, 1230, 1200, 1.9], [1, 1020, 1210, 1.95], [3, 620, 1200, 1.9]], () => ({ dir: -1, pose: "peito", cara: "surpresa", olhar: 0.8 })) + apostolo(0, 830, 1250, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.8 }));
  }, { tr: "funde", som: [[0.1, "porta"]] }),
  Q(20, "Lc 24,9", "e a todos os outros.", (t, d) => {
    const c = chaves(t, [[0, 400, 790, 1.08], [d, 680, 790, 1.08]]);
    return cenaculo(c, t, { escuro: 0.25 }) + cam(c, [["mulher2", -260, 1200, 1.8], ["idoso", -40, 1205, 1.9], ["menino", 150, 1230, 1.9], ["homem2", 700, 1205, 1.95], ["idosa", 920, 1205, 1.8], ["menina", 1090, 1235, 1.9], ["pastor", 1280, 1205, 1.9]].map(([q, x, y, s], i) => P(q, x, y, s, t, { k: i * 2, dir: x < 430 ? 1 : -1, pose: ["cobre", "maos", "peito"][i % 3], cara: "surpresa", olhar: 0.8 })).join("") + clarao(430, 850, 460, 0.7) + dama(2, 430, 1250, 2.25, t, { pose: "prega", cara: "riso", fala: 2, olhar: S(t * 3) * 0.8 }));
  }),
  Q(23, "Lc 24,11", "Mas, para eles, o que as mulheres diziam parecia um delírio,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return cenaculo(c, t, { escuro: 0.4 }) + cam(c, dama(0, 60, 1240, 2.15, t, { pose: [[0, "prega"], [1.8, "ora"]], cara: [[0, "riso"], [1.8, "triste"]], fala: [[0, 1], [1.6, 0]], olhar: 0.8 }) + apostolo(4, 470, 1220, 2.05, t, { dir: 1, pose: "cochicha", cara: "surpresa", olhar: 0.8 }) + apostolo(2, 740, 1240, 2.15, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.8 }) + apostolo(1, 1010, 1240, 2.15, t, { dir: -1, pose: "nosOlhos", cara: "triste", olhar: 0.5 }) + apostolo(6, 1260, 1220, 2, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde" }),
  Q(23, "Lc 24,11", "e não acreditaram nelas.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return cenaculo([540, 760, 1.2], t, { escuro: 0.38 }) + cam(c, apostolo(4, 180, 1320, 2.45, t, { pose: "nega", cara: "triste", olhar: S(t * 5) * 0.7 }) + apostolo(1, 900, 1320, 2.45, t, { dir: -1, pose: "cruzados", cara: "triste", olhar: S(t * 4) * 0.7 }) + apostolo(0, 540, 1370, 2.75, t, { pose: "queixo", cara: [[0, "triste"], [1.1, "surpresa"]], olhar: [[0, -0.3], [1, 0.8]], cima: [[0, -0.4], [1, 0.4]] }));
  }),
];
