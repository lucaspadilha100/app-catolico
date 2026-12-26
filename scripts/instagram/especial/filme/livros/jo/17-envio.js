// inclui: 17-pecas.js
const planos = [
  Q17(1, 17, "Santifica-os na verdade.", (t, d) => {
    const c = Z(t, d, 1.02, 1.12);
    return campo(c, t, "madrugada", { semFlor: 1, semArvore: 1 }) + coluna(t, 540, 0.8, 1.2) + chuvaDeLuz(t, 40) + cam(c, G14(t, [["andre", 60, 1190, 1.95, { pose: "ora", cara: "reza" }], ["tiago", 1020, 1190, 1.95, { pose: "ora", cara: "reza" }], ["mateus", -180, 1175, 1.9, { pose: "peito", cara: "feliz", cima: 0.8 }], ["tome", 1260, 1175, 1.9, { pose: "peito", cara: "feliz", cima: 0.8 }], ["joao", 300, 1205, 2.05, { pose: "peito", cara: "feliz", cima: 0.9 }], ["filipe", 780, 1205, 2.05, { pose: "peito", cara: "feliz", cima: 0.9 }], ["pedro", 540, 1215, 2.15, { pose: "ora", cara: "reza" }]].map(([n, x, y, s, o]) => [n, x, y, s, { dir: x < 540 ? 1 : -1, ajoelha: 1, ...o }])));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  Q17(1, 17, "A tua palavra é a verdade.", (t, d) => {
    const u = ease(t / d), c = Z(t, d, 1, 1.1, 540, 860);
    return cam([540, 740, 1], ceu("noite"), 1) + estrelas(t, 100, 1400) + clarao(540, 820, 900, 0.95) + raios(540, 820, 1100, t, 32, 0.55) + cam(c, chaoDeNuvem(t, 1170) + g(540, 960 + S(t * 1.5) * 10, lerp(1.7, 1.9, u), livro17()) + g(150, 1160, 1.5, vela(t)) + g(930, 1160, 1.5, vela(t + 2)));
  }, { tr: "luz", pausa: 0.7 }),
  Q17(2, 18, "Assim como tu me enviaste ao mundo,", (t, d) => {
    const c = pan(t, d, 480, 600, 1.03), x = t * 60;
    return campo(c, t, "ouro", { semFlor: 1 }) + feixe(300, -200, 420 + x, 1300, 90, 380, 0.7) + clarao(300, 60, 900, 0.95) + cam(c, `<path d="M-900 1180 Q200 1130 800 1190 T2100 1170 V1300 Q1000 1330 300 1290 T-900 1300Z" fill="#fff0c4" opacity=".7"/>` + g(960, 1130, 0.8, casa(210, 230, "#f3e1b8")) + g(1190, 1130, 0.8, casa(230, 290, "#ecd2a0")) + g(1420, 1130, 0.8, casa(210, 220, "#f3e1b8")) + J(400 + x, 1240, 2.3, t, { dir: 1, anda: "anda", pose: undefined, cara: "feliz", olhar: 0.7 }) + P("menina2", 840, 1255, 1.95, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.7 }) + (LARGO ? P("idoso", 1080, 1220, 1.95, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) : ""));
  }, { tr: "luz", musica: "caminho", som: [[0, "passos"], [0.5, "passaros"]] }),
  Q17(2, 18, "também eu os enviei", (t, d) => {
    const c = Z(t, d, 1.08, 1), u = ease((t - 0.2) / 1.6);
    return colinas(c, t, "dia") + cam(c, clarao(540, 860, 520, 0.9) + J(540, 1170, 2.2, t, { pose: "bencao16", fala: 1, cara: "riso", olhar: [[0, -0.6], [0.9, 0.6]], roupa: VESTE }) + G14(t, [["pedro", 330 - u * 270, 1255, 2.05, { dir: -1 }], ["joao", 750 + u * 270, 1255, 2.05, { dir: 1 }], ["tome", 120 - u * 300, 1225, 1.95, { dir: -1 }], ["filipe", 960 + u * 300, 1225, 1.95, { dir: 1 }]].map(([n, x, y, s, o]) => [n, x, y, s, { anda: "anda", pose: undefined, cara: "riso", olhar: 0.6, ...o }])));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  Q17(2, 18, "ao mundo.", (t, d) => {
    const c = pan(t, d, 440, 620, 1.03);
    return mar([540, 740, 1], t, { ceu: "ouro" }) + clarao(900, 520, 800, 0.9) + bando(LARGO ? 620 + t * 80 : 760 + t * 60, LARGO ? 330 : 420, t, 5, "#fff") + cam(c, g(380 + t * 60, 1120 + S(t * 1.6) * 8, 1.35, barco(t, G14(t, [["pedro", -110, -26, 1, { dir: 1, pose: "umDedo", cara: "riso", olhar: 0.7 }], ["andre", 120, -26, 1, { dir: 1, pose: "peito", cara: "riso", olhar: 0.7 }]])), S(t * 1.6) * 2) + (LARGO ? g(1180 + t * 40, 1070 + S(t * 1.6 + 1) * 6, 0.85, barco(t + 1, G14(t, [["tome", -90, -26, 1, { dir: 1, cara: "feliz" }], ["tadeu", 110, -26, 1, { dir: 1, cara: "feliz" }]]))) : "")) + `<path d="M-900 ${n1(1190 + S(t * 1.6) * 6)} Q-600 1160 -300 1190 T300 1190 T900 1190 T1500 1190 T2100 1190 V2400 H-900Z" fill="#3f8fc0"/>`;
  }, { tr: "luz", som: [[0, "agua"], [0.4, "passaros"]], pausa: 0.8 }),
  Q17(3, 19, "E por eles eu me santifico a mim mesmo,", (t, d) => {
    const c = Z(t, d, 1.02, 1.12), u = ease(t / d);
    return campo(c, t, "madrugada", { semFlor: 1, semArvore: 1, semNuvem: 1 }) + clarao(810, 620, 700, 0.95) + raios(810, 620, 900, t, 26, 0.35) + cam(c, calvario(810, 1130, 0.95, "#4a3560") + chao17(1160, "#5a4680") + J(330, 1235, 2.35, t, { dir: 1, pose: [[0, "peito"], [0.8, "acolhe"]], cara: "serio", olhar: 0.6, cima: lerp(0.2, 0.8, u) }) + g(-10, 1210, 1.5, oliveira(t, 1)) + (LARGO ? g(-330, 1210, 1.5, oliveira(t, 2)) + g(1420, 1210, 1.5, oliveira(t, 3)) : ""));
  }, { tr: "luz", musica: "noite", som: [[0.2, "vento"]] }),
  Q17(3, 19, "para que também eles sejam santificados na verdade.", (t, d) => {
    const c = pan(t, d, 470, 610, 1.03);
    return ceuAberto(t, "ouro", 240, 0.6) + nuvens(t, 780, 7, "#fffaf0") + cam(c, chaoDeNuvem(t, 1170) + [["escriba", 800], ["irma", 540], ["frade", 280], ["pedro", 1050], ["mae", 30], ["menina", 660], ["menino2", 410], ["padre", 1290], ["avo", -220]].filter(([, x]) => LARGO || x > -100).sort((a, b) => crianca(a[0]) - crianca(b[0])).map(([n, x], i) => comHalo(n, x, crianca(n) ? 1275 : 1225, 1.95, t, { dir: x < 540 ? 1 : -1, pose: ["ora", "peito", "maos"][i % 3], cara: i % 2 ? "riso" : "feliz", cima: 0.6, olhar: 0.3 })).join(""));
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]], pausa: 0.9 }),
];
