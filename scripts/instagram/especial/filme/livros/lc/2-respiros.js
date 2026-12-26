// inclui: 2-pecas.js
const capaL2 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)];
  return cam(c, ceu("noite"), 0.08) + estrelas(t, 130, 1200) + cam(c, `<path d="M-1200 ${1100 + pe} Q500 ${1030 + pe} 2300 ${1100 + pe} V2600 H-1200Z" fill="#33405f"/>` + g(x + (DEITADO ? 0 : 330), 1075 + pe, 0.8, cidadezinha(0, 0, 0.9, "noite", 0.85, 3)) + clarao(x, 950 + pe, 760, 1) + raios(x, 1000 + pe, 820, t, 26, 0.4))
    + (DEITADO ? estrelaBelem(x + 40, 330, 0.85, t) : estrelaBelem(x + 330, 800, 0.6, t))
    + cam(c, maria(x - 265, 1235 + pe, 2.2, t, { pose: "ora", cara: "riso", olhar: 0.6, cima: -0.4 }) + jose(x + 270, 1235 + pe, 2.25, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.6, cima: -0.4 }) + g(x, 1150 + pe, 1.55, cocho2(t)));
};
const planos = [
  { d: capaL2 },
  { d: (t, d) => { const c = [540, 780, lerp(1, 1.08, ease(t / d))]; return estabulo(c, t) + clarao(540, 1000, 560, 0.9) + cam(c, g(210, 1210, 1.75, burrico(t)) + g(900, 1220, 1.5, ovelha(t)) + g(720, 1235, 1.1, galinha(t)) + g(500, 1150, 1.5, cocho2(t))); } },
  { d: (t, d) => { const c = [540, 780, lerp(1.06, 1, ease(t / d))]; return campoL(c, t, "madrugada") + cam(c, vezes(7, (i) => g(-240 + i * 230, 1190 + (i % 3) * 30, 1.3, ovelha(t, i)))) + bando(160 + 400 * t / d, 420, t, 5, "#fff"); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.08), u = t / d; return templo(c, t) + cam(c, g(300, 1240, 1.3, ave(t, "#fffdf5")) + P("menino2", lerp(620, 520, u), 1250, 2, t, { dir: -1, anda: "anda", pose: "alegria", cara: "riso", olhar: 0.6 }) + P("idoso", 860, 1240, 2, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.6 })) + vezes(3, (i) => g(260 + i * 260 + 60 * u, 420 + S(t * 2 + i * 2) * 36, 0.7, ave(t + i, "#fffdf5"))); } },
  { d: (t, d) => { const c = zum(t, d, 1.06, 1), u = t / d; return nazare(c, t, "dia") + cam(c, P("menino", lerp(300, 460, u), 1250 - Math.abs(S(t * 6)) * 30, 2, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: 0.5 }) + pequeno(lerp(520, 680, u), 1250 - Math.abs(S(t * 6 + 1)) * 30, 2.7, t, { anda: "corre", pose: "alegria", olhar: 0.3 }) + g(960, 1245, 1.3, cabra(t, 1)) + g(90, 1245, 1.1, galinha(t))); } },
  { d: (t, d) => { const c = [540, 780, lerp(1, 1.08, ease(t / d))]; return atrio(c, t, "noite") + `<circle cx="780" cy="390" r="70" fill="#fdf3cf"/>` + clarao(780, 390, 360, 0.45) + cam(c, g(130, 1160, 1, candelabro(t)) + g(950, 1160, 1, candelabro(t, 1, 3))); } },
];
