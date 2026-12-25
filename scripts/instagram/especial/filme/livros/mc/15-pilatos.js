// inclui: 15-pecas.js
POSES.alca = () => ({ d: [86, -262], e: [-60, -110] });
const rolinho = (x, y, s, r = 0) => g(x, y, s, `<rect x="-70" y="-17" width="140" height="34" rx="8" fill="#f8ecc9"/><path d="M-40 -17 V17" stroke="#b5533f" stroke-width="9"/><rect x="-86" y="-12" width="20" height="24" rx="7" fill="#c9a062"/><rect x="66" y="-12" width="20" height="24" rx="7" fill="#c9a062"/>`, r);
const conselho = (c, t, dentro) => casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 700, 760, 0.6) + [[-120, 470], [330, 380], [760, 380], [1210, 470]].map(([x, y]) => lustre(x, y, t, 1)).join("") + dentro);
const curado = (t, i) => [
  P("jesus", 700, 1210, 2.4, t, { dir: -1, pose: [[0, "peito"], [0.3, "leva"]], cara: "feliz", olhar: 0.7, cima: -0.3 }) + P("leproso", 330, 1240, 2.1, t, { ajoelha: 1, pose: "ora", cara: [[0, "triste"], [0.7, "riso"]], olhar: 0.7, cima: 0.6 }),
  P("jesus", 540, 1200, 2.4, t, { pose: "abre", cara: "feliz" }) + P("menina", 240, 1240, 2.3, t, { pose: "abraca", cara: "riso", olhar: 0.7, cima: 0.5, k: 2 }) + P("menino2", 850, 1240, 2.3, t, { dir: -1, pose: "abraca", cara: "riso", olhar: 0.7, cima: 0.5, k: 5 }),
][i];

const planos = [
  V15("1a", "Logo de manhã,", (t, d) => {
    const u = t / d, c = [540, lerp(800, 730, u), lerp(1.12, 1, u)];
    return cam(c, ceu("madrugada"), 0.08) + op(1 - u, cam(c, estrelas(t, 30, 600), 0.1)) + cam(c, clarao(820, lerp(960, 860, u), 760, 1), 0.3) + cam(c, nuvens15(t, "#e8b4b4", 0.7), 0.2) + cam(c, monte(960, 50, 1, "#9a7f9c"), 0.4) + cam(c, g(480, 1060, 1.05, cidade15("#c79fa4", "#a5808e", 1 - u)), 0.65) + cam(c, `<path d="M-1200 1120 Q540 1070 2300 1130 V2400 H-1200Z" fill="#6f5a68"/>` + [[-330, 1.3], [80, 1.05], [1020, 1.15], [1400, 1.4]].map(([x, s], i) => g(x, 1150, s, oliveira15(t, i, ["#74806f", "#8b9180", "#a8a791"]))).join("")) + bando(200 + 380 * u, 420, t, 5, "#6a4a5a");
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V15("1a", "os chefes dos sacerdotes reuniram-se em conselho", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.14], [d, 540, 780, 1]]), e = (q) => sai((t - q) / 1.1);
    return conselho(c, t, [[1, 120, 1180, 1, 0.1], [3, 960, 1180, -1, 0.35], [0, 540, 1200, 1, 0]].map(([i, x, y, l, q]) => { const u = i ? e(q) : 1, px = x - l * 520 * (1 - u); return chefe(i, px, y, i ? 2 : 2.2, t, { dir: l, anda: u < 0.96 ? "anda" : 0, pose: i ? (u < 0.96 ? undefined : "maos") : [[0, "cruzados"], [1.2, "abre"]], olhar: i ? 0.6 : 0 }); }).join(""));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  V15("1a", "com os anciãos, os escribas e todo o conselho.", (t, d) => {
    const c = [lerp(320, 780, ease(t / d)), 790, 1.12];
    return conselho(c, t, [[-60, 2], [150, 4], [360, 1], [580, 0], [790, 3], [1000, 2], [1210, 4]].map(([x, i], j) => chefe(i, x, 1070 + (j % 2) * 14, 1.7, t, { k: j * 1.4, dir: x > 580 ? -1 : 1, pose: ["queixo", "maos", "cochicha", "cruzados"][j % 4], olhar: j % 2 ? 0.7 : -0.4 })).join("") + `<rect x="-900" y="1085" width="2900" height="70" rx="14" fill="#6b4426"/>` + [100, 420, 700, 1020].map((x, i) => rolinho(x, 1070, 0.9, i % 2 ? 6 : -5)).join("") + g(860, 1084, 1.1, vela15(t)) + g(240, 1084, 1.1, vela15(t + 1)));
  }, { som: [[0.6, "sombra"]] }),
  V15("1b", "Mandaram amarrar Jesus,", (t, d) => {
    const u = ease((t - 0.3) / (d * 0.55)), c = [540, 760, lerp(1, 1.08, t / d)];
    return ret("#f3ebdd") + cam(c, `<path d="M-1200 -900 H400 Q330 700 430 2700 H-1200Z" fill="#b5332f"/><path d="M400 -900 Q330 700 430 2700 H350 Q250 700 320 -900Z" fill="#8f2624" opacity=".55"/><path d="M640 -900 Q610 700 660 2700 M900 -900 Q860 800 940 2700" stroke="#dccfba" stroke-width="16" fill="none"/><path d="M-900 -900 Q-700 700 -820 2700 M-300 -900 Q-180 800 -260 2700" stroke="#8f2624" stroke-width="16" fill="none" opacity=".6"/><path d="M-60 380 Q180 640 455 800" stroke="#9c2a28" stroke-width="250" stroke-linecap="round" fill="none"/><path d="M-60 372 Q180 624 440 780" stroke="#c23f39" stroke-width="214" stroke-linecap="round" fill="none"/><path d="M1140 380 Q900 640 625 800" stroke="#d9cdb8" stroke-width="250" stroke-linecap="round" fill="none"/><path d="M1140 372 Q900 624 640 780" stroke="#fffaf0" stroke-width="214" stroke-linecap="round" fill="none"/><path d="M420 772 Q520 800 566 892 M660 772 Q560 800 514 892" stroke="${PELE[0]}" stroke-width="100" stroke-linecap="round" fill="none"/><path d="M476 916 Q540 962 604 916 M500 872 L520 926 M580 872 L560 926" stroke="#d9a67e" stroke-width="9" fill="none" stroke-linecap="round"/>${vezes(4, (i) => { const q = cl(u * 4 - i); return q <= 0 ? "" : `<path d="M424 ${776 + i * 24} Q540 ${830 + i * 24} 656 ${776 + i * 24}" pathLength="100" stroke-dasharray="${n1(100 * q)} 100" stroke="${i % 2 ? "#a87f4a" : "#bd9358"}" stroke-width="22" fill="none" stroke-linecap="round"/>`; })}<path d="M652 ${n1(776 + 72 * u)} Q${n1(900 + S(t * 2) * 14)} ${n1(790 + 60 * u)} 1900 ${n1(720 + S(t * 2) * 14)}" stroke="#a87f4a" stroke-width="20" fill="none"/>`) + clarao(540, 120, 900, 0.5) + multiplica("#8a7fb0", 0.35);
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  V15("1b", "levaram-no e o entregaram a Pilatos.", emDois(0.42, (t, d) => {
    const x = 380 + t * 120, c = [x + 130, 790, 1.04];
    return viela(c, t, "madrugada", { luz: 0.5 }) + multiplica("#8a7ab0", 0.35) + cam(c, clarao(x + 160, 860, 560, 0.8) + chefe(1, x - 420, 1180, 1.7, t, { anda: "anda", olhar: 0.6 }) + sold(0, x + 470, 1190, 1.95, t, { anda: "anda", olhar: 0.4 }) + preso(x + 160, 1210, 2.15, t, { anda: "anda", olhar: 0.5 }) + sold(1, x - 150, 1200, 1.95, t, { anda: "anda", olhar: 0.5 }));
  }, (t, d) => {
    const c = chaves(t, [[0, 460, 800, 1.16], [d, 540, 780, 1]]), u = sai(t / (d * 0.7));
    return pretorio(c, t, "madrugada") + clarao(320, 780, 520, 0.4) + cam(c, pilatos(lerp(720, 790, u), 1060, 2.05, t, { dir: -1, pose: [[0, "cruzados"], [1, "maos"]], olhar: 0.6 }) + chefe(0, lerp(-60, 90, u), 1190, 2, t, { pose: [[0, "cruzados"], [0.7, "leva"]], olhar: 0.8, anda: u < 0.96 ? "anda" : 0 }) + preso(lerp(230, 400, u), 1190, 2.2, t, { anda: u < 0.96 ? "anda" : 0, olhar: 0.6, cima: 0.2 }) + sold(2, lerp(-330, -160, u), 1200, 1.95, t, { anda: u < 0.96 ? "anda" : 0, olhar: 0.6 }) + sold(3, 1130, 1190, 1.95, t, { dir: -1, olhar: 0.5 }));
  }), { tr: "funde", som: [[0.1, "passos"], [1.1, "passos"]] }),
  V15(2, "Pilatos lhe perguntou:", (t, d) => {
    const u = ease((t - 0.35) / 0.8), c = [lerp(620, 580, t / d), 790, 1.05];
    return sala(c, t) + cam(c, cadeira(880, 1190, 2) + pilatos(lerp(880, 760, u), 1200, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.9, "estende"]], fala: [[0, 0], [0.7, 1]], olhar: 0.6 }) + preso(310, 1210, 2.35, t, { olhar: 0.6 }));
  }, { tr: "funde", som: [[0.4, "passos"]] }),
  V15(2, "“Tu és o rei dos judeus?”", (t, d) => {
    const c = [lerp(540, 600, t / d), 780, 1.1];
    return sala(c, t) + cam(c, pilatos(790, 1290, 2.65, t, { dir: -1, pose: [[0, "queixo"], [0.7, "aponta"]], fala: 1, olhar: 0.7, cima: [[0, 0.3], [0.8, -0.2]] }) + clarao(310, 760, 460, 0.55) + preso(310, 1300, 2.6, t, { olhar: 0.7 }));
  }),
  V15(2, "Ele respondeu: “Tu o dizes.”", (t, d) => sala([260, 700, 1.7], t) + clarao(300, 420, 900, 0.7) + feixe(60, 100, 620, 1500, 90, 460, 0.4) + preso(540, 1560, lerp(3.8, 4, ease(t / d)), t, { fala: [[0, 0], [d * 0.45, 1], [d * 0.92, 0]], olhar: [[0, 0.1], [0.8, 0.5]], cima: [[0, -0.2], [0.8, 0.1]] }), { tr: "funde", som: [[0.2, "coro"]] }),
  V15(3, "E o sumo sacerdote", (t, d) => {
    const u = sai(t / 1), c = [540, 790, lerp(1.06, 1.16, t / d)];
    return pretorio(c, t, "dia") + cam(c, chefe(1, 170, 1210, 2, t, { olhar: 0.6, pose: "cruzados" }) + chefe(3, 940, 1210, 2, t, { dir: -1, olhar: 0.6, pose: "maos" }) + chefe(0, 550, lerp(1210, 1260, u), lerp(2.1, 2.5, u), t, { anda: u < 0.95 ? "anda" : 0, pose: [[0, "cruzados"], [0.9, "oferece"]], olhar: 0.4, mao: g(-20, -16, 1, rolinho(0, 0, 1, -8)) }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  V15(3, "o acusava de muitas coisas.", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.12], [d, 540, 790, 1]]);
    return pretorio(c, t, "dia") + multiplica("#7a6a9a", 0.35) + cam(c, chefe(0, 900, 1190, 2.2, t, { dir: -1, pose: [[0, "aponta"], [1, "prega"]], fala: 1, olhar: 0.7 }) + chefe(4, 1110, 1220, 2, t, { dir: -1, pose: "maos", olhar: 0.6 }) + chefe(2, 190, 1190, 2.05, t, { pose: [[0, "prega"], [1.1, "aponta"]], fala: 1, olhar: 0.7 }) + chefe(1, -40, 1220, 2, t, { pose: "cruzados", olhar: 0.7 }) + clarao(540, 820, 480, 0.85) + preso(540, 1220, 2.35, t, { olhar: 0, cima: -0.1 }));
  }, { som: [[0.5, "sombra"]] }),
  V15(4, "Pilatos o interrogou de novo:", (t, d) => {
    const u = ease(t / d), c = [lerp(460, 540, u), 790, 1.05], x = lerp(-60, 330, u);
    return sala(c, t) + cam(c, pilatos(x, 1210, 2.2, t, { anda: "anda", pose: "queixo", olhar: 0.6, fala: [[0, 0], [1.1, 1]] }) + preso(740, 1230, 2.35, t, { dir: -1, olhar: [[0, 0.7], [d, 0.4]] }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.9, "passos"]] }),
  V15(4, "“Não respondes nada?", (t, d) => sala([620, 740, 1.5], t) + pilatos(760, 1400, 2.8, t, { dir: -1, pose: [[0, "maos"], [0.4, "abre"]], fala: 1, cara: [[0, "serio"], [0.5, "surpresa"]], olhar: 0.7 }) + preso(260, 1410, 2.7, t, { olhar: 0.6 })),
  V15(4, "Vê de quantos crimes te acusam.”", (t, d) => {
    const c = chaves(t, [[0, 540, 820, 1.2], [d, 540, 780, 1]]), n = Math.floor(t * 4);
    return sala(c, t) + cam(c, pilatos(790, 1210, 2.3, t, { dir: -1, pose: "aponta", fala: 1, olhar: 0.7, cima: -0.4 }) + chefe(0, 1120, 1210, 2, t, { dir: -1, pose: "estende", olhar: 0.6 }) + preso(215, 1220, 2.3, t, { olhar: 0.5 }) + g(500, 1130, 1, mesa(190)) + [[410, 0], [560, 0], [490, 1], [430, 2], [555, 2], [495, 3]].map(([x, h], i) => { const v = cl((t - i * 0.3) / 0.25); return v <= 0 ? "" : rolinho(x, 1090 - h * 32 - 240 * (1 - v * v), 0.95, (sem(i) - 0.5) * 14); }).join(""));
  }, { som: [[0.3, "batida"], [1.2, "batida"]] }),
  V15(5, "Mas Jesus não respondeu", (t, d) => {
    const c = [lerp(470, 540, t / d), 780, lerp(1.12, 1, t / d)];
    return sala(c, t, "madrugada", { luz: 0.75 }) + multiplica("#5a5a88", 0.4) + cam(c, feixe(70, 430, 560, 1330, 100, 260, 0.6) + clarao(540, 860, 620, 0.85) + preso(540, 1210, 2.2, t, { olhar: 0, cara: [[0, "serio"], [1, "reza"]] })) + poeira(t, 26);
  }, { tr: "funde",  }),
  V15(5, "mais nenhuma palavra,", (t, d) => {
    const c = [540, 780, lerp(1, 1.1, t / d)];
    return colinas(c, t, "ouro") + clarao(540, 640, 900, 0.8) + feixe(540, 60, 540, 1260, 90, 330, 0.5) + cam(c, g(520, 1100, 3, ovelha(t * 0.45, 1)));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V15(5, "de modo que Pilatos ficou admirado.", (t, d) => sala([640, 720, 1.6], t) + pilatos(560, 1540, lerp(3.5, 3.8, ease(t / d)), t, { dir: -1, pose: [[0, "maos"], [0.9, "queixo"]], cara: [[0, "serio"], [0.5, "surpresa"]], olhar: [[0, 0.7], [1.2, 0.2], [2, 0.7]], cima: [[0, 0], [0.8, 0.2]] }), { tr: "funde" }),
  V15(6, "Por ocasião da festa,", (t, d) => {
    const x = t * 60, c = [500 + x, 780, 1.02];
    return viela(c, t, "ouro") + cam(c, vezes(9, (i) => `<path d="M${-500 + i * 260} 470 Q${-370 + i * 260} ${560 + S(t * 1.6 + i) * 8} ${-240 + i * 260} 470" stroke="#7d9a5a" stroke-width="13" fill="none"/>${vezes(3, (j) => g(-435 + i * 260 + j * 65, 512 + (j === 1 ? 14 : 0), 0.34, flor(t, i + j, ["#ff9bb0", "#fff1a0", "#fff"][j])))}`) + [["idosa", 40, 1.75], ["homem", 250, 1.85], ["menina2", 420, 1.9], ["mulher2", 610, 1.8], ["homem2", 830, 1.85], ["menino", 1010, 1.9], ["pastor", 1240, 1.8], ["mulher", -200, 1.8]].map(([n, px, s], i) => P(n, px + x * 1.6, 1190 + (i % 2) * 34, s, t, { anda: "anda", cara: "feliz", olhar: 0.5, k: i * 1.6 })).join(""));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "passaros"]] }),
  V15(6, "Pilatos costumava soltar-lhes um dos presos,", (t, d) => {
    const u = ease((t - 0.5) / 1.1), c = [540, 790, lerp(1.1, 1, t / d)];
    return cela(c, t, clarao(980, 860, 720 * u, 0.9) + P("homem", lerp(330, 640, ease((t - 1) / 1.6)), 1200, 2.2, t, { anda: t > 1.1 ? "anda" : 0, pose: t > 1.1 ? undefined : "maos", cara: [[0, "triste"], [0.9, "surpresa"], [1.6, "feliz"]], olhar: 0.6, k: 2, roupa: { tunica: "#a89a80", manto: "#7f8896", cabelo: "#5a4a3a", longo: 1 } }) + sold(1, 960, 1200, 2.05, t, { dir: -1, pose: [[0, "cruzados"], [0.4, "estende"]], olhar: 0.6 }), { abre: u });
  }, { tr: "funde", som: [[0.6, "porta"]] }),
  V15(6, "aquele que eles pedissem.", (t, d) => {
    const u = sai(t / 0.9), c = [540, 790, lerp(1, 1.1, t / d)];
    return viela(c, t, "ouro") + cam(c, clarao(540, 860, 560, 0.7) + P("homem", lerp(300, 440, u), 1220, 2.3, t, { anda: u < 0.95 ? "anda" : 0, pose: "abraca", cara: "riso", olhar: 0.7, k: 2, roupa: { tunica: "#a89a80", manto: "#7f8896", cabelo: "#5a4a3a", longo: 1 } }) + P("mulher", lerp(880, 720, u), 1220, 2.2, t, { dir: -1, pose: "abraca", cara: "riso", olhar: 0.7 }) + P("menina", lerp(700, 585, u), 1280, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6, cima: 0.7, k: 4 }));
  }, { som: [[0.2, "passos"]] }),
  V15(7, "Havia um, chamado Barrabás,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.16, t / d)];
    return cela(c, t, barrabas(540, 1290, 2.6, t, { ajoelha: [[0, 1], [0.9, 1]], pose: "cruzados", cara: "serio", inclina: [[0, 14], [1, 0]], olhar: [[0, -0.3], [1.1, 0.3]], cima: [[0, -0.7], [1.1, 0.1]] })) + letras("Barrabás", 540, 410, 112, t, d * 0.3, "#e8d8b8");
  }, { musica: "tenso", tr: "funde", som: [[0.3, "sombra"]] }),
  V15(7, "que estava preso com outros revoltosos,", (t, d) => {
    const c = [lerp(420, 660, t / d), 790, 1.04];
    return cela(c, t, barrabas(320, 1210, 2.2, t, { pose: "cruzados", olhar: 0.4 }) + P("homem2", 620, 1200, 2.1, t, { pose: "queixo", cara: "serio", olhar: -0.5, k: 4, roupa: { tunica: "#7f6a6a", manto: "#5a4a5a", barba: 1 } }) + P("homem", 900, 1220, 2.1, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.5, k: 8, roupa: { tunica: "#6a7a7a", manto: "#8a7a5a", pele: 0, cabelo: "#6b4a2a" } }));
  }, { som: [[0.6, "batida"]] }),
  V15(7, "porque num motim tinha", (t, d) => {
    const c = [540 + t * 40, 790, 1.04], [a, b] = treme(t, 3);
    return `<g transform="translate(${n1(a)} ${n1(b)})">` + viela(c, t, "noite", { luz: 1 }) + multiplica("#5a4a80", 0.5) + cam(c, vezes(7, (i) => { const x = ((i * 260 + t * 330) % 2100) - 560; return vulto(P(i % 2 ? "homem" : "homem2", x, 1190 + (i % 3) * 26, 1.75, t, { anda: "corre", pose: "alca", k: i * 1.7 }), "#1d1734") + g(x + 150, 690 + (i % 3) * 26 - Math.abs(S(t * 15 + i * 1.7)) * 30, 1, `<path d="M0 60 V0" stroke="#4a3020" stroke-width="16" stroke-linecap="round"/>${chama(t + i, 1.2)}`); })) + "</g>";
  }, { tr: "funde", som: [[0.1, "passos"], [0.6, "passos"]] }),
  V15(7, "cometido um assassinato.", (t, d) => {
    const l = 1 - 0.85 * ease((t - 0.6) / 1.2), c = [540, 800, lerp(1, 1.12, t / d)];
    return viela(c, t, "noite") + cam(c, P("mulher", 380, 1150, 2.2, t, { ajoelha: 1, pose: "cobre", cara: "triste", inclina: 12, olhar: 0.4, cima: -0.7, roupa: { tunica: "#8a7a9a", manto: "#5f5480", veu: "#5f5480" } }) + g(720, 1130, 1.4, `<path d="M-130 10 Q-118 -30 -60 -28 Q0 -44 60 -26 Q120 -30 132 8 Q0 34 -130 10Z" fill="#9a86a8"/><path d="M-90 -8 Q0 14 96 -6" stroke="#fff" stroke-opacity=".25" stroke-width="7" fill="none"/>`)) + multiplica("#4a4a80", 0.6) + cam(c, clarao(860, 1000, 520 * l, 0.7) + g(830, 1060, 1.2, lamparina(t, l)));
  }, { tr: "funde", som: [[0.5, "vento"]] }),
  V15(8, "O povo chegou", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.14], [d, 540, 780, 1]]), sobe = 60 * (1 - sai(t / d));
    return pretorio(c, t, "dia") + cam(c, sold(0, 380, 1060, 1.7, t, { pose: "cruzados" }) + sold(2, 700, 1060, 1.7, t, { dir: -1, pose: "cruzados" }) + g(0, sobe, 1, plateia(t * 1.6, FILAS)));
  }, { tr: "funde", som: [[0, "passos"], [0.5, "passos"]] }),
  V15(8, "e começou a pedir a graça", (t, d) => {
    const c = [540, 790, lerp(1.04, 1.12, t / d)];
    return pretorio([540, 740, 1.2], t, "dia") + cam(c, [["idoso", 110, 1190, 1.95], ["mulher", 330, 1230, 2], ["homem2", 560, 1200, 2.05], ["mulher2", 790, 1230, 2], ["homem", 1000, 1190, 2], ["idosa", -130, 1220, 1.9], ["pastor", 1220, 1220, 1.95]].map(([n, x, y, s], i) => P(n, x, y, s, t, { pose: i % 2 ? "ora" : "oferece", cara: "feliz", fala: i % 3 === 0 ? 1 : 0, olhar: 0.3, cima: 0.7, k: i * 1.7 })).join(""));
  }),
  V15(8, "que ele sempre lhes concedia.", (t, d) => {
    const u = sai(t / 0.9), c = [540, 790, 1.05];
    return pretorio(c, t, "dia") + cam(c, pilatos(540, lerp(1030, 1060, u), lerp(1.8, 2.1, u), t, { anda: u < 0.94 ? "anda" : 0, pose: [[0, "maos"], [1, "pare"]], cara: "feliz", olhar: S(t * 1.6) * 0.5, cima: -0.3 }) + sold(1, 250, 1060, 1.7, t, { pose: "cruzados" }) + sold(3, 830, 1060, 1.7, t, { dir: -1, pose: "cruzados" }) + plateia(t, FILAS, { k: 5 }));
  }, { som: [[0.2, "passos"]] }),
  V15(9, "Pilatos lhes respondeu:", (t, d) => pretorio([540, 720, 1.5], t, "dia") + pilatos(540, 1500, 3.3, t, { pose: [[0, "maos"], [0.4, "pare"]], fala: [[0, 0], [0.6, 1]], olhar: [[0, -0.5], [d, 0.5]], cima: -0.3 }) + plateia(t, [[1470, 2.2]], { k: 9 })),
  V15(9, "“Quereis que eu vos solte", (t, d) => {
    const c = [lerp(600, 520, t / d), 790, 1.08];
    return pretorio(c, t, "dia") + cam(c, pilatos(780, 1062, 2.05, t, { dir: -1, pose: "leva", fala: 1, olhar: [[0, 0.7], [0.9, -0.2]] }) + clarao(400, 760, 420, 0.6) + preso(400, 1062, 2.1, t, { olhar: 0 }) + sold(0, 160, 1062, 1.8, t, { olhar: 0.5, pose: "cruzados" }) + plateia(t, FILAS, { k: 9 }));
  }),
  V15(9, "o rei dos judeus?”", (t, d) => {
    const c = [540, lerp(820, 740, t / d), lerp(1.1, 1.22, t / d)];
    return pretorio(c, t, "ouro") + cam(c, clarao(540, 660, 700, 0.95) + raios(540, 640, 900, t, 24, 0.35) + preso(540, 1070, 2.5, t, { olhar: [[0, -0.3], [d, 0.3]], cima: -0.2 }) + plateia(t, [[1230, 1.55]], { k: 3 }));
  }, { tr: "funde", som: [[0.1, "coro"]] }),
  V15(10, "Pois ele sabia", (t, d) => pretorio([700, 720, 1.6], t, "dia") + pilatos(540, 1540, lerp(3.5, 3.7, t / d), t, { pose: "queixo", olhar: [[0, 0], [0.7, 0.9]], cima: 0 }), { tr: "funde" }),
  V15(10, "que os chefes dos sacerdotes o tinham entregado", (t, d) => {
    const c = [lerp(480, 600, t / d), 790, 1.06];
    return memoria(pretorio(c, t, "madrugada") + cam(c, chefe(0, 200, 1200, 2.2, t, { pose: "leva", olhar: 0.7, fala: 1 }) + chefe(1, -40, 1200, 2, t, { pose: "cruzados", olhar: 0.7 }) + preso(480, 1200, 2.3, t, { olhar: 0.4 }) + sold(0, 780, 1200, 2, t, { dir: -1, pose: "estende", olhar: 0.6 }) + sold(2, 1010, 1200, 2, t, { dir: -1, olhar: 0.6 })));
  }, { tr: "funde" }),
  V15(10, "por inveja.", (t, d) => {
    const c = [lerp(600, 540, t / d), 790, 1.04];
    return memoria(aldeia(c, t, "ouro") + cam(c, clarao(690, 860, 620, 0.8) + P("jesus", 690, 1190, 2.3, t, { pose: "abre", cara: "feliz" }) + P("menina", 520, 1240, 2.1, t, { pose: "abraca", cara: "riso", olhar: 0.7, cima: 0.5, k: 2 }) + P("idosa", 890, 1220, 1.9, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.4 }) + P("menino2", 1060, 1250, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6, k: 6 }) + chefe(1, 170, 1230, 2.4, t, { pose: "cruzados", cara: "bravo", olhar: 0.8 })));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V15(11, "Mas os chefes dos sacerdotes", (t, d) => pretorio([400, 720, 1.4], t, "tempestade") + chefe(0, 330, 1440, 2.9, t, { pose: "cochicha", fala: 1, olhar: [[0, 0.2], [0.6, 0.8]] }) + chefe(3, 790, 1440, 2.8, t, { dir: -1, pose: "queixo", olhar: [[0, 0.7], [1.2, 0.2]] }), { tr: "funde", som: [[0.2, "vento"]] }),
  V15(11, "incitaram o povo", (t, d) => {
    const x = lerp(140, 460, ease(t / d)), c = [540, 790, 1.06];
    return pretorio(c, t, "tempestade") + cam(c, P("homem", 700, 1190, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6, k: 2 }) + P("mulher", 930, 1200, 2, t, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.6 }) + chefe(1, x, 1230, 2.2, t, { anda: t < d * 0.7 ? "anda" : 0, pose: "cochicha", fala: 1, olhar: 0.8 }) + chefe(4, 1130, 1250, 2.1, t, { dir: -1, pose: "cochicha", fala: 1, olhar: 0.8 }) + P("homem2", -60, 1200, 1.95, t, { pose: "maos", cara: "surpresa", olhar: 0.7, k: 5 }));
  }, { som: [[0.1, "passos"]] }),
  V15(11, "a pedir que lhes soltasse antes Barrabás.", (t, d) => {
    const c = chaves(t, [[0, 540, 830, 1.1], [d, 540, 790, 1]]);
    return pretorio(c, t, "tempestade", { semCortina: 1, porta: "#2a1c33" }) + cam(c, op(ease((t - 0.8) / 0.8), barrabas(540, 1030, 1.75, t, { pose: "cruzados", olhar: 0 }) + vezes(8, (i) => `<rect x="${385 + i * 42}" y="560" width="12" height="470" fill="#15162c"/>`)) + chefe(0, 190, 1062, 1.85, t, { pose: "aponta", fala: 1, olhar: 0.6 }) + chefe(3, 900, 1062, 1.85, t, { dir: -1, pose: "aponta", fala: 1, olhar: 0.6 }) + plateia(t, FILAS, { k: 9, bracos: lerp(0, 0.6, t / d) }));
  }, { som: [[0.8, "sombra"]] }),
  V15(12, "Pilatos tornou a falar e lhes disse:", (t, d) => {
    const u = sai(t / 1.3), c = [540, 790, lerp(1, 1.1, t / d)];
    return pretorio(c, t, "tempestade") + cam(c, pilatos(lerp(620, 520, u), 1062, 2.15, t, { dir: -1, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? "maos" : "pare", fala: [[0, 0], [1.1, 1]], olhar: [[0, 0.5], [1.4, -0.3]] }) + preso(860, 1062, 2, t, { dir: -1, olhar: 0.4 }) + plateia(t, FILAS, { k: 9 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  V15(12, "“Então, que quereis que eu faça", (t, d) => pretorio([560, 730, 1.45], t, "tempestade") + pilatos(540, 1480, 3.2, t, { pose: "abre", fala: 1, cara: "triste", olhar: S(t * 2.4) * 0.7, cima: -0.3 }) + plateia(t, [[1460, 2.2]], { k: 14 })),
  V15(12, "com o rei dos judeus?”", (t, d) => {
    const c = [lerp(480, 560, t / d), 790, 1.12];
    return pretorio(c, t, "tempestade") + cam(c, clarao(540, 700, 560, 0.85) + feixe(540, 40, 540, 1100, 70, 240, 0.55) + preso(540, 1066, 2.35, t, { olhar: [[0, 0], [d, -0.4]], cima: -0.2 }) + pilatos(900, 1062, 1.95, t, { dir: -1, pose: "leva", olhar: 0.5, cara: "triste" }) + plateia(t, [[1220, 1.6]], { k: 14 }));
  }, { tr: "funde" }),
  V15(13, "Eles gritaram de novo:", (t, d) => {
    const c = [540, 800, lerp(1, 1.14, t / d)], [a, b] = treme(t, 2);
    return pretorio(c, t, "tempestade") + cam(c, pilatos(400, 1062, 1.9, t, { cara: "surpresa", pose: "maos", olhar: 0 }) + preso(700, 1062, 2, t, { dir: -1 }) + g(a, b, 1, plateia(t, FILAS, { k: 9, bracos: 0.8 }))) + multiplica("#5a5a88", 0.35);
  }, { tr: "funde", som: [[0.1, "trovao"]] }),
  V15(13, "“Crucifica-o!”", (t, d) => {
    const u = sai(t / 0.9), c = [540, 790, 1.06];
    return pretorio([540, 740, 1.3], t, "tempestade", { semCortina: 1 }) + multiplica("#4a4a78", 0.4) + g(lerp(1300, 800, u), 1290, [1.9, 1.75], `<path d="M-26 60 V-560 H26 V60Z M-210 -470 H210 V-420 H-210Z" fill="#17122a" opacity=".5"/>`, 7) + cam(c, clarao(540, 740, 480, 0.8) + preso(540, 1230, 2.5, t, { cara: [[0, "serio"], [0.6, "reza"]], olhar: 0, cima: -0.1 }));
  }, { som: [[0.1, "sombra"]] }),
  V15(14, "Pilatos lhes perguntava:", (t, d) => pretorio([420, 730, 1.45], t, "tempestade") + pilatos(560, 1470, 3.2, t, { dir: -1, pose: [[0, "maos"], [0.6, "abre"]], fala: [[0, 0], [0.5, 1]], cara: "triste", olhar: [[0, 0.7], [d, -0.2]] }), { tr: "funde" }),
  V15(14, "“Mas que mal ele fez?”", (t, d) => { const i = t < d * 0.5 ? 0 : 1, c = [540, 790, lerp(1.02, 1.1, t / d)]; return memoria(i ? colinas(c, t, "ouro") + clarao(540, 760, 800, 0.6) + cam(c, curado(t, 1)) : praia(c, t) + clarao(600, 760, 700, 0.5) + cam(c, curado(t, 0))); }, { tr: "luz", som: [[0.2, "coro"]] }),
  V15(14, "E eles gritavam cada vez mais:", (t, d) => {
    const c = [540, 800, lerp(1.02, 1.1, t / d)];
    return pretorio([540, 740, 1.25], t, "tempestade") + multiplica("#5a5a88", 0.4) + cam(c, vulto(vezes(11, (i) => gente15(-560 + i * 225, 1210 + (i % 2) * 40, 2.7, i + 3, t, { bracos: 1 })), "#3a3759") + vulto(vezes(11, (i) => gente15(-450 + i * 225, 1330, 2.7, i + 30, t, { bracos: 0.6 })), "#2a2746") + clarao(550, 900, 420, 0.7) + P("mulher", 550, 1250, 2.3, t, { pose: "noPeito", cara: "triste", lagrima: 1, olhar: [[0, -0.4], [1.2, 0.3]], cima: 0.2 }));
  }, { tr: "funde", som: [[0.2, "trovao"]] }),
  V15(14, "“Crucifica-o!”", (t, d) => {
    const c = [540, 780, lerp(1.16, 1.04, t / d)];
    return pretorio(c, t, "tempestade") + multiplica("#4a4a78", 0.45) + cam(c, clarao(690, 720, 440, 0.8) + pilatos(360, 1062, 2.05, t, { pose: "nosOlhos", cara: "triste", olhar: -0.4, cima: -0.5, inclina: -6 }) + preso(700, 1062, 2.2, t, { dir: -1, olhar: 0.7, cara: "serio" }) + plateia(t, FILAS, { k: 9, bracos: 0.95 }));
  }, { som: [[0.1, "sombra"]] }),
  V15("15a", "Então Pilatos, querendo satisfazer o povo,", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.12, t / d)];
    return pretorio(c, t, "tempestade") + cam(c, pilatosSentado(540, 975, 2.1, t, { pose: [[0, "maos"], [1.4, "queixo"]], cara: "triste", olhar: [[0, -0.6], [1, 0.6], [2, 0]], cima: [[0, 0], [1.6, -0.6]] }) + plateia(t, FILAS, { k: 9, bracos: 0.4 }));
  }, { tr: "funde" }),
  V15("15a", "soltou-lhes Barrabás", (t, d) => {
    const u = ease(t / d), c = [540, 790, 1.06];
    return pretorio(c, t, "tempestade", { semCortina: 1 }) + cam(c, clarao(760, 740, 420, 0.7) + preso(770, 1062, 2.1, t, { dir: -1, olhar: 0.7 }) + sold(0, 980, 1062, 1.8, t, { dir: -1 }) + barrabas(lerp(520, 260, u), 1090, 2.1, t, { dir: t < d * 0.55 ? -1 : 1, anda: "anda", pose: "maos", cara: [[0, "surpresa"], [d * 0.55, "triste"]], olhar: t < d * 0.55 ? 0.4 : 0.8 }) + g(560, lerp(960, 1110, cl(t / 0.4)), 1.2, `<path d="M-60 0 Q-20 -34 30 -8 Q70 14 20 18 Q-40 22 -60 0" stroke="#a87f4a" stroke-width="12" fill="none" stroke-linecap="round"/>`) + plateia(t, [[1260, 1.6]], { k: 9 }));
  }, { som: [[0.3, "batida"]] }),
  V15("15a", "e, depois de mandar açoitar Jesus,", (t, d) => {
    const c = [lerp(600, 540, t / d), 790, lerp(1.12, 1, t / d)];
    return patio(c, t, "tarde", { luz: 0.6 }) + multiplica("#7a6a90", 0.45) + cam(c, clarao(420, 820, 560, 0.75) + `<path d="M420 1180 L1100 1330 H1300 L520 1180Z" fill="#2a1c33" opacity=".35"/>` + g(420, 1190, 1, `<rect x="-52" y="-560" width="104" height="560" fill="#e6d2b2"/><rect x="14" y="-560" width="38" height="560" fill="#000" opacity=".12"/><rect x="-76" y="-590" width="152" height="40" rx="8" fill="#cdb48c"/><rect x="-80" y="-34" width="160" height="42" rx="8" fill="#cdb48c"/><path d="M-54 -330 Q0 -304 54 -330 M-54 -310 Q0 -284 54 -310" stroke="#a87f4a" stroke-width="13" fill="none"/><path d="M40 -300 q26 60 ${n1(6 + S(t * 1.6) * 8)} 120" stroke="#a87f4a" stroke-width="11" fill="none" stroke-linecap="round"/>`) + g(640, 1216, 1, bloco15() + g(0, -98, 0.95, dobradas())) + sold(1, 900, 1220, 2.2, t, { pose: [[0, "maos"], [0.8, "nosOlhos"]], cara: "triste", olhar: 0.6, cima: -0.5, inclina: 8 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  V15("15a", "entregou-o para ser crucificado.", (t, d) => {
    const u = ease(t / d), c = [540, 790, lerp(1.08, 1, u)], x = lerp(520, 260, u);
    return pretorio(c, t, "tempestade") + cam(c, pilatos(lerp(760, 830, u), 1050, lerp(2, 1.85, u), t, { dir: 1, anda: "anda", cara: "triste", olhar: 0.2, cima: -0.6, inclina: 8 }) + clarao(x, 840, 480, 0.85) + sold(3, x - 260, 1190, 1.95, t, { dir: -1, anda: "anda", olhar: 0.5 }) + preso(x, 1200, 2.2, t, { dir: -1, anda: "anda", olhar: 0.4 }) + sold(0, x + 260, 1200, 1.95, t, { dir: -1, anda: "anda", olhar: 0.5 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1.2, "passos"]] }),
];
