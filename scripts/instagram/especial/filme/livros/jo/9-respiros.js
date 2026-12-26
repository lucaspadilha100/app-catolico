// inclui: 9-pecas.js
const capaDoCego = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)];
  return ceu("ouro") + clarao(x, 760 + pe, 1300, 1) + raios(x - 120, 760 + pe, 1700, t, 34, 0.5) + cam(c, monte(980 + pe * 0.8, 60, 1, "#d9a86a") + g(x - 560, 1040 + pe * 0.85, 0.6, cidade(1, "ouro", 1)) + g(x + 560, 1040 + pe * 0.85, 0.6, cidade(1, "ouro", 1)) + `<path d="M-1300 ${1090 + pe} Q540 ${1050 + pe} 2400 ${1090 + pe} V2400 H-1300Z" fill="#a9b458"/>`
    + J(x - 180, 1250 + pe, 2.75, t, { pose: "leva", cara: "riso", olhar: [[0, 0.7], [1.6, 0], [3, 0.7]] })
    + ele(x + 205, 1262 + pe, 2.55, t, { dir: -1, pose: "ergue", cara: "riso", olhar: [[0, 0.7], [1.2, -0.6], [2.4, 0.6], [3.4, 0]], cima: [[0, 0.5], [1.4, 0.1]] })
    + vezes(9, (i) => g(x - 760 + i * 190, 1330 + pe + (i % 2) * 50, 1.4, flor(t, i, ["#fff", "#ffd35c", "#ff9bb0"][i % 3])))
    + bb(x + 470 + S(t * 2.4) * 40, 720 + pe, t + 1) + bb(x - 470 + S(t * 2.4) * 40, 700 + pe, t + 2));
};
const planos = [
  { d: capaDoCego },
  { d: (t, d) => { const u = ease((t - 0.2) / 1.1), pisca = t > 1.35 && t < 1.55 ? 0.4 : 1, c = [540, lerp(700, 800, t / d), 1.05];
    return borrao("primeira", 30 * (1 - ease((t - 0.3) / 1.6)), siloe(c, t, "ouro") + clarao(760, 330, 800, 0.8) + cam(c, vezes(6, (i) => g(-300 + i * 330, 1290, 1.7, flor(t, i, ["#ff6f61", "#ffd35c", "#b99be8"][i % 3]))) + g(250, 1168, 1.6, pomba(t)) + P("menina2", 820, 1262, 2.2, t, { dir: -1, pose: "acena", cara: "riso" }) + P("menino2", 1080, 1262, 2.1, t, { dir: -1, pose: "alegria", cara: "riso" }) + bb(480 + S(t * 2) * 70, 700, t)) + bando(150 + t * 120, 420, t, 6, "#fff")) + palpebras(u * pisca); } },
  { d: (t, d) => { const u = t / d, x = lerp(260, 460, u), c = [lerp(480, 590, u), 830, 1.08]; return rua9(c, t, "dia") + cam(c, g(1010, 1230, 2.1, vira(burrico(t, { mantas: ["#d9583c"] }))) + ele(x, 1240, 2.2, t, { pose: t < 1.2 ? "ombros" : "daMao", cara: t < 1.2 ? "surpresa" : "riso", olhar: 0.8, cima: 0, anda: t < 1.1 ? "anda" : 0 }) + P("menino", 90, 1262, 1.9, t, { cara: "riso", pose: "aplaude", olhar: 0.6 }) + g(-120, 1262, 1.4, galinha(t)) + bb(700 + S(t * 3) * 40, 560, t)); } },
  { d: (t, d) => { const u = t / d, c = [540, lerp(720, 820, u), 1.04]; return rua9(c, t, "tarde", { luz: 1 }) + cam(c, janela(540, 720, 1.5, g(-46, 108, 1.35, gato(t, 0, { dorme: t < 1.4 ? 1 : 0 })), 1) + "") + cam(c, g(140, 1250, 1.5, jarrao9()) + g(980, 1250, 1.5, jarrao9()) + g(lerp(1300, 300, u), 1262, 1.5, vira(galinha(t, 1, { anda: 1 }))) + vezes(3, (i) => g(lerp(1440, 440, u) + i * 80, 1270, 0.65, vira(galinha(t * 1.4 + i, i, { anda: 1 }))))); } },
  { d: (t, d) => { const u = t / d, c = [540, lerp(860, 780, u), lerp(1.12, 1, u)]; return portaDaSinagoga(c, t, 0, { cor: "#6b5f8a" }) + multiplica("#5a5a9a", 0.55) + cam(c, clarao(lerp(760, 300, u), 1060, 420, 0.9) + ele(lerp(760, 300, u), 1270, 2, t, { dir: -1, anda: "anda", pose: "maos", cara: "triste", olhar: 0.4, cima: t > 1.3 ? 0.7 : -0.2 }) + g(lerp(1010, 520, u), 1290, 1.5, vira(gato(t)))) + (u > 0.3 ? vezes(12, (i) => `<path d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3Z" fill="#ffe9a8" opacity="${n1(cl((u - 0.3) * 3) * (0.5 + 0.5 * S(t * 4 + i)))}" transform="translate(${n1(-300 + sem(i) * 1700)} ${n1(200 + sem(i + 7) * 180)}) scale(1.6)"/>`) : ""); } },
];
