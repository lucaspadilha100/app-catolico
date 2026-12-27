// inclui: 9-pecas.js
const planos = [
  // capa: Saulo na estrada de Damasco, envolvido pela luz
  { d: (t, d, x = 540, b = 0) => { const c = [540, 760, lerp(1, 1.05, t / d)], q = x - 540; return cam(c, ceu("dia"), 0.08) + multiplica("#8a88c0", 0.3) + cam(c, monte(980 + b * 0.8, 50, 0.7, "#cda877"), 0.4) + cam(c, g(x + 330, 1080 + b * 0.78, 0.62, damasco9()) + vezes(4, (i) => g(x + 110 + i * 150, 1096 + b * 0.78, 0.5, palmeira(t, i))), 0.8) + clarao(x, 120, 1500, 1) + raios(x, 40, 2300, t, 36, 0.6) + feixe(x, -300, x, 1400 + b, 140, 820, 0.7) + cam(c, `<path d="M-1300 ${1120 + b * 0.75} Q540 ${1070 + b * 0.75} 2400 ${1120 + b * 0.75} V2600 H-1300Z" fill="#efd19c"/>` + paulo(x, 1230 + b * 0.75, 2.4, t, { ajoelha: 1, pose: "maos", cara: "surpresa", cima: 0.8, olhar: 0.1 })); } },
  // noite em Damasco: o gato no muro, uma janela acesa
  { d: (t, d) => { const c = chaves(t, [[0, 480, 760, 1], [d, 600, 780, 1.06]]); return ruaDireita9("noite")(c, t) + cam(c, `<rect x="560" y="960" width="900" height="190" fill="#5b5f92"/><rect x="540" y="940" width="940" height="30" rx="8" fill="#7a7fb0"/>` + g(760, 940, 1.6, gato9(t, 2)) + g(lerp(180, 420, t / d), 1262, 1.05, `<g transform="scale(.8)">${galinha(t, 1, { dorme: 1 })}</g>`) + clarao(980, 800, 300, 0.2)); } },
  // a estrada ao amanhecer: Saulo vai longe, a muralha fica para trás
  { d: (t, d) => { const u = t / d, c = [lerp(500, 600, u), 770, 1.02]; return estrada9("madrugada", { cidade: [80, 0.7], luz: 0.7 })(c, t) + cam(c, paulo(lerp(560, 900, u), 1230, 1.5, t, { anda: "anda", dir: 1, cara: "feliz", olhar: 0.7 }) + g(330, 1330, 1.35, cabra9(t, 0, { come: 1 })) + g(170, 1315, 1.1, cabra9(t, 2, { come: 1 }))) + bando(200 + t * 160, 440, t, 6, "#fff"); } },
  // as crianças e as ovelhas na aldeia
  { d: (t, d) => { const u = t / d, c = [lerp(460, 640, u), 780, 1.03]; return aldeia(c, t, "dia", 1) + cam(c, P("menina", lerp(300, 820, u), 1255, 2, t, { anda: "corre", pose: "alegria", cara: "riso", k: 4 }) + P("menino", lerp(80, 600, u), 1265, 2, t, { anda: "corre", pose: "alegria", cara: "riso", k: 7 }) + g(lerp(-140, 380, u), 1280 - Math.abs(S(t * 9)) * 34, 1.25, ovelha(t * 4)) + g(960, 1330, 1.1, galinha(t, 1, { bica: 1 }))); } },
  // o mar de Jope: gaivotas, barcos e um menino com a rede
  { d: (t, d) => { const c = zum(t, d, 1, 1.07, 540, 780); return beiraMar9("dia", {})(c, t) + cam(c, P("menino2", 300, 1265, 2, t, { pose: "acena", cara: "riso", olhar: 0.6, k: 3 }) + g(620, 1290, 1.5, gaivota9(t, 1)) + g(800, 1330, 1.3, gaivota9(t, 4))) + bando(700 - t * 120, 430, t, 5, "#fff"); } },
];
