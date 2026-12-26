// inclui: ../ss/terca-pedro.js
// João 13,31-38: a glória, o mandamento novo e Pedro
const outra = (d0, o = {}) => (t, d) => { const [a, b] = Array.isArray(o.z) ? o.z : [o.z ?? 1.15, (o.z ?? 1.15) + 0.06], z = lerp(a, b, ease(t / d)), [x, y] = o.em ?? [540, 820], [X, Y] = o.vai ?? [540, y], l = o.igual ? 1 : -1, t0 = o.t0 ?? 0; return `<g transform="translate(${X} ${Y}) scale(${n1(l * z * 1000) / 1000} ${n1(z * 1000) / 1000}) translate(${-x} ${-y})">${d0(t + t0, d + t0)}</g>`; };
const ve = (i, o) => outra(planosBase[i].d, o);
const Q13 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 13,${v}`, t, d, ...o });
const turma = (t, l, o = {}) => l.map(([n, x, y, s, q], i) => { const p = { dir: x < 540 ? 1 : -1, olhar: 0.7, cara: "feliz", pose: i % 2 ? "peito" : "maos", k: i * 1.7 + 1, ...o, ...(q ?? {}) }; return DOZE[n] ? ap(n, x, y, s, t, p) : P(n, x, y, s, t, p); }).join("");
const nuvensO = (t, y, n = 9) => vezes(n, (i) => nuvem(-640 + i * 290 + S(t * 0.6 + i) * 20, y + (i % 2) * 46, 1.7, 1, i % 3 ? "#fff6dc" : "#ffeab8"));
const escuro = (x, y, r, o = 0.85, cor = "#0b0a22") => `<radialGradient id="esc13" gradientUnits="userSpaceOnUse" cx="${n1(x)}" cy="${n1(y)}" r="${n1(Math.max(1, r))}"><stop offset=".25" stop-color="${cor}" stop-opacity="0"/><stop offset="1" stop-color="${cor}" stop-opacity="${o}"/></radialGradient><rect x="-1500" y="-1500" width="4080" height="4920" fill="url(#esc13)"/>`;
const de = (f, v, t, nome, i, como, o = {}) => ({ ...Q13(f, v, t, () => ret("#777"), o), de: [nome, i], como });
const caminhoLuz = (c, t, u = 1) => cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + cam(c, clarao(690, 560, 1000, 1) + raios(690, 540, 1400, t, 32, 0.45), 0.5) + cam(c, monte(980, 70, 1, "#c99a7a") + `<path d="M-1200 1180 Q200 1130 600 990 Q900 900 2300 960 V2400 H-1200Z" fill="#a8925a"/><path d="M-560 2300 Q-60 1420 260 1230 Q640 1050 690 935 L745 935 Q760 1050 640 1160 Q470 1330 420 2300Z" fill="#fbe9bd"/>`);
const espalha = (t) => vezes(8, (i) => g(-260 + i * 230, 1240 + (i % 2) * 40, 1.1 * pop(t, 0.2 + i * 0.06, 0.4), flor(t, i, ["#fff", "#ffd98a", "#ffb9cb"][i % 3])));

const planos = [
  Q13(41, 31, "Depois que ele saiu, Jesus disse:", ve(0, { z: [1.14, 1.04], em: [540, 860] }), { tr: "luz", musica: "gloria", som: [[0.4, "vento"]] }),
  Q13(41, 31, "“Agora o Filho do Homem é glorificado,", ve(1, { z: [0.96, 1.02], em: [540, 860] }), { som: [[0.4, "coro"]] }),
  Q13(41, 31, "e Deus é glorificado nele.", ve(2, { z: [1.14, 1.04], em: [540, 800] }), { tr: "luz" }),
  Q13(42, 32, "Se Deus é glorificado nele,", (t, d) => {
    const c = [540, lerp(800, 760, t / d), lerp(1.04, 1.12, t / d)];
    return cam(c, ceu("madrugada"), 0.08) + cam(c, clarao(540, 640, 900, 1) + raios(540, 620, 1300, t, 32, 0.45), 0.6) + cam(c, `<path d="M-1200 1130 Q240 1090 540 950 Q840 1090 2300 1130 V2400 H-1200Z" fill="#5a3f56"/>` + g(540, 968, 1.7, cruz(1, "#8a5a34", "#6b4426")) + clarao(540, 560, 300, 0.7) + P("maria", 225, 1290, 2, t, { pose: "ora", cara: "triste", olhar: 0.7, cima: 0.8 }) + ap("joao", 850, 1290, 2, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.7, cima: 0.8 }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  Q13(42, 32, "também Deus o glorificará em si mesmo,", ve(4, { z: [0.96, 1.02], em: [540, 800] }), {}),
  Q13(42, 32, "e logo o glorificará.", ve(5, { z: [1.02, 1.12], em: [540, 860] }), { som: [[0.3, "passaros"]] }),

  Q13(43, 33, "Filhinhos, ainda estou convosco", ve(6, { z: [0.98, 1.06], em: [540, 860] }), { tr: "funde", musica: "sereno", som: [[0.5, "vento"]] }),
  Q13(43, 33, "por pouco tempo.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 880);
    return sala(c, t, { treva: 0.4 }) + cam(c, clarao(540, 820, 640, 0.95) + turma(t, [["joao", 180, 1150, 1.9], ["andre", 900, 1150, 1.9], ["filipe", -80, 1140, 1.8], ["tome", 1160, 1140, 1.8]], { cara: "triste", olhar: 0.7, pose: "peito" }) + toalha(1080, "") + g(540, 1070, 2.2, `<path d="M-60 0 Q-70 22 0 24 Q70 22 60 0Z" fill="#c9954a"/>${vela(t, 1, 1.1)}<path d="M-17 -40 q-14 8 -10 30 h54 q4 -22 -10 -34Z" fill="#fbf3df"/>`));
  }, {}),
  Q13(43, 33, "Vós me procurareis;", (t, d) => {
    const x = t * 40, c = zum(t, d, 1.04, 1.12);
    return cam(c, ceu("madrugada"), 0.08) + cam(c, estrelas(t, 40, 500), 0.1) + cam(c, monte(980, 60, 1, "#5f6a8a"), 0.4) + cam(c, `<path d="M-1200 1110 Q540 1060 2300 1110 V2400 H-1200Z" fill="#6a7a5a"/>` + g(980, 1120, 1.5, oliveira(t, 1, 1)) + g(-120, 1120, 1.6, oliveira(t, 2, 1)) + clarao(330 + x, 900, 460, 0.6) + ap("pedro", 230 + x, 1250, 2.3, t, { anda: "anda", pose: "lampada", mao: g(6, -14, 0.8, lamparina(t)), cara: "surpresa", olhar: [[0, 0.7], [0.9, -0.7]] }) + ap("joao", 740 + x, 1260, 2.2, t, { anda: "anda", cara: "surpresa", olhar: [[0, -0.5], [0.7, 0.7]], cima: 0.2 }));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  Q13(43, 33, "e o que eu disse aos judeus,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return templo(c, t) + cam(c, clarao(420, 860, 520, 0.7) + J(400, 1225, 2.25, t, { pose: "acolhe", fala: 1, cara: "sereno", olhar: 0.7 }) + P("fariseu", 760, 1250, 2.05, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.7 }) + P("homem2", 960, 1255, 2.05, t, { dir: -1, pose: "queixo", cara: "sereno", olhar: 0.7 }) + P("mulher", 1170, 1245, 2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + P("idoso", 90, 1250, 2, t, { pose: "maos", cara: "sereno", olhar: 0.7 }) + P("homem", -110, 1245, 2, t, { pose: "peito", cara: "sereno", olhar: 0.7 }));
  }, { tr: "funde" }),
  Q13(43, 33, "‘Para onde eu vou,", (t, d) => {
    const u = t / d, c = [540, 800, lerp(1.02, 1.08, u)];
    return caminhoLuz(c, t) + cam(c, J(lerp(500, 600, u), lerp(1230, 1160, u), lerp(2.1, 1.85, u), t, { anda: "anda", cara: "feliz", olhar: 0.6, cima: 0.4 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  Q13(43, 33, "vós não podeis ir’,", (t, d) => {
    const c = [540, lerp(840, 800, t / d), 1.08];
    return caminhoLuz(c, t, 0.7) + cam(c, clarao(716, 860, 300, 0.9) + turma(t, [["andre", 110, 1290, 2.2, {}], ["tiago", 330, 1300, 2.2, { pose: "estende" }], ["joao", 920, 1300, 2.2, {}], ["filipe", -110, 1285, 2.1, {}], ["mateus", 1150, 1285, 2.1, {}]], { cara: "triste", olhar: 0.7, cima: 0.4 }));
  }, {}),
  Q13(43, 33, "isso mesmo eu vos digo agora.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 850);
    return sala(c, t, { treva: 0.25 }) + cam(c, clarao(540, 860, 700, 0.9) + turma(t, [["tiago", 70, 1220, 2, {}], ["andre", 1010, 1220, 2, {}], ["mateus", -160, 1210, 1.95, {}], ["tadeu", 1240, 1210, 1.95, {}]], { cara: "triste", pose: "peito" }) + J(550, 1250, 2.45, t, { dir: -1, pose: "poeOmbro", fala: 1, cara: "triste", olhar: 0.7 }) + ap("joao", 270, 1265, 2.15, t, { pose: "ora", cara: "triste", olhar: 0.7, cima: 0.3 }) + ap("pedro", 830, 1260, 2.15, t, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }));
  }, { tr: "funde" }),

  Q13(44, 34, "Eu vos dou um mandamento novo:", (t, d) => sala([540, 760, 1.3], t, { treva: 0.1 }) + clarao(540, 800, 980, 0.95) + raios(540, 760, 1300, t, 30, 0.25) + J(540, 1450, lerp(2.95, 3.15, ease(t / d)), t, { dir: -1, pose: [[0, "peito"], [0.5, "acolhe"]], fala: 1, cara: "feliz", olhar: [[0, 0.5], [1.1, -0.4]] }), { tr: "luz", musica: "gloria", som: [[0.2, "coro"]] }),
  Q13(44, 34, "que vos ameis uns aos outros;", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860), u = ease((t - 0.2) / 0.6);
    return casaDentro(c, t) + cam(c, clarao(540, 900, 560, 0.6) + P("idosa", lerp(260, 330, u), 1240, 2.15, t, { pose: [[0, "acolhe"], [0.4, "abraca"]], cara: "riso", olhar: 0.7 }) + P("mulher2", lerp(620, 545, u), 1245, 2.15, t, { dir: -1, pose: [[0, "acolhe"], [0.4, "abraca"]], cara: "riso", olhar: 0.7 }) + P("homem", 860, 1240, 2.15, t, { dir: -1, colo: { acordado: 1 }, pose: "carrega", cara: "riso", olhar: 0.4, cima: -0.5 }) + P("menino", 80, 1275, 2.1, t, { pose: "leva", cara: "riso", olhar: 0.7, mao: g(8, -20, 0.9, pao()) }) + P("menina", 1090, 1270, 2.05, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7, cima: 0.4 }) + P("idoso", -120, 1240, 2.05, t, { pose: "oferece", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.6, "risada"]] }),
  Q13(44, 34, "assim como eu vos amei,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 860);
    return colinas(c, t, "ouro") + cam(c, clarao(560, 880, 620, 0.85) + J(650, 1235, 2.4, t, { dir: -1, pose: "envolve", cara: "feliz", olhar: 0.7, cima: -0.2 }) + P("leproso", 410, 1260, 2.15, t, { pose: "ora", cara: "riso", lagrima: 1, olhar: 0.6, cima: 0.4 }) + ap("joao", 110, 1240, 2, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + ap("pedro", 980, 1240, 2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  de(44, 34, "que também vós vos ameis uns aos outros.", "quinta-amor", 1, { z: [1.02, 1.1], em: [540, 860] }, { tr: "funde" }),
  Q13(45, 35, "Nisto todos conhecerão", (t, d) => {
    const c = chaves(t, [[0, 440, 800, 1.08], [d, 620, 800, 1.08]]);
    return rua(c, t, "dia") + cam(c, `<rect x="-900" y="250" width="2900" height="900" fill="#ecd3a4"/><rect x="-900" y="220" width="2900" height="46" rx="10" fill="#a57b52"/>${vezes(18, (i) => `<rect x="${-650 + (i % 9) * 270}" y="${i > 8 ? 960 : 300}" width="130" height="50" rx="10" fill="#000" opacity=".05"/>`)}` + vezes(6, (i) => { const x = -272 + i * 325, y = 590 + (i % 2) * 34; return g(x, y, 1, `<path d="M-105 60 V-120 Q0 -230 105 -120 V60Z" fill="#5a3f3a"/>`) + `<clipPath id="jan13${i}"><path d="M${x - 105} ${y + 60} V${y - 120} Q${x} ${y - 230} ${x + 105} ${y - 120} V${y + 60}Z"/></clipPath><g clip-path="url(#jan13${i})">${P(["mulher2", "mulher", "idoso", "homem2", "idosa", "homem"][i], x, y + 236, 1.35, t, { dir: i < 3 ? 1 : -1, pose: "peito", cara: [[0, "surpresa"], [0.5 + i * 0.15, "riso"]], olhar: 0.6, cima: -0.7 })}</g>` + `<rect x="${x - 125}" y="${y + 52}" width="250" height="26" rx="8" fill="#a57b52"/>`; }) + P("menino2", 210, 1280, 2, t, { pose: "aponta", cara: "riso", olhar: 0.7 }) + P("mulher2", 420, 1265, 1.75, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + P("homem", 680, 1265, 1.75, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + P("menina", 960, 1270, 2, t, { pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.4, "passaros"]] }),
  Q13(45, 35, "que sois meus discípulos:", (t, d) => {
    const x = t * 34, c = zum(t, d, 1.02, 1.08);
    return rua(c, t, "ouro") + cam(c, clarao(500 + x, 860, 640, 0.6) + turma(t, [["pedro", 640 + x, 1240, 2.15, { pose: "carrega" }], ["andre", 380 + x, 1250, 2.15, { anda: "anda" }], ["tome", 130 + x, 1240, 2.1, { pose: "carrega" }], ["joao", 890 + x, 1255, 2.1, { anda: "anda" }], ["filipe", -120 + x, 1240, 2.05, {}]].map(([a, b, y, s, q]) => [a, b, y, s, { anda: "anda", ...q }]), { cara: "riso", dir: 1 }) + g(665 + x, 1060, 0.9, cesto(vezes(4, (i) => g(-56 + i * 38, -34, 0.75, pao())))) + g(155 + x, 1070, 0.9, jarro("#5f9fb0")));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "passos"]] }),
  Q13(45, 35, "se vos amardes uns aos outros.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.14, 540, 850);
    return colinas(c, t, "ouro") + clarao(540, 600, 1000, 0.8) + cam(c, turma(t, [["mulher", 60, 1160, 1.9], ["homem2", 270, 1150, 1.9], ["idoso", 480, 1160, 1.85], ["mulher2", 700, 1150, 1.85], ["leproso", 910, 1160, 1.85, { roupa: { faixas: 0 } }], ["homem", 1120, 1150, 1.9], ["idosa", -150, 1160, 1.85], ["andre", 1320, 1160, 1.85]], { cara: "riso" }) + `<path d="M-300 1080 H1400 V1120 H-300Z" fill="#a56d3f"/><path d="M-340 1050 H1440 L1470 1100 H-370Z" fill="#fffaf0"/><path d="M-370 1100 H1470 V1190 H-370Z" fill="#efe3c8"/>` + vezes(6, (i) => g(-180 + i * 300, 1052, 0.95, i % 2 ? pao() : cesto(vezes(3, (k) => g(-38 + k * 38, -34, 0.7, pao()))))) + P("menino", 390, 1290, 2, t, { pose: "leva", cara: "riso", olhar: 0.7, mao: g(8, -20, 0.9, pao()) }) + P("menina", 640, 1290, 2, t, { dir: -1, pose: "oferece", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "coro"], [0.7, "passaros"]] }),

  Q13(46, 36, "Simão Pedro lhe disse:", ve(7, { z: [1.02, 1.1], em: [540, 860] }), { tr: "funde", musica: "caminho" }),
  Q13(46, 36, "“Senhor, para onde vais?”", (t, d) => sala([540, 760, 1.3], t) + clarao(560, 820, 780, 0.85) + J(120, 1440, 2.6, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + ap("pedro", 680, 1460, lerp(2.95, 3.05, t / d), t, { dir: -1, pose: [[0, "maos"], [0.3, "peito"]], fala: 1, cara: "surpresa", olhar: 0.7, cima: 0.2 }), {}),
  Q13(47, 36, "Jesus respondeu: “Para onde eu vou,", ve(9, { z: [1.02, 1.1], em: [540, 860] }), { tr: "funde" }),
  Q13(47, 36, "tu não podes seguir-me agora;", (t, d) => {
    const c = [540, lerp(820, 790, t / d), 1.06];
    return caminhoLuz(c, t, 0) + cam(c, clarao(690, 900, 340, 0.8) + J(690, 1075, 1.55, t, { dir: -1, pose: "maos", fala: 1, cara: "triste", olhar: 0.7, cima: -0.3 }) + ap("pedro", 250, 1290, 2.35, t, { pose: [[0, "estende"], [1.1, "peito"]], cara: "triste", olhar: 0.7, cima: 0.4 }));
  }, { tr: "luz" }),
  Q13(47, 36, "mas me seguirás depois.”", ve(11, { z: [1.02, 1.12], em: [540, 860] }), { tr: "luz", som: [[0.3, "passos"], [0.6, "coro"]] }),
  Q13(48, 37, "Pedro lhe disse:", ve(12, { z: [1.08, 1.14], em: [540, 860] }), { tr: "funde" }),
  Q13(48, 37, "“Por que não posso seguir-te agora?", ve(13, { z: [0.96, 1.02], em: [540, 860] }), {}),
  Q13(48, 37, "Eu darei a minha vida por ti.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 850);
    return caminhoLuz(c, t, 0) + multiplica("#5a5080", 0.3) + cam(c, clarao(420, 900, 520, 0.9) + J(330, 1225, 2.2, t, { pose: "maos", cara: "triste", olhar: 0.7 }) + ap("pedro", 660, 1275, 2.5, t, { pose: [[0, "peito"], [0.4, "acolhe"]], fala: 1, cara: "serio", olhar: 0.7, cima: 0.1 })) + escuro(480, 900, 1500, 0.5) + vento(t, 700, 520, 5);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  Q13(49, 38, "Jesus respondeu: “Darás a tua vida por mim?", ve(15, { z: [0.92, 0.98], em: [540, 860], vai: [590, 860] }), { tr: "funde", musica: "noite" }),
  Q13(49, 38, "Em verdade, em verdade te digo:", ve(16, { z: [1.08, 1.02], em: [540, 860] }), {}),
  Q13(49, 38, "o galo não cantará", (t, d) => `<rect x="-900" y="1500" width="2900" height="900" fill="#2b2f63"/>` + ve(17, { z: [1.14, 1.04], em: [560, 860] })(t, d) + `<rect x="-900" y="1600" width="2900" height="900" fill="#2b2f63"/>`, { tr: "funde", som: [[0.3, "vento"]] }),
  Q13(49, 38, "sem que me tenhas negado", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return patio(c, t, { ceu: "noite" }) + cam(c, g(330, 1240, 1.15, fogueira(t)) + clarao(330, 960, 560, 0.7) + criada(90, 1235, 2, t, { pose: "aponta", cara: "surpresa", olhar: 0.7 }) + ap("pedro", 720, 1255, 2.4, t, { dir: 1, pose: [[0, "maos"], [0.3, "peito"]], cara: "triste", olhar: [[0, -0.6], [0.7, 0.5]], cima: [[0, 0], [0.7, -0.6]] }) + P("homem2", 1080, 1240, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  Q13(49, 38, "três vezes.”", ve(18, { z: [1.06, 1.14], em: [540, 860] }), { tr: "funde" }),
];
