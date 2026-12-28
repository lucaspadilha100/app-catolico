// inclui: 44-pecas.js
const sala = (o = {}) => (c, t) => SAJ({ estr: 0.7, parede: "#e3a27a", chao: "#ad7555", ...o })(c, t, { h: 0.85 });
const planos = [
  // capa: Judá se põe à frente de Benjamim
  { d: (t, d, x0 = 540) => { const x = x0 + vG(0, 40), c = [540, vG(640, 790), 1 + 0.05 * (t / d)]; return SAJ({ parede: "#e3a27a", chao: "#ad7555", janelas: [vG(120, -300)] })(c, t, { h: 0.8 }) + cam(c, clarao(x, 880, 560, 0.6) + kG("benjamimRapaz", x - vG(235, 250), vG(1240, 1220), vG(1.45, 1.6), t, { pose: "maos", cara: "triste", olhar: 0.5 }) + kG("judaVelho", x + vG(70, 70), vG(1268, 1240), vG(1.95, 2.05), t, { pose: "oferece", cara: "sereno", olhar: 0.3, cima: 0.2 })); } },
  // a taça no fundo do saco, a noite
  { d: (t, d) => { const c = zumG(t, d, 1.1, 1.02, 540, 900); return ARM({})(c, t, {}) + cam(c, clarao(540, 940, 460, 0.6) + vezes(3, (i) => g(540 + (i - 1) * vG(290, 380), 1262, 1.3, sacoTrigoG({ cor: ["#c9a874", "#dfc79c", "#d6b98a"][i] }))) + (t > 0.8 ? brilhoPrataG(540, 1060, 150, t) : "") + g(lerp(vG(820, 980), vG(700, 760), ease(t / 1.4)), 1264, 1.1, viraG(ratinhoG(t)))); } },
  // Benjamim, sozinho com a taça que não pegou
  { d: (t, d) => { const c = zumG(t, d, 1.02, 1.16, 540, 830); return EST({ longe: "", seco: 1 })(c, t, { h: 0.6 }) + cam(c, clarao(540, 900, 440, 0.4) + kG("benjamimRapaz", 540, 1400, 2.6, t, { pose: [[0, "maos"], [1, "nega"]], cara: "surpresa", lagrima: 1, olhar: [[0, 0.7], [1.1, -0.7]], cima: 0.1 })); } },
  // a volta, a estrada vazia e o vento
  { d: (t, d) => { const c = [lerp(590, 490, t / d), 850, 1.05]; return dunasG(c, t, { h: 0.8, sol: [vG(170, -190), 660], longe: piramideG(vG(260, 140), 1000, 200) }) + cam(c, vezes(vG(4, 6), (i) => kG(["mordomo", "benjamimRapaz", "judaVelho", "ruben", "levi", "gad"][i], vG(300, 60) + i * vG(190, 220) - t * 18, 1240 + (i % 2) * 10, 1.15, t, { dir: -1, anda: "anda", pose: i === 2 ? "maoOmbroG" : "cabisbaixoG", cara: "triste", cima: -0.4 })) + soproG(t, 700, { cor: "#ffd9b0", n: 5, v: 0.7 })); } },
  // o moço que vendeu e o homem que se oferece
  { d: (t, d) => { const u = ease((t - 1) / 1.1), c = zumG(t, d, 1.02, 1.1, 540, 840); return canaaF(c, t, { h: 0.7, tendas: [] }) + op(u, sala()(c, t, {})) + cam(c, clarao(540, 900, 480, 0.5) + doisJudasG(t, u, 540, 1290, 2.2)); } },
  // José vira o rosto
  { d: (t, d) => { const c = zumG(t, d, 1.04, 1.2, 540, 830); return sala()(c, t, {}) + cam(c, clarao(540, 900, 420, 0.45) + kG("joseGovernador", 540, 1380, 2.6, t, { dir: -1, pose: "noRostoG", cara: "triste", lagrima: 1, olhar: 0.4, cima: -0.5, inclina: S(t * 2.2) * 2 })); } },
  // a tenda de Jacó, a luz acesa
  { d: (t, d) => { const c = [540, lerp(860, 780, ease(cl(t / d))), 1.05]; return canaaF(c, t, { h: 0.86, estr: 0.9, nuv: 0, tendas: [[vG(760, 960), 1096, 1.35, { luz: 1 }]] }) + cam(c, clarao(vG(360, 380), 1040, 380, 0.4) + estrela5G(vG(420, 440), 430, 26 + 7 * S(t * 2), t) + kG("jaco", vG(350, 360), 1250, 1.75, t, { pose: "cajadoG", mao: cajadoPecaG(), cara: "triste", olhar: 0.4, cima: 0.7 })); } },
];
