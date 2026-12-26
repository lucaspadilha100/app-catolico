// inclui: 8-pecas.js
const candelabro = (t, u = 1, s = 1) => g(0, 0, s, `<ellipse rx="80" ry="12" fill="#000" opacity=".16"/><path d="M-64 0 Q-40 -34 -12 -36 V-560 H12 V-36 Q40 -34 64 0Z" fill="#d9a03a"/><path d="M-120 -560 Q-110 -470 0 -470 Q110 -470 120 -560 M-62 -560 Q-56 -516 0 -512 Q56 -516 62 -560" stroke="${OURO}" stroke-width="18" fill="none"/>${[-120, -62, 0, 62, 120].map((x, i) => `<path d="M${x - 26} -586 H${x + 26} L${x + 14} -556 H${x - 14}Z" fill="${OURO}"/>` + (u > 0.02 ? g(x, -588, u, chama(t + i * 0.4, 0.9)) : "")).join("")}`);
const relogioDeSol = (a, s = 1) => g(0, 0, s, `<ellipse cy="16" rx="230" ry="40" fill="#000" opacity=".14"/><path d="M-60 0 L-80 -110 H80 L60 0Z" fill="#cbb486"/><ellipse cy="-120" rx="230" ry="88" fill="#f4e7c8"/><ellipse cy="-120" rx="230" ry="88" fill="none" stroke="#cfa35c" stroke-width="12"/>${vezes(9, (i) => { const q = PI + (i / 8) * PI; return `<path d="M${n1(C(q) * 180)} ${n1(-120 - S(q) * -66)} L${n1(C(q) * 210)} ${n1(-120 - S(q) * -78)}" stroke="#8a5a2e" stroke-width="9" stroke-linecap="round"/>`; })}<path d="M0 -120 L${n1(C(a) * 176)} ${n1(-120 + S(a) * 62)}" stroke="#6b5a4a" stroke-width="22" stroke-linecap="round" opacity=".55"/><path d="M-12 -116 L0 -290 L12 -116Z" fill="#d9a03a"/><circle cy="-292" r="13" fill="${OURO}"/>`);
const girassol = (t, vira1, s = 1) => g(0, 0, s, `<path d="M0 0 Q${n1(10 * vira1)} -120 ${n1(26 * vira1)} -240" stroke="#4f8a4a" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M4 -90 q80 -50 96 10 q-60 30 -96 -10Z M6 -130 q-80 -40 -92 14 q56 24 92 -14Z" fill="#5fa052"/>${g(26 * vira1, -250, 1, vezes(14, (i) => `<ellipse cy="-66" rx="16" ry="34" fill="${i % 2 ? "#ffc93f" : "#f7b32c"}" transform="rotate(${n1(i * 25.7)})"/>`) + `<circle r="46" fill="#7d4a24"/><circle cx="${n1(vira1 * 9)}" cy="-6" r="30" fill="#96602f"/>`, vira1 * 16)}`);
const CORO = [["rute", 110, 1190, 1.9], ["avo", -110, 1210, 1.9], ["tia", 960, 1190, 1.9], ["ze", 1190, 1210, 1.95]];

const planos = [
  V(1, 12, "Jesus lhes falou outra vez, dizendo:", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 800), a = [-120, 1200, 250, 830].map((x, i) => pop(t, 0.2 + i * 0.25, 0.5));
    return patio(c, t, "noite") + cam(c, plateia(t, 1050, 1085) + [[-120, 1130, 1.1], [1200, 1130, 1.1], [215, 1110, 0.92], [865, 1110, 0.92]].map(([x, y, s], i) => clarao(x, y - 600 * s, 420 * a[i], 0.7) + g(x, y, s, candelabro(t, a[i]))).join("") + clarao(540, 820, 480, 0.8) + J(540, 1200, 2.4, t, { pose: "prega", fala: 1, olhar: [[0, -0.6], [d * 0.6, 0.6]] }) + G(t, [["menino", 300, 1270, 1.9, { cima: 0.5, cara: "riso" }], ["menina", 780, 1270, 1.9, { cima: 0.5 }]]));
  }, { tr: "funde", musica: "sereno", som: [[0.2, "vento"], [1, "coro"]] }),
  V(1, 12, "“Eu sou a luz do mundo.", (t, d) => {
    const u = ease((t - 0.3) / (d * 0.6)), c = zum(t, d, 1.04, 1.12, 540, 760);
    return patio(c, t, "noite") + op(u, patio(c, t, "ouro")) + clarao(540, 700, 1300 * u + 200, 1) + raios(540, 700, 1500 * u, t, 30, 0.5) + cam(c, op(u, plateia(t, 1050, 1085, { bracos: 1 })) + J(540, 1225, 2.8, t, { pose: [[0, "maos"], [0.4, "abre"]], fala: 1, cara: "feliz", cima: 0.1 })) + vezes(26, (i) => { const v = (t * 0.22 + sem(i)) % 1; return `<circle cx="${n1(540 + (sem(i + 3) - 0.5) * 2100)}" cy="${n1(1250 - 1100 * v)}" r="${n1(6 + 9 * sem(i + 7))}" fill="#fffbe0" opacity="${(u * S(v * PI) * 0.9).toFixed(2)}"/>`; });
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  V(1, 12, "Quem me segue não anda nas trevas,", (t, d) => {
    const x = lerp(560, 760, t / d), c = [x - 130, 790, 1];
    return vale(c, t) + cam(c, clarao(x, 900, 900, 1) + raios(x, 820, 700, t, 22, 0.35) + vezes(8, (i) => op(cl((x - 60 - (i * 90 - 60)) / 90), `<ellipse cx="${i * 90 - 90}" cy="${1240 + (i % 2) * 18}" rx="22" ry="9" fill="#ffe08a"/>` + clarao(i * 90 - 90, 1240, 60, 0.8))) + J(x, 1215, 2.3, t, { anda: "anda", olhar: [[0, 0.6], [d * 0.35, -0.6]], cara: "riso" }) + P("menina2", x - 210, 1235, 2, t, { anda: "anda", cara: "riso", olhar: 0.7, cima: 0.4 }) + cre("ze", x - 380, 1205, 1.95, t, { anda: "anda", cara: "feliz", olhar: 0.7 }) + cre("avozinha", x - 560, 1225, 1.85, t, { anda: "anda", cara: "feliz", olhar: 0.7 }) + g(x - 700, 1245, 1.1, ovelha(t * 3)));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passos"]] }),
  V(1, 12, "mas terá a luz da vida.”", (t, d) => {
    const u = t / d, c = zum(t, d, 1.02, 1.1), q = (i) => pop(t, 0.1 + i * 0.18, 0.5);
    return vale(c, t) + op(ease(u * 1.6), colinas(c, t, "madrugada")) + cam(c, vezes(10, (i) => g(-380 + i * 200, 1320 - (i % 2) * 40, 1.4 * q(i * 0.6), flor(t, i, ["#ffd35c", "#fff", "#ff9bb0"][i % 3]))) + [["ze", 170, 1190, 2], ["rute", 540, 1180, 2.1], ["avozinha", 900, 1190, 2], ["tia", -130, 1210, 2], ["avo", 1220, 1210, 2]].map(([n, x, y, s], i) => clarao(x + 60, y - 330, 330 * q(i), 0.8) + cre(n, x, y, s, t, { pose: "maos", cara: "riso", cima: 0.2, olhar: 0.3 })).join("") + [["menino", 300], ["menina", 660], ["menina2", 1010], ["menino2", -30]].map(([n, x], i) => clarao(x + 130, 1010, 300 * q(i), 1) + P(n, x, 1265, 1.95, t, { pose: "lampada", mao: g(0, 0, 0.1 + 0.9 * q(i), lamparina(t + i, 1.05)), cara: "riso", cima: 0.2, olhar: 0.6 })).join(""));
  }, { tr: "luz", som: [[0.4, "passaros"], [0.9, "risada"]] }),
  V(2, 13, "Os fariseus lhe disseram:", (t, d) => {
    const u = sai(t / 0.8), c = zum(t, d, 1.02, 1.08);
    return patio(c, t) + cam(c, plateia(t, 1045, 1080) + J(820, 1190, 2.2, t, { dir: -1, pose: "maos", olhar: 0.7 }) + [[0, 330], [1, 130], [3, -70], [4, -270]].reverse().map(([q, x], i) => ch(q, lerp(x - 700, x, u), 1180 + i * 16, 2, t, { anda: u < 0.95 ? "anda" : 0, cara: "serio", olhar: 0.7, pose: q === 0 && u > 0.95 ? "um" : undefined, fala: q === 0 && u > 0.95 ? 1 : 0 })).join(""));
  }, { tr: "desliza", musica: "caminho", som: [[0.1, "passos"], [0.5, "passos"]] }),
  V(2, 13, "“Tu dás testemunho de ti mesmo;", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), u = ease((t - 0.5) / 0.5);
    return portico(c, t) + cam(c, ch(0, 170, 1200, 2.4, t, { pose: [[0, "um"], [0.6, "aponta"]], fala: 1, cara: "serio", olhar: 0.7 }) + J(560, 1190, 2.2, t, { dir: -1, pose: "peito", olhar: 0.6 }) + op(0.55, g(870, 1190, 2.2, `<path d="M-40 -160 Q-70 -90 -64 -14 Q0 4 64 -14 Q70 -90 40 -160 M-59 -218 a59 57 0 1 0 118 0 a59 57 0 1 0 -118 0" fill="none" stroke="#8a5a34" stroke-width="7" stroke-dasharray="18 14"/>`)) + pergunta(870, 760 - 20 * u, 170, t, 0.6));
  }, { som: [[0.6, "sombra"]] }),
  V(2, 13, "por isso o teu testemunho não é verdadeiro.”", (t, d) => {
    const c = zum(t, d, 1.05, 1.14, 540, 800), u = ease((t - 0.5) / 0.7), y = lerp(-0.2, 0.3, u);
    return portico(c, t) + cam(c, ch(1, 540, 1230, 2.7, t, { pose: "maos", fala: 1, cara: "serio", inclina: S(t * 8) * 5, olhar: 0 }) + g(540, 1010, 0.85, pergaminho(1, 1 - 0.86 * u)) + `<circle cx="${n1(540 - lerp(250, 60, u))}" cy="1010" r="36" fill="${PELE[1]}"/><circle cx="${n1(540 + lerp(250, 60, u))}" cy="1010" r="36" fill="${PELE[1]}"/>` + ch(3, -20, 1200, 2.2, t, { pose: "cruzados", cara: "serio", olhar: 0.6 }) + ch(4, 1100, 1200, 2.2, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.6 }));
  }, { som: [[0.9, "batida"]] }),
  V(3, 14, "Jesus lhes respondeu:", (t, d) => patio([540, 750, 1.35], t) + J(540, 1490, lerp(3.3, 3.5, t / d), t, { pose: [[0, "maos"], [0.5, "calmo"]], fala: [[0, 0], [0.4, 1]], olhar: [[0, 0.5], [d * 0.6, -0.5]] }) + ch(0, -250, 1450, 2.6, t, { cara: "serio", olhar: 0.7 }) + ch(1, 1340, 1450, 2.6, t, { dir: -1, cara: "serio", olhar: 0.7 })),
  V(3, 14, "“Ainda que eu dê testemunho de mim mesmo,", (t, d) => {
    const u = ease((t - 0.3) / (d * 0.6)), y = lerp(1060, 600, u);
    return ceu("madrugada") + op(u, ceu("ouro")) + sol(540, y, 130, t) + nuvem(-300 + t * 20, 470, 1.2, 0.9, "#ffe2c2") + nuvem(860 - t * 16, 400, 1, 0.9, "#ffe2c2") + monte(1040, 60, 0.6, "#a98a9a") + monte(1110, 30, 2, "#8a7a8a") + `<path d="M-1300 1150 Q540 1100 2400 1150 V2400 H-1300Z" fill="#b5b06a"/>` + g(250, 1200, 2.1, vira(galo(t, 0, t > 0.8 ? 1 : 0), 1)) + [[760, 1180, 1.1], [900, 1220, 1.2], [1200, 1190, 1.1], [-130, 1210, 1.2], [-330, 1190, 1]].map(([x, h, s], i) => g(x, h, s, girassol(t, x < 540 ? u : -u))).join("");
  }, { tr: "funde", som: [[0.7, "passaros"]] }),
  V(3, 14, "o meu testemunho é verdadeiro,", (t, d) => {
    const u = ease((t - 0.35) / 0.8), c = zum(t, d, 1.04, 1.14, 540, 800);
    return patio(c, t) + clarao(540, 660, 1000 * u, 0.9) + raios(540, 660, 1300 * u, t, 26, 0.4) + cam(c, G(t, [["rute", 180, 1190, 2, { cara: [[0, "feliz"], [0.8, "riso"]], cima: 0.3 }], ["levita", -60, 1210, 2, { cara: [[0, "serio"], [1, "riso"]] }], [1, 910, 1190, 2, { pose: [[0, "cruzados"], [0.6, "procura"]], cara: [[0, "serio"], [0.7, "surpresa"]] }], [4, 1140, 1210, 2, { pose: "maos", cara: "surpresa" }]]) + J(540, 1200, 2.5, t, { pose: "peito", fala: 1, olhar: 0, cara: "feliz" }));
  }, { som: [[0.3, "coro"]] }),
  V(3, 14, "porque sei de onde vim", (t, d) => {
    const u = t / d, y = lerp(560, 1000, ease(u));
    return ceu("ouro") + clarao(540, 260, 1400, 1) + raios(540, 260, 1700, t, 34, 0.55) + feixe(540, 60, 540, 1240, 90, 330, 0.7) + vezes(11, (i) => nuvem(-660 + i * 230 + S(t * 0.7 + i) * 22, 1010 + (i % 3) * 50, 1.7, 1, i % 3 ? "#fff6dc" : "#ffeab8")) + J(540, y + 250, lerp(1.5, 2.3, ease(u)), t, { pose: "abre", cara: "feliz", olhar: 0, voa: 1 }) + vezes(8, (i) => nuvem(-620 + i * 320 + S(t + i) * 20, 1240 + (i % 2) * 40, 1.7, 1, "#fff"));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V(3, 14, "e para onde vou;", (t, d) => {
    const u = ease(t / d), c = [540, lerp(820, 740, u), 1.04], x = lerp(430, 600, u), y = lerp(1220, 1010, u), s = lerp(2, 1.05, u);
    return colinas(c, t, "ouro") + clarao(720, 420, 1000, 1) + raios(720, 420, 1200, t, 26, 0.5) + cam(c, `<path d="M640 990 Q700 900 740 700 L790 700 Q800 900 780 1000 Q700 1160 520 1420 H100 Q560 1140 640 990Z" fill="#fff3cf"/>` + J(x, y, s, t, { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.5 }));
  }, { som: [[0.2, "passos"], [0.8, "passos"]] }),
  V(3, 14, "mas vós não sabeis de onde venho", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), v = [0, 1, 2, 3].map((i) => S(t * 3 + i * 1.6));
    return portico(c, t) + cam(c, [[0, 180, "aponta", -1], [1, 540, "coca", 1], [3, 900, "aponta", 1], [4, -160, "queixo", 1], [2, 1230, "ombros", -1]].map(([q, x, p, l], i) => ch(q, x, 1200 + (i % 2) * 20, 2.3, t, { dir: l, pose: p, cara: i === 1 ? "surpresa" : "serio", olhar: 0.8 * v[i % 4], fala: i === 0 ? 1 : 0 })).join("") + pergunta(340, 440, 130, t, 0.3) + pergunta(740, 420, 130, t, 0.7));
  }, { som: [[0.4, "sombra"]] }),
  V(3, 14, "nem para onde vou.", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, monte(960, 50, 1, "#b9a1b4"), 0.4) + cam(c, `<path d="M-1300 1080 Q540 1040 2400 1080 V2400 H-1300Z" fill="#c9b0b0"/><path d="M430 1400 Q500 1200 300 1120 Q120 1070 -200 1060 L-200 1030 Q260 1030 540 1130 Q800 1030 1300 1030 L1300 1060 Q960 1070 780 1120 Q600 1200 660 1400Z" fill="#ecd6bc"/>` + g(540, 1130, 1.1, `<path d="M0 0 V-330" stroke="#7d5230" stroke-width="24" stroke-linecap="round"/><path d="M-10 -310 H-190 L-230 -275 L-190 -240 H-10Z" fill="#a56d3f"/><path d="M10 -220 H190 L230 -185 L190 -150 H10Z" fill="#a56d3f"/>`) + ch(1, 250, 1230, 2.2, t, { dir: S(t * 3.4) > 0 ? 1 : -1, pose: "coca", cara: "serio", olhar: 0.7 }) + ch(4, 850, 1230, 2.2, t, { dir: S(t * 2.9 + 1) > 0 ? 1 : -1, pose: "procura", cara: "serio", olhar: 0.7 })) + vezes(9, (i) => nuvem(-640 + i * 270 + S(t * 0.8 + i) * 60 + t * 24, 960 + (i % 3) * 90, 1.7, 0.6, "#f3e6ea"));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(4, 15, "Vós julgais segundo a carne;", (t, d) => {
    const c = zum(t, d, 1.03, 1.12), b = 9 + S(t * 3) * 3, veste1 = (a, m, r) => `<path d="M-44 0 L-38 -70 L-78 -48 L-92 -78 L-34 -120 H34 L92 -78 L78 -48 L38 -70 L44 0Z" fill="${a}"/><path d="M-18 -120 Q0 -96 18 -120Z" fill="${m}"/><path d="M-42 -40 H42 L43 -24 H-43Z" fill="${m}"/>${r}`;
    return aldeia8(c, t) + cam(c, ch(0, 160, 1190, 2.3, t, { pose: "queixo", cara: "serio", olhar: 0.8, cima: -0.2, inclina: 8 }) + g(620, 1200, 1.5, balanca(b, g(0, 0, 0.95, veste1("#c9a07a", "#a98a6a", `<path d="M10 -60 h26 v26 h-26Z" fill="#8a9a6a"/>`)), g(0, 0, 0.95, veste1("#fbf5e6", "#8a3f9e", `<circle cx="14" cy="-84" r="11" fill="${OURO}"/>`)))) + G(t, [["leproso", 1010, 1180, 1.7, { cara: "triste" }], [3, -140, 1200, 2.1, { pose: "ouvido" }], ["homem", 1290, 1190, 2, { pose: "quadril", cara: "riso", roupa: { tunica: "#fbf5e6", manto: "#8a3f9e", faixa: OURO, turbante: "#8a3f9e", pele: 0 } }]]));
  }, { tr: "desliza", som: [[0.4, "batida"]] }),
  V(4, 15, "eu não julgo ninguém.", (t, d) => {
    const u = ease((t - 0.1) / 0.7), c = zum(t, d, 1.05, 1.14);
    return aldeia8(c, t, "ouro") + clarao(540, 800, 720, 0.8) + cam(c, P("leproso", 800, 1200, 2.2, t, { dir: -1, pose: [[0, "maos"], [0.7, "abraco"]], cara: [[0, "triste"], [0.6, "riso"]], olhar: 0.6, cima: 0.3 }) + J(lerp(220, 470, u), 1200, 2.5, t, { anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? "abre" : "abraco", cara: "riso", olhar: 0.7 }) + G(t, [["menina", 1060, 1250, 2, { pose: "aplaude", cara: "riso" }], ["tia", -80, 1190, 2, { pose: "aplaude", cara: "riso" }], ["moco", 1270, 1200, 2, { cara: "riso" }]]));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V(5, 16, "E, se eu julgo, o meu juízo é verdadeiro,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), b = 14 * Math.exp(-t * 1.6) * C(t * 7);
    return patio(c, t, "ouro") + clarao(720, 640, 900, 0.8) + raios(720, 640, 1100, t, 24, 0.4) + cam(c, J(260, 1200, 2.4, t, { pose: "leva", fala: 1, olhar: 0.7, cara: "feliz" }) + g(740, 1200, 1.55, balanca(b, clarao(0, -30, 120, 1) + `<circle cy="-36" r="34" fill="#fff6d0"/>`, clarao(0, -30, 120, 1) + `<circle cy="-36" r="34" fill="#fff6d0"/>`)) + G(t, [["levita", -120, 1210, 2, { cara: "feliz" }], ["rute", 1240, 1200, 2, { cara: "riso" }]]));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(5, 16, "porque não estou sozinho:", (t, d) => {
    const x = lerp(430, 620, t / d), c = [540, 780, 1], u = ease((t - 0.4) / 0.9);
    return campo(c, t, "madrugada", { cidade: [930, 880, 0.5] }) + cam(c, doAlto(t, x, 0.65 * u, 300, 230)) + cam(c, J(x, 1210, 1.75, t, { anda: "anda", cara: "feliz", olhar: 0.4, cima: 0.4 }) + g(x - 230, 1240, 0.9, pomba(t)));
  }, { tr: "funde", som: [[0.2, "passos"], [0.7, "vento"]] }),
  V(5, 16, "estou eu e o Pai, que me enviou.", (t, d) => {
    const u = ease(t / 0.9);
    return ceu("ouro") + doAlto(t, 540, 0.7 + 0.3 * u, 330, 420) + vezes(8, (i) => nuvem(-660 + i * 300 + S(t * 0.7 + i) * 20, 380 + (i % 2) * 60 - Math.abs(i - 3.5) * 24, 1.5, 0.9, "#fff6dc")) + monte(1130, 24, 1, "#c9b86a") + J(540, 1500, lerp(3, 3.2, t / d), t, { pose: "calmo", fala: 1, cara: "feliz", cima: [[0, 0], [d * 0.5, 0.7]], olhar: 0.1 });
  }, { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  V(6, 17, "Na vossa própria lei está escrito", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 540, 850), u = ease((t - 0.1) / 0.8);
    return tesouro(c, t) + cam(c, ch(2, 540, 1200, 2.6, t, { pose: "maos", cara: "serio", cima: -0.8, olhar: S(t * 3) * 0.5 }) + g(540, 1030, 1.1, pergaminho(1, 0.14 + 0.86 * u)) + `<circle cx="${n1(540 - 330 * (0.14 + 0.86 * u))}" cy="1030" r="38" fill="${PELE[0]}"/><circle cx="${n1(540 + 330 * (0.14 + 0.86 * u))}" cy="1030" r="38" fill="${PELE[0]}"/>` + ch(0, -120, 1200, 2.2, t, { pose: "queixo", cara: "serio", olhar: 0.7 }) + ch(3, 1200, 1200, 2.2, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7 }));
  }, { tr: "funde", musica: "caminho", som: [[0.3, "vento"]] }),
  V(6, 17, "que o testemunho de duas pessoas é verdadeiro.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), a = sai((t - 0.1) / 0.6), b = sai((t - 0.8) / 0.6);
    return porta([540, 790, 1.04], t) + cam(c, ch(2, 210, 1190, 2.1, t, { pose: [[0, "maos"], [1.7, "peito"]], cara: [[0, "serio"], [1.6, "feliz"]], olhar: 0.7, inclina: [[0, 0], [1.6, 0], [2, 10]] }) + cre("ze", lerp(1500, 640, a), 1210, 2.1, t, { dir: -1, anda: a < 0.96 ? "anda" : 0, pose: a < 0.96 ? undefined : "um", cara: "feliz", olhar: 0.7 }) + cre("levita", lerp(1800, 900, b), 1210, 2.1, t, { dir: -1, anda: b < 0.96 ? "anda" : 0, pose: b < 0.96 ? undefined : "um", cara: "feliz", olhar: 0.7 }));
  }, { som: [[0.6, "batida"], [1.4, "batida"]] }),
  V(7, 18, "Eu dou testemunho de mim mesmo,", (t, d) => tesouro([540, 750, 1.3], t, "ouro") + clarao(540, 740, 760, 0.7) + J(540, 1480, lerp(3.3, 3.45, t / d), t, { pose: "peito", fala: 1, cara: "feliz", olhar: [[0, -0.4], [d * 0.6, 0.4]] }), { tr: "funde" }),
  V(7, 18, "e o Pai, que me enviou,", (t, d) => {
    const c = [540, lerp(800, 690, ease(t / d)), 1.05], u = ease((t - 0.1) / 0.9);
    return jordao(c, t) + clarao(540, 160, 1300 * u, 1) + raios(540, 200, 1500 * u, t, 30, 0.55) + feixe(540, -60, 540, 1100, 60 * u, 300 * u, 0.7 * u) + cam(c, vezes(8, (i) => { const l = i < 4 ? -1 : 1, k = i % 4; return nuvem(540 + l * (120 + k * 190 + 90 * u) - 90, 300 + k * 40, 1.4, 0.95, "#fff"); }) + J(540, 1175, 1.7, t, { pose: "ora", cara: "reza", cima: 0.6 }) + `<path d="M-900 1096 Q200 1080 540 1096 T2000 1096 V1190 H-900Z" fill="#3f9fd0" opacity=".9"/>`);
  }, { tr: "luz", som: [[0.2, "trovao"]] }),
  V(7, 18, "também dá testemunho de mim.”", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1.05, 1.14, 540, 800), y = lerp(280, 490, u);
    return jordao(c, t) + clarao(540, 180, 1200, 1) + feixe(540, -60, 540, 1100, 70, 320, 0.75) + cam(c, clarao(540, 900, 520, 0.8) + J(540, 1230, 2.1, t, { pose: "ora", cara: [[0, "reza"], [d * 0.6, "feliz"]], cima: 0.7 }) + `<path d="M-900 1096 Q200 1080 540 1096 T2000 1096 V1290 H-900Z" fill="#3f9fd0" opacity=".9"/>` + vezes(6, (i) => `<ellipse cx="540" cy="1110" rx="${n1(((t * 120 + i * 90) % 540) + 90)}" ry="${n1((((t * 120 + i * 90) % 540) + 90) * 0.1)}" fill="none" stroke="#fff" stroke-width="5" opacity=".4"/>`)) + clarao(540, y - 60, 260, 0.9) + g(540 + S(t * 2) * 14, y - 60, 0.95, pombaDoCeu(t));
  }, { musica: "gloria", som: [[0.4, "coro"]], pausa: 0.7 }),
  V(8, 19, "Perguntaram-lhe então:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), v = ease((t - 0.3) / 0.5);
    return tesouro(c, t) + cam(c, J(860, 1190, 2.2, t, { dir: -1, pose: "maos", olhar: 0.6 }) + ch(1, lerp(330, 430, v), 1200, 2.3, t, { pose: "maos", fala: [[0, 0], [0.4, 1]], cara: "serio", olhar: 0.7, tomba: 6 * v }) + ch(0, 150, 1180, 2.1, t, { pose: "queixo", cara: "serio", olhar: 0.7 }) + ch(4, -110, 1200, 2.1, t, { cara: "serio", olhar: 0.7 }));
  }, { tr: "funde", musica: "caminho" }),
  V(8, 19, "“Onde está teu Pai?”", (t, d) => {
    const c = zum(t, d, 1.04, 1.1), v = S(t * 4);
    return tesouro(c, t, "dia", { cofres: [-400, 540, 1480] }) + cam(c, ch(1, 190, 1200, 2.2, t, { dir: v > 0 ? 1 : -1, pose: "procura", cara: "serio", olhar: 0.8 }) + ch(3, 540, 1180 + 20 * S(t * 2), 2, t, { pose: "ombros", cara: "surpresa", olhar: -v * 0.8 }) + ch(4, -130, 1210, 2.1, t, { dir: -1, pose: "procura", cara: "serio" }) + P("menina2", 890, 1260, 2.3, t, { dir: -1, pose: "apontaAlto", cara: "riso", cima: 0.8, olhar: 0.2 }) + P("menino", 1140, 1250, 2.1, t, { dir: -1, pose: "apontaAlto", cara: "riso", cima: 0.8 }) + clarao(900, 300, 340, 0.5));
  }, { som: [[0.5, "risada"]] }),
  V(8, 19, "Jesus respondeu: “Vós não conheceis nem a mim", (t, d) => {
    const c = chaves(t, [[0, 640, 800, 1.1], [d, 520, 800, 1.04]]);
    return tesouro(c, t) + cam(c, J(760, 1200, 2.5, t, { dir: -1, pose: [[0, "maos"], [0.9, "peito"]], fala: 1, cara: "triste", olhar: 0.6 }) + ch(0, 290, 1200, 2.2, t, { dir: t > 1 ? -1 : 1, pose: "cruzados", cara: "serio", olhar: 0.5, cima: 0.4 }) + ch(1, 50, 1215, 2.2, t, { dir: t > 1.4 ? -1 : 1, pose: "cruzados", cara: "serio", olhar: 0.5, cima: 0.4 }) + G(t, [["rute", 1080, 1190, 2, { dir: -1, cara: "triste" }], ["levita", 1310, 1200, 2, { dir: -1, cara: "serio" }]]));
  }),
  V(8, 19, "nem a meu Pai.", (t, d) => {
    const u = ease(t / (d * 0.8));
    return ceu("ouro") + clarao(540, 420, 1100, 1) + raios(540, 420, 1300, t, 28, 0.5) + vezes(14, (i) => nuvem(-760 + (i % 7) * 330 + (i < 7 ? -1 : 1) * 420 * (1 - u) + S(t * 0.6 + i) * 14, 300 + Math.floor(i / 7) * 230 + (i % 3) * 50, 2.1, 0.96, ["#a9a5c0", "#bcb8d0", "#9a96b6"][i % 3])) + monte(1080, 24, 1, "#8a86a4") + ch(0, 330, 1230, 2, t, { pose: "procura", cara: "serio", cima: 0.9 }) + ch(3, 760, 1230, 2, t, { dir: -1, pose: "maos", cara: "serio", cima: 0.9 });
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V(9, 19, "Se me conhecêsseis,", (t, d) => {
    const u = ease((t - 0.2) / 0.8), c = zum(t, d, 1.05, 1.14);
    return patio(c, t, "ouro") + cam(c, clarao(740, 800, 620, 0.7) + J(780, 1200, 2.45, t, { dir: -1, pose: "abre", fala: 1, cara: "feliz", olhar: 0.7 }) + cre("levita", lerp(160, 360, u), 1205, 2.25, t, { anda: u < 0.95 ? "anda" : 0, pose: "maos", cara: [[0, "serio"], [0.9, "feliz"]], olhar: 0.7, cima: 0.1 }) + G(t, [["avo", -90, 1190, 2, {}], ["moco", 1190, 1200, 2, { cara: "riso" }]]));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  V(9, 19, "certamente conheceríeis também a meu Pai.”", (t, d) => {
    const u = ease((t - 0.2) / 1);
    return ceu("ouro") + doAlto(t, 700, u, 330, 420) + monte(1120, 24, 1, "#c9b86a") + cre("levita", 340, 1500, 3.1, t, { pose: [[0, "maos"], [0.8, "peito"]], cara: [[0, "surpresa"], [1, "riso"]], olhar: 0.6, cima: [[0, 0], [0.9, 0.9]] }) + J(800, 1490, 3.1, t, { dir: -1, pose: "calmo", cara: "feliz", olhar: [[0, 0.7], [1, 0.1]], cima: [[0, 0], [1, 0.8]] });
  }, { tr: "luz", som: [[0.3, "coro"]], pausa: 0.8 }),
  V(10, 20, "Jesus disse estas palavras ensinando no Templo,", (t, d) => {
    const c = chaves(t, [[0, 540, 700, 1.3], [d, 540, 790, 1.02]]);
    return patio(c, t, "tarde") + cam(c, plateia(t, 1040, 1080) + clarao(540, 860, 420, 0.7) + J(540, 1180, 2, t, { pose: "prega", fala: 1, olhar: S(t * 1.6) * 0.6 }) + G(t, [["avo", 170, 1210, 1.8, { cara: "riso" }], ["rute", -50, 1230, 1.8], ["ze", 900, 1210, 1.8], ["tia", 1120, 1230, 1.8, { cara: "riso" }]]) + baixo("menino", 380, 1275, 1.8, t, { cara: "riso", cima: 0.5, olhar: 0.5, pose: "maos" }) + g(700, 1275, 1.2, gato(t, 0)));
  }, { tr: "funde" }),
  V(10, 20, "no lugar do tesouro.", (t, d) => {
    const c = chaves(t, [[0, 420, 830, 1.12], [d, 640, 830, 1.12]]), u = cl((t - 0.4) / 0.6);
    return tesouro(c, t, "tarde", { cofres: [] }) + cam(c, [90, 420, 750, 1080, -240, 1400].map((x, i) => g(x, 1190, 0.98, cofre(1, { luz: i === 1 ? 0.5 : 0 }))).join("") + P("idosa", 560, 1250, 2, t, { dir: -1, pose: "mostra", cara: "feliz", olhar: 0.6 }) + (u > 0 && u < 1 ? moeda11(lerp(440, 415, u), lerp(790, 880, u * u), 1, t * 300) : "") + P("menino2", 900, 1270, 1.9, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6, cima: 0.3 }));
  }, { som: [[1, "batida"]] }),
  V(10, 20, "E ninguém o prendeu,", (t, d) => {
    const x = lerp(470, 610, t / d), c = [540, 790, 1.06], u = ease(t / 0.6);
    return patio(c, t, "tarde") + cam(c, guarda8(0, 100, 1190, 2.1, t, { pose: [[0, "estende"], [0.7, "maos"]], cara: [[0, "serio"], [0.7, "surpresa"]], olhar: 0.7, tomba: 8 * (1 - u) }) + guarda8(1, 1000, 1190, 2.1, t, { dir: -1, pose: [[0, "estende"], [0.9, "soltos"]], cara: [[0, "serio"], [0.9, "surpresa"]], olhar: 0.7 }) + guarda8(2, -140, 1210, 2.1, t, { cara: "surpresa", olhar: 0.7 }) + guarda8(3, 1230, 1210, 2.1, t, { dir: -1, cara: "surpresa", olhar: 0.7 }) + clarao(x, 860, 520, 0.8) + J(x, 1220, 2.3, t, { anda: "anda", cara: "feliz", olhar: 0.5, pose: "peito" }));
  }, { tr: "desliza", som: [[0.2, "passos"], [0.8, "passos"]] }),
  V(10, 20, "porque a sua hora ainda não tinha chegado.", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.02, 1.16, 540, 860);
    return patio([540, 760, 1.1], t, "tarde") + cam(c, sol(lerp(760, 830, u), lerp(420, 500, u), 60, t) + g(540, 1180, 1.55, relogioDeSol(PI * lerp(1.32, 1.18, u))) + g(860, 1250, 1.3, vira(pomba(t))) + g(-160, 1240, 1.3, pomba(t, 2)) + J(1240, 1190, 1.7, t, { dir: -1, pose: "ora", cara: "reza", cima: 0.5 }));
  }, { tr: "funde", som: [[0.3, "vento"]], pausa: 0.9 }),
];
function guarda8(i, x, y, s, t, o = {}) { return P("homem", x, y, s, t, { k: i * 2.1 + 3, cara: "serio", ...o, roupa: { tunica: i % 2 ? "#7a5f4a" : "#6a6f5a", manto: "#3f4658", faixa: "#c9a062", turbante: "#9a9484", ...[{ pele: 1, cabelo: "#2a1a0c" }, { pele: 3, cabelo: "#17100a", barba: 0 }, { pele: 0, cabelo: "#54361d" }, { pele: 2, cabelo: "#17100a", barba: 0 }][i % 4] } }); }
function pombaDoCeu(t) { const a = S(t * 3) * 9, asa = (l) => `<g transform="scale(${l} 1) rotate(${n1(-a)})"><path d="M12 -8 Q60 -124 196 -152 Q212 -122 180 -102 Q200 -84 168 -64 Q180 -44 142 -30 Q90 12 18 28Z" fill="#fff"/><path d="M42 -24 Q92 -92 170 -122 M46 -6 Q102 -52 158 -76 M44 10 Q92 -14 134 -38" stroke="#dbe4f2" stroke-width="7" fill="none" stroke-linecap="round"/></g>`; return `<path d="M-13 56 L-48 132 L-18 120 L0 142 L18 120 L48 132 L13 56Z" fill="#fff"/>${asa(-1)}${asa(1)}<path d="M-30 -34 Q0 -62 30 -34 Q42 30 0 82 Q-42 30 -30 -34Z" fill="#fff"/><circle cy="-56" r="29" fill="#fff"/><path d="M-9 -48 L9 -48 L0 -28Z" fill="#e59a2e"/><circle cx="-13" cy="-58" r="4.500" fill="${TINTA}"/><circle cx="13" cy="-58" r="4.500" fill="${TINTA}"/>`; }
function aldeia8(c, t, n = "dia") { return vila(c, t, n); }
