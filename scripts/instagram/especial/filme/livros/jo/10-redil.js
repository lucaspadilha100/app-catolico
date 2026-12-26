// inclui: 10-pecas.js
const DORMEM = (t, o = {}) => rebanho(t, [["vovo", 180, 1062, 1.25], ["canela", 320, 1078, 1.3], ["topete", 505, 1100, 1.35, { dir: -1 }], ["mel", 700, 1070, 1.3, { dir: -1 }], ["carvao", 860, 1086, 1.3], ["malha", -10, 1080, 1.3], ["malha", 1030, 1066, 1.25, { dir: -1, k: 4 }], ["mel", -190, 1072, 1.25, { k: 8 }], ["topete", 1220, 1078, 1.3, { k: 9 }]], { cara: "dorme", deita: 1, ...o });
const planos = [
  cena(1, "1a", "“Em verdade, em verdade vos digo:", (t, d) => {
    const c = zum(t, d, 1.14, 1.02), x = lerp(-420, 180, t / d);
    return praca10(c, t) + cam(c, rebanho(t, [["topete", x + 860, 1098, 1.05], ["mel", x + 690, 1104, 1.05], ["canela", x + 520, 1096, 1.05], ["pingo", x + 390, 1112, 1.1]], { anda: "anda" }) + pastor(x + 250, 1110, 1.35, t, { anda: "anda", pose: "cajado", olhar: 0.6 }) + chefe(1, 60, 1235, 1.95, t, { pose: "queixo", cara: "serio", olhar: 0.7 }) + chefe(3, 1025, 1240, 1.95, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.7 }) + curado(830, 1225, 1.95, t, { dir: -1, pose: "peito", olhar: 0.7 }) + clarao(480, 850, 560, 0.7) + J(480, 1250, 2.4, t, { pose: [[0, "maos"], [0.5, "prega"]], fala: 1, olhar: [[0, -0.6], [1, 0.6]] }));
  }, { tr: "luz", som: [[0.3, "passos"]] }),
  cena(1, "1a", "quem não entra pela porta", (t, d) => {
    const c = chaves(t, [[0, 640, 800, 1.15], [d, 480, 800, 1.04]]), h = d * 0.55, x = t < h ? lerp(-160, 210, sai(t / h)) : lerp(210, 40, ease((t - h) / (d - h)));
    return aprisco(c, t, "noite", { dentro: DORMEM(t) }) + luaCheia(c, 850, 380) + cam(c, porteiro(800, 1240, 2, t, { dir: -1, pose: "lampada", mao: g(0, 8, 0.9, lanterna(t)), cara: "serio", olhar: 0.4 }) + clarao(690, 960, 330, 0.55) + ladrao(x, 1265, 2.15, t, { dir: t < h ? 1 : -1, anda: "anda", pose: "nasPontas", cara: t < h ? "serio" : "surpresa", olhar: 0.6 }));
  }, { tr: "funde", musica: "noite", som: [[0.3, "passos"], [1.1, "passos"]] }),
  cena(1, "1a", "no aprisco das ovelhas,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 880);
    return pasto(c, t, "noite", { semFlor: 1 }) + luaCheia(c, 830, 390) + cam(c, dentroDoMuro("noite") + clarao(540, 1080, 520, 0.28) + rebanho(t, [["vovo", 180, 1090, 1.7], ["canela", 420, 1080, 1.65], ["carvao", 880, 1086, 1.7, { dir: -1 }], ["malha", 1130, 1110, 1.7, { dir: -1 }], ["malha", -90, 1110, 1.7, { k: 3 }], ["topete", 660, 1130, 1.75, { dir: -1 }], ["mel", 300, 1200, 1.95], ["pingo", 520, 1215, 1.9, { cara: [[0, "dorme"], [d * 0.45, "feliz"]], olhar: [[0, 0], [d * 0.6, 0.9]], cima: 0.6 }], ["canela", 1290, 1190, 1.8, { dir: -1, k: 5 }]], { cara: "dorme", deita: 1 }) + zzz(250, 900, t) + zzz(730, 900, t + 0.7));
  }, { som: [[0.4, "vento"]] }),
  cena(1, "1a", "mas sobe por outro lado,", (t, d) => {
    const c = zum(t, d, 1.05, 1.2, 420, 800), h = d * 0.5, y = t < h ? lerp(1330, 1200, ease(t / h)) : 1200 + 40 * Math.abs(S((t - h) * 9)) * Math.exp(-(t - h) * 2);
    return aprisco(c, t, "noite", { dentro: DORMEM(t) + ov("topete", 545, 1120, 1.55, t, { dir: -1, cara: [[0, "dorme"], [h, "susto"]], olhar: 0.8, cima: 0.5, orelha: 1, k: 2 }) }) + luaCheia(c, 830, 390) + cam(c, ladrao(230, y - 60, 2.2, t, { pose: "ergue", cara: [[0, "serio"], [h, "surpresa"]], olhar: 0.4, cima: 0.4, tomba: 6 + S(t * 9) * 4 }) + vezes(3, (i) => { const u = cl((t - h - i * 0.08) / 0.5); return u > 0 && u < 1 ? g(150 + i * 60, 1190 + 90 * u * u, 0.5, seixo(), 200 * u) : ""; }));
  }, { som: [[0.2, "passos"], [1, "batida"]] }),
  cena(1, "1a", "esse é ladrão e salteador.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12), x = 540, l = [["vovo", 60, 1130, 1.6, 1], ["canela", 230, 1165, 1.7, 1], ["mel", 850, 1165, 1.7, -1], ["carvao", 1010, 1130, 1.6, -1], ["malha", -140, 1150, 1.6, 1], ["topete", 1210, 1150, 1.6, -1]];
    return pasto(c, t, "noite", { semFlor: 1, semArvore: 1 }) + luaCheia(c, 850, 420, 110) + cam(c, ladrao(x, 1020, 1.95, t, { pose: "carrega", cara: [[0, "serio"], [0.7, "surpresa"]], olhar: [[0, 0], [0.7, -0.8], [1.4, 0.8]], mao: g(20, 30, 0.8, sacoVazio) }) + cerca(-760, 1860, 1100, 110, "noite", 5) + `<path d="M-760 1098 H1860 V2300 H-760Z" fill="#4d5678"/>` + l.map(([n, px, y, s, e], i) => ov(n, px, y + 60, s, t, { dir: e, cara: "susto", olhar: 0.6, cima: 0.8, orelha: 1, k: i })).join("") + ov("pingo", 540, 1240, 1.9, t, { cara: "susto", olhar: 0, cima: 0.9 }));
  }, { tr: "funde", som: [[0.5, "sombra"]] }),
  cena(2, "2", "Mas quem entra pela porta,", (t, d) => {
    const u = ease(t / d), x = lerp(-120, 330, u), c = chaves(t, [[0, 420, 780, 1.1], [d, 560, 780, 1.02]]);
    return aprisco(c, t, "madrugada", { dentro: DORMEM(t, { cara: [[0, "dorme"], [d * 0.5, "feliz"]], deita: 0, orelha: u }) }) + cam(c, clarao(180, 700, 700, 0.55), 0.3) + cam(c, porteiro(850, 1240, 2, t, { dir: -1, pose: [[0, "maos"], [d * 0.45, "acena"]], cara: "riso", olhar: 0.7 }) + pastor(x, 1255, 2.2, t, { anda: "anda", cara: "riso", olhar: 0.6 })) + bando(300 + 260 * t, 430, t, 4, "#6a4a5a");
  }, { tr: "luz", musica: "sereno", som: [[0.2, "passaros"], [0.7, "passos"]] }),
  cena(2, "2", "esse é o pastor das ovelhas.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), m = salto(t, 0.4, 46, 0.45);
    return aprisco(c, t, "ouro", { abre: 0, dentro: rebanho(t, [["mel", 330, 1090, 1.7, { dir: -1 }], ["topete", 560, 1078, 1.65], ["canela", 120, 1076, 1.6], ["carvao", 880, 1090, 1.6, { dir: -1 }], ["vovo", 1080, 1078, 1.6, { dir: -1 }], ["malha", -120, 1090, 1.6]], (i) => ({ cara: "riso", orelha: 0.7, fala: i % 2, olhar: 0.7, cima: 0.5 })) }) + clarao(540, 760, 620, 0.75) + cam(c, pastor(545, 1290, 2.6, t, { pose: [[0, "cajado"], [0.5, "cajadoAbre"]], cara: "riso", olhar: [[0, -0.6], [0.9, 0.5]] }) + ov("pingo", 270, 1290 + m, 1.9, t, { cara: "riso", olhar: 0.8, cima: 0.8 }));
  }, { som: [[0.5, "risada"]] }),
  cena(3, "3", "A este o porteiro abre,", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 560, 850), u = ease((t - 0.35) / 0.8);
    return aprisco(c, t, "ouro", { abre: u, dentro: rebanho(t, [["mel", 540, 1130, 1.6, { dir: -1 }], ["canela", 320, 1080, 1.5], ["vovo", 800, 1080, 1.5, { dir: -1 }], ["carvao", 150, 1074, 1.5], ["malha", 960, 1086, 1.5, { dir: -1 }], ["topete", 1180, 1080, 1.5, { dir: -1 }], ["topete", -80, 1080, 1.5, { k: 9 }]], { cara: "riso", orelha: 0.5 }) }) + cam(c, clarao(540, 1050, 380 * u, 0.35) + porteiro(lerp(300, 205, u), 1255, 2.15, t, { dir: 1, pose: "puxaLado", cara: "riso", olhar: 0.6 }) + pastor(890, 1270, 2.3, t, { dir: -1, pose: "cajado", olhar: 0.7 }));
  }, { som: [[0.3, "porta"]] }),
  cena(3, "3", "e as ovelhas ouvem a sua voz;", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 620, 860), q = (i) => 0.25 + i * 0.22;
    return pasto(c, t, "ouro", { semFlor: 1 }) + cam(c, ondas(330, 830, t * 1.4, 5, 1.05, "#fffbe0") + [["vovo", 1000, 1130, 1.7], ["carvao", 730, 1140, 1.75], ["canela", 930, 1220, 1.95], ["mel", 670, 1240, 2.05], ["topete", 1210, 1240, 2.05], ["malha", 1400, 1160, 1.9]].map(([n, x, y, s], i) => ov(n, x, y + salto(t, q(i), 34, 0.35), s, t, { dir: -1, orelha: [[0, 0], [q(i), 0], [q(i) + 0.25, 1]], cara: [[0, "feliz"], [q(i), "riso"]], baixa: [[0, 26], [q(i), 26], [q(i) + 0.25, -4]], cima: 0.4 })).join("") + pastor(250, 1275, 2.4, t, { pose: "cajado", fala: 1, cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  cena(3, "3", "ele chama as suas ovelhas pelo nome", (t, d) => {
    const c = [540, 780, 1.03], l = [["mel", 570, 1250, 2], ["topete", 760, 1170, 1.8], ["carvao", 960, 1250, 2]], q = d / 3, a = Math.min(2, Math.floor(t / q));
    return pasto(c, t, "ouro", { semFlor: 1 }) + clarao(230, 840, 520, 0.6) + cam(c, l.slice().sort((p, r) => p[2] - r[2]).map((v) => { const i = l.indexOf(v); return ov(v[0], v[1], v[2] + salto(t, i * q + 0.2, 80, 0.42), v[3], t, { dir: -1, cara: t > i * q + 0.15 ? "riso" : "feliz", fala: a === i ? 1 : 0, orelha: t > i * q ? 1 : 0.2, cima: 0.4 }); }).join("") + pastor(220, 1270, 2.55, t, { pose: "cajado", fala: 1, cara: "riso", olhar: 0.7 }) + g(560, 440, 0.95 * pop(t - a * q, 0.02, 0.28), `<path d="M-150 96 L-250 190 L-70 130Z" fill="#fff"/><rect x="-190" y="-150" width="380" height="290" rx="120" fill="#fff"/>${ov(l[a][0], -14, 74, 1.5, t, { semSombra: 1, cara: "riso", k: 1 })}`));
  }, { som: [[0.1, "estouro"], [0.8, "estouro"], [1.6, "estouro"]] }),
  cena(3, "3", "e as conduz para fora.", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.2], [d, 540, 800, 1.02]]), l = ["mel", "canela", "malha", "topete", "carvao", "vovo"];
    return aprisco(c, t, "ouro", { abre: 1, dentro: rebanho(t, [["malha", 220, 1080, 1.4], ["canela", 860, 1086, 1.4, { dir: -1 }], ["mel", 60, 1070, 1.4], ["topete", 1040, 1070, 1.4, { dir: -1 }]], { anda: "anda" }) }) + cam(c, l.map((n, i) => { const u = cl((t + 0.7 - i * 0.42) / 1.7), e = i % 2 ? 1 : -1; return [u, u <= 0 || u >= 1 ? "" : ov(n, 540 + e * 420 * u * u, lerp(1130, 1300, u), lerp(1.4, 2.2, u), t, { dir: e, anda: "anda", cara: "riso", k: i })]; }).sort((a, b) => a[0] - b[0]).map((v) => v[1]).join("") + pastor(170, 1230, 2, t, { pose: "cajado", cara: "riso", olhar: 0.7 }) + porteiro(910, 1230, 1.95, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.6 }) + ov("pingo", lerp(500, 640, ease(t / d)), 1290 - 60 * Math.abs(S(t * 6)), 2, t, { cara: "riso" }));
  }, { som: [[0.2, "passos"], [0.9, "passos"]] }),
  cena(4, "4", "Depois de fazer sair as suas ovelhas,", (t, d) => {
    const c = zum(t, d, 1.05, 1.18, 560, 880), h = d * 0.45, u = ease((t - h) / (d - h - 0.2));
    return aprisco(c, t, "ouro", { abre: 1, dentro: ov("vovo", lerp(620, 560, u), lerp(1130, 1215, u), lerp(1.7, 2, u), t, { deita: t < h ? 1 : 0, anda: t > h ? "anda" : 0, dir: -1, cara: [[0, "dorme"], [h * 0.75, "susto"], [h + 0.2, "feliz"]] }) }) + cam(c, (t < h ? zzz(590, 960, t) : "") + pastor(230, 1265, 2.35, t, { pose: [[0, "maos"], [0.4, "nasPontas"], [h, "acolhe"]], cara: "riso", olhar: 0.7, cima: -0.3, mao: "" }) + ov("mel", 830, 1270, 1.9, t, { dir: -1, cara: "riso", olhar: 0.8 }) + ov("pingo", 990, 1285, 1.9, t, { dir: -1, cara: "riso", k: 3 }) + ov("topete", 1170, 1260, 1.8, t, { dir: -1 }));
  }, { tr: "funde", som: [[0.9, "risada"]] }),
  cena(4, "4", "vai à frente delas,", (t, d) => {
    const x = 560 + t * 60, c = [x - 60, 790, 1.04];
    return pasto(c, t, "dia", { caminho: 1 }) + cam(c, rebanho(t, [["mel", x - 210, 1215, 1.75], ["canela", x - 380, 1190, 1.65], ["pingo", x - 270, 1268, 1.9], ["topete", x - 480, 1250, 1.75], ["malha", x - 640, 1200, 1.7], ["carvao", x - 760, 1250, 1.7]], { anda: "anda", cara: "riso", olhar: 0.7 }) + pastor(x + 60, 1240, 2.35, t, { anda: "anda", cara: "riso", olhar: 0.5 }) + g(x + 380 - t * 60, 720 + S(t * 3) * 40, 0.8, borboleta(t)));
  }, { som: [[0.2, "passos"], [1, "passaros"]] }),
  cena(4, "4", "e as ovelhas o seguem,", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, t / d)], pt = (u) => [540 + S(u * 5.4 + 0.5) * 430 * u ** 0.5, lerp(800, 1290, u ** 1.4)], largo = (u) => 16 + 120 * u ** 1.3, n = ["mel", "pingo", "canela", "topete", "malha", "vovo", "carvao", "mel", "pinga", "topete"], a = t * 0.05;
    const q = [[0.04 + a, 0]].concat(n.map((m, i) => [0.13 + a + i * 0.082, m]));
    return pasto(c, t, "dia", { semFlor: 0 }) + cam(c, vezes(70, (i) => { const u = i / 50, [x, y] = pt(u); return `<ellipse cx="${n1(x)}" cy="${n1(y + 6)}" rx="${n1(largo(u))}" ry="${n1(largo(u) * 0.36)}" fill="#efdcaa"/>`; }) + q.map(([u, m], i) => { const [x, y] = pt(u), [x2] = pt(u - 0.03), e = x2 > x ? 1 : -1, s = lerp(0.5, 1.75, u ** 1.2); return [y, m ? ov(m, x, y + (m === "pinga" ? -40 * Math.abs(S(t * 7)) : 0), s, t, { dir: e, anda: "anda", cara: "riso", k: i }) : pastor(x, y, s * 1.35, t, { dir: e, anda: "anda" })]; }).sort((p, r) => p[0] - r[0]).map((p) => p[1]).join("")) + bando(760 - t * 60, 420, t, 4, "#fff");
  }, { tr: "desliza", som: [[0.4, "passos"]] }),
  cena(4, "4", "porque conhecem a sua voz.", (t, d) => {
    const c = zum(t, d, 1, 1.08, 520, 860);
    return pasto([540, 780, 1.3], t) + clarao(430, 800, 620, 0.6) + cam(c, ov("canela", 1010, 1240, 2.3, t, { dir: -1, cara: "riso", orelha: 1, cima: 0.6 }) + pastor(400, 1370, 3, t, { pose: "cajado", fala: 1, cara: "riso", olhar: 0.6, cima: -0.4 }) + ondas(520, 760, t * 1.3, 4, 0.9, "#fff") + ov("mel", lerp(850, 735, ease(t / 0.8)), 1330, 2.6, t, { dir: -1, cara: [[0, "feliz"], [0.8, "reza"]], orelha: 1, tomba: -5 * ease(t / 0.8), cima: 0.6 }));
  }, { som: [[0.4, "coro"]] }),
  cena(5, "5a", "Não seguem um estranho;", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), v = (q) => t > q;
    return pasto(c, t, "tarde", { caminho: 1 }) + cam(c, ladrao(250, 1260, 2.3, t, { pose: [[0, "oferece"], [0.8, "estende"]], fala: 1, cara: "feliz", olhar: 0.7, mao: g(6, -6, 0.9, vezes(6, (i) => `<path d="M0 10 Q${-20 + i * 8} -30 ${-44 + i * 18} -62" stroke="${i % 2 ? "#7fb04a" : "#a3c25a"}" stroke-width="9" fill="none" stroke-linecap="round"/>`), S(t * 9) * 12) }) + [["vovo", 1040, 1160, 1.7], ["canela", 840, 1150, 1.6], ["mel", 700, 1235, 1.9], ["carvao", 920, 1255, 1.9], ["topete", 1200, 1240, 1.9]].map(([n, x, y, s], i) => ov(n, x, y, s, t, { dir: v(0.5 + i * 0.16) ? 1 : -1, cara: "feliz", baixa: v(0.5 + i * 0.16) ? -6 : 0, cima: v(0.5 + i * 0.16) ? 0.7 : 0, k: i })).join(""));
  }, { tr: "funde", musica: "caminho", som: [[0.2, "sombra"], [0.9, "passos"]] }),
  cena(5, "5a", "ao contrário, fogem dele,", (t, d) => {
    const c = [540, 790, 1.03];
    return pasto(c, t, "tarde", { caminho: 1 }) + cam(c, ladrao(210, 1250, 2.15, t, { pose: "abre", cara: "surpresa", olhar: 0.7 }) + [["vovo", 1.0, 1150, 1.6], ["canela", 0.85, 1165, 1.7], ["topete", 1.12, 1205, 1.8], ["mel", 0.92, 1240, 1.9], ["pingo", 1.25, 1275, 1.9], ["carvao", 0.78, 1285, 1.9]].map(([n, v, y, s], i) => { const x = 440 + i * 40 + t * 300 * v; return po11(x - 90, y, (t * 1.6 + i * 0.3) % 1.4, 0, 5, 0.8) + ov(n, x, y, s, t, { anda: "corre", cara: "susto", olhar: 0.7, k: i }); }).join(""));
  }, { som: [[0, "passos"], [0.4, "passos"], [0.9, "passos"]] }),
  cena(5, "5a", "porque não conhecem a voz dos estranhos.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 560, 840);
    return pasto(c, t, "tarde") + cam(c, `<g opacity=".95">${ondas(330, 830, t * 1.6, 4, 0.9, "#8a5a66")}</g>` + ladrao(225, 1255, 2.2, t, { pose: "grita", fala: 1, cara: "triste", olhar: 0.7 }) + cerca(560, 1860, 1236, 120, "tarde", 4) + [["canela", 760, 1.7], ["vovo", 960, 1.65], ["topete", 1180, 1.7], ["malha", 1370, 1.6]].map(([n, x, s], i) => ov(n, x, 1146, s, t, { dir: -1, cara: i % 2 ? "feliz" : "susto", orelha: -0.5, olhar: 0.7, k: i })).join("") + cerca(560, 1860, 1260, 96, "tarde", 6) + ov("pingo", 640, 1290, 1.9, t, { dir: -1, cara: "susto", orelha: -0.6 }) + pergunta(760, 850, 110, t, 0.4) + pergunta(970, 830, 96, t, 0.75));
  }, { som: [[0.5, "vento"]] }),
  cena(6, "6", "Jesus lhes disse esta parábola,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return praca10(c, t) + clarao(540, 820, 620, 0.7) + cam(c, curado(150, 1235, 2, t, { pose: "maos", olhar: 0.7 }) + P("mulher", 930, 1235, 1.95, t, { dir: -1, pose: "peito", olhar: 0.7, colo: { acordado: 1 }, k: 3 }) + J(530, 1260, 2.5, t, { pose: [[0, "prega"], [d * 0.6, "acolhe"]], fala: [[0, 1], [d - 0.5, 0]], cara: "feliz", olhar: [[0, 0.6], [1.2, -0.5]] }) + ov("pingo", 330, 1290, 1.7, t, { cara: "riso", olhar: 0.8, cima: 0.8 }) + P("menina", 740, 1285, 2.1, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6, cima: 0.6 }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  cena(6, "6", "mas eles não entenderam", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), l = [[1, 210, 1, "coca"], [0, 545, 1, "queixo"], [3, 880, -1, "abre"]];
    return praca10([540, 760, 1.25], t) + cam(c, chefe(4, -140, 1330, 2.2, t, { pose: "queixo", olhar: 0.7, cara: "surpresa" }) + chefe(2, 1220, 1330, 2.2, t, { dir: -1, pose: "maos", olhar: 0.7, cara: "surpresa" }) + l.map(([n, x, e, p], i) => chefe(n, x, 1370, 2.5, t, { dir: e, pose: p, cara: i % 2 ? "serio" : "surpresa", olhar: S(t * 3 + i * 2) * 0.8, cima: 0.3 })).join("")) + pergunta(215, 600, 130, t, 0.2) + pergunta(880, 600, 130, t, 0.6);
  }, { som: [[0.4, "risada"]] }),
  cena(6, "6", "o que ele lhes queria dizer.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 860), l = [["mel", 420, 1140], ["canela", 640, 1120], ["topete", 840, 1140]];
    return praca10([540, 780, 1.15], t) + cam(c, chefe(1, 170, 1260, 2.3, t, { pose: "queixo", cara: "surpresa", olhar: [[0, -0.4], [0.8, 0.8]], cima: -0.4 }) + chefe(3, 940, 1250, 2.2, t, { dir: -1, pose: "coca", cara: "serio", olhar: 0.7, cima: -0.3 }) + ov("carvao", 700, 1215, 1.9, t, { dir: -1, cara: "feliz", olhar: 0.4 }) + ov("mel", 480, 1255, 2.2, t, { dir: -1, cara: [[0, "feliz"], [0.9, "riso"]], olhar: 0.7, cima: 0.7, fala: [[0, 0], [0.7, 1], [1.5, 0]] }));
  }),
];
