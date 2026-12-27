// inclui: 12-pecas.js
const planos = [
  // capa: o anjo leva Pedro para fora da prisão
  { d: (t, d, x = 540, b = 0) => { const y = b * 0.62, c = [540, 760 - y * 0.6, lerp(1, 1.05, t / d)]; return ruaN12()(c, t) + clarao(x + 150, 640 + y, 800, 0.5) + anjo12(x + 190, 1225 + y, 1.95, t, { pose: "leva", dir: 1, anda: "anda", olhar: -0.5 }) + pedroAt(x - 180, 1250 + y, 2.05, t, { anda: "anda", dir: 1, pose: "abre", cara: "riso", olhar: 0.6, cima: 0.2 }) + g(x - 420, 1290 + y, 1.3, gato9(t, 1)); } },
  // a rua à noite, a casa acesa onde se reza
  { d: (t, d) => { const c = zum(t, d, 1, 1.08, 620, 800); return frente12(540, 0, { luz: 1 })(c, t) + cam(c, clarao(540, 900, 520, 0.5) + g(260, 1280, 1.4, gato9(t, 2, { dorme: 1 })) + g(860, 470, 1.3, coruja9(t, 1))); } },
  // o gato e o ratinho da cela
  { d: (t, d) => { const c = [540, 860, 1.12], u = t / d; return cela12({ tocha: 760, porta: 0.8 })(c, t) + cam(c, g(lerp(1000, 170, u), 1270, 1.6, `<g transform="scale(-1 1)">${rato12(t, 1, { corre: 1 })}</g>`) + corrente12(300, 1220, 560, 1240, 10)) + noite12(0.4); } },
  // dentro da casa: Rode e as crianças contam de novo o que aconteceu
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1, 540, 830); return salaM12({ j: 850, noite: 0, fora: "madrugada" })(c, t) + cam(c, at("rode", 420, 1290, 2.2, t, { dir: 1, pose: [[0, "bate"], [1, "tapa"], [1.8, "alegria"]], cara: [[0, "feliz"], [1, "surpresa"], [1.8, "riso"]], fala: 1, olhar: 0.5 }) + DISC9[5](700, 1300, 1.95, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.5 }) + DISC9[6](870, 1300, 1.95, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.5 }) + g(170, 1310, 1.4, gato9(t, 1))); } },
  // o porto de Cesareia, gaivotas e barcos
  { d: (t, d) => { const u = t / d, c = [lerp(480, 600, u), 790, 1.03]; return beiraMar9("dia", {})(c, t) + cam(c, g(lerp(300, 420, u), 1080 + S(t * 1.6) * 8, 0.85, barco(t)) + g(700, 1290, 1.3, gaivota9(t, 1)) + g(880, 1310, 1.1, gaivota9(t, 2)) + g(330, 1330, 1, gaivota9(t, 4))) + bando(200 + t * 170, 420, t, 5, "#fff"); } },
];
