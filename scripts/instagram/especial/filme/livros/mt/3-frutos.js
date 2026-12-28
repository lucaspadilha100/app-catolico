// inclui: 3-pecas.js
const planos = [
  M3(1, 7, "Quando João viu que muitos fariseus e saduceus", (t, d) => {
    const u = t / d, c = zum(t, d, 1, 1.05);
    return margem(c, t, "dia") + cam(c, `<path d="M-1200 1010 Q300 900 1300 860 T2400 850 V2500 H-1200Z" fill="#c9b06a"/><path d="M1500 850 Q1060 880 960 960 Q880 1060 640 1160 L560 1330 H1000 Q1180 1060 1240 980 Q1330 900 1700 880Z" fill="#f1d9a2"/>` + [[0, 0], [0.16, 1], [0.3, 0], [0.44, 1], [0.58, 0]].map(([a, sd], i) => { const q = a + 0.42 * u, x = q < 0.5 ? lerp(1300, 1040, q * 2) : lerp(1040, 760, q * 2 - 1), y = q < 0.5 ? lerp(885, 985, q * 2) : lerp(985, 1190, q * 2 - 1); return [y, (sd ? saduceu : farise3)(x, y, lerp(0.55, 1.6, q), t, { dir: -1, anda: "anda", olhar: 0.4, k: i * 2.1 })]; }).sort((a, b) => a[0] - b[0]).map((x) => x[1]).join("") + JOAO3(215, 1500, 3.1, t, { pose: [[0, "maos"], [0.6, "aoPeito3"]], cara: [[0, "feliz"], [0.6, "sereno"]], olhar: [[0, -0.3], [0.6, 0.9]], cima: 0.1 }));
  }, { tr: "luz", musica: "tenso", som: [[0.3, "passos"], [1.2, "passos"]] }),
  M3(1, 7, "vinham ao seu batismo, disse-lhes:", (t, d) => {
    const u = ease(t / (d * 0.55)), c = zum(t, d, 1.02, 1.1);
    return rio(c, t, 1160, JOAO3(300, 1200, 2.35, t, { pose: [[0, "maos"], [d * 0.55, "ombro3"]], fala: t > d * 0.55 ? 1 : 0, olhar: 0.8 }), `<path d="M2400 1100 Q1100 1090 640 1230 Q500 1300 460 2400 H2400Z" fill="#8fbf6b"/>` + farise3(lerp(1080, 680, u), 1250, 2.05, t, { dir: -1, anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "aoPeito3", olhar: 0.6 }) + saduceu(lerp(1400, 930, u), 1240, 2.05, t, { dir: -1, anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "maos", olhar: 0.6 }) + farise3(lerp(1700, 1190, u), 1250, 2, t, { dir: -1, anda: u < 0.97 ? "anda" : 0, olhar: 0.6, k: 7, roupa: { cabelo: "#d8d2c6", manto: "#5f6f56", faixa: "#5f6f56" } }) + P("mulher", -190, 1330, 1.95, t, { pose: "maos", cara: "surpresa", olhar: 0.8 }));
  }, { som: [[0.2, "passos"]] }),
  M3(2, 7, "“Raça de víboras,", (t, d) => {
    const c = zum(t, d, 1.06, 1.16, 560, 840), v = ease((t - 0.1) / 1.1);
    return margemPerto(c, t, "tarde", JOAO3(290, 1230, 2.4, t, { pose: [[0, "peito"], [0.3, "aponta"]], fala: 1, cara: "sereno", olhar: 0.7, cima: -0.4 }) + g(640, 1090, 1.7, pedrinha(0, 0, 1)) + g(lerp(640, 960, v), 1095, 1.35, vibora(t, 0, "#6f8038")) + g(lerp(640, 1040, ease((t - 0.2) / 1.2)), 1195, 1.3, vibora(t, 2, "#8f5f35")) + g(620, 1180, 2.4, pedrinha(0, 0, 1)));
  }, { tr: "desliza", som: [[0.3, "sombra"]] }),
  M3(2, 7, "quem vos ensinou a fugir", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return margem([600, 740, 1.6], t, "tarde") + cam(c, JOAO3(250, 1460, 2.95, t, { pose: [[0, "peito"], [0.4, "ombro3"]], fala: 1, olhar: 0.7 }) + farise3(820, 1460, 2.8, t, { dir: -1, pose: [[0, "maos"], [0.9, "aoPeito3"]], cara: [[0, "surpresa"], [1, "triste"]], olhar: [[0, 0.7], [1, 0.2]], cima: [[0, 0.2], [1, -0.7]] }));
  }),
  M3(2, 7, "da ira que está para vir?", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.08, 540, 820), b = t > 1.15 && t < 1.28, v = S(t * 7) * 3;
    return margem(c, t, "tempestade") + nuvem(300 - u * 120, 330, 2.8, 0.95, "#3f465c") + nuvem(800 - u * 160, 260, 2.8, 0.95, "#4d556e") + nuvem(1240 - u * 180, 370, 2.8, 0.95, "#3f465c") + (b ? ret("#fff", 0.3) + `<path d="M930 440 L850 620 L930 620 L840 850" stroke="#fff6c4" stroke-width="15" fill="none" stroke-linejoin="round"/>` : "") + cam(c, areia3(1130, "#8f8a62") + saduceu(-170, 1240, 1.95, t, { pose: "cobre", tomba: v, olhar: 0.6, cima: 0.7 }) + P("mulher", 130, 1240, 1.95, t, { pose: "maos", cara: "surpresa", olhar: 0.6, cima: 0.8, tomba: v, balanca: 1.5 }) + farise3(385, 1255, 1.95, t, { pose: "aoPeito3", cara: "surpresa", olhar: 0.6, cima: 0.8, tomba: v }) + JOAO3(670, 1235, 2.15, t, { pose: "apontaAlto", olhar: 0.4, cima: 0.7, tomba: v, balanca: 1.6 }) + P("idoso", 940, 1245, 1.95, t, { dir: -1, pose: "ora", cara: "reza", tomba: -v, balanca: 1.4 }) + P("homem2", 1270, 1245, 1.95, t, { dir: -1, pose: "maos", cara: "surpresa", cima: 0.8, tomba: -v })) + rajada(t, 9);
  }, { tr: "funde", som: [[0.1, "vento"], [1.15, "trovao"]] }),

  M3(3, 8, "Dai, portanto, frutos que mostrem verdadeira penitência.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), h = d * 0.44, u = ease((t - h) / 0.5);
    return colinas(c, t, "dia") + cam(c, clarao(560, 860, 560 * u, 0.7) + g(150, 1190, 2.35, macieira(t, 1, 1)) + farise3(420, 1240, 2.2, t, { pose: [[0, "procura"], [h, "ampara3"]], cara: [[0, "sereno"], [h, "feliz"], [h + 0.7, "riso"]], olhar: [[0, -0.6], [h, 0.7]], cima: [[0, 0.7], [h, -0.1]] }) + P("idosa", 760, 1250, 2.05, t, { dir: -1, pose: [[0, "maos"], [h + 0.3, "oferece"]], cara: [[0, "triste"], [h + 0.3, "surpresa"], [h + 0.8, "riso"]], olhar: 0.6 }) + P("menino", 975, 1290, 1.95, t, { dir: -1, pose: [[0, "maos"], [h + 0.8, "alegria"]], cara: [[0, "sereno"], [h + 0.5, "riso"]], olhar: 0.6, k: 3 }) + vezes(4, (i) => { const x = lerp(400 + i * 16, 640 + (i % 2) * 34, u), y = lerp(690, 1000 - Math.floor(i / 2) * 30, u); return t < 0.25 + i * 0.14 ? "" : g(x, y, 1.1, `<circle r="21" fill="#d9483a"/><circle cx="-7" cy="-7" r="6" fill="#fff" opacity=".5"/>`); }));
  }, { tr: "luz", musica: "sereno", som: [[1.3, "risada"]] }),

  M3(4, 9, "E não penseis: ‘Nós temos", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), b = (x, i) => balao(x, 420, 0.92 * pop(t, 0.5 + i * 0.3, 0.4), vezes(3, (j) => `<circle cx="${-52 + j * 52}" cy="${n1(-40 + Math.min(0, S(t * 7 - j)) * 16)}" r="17" fill="#b98d4f"/>`));
    return margemPerto(c, t, "dia", JOAO3(540, 1130, 1.6, t, { pose: [[0, "peito"], [0.5, "nega"]], fala: 1, olhar: t > 0.5 ? S(t * 6) * 0.4 : 0 }) + farise3(210, 1290, 2.3, t, { pose: "aoPeito3", olhar: 0.3, cima: 0.7 }) + saduceu(860, 1290, 2.3, t, { dir: -1, pose: "aoPeito3", olhar: 0.3, cima: 0.7 }) + b(270, 0) + b(830, 1));
  }, { tr: "funde", som: [[0.5, "estouro"]] }),
  M3(4, 9, "Abraão como pai.’", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return ret("#1b2150") + cam(c, ceu("noite"), 0.1) + estrelas(t, 110, 900) + vezes(14, (i) => estrelinha(80 + sem(i) * 920, 230 + sem(i + 6) * 300, pop(t, 0.2 + i * 0.09, 0.4) * (0.9 + sem(i + 2) * 0.7), t * 30 + i * 20)) + cam(c, clarao(420, 1080, 560, 0.75) + areia3(1140, "#a8825a") + g(860, 1180, 1.35, `<path d="M-230 0 L-150 -250 L0 -320 L150 -250 L230 0Z" fill="#8a4a3a"/><path d="M-150 -250 L0 -320 L150 -250" stroke="#5f2f24" stroke-width="12" fill="none"/><path d="M-70 0 L0 -220 L70 0Z" fill="#ffd98a"/>`) + abraao3(400, 1240, 2.45, t, { pose: [[0, "aoPeito3"], [0.6, "apontaAlto"]], cara: "feliz", olhar: 0.3, cima: 0.8 }) + g(120, 1290, 1.15, ovelha(t)) + g(980, 1310, 1, vira(ovelha(t, 2))));
  }, { som: [[0.2, "vento"], [0.8, "coro"]] }),
  M3(5, 9, "Porque eu vos digo:", (t, d) => {
    const u = ease((t - 0.5) / 0.9), c = zum(t, d, 1.02, 1.1);
    return margem(c, t, "ouro") + doAlto3(t, 640, u, 360) + cam(c, agua(t, 1000, 1) + areia3(1120, "#d9b878") + [[150, 1230, 1.3], [300, 1320, 1.1], [860, 1300, 1.4], [1010, 1220, 1.1], [-160, 1260, 1.5], [1270, 1290, 1.5]].map(([x, y, s]) => pedrinha(x, y, s)).join("") + JOAO3(540, 1240, 2.5, t, { pose: [[0, "carrega"], [0.55, "apontaAlto"]], mao: g(0, -6, 1, pedrinha(0, 0, 0.62)), fala: 1, olhar: [[0, 0], [0.6, 0.3]], cima: [[0, -0.6], [0.6, 0.7]] }));
  }, { tr: "luz", som: [[0.6, "coro"]] }),
  M3(5, 9, "até destas pedras Deus pode fazer nascer", (t, d) => {
    const u = ease((t - 0.35) / 1), c = zum(t, d, 1, 1.16, 540, 820), p = 0.7 + 0.3 * S(t * 7);
    return margem([540, 740, 1.6], t, "ouro") + clarao(540, 900, 900 * u, 1) + raios(540, 900, 1200 * u, t, 22, 0.45 * u) + cam(c, JOAO3(540, 1480, 3.2, t, { pose: "seguraM3", fala: 1, olhar: 0, cima: -0.9 }) + g(540, 1085 + S(t * 3) * 4, 0.8, `<path d="M-190 50 Q-216 -60 -110 -118 Q0 -164 116 -112 Q212 -50 186 54 Q100 112 0 112 Q-110 112 -190 50Z" fill="#9a8f86"/><path d="M-110 -118 Q0 -164 116 -112 Q40 -70 -60 -74Z" fill="#b8ada3"/><path d="M-60 -70 L-20 -14 L-54 40 M-20 -14 L50 6 L92 -40 M50 6 L60 70" stroke="#fff1b0" stroke-width="${n1(5 + 15 * u * p)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="${u.toFixed(2)}"/>`) + clarao(540, 1080, 300 * u * p, 0.8) + [-1, 1].map((l) => g(540 + l * 142, 1120, [l, 1], `<ellipse rx="44" ry="52" fill="${PELE[1]}"/><path d="M-26 -26 H-62 M-28 0 H-68 M-26 26 H-60" stroke="${PELE[1]}" stroke-width="27" stroke-linecap="round"/>`)).join("")) + poeira(t, 14);
  }, { som: [[0.5, "vento"]] }),
  M3(5, 9, "filhos para Abraão.", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.14], [d, 540, 770, 0.98]]), l = [["homem2", 540, 1250, 2.05], ["mulher", 300, 1240, 1.95], ["mulher2", 790, 1240, 1.95], ["menino2", 420, 1330, 1.95], ["menina", 670, 1330, 1.95], ["idoso", 90, 1235, 1.9], ["pastor", 995, 1235, 1.9], ["idosa", -160, 1240, 1.9], ["homem", 1240, 1240, 1.9], ["menina2", -340, 1310, 1.9], ["menino", 1420, 1310, 1.9]];
    return margem(c, t, "ouro") + clarao(540, 420, 1100, 0.9) + raios(540, 380, 1400, t, 26, 0.4) + cam(c, agua(t, 1000, 1) + areia3(1110, "#d9b878") + l.map((q, i) => [...q, i]).sort((a, b) => a[2] - b[2]).map(([p, x, y, s, i]) => { const v = t - 0.08 - i * 0.09; return v < 0 ? pedrinha(x, y, 1.3) : P(p, x, y + salto(v, 0, 90, 0.4), s * pop(v, 0, 0.35), t, { dir: x < 540 ? 1 : -1, pose: i > 2 ? "alegria" : "maos", cara: "riso", olhar: 0.3, k: i * 1.9 }) + clarao(x, y - 180, 260 * (1 - cl(v / 0.5)), 1); }).join(""));
  }, { tr: "luz", som: [[0.15, "estouro"], [0.6, "risada"]] }),

  M3(6, 10, "O machado já está encostado", (t, d) => {
    const u = ease((t - 0.2) / 0.6), c = zum(t, d, 1.02, 1.12, 740, 900);
    return colinas([540, 740, 1.5], t, "tarde") + cam(c, `<path d="M620 1960 Q700 1300 660 -200 H1160 Q1080 1300 1240 1960Z" fill="#7d5230"/><path d="M740 1300 Q770 700 730 -100 M900 1400 Q930 800 900 -100 M1040 1300 Q1020 700 1050 -100" stroke="#5f3a1c" stroke-width="16" fill="none"/>` + g(560, 1180, 2.5, machado(1, lerp(-62, 14, u) + (t > 0.8 && t < 1.2 ? S(t * 40) * 2 : 0))) + g(840, 470, 1.2, t < 0.75 ? `<g transform="scale(-1 1)"><path d="M-52 14 Q-8 -30 34 -18 Q44 4 20 18 Q-14 28 -52 14Z" fill="#ffe9ae"/><circle cx="36" cy="-16" r="17" fill="#ffe9ae"/><path d="M50 -18 l16 5 l-16 6Z" fill="#e59a2e"/><circle cx="41" cy="-20" r="3.200" fill="${TINTA}"/></g>` : "") + (t > 0.75 ? g(840 - (t - 0.75) * 420, 470 - (t - 0.75) * 260, 1.1, vira(ave(t, "#ffe9ae"))) : "") + vezes(7, (i) => { const w = cl((t - 0.8 - i * 0.05) / 1.6); return w <= 0 ? "" : g(420 + i * 90 + S(w * 7 + i) * 40, 200 + 1000 * w, 1, `<path d="M0 -16 Q20 0 0 18 Q-20 0 0 -16Z" fill="${i % 2 ? "#b98a4a" : "#8fa04a"}"/>`, w * 300); }));
  }, { tr: "funde", musica: "tenso", som: [[0.75, "batida"]] }),
  M3(6, 10, "na raiz das árvores.", ["../lc/3-pregacao", "na raiz das árvores."]),
  M3(7, 10, "Toda árvore que não dá bom fruto", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), q = t > 0.7 && t < 1.3 ? S(t * 30) * 3 : 0, v = cl((t - 1.1) / 0.7);
    return colinas(c, t, "tarde") + cam(c, `<g transform="translate(640 1190) rotate(${n1(q)})">${seca(t, 2.6)}</g>` + P("idoso", 330, 1245, 2.15, t, { pose: [[0, "procura"], [0.7, "ampara3"], [1.5, "maos"]], cara: [[0, "sereno"], [1.2, "surpresa"], [1.9, "triste"]], olhar: 0.7, cima: [[0, 0.9], [1.5, 0.9], [1.9, -0.6]] }) + g(330 + S(v * 9) * 50, lerp(420, 1210, v), 1.2, `<path d="M0 -16 Q20 0 0 18 Q-20 0 0 -16Z" fill="#b98a4a"/>`, v * 260) + g(470, 1300, 1.05, cesto()) + g(960, 1300, 1.2, vira(ovelha(t))));
  }, { tr: "desliza", som: [[0.8, "vento"]] }),
  M3(7, 10, "será cortada", (t, d) => {
    const u = ease((t - 0.25) / 0.8), c = zum(t, d, 1, 1.08);
    return ceu("tarde") + clarao(760, 900, 700, 1) + `<circle cx="760" cy="900" r="150" fill="#fff1c4"/>` + cam(c, monte(1050, 40, 1.2, "#5a3a4a") + `<g transform="translate(470 1070) rotate(${n1(84 * u * u)})"><path d="M-26 6 Q-8 -180 -14 -360 M-14 -270 Q-100 -350 -170 -480 M-12 -330 Q40 -430 130 -530 M-14 -350 Q-20 -480 -60 -600" stroke="#2a1a2a" stroke-width="40" stroke-linecap="round" fill="none"/></g><path d="M440 1080 L446 1010 H500 L510 1080Z" fill="#2a1a2a"/>` + monte(1140, 20, 3, "#33202e")) + (u > 0.95 ? vezes(8, (i) => `<circle cx="${560 + i * 60}" cy="${n1(1060 - sem(i) * 60 * (t - 0.9) * 2)}" r="${n1(28 * Math.max(0, 1 - (t - 0.95)))}" fill="#c98f6a" opacity=".6"/>`) : "");
  }, { tr: "funde", som: [[0.2, "batida"], [1, "batida"]] }),
  M3(7, 10, "e lançada ao fogo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 840), v = cl((t - 0.1) / 0.6);
    return ret("#1b1836") + estrelas(t, 60, 800) + cam(c, `<path d="M-1200 1130 Q540 1090 2300 1140 V2400 H-1200Z" fill="#4a3a4a"/>` + clarao(540, 1000, 700, 0.6) + fogueira(540, 1210, 2.5, t) + (v < 1 ? g(lerp(1120, 560, v), lerp(820, 1080, v) - 130 * 4 * v * (1 - v), 1.6, `<path d="M-130 0 H130 M-30 0 L-80 -56 M40 0 L70 -46" stroke="#7d6a5a" stroke-width="28" stroke-linecap="round"/>`, -v * 160) : "") + P("homem", -240, 1240, 1.95, t, { pose: "peito", cara: "sereno", olhar: 0.7 }) + P("mulher", 1330, 1240, 1.95, t, { dir: -1, pose: "aoPeito3", cara: "sereno", olhar: 0.7 })) + multiplica("#ffb070", 0.12);
  }, { som: [[0.6, "estouro"]] }),
];
