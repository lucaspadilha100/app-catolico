// inclui: 27-pecas.js
// a capa: Jesus com a cruz ao ombro, de frente para a luz, e o monte ao longe
const calmo27 = (d) => ({ t: "", d });
const planos = [
  calmo27((t, d, x = 540, pe = 330) => {
    const y = 1210 + pe, s = pe ? 2.75 : 2.7, u = ease(t / 1.4);
    return cam([540, 780, 1.02], ceu("ouro"), 0.08) + cam([540, 780, 1], clarao(x, 640 + pe * 0.6, 1200, 1) + raios(x, 640 + pe * 0.6, 1600, t, 32, 0.4 * u), 0.3) + cam([540, 780, 1], g(0, pe * 0.9, 1, monte(1000, 44, 1.4, "#d9a468") + `<path d="M${x - 720} 1040 Q${x - 420} 770 ${x - 330} 770 Q${x - 220} 770 ${x + 60} 1040Z" fill="#b98a58"/>` + [-1, 0, 1].map((l) => g(x - 330 + l * 88, 780 + Math.abs(l) * 20, l ? 0.22 : 0.3, `<rect x="-17" y="-568" width="34" height="580" fill="#6f4a3c"/><rect x="-176" y="-458" width="352" height="32" fill="#6f4a3c"/>`)).join("") + g(x + 560, 1010, 0.8, cidade15("#e8bf84", "#cf9f64"))), 0.6) + `<path d="M-1200 ${1060 + pe} Q540 ${1010 + pe} 2300 ${1060 + pe} V2700 H-1200Z" fill="#a5754c"/><path d="M-1200 ${1200 + pe} Q540 ${1160 + pe} 2300 ${1200 + pe} V2700 H-1200Z" fill="#7d5340"/>` + clarao(x, y - 440, 760, 0.85) + comMadeiro(x, y, s, -4) + jesus2(x, y, s, t, { pose: "segura", olhar: 0, cima: 0.1, tomba: 2 });
  }),
  // o Templo depois que as moedas ficaram no chão
  calmo27((t, d) => {
    const c = z27(t, d, 1.02, 1.1, 540, 860);
    return portico27(c, t) + multiplica("#7a6a90", 0.3) + cam(c, feixe(860, -200, 420, 1300, 80, 420, 0.4) + vezes(20, (i) => noChao27(160 + sem(i * 3 + 1) * 780, 1195 + sem(i * 7 + 2) * 150, 1.3 + sem(i) * 0.4)) + g(800, 1206, 1.5, pomba15(t, 1))) + poeira(t, 22);
  }),
  // Jerusalém, ao meio-dia, sob as primeiras nuvens
  calmo27((t, d) => {
    const c = [540, 780, lerp(1.06, 1, ease(t / d))];
    return cam(c, ceu("tempestade"), 0.08) + cam(c, clarao(780, 420, 700, 0.6), 0.2) + cam(c, nuvens15(t * 2, "#5a6178", 0.95, 300) + nuvens15(t * 1.4 + 9, "#6d7488", 0.9, 420), 0.25) + cam(c, monte(1060, 40, 1.3, "#5f6478") + g(480, 1070, 1.2, cidade15("#8b8798", "#757186", 0.5)), 0.5) + cam(c, `<path d="M-1200 1190 Q540 1140 2300 1190 V2400 H-1200Z" fill="#474b62"/>` + g(240, 1240, 2.5, oliveira15(t * 1.6, 1, ["#56627a", "#667388", "#7a889a"])) + g(1040, 1240, 2.2, oliveira15(t * 1.6, 3, ["#56627a", "#667388", "#7a889a"]))) + bando(80 + t * 170, 500, t * 1.5, 6, "#3a3f55");
  }),
  // a tarde da Parasceve: uma vela acesa na janela
  calmo27((t, d) => {
    const c = z27(t, d, 1, 1.1, 540, 800);
    return muro27(t, "noite" in PEDRA15 ? "noite" : "tempestade") + multiplica("#4a4a80", 0.5) + cam(c, clarao(540, 760, 760, 0.9) + `<path d="M300 1010 V560 Q540 330 780 560 V1010Z" fill="#2b3566"/><path d="M300 1010 V560 Q540 330 780 560 V1010" fill="none" stroke="#6b5a78" stroke-width="40"/>${estrelas(t, 14, 520, 420)}<rect x="250" y="1000" width="580" height="54" rx="12" fill="#8f7a94"/>` + g(540, 1002, 3, vela15(t)));
  }),
  // o jardim em silêncio, com o sepulcro fechado
  calmo27((t, d) => {
    const c = z27(t, d, 1.1, 1);
    return horto27(c, t, "madrugada", { tumulo: [600, 1165, 1.35, 0, 0] }) + multiplica("#4a4f96", 0.35) + cam(c, clarao(570, 1000, 520, 0.35) + g(190, 1240, 1.4, pomba15(t, 1)));
  }),
];
