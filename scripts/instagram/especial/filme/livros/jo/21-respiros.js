// inclui: 21-pecas.js
const planos = [
  { d: (t, d, x = 540) => {
    const pe = DEITADO ? 0 : 330, m = (y) => y + pe;
    return cam([540, 780, 1], ceu("ouro"), 0.06) + clarao(x, m(640), 1100, 1) + raios(x, m(640), 1900, t, 36, 0.45) + `<rect x="-900" y="${m(960)}" width="2900" height="200" fill="#c98a62"/>` + vezes(12, (i) => `<path d="M${n1(-500 + i * 180 + S(t + i) * 20)} ${m(985 + (i % 3) * 34)} h70" stroke="#fff" stroke-opacity=".45" stroke-width="7" stroke-linecap="round"/>`) + g(x + (DEITADO ? 560 : 330), m(1080), DEITADO ? 0.9 : 0.6, barco(t, "", {})) + `<path d="M-900 ${m(1130)} Q-200 ${m(1088)} 340 ${m(1130)} T1300 ${m(1114)} T2100 ${m(1128)} V2500 H-900Z" fill="#efd6a0"/>`
      + jesus(x - 170, m(1280), 2.7, t, { pose: [[0, "maos"], [0.6, "acolhe"]], cara: "riso", olhar: 0.6, luz: 0.8 }) + D("pedro", x + 260, m(1300), 2.4, t, { dir: -1, pose: "noPeito", cara: "riso", olhar: 0.7, cima: 0.2 }) + g(x + 50, m(1330), 0.62, brasas18(t));
  } },
  { d: (t, d) => { const u = t / d, c = [540, 780, lerp(1.05, 1, ease(u))]; return praia(c, t, "ouro") + cam(c, g(lerp(260, 480, u), 1250, 1.5, caranguejo(t)) + g(860, 1130, 1.1, barco(t, "", {})) + g(200, 1270, 1, pomba15(t))) + bando(200 + 420 * u, 380, t, 5, "#fff"); } },
  { d: (t, d) => { const c = vai(t, d, 480, 600, 1.05), x = lerp(260, 640, t / d); return prado21(c, t, "dia") + cam(c, rebanho(t, [["mel", x - 60, 1210, 1.8], ["topete", x + 220, 1215, 1.8], ["vovo", x - 330, 1210, 1.7]], { anda: "anda", cara: "riso" }) + rebanho(t, [["pingo", x + 60, 1290, 2.1], ["pinga", x + 330, 1290, 2.1], ["canela", x - 220, 1290, 1.9]], { anda: "corre", cara: "riso" })); } },
  { d: (t, d) => { const u = ease(t / d), c = [lerp(480, 600, u), 780, 1]; return mar(c, t, { barco: 1.1, x: 560, ceu: "ouro" }) + pulaPeixe(180, 1090, 240, 300, t, 0.4, 1.1, 1.3, "#f0b35a") + pulaPeixe(1200, 1090, -220, 260, t, 1.1, 1, 1.2, "#8fc6b0") + bando(240 + 300 * u, 350, t, 5, "#fff"); } },
];
