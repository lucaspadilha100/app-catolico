// inclui: 15-pecas.js
const Y = LARGO ? 850 : 820;
const planos = [
  Q15(1, 22, "Se eu não tivesse vindo", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 880), ye = LARGO ? 440 : 340;
    return deserto(c, t, "noite", ["#4a5488", "#3d4678", "#323a68"]) + estrelas(t, 120, 900) + cam(c, clarao(540, ye, 300, 1) + g(540, ye, 1.1 + 0.08 * S(t * 4), `<path d="M0 -90 L14 -14 L90 0 L14 14 L0 90 L-14 14 L-90 0 L-14 -14Z" fill="#fff6c8"/>`) + `<path d="M520 ${ye + 80} L330 1180 H750 L560 ${ye + 80}Z" fill="#fff3c0" opacity=".28"/><path d="M250 860 L540 640 L830 860" stroke="#a8763f" stroke-width="40" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M300 860 V1200 M780 860 V1200" stroke="#8a5a34" stroke-width="30"/>` + clarao(540, 1080, 340, 1) + g(540, 1200, 1.7, cocho(1)));
  }, { tr: "luz", musica: "sereno", som: [[0.1, "coro"]] }),
  Q15(1, 22, "e falado com eles,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y);
    return sinagoga(c, t) + cam(c, clarao(540, 860, 560, 0.7) + J(540, 1190, 2.2, t, { pose: "levaDois", fala: 1, cara: "feliz", olhar: [[0, -0.6], [0.9, 0.6]] }) + g(540, 1070, 0.62, rolo(t, 1, 1, 6)) + G14(t, [["fariseu", 130, 1225, 1.95, { pose: "queixo14", cara: "surpresa" }], ["idoso", 310, 1245, 1.95, { pose: "peito" }], ["homem", 780, 1245, 1.95, { pose: "maos" }], ["pastor", 970, 1225, 1.95, { pose: "peito", cara: "surpresa" }]]));
  }, { tr: "luz" }),
  Q15(1, 22, "eles não teriam pecado.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y), x = lerp(420, 600, t / d);
    return campo(c, t, "noite", { semFlor: 1 }) + cam(c, clarao(x, 1000, 260, 0.35) + P("homem", x, 1240, 2.2, t, { anda: "anda", pose: "estende", cara: "dorme", olhar: 0.4 }));
  }, { tr: "funde", som: [[0, "passos"]] }),
  Q15(1, 22, "Mas agora não têm desculpa para o seu pecado.", (t, d) => {
    const u = ease(t / (d * 0.5)), c = zum(t, d, 1.02, 1.12, 540, Y);
    return campo(c, t, "madrugada", { semFlor: 1 }) + op(u, campo(c, t, "dia", { semFlor: 1 })) + clarao(820, lerp(1000, 460, u), 700, 1) + raios(820, lerp(1000, 460, u), 1100, t, 28, 0.45) + `<circle cx="820" cy="${n1(lerp(1060, 460, u))}" r="80" fill="#fff3b0"/>` + cam(c, P("homem", 400, 1240, 2.3, t, { pose: [[0, "maos"], [d * 0.35, "peito"]], cara: [[0, "dorme"], [d * 0.35, "surpresa"], [d * 0.7, "triste"]], cima: [[0, 0], [d * 0.35, 0.8], [d * 0.7, -0.8]], olhar: 0.5 }));
  }, { tr: "luz" }),
  Q15(2, 23, "Quem me odeia, odeia também o meu Pai.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y);
    return campo(c, t, "tempestade", { semFlor: 1 }) + feixe(360, -200, 360, 1330, 130, 520, 0.8) + clarao(360, 100, 700, 0.9) + cam(c, J(350, 1235, 2.3, t, { pose: "leva", cara: "triste", olhar: 0.7 }) + P("homem", 780 + 60 * t / d, 1240, 2.1, t, { anda: "anda", pose: "maos", cara: "serio", olhar: 0.8, cima: -0.4, roupa: { pele: 0, tunica: "#8a93a5", manto: "#5f687c", faixa: "#454c5e" } }));
  }, { tr: "funde", musica: "tenso", som: [[0, "vento"]], pausa: 0.6 }),
  Q15(3, 24, "Se eu não tivesse feito entre eles obras", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 540, Y);
    return rua(c, t, "ouro") + cam(c, clarao(540, 880, 560, 0.8) + P("homem", 700, 1240, 2.15, t, { dir: -1, pose: "maos", cara: [[0, "dorme"], [d * 0.5, "riso"]], cima: 0.2, olhar: 0.7 }) + G14(t, [["mulher", 1000, 1215, 1.85, { cara: [[0, "surpresa"], [d * 0.6, "riso"]] }]]) + J(390, 1235, 2.35, t, { pose: [[0, "testa15"], [d * 0.45, "peito"]], cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz", musica: "caminho" }),
  Q15(3, 24, "que ninguém mais fez,", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, LARGO ? 850 : 840), b = S(t * 2) * 12;
    return mar(c, t, { ceu: "noite", atras: clarao(400, 860, 620, 1) + g(900, 1120 + b, 1.2, barco(t, ap("pedro", -80, -20, 1.15, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.7 }) + ap("joao", 90, -20, 1.1, t, { dir: -1, cara: "surpresa", olhar: 0.7 }), { semVela: 1 }), S(t * 2) * 2), frente: g(0, 0, 1, `<ellipse cx="370" cy="1150" rx="170" ry="16" fill="#cfe6ff" opacity=".6"/>` + J(370, 1150, 2.1, t, { anda: "anda", pose: "leva", cara: "feliz", olhar: 0.7 })) });
  }, { tr: "luz", som: [[0, "agua"]] }),
  Q15(3, 24, "eles não teriam pecado.", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, Y);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(780, 1040, 300, 0.7) + P("homem2", 420, 1240, 2.3, t, { pose: "maos", cara: "dorme", olhar: 0 }) + g(780, 1150, 0.8, mesa(150)) + g(780, 1124, 1.2, lamparina(t)));
  }, { tr: "funde" }),
  Q15(3, 24, "Mas agora eles viram essas obras e, mesmo assim,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, Y);
    return campo(c, t, "dia", { semFlor: 1 }) + cam(c, clarao(540, 900, 520, 0.7) + G14(t, [["mulher", 300, 1215, 1.95, { cara: "riso" }], ["pastor", 800, 1215, 1.95, { cara: "surpresa" }], ["fariseu", 1000, 1230, 1.95, { pose: "queixo14", cara: "serio" }], ["fariseu", 90, 1230, 1.95, { pose: "peito", cara: "riso", roupa: { manto: "#6f8a5a", pele: 1 } }]]) + P("homem", 550, 1245, 2.2, t, { anda: "anda", pose: "ergue15", cara: "riso", cima: 0.4 }) + g(550, 1245 - 322 * 2.2, 0.95, `<rect x="-190" y="-34" width="380" height="66" rx="32" fill="#c9a06a"/><path d="M-150 -34 V32 M-90 -34 V32 M90 -34 V32 M150 -34 V32" stroke="#9a7442" stroke-width="10"/>`));
  }, { tr: "luz", som: [[0, "risada"]] }),
  Q15(3, 24, "odiaram a mim e a meu Pai.", (t, d) => {
    const c = zum(t, d, 1.02, 1.16, 540, LARGO ? 850 : 830);
    return jerusalem(c, t, "tarde", { semTrilha: 1 }) + cam(c, `<path d="M-900 1200 Q200 1150 1000 1220 T2100 1240 V2400 H-900Z" fill="#7d4a3c"/>` + J(LARGO ? 250 : 300, 1250, 2.4, t, { pose: "peito", cara: "triste", olhar: 0.7, cima: -0.2, lagrima: 1 }));
  }, { tr: "luz", musica: "noite", som: [[0, "vento"]], pausa: 0.6 }),
  Q15(4, 25, "Mas assim se cumpre a palavra", (t, d) => {
    const c = zum(t, d, 1.02, 1.2, 540, LARGO ? 850 : 830);
    return cam(c, ceu("madrugada"), 0.08) + estrelas(t, 70, 1100) + clarao(540, 820, 800, 1) + raios(540, 820, 1100, t, 30, 0.35) + cam(c, g(540, 830, 1.9, rolo(t, 1, ease(t / 0.9), 6))) + faiscas(540, 820, t, 18);
  }, { tr: "funde", musica: "sereno" }),
  Q15(4, 25, "que está escrita na Lei deles:", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, Y);
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 110, 900) + cam(c, monte(1060, 40, 1, "#4d5a94"), 0.5) + cam(c, `<path d="M-900 1130 Q300 1100 2100 1140 V2400 H-900Z" fill="#33406e"/>` + clarao(560, 920, 560, 0.8) + P("homem", 440, 1240, 2.3, t, { pose: "oferece", cara: "reza", tomba: S(t * 2) * 2, roupa: { tunica: "#f1e3bd", manto: "#7a4a9a", faixa: OURO, cabelo: "#a5622c", pele: 0 } }) + g(440, 1240 - 288 * 2.3, 1, `<path d="M-62 26 L-66 -30 L-32 -6 L0 -44 L32 -6 L66 -30 L62 26Z" fill="${OURO}" stroke="#a8762a" stroke-width="6" stroke-linejoin="round"/>`) + g(690, 985, 1.15, harpa15(t)) + g(880, 1262, 1.25, ovelha(t)));
  }, { tr: "luz" }),
  Q15(4, 25, "‘Eles me odiaram sem motivo.’", (t, d) => {
    const c = zum(t, d, 1.03, 1.2, 540, Y);
    return campo(c, t, "tarde", { semArvore: 1, luz: 0.8 }) + cam(c, clarao(540, 900, 640, 0.9) + J(540, 1240, 2.6, t, { pose: "carrega", cara: "triste", olhar: 0, cima: -0.3 }) + g(560, 1085, 1.35, cordeiro15(t)));
  }, { tr: "funde", musica: "noite", pausa: 0.9 }),
];
