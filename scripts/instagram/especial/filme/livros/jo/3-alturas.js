// inclui: 3-pecas.js
const CEUMONTE = (c, t, n, luz) => cam(c, ceu(n), 0.08) + (luz ? clarao(...luz) : "");
const LEV = ["mulher", "homem", "menino", "idosa", "homem2", "menina2"];
const planos = [
  V3(1, 13, "Ninguém subiu ao céu,", (t, d) => {
    const c = chaves(t, [[0, 540, 900, 1.1], [d, 540, 740, 1]]), q = (i) => Math.abs(S(t * 3 + i * 1.4));
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 160, 1100), 0.2) + cam(c, `<path d="M-1200 1330 Q-300 1240 160 1090 Q420 960 540 930 Q660 960 920 1090 Q1400 1240 2300 1330 V2500 H-1200Z" fill="#46518c"/><path d="M540 930 Q660 960 920 1090 Q1400 1240 2300 1330 V2500 H700Z" fill="#000" opacity=".12"/>` + P("homem2", 540, 940 - 60 * q(0), 1.75, t, { pose: "apontaAlto", cara: "surpresa", cima: 1 }) + [["menino", 250, 1100], ["mulher", 860, 1100], ["idoso", 20, 1200], ["homem", 1110, 1200]].map(([n, x, y], i) => P(n, x, y - (i % 3 ? 0 : 26 * q(i)), n === "menino" ? 1.9 : 1.7, t, { dir: x < 540 ? 1 : -1, pose: i % 2 ? "queixo" : "procura", cara: "surpresa", cima: 0.9, olhar: 0.3, k: i * 2 })).join(""));
  }, { tr: "desliza", som: [[0.3, "vento"]] }),
  V3(1, 13, "a não ser aquele que desceu do céu:", (t, d) => {
    const u = ease(t / (d * 0.8)), c = [540, lerp(700, 790, u), 1.02], y = lerp(120, 800, u);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 130, 1000), 0.15) + cam(c, vezes(11, (i) => g(-640 + i * 230, 1090 - (i % 2) * 16, 0.95, casa(210, 190 + (i % 3) * 50, i % 2 ? "#6b6fa3" : "#565b94", { luz: i % 3 ? 0 : 0.8 }))) + `<rect x="-1300" y="1088" width="3700" height="1500" fill="#3a437c"/>`) + feixe(540, -300, 540, y + 60, 40, 120, 0.75) + cam(c, `<path d="M390 1090 V900 L540 800 L690 900 V1090Z" fill="#8d7fae"/><path d="M360 912 L540 784 L720 912" stroke="#a5735a" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M470 1090 V990 Q540 920 610 990 V1090Z" fill="#ffe2a0" opacity="${n1(0.35 + 0.65 * u)}"/>`) + luzViva(540, y, 54, t) + clarao(540, 940, 620 * u, 0.7);
  }, { som: [[0.3, "coro"]] }),
  V3(1, 13, "o Filho do Homem, que está no céu.", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 700, 1100, 1) + raios(540, 740, 1300, t, 30, 0.6) + cam(c, vezes(5, (i) => nuvem(-420 + i * 420 + S(t * 0.6 + i) * 20, 1090 + (i % 2) * 40, 2, 0.95, "#fff6e0"))) + cam(c, J3(540, 1160, 2.7, t, { pose: "abre", cara: "feliz", olhar: 0 }) + vezes(4, (i) => nuvem(-200 + i * 400 + S(t * 0.8 + i) * 24, 1210, 2, 1, "#fffaf0")));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V3(2, 14, "E assim como Moisés levantou a serpente no deserto,", (t, d) => {
    const u = ease((t - 0.2) / 1.1), c = chaves(t, [[0, 440, 850, 1.1], [d, 540, 770, 0.98]]);
    return deserto(c, t, "tarde", ["#c98a6a", "#d99a62", "#e8b878"]) + clarao(620, 480, 620 * u, 0.9) + cam(c, vezes(4, (i) => g([-330, -60, 1130, 1390][i], 1130, 1.1, `<path d="M-130 0 L0 -190 L130 0Z" fill="${i % 2 ? "#a5684a" : "#c9a27a"}"/><path d="M-26 0 L0 -110 L26 0Z" fill="#5a3a2a"/>`)) + `<g transform="translate(610 1190) rotate(${n1(62 * (1 - u))}) scale(1.12)">${serpente(t)}</g>` + moises3(310, 1220, 2.35, t, { pose: [[0, "carrega"], [0.5, "estende"]], cara: "serio", olhar: 0.6, cima: 0.5 }) + [["mulher", 960, 0], ["homem", 1180, 1], ["menino", 30, 2], ["idosa", -190, 3]].map(([n, x, i]) => P(n, x, 1250, n === "menino" ? 2.1 : 1.95, t, { dir: x > 620 ? -1 : 1, ajoelha: i === 1 ? [[0, 1], [1.4, 1], [2, 0]] : 0, pose: [[0, "peito"], [1.3, "ora"]], cara: [[0, "triste"], [1.3, "surpresa"], [2, "riso"]], cima: 0.7, olhar: 0.6, k: i * 3 })).join(""));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "vento"], [1, "batida"]] }),
  V3(2, 14, "assim é preciso que o Filho do Homem seja levantado,", (t, d) => {
    const u = ease(t / 0.9), v = ease((t - 0.6) / 1), c = [560, 770, lerp(0.98, 1.05, t / d)];
    return deserto(c, t, "tarde", ["#c98a6a", "#d99a62", "#e8b878"]) + op(v, cam(c, ceu("ouro"), 0.08)) + op(v, cam(c, monte(1060, 40, 1.4, "#8a5a5a") + monte(1150, 24, 3, "#6b4450"))) + clarao(610, 640, 900, 0.95) + raios(620, 640, 1100 * v, t, 26, 0.45) + cam(c, op(1 - u, g(610, 1190, 1.12, serpente(t))) + op(u, crucificado(610, 1190, 1.12, t, { cabeca: 8 }))) + op(v, cam(c, vultoM(P("mulher", 250, 1230, 1.7, t, { pose: "ora", cima: 0.6 })) + vultoM(P("homem", 970, 1230, 1.7, t, { dir: -1, pose: "ora", cima: 0.6 }))));
  }, { som: [[0.6, "coro"]] }),
  V3(3, 15, "para que todo aquele que nele crê não pereça,", (t, d) => {
    const u = ease((t - 0.5) / (d * 0.6)), c = [540, 790, 1.02], y = lerp(1330, 1175, u);
    return cam(c, ceu("breu"), 0.08) + clarao(300, 500, 900, 0.8) + cam(c, `<path d="M-1300 1130 H540 L600 1220 L560 2500 H-1300Z" fill="#5a5470"/><path d="M-1300 1130 H540 L548 1150 H-1300Z" fill="#8d86a8"/><path d="M1010 1220 L1070 1130 H2400 V2500 H1050Z" fill="#4a4562"/><rect x="560" y="1230" width="490" height="1300" fill="#17142a"/>` + P("homem2", 770, y + 40, 2.05, t, { dir: -1, pose: "ergue", cara: [[0, "triste"], [d * 0.55, "riso"]], cima: 0.6, olhar: 0.6 }) + `<path d="M556 1290 Q800 1250 1056 1290 V2500 H556Z" fill="#17142a" opacity=".9"/>` + clarao(330, 860, 560, 0.9) + J3(330, 1145, 2.4, t, { pose: "segue3", inclina: 8, tomba: 7, cima: -0.3, olhar: 0.7 }) + P("mulher2", 40, 1145, 1.95, t, { pose: "ora", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "sombra"], [1, "coro"]] }),
  V3(3, 15, "mas tenha a vida eterna.", (t, d) => {
    const u = ease(t / (d * 0.8)), c = [540, 780, lerp(1.08, 1, t / d)];
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + clarao(540, lerp(1050, 560, u), 1100, 1) + raios(540, lerp(1050, 560, u), 1300 * u, t, 30, 0.6) + `<circle cx="540" cy="${n1(lerp(1160, 560, u))}" r="120" fill="#fffbe0"/>` + cam(c, monte(1040, 40, 1, "#a8c46a") + monte(1130, 22, 2.6, "#8fbf6b") + vezes(16, (i) => { const p = pop(t, 0.05 + ((i * 5) % 16) * 0.08, 0.5); return g(-420 + i * 128, 1190 + (i % 3) * 46, 2.1 * p, flor(t, i, ["#fff", "#ff9bb0", "#ffd35c", "#b9a2ff"][i % 4])); }) + g(300, 900, 1.6 * u, borboleta(t, "#ff8a5c")) + g(800, 830, 1.4 * u, borboleta(t + 1, "#ffb0c0")));
  }, { tr: "luz", som: [[0.2, "coro"], [1, "passaros"]] }),
  V3(4, 16, "Porque Deus amou tanto o mundo", (t, d) => {
    const u = ease(t / (d * 0.7));
    return ceu("noite") + estrelas(t, 180, 1200) + clarao(540, 130, 700 + 500 * u, 1) + raios(540, 60, 1500 * u, t, 34, 0.55) + feixe(540, -260, 540, 900, 160, 520, 0.7 * u) + mundo(540, 775, lerp(140, 172, u), t, { s: 0.97 }) + (t > d * 0.45 ? coracao(540, 790, 1.7 * pop(t, d * 0.45, 0.5), t) : "");
  }, { tr: "luz", musica: "gloria", larga: [540, 740, 0.92], som: [[0.2, "coro"]] }),
  V3(4, 16, "que lhe deu o seu Filho unigênito,", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 850, 1.14]]);
    return estabulo(c, t) + clarao(540, 900, 760, 1) + feixe(540, -200, 540, 1040, 40, 260, 0.65) + cam(c, P("maria", 230, 1205, 2.2, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.6, cima: -0.6 }) + P("jose", 860, 1205, 2.2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6, cima: -0.7 }) + g(540, 1180, 1.5, cocho(t)));
  }, { som: [[0.4, "coro"]] }),
  V3(5, 16, "para que todo aquele que nele crê não pereça,", (t, d) => {
    const u = ease(t / (d * 0.7)), c = [540, 790, lerp(1.06, 1, t / d)], l = [["mulher2", -250], ["homem", -30], ["menina", 190], ["idoso", 850], ["mulher", 1080], ["menino2", 1290]];
    return cam(c, ceu("tempestade"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + clarao(540, 820, 400 + 700 * u, 1) + raios(540, 820, 1100 * u, t, 26, 0.5) + cam(c, monte(1120, 24, 1, "#7f8a6a") + monte(1160, 14, 2.5, "#93a06e") + l.map(([n, x], i) => P(n, lerp(x + (x < 540 ? -260 : 260), x, u), 1215 + (i % 2) * 40, TIPOS[n].crianca ? 2.2 : 2, t, { dir: x < 540 ? 1 : -1, anda: u < 0.9 ? "corre" : 0, pose: u < 0.9 ? 0 : "alegria", cara: [[0, "triste"], [d * 0.45, "riso"]], olhar: 0.7, k: i * 2 })).join("") + J3(540, 1225, 2.5, t, { pose: "peito", cara: "feliz", olhar: [[0, -0.5], [d * 0.5, 0.5]] })) + op(0.7 * (1 - u), chuva(t));
  }, { tr: "funde", som: [[0.1, "trovao"], [1, "coro"]] }),
  V3(5, 16, "mas tenha a vida eterna.", (t, d) => {
    const c = [540, 780, lerp(1, 1.06, t / d)];
    return cam(c, ceu("ouro"), 0.08) + clarao(540, 600, 1200, 1) + raios(540, 640, 1300, t, 30, 0.55) + cam(c, chaoLuz() + g(-260, 1130, 1.3, arvore(t)) + g(1340, 1130, 1.3, arvore(t, 2)) + [["menino", 200], ["mulher", 0], ["homem2", 1090], ["menina2", 880]].map(([n, x], i) => P(n, x, 1220 - 34 * Math.abs(S(t * 4 + i)), TIPOS[n].crianca ? 2.4 : 2.05, t, { dir: x < 540 ? 1 : -1, pose: "alegria", cara: "riso", olhar: 0.6, k: i * 3 })).join("") + J3(540, 1225, 2.6, t, { pose: "ergue", cara: "riso", olhar: [[0, -0.5], [1, 0.5]] }) + vezes(9, (i) => g(-380 + i * 220, 1270 + (i % 2) * 30, 1.6, flor(t, i, ["#fff", "#ff9bb0", "#b9a2ff"][i % 3])))) + bando(200 + t * 130, 380, t, 5, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"], [0.9, "risada"]] }),
  V3(6, 17, "Porque Deus não enviou o seu Filho ao mundo", (t, d) => {
    const x = lerp(230, 560, t / d), c = [540, 790, 1.02];
    return vila(c, t, "madrugada") + clarao(lerp(200, 560, t / d), 840, 800, 1) + raios(lerp(200, 560, t / d), 840, 900, t, 22, 0.4) + cam(c, [["idoso", 900, 0], ["mulher", 1130, 1], ["menino", 1330, 2], ["homem", -190, 3]].map(([n, px, i]) => P(n, px, 1215, n === "menino" ? 2.2 : 2, t, { dir: px > 560 ? -1 : 1, pose: ["queixo", "peito", "peito", "maos"][i], cara: "surpresa", olhar: 0.6, k: i * 3 })).join("") + J3(x, 1235, 2.4, t, { anda: "anda", cara: "feliz", olhar: 0.5 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1.1, "passos"]] }),
  V3(6, 17, "para condenar o mundo,", (t, d) => {
    const c = [540, 800, lerp(1, 1.1, t / d)];
    return vila(c, t, "madrugada") + clarao(330, 850, 620, 0.9) + cam(c, J3(310, 1220, 2.4, t, { pose: [[0, "maos"], [0.5, "peito"]], cara: "feliz", olhar: 0.6, cima: -0.4, inclina: 6 }) + P("homem2", 780, 1235, 2.2, t, { dir: -1, ajoelha: 1, pose: [[0, "tapa3"], [1.1, "peito"]], cara: [[0, "triste"], [1.1, "surpresa"]], olhar: 0.7, cima: [[0, -0.5], [1.2, 0.6]], inclina: 8 }) + P("mulher2", 1100, 1210, 2, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.6 }) + P("menino2", -120, 1240, 2.1, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { som: [[0.2, "sombra"]] }),
  V3(6, 17, "mas para que o mundo seja salvo por ele.", (t, d) => {
    const u = ease((t - 0.2) / 0.9), c = [540, 790, lerp(1.1, 1, t / d)];
    return vila(c, t, "ouro") + clarao(500, 840, 600 + 500 * u, 1) + raios(500, 840, 1000 * u, t, 24, 0.5) + cam(c, J3(330, 1220, 2.45, t, { pose: "leva", cara: "riso", olhar: 0.7 }) + P("homem2", 760, 1230, 2.2, t, { dir: -1, ajoelha: [[0, 1], [0.2, 1], [1, 0]], pose: [[0, "peito"], [0.9, "alegria"]], cara: "riso", olhar: 0.7, cima: 0.4 }) + P("mulher2", 1060, 1210, 2.05, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }) + P("menino2", -10, 1240 - 40 * Math.abs(S(t * 5)), 2.2, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + P("idosa", 1300, 1220, 1.95, t, { dir: -1, pose: "ora", cara: "riso" }) + P("homem", -240, 1220, 2, t, { pose: "ergue", cara: "riso" }));
  }, { tr: "luz", som: [[0.3, "coro"], [1.1, "risada"]] }),
  V3(7, 18, "Quem nele crê não é condenado;", (t, d) => {
    const q = t - 0.75, c = [540, 790, lerp(1.04, 1.12, t / d)];
    return ret("#3a3552") + cam(c, `<rect x="-900" y="-300" width="2900" height="1450" fill="#565078"/>${vezes(40, (i) => `<rect x="${-880 + (i % 8) * 360 + (Math.floor(i / 8) % 2) * 170}" y="${120 + Math.floor(i / 8) * 200}" width="320" height="170" rx="16" fill="#fff" opacity=".045"/>`)}<rect x="-900" y="1140" width="2900" height="1500" fill="#403a5c"/><path d="M650 1140 V560 Q650 400 820 400 Q990 400 990 560 V1140Z" fill="#fff3c4"/>`) + clarao(820, 800, 900, 1) + feixe(820, 700, 400, 1240, 90, 420, 0.7) + cam(c, J3(820, 1175, 2.2, t, { dir: -1, pose: "segue3", cara: "feliz", olhar: 0.6 }) + P("mulher", 320, 1235, 2.35, t, { pose: [[0, "peito"], [0.8, "alegria"]], cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.7, cima: 0.2 }) + (q < 0 ? `<path d="M240 1010 q80 50 160 0" stroke="#8d8a9e" stroke-width="18" stroke-dasharray="20 9" fill="none"/>` : [-1, 1].map((l) => `<path d="M${n1(320 + l * (90 + 120 * Math.min(q, 0.5)))} ${n1(Math.min(1250, 1020 + 900 * q * q))} q${l * 40} 26 ${l * 80} 0" stroke="#8d8a9e" stroke-width="18" stroke-dasharray="20 9" fill="none"/>`).join("")));
  }, { tr: "funde", som: [[0.75, "estouro"], [1, "coro"]] }),
  V3(7, 18, "mas quem não crê já está condenado,", (t, d) => {
    const x = lerp(560, 860, t / d), c = [540, 790, 1.02];
    return cam(c, ceu("madrugada"), 0.08) + clarao(-60, 820, 1000, 1) + raios(-60, 820, 900, t, 20, 0.35) + cam(c, monte(1110, 24, 1, "#7a6a86") + monte(1160, 14, 2, "#6a5c78")) + `<linearGradient id="brk3" x1="0" x2="1" y1="0" y2="0"><stop offset=".3" stop-color="#0d0b1c" stop-opacity="0"/><stop offset=".85" stop-color="#0d0b1c" stop-opacity=".88"/></linearGradient><rect x="-484" y="-200" width="2048" height="2400" fill="url(#brk3)"/>` + cam(c, `<path d="M${n1(x - 40)} 1235 L${n1(x + 60)} 1235 L${n1(x + 900)} 1330 L${n1(x + 560)} 1350Z" fill="#05040f" opacity=".6"/>` + P("homem", x, 1230, 2.3, t, { anda: "anda", pose: "cruzados", cara: "serio", olhar: 0.5, cima: -0.4, tomba: 4 }));
  }, { tr: "desliza", musica: "tenso", som: [[0.2, "passos"], [0.9, "sombra"]] }),
  V3(7, 18, "porque não crê no nome do Filho unigênito de Deus.", (t, d) => {
    const c = chaves(t, [[0, 480, 790, 1.02], [d, 560, 790, 1.08]]);
    return cam(c, ceu("madrugada"), 0.08) + clarao(300, 820, 900, 1) + raios(300, 820, 900, t, 22, 0.4) + cam(c, monte(1110, 24, 1, "#8a7a96") + monte(1160, 14, 2, "#75688a") + J3(310, 1225, 2.4, t, { pose: [[0, "maos"], [0.6, "segue3"]], cara: "triste", olhar: 0.7 }) + P("homem", lerp(760, 830, t / d), 1230, 2.25, t, { dir: 1, pose: "cruzados", cara: [[0, "serio"], [d * 0.7, "triste"]], olhar: [[0, 0.5], [d * 0.6, 0.5], [d * 0.8, -0.4]], cima: -0.2 }) + P("menina", 60, 1255, 2.3, t, { pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.7 }));
  }, { som: [[0.4, "vento"]] }),
  V3(8, 19, "E a causa desta condenação é esta:", (t, d) => {
    const c = chaves(t, [[0, 520, 790, 1.1], [d, 550, 790, 1.02]]);
    return terraco(c, t) + cam(c, sentados(t, { fala: 1, pose: "conta3", cara: "feliz", olhar: 0.7 }, { pose: "queixo", cara: "serio", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V3(8, 19, "a luz veio ao mundo,", (t, d) => {
    const u = ease(t / d), x = lerp(-60, 620, u), c = [540, 790, 1];
    return cam(c, ceu("breu"), 0.08) + cam(c, estrelas(t, 60, 800), 0.1) + op(u * 0.8, cam(c, ceu("madrugada"), 0.08)) + cam(c, monte(980, 60, 0.4, "#2a2f5a"), 0.4) + cam(c, vezes(9, (i) => g(-560 + i * 270, 1130, 1, casa(220, 190 + (i % 3) * 60, i % 2 ? "#3a3f6c" : "#474b7c", { luz: cl((x + 200 - (-560 + i * 270)) / 200) }))) + `<rect x="-1300" y="1125" width="3700" height="1500" fill="#2c3260"/>`) + clarao(x, 860, 760, 1) + raios(x, 860, 900, t, 24, 0.55) + cam(c, J3(x, 1225, 2.4, t, { anda: "anda", cara: "feliz", olhar: 0.4 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V3(9, 19, "e os homens amaram mais as trevas do que a luz,", (t, d) => {
    const c = [540, 790, lerp(1, 1.06, t / d)], q = (i) => ease((t - 0.3 - i * 0.35) / 0.9);
    return cam(c, ceu("madrugada"), 0.08) + clarao(0, 820, 900, 1) + raios(-40, 820, 900, t, 20, 0.35) + cam(c, monte(1120, 20, 1, "#6a6488") + `<path d="M520 1230 Q500 560 860 420 Q1200 330 2300 380 V2500 H520Z" fill="#4a4466"/><path d="M640 1230 Q630 700 900 600 Q1240 520 1500 760 Q1560 960 1540 1230Z" fill="#0f0c1e"/>` + [["homem", 180, 760, 1], ["mulher2", 0, 950, 2], ["homem2", 380, 1140, 0]].map(([n, a, b, i]) => { const u = q(i); return op(1, P(n, lerp(a, b, u), 1235 + (i % 2) * 26, 2.05, t, { anda: u > 0 && u < 0.97 ? "anda" : 0, pose: u > 0.05 && u < 0.97 ? 0 : i === 1 ? "cruzados" : "tapa3", cara: u > 0.9 ? "dorme" : "serio", olhar: 0.5, k: i * 3 })); }).join("") + op(0.5, `<path d="M640 1300 V1230 Q630 700 900 600 Q1240 520 1500 760 Q1560 960 1540 1300Z" fill="#0f0c1e"/>`));
  }, { tr: "funde", som: [[0.3, "passos"], [1.2, "sombra"]] }),
  V3(9, 19, "porque as suas obras eram más.", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return vila(c, t, "noite") + sombraM("#5a5fa0", 0.5) + cam(c, P("homem", 370, 1225, 2.35, t, { pose: "esconde3", cara: "serio", olhar: [[0, 0.8], [0.7, -0.8], [1.4, 0.8]], cima: 0.1 }) + g(208, 1225, 1.35, saco3 + vezes(4, (i) => `<ellipse cx="${-34 + i * 24}" cy="${-104 - (i % 2) * 12}" rx="17" ry="13" fill="${OURO}" stroke="#a5651f" stroke-width="4"/>`)) + P("homem2", 790, 1235, 2.25, t, { dir: -1, pose: "cochicha", cara: "serio", olhar: 0.6, fala: 1 }) + P("idoso", 1200, 1215, 2, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.2, cima: -0.5 }));
  }, { som: [[0.2, "sombra"], [0.9, "passos"]] }),
  V3(10, 20, "Pois todo aquele que faz o mal odeia a luz", (t, d) => {
    const c = [540, 790, lerp(1, 1.08, t / d)], u = ease(t / 0.8);
    return cam(c, ceu("noite"), 0.08) + cam(c, `<rect x="-1300" y="300" width="3700" height="900" fill="#3b3862"/>${vezes(40, (i) => `<rect x="${-1290 + (i % 10) * 370 + (Math.floor(i / 10) % 2) * 180}" y="${340 + Math.floor(i / 10) * 200}" width="330" height="170" rx="14" fill="#fff" opacity=".04"/>`)}<rect x="-1300" y="1140" width="3700" height="1500" fill="#2a2748"/>`) + clarao(40, 700, 1000 * u, 1) + feixe(-100, 640, 760, 1100, 40, 300, 0.6 * u) + cam(c, g(120, 700, 1.7, lanterna(t)) + P("homem", 640, 1230, 2.5, t, { dir: 1, pose: [[0, "maos"], [0.4, "tapa3"]], cara: [[0, "surpresa"], [0.4, "bravo"]], olhar: 0.6, tomba: 8 * u, inclina: 7 * u }));
  }, { tr: "funde", som: [[0.3, "estouro"], [0.8, "sombra"]] }),
  V3(10, 20, "e não se aproxima da luz,", (t, d) => {
    const x = lerp(500, 820, ease(t / d)), c = [540, 790, 1.02];
    return vila(c, t, "noite") + clarao(60, 860, 760, 1) + cam(c, g(60, 640, 1.6, lanterna(t)) + `<path d="M60 380 V640" stroke="#6b4426" stroke-width="10"/>` + `<path d="M${n1(x + 10)} 1236 L${n1(x + 700)} 1300 L${n1(x + 620)} 1340Z" fill="#05040f" opacity=".5"/>` + P("homem", x, 1230, 2.35, t, { dir: -1, anda: "anda", pose: "pare", cara: "serio", olhar: 0.6, tomba: -6 })) + `<linearGradient id="brk4" x1="0" x2="1" y1="0" y2="0"><stop offset=".55" stop-color="#0d0b1c" stop-opacity="0"/><stop offset="1" stop-color="#0d0b1c" stop-opacity=".85"/></linearGradient><rect x="-484" y="-200" width="2048" height="2400" fill="url(#brk4)"/>`;
  }, { som: [[0.2, "passos"], [0.9, "passos"]] }),
  V3(10, 20, "para que as suas obras não sejam reprovadas.", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.1, t / d)];
    return casaDentro(c, t, { noite: 1 }) + sombraM("#6a6aa0", 0.35) + cam(c, luzVela(210, 540, 480, t) + P("homem", 400, 1215, 2.35, t, { pose: "varre3", cara: "serio", olhar: [[0, 0.6], [1, -0.7], [1.6, 0.6]], cima: -0.4 }) + `<path d="M${n1(500 + S(t * 9) * 50)} 860 L${n1(600 + S(t * 9) * 60)} 1190" stroke="#8a5a34" stroke-width="16" stroke-linecap="round"/>` + g(600 + S(t * 9) * 60, 1190, 1, `<path d="M-14 -20 H14 L46 50 H-46Z" fill="#d9b060"/><path d="M-24 0 L-34 48 M0 0 V48 M24 0 L34 48" stroke="#a87f3a" stroke-width="5"/>`) + vezes(6, (i) => { const v = (t * 1.1 + i / 6) % 1; return `<circle cx="${n1(660 + v * 150)}" cy="${n1(1225 - S(v * PI) * 40)}" r="${n1(15 - 6 * v)}" fill="#8d7f86" opacity="${n1(1 - v * 0.6)}"/>`; }) + `<path d="M760 1262 Q800 1150 900 1190 Q1080 1130 1190 1200 L1240 1262Z" fill="#a5483c"/><path d="M770 1254 Q800 1166 900 1204 Q1080 1146 1180 1210" stroke="#e8b04a" stroke-width="9" fill="none"/>` + g(980, 1160, 1.3, `<path d="M-60 6 Q-70 -50 -20 -70 L30 -58 Q74 -30 60 6Z" fill="#c9784a"/><path d="M-20 -70 L-4 -40 L10 -64" fill="#8f4a26"/>`) + P("menino", 1280, 1235, 2.2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", larga: [540, 900, 0.88], som: [[0.2, "vento"], [1, "vento"]] }),
  V3(11, 21, "Mas quem pratica a verdade se aproxima da luz,", (t, d) => {
    const x = lerp(80, 390, t / d), c = [540, 790, 1.02];
    return colinas(c, t, "madrugada") + clarao(1000, 640, 1100, 1) + raios(1000, 700, 1200, t, 26, 0.55) + cam(c, P("menina2", x - 210, 1250, 2.2, t, { anda: "anda", cara: "riso", olhar: 0.5, cima: 0.4 }) + P("mulher", x, 1225, 2.3, t, { anda: "anda", pose: "peito", cara: "riso", olhar: 0.6, cima: 0.3 }) + P("idoso", x - 420, 1220, 2.05, t, { anda: "anda", cara: "feliz", olhar: 0.6, k: 4 }) + J3(860, 1215, 2.4, t, { dir: -1, pose: [[0, "maos"], [0.8, "segue3"]], cara: "riso", olhar: 0.6 }));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "passos"], [0.8, "coro"]] }),
  V3(11, 21, "para que as suas obras se manifestem,", (t, d) => {
    const u = ease(t / (d * 0.6)), c = [540, 790, lerp(1.08, 1, t / d)];
    return vila(c, t, "ouro") + clarao(520, 860, 400 + 600 * u, 1) + raios(520, 860, 900 * u, t, 22, 0.4) + cam(c, P("mulher", 330, 1225, 2.3, t, { pose: "oferece", cara: "riso", olhar: 0.7, mao: g(20, -10, 0.8, pao()) }) + P("idoso", 760, 1225, 2.15, t, { dir: -1, pose: [[0, "peito"], [0.8, "ora"]], cara: [[0, "surpresa"], [0.6, "riso"]], olhar: 0.7 }) + P("menina2", 80, 1255, 2.2, t, { pose: "carrega", cara: "riso", olhar: 0.7, mao: g(-30, 0, 0.7, cesto()) }) + P("menino", 1010, 1250, 2.2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }) + P("homem2", 1260, 1215, 2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + P("idosa", -190, 1220, 2, t, { pose: "ora", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  V3(11, 21, "porque são feitas em Deus.”", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.12], [d, 540, 780, 1]]);
    return terraco(c, t, "madrugada") + clarao(540, 700, 900 * ease(t / d) + 200, 1) + raios(540, 760, 1000 * ease(t / d), t, 26, 0.4) + cam(c, J3(330, 1215, 2.4, t, { pose: [[0, "conta3"], [d * 0.6, "peito"]], fala: [[0, 1], [d * 0.75, 0]], cara: "feliz", olhar: 0.7 }) + nico(770, 1215, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.9, "peito"]], cara: "feliz", olhar: 0.7, cima: 0.1 }));
  }, { tr: "luz", larga: [540, 790, 0.94], som: [[0.4, "passaros"], [1, "coro"]] }),
];
