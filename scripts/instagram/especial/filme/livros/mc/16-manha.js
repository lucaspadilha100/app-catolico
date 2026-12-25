// inclui: 16-pecas.js
const trio = (t, xs, y, s, f = () => ({})) => xs.map((x, i) => dama(i, x, y + (i === 1 ? 24 : 0), s, t, { mao: comJarro(i), pose: "jarro", ...f(i) })).join("");
const cidade = (c, t, n, luz = 1) => aldeia(c, t, n, luz);

const planos = [
  N(1, 1, "Quando passou o sábado,", (t, d) => {
    const c = chaves(t, [[0, 540, 560, 0.98], [d, 540, 760, 1.05]]);
    return cidade(c, t, "noite") + `<circle cx="800" cy="400" r="84" fill="#fdf3cf"/>` + clarao(800, 400, 460, 0.45) + multiplica("#4a5aa8", 0.22) + cam(c, [0, 1, 2].map((i) => { const x = lerp(-420 + i * 240, 250 + i * 270, sai(t / (d * 0.9))); return clarao(x + 80, 990, 260, 0.75) + dama(i, x, 1210 + (i % 2) * 24, 1.9, t, { anda: "anda", pose: "lampada", cara: "triste", olhar: 0.6, mao: g(0, -14, 0.9, lamparina(t + i)) }); }).join(""));
  }, { musica: "noite", som: [[0.2, "vento"], [0.8, "passos"]] }),
  N(1, 1, "Maria Madalena,", (t, d) => cidade([540, 700, 1.35], t, "noite") + multiplica("#4a5aa8", 0.25) + clarao(700, 1060, 700, 0.9) + dama(0, 540, 1520, lerp(3.4, 3.7, ease(t / d)), t, { pose: "lampada", cara: [[0, "triste"], [0.7, "feliz"]], olhar: [[0, -0.5], [0.8, 0.3]], cima: 0.2, mao: g(0, -14, 0.9, lamparina(t)) }), { tr: "luz" }),
  N(1, 1, "Maria, mãe de Tiago, e Salomé", (t, d) => {
    const c = chaves(t, [[0, 470, 760, 1.08], [d * 0.5, 600, 760, 1.08], [d, 610, 760, 1.12]]);
    return cidade([540, 700, 1.35], t, "noite") + multiplica("#4a5aa8", 0.25) + clarao(540, 900, 800, 0.85) + cam(c, dama(1, 290, 1340, 2.85, t, { pose: "peito", cara: "feliz", olhar: [[0, 0], [1, 0.7]] }) + dama(2, 810, 1330, 2.85, t, { dir: -1, pose: "maos", cara: [[0, "feliz"], [1.1, "riso"]], olhar: [[0, 0.7], [1.2, 0]] }));
  }, {}),
  N(1, 1, "compraram aromas", (t, d) => {
    const c = [510, 780, lerp(1, 1.08, t / d)];
    return cidade(c, t, "noite") + multiplica("#4a5aa8", 0.2) + cam(c, clarao(640, 860, 760, 0.95) + `<path d="M330 1140 V560 M1130 1140 V560" stroke="#6b4426" stroke-width="22"/>` + P("idoso", 820, 1160, 2.1, t, { dir: -1, pose: "oferece", cara: "riso", fala: 1, olhar: 0.7, mao: g(0, -20, 1, jarro("#b06a94", 0.8)) }) + g(730, 1130, 1, `<rect x="-400" y="-120" width="800" height="150" rx="14" fill="#a56d3f"/><rect x="-420" y="-140" width="840" height="36" rx="12" fill="#c98a4f"/>${[-330, -210, 230, 340].map((x, i) => g(x, -186, 1, jarro(["#5f9fb0", "#d98a4a", "#7a9b5f", "#c94f5c"][i], 0.95))).join("")}${vezes(6, (i) => { const u = (t * 0.5 + i / 6) % 1; return `<path d="M${n1(-330 + (i % 4) * 190)} ${n1(-270 - u * 150)} q26 -30 0 -60 t0 -60" stroke="${["#ffe28a", "#f6b7d0", "#b9e3c0"][i % 3]}" stroke-width="12" fill="none" stroke-linecap="round" opacity="${(0.8 * S(u * PI)).toFixed(2)}"/>`; })}`) + `<path d="M280 570 L390 410 H1070 L1180 570Z" fill="#c2384a"/><path d="M390 410 L280 570 H400 L470 410Z M570 410 L535 570 H690 L690 410Z M810 410 L845 570 H980 L920 410Z" fill="#fff3da"/>` + dama(0, 170, 1230, 2.3, t, { pose: [[0, "peito"], [0.9, "leva"]], cara: "feliz", olhar: 0.7 }) + dama(1, -120, 1210, 2.1, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + g(1290, 1230, [-1.35, 1.35], jumento(t)));
  }, { tr: "desliza", som: [[0.4, "batida"]] }),
  N(1, 1, "para ir embalsamar Jesus.", (t, d) => {
    const c = [540, 780, lerp(1, 1.06, t / d)];
    return cidade(c, t, "noite") + multiplica("#4a5aa8", 0.25) + cam(c, clarao(540, 960, 700, 0.8) + trio(t, [180, 540, 900], 1250, 2, () => ({ cara: "triste", cima: -0.3 }))) + sonho(540, 385, 0.72 * pop(t, 0.2, 0.5), "s16a", `<rect x="-300" y="-220" width="600" height="440" fill="#8f86c0"/><path d="M-300 90 Q0 50 300 90 V240 H-300Z" fill="#6f9a72"/>${sepulcro(0, 130, 0.62, 0, t)}`);
  }, { tr: "funde" }),
  N(2, 2, "No primeiro dia da semana,", (t, d) => {
    const u = ease(t / d), c = [540, 760, lerp(1.08, 1, u)];
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + op(1 - u, estrelas(t, 50, 700)) + cam(c, clarao(540, 1040 - 90 * u, 760 * (0.4 + 0.6 * u), 0.9), 0.3) + cam(c, monte(1000, 60, 1, "#a08aa0"), 0.4) + cam(c, vezes(8, (i) => g(-420 + i * 280, 1090, 0.75, casa(230, 260 + (i % 3) * 60, ["#f0dcb4", "#e6cfa0"][i % 2]))), 0.7) + cam(c, `<path d="M-900 1090 H2300 V2400 H-900Z" fill="#9aa86a"/><rect x="200" y="1000" width="680" height="150" fill="#d9bd8a"/><rect x="170" y="980" width="740" height="40" rx="12" fill="#b98d58"/>` + g(540, 975, 2.5, galinha(t, 0, { susto: t > d * 0.35 ? 1 : 0 }))) + bando(200 + 400 * u, 420, t, 5, "#fff");
  }, { tr: "funde", musica: "sereno", som: [[0.9, "passaros"]] }),
  N(2, 2, "saindo bem cedo,", (t, d) => {
    const x = 190 + t * 130, c = [540, 780, 1.03];
    return cidade(c, t, "madrugada", 0.5) + cam(c, trio(t, [x, x + 260, x + 520], 1215, 2.05, () => ({ anda: "anda", cara: "triste", olhar: 0.6 })));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.9, "passos"]] }),
  N(2, 2, "chegaram ao sepulcro", (t, d) => {
    const x = 60 + t * 150, c = [lerp(480, 600, t / d), 780, 1.02];
    return jardim(c, t, "ouro", { cruz: 930 }) + cam(c, trio(t, [x, x + 240, x + 480], 1220, 1.95, (i) => ({ anda: "anda", cara: "triste", olhar: 0.7, cima: 0.1 })) + g(1240, 1160, 1.8, arvore(t, 2)));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "passaros"]] }),
  N(2, 2, "quando o sol já tinha nascido.", (t, d) => {
    const u = ease(t / d), c = [540, 760, lerp(1.06, 1, u)], y = lerp(900, 600, u);
    return jardim(c, t, "ouro", { sol: [540, y], semCruz: 1, flor: 0.7 + 0.5 * u }) + clarao(540, y, 900 * u, 0.6) + cam(c, trio(t, [300, 540, 780], 1210, 1.75, (i) => ({ cara: "feliz", olhar: 0, cima: 0.6 }))) + bando(120 + 500 * u, 360, t, 6, "#fff");
  }, { som: [[0.2, "passaros"], [1, "coro"]] }),
  N(3, 3, "Diziam entre si: “Quem vai remover para nós", (t, d) => {
    const x = 180 + t * 35, c = [540, 780, 1.06];
    return jardim(c, t, "ouro", { cruz: 200 }) + cam(c, dama(1, x, 1230, 2.35, t, { anda: "anda", pose: "jarro", mao: comJarro(1), cara: "triste", olhar: 0.7 }) + dama(2, x + 310, 1220, 2.35, t, { anda: "anda", pose: "prega", cara: "surpresa", fala: 1, olhar: [[0, -0.7], [1.4, 0.7]] }) + dama(0, x + 625, 1235, 2.35, t, { dir: 1, anda: "anda", pose: "jarro", mao: comJarro(0), cara: "triste", olhar: -0.6 }));
  }, { tr: "desliza", som: [[0.2, "passos"], [1.2, "passos"]] }),
  N(3, 3, "a pedra da entrada do sepulcro?”", (t, d) => {
    const e = Math.max(0, S(t * 6)) * 14, c = [540, 760, lerp(1, 1.08, t / d)];
    return jardim(c, t, "ouro", { semCruz: 1 }) + cam(c, clarao(540, 780, 700, 0.6) + `<path d="M-900 1185 Q540 1150 2300 1185 V1300 H-900Z" fill="#efd9a0"/>` + g(720 + e * 0.5, 870, 1, rochedo(2.15, e * 0.4)) + [2, 1, 0].map((i) => dama(i, 60 + i * 120 + e, 1210 + (i % 2) * 20, 1.55, t, { pose: "empurra", tomba: 14, cara: i === 1 ? "surpresa" : "triste", olhar: 0.8 })).join("") + vezes(4, (i) => { const u = (t * 1.5 + i / 4) % 1; return `<path d="M${n1(200 + i * 60)} ${n1(770 - u * 90)} q-10 18 0 26 q10 -8 0 -26Z" fill="#a9def5" opacity="${(1 - u).toFixed(2)}"/>`; }) + g(830, 548, 0.7, ave(t * 0.3, "#5f9fc9")));
  }, { tr: "funde", som: [[0.3, "batida"], [1.3, "batida"]] }),
  N(4, 4, "Mas, olhando, viram", (t, d) => {
    const u = ease((t - 0.3) / 0.5), c = [540, 780, lerp(1.02, 1.12, t / d)];
    return jardim(c, t, "ouro", { cruz: 540 }) + cam(c, trio(t, [200, 540, 880], 1370, 2.7, (i) => ({ cara: [[0, "triste"], [0.4 + i * 0.12, "surpresa"]], olhar: [[0, -0.4], [0.4 + i * 0.1, 0.8]], cima: [[0, -0.3], [0.5 + i * 0.1, 0.4]] }))) + feixe(1500, 300, 300, 1300, 60, 520, 0.28 * u) + clarao(1180, 560, 700 * u, 0.55);
  }, { tr: "luz", som: [[0.4, "vento"]] }),
  N(4, 4, "que a pedra tinha sido removida;", (t, d) => {
    const c = chaves(t, [[0, 640, 900, 1.35], [d, 540, 780, 1]]);
    return jardim(c, t, "ouro", { tumulo: [600, 1150, 1.45, 1, 0.75 + 0.1 * S(t * 3)], semCruz: 1 }) + cam(c, trio(t, [-260, -60, 130], 1290, 1.7, () => ({ cara: "surpresa", olhar: 0.7, cima: 0.2 })));
  }, { musica: "gloria", som: [[0.1, "coro"]] }),
  N(4, 4, "e era uma pedra muito grande.", (t, d) => {
    const c = chaves(t, [[0, 600, 800, 1.1], [d, 540, 780, 0.98]]);
    return jardim(c, t, "ouro", { semCruz: 1 }) + cam(c, `<ellipse cx="700" cy="1196" rx="420" ry="34" fill="#000" opacity=".14"/>` + g(700, 800, 1, rochedo(2.65, 12)) + dama(0, 130, 1225, 1.55, t, { pose: "leva", cara: "surpresa", olhar: 0.7, cima: 0.9 }) + dama(1, -90, 1215, 1.5, t, { pose: "cobre", cara: "surpresa", olhar: 0.7, cima: 0.9 }) + dama(2, -290, 1215, 1.5, t, { pose: "jarro", mao: comJarro(2), cara: "surpresa", olhar: 0.7, cima: 0.9 }) + g(640 + S(t * 2) * 12, 392, 1, ave(t * 0.4, "#5f9fc9")));
  }, { som: [[0.8, "passaros"]] }),
  N(5, 5, "Entrando no sepulcro,", (t, d) => {
    const u = ease(t / (d * 0.95)), c = chaves(t, [[0, 40, 800, 1.1], [d, 260, 800, 1.05]]);
    return dentro(c, t) + cam(c, trio(t, [lerp(-330, 330, u), lerp(-500, 90, u), lerp(-680, -140, u)], 1230, 2, (i) => ({ anda: "anda", pose: i ? "jarro" : "leva", mao: i ? comJarro(i) : undefined, cara: "surpresa", olhar: 0.7 })));
  }, { tr: "funde", som: [[0.1, "passos"], [0.9, "passos"]] }),
  N(5, 5, "viram um jovem sentado do lado direito,", (t, d) => {
    const c = chaves(t, [[0, 300, 800, 1.1], [d * 0.45, 600, 780, 1.02], [d, 620, 780, 1.1]]);
    return dentro(c, t, { panos: 1190 }) + cam(c, anjo(830, 1012, 2.05, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }) + dama(0, 330, 1250, 2.1, t, { pose: [[0, "peito"], [0.8, "cobre"]], cara: "surpresa", olhar: 0.8, cima: 0.2 }) + dama(1, 80, 1240, 2, t, { pose: "jarro", mao: comJarro(1), cara: "surpresa", olhar: 0.8 }) + dama(2, -160, 1240, 2, t, { pose: "tapa", cara: "surpresa", olhar: 0.8 }));
  }, { tr: "luz", som: [[0.5, "coro"]] }),
  N(5, 5, "vestido de branco,", (t, d) => dentro([800, 760, 1.2], t, { panos: 1190 }) + clarao(540, 760, 900, 1) + raios(540, 760, 1200, t, 28, 0.5) + P("anjo", 540, 1480, lerp(3.1, 3.4, ease(t / d)), t, { pose: "maos", cara: "feliz", olhar: [[0, 0], [0.9, -0.5]] }) + poeira(t, 24), { tr: "luz" }),
  N(5, 5, "e ficaram muito assustadas.", (t, d) => {
    const [a, b] = treme(t, 4), c = [540, 780, lerp(1.04, 1.14, t / d)], q = salto(t - 0.5, 0, 0, 0.1), v = cl((t - 0.3) / 0.45);
    return dentro([300, 800, 1.1], t) + cam(c, `<g transform="translate(${n1(a)} ${n1(b)})">` + dama(1, 170, 1270, 2.25, t, { pose: "abraca", tomba: 3, cara: "surpresa", olhar: 0.7 }) + dama(2, 915, 1270, 2.25, t, { dir: -1, pose: "abraca", tomba: 3, cara: "surpresa", olhar: 0.7 }) + dama(0, 545, 1300, 2.35, t, { pose: "tapa", cara: "surpresa", olhar: 0.5 }) + "</g>" + g(lerp(780, 860, v), lerp(1010, 1300, v * v) + q, 1.1, jarro(JARROS[2]), 100 * v));
  }, { som: [[0.7, "batida"]] }),
  N(6, 6, "Ele lhes disse: “Não tenhais medo.", (t, d) => {
    const c = [600, 780, lerp(1.02, 1.12, t / d)];
    return dentro(c, t, { panos: 1190 }) + cam(c, anjo(830, 1012, 2.15, t, { dir: -1, pose: [[0, "maos"], [0.6, "leva"]], cara: "riso", fala: 1, olhar: 0.7, cima: -0.2 }) + dama(1, 70, 1245, 2, t, { pose: "abraca", cara: "surpresa", olhar: 0.8 }) + dama(0, 330, 1255, 2.15, t, { pose: [[0, "tapa"], [1.4, "peito"]], cara: [[0, "surpresa"], [1.5, "feliz"]], olhar: 0.8, cima: 0.2 }) + dama(2, -170, 1245, 2, t, { pose: "tapa", cara: "surpresa", olhar: 0.8 }));
  }, { tr: "desliza" }),
  N(6, 6, "Procurais Jesus Nazareno,", (t, d) => {
    const c = [540, 760, lerp(1.04, 1.12, t / d)];
    return colinas(c, t, "ouro") + clarao(540, 760, 900, 0.7) + cam(c, P("jesus", 540, 1220, 2.5, t, { pose: "oferece", cara: "riso", olhar: S(t * 2) * 0.6 }) + P("menina", 200, 1250, 2.4, t, { pose: "alegria", cara: "riso", olhar: 0.7, k: 3 }) + P("menino2", 890, 1250, 2.4, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7, k: 6 }) + g(-130, 1240, 1.5, ovelha(t)) + g(1250, 1240, [-1.5, 1.5], ovelha(t, 2))) + op(0.8, `<rect width="1080" height="1920" fill="#fff1c8" opacity=".28"/>`);
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  N(6, 6, "que foi crucificado.", (t, d) => {
    const c = [540, 760, lerp(1, 1.1, t / d)];
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(540, 700, 760, 0.8), 0.3) + cam(c, nuvem(-160 + t * 10, 380, 1.4, 0.8, "#8a5f80") + nuvem(860 + t * 8, 330, 1.2, 0.8, "#8a5f80"), 0.3) + cam(c, `<path d="M-900 1200 Q540 850 2000 1200 V2400 H-900Z" fill="#4a3450"/>` + cruzes(540, 1050, 1.45, "#3a2842")) + feixe(540, 100, 540, 1100, 60, 220, 0.6);
  }, { som: [[0.1, "vento"]] }),
  N(6, 6, "Ele ressuscitou,", (t, d) => {
    const u = sai(t / 0.7), c = chaves(t, [[0, 540, 820, 1.2], [d, 540, 760, 1]]);
    return jardim(c, t, "ouro", { tumulo: [540, 1150, 1.6, 1, 1], semCruz: 1, flor: 0.4 + 0.9 * u }) + clarao(540, 760, 1200 * u, 1) + raios(540, 760, 1500 * u, t, 32, 0.7) + cam(c, jesus(540, 1230, 2.6, t, { pose: [[0, "maos"], [0.35, "abre"]], cara: "riso", olhar: 0 })) + faiscas(540, 760, t, 0.15, 36, 760) + bando(200 + t * 260, 380, t, 6, "#fff");
  }, { tr: "luz", som: [[0, "explosao"], [0.2, "coro"]] }),
  N(6, 6, "não está aqui.", (t, d) => {
    const c = [660, 790, lerp(1.02, 1.1, t / d)];
    return dentro(c, t, { panos: 560 }) + cam(c, clarao(560, 900, 420, 0.8) + anjo(900, 1012, 2.1, t, { dir: -1, pose: [[0, "maos"], [0.4, "abre"]], cara: "riso", fala: 1, olhar: 0.5 }) + dama(0, 250, 1260, 2.1, t, { pose: "peito", cara: "surpresa", olhar: 0.8 }));
  }, { tr: "funde" }),
  N(6, 6, "Eis o lugar onde o puseram.", (t, d) => {
    const c = chaves(t, [[0, 800, 860, 1.2], [d, 800, 900, 1.4]]);
    return ret("#c3a9a4") + dentro(c, t, { semPanos: 1 }) + cam(c, feixe(800, 200, 800, 1010, 130, 300, 0.75) + clarao(800, 960, 560, 0.9) + g(755, 992, 1.7, lencois) + vezes(3, (i) => g(560 + i * 240, 1200, 1.1 * pop(t, 0.4 + i * 0.25, 0.5), flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i])))) + poeira(t, 30);
  }, { som: [[0.3, "vento"]] }),
  N(7, 7, "Mas ide e dizei aos seus discípulos e a Pedro", (t, d) => {
    const c = [540, 780, lerp(1, 1.06, t / d)];
    return dentro([700, 780, 1.05], t, { panos: 1190 }) + cam(c, anjo(300, 1040, 2.3, t, { pose: "aponta", cara: "riso", fala: 1, olhar: 0.7 })) + sonho(800, 590, 0.95 * pop(t, 0.4, 0.5), "s16b", `<rect x="-300" y="-220" width="600" height="440" fill="#e8b98a"/><rect x="-300" y="110" width="600" height="120" fill="#a56f42"/>${apostolo(1, -170, 190, 1.05, t, { pose: "peito", cara: "triste" })}${apostolo(3, 180, 190, 1.05, t, { dir: -1, pose: "peito", cara: "triste" })}${apostolo(0, 0, 250, 1.4, t, { pose: "maos", cara: "triste", cima: -0.5, lagrima: 1 })}`);
  }, { tr: "luz" }),
  N(7, 7, "que ele vai adiante de vós", (t, d) => {
    const x = 330 + t * 170, c = [lerp(520, 640, t / d), 780, 1.02];
    return colinas(c, t, "ouro") + cam(c, `<path d="M-900 1150 Q200 1110 1000 1150 T2400 1130 V1290 Q1500 1260 700 1292 T-900 1300Z" fill="#efd9a0"/>` + jesus(x, 1215, 2.3, t, { anda: "anda", pose: [[0, "parado"], [0.8, "acena"]], cara: "riso", olhar: [[0, 0.6], [0.8, -0.6]] }) + vezes(4, (i) => g(x - 330 - i * 190, 1240 - Math.abs(S(t * 6 + i)) * 20, 1.1, ovelha(t * 3, i))) + vezes(8, (i) => g(-200 + i * 190, 1330, 1.1 * cl((x - (-200 + i * 190)) / 200 + 0.4), flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3]))));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "passaros"]] }),
  N(7, 7, "e vos espera na Galileia.", (t, d) => {
    const c = [540, 760, lerp(1.08, 1, t / d)];
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 820, 800, 1), 0.2) + cam(c, monte(860, 60, 1, "#d9b28a"), 0.35) + cam(c, `<rect x="-900" y="880" width="2900" height="300" fill="#4a9cc4"/>${vezes(18, (i) => `<path d="M${n1(((sem(i) * 2400 + t * 50) % 2400) - 700)} ${n1(905 + sem(i + 8) * 200)} q34 -9 68 0" stroke="#fff6d2" stroke-opacity=".7" stroke-width="6" fill="none" stroke-linecap="round"/>`)}` + g(120 + t * 14, 1000, 0.5, barco(t)) + g(1000 - t * 10, 960, 0.36, barco(t + 1)), 0.6) + cam(c, `<path d="M-900 1130 Q540 1080 2300 1130 V2400 H-900Z" fill="#efd6a0"/>` + jesus(540, 1215, 2.3, t, { pose: [[0, "parado"], [0.6, "abre"]], cara: "riso" })) + letras("Galileia", 540, 400, 130, t, 0.3, OURO);
  }, { tr: "luz", som: [[0.2, "agua"]] }),
  N(7, 7, "Lá o vereis, como ele vos disse.”", (t, d) => {
    const c = [600, 780, lerp(1.02, 1.12, t / d)];
    return dentro(c, t, { panos: 1190 }) + cam(c, anjo(850, 1012, 2.1, t, { dir: -1, pose: [[0, "maos"], [0.5, "apontaAlto"]], cara: "riso", fala: 1, olhar: 0.7 }) + dama(1, 60, 1245, 2, t, { pose: "ora", cara: "riso", olhar: 0.8, lagrima: 1 }) + dama(0, 340, 1255, 2.15, t, { pose: "peito", cara: "riso", olhar: 0.8, lagrima: 1 }) + dama(2, -180, 1245, 2, t, { pose: "peito", cara: "surpresa", olhar: 0.8 }));
  }, { tr: "funde" }),
  N(8, 8, "Elas saíram e fugiram logo do sepulcro,", (t, d) => {
    const c = [lerp(600, 420, t / d), 780, 1.03], x = 600 - t * 290;
    return jardim(c, t, "ouro", { tumulo: [820, 1150, 1.4, 1, 0.7], cruz: -200 }) + cam(c, [2, 1, 0].map((i) => dama(i, x + i * 230 - 60, 1240 + (i % 2) * 24, 1.95, t, { dir: -1, anda: "corre", cara: "surpresa", olhar: 0.7, tomba: 8 })).join("") + vezes(8, (i) => { const u = (t * 1.4 + i / 8) % 1; return op((1 - u) * 0.6, `<circle cx="${n1(x + 120 + i * 80 + u * 60)}" cy="${n1(1250 - u * 40)}" r="${n1(16 + u * 20)}" fill="#fff3d0"/>`); }));
  }, { tr: "desliza", musica: "caminho", som: [[0, "passos"], [0.5, "passos"], [1, "passos"]] }),
  N(8, 8, "porque estavam tomadas de sobressalto e de pavor.", (t, d) => {
    const [a, b] = treme(t, 3), c = [540, 780, lerp(1.06, 1.16, t / d)];
    return jardim([540 - t * 220, 780, 1.1], t, "ouro", { semCruz: 1 }) + `<g transform="translate(${n1(a)} ${n1(b)})">` + cam(c, dama(1, 180, 1270, 2.4, t, { dir: -1, anda: "corre", pose: "cobre", cara: "surpresa", olhar: -0.6 }) + dama(0, 540, 1250, 2.5, t, { dir: -1, anda: "corre", pose: "peito", cara: "surpresa", olhar: 0.6 }) + dama(2, 900, 1270, 2.4, t, { dir: -1, anda: "corre", pose: "tapa", cara: "surpresa", olhar: 0.7 })) + "</g>" + rajada(t, 5);
  }, { som: [[0.1, "vento"], [0.6, "passos"], [1.4, "passos"]] }),
  N(8, 8, "E não disseram nada a ninguém,", (t, d) => {
    const x = 760 - t * 90, c = [540, 780, 1.04];
    return cidade(c, t, "dia", 0) + cam(c, P("idosa", 60, 1200, 2, t, { pose: "acena", cara: [[0, "riso"], [1.3, "surpresa"]], fala: 1, olhar: 0.7 }) + P("menino", -140, 1230, 2.1, t, { pose: "acena", cara: "riso", olhar: 0.7, k: 4 }) + [0, 1, 2].map((i) => dama(i, x + (i - 1) * 270, 1240 + (i % 2) * 22, 2.15, t, { dir: -1, anda: "anda", pose: "tapa", cara: "surpresa", olhar: [[0, 0.6], [0.9, -0.4]] })).join("") + g(1290, 1240, [-1.3, 1.3], jumento(t)));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  N(8, 8, "porque estavam cheias de medo.", (t, d) => {
    const u = ease((t - 0.6) / 1.2), c = [540, 790, lerp(1.04, 1.14, t / d)];
    return casaDentro(c, t) + multiplica("#5a5a90", 0.5 * (1 - u)) + feixe(860, 420, 480, 1500, 100, 420, 0.75 * u) + cam(c, clarao(540, 900, 640 * u, 0.7) + dama(1, 180, 1260, 2.35, t, { pose: "abraca", tomba: 7, cara: "triste", olhar: 0.6 }) + dama(2, 910, 1260, 2.35, t, { dir: -1, pose: "abraca", tomba: 7, cara: "triste", olhar: 0.6 }) + dama(0, 545, 1290, 2.5, t, { pose: "ora", cara: [[0, "triste"], [1.4, "feliz"]], olhar: [[0, 0], [1.2, 0.6]], cima: [[0, -0.4], [1.5, 0.6]] })) + (u > 0 ? poeira(t, 18) : "");
  }, { som: [[0.1, "vento"]] }),
];
