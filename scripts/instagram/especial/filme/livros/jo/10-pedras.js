// inclui: 10-pecas.js
const comPedra = (i, x, y, s, t, o = {}) => chefe(i, x, y, s, t, { pose: "pedraNaMao", mao: g(4, -10, 0.62, seixo()), cara: "serio", ...o });
const mao10 = (x, y, r, s, manga, pele, dentro = "") => g(x, y, s, `<path d="M-60 0 H-900" stroke="${manga}" stroke-width="170" stroke-linecap="round"/><path d="M-60 0 H10" stroke="${pele}" stroke-width="92" stroke-linecap="round"/>${dentro}<ellipse cx="34" rx="66" ry="56" fill="${pele}"/>${[-34, -10, 14, 36].map((v, i) => `<path d="M50 ${v} Q104 ${v} ${[112, 124, 120, 104][i]} ${v + 26}" stroke="${pele}" stroke-width="27" fill="none" stroke-linecap="round"/>`).join("")}<path d="M10 -40 Q50 -92 92 -70" stroke="${pele}" stroke-width="32" fill="none" stroke-linecap="round"/>`, r);
const planos = [
  cena(31, "31", "Então os judeus pegaram pedras", (t, d) => {
    const u = ease(t / (d * 0.45)), v = ease((t - d * 0.5) / (d * 0.4)), y = lerp(760, 1040, u) - 170 * v;
    return ret("#cbbd9e") + cam([540, 860, 1], `<path d="M-900 900 H2000 V2400 H-900Z" fill="#b8a888"/>${vezes(5, (i) => `<path d="M-900 ${960 + i * 70 + i * i * 10} H2000" stroke="#a3916f" stroke-width="5"/>`)}` + vezes(9, (i) => g(-300 + i * 200, 1130 + (i % 3) * 50, 1 + sem(i) * 0.5, seixo(), i * 30)) + (v > 0 ? "" : g(505, 1150, 2.1, seixo())) + mao10(400, y, 28, 1.6, "#7d3f5e", "#c98f62", v > 0 ? g(110, 24, 1.35, seixo()) : "") + mao10(1010, lerp(700, 960, ease((t - 0.3) / (d * 0.5))), 146, 1.3, "#2f7f7d", "#e0ad80"));
  }, { tr: "funde", musica: "tenso", som: [[0.7, "batida"], [1.2, "batida"]] }),
  cena(31, "31", "outra vez para atirar nele.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return alpendre([540, 780, 1.1], t) + cam(c, clarao(540, 860, 460, 0.7) + J(540, 1190, 2.1, t, { pose: "maos", cara: "serio", olhar: [[0, -0.6], [0.8, 0.6]] }) + comPedra(1, 130, 1280, 2.2, t, { olhar: 0.7, cara: "bravo" }) + comPedra(3, 950, 1280, 2.2, t, { dir: -1, olhar: 0.7, cara: "bravo" }) + comPedra(4, -150, 1270, 2.1, t, { olhar: 0.7 }) + chefe(2, 1230, 1270, 2.1, t, { dir: -1, pose: "tapa10", cara: "triste", olhar: 0.7 }));
  }, { som: [[0.4, "vento"]] }),
  cena(32, "32a", "Jesus lhes disse:", (t, d) => alpendre([540, 780, 1.35], t, { frio: 0.2 }) + clarao(540, 780, 900, 0.95) + J(540, lerp(1460, 1490, ease(t / d)), 3.1, t, { pose: [[0, "maos"], [0.5, "acolhe"]], fala: [[0, 0], [0.5, 1]], cara: "feliz", olhar: [[0, -0.6], [0.7, 0.5]] }), { tr: "luz", musica: "sereno" }),
  cena(32, "32a", "“Eu vos mostrei muitas obras boas,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pasto(c, t, "ouro", { caminho: 1 }) + lembranca(cam(c, P("mulher2", 1010, 1180, 1.7, t, { dir: -1, pose: "alegria", cara: "riso", k: 3 }) + clarao(330, 860, 500, 0.7) + J(330, 1250, 2.45, t, { pose: [[0, "maos"], [0.4, "estende"]], cara: "feliz", olhar: 0.7, cima: -0.3 }) + paralitico(730, lerp(1330, 1250, ease((t - 0.5) / 0.7)), 2.2, t, { dir: -1, ajoelha: t < 0.9 ? 1 : 0, pose: [[0, "ora"], [1, "alegria"]], cara: [[0, "surpresa"], [0.9, "riso"]], cima: 0.4, olhar: 0.6 }) + g(620, 1300, 1.2, esteira()) + P("homem", 1230, 1210, 1.9, t, { dir: -1, pose: "alegria", cara: "riso", k: 4 })));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  cena(32, "32a", "que fiz pelo poder de meu Pai.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), n = Math.min(12, Math.floor(t * 8) + 3);
    return pasto(c, t, "ouro", { riacho: 1 }) + feixe(540, -300, 540, 1200, 120, 420, 0.65) + clarao(540, 220, 700, 0.9) + lembranca(cam(c, clarao(540, 860, 460, 0.7) + J(540, 1200, 2.35, t, { pose: "oferece", cara: "feliz", cima: 0.8, mao: g(4, -20, 1.1, pao()) }) + g(250, 1280, 1.3, cestao) + g(830, 1280, 1.3, cestao) + vezes(n, (i) => g((i % 2 ? 250 : 830) + ((i >> 1) % 3 - 1) * 62, 1128 - Math.floor((i >> 1) / 3) * 34, 0.75 * pop(t, (i - 3) / 8, 0.25), pao())) + P("menino", 20, 1270, 2.1, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + P("menina", 1060, 1270, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }) + P("idoso", -190, 1250, 2, t, { pose: "ora", cara: "riso" }) + P("mulher", 1280, 1250, 2, t, { dir: -1, pose: "peito", cara: "riso" })), 0.7);
  }, { som: [[0.3, "coro"]] }),
  cena(32, "32b", "Por qual delas", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return alpendre([540, 780, 1.2], t) + clarao(330, 800, 560, 0.75) + cam(c, J(330, 1290, 2.6, t, { pose: "abre", fala: 1, cara: "feliz", olhar: 0.7 }) + comPedra(3, 830, 1290, 2.35, t, { dir: -1, olhar: [[0, 0.6], [1, -0.4]], cara: [[0, "bravo"], [0.9, "surpresa"]], cima: [[0, 0.2], [1, -0.5]] }) + comPedra(1, 1110, 1270, 2.2, t, { dir: -1, olhar: 0.6 }));
  }),
  cena(32, "32b", "quereis me apedrejar?”", (t, d) => {
    const u = ease(t / d);
    return ret("#cbbd9e") + clarao(540, 820, 900, 0.7) + cam([540, 860, lerp(1, 1.08, u)], [[90, 700, 24, "#7d3f5e", "#c98f62"], [90, 1010, -8, "#3f5a8f", "#e8bd93"]].map(([x, y, r, m, q], i) => mao10(x + 150, y + 40 * u + S(t * 13 + i) * 3, r, 1.35, m, q, g(108, 20 + 40 * u * i, 1.25, seixo()))).join("") + [[1000, 800, 160, "#2f7f7d", "#e0ad80"], [1010, 1080, 190, "#6b6f3f", "#8a5a3a"]].map(([x, y, r, m, q], i) => mao10(x - 60, y + 40 * u + S(t * 12 + i) * 3, r, 1.3, m, q, g(108, 0, 1.25, seixo()))).join(""));
  }, { som: [[0.4, "vento"]] }),
  cena(33, "33", "Os judeus responderam:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return alpendre([540, 780, 1.3], t) + cam(c, comPedra(1, 90, 1280, 2.2, t, { olhar: 0.7 }) + comPedra(4, 990, 1280, 2.2, t, { dir: -1, olhar: 0.7 }) + chefe(0, -190, 1270, 2.1, t, { pose: "queixo", cara: "serio" }) + chefe(2, 1270, 1270, 2.1, t, { dir: -1, pose: "cruzados", cara: "serio" }) + chefe(3, 540, 1330, 2.7, t, { pose: [[0, "queixo"], [0.6, "maos"]], fala: [[0, 0], [0.5, 1]], cara: "bravo", olhar: 0.5 }));
  }, { tr: "desliza", musica: "tenso" }),
  cena(33, "33", "“Não é por causa de uma obra boa que te apedrejamos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return alpendre([540, 780, 1.15], t) + cam(c, paralitico(870, 1220, 2, t, { dir: -1, pose: "ora", cara: "surpresa", olhar: 0.7 }) + curado(1100, 1230, 2, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + P("menina2", 680, 1270, 2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7, cima: 0.7 }) + chefe(3, 340, 1310, 2.55, t, { pose: [[0, "nega"], [1.3, "abre"]], fala: 1, cara: "serio", olhar: [[0, 0.2], [1, 0.7]] }) + comPedra(1, -30, 1280, 2.2, t, { olhar: 0.7 }));
  }),
  cena(33, "33", "mas porque dizes blasfêmias:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), l = [[1, 180, 1], [0, 540, 1], [2, 900, -1]];
    return alpendre([540, 780, 1.35], t) + cam(c, chefe(4, -190, 1370, 2.3, t, { pose: "tapa10", cara: "triste", olhar: 0.6 }) + chefe(3, 1280, 1370, 2.3, t, { dir: -1, pose: "tapa10", cara: "triste", olhar: 0.6 }) + l.map(([i, x, e], k) => chefe(i, x, 1370, 2.45, t, { dir: e, pose: [[0, "abre"], [0.25 + k * 0.15, "tapa10"]], cara: k === 1 ? "surpresa" : "bravo", fala: k === 1 ? 1 : 0, olhar: S(t * 5 + k) * 0.6 })).join(""));
  }, { som: [[0.3, "vento"]] }),
  cena(33, "33", "tu és homem e te fazes Deus.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return alpendre([560, 780, 1.15], t) + clarao(730, 800, 640, 0.9) + raios(730, 780, 700, t, 22, 0.25) + cam(c, J(740, 1270, 2.5, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.5 }) + chefe(1, 230, 1300, 2.45, t, { pose: [[0, "aponta"], [d * 0.55, "alto"]], fala: 1, cara: "bravo", olhar: 0.7, cima: [[0, 0.1], [d * 0.55, 0.7]] }));
  }, { som: [[0.8, "coro"]] }),
  cena(34, "34", "Jesus lhes disse:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return alpendre([540, 780, 1.25], t, { frio: 0.2 }) + clarao(540, 800, 720, 0.85) + cam(c, chefe(4, 60, 1270, 2.1, t, { pose: "queixo", cara: "serio", olhar: 0.7 }) + P("mulher", 1010, 1270, 2.1, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + J(540, 1300, 2.65, t, { pose: [[0, "maos"], [0.4, "prega"]], fala: [[0, 0], [0.4, 1]], cara: "feliz", olhar: [[0, 0], [0.5, 0.6]] }));
  }, { tr: "luz", musica: "sereno" }),
  cena(34, "34", "“Não está escrito na vossa Lei:", (t, d) => {
    const u = ease(t / 0.9), c = zum(t, d, 1.02, 1.08);
    return alpendre([540, 760, 1.2], t, { frio: 0.15 }) + clarao(540, 760, 900, 0.9) + cam(c, g(540, 720, 1, rolo(t * 1.2, 1.55, lerp(0.15, 1, u), 7)) + P("idoso", 90, 1290, 2.1, t, { pose: "queixo", cara: "surpresa", olhar: 0.7, cima: 0.8 }) + chefe(3, 990, 1290, 2.1, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7, cima: 0.8 }) + P("menino", 540, 1310, 2.1, t, { pose: "peito", cara: "surpresa", cima: 1 }));
  }, { som: [[0.2, "porta"]] }),
  cena(34, "34", "‘Eu disse: vós sois deuses’?", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease(t / 1);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 900), 0.12) + feixe(540, -300, 540, 1200, 120, 620, 0.75 * u) + clarao(540, 240, 800, u) + raios(540, 220, 1000, t, 24, 0.35 * u) + cam(c, monte(1010, 60, 1, "#3a4a72"), 0.5) + cam(c, `<path d="M-1200 1120 Q540 1070 2300 1120 V2400 H-1200Z" fill="#4c5a80"/>` + [["idoso", 180, 1], ["mulher", 420, 1], ["homem2", 660, -1], ["idosa", 900, -1], ["homem", -80, 1], ["mulher2", 1150, -1]].map(([n, x, e], i) => P(n, x, 1240 + (i % 2) * 24, 1.85, t, { dir: e, pose: i % 2 ? "ora" : "peito", cara: [[0, "surpresa"], [0.8, "riso"]], cima: 1, k: i })).join("")) + multiplica("#ffe7a8", 0.3 * u);
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  cena(35, "35", "Se a Lei chama de deuses aqueles", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return alpendre([540, 780, 1.25], t, { frio: 0.2 }) + clarao(420, 800, 620, 0.8) + cam(c, J(380, 1290, 2.65, t, { pose: [[0, "prega"], [1, "aponta"]], fala: 1, cara: "feliz", olhar: 0.7 }) + chefe(3, 850, 1290, 2.4, t, { dir: -1, pose: "junto", mao: "", cara: "surpresa", olhar: 0.5, cima: -0.4 }) + g(850, 1105, 0.62, rolo(t + 4, 1, 1, 6)) + chefe(1, 1130, 1270, 2.2, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7 }));
  }),
  cena(35, "35", "a quem a palavra de Deus foi dirigida,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease(t / 0.8);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, monte(760, 200, 1, "#8f7a94"), 0.35) + feixe(700, -300, 540, 1200, 90, 360, 0.75 * u) + clarao(700, 160, 700, u) + cam(c, `<path d="M-1200 1290 L-200 1180 L160 1090 H900 L1300 1180 L2300 1290 V2400 H-1200Z" fill="#a5846e"/><path d="M160 1090 H900 L940 1120 H120Z" fill="#c9a88e"/>` + clarao(520, 860, 480, 0.7) + P("moises", 520, 1120, 2.4, t, { pose: [[0, "peito"], [0.6, "abre"]], cara: [[0, "surpresa"], [0.9, "riso"]], cima: 0.9 }) + g(760, 1110, 1.5, CAJADO) + ov("vovo", 250, 1110, 1.5, t, { cara: "feliz", cima: 0.9 })) + poeira(t, 30, "#fff3c8");
  }, { tr: "luz", som: [[0.3, "coro"], [0.9, "vento"]] }),
  cena(35, "35", "e a Escritura não pode falhar,", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return ret("#e8b85a") + clarao(540, 740, 1300, 1) + raios(540, 740, 1400, t, 30, 0.45) + cam(c, `<path d="M-900 1220 Q540 1080 2000 1220 V2400 H-900Z" fill="#8a7a6a"/><path d="M200 1240 L300 980 H790 L880 1240Z" fill="#a3937f"/><path d="M300 980 H790 L800 1010 H290Z" fill="#c2b29c"/>` + g(545, 790, 1, rolo(t + 1, 1.35, 1, 6))) + rajada(t, 7) + petalas(t, 10, "#c9a062");
  }, { som: [[0.1, "vento"], [0.8, "coro"]] }),
  cena(36, "36", "por que dizeis a mim, que o Pai santificou", (t, d) => {
    const u = ease(t / 0.9);
    return pasto([540, 780, 1.2], t, "madrugada", { semArvore: 1 }) + feixe(540, -300, 540, 1400, 160, 560, 0.8 * u) + clarao(540, 200, 900, u) + raios(540, 180, 1100, t, 26, 0.4 * u) + J(540, lerp(1410, 1440, ease(t / d)), 3, t, { pose: [[0, "peito"], [0.7, "acolhe"]], fala: [[0, 1], [d - 0.5, 0]], cara: "feliz", cima: [[0, 0], [0.7, 0.7]] }) + poeira(t, 40, "#fff3c8");
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  cena(36, "36", "e enviou ao mundo:", (t, d) => {
    const c = chaves(t, [[0, 640, 700, 1], [d, 520, 860, 1.16]]);
    return belem(c, t) + cam(c, feixe(540, -200, 540, 1230, 30, 240, 0.65) + clarao(540, 1130, 420, 0.95) + P("maria", 330, 1250, 1.9, t, { ajoelha: 1, pose: "ora", cara: "feliz", cima: -0.6, olhar: 0.7 }) + P("jose", 770, 1240, 1.95, t, { dir: -1, pose: "peito", cara: "feliz", cima: -0.6, olhar: 0.7 }) + g(545, 1250, 1.35, cocho) + g(545, 1160, 1.25, nenem(t)) + ov("pingo", 990, 1265, 1.6, t, { dir: -1, cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  cena(36, "36", "‘Tu blasfemas’,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return alpendre([540, 780, 1.25], t) + clarao(330, 800, 600, 0.75) + cam(c, J(320, 1300, 2.65, t, { pose: "abre", fala: 1, cara: "serio", olhar: 0.7 }) + chefe(1, 820, 1290, 2.4, t, { dir: -1, pose: [[0, "tapa10"], [0.9, "queixo"]], cara: [[0, "bravo"], [0.9, "surpresa"]], olhar: [[0, 0.6], [1.2, -0.4]] }) + comPedra(4, 1110, 1270, 2.2, t, { dir: -1, olhar: 0.7 }));
  }, { tr: "funde" }),
  cena(36, "36", "porque eu disse que sou Filho de Deus?", (t, d) => alpendre([540, 780, 1.35], t, { frio: 0.05 }) + clarao(540, 760, 1100, 1) + raios(540, 740, 1300, t, 28, 0.45) + J(540, lerp(1480, 1510, ease(t / d)), 3.2, t, { pose: "peito", fala: [[0, 1], [d - 0.5, 0]], cara: "feliz", olhar: [[0, 0.5], [1, 0]], cima: 0.15 }), { tr: "luz", som: [[0.3, "coro"]] }),
  cena(37, "37", "Se não faço as obras de meu Pai,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return alpendre([540, 780, 1.2], t, { frio: 0.25 }) + clarao(640, 800, 560, 0.75) + cam(c, chefe(0, 200, 1290, 2.3, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }) + chefe(3, -70, 1270, 2.1, t, { pose: "cruzados", cara: "serio", olhar: 0.7 }) + J(660, 1300, 2.65, t, { dir: -1, pose: [[0, "abre"], [1, "nega"]], fala: 1, cara: "serio", olhar: 0.6 }) + P("idosa", 1010, 1280, 2.1, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }));
  }, { tr: "desliza" }),
  cena(37, "37", "não acrediteis em mim.", (t, d) => {
    const c = zum(t, d, 1.02, 1.14);
    return alpendre([540, 780, 1.35], t) + cam(c, chefe(2, 80, 1330, 2.3, t, { pose: "queixo", cara: "serio", olhar: 0.7 }) + chefe(1, 1000, 1330, 2.3, t, { dir: -1, pose: "ombros", cara: "surpresa", olhar: 0.7 }) + chefe(0, 540, 1370, 2.8, t, { pose: "coca", cara: "surpresa", olhar: S(t * 3) * 0.8, cima: 0.2 }));
  }),
  cena(38, "38", "Mas, se eu as faço,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), v = t > 0.7;
    return pasto(c, t, "ouro", { caminho: 1 }) + lembranca(cam(c, clarao(360, 840, 620, 0.85) + J(350, 1270, 2.6, t, { pose: [[0, "estende"], [0.8, "acolhe"]], cara: "feliz", olhar: 0.7 }) + curado(770, 1270, 2.4, t, { dir: -1, pose: v ? "alegria" : "parado", cara: v ? "riso" : "dorme", olhar: v ? 0.5 : 0, cima: 0.4 }) + (v ? faiscas(770, 780, t, 0.7, 20, 280) : "") + P("mulher2", 1130, 1230, 2, t, { dir: -1, pose: v ? "alegria" : "peito", cara: v ? "riso" : "surpresa", olhar: 0.6 })));
  }, { tr: "luz", musica: "gloria", som: [[0.7, "estouro"], [0.9, "coro"]] }),
  cena(38, "38", "mesmo que não queirais acreditar em mim,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return alpendre([540, 780, 1.25], t, { frio: 0.25 }) + clarao(260, 800, 520, 0.7) + cam(c, J(240, 1240, 2.2, t, { pose: "estende", fala: 1, cara: "feliz", olhar: 0.7 }) + chefe(3, 720, 1330, 2.65, t, { pose: "pedraNaMao", mao: g(4, -10, 0.62, seixo()), cara: [[0, "serio"], [d * 0.55, "triste"]], olhar: [[0, 0.6], [d * 0.55, -0.6]] }) + chefe(4, 1080, 1290, 2.25, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7 }));
  }, { tr: "funde" }),
  cena(38, "38", "acreditai nas minhas obras.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), pula = (i) => -Math.abs(S(t * 5 + i)) * 24;
    return pasto(c, t, "ouro") + clarao(540, 780, 800, 0.9) + raios(540, 780, 1100, t, 26, 0.35) + cam(c, J(540, 1180, 2.05, t, { pose: "acolhe", cara: "riso", fala: [[0, 1], [d - 0.5, 0]] }) + paralitico(190, 1240 + pula(0), 2.05, t, { pose: "alegria", olhar: 0.6 }) + curado(890, 1240 + pula(1), 2.05, t, { dir: -1, pose: "alegria", olhar: 0.6 }) + P("menina2", 370, 1300 + pula(2), 2, t, { pose: "alegria", cara: "riso" }) + P("menino", 710, 1300 + pula(3), 2, t, { dir: -1, pose: "alegria", cara: "riso" }) + P("mulher", -70, 1240 + pula(4), 2, t, { pose: "acena", cara: "riso" }) + P("idoso", 1150, 1240 + pula(5), 2, t, { dir: -1, pose: "alegria", cara: "riso" }) + P("idosa", -320, 1240 + pula(6), 2, t, { pose: "ora", cara: "riso" }) + P("homem2", 1400, 1240 + pula(7), 2, t, { dir: -1, pose: "alegria", cara: "riso" }));
  }, { tr: "luz", som: [[0.4, "coro"], [1, "risada"]] }),
  cena(38, "38", "Assim conhecereis e acreditareis", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), h = d * 0.4, u = cl((t - h) / 0.45);
    return alpendre([540, 780, 1.25], t, { frio: 0.15 }) + clarao(200, 700, 800, 0.8) + cam(c, comPedra(1, 910, 1280, 2.2, t, { dir: -1, olhar: 0.7, cara: "surpresa" }) + chefe(2, 470, 1340, 2.7, t, { pose: t < h ? "pedraNaMao" : "peito", mao: t < h ? g(4, -10, 0.62, seixo()) : "", cara: [[0, "surpresa"], [h + 0.4, "feliz"]], olhar: [[0, -0.7], [h, -0.7]], cima: 0.5 }) + (t >= h ? g(600, lerp(1040, 1350, u * u), 1.6, seixo(), 200 * u) : "")) + po11(600, 1350, t, h + 0.42, 6, 0.6);
  }, { tr: "funde", som: [[1.3, "batida"]] }),
  cena(38, "38", "que o Pai está em mim, e eu no Pai.”", (t, d) => {
    const u = ease(t / (d * 0.8));
    return pasto([540, 780, 1.1], t, "ouro", { semArvore: 1 }) + clarao(540, 700, 1300, 1) + raios(540, 700, 1500, t, 32, 0.55) + feixe(540, -300, 540, 1350, 200, 620, 0.5) + J(540, lerp(1420, 1390, u), 2.95, t, { pose: [[0, "peito"], [1.2, "acolhe"]], fala: [[0, 1], [d - 0.7, 0]], cara: "feliz", cima: [[0, 0.1], [1.2, 0.7]] }) + poeira(t, 46, "#fffbe6");
  }, { tr: "luz", pausa: 0.6, som: [[0.3, "coro"]] }),
];
