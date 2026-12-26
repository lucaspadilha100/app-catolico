// inclui: 15-pecas.js
const planos = [
  // capa: Jesus debaixo da videira carregada
  { d: (t, d, x = 540, pe = 0) => { const y = 1235 + pe * 0.75, s = pe ? 2.35 : 2.45; return vinhedo([540, pe ? 560 : 780, 1.02], t, "outono", { ceu: "ouro", luz: 1 }) + `<g transform="translate(0 ${n1(pe * 0.62)})"><path d="M-1500 1200 H2600 V2600 H-1500Z" fill="#c98f5a"/></g>` + clarao(x, y - 400, 700, 0.9) + g(x, y - 20, 1.25, videira15(t, "outono", { u: 1.5, larg: pe ? 420 : LARGO ? 370 : 480, alto: 600, tc: 0.9, folhas: 50 })) + J(x, y, s, t, { pose: "acolhe", cara: "feliz", olhar: 0 }) + petalas(t, 12, "#e0913a"); } },
  // do inverno à primavera, sem ninguém
  { d: (t, d) => { const c = zum(t, d, 1, 1.12, 540, LARGO ? 850 : 850), u = ease((t - 0.7) / 1.1); return vinhedo(c, t, "inverno") + op(u, vinhedo(c, t, "primavera", { luz: 0.6 })) + cam(c, g(540, 1230, 1.25, u < 0.05 ? videira15(t, "inverno", { larg: 460 }) : videira15(t, "primavera", { larg: 460, u: u * 1.2 }))) + (u > 0.6 ? bando(200 + t * 120, 440, t, 5, "#fff") : ""); } },
  // pão e vinho debaixo da parreira
  { d: (t, d) => { const c = chaves(t, [[0, 420, LARGO ? 850 : 880, 1.1], [d, 640, LARGO ? 850 : 880, 1.16]]); return vinhedo(c, t, "verao") + cam(c, g(540, 1240, 1.3, videira15(t, "verao", { larg: 700, alto: 560, semTronco: 1, folhas: 60 })) + g(540, 1130, 1.5, mesa(300)) + g(400, 1092, 1.5, cesto(vezes(3, (i) => g(-46 + i * 46, -44, 0.42, pao())), 0.8)) + g(620, 1080, 1.3, calice()) + g(790, 1100, 0.8, cacho(t, 1, EST.outono.cacho))) + poeira(t, 24, "#fff3c8"); } },
  // a colheita volta para casa
  { d: (t, d) => { const c = [540 + t * 20, LARGO ? 850 : 860, 1.06], x = 380 + t * 90; return vinhedo(c, t, "outono", { ceu: "tarde", luz: 0.7 }) + cam(c, g(x, 1240, 2.1, jumento(t, 1)) + `<path d="M${n1(x - 104)} 1090 Q${n1(x - 40)} 880 ${n1(x + 30)} 1090" stroke="#6b4426" stroke-width="16" fill="none"/>` + g(x - 36, 1120, 0.95, cestoUva(t)) + quem("menino", x + 330, 1245, 2.1, t, { anda: "anda", pose: "leva", cara: "riso", olhar: -0.4 })) + petalas(t, 14, "#e0913a"); } },
  // a vinha dorme sob as estrelas
  { d: (t, d) => { const c = zum(t, d, 1, 1.14, 540, LARGO ? 850 : 860); return vinhedo(c, t, "inverno", { ceu: "noite" }) + estrelas(t, 140, 900) + lua(LARGO ? 1180 : 800, LARGO ? 380 : 430, 80) + cam(c, g(540, 1230, 1.2, videira15(t, "inverno", { larg: 460 })) + g(300, 1190, 1.2, lanterna(t))); } },
  // a pomba pousa a luz na vinha verde
  { d: (t, d) => { const u = ease(t / d), c = zum(t, d, 1.08, 1, 540, LARGO ? 850 : 860); return vinhedo(c, t, "primavera", { ceu: "madrugada", luz: 1 }) + sopro(t, 0.5) + pombaDeLuz(t, lerp(220, 640, u), lerp(420, 620, u), 0.95, { r: 130 }) + petalas(t, 16, "#fff"); } },
];
