// inclui: 27-pecas.js
const BREU27 = { treva: 0.85, luzTreva: [540, 520, 600, 0.8] };
const NAT = { mad: "#1c1a33" };
const planos = [
  M27(45, 45, "Desde o meio-dia, toda a terra", (t, d) => {
    const u = ease(t / (d * 0.8)), c = z27(t, d, 1.02, 1.1);
    return calvario(c, t, "tarde", { luz: [540, 420, 800] }) + cam(c, clarao(540, 330, 360, 1 - 0.7 * u) + `<circle cx="540" cy="330" r="88" fill="#fff2c8"/>` + [[-1, 0], [1, 60], [-1, 130], [1, -70]].map(([l, k], i) => nuvem(540 + l * lerp(1100, 60 + i * 60, u) + S(t + i) * 8, 330 + k, 2.4, 1, i % 2 ? "#3a3f66" : "#2f3358")).join(""), 0.2) + cam(c, cruz2(540, 1000, 0.72, t, { cabeca: 6 })) + multiplica("#4a4a86", 0.7 * u);
  }, { musica: "noite", tr: "funde", som: [[0.4, "sombra"]] }),
  M27(45, 45, "ficou coberta de trevas até as três horas da tarde.", 0, { usa: ["sexta2-morte", "ficou coberta de trevas até as três horas da tarde.", { v: 1, z: 1.06 }] }),
  M27("46a", 46, "Por volta das três horas da tarde,", 0, { usa: ["15-morte", "Às três horas da tarde,", { v: 1, z: 1.05 }], tr: "funde", som: [[0.2, "vento"]] }),
  M27("46a", 46, "Jesus deu um grande grito:", 0, { usa: ["sexta2-morte", "Jesus deu um grande grito:", { v: 1, z: 1.05 }], som: [[0.2, "trovao"]] }),
  M27("46b", 46, "“Eli, Eli, lamma sabacthani?”, que quer dizer:", 0, { usa: ["sexta2-morte", "“Eli, Eli, lamma sabacthani?”, que quer dizer:", { v: 1, z: 1.04 }], som: [[0.3, "coro"]] }),
  M27("46b", 46, "“Meu Deus, meu Deus,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(560, 520, u), lerp(1.7, 1.85, u)];
    return calvario([540, 760, 1.2], t, "breu", { ...BREU27, treva: 0.85 - 0.2 * u, semCidade: 1 }) + cam(c, doAlto2(540, 1050, 0.15 + 0.4 * u, t) + cruz2(540, 1000, 1.05, t, { ...NAT, cabeca: lerp(6, -3, u) }));
  }, { tr: "funde" }),
  M27("46b", 46, "por que me abandonaste?”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(640, 800, u), lerp(1.4, 0.95, u)];
    return calvario(c, t, "breu", { ...BREU27, treva: 0.7, janelas: 0.5 }) + cam(c, doAlto2(540, 1060, 0.55, t) + cruz2(540, 1000, 0.8, t, { ...NAT, cabeca: -3 }) + vulto(P("maria", 330, 1130, 0.7, t, { pose: "ora", inclina: 6, roupa: { aureola: 0 } }) + P("evangelista", 255, 1140, 0.72, t, { pose: "noPeito", inclina: 6, roupa: { aureola: 0 } }) + P("mulher", 420, 1130, 0.68, t, { ajoelha: 1, pose: "ora", inclina: 6 }), "#0e1026")) + poeira(t, 26);
  }, { tr: "funde", pausa: 1.2, som: [[0.3, "coro"]] }),
  M27(47, 47, "Alguns dos que estavam ali, ouvindo isso,", (t, d) => {
    const c = z27(t, d, 1.02, 1.08);
    return calvario(c, t, "noite", { semCidade: 1, luz: [240, 520, 560] }) + cam(c, cruz2(240, 940, 0.74, t, {}) + um27(5, 580, 1240, 2.2, t, { dir: -1, pose: "ouvido27", cara: "surpresa", olhar: 0.6, cima: 0.4 }) + um27(3, 880, 1245, 2.15, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7, cima: 0.3 }));
  }, { tr: "funde" }),
  M27(47, 47, "diziam: “Ele está chamando Elias.”", 0, { usa: ["15-morte", "“Vede, ele está chamando Elias.”", { v: 1, z: 1.04 }], tr: "luz" }),
  M27(48, 48, "Um deles correu logo,", 0, { usa: ["15-morte", "Um deles correu,", { v: 1, z: 1.05 }], tr: "funde", som: [[0.1, "passos"], [0.6, "passos"]] }),
  M27(48, 48, "ensopou uma esponja", (t, d) => {
    const u = ease((t - 0.1) / 0.6), c = z27(t, d, 1.02, 1.1);
    return calvario([700, 960, 1.6], t, "noite", { semCidade: 1 }) + cam(c, clarao(540, 820, 560, 0.7) + `<path d="M-900 1090 H2000 V2400 H-900Z" fill="#3f3a5a"/><path d="M-900 1090 H2000 V1118 H-900Z" fill="#5a5478"/>` + g(830, 1092, 1.3, jarra2("#8a5a3a")) + g(lerp(560, 480, u), lerp(1040, 760, u), 2, esponja2()) + mao27(lerp(470, 390, u), lerp(1060, 790, u), -1, "#5f7088", PELE[3], 1.1));
  }),
  M27(48, 48, "em vinagre,", 0, { usa: ["15-morte", "ensopou uma esponja em vinagre,", { v: 1, z: 1.06 }], som: [[0.3, "agua"]] }),
  M27(48, 48, "prendeu-a num caniço", 0, { usa: ["15-morte", "prendeu-a num caniço", { v: 1, z: 1.05 }] }),
  M27(48, 48, "e deu de beber a Jesus.", (t, d) => {
    const u = ease(t / 1), c = z27(t, d, 1.05, 1.15, 540, 640);
    return calvario(c, t, "noite", { luz: [540, 480, 800], semCidade: 1 }) + cam(c, clarao(540, 540, 420, 0.7) + cruz2(540, 1000, 1.15, t, { cabeca: -9 }) + vulto(P("homem", 230, 1160, 1.4, t, { pose: "ergue", cima: 0.7 }), "#1b1d3c") + g(352, 830, 0.78, vara2(430) + esponja2(-440, 1), lerp(-24, 12, u)));
  }, { tr: "funde", pausa: 0.6, som: [[0.3, "vento"]] }),
  M27(49, 49, "Mas os outros diziam:", (t, d) => {
    const c = z27(t, d, 1.08, 1);
    return calvario([360, 800, 1.2], t, "noite", { semCidade: 1, luz: [860, 440, 600] }) + cam(c, cruz2(880, 940, 0.66, t, {}) + um27(8, 150, 1230, 2.05, t, { pose: "pare", fala: 1, cara: "surpresa", olhar: 0.7, cima: 0.3 }) + um27(2, 400, 1240, 2.05, t, { pose: "maos", cara: "triste", olhar: 0.6, cima: 0.5 }) + um27(9, 640, 1235, 1.95, t, { pose: "noPeito", cara: "triste", olhar: 0.6, cima: 0.5 }));
  }, { tr: "funde" }),
  M27(49, 49, "“Espera, vejamos se Elias vem salvá-lo.”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(820, 660, u), 1.05];
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 1000), 0.12) + cam(c, clarao(540, 420, 700, 0.5 + 0.3 * u) + nuvens15(t, "#3f4f86", 0.9, 420), 0.25) + cam(c, `<path d="M-1200 1210 Q540 1160 2300 1210 V2400 H-1200Z" fill="#1d2447"/>` + [[2, 180], [5, 410], [1, 640], [3, 870]].map(([i, x], k) => um27(i, x, 1250 + (k % 2) * 14, 1.95, t, { cara: "surpresa", pose: k === 1 ? "leva" : "maos", olhar: S(t + k) * 0.4, cima: 1 })).join("")) + multiplica("#7a7ab8", 0.35);
  }, { pausa: 0.7, som: [[0.3, "vento"]] }),
  M27(50, 50, "Jesus deu de novo um grande grito", (t, d) => {
    const u = ease(t / d), c = [540, lerp(760, 700, u), lerp(1, 1.1, u)];
    return calvario(c, t, "breu", { ...BREU27, treva: 0.75 }) + cam(c, clarao(540, 540, 800 * u, 0.7) + onda2(540, 560, 820, t / d) + cruz2(540, 1000, 1.05, t, { ...NAT, cabeca: lerp(4, 0, u) })) + bando(780 + t * 60, 480 - t * 30, t, 4, "#0b0d20");
  }, { tr: "funde", som: [[0.2, "trovao"]] }),
  M27(50, 50, "e entregou o espírito.", (t, d) => {
    const u = ease((t - 0.4) / 1.3), c = [540, lerp(720, 680, u), 1.08];
    return calvario(c, t * 0.4, "breu", { ...BREU27, treva: 0.8 - 0.25 * u }) + cam(c, doAlto2(540, 1060, 0.4 + 0.6 * u, t) + clarao(540, lerp(560, 200, u), 420, 0.9 * u) + cruz2(540, 1000, 1.05, t * 0.3, { ...NAT, quieto: 1, cabeca: lerp(0, 17, u) }));
  }, { tr: "funde", pausa: 2, som: [[0.6, "coro"]] }),
  M27("51a", 51, "E eis que o véu do templo se rasgou em duas partes,", 0, { usa: ["sexta2-morte", "E eis que o véu do templo se rasgou em duas partes,", { v: 1, z: 1.05 }], tr: "funde", som: [[0.95, "trovao"]] }),
  M27("51a", 51, "de alto a baixo;", (t, d) => {
    const u = sai(t / (d * 0.8)), c = [540, lerp(420, 860, ease(t / d)), 1.35];
    return santuario(c, t, 0.12 + 0.88 * u) + cam(c, clarao(540, 700, 760 * u, 0.6) + raios(540, 700, 900, t, 26, 0.3 * u));
  }, { som: [[0.2, "coro"]] }),
  M27("51b", 51, "a terra tremeu", 0, { usa: ["sexta2-morte", "a terra tremeu", { v: 1, z: 1.06 }], tr: "funde", som: [[0.05, "explosao"]] }),
  M27("51b", 51, "e as pedras se partiram.", (t, d) => {
    const u = sai((t - 0.2) / 0.7), c = z27(t, d, 1.02, 1.1);
    return treme27(t, 6 * (1 - t / d), encosta27(c, t, "noite") + cam(c, [[250, 1240, 1.5, 0], [800, 1230, 1.25, 1], [-190, 1230, 1.1, 2], [1290, 1230, 1.1, 3]].map(([x, y, s]) => g(x, y, s, clarao(0, -120, 260 * u, 0.9 * u) + [-1, 1].map((l) => g(l * 46 * u, 0, 1, `<path d="M0 0 L${l * 14} -70 L${-l * 8} -140 L${l * 10} -230 L${l * 120} -206 Q${l * 210} -120 ${l * 190} 0Z" fill="${l < 0 ? "#7a7498" : "#5f5a80"}"/><path d="M${l * 10} -230 L${l * 120} -206 L${l * 70} -180Z" fill="#fff" opacity=".14"/>`, l * 7 * u)).join(""))).join("")) + poeira(t, 30));
  }, { pausa: 0.8, som: [[0.2, "estouro"]] }),
  // sem ossos nem susto: pedra que sai do lugar, luz que vem de dentro, gente de branco que acorda
  M27(52, 52, "Os sepulcros se abriram,", (t, d) => {
    const c = z27(t, d, 1.08, 1), u = (k) => ease((t - 0.3 - k) / 1.1);
    return encosta27(c, t, "noite") + cam(c, gruta27(800, 1080, 0.62, u(0.5), t) + gruta27(200, 1090, 0.7, u(0.25), t) + gruta27(520, 1200, 0.95, u(0), t) + gruta27(1230, 1160, 0.8, u(0.3), t) + gruta27(-190, 1170, 0.8, u(0.6), t)) + poeira(t, 24, "#ffe9ae");
  }, { tr: "funde", musica: "gloria", som: [[0.4, "batida"], [0.9, "coro"]] }),
  M27(52, 52, "e muitos corpos de santos", (t, d) => {
    const c = z27(t, d, 1, 1.09), u = ease((t - 0.2) / 1.4);
    return encosta27([540, 800, 1.2], t, "madrugada", { cidade: 240 }) + cam(c, gruta27(540, 1210, 1.85, 1, t) + clarao(540, 900, 460, 0.6) + op(0.25 + 0.75 * u, santo27(0, 440, 1220, 1.75, t, { pose: "ora", cara: [[0, "dorme"], [1.2, "feliz"]], cima: 0.4 }) + santo27(1, 660, 1225, 1.7, t, { pose: "ora", cara: [[0, "dorme"], [1.4, "feliz"]], cima: 0.4 })));
  }, { tr: "luz" }),
  M27(52, 52, "que tinham morrido ressuscitaram.", (t, d) => {
    const u = ease(t / d), c = [540, lerp(820, 770, u), 1.03];
    return encosta27(c, t, "ouro", { cidade: 900 }) + cam(c, clarao(540, 700, 900, 0.9) + raios(540, 720, 1200, t, 30, 0.4) + gruta27(110, 1130, 0.8, 1, t) + gruta27(960, 1130, 0.8, 1, t) + [[2, 170, 1], [0, 415, 1], [3, 660, -1], [4, 905, -1]].map(([i, x, l], k) => santo27(i, x, 1240 + (k % 2) * 12, 2, t, { dir: l, pose: ["ergue", "acolhe2", "ora", "ergue"][k], cima: 0.8, cara: "feliz" })).join(""));
  }, { pausa: 0.6, som: [[0.3, "coro"]] }),
  M27(53, 53, "Depois da ressurreição de Jesus,", (t, d) => {
    const c = z27(t, d, 1.02, 1.07), u = t / d;
    return encosta27(c, t, "madrugada", { cidade: 1000 }) + cam(c, gruta27(190, 1130, 1.1, 1, t) + [[3, 0], [2, 215], [1, 430]].map(([i, k]) => santo27(i, 270 + k + u * 90, 1230 + (k % 3) * 6, 1.7, t, { anda: "anda", olhar: 0.6, cima: 0.2 })).join(""));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  M27(53, 53, "eles saíram dos sepulcros,", (t, d) => {
    const u = ease(t / 1.3), c = z27(t, d, 1, 1.07);
    return horto27(c, t, "ouro", { tumulo: [540, 1165, 1.5, 1, 1], semCruz: 1, flor: 1.2 }) + cam(c, clarao(540, 820, 900, 0.95) + raios(540, 800, 1300, t, 34, 0.5 * u) + J(540, 1220, 2.45, t, { pose: "acolhe2", cara: "feliz", olhar: 0, cima: 0.1, roupa: { tunica: "#fffdf6", manto: "#fffaf0", faixa: OURO } }));
  }, { tr: "luz", som: [[0.2, "coro"], [0.8, "passaros"]] }),
  M27(53, 53, "entraram na cidade santa", (t, d) => {
    const u = t / d, c = z27(t, d, 1, 1.06);
    return cam(c, ceu("ouro"), 0.08) + cam(c, clarao(540, 560, 900, 1), 0.2) + cam(c, nuvens15(t, "#fff", 0.9, 260), 0.2) + cam(c, `<rect x="-1200" y="560" width="3500" height="600" fill="#e8c48a"/><path d="M-1200 560 ${vezes(28, () => "h64 v-44 h62 v44 ")} V600 H-1200Z" fill="#e8c48a"/>${vezes(40, (i) => `<rect x="${-1100 + (i % 10) * 340 + (Math.floor(i / 10) % 2) * 160}" y="${620 + Math.floor(i / 10) * 130}" width="290" height="100" rx="14" fill="#fff" opacity=".14"/>`)}<rect x="250" y="420" width="130" height="740" fill="#d9ad6c"/><rect x="700" y="420" width="130" height="740" fill="#d9ad6c"/><path d="M236 420 h158 v-40 h-40 v24 h-38 v-24 h-40 v24 h-40Z M686 420 h158 v-40 h-40 v24 h-38 v-24 h-40 v24 h-40Z" fill="#c4965a"/><path d="M380 1160 V760 Q540 600 700 760 V1160Z" fill="#fff0c4"/><path d="M380 1160 V760 Q540 600 700 760 V1160" fill="none" stroke="#b5854a" stroke-width="22"/><path d="M-1200 1150 H2300 V2400 H-1200Z" fill="#d3a86c"/><path d="M400 1150 H680 L900 2300 H180Z" fill="#efd9a0"/>` + clarao(540, 940, 460, 0.8) + [[4, 480, 1150, 1.05], [1, 610, 1160, 1.1], [0, 400, 1210, 1.5], [3, 680, 1215, 1.5]].map(([i, x, y, s], k) => santo27(i, lerp(x, lerp(x, 540, 0.25), u), lerp(y, y - 26, u), s * lerp(1, 0.94, u), t, { dir: x < 540 ? 1 : -1, anda: "anda", cima: 0.4 })).join(""));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  M27(53, 53, "e apareceram a muitas pessoas.", (t, d) => {
    const c = z27(t, d, 1.02, 1.09);
    return casaDentro(c, t) + cam(c, clarao(300, 860, 620, 0.9) + santo27(1, 300, 1225, 2.2, t, { pose: "acolhe2", olhar: 0.6 }) + P("mulher", 640, 1235, 2.15, t, { dir: -1, k: 4, cara: [[0, "surpresa"], [1, "feliz"]], pose: "noPeito", olhar: 0.7, cima: 0.2 }) + P("menina", 850, 1245, 2.15, t, { dir: -1, k: 6, cara: "feliz", pose: "alegria", olhar: 0.6, cima: 0.4 }) + P("idoso", 1040, 1230, 2.1, t, { dir: -1, k: 8, cara: "feliz", pose: "ora", olhar: 0.6 }));
  }, { pausa: 0.8 }),
  M27("54a", 54, "O centurião e os que com ele vigiavam Jesus", (t, d) => {
    const c = z27(t, d, 1.02, 1.09);
    return calvario(c, t, "noite", { luz: [820, 480, 760] }) + cam(c, cruz2(840, 960, 0.86, 0, { quieto: 1, cabeca: 16 }) + clarao(330, 960, 460, 0.6) + sold(3, 50, 1215, 1.9, t, { pose: "guarda27", mao: g(0, 6, 1, lanca27), cara: "triste", olhar: 0.6, cima: 0.4 }) + sold(1, 560, 1225, 1.85, t, { pose: "maos", cara: "triste", olhar: 0.6, cima: 0.4 }) + centuriao(310, 1240, 2.2, t, { pose: "maos", cara: "triste", olhar: 0.7, cima: 0.5 }));
  }, { tr: "funde", musica: "noite" }),
  M27("54a", 54, "viram o terremoto e tudo o que acontecia.", (t, d) => {
    const c = z27(t, d, 1.05, 1);
    return treme27(t, 7 * (1 - 0.5 * t / d), calvario(c, t * 1.4, "noite", { luz: [540, 460, 800], janelas: 0.6 }) + cam(c, cruz2(540, 930, 0.72, 0, { quieto: 1, cabeca: 16 }) + sold(0, 160, 1220, 2, t, { cara: "surpresa", pose: "maos", olhar: S(t * 2) * 0.7, inclina: S(t * 8) * 5 }) + centuriao(420, 1240, 2.1, t, { cara: "surpresa", pose: "suspende27", olhar: 0.3, cima: 0.7 }) + sold(2, 900, 1225, 2, t, { dir: -1, cara: "surpresa", pose: "cobre", inclina: S(t * 8 + 2) * 5 })) + poeira(t, 40));
  }, { som: [[0.1, "explosao"]] }),
  M27("54b", 54, "Ficaram com muito medo e diziam:", (t, d) => {
    const c = z27(t, d, 1.02, 1.08);
    return calvario([400, 800, 1.2], t, "noite", { luz: [840, 460, 700], semCidade: 1 }) + cam(c, cruz2(880, 930, 0.7, 0, { quieto: 1, cabeca: 16 }) + clarao(330, 960, 480, 0.55) + centuriao(290, 1230, 2.25, t, { semElmo: 1, ajoelha: [[0.2, 0], [1.1, 1]], pose: "noPeito", cara: "triste", olhar: 0.6, cima: 0.4 }) + g(500, 1236, 1.5, elmo15()) + sold(3, 640, 1225, 1.8, t, { ajoelha: [[0.5, 0], [1.4, 1]], pose: "ora", cara: "triste", olhar: 0.5, cima: 0.5 }));
  }, { tr: "funde", som: [[0.9, "batida"]] }),
  M27("54c", 54, "“Verdadeiramente este homem", (t, d) => calvario([420, 760, 1.4], t, "noite", { semCidade: 1, luz: [820, 460, 700] }) + clarao(540, 760, 640, 0.6) + centuriao(540, 1480, lerp(3.1, 3.25, ease(t / d)), t, { semElmo: 1, pose: "noPeito", cara: "triste", fala: 1, olhar: 0.6, cima: 0.6 }), { tr: "funde" }),
  M27("54c", 54, "era Filho de Deus.”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(780, 720, u), lerp(1, 1.08, u)];
    return calvario(c, t, "noite", { luz: [540, 480, 1000] }) + cam(c, doAlto2(540, 1060, 0.5 + 0.5 * u, t) + raios(540, 540, 1100, t, 30, 0.4 * u) + cruz2(540, 1000, 1.1, 0, { quieto: 1, cabeca: 16 }) + vulto(centuriao(250, 1165, 1.05, t, { semElmo: 1, ajoelha: 1, pose: "ora" }) + sold(1, 120, 1185, 1, t, { ajoelha: 1, pose: "noPeito" }) + sold(2, 830, 1175, 1, t, { dir: -1, ajoelha: 1, pose: "ora" }), "#141a38"));
  }, { tr: "luz", pausa: 1.2, som: [[0.3, "coro"]] }),
  M27(55, 55, "Estavam ali também muitas mulheres, olhando de longe.", (t, d) => {
    const c = z27(t, d, 1.05, 1);
    return calvario([700, 780, 1.05], t, "tarde", { luz: [820, 620, 900] }) + cam(c, tresCruzes(830, 960, 0.42, t, { quieto: 1 }) + clarao(330, 940, 480, 0.5) + [[0, 130], [1, 330], [2, 520]].map(([i, x], k) => dama(i, x, 1230 + (k % 2) * 14, 1.9, t, { cara: "triste", pose: ["noPeito", "ora", "abraca"][k], olhar: 0.7, cima: 0.4 })).join(""));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  M27(55, 55, "Elas tinham seguido Jesus desde a Galileia", 0, { usa: ["15-morte", "Estavam ali também muitas outras,", { v: 1, z: 1.05 }] }),
  M27(55, 55, "e o serviam", 0, { usa: ["15-morte", "Elas seguiam Jesus quando ele estava na Galileia", { v: 1, z: 1.05 }], tr: "luz", som: [[0.2, "passos"], [0.8, "passaros"]] }),
  M27(55, 55, "no que era preciso.", (t, d) => {
    const c = z27(t, d, 1.02, 1.08);
    return memoria(praia(c, t, "dia") + cam(c, clarao(540, 860, 620, 0.6) + J(300, 1210, 2.2, t, { pose: "acolhe2", cara: "feliz", olhar: 0.6 }) + dama(0, 610, 1220, 2, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7, mao: g(-6, -10, 0.55, pao27()) }) + dama(2, 860, 1225, 1.95, t, { dir: -1, pose: "jarro27", cara: "feliz", olhar: 0.6, mao: g(-38, 30, 0.5, jarra2("#c2703f")) })));
  }, { pausa: 0.6 }),
  M27(56, 56, "Entre elas estavam Maria Madalena;", 0, { usa: ["15-morte", "Entre elas estavam Maria Madalena;", { z: 1 }], tr: "funde" }),
  M27(56, 56, "Maria, mãe de Tiago e de José;", 0, { usa: ["15-morte", "Maria, mãe de Tiago Menor e de José;", { z: 1 }] }),
  M27(56, 56, "e a mãe dos filhos de Zebedeu.", (t, d) => calvario([700, 740, 1.4], t, "tarde", { semCidade: 1, luz: [820, 460, 700] }) + dama(2, 540, 1500, lerp(3.2, 3.35, t / d), t, { cara: "triste", pose: "noPeito", olhar: 0.6, cima: 0.6 }) + letras("Mãe de Tiago e João", 540, 420, 88, t, 0.2, "#fff0d0"), { pausa: 0.9 }),
];
const pao27 = () => g(0, 0, 1, `<path d="M-90 10 Q-96 -54 -30 -60 H30 Q96 -54 90 10 Q0 34 -90 10Z" fill="#d99a4e"/><path d="M-46 -40 l14 34 M-6 -48 l12 38 M36 -44 l10 34" stroke="#b5743a" stroke-width="8" stroke-linecap="round"/>`);
POSES.ouvido27 = (t) => ({ d: [74, -226 + S(t * 5) * 2], e: [-62, -76], frente: 1 });
POSES.suspende27 = (t) => ({ d: [110, -190 + S(t * 6) * 4], e: [-110, -190 + S(t * 6) * 4] });
POSES.jarro27 = (t) => ({ d: [40, -106 + S(t * 3) * 2], e: [-40, -106 + S(t * 3) * 2], frente: 1 });
