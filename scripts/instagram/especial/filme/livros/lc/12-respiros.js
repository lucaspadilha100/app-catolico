// inclui: 12-pecas.js
const capaL12 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)];
  return cam(c, ceu("ouro"), 0.08) + cam(c, nuvem(-200 + t * 10, 330, 1) + nuvem(980 + t * 8, 430, 0.9), 0.2) + cam(c, `<path d="M-1500 ${1010 + pe} L-600 ${740 + pe} L-120 ${900 + pe} L300 ${690 + pe} L760 ${900 + pe} L1500 ${750 + pe} L2600 ${1010 + pe}Z" fill="#d9b27a"/>` + clarao(x, 860 + pe, 720, 0.9) + `<path d="M-1500 ${1040 + pe} Q540 ${950 + pe} 2700 ${1040 + pe} V3200 H-1500Z" fill="#a9b862"/>`
    + bando(x + 300, 560 + pe, t, 4, "#5f5a50")
    + J(x, 1200 + pe, 2.1, t, { pose: "acolhe", cara: "riso", olhar: 0.2 })
    + vezes(10, (i) => g(x - 700 + i * 155, 1215 + pe + (i % 2) * 40, 1.1 + (i % 3) * 0.15, lirio12(t + i * 0.7))));
};
const planos = [
  { d: capaL12 },
  { d: (t, d) => { const c = vai(t, d, 480, 600, 1.03); return colinas(c, t, "dia") + cam(c, vezes(5, (i) => g(-160 + i * 340, 1110 + (i % 2) * 60, 1.7, passaro12(t, i * 1.3)))) + cam(c, bando(620, 460, t, 5, "#a8764a")); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.08); return colinas(c, t, "noite") + cam(c, lua12(820, 420) + g(330, 1150, 1.8, celeiro12(1, { cor: "#8a86b0", teto: "#5f5a86" })) + g(760, 1160, 1.5, celeiro12(1, { cor: "#8a86b0", teto: "#5f5a86" })) + g(-220, 1150, 1.6, celeiro12(1, { cor: "#8a86b0", teto: "#5f5a86" }))); } },
  { d: (t, d) => { const c = zum(t, d, 1.08, 1); return ruaNoite11(c, t) + cam(c, g(540, 1190, 1.5, solar12(t, 0)) + g(-130, 1140, 1.5, tocha12(t)) + g(90, 1190, 1.5, tocha12(t)) + g(990, 1190, 1.5, tocha12(t + 1)) + g(1230, 1140, 1.5, tocha12(t + 2))); } },
  { d: (t, d) => { const c = vai(t, d, 480, 600, 1.03); return trigal6(c, t, "ouro") + cam(c, g(700, 1140, 1.3, medida6(1, t, { id: 14 })) + g(330, 1160, 1.5, saco(1))); } },
  { d: (t, d) => { const c = vai(t, d, 600, 480, 1.03); return praia(c, t, "tarde") + cam(c, nuvem(lerp(760, 660, t / d), 520, 1.4, 1, "#a3abbd") + g(330, 1090, 0.6, barco(t)) + bando(400, 640, t, 4, "#7a5a4a")); } },
];
