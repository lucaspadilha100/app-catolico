// inclui: 28-pecas.js
const correm = (t, x, y, s, f = () => ({})) => dama(1, x - 260 * s / 2, y, s, t, { anda: "corre", cara: "riso", olhar: 0.7, ...f(1) }) + dama(0, x + 90 * s / 2, y + 22, s * 1.03, t, { anda: "corre", cara: "riso", olhar: 0.7, ...f(0) });
const caminhoDoHorto = (c, t, n = "ouro") => horto(c, t, n, { semCruz: 1, flor: 1.2 });
const planos = [
  N28(8, 8, "Elas saíram logo do sepulcro,", (t, d) => {
    const u = t / d, c = [lerp(400, 620, u), 780, 1.03];
    return horto(c, t, "ouro", { tumulo: [40, 1150, 1.35, 1, 0.9], semCruz: 1, flor: 1 }) + cam(c, correm(t, lerp(200, 700, u), 1240, 2));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.6, "passos"]] }),
  N28(8, 8, "com medo e ao mesmo tempo com grande alegria,", (t, d) => caminhoDoHorto([540 + t * 200, 740, 1.3], t) + clarao(540, 760, 900, 0.5) + dama(1, 260, 1390 - Math.abs(S(t * 8)) * 16, 2.75, t, { pose: [[0, "abraca"], [1.4, "alegria"]], cara: [[0, "surpresa"], [1.3, "riso"]], olhar: 0.5, cima: 0.1 }) + dama(0, 790, 1410 - Math.abs(S(t * 8 + 1)) * 16, 2.85, t, { pose: [[0, "tapa"], [1, "noPeito"]], cara: [[0, "surpresa"], [0.9, "riso"]], lagrima: 1, olhar: [[0, 0.6], [1.3, -0.6]], cima: 0.2 }) + rajada(t, 4), { tr: "funde", som: [[0.2, "passos"], [0.8, "passos"], [1.4, "passos"]] }),
  N28(8, 8, "e correram para dar a notícia aos discípulos.", (t, d) => {
    const u = t / d, c = [lerp(480, 640, u), 780, 1.03];
    return estrada(c, t, "ouro") + cam(c, g(1230, 1130, 2, cidadinha) + g(1050 + 60 * u, 1255 - Math.abs(S(t * 9)) * 34, 1.2, galinha(t, 0, { corre: 1, susto: 1 })) + correm(t, lerp(240, 720, u), 1240, 2.05)) + bando(300 + t * 240, 400, t, 5, "#fff");
  }, { tr: "desliza", som: [[0.1, "passos"], [0.6, "passos"], [1.1, "passos"]] }),
  N28(9, 9, "E eis que Jesus lhes saiu ao encontro e disse:", (t, d) => {
    const u = ease(t / 1.2), c = zum(t, d, 1, 1.06, 580, 780);
    return caminhoDoHorto(c, t) + cam(c, jesus(810, 1225, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.9, "acolhe"]], cara: "riso", olhar: 0.7, luz: 0.5 + 0.5 * u }) + asDuas(t, [lerp(60, 330, u), lerp(-240, 40, u)], 1255, 2.1, () => (t < 1 ? { anda: "corre", cara: "riso", olhar: 0.7 } : { pose: "tapa", cara: "surpresa", olhar: 0.8, cima: 0.4 })));
  }, { tr: "luz", som: [[0.1, "passos"], [0.9, "coro"]] }),
  N28(9, 9, "“Deus vos salve.”", (t, d) => caminhoDoHorto([600, 720, 1.5], t) + jesus(540, 1490, lerp(3.05, 3.25, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.4, "acolhe"]], fala: 1, cara: "riso", olhar: 0.3, cima: -0.1 }) + borboletas(t, 3, 160, 520), { tr: "funde", musica: "gloria" }),
  N28(9, 9, "Elas se aproximaram, abraçaram os seus pés", (t, d) => {
    const u = ease(t / 0.9), c = chaves(t, [[0, 540, 780, 1], [d, 540, 920, 1.24]]);
    return caminhoDoHorto(c, t) + cam(c, jesus(540, 1235, 2.5, t, { pose: "acolhe", cara: "feliz", olhar: [[0, -0.4], [1.4, 0.4]], cima: -0.7 }) + dama(1, lerp(1060, 800, u), 1290, 2.1, t, { dir: -1, ...(t < 0.8 ? { anda: "anda", cara: "surpresa" } : { ajoelha: 1, inclina: 26, pose: "pes28", cara: "riso", lagrima: 1, cima: -0.4 }) }) + dama(0, lerp(20, 280, u), 1300, 2.15, t, t < 0.8 ? { anda: "anda", cara: "surpresa" } : { ajoelha: 1, inclina: 26, pose: "pes28", cara: "riso", lagrima: 1, cima: -0.4 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1.2, "coro"]] }),
  N28(9, 9, "e o adoraram.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 860);
    return caminhoDoHorto([540, 760, 1.5], t) + multiplica("#fff0cc", 0.3) + clarao(540, 700, 900, 0.9) + feixe(540, -200, 540, 1200, 160, 420, 0.5) + cam(c, `<path d="M255 640 L330 -400 H750 L825 640Z" fill="#fff"/><path d="M430 640 L450 -400 M640 640 L620 -400" stroke="#e8e0cf" stroke-width="10"/>` + pes(540, 960, 1.9, t) + [[0, 130, 1], [1, 950, -1]].map(([i, x, l]) => dama(i, x, 1370, 2.6, t, { dir: l, ajoelha: 1, inclina: 12, pose: "ora", cara: "reza", lagrima: 1, cima: -0.3 })).join("")) + poeira(t, 24);
  }, { tr: "luz", pausa: 0.5 }),
  N28(10, 10, "Então Jesus lhes disse: “Não temais.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return caminhoDoHorto(c, t) + cam(c, jesus(540, 1225, 2.55, t, { pose: [[0, "acolhe"], [1.2, "oferece"]], fala: [[0, 0], [1.1, 1]], cara: "riso", olhar: [[0, -0.5], [1.5, 0.5]], cima: -0.5 }) + dama(0, 170, 1310, 2.1, t, { ajoelha: 1, pose: "ora", cara: "riso", lagrima: 1, olhar: 0.7, cima: 0.7 }) + dama(1, 910, 1310, 2.05, t, { dir: -1, ajoelha: 1, pose: "peito", cara: "riso", olhar: 0.7, cima: 0.7 }));
  }, { tr: "funde" }),
  N28(10, 10, "Ide, levai a notícia aos meus irmãos,", (t, d) => {
    const c = zum(t, d, 1, 1.06);
    return caminhoDoHorto(c, t) + cam(c, g(1330, 1130, 1.5, cidadinha) + jesus(330, 1225, 2.45, t, { pose: "aponta", fala: 1, cara: "riso", olhar: 0.7 }) + dama(0, 680, 1250, 2.15, t, { dir: [[0, -1], [1.4, 1]], pose: "noPeito", cara: "riso", olhar: 0.7, cima: 0.2 }) + dama(1, 940, 1240, 2.05, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.2 }));
  }),
  N28(10, 10, "para que vão à Galileia; lá me verão.”", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return moldura(monteDaGalileia(c, t, "ouro", { luz: 1 }) + cam(c, grupo(t, [[4, 110, 1260, 1.35], [2, 250, 1275, 1.45], [0, 380, 1290, 1.5], [3, 700, 1290, 1.5], [1, 830, 1275, 1.45], [6, 970, 1260, 1.35]], (i, x) => ({ dir: x < 540 ? 1 : -1, pose: "ergue", cara: "riso", olhar: 0.5, cima: 0.7 })) + jesus(540, 1150, 1.9, t, { pose: "abre", cara: "riso", cima: -0.2 })), 0.6, "mold-28");
  }, { tr: "luz", pausa: 0.4, som: [[0.3, "coro"]] }),
];
