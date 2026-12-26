// inclui: 16-pecas.js
const cochicho = (t, c, l, o = {}) => cenaculo(c, t, { luz: o.luz ?? 0.6 }) + cam(c, clarao(540, 900, 640, 0.6) + G14(t, l) + (o.frente ?? ""));
const ondeSepulcro = (c, t, n, u, luz) => campo(c, t, n, { semArvore: 1, semFlor: 1 }) + cam(c, sepulcro(620, 1210, LARGO ? 1.45 : 1.35, u, t, luz) + g(60, 1220, 1.2, oliveira(t, 1, n === "noite" ? 1 : 0)) + g(-260, 1210, 1.25, oliveira(t, 2, n === "noite" ? 1 : 0)) + (LARGO ? g(1400, 1210, 1.25, oliveira(t, 3, n === "noite" ? 1 : 0)) : ""));
const dedos = (t, x, y, s, f, o = {}) => ap("tome", x, y, s, t, { pose: "pilha", olhar: S(t * 5) * 0.5, cima: -0.4, ...o });
const planos = [
  Q16(1, 16, "Um pouco, e já não me vereis;", (t, d) => {
    const c = Z(t, d, 1, 1.1);
    return ondeSepulcro(c, t, "noite", 0, 0) + multiplica("#5a5a90", 0.25) + cam(c, clarao(230, 1100, 300, 0.7) + madalena(LARGO ? 150 : 210, 1250, 2, t, { dir: 1, pose: "abraca", cara: "triste", olhar: 0.6, cima: -0.3, lagrima: 1 }) + g(330, 1262, 1, lamparina(t)));
  }, { tr: "luz", musica: "noite", som: [[0.1, "vento"], [0.5, "sombra"]] }),
  Q16(1, 16, "e outra vez um pouco, e me vereis,", (t, d) => {
    const c = Z(t, d, 1, 1.1), u = ease(t / 1);
    return ondeSepulcro(c, t, "madrugada", u, 1) + cam(c, clarao(640, 1080, 520 * u, 0.95) + raios(640, 1060, 900 * u + 1, t, 28, 0.5) + vivo(LARGO ? 640 : 600, 1250, 2.35, t, { pose: "acolhe", cara: "riso", olhar: -0.5, luz: 0.7 }) + vezes(8, (i) => g(-300 + i * 230, 1300 + (i % 2) * 24, 1.1 * pop(t, 0.4 + i * 0.08), flor(t, i, ["#fff", "#ffd27a", "#ffb0c8"][i % 3])))) + bando(820, 330, t, 5, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q16(1, 16, "porque vou para o Pai.”", (t, d) => {
    const u = ease(t / d);
    return ceuAberto(t, "madrugada", 80) + nuvens(t, lerp(620, 760, u), 6, "#f0c0c8") + cam(Z(t, d, 1, 1.05), vivo(540, lerp(1160, 1020, u), 2.1, t, { pose: "ceu14", cara: "feliz", cima: 0.9, olhar: 0.1 })) + nuvens(t + 3, 1130, 10, "#fff") + ret("#fff", 0);
  }, { tr: "sobe", som: [[0.2, "vento"]], pausa: 0.8 }),
  Q16(2, 17, "Então alguns dos seus discípulos disseram uns aos outros:", (t, d) => {
    const c = pan(t, d, 470, 610, 1.1);
    return cochicho(t, c, [["J", 540, 1130, 1.75, { cara: "feliz", olhar: 0, cima: -0.5, pose: "maos" }], ["tiago", 60, 1250, 2.05, { dir: 1, pose: "cochicha", fala: 1, olhar: 0.8, cara: "surpresa" }], ["andre", 290, 1262, 2, { dir: -1, pose: "queixo14", olhar: 0.8, cara: "surpresa" }], ["tadeu", 800, 1262, 2, { dir: 1, pose: "coca16", olhar: 0.8, cara: "surpresa" }], ["simao", 1030, 1250, 2.05, { dir: -1, pose: "cochicha", fala: 1, olhar: 0.8, cara: "surpresa" }], ["mateus", -190, 1235, 1.95, { olhar: 0.8 }], ["menor", 1280, 1235, 1.95, { dir: -1, olhar: 0.8 }]]);
  }, { tr: "funde", musica: "caminho" }),
  Q16(2, 17, "“Que quer dizer isto que ele nos diz:", (t, d) => {
    const c = Z(t, d, 1.05, 1.16, 540);
    return cochicho(t, c, [["bartolomeu", -80, 1220, 1.95, { olhar: 0.8, pose: "queixo14", cara: "surpresa" }], ["mateus", 1170, 1220, 1.95, { dir: -1, olhar: 0.8, pose: "maos", cara: "surpresa" }], ["filipe", 330, 1250, 2.3, { dir: 1, fala: 1, pose: "espreita", olhar: 0.7 }], ["andre", 760, 1250, 2.25, { dir: -1, pose: "coca16", cara: "surpresa", olhar: 0.7, cima: 0.4 }]]);
  }),
  Q16(3, 17, "‘Um pouco, e já não me vereis;", (t, d) => {
    const u = ease((t - 0.9) / 0.4), c = Z(t, d, 1.05, 1.12, 540);
    return cochicho(t, c, [["joao", -60, 1215, 1.9, { cara: "riso", olhar: 0.8 }], ["tiago", 1140, 1215, 1.9, { dir: -1, cara: "surpresa", olhar: 0.8 }], ["tome", 540, 1250, 2.4, { pose: [[0, "pouquinho"], [0.9, "some16"]], cara: "surpresa", olhar: 0 }]], { luz: 0.7, frente: maosNosOlhos(540, 1250, 2.4, 0, u) });
  }, { som: [[0.9, "batida"]] }),
  Q16(3, 17, "e outra vez um pouco, e me vereis’,", (t, d) => {
    const c = Z(t, d, 1.12, 1.18, 540);
    return cochicho(t, c, [["joao", -60, 1215, 1.9, { cara: "riso", olhar: 0.8 }], ["tiago", 1140, 1215, 1.9, { dir: -1, cara: "riso", olhar: 0.8 }], ["tome", 540, 1250, 2.4, { pose: "some16", cara: [[0, "surpresa"], [1.2, "riso"]], olhar: [[1.3, -0.5], [1.9, 0.5]] }]], { luz: 0.7, frente: maosNosOlhos(540, 1250, 2.4, ease((t - 1) / 0.35)) });
  }, { som: [[1.5, "risada"]] }),
  Q16(3, 17, "e: ‘Porque eu vou para o Pai’?”", (t, d) => {
    const c = Z(t, d, 1.02, 1.16, 540, 760);
    return noTerraco(t, c, [["pedro", 290, 1255, 2.25, { dir: 1, pose: "umDedo", olhar: 0.6, cima: 0.9, cara: "surpresa", fala: 1 }], ["filipe", 760, 1262, 2.2, { dir: -1, pose: "testa", cima: 1, olhar: 0.4, cara: "surpresa" }], ["bartolomeu", -60, 1225, 1.95, { cima: 0.8, olhar: 0.8, cara: "surpresa" }], ["simao", 1120, 1225, 1.95, { dir: -1, cima: 0.8, olhar: 0.6, cara: "surpresa" }]]) + cam(c, clarao(540, 420, 260, 0.8) + g(540, 420, 0.8 + S(t * 3) * 0.06, `<path d="M0 -80 L14 -14 L80 0 L14 14 L0 80 L-14 14 L-80 0 L-14 -14Z" fill="#fff6c8"/>`), 0.3);
  }, { tr: "luz", som: [[0.1, "vento"]], pausa: 0.6 }),
  Q16(4, 18, "E diziam:", (t, d) => {
    const c = Z(t, d, 1.02, 1.1);
    return noTerraco(t, c, [["mateus", 90, 1235, 2.05, { dir: 1, fala: 1, pose: "abre14", olhar: 0.7 }], ["menor", 350, 1262, 2.05, { dir: -1, pose: "nega", olhar: 0.6, cara: "surpresa" }], ["tadeu", 720, 1262, 2.05, { dir: 1, fala: 1, pose: "maos", olhar: 0.7 }], ["bartolomeu", 980, 1235, 2.05, { dir: -1, pose: "coca16", olhar: 0.7, cara: "surpresa" }], ["andre", -170, 1220, 1.95, {}], ["tiago", 1240, 1220, 1.95, {}]]);
  }, { tr: "desliza" }),
  Q16(4, 18, "“Que quer dizer este ‘um pouco’ de que ele fala?", (t, d) => {
    const c = Z(t, d, 1.06, 1.18, 540), n = Math.floor(t * 1.6) % 4;
    return noTerraco(t, c, [["filipe", 60, 1225, 2, { dir: 1, cara: "surpresa", olhar: 0.8, cima: -0.3 }], ["mateus", 1020, 1225, 2, { dir: -1, cara: "surpresa", olhar: 0.8, cima: -0.3 }], ["tome", 540, 1250, 2.35, { fala: 1, pose: "pouquinho", olhar: S(t * 4) * 0.7, cima: 0.4, cara: "surpresa" }]], { lua: 200 }) + vezes(3, (i) => (i < n ? g(400 + i * 140, 400, 1.25 * pop((t * 1.6) % 4, i + 1, 0.3), [`<circle r="42" fill="#fdf3cf"/>`, `<circle r="42" fill="${OURO}"/>${vezes(8, (k) => `<path d="M0 -54 V-72" stroke="${OURO}" stroke-width="9" stroke-linecap="round" transform="rotate(${k * 45})"/>`)}`, `<path d="M-28 -46 H28 Q28 -14 4 0 Q28 14 28 46 H-28 Q-28 14 -4 0 Q-28 -14 -28 -46Z" fill="#fff3d6"/><path d="M-36 -48 H36 M-36 48 H36" stroke="#a5713f" stroke-width="13" stroke-linecap="round"/><path d="M-18 42 Q0 10 18 42Z" fill="#e8b45c"/>`][i]) : ""));
  }, {}),
  Q16(4, 18, "Não sabemos o que ele quer dizer.”", (t, d) => {
    const c = Z(t, d, 1, 1.08), l = ["andre", "filipe", "tadeu", "tiago", "menor", "bartolomeu", "simao"], xs = LARGO ? [-300, -20, 260, 540, 820, 1100, 1380] : [-60, 170, 370, 560, 750, 940, 1150];
    return noTerraco(t, c, l.map((n, i) => [n, xs[i], 1225 + (i % 2) * 28, LARGO ? 2.05 : 1.85, { cara: "surpresa", pose: t > 0.3 + i * 0.18 ? ["abre14", "coca16", "queixo14"][LARGO ? i % 3 : 1 + (i % 2)] : "maos", olhar: [[0, 0.6], [0.6 + i * 0.15, -0.6]] }]));
  }, { tr: "funde", pausa: 0.8 }),
  Q16(5, 19, "Jesus percebeu que queriam interrogá-lo e lhes disse:", (t, d) => {
    const c = Z(t, d, 1.02, 1.22, 540);
    return noTerraco(t, c, [["tiago", 60, 1200, 1.9, { cara: [[0, "surpresa"], [1.2, "feliz"]], olhar: 0.8 }], ["simao", 1030, 1200, 1.9, { cara: [[0, "surpresa"], [1.2, "feliz"]], olhar: 0.8 }], ["tome", 240, 1250, 2.05, { cara: "surpresa", pose: [[0, "cochicha"], [1.1, "maos"]], olhar: [[0, -0.7], [1.1, 0.8]] }], ["filipe", 860, 1250, 2.05, { cara: "surpresa", pose: [[0, "cochicha"], [1.1, "maos"]], olhar: [[0, -0.7], [1.1, 0.8]] }], ["J", 540, 1225, 2.3, { pose: [[0, "parado"], [1.2, "maos"]], cara: [[0, "feliz"], [1.2, "riso"]], olhar: [[0, -0.9], [0.7, 0.9], [1.5, 0]] }]]);
  }, { tr: "luz", musica: "sereno" }),
  Q16(5, 19, "“Vós perguntais uns aos outros", (t, d) => {
    const c = Z(t, d, 1.28, 1.4, 540, 800);
    return noTerraco(t, c, [["J", 540, 1290, 2.6, { fala: 1, pose: "maos", olhar: [[0, -0.7], [0.9, 0.7]], cara: "riso" }], ["tome", 90, 1290, 2.2, { dir: 1, cara: "surpresa", olhar: 0.8 }], ["filipe", 1000, 1290, 2.2, { dir: -1, cara: "surpresa", olhar: 0.8 }]]);
  }, {}),
  Q16(5, 19, "o que eu quis dizer quando falei:", (t, d) => {
    const c = Z(t, d, 1.05, 1.15, 560);
    return noTerraco(t, c, [["bartolomeu", 1100, 1205, 1.9, {}], ["andre", -30, 1205, 1.9, {}], ["J", 370, 1235, 2.35, { dir: 1, pose: [[0, "maos"], [0.5, "umDedo"]], fala: 1, olhar: 0.7 }], ["tome", 760, 1245, 2.15, { dir: -1, pose: "coca16", cara: "surpresa", olhar: 0.7 }]]);
  }, { tr: "funde" }),
  Q16(6, 19, "‘Um pouco, e já não me vereis;", (t, d) => {
    const c = Z(t, d, 1, 1.1), u = t / d;
    return campo(c, t, "tarde", { semFlor: 1 }) + multiplica("#4a3f70", 0.6 * u) + `<circle cx="780" cy="${n1(560 + u * 420)}" r="86" fill="#ffd27a"/>` + cam(c, monte(1010, 34, 1.2, "#7d6a86") + monte(1090, 24, 3, "#6a5a78") + `<path d="M520 1080 Q640 1120 420 1400 L380 2400 H820 L760 1400 Q720 1130 600 1080Z" fill="#a08a94" opacity=".7"/>` + J(560, 1130, 1.5, t, { dir: 1, anda: "anda", pose: undefined, olhar: 0.5 }) + G14(t, [["joao", 130, 1290, 2.05, { cara: "triste", olhar: 0.7, cima: 0.3 }], ["pedro", 960, 1300, 2.05, { cara: "triste", olhar: 0.7, cima: 0.3 }], ["tadeu", -110, 1270, 1.95, { cara: "triste", olhar: 0.7 }], ["simao", 1200, 1270, 1.95, { cara: "triste", olhar: 0.7 }]]));
  }, { tr: "funde", musica: "noite", som: [[0.1, "passos"]] }),
  Q16(6, 19, "e outra vez um pouco, e me vereis.’", (t, d) => {
    const c = Z(t, d, 1.02, 1.1), u = ease(t / d);
    return campo(c, t, "madrugada", {}) + clarao(560, lerp(950, 760, u), 1000, 0.95) + raios(560, lerp(950, 800, u), 1300, t, 34, 0.45) + cam(c, vivo(560, 1200, 2.3, t, { anda: t < 0.9 ? "anda" : 0, pose: "acolhe", cara: "riso", luz: 0.7 }) + G14(t, [["joao", 150, 1290, 2.05, { cara: "riso", pose: "alegria", olhar: 0.8, cima: 0.2 }], ["pedro", 960, 1300, 2.05, { cara: "riso", pose: "ora", olhar: 0.8, cima: 0.2 }], ["tadeu", -110, 1270, 1.95, { cara: "riso", olhar: 0.7 }], ["simao", 1200, 1270, 1.95, { cara: "riso", olhar: 0.7 }]]));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]], pausa: 0.8 }),
];
