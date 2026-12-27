// inclui: 24-pecas.js
const planos = [
  // capa: Paulo diante de Félix, com o mar atrás dos arcos
  { d: (t, d, x = 540, b = 0) => { const y = b * 0.62, c = [540, 760 - y * 0.6, lerp(1, 1.04, t / d)]; return salao24({ n: "ouro" })(c, t) + feixe(x + 40, -200, x, 1300, 90, 460, 0.45) + cam(c, estrado24(x + 270) + senta24(felix24, x + 270, 1050 + y, 1.7, t, { dir: -1, pose: "queixo", cara: "serio", olhar: 0.7 }) + gente9(t, [preso24, x - 170, 1255 + y, 2.2, "mostra9", "riso", { dir: 1, fala: 1, olhar: 0.5 }]) + g(x - 470, 1270 + y, 1.15, pavao24(t, 2))); } },
  // o porto ao meio-dia: gaivotas e o jumento de Tértulo
  { d: (t, d) => { const c = [lerp(470, 600, t / d), 785, 1.02]; return cesareia24("dia", { navio: 260 })(c, t) + cam(c, g(270, 1260, 1.5, jumento(t, 1)) + g(268, 1086, 1.05, gaivota9(t, 2)) + pajem24(620, 1285, 2.05, t, { dir: -1, pose: "aponta", cara: "riso" }) + g(900, 1320, 1.3, gaivota9(t, 5))) + bando(700 - t * 110, 430, t, 5, "#fff"); } },
  // o pavão desfila na sala vazia e o gato olha
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.09, 540, 860); return salao24({ n: "tarde" })(c, t) + cam(c, estrado24(540) + g(540, 1056, 1.75, cadeira24) + g(300, 1290, 1.7, pavao24(t, 2, { abre: ease((t - 0.5) / 0.7) })) + g(810, 1320, 1.6, gato9(t, 3))); } },
  // Paulo escreve à noite, no quarto da guarda, e o centurião cochila
  { d: (t, d) => { const c = zum(t, d, 1.03, 1.1, 540, 850); return guarda24({ n: "noite", j: 640 })(c, t) + cam(c, clarao(560, 1040, 620, 0.75) + gente9(t, [centuriao24, 960, 1290, 2.05, "cruzados", "dorme", { ajoelha: 1, dir: -1, inclina: 10 + S(t * 1.6) * 3 }], [paulo, 280, 1262, 2.2, "escreve", "sereno", { dir: 1, olhar: 0.6, cima: -0.6 }]) + g(480, 1262, 1.2, mesa(190, g(-40, -40, 0.5, rolo(t, 1, 1)) + g(120, -44, 1.05, lamparina(t))))) + cam(c, roncos(1030, 830, t, 3)); } },
  // o terraço ao entardecer: os lírios, o mar e os pássaros
  { d: (t, d) => { const c = [lerp(500, 580, t / d), 785, 1.02]; return terraco24("tarde", { sol: 640 })(c, t) + cam(c, g(230, 1250, 1.35, vaso24(t)) + g(860, 1290, 1.35, gato9(t, 2)) + g(540, 928, 1.1, gaivota9(t, 1))) + bando(420 + t * 80, 460, t, 4, "#fff"); } },
];
