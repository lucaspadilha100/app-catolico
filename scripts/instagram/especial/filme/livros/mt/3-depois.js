// inclui: 3-pecas.js
const trigal = (c, t, n = "ouro") => eira(c, t, n);
const planos = [
  M3(1, 11, "Eu vos batizo com água,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return margem([540, 740, 1.4], t, "dia") + cam(c, agua(t, 900, 1) + clarao(700, 760, 420, 0.7) + JOAO3(470, 1400, 3.1, t, { pose: [[0, "carrega"], [0.4, "ampara3"]], fala: 1, olhar: [[0, 0], [0.5, 0.5]], cima: -0.2 }) + (t > 0.45 ? `<ellipse cx="830" cy="960" rx="74" ry="20" fill="#bfe8fb"/>` + pingos(830, 975, 1230, t, 16) + escorre(860, 980, 90, 260, t, 8) : "") + agua(t, 1240, 0.94) + aneis3(840, 1262, t)) + vezes(5, (i) => estrelinha(760 + i * 40, 880 + S(t * 4 + i) * 34, 0.5 + 0.4 * S(t * 5 + i), t * 90));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "agua"], [1, "agua"]] }),
  M3(1, 11, "para vos levar à penitência.", (t, d) => {
    const h = d * 0.42, u = cl((t - h) / 0.5), c = zum(t, d, 1.02, 1.1);
    return rio(c, t, 1160, JOAO3(300, 1210, 2.3, t, { pose: [[0, "estende"], [h, "ombroM3"]], cara: [[0, "sereno"], [h + 0.5, "feliz"]], olhar: 0.7 }) + P("homem", 650, 1230, 2.25, t, { dir: -1, pose: t < h ? "carrega" : [[0, "carrega"], [h, "aoPeito3"], [h + 0.8, "ora"]], tomba: t < h ? -7 : 0, cara: [[0, "triste"], [h + 0.3, "surpresa"], [h + 0.7, "feliz"]], olhar: 0.5, cima: [[0, -0.7], [h, -0.6], [h + 0.4, 0.6]] }) + (u < 1 ? g(lerp(610, 830, u), lerp(1010, 1190, u * u), 1, pedrinha(0, 0, 1.7)) : ""), respingo(830, 1160, t, h + 0.42, 20, 0.7) + P("mulher2", 990, 1330, 1.9, t, { dir: -1, pose: "aoPeito3", cara: "feliz", olhar: 0.7 }), "dia");
  }, { som: [[1.3, "agua"]] }),
  M3(2, 11, "Mas aquele que vem depois de mim", (t, d) => {
    const u = ease((t - 0.3) / 0.8), c = chaves(t, [[0, 600, 800, 1.16], [d, 540, 770, 1]]), x = lerp(120, 250, t / d);
    return margem(c, t, "ouro") + cam(c, `<path d="M-1200 1000 Q-100 880 500 990 T2400 1080 V2500 H-1200Z" fill="#a9b86a"/><path d="M-500 940 Q0 900 330 1000 Q620 1090 520 1330 H820 Q900 1080 560 970 Q200 850 -500 900Z" fill="#f1d9a2"/>` + clarao(x, 900, 420 * u, 1) + raios(x, 890, 520 * u, t, 20, 0.5 * u) + P("jesus", x, lerp(945, 985, t / d), lerp(0.62, 0.8, t / d), t, { anda: "anda", cara: "feliz", olhar: 0.4 }) + JOAO3(790, 1300, 2.7, t, { dir: -1, pose: [[0, "peito"], [0.4, "aponta"]], fala: 1, olhar: 0.7, cima: 0.1 }) + P("menino", 1010, 1330, 1.9, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.8, cima: 0.3 }));
  }, { tr: "desliza", som: [[0.4, "coro"]] }),
  M3(2, 11, "é mais poderoso do que eu,", (t, d) => {
    const u = ease((t - 0.15) / (d * 0.7)), c = zum(t, d, 1, 1.05), y = lerp(1180, 660, u);
    return cam(c, ceu("noite"), 0.1) + op(1 - u, estrelas(t, 60, 800)) + op(u, cam(c, ceu("ouro"), 0.1)) + clarao(800, y, 500 + 700 * u, 1) + raios(800, y, 1500 * u, t, 28, 0.55 * u) + cam(c, op(ease((t - 0.35) / 0.8), P("jesus", 800, lerp(1420, 1200, u), 2.5, t, { pose: "maos", cara: "feliz", olhar: -0.2 })) + `<path d="M-1200 1130 Q300 1050 1000 1140 T2400 1120 V2500 H-1200Z" fill="${"#6f7a4a"}"/>` + JOAO3(185, 1250, 1.75, t, { pose: "lampada", mao: g(0, -18, 1, lamparina(t, 1 - 0.55 * u)), cara: [[0, "sereno"], [0.9, "riso"]], olhar: 0.7, cima: [[0, 0], [0.9, 0.7]] }) + g(80, 1290, 1.1, ovelha(t)));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  M3(2, 11, "e eu não sou digno", (t, d) => {
    const c = zum(t, d, 1.02, 1.16, 540, 860);
    return margem(c, t, "ouro") + doAlto3(t, 200, 0.8, 380) + cam(c, areia3(1120, "#d9b878") + JOAO3(560, 1240, 2.6, t, { dir: -1, ajoelha: [[0.1, 0], [0.7, 1]], pose: [[0, "maos"], [0.4, "aoPeito3"]], fala: 1, cara: "sereno", olhar: 0.4, cima: [[0, 0.4], [0.8, -0.6]], inclina: -6 }) + vezes(5, (i) => g(120 + i * 220, 1330, 0.8, flor(t, i, ["#fff", "#ffd35c"][i % 2]))));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  M3(2, 11, "nem de carregar as suas sandálias.", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, 900), h = d * 0.5;
    return margem([540, 740, 1.5], t, "ouro") + cam(c, areia3(1010, "#d9b878") + clarao(760, 1080, 420, 0.9) + JOAO3(330, 1200, 2.4, t, { ajoelha: 1, pose: [[0, "carrega"], [0.25, "ampara3"], [h, "aoPeito3"]], cara: [[0, "sereno"], [h + 0.2, "reza"]], olhar: [[0, 0.8], [h, 0.4]], cima: -0.6 }) + g(775, 1130, 0.92, `<ellipse cy="60" rx="330" ry="50" fill="#000" opacity=".12"/><path d="M-300 40 Q-320 -34 -210 -56 Q0 -86 210 -56 Q320 -34 300 40 Q200 84 0 84 Q-200 84 -300 40Z" fill="#b8ada3"/><path d="M-250 -10 Q0 -60 250 -10 Q200 44 0 48 Q-200 44 -250 -10Z" fill="#f3e6cc"/>`) + g(775, 1096, [1.15, 0.86], sandalias3(1)));
  }, { som: [[0.2, "passos"]] }),
  M3(3, 11, "Ele vos batizará no Espírito Santo", (t, d) => {
    const u = ease(t / (d * 0.75)), c = zum(t, d, 1.06, 1), y = lerp(190, 400, u);
    return ceu("madrugada") + op(u, ceu("ouro")) + cam(c, clarao(540, y, 900, 1) + raios(540, y, 1300, t, 26, 0.5) + feixe(540, y, 540, 1300, 60, 480, 0.55) + `<path d="M-1200 1140 Q540 1100 2300 1140 V2500 H-1200Z" fill="#9fb566"/>` + P("jesus", 540, 1190, 2.4, t, { pose: [[0, "aoPeito3"], [0.5, "abre"]], cara: "feliz", cima: 0.15 }) + g(540, y, 1.9, ave(t * 0.7, "#fffdf5")) + [["mulher", 130, 1300, 1.85], ["homem2", 330, 1370, 1.85], ["idosa", 750, 1370, 1.85], ["homem", 950, 1300, 1.85], ["idoso", -160, 1300, 1.85], ["mulher2", 1240, 1300, 1.85]].map(([p, x, yy, s], i) => P(p, x, yy, s, t, { ajoelha: 1, dir: x < 540 ? 1 : -1, pose: "ora", cara: i % 2 ? "reza" : "feliz", olhar: 0.4, cima: 0.8, k: i * 2 })).join("")) + vezes(5, (i) => `<path d="M${n1(-500 + ((t * 700 + i * 520) % 2500))} ${500 + i * 130} q120 -60 240 0 t240 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".45"/>`);
  }, { tr: "luz", musica: "gloria", som: [[0.1, "vento"], [0.8, "coro"]] }),
  M3(3, 11, "e no fogo.", (t, d) => {
    const c = zum(t, d, 1.1, 1), q = [["homem", 175, 1240, 1.95], ["idosa", 420, 1255, 1.95], ["homem2", 665, 1255, 1.95], ["mulher", 910, 1240, 1.95], ["idoso", -110, 1240, 1.95], ["mulher2", 1190, 1240, 1.95]];
    return ret("#2a1c44") + clarao(540, 180, 1000, 1) + raios(540, 140, 1400, t, 26, 0.45) + cam(c, `<path d="M-1200 1150 Q540 1110 2300 1150 V2500 H-1200Z" fill="#5a4668"/>` + g(540, 330 + S(t * 3) * 10, 1.7, ave(t * 0.7, "#fffdf5")) + q.map(([p, x, y, s], i) => { const v = sai((t - 0.1 - i * 0.06) / 0.55), topo = y - s * (p === "mulher2" ? 326 : 296); return clarao(x, y - 420, 300 * v, 0.8) + P(p, x, y, s, t, { dir: x < 540 ? 1 : -1, pose: "ora", cara: [[0, "reza"], [0.7, "feliz"]], cima: 0.7, olhar: 0.2, k: i * 2 }) + g(lerp(540, x, v), lerp(330, topo, v), 1.5 * cl(v * 1.4), chama(t + i)); }).join("")) + poeira(t, 18, "#ffd98a");
  }, { tr: "funde", som: [[0.1, "estouro"], [0.4, "coro"]] }),

  M3(4, 12, "Ele já tem a pá na mão", (t, d) => {
    const c = chaves(t, [[0, 730, 720, 1.5], [d, 540, 770, 1.02]]);
    return trigal(c, t) + clarao(480, 640, 760, 0.7) + cam(c, vezes(5, (i) => g(-330 + i * 440, 1240, 1.3, feixeT(t + i))) + P("jesus", 440, 1250, 2.55, t, { pose: "leva", cara: "sereno", olhar: 0.5, cima: 0.2, mao: pa(1, 5, vezes(9, (i) => `<ellipse cx="${-40 + i * 10}" cy="${-196 - (i % 3) * 13}" rx="8" ry="12" fill="#f0c659"/>`)) }));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  M3(4, 12, "e vai limpar bem o terreiro do trigo.", ["../lc/3-pregacao", "e vai limpar bem o terreiro do trigo."], { som: [[0.2, "vento"], [0.9, "vento"]] }),
  M3(5, 12, "Guardará o seu trigo no celeiro,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), h = 100 + 130 * ease(t / d);
    return ret("#6b3f24") + cam(c, `<rect x="-900" y="-400" width="2900" height="1560" fill="#8a5634"/>${vezes(20, (i) => `<rect x="${-900 + i * 150}" y="-400" width="10" height="1560" fill="#6b3f24"/>`)}<path d="M-900 330 L540 60 L1980 330" stroke="#5a3420" stroke-width="46" fill="none"/><path d="M360 1160 V620 Q540 470 720 620 V1160Z" fill="#fdeeb8"/>` + clarao(540, 820, 640, 0.95) + feixe(540, 600, 540, 1500, 170, 560, 0.4) + `<rect x="-900" y="1150" width="2900" height="1300" fill="#b07a45"/><path d="M640 1290 Q760 ${n1(1290 - h * 1.7)} 880 ${n1(1290 - h * 2)} Q1010 ${n1(1290 - h * 1.7)} 1150 1290Z" fill="#f0c659"/><path d="M-330 1290 Q-200 1010 -60 960 Q60 1010 150 1290Z" fill="#e6b53f"/>${vezes(26, (i) => `<ellipse cx="${n1(700 + sem(i) * 380)}" cy="${n1(1280 - sem(i + 9) * 70)}" rx="8" ry="12" fill="#d9a02f"/>`)}` + graos(880, 860, 1290 - h * 1.8, t, 22, 90) + P("jesus", 480, 1250, 2.35, t, { pose: "abre", cara: "feliz", olhar: 0.3 }) + g(880, 800, 1.1, `<path d="M-120 0 Q-130 -110 -40 -150 H60 Q130 -100 110 10 Q60 50 -20 44 Q-90 40 -120 0Z" fill="#d9b98a"/><path d="M-60 -148 Q10 -110 74 -146" stroke="#8a5a34" stroke-width="12" fill="none"/>`, 118) + g(330, 1330, 1.2, feixeT(t)) + P("mulher", 130, 1320, 1.95, t, { pose: "alegria", cara: "riso", olhar: 0.6, k: 2 }) + P("homem2", 1230, 1290, 1.95, t, { dir: -1, pose: "alegria", cara: "riso" }));
  }, { tr: "luz", som: [[0.2, "passos"], [0.8, "risada"]] }),
  M3(5, 12, "mas queimará a palha", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 820);
    return trigal(c, t, "tarde") + multiplica("#5a4a7a", 0.4) + cam(c, palha(-260, 940, t, 40, 1100) + fogueira(780, 1240, 1.7, t) + JOAO3(270, 1250, 2.1, t, { pose: "aoPeito3", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.1, "vento"], [0.7, "estouro"]] }),
  M3(5, 12, "num fogo que nunca se apaga.”", (t, d) => {
    const h = d * 0.42, u = ease((t - h) / 0.8), c = zum(t, d, 1, 1.08);
    return ret("#170f2a") + estrelas(t, 40, 700) + clarao(860, 900, 520, 0.9) + cam(c, `<path d="M-1200 1000 Q540 940 2300 1000 V2400 H-1200Z" fill="#2c2038"/>` + fogueira(880, 985, 0.95, t) + clarao(330, 960, 480 * u, 0.85) + `<path d="M-1200 1130 Q540 1090 2300 1150 V2400 H-1200Z" fill="#4a3a50"/>` + P("mulher2", lerp(760, 640, u), 1250, 1.95, t, { dir: -1, anda: u > 0.03 && u < 0.97 ? "anda" : 0, pose: "aoPeito3", cara: [[0, "surpresa"], [h + 0.5, "feliz"]], olhar: [[0, -0.6], [h, 0.6]] }) + farise3(lerp(1000, 890, u), 1245, 1.95, t, { dir: -1, anda: u > 0.03 && u < 0.97 ? "anda" : 0, pose: "aoPeito3", cara: [[0, "surpresa"], [h + 0.5, "sereno"]], olhar: [[0, -0.5], [h, 0.6]] }) + JOAO3(205, 1245, 2.2, t, { pose: [[0, "aoPeito3"], [h - 0.1, "estende"]], cara: "sereno", olhar: 0.7 }));
  }, { som: [[0.2, "vento"], [1.4, "passos"]] }),
];
