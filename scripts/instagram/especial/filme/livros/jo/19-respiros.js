// inclui: ../ss/sexta2-pecas.js
const parado19 = { quieto: 1, cabeca: -16 };
const planos = [
  { d: (t, d, x = 540, pe = 0) => {
    const c = [540, 780, lerp(1, 1.06, t / d)], k = pe ? 0.62 : 0.95;
    return calvario(c, t, "tarde", { luz: [x, 560 + pe, 1000] }) + cam(c, raios(x, 540 + pe, 1000, t, 26, 0.2) + (pe ? `<path d="M-1200 1390 Q540 1240 2300 1390 V2600 H-1200Z" fill="#7a4a48"/>` : "") + cruz2(x, pe ? 1330 : 1000, pe ? 0.78 : 0.95, t, { cabeca: -8 }) + maria2(x - (pe ? 300 : 270), 1200 + pe * 0.62, pe ? 1.3 : 1.35, t, { pose: "ora", olhar: 0.6, cima: 0.9 }) + joao2(x + (pe ? 300 : 270), 1206 + pe * 0.62, pe ? 1.35 : 1.4, t, { dir: -1, pose: "noPeito", olhar: 0.6, cima: 0.9 }));
  } },
  { d: (t, d) => {
    const c = [540, 800, lerp(1.1, 1, ease(t / d))];
    return patio(c, t, "tarde", { luz: 0.6 }) + multiplica("#7a6a90", 0.35) + cam(c, clarao(540, 960, 560, 0.75) + g(540, 1130, 1.3, bloco15()) + g(540, 975, 1.25, `<path d="M-120 40 Q-130 -30 -50 -44 Q0 -66 60 -42 Q134 -26 124 42 Q60 66 0 52 Q-70 68 -120 40Z" fill="#6a2f86"/><path d="M-60 -36 Q-40 10 -66 50 M10 -52 Q24 4 6 52 M70 -36 Q84 8 66 50" stroke="#4f2068" stroke-width="9" fill="none" stroke-linecap="round"/>`)) + poeira(t, 20);
  } },
  { d: (t, d) => {
    const c = [540, 780, lerp(1, 1.06, t / d)];
    return porta2(c, t, 1) + cam(c, clarao(760, 920, 420, 0.4 + 0.08 * S(t * 2)));
  } },
  { d: (t, d) => {
    const u = ease(t / d), c = [540, lerp(760, 700, u), 1.02];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 1000), 0.1) + multiplica("#3a3a70", 0.35) + cam(c, clarao(540, 940, 760, 0.35) + monte(1010, 40, 1.2, "#1c2148") + vulto(crucificado(540, 1010, 0.42, 0, { ...parado19, santo: 0 }) + crucificado(395, 1025, 0.34, 0, { santo: 0, quieto: 1 }) + crucificado(685, 1025, 0.34, 0, { santo: 0, quieto: 1 }), "#0b0d20") + clarao(540, 815, 130, 0.7), 0.6);
  } },
  { d: (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.08, u)];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 80, 1200), 0.1) + cam(c, clarao(540, 780, 760, 0.9) + raios(540, 760, 900, t, 26, 0.3) + `<path d="M120 1130 Q540 1090 960 1130 Q1040 1210 960 1250 H120 Q40 1210 120 1130Z" fill="#5f9fc4"/>${vezes(3, (i) => { const q = (t * 0.35 + i / 3) % 1; return `<ellipse cx="540" cy="1160" rx="${n1(400 * q)}" ry="${n1(34 * q)}" fill="none" stroke="#e6f6ff" stroke-width="6" opacity="${(0.7 * (1 - q)).toFixed(2)}"/>`; })}` + g(540, 1130, 2.3, `<path d="M-74 -210 Q-74 -104 -14 -88 V-32 Q-62 -26 -70 0 H70 Q62 -26 14 -32 V-88 Q74 -104 74 -210Z" fill="#d9a84a"/><path d="M20 -210 Q22 -110 4 -88 V0 H70 Q62 -26 14 -32 V-88 Q74 -104 74 -210Z" fill="#000" opacity=".12"/><ellipse cy="-210" rx="74" ry="17" fill="#f3d48a"/><ellipse cy="-208" rx="62" ry="12" fill="#8f2436"/><circle cy="-60" r="17" fill="#e8c06a"/>`)) + poeira(t, 18);
  } },
  { d: (t, d) => {
    const u = ease(t / d), c = [540, 790, lerp(1.1, 1, u)];
    return jardim(c, t, "madrugada", { tumulo: [560, 1160, 1.4, 0, 0], semCruz: 1, flor: 0.8 }) + multiplica("#4a4f96", 0.45) + cam(c, clarao(560, 980, 480, 0.35 + 0.08 * S(t * 1.6)) + estrelinha(760, 330, 1.6 + 0.2 * S(t * 3), 0, 0.9));
  } },
];
