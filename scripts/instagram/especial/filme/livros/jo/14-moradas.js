// inclui: 14-pecas.js
const tristonhos = (n, i) => ({ cara: "triste", pose: ["maos", "peito", "queixo14"][i % 3], olhar: 0.7, cima: i % 2 ? -0.5 : 0.1 });
const planos = [
  Q14(1, 1, "“Não se perturbe o vosso coração.", (t, d) => ceia11(t, zum(t, d, 1.02, 1.2, 540, 840), { pose: [[0, "maos"], [0.5, "peito"]], fala: 1, cara: "feliz", olhar: [[0, -0.5], [1.4, 0.5]] }, tristonhos, { luz: 0.75 }), { tr: "luz" }),
  Q14(1, 1, "Credes em Deus;", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 800);
    return campo(c, t, "madrugada", { luz: 0.9 }) + clarao(540, 120, 900, 0.8) + cam(c, G14(t, [["tiago", 120, 1195, 1.75, { pose: "ora", cima: 0.8 }], ["andre", 960, 1195, 1.75, { pose: "ora", cima: 0.8, cara: "reza" }], ["pedro", 400, 1225, 2.1, { pose: "peito", cima: 0.9, olhar: 0.3 }], ["joao", 700, 1230, 2, { pose: "ora", cima: 0.9 }], ["tome", -120, 1190, 1.7, { pose: "peito", cima: 0.8 }], ["mateus", 1190, 1190, 1.7, { pose: "peito", cima: 0.8 }]]));
  }, { tr: "luz" }),
  Q14(1, 1, "crede também em mim.", (t, d) => {
    const u = ease(t / 0.9), c = zum(t, d, 1.04, 1.18, 560, LARGO ? 850 : 820);
    return mar(c, t, { tempestade: 1, atras: g(980, 1050, 0.62, barco(t), S(t * 2) * 4) + clarao(400, 850, 560, 0.9) + J(360, 1140, 2.3, t, { pose: "leva", cara: "feliz", olhar: 0.7, cima: -0.3 }) + ap("pedro", 740, lerp(1340, 1260, u), 2.2, t, { dir: -1, tomba: -8, pose: "leva", cara: [[0, "surpresa"], [1, "feliz"]], olhar: 0.7, cima: 0.7 }) });
  }, { som: [[0, "vento"], [0.3, "agua"]] }),
  Q14(2, 2, "Na casa de meu Pai há muitas moradas;", (t, d) => casaDoPai(chaves(t, [[0, 540, 900, 1.5], [d, 540, 760, 1]]), t, { f: 1 }), { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q14(2, 2, "se não fosse assim, eu vos teria dito.", (t, d) => salaPerto(t) + clarao(540, 800, 820, 0.8) + J(400, 1460, lerp(2.85, 3, ease(t / d)), t, { pose: [[0, "maos"], [0.5, "peito"]], fala: 1, cara: "feliz", olhar: 0.6 }) + ap("joao", 860, 1490, 2.6, t, { dir: -1, pose: "ora", cara: [[0, "triste"], [1.3, "feliz"]], olhar: 0.7, cima: 0.2 }), { tr: "funde" }),
  Q14(2, 2, "Pois vou preparar-vos um lugar.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 830), l = [-330, -170, 0, 160, 870, 1030, 1200, 1370];
    return casaDoPai(c, t, { ceu: "ouro", f: 0.4 }) + `<rect x="-1500" y="-900" width="4000" height="3600" fill="#fff3cf" opacity=".5"/>` + cam(c, chaoDeNuvem(t, 1180) + clarao(540, 900, 620, 1) + J(540, 1185, 2.2, t, { pose: "leva", cara: "feliz", olhar: 0.7, cima: -0.4, mao: g(4, -6, 0.62, azimo()) }) + `<path d="M-700 1030 H1800 V1236 H-700Z" fill="#fff"/><path d="M-700 1200 H1800" stroke="#f0c45a" stroke-width="12"/><path d="M-700 1006 H1800 V1046 H-700Z" fill="#fffdf2" stroke="#f3e0aa" stroke-width="4"/>` + l.map((x, i) => g(x, 1020, 0.9 * pop(t, 0.2 + i * 0.16, 0.35), i % 2 ? copo() : prato(0.8))).join("") + g(320, 1016, 0.95, calice()) + g(760, 1014, 1, cesto(vezes(3, (i) => g(-46 + i * 46, -44, 0.42, pao())), 0.8)));
  }, { tr: "luz" }),
  Q14(3, 3, "E, depois que eu for e vos preparar um lugar,", (t, d) => {
    const u = ease(t / d), y = lerp(1010, LARGO ? 760 : 640, u), c = zum(t, d, 1, 1.05, 540, LARGO ? 800 : 780);
    return campo(c, t, "dia", { semArvore: 1 }) + cam(c, clarao(540, y - 260, 620, 0.95) + raios(540, y - 260, 760, t, 26, 0.45) + nuvem(330, y + 10, 1.3) + nuvem(520, y + 20, 1.2) + J(540, y, LARGO ? 1.55 : 1.75, t, { pose: "bencao", cara: "feliz", olhar: 0, cima: -0.5, roupa: VESTE }) + G14(t, [["andre", 60, 1205, 1.6], ["tome", 210, 1235, 1.75], ["pedro", 370, 1250, 1.8], ["joao", 700, 1250, 1.8], ["tiago", 870, 1235, 1.75], ["mateus", 1020, 1205, 1.6], ["simao", -110, 1200, 1.6], ["filipe", 1190, 1200, 1.6]].map(([n, x, yy, s], i) => [n, x, yy, s, { pose: i % 2 ? "peito" : "ora", olhar: 0.5, cima: 1, cara: i % 3 ? "feliz" : "surpresa" }])));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  Q14(3, 3, "virei outra vez", (t, d) => {
    const u = ease(t / d), c = [540, 800, 1.02];
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + clarao(540, 700, 1300, 0.5 + 0.5 * u) + raios(540, 700, 1700, t, 36, 0.6 * u) + J(540, lerp(980, 1060, u), lerp(1.5, 2, u), t, { pose: "acolhe", cara: "feliz", olhar: 0, roupa: VESTE }) + nuvens(t, 1080, 10, "#fff6e4") + `<rect x="-1200" y="1130" width="3600" height="1400" fill="#fff6e4"/>` + [[120, 560], [930, 600], [-120, 700], [1230, 640]].map(([x, y], i) => op(u, g(x, y, 0.9, P("anjo", 0, 0, 1.1, t, { dir: x < 540 ? 1 : -1, pose: "ora", cara: "feliz", k: i })))).join("");
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q14(3, 3, "e vos tomarei comigo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 820), x = lerp(-60, 60, t / d);
    return casaDoPai(c, t, { ceu: "madrugada", f: 0.35 }) + cam(c, chaoDeNuvem(t) + clarao(500, 900, 600, 0.9) + G14(t, [["joao", x + 110, 1215, 1.95, { anda: "anda", dir: 1, pose: "ora", cima: 0.4, cara: "riso" }], ["pedro", x + 300, 1235, 2, { anda: "anda", dir: 1, pose: "maoDir", cara: "riso", cima: 0.3 }], ["J", x + 520, 1240, 2.25, { anda: "anda", dir: 1, pose: "maosDadas", olhar: -0.4 }], ["andre", x + 760, 1235, 2, { anda: "anda", dir: 1, pose: "maosDadas", cara: "riso", cima: 0.3 }], ["tome", x + 940, 1215, 1.95, { anda: "anda", dir: 1, pose: "peito", cara: "riso", cima: 0.4 }], ["filipe", x - 90, 1210, 1.9, { anda: "anda", dir: 1, pose: "peito" }]]));
  }, { tr: "funde" }),
  Q14(3, 3, "para que, onde eu estou,", (t, d) => {
    const c = zum(t, d, 1.3, 1.18, 540, 830), l = ["joao", "pedro", "andre", "tiago", "tome", "filipe", "mateus", "tadeu", "simao", "bartolomeu"], xs = [345, 735, 200, 880, 60, 1020, -100, 1180, -260, 1340];
    return casaDoPai(c, t, { f: 0.5 }) + cam(c, chaoDeNuvem(t, 1160) + clarao(540, 800, 760, 1) + "" + J(540, 1185, 2.15, t, { pose: "acolhe", cara: "riso", olhar: [[0, -0.6], [1.3, 0.6]] }) + `<path d="M-700 1064 H1800 V1250 H-700Z" fill="#fff"/><path d="M-700 1214 H1800" stroke="#f0c45a" stroke-width="12"/><path d="M-700 1040 H1800 V1078 H-700Z" fill="#fffdf2" stroke="#f3e0aa" stroke-width="4"/>` + [-240, -60, 120, 300, 780, 960, 1140, 1320].map((x, i) => g(x, 1052, 0.85, i % 2 ? copo() : prato(0.8))).join("") + g(540, 1050, 0.9, calice()));
  }, { tr: "luz" }),
  Q14(3, 3, "estejais também vós.", (t, d) => {
    const c = zum(t, d, 1.12, 1, 540, 830), l = ["joao", "pedro", "andre", "tiago", "tome", "filipe", "mateus", "tadeu", "simao", "bartolomeu"], xs = [345, 735, 200, 880, 60, 1020, -100, 1180, -260, 1340];
    return casaDoPai(c, t, { f: 0.5 }) + cam(c, chaoDeNuvem(t, 1160) + clarao(540, 800, 760, 1) + G14(t, l.map((n, i) => [n, xs[i], 1165 - (i % 4 > 1 ? 40 : 0), i % 4 > 1 ? 1.6 : 1.8, { cara: "riso", pose: i % 2 ? "ora" : "peito", cima: 0.2 }])) + J(540, 1185, 2.15, t, { pose: "acolhe", cara: "riso", olhar: [[0, -0.6], [1.3, 0.6]] }) + `<path d="M-700 1064 H1800 V1250 H-700Z" fill="#fff"/><path d="M-700 1214 H1800" stroke="#f0c45a" stroke-width="12"/><path d="M-700 1040 H1800 V1078 H-700Z" fill="#fffdf2" stroke="#f3e0aa" stroke-width="4"/>` + [-240, -60, 120, 300, 780, 960, 1140, 1320].map((x, i) => g(x, 1052, 0.85, i % 2 ? copo() : prato(0.8))).join("") + g(540, 1050, 0.9, calice()));
  }, { pausa: 0.5 }),
  Q14(4, 4, "Vós sabeis, portanto, para onde eu vou,", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, LARGO ? 850 : 810), u = ease((t - 0.4) / 0.8);
    return cenaculo(c, t, { luz: 0.4 }) + feixe(540, -200, 540, 1300, 90, 420, 0.7 * u) + cam(c, clarao(540, 860, 620, 0.8) + G14(t, [["tiago", 40, 1200, 1.8, { pose: "queixo14", cima: 0.6 * u }], ["andre", 1050, 1200, 1.8, { pose: "peito", cima: 0.6 * u }], ["simao", -150, 1190, 1.75], ["mateus", 1240, 1190, 1.75], ["J", 540, 1230, 2.35, { pose: [[0, "maos"], [0.4, "alto"]], fala: 1, olhar: [[0, -0.5], [0.6, 0.3]], cima: 0.8 * u }], ["pedro", 235, 1245, 2.05, { cima: 0.8 * u, cara: "surpresa" }], ["tome", 820, 1245, 2.05, { cima: 0.8 * u, cara: "triste", pose: "queixo14" }]]));
  }, { tr: "funde", musica: "caminho" }),
  Q14(4, 4, "e sabeis o caminho.”", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, LARGO ? 930 : 860), u = t / (d * 0.8);
    return campo(c, t, "madrugada", { luz: 0.9 * u, x: 620 }) + cam(c, viaDeLuz(620, 1108, cl(u)) + G14(t, [["pedro", 190, 1250, 1.9, { pose: "peito", cara: "surpresa" }], ["tome", 900, 1250, 1.9, { pose: "queixo14", cara: "triste" }], ["joao", 20, 1220, 1.75, { pose: "ora" }], ["filipe", 1080, 1220, 1.75]]));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
];
