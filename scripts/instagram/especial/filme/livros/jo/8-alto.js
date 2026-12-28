// inclui: 8-pecas.js
const nevoa = (t, o = 0.6, y = 960, cor = "#e9e4f2", n = 9) => vezes(n, (i) => nuvem(-660 + i * 270 + S(t * 0.8 + i) * 50 + t * 30, y + (i % 3) * 95, 1.7, o, cor));
const rua8 = (c, t, n = "dia") => vila(c, t, n);
const cruzLonge = (t, o = 1) => op(o, g(540, 900, 1, clarao(0, -260, 760, 1) + raios(0, -260, 980, t, 26, 0.45) + `<path d="M-1500 420 Q-300 -20 0 -10 Q300 -20 1500 420 V1200 H-1500Z" fill="#3a2a4c"/><path d="M-13 0 V-420 H13 V0Z M-130 -318 H130 V-292 H-130Z" fill="#2a1c38"/>`));

const planos = [
  V(1, 21, "Em outra ocasião, Jesus lhes disse:", (t, d) => {
    const x = lerp(250, 450, sai(t / d)), c = [540, 790, 1.04];
    return portico(c, t, "ouro") + cam(c, G(t, [["rute", 790, 1180, 1.95, { cara: "feliz" }], ["moco", 980, 1195, 1.95, { cara: "riso" }], [1, 1200, 1190, 2], [0, 1400, 1210, 2]]) + J(x, 1210, 2.4, t, { anda: t < d * 0.6 ? "anda" : 0, pose: t < d * 0.6 ? undefined : "prega", fala: t < d * 0.5 ? 0 : 1, olhar: 0.7 }) + ap("andre", x - 290, 1195, 2, t, { anda: t < d * 0.6 ? "anda" : 0, olhar: 0.6 }) + ap("filipe", x - 490, 1210, 2, t, { anda: t < d * 0.6 ? "anda" : 0, olhar: 0.6 }));
  }, { tr: "funde", musica: "sereno", som: [[0.2, "passos"]] }),
  V(1, 21, "“Eu me vou,", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.03];
    return campo(c, t, "tarde") + clarao(760, 560, 700, 0.8) + cam(c, J(lerp(440, 680, u), lerp(1220, 1110, u), lerp(2, 1.45, u), t, { anda: "anda", dir: t < 0.8 ? -1 : 1, olhar: 0.5, cara: "triste" }) + vezes(4, (i) => `<ellipse cx="${330 + i * 70}" cy="${1240 - i * 22}" rx="${15 - i}" ry="6" fill="#a8744a" opacity=".6"/>`));
  }, { som: [[0.2, "passos"], [0.8, "passos"]] }),
  V(1, 21, "e vós me buscareis,", (t, d) => {
    const c = chaves(t, [[0, 440, 800, 1.04], [d, 640, 800, 1.04]]), v = S(t * 3.2);
    return rua8(c, t, "noite") + cam(c, [[1, 220, 1], [3, 620, -1], [4, 1010, 1], [0, -190, 1], [2, 1360, -1]].map(([q, x, l], i) => clarao(x + 150 * l, 1000, 360, 0.75) + ch(q, x + 26 * v * (i % 2 ? 1 : -1), 1200 + (i % 2) * 24, 2.05, t, { dir: v * l > 0 ? 1 : -1, pose: "lampada", mao: lanterna(t + i, 0.8), cara: i % 2 ? "surpresa" : "serio", olhar: 0.7, cima: i === 1 ? -0.5 : 0.2 })).join(""));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  V(1, 21, "e morrereis no vosso pecado.", (t, d) => {
    const u = cl(t / (d * 0.85)), c = zum(t, d, 1.02, 1.12, 540, 850), l = u < 0.9 ? 1 - ease(u) * 0.8 : cl((1 - u) * 2);
    return ret("#171430") + clarao(662, 1010, 760 * l + 40, 0.95) + cam(c, `<path d="M-1300 1130 H2400 V2400 H-1300Z" fill="#3a2f4c"/><path d="M200 1130 H880 V1180 H200Z" fill="#5a4560"/><path d="M230 1180 H850 V1420 H230Z" fill="#4a3852"/>` + g(540, 1120, 3, lamparina(t, l)) + (u > 0.9 ? fumaca(640, 1030, t, 0.7, 4) : ""));
  }, { tr: "funde", som: [[0.4, "sombra"], [1.4, "vento"]] }),
  V(2, 21, "Para onde eu vou,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(860, 700, u), 1.03];
    return ceu("ouro") + clarao(540, 420, 1300, 1) + raios(540, 420, 1500, t, 30, 0.5) + cam(c, vezes(7, (i) => nuvem(-620 + i * 330 + S(t + i) * 16, 640 + (i % 2) * 80, 1.8, 1, "#fff4d8")) + `<path d="M490 470 L590 470 L760 1500 H320Z" fill="#fff9e6" opacity=".85"/>` + vezes(8, (i) => `<path d="M${n1(490 - i * 20)} ${n1(520 + i * i * 14)} H${n1(590 + i * 20)}" stroke="#f0cf80" stroke-width="${6 + i}" opacity=".7"/>`) + J(540, lerp(1210, 1130, u), lerp(2, 1.75, u), t, { anda: "anda", cara: "feliz", cima: 0.7, olhar: 0.1 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V(2, 21, "vós não podeis ir.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), h = Math.abs(S(t * 5)) * 50;
    return ceu("ouro") + clarao(540, 260, 1200, 1) + raios(540, 260, 1400, t, 30, 0.45) + vezes(8, (i) => nuvem(-660 + i * 300 + S(t + i) * 16, 470 + (i % 2) * 50, 1.6, 1, "#fff4d8")) + cam(c, `<path d="M-1300 1090 Q540 1050 2400 1090 V2400 H-1300Z" fill="#c9a861"/>` + ch(1, 330, 1210 - h, 2.15, t, { pose: "ergue", cara: "surpresa", cima: 0.9 }) + ch(4, 740, 1220, 2.15, t, { dir: -1, pose: "coca", cara: "surpresa", cima: 0.9 }) + ch(0, -80, 1210, 2, t, { cima: 0.9, pose: "queixo" }) + ch(3, 1150, 1210, 2, t, { dir: -1, cima: 0.9, pose: "maos" }));
  }, { som: [[0.3, "batida"]] }),
  V(3, 22, "Os judeus diziam então:", (t, d) => {
    const c = zum(t, d, 1.05, 1.14), u = sai(t / 0.6);
    return portico(c, t, "ouro") + cam(c, ch(0, lerp(120, 270, u), 1190, 2.2, t, { olhar: 0.7, tomba: 5 * u, pose: "queixo" }) + ch(3, lerp(960, 810, u), 1190, 2.2, t, { dir: -1, olhar: 0.7, tomba: 5 * u, pose: "maos" }) + ch(1, 540, 1225, 2.4, t, { pose: "cochicha", fala: 1, olhar: S(t * 5) * 0.8 }) + J(1330, 1180, 1.8, t, { pose: "maos", cara: "triste", olhar: 0.2 }) + G(t, [["tia", -160, 1190, 2, { pose: "ouvido", cara: "surpresa" }]]));
  }, { tr: "desliza", musica: "caminho", som: [[0.3, "passos"]] }),
  V(3, 22, "“Será que ele vai se matar,", (t, d) => patio([540, 760, 1.4], t, "ouro") + cre("avo", 250, 1490, 2.9, t, { pose: "nega", cara: [[0, "surpresa"], [0.7, "triste"]], olhar: 0.6, balanca: 1 }) + cre("avozinha", 830, 1500, 2.9, t, { dir: -1, pose: [[0, "boca"], [0.9, "peito"]], cara: "surpresa", olhar: 0.6 }) + G(t, [["ze", -260, 1470, 2.7, { cara: "triste" }], [4, 1340, 1470, 2.7, {}]]), { som: [[0.2, "sombra"]] }),
  V(3, 22, "já que diz:", (t, d) => portico([540, 760, 1.35], t, "ouro") + ch(2, 540, 1520, lerp(3.3, 3.5, t / d), t, { pose: [[0, "ombros"], [0.6, "um"]], fala: 1, olhar: S(t * 4) * 0.7 }) + ch(0, -200, 1460, 2.7, t, { olhar: 0.7, pose: "ouvido" }) + ch(3, 1290, 1460, 2.7, t, { dir: -1, olhar: 0.7, pose: "queixo" })),
  V(3, 22, "‘Para onde eu vou, vós não podeis ir’?”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), v = S(t * 2.6);
    return porta(c, t, "ouro") + cam(c, ch(1, 260, 1200, 2.1, t, { dir: v > 0 ? 1 : -1, pose: "aponta", cara: "surpresa", fala: 1, olhar: 0.8 }) + ch(4, 800, 1200, 2.1, t, { dir: v > 0 ? -1 : 1, pose: "aponta", cara: "surpresa", olhar: 0.8 }) + g(540, 1230, 1.35, vira(ovelha(t * 0.6), v > 0 ? 1 : -1)) + G(t, [["menino", 1090, 1240, 2, { pose: "ombros", cara: "surpresa" }], [0, -120, 1200, 2, { pose: "procura" }]]) + pergunta(540, 520, 190, t, 0.4));
  }, { som: [[0.5, "sombra"]] }),
  V(4, 23, "Mas Jesus lhes respondia:", (t, d) => {
    const c = chaves(t, [[0, 480, 800, 1.12], [d, 560, 800, 1.18]]);
    return portico(c, t, "ouro") + cam(c, clarao(420, 800, 520, 0.6) + J(430, 1210, 2.5, t, { pose: [[0, "maos"], [0.5, "calmo"]], fala: [[0, 0], [0.4, 1]], olhar: 0.6 }) + ch(1, 830, 1190, 2.1, t, { dir: -1, olhar: 0.7, cara: "serio" }) + ch(4, 1080, 1210, 2.1, t, { dir: -1, olhar: 0.7 }) + G(t, [["levita", 90, 1190, 2, { cara: "feliz" }], ["rute", -130, 1210, 2]]));
  }, { tr: "funde", musica: "sereno" }),
  V(4, 23, "“Vós sois daqui de baixo,", (t, d) => {
    const c = [540, lerp(760, 900, ease(t / d)), 1.12];
    return mercado(c, t) + cam(c, G(t, [[0, 260, 1200, 2, { pose: "mostra", mao: g(0, 0, 0.8, saco()), fala: 1 }], ["ze", 640, 1210, 2, { pose: "ombros", cara: "riso", fala: 1 }], ["tia", 930, 1200, 2, { pose: "quadril", cara: "riso" }], [3, -80, 1210, 2, { pose: "maos" }], ["moco", 1190, 1200, 2]]) + g(lerp(320, 700, t / d), 1290, 1.2, galinha(t, 0, { anda: 1 })));
  }, { tr: "desliza", som: [[0.4, "passos"]] }),
  V(4, 23, "e eu sou lá de cima.", (t, d) => {
    const u = ease(t / d);
    return ceu("ouro") + doAlto(t, 540, 1, lerp(300, 420, u), 460) + vezes(10, (i) => nuvem(-660 + i * 240 + S(t + i) * 18, lerp(980, 1090, u) + (i % 3) * 54, 1.8, 1, i % 3 ? "#fff6dc" : "#ffe9b0")) + J(540, 1220, lerp(2.3, 2.5, u), t, { pose: "abre", cara: "feliz", cima: 0.2, voa: 1, fala: 1 }) + vezes(7, (i) => nuvem(-620 + i * 340 + S(t * 0.8 + i) * 18, 1230 + (i % 2) * 40, 1.8, 1, "#fff"));
  }, { tr: "sobe", musica: "gloria", som: [[0.2, "coro"]] }),
  V(5, 23, "Vós sois deste mundo,", (t, d) => {
    const s = lerp(1.0, 1.08, t / d);
    return ceu("noite") + estrelas(t, 90, 1500) + clarao(540, 760, 620, 0.4) + g(540, 1230, s, g(0, 0, 1, mundo(430, t * 0.5)) + [-34, -12, 12, 34].map((a, i) => g(0, 0, 1, g(0, -424, 1, i % 2 ? casa(120, 110, "#e8cfa6", { luz: 1 }) : P(["homem", "homem", "mulher2", "fariseu"][i], 0, 0, 0.72, t, { anda: "anda", k: i })), a)).join(""));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  V(5, 23, "e eu não sou deste mundo.", (t, d) => {
    const u = ease(t / d);
    return ceu("noite") + estrelas(t, 120, 1700) + clarao(540, 600, 1100, 0.9) + raios(540, 620, 1300, t, 28, 0.42) + g(540, 1560, 1, mundo(560, t * 0.5)) + J(540, 1000 - 20 * u, 2.1, t, { pose: "abre", cara: "feliz", cima: -0.3, voa: 1 }) + vezes(5, (i) => nuvem(190 + i * 165 + S(t + i) * 10, 1010 + (i % 2) * 24, 0.9, 0.95, "#fff"));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V(6, 24, "Por isso eu vos disse", (t, d) => portico([540, 750, 1.35], t, "tarde") + clarao(540, 740, 720, 0.6) + J(540, 1490, lerp(3.2, 3.35, t / d), t, { pose: "peito", fala: 1, cara: "triste", olhar: [[0, -0.5], [d * 0.6, 0.4]] }) + ch(0, -230, 1460, 2.7, t, { olhar: 0.7 }) + ch(1, 1320, 1460, 2.7, t, { dir: -1, olhar: 0.7 }), { tr: "funde", musica: "tenso" }),
  V(6, 24, "que morrereis nos vossos pecados;", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.08, 1);
    return deserto12(c, t, "noite") + cam(c, ch(1, 330, 1190, 2, t, { pose: "guarda", cara: "triste", cima: -0.6 }) + ch(3, 760, 1200, 2, t, { dir: -1, pose: "guarda", cara: "surpresa", olhar: 0.6 }) + ch(4, -60, 1200, 2, t, { cara: "triste", cima: -0.4 }) + ch(0, 1130, 1200, 2, t, { dir: -1, cara: "triste", cima: -0.4 })) + multiplica("#4a4a86", 0.5) + nevoa(t, 0.4, 1040, "#3a3a66");
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(6, 24, "porque, se não crerdes em quem eu sou,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 850);
    return deserto12(c, t, "noite") + cam(c, g(745, 1190, 1.55, sarca(t)) + P("moises", 260, 1210, 1.7, t, { pose: "cobre2", cara: "surpresa", olhar: 0.7, cima: 0.2, ajoelha: 0 }) + g(-80, 1230, 1.2, ovelha(t * 0.5)) + g(-250, 1200, 1.1, ovelha(t * 0.4, 1)));
  }, { tr: "luz", som: [[0.2, "vento"], [0.7, "coro"]] }),
  V(6, 24, "morrereis no vosso pecado.”", (t, d) => {
    const u = ease((t - 0.5) / 0.9), c = zum(t, d, 1.03, 1.1);
    return vale(c, t) + cam(c, clarao(800, 850, 700, 0.95) + ch(4, 230, 1200, 2.1, t, { pose: [[0, "guarda"], [1, "queixo"]], cara: "triste", olhar: [[0, -0.6], [1, 0.6]] }) + J(790, 1200, 2.3, t, { dir: -1, pose: "daMao", cara: "triste", olhar: 0.7, inclina: 5 * u }) + ch(0, -120, 1210, 2, t, { dir: -1, cara: "triste", cima: -0.6 }));
  }, { tr: "funde", som: [[0.3, "sombra"]], pausa: 0.7 }),
  V(7, 25, "Perguntaram-lhe então: “Quem és tu?”", (t, d) => {
    const c = zum(t, d, 1.05, 1.18), u = ease(t / 0.8);
    return patio(c, t, "tarde") + cam(c, plateia(t, 1040, 1070, { boca: "a" }) + clarao(760, 820, 460, 0.6) + J(790, 1200, 2.3, t, { dir: -1, pose: "maos", olhar: 0.6 }) + ch(1, lerp(230, 330, u), 1210, 2.3, t, { pose: "oferece", fala: 1, cara: "serio", olhar: 0.7, tomba: 5 }) + ch(3, 60, 1190, 2.1, t, { olhar: 0.7, pose: "queixo" }) + G(t, [[4, -170, 1210, 2.1, {}], ["levita", 1130, 1190, 2, { cara: "surpresa" }], ["avozinha", 1340, 1210, 2]]));
  }, { tr: "funde", musica: "sereno", som: [[0.4, "sombra"]], pausa: 0.6 }),
  V(7, 25, "Jesus lhes respondeu:", (t, d) => patio([540, 750, 1.4], t, "tarde") + clarao(540, 740, 760, 0.8) + J(540, 1500, lerp(3.4, 3.6, t / d), t, { pose: "maos", cara: "feliz", olhar: [[0, -0.5], [0.6, 0]], fala: [[0, 0], [0.7, 1]] })),
  V(7, 25, "“Eu sou o princípio,", (t, d) => {
    const u = ease((t - 0.25) / (d * 0.6));
    return ret("#0b0d26") + estrelas(t, 130, 1900) + clarao(540, 700, 1500 * u, 1) + raios(540, 700, 1800 * u, t, 34, 0.6) + vezes(20, (i) => { const a = i * 2.4 + t * 0.25, r = (160 + i * 46) * u; return `<circle cx="${n1(540 + C(a) * r * 1.25)}" cy="${n1(700 + S(a) * r * 0.85)}" r="${n1(7 + (i % 4) * 5)}" fill="${["#ffe08a", "#bcd6ff", "#ffc3a0", "#fff"][i % 4]}" opacity="${n1(u)}"/>`; }) + op(u, `<circle cx="540" cy="700" r="${n1(110 * u)}" fill="#fffbe8"/>` + g(250, 1080, 1, mundo(105, t)) + `<circle cx="880" cy="1000" r="62" fill="#e9e4f2"/><circle cx="862" cy="986" r="11" fill="#cfc8de"/><circle cx="900" cy="1018" r="8" fill="#cfc8de"/>`);
  }, { tr: "luz", musica: "gloria", som: [[0.3, "explosao"], [0.6, "coro"]] }),
  V(7, 25, "eu mesmo que vos falo.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return patio(c, t, "ouro") + clarao(540, 700, 1000, 0.9) + cam(c, plateia(t, 1040, 1070) + J(540, 1200, 2.6, t, { pose: "peito", fala: 1, olhar: 0 }) + G(t, [["avozinha", 140, 1200, 2, { cara: [[0, "surpresa"], [0.9, "riso"]], cima: 0.2, pose: "maos" }], ["levita", 940, 1200, 2, { cara: "surpresa", pose: "peito" }], [4, -100, 1210, 2, { cara: "surpresa" }], [1, 1190, 1210, 2, { pose: "queixo" }]]));
  }, { tr: "luz", pausa: 0.7 }),
  V(8, 26, "Tenho muitas coisas para vos dizer e muito de que vos condenar.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), n = 11;
    return tesouro(c, t, "dia", { cofres: [] }) + cam(c, vezes(n, (i) => { const u = pop(t, 0.15 + i * 0.17, 0.45), l = i % 2 ? 1 : -1, k = Math.floor(i / 2); return g(540 + l * (300 + (k % 3) * 110), 1180 - Math.floor(k / 3) * 120 - (k % 3) * 60, 1.5 * u, rolinho(1, l * 6 + k * 4, k % 2 ? "#d9a858" : "#c98f48")); }) + J(540, 1200, 2.4, t, { pose: "ombrinhos", fala: 1, cara: "serio", olhar: S(t * 2) * 0.6 }) + G(t, [[2, -230, 1200, 2, { cima: 0.2, cara: "surpresa" }], [3, 1310, 1200, 2, { cima: 0.2, cara: "surpresa" }]]));
  }, { tr: "funde", musica: "sereno", som: [[0.4, "batida"], [1.4, "batida"]] }),
  V(8, 26, "Mas aquele que me enviou é verdadeiro,", (t, d) => {
    const u = ease(t / 0.9);
    return ceu("ouro") + doAlto(t, 540, u, 400, 440) + monte(1090, 50, 1, "#d6b264") + monte(1160, 30, 2, "#c79f50") + g(200, 1130, 0.9, oliveira(t, 1, OLIVA.ouro)) + g(-240, 1130, 1.1, oliveira(t, 2, OLIVA.ouro)) + g(1320, 1130, 1.1, oliveira(t, 3, OLIVA.ouro)) + J(540, 1220, 2, t, { pose: "ora", cara: "feliz", cima: 0.8 }) + g(820, 1230, 1.1, vira(pomba(t)));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V(8, 26, "e o que eu digo no mundo", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.06], [d, 640, 800, 1.06]]);
    return rua8(c, t, "ouro") + cam(c, J(280, 1200, 2.4, t, { pose: "conta", fala: 1, cara: "riso", olhar: 0.7, cima: -0.2 }) + G(t, [["menina2", 560, 1250, 2, { pose: "maos", cara: "riso", cima: 0.4 }], ["menino", 740, 1260, 2, { cara: "surpresa", cima: 0.4 }], ["rute", 930, 1195, 2.1, { cara: "riso" }], ["ze", 1150, 1200, 2.1], ["avo", 1350, 1210, 2], ["*joao", 30, 1190, 2], ["*tome", -180, 1200, 2]]));
  }, { tr: "funde", som: [[0.7, "risada"]] }),
  V(8, 26, "é o que dele aprendi.”", (t, d) => {
    const c = [540, lerp(800, 740, ease(t / d)), 1.1];
    return campo(c, t, "madrugada") + doAlto(t, 540, 0.8, 330, 340) + cam(c, g(140, 1160, 1.5, oliveira(t, 0, OLIVA.madrugada)) + baixo("jesus", 540, 1220, 2.3, t, { pose: "ora", cara: [[0, "reza"], [0.9, "feliz"]], cima: 0.7 }) + g(850, 1240, 1.2, vira(ovelha(t * 0.4))) + g(1230, 1160, 1.4, oliveira(t, 2, OLIVA.madrugada)));
  }, { tr: "luz", som: [[0.3, "vento"]], pausa: 0.6 }),
  V(9, 27, "Os judeus não entenderam que ele dizia", (t, d) => {
    const c = chaves(t, [[0, 420, 790, 1.08], [d, 640, 790, 1.08]]);
    return portico(c, t, "ouro") + cam(c, [[4, -110, "queixo"], [0, 150, "coca"], [1, 420, "ombros"], [3, 700, "queixo"], [2, 970, "coca"]].map(([q, x, p], i) => ch(q, x, 1195 + (i % 2) * 18, 2.15, t, { dir: S(t * 2.4 + i * 2) > 0 ? 1 : -1, pose: p, cara: i % 2 ? "surpresa" : "serio", olhar: 0.7, tomba: S(t * 2 + i) * 4 })).join("") + P("menino2", 1220, 1230, 2, t, { dir: -1, pose: "coca", cara: "surpresa" }) + pergunta(290, 430, 120, t, 0.3) + pergunta(560, 400, 120, t, 0.8) + pergunta(830, 430, 120, t, 1.3));
  }, { tr: "funde", musica: "caminho", som: [[0.4, "sombra"]] }),
  V(9, 27, "que Deus era seu Pai.", (t, d) => {
    const u = ease(t / 0.8), c = zum(t, d, 1.05, 1.12);
    return patio(c, t, "ouro") + doAlto(t, 560, u, 330, 320) + cam(c, J(470, 1200, 2.3, t, { pose: "abraco", olhar: 0.6, cara: "feliz", cima: 0.4 }) + P("menina", 740, 1250, 2.1, t, { dir: -1, pose: "apontaAlto", cara: "riso", cima: 0.8 }) + G(t, [["avozinha", 1000, 1195, 2, { pose: "peito", cara: "riso", cima: 0.6 }], [3, 120, 1200, 2, { pose: "procura", cara: "serio", cima: 0.6 }], [0, -130, 1210, 2, { pose: "queixo" }], ["levita", 1260, 1200, 2, { cima: 0.6 }]]));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V(10, 28, "Jesus lhes disse então:", (t, d) => patio([540, 750, 1.35], t, "tarde") + clarao(540, 740, 700, 0.6) + J(540, 1490, lerp(3.2, 3.4, t / d), t, { pose: "maos", fala: [[0, 0], [0.5, 1]], cara: "serio", olhar: [[0, 0.5], [d * 0.6, 0]] }) + ch(4, -230, 1460, 2.7, t, { olhar: 0.7 }) + G(t, [["rute", 1320, 1460, 2.7, { cara: "feliz" }]]), { tr: "funde", musica: "tenso" }),
  V(10, 28, "“Quando tiverdes levantado o Filho do Homem,", (t, d) => {
    const u = ease(t / d);
    return ceu("tarde") + `<g transform="translate(540 1000) scale(${n1(lerp(100, 112, u)) / 100}) translate(-540 -1000)">${cruzLonge(t)}</g>` + bando(200 + 200 * u, 380, t, 4, "#5a4060");
  }, { tr: "funde", som: [[0.3, "vento"], [1, "coro"]] }),
  V(10, 28, "então conhecereis quem eu sou,", (t, d) => {
    const u = ease((t - 0.5) / 0.7), c = zum(t, d, 1.04, 1.12);
    return ceu("tarde") + clarao(860, 420, 900, 0.95) + raios(860, 420, 1100, t, 24, 0.4) + cam(c, `<path d="M-1300 1120 Q540 1030 2400 1120 V2400 H-1300Z" fill="#7a4a4c"/>` + P("soldado", 330, lerp(1210, 1240, u), 2.4, t, { pose: [[0, "maos"], [0.7, "peito"]], cara: [[0, "surpresa"], [1.1, "triste"]], cima: 0.8, olhar: 0.6 }) + G(t, [["mulher", 700, 1200, 1.9, { dir: 1, cima: 0.8, pose: "ora", cara: "triste" }], ["idoso", 910, 1210, 1.9, { dir: 1, cima: 0.8, pose: "peito" }], [4, 60, 1210, 2, { cima: 0.8, olhar: 0.6, pose: "peito", cara: "triste" }], ["homem2", 1170, 1200, 1.9, { cima: 0.8, pose: "ora", cara: "reza" }], ["mulher2", -170, 1200, 1.9, { cima: 0.8, pose: "ora" }]]));
  }, { tr: "luz", musica: "sereno", som: [[0.5, "coro"]] }),
  V(10, 28, "e que nada faço por mim mesmo,", (t, d) => patio([540, 750, 1.35], t, "ouro") + doAlto(t, 540, 0.8, 300, 360) + J(540, 1480, lerp(3, 3.15, t / d), t, { pose: "ombrinhos", fala: 1, cara: "feliz", olhar: 0.1, cima: [[0, 0], [d * 0.5, 0.5]] })),
  V(10, 28, "mas falo assim como o Pai me ensinou.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1), x = (i) => 170 + i * 175;
    return campo(c, t, "ouro") + doAlto(t, 540, 0.85, 320, 380) + cam(c, clarao(540, 850, 420, 0.7) + J(540, 1160, 2.1, t, { pose: "prega", fala: 1, cara: "feliz", olhar: S(t * 2) * 0.5 }) + [["menino", 130], ["menina2", 330], ["menino2", 750], ["menina", 950], ["menina", -110], ["menino", 1190]].map(([n, xx], i) => baixo(n, xx, 1265, 1.8, t, { dir: xx < 540 ? 1 : -1, pose: "maos", cara: i % 2 ? "riso" : "feliz", cima: 0.4, olhar: 0.6, k: i })).join(""));
  }, { tr: "funde", som: [[0.4, "passaros"]] }),
  V(11, 29, "E aquele que me enviou está comigo", (t, d) => {
    const x = lerp(380, 640, t / d), c = [540, 790, 1.03];
    return campo(c, t, "tarde", { cidade: [860, 880, 0.45] }) + cam(c, clarao(x, 860, 620, 0.95) + raios(x, 800, 640, t, 20, 0.35) + J(x, 1210, 2.1, t, { anda: "anda", cara: "feliz", olhar: 0.5, cima: 0.2 }) + g(1180, 1160, 1.6, oliveira(t, 1, OLIVA.tarde)) + g(-200, 1160, 1.6, oliveira(t, 3, OLIVA.tarde)));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  V(11, 29, "e não me deixou sozinho,", (t, d) => {
    const c = [540, 780, lerp(1, 1.12, t / d)];
    return campo(c, t, "noite") + doAlto(t, 540, 0.75, 330, 300) + cam(c, g(170, 1165, 1.7, oliveira(t, 1, OLIVA.noite)) + g(980, 1165, 1.7, oliveira(t, 2, OLIVA.noite)) + baixo("jesus", 540, 1220, 2.2, t, { pose: "ora", cara: "feliz", cima: 0.8 }) + g(-260, 1160, 1.6, oliveira(t, 4, OLIVA.noite)) + g(1380, 1160, 1.6, oliveira(t, 5, OLIVA.noite)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V(11, 29, "porque eu sempre faço o que é do seu agrado.”", (t, d) => {
    const c = chaves(t, [[0, 400, 800, 1.05], [d, 680, 800, 1.05]]), u = ease((t - 0.3) / 0.7);
    return rua8(c, t, "dia") + clarao(540, 300, 900, 0.7) + cam(c, J(390, 1200, 2.4, t, { pose: "daMao", cara: "riso", olhar: 0.7, inclina: 5 }) + cre("avo", 700, lerp(1270, 1205, u), 2.05, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.6, cima: 0.2 }) + P("menina", 130, 1250, 2, t, { pose: "abraco", cara: "riso", cima: 0.4, olhar: 0.6 }) + G(t, [["tia", 960, 1200, 2.1, { pose: "aplaude", cara: "riso" }], ["ze", 1180, 1210, 2.1, { pose: "alegria", cara: "riso" }], ["*andre", -100, 1200, 2, { cara: "riso" }]]));
  }, { tr: "luz", som: [[0.6, "risada"]] }),
  V(12, 30, "Enquanto Jesus dizia estas palavras,", (t, d) => {
    const c = chaves(t, [[0, 540, 720, 1.25], [d, 540, 790, 1.02]]);
    return patio(c, t, "ouro") + cam(c, plateia(t, 1040, 1080) + clarao(540, 840, 420, 0.7) + J(540, 1190, 2.2, t, { pose: "prega", fala: 1, olhar: S(t * 2) * 0.6 }) + G(t, [["avozinha", 180, 1215, 1.9], ["levita", 890, 1215, 1.9], ["rute", -40, 1235, 1.9], ["moco", 1110, 1235, 1.9]]));
  }, { tr: "funde", musica: "gloria" }),
  V(12, 30, "muitos creram nele.", (t, d) => {
    const c = chaves(t, [[0, 380, 800, 1.06], [d, 700, 800, 1.06]]);
    return patio(c, t, "ouro") + clarao(540, 560, 900, 0.7) + cam(c, [["ze", -150], ["avozinha", 90], ["levita", 330], ["rute", 570], ["avo", 810], ["tia", 1050], ["moco", 1290]].map(([n, x], i) => { const u = ease((t - 0.1 - i * 0.2) / 0.4); return clarao(x, 800, 280 * u, 0.9 * u) + cre(n, x, 1195 + (i % 2) * 22, 2.1, t, { dir: 1, pose: u > 0.4 ? ["peito", "maos"][i % 2] : "soltos", cara: u > 0.4 ? "riso" : "surpresa", cima: 0.25 * u, olhar: 0.3 }); }).join("") + P("menino", 450, 1270, 1.8, t, { pose: "alegria", cara: "riso" }) + P("menina", 930, 1275, 1.8, t, { pose: "alegria", cara: "riso" }));
  }, { tr: "luz", som: [[0.3, "coro"], [1, "risada"]], pausa: 0.8 }),
];
POSES.cobre2 = (t) => ({ d: [70, -238 + S(t * 3) * 3], e: [-50, -90], frente: 1 });
