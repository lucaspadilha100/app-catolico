// inclui: 21-pecas.js
const planos = [
  N21("a", 1, "Depois disso,", (t, d) => {
    const u = t / d, c = vai(t, d, 480, 610, 1.03), x = lerp(-10, 170, u);
    return prado21(c, t, "tarde") + cam(c, [["tome", x - 230, 1230, 2.05], ["joao", x, 1240, 2.15], ["pedro", x + 250, 1245, 2.25], ["natanael", x + 500, 1235, 2.1], ["tiago", x + 740, 1230, 2.05]].map(([n, q, y, s], i) => D(n, q, y, s, t, { anda: "anda", cara: "feliz", olhar: i % 2 ? -0.5 : 0.6 })).join("")) + bando(200 + 400 * u, 360, t, 4, "#fff");
  }, { tr: "luz", musica: "sereno", som: [[0.3, "passos"], [0.9, "passaros"]] }),
  N21("a", 1, "Jesus mostrou-se outra vez aos seus discípulos,", (t, d) => {
    const c = zum(t, d, 1.05, 1.14), u = sai(t / 1);
    return praia([540, 760, 1.15], t, "ouro") + cam(c, op(cl(0.2 + u), jesus(540, 1290, 2.75, t, { pose: [[0, "maos"], [0.9, "acolhe"]], cara: "riso", olhar: [[0, -0.3], [1.3, 0.4]] })));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  N21("a", 1, "junto ao mar de Tiberíades.", (t, d) => {
    const c = [lerp(480, 600, ease(t / d)), 780, 1];
    return mar(c, t, { barco: 1.05, x: 640, ceu: "ouro" }) + letras("Mar de Tiberíades", 540, 470, 92, t, 0.25, "#fff", 0.03) + bando(220 + 160 * t, 340, t, 5, "#fff");
  }, { tr: "desliza", som: [[0.1, "agua"], [0.8, "passaros"]] }),
  N21("b", 1, "E mostrou-se deste modo:", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1, 1.1, u)];
    return mar(c, t, { barco: 1.2, ceu: "ouro" }) + op(u, mar(c, t, { barco: 1.2, ceu: "noite" }) + `<circle cx="830" cy="330" r="64" fill="#fdf3cf"/>` + clarao(830, 330, 330, 0.5));
  }, { tr: "funde", som: [[0.3, "agua"]] }),
  N21("a", 2, "Estavam juntos Simão Pedro,", (t, d) => {
    const c = zum(t, d, 1.03, 1.11);
    return praia([540, 760, 1.15], t, "tarde") + cam(c, g(980, 1090, 1.5, barco(t, "", { semVela: 1 })) + D("pedro", 480, 1290, 2.7, t, { pose: "carrega", cara: "feliz", olhar: [[0, 0.5], [0.9, -0.3]] })) + letreiroP("Simão Pedro", 540, 360, t, 0.3, 116);
  }, { tr: "funde", som: [[0.3, "estouro"], [0.8, "agua"]] }),
  N21("a", 2, "Tomé, chamado Dídimo,", (t, d) => {
    const c = zum(t, d, 1.03, 1.11);
    return praia([700, 760, 1.15], t, "tarde") + cam(c, D("tome", 560, 1290, 2.7, t, { dir: -1, pose: "noPeito", cara: "riso", olhar: [[0, 0.5], [0.9, -0.2]] })) + letreiroP("Tomé", 540, 355, t, 0.15, 140);
  }, { tr: "desliza", som: [[0.15, "estouro"]] }),
  N21("a", 2, "Natanael, que era de Caná da Galileia,", (t, d) => {
    const c = zum(t, d, 1.03, 1.11);
    return praia([840, 760, 1.15], t, "tarde") + cam(c, D("natanael", 540, 1290, 2.7, t, { pose: [[0, "maos"], [1, "leva"]], cara: "riso", olhar: [[0, -0.4], [1, 0.6]] })) + letreiroP("Natanael", 540, 350, t, 0.15, 128);
  }, { tr: "desliza", som: [[0.15, "estouro"]] }),
  N21("a", 2, "os filhos de Zebedeu", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), l = [["Tiago", 290, 0.15], ["João", 800, 0.55]];
    return praia([980, 760, 1.15], t, "tarde") + cam(c, D("tiago", 300, 1270, 2.5, t, { pose: "abraca", cara: "riso", olhar: 0.7 }) + D("joao", 780, 1270, 2.5, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 })) + l.map(([n, x, q]) => letreiroP(n, x, 400, t, q, 108)).join("");
  }, { tr: "desliza", som: [[0.15, "estouro"], [0.55, "estouro"]] }),
  N21("a", 2, "e outros dois dos seus discípulos.", (t, d) => {
    const c = chaves(t, [[0, 640, 790, 1.12], [d, 520, 780, 1]]);
    return praia(c, t, "tarde") + cam(c, [["pedro", -60, 1235, 2], ["tome", 130, 1230, 2], ["natanael", 320, 1235, 2], ["tiago", 510, 1230, 2], ["joao", 700, 1235, 2], ["andre", 890, 1240, 2.1], ["filipe", 1090, 1240, 2.1]].map(([n, x, y, s], i) => D(n, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: i > 4 ? [[0, "maos"], [0.4, "acena"]] : "maos", cara: "riso", olhar: 0.6 })).join(""));
  }, { som: [[0.4, "risada"]] }),
  N21("a", 3, "Simão Pedro lhes disse: “Vou pescar.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return praia([600, 760, 1.12], t, "tarde") + cam(c, D("pedro", 380, 1280, 2.6, t, { pose: [[0, "maos"], [0.8, "carrega"]], cara: [[0, "surpresa"], [0.8, "riso"]], fala: [[0, 0], [0.8, 1]], olhar: 0.6 }) + g(210, 1010, 0.5, tarrafa(230, 0.42, 70)) + D("tome", 860, 1260, 2.2, t, { dir: -1, pose: "queixo", cara: "feliz", olhar: 0.7 }) + D("natanael", 1110, 1250, 2.1, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + D("joao", -120, 1250, 2.1, t, { pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", musica: "caminho", som: [[0.7, "agua"]] }),
  N21("b", 3, "Os outros responderam:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return praia([420, 760, 1.12], t, "tarde") + cam(c, D("natanael", 60, 1245, 2.1, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + D("andre", 1010, 1245, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + D("tome", 330, 1270, 2.7, t, { k: 1, pose: [[0, "maos"], [0.5, "noPeito"]], cara: "riso", fala: 1, olhar: [[0, -0.5], [0.6, 0.6]] }) + D("joao", 730, 1275, 2.7, t, { k: 4, dir: -1, pose: "maos", cara: "riso", olhar: [[0, 0.6], [0.7, -0.5]] }));
  }),
  N21("b", 3, "“Nós também vamos contigo.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), s = (i) => Math.abs(S(t * 6 + i)) * 18;
    return praia([420, 760, 1.12], t, "tarde") + cam(c, [["tiago", 260, 1260, 2.3, "ergue"], ["tome", 540, 1280, 2.45, "noPeito"], ["joao", 810, 1260, 2.3, "ergue"], ["natanael", 20, 1245, 2.1, "ora"], ["andre", 1060, 1245, 2.1, "ora"], ["filipe", -200, 1240, 2, "maos"], ["pedro", 1290, 1250, 2.1, "alegria"]].map(([n, x, y, z, pose], i) => D(n, x, y - s(i), z, t, { dir: n === "pedro" ? -1 : 1, pose, cara: "riso", fala: i < 3 ? 1 : 0, olhar: 0.7 })).join(""));
  }, { som: [[0.6, "risada"]] }),
  N21("b", 3, "Saíram, então, e entraram num barco;", (t, d) => {
    const u = ease(t / d), c = [lerp(500, 600, u), 790, 1.02];
    return praia(c, t, "tarde") + cam(c, g(lerp(560, 660, u), 1160 + S(t * 2) * 6, 1.5, barco(t, tripula(t, [["pedro", -170], ["tiago", 10, { dir: -1 }], ["natanael", 180, { dir: -1 }]], () => ({ pose: "maos", cara: "riso" })))) + D("joao", lerp(-180, 60, u), 1240, 2, t, { anda: "corre", cara: "riso", olhar: 0.7 }) + D("tome", lerp(-400, -160, u), 1245, 2, t, { anda: "corre", cara: "riso", olhar: 0.7 })) + chapinha(180 + 60 * u, 1235, t, 6, 60);
  }, { tr: "desliza", som: [[0.2, "passos"], [0.9, "agua"]] }),
  N21("c", 3, "mas naquela noite", (t, d) => {
    const c = zum(t, d, 1, 1.1);
    return mar(c, t, { barco: 1.15, ceu: "noite", gente: tripula(t, [["pescador", -150], ["tome", 0], ["tiago", 150, { dir: -1 }]], () => ({ pose: "maos" })) }) + `<circle cx="820" cy="350" r="66" fill="#fdf3cf"/>` + clarao(820, 350, 340, 0.5) + vezes(7, (i) => `<path d="M${n1(760 + S(t * 2 + i) * 20 - i * 4)} ${1030 + i * 24} h${n1(90 + i * 8)}" stroke="#fdf3cf" stroke-opacity=".35" stroke-width="7" stroke-linecap="round"/>`);
  }, { tr: "funde", som: [[0.2, "vento"], [0.8, "agua"]] }),
  N21("c", 3, "não apanharam nada.", (t, d) => {
    const c = [540, 760, 1.18], y = lerp(80, -40, ease(t / 0.9));
    return mar(c, t, { barco: 1.6, ceu: "noite", gente: tripula(t, [["pescador", -165, { pose: "puxa21", cima: -0.5 }], ["natanael", 0, { pose: "queixo", olhar: -0.5 }], ["joao", 165, { dir: -1, pose: "puxa21", cima: -0.5 }]], () => ({ cara: "triste" })), frente: g(540, 1110 + y, 1, tarrafa(190, 0.35, 40)) + respingo(540, 1160, t, 0.2, 10, 160) + g(560, 1120 + y, 0.7, `<path d="M-40 0 q30 -50 60 0 q-10 40 -60 0Z M-10 -20 q20 -60 6 -90" stroke="#4f8a5a" stroke-width="10" fill="#5fa06a"/>`) });
  }, { som: [[0.3, "agua"], [1, "vento"]] }),
  N21("a", 4, "Quando já amanhecia,", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.02];
    return mar(c, t, { barco: 1, x: 420, ceu: "madrugada" }) + op(u, mar(c, t, { barco: 1, x: 420, ceu: "ouro" })) + `<circle cx="800" cy="${n1(lerp(1010, 800, u))}" r="80" fill="#fff0bd" opacity="${u.toFixed(2)}"/>` + clarao(800, lerp(1010, 800, u), 620, 0.8 * u) + mar21(c, t) + bando(200 + 260 * u, 380, t, 4, "#fff");
  }, { tr: "funde", musica: "sereno", som: [[0.4, "passaros"]] }),
  N21("a", 4, "Jesus foi pôr-se na margem;", (t, d) => {
    const c = chaves(t, [[0, 360, 780, 1], [d, 620, 790, 1.12]]);
    return praia(c, t, "ouro") + cam(c, clarao(760, 900, 700, 0.8) + pegadas(900, 1500, 1225) + fogo21(1090, 1200, 0.75, t) + longe(740, 1220, 1.7, t, { dir: -1, olhar: 0.5, veu: 0.35 }));
  }, { tr: "funde", som: [[0.3, "agua"], [0.9, "coro"]] }),
  N21("a", 4, "mas os discípulos ainda não sabiam que era Jesus.", (t, d) => {
    const c = zum(t, d, 1.05, 1);
    return mar(c, t, { barco: 1.35, x: 330, ceu: "ouro", atras: margem21(t, 1000, { brasa: 1 }) + longe(960, 1070, 0.62, t, { dir: -1 }), gente: tripula(t, [["pescador", -185, { pose: "queixo" }], ["tome", -30, { pose: "leva" }], ["joao", 130, { pose: "nosOlhos", cara: "surpresa" }]], () => ({ cara: "surpresa", olhar: 0.8 })) });
  }, { som: [[0.4, "vento"]] }),
  N21("a", 5, "Jesus lhes disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return praia([540, 760, 1.15], t, "ouro") + clarao(540, 640, 900, 0.9) + cam(c, longe(540, 1290, 2.6, t, { pose: [[0, "maos"], [0.5, "acena"]], cara: "feliz", olhar: -0.5, veu: 0 }));
  }, { tr: "funde" }),
  N21("a", 5, "“Moços, tendes alguma coisa para comer?”", (t, d) => {
    const c = chaves(t, [[0, 700, 800, 1.1], [d, 500, 780, 1]]);
    return praia(c, t, "ouro") + cam(c, g(190, 1050, 0.5, barco(t, tripula(t, [["pescador", -160], ["tome", 0], ["joao", 160]], () => ({ cara: "surpresa" })), { semVela: 1 })) + fogo21(1090, 1205, 0.8, t) + longe(720, 1240, 2.2, t, { dir: -1, pose: "oferece", cara: "feliz", fala: 1, olhar: 0.7, veu: 0 }));
  }, { som: [[0.3, "agua"]] }),
  N21("b", 5, "Eles responderam: “Nada.”", (t, d) => {
    const c = [540, 750, lerp(1.14, 1.2, t / d)];
    return mar(c, t, { barco: 1.6, ceu: "ouro", gente: tripula(t, [["natanael", -190, { pose: "nega" }], ["pescador", -60, { pose: "ombros", fala: [[0, 0], [0.9, 1]] }], ["joao", 85, { pose: "nega" }], ["tiago", 205, { pose: "queixo" }]], () => ({ cara: "triste", olhar: 0.7 })) });
  }, { pausa: 0.4, som: [[0.9, "vento"]] }),
  N21("a", 6, "Jesus lhes disse:", (t, d) => praia([460, 700, 1.35], t, "ouro") + clarao(540, 660, 900, 0.9) + jesus(540, 1490, lerp(3, 3.15, ease(t / d)), t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.5, luz: 0.8 }), { tr: "funde" }),
  N21("a", 6, "“Lançai a rede do lado direito do barco,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return praia([560, 760, 1.1], t, "ouro") + clarao(600, 700, 900, 0.8) + cam(c, g(170, 1060, 0.5, barco(t, tripula(t, [["pescador", -160], ["tome", 0], ["joao", 160]], () => ({ cara: "surpresa" })), { semVela: 1 })) + longe(660, 1280, 2.5, t, { dir: -1, pose: [[0, "maos"], [0.5, "aponta"]], cara: "feliz", fala: 1, olhar: 0.7, veu: 0 }));
  }),
  N21("a", 6, "e achareis.”", (t, d) => {
    const u = t / d, c = [540, 800, 1.02];
    return ret("#2f86ad") + cam(c, `<path d="M-900 330 Q-300 290 300 330 T1500 330 T2300 320 V-400 H-900Z" fill="#bfe6ee"/>` + feixe(540, 100, 400, 1500, 90, 520, 0.4) + vezes(48, (i) => { const x = -700 + ((sem(i) * 2500 + t * (260 + sem(i + 3) * 160)) % 2500), y = 480 + sem(i + 7) * 640; return g(x, y + S(t * 3 + i) * 14, 0.8 + sem(i + 2) * 0.8, peixe(1, ["#f0b35a", "#8fd0b8", "#ff9f7a", "#c9d6f0", "#ffd766"][i % 5]), S(t * 5 + i) * 5); }) + vezes(12, (i) => { const v = (t * 0.4 + i / 12) % 1; return `<circle cx="${n1(-300 + sem(i) * 1700)}" cy="${n1(1250 - 900 * v)}" r="${n1(7 + sem(i + 4) * 10)}" fill="none" stroke="#fff" stroke-width="4" opacity="${(0.7 * S(v * PI)).toFixed(2)}"/>`; }));
  }, { tr: "sobe", som: [[0.1, "agua"], [0.4, "coro"]] }),
  N21("b", 6, "Lançaram, então, a rede,", (t, d) => {
    const u = cl((t - 0.35) / 0.75), x = lerp(520, 760, u), y = 770 - 560 * 4 * u * (1 - u) * 0.6 + 400 * u, c = chaves(t, [[0, 500, 760, 1.12], [d, 580, 800, 1.04]]);
    return mar(c, t, { barco: 1.55, x: 420, ceu: "ouro", frente: (u < 1 ? g(x, y, 0.35 + 0.9 * u, tarrafa(230, 0.5, 80), 26 * (1 - u) - 8) : g(760, 1170 + 50 * sai((t - 1.1) / 0.9), 1.2, op(1 - (t - 1.1) / 1.1, tarrafa(230, 0.3, 30)))) + respingo(760, 1180, t, 1.08, 16, 260), gente: tripula(t, [["tome", -190, { pose: "maos" }], ["pescador", -30, { pose: [[0, "ergue"], [0.35, "estende"]], tomba: t < 0.35 ? -12 : 10 }], ["joao", 130, { pose: "estende" }]], () => ({ cara: "riso", olhar: 0.8 })) });
  }, { tr: "funde", som: [[0.35, "vento"], [1.08, "agua"]] }),
  N21("b", 6, "e já não conseguiam puxá-la,", (t, d) => {
    const q = S(t * 9), c = [540, 790, 1.1];
    return mar(c, t, { barco: 1.55, x: 480, ceu: "ouro", frente: g(690, 1010 + q * 8, 0.62, redeCheia(t, 230, 260, 16)) + chapinha(690, 1190, t, 8, 90), gente: g(0, 0, 1, tripula(t, [["tiago", -200, { pose: "puxa21" }], ["natanael", -75, { pose: "puxa21" }], ["pescador", 45, { pose: "puxa21", cara: "bravo" }]], () => ({ cara: "surpresa", tomba: -12 + q * 4, olhar: 0.8, cima: -0.4 })), 0) });
  }, { som: [[0.2, "agua"], [0.9, "agua"]] }),
  N21("b", 6, "tão grande era a quantidade de peixes.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return mar([540, 700, 1.2], t, { ceu: "ouro" }) + cam(c, pulaPeixe(160, 1000, 240, 330, t, 0.2, 1, 1.6, "#f0b35a") + pulaPeixe(930, 1000, -240, 360, t, 0.7, 1, 1.6, "#8fc6b0") + pulaPeixe(-260, 1000, 260, 300, t, 0.5, 1, 1.5) + pulaPeixe(1330, 1000, -240, 300, t, 1, 1, 1.5, "#d98a86") + g(540, 640, 1.5, redeCheia(t, 300, 330, 34)) + chapinha(540, 1130, t, 12, 130));
  }, { tr: "sobe", som: [[0.2, "agua"], [0.9, "risada"]] }),
  N21("a", 7, "Então aquele discípulo a quem Jesus amava", (t, d) => mar([420, 700, 1.4], t, { ceu: "ouro" }) + clarao(900, 640, 600, 0.6) + D("joao", 480, 1480, lerp(3.1, 3.3, ease(t / d)), t, { pose: [[0, "maos"], [1.1, "noPeito"]], cara: [[0, "surpresa"], [1.1, "riso"]], olhar: 0.7, cima: 0.2 }), { tr: "funde", musica: "gloria", som: [[1.1, "coro"]] }),
  N21("a", 7, "disse a Pedro: “É o Senhor!”", (t, d) => {
    const c = [540, 760, lerp(1.14, 1.22, ease(t / d))];
    return mar(c, t, { barco: 1.6, x: 500, ceu: "ouro", atras: margem21(t, 1080, { brasa: 1 }) + longe(1010, 1072, 0.7, t, { dir: -1 }), gente: tripula(t, [["natanael", -205, { pose: "peito", cara: "surpresa" }], ["pescador", -65, { pose: "tapa", cara: "surpresa" }], ["joao", 120, { pose: "aponta", cara: "riso", fala: [[0, 0], [0.8, 2]], olhar: [[0, -0.6], [1.4, 0.6]] }]]) });
  }, { pausa: 0.7, som: [[0.8, "coro"]] }),
  N21("b", 7, "Quando Simão Pedro ouviu que era o Senhor,", (t, d) => mar([640, 700, 1.4], t, { ceu: "ouro" }) + clarao(980, 640, 900, 0.8) + raios(980, 640, 1000, t, 24, 0.25) + pescador(500, 1490, lerp(3.1, 3.3, ease(t / d)), t, { pose: [[0, "tapa"], [1.2, "peito"]], cara: [[0, "surpresa"], [1.1, "riso"]], lagrima: 1, olhar: 0.7, cima: 0.1 }), { tr: "funde", som: [[0.3, "batida"]] }),
  N21("b", 7, "cingiu-se com a túnica (porque estava nu)", (t, d) => {
    const c = [540, 750, 1.16], v = t > d * 0.42, cai = cl((t / d - 0.12) / 0.3);
    return mar(c, t, { barco: 1.6, ceu: "ouro", gente: tripula(t, [[v ? "pedro" : "pescador", -20, { pose: v ? "cinge" : "alegria", cara: "riso", olhar: 0.7 }], ["joao", 170, { dir: -1, pose: "ora", cara: "riso" }], ["tome", -190, { pose: "peito", cara: "surpresa" }]]) + (v ? "" : g(-20, lerp(-520, -330, cai), 1.1, `<path d="M-46 -40 L-110 10 L-84 44 L-52 22 L-62 140 H62 L52 22 L84 44 L110 10 L46 -40 Q0 -16 -46 -40Z" fill="#4b7fb0"/><path d="M-46 -40 L-52 22 L-62 140 H-14 L-8 -24Z" fill="#dcb24c"/>`, S(t * 9) * 6)) + faiscas(-20, -190, t, d * 0.42, 14, 170) });
  }, { som: [[0.8, "vento"]] }),
  N21("b", 7, "e lançou-se ao mar.", (t, d) => {
    const u = cl((t - 0.2) / 0.75), x = lerp(470, 900, u), y = 1080 - 4 * 330 * u * (1 - u) + 120 * u, c = chaves(t, [[0, 520, 770, 1.05], [d, 640, 790, 1.05]]);
    return mar(c, t, { barco: 1.5, x: 330, ceu: "ouro", atras: margem21(t, 1290), gente: tripula(t, [["joao", -20, { pose: "alegria" }], ["tome", -190, { pose: "ergue" }]], () => ({ cara: "riso", olhar: 0.8 })), frente: respingo(900, 1190, t, 0.88, 22, 340) + (u < 0.97 ? g(x, y, 1, D("pedro", 0, 160, 1.7, t, { pose: "alegria", cara: "riso", voa: 1, olhar: 0.7 }), 20 + 62 * u) : D("pedro", 900 + (t - 0.95) * 110, 1400, 1.7, t, { pose: "alegria", cara: "riso", olhar: 0.7, voa: 1 })) + chapinha(920, 1190, t, 8, 110) });
  }, { tr: "desliza", som: [[0.2, "vento"], [0.92, "agua"]] }),
  N21("a", 8, "Os outros discípulos vieram no barco,", (t, d) => {
    const x = lerp(400, 620, t / d), c = [540, 770, 1.08];
    return mar(c, t, { barco: 1.45, x, ceu: "ouro", gente: tripula(t, [["tome", -200, { pose: "rema21" }], ["natanael", -70, { pose: "rema21" }], ["tiago", 60, { pose: "rema21" }], ["joao", 190, { pose: "apontaAlto" }]], () => ({ cara: "riso", olhar: 0.7, tomba: S(t * 4) * 8 })) + `<path d="M${n1(-120 + S(t * 4) * 30)} -120 L${n1(-250 - S(t * 4) * 60)} 96" stroke="#c08a4a" stroke-width="15" stroke-linecap="round"/>` }) + bando(300 + t * 120, 350, t, 4, "#fff");
  }, { tr: "funde", som: [[0.3, "agua"], [1.1, "agua"]] }),
  N21("a", 8, "porque não estavam longe da terra,", (t, d) => {
    const c = [lerp(480, 680, ease(t / d)), 790, 1];
    return mar(c, t, { barco: 0.95, x: 330, ceu: "ouro", atras: margem21(t, 1040, { brasa: 1 }) + longe(1000, 1078, 0.75, t, { dir: -1, pose: "acolhe" }) + g(1430, 1050, 0.8, casa(230, 260, "#e8cfa6")), gente: tripula(t, [["tome", -170], ["natanael", -40], ["joao", 110]], () => ({ pose: "maos", cara: "riso" })) });
  }),
  N21("a", 8, "mas só a uns duzentos côvados,", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.02], n = Math.floor(u * 9.99);
    return mar(c, t, { barco: 0.75, x: lerp(120, 200, u), ceu: "ouro", atras: margem21(t, 1040), frente: vezes(10, (i) => i <= n ? g(300 + i * 62, 1090 - 40 * S(i / 9 * PI), pop(t, i / 10 * d * 0.7, 0.3), `<ellipse rx="22" ry="8" fill="#fff" opacity=".9"/><path d="M0 0 V-34" stroke="#fff3c0" stroke-width="8" stroke-linecap="round"/><circle cy="-40" r="9" fill="${OURO}"/>`) : "") + D("pedro", lerp(640, 880, u), 1345, 1.25, t, { pose: "alegria", cara: "riso", olhar: 0.7, voa: 1 }) + chapinha(lerp(640, 880, u), 1185, t, 6, 60) }) + letras("200", 540, 480, 170, t, 0.4);
  }, { som: [[0.4, "estouro"], [1, "agua"]] }),
  N21("a", 8, "trazendo a rede cheia de peixes.", (t, d) => {
    const x = lerp(520, 650, t / d), c = [540, 790, 1.08];
    return mar(c, t, { barco: 1.4, x, ceu: "ouro", gente: tripula(t, [["tiago", -190, { dir: -1, pose: "puxa21", cara: "riso" }], ["natanael", -40, { pose: "maos", cara: "riso" }], ["joao", 130, { pose: "alegria", cara: "riso" }]]), frente: `<path d="M${n1(x - 390)} 1080 Q${n1(x - 420)} 1060 ${n1(x - 330)} 1010" stroke="#f3e6c4" stroke-width="9" fill="none"/>` + g(x - 400, 1070, 0.55, redeCheia(t, 270, 270, 20)) + pulaPeixe(x - 520, 1140, 160, 200, t, 0.5, 0.9, 1.1, "#f0b35a") + chapinha(x - 400, 1190, t, 8, 90) });
  }, { som: [[0.4, "agua"], [1.1, "risada"]] }),
];
