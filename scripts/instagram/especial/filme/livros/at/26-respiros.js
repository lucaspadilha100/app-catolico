// inclui: 26-pecas.js
const planos = [
  // capa: Paulo, em correntes, estende a mão diante do rei
  { d: (t, d, x = 540, b = 0) => { const y = b * 0.62, c = [540, 760 - y * 0.6, lerp(1, 1.04, t / d)]; return audiencia25({ n: "ouro", tapete: false })(c, t) + clarao(x - 100, 620, 700, 0.5) + cam(c, g(0, y, 1, estrado24(x + 220, 300, "#a8323a") + senta24("agripa", x + 220, 1050, 1.75, t, { cadeira: trono, cores: ["#2f6f7a", OURO], dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 })) + gente9(t, [preso24, x - 190, 1268 + y, 2.2, "estendeMao26", "sereno", { dir: 1, fala: 1, cima: 0.3 }])); } },
  // Jerusalém ao entardecer, o burrico e o galo: a cidade da mocidade
  { d: (t, d) => { const c = [lerp(480, 600, t / d), 790, 1.02]; return subida24("ouro", { sol: 300, x: 620, s: 1.05 })(c, t) + cam(c, g(300, 1270, 1.5, jumento(t, 1)) + g(560, 1310, 1.4, galo9(t, 1)) + saulinho26(820, 1290, 2, t, { dir: -1, pose: "acena", cara: "riso" })) + bando(660 - t * 70, 430, t, 5, "#6b4a3a"); } },
  // o caminho de Damasco depois da luz: a poeira assenta, o jumento espera
  { d: (t, d) => { const c = [540, lerp(760, 820, t / d), 1.04]; return campo26("ouro", { sol: [540, 640, 780], r: 80 })(c, t) + cam(c, g(860, 1090, 0.7, damasco9(1)) + g(330, 1265, 1.5, jumento(t, 0)) + g(560, 1290, 1, `<path d="M-90 8 L70 -14" stroke="#7a5230" stroke-width="13" stroke-linecap="round"/>`) + florido(t, 1310, 8, 1.1) + borboletas(t)) + poeira(t, 30, "#fff3cc"); } },
  // uma luz passa de casa em casa, na noite
  { d: (t, d) => { const c = [lerp(460, 620, t / d), 790, 1.02], n = t / (d * 0.8) * 12; return campo26("noite")(c, t) + estrelas(t, 110, 800, 9) + cam(c, g(560, 1150, 1.3, damasco9(1, { noite: 1 })) + vezes(12, (i) => op(cl(n - i), clarao(60 + i * 92 + S(i * 5) * 30, 1010 + S(i * 3) * 80, 120, 0.9))) + g(260, 1300, 1.3, gato9(t, 1)) + g(860, 1300, 1.2, coruja9(t, 1))); } },
  // Paulo no terraço, à noite, olha o mar que vai atravessar
  { d: (t, d) => { const c = [540, lerp(760, 830, t / d), lerp(1.02, 1.1, t / d)]; return terraco24("noite", { lua: 760 })(c, t) + estrelas(t, 90, 760, 5) + cam(c, clarao(400, 1010, 380, 0.7) + g(400, 1262, 1.4, mesa(150, g(0, -40, 1.1, lamparina(t)))) + gente9(t, [preso24, 700, 1262, 2.15, "peito", "riso", { dir: -1, cima: 0.7 }]) + g(170, 1300, 1.35, gato9(t, 1, { dorme: 1 }))); } },
];
