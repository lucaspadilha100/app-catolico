// inclui: 3-pecas.js
const tigelaMao3 = (m = 0) => g(8, 6, 0.85, tigela3(m));
const planos = [
  A3("1a", "Pedro e João subiam ao templo", (t, d) => {
    const c = [lerp(460, 610, ease(t / d)), 790, 1.05], y = (x) => 1290 - Math.max(0, x - 60) * 0.12;
    return temploA("ouro", { x: 760, z: 0.9 })(c, t) + cam(c, vezes(6, (i) => `<path d="M${60 + i * 190} ${1310 - i * 24} H2300 V2400 H${60 + i * 190}Z" fill="#f6d79c"/><path d="M${60 + i * 190} ${1310 - i * 24} H2300" stroke="#d1a05e" stroke-width="6"/>`) + turmaA(t, [["pedro", 330 + t * 42, y(330 + t * 42) + 10, 2.3, { anda: "anda", dir: 1, cara: "feliz", olhar: 0.5, pose: "maos" }], ["joao", 90 + t * 42, y(90 + t * 42) + 12, 2.25, { anda: "anda", dir: 1, cara: "riso", olhar: 0.6 }], ["avoh", 1190, 1190, 1.8, { dir: 1, anda: "anda" }], ["menino", -160 + t * 60, 1300, 1.9, { anda: "corre", dir: 1, cara: "riso" }]]) + g(860, 1206, 1, pomba15(t)) + g(960, 1196, 0.9, pomba15(t, 2))) + bando(150 + t * 110, 460, t, 5, "#fff");
  }, { tr: "luz", musica: "sereno", som: [[0.2, "passos"], [0.9, "passaros"]] }),
  A3("1a", "para a oração da hora nona.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780);
    return temploA("ouro", { x: 540 })(c, t) + cam(c, g(540, 1230, 2.1, relogioDeSol(lerp(28, 38, t / d))) + turmaA(t, [["pedro", 190, 1290, 2.1, { dir: 1, pose: "ora", cara: "feliz", olhar: 0.7 }], ["joao", 900, 1290, 2.1, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }], ["moca1", -90, 1270, 2, { pose: "ora", cara: "reza" }], ["homemA", 1170, 1270, 2, { pose: "ora", cara: "reza" }]]));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  A3("2a", "Levavam para lá um homem que não andava", (t, d) => {
    const c = [lerp(440, 640, ease(t / d)), 790, 1.05], x = 520 + t * 44, y = 1180 - Math.abs(S(t * 7)) * 6;
    return vila(c, t, "dia") + cam(c, quemA("filho3", x - 270, 1250, 2.15, t, { anda: "anda", dir: 1, cara: "feliz", pose: "parado" }) + quemA("parente2", x + 270, 1250, 2.15, t, { anda: "anda", dir: 1, cara: "feliz", pose: "parado" }) + noChao3("coxo", x, y - 40, 1.85, t, { cara: "triste", pose: "maos", olhar: 0.4, dir: 1 }) + `<path d="M${n1(x - 330)} ${n1(y - 40)} H${n1(x + 330)}" stroke="#7a4e29" stroke-width="22" stroke-linecap="round"/>` + [-1, 1].map((l) => `<circle cx="${n1(x + l * 268)}" cy="${n1(y - 40)}" r="26" fill="${PELE[l < 0 ? 1 : 2]}"/>`).join("") + g(x - 560, 1300, 1.05, caoA(t, 0, { anda: 1 })));
  }, { tr: "desliza", som: [[0.2, "passos"], [1, "passos"]] }),
  A3("2a", "desde que nasceu", lembraA((t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(560, 900, 480, 0.7) + quemA("moca1", 330, 1280, 2.4, t, { dir: 1, cara: "feliz", pose: "estende", olhar: 0.7, cima: -0.4 }) + g(690, 1240, 1.5, `<path d="M-120 -20 Q0 60 120 -20" stroke="#6b4426" stroke-width="18" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-128" rx="100" ry="34" fill="#fff4dc"/><circle cx="-52" cy="-146" r="38" fill="${PELE[1]}"/><path d="M-90 -152 Q-84 -188 -52 -186 Q-20 -184 -14 -152 Q-50 -168 -90 -152Z" fill="#6f6257"/><path d="M-70 -146 q8 7 16 0 M-46 -146 q8 7 16 0 M-58 -128 q7 5 14 0" stroke="${TINTA}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-128 -118 H128 L104 -6 Q0 24 -104 -6Z" fill="#a56d3f"/><path d="M-128 -118 H128 L124 -96 H-124Z" fill="#c48a55"/>`, S(t * 2.2) * 5) + quemA("parente1", 1000, 1280, 2.3, t, { dir: -1, cara: "feliz", pose: "noPeito", olhar: 0.7, cima: -0.4 }));
  }), { tr: "funde", musica: "noite", som: [[0.3, "vento"]] }),
  A3("2a", "e que todos os dias punham à porta do templo", (t, d) => {
    const c = [540, lerp(840, 780, ease(t / d)), 1.03], u = ease((t - 0.3) / 0.8);
    return formosa3("dia", { u: 1 })(c, t) + cam(c, turmaA(t, [["filho3", 150, 1270, 2, { dir: 1, pose: "estende", olhar: 0.7, cima: -0.3 }], ["parente2", 900, 1270, 2, { dir: -1, pose: "estende", olhar: 0.7, cima: -0.3 }]]) + noChao3("coxo", 525, lerp(1190, 1290, u), 2, t, { cara: "triste", pose: "maos" }) + turmaA(t, [["avo1", -160 + t * 30, 1220, 1.7, { anda: "anda", dir: 1 }], ["homemC", 1270 - t * 30, 1220, 1.7, { anda: "anda", dir: -1 }]]));
  }, { tr: "luz", musica: "sereno", som: [[0.7, "batida"]] }),
  A3("2a", "chamada Formosa,", (t, d) => {
    const c = [540, lerp(760, 640, ease(t / d)), lerp(1.02, 1.16, ease(t / d))];
    return formosa3("ouro", { u: 0.35 * ease((t - 0.3) / 1.2) })(c, t) + cam(c, clarao(540, 640, 620, 0.5) + vezes(8, (i) => estrelinha(300 + sem(i + 2) * 480, 460 + sem(i + 7) * 560, 0.8 + sem(i) * 0.5, t * 40, Math.max(0, S(t * 2.4 + i * 1.7)))) + g(330, 1190, 1, pomba15(t)) + g(760, 1196, 1, pomba15(t, 2)));
  }, { tr: "sobe", som: [[0.3, "porta"]] }),
  A3("2a", "para pedir esmola aos que entravam no templo.", (t, d) => {
    const c = [lerp(480, 600, ease(t / d)), 800, 1.05];
    return formosa3("dia", { x: 900 })(c, t) + cam(c, turmaA(t, [["homemB", 760 + t * 42, 1240, 2, { anda: "anda", dir: 1 }], ["moca2", 1020 + t * 42, 1230, 1.95, { anda: "anda", dir: 1 }], ["homemA", -260 + t * 50, 1230, 1.95, { anda: "anda", dir: 1 }]]) + noChao3("coxo", 340, 1300, 2.15, t, { dir: 1, cara: "triste", pose: "pede3", mao: tigelaMao3(1), olhar: 0.7, cima: 0.5, fala: 1 }) + turmaA(t, [["menina2", -20, 1300, 1.9, { dir: 1, pose: "maos", cara: "triste", olhar: 0.7 }]]));
  }, { tr: "desliza", som: [[0.3, "passos"]] }),
  A3("3a", "Quando ele viu Pedro e João,", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, 800);
    return formosa3("ouro", { x: 250 })(c, t) + cam(c, turmaA(t, [["pedro", 760 - t * 14, 1210, 1.9, { anda: "anda", dir: -1, olhar: 0.4 }], ["joao", 970 - t * 14, 1210, 1.85, { anda: "anda", dir: -1, olhar: 0.4 }], ["avoh", 1230, 1205, 1.75, { anda: "anda", dir: -1 }]]) + noChao3("coxo", 300, 1330, 2.5, t, { dir: 1, cara: "surpresa", pose: "maos", olhar: 0.8, cima: 0.4 }) + g(540, 1330, 1, tigela3(1)));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  A3("3a", "que estavam para entrar no templo,", (t, d) => {
    const c = [540, lerp(830, 770, ease(t / d)), 1.04];
    return formosa3("ouro", {})(c, t) + cam(c, turmaA(t, [["pedro", 420, 1225 - t * 6, 2, { anda: "anda", cima: 0.6, pose: "maos" }], ["joao", 660, 1225 - t * 6, 1.95, { anda: "anda", cima: 0.6, pose: "peito" }], ["homemC", -130, 1260, 1.9, { dir: 1 }], ["moca1", 1220, 1260, 1.9, { dir: -1, pose: "ora" }]]) + noChao3("coxo", 930, 1310, 1.9, t, { dir: -1, cara: "surpresa", pose: "maos", olhar: 0.8 }) + g(740, 1312, 0.9, tigela3(1)));
  }, { som: [[0.2, "passos"]] }),
  A3("3a", "pediu-lhes que lhe dessem alguma esmola.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return formosa3("ouro", { x: 900 })(c, t) + cam(c, turmaA(t, [["pedro", 760, 1280, 2.35, { dir: -1, olhar: 0.7, cima: -0.4, pose: "peito" }], ["joao", 1010, 1270, 2.2, { dir: -1, olhar: 0.7, cima: -0.4, pose: "maos" }]]) + noChao3("coxo", 300, 1320, 2.35, t, { dir: 1, fala: 1, cara: "triste", pose: "pede3", mao: tigelaMao3(1), olhar: 0.8, cima: 0.6 }));
  }, { tr: "funde" }),
  A3("4a", "Pedro, junto com João, fixou nele os olhos", (t, d) => {
    const c = zum(t, d, 1.02, 1.14, 540, 720);
    return formosa3("ouro", { x: 620 })(c, t) + cam(c, turmaA(t, [["joao", 830, 1380, 2.8, { dir: -1, olhar: 0.7, cima: -0.5, cara: "feliz", pose: "peito" }], ["pedro", 360, 1400, 2.95, { dir: -1, olhar: 0.7, cima: -0.5, cara: "feliz", pose: "maos" }], ["avo1", 1250, 1300, 2.3, { dir: -1, cara: "surpresa", olhar: 0.6 }], ["homemB", -190, 1300, 2.3, { dir: 1, olhar: 0.6 }]]));
  }, { tr: "funde", musica: "caminho", som: [[0.3, "vento"]] }),
  A3("4a", "e disse: “Olha para nós.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800), u = ease((t - 0.6) / 0.5);
    return formosa3("ouro", { x: 860 })(c, t) + cam(c, turmaA(t, [["pedro", 740, 1290, 2.5, { dir: -1, fala: 1, olhar: 0.7, cima: -0.4, cara: "feliz", pose: "noPeito" }], ["joao", 1020, 1275, 2.3, { dir: -1, olhar: 0.7, cima: -0.4, pose: "maos" }]]) + noChao3("coxo", 290, 1320, 2.35, t, { dir: 1, cara: u > 0.5 ? "surpresa" : "triste", pose: "maos", olhar: 0.8 * u, cima: lerp(-0.6, 0.7, u) }));
  }),
  A3("5a", "Ele os olhava com atenção,", (t, d) => {
    const c = zum(t, d, 1.03, 1.16, 540, 800);
    return formosa3("ouro", { x: 150 })(c, t) + cam(c, clarao(540, 880, 460, 0.5) + noChao3("coxo", 540, 1390, 3.1, t, { dir: 1, cara: "surpresa", pose: "maos", olhar: 0.6, cima: 0.7 }) + g(960, 1330, 1, passaroA(t, 0)) + g(60, 1340, 1.1, pomba15(t)) + turmaA(t, [["menino2", 1230, 1290, 2.2, { dir: -1, cara: "surpresa", olhar: 0.7 }], ["moca2", -190, 1290, 2.3, { dir: 1, olhar: 0.7 }]]));
  }, { tr: "funde" }),
  A3("5a", "esperando receber deles alguma coisa.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return formosa3("ouro", { x: 860 })(c, t) + cam(c, turmaA(t, [["pedro", 760, 1285, 2.4, { dir: -1, olhar: 0.7, cima: -0.4, cara: "feliz", pose: "maos" }], ["joao", 1020, 1275, 2.25, { dir: -1, olhar: 0.7, cima: -0.4, cara: "riso", pose: "peito" }]]) + noChao3("coxo", 290, 1320, 2.35, t, { dir: 1, cara: "feliz", pose: "pede3", mao: tigelaMao3(1), olhar: 0.8, cima: 0.7 }) + `<circle cx="330" cy="740" r="12" fill="#fff"/><circle cx="345" cy="696" r="19" fill="#fff"/><ellipse cx="320" cy="560" rx="170" ry="92" fill="#fff"/><circle cx="210" cy="520" r="70" fill="#fff"/><circle cx="410" cy="510" r="80" fill="#fff"/><circle cx="310" cy="480" r="80" fill="#fff"/>` + vezes(3, (i) => op(0.5 + 0.5 * Math.max(0, S(t * 1.6 - i * 0.5)), g(250 + i * 70, 560 - (i % 2) * 30, 0.9, `<circle r="26" fill="#c9a05a"/><circle r="17" fill="none" stroke="#8a6228" stroke-width="5"/>`))));
  }, { som: [[0.3, "passaros"]] }),
  A3("6a", "Pedro disse: “Não tenho prata nem ouro,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 770);
    return formosa3("ouro", { x: 620 })(c, t) + cam(c, turmaA(t, [["joao", 1010, 1320, 2.4, { dir: -1, olhar: 0.6, cima: -0.3 }]]) + at("pedro", 510, 1390, 3, t, { dir: -1, fala: 1, cara: "feliz", pose: "maos", olhar: 0.6, cima: -0.4 }) + g(330, 1300, 0.9, `<path d="M-60 0 Q-70 -70 -20 -86 L-34 -120 H34 L20 -86 Q70 -70 60 0Z" fill="#a8764a"/><path d="M-22 -86 H22" stroke="#6b4426" stroke-width="9"/><path d="M-30 -40 Q0 -20 30 -44" stroke="#7d5230" stroke-width="7" fill="none"/>`, 12) + turmaA(t, [["avoh", -190, 1300, 2.3, { dir: 1, olhar: 0.6 }]]));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  A3("6a", "mas o que tenho, isto te dou:", (t, d) => {
    const c = zum(t, d, 1.02, 1.11, 540, 800);
    return formosa3("ouro", { x: 860 })(c, t) + cam(c, clarao(560, 960, 400 * ease(t / 1.2), 0.9) + turmaA(t, [["joao", 1040, 1275, 2.25, { dir: -1, olhar: 0.7, cima: -0.4, cara: "riso", pose: "ora" }]]) + noChao3("coxo", 270, 1320, 2.35, t, { dir: 1, cara: "surpresa", pose: "maos", olhar: 0.8, cima: 0.7 }) + at("pedro", 790, 1290, 2.5, t, { dir: -1, fala: 1, cara: "feliz", pose: "estende", olhar: 0.7, cima: -0.4 }));
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  A3("6a", "em nome de Jesus Cristo Nazareno,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 750);
    return ceuA("ouro", 540, 640, 1200)(c, t) + cam(c, turmaA(t, [["jesus", 540, 1370, 2.95, { pose: "leva", dir: -1, cara: "feliz", olhar: 0.5, cima: -0.4 }]]) + nuvem(-180, 1300, 2.2, 1, "#fff8e6") + nuvem(1240, 1300, 2.2, 1, "#fff8e6"));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  A3("6a", "levanta-te e anda.”", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, 780);
    return formosa3("ouro", { x: 700 })(c, t) + cam(c, clarao(500, 900, 520, 0.8) + turmaA(t, [["joao", 1030, 1280, 2.3, { dir: -1, olhar: 0.7, cara: "riso", pose: "ergue" }]]) + noChao3("coxo", 250, 1320, 2.4, t, { dir: 1, cara: "surpresa", pose: "pasmoA", olhar: 0.8, cima: 0.8 }) + at("pedro", 740, 1295, 2.6, t, { dir: -1, fala: 1, cara: "riso", pose: "ergue", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.2, "batida"]] }),
  A3("7a", "E, tomando-o pela mão direita, levantou-o.", (t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, 800), u = ease((t - 0.7) / 1.1);
    return formosa3("ouro", { x: 900 })(c, t) + cam(c, clarao(500, 980, 480, 0.5 + 0.4 * u) + g(330, 1320, 2.3, esteira3()) + turmaA(t, [["joao", 1060, 1280, 2.25, { dir: -1, olhar: 0.7, cara: "surpresa", pose: "ora" }]]) + (u < 0.12 ? noChao3("coxo", 330, 1320, 2.3, t, { dir: 1, cara: "surpresa", pose: "estende", olhar: 0.8, cima: 0.7 }) : quemA("coxo", 330, lerp(1290, 1300, u), 2.3, t, { dir: 1, ajoelha: 1 - u, cara: u > 0.6 ? "riso" : "surpresa", pose: "estende", olhar: 0.8, cima: 0.6, inclina: (1 - u) * -6 })) + at("pedro", 850, 1295, 2.5, t, { dir: -1, cara: "riso", pose: "puxa3", olhar: 0.7, cima: -0.2, inclina: lerp(4, -4, u) }));
  }, { tr: "funde", som: [[0.7, "passos"], [1.2, "coro"]] }),
  A3("7a", "Na mesma hora as bases dos seus pés", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 980), u = ease((t - 0.6) / 1);
    return ret("#eec684") + cam(c, `<path d="M-1300 1130 H2400 V2400 H-1300Z" fill="#fbe2ac"/><path d="M-1300 1130 H2400" stroke="#d1a05e" stroke-width="8"/>` + g(540, 1236, 4.2, esteira3()) + clarao(540, 1130, 620 * u, 0.95) + raios(540, 1130, 700, t, 24, 0.4 * u) + pes3(t, u));
  }, { tr: "luz", som: [[0.5, "vento"], [0.8, "coro"]] }),
  A3("7a", "e as suas plantas ganharam firmeza.", (t, d) => {
    const c = [540, 980, 1.06], b = Math.max(0, S(t * 5)) * 70;
    return ret("#eec684") + cam(c, `<path d="M-1300 1130 H2400 V2400 H-1300Z" fill="#fbe2ac"/><path d="M-1300 1130 H2400" stroke="#d1a05e" stroke-width="8"/>` + g(540, 1236, 4.2, esteira3()) + clarao(540, 1130, 620, 0.9) + pes3(t, 1, { sobe: b }) + vezes(8, (i) => { const u = (t * 1.6 + i / 8) % 1, l = i % 2 ? 1 : -1; return `<circle cx="${n1(540 + l * (320 + u * 200))}" cy="${n1(1200 - u * 60)}" r="${n1(12 + u * 18)}" fill="#fff" opacity="${(0.5 * (1 - u)).toFixed(2)}"/>`; }));
  }, { som: [[0.2, "batida"], [0.8, "batida"], [1.4, "batida"]] }),
  A3("8a", "Dando um salto, pôs-se de pé", (t, d) => {
    const c = [540, 770, 1.05], v = t < 0.25 ? 0 : salto(t - 0.25, 0, 330, 0.95);
    return formosa3("ouro", { x: 540 })(c, t) + cam(c, clarao(540, 820, 620, 0.8) + g(540, 1320, 1.9, esteira3()) + turmaA(t, [["pedro", 130, 1285, 2.15, { dir: 1, cara: "riso", pose: "pasmoA", olhar: 0.7, cima: 0.7 }], ["joao", 950, 1285, 2.1, { dir: -1, cara: "riso", pose: "ergue", olhar: 0.7, cima: 0.7 }], ["avoh", -130, 1270, 2, { dir: 1, cara: "surpresa", olhar: 0.7 }], ["menina", 1220, 1280, 2, { dir: -1, cara: "surpresa", olhar: 0.7 }]]) + `<ellipse cx="540" cy="1312" rx="${n1(120 - Math.max(0, v) * 0.2)}" ry="14" fill="#000" opacity=".16"/>` + quemA("coxo", 540, 1300 + (v > 0 ? -v : v), 2.35, t, { voa: v ? 1 : 0, cara: "riso", pose: "alegria", cima: 0.4 }));
  }, { tr: "luz", som: [[0.2, "vento"], [1.2, "batida"], [1.3, "risada"]] }),
  A3("8a", "e começou a andar.", (t, d) => {
    const c = [lerp(440, 640, ease(t / d)), 790, 1.05];
    return formosa3("ouro", { x: 1000 })(c, t) + cam(c, g(120, 1310, 1.7, esteira3()) + g(300, 1322, 0.8, tigela3(1), 160) + turmaA(t, [["pedro", -60 + t * 30, 1262, 2.15, { anda: "anda", dir: 1, cara: "riso", olhar: 0.7 }], ["joao", -290 + t * 30, 1255, 2.1, { anda: "anda", dir: 1, cara: "riso", olhar: 0.7 }]]) + quemA("coxo", 430 + t * 74, 1300, 2.3, t, { anda: "anda", dir: 1, cara: "riso", pose: "abre", cima: -0.4, inclina: S(t * 5) * 5 }) + g(900, 1310, 1.1, galinha(t, 1, { bica: 5 })));
  }, { som: [[0.1, "passos"], [0.8, "passos"]] }),
  A3("8a", "Entrou com eles no templo,", (t, d) => {
    const c = [540, lerp(840, 740, ease(t / d)), lerp(1.02, 1.12, ease(t / d))], u = t / d;
    return formosa3("ouro", {})(c, t) + cam(c, turmaA(t, [["pedro", 320, lerp(1250, 1205, u), lerp(2, 1.85, u), { anda: "anda", cara: "riso", dir: 1, olhar: 0.6 }], ["joao", 770, lerp(1250, 1205, u), lerp(1.95, 1.8, u), { anda: "anda", cara: "riso", dir: -1, olhar: 0.6 }]]) + quemA("coxo", 545, lerp(1262, 1212, u) - pulo3(t, 40), lerp(2.05, 1.9, u), t, { voa: 1, cara: "riso", pose: "alegria" }) + turmaA(t, [["moca1", 40, 1290, 1.95, { dir: 1, cara: "surpresa" }], ["homemA", 1050, 1290, 1.95, { dir: -1, cara: "surpresa" }], ["menino", -180, 1290, 2, { dir: 1, cara: "riso" }], ["avo1", 1290, 1280, 1.9, { dir: -1, cara: "riso", pose: "ora" }]], { olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.9, "risada"]] }),
  A3("8a", "andando, saltando e louvando a Deus.", (t, d) => {
    const c = [lerp(430, 680, ease(t / d)), 770, 1.05], x = 250 + t * 150, h = Math.abs(S(t * 3.4)) * 190;
    return temploA("ouro", { x: 640 })(c, t) + cam(c, `<ellipse cx="${n1(x)}" cy="1290" rx="${n1(110 - h * 0.25)}" ry="13" fill="#000" opacity=".15"/>` + quemA("coxo", x, 1280 - h, 2.3, t, { voa: h > 20 ? 1 : 0, anda: h > 20 ? 0 : "corre", dir: 1, cara: "riso", fala: 1, pose: "ergue", cima: 0.7, inclina: S(t * 3.4) * 7 }) + turmaA(t, [["pedro", x - 330, 1255, 2, { anda: "corre", dir: 1, cara: "riso", olhar: 0.7 }], ["joao", x - 540, 1250, 1.95, { anda: "corre", dir: 1, cara: "riso", olhar: 0.7 }]]) + g(980, 1300, 1, pomba15(t)) + bando(700 + t * 90, 760 - t * 120, t * 1.4, 6, "#fff"));
  }, { tr: "desliza", som: [[0.4, "batida"], [1.2, "risada"], [1.8, "batida"]] }),
];
