// inclui: sexta2-pecas.js
// em sexta.js, com R2 = PARTES["sexta2-respiros"] e r2 = (i) => respiro(R2[i].mudo, R2[i].d, R2[i].o): r2(0), ...PARTES["sexta2-caminho"], r2(1), ...PARTES["sexta2-cruz"], r2(2), ...PARTES["sexta2-morte"], fimDoCapitulo(R2[3].d, "Amanhã: ..."). Não usar trecho(): os silêncios e as pausas já vêm dentro
const planos = [
  { mudo: 2.8, o: { k: 21, som: [[0.3, "vento"]] }, d: (t, d) => {
    const u = ease(t / d), c = [540, lerp(720, 790, u), lerp(1.12, 1.03, u)];
    return viela(c, t, "tarde") + multiplica("#b58aa0", 0.25) + cam(c, clarao(560, 760, 620, 0.55 + 0.2 * u) + `<ellipse cx="560" cy="1196" rx="260" ry="26" fill="#2a1830" opacity=".3"/>` + g(440, 1200, 1.45, madeiro(1, 14)) + poeirao2(620, 1180, t)) + poeira(t, 22);
  } },
  { mudo: 3, o: { k: 22, som: [[0.5, "vento"]] }, d: (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.16, 1, u)];
    return calvario(c, t, "tarde", { luz: [540, 640, 900], cidade: 1000 }) + cam(c, tres2(540, 985, 0.5, t) + vulto(P("mulher", 300, 1190, 0.8, t, { pose: "ora", inclina: 8 }) + P("mulher", 395, 1196, 0.8, t, { pose: "noPeito", inclina: 8, k: 3 }) + P("homem2", 760, 1190, 0.8, t, { dir: -1, pose: "noPeito", inclina: 8, k: 6 }), "#3a2438")) + bando(260 + t * 40, 430, t, 5, "#5a3c50");
  } },
  { mudo: 3, o: { k: 23, som: [[0.4, "vento"]] }, d: (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.07, t / d)];
    return cam(c, ceu("tarde"), 0.08) + op(0.8 * u, cam(c, ceu("tempestade"), 0.08)) + cam(c, clarao(540, 520, 760, 1 - 0.45 * u) + `<circle cx="540" cy="520" r="96" fill="#fff1c4" opacity="${n1(1 - 0.35 * u)}"/>`) + cam(c, vezes(7, (i) => nuvem(lerp(i % 2 ? -1000 : 1750, -120 + i * 200, sai(t / (d * 1.15))), 420 + (i % 3) * 76, 1.9, 0.92, i % 2 ? "#5a5474" : "#474564"))) + cam(c, monte(1000, 50, 1.2, "#7d5a70") + g(960, 1095, 0.9, cidade15("#8a6478", "#6f5068")) + `<path d="M-1200 1130 H2300 V2400 H-1200Z" fill="#4a3650"/>`, 0.7) + cam(c, `<path d="M-1200 1330 Q200 1270 540 1165 Q880 1270 2300 1330 V2400 H-1200Z" fill="#33263f"/>` + tres2(540, 1180, 0.62, t));
  } },
  { mudo: 5.2, o: { k: 24 }, d: (t, d) => {
    const c = [560, 790, lerp(1.02, 1.08, t / d)];
    return jardim(c, t, "madrugada", { tumulo: [700, 1160, 1.3, 1, 0], semCruz: 1, flor: 0.8 }) + multiplica("#5a5aa0", 0.5) + cam(c, clarao(860, 350, 240, 0.9) + estrelinha(860, 350, 2.2 + 0.2 * S(t * 3), t * 6) + clarao(676, 1000, 360, 0.3));
  } },
];
const poeirao2 = (x, y, t) => vezes(6, (i) => `<circle cx="${n1(x + i * 40 + t * 30)}" cy="${n1(y - i * 6)}" r="${8 + i * 2}" fill="#fff" opacity="${(0.09 * (1 + S(t * 2 + i))).toFixed(2)}"/>`);
