// inclui: ../ss/terca-ceia.js
// João 13,18-30: quem recebe, quem trai, e a noite
const outra = (d0, o = {}) => (t, d) => { const [a, b] = Array.isArray(o.z) ? o.z : [o.z ?? 1.15, (o.z ?? 1.15) + 0.06], z = lerp(a, b, ease(t / d)), [x, y] = o.em ?? [540, 820], [X, Y] = o.vai ?? [540, y], l = o.igual ? 1 : -1, t0 = o.t0 ?? 0; return `<g transform="translate(${X} ${Y}) scale(${n1(l * z * 1000) / 1000} ${n1(z * 1000) / 1000}) translate(${-x} ${-y})">${d0(t + t0, d + t0)}</g>`; };
const ve = (i, o) => outra(planosBase[i].d, o);
const Q13 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 13,${v}`, t, d, ...o });
const turma = (t, l, o = {}) => l.map(([n, x, y, s, q], i) => { const p = { dir: x < 540 ? 1 : -1, olhar: 0.7, cara: "feliz", pose: i % 2 ? "peito" : "maos", k: i * 1.7 + 1, ...o, ...(q ?? {}) }; return DOZE[n] ? ap(n, x, y, s, t, p) : P(n, x, y, s, t, p); }).join("");
const nuvensO = (t, y, n = 9) => vezes(n, (i) => nuvem(-640 + i * 290 + S(t * 0.6 + i) * 20, y + (i % 2) * 46, 1.7, 1, i % 3 ? "#fff6dc" : "#ffeab8"));
const escuro = (x, y, r, o = 0.85, cor = "#0b0a22") => `<radialGradient id="esc13" gradientUnits="userSpaceOnUse" cx="${n1(x)}" cy="${n1(y)}" r="${n1(Math.max(1, r))}"><stop offset=".25" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${o}"/></radialGradient><rect x="-1500" y="-1500" width="4080" height="4920" fill="url(#esc13)"/>`;
const casaFora = (x, y, s, t, u, dentro = "#ffe3a0") => clarao(x, y - 280 * s, 620 * s * u, 0.8) + g(x, y, s, `<rect x="-430" y="-760" width="860" height="770" fill="#e3c08c"/><rect x="250" y="-760" width="180" height="770" fill="#000" opacity=".06"/><rect x="-456" y="-790" width="912" height="42" rx="10" fill="#a57b52"/>${vezes(8, (i) => `<rect x="${-390 + (i % 2) * 610 + (i % 4 > 1 ? 40 : 0)}" y="${-690 + (i >> 1) * 170}" width="130" height="52" rx="10" fill="#000" opacity=".05"/>`)}<path d="M-190 0 V-430 Q0 -590 190 -430 V0Z" fill="${dentro}"/><path d="M-190 0 V-430 Q0 -590 190 -430 V0" fill="none" stroke="#7d5030" stroke-width="24"/>`);
const ruaNoite = (c, t) => cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 800), 0.1);

const planos = [
  Q13(21, 18, "Não digo isto de todos vós;", (t, d) => {
    const c = chaves(t, [[0, 330, 830, 1.12], [d, 760, 830, 1.12]]);
    return mesa3(t, c, clarao(400, 860, 640, 0.7) + turma(t, [["joao", 60, 1235, 2.1], ["andre", 330, 1240, 2.15], ["tome", 600, 1235, 2.1], ["judas", 890, 1240, 2.15, { dir: -1, cara: "triste", olhar: 0.3, cima: -0.7, pose: "peito" }], ["mateus", 1190, 1235, 2.1, { dir: -1 }], ["filipe", -210, 1230, 2.05]], { cara: "feliz", olhar: 0.6 }), { treva: 0.2, y: 1100 });
  }, { tr: "luz", musica: "sereno" }),
  Q13(21, 18, "eu sei quem escolhi.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return colinas(c, t, "ouro") + cam(c, turma(t, [["tiago", 60, 1120, 1.6], ["filipe", 230, 1105, 1.6], ["tome", 850, 1105, 1.6], ["mateus", 1020, 1120, 1.6], ["tadeu", -130, 1130, 1.6], ["simao", 1210, 1130, 1.6], ["menor", -310, 1140, 1.6], ["bartolomeu", 1390, 1140, 1.6]], { cara: "riso" }) + clarao(540, 880, 440, 0.8) + J(540, 1200, 2.25, t, { pose: "acolhe", cara: "feliz", olhar: [[0, -0.7], [0.8, 0.7]] }) + turma(t, [["joao", 200, 1265, 2], ["pedro", -30, 1250, 2], ["andre", 860, 1265, 2], ["judas", 1090, 1250, 2, { cara: "feliz" }]], { cara: "riso", cima: 0.4 }));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  Q13(22, 18, "Mas é preciso que se cumpra o que diz a Escritura:", ve(1, { z: [1, 1.06], em: [540, 860] }), { tr: "funde" }),
  Q13(22, 18, "‘Aquele que come o pão comigo", ve(2, { z: [1.12, 1.02], em: [540, 860] }), { musica: "tenso" }),
  Q13(22, 18, "levantará contra mim o seu calcanhar.’", ve(3, { z: [1.12, 1.02], em: [540, 860] }), { som: [[0.6, "sombra"]] }),
  Q13(23, 19, "Desde agora vos digo isto, antes que aconteça,", ve(4, { z: [0.96, 1.02], em: [540, 860] }), { tr: "funde", musica: "sereno" }),
  Q13(23, 19, "para que, quando acontecer,", (t, d) => {
    const c = [540, lerp(820, 780, t / d), 1.05];
    return cam(c, ceu("tarde"), 0.08) + multiplica("#4a3a6a", 0.4) + cam(c, clarao(540, 640, 700, 0.8), 0.6) + cam(c, `<path d="M-1200 1130 Q240 1090 540 960 Q840 1090 2300 1130 V2400 H-1200Z" fill="#4d3148"/>` + g(540, 978, 1.4, cruz(1, "#7a4f34", "#5a3826"))) + vezes(7, (i) => nuvem(-500 + i * 330 + t * 40, 330 + (i % 3) * 70, 1.7, 0.75, i % 2 ? "#4a4266" : "#5a5078")) + cam(c, ap("pedro", 200, 1290, 1.9, t, { pose: "ora", cara: "triste", olhar: 0.7, cima: 0.7 }) + ap("joao", 880, 1290, 1.9, t, { dir: -1, pose: "ora", cara: "triste", olhar: 0.7, cima: 0.7 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q13(23, 19, "creiais que eu sou.", ve(5, { z: [1.02, 1.12], em: [540, 860] }), { tr: "luz", som: [[0.2, "coro"]] }),
  Q13(24, 20, "Em verdade, em verdade vos digo:", (t, d) => sala([540, 760, 1.25], t, { treva: 0.15 }) + clarao(520, 800, 860, 0.9) + ap("joao", 60, 1420, 2.3, t, { pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.3 }) + J(580, 1460, lerp(2.95, 3.1, t / d), t, { dir: -1, pose: [[0, "peito"], [0.5, "acolhe"]], fala: 1, cara: "feliz", olhar: [[0, 0.7], [1.2, 0]] }), { tr: "funde", musica: "gloria" }),
  Q13(24, 20, "quem recebe aquele que eu enviar,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860), x = lerp(1000, 800, ease(t / 1.3));
    return colinas(c, t, "ouro") + cam(c, casaFora(330, 1190, 1.05, t, 0.8) + P("homem", 260, 1240, 2, t, { pose: [[0, "maos"], [0.5, "acolhe"]], cara: "riso", olhar: 0.7 }) + P("menino", 480, 1265, 2, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + ap("andre", x, 1250, 2.15, t, { dir: -1, anda: t < 1.3 ? "anda" : 0, pose: "peito", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "passos"], [0.9, "porta"]] }),
  Q13(24, 20, "a mim recebe;", (t, d) => {
    const c = zum(t, d, 1.1, 1.18, 560, 860), u = ease(t / 0.9);
    return colinas(c, t, "ouro") + cam(c, casaFora(240, 1190, 1.05, t, 0.8) + clarao(780, 860, 620 * u, 0.95) + raios(780, 800, 800 * u, t, 26, 0.35) + op(u, J(850, 1235, 2.3, t, { dir: -1, pose: "acolhe", cara: "riso", olhar: 0.7 })) + ap("andre", 590, 1265, 2.1, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + P("homem", 170, 1240, 2, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + P("menino", 370, 1270, 2, t, { pose: "ora", cara: "riso", olhar: 0.7, cima: 0.3 }));
  }, { som: [[0.1, "coro"]] }),
  Q13(24, 20, "e quem me recebe,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860);
    return casaDentro(c, t) + cam(c, clarao(560, 900, 560, 0.75) + P("mulher", 130, 1240, 2.05, t, { pose: "oferece", cara: "riso", olhar: 0.7 }) + J(570, 1235, 2.3, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.6 }) + P("menina", 350, 1275, 2.05, t, { pose: "abraca", cara: "riso", olhar: 0.7, cima: 0.4 }) + P("menino2", 800, 1275, 2.05, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.4 }) + P("homem2", 1000, 1240, 2.05, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + P("idoso", -80, 1235, 2, t, { pose: "ora", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.5, "risada"]] }),
  Q13(24, 20, "recebe aquele que me enviou.”", (t, d) => {
    const c = zum(t, d, 1.12, 1.02, 540, 840), u = ease(t / 1);
    return casaDentro(c, t) + feixe(540, -200, 540, 1300, 120, 620, 0.85 * u) + clarao(540, 200, 900 * u, 1) + raios(540, 160, 1300 * u, t, 30, 0.45) + cam(c, clarao(560, 900, 560, 0.75) + P("mulher", 130, 1240, 2.05, t, { pose: "ora", cara: "reza", cima: 0.8 }) + J(570, 1235, 2.3, t, { pose: "ora", cara: "feliz", olhar: 0, cima: 0.9 }) + P("menina", 350, 1275, 2.05, t, { pose: "ora", cara: "riso", cima: 0.9 }) + P("menino2", 800, 1275, 2.05, t, { dir: -1, pose: "ora", cara: "riso", cima: 0.9 }) + P("homem2", 1000, 1240, 2.05, t, { dir: -1, pose: "peito", cara: "reza", cima: 0.8 }) + P("idoso", -80, 1235, 2, t, { pose: "ora", cara: "reza", cima: 0.8 })) + poeira(t, 22, "#fff3c8");
  }, { som: [[0.1, "coro"]] }),

  Q13(25, 21, "Depois de dizer estas palavras,", ve(6, { z: [1.16, 1.06], em: [540, 860] }), { tr: "funde", musica: "tenso" }),
  Q13(25, 21, "Jesus ficou profundamente", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 850);
    return mesa3(t, c, clarao(560, 860, 640, 0.85) + turma(t, [["pedro", 880, 1240, 2.1, { cara: "surpresa" }], ["andre", 1120, 1235, 2.05, { cara: "surpresa" }], ["mateus", 0, 1235, 2.05]], { cara: "sereno", olhar: 0.7 }) + J(570, 1250, 2.45, t, { dir: -1, pose: "maos", cara: "triste", olhar: [[0, 0.5], [0.7, 0]], cima: [[0, 0], [0.7, -0.8]] }) + ap("joao", 270, 1250, 2.1, t, { pose: "peito", cara: [[0, "sereno"], [0.8, "triste"]], olhar: 0.7, cima: 0.4 }), { y: 1100 });
  }, {}),
  Q13(25, 21, "perturbado em espírito", ve(7, { z: [0.96, 1.04], em: [540, 860] }), { som: [[0.2, "vento"]] }),
  Q13(25, 21, "e declarou: “Em verdade, em verdade vos digo:", ve(8, { z: [0.98, 1.05], em: [540, 860] }), {}),
  Q13(25, 21, "um de vós me há de entregar.”", (t, d) => {
    const u = ease(t / 0.8);
    return sala([540, 760, 1.3], t, { treva: 0.55 }) + clarao(540, 820, 760, 0.8) + ap("filipe", 40, 1390, 2.3, t, { pose: [[0, "maos"], [0.6, "peito"]], cara: [[0, "feliz"], [0.6, "surpresa"]], olhar: 0.7 }) + ap("tiago", 1050, 1390, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.7, "peito"]], cara: [[0, "feliz"], [0.7, "surpresa"]], olhar: 0.7 }) + J(540, 1470, lerp(2.95, 3.2, ease(t / d)), t, { pose: "maos", fala: [[0, 1], [d - 0.5, 0]], cara: "triste", olhar: 0, cima: -0.2, lagrima: 1 }) + escuro(540, 900, lerp(1600, 1050, u), 0.6);
  }, { som: [[0.6, "sombra"]] }),
  Q13(26, 22, "Os discípulos olhavam uns para os outros,", ve(10, { z: [1.02, 1.08], em: [540, 860] }), { tr: "funde" }),
  Q13(26, 22, "sem saber de quem ele falava.", ve(11, { z: [1.08, 1], em: [540, 860] }), {}),
  Q13(27, 23, "Um dos seus discípulos, aquele a quem Jesus amava,", ve(12, { z: [0.96, 1.04], em: [540, 860] }), { tr: "funde", musica: "sereno" }),
  Q13(27, 23, "estava recostado à mesa junto ao peito de Jesus.", ve(13, { z: [1.02, 1.08], em: [540, 860] }), { som: [[0.6, "coro"]] }),
  Q13(28, 24, "Simão Pedro fez-lhe então um sinal e lhe disse:", ve(14, { z: [1.08, 1], em: [540, 860] }), { tr: "funde" }),
  Q13(28, 24, "“Quem é aquele de quem ele fala?”", ve(15, { z: [0.98, 1.06], em: [540, 860] }), {}),
  Q13(29, 25, "Aquele discípulo, então,", (t, d) => sala([540, 760, 1.3], t) + clarao(480, 820, 760, 0.85) + ap("joao", 500, 1450, lerp(3, 3.1, t / d), t, { pose: "peito", cara: "triste", olhar: [[0, -0.7], [0.7, 0.7]], cima: [[0, 0], [0.7, 0.4]] }) + J(1120, 1440, 2.8, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.3 }), { tr: "funde" }),
  Q13(29, 25, "reclinando-se sobre o peito de Jesus, perguntou-lhe:", ve(17, { z: [1.06, 1], em: [540, 860] }), {}),
  Q13(29, 25, "“Senhor, quem é?”", ve(18, { z: [1, 1.08], em: [540, 860] }), {}),
  Q13(30, 26, "Jesus respondeu:", ve(19, { z: [1.12, 1.18], em: [540, 860] }), { tr: "funde", musica: "tenso" }),
  Q13(30, 26, "“É aquele a quem eu der o pão molhado.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 880), u = ease((t - 0.3) / 0.8), v = ease((t - 1.6) / 0.6), y = lerp(lerp(700, 880, u), 760, v);
    return sala(c, t, { treva: 0.3 }) + cam(c, clarao(560, 860, 620, 0.9) + toalha(930, "") + g(520, 1010, 2.6, prato(1.3)) + g(980, 965, 1.1, lamparina(t)) + (t > 1.3 ? vezes(4, (i) => { const w = ((t - 1.3) * 1.2 + i / 4) % 1; return `<circle cx="${560 + i * 10}" cy="${n1(y + 60 + 110 * w)}" r="7" fill="#a8502f" opacity="${(1 - w).toFixed(2)}"/>`; }) : "") + g(560, y + 24, 1.7, bocado()) + maozona(690, y - 30, 150, 1.35, "#ffffff", PELE[0]));
  }, {}),
  Q13(31, 26, "E, molhando o pão, deu-o a Judas,", ve(21, { z: [1.02, 1.1], em: [540, 860] }), {}),
  Q13(31, 26, "filho de Simão Iscariotes.", ve(22, { z: [1.1, 1.02], em: [540, 860] }), {}),
  Q13(32, 27, "Logo depois do bocado, Satanás entrou nele.", ve(23, { z: [1.02, 1.12], em: [540, 860] }), { tr: "funde", som: [[0.4, "sombra"], [0.6, "vento"]] }),
  Q13(33, 27, "Jesus então lhe disse:", ve(24, { z: [1.02, 1.08], em: [540, 860] }), { tr: "funde" }),
  Q13(33, 27, "“O que fazes, faze-o depressa.”", ve(25, { z: [0.96, 1.02], em: [540, 860] }), {}),
  Q13(34, 28, "Mas nenhum dos que estavam à mesa entendeu", ve(26, { z: [1.14, 1.04], em: [540, 860] }), { tr: "funde", musica: "caminho" }),
  Q13(34, 28, "por que ele lhe dizia isso.", (t, d) => {
    const c = chaves(t, [[0, 640, 830, 1.12], [d, 420, 830, 1.12]]);
    return mesa3(t, c, clarao(540, 860, 640, 0.7) + turma(t, [["pedro", 120, 1240, 2.15, { cara: "surpresa", pose: "queixo" }], ["bartolomeu", 400, 1235, 2.1, { olhar: -0.7 }], ["menor", 680, 1240, 2.1, { cara: "surpresa" }], ["simao", 960, 1235, 2.1, { olhar: -0.6, pose: "queixo" }], ["tadeu", -160, 1230, 2.05], ["tome", 1230, 1230, 2.05]], { cara: "sereno", olhar: 0.7 }), { treva: 0.2, y: 1100 });
  }, {}),
  Q13(35, 29, "Alguns pensavam que,", ve(28, { z: [1.02, 1.1], em: [540, 860] }), { tr: "funde" }),
  Q13(35, 29, "como Judas era quem guardava a bolsa,", ve(29, { z: [1.12, 1.02], em: [540, 860] }), {}),
  Q13(35, 29, "Jesus lhe tinha dito:", ve(30, { z: [0.98, 1.04], em: [540, 860] }), {}),
  Q13(35, 29, "“Compra o que precisamos para o dia da festa”,", ve(31, { z: [1.02, 1.08], em: [540, 860] }), { tr: "luz", som: [[0.4, "passos"]] }),
  Q13(35, 29, "ou que desse alguma coisa aos pobres.", ve(32, { z: [1.08, 1.02], em: [540, 860] }), {}),
  Q13(36, 30, "Judas, então, recebeu o bocado", ve(33, { z: [1.04, 1.12], em: [540, 860] }), { tr: "funde", musica: "noite" }),
  Q13(36, 30, "e saiu imediatamente.", ve(34, { z: [1.02, 1.1], em: [540, 860] }), { som: [[0.3, "passos"], [0.9, "porta"]] }),
  Q13(36, 30, "E já era noite.", (t, d) => {
    const u = ease(t / (d * 0.9)), c = zum(t, d, 1.08, 1);
    return ruaNoite(c, t) + cam(c, `<path d="M-1200 1090 H2300 V2600 H-1200Z" fill="#23285a"/>` + g(-260, 1120, 1, casa(330, 640, "#474d86")) + g(1180, 1120, 1, casa(380, 760, "#474d86")) + clarao(760, 700, 620, 0.6) + sobrado(t, 760, 1130, 1.05, 1) + clarao(760, 640, 420, 0.5) + `<path d="M${n1(lerp(420, 230, u))} 1236 q-150 60 -330 150 l60 30 q200 -100 330 -172Z" fill="#0f1238" opacity=".55"/>` + ap("judas", lerp(420, 230, u), 1240, lerp(1.9, 2.05, u), t, { dir: -1, anda: "anda", cara: "triste", olhar: 0.5, cima: -0.6 })) + escuro(300, 1000, lerp(1700, 1100, u), 0.75);
  }, { tr: "funde", som: [[0.3, "vento"], [0.8, "passos"]] }),
];
