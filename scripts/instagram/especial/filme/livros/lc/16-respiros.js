// inclui: 16-pecas.js
const capaL16 = (t, d, x) => {
  const pe = DEITADO ? 0 : 330, c = [540, 760, lerp(1, 1.05, t / d)];
  return cam(c, ceu("tarde"), 0.08) + cam(c, nuvem(-200 + t * 10, 330, 1) + nuvem(980 + t * 8, 430, 0.9), 0.2) + cam(c, `<path d="M-1500 ${1090 + pe} H2700 V3200 H-1500Z" fill="#c9a06c"/>` + clarao(x + 260, 900 + pe, 460, 0.6)
    + g(x + 250, 1110 + pe, 1, `<path d="M-270 0 V-470 H600 V0Z" fill="#f1ddb2"/><path d="M-290 -500 H620 V-450 H-290Z" fill="#c99a5a"/><path d="M-120 0 V-250 Q30 -390 180 -250 V0Z" fill="#ffd98a"/>` + rico16(30, -6, 0.98, t, { dir: 1, pose: "abre", cara: "riso", olhar: S(t * 2) * 0.6 }) + g(30, 0, 0.29, mesaRica16(440)) + `<path d="M-120 0 V-250 Q30 -390 180 -250 V0" fill="none" stroke="${OURO}" stroke-width="24"/>`)
    + laz16(x - 130, 1245 + pe, 2, t, { dir: 1, ajoelha: 1, pose: "maos", cara: "triste", olhar: 0.7, cima: 0.2 }) + g(x + 170, 1250 + pe, [-1.15, 1.15], caoBom16(t, 0)));
};
const planos = [
  { d: capaL16 },
  { d: (t, d) => { const c = vai(t, d, 480, 600, 1.04); return sitio15("dia", { x: 700, s: 1.25 })(c, t) + cam(c, g(100, 1200, 1.5, monte12(220, 200)) + g(400, 1235, 1.5, talha16(1)) + g(570, 1250, 1.3, talha16(1, "#a85f3a")) + g(-180, 1220, 1.5, saco(1))); } },
  { d: (t, d) => { const c = zum(t, d, 1, 1.08); return colinas(c, t, "ouro") + cam(c, bando(620, 480, t, 5, "#7a5a3a") + g(300, 1200, 1.5, galinha(t, 1)) + quem("menina", 760, 1255, 2, t, { dir: -1, pose: "estende", cara: "riso", olhar: 0.7, cima: -0.3 }) + graos6(t, 560, 690, 1080, 1200, 10, 40)); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1); return casaDentro(c, t) + cam(c, g(540, 1170, 1.6, mesinha15(260, "")) + g(540, 1050, 0.75, pergaminho(1)) + g(860, 1112, 1.5, lamparina(t))); } },
  { d: (t, d) => { const c = zum(t, d, 1.04, 1.12); return igreja(c, t) + cam(c, clarao(540, 760, 620, 0.8) + P("padre", 540, 1130, 2.05, t, { dir: 1, pose: "bencao", cara: "feliz", cima: -0.3, roupa: { estola: OURO, manto: "#ffffff" } }) + quem("moco", 260, 1262, 2.15, t, { dir: 1, pose: "ombro5", cara: "feliz", olhar: 0.6 }) + veste11("mulher", { tunica: "#fbf4e8", manto: "#efe0c4", veu: "#fff8ec", faixa: "#d9b98a", pele: 1, cabelo: "#3b2412" })(830, 1262, 2.1, t, { dir: -1, pose: "ombro5", cara: "feliz", olhar: 0.6 })); } },
  { d: (t, d) => { const c = zum(t, d, 1, 1.07); return muro16(c, t, "noite") + cam(c, portao16(0) + clarao(420, 1050, 420, 0.45) + laz16(400, 1245, 2.1, t, { dir: 1, ajoelha: 1, pose: "afaga", cara: "feliz", olhar: 0.6, cima: -0.3 }) + g(690, 1250, [-1.4, 1.4], caoBom16(t, 0, { baixa: 4 }))); } },
  { d: (t, d) => { const c = vai(t, d, 460, 600, 1.02); return paraiso16(c, t) + cam(c, bando(330, 520, t, 5, "#8a6a3a")); } },
  { d: (t, d) => { const c = zum(t, d, 1.02, 1.1); return vila(c, t, "ouro") + cam(c, clarao(560, 940, 520, 0.7) + mendigo16(300, 1245, 2.15, t, { dir: 1, ajoelha: 1, pose: "recebe", cara: "riso", olhar: 0.7 }) + quem("menina", 690, 1255, 2.15, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7, mao: g(-6, -14, 1, pao(1)) }) + quem("rute", 930, 1255, 2.1, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.6 }) + g(80, 1262, 1.2, caoBom16(t, 0))); } },
];
