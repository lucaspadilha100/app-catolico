// inclui: 14-pecas.js
const R14 = (d) => ({ f: "r", t: "", d });
const planos = [
  // capa: Jesus à mesa com os pobres
  R14((t, d, x = 540, baixo = 0) => { const y = 1190 + baixo * 0.7, k = baixo ? 0.9 : 1; return patio14()([540, 800 - baixo * 0.45, 1], t) + raios(x, y - 380, 900, t, 30, 0.35) + clarao(x, y - 360, 720, 1)
    + povo13(t, [x + 780, x + 960], y - 40, 1.5, (i) => ({ dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }))
    + cego14(x - 390 * k, y - 10, 1.85 * k, t, { dir: 1, pose: "maos", cara: "dorme" }) + coxo14(x + 400 * k, y - 10, 1.85 * k, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 })
    + jesus13(x, y, 2.35 * k, t, { pose: "maos", cara: "feliz", olhar: S(t * 1.2) * 0.4 })
    + mesaCheia14(x, y + 6, 1180, t, 0)
    + T13.menina2(x - 230, y + 170, 1.5 * k, t, { dir: 1, pose: "alegria", cara: "riso", olhar: 0.6 }) + T13.menino(x + 230, y + 170, 1.5 * k, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }) + petalas13(t, 22, ["#ff9fb8", "#fff", "#ffd95a"]); }),
  // o homem curado volta para casa com os seus
  R14((t, d) => { const c = [540, 820, 1.02 + t * 0.02], x = t * 46; return ceu13(c, t, "ouro") + cam(c, clarao(860, 760, 460, 1) + `<circle cx="860" cy="780" r="90" fill="#fff3c0"/>`, 0.12) + cam(c, vezes(9, (i) => g(-560 + i * 290, 1030, 0.9, casa(210, 200 + (i % 3) * 50, "#d9b48a"))), 0.7) + cam(c, chao13("#dcb884", 1070) + hidropico14(360 + x, 1240, 1.95, t, 1, { dir: 1, anda: "anda", cara: "riso", olhar: 0.6 }) + T13.menino(560 + x, 1270, 1.65, t, { dir: 1, anda: "corre", cara: "riso", olhar: -0.5 }) + mae14(750 + x, 1240, 1.8, t, { dir: 1, anda: "anda", cara: "feliz", olhar: -0.6 }) + g(130 + x, 1240, 1.1, galinha13(t, 0, { anda: 1 })) + vezes(3, (i) => g(200 + i * 240 + t * 50, 560 - (i % 2) * 80, 0.85, ave(t, "#fff", i)))); }),
  // o último lugar também tem pão para repartir
  R14((t, d) => { const c = [540, 850, 1.04 + t * 0.02], u = ease((t - 0.8) / 0.7); return patio14()(c, t) + cam(c, humilde14(330, 1170, 1.95, t, { dir: 1, pose: "oferece", cara: "riso", olhar: 0.6 }) + T13.menina2(760, 1180, 2, t, { dir: -1, pose: [[0, "maos"], [0.9, "oferece"]], cara: "riso", olhar: 0.6 }) + mesa13(540, 1170, 900, g(230, 1142, 0.9, uva13()) + g(860, 1142, 1, prato13(vezes(4, (i) => g(-42 + i * 28, -26 - (i % 2) * 10, 0.62, figo13()))))) + g(lerp(480, 640, u), 960 - S(u * PI) * 40, 1.5, pao()) + g(980, 1240, 1.2, passaro13(t, 1))); }),
  // a casa abre a porta e a luz cai na rua
  R14((t, d) => { const c = [540, 840, 1 + t * 0.03], u = ease((t - 0.3) / 1); return rua14()(c, t) + cam(c, casaFesta13(540, 1130, 1, t, 1) + `<path d="M430 1135 H650 L${n1(650 + 260 * u)} 1420 H${n1(430 - 260 * u)}Z" fill="#ffe6a8" opacity="${n1(0.5 * u)}"/>` + servo14(800, 1220, 1.75, t, { dir: -1, pose: "abre13", cara: "feliz", olhar: 0.6 }) + lampada13(230, 1220, 1.7, t, 1) + T13.idosa(-180, 1220, 1.6, t, { dir: 1, pose: "maos", cara: "feliz", olhar: 0.6 })); }),
  // o lugar vazio que espera
  R14((t, d) => { const c = [540, 860, 1.06 + t * 0.02]; return ceu13(c, t, "madrugada") + cam(c, monte(960, 60, 0.9, "#7f6a96"), 0.4) + cam(c, `<path d="M-1300 1130 Q540 1080 2400 1130 V2600 H-1300Z" fill="#8f7a92"/><path d="M-900 1500 Q200 1340 480 1210 Q640 1130 770 1088 L840 1090 Q760 1160 660 1240 Q480 1400 260 2600 H-1300Z" fill="#d9c0a8"/>` + clarao(790, 960 - t * 20, 520, 1) + vezes(4, (i) => { const x = [190, 365, 520, 640][i] + t * 24, y = [1290, 1240, 1188, 1140][i] - t * 7; return P(["homem", "mulher2", "menino", "idoso"][i], x, y, 1.45 - i * 0.14, t, { k: i * 1.6, dir: 1, anda: "anda", cara: "feliz", olhar: 0.6 }); }) + vezes(4, (i) => g(200 + i * 200 + t * 50, 600 - (i % 2) * 80, 0.85, ave(t, "#fff", i)))); }),
  // a torre que ficou pronta
  R14((t, d) => { const c = [540, 800, 1 + t * 0.02]; return campina13("ouro")(c, t) + cam(c, g(560, 1170, 1.15, torre13(1, 1, 0)) + g(760, 1230, 1.3, passaro13(t, 0)) + vezes(5, (i) => g(330 + i * 110, 1235, 1.3 * ease((t - i * 0.15) / 0.6), flor(t, i, ["#fff", "#ffe07a", "#ffb3c4"][i % 3]))) + vezes(4, (i) => g(160 + i * 210 + t * 60, 480 - (i % 2) * 90, 0.85, ave(t, "#fff", i)))); }),
];
