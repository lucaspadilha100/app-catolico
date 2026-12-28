// inclui: ramos-antigo.js
// Isaías 42: o povo e o lugar em tinta, o Servo em cor
const mundoI = (s, r) => g(0, 0, s, `<circle r="150" fill="url(#terra)"/><path d="M-112 -66 q34 -54 80 -34 q16 32 -16 50 q-40 16 -64 -16Z M24 -112 q54 -6 78 30 q-16 34 -54 24 q-34 -16 -24 -54Z M-40 40 q50 -20 70 24 q-10 50 -50 46 q-30 -30 -20 -70Z" fill="#6cbf5a"/>`, r);
const maoDele = (x, y, giro, s, o = {}) => g(x, y, s, `<path d="M-120 0 H-1500" stroke="${o.manga ?? "#f7f1e6"}" stroke-width="150" stroke-linecap="round"/><path d="M-100 0 H-30" stroke="${PELE[0]}" stroke-width="84"/>${o.polegarBaixo ? `<path d="M-10 26 Q30 60 62 46" stroke="${PELE[0]}" stroke-width="30" fill="none" stroke-linecap="round"/>` : `<path d="M-14 -26 Q22 -62 58 -46" stroke="${PELE[0]}" stroke-width="30" fill="none" stroke-linecap="round"/>`}<ellipse cx="4" rx="62" ry="50" fill="${PELE[0]}"/>${[-30, -8, 14, 34].map((v, i) => `<path d="M40 ${v} H${88 - Math.abs(i - 1.3) * 10}" stroke="${PELE[0]}" stroke-width="25" stroke-linecap="round"/>`).join("")}${[-19, 3, 24].map((v) => `<path d="M52 ${v} H78" stroke="#000" stroke-opacity=".12" stroke-width="4" stroke-linecap="round"/>`).join("")}`, giro);
const dele = (x, y, s, t, o = {}) => P("jesus", x, y, s, t, { cara: "feliz", ...o });
const I = (v, f, t, d, o) => cena(`Is 42,${v}`, f, t, d, o);
const isa = (d, o) => profecia("isaias", d, o);
const ondaDeVoz = (x, y, t, n = 5) => vezes(n, (i) => { const u = (t * 0.45 + i / n) % 1; return `<ellipse cx="${x}" cy="${y}" rx="${n1(120 + 900 * u)}" ry="${n1(60 + 520 * u)}" fill="none" stroke="#fff3c4" stroke-width="${n1(10 * (1 - u) + 2)}" opacity="${(0.6 * S(u * PI)).toFixed(2)}"/>`; });
const vara = (u, t) => `<path d="M0 0 Q${n1(S(t * 1.5) * 4)} -130 0 -230 L${n1(lerp(120, 26, u))} ${n1(lerp(-330, -470, u))}" stroke="#8a7a45" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${g(lerp(120, 26, u), lerp(-330, -470, u), 1, `<path d="M0 0 V-120" stroke="#8a7a45" stroke-width="10"/><rect x="-17" y="-160" width="34" height="110" rx="17" fill="#6b4a2a"/>`, lerp(70, 6, u))}<path d="M-14 -222 l12 -14 l8 16 l14 -12" stroke="#5a4a25" stroke-width="7" fill="none"/><path d="M0 -70 Q-90 -130 -110 -240 M0 -40 Q80 -90 110 -160" stroke="#8a7a45" stroke-width="13" fill="none" stroke-linecap="round"/>`;
const planos = [
  I(1, "is1", "Eis o meu servo, eu o ampararei;", (t, d) => {
    const c = zum(t, d, 1.08, 1), a = sai((t - 0.25) / 0.9);
    return noiteAntiga(c, t, { estrela: [860, 470] }) + cam(c, clarao(540, 980, 620 * a, 0.8) + autor("isaias", 540, 1235, 2.6, t, { pose: "segura", fala: [[0, 0], [0.5, 1]], cara: "feliz", olhar: [[0, 0], [1.2, 0.5]], cima: [[0, -0.5], [0.9, 0.5]] }) + clarao(540, 990, 330 * a, 0.75) + g(540, 990, 1, rolo(t, 0.98, lerp(0.14, 1, a), 5))) + placa("Isaías", 540, 330, t, 0.3);
  }, { tr: "luz", som: [[0.3, "vento"], [0.9, "coro"]] }),
  I(1, "is1", "o meu escolhido, em quem a minha alma", isa((t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return [cam(c, monte(930, 50, 1.2, "#cfc0a0") + terraNua(1010) + [["homem", 190, 0], ["idosa", 20, 1], ["mulher", 880, 2], ["homem2", 1040, 3], ["idoso", -150, 4], ["mulher2", 1220, 5]].map(([n, x, k]) => P(n, x, 1130, 1.65, t, { dir: x < 540 ? 1 : -1, pose: k % 2 ? "maos" : "peito", olhar: 0.7, k })).join("")), feixe(550, 150, 550, 1240, 60, 270, 0.75) + clarao(550, 250, 420, 0.8) + cam(c, dele(550, 1165, 2.35, t, { pose: "peito", olhar: 0, cima: [[0, 0], [1, 0.6]] }))];
  }, { abre: 1 }), { tr: "funde", som: [[0.6, "coro"]] }),
  I(1, "is1", "pôs todo o seu agrado.", isa((t, d) => [terraNua(1100), clarao(560, 760, 860, 1) + raios(560, 700, 1000, t, 28, 0.4) + dele(560, 1390, lerp(2.85, 3.05, ease(t / d)), t, { pose: [[0, "peito"], [0.4, "acolhe"]], cara: "riso", olhar: 0.1 })])),
  I(1, "is1b", "Derramei sobre ele o meu espírito,", isa((t, d) => {
    const u = sai((t - 0.2) / 1.2);
    return [monte(900, 60, 1.1, "#cfc0a0") + terraNua(960) + `<path d="M-900 1090 Q540 1050 2000 1090 V1700 H-900Z" fill="#8fa0a8"/>${vezes(9, (i) => `<path d="M${-420 + i * 230 + S(t * 1.5 + i) * 14} ${1130 + (i % 3) * 34} q34 -14 68 0" stroke="#fff" stroke-opacity=".7" stroke-width="7" fill="none"/>`)}`, feixe(560, 150, 560, 1200, 70, 330, 0.8 * u) + clarao(560, 420, 420 * u, 1) + dele(560, 1210, 2.35, t, { pose: [[0, "maos"], [0.8, "peito"]], cara: "reza", cima: 0.5 }) + g(560 + S(t * 1.4) * 16, lerp(230, 480, u) + S(t * 3) * 8, 1.7, ave(t, "#fff"))];
  }), { tr: "funde", som: [[0.4, "vento"], [1.1, "coro"]] }),
  I(1, "is1b", "e ele anunciará a justiça às nações.", isa((t, d) => {
    const s = lerp(1.9, 2.05, t / d);
    return [g(560, 1050, s * 1.55, mundoI(1, S(t * 0.6) * 8)) + [["mulher2", 130, 1], ["homem", 300, 2], ["idoso", 830, 3], ["menina2", 990, 4], ["homem2", -80, 5], ["mulher", 1210, 6]].map(([n, x, k]) => P(n, x, 1215 - (k % 2) * 20, 1.45, t, { dir: x < 540 ? 1 : -1, pose: k % 2 ? "alegria" : "peito", cara: "riso", olhar: 0.6, cima: 0.5, k })).join(""), clarao(560, 700, 560, 0.95) + dele(560, 960, 1.85, t, { pose: "prega", fala: 1, cara: "riso", olhar: S(t * 2) * 0.6 })];
  })),
  I(2, "is2", "Não gritará, nem fará distinção de pessoas,", isa((t, d) => [terraNua(1010) + vezes(8, (i) => g(-360 + i * 250, 1010, 0.8, casa(200, 230 + (i % 3) * 60, "#e8cfa6"))) + P("idoso", 235, 1190, 2, t, { pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.2, roupa: { tunica: "#cfc2aa", manto: "#a8987c" } }) + P("rei", 880, 1190, 2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.2, roupa: { coroa: 0, turbante: "#efe6d0" } }) + P("mulher2", 20, 1180, 1.8, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + P("menino2", 1080, 1200, 1.9, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }), clarao(560, 820, 620, 0.9) + dele(560, 1200, 2.4, t, { pose: "acolhe", olhar: [[0, -0.7], [1.2, 0.7]] })]), { tr: "funde" }),
  I(2, "is2", "nem a sua voz se ouvirá fora.", isa((t, d) => {
    const c = zum(t, d, 1.1, 1);
    return [cam(c, vezes(8, (i) => g(-500 + i * 300, 1070, 1, casa(250, 380 + (i % 3) * 90, "#d8bf93", { luz: 0 }))) + terraNua(1060) + g(560, 1100, 1, `<rect x="-330" y="-640" width="660" height="650" fill="#e6cfa2"/><rect x="-360" y="-670" width="720" height="44" rx="10" fill="#b08a5a"/>`) + g(140, 1190, 1.2, ovelha(t)) + g(930, 1200, 1.1, virado(ovelha(t, 2)))), cam(c, `<path d="M370 1000 V700 Q560 520 750 700 V1000Z" fill="#ffe9ae"/>` + clarao(560, 820, 360, 0.9) + `<clipPath id="jan-i"><path d="M370 1000 V700 Q560 520 750 700 V1000Z"/></clipPath><g clip-path="url(#jan-i)">${dele(510, 1190, 1.7, t, { pose: "peito", fala: 1, olhar: 0.7, cima: -0.3 })}${P("menina", 670, 1130, 1.6, t, { dir: -1, pose: "ouvido", cara: "riso", olhar: 0.7 })}</g><path d="M370 1000 V700 Q560 520 750 700 V1000" fill="none" stroke="#8a5a34" stroke-width="20"/><path d="M350 1004 H770" stroke="#8a5a34" stroke-width="24" stroke-linecap="round"/>`)];
  }), { som: [[0.6, "vento"]] }),
  I(3, "is3", "Não quebrará a cana rachada,", isa((t, d) => {
    const u = ease((t - 0.4) / 0.9);
    return [vezes(12, (i) => { const x = -380 + i * 180; return i > 3 && i < 7 ? "" : g(x, 1250, 0.9, `<path d="M0 0 Q${n1(S(t * 1.6 + i) * 12)} -300 ${n1(S(t * 1.6 + i) * 24)} -620" stroke="#8a7a45" stroke-width="20" fill="none"/><rect x="${n1(-20 + S(t * 1.6 + i) * 24)}" y="-760" width="40" height="150" rx="20" fill="#6b4a2a"/>`); }) + g(560, 1290, 1.45, vara(u, t)), clarao(600, 860, 420 * (0.4 + 0.6 * u), 0.9) + maoDele(lerp(140, 380, u), lerp(1010, 950, u), -12, 1.3) + maoDele(lerp(1080, 800, u), lerp(1000, 900, u), 192, 1.3, { polegarBaixo: 1, manga: "#b5332f" })];
  }), { tr: "funde", som: [[0.3, "vento"]] }),
  I(3, "is3", "nem apagará o pavio que ainda fumega.", isa((t, d) => {
    const u = ease((t - 0.7) / 1.1);
    return [`<path d="M-900 1000 H2000 V1700 H-900Z" fill="#c2a77a"/>` + g(690, 960, 3.6, lamparina(t, 0)) + vezes(4, (i) => { const v = (t * 0.4 + i / 4) % 1; return `<path d="M${n1(818 + S(v * 8 + i) * 22)} ${n1(860 - v * 380)} q30 -34 0 -66 t0 -60" stroke="#8a7a66" stroke-width="${n1(14 * (1 - v) + 5)}" fill="none" stroke-linecap="round" opacity="${(0.55 * (1 - v) * (1 - u * 0.8)).toFixed(2)}"/>`; }), clarao(818, 880, 130 + 420 * u, 1) + g(818, 952, 0.6 + 2.2 * u, chama(t)) + maoDele(lerp(150, 470, ease(t / 0.9)), 850, 8, 1.35) + maoDele(lerp(1500, 1110, ease(t / 0.9)), 870, 176, 1.35, { polegarBaixo: 1, manga: "#b5332f" })];
  }), { som: [[0.9, "coro"]] }),
  I(3, "is3", "Fará justiça segundo a verdade.", isa((t, d) => {
    const u = ease((t - 0.3) / 0.8), a = lerp(12, 0, u) + S(t * 3) * 1.5 * (1 - u);
    return [monte(960, 50, 1.2, "#cfc0a0") + terraNua(1050) + P("homem2", 850, 1190, 1.9, t, { dir: -1, pose: [[0, "estende"]], cara: [[0, "triste"], [0.9, "riso"]], olhar: 0.7, ajoelha: [[0, 1], [0.4, 1], [1.1, 0]] }) + P("mulher", 150, 1180, 1.8, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + g(1140, 1180, 1.05, `<path d="M0 0 V-420 M-80 4 H80" stroke="#8a5a34" stroke-width="18" stroke-linecap="round"/>${g(0, -420, 1, `<path d="M-190 0 H190" stroke="#8a5a34" stroke-width="14" stroke-linecap="round"/>${[-190, 190].map((x) => `<g transform="rotate(${-a} ${x} 0)"><path d="M${x} 0 L${x - 60} 130 M${x} 0 L${x + 60} 130" stroke="#8a5a34" stroke-width="6"/><path d="M${x - 74} 130 Q${x} 200 ${x + 74} 130Z" fill="#a8753f"/></g>`).join("")}`, a)}`), clarao(500, 820, 620, 0.95) + dele(500, 1200, 2.4, t, { pose: [[0, "estende"]], cara: "feliz", olhar: 0.7, cima: [[0, -0.5], [1.1, 0]] })];
  }), { tr: "luz" }),

  // a voz de Deus é só luz
  I(6, "is6", "Eu sou o Senhor, que te chamei na justiça,", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 700), u = ease(t / 0.9);
    return noiteAntiga(c, t) + clarao(540, 430, 1000 * u, 1) + raios(540, 430, 1500 * u, t, 34, 0.5) + ondaDeVoz(540, 430, t) + `<circle cx="540" cy="430" r="${n1(120 * u + S(t * 3) * 6)}" fill="#fffbe6"/>` + cam(c, autor("isaias", 540, 1190, 1.75, t, { pose: "ora", cara: "surpresa", cima: 0.9 }));
  }, { tr: "luz", som: [[0.1, "trovao"], [0.5, "coro"]] }),
  I(6, "is6", "te tomei pela mão e te guardei.", isa((t, d) => {
    const u = ease((t - 0.2) / 0.8);
    return [monte(960, 60, 1.1, "#cfc0a0") + `<path d="M-900 1100 Q300 1000 2000 1080 V1700 H-900Z" fill="#b8a27a"/>` + g(-120, 1080, 1.4, arvore(t)) + g(1230, 1080, 1.4, arvore(t, 2)), feixe(960, 150, 860, 900, 80, 200 * u, 0.95 * u) + clarao(860, 780, 330 * u, 1) + dele(500, 1200, 2.45, t, { anda: "anda", pose: [[0, "maos"], [0.4, "estica"]], cara: "feliz", olhar: 0.6, cima: 0.7 })];
  }), { tr: "funde" }),
  I(6, "is6b", "Eu te pus para ser a aliança do povo", isa((t, d) => {
    const u = ease(t / 1.2);
    return [terraNua(1060) + [["homem", 250, 1], ["mulher2", 60, 2], ["mulher", 870, 3], ["homem2", 1060, 4], ["idosa", -130, 5], ["idoso", 1250, 6]].map(([n, x, k]) => P(n, x, 1190, 1.95, t, { dir: x < 540 ? 1 : -1, pose: "estende", cara: "riso", olhar: 0.6, k })).join(""), vezes(3, (i) => `<path d="M-60 900 Q560 ${n1(lerp(900, 60 + i * 44, u))} 1180 900" pathLength="1" stroke-dasharray="${u.toFixed(3)} 2" stroke="${["#ffe28a", "#fff6d8", "#f2b54a"][i]}" stroke-width="26" fill="none" opacity=".75"/>`) + clarao(560, 800, 560, 0.95) + dele(560, 1200, 2.45, t, { pose: "acolhe", cara: "riso", olhar: [[0, -0.6], [1.3, 0.6]] })];
  }), { tr: "funde", som: [[0.4, "coro"]] }),
  I(6, "is6b", "e a luz das nações,", (t, d) => {
    const u = ease(t / (d * 0.8));
    return noiteAntiga([540, 760, lerp(1, 1.06, t / d)], t, { semChao: 1 }) + clarao(540, 900, 900 * u + 200, 1) + g(540, 1090, 2.6, mundoI(1, S(t * 0.5) * 10)) + vezes(16, (i) => { const a = -PI * (0.08 + 0.84 * (i / 15)), r = 390, q = pop(t, 0.35 + Math.abs(i - 7.5) * 0.12, 0.35); return clarao(540 + C(a) * r * (0.45 + sem(i) * 0.55), 1090 + S(a) * r * (0.45 + sem(i) * 0.55), 70 * q, 1); }) + raios(540, 560, 900 * u, t, 26, 0.5) + clarao(540, 560, 460, 1) + dele(540, 740, 1.6, t, { pose: "acolhe", cara: "riso", olhar: 0 });
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  I(7, "is7", "para abrires os olhos dos cegos,", isa((t, d) => {
    const h = 0.9;
    return [terraNua(1100) + P("homem", 340, 1330, 2.75, t, { pose: "maos", cara: [[0, "dorme"], [h, "surpresa"], [h + 0.6, "riso"]], olhar: 0.7, cima: 0.2, roupa: { tunica: "#cfc2aa", manto: "#a8987c" } }), clarao(500, 760, 300 + 420 * ease((t - h + 0.2) / 0.5), 0.95) + dele(810, 1340, 2.75, t, { dir: -1, pose: [[0, "maos"], [0.4, "impoe"], [h + 0.5, "peito"]], cara: [[0, "feliz"], [h + 0.4, "riso"]], olhar: 0.7 }) + faiscas(400, 760, t, h, 16, 300)];
  }), { tr: "funde", som: [[0.8, "coro"]] }),
  I(7, "is7", "para tirares da prisão o preso,", isa((t, d) => {
    const u = ease((t - 0.35) / 0.8);
    return [`<rect x="-900" y="0" width="2900" height="1700" fill="#a08a68"/>${vezes(30, (i) => `<rect x="${-560 + (i % 6) * 380 + (Math.floor(i / 6) % 2) * 170}" y="${200 + Math.floor(i / 6) * 180}" width="300" height="130" rx="16" fill="#8f7a5a"/>`)}<path d="M-900 1130 H2000 V1700 H-900Z" fill="#7d6a4c"/>` + P("homem", 300, 1210, 2.1, t, { pose: [[0, "maos"], [0.9, "abre"]], cara: [[0, "triste"], [0.7, "surpresa"], [1.2, "riso"]], olhar: 0.7, roupa: { tunica: "#cfc2aa", manto: "#cfc2aa" } }), `<path d="M620 1150 V560 Q790 420 960 560 V1150Z" fill="#fff3c0"/>` + clarao(790, 820, 700 * u + 200, 1) + feixe(790, 800, 360, 1240, 120, 380 * u, 0.7 * u) + dele(790, 1190, 2.2, t, { dir: -1, pose: "estende", cara: "riso", olhar: 0.7 }) + g(620, 0, [1 - 0.86 * u, 1], `<path d="M0 1150 V560 Q170 420 340 560 V1150Z" fill="none" stroke="#5a4630" stroke-width="22"/>${vezes(4, (i) => `<path d="M${68 + i * 68} 1150 V500" stroke="#5a4630" stroke-width="18"/>`)}<path d="M0 820 H340" stroke="#5a4630" stroke-width="18"/>`)];
  }), { som: [[0.4, "porta"]] }),
  I(7, "is7", "e do cárcere os que estão sentados nas trevas.", (t, d) => {
    const u = ease((t - 0.3) / 1.3), c = zum(t, d, 1.02, 1.1), l = [["mulher", 190, 1], ["idoso", 400, 1], ["menino2", 700, -1], ["homem2", 900, -1], ["idosa", -60, 1], ["homem", 1160, -1]];
    return ret("#0e1029") + cam(c, `<rect x="-900" y="-300" width="2900" height="1500" fill="#1c1e44"/>${vezes(24, (i) => `<rect x="${-560 + (i % 6) * 380 + (Math.floor(i / 6) % 2) * 170}" y="${230 + Math.floor(i / 6) * 200}" width="290" height="130" rx="16" fill="#23265300"/>`)}<path d="M-900 1130 H2000 V2400 H-900Z" fill="#15173a"/>` + g(540, 470, 1, `<path d="M-70 90 V-20 Q0 -100 70 -20 V90Z" fill="#fff3c0"/><path d="M-24 90 V-60 M24 90 V-60" stroke="#15173a" stroke-width="14"/>`) + clarao(540, 480, 420, 0.9) + feixe(540, 480, 540, 1300, 80, 560 * u + 60, 0.65 * u) + l.map(([n, x, e], i) => P(n, x, 1215 + (i % 2) * 24, 1.85, t, { dir: e, ajoelha: 1, pose: [[0, "abraca"], [1 + i * 0.12, "ora"]], cara: [[0, "triste"], [1 + i * 0.12, "surpresa"], [1.7 + i * 0.1, "feliz"]], olhar: 0.3, cima: [[0, -0.6], [1 + i * 0.12, -0.6], [1.4 + i * 0.12, 0.8]], k: i * 2 })).join("")) + multiplica("#4a4f90", 0.75 * (1 - u)) + clarao(540, 700, 900 * u, 0.6);
  }, { tr: "funde", som: [[0.6, "coro"]] }),
];
POSES.estica = (t) => ({ d: [150, -176 + S(t * 3) * 3], e: [-58, -80] });
POSES.boca = (t) => ({ d: [15, -190 + S(t * 9) * 2], e: [-62, -84] });
POSES.impoe = (t) => ({ d: [128, -206 + S(t * 3) * 2], e: [-58, -80] });
