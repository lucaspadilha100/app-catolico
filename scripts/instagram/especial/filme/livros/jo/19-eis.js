// inclui: ../ss/sexta1-dia.js
const J19 = (f, v, t, d, o = {}) => ({ f, ref: `Jo 19,${v}`, t, d, ...o });
const JA19 = (f, v, t, usa, o = {}) => ({ f, ref: `Jo 19,${v}`, t, usa: [usa[0], usa[1] ?? t, usa[2]], d: () => ret("#20264f"), ...o });
const mudo19 = (n, v, mudo, usa, o = {}) => ({ f: `m${n}`, ref: `Jo 19,${v}`, t: "", mudo, limpo: 1, tr: "funde", usa, d: () => ret("#20264f"), ...o });
const POVO = ["sexta1-povo"], HOMEM = ["sexta1-homem"];
POSES.recua19 = (t) => ({ d: [40, -196 + S(t * 2.4) * 3], e: [34, -104 + S(t * 2) * 2], frente: 1 });
POSES.erguido19 = (t) => ({ d: [88, -236 + S(t * 3) * 6], e: [-58, -82] });
const vermelho19 = { manto: "#b5332f", faixa: "#d9b98a" };
// o estandarte de César, o mesmo da resposta dos chefes
const cesar19 = (x, y, s) => g(x, y, s, `<path d="M0 340 V-60" stroke="#6b4426" stroke-width="13"/><circle r="52" cy="-60" fill="#c9954a"/><circle r="40" cy="-60" fill="none" stroke="#8a5f24" stroke-width="5" stroke-dasharray="12 8"/><path d="M-60 24 H60 V96 L0 82 L-60 96Z" fill="#a5303a"/><path d="M-60 24 H60" stroke="${OURO}" stroke-width="9"/>`);
const rolo19 = (x, y, s, t, u) => g(x, y, s, rolo(t, 1, u, 5));
// o piso de pedra do tribunal
const piso19 = (c, t) => ret("#8f7a76") + cam(c, vezes(63, (i) => { const k = i % 9, r = Math.floor(i / 9), w = 268 + r * 0; return `<rect x="${-860 + k * w + (r % 2) * 120}" y="${120 + r * 236}" width="${w - 14}" height="222" rx="22" fill="${["#cdb8a2", "#b8a08e", "#d9c7ae", "#a8918a"][(i * 7 + r) % 4]}"/><path d="M${-820 + k * w + (r % 2) * 120} ${170 + r * 236} q60 -14 130 4" stroke="#fff" stroke-opacity=".25" stroke-width="7" fill="none"/>`; }));

const planos = [
  JA19(1, 1, "Então Pilatos tomou Jesus e o mandou açoitar.", POVO, { tr: "luz" }),
  mudo19(1, 1, 2.9, ["sexta1-povo", "Então Pilatos tomou Jesus e o mandou açoitar.", 1], { som: [[0.6, "vento"]] }),
  JA19(2, 2, "Os soldados teceram uma coroa de espinhos", HOMEM, { tr: "funde", som: [[0.5, "vento"]] }),
  JA19(2, 2, "e a puseram sobre a cabeça dele,", HOMEM, { tr: "funde", som: [[0.6, "sombra"]] }),
  JA19(2, 2, "e o vestiram com um manto de púrpura.", HOMEM, { tr: "funde", som: [[0.3, "vento"]] }),
  JA19(3, 3, "Depois vinham até ele e diziam:", HOMEM, { tr: "funde", som: [[0.3, "passos"]] }),
  JA19(3, 3, "“Salve, rei dos judeus!”", HOMEM, { tr: "luz", som: [[0.4, "coro"]] }),
  J19(4, 3, "E davam-lhe bofetadas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.4) / 0.9), h = VISTA[0] ? 200 : -50;
    return parede(t) + multiplica("#6a5f8a", 0.45) + cam(c, op(0.34, vulto(P("soldado", -40 - h, 1330, 3.1, t, { pose: "erguido19", k: 2 }) + P("soldado", 1120 + h, 1330, 3.1, t, { dir: -1, pose: "erguido19", k: 5 }), "#1c1430")) + clarao(540, 760, 620, 0.95) + feixe(540, -200, 540, 1250, 80, 340, 0.35) + coroado(540, 1270, 2.5, t, { cara: "triste", olhar: 0, cima: lerp(-0.1, -0.8, u), inclina: 7 * u }));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),

  JA19(5, 4, "Pilatos saiu outra vez e lhes disse:", HOMEM, { tr: "funde", som: [[0.1, "passos"]] }),
  JA19(5, 4, "“Eis que o trago a vós aqui fora,", HOMEM),
  JA19(5, 4, "para que saibais que não encontro nele crime algum.”", HOMEM),
  JA19(6, 5, "(Jesus saiu, então, trazendo a coroa de espinhos", HOMEM, { tr: "funde", som: [[0.4, "passos"], [1.8, "passos"]] }),
  JA19(6, 5, "e a veste de púrpura.)", HOMEM),
  JA19(7, 5, "E Pilatos lhes disse: “Eis o homem!”", HOMEM, { som: [[1.3, "coro"]] }),
  mudo19(2, 5, 2.8, ["sexta1-homem", "E Pilatos lhes disse: “Eis o homem!”", 1], { som: [[0.4, "vento"]] }),

  JA19(8, 6, "Quando os chefes dos sacerdotes e os guardas o viram,", HOMEM, { tr: "funde", som: [[0.3, "sombra"]] }),
  JA19(8, 6, "gritaram: “Crucifica-o!", HOMEM, { som: [[0.2, "trovao"]] }),
  JA19(8, 6, "Crucifica-o!”", HOMEM),
  JA19(9, 6, "Pilatos lhes disse: “Tomai-o vós mesmos e crucificai-o,", HOMEM, { tr: "funde" }),
  JA19(9, 6, "porque eu não encontro nele crime algum.”", HOMEM),

  J19(10, 7, "Os judeus lhe responderam:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return pretorio([540, 740, 1.3], t, "tempestade") + multiplica("#5a5a88", 0.22) + cam(c, chora(6, -110, 1235, 2, t, { olhar: 0.5, cima: 0.5 }) + chefe(1, 205, 1240, 2.05, t, { pose: "maos", olhar: 0.5, cima: 0.4 }) + um(2, 1190, 1235, 2.05, t, { dir: -1, cara: "triste", pose: "noPeito", olhar: 0.3, cima: 0.5 }) + chefe(2, 880, 1240, 2.05, t, { dir: -1, pose: "maos", olhar: 0.4, cima: 0.4 }) + chefe(0, 540, 1270, 2.45, t, { pose: [[0, "maos"], [0.8, "peito"]], fala: [[0, 0], [0.7, 1]], olhar: 0.2, cima: 0.5 }));
  }, { tr: "funde" }),
  J19(10, 7, "“Nós temos uma lei,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pretorio([540, 740, 1.35], t, "tempestade") + multiplica("#5a5a88", 0.3) + cam(c, clarao(560, 900, 520, 0.75) + chefe(1, 215, 1290, 2.3, t, { pose: "leva", fala: 1, olhar: 0.7, cima: -0.2 }) + chefe(2, 885, 1290, 2.3, t, { dir: -1, pose: "leva", olhar: 0.7, cima: -0.4 }) + rolo19(550, 975, 0.8, t, ease(t / 0.9)));
  }),
  J19(10, 7, "e segundo essa lei ele deve morrer,", (t, d) => pretorio([480, 730, 1.45], t, "tempestade") + multiplica("#5a5a88", 0.25) + clarao(VISTA[0] ? 1060 : 900, 760, 420, 0.8) + coroado(VISTA[0] ? 1060 : 905, 1330, 2, t, { dir: -1, olhar: 0.3 }) + chefe(0, 380, 1440, lerp(2.75, 2.85, t / d), t, { pose: [[0, "maos"], [0.5, "peito"]], fala: 1, cara: "bravo", olhar: 0.4, cima: 0.2 })),
  J19(10, 7, "porque se fez Filho de Deus.”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(790, 740, u), lerp(1.02, 1.1, u)];
    return pretorio(c, t, "tempestade", { semCortina: 1, porta: "#2f2240" }) + multiplica("#4a4a80", 0.4) + cam(c, feixe(540, -340, 540, 1110, 90, 420, 0.3 + 0.45 * u) + clarao(540, 760, 460 + 320 * u, 0.95) + raios(540, 720, 900 * u, t, 26, 0.35) + coroado(540, 1100, 2.3, t, { olhar: 0, cima: lerp(-0.2, 0.7, u) })) + poeira(t, 20);
  }, { som: [[0.3, "coro"]] }),

  J19(11, 8, "Quando Pilatos ouviu essas palavras,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return pretorio(c, t, "tempestade", { semCortina: 1, porta: "#2f2240" }) + multiplica("#5a5a88", 0.25) + cam(c, clarao(810, 740, 420, 0.75) + coroado(820, 1064, 2.05, t, { dir: -1, olhar: 0 }) + pilatos(340, 1062, 2.15, t, { pose: [[0, "maos"], [0.9, "recua19"]], cara: "surpresa", olhar: [[0, -0.5], [0.9, 0.6]], cima: [[0, -0.4], [0.9, 0.1]] }) + plateia(t * 0.5, FILAS, { k: 9 }));
  }, { tr: "funde" }),
  J19(11, 8, "teve ainda mais medo.", (t, d) => parede(t, "tempestade") + multiplica("#4a4a78", 0.5) + op(0.4, vulto(pilatos(800 + S(t * 1.4) * 14, 1560, 3.7, t, { pose: "recua19" }), "#120e24")) + clarao(420, 780, 620, 0.65) + pilatos(470, 1480, lerp(2.9, 3.05, ease(t / d)), t, { pose: "recua19", cara: "surpresa", olhar: S(t * 2.6) * 0.8, cima: 0.1, inclina: -3 }), { som: [[0.3, "vento"]] }),

  JA19(12, 9, "Entrou outra vez no pretório e disse a Jesus:", HOMEM, { tr: "funde", som: [[0.1, "passos"]] }),
  JA19(12, 9, "“De onde és tu?”", HOMEM),
  JA19(13, 9, "Mas Jesus não lhe deu resposta alguma.", HOMEM, { tr: "funde", som: [[0.6, "vento"]] }),
  JA19(14, 10, "Pilatos então lhe disse: “Não me falas?", HOMEM, { tr: "funde" }),
  JA19(15, 10, "Não sabes que tenho poder para te crucificar", HOMEM, { som: [[1.2, "sombra"]] }),
  JA19(15, 10, "e poder para te soltar?”", HOMEM),
  JA19(16, 11, "Jesus respondeu:", HOMEM, { tr: "funde" }),
  JA19(16, 11, "“Não terias poder algum sobre mim,", HOMEM),
  JA19(16, 11, "se não te fosse dado do alto.", ["sexta1-homem", "se não te fosse dado do alto.”"], { som: [[0.3, "coro"]] }),
  J19(17, 11, "Por isso, aquele que me entregou a ti", (t, d) => {
    const c = zum(t, d, 1.03, 1.09);
    return sala(c, t, "madrugada", { vista: "tempestade" }) + cam(c, pilatos(300, 1230, 2.3, t, { pose: "queixo", cara: "triste", olhar: 0.7 }) + clarao(740, 760, 560, 0.85) + coroado(740, 1240, 2.45, t, { dir: -1, fala: 1, olhar: [[0, 0.5], [1.2, 0.1]] }));
  }, { tr: "funde" }),
  J19(17, 11, "tem maior pecado.”", (t, d) => sala([820, 720, 1.6], t, "madrugada", { vista: "tempestade" }) + multiplica("#5a5a88", 0.3) + clarao(540, 740, 860, 0.9) + coroado(540, 1490, lerp(3.1, 3.2, ease(t / d)), t, { fala: [[0, 1], [d - 0.4, 0]], cara: "triste", olhar: [[0, 0.2], [0.8, 0]], cima: [[0, 0], [1, -0.4]] }), { som: [[0.3, "vento"]] }),

  J19(18, 12, "Desde então, Pilatos procurava", (t, d) => {
    const c = [540, 790, 1.04], x = lerp(200, 540, t / d);
    return sala(c, t, "madrugada", { vista: "tempestade" }) + cam(c, clarao(880, 800, 420, 0.65) + coroado(890, 1215, 2.05, t, { dir: -1, olhar: 0.6 }) + pilatos(x, 1240, 2.3, t, { anda: "anda", pose: "queixo", cara: "serio", olhar: 0.4, cima: -0.5 }));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  J19(18, 12, "um meio de libertá-lo.", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return sala(c, t, "madrugada", { vista: "tempestade" }) + cam(c, clarao(340, 780, 540, 0.8) + coroado(320, 1240, 2.35, t, { olhar: 0.3 }) + pilatos(770, 1240, 2.35, t, { dir: -1, pose: [[0, "maos"], [0.7, "leva"]], cara: "triste", olhar: 0.7, cima: -0.4 }));
  }),
  J19(19, 12, "Mas os judeus gritavam:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return pretorio([540, 740, 1.3], t, "tempestade") + multiplica("#5a5a88", 0.3) + cam(c, vulto(vezes(9, (i) => gente15(-460 + i * 240, 1160, 2.2, i + 3, t, { bracos: 0.45 })), "#3a3759") + chefe(1, 390, 1235, 2.05, t, { pose: "grita", fala: 1, cara: "bravo", olhar: 0.4, cima: 0.4 }) + chefe(0, 690, 1240, 2.1, t, { dir: -1, pose: "grita", fala: 1, cara: "bravo", olhar: 0.1, cima: 0.4 }) + chora(1, 120, 1300, 2, t, { pose: "maos", cima: -0.5, olhar: 0 }) + um(2, 960, 1300, 2, t, { cara: "triste", pose: "noPeito", olhar: -0.2, cima: 0.5 }));
  }, { tr: "funde", som: [[0.2, "trovao"]] }),
  J19(19, 12, "“Se soltas este, não és amigo de César,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return pretorio(c, t, "tempestade") + multiplica("#5a5a88", 0.2) + cam(c, cesar19(540, 640, 1.5) + pilatos(270, 1062, 2.1, t, { pose: "maos", cara: "surpresa", olhar: [[0, 0.4], [1.4, 0.7]], cima: [[0, -0.5], [1.4, 0.4]] }) + clarao(820, 760, 380, 0.75) + coroado(820, 1064, 2.05, t, { dir: -1, olhar: 0 }) + vulto(plateia(t, FILAS, { k: 9, bracos: 0.35 }), "#3a3759", 0.9));
  }),
  J19(19, 12, "porque todo aquele que se faz rei", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return pretorio([540, 740, 1.3], t, "tempestade") + multiplica("#5a5a88", 0.25) + cam(c, chefe(3, 180, 1260, 2.3, t, { pose: "peito", olhar: 0.7, cima: 0.3 }) + chefe(0, 560, 1290, 2.55, t, { pose: [[0, "maos"], [0.5, "peito"]], fala: 1, cara: "serio", olhar: 0.2, cima: 0.4 }) + chefe(4, 940, 1260, 2.3, t, { dir: -1, pose: "cruzados", olhar: 0.6, cima: 0.3 }));
  }),
  J19(19, 12, "se opõe a César.”", (t, d) => {
    const u = ease(t / d);
    return ret("#4a3a5c") + cam([540, 760, lerp(1, 1.08, u)], ceu("tempestade") + nuvens15(t, "#4a5368", 0.9) + clarao(540, 480, 560, 0.7) + cesar19(540, 700, 3.4) + `<path d="M-1200 1200 H2300 V2400 H-1200Z" fill="#3a3759"/>` + vulto(pilatos(540, 1210, 1.25, t, { pose: "recua19", cima: 0.8 }), "#241f3c"));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),

  J19(20, 13, "Ao ouvir essas palavras,", (t, d) => sala([700, 730, 1.5], t, "madrugada", { vista: "tempestade" }) + clarao(300, 760, 600, 0.45) + pilatos(540, 1470, lerp(2.9, 3, ease(t / d)), t, { pose: [[0, "queixo"], [1.1, "maos"]], cara: "triste", olhar: [[0, -0.6], [0.9, 0.2]], cima: [[0, 0.1], [1, -0.6]] }), { tr: "funde" }),
  J19(20, 13, "Pilatos levou Jesus para fora", (t, d) => {
    const u = ease(t / (d * 0.9)), c = [540, 790, lerp(1.06, 1.01, u)];
    return pretorio(c, t, "tempestade", { semCortina: 1, porta: "#3a2a44" }) + cam(c, clarao(660, 780, 460, 0.8) + coroado(lerp(600, 760, u), lerp(1040, 1064, u), lerp(1.8, 2.1, u), t, { anda: u < 0.95 ? "anda" : 0, olhar: 0.2 }) + pilatos(lerp(380, 300, u), 1062, 2.05, t, { dir: 1, anda: u < 0.95 ? "anda" : 0, pose: u < 0.95 ? undefined : "maos", cara: "serio", olhar: 0.3, cima: -0.3 }) + plateia(t, FILAS, { k: 9 }));
  }, { tr: "funde", som: [[0.2, "passos"], [1, "passos"]] }),
  J19(20, 13, "e sentou-se no seu tribunal,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return pretorio(c, t, "tempestade") + cam(c, sold(1, 130, 1062, 1.75, t, { pose: "cruzados" }) + pilatosSentado(440, 975, 2.15, t, { pose: "maos", cara: "triste", olhar: [[0, -0.4], [1.2, 0.5]] }) + clarao(830, 780, 360, 0.75) + coroado(840, 1062, 1.95, t, { dir: -1, olhar: 0.2 }) + plateia(t * 0.6, FILAS, { k: 9 }));
  }, { som: [[0.3, "batida"]] }),
  J19(20, 13, "no lugar chamado Pavimento de Pedra,", (t, d) => {
    const c = [lerp(480, 600, t / d), 780, 1.04];
    return piso19(c, t) + multiplica("#8a7a9a", 0.3) + cam(c, clarao(540, 700, 800, 0.5) + letreiro("Litóstrotos", 540, 730, 138, t, 0.35, "#fff6e0"));
  }, { tr: "funde" }),
  J19(20, 13, "em hebraico Gábata.", (t, d) => {
    const c = [lerp(600, 540, t / d), 780, lerp(1.04, 1.12, t / d)];
    return piso19(c, t) + multiplica("#8a7a9a", 0.3) + cam(c, clarao(540, 700, 800, 0.5) + letreiro("Gábata", 540, 730, 170, t, 0.35, "#fff6e0"));
  }),

  J19(21, 14, "Era o dia da preparação da Páscoa,", (t, d) => {
    const c = [lerp(480, 580, t / d), 790, 1.05], h = t * 34;
    return viela(c, t, "tarde") + cam(c, clarao(540, 900, 640, 0.6) + P("homem", 150 + h, 1230, 2, t, { anda: "anda", cara: "sereno", olhar: 0.6, k: 3 }) + g(430 + h, 1235, 1.9, ovelha(t)) + P("menino", 640 + h, 1235, 1.8, t, { dir: -1, pose: "maos", cara: "sereno", olhar: 0.6, cima: -0.4, k: 2 }) + P("mulher", 960, 1230, 1.95, t, { dir: -1, pose: "carrega", mao: "", cara: "sereno", olhar: 0.5, k: 5 }) + g(950, 1060, 0.8, jarro15()) + P("idosa", -190, 1230, 1.9, t, { pose: "maos", cara: "sereno", olhar: 0.5, k: 4 }));
  }, { tr: "luz", som: [[0.2, "passos"]] }),
  J19(21, 14, "por volta da hora sexta.", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.04, 1.12, 540, 850);
    return patio([540, 780, 1.1], t, "dia") + cam(c, clarao(540, 420, 520, 0.9) + `<circle cx="540" cy="360" r="84" fill="#fff3c9"/>` + g(540, 1230, 2.2, relogioDeSol(lerp(PI * 0.6, PI * 0.5, u))));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  J19(22, 14, "Pilatos disse aos judeus:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return pretorio(c, t, "tempestade") + cam(c, pilatosSentado(330, 975, 2.15, t, { pose: [[0, "maos"], [0.9, "leva"]], fala: [[0, 0], [0.9, 1]], cara: "triste", olhar: [[0, -0.3], [1, 0.4]], cima: -0.3 }) + clarao(760, 760, 440, 0.85) + coroado(760, 1064, 2.1, t, { dir: -1, olhar: 0 }) + plateia(t * 0.7, FILAS, { k: 9 }));
  }, { tr: "funde" }),
  J19(22, 14, "“Eis o vosso rei!”", (t, d) => {
    const u = ease(t / d);
    return pretorio([540, 720, 1.5], t, "tempestade", { semCortina: 1, porta: "#2f2240" }) + multiplica("#4a4a80", 0.35) + feixe(540, -200, 540, 1500, 120, 520, 0.4) + clarao(540, 720, 700, 0.95) + op(0.2 + 0.3 * u, raios(540, 700, 1200, t, 28, 0.8)) + coroado(540, 1440, lerp(2.85, 3, u), t, { olhar: 0, cima: [[0, -0.2], [0.8, 0.1]] });
  }, { tr: "luz", som: [[0.3, "coro"]] }),

  J19(23, 15, "Mas eles gritavam: “Fora com ele!", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return pretorio([540, 740, 1.3], t, "tempestade") + multiplica("#5a5a88", 0.3) + cam(c, vulto(vezes(9, (i) => gente15(-460 + i * 240, 1180, 2.3, i + 21, t, { bracos: 0.5 })), "#3a3759") + chefe(3, 170, 1260, 2.3, t, { pose: "nega", fala: 1, cara: "bravo", olhar: 0.3, cima: 0.4 }) + chefe(1, 560, 1290, 2.5, t, { pose: "grita", fala: 1, cara: "bravo", olhar: 0.2, cima: 0.4 }) + chefe(4, 940, 1260, 2.3, t, { dir: -1, pose: "grita", fala: 1, cara: "bravo", olhar: 0.2, cima: 0.4 }));
  }, { tr: "funde", som: [[0.2, "trovao"]] }),
  J19(23, 15, "Fora com ele!", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return pretorio([540, 740, 1.3], t, "tempestade") + multiplica("#5a5a88", 0.35) + cam(c, vulto(vezes(9, (i) => gente15(-460 + i * 240, 1170, 2.3, i + 40, t, { bracos: 0.6 })), "#3a3759") + clarao(540, 860, 640, 0.6) + chora(9, 210, 1260, 2.3, t, { pose: "ora", cima: 0.5 }) + um(5, 540, 1280, 2.4, t, { cara: "triste", pose: "noPeito", olhar: 0.1, cima: 0.5 }) + chora(6, 870, 1260, 2.25, t, { dir: -1, pose: "maos", cima: 0.5 }));
  }),
  JA19(23, 15, "Crucifica-o!”", HOMEM, { tr: "funde" }),
  JA19(24, 15, "Pilatos lhes disse: “Hei de crucificar o vosso rei?”", HOMEM, { tr: "funde" }),
  JA19(25, 15, "Os chefes dos sacerdotes responderam:", HOMEM, { tr: "funde" }),
  JA19(25, 15, "“Não temos outro rei senão César.”", HOMEM, { som: [[0.4, "sombra"]] }),

  JA19(26, 16, "Então o entregou a eles para ser crucificado.", ["sexta1-homem", "entregou-o para ser crucificado."], { tr: "funde", som: [[0.5, "passos"]] }),
  J19(27, 16, "E eles tomaram Jesus", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return patio(c, t, "tarde") + multiplica("#8a7a9a", 0.3) + cam(c, clarao(540, 800, 540, 0.85) + sold(0, 210, 1215, 2.05, t, { pose: "maos", cara: "serio", olhar: 0.6 }) + sold(3, 870, 1215, 2.05, t, { dir: -1, pose: "maos", cara: "serio", olhar: 0.6 }) + coroado(540, 1230, 2.35, t, { olhar: 0, roupa: vermelho19, cima: [[0, -0.3], [1, 0.2]] }));
  }, { tr: "funde" }),
  J19(27, 16, "e o levaram para fora.", (t, d) => {
    const x = lerp(400, 560, t / d), c = [lerp(480, 580, t / d), 790, 1.03];
    return viela(c, t, "tarde") + multiplica("#8a7a9a", 0.25) + cam(c, sold(1, x + 300, 1195, 1.9, t, { anda: "anda", olhar: 0.4 }) + clarao(x, 860, 460, 0.8) + coroado(x, 1225, 2.15, t, { anda: "anda", olhar: 0.4, roupa: vermelho19 }) + sold(4, x - 280, 1195, 1.9, t, { anda: "anda", olhar: 0.4 }) + chora(1, x - 540, 1230, 1.95, t, { anda: "anda", pose: "ora" }) + um(5, x - 760, 1230, 1.95, t, { anda: "anda", cara: "triste" }) + chora(9, 1330, 1230, 1.95, t, { dir: -1, pose: "ora" }));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
];
const jarro15 = () => `<path d="M-26 -190 H26 L20 -160 Q92 -128 86 -52 Q78 0 0 0 Q-78 0 -86 -52 Q-92 -128 -20 -160Z" fill="#b5673f"/><path d="M-32 -200 H32 V-184 H-32Z" fill="#8a4a2c"/>`;
