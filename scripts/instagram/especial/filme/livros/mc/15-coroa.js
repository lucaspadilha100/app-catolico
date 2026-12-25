// inclui: 15-pecas.js
const PURPURA = { manto: "#6a2f86", faixa: "#8a5aa6" };
const rei15 = (x, y, s, t, o = {}) => calmo(P("jesus", x, y, s, t, { cara: "sereno", pose: "maos", ...o, roupa: PURPURA }));
const cana = (s = 1, r = 0) => g(0, 0, s, `<path d="M0 0 Q6 -150 0 -330" stroke="#b89a5a" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M3 -90 h1 M4 -180 h1" stroke="#7d6a3a" stroke-width="16" stroke-linecap="round"/><path d="M0 -330 q-20 -46 4 -92 q22 44 -4 92Z" fill="#8a6f44"/><path d="M4 -130 q46 -20 62 -66 q-50 10 -62 66Z" fill="#a3a05a"/>`, r);
const pano15 = (cor, cor2, s = 1, t = 0) => g(0, 0, s, `<path d="M-120 -40 Q-60 -92 0 -60 Q70 -96 124 -44 Q${n1(150 + S(t * 3) * 10)} 60 ${n1(104 + S(t * 4) * 12)} 150 Q60 120 10 164 Q-50 122 ${n1(-110 + S(t * 4 + 1) * 12)} 152 Q${n1(-152 + S(t * 3 + 1) * 10)} 60 -120 -40Z" fill="${cor}"/><path d="M-50 -56 Q-30 40 -58 134 M6 -56 Q26 50 8 156 M66 -66 Q88 30 62 130" stroke="${cor2}" stroke-width="9" fill="none" stroke-linecap="round"/>`);
const parede = (t, n = "tarde") => ret(PEDRA15[n][1]) + vezes(40, (i) => `<rect x="${-560 + (i % 8) * 290 + (Math.floor(i / 8) % 2) * 140}" y="${60 + Math.floor(i / 8) * 230}" width="268" height="208" rx="20" fill="${i % 3 ? PEDRA15[n][0] : PEDRA15[n][2]}" opacity=".28"/>`);

const planos = [
  V15("16a", "Os soldados o levaram para dentro", (t, d) => {
    const u = ease(t / d), c = [lerp(480, 560, u), 790, 1.08], x = lerp(180, 520, u);
    return pretorio(c, t, "tarde", { semCortina: 1, porta: "#5f3c44" }) + cam(c, clarao(540, 850, 420, 0.6) + sold(1, x + 270, 1130, 1.9, t, { anda: "anda", olhar: 0.4 }) + clarao(x, 780, 440, 0.6) + preso(x, 1140, 2.1, t, { anda: "anda", olhar: 0.5 }) + sold(3, x - 260, 1150, 1.95, t, { anda: "anda", olhar: 0.5 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1.2, "passos"]] }),
  V15("16a", "do pátio do Pretório", (t, d) => {
    const c = chaves(t, [[0, 540, 560, 1.12], [d, 540, 790, 1]]);
    return patio(c, t, "tarde") + cam(c, clarao(540, 900, 420, 0.7) + preso(540, 1160, 1.7, t, { olhar: 0 }) + sold(0, 250, 1150, 1.55, t, { olhar: 0.5 }) + sold(2, 830, 1150, 1.55, t, { dir: -1, olhar: 0.5 }));
  }, { som: [[0.6, "porta"]] }),
  V15("16b", "e convocaram toda a coorte.", (t, d) => {
    const c = [540, 790, lerp(1.1, 0.98, t / d)], u = sai(t / (d * 0.85));
    return patio(c, t, "tarde") + cam(c, vezes(9, (i) => sold(i, -420 + i * 240, 1100, 1.35, t, { pose: "cruzados" })) + vezes(4, (i) => { const l = i % 2 ? 1 : -1, x = 540 + l * lerp(1100, 210 + Math.floor(i / 2) * 330, u); return sold(i + 2, x, 1215 + Math.floor(i / 2) * 10, 1.95, t, { dir: -l, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "cruzados" }); }) + sold(4, 540, 1235, 2.1, t, { pose: "grita", fala: 1 }));
  }, { som: [[0.2, "passos"], [0.9, "passos"]] }),
  V15(17, "Vestiram-no de púrpura,", (t, d) => {
    const u = ease((t - 0.2) / 0.9), c = [540, 790, lerp(1.02, 1.12, t / d)];
    return patio(c, t, "tarde") + multiplica("#8a7a9a", 0.35) + cam(c, clarao(540, 780, 540, 0.8) + sold(1, 200, 1210, 2, t, { pose: "leva", olhar: 0.7 }) + sold(3, 890, 1210, 2, t, { dir: -1, pose: "leva", olhar: 0.7 }) + (u < 0.99 ? J(540, 1220, 2.4, t, { pose: "maos", cara: "reza" }) : rei15(540, 1220, 2.4, t, { cara: [[0, "reza"], [1.6, "sereno"]] })) + (u < 0.99 ? op(0.2 + 0.8 * u, g(540, lerp(560, 960, u), lerp(1.5, 1.9, u), pano15("#6a2f86", "#4f2068", 1, t))) : ""));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V15(17, "teceram uma coroa de espinhos", (t, d) => {
    const u = lerp(0.25, 1, ease(t / d)), c = [540, 760, lerp(1.02, 1.14, t / d)], m = (l) => 540 + l * (235 + S(t * 3 + l) * 18);
    return parede(t) + multiplica("#7a6a80", 0.45) + cam(c, clarao(540, 760, 640, 0.65) + [-1, 1].map((l) => `<path d="M${540 + l * 1100} ${1130} Q${540 + l * 560} 1090 ${n1(m(l) + l * 60)} ${n1(830 + S(t * 3 + l) * 14)}" stroke="#a8352c" stroke-width="170" stroke-linecap="round" fill="none"/>`).join("") + g(540, 780, 2.3, espinhos(1, u, S(t * 1.6) * 4)) + [-1, 1].map((l) => g(m(l), 805 + S(t * 3 + l) * 14, [l, 1], `<path d="M96 40 Q40 46 0 20" stroke="${PELE[1]}" stroke-width="88" stroke-linecap="round" fill="none"/><path d="M4 -4 L-44 -26 M-4 18 L-56 8 M0 40 L-46 42" stroke="${PELE[1]}" stroke-width="28" stroke-linecap="round"/>`)).join(""));
  }, { tr: "funde", som: [[0.5, "vento"]] }),
  V15(17, "e a puseram na sua cabeça.", (t, d) => {
    const u = ease((t - 0.2) / (d * 0.6)), c = [540, 780, lerp(1, 1.08, t / d)];
    return parede(t) + cam(c, clarao(540, 700, 1000, 0.9) + halo(540, 688, 190, 0.8) + vulto(P("jesus", 540, 1230, 2.4, t, { pose: "maos", cima: -0.2, inclina: 4 * u, roupa: { aureola: 0 } }) + g(540, lerp(420, 585, u), 1.35, espinhos()) + [-1, 1].map((l) => `<path d="M${540 + l * 1500} ${n1(lerp(300, 450, u))} Q${540 + l * 420} ${n1(lerp(300, 470, u))} ${540 + l * 165} ${n1(lerp(415, 580, u))}" stroke="#000" stroke-width="66" stroke-linecap="round" fill="none"/>`).join(""), "#4a3040"));
  }, { tr: "funde", som: [[0.6, "sombra"]] }),
  V15(18, "E começaram a saudá-lo:", (t, d) => {
    const c = [540, 790, lerp(1.08, 1, t / d)];
    return patio(c, t, "tarde") + multiplica("#7a6a90", 0.4) + cam(c, clarao(540, 740, 560, 0.9) + g(540, 1130, 1.5, bloco15()) + rei15(540, 1090, 2.15, t, { olhar: 0, cara: "reza" }) + vulto([-190, 90, 990, 1270].map((x, i) => P("soldado", x, 1235, 2.05, t, { dir: x < 540 ? 1 : -1, pose: [[0, "maos"], [0.3 + i * 0.12, "apontaAlto"]], tomba: 5, k: i * 2 })).join(""), "#3a2438"));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  V15(18, "“Deus te salve, rei dos judeus!”", (t, d) => {
    const u = ease(t / d);
    return parede(t) + clarao(540, 640, 1100, 0.9) + op(0.35 + 0.4 * u, raios(540, 640, 1300, t, 28, 0.8)) + rei15(540, 1500, lerp(3.4, 3.6, u), t, { pose: "maos", cara: [[0, "reza"], [0.8, "sereno"]], olhar: 0, cima: [[0, -0.3], [1.2, 0.15]] });
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V15(19, "Batiam-lhe na cabeça com uma cana,", (t, d) => {
    const u = cl((t - 0.3) / 0.6), c = [540, 800, lerp(1, 1.1, t / d)];
    return patio(c, t, "tarde") + multiplica("#6a5a80", 0.5) + cam(c, clarao(340, 960, 460, 0.6) + g(lerp(560, 470, u), lerp(860, 1075, u * u) - 40 * Math.abs(S(u * 9)) * (1 - u), 1.5, cana(1, lerp(-20, -92, u))) + sold(1, 800, 1200, 2.35, t, { pose: [[0, "maos"], [0.7, "nosOlhos"]], cara: "triste", olhar: [[0, -0.5], [0.8, 0.7]], cima: -0.4, inclina: 7 }));
  }, { tr: "funde", som: [[0.7, "sombra"]] }),
  V15(19, "cuspiam-lhe no rosto", (t, d) => {
    const c = [540, 780, lerp(1, 1.07, t / d)];
    return parede(t) + vulto(P("soldado", lerp(-80, 20, t / d), 1500, 3.4, t, { pose: "cruzados", olhar: 0.7 }) + P("soldado", lerp(1180, 1070, t / d), 1500, 3.4, t, { dir: -1, pose: "cruzados", olhar: 0.7 }), "#8a5f58") + clarao(540, 760, 760, 0.95) + rei15(540, 1530, 3.4, t, { cara: "reza", inclina: [[0, 0], [d, 5]], cima: -0.2 });
  }, { som: [[0.2, "vento"]] }),
  V15(19, "e, pondo-se de joelhos, inclinavam-se diante dele.", (t, d) => {
    const u = ease((t - 0.4) / 0.9), c = [540, 790, lerp(1.12, 1, t / d)];
    return patio(c, t, "tarde") + multiplica("#8a7a9a", 0.3) + cam(c, clarao(540, 700, 640, 1) + raios(540, 660, 800, t, 24, 0.35) + g(540, 1130, 1.5, bloco15()) + rei15(540, 1085, 2.2, t, { olhar: [[0, -0.3], [d, 0.3]] }) + [-230, 50, 1030, 1310].map((x, i) => sold(i, x, 1235, 1.95, t, { dir: x < 540 ? 1 : -1, ajoelha: [[0.3 + i * 0.1, 0], [1.1 + i * 0.1, 1]], pose: "noPeito", tomba: 13 * u, cima: -0.7 })).join(""));
  }, { tr: "funde", som: [[0.8, "batida"]] }),
  V15("20a", "Depois de zombarem dele,", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, t / d)], v = t * 150;
    return patio(c, t, "tarde", { luz: 0.6 }) + multiplica("#6a5a88", 0.45) + cam(c, vulto(P("soldado", 60 - v, 1150, 1.7, t, { dir: -1, anda: "anda" }) + P("soldado", 1020 + v, 1150, 1.7, t, { anda: "anda", k: 3 }), "#4a3040") + clarao(540, 860, 560, 0.9) + rei15(540, 1200, 2.15, t, { cara: "reza", olhar: 0, inclina: 4 }) + g(300, 1080, 0.95, cana(1, 84))) + poeira(t, 22);
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  V15("20a", "tiraram-lhe a púrpura,", (t, d) => {
    const u = cl((t - 0.1) / 1), c = [540, 800, lerp(1, 1.1, t / d)];
    return patio([540, 860, 1.25], t, "tarde") + multiplica("#7a6a90", 0.35) + cam(c, clarao(540, 900, 520, 0.6) + (u < 1 ? g(540 + S(t * 4) * 50, lerp(330, 1010, u * u), [1.7, lerp(1.7, 0.9, u * u)], pano15("#6a2f86", "#4f2068", 1, t)) : g(540, 1120, 1.9, `<path d="M-130 16 Q-120 -40 -60 -36 Q0 -64 60 -34 Q122 -38 134 14 Q0 44 -130 16Z" fill="#6a2f86"/><path d="M-94 -8 Q-10 20 100 -8 M-40 -34 Q0 -10 50 -32" stroke="#4f2068" stroke-width="8" fill="none" stroke-linecap="round"/>`)) + poeirinha(540, 1120, t, 1.05));
  }, { som: [[0.3, "vento"]] }),
  V15("20a", "vestiram-lhe as suas próprias roupas", (t, d) => {
    const u = ease((t - 0.3) / 0.8), c = [540, 790, 1.06];
    return patio(c, t, "tarde") + cam(c, clarao(420, 800, 620, 0.9) + sold(1, lerp(860, 760, u), 1210, 2.05, t, { dir: -1, pose: "oferece", cara: "triste", olhar: 0.7 }) + (u < 0.98 ? calmo(P("jesus", 400, 1210, 2.35, t, { cara: "sereno", pose: "maos", olhar: 0.6, roupa: { manto: "#f7f1e6" } })) + g(lerp(640, 420, u), lerp(1000, 960, u), lerp(1, 1.5, u), pano15("#b5332f", "#8f2624", 1, t)) : J(400, 1210, 2.35, t, { pose: "maos", olhar: 0.6 })));
  }, { tr: "funde" }),
  V15("20a", "e o levaram para fora, para crucificá-lo.", (t, d) => {
    const u = t / d, c = [540, 780, lerp(1, 1.1, u)], x = lerp(400, 560, u), s = lerp(1.75, 1.45, u), y = lerp(1180, 1130, u);
    return ret("#4a3444") + cam(c, `<rect x="-1200" y="-300" width="3500" height="1500" fill="#5f4350"/>${vezes(45, (i) => `<rect x="${-1100 + (i % 9) * 390 + (Math.floor(i / 9) % 2) * 180}" y="${100 + Math.floor(i / 9) * 210}" width="360" height="180" rx="18" fill="#fff" opacity=".05"/>`)}<path d="M150 1130 V620 Q540 60 930 620 V1130Z" fill="url(#ceu-ouro)"/><path d="M150 1130 V620 Q540 60 930 620 V1130" fill="none" stroke="#3a2634" stroke-width="40"/><path d="M-1200 1126 H2300 V2400 H-1200Z" fill="#7a5560"/><path d="M190 1126 H890 L1180 2300 H-100Z" fill="#e8b98a"/>` + clarao(540, 760, 760, 1) + raios(540, 720, 1100, t, 24, 0.35) + halo(x, y - 226 * s, 82 * s) + vulto(P("soldado", x - 165 * s, y, s * 0.86, t, { anda: "anda", k: 2 }) + P("soldado", x + 165 * s, y - 8, s * 0.86, t, { anda: "anda", k: 5 }) + P("jesus", x, y, s, t, { anda: "anda", pose: "maos", roupa: { aureola: 0 } }), "#3a2438"));
  }, { tr: "funde", som: [[0.1, "porta"], [0.8, "passos"]] }),
];
const poeirinha = (x, y, t, ini) => { const u = (t - ini) / 0.8; return u <= 0 || u >= 1 ? "" : vezes(8, (i) => `<circle cx="${n1(x + (i - 3.5) * 60 * (0.7 + u))}" cy="${n1(y - 30 * u * (1 + sem(i)))}" r="${n1((14 + sem(i + 2) * 18) * (0.6 + u))}" fill="#f3dfb4" opacity="${(0.6 * (1 - u)).toFixed(2)}"/>`); };
