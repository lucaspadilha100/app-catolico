// inclui: 16-pecas.js
const planos = [
  { d: (t, d, x = 540) => {
    const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)];
    return campo(c, t, "madrugada", { semFlor: 1, semArvore: 1, luz: 1 }) + clarao(x, 760 + pe, 900, 0.9) + raios(x, 760 + pe, 1300, t, 34, 0.4)
      + cam(c, `<path d="M-900 ${1080 + pe} Q300 ${1020 + pe} 2100 ${1080 + pe} V2600 H-900Z" fill="#6b5488"/>` + J(x, 1250 + pe, 2.85, t, { pose: [[0, "maos"], [0.6, "acolhe"]], cara: "feliz", olhar: [[0, 0.5], [1.4, -0.3]] })
      + G14(t, [["joao", x - (DEITADO ? 330 : 390), 1290 + pe, DEITADO ? 1.95 : 2.2, { dir: 1, cara: "triste", olhar: 0.8, cima: 0.3 }], ["pedro", x + 390, 1290 + pe, 2.2, { dir: -1, cara: "surpresa", olhar: 0.8, cima: 0.3 }], ...(DEITADO ? [["tome", x + 640, 1270, 2.05, { dir: -1, cara: "triste", olhar: 0.8 }]] : [])]));
  } },
  { d: (t, d) => {
    const c = pan(t, d, 440, 640, 1.04);
    return cam(c, ceu("madrugada"), 0.1) + estrelas(t, 60, 700) + clarao(700, 900, 900, 0.8) + cam(c, monte(960, 60, 1, "#8f7fb0"), 0.4) + cam(c, vezes(11, (i) => g(-600 + i * 230, 1090, 0.9, casa(200, 200 + ((i * 5) % 4) * 60, ["#a990b8", "#b79cc0", "#9a84b0"][i % 3], { luz: i % 2 ? 0.8 : 0.3 }))) + `<path d="M-900 1086 H2100 V2400 H-900Z" fill="#7a6696"/>` + g(-150, 1210, 1.4, oliveira(t, 1)) + g(1230, 1210, 1.4, oliveira(t, 2)) + g(420, 1240, 1.2, ovelha(t)) + g(640, 1255, 1.1, ovelha(t + 1)) + vezes(22, (i) => g(-460 + i * 95, 1350 + sem(i) * 230, 1.2 + sem(i + 2) * 0.5, flor(t, i, ["#ffd9e6", "#fff3c0", "#fff", "#d8c6ff"][i % 4])))) + bando(200 + t * 130, 460, t, 6, "#fff");
  } },
  { d: (t, d) => {
    const c = pan(t, d, 620, 460, 1.04);
    return campo(c, t, "ouro", { semArvore: 1 }) + sopro(t, 0.8, "#fff") + cam(c, vezes(34, (i) => { const x = -520 + i * 66, a = S(t * 1.8 + i * 0.4) * 9; return g(x, 1230 + (i % 3) * 26, 1.1, `<path d="M0 60 V-150" stroke="#c98f2e" stroke-width="7"/><path d="M0 -240 Q22 -200 0 -140 Q-22 -200 0 -240Z M0 -190 Q30 -180 26 -130 Q4 -140 0 -160 M0 -190 Q-30 -180 -26 -130 Q-4 -140 0 -160" fill="#f0b73f"/>`, a); }) + G14(t, [["J", 540, 1150, 1.7, { anda: "anda", dir: 1, pose: undefined, cara: "feliz", olhar: 0.6 }]]) + vezes(26, (i) => { const x = -480 + i * 84, a = S(t * 1.8 + i * 0.4 + 1) * 9; return g(x, 1330 + (i % 3) * 20, 1.25, `<path d="M0 60 V-150" stroke="#b57f26" stroke-width="7"/><path d="M0 -240 Q22 -200 0 -140 Q-22 -200 0 -240Z M0 -190 Q30 -180 26 -130 Q4 -140 0 -160 M0 -190 Q-30 -180 -26 -130 Q-4 -140 0 -160" fill="#ffca57"/>`, a); }));
  } },
  { d: (t, d) => {
    const c = pan(t, d, 470, 620, 1.05);
    return mar(c, t, { ceu: "noite" }) + cam([540, 740, 1], lua(760, 380, 80, 0.7)) + cam(c, g(480 + t * 26, 1130 + S(t * 1.6) * 8, 1.25, barco(t, G14(t, [["pedro", -120, -26, 1, { dir: 1, pose: "maos", cara: "feliz", cima: 0.8 }], ["joao", 110, -26, 1, { dir: 1, pose: "peito", cara: "feliz", cima: 0.8 }]])), S(t * 1.6) * 2) + `<path d="M-900 ${n1(1195 + S(t * 1.6) * 6)} Q-600 1165 -300 1195 T300 1195 T900 1195 T1500 1195 T2100 1195 V2400 H-900Z" fill="#1d3f6d"/>`) + cam(c, vezes(26, (i) => `<path d="M${n1(((sem(i) * 2600 + t * (30 + sem(i + 3) * 40)) % 2600) - 700)} ${n1(1240 + sem(i + 8) * 420)} q46 -12 92 0" stroke="#fdf3cf" stroke-opacity=".35" stroke-width="8" fill="none" stroke-linecap="round"/>`));
  } },
];
