// inclui: ramos-antigo.js
const planos = [
  cena("Zc 9,9", "zc1", "Exulta de imensa alegria, filha de Sião,", (t, d) => {
    const c = zum(t, d, 1.08, 1), a = sai((t - 0.25) / 0.9);
    return noiteAntiga(c, t, { estrela: [860, 470] }) + cam(c, clarao(540, 980, 620 * a, 0.8) + autor("zacarias", 540, 1235, 2.6, t, { pose: "segura", fala: [[0, 0], [0.5, 1]], cara: [[0, "feliz"], [0.6, "riso"]], olhar: [[0, 0], [1.2, 0.4], [d, -0.3]], cima: [[0, -0.5], [0.7, 0.2]] }) + clarao(540, 990, 330 * a, 0.75) + g(540, 990, 1, rolo(t, 0.98, lerp(0.14, 1, a), 5))) + placa("Zacarias", 540, 330, t, 0.3);
  }, { tr: "luz", som: [[0.3, "vento"], [0.9, "coro"]] }),
  cena("Zc 9,9", "zc1", "enche-te de júbilo, filha de Jerusalém!", profecia("zacarias", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), pulo = (k, q) => salto((t + k) % q, 0, 46, q);
    return [cam(c, vezes(10, (i) => g(-380 + i * 205, 905 - 46 * S(PI * (i / 9)), 0.7, casa(200, 220 + (i % 3) * 66, i % 2 ? "#e8cfa6" : "#f1dcb8"))) + terraNua(900) + P("mulher", 560, 1150 + pulo(0, 0.62), 2.1, t, { pose: "alegria", cara: "riso", olhar: S(t * 4) * 0.5, tomba: S(t * 5) * 6 }) + P("menina", 270, 1170 + pulo(0.2, 0.55), 1.95, t, { pose: "alegria", cara: "riso", olhar: 0.6 }) + P("menina2", 850, 1170 + pulo(0.4, 0.55), 1.95, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6, k: 4 }) + P("mulher2", -40, 1140, 1.95, t, { pose: "toca", cara: "riso", olhar: 0.6, k: 7 }) + P("idosa", 1180, 1140, 1.95, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6, k: 9 })), clarao(560, 330, 420, 0.5)];
  }, { abre: 1 }), { tr: "funde", som: [[0.3, "risada"]] }),
  cena("Zc 9,9", "zc2", "Eis que o teu rei virá a ti,", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 760), pts = [[330, 600], [290, 420], [420, 520], [540, 370], [660, 520], [790, 420], [750, 600]], traço = "M" + [...pts, pts[0]].map((p) => p.join(" ")).join(" L"), u = ease((t - 0.2) / 0.9);
    return noiteAntiga(c, t, { semChao: 1 }) + cam(c, clarao(540, 520, 520 * u, 0.6) + `<path d="${traço}" pathLength="1" stroke-dasharray="${u.toFixed(3)} 2" stroke="#ffe9ae" stroke-width="6" fill="none" stroke-linejoin="round"/>` + pts.map(([x, y], i) => clarao(x, y, 70 * pop(t, 0.15 + i * 0.1, 0.3), 1) + estrelinha(x, y, 1.7 * pop(t, 0.15 + i * 0.1, 0.3), t * 30)).join(""))
      + cam(c, `<path d="M-1200 1010 Q540 950 2300 1010 V2400 H-1200Z" fill="#2a2a63"/><path d="M500 975 Q560 1040 430 1110 Q250 1200 330 1420 H960 Q880 1220 690 1110 Q600 1050 580 975Z" fill="#f3d592" opacity="${n1(0.35 + 0.6 * u)}"/>` + [-330, 40, 1040, 1420].map((x, i) => g(x, 1130 + (i % 2) * 30, 1.2, palmeira(t, i))).join("")) + multiplica("#7f8ad8", 0.35) + cam(c, clarao(540, 980, 420 * u, 0.9));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  cena("Zc 9,9", "zc2", "justo e salvador.", profecia("zacarias", (t, d) => {
    const s = lerp(2.75, 2.95, ease(t / d));
    return [monte(900, 60, 1.2, "#cfc0a0") + terraNua(1010), clarao(560, 760, 720, 0.95) + raios(560, 740, 900, t, 28, 0.35) + P("jesus", 560, 1360, s, t, { pose: [[0, "peito"], [0.45, "acolhe"]], cara: "riso", olhar: [[0, -0.3], [1, 0.2]] })];
  }), { tr: "luz" }),
  cena("Zc 9,9", "zc3", "Ele é pobre e vem montado sobre uma jumenta,", profecia("zacarias", (t, d) => {
    const x = lerp(440, 660, t / d), y = 1130, s = 2, sobe = -Math.abs(S(t * 8)) * 8;
    return [monte(930, 60, 0.6, "#cfc0a0") + monte(990, 40, 2.4, "#c2ae86") + [-260, 1010, 1300].map((q, i) => g(q, 1040, 1.2, arvore(t, i))).join("") + terraNua(1060) + g(x, y, s, jumento(t, 1)), clarao(x, 760, 420, 0.8) + g(x - 28, y - 140 + sobe, s * 0.95, boneco({ tipo: "jesus", pose: "maos", cara: "feliz", olhar: 0.4, voa: 1 }, t))];
  }), { tr: "funde", som: [[0.2, "passos"], [1.2, "passos"]] }),
  cena("Zc 9,9", "zc3", "sobre o jumentinho, filho da jumenta.", profecia("zacarias", (t, d) => {
    const c = chaves(t, [[0, 500, 800, 1.02], [d, 600, 820, 1.12]]);
    return [cam(c, monte(930, 50, 1.6, "#cfc0a0") + terraNua(1040) + vezes(12, (i) => g(-420 + i * 170, 1090 + (i % 3) * 46, 0.7, flor(t, i, "#fff"))) + g(380, 1150, 2.2, jumento(t * 0.7)) + g(800 - 26 * S(t * 2), 1165 + salto(t, 0.9, 60, 0.45), 1.35, virado(jumento(t * 1.2)))), cam(c, clarao(720, 960, 360, 0.75))];
  }), { som: [[0.4, "passaros"]] }),
  cena("Mt 21,16", "mt16c", "‘Da boca das crianças e dos que ainda mamam", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return noiteAntiga(c, t, { estrela: [880, 460] }) + cam(c, clarao(540, 900, 720, 0.6) + harpista(225, 1225, 2.1, t, { fala: 1, cara: "riso", olhar: 0.6, cima: 0.3 }) + P("mulher", 610, 1235, 2.2, t, { pose: "carrega", cara: "riso", olhar: -0.3, cima: -0.4, colo: { acordado: 1 }, roupa: { tunica: "#e9c3a0", manto: "#5f8f8a", veu: "#5f8f8a" } }) + P("menino2", 915, 1270, 2.1, t, { dir: -1, pose: "alegria", fala: 2, cara: "riso", cima: 0.7, k: 3 }) + P("menina", 1230, 1260, 2.1, t, { dir: -1, pose: "alegria", fala: 1, cara: "riso", cima: 0.7, k: 6 }) + P("menino", -170, 1265, 2.1, t, { pose: "alegria", fala: 1, cara: "riso", cima: 0.7, k: 8 })) + notas(330, 760, t) + placa("Davi", 540, 320, t, 0.3);
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  cena("Mt 21,16", "mt16c", "tiraste o louvor perfeito’?”", profecia("davi", (t, d) => {
    const u = t / d, bebes = [[270, 1060, 2.1], [580, 980, 2.5], [860, 1060, 2.1], [-120, 1010, 2], [1220, 1010, 2]];
    return [terraNua(960) + bebes.map(([x, y, s], i) => g(x + 20, y - 20, s, nenem(t + i, { acordado: 1, manta: "#ffe9c9", pele: PELE[[2, 0, 1, 3, 4][i]] }))).join(""), clarao(560, 250, 760 * u, 0.9) + raios(560, 230, 900 * u, t, 24, 0.5) + vezes(16, (i) => { const v = (t * 0.5 + i / 16) % 1, b = bebes[i % 5]; return g(b[0] + S(v * 7 + i) * 46, b[1] - 130 - 640 * v, 1.5 * S(v * PI), `<path d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5Z" fill="#f2a92e"/>`, t * 90 + i * 30); })];
  }, { abre: 1 }), { som: [[0.2, "coro"], [0.6, "risada"]] }),
];
