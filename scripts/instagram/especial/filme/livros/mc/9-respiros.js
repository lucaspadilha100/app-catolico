const Pai = (x, y, s, t, o = {}) => P("homem", x, y, s, t, { k: 7, ...o, roupa: { tunica: "#b08a68", manto: "#5f7f74", faixa: "#4a3526", pele: 1, cabelo: "#54402f" } });
const Rapaz = (x, y, s, t, o = {}) => P("homem2", x, y, s * 0.8, t, { k: 3, ...o, roupa: { tunica: "#8fc0c6", manto: "#e0a85a", faixa: "#4f7f8a", pele: 1, cabelo: "#4a2c16" } });
const topo = (y) => `<path d="M-900 ${y} Q200 ${y - 40} 1000 ${y} T2400 ${y - 20} V${y + 132} Q1500 ${y + 110} 700 ${y + 142} T-900 ${y + 150}Z" fill="#efd9a0"/>`;
const planos = [
  { d: (t, d, x = 540, pe = 0) => {
    const c = [540, 760, lerp(1, 1.05, t / d)], q = S(t * 1.5 + 1) * 1.3, s = 2.9, y = 1290 + pe, X = x - 120;
    return colinas(c, t, "ouro") + cam(c, clarao(x, 900 + pe, 820, 1) + raios(x, 820 + pe, 1150, t, 26, 0.5) + P("pedro", x + 330, 1190 + pe, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + P("menina", x + 400, 1290 + pe, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.4 }) + P("menino", x - 420, 1300 + pe, 1.9, t, { pose: "maos", cara: "riso", olhar: 0.7, cima: 0.5 })
      + P("jesus", X, y, s, t, { pose: "maos", cara: "riso", olhar: 0.4, cima: -0.2, tomba: q }) + g(X, y, s, `<g transform="rotate(${n1(q)})">${g(106, -20, 1.02, boneco({ tipo: "menino2", pose: "peito", cara: "riso", olhar: -0.3, cima: 0.3, k: 4, voa: 1, tomba: -10 }, t))}${braco(1, [116, -64], TIPOS.jesus.tunica, PELE[0])}${braco(-1, [58, -58], TIPOS.jesus.manto, PELE[0])}</g>`)) + bando(200 + 160 * t, 300 + pe * 0.2, t, 4, "#fff");
  } },
  { d: (t, d) => {
    const u = t / d, c = [540, lerp(640, 800, ease(u)), lerp(1.12, 1, u)];
    return cam(c, ceu("dia"), 0.08) + cam(c, nuvem(-60 + t * 18, 330, 1) + nuvem(760 + t * 10, 230, 0.8), 0.2) + cam(c, monte(1000, 40, 1, "#93bf97"), 0.4) + cam(c, `<path d="M-200 1180 Q300 760 470 480 Q540 400 620 490 Q820 800 1340 1180Z" fill="#7fae6f"/><path d="M470 480 Q540 400 620 490 Q660 560 690 610 L610 580 L560 640 L500 580 L420 580Z" fill="#dfe9d8"/><path d="M560 560 Q700 700 520 800 T560 1000 T420 1180" stroke="#efd9a0" stroke-width="34" fill="none" stroke-linecap="round"/>` + [["evangelista", 0], ["tiago", 1], ["pedro", 2], ["jesus", 3]].map(([p, i]) => P(p, 470 + i * 62 + S(u * 3) * 26, lerp(850, 990, u) + i * 12, p === "jesus" ? 0.7 : 0.6, t, { anda: "anda", cara: "feliz", olhar: 0.4, k: i })).join("") + topo(1150) + [["homem", -120], ["mulher2", 60], ["idoso", 230], ["homem2", 840], ["mulher", 1010], ["homem", 1200]].map(([p, x], i) => P(p, x, 1235 + (i % 2) * 14, 1.7, t, { dir: x < 540 ? 1 : -1, pose: i % 2 ? "procura" : "maos", cara: i % 2 ? "surpresa" : "feliz", olhar: 0.6, cima: 0.8, k: i * 2 })).join(""));
  } },
  { d: (t, d) => {
    const u = t / d, x = lerp(330, 700, u), c = [540, 790, 1.02];
    return ceu("tarde") + clarao(820, 800, 760, 0.95) + `<circle cx="820" cy="820" r="130" fill="#ffe9ae"/>` + cam(c, monte(1010, 50, 0.6, "#a8705a"), 0.4) + cam(c, `<path d="M-900 1130 Q540 1090 2000 1130 V2400 H-900Z" fill="#8c9a5a"/>` + topo(1150) + g(-60, 1140, 1.7, arvore(t, 1)) + g(1120, 1140, 1.4, casa(260, 250, "#f1dcb8", { luz: 1 })) + Pai(x - 120, 1215, 2.2, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + Rapaz(x + 150, 1225, 2.2, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: [[0, 0.6], [d * 0.5, -0.6]] }) + g(x + 360, 1235 - Math.abs(S(t * 8)) * 26, 1, ovelha(t * 3))) + bando(200 + 200 * t, 380, t, 5, "#6a4a5a");
  } },
  { d: (t, d) => {
    const c = [540, lerp(760, 820, t / d), lerp(1, 1.14, t / d)], ap = 1 - 0.6 * ease((t - 0.8) / 1.2);
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 90, 900) + clarao(800, 380, 420, 0.5) + `<circle cx="800" cy="380" r="74" fill="#fdf3cf"/>` + cam(c, monte(1000, 46, 1, "#1d2c55"), 0.4) + cam(c, `<path d="M-900 1130 Q540 1100 2000 1130 V2400 H-900Z" fill="#33405e"/>` + g(40, 1150, 1.3, casa(300, 330, "#8a80a0", { luz: ap })) + g(1060, 1150, 1.2, casa(300, 280, "#7d7498", { luz: ap })) + g(560, 1160, 1.8, casa(320, 340, "#a294b4", { luz: 1 })) + clarao(560, 1000, 420, 0.5) + g(300, 1250, 1.15, ovelha(t * 0.5)) + g(420, 1262, 1, ovelha(t * 0.5, 2)) + g(900, 1180, 1.5, arvore(t, 2, "#3f5f68", "#33505a")));
  } },
  { d: (t, d) => {
    const c = [lerp(480, 600, t / d), 780, 1.02];
    return mar(c, t, { barco: 0.9, x: 320, ceu: "dia" }) + cam(c, g(820, 1010 + S(t * 1.8) * 7, 0.55, barco(t), S(t * 1.4) * 2) + `<path d="M-900 1250 Q200 1170 900 1220 T2200 1200 V2400 H-900Z" fill="#efd9a0"/>` + g(-120, 1240, 1.4, palmeira(t)) + g(1130, 1235, 1.3, palmeira(t, 2)) + vezes(3, (i) => g(420 + i * 120, 1215 - Math.abs(S(t * 5 + i)) * 10, 0.7, `<path d="M-30 0 Q-30 -34 0 -38 Q30 -34 30 0Z" fill="${["#ff9bb0", "#fff", "#ffd35c"][i]}"/><path d="M-14 -4 V-26 M0 -4 V-30 M14 -4 V-26" stroke="#000" stroke-opacity=".14" stroke-width="5"/>`))) + bando(1000 - t * 170, 400, t, 6, "#fff");
  } },
  { d: (t, d) => {
    const a = t * 1.5, c = [540, 790, 1.03];
    const roda = [["menina", 0], ["menino2", 1], ["menina2", 2], ["menino", 3]].map(([p, i]) => { const q = a + i * PI / 2; return { p, i, x: 540 + C(q) * 300, y: 1185 + S(q) * 50, s: 1.75 + S(q) * 0.25, l: S(q) > 0 ? -1 : 1 }; });
    return colinas(c, t, "tarde") + clarao(540, 700, 800, 0.7) + cam(c, topo(1130) + g(-150, 1140, 1.6, arvore(t, 1)) + g(1240, 1140, 1.6, arvore(t, 3)) + [...roda, { p: "jesus", x: 540, y: 1185, s: 2.25 }].sort((q, w) => q.y - w.y).map((o) => o.p === "jesus" ? P("jesus", o.x, o.y, o.s, t, { pose: "abre", cara: "riso", olhar: S(a) * 0.6, cima: -0.4 }) : P(o.p, o.x, o.y, o.s, t, { dir: o.l, anda: "corre", pose: "alegria", cara: "riso", olhar: 0.6, k: o.i })).join("")) + g(lerp(200, 800, t / d), 340 + S(t * 6) * 40, 1.1, borboleta(t, "#fff6d0"));
  } },
];
