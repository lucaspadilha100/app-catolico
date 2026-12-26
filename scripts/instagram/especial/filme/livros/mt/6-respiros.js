// inclui: 6-pecas.js
// a capa: Jesus reza ao Pai no monte, com o céu aberto em luz
const capaM6 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)];
  return cam(c, ceu("madrugada"), 0.08) + cam(c, estrelas(t, 26, 520), 0.12)
    + cam(c, feixe(x, -300, x, 1190 + pe, 90, 460, 0.55) + clarao(x, 850 + pe, 760, 0.95) + raios(x, 820 + pe, 820, t, 26, 0.25) + `<path d="M-1500 ${980 + pe} L-760 ${800 + pe} L-300 ${880 + pe} L200 ${780 + pe} L700 ${870 + pe} L1200 ${790 + pe} L2600 ${980 + pe}Z" fill="#a886ad"/><rect x="-1500" y="${950 + pe}" width="4200" height="220" fill="#b99cc4"/>` + vezes(12, (i) => `<path d="M${n1(((sem(i) * 3000 + t * 26) % 3200) - 1100)} ${n1(972 + pe + sem(i + 8) * 70)} q34 -8 68 0" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none"/>`)
      + `<path d="M-1500 ${1200 + pe} Q${x - 700} ${1040 + pe} ${x} ${1060 + pe} T2700 ${1200 + pe} V3300 H-1500Z" fill="#7d8f6a"/><path d="M-1500 ${1290 + pe} Q${x - 500} ${1180 + pe} ${x} ${1186 + pe} T2700 ${1290 + pe} V3300 H-1500Z" fill="#6b7f5c"/>`
      + g(x - (DEITADO ? 620 : 400), 1190 + pe, 1.5, oliveira(t, 1, OLIVA.ouro)) + g(x + (DEITADO ? 560 : 400), 1190 + pe, 1.4, oliveira(t, 3, OLIVA.ouro)) + g(x - 210, 1230 + pe, 1.2, lirio12(t, 1)) + g(x + 220, 1236 + pe, 1.1, lirio12(t + 1, 1))
      + g(x + 130, 1206 + pe, 1.1, pedra(1)) + J(x, 1230 + pe, 2.3, t, { ajoelha: 1, pose: "ora", cara: "feliz", cima: [[0, 0.2], [1, 0.7]] }));
};
const planos = [
  { d: capaM6 },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.12, 540, 900); return F5.quarto("noite")(c, t) + cam(c, clarao(540, 1020, 460, 0.8) + g(540, 1180, 1.6, mesa(230)) + g(540, 1135, 1.8, vela(t)) + g(300, 1262, 1.4, lirio12(t, 1))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.12); return colinas(c, t, "ouro") + cam(c, g(540, 1190, 1.7, mesa(300, `<path d="M-300 -24 H300 V26 Q150 48 0 26 Q-150 48 -300 26Z" fill="#fffaf0"/>`)) + g(410, 1115, 1.7, pao(1)) + g(620, 1120, 1.5, pao(1)) + vezes(5, (i) => g(790 + i * 22, 1140, 1.5, `<path d="M0 0 Q6 -90 ${n1(10 + S(t * 2 + i) * 8)} -180" stroke="#c9952e" stroke-width="6" fill="none"/><ellipse cx="${n1(12 + S(t * 2 + i) * 8)}" cy="-196" rx="10" ry="28" fill="${OURO}"/>`)) + g(lerp(120, 300, ease(t / 1.4)), 780, 1.2, borboleta(t, "#e8737a"))); } },
  { d: (t, d) => { const c = vai(t, d, 600, 480, 1.04); return cam(c, ceu("madrugada"), 0.08) + cam(c, estrelas(t, 30, 500), 0.12) + cam(c, sol12(700, 1000, 70, t) + `<path d="M-1300 1060 Q540 960 2400 1060 V2600 H-1300Z" fill="#8f7fa6"/><rect x="-1300" y="1130" width="3800" height="1500" fill="#6f7fb0"/>` + vezes(16, (i) => `<path d="M${n1(sem(i) * 2400 - 700)} ${n1(1170 + sem(i + 6) * 500)} q34 -8 68 0" stroke="#ffe2b0" stroke-opacity=".7" stroke-width="6" fill="none"/>`) + g(330, 1240, 0.9, barco(t))); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1); return relva(c, t, "dia") + cam(c, g(300, 1262, 2.2, lirio12(t, 1)) + g(700, 1262, 2.6, lirio12(t + 1, 1)) + g(500, 1262 - Math.abs(S(t * 4)) * 26, 1.6, passaro12(t, 1)) + g(lerp(860, 760, ease(t / 1.6)), 640 + S(t * 3) * 20, 1.2, borboleta(t, "#f6c95c"))) + bando(180 + t * 90, 430, t, 5, "#fff"); } },
];
