// inclui: 23-pecas.js
const planos = [
  L23(10, 7, "Quando soube que era da jurisdição de Herodes,", HER("Quando soube que era da jurisdição de Herodes,"), { tr: "funde", musica: "caminho" }),
  L23(10, 7, "enviou-o a Herodes,", HER("enviou-o a Herodes,"), { som: [[0.1, "passos"], [0.8, "passos"]] }),
  L23(10, 7, "que naqueles dias também se encontrava em Jerusalém.", HER("que naqueles dias também se encontrava em Jerusalém."), { tr: "funde", pausa: 0.5 }),
  L23(11, 8, "Herodes ficou muito contente ao ver Jesus,", (t, d) => {
    const u = sai(t / 1.2), c = [lerp(480, 560, u), 790, lerp(1.02, 1.08, t / d)];
    return corte(c, t, clarao(810, 820, 520, 0.7) + sold(1, 1080, 1215, 1.95, t, { dir: -1, olhar: 0.5 }) + preso(810, 1235, 2.3, t, { dir: -1, olhar: 0.2 }) + herodes(lerp(120, 320, u), 1235, 2.35, t, { anda: u < 0.94 ? "anda" : 0, pose: u < 0.94 ? undefined : "acolhe1", cara: "feliz", olhar: 0.7 }) + sold(2, -90, 1210, 1.9, t, { olhar: 0.5, pose: "cruzados" }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  L23(11, 8, "porque havia muito tempo desejava vê-lo,", (t, d) => {
    const u = ease((t - 0.3) / 0.9), c = [540, 780, lerp(1.02, 1.07, t / d)];
    return palacio([460, 720, 1.35], t) + multiplica("#6a5a90", 0.4) + cam(c, herodes(330, 1380, 2.75, t, { pose: "queixo", olhar: 0.6, cima: 0.7, cara: "sereno" }) + op(u, pensa(720, 520, lerp(0.8, 1, u), "h23a", ret("#ffe9b0") + clarao(0, -10, 260, 1) + g(0, 168, 1, jesusVulto(0, 0, 1.15, t, { pose: "abre", cor: "#8a6a4a" })))));
  }, { tr: "funde" }),
  L23(12, 8, "pois tinha ouvido falar muitas coisas a respeito dele", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return corte(c, t, g(620, 1150, 2.1, trono) + herodes(620, 1120, 2.1, t, { dir: -1, pose: "queixo", cara: [[0, "sereno"], [1, "surpresa"]], olhar: 0.7 }) + P("homem2", 250, 1205, 2, t, { k: 3, pose: "cochicha", cara: "sereno", fala: 1, olhar: 0.7, cima: 0.3, roupa: { tunica: "#d8c9a0", manto: "#9a6a7a", pele: 2, cabelo: "#17100a", barba: 1 } }) + P("homem", 1000, 1215, 1.95, t, { k: 7, dir: -1, pose: "maos", cara: "sereno", fala: t % 2 < 0.9 ? 1 : 0, olhar: 0.7, cima: 0.3, roupa: { tunica: "#e3cfa8", manto: "#6a7fa0", pele: 0, cabelo: "#8a5527" } }));
  }, { tr: "funde" }),
  L23(12, 8, "e esperava vê-lo fazer algum milagre.", (t, d) => {
    const c = [540, 790, lerp(1.1, 1.02, t / d)];
    return corte(c, t, g(150, 1150, 1.9, trono) + herodes(170, 1130, 1.95, t, { ajoelha: 0, pose: "peito", cara: "surpresa", olhar: 0.7, cima: [[0, 0], [1.2, 0.5]], inclina: 8 }) + feixe(640, -200, 640, 1240, 90, 330, 0.4) + clarao(640, 820, 480, 0.75) + preso(640, 1245, 2.25, t, { olhar: 0, cima: -0.4, cara: "reza" }) + sold(0, 960, 1215, 1.95, t, { dir: -1, pose: "queixo", olhar: 0.7, cara: "sereno" }) + sold(3, 1190, 1205, 1.9, t, { dir: -1, pose: "cruzados", olhar: 0.7 }));
  }, { pausa: 0.6, som: [[0.6, "vento"]] }),
  L23(13, 9, "Fez-lhe, então, muitas perguntas,", HER("Fez-lhe, então, muitas perguntas,"), { tr: "funde" }),
  L23(13, 9, "mas Jesus não respondeu a nenhuma.", HER("mas Jesus não respondeu a nenhuma."), {pausa: 1, som: [[0.5, "vento"]] }),
  L23(14, 10, "Os chefes dos sacerdotes e os escribas", (t, d) => {
    const c = zum(t, d, 1.08, 1.01);
    return corte(c, t, [[3, -210, 1], [1, 150, 1], [2, 400, 1], [4, 680, -1], [0, 930, -1], [3, 1290, -1]].map(([i, q, l], k) => chefe(i, q, 1215 + (k % 2) * 26, 1.88, t, { dir: l, k: k * 2, pose: k % 3 === 1 ? "oferece" : "maos", ...(k % 3 === 1 ? { mao: rolinho(0, -12, 0.75, -6) } : {}), olhar: l * (k < 3 ? 0.7 : 0.7) })).join(""));
  }, { tr: "funde" }),
  L23(14, 10, "estavam ali presentes", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.02, 1.1, u)];
    return corte(c, t, clarao(540, 860, 520, 0.6) + [[1, 165, 1], [3, -150, 1], [0, 915, -1], [4, 1230, -1]].map(([i, x, l], k) => chefe(i, x, 1190 + (k % 2) * 24, 1.7, t, { dir: l, k: k * 2, pose: k % 2 ? "maos" : "cruzados", olhar: 0.7 })).join("") + preso(540, 1240, 2.05, t, { olhar: 0, cima: -0.1 }));
  }),
  L23(14, 10, "e o acusavam com grande insistência.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return palacio([540, 720, 1.35], t) + multiplica("#5a4a80", 0.5) + cam(c, clarao(540, 780, 640, 0.9) + preso(540, 1260, 2.5, t, { olhar: 0, cima: -0.2 }) + vulto(chefe(0, 60, 1300, 2.4, t, { pose: "leva", fala: 1 }) + chefe(3, -210, 1280, 2.2, t, { pose: "apontaAlto" }) + chefe(1, 1020, 1300, 2.4, t, { dir: -1, pose: "leva", fala: 1 }) + chefe(4, 1290, 1280, 2.2, t, { dir: -1, pose: "apontaAlto" }), "#2a1f44"));
  }, { pausa: 0.5, som: [[0.3, "sombra"]] }),
  L23(15, 11, "Herodes, com os seus soldados,", HER("Herodes, com os seus soldados,"), { tr: "funde", musica: "tenso" }),
  L23(15, 11, "o tratou com desprezo e zombou dele.", HER("o tratou com desprezo e zombou dele."), { pausa: 0.5, som: [[0.4, "sombra"]] }),
  L23(16, 11, "Mandou vesti-lo com uma roupa branca", HER("Mandou vesti-lo com uma roupa branca"), { tr: "funde", som: [[0.3, "vento"]] }),
  L23(16, 11, "e o enviou de volta a Pilatos.", HER("e o enviou de volta a Pilatos."), { pausa: 0.6, som: [[0.1, "passos"], [0.9, "passos"]] }),
  L23(17, 12, "Naquele dia, Herodes e Pilatos ficaram amigos,", (t, d) => {
    const u = sai(t / 1.1), c = [540, 790, lerp(1.02, 1.09, t / d)];
    return sala(c, t, "madrugada", { vista: "dia" }) + cam(c, herodes(lerp(120, 330, u), 1225, 2.3, t, { anda: u < 0.94 ? "anda" : 0, pose: u < 0.94 ? undefined : "mao23", cara: "feliz", olhar: 0.7 }) + pilatos(lerp(980, 750, u), 1225, 2.3, t, { dir: -1, anda: u < 0.94 ? "anda" : 0, pose: u < 0.94 ? undefined : "mao23", cara: "sereno", olhar: 0.7 }) + sold(0, 1170, 1205, 1.95, t, { dir: -1, pose: "cruzados" }) + sold(3, -90, 1205, 1.95, t, { pose: "cruzados" }));
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  L23(17, 12, "porque antes eram inimigos um do outro.", (t, d) => {
    const c = zum(t, d, 1.08, 1.02);
    return sala([540, 740, 1.2], t, "tarde", { vista: "noite" }) + multiplica("#6a5a88", 0.45) + cam(c, `<path d="M540 1140 L500 1240 L566 1310 L520 1420 L580 1700" stroke="#3a2a3a" stroke-width="16" fill="none" opacity=".6"/>` + herodes(270, 1260, 2.45, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.6 }) + pilatos(815, 1260, 2.45, t, { pose: "cruzados", cara: "serio", olhar: 0.6 }));
  }, { pausa: 0.6 }),
];
