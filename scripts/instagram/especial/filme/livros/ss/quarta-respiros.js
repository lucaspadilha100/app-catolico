// inclui: quarta-pecas.js
const planos = [
  { d: (t, d, x = 540, em = 0) => {
    const c = [x, 780 - (em ? 0 : 0), lerp(1, 1.05, ease(t / d))], y = em ? 330 : 0, k = em ? 1 : 1;
    return cam([540, 780, 1.02], ceu("noite"), 0.06) + cam([540, 780, 1.02], estrelas(t, 110, 900), 0.1) + cam([540, 780, 1], vezes(9, (i) => g(-560 + i * 270, 1010 + y * 0.7, 1, casa(250, 330 + (i * 47) % 130, TONS.noite[i % 4], { luz: i % 3 === 1 ? 0.7 : 0 }))), 0.5) + `<path d="M-900 ${1000 + y * 0.75} H2100 V2400 H-900Z" fill="#2c3260"/>`
      + clarao(x + 235, 860 + y, 520, 0.95) + J(x + 250, 1160 + y, 1.7, t, { dir: -1, pose: "oferece", cara: "triste", olhar: 0.7 })
      + judas(x - 110, 1330 + y, 2.75, t, { pose: "concha", olhar: [[0, 0.3], [d * 0.7, 0.3], [d, 0.6]], cima: -0.75, mao: g(-10, -6, 0.8, vezes(6, (i) => moeda(-34 + i * 14, -8 - (i % 3) * 13, 0.62, i * 40))) })
      + vezes(5, (i) => { const u = (t * 0.55 + i / 5) % 1; return op(cl(u * 6), moeda(x - 150 + i * 30 + S(i * 5) * 40 * u, lerp(1040 + y, 1330 + y, u * u), 0.62, u * 300 + i * 50)); }) + estrelinha(x - 100, 1010 + y, 1.2 + 0.4 * S(t * 4), t * 40, 0.9);
  } },
  { d: (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.06, u)];
    return jerusalem(c, t, "noite", { semArvore: 1, lua: [250, 380, 70] }) + cam(c, g(-280, 1160, 2.4, oliveira(t, 1, 1)) + g(1400, 1150, 2.5, oliveira(t, 2, 1)) + clarao(lerp(560, 640, u), 1030, 260, 0.35) + judas(lerp(560, 640, u), lerp(1210, 1170, u), lerp(1.9, 1.75, u), t, { anda: "anda", pose: "bolsaNaMao", mao: comBolsa(0.7), olhar: -0.3, cima: -0.7 }));
  } },
  { d: (t, d) => {
    const c = zum(t, d, 1.08, 1, 540, 840);
    return cenaculo(c, t, { janela: "tarde" }) + cam(c, clarao(540, 860, 480, 0.6) + toalha(1040, servida(t, 1040)) + J(540, 1180, 0.001, t)) + cam(c, clarao(540, 1000, 300, 0.7) + g(540, 1030, 1.5, calice()) + g(300, 1034, 1.2, chato()) + g(790, 1030, 1.1, vela(t))) + poeira(t, 20, "#ffe9ae");
  } },
  { d: (t, d) => {
    const u = ease(t / d);
    return salaPertoR(t) + noitinha(0.35) + clarao(540, 900, 620, 0.8) + cam([540, 860, lerp(1.1, 1, u)], toalha(1000, "") + g(330, 990, 1.7, prato(1)) + g(330, 965, 1.1, `<path d="M-46 -20 L-20 -44 L16 -36 L44 -8 L34 28 L-8 38 L-42 22Z" fill="#f8e6bd" stroke="#e0b87a" stroke-width="7" stroke-linejoin="round"/>`) + g(780, 985, 1.7, vela(t)));
  } },
];
const salaPertoR = (t) => cenaculo([540, 720, 1.38], t, { semLampada: 1, luz: 0.5 });
