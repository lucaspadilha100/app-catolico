// inclui: 22-pecas.js
// a capa: Jesus com o pão nas mãos, na luz, e a mesa limpa
const capa22 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)];
  return ret("#6b4438") + g(0, pe, 1, cenaculo(c, t, { semLampada: 1, luz: 0.3 }).replace(/<rect width="1080"[^>]*>/, "")) + cam(c, clarao(x, 720 + pe, 1000, 1) + raios(x, 720 + pe, 1500, t, 36, 0.55) + cabo(t, [["andre", x - 500, 1120 + pe, 1.6, { cara: "reza", pose: "ora", olhar: 0.7 }], ["pedro", x - 330, 1140 + pe, 1.75, { cara: "feliz", pose: "peito", olhar: 0.7 }], ["joao", x + 330, 1140 + pe, 1.75, { dir: -1, cara: "feliz", pose: "ora", olhar: 0.7 }], ["tiago", x + 500, 1120 + pe, 1.6, { dir: -1, cara: "reza", pose: "peito", olhar: 0.7 }]]) + clarao(x, 860 + pe, 480, 0.9) + J(x, 1200 + pe, 2.5, t, { pose: "mostra", olhar: 0, cima: 0 }) + `<path d="M-1200 ${1090 + pe} H2300 V2400 H-1200Z" fill="#efe3c8"/><path d="M-1200 ${1064 + pe} H2300 V${1104 + pe} H-1200Z" fill="#fffaf0"/><path d="M-1200 ${1236 + pe} H2300" stroke="#b5454a" stroke-width="12"/>` + clarao(x, 895 + pe, 270, 0.9) + g(x, 893 + pe, 1.15, azimo()));
};
const planos = [
  { d: capa22 },
  { d: (t, d) => { const c = [540, lerp(820, 770, t / d), 1.05]; return jerusalem(c, t, "tarde") + bando(240 + t * 90, 430, t, 6, "#fff"); } },
  { d: (t, d) => { const c = [540, 800, lerp(1.12, 1.02, t / d)]; return cenaculo(c, t, { janela: "tarde" }) + cam(c, clarao(540, 860, 620, 0.7) + toalha(1040, posta(t, 1040))); } },
  { d: (t, d) => { const c = [540, 780, lerp(1, 1.08, t / d)]; return jerusalem(c, t, "noite", { lua: [560, 380, 84] }); } },
  { d: (t, d) => { const c = [540, lerp(760, 800, t / d), 1.05]; return getsemani(c, t, { lua: [560, 370, 82] }) + luar(0.24) + folhas(t, 12, "#7f9a98"); } },
  { d: (t, d) => { const c = [540, 800, lerp(1.02, 1.08, t / d)]; return jerusalem(c, t, "noite", { lua: [820, 380, 66], semTrilha: 1 }) + luar(0.24) + cam(c, vezes(11, (i) => { const v = cl(t / d * 0.5 + 0.5 - i * 0.045); return g(lerp(600, 260, v) + 70 * S(v * 6), lerp(900, 1130, v), lerp(0.2, 0.55, v), chama(t + i)); })); } },
  { d: (t, d) => { const c = [540, 780, lerp(1.08, 1, t / d)]; return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(700, lerp(960, 860, t / d), 860, 1), 0.2) + cam(c, monte(980, 40, 1, "#9a7f9c"), 0.4) + cam(c, `<path d="M-1200 1110 Q540 1050 2300 1115 V2400 H-1200Z" fill="#6f5a68"/>` + [[-330, 1.5], [130, 1.9], [1080, 1.8], [1400, 1.5]].map(([x, s], i) => g(x, 1170, s, oliveira(t, i))).join("")) + bando(280 + t * 80, 450, t, 5, "#6a4a5a"); } },
];
