// inclui: 15-pecas.js
const chaoSeco = (c, t, n = "tarde") => cam(c, ceu(n), 0.08) + cam(c, clarao(760, 900, 700, 0.6), 0.3) + cam(c, monte(1040, 40, 1, "#b9805e"), 0.6) + cam(c, `<path d="M-900 1110 Q300 1080 2100 1116 V2400 H-900Z" fill="#c99467"/>${vezes(16, (i) => { const x = -620 + i * 150 + sem(i) * 60, y = 1160 + sem(i + 4) * 190; return `<path d="M${n1(x)} ${n1(y)} l60 14 l34 -20 M${n1(x + 60)} ${n1(y + 14)} l12 40 l46 12" stroke="#8f5f40" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`; })}`);
const VINHA_DE_GENTE = [["pedro", -118, -752], ["mulher", -350, -742], ["joao", 118, -752], ["frade", 350, -742], ["irma", -262, -528], ["pai", 262, -528], ["menino", -482, -540], ["mae", 482, -540], ["tome", -720, -640], ["idosa", 720, -640]];
const planos = [
  Q15(1, 1, "“Eu sou a videira verdadeira,", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, LARGO ? 840 : 800);
    return vinhedo(c, t, "outono", { ceu: "ouro", luz: 0.8 }) + cam(c, clarao(540, 820, 760, 0.8) + g(540, 1200, 1.3, videira15(t, "outono", { u: 1.4, larg: 560, alto: 520 })) + J(540, 1240, 2.35, t, { pose: [[0, "maos"], [0.4, "abre14"]], fala: 1, cara: "feliz", olhar: 0 })) + petalas(t, 12, "#e0913a");
  }, { tr: "luz", som: [[0.1, "coro"]] }),
  Q15(1, 1, "e meu Pai é o agricultor.", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.08, 540, LARGO ? 840 : 820);
    return op(1, vinhedo(c, t, "inverno")) + op(ease((t - 0.3) / 0.9), vinhedo(c, t, "primavera")) + clarao(lerp(-100, 900, u), 180, 900, 1) + raios(lerp(-100, 900, u), 180, 1700, t, 34, 0.5) + cam(c, g(540, 1240, 1.25, videira15(t, "primavera", { u: (t - 0.3) / (d * 0.6), alto: 380, larg: 460 })));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  Q15(2, 2, "Todo ramo que em mim não der fruto,", (t, d) => {
    const c = chaves(t, [[0, 420, LARGO ? 820 : 760, 1.05], [d, 640, LARGO ? 820 : 760, 1.18]]);
    return campo(c, t, "ouro", { tons: EST.verao.tons, semFlor: 1, semArvore: 1 }) + cam(c, g(540, 1330, 2.1, videira15(t, "verao", { larg: 560, alto: 300, latada: 0, folhas: 30, tc: 0.8 })) + g(700, 760, 1.7, galhoSeco(1), -28 + S(t * 3) * 3));
  }, { tr: "funde" }),
  Q15(2, 2, "ele o cortará;", (t, d) => {
    const q = 0.45, u = t < q ? 0 : ease((t - q) / 0.7), c = [600, LARGO ? 820 : 780, 1.2];
    return campo(c, t, "ouro", { tons: EST.verao.tons, semFlor: 1, semArvore: 1 }) + cam(c, g(540, 1330, 2.1, videira15(t, "verao", { larg: 560, alto: 300, latada: 0, folhas: 30, tc: 0.8 })) + g(700 + 90 * u, 760 + 620 * u, 1.7, galhoSeco(1), -28 + 110 * u) + (t > q - 0.1 && t < q + 0.35 ? op(1 - Math.abs(t - q - 0.1) / 0.3, `<path d="M420 560 L620 940" stroke="#fffbe0" stroke-width="16" stroke-linecap="round"/>` + clarao(520, 750, 260, 1)) : ""));
  }, { som: [[0.45, "batida"]] }),
  Q15(2, 2, "e todo o que der fruto, ele o limpará,", (t, d) => {
    const c = chaves(t, [[0, 640, LARGO ? 780 : 740, 1.25], [d, 480, LARGO ? 780 : 740, 1.1]]);
    return campo(c, t, "madrugada", { tons: EST.primavera.tons, semFlor: 1, semArvore: 1, luz: 0.8 }) + feixe(540, -200, 540, 1300, 160, 620, 0.7) + cam(c, g(540, 760, 1.6, ramoPerto(t, "verao")) + [[-260, 0], [-60, 1], [150, 2], [360, 3], [560, 4], [-440, 5]].map(([x, i]) => g(540 + x, 690 - (i % 2) * 26, 1.7, folhaUva(1, EST.verao.folha[i % 3], S(t * 2 + i) * 6))).join("") + g(400, 910, 1.7, cacho(t, 1, EST.verao.cacho, 1)) + g(760, 900, 1.5, cacho(t, 1, EST.verao.cacho, 2)) + orvalho(t, [[330, 800], [470, 860], [560, 760], [700, 820], [830, 780], [250, 760], [610, 960]])) + petalas(t, 16, "#b98a4a");
  }, { tr: "luz", som: [[0, "agua"]] }),
  Q15(2, 2, "para que dê fruto mais abundante.", (t, d) => {
    const c = zum(t, d, 1.12, 1, 540, LARGO ? 820 : 790), l = [[180, 890, 1.6], [420, 930, 1.9], [680, 930, 1.9], [900, 890, 1.6], [300, 1100, 1.4], [550, 1130, 1.5], [800, 1100, 1.4], [-60, 890, 1.5], [1140, 890, 1.5], [-280, 930, 1.6], [1360, 930, 1.6]];
    return campo(c, t, "ouro", { tons: EST.outono.tons, semFlor: 1, semArvore: 1, luz: 1 }) + cam(c, g(540, 760, 1.6, ramoPerto(t, "outono")) + [-560, -420, -260, -90, 80, 240, 400, 560, 720].map((x, i) => g(540 + x, 690 - (i % 2) * 30, 1.7, folhaUva(1, EST.outono.folha[i % 4], S(t * 2 + i) * 6))).join("") + l.map(([x, y, s], i) => { const q = pop(t, 0.1 + i * 0.13, 0.4); return q <= 0 ? "" : g(x, y, q, (y > 1000 ? `<path d="M0 -70 Q14 -220 0 -${y - 700}" stroke="#6b4a2a" stroke-width="13" fill="none"/>` : "") + cacho(t, s, EST.outono.cacho, i)); }).reverse().join(""));
  }, { som: [[0.1, "coro"]] }),
  Q15(3, 3, "Vós já estais puros,", (t, d) => {
    const c = chao(t, d, 1.02, 1.12);
    return sala([c[0], LARGO ? 860 : c[1] - 60, c[2]], t) + cam([c[0], LARGO ? 860 : c[1] - 60, c[2]], clarao(560, 960, 720, 0.85) + G14(t, [["andre", 60, 1190, 1.7], ["tiago", 1090, 1190, 1.7, { pose: "peito" }]]) + sentado("pedro", 740, 1205, 1.95, t, { dir: -1, bacia: 1, cara: "feliz", olhar: 0.7, cima: -0.4, pose: "peito" }) + servoDeJoelhos(410, 1220, 2, t, { olhar: 0.7 }));
  }, { tr: "luz", musica: "sereno", som: [[0, "agua"]] }),
  Q15(3, 3, "por causa da palavra que eu vos disse.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 810);
    return praia(c, t, "dia") + cam(c, clarao(340, 860, 560, 0.8) + J(320, 1235, 2.3, t, { pose: "prega", fala: 1, cara: "feliz", olhar: 0.7 }) + G14(t, [["joao", 640, 1245, 2, { pose: "ora", cima: 0.3 }], ["filipe", 830, 1230, 1.9, { pose: "peito", cima: 0.3 }], ["tadeu", 1010, 1215, 1.8, { cima: 0.3 }], ["mateus", 70, 1210, 1.75]]) + [[640, 2], [830, 1.9], [1010, 1.8]].map(([x, s], i) => peitoAceso(x, 1240, s, 0.85 * ease((t - 0.6 - i * 0.3) / 0.5))).join(""));
  }, { tr: "luz", som: [[0, "agua"]] }),
  Q15(4, 4, "Permanecei em mim, e eu permanecerei em vós.", (t, d) => {
    const c = zum(t, d, 1.03, 1.16, 540, LARGO ? 850 : 820);
    return vinhedo(c, t, "primavera") + cam(c, clarao(540, 860, 720, 0.8) + J(540, 1225, 2.4, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: [[0, -0.6], [1.4, 0.6]] }) + G14(t, [["joao", 265, 1245, 2.05, { pose: "abraca", cara: "reza" }], ["pedro", 820, 1245, 2.05, { pose: "abraca", cima: 0.3 }], ["tome", 60, 1215, 1.8, { pose: "peito" }], ["andre", 1030, 1215, 1.8, { pose: "ora" }]])) + petalas(t, 14, "#fff");
  }, { tr: "luz", som: [[0, "passaros"]] }),
  Q15(4, 4, "Assim como o ramo não pode dar fruto", (t, d) => {
    const c = zum(t, d, 1.02, 1.2, 540, LARGO ? 960 : 960);
    return chaoSeco(c, t) + cam(c, g(540, 1190, 1.9, galhoSeco(1), S(t * 2) * 1.5)) + rajada(t, 6);
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q15(4, 4, "por si mesmo, se não permanecer na videira,", (t, d) => {
    const c = chaves(t, [[0, LARGO ? 760 : 860, LARGO ? 870 : 880, 1.15], [d, LARGO ? 460 : 330, LARGO ? 850 : 830, 1.02]]);
    return vinhedo(c, t, "verao", { x: 240 }) + cam(c, g(240, 1220, 1.35, videira15(t, "verao", { larg: 380, alto: 420 })) + `<ellipse cx="880" cy="1180" rx="200" ry="22" fill="#c99467"/>` + g(880, 1160, 1.15, galhoSeco(1)));
  }, { som: [[0.2, "vento"]] }),
  Q15(4, 4, "assim também vós não o podereis dar,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 830);
    return vinhedo(c, t, "inverno") + cam(c, G14(t, [["filipe", 90, 1210, 1.8, { pose: "queixo14", cara: "triste" }], ["tiago", 990, 1210, 1.8, { cara: "triste" }], ["pedro", 330, 1240, 2.1, { pose: "abre14", cara: "surpresa", cima: -0.7, olhar: 0.7 }], ["tome", 760, 1240, 2.1, { pose: "queixo14", cara: "triste", cima: -0.7, olhar: 0.7 }]]) + g(545, 1225, 1.35, cestoUva(t, 1, 0)));
  }, { tr: "funde" }),
  Q15(4, 4, "se não permanecerdes em mim.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 830), u = pop(t, 0.5, 0.5);
    return vinhedo(c, t, "outono", { ceu: "ouro" }) + cam(c, clarao(540, 860, 700, 0.8) + J(540, 1185, 2.2, t, { pose: "acolhe", cara: "feliz", cima: -0.3, olhar: [[0, -0.5], [0.9, 0.5]] }) + G14(t, [["pedro", 250, 1240, 2.05, { pose: "ora", cara: [[0, "surpresa"], [0.6, "riso"]], cima: -0.2 }], ["tome", 840, 1240, 2.05, { pose: "peito", cara: [[0, "surpresa"], [0.6, "riso"]], cima: -0.2 }]]) + g(545, 1235, 1.4, cestoUva(t, 1, u)));
  }, { tr: "luz" }),
  Q15(5, 5, "Eu sou a videira,", (t, d) => {
    const c = zum(t, d, 1, 1.12, 540, LARGO ? 840 : 810);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 700, 1100, 0.9) + raios(540, 700, 1500, t, 32, 0.4) + cam(c, `<path d="M-900 1150 Q540 1090 2100 1150 V2400 H-900Z" fill="#a9854a"/>` + g(540, 1210, 1.9, videira15(t, "verao", { larg: 330, alto: 440, latada: 0, folhas: 52, u: 0.4 + t / (d * 0.6) })) + clarao(540, 850, 420, 0.8) + J(540, 1235, 2.45, t, { pose: [[0, "maos"], [0.3, "abre14"]], fala: 1, cara: "feliz", olhar: 0 }));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q15(5, 5, "vós sois os ramos.", (t, d) => {
    const c = zum(t, d, LARGO ? 1.12 : 1.02, LARGO ? 1 : 0.96, 540, LARGO ? 820 : 800);
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 700, 1100, 0.9) + cam(c, `<path d="M-900 1180 Q540 1120 2100 1180 V2400 H-900Z" fill="#a9854a"/>` + g(540, 1230, 1.35, videira15(t, "verao", { larg: 760, alto: 520, latada: 0, folhas: 70 })) + clarao(540, 860, 400, 0.9) + J(540, 1235, 1.9, t, { pose: "abre14", cara: "feliz", olhar: 0 }) + VINHA_DE_GENTE.map(([n, x, y], i) => { const q = pop(t, 0.1 + i * 0.1, 0.4), k = LARGO ? 1 : 0.92; return q <= 0 ? "" : g(540 + x * k, 1190 + y, q, `<circle r="104" fill="#7cbf5a"/>` + disco(0, 0, 92, `gente${i}`, `<rect x="-120" y="-120" width="240" height="240" fill="#fff3cf"/>` + quem(n, 0, n === "menino" ? 214 : 262, n === "menino" ? 1.3 : 1.18, t, { cara: "riso", pose: "maos", olhar: S(t * 2 + i) * 0.6, k: i * 1.7 }))); }).join(""));
  }, { pausa: 0.5 }),
  Q15(5, 5, "Quem permanece em mim, e eu nele,", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, LARGO ? 850 : 810);
    return igreja14(c, t) + cam(c, clarao(540, 760, 520, 0.95) + raios(540, 760, 620, t, 26, 0.4) + altar14(t) + g(540, 992, 1.15, `<path d="M-60 0 V-110 Q0 -170 60 -110 V0Z" fill="${OURO}"/><path d="M-40 -8 V-100 Q0 -140 40 -100 V-8Z" fill="#fff3c0"/><path d="M0 -104 V-34 M-22 -80 H22" stroke="#b5822a" stroke-width="9" stroke-linecap="round"/>`) + quem("moca", 330, 1285, 2.05, t, { pose: "ora", cara: "reza", ajoelha: 1, k: 1 }) + peitoAceso(330, 1285, 2.05, 0.85) + quem("avo", 860, 1290, 1.85, t, { dir: -1, pose: "ora", cara: "feliz", cima: 0.4 }));
  }, { tr: "funde", musica: "sereno" }),
  Q15(5, 5, "esse dá muito fruto,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, LARGO ? 850 : 830);
    return rua(c, t, "dia") + cam(c, clarao(420, 880, 560, 0.7) + quem("moca", 250, 1115, 2, t, { pose: "leva", cara: "riso", olhar: 0.7, k: 1 }) + peitoAceso(250, 1115, 2, 0.8) + g(320, 1130, 1, mesa(300)) + [150, 270, 390, 510].map((x, i) => g(x, 1104, 0.75, i % 2 ? prato(0.9) : cesto(vezes(3, (j) => g(-46 + j * 46, -44, 0.42, pao()))))).join("") + G14(t, [["menino", 660, 1245, 1.95, { dir: -1, pose: "oferece", cara: "riso", cima: 0.3 }], ["idoso", 830, 1230, 1.95, { dir: -1, pose: "peito", cara: "riso" }], ["menina2", 990, 1245, 1.9, { dir: -1, pose: "acena", cara: "riso", cima: 0.3 }]]));
  }, { tr: "luz", som: [[0.1, "passaros"]] }),
  Q15(5, 5, "porque sem mim nada podeis fazer.", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, LARGO ? 850 : 840), y = Math.abs(S(t * 2)) * 24;
    return mar(c, t, { ceu: "noite", atras: g(560, 1130 + S(t * 1.6) * 12, 1.55, barco(t, ap("pedro", -110, -20, 1.2, t, { pose: "puxa15", cara: "triste", olhar: 0.7, cima: -0.7 }) + ap("andre", 90, -20, 1.15, t, { pose: "puxa15", cara: "triste", olhar: 0.7, cima: -0.7 }), { semVela: 1 }), S(t * 1.6) * 2) + `<path d="M720 ${n1(960 - y)} Q900 ${n1(980 - y)} 980 1130 Q860 1180 740 1130 Q700 1040 720 ${n1(960 - y)}Z M740 ${n1(990 - y)} L930 1120 M790 ${n1(985 - y)} L760 1130 M860 ${n1(1000 - y)} L820 1140 M725 1050 H940" fill="none" stroke="#e9dcc0" stroke-width="7"/>` });
  }, { tr: "funde", som: [[0, "agua"]] }),
  Q15(6, 6, "Se alguém não permanecer em mim,", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, LARGO ? 850 : 830), x = lerp(560, 880, t / d);
    return vinhedo(c, t, "outono") + cam(c, clarao(220, 900, 420, 0.8) + J(210, 1235, 2.1, t, { pose: "leva", cara: "triste", olhar: 0.7 }) + P("homem", x, 1250, 2, t, { anda: "anda", dir: 1, pose: "maos", cara: "triste", cima: -0.6, olhar: 0.7 }));
  }, { tr: "luz", musica: "noite", som: [[0, "passos"]] }),
  Q15(6, 6, "será lançado fora como o ramo, e secará;", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, LARGO ? 940 : 940), u = ease(t / (d * 0.7));
    return chaoSeco(c, t, "tempestade") + cam(c, g(540, 1195, 1.9, galhoSeco(1)) + [[-200, -30], [-60, -70], [90, -40], [210, -60]].map(([x, y], i) => { const q = cl(u * 1.6 - i * 0.18); return op(1 - q, g(540 + x + 340 * q, 1195 + y - 120 * S(q * PI), 1.5, folhaUva(0.9, i % 2 ? "#b98a4a" : "#a57a3f", 40 * i + 260 * q))); }).join("")) + rajada(t, 9);
  }, { tr: "funde", som: [[0, "vento"]] }),
  Q15(6, 6, "depois o juntarão", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, LARGO ? 870 : 860);
    return vinhedo(c, t, "inverno", { ceu: "tarde" }) + cam(c, vezes(6, (i) => g(660 + (i % 2) * 40 - 20, 1235 - i * 34, 1.15, galhoSeco(1), (i % 2 ? 14 : -12) + i * 3)) + P("homem2", 300, 1245, 2.15, t, { pose: "carrega", cara: "triste", cima: -0.4, olhar: 0.7, mao: "" }) + g(370, 1040, 0.85, galhoSeco(1), S(t * 3) * 5));
  }, { tr: "funde" }),
  Q15(6, 6, "e o lançarão no fogo, e ali arderá.", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, LARGO ? 880 : 880);
    return campo(c, t, "noite", { semFlor: 1 }) + cam(c, clarao(540, 1040, 620, 0.9) + vezes(4, (i) => g(540 + (i % 2 ? 30 : -30), 1240 - i * 24, 1.2, galhoSeco(1), i % 2 ? 16 : -14)) + g(540, 1225, 2.2, fogueira(t))) + vezes(16, (i) => { const q = (t * 0.5 + sem(i)) % 1; return `<circle cx="${n1(540 + (sem(i + 3) - 0.5) * 420 + S(t * 3 + i) * 20)}" cy="${n1(1080 - 720 * q)}" r="${n1(6 * (1 - q) + 1)}" fill="#ffb03a" opacity="${n1(1 - q)}"/>`; });
  }, { som: [[0, "vento"]], pausa: 0.6 }),
  Q15(7, 7, "Se permanecerdes em mim,", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, LARGO ? 850 : 820);
    return campo(c, t, "madrugada", { luz: 0.8 }) + cam(c, clarao(540, 880, 700, 0.9) + J(540, 1210, 2.3, t, { pose: "acolhe", fala: 1, cara: "feliz", olhar: [[0, -0.5], [0.9, 0.5]], cima: -0.2 }) + G14(t, [["filipe", 60, 1200, 1.75], ["mateus", 1020, 1200, 1.75], ["joao", 270, 1245, 1.95, { pose: "ora", cara: "reza" }], ["pedro", 820, 1245, 1.95, { pose: "peito", cima: 0.3 }]]));
  }, { tr: "luz", musica: "caminho" }),
  Q15(7, 7, "e as minhas palavras permanecerem em vós,", (t, d) => {
    const c = zum(t, d, 1.03, 1.14, 540, LARGO ? 850 : 830);
    return casaDentro(c, t) + cam(c, clarao(540, 940, 560, 0.85) + G14(t, [["avo", 150, 1215, 1.95, { pose: "peito", cima: -0.1 }], ["pai", 360, 1235, 2.15, { pose: "maos", fala: 1, cima: -0.7, olhar: 0.7 }], ["mae", 880, 1225, 2.05, { pose: "peito", cima: -0.3 }], ["menina", 690, 1250, 2, { pose: "ora", cima: 0.1, cara: "riso" }]]) + g(500, 1120, 1.05, `<path d="M0 0 Q-60 -34 -130 -14 V70 Q-60 50 0 84 Q60 50 130 70 V-14 Q60 -34 0 0Z" fill="#fff8e6" stroke="#8a4a3a" stroke-width="9" stroke-linejoin="round"/><path d="M0 0 V84 M-104 10 Q-60 0 -24 18 M-104 32 Q-60 22 -24 40 M104 10 Q60 0 24 18 M104 32 Q60 22 24 40" stroke="#b9a07a" stroke-width="6" fill="none" stroke-linecap="round"/>`) + clarao(500, 1140, 240, 0.7));
  }, { tr: "luz" }),
  Q15(7, 7, "pedireis tudo o que quiserdes,", (t, d) => {
    const c = zum(t, d, 1.1, 1, 540, LARGO ? 860 : 840);
    return campo(c, t, "noite", { semFlor: 1, semArvore: 1 }) + cam(c, [[-300, 1120, 0.5], [40, 1150, 0.62], [420, 1130, 0.52], [760, 1160, 0.65], [1120, 1130, 0.55], [1420, 1160, 0.6]].map(([x, y, s], i) => casinha(x, y, s, 0.8 + 0.15 * S(t * 3 + i), 0)).join("")) + vezes(26, (i) => { const q = (t * 0.32 + sem(i)) % 1, x = LARGO ? -420 + sem(i + 2) * 1920 : 40 + sem(i + 2) * 1000; return clarao(x + S(t + i) * 20, 1020 - 900 * q, 34, 0.9 * S(q * PI)) + `<circle cx="${n1(x + S(t + i) * 20)}" cy="${n1(1020 - 900 * q)}" r="6" fill="#fff6c8" opacity="${n1(S(q * PI))}"/>`; });
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  Q15(7, 7, "e vos será feito.", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, LARGO ? 850 : 830), u = t / (d * 0.7);
    return deserto(c, t, "dia") + op(ease(u), cam(c, `<path d="M-900 1120 Q200 1090 900 1120 T2300 1116 V2400 H-900Z" fill="#7fbf62"/>`)) + clarao(540, 120, 900, 0.9) + chuva(t, 34, 0.45 * (1 - ease((t - 0.8) / 0.6))) + `<path d="M-200 980 A760 700 0 0 1 1280 980" fill="none" stroke="#ff9a8a" stroke-width="24" opacity="${n1(0.6 * ease((t - 0.6) / 0.6))}"/><path d="M-176 980 A736 676 0 0 1 1256 980" fill="none" stroke="#ffe07a" stroke-width="24" opacity="${n1(0.6 * ease((t - 0.6) / 0.6))}"/><path d="M-152 980 A712 652 0 0 1 1232 980" fill="none" stroke="#8ad0f0" stroke-width="24" opacity="${n1(0.6 * ease((t - 0.6) / 0.6))}"/>` + cam(c, vezes(24, (i) => { const q = pop(u, i * 0.03, 0.3); return q <= 0 ? "" : g(-420 + i * 84, 1180 + sem(i) * 80, (1 + sem(i + 3) * 0.6) * q, flor(t, i, ["#ff8fa6", "#fff1a0", "#fff", "#ffb06a", "#b9a2ff"][i % 5])); }) + G14(t, [["mae", 380, 1245, 2.05, { pose: "ora", cara: "riso", cima: 0.8 }], ["menino", 620, 1255, 2.05, { pose: "alegria", cara: "riso", cima: 0.8 }]]));
  }, { tr: "luz", som: [[0, "agua"]] }),
  Q15(8, 8, "Nisto é glorificado meu Pai:", (t, d) => {
    const u = ease(t / d), c = [540, LARGO ? 840 : 800, lerp(1.06, 1, u)];
    return vinhedo(c, t, "outono", { ceu: "ouro", luz: 1 }) + clarao(540, 260, 1300, 0.6 + 0.4 * u) + raios(540, 260, 1800, t, 38, 0.6 * u);
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  Q15(8, 8, "que deis muito fruto", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, LARGO ? 850 : 830);
    return vinhedo(c, t, "outono", { ceu: "dia" }) + cam(c, g(540, 1190, 1.35, videira15(t, "outono", { larg: 620, alto: 520 })) + G14(t, [["mulher2", 60, 1220, 1.85, { pose: "leva", cara: "riso", cima: 0.8 }], ["filipe", 330, 1240, 2, { pose: "colhe", cara: "riso", cima: 0.8 }], ["andre", 800, 1240, 2, { dir: -1, pose: "colhe", cara: "riso", cima: 0.8 }], ["homem2", 1020, 1220, 1.85, { dir: -1, cara: "riso", pose: "leva", cima: 0.8 }]]) + g(560, 1235, 1.3, cestoUva(t)) + g(190, 1262, 0.95, cestoUva(t)) + g(930, 1264, 0.95, cestoUva(t)));
  }, { tr: "luz", som: [[0.1, "passaros"]] }),
  Q15(8, 8, "e sejais meus discípulos.", (t, d) => {
    const c = [540, LARGO ? 850 : 820, 1.04], x = lerp(720, 880, t / d);
    return vinhedo([540 + t * 40, c[1], 1.04], t, "verao") + cam(c, clarao(x, 880, 460, 0.8) + ["mateus", "tiago", "joao", "pedro"].map((n, i) => ap(n, x - 60 - 205 * (4 - i), 1235 + (i % 2) * 22, 1.95, t, { anda: "anda", cara: "riso", olhar: 0.6, pose: i % 2 ? "peito" : "leva", mao: i % 2 ? "" : g(4, 20, 0.5, cestoUva(t)) })).join("") + J(x, 1240, 2.2, t, { anda: "anda", pose: "leva", cara: "riso", olhar: -0.4 }));
  }, { som: [[0, "passos"]], pausa: 0.5 }),
];
