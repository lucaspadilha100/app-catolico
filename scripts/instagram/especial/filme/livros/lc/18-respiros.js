// inclui: 18-pecas.js
const R18 = (d) => ({ f: "r", t: "", d });
const planos = [
  // capa: Jesus com as crianças
  R18((t, d, x = 540, baixo = 0) => { const y = 1190 + baixo * 0.7, k = baixo ? 0.9 : 1; return campina13("dia")([540, 800 - baixo * 0.45, 1], t) + raios(x, y - 420, 900, t, 30, 0.45) + clarao(x, y - 400, 720, 1) + petalas13(t, 22, ["#ff9fb8", "#fff", "#ffd95a"])
    + crianca18(5, x + (baixo ? 760 : 560), y - 30, 1.55, t, { dir: -1, pose: "alegria", olhar: 0.6 })
    + jesus13(x, y, 2.6 * k, t, { pose: "abre13", cara: "feliz", olhar: S(t * 1.6) * 0.6, cima: -0.4 })
    + crianca18(1, x - 340 * k, y + 60 * k, 1.95 * k, t, { dir: 1, pose: "abraco", olhar: 0.6, cima: 0.6 }) + crianca18(2, x + 340 * k, y + 60 * k, 1.95 * k, t, { dir: -1, pose: "alegria", olhar: 0.6, cima: 0.6 }) + crianca18(0, x + 150 * k, y + 120 * k, 1.6 * k, t, { dir: -1, pose: "acena", olhar: -0.2 }); }),
  // a viúva volta para casa ao amanhecer
  R18((t, d) => { const c = [540, 840, 1.02 + t * 0.02]; return ceu13(c, t, "ouro") + cam(c, clarao(260, 760, 420, 0.9) + monte(960, 60, 0.7, "#b9b06a"), 0.35) + cam(c, chao13("#d9b87a", 1090) + g(850, 1110, 1.1, casa(320, 340, COR13[0], { luz: 1 })) + g(-240, 1110, 1.1, oliveira(t, 1)) + g(120, 1190, 1.1, galinha13(t, 0)) + g(20, 1230, 0.8, galinha13(t, 1)) + viuva18(330 + t * 60, 1240, 1.8, t, { dir: 1, anda: "anda", cara: "feliz", olhar: 0.6 })); }),
  // as pombas voltam ao Templo no fim da tarde
  R18((t, d) => { const c = [540, 800 - t * 10, 1.04 + t * 0.02]; return atrio(c, t, "tarde") + cam(c, vezes(5, (i) => g(-200 + i * 330 + t * 90, 520 + (i % 3) * 90 + S(t * 2 + i) * 16, 0.95, ave(t + i * 0.3, "#fff", i))) + vezes(3, (i) => g(330 + i * 200, 1200 + (i % 2) * 30, 1.2, passaro13(t, i)))); }),
  // as crianças brincam com um cordeirinho
  R18((t, d) => { const c = [540, 860, 1.04 + t * 0.02], x = S(t * 0.9) * 90; return campina13("ouro")(c, t) + cam(c, ovelhas17(t, [[600 + x, 1230 - Math.abs(S(t * 5)) * 26, 1.1]]) + crianca18(0, 270 + x, 1250, 1.75, t, { dir: 1, anda: "corre", olhar: 0.6 }) + crianca18(3, 900, 1260, 1.7, t, { dir: -1, pose: "oferece", olhar: 0.6, cima: -0.4 }) + crianca18(1, 1230, 1240, 1.6, t, { dir: -1, pose: "alegria", olhar: 0.6 }) + g(-120, 900 + S(t * 2) * 20, 1.1, pipa18(t)) + crianca18(2, -220, 1240, 1.6, t, { dir: 1, pose: "alto13", olhar: 0.4, cima: 0.7 })); }),
  // o camelo descansa à sombra com um passarinho
  R18((t, d) => { const c = [540, 860, 1.02 + t * 0.02]; return ceu13(c, t, "ouro") + cam(c, monte(940, 70, 0.6, "#dcb880"), 0.4) + cam(c, chao13("#e3c594", 1080) + g(930, 1110, 1.6, palmeira(t, 1)) + g(-260, 1100, 1.4, palmeira(t, 2)) + g(440, 1230, 1.75, camelo18(t, 0, 0, "#b5332f", { cabeca: 4 })) + g(420, 735 - Math.max(0, S(t * 3)) * 10, 1, passaro13(t, 1))); }),
  // a estrada que sobe para Jerusalém
  R18((t, d) => { const c = [540, 840 - t * 8, 1.04 + t * 0.03]; return ceu13(c, t, "ouro") + cam(c, clarao(540, 640, 520, 1) + g(540, 850, 0.8, cidade(1)), 0.4) + cam(c, `<path d="M-1300 1060 Q200 960 540 850 Q900 960 2400 1060 V2600 H-1300Z" fill="#b9b06a"/><path d="M60 2400 Q420 1400 620 1180 Q760 1010 536 858 L556 858 Q900 1010 760 1200 Q700 1400 980 2400Z" fill="#f1ddb0"/>` + g(180, 1130, 1.1, oliveira(t, 0)) + g(930, 1100, 1, oliveira(t, 1)) + g(-240, 1110, 1.1, oliveira(t, 2)) + g(1300, 1110, 1.1, oliveira(t, 3)) + vezes(3, (i) => g(200 + i * 240 + t * 60, 560 + (i % 2) * 50, 0.7, ave(t + i, "#fff", i)))); }),
];
