// inclui: sabado-pecas.js
const planos = [
  { d: (t, d, x = 540, em = 0) => {
    const y = em ? 290 : 0, u = ease(t / d);
    return cam([540, 780, 1.02], ceu("noite"), 0.06) + cam([540, 780, 1.02], estrelas(t, 110, 900), 0.1) + cam([540, 780, 1], monte(1020 + y * 0.6, 50, 1.3, "#2f3768"), 0.4) + `<path d="M-900 ${1090 + y} Q540 ${1050 + y} 2100 ${1090 + y} V2400 H-900Z" fill="#33476a"/>`
      + sepulcro(x + 130, 1140 + y, 1.42, 0, t, 0) + noiteFunda(0.32) + fresta(x + 130, 1140 + y, 1.42, 0.35 + 0.25 * u, t) + `<path d="M-900 ${1180 + y} Q540 ${1150 + y} 2100 ${1180 + y} V2400 H-900Z" fill="#2a3a5c"/>`
      + clarao(x - 210, 1130 + y, 480, 0.85) + dama(0, x - (em ? 250 : 195), 1290 + y, 2.35, t, { ajoelha: 1, pose: "ora", cara: "triste", lagrima: 1, olhar: 0.7, cima: 0.2 }) + g(x - 40, 1290 + y, 1.3, vela15(t)) + g(x + 60, 1280 + y, 0.9, jarro("#5f9fb0", 1));
  } },
  { d: (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 900, 620, 0.85) + P("evangelista", 130, 1195, 1.9, t, { ajoelha: 1, pose: "ora", cara: "triste", olhar: 0.7, roupa: { aureola: 0 } }) + P("maria", 480, 1225, 2.25, t, { ajoelha: 1, pose: "ora", cara: [[0, "reza"], [d * 0.55, "sereno"]], olhar: 0.6, cima: 0.4 }) + g(800, 1235, 1.9, vela15(t)) + clarao(800, 1080, 260, 0.6));
  } },
  { d: (t, d) => {
    const c = zum(t, d, 1.05, 1);
    return horto(c, t, "madrugada", { tumulo: [560, 1165, 1.55, 0, 0], semCruz: 0, flor: 0.7 }) + noiteFunda(0.55) + cam(c, g(860, 350, 1, `<circle r="64" fill="#fdf3cf"/>`) + clarao(860, 350, 330, 0.5) + `<path d="M200 905 Q530 950 860 905 M230 1050 Q530 1000 830 1050" stroke="#a88f6a" stroke-width="13" fill="none" stroke-linecap="round"/>` + selo(530, 972, 1.3) + clarao(180, 1090, 340, 0.75) + g(200, 1250, 1, lanterna(t, 1.2)) + vigia(1, 70, 1240, 1.95, t, { cima: -0.2 }) + vigia(3, 990, 1240, 1.95, t + 1.3, { dir: -1, cima: 0.3 }));
  } },
];
