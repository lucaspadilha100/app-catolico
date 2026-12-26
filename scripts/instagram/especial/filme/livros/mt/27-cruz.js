// inclui: 27-pecas.js
const placa27 = (s, u = 1) => g(0, 0, s, `<rect x="-370" y="-150" width="740" height="300" rx="18" fill="#d9b27a" stroke="#7d5230" stroke-width="14"/><path d="M-340 -116 q160 14 350 -2 M-330 122 q200 -12 620 4" stroke="#b98d58" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-340" cy="-120" r="11" fill="#5a3a22"/><circle cx="340" cy="-120" r="11" fill="#5a3a22"/>` + (u > 0 ? `<g opacity="${cl(u).toFixed(2)}" font-family="Literata" font-weight="700" fill="#3a2413" text-anchor="middle"><text y="-20" font-size="92">ESTE É JESUS,</text><text y="86" font-size="76">REI DOS JUDEUS</text></g>` : ""));
const planos = [
  M27("32a", 32, "Ao saírem da cidade, encontraram", (t, d) => {
    const x = 420 + t * 34, c = [540 + t * 16, 790, 1.03];
    return saida2(c, t, "ouro") + cam(c, clarao(x, 880, 460, 0.75) + sold(1, x + 330, 1205, 1.85, t, { anda: "anda", olhar: 0.4 }) + comCruz2(x, 1220, 1.95, t, {}));
  }, { tr: "funde", som: [[0.2, "passos"], [1.1, "passos"]] }),
  M27("32a", 32, "um homem de Cirene, chamado Simão,", (t, d) => {
    const c = z27(t, d, 1, 1.07);
    return lavoura2([620, 780, 1.15], t, "ouro") + cam(c, clarao(540, 820, 520, 0.6) + simao(540, 1420, 2.9, t, { pose: "noPeito", olhar: [[0, 0.6], [1, -0.4]], cima: 0.1 }) + letras("Simão de Cirene", 540, 400, 96, t, 0.3, "#fff"));
  }, { tr: "luz", som: [[0.3, "passaros"]] }),
  M27("32b", 32, "e o obrigaram a carregar a cruz", 0, { usa: ["sexta2-caminho", "e o obrigaram a carregar", { v: 1, z: 1.05 }], tr: "funde" }),
  M27("32b", 32, "daquele que padecia.", (t, d) => {
    const c = z27(t, d, 1.02, 1.1);
    return LADEIRA([540, 790, 1.15], t, "tarde") + cam(c, clarao(660, 820, 760, 1) + raios(660, 780, 900, t, 26, 0.3) + juntos2(730, 1240, 1.8, t, { anda: 0, olhar: -0.6, simao: { olhar: 0.7, cima: 0.2, cara: "triste" } }));
  }, { tr: "funde", pausa: 0.9, som: [[0.3, "coro"]] }),
  M27(33, 33, "Chegaram a um lugar chamado Gólgota,", 0, { usa: ["15-caminho", "chamado Gólgota,", { z: 1.08 }], tr: "funde", som: [[0.3, "vento"]] }),
  M27(33, 33, "que é o lugar do Calvário.", (t, d) => {
    const c = [540, lerp(860, 780, ease(t / d)), 1.02];
    return calvario(c, t, "tarde", { luz: [540, 640, 1000] }) + cam(c, [-1, 1].map((l) => crucificado(540 + l * 210, 1010, 0.48, 0, { vazia: 1, santo: 0, mad: "#4a3040" })).join("") + `<ellipse cx="540" cy="1000" rx="58" ry="16" fill="#3a2438"/>` + clarao(330, 1090, 260, 0.7) + jesusVulto(330, 1150, 0.95, t, { pose: "maos", cor: "#3a2438" }) + vulto(sold(1, 190, 1190, 0.95, t) + sold(2, 470, 1140, 0.92, t, { dir: -1 }) + simao(30, 1230, 0.98, t, {}), "#3a2438"));
  }, { pausa: 0.7 }),
  M27(34, 34, "Deram-lhe de beber", (t, d) => {
    const c = z27(t, d, 1.02, 1.08);
    return calvario([540, 940, 1.3], t, "tarde", { semCidade: 1, luz: [700, 560, 800] }) + cam(c, clarao(740, 820, 460, 0.85) + jesus2(760, 1235, 2.35, t, { dir: -1, pose: "maos", olhar: 0.5, cima: -0.1 }) + sold(2, 300, 1240, 2.3, t, { pose: "oferece", mao: g(-6, -14, 0.9, tigela27), olhar: 0.7 }));
  }, { tr: "funde" }),
  M27(34, 34, "vinho misturado com fel;", 0, { usa: ["15-caminho", "vinho misturado com mirra,", { v: 1, z: 1.08 }] }),
  M27(34, 34, "ele o provou, mas não quis beber.", (t, d) => {
    const u = ease((t - 1.3) / 0.8);
    return calvario([640, 900, 1.5], t, "tarde", { semCidade: 1, luz: [540, 560, 900] }) + clarao(540, 740, 760, 0.95) + jesus2(540, 1470, lerp(3.05, 3.2, ease(t / d)), t, { pose: "maos", cara: "sereno", olhar: [[0, -0.6], [1.4, 0.4]], cima: [[0, -0.4], [1.5, 0.6]] }) + g(lerp(300, 60, u), lerp(980, 1120, u), 2.3, tigela27) + `<path d="M-700 ${n1(lerp(1300, 1500, u))} Q-200 ${n1(lerp(1230, 1360, u))} ${n1(lerp(230, -20, u))} ${n1(lerp(1040, 1180, u))}" stroke="#a8352c" stroke-width="150" stroke-linecap="round" fill="none"/>`;
  }, { pausa: 0.7, som: [[1.3, "vento"]] }),
  M27("35a", 35, "Depois de o crucificarem,", (t, d) => {
    const c = z27(t, d, 1.12, 1);
    return calvario(c, t, "tarde", { luz: [540, 520, 900] }) + cam(c, clarao(540, 560, 620, 0.85) + raios(540, 540, 900, t, 26, 0.25) + cruz2(540, 1000, 1.12, t, { cabeca: -6 }) + vulto(P("maria", 235, 1165, 0.95, t, { pose: "ora", roupa: { aureola: 0 } }) + P("evangelista", 90, 1180, 0.98, t, { pose: "noPeito", roupa: { aureola: 0 } }) + P("mulher", 370, 1165, 0.92, t, { pose: "noPeito" }), "#3a2438"));
  }, { tr: "funde", pausa: 0.6, som: [[0.3, "coro"]] }),
  M27("35a", 35, "repartiram entre si as suas vestes,", 0, { usa: ["sexta2-cruz", "e fizeram delas quatro partes,", { v: 1, z: 1.05 }], tr: "funde" }),
  M27("35a", 35, "tirando a sorte,", 0, { usa: ["sexta2-cruz", "mas tiremos a sorte para ver com quem ficará.”", { v: 1, z: 1.05 }], som: [[0.7, "batida"]] }),
  M27("35b", 35, "para que se cumprisse", (t, d) => {
    const c = z27(t, d, 1, 1.1, 540, 700);
    return calvario(c, t, "tempestade", { semCidade: 1, luz: [540, 460, 800] }) + cam(c, cruz2(540, 960, 0.8, t, {}) + clarao(540, 1090, 420, 0.7) + g(540, 1150, 1.5, rolo(t, 1, ease(t / 1.2), 5)));
  }, { tr: "funde", som: [[0.2, "papel"]] }),
  M27("35b", 35, "o que tinha sido anunciado pelo profeta,", (t, d) => {
    const c = z27(t, d, 1.02, 1.08);
    return noiteAntiga(c, t, { estrela: [300, 330] }) + cam(c, clarao(540, 880, 560, 0.5) + autor("davi", 540, 1225, 2.4, t, { pose: "maos", olhar: 0.3, cima: [[0, 0], [1, 0.7]] }) + g(560, 960, 0.95, harpa15()));
  }, { tr: "luz" }),
  M27("35b", 35, "que diz: “Repartiram entre si as minhas vestes,", 0, { usa: ["sexta2-cruz", "Repartiram entre si as minhas vestes", { z: 1 }] }),
  M27("35b", 35, "e sobre a minha túnica lançaram sortes.”", 0, { usa: ["sexta2-cruz", "e lançaram sorte sobre a minha túnica.", { z: 1 }], pausa: 0.8, som: [[0.8, "batida"]] }),
  M27(36, 36, "E, sentados, o guardavam.", (t, d) => {
    const c = z27(t, d, 1, 1.07);
    return calvario(c, t, "tempestade", { luz: [540, 500, 860], semCidade: 1 }) + cam(c, cruz2(540, 930, 0.95, t, {}) + [[130, 1, 1], [395, 3, 1], [900, 0, -1]].map(([x, i, l]) => g(x, 1236, 1, `<path d="M-90 0 Q-96 -56 -30 -64 H60 Q100 -50 92 0Z" fill="#5a5872"/>`) + sentado(sold(i, x, 1140, 1.8, t, { dir: l, ajoelha: 1, pose: i === 3 ? "queixo" : "guarda27", mao: i === 3 ? "" : g(0, 6, 1, lanca27), olhar: 0.4, cima: i === 0 ? 0.6 : -0.2, cara: i === 0 ? "triste" : "sereno" }), x, 1140, 1.8, "#a8352c", "#d9b060")).join(""));
  }, { tr: "funde", pausa: 0.8, som: [[0.3, "vento"]] }),
  M27("37a", 37, "Puseram também acima da sua cabeça", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1], [d, 540, 560, 1.35]]);
    return calvario(c, t, "tarde", { luz: [540, 480, 800], semCidade: 1 }) + cam(c, clarao(540, 480, 460, 0.8) + g(668, 1010, 1.15, escada(560), 9) + cruz2(540, 1000, 1.05, t, { tabua: "#d9b27a" }));
  }, { tr: "funde", som: [[0.5, "batida"], [0.9, "batida"]] }),
  M27("37a", 37, "esta inscrição, que declarava", (t, d) => {
    const c = z27(t, d, 1, 1.05), l = Math.floor(cl(t / d) * 3);
    return sala([540, 780, 1.4], t, "tarde", { vista: "tarde" }) + multiplica("#7a6a80", 0.3) + cam(c, clarao(540, 800, 620, 0.7) + `<rect x="-900" y="1000" width="2900" height="70" rx="12" fill="#7d5230"/><rect x="-900" y="1068" width="2900" height="1200" fill="#4a2e1c"/>` + g(540, 850, 1.02, placa27(1, 0)) + `<path d="M240 830 h${n1(600 * cl(t / (d * 0.8)))}" stroke="#3a2413" stroke-width="16" stroke-linecap="round" stroke-dasharray="70 34"/><path d="M1700 1200 Q1200 1000 ${n1(300 + 600 * cl(t / (d * 0.8)))} ${n1(880 + S(t * 14) * 8)}" stroke="#4f6478" stroke-width="130" stroke-linecap="round" fill="none"/><circle cx="${n1(280 + 600 * cl(t / (d * 0.8)))}" cy="${n1(868 + S(t * 14) * 8)}" r="56" fill="${PELE[0]}"/>`);
  }),
  M27("37a", 37, "a causa da sua morte:", (t, d) => {
    const u = ease(t / d), c = [540, lerp(560, 470, u), lerp(1.5, 1.8, u)];
    return calvario([540, 800, 1.4], t, "tarde", { luz: [540, 520, 900], semCidade: 1 }) + cam(c, clarao(540, 480, 520, 0.95) + raios(540, 470, 700, t, 24, 0.35) + cruz2(540, 1000, 1.05, t, { tabua: "#d9b27a" }));
  }),
  M27("37b", 37, "ESTE É JESUS, REI DOS JUDEUS.", (t, d) => {
    const u = ease((t + 0.2) / 0.7), c = z27(t, d, 1, 1.05);
    return calvario([540, 900, 1.6], t, "ouro", { luz: [540, 640, 1200], semCidade: 1 }) + cam(c, `<rect x="478" y="560" width="124" height="1900" fill="#7d5a44"/><path d="M560 560 H602 V2460 H560Z" fill="#000" opacity=".14"/>` + clarao(540, 700, 760, 0.95) + raios(540, 700, 1100, t, 30, 0.45) + g(540, 700, 1.02 + 0.1 * (1 - u), placa27(1, u)));
  }, { tr: "luz", limpo: 0, pausa: 1.2, som: [[0.3, "coro"]] }),
  M27(38, 38, "Ao mesmo tempo foram crucificados com ele", (t, d) => {
    const c = z27(t, d, 1.35, 1, 540, 620);
    return calvario(c, t, "tempestade", { luz: [540, 520, 860] }) + cam(c, tres2(540, 990, 0.95, t, {}));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  M27(38, 38, "dois ladrões,", (t, d) => {
    const c = [lerp(460, 620, ease(t / d)), 780, 1.05];
    return calvario([540, 880, 1.2], t, "tempestade", { semCidade: 1, luz: [540, 420, 760] }) + cam(c, clarao(540, 620, 420, 0.8) + cruz2(540, 960, 0.6, t, {}) + ladrao2(0, 185, 1190, 1.25, t, { olhar: 0.4 }) + ladrao2(1, 895, 1190, 1.25, t, { dir: -1, olhar: 0.4 }));
  }),
  M27(38, 38, "um à direita e outro à esquerda.", 0, { usa: ["sexta2-caminho", "um à direita e outro à esquerda.", { v: 1, z: 1.05 }], pausa: 0.7 }),
  M27(39, 39, "Os que passavam blasfemavam contra ele,", 0, { usa: ["sexta2-cruz", "Os que passavam blasfemavam contra ele,", { v: 1, z: 1.05 }], tr: "funde", musica: "tenso", som: [[0.1, "passos"]] }),
  M27(39, 39, "balançando a cabeça", (t, d) => {
    const b = (k) => S(t * 5 + k), c = z27(t, d, 1.02, 1.08);
    return calvario([360, 800, 1.2], t, "tempestade", { luz: [860, 440, 700], semCidade: 1 }) + cam(c, cruz2(860, 900, 0.6, t, {}) + um27(3, 380, 1300, 2.6, t, { pose: "cruzados", cara: "serio", olhar: b(0) * 0.7, inclina: b(0) * 8 }) + um27(2, 90, 1240, 2, t, { pose: "queixo", olhar: 0.4 + b(1.3) * 0.4, inclina: b(1.3) * 7 }));
  }),
  M27("40a", 40, "e dizendo: “Ah, tu que destróis o templo de Deus", 0, { usa: ["sexta2-cruz", "e dizendo: “Ah, tu que destróis o templo de Deus", { v: 1, z: 1.05 }] }),
  M27("40a", 40, "e o reconstróis em três dias,", 0, { usa: ["sexta2-cruz", "e o reconstróis em três dias,", { v: 1, z: 1.05 }] }),
  M27("40a", 40, "salva-te a ti mesmo!", 0, { usa: ["sexta2-cruz", "salva-te a ti mesmo!", { v: 1, z: 1.04 }] }),
  M27("40b", 40, "Se és Filho de Deus, desce da cruz!”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(660, 560, u), lerp(1.2, 1.4, u)];
    return calvario(c, t, "tempestade", { luz: [540, 460, 900], semCidade: 1 }) + cam(c, doAlto2(540, 1000, 0.5 * u, t) + cruz2(540, 1000, 1.05, t, { cabeca: -6 }));
  }, { pausa: 0.8, som: [[0.4, "trovao"]] }),
  M27(41, 41, "Do mesmo modo,", (t, d) => {
    const c = [lerp(480, 560, ease(t / d)), 790, 1.05];
    return calvario(c, t, "tempestade", { luz: [820, 480, 700] }) + cam(c, cruz2(820, 950, 0.72, t, {}) + [[0, 330], [3, 120], [1, -90], [2, -300]].map(([i, x], k) => chefe(i, x + t * 46, 1225 - k * 8, 1.9, t, { anda: "anda", olhar: 0.5, cima: 0.4 })).join(""));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  M27(41, 41, "também os chefes dos sacerdotes,", 0, { usa: ["15-cruz", "Da mesma forma, os chefes dos sacerdotes,", { v: 1, z: 1.05 }] }),
  M27(41, 41, "com os escribas e os anciãos,", 0, { usa: ["15-cruz", "com os escribas,", { v: 1, z: 1.05 }] }),
  M27(41, 41, "zombavam dele e diziam:", (t, d) => {
    const c = z27(t, d, 1.02, 1.08);
    return calvario(c, t, "tempestade", { luz: [540, 460, 800], semCidade: 1 }) + cam(c, cruz2(540, 860, 0.58, t, {}) + chefe(0, 220, 1290, 2.4, t, { pose: "leva", fala: 1, olhar: 0.6, cima: 0.3 }) + chefe(4, 870, 1290, 2.4, t, { dir: -1, pose: "cruzados", olhar: 0.7 }));
  }),
  M27("42a", 42, "“Salvou os outros", 0, { usa: ["15-cruz", "“Salvou os outros,", { v: 1, z: 1.04 }], tr: "luz", som: [[0.2, "coro"]] }),
  M27("42a", 42, "e a si mesmo não pode salvar!", (t, d) => {
    const u = ease(t / d), c = [540, lerp(720, 640, u), lerp(1.05, 1.18, u)];
    return calvario(c, t, "tempestade", { luz: [540, 500, 900], semCidade: 1 }) + cam(c, cruz2(540, 1000, 1.1, t, { cabeca: 6 }));
  }, { tr: "funde", pausa: 0.6 }),
  M27("42b", 42, "Se é rei de Israel, desça agora da cruz,", (t, d) => {
    const c = z27(t, d, 1, 1.07);
    return calvario([700, 800, 1.25], t, "tempestade", { luz: [860, 440, 700], semCidade: 1 }) + cam(c, cruz2(860, 900, 0.62, t, {}) + chefe(1, 360, 1350, 2.75, t, { pose: [[0, "maos"], [0.4, "leva"]], fala: 1, olhar: 0.6, cima: 0.4 }) + chefe(2, 40, 1300, 2.2, t, { pose: "queixo", olhar: 0.6, cima: 0.3 }));
  }),
  M27("42b", 42, "e creremos nele.", 0, { usa: ["15-cruz", "para que vejamos e creiamos!”", { v: 1, z: 1.05 }], pausa: 0.5 }),
  M27("43a", 43, "Confiou em Deus; que Deus o livre agora,", (t, d) => {
    const u = ease(t / d), c = z27(t, d, 1, 1.06);
    return calvario(c, t, "tempestade", { luz: [300, 480, 760], semCidade: 1 }) + cam(c, doAlto2(280, 960, 0.35 + 0.4 * u, t) + cruz2(280, 930, 0.72, t, { cabeca: -6 }) + chefe(3, 760, 1330, 2.65, t, { dir: -1, pose: "abre", fala: 1, olhar: 0.5, cima: 0.3 }));
  }, { tr: "funde" }),
  M27("43a", 43, "se é seu amigo,", (t, d) => {
    const u = ease(t / d), c = z27(t, d, 1.03, 1.09);
    return memoria(cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 90, 1000), 0.12) + cam(c, monte(1060, 40, 1.3, "#2b3566"), 0.4) + cam(c, `<path d="M-1200 1170 Q540 1120 2300 1170 V2400 H-1200Z" fill="#232c56"/>` + g(930, 1190, 2, oliveira15(t, 1, ["#3f5570", "#4a6280", "#587292"])) + doAlto2(470, 1200, 0.55 + 0.35 * u, t) + J(470, 1205, 2.2, t, { ajoelha: 1, pose: "ora", cara: "sereno", olhar: 0.2, cima: 0.9 })));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  M27("43b", 43, "porque ele disse: ‘Eu sou Filho de Deus.’”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(780, 720, u), 1.03];
    return memoria(jordao(c, t, "ouro") + cam(c, doAlto2(540, 1100, 0.6 + 0.4 * u, t) + J(540, 1130, 2.1, t, { pose: "maos", cara: "sereno", olhar: 0, cima: 0.6, roupa: { manto: "#f7f1e6" } }) + pombaLuz27(540, lerp(420, 500, u), 1.05, t)));
  }, { pausa: 0.9, som: [[0.3, "coro"]] }),
  M27(44, 44, "E os ladrões que tinham sido crucificados", (t, d) => {
    const c = [lerp(620, 460, ease(t / d)), 700, 1.04];
    return calvario([540, 880, 1.2], t, "tempestade", { semCidade: 1, luz: [540, 420, 760] }) + cam(c, clarao(540, 620, 420, 0.8) + cruz2(540, 940, 0.62, t, { cabeca: 5 }) + ladrao2(1, 895, 1150, 1.2, t, { dir: -1, olhar: 0.7, fala: [[0.4, 0], [0.8, 1]] }) + ladrao2(0, 185, 1150, 1.2, t, { olhar: 0.7, cima: 0.1 }));
  }, { tr: "funde" }),
  M27(44, 44, "com ele também lhe diziam os mesmos insultos.", (t, d) => {
    const u = ease(t / d), c = z27(t, d, 1.02, 1.08);
    return calvario(c, t, "tempestade", { semCidade: 1, luz: [540, 480, 900], treva: 0.25 * u, luzTreva: [540, 520, 700, 0.8] }) + cam(c, clarao(540, 560, 560, 0.7) + tres2(540, 1010, 1.05, t, { cabeca: 0, ladroes: { cabeca: 0 } }));
  }, { pausa: 1, som: [[0.5, "sombra"]] }),
];
const tigela27 = `<path d="M-60 -20 Q-54 32 0 34 Q54 32 60 -20Z" fill="#a8643a"/><ellipse cy="-20" rx="60" ry="14" fill="#c98a55"/><ellipse cy="-19" rx="49" ry="10" fill="#6b1f2e"/>`;
const harpa15 = () => g(0, 0, 1, `<path d="M-46 70 Q-80 -60 -30 -110 Q10 -70 66 -96 Q74 10 10 70Z" fill="none" stroke="#a86f2e" stroke-width="17" stroke-linejoin="round"/>${vezes(6, (i) => `<path d="M${-36 + i * 15} ${-82 + (i > 2 ? (i - 2) * 6 - 10 : i * 4)} L${-34 + i * 9} 62" stroke="#fff3c4" stroke-width="3.500"/>`)}`);
const pombaLuz27 = (x, y, s, t) => clarao(x, y, 300 * s, 0.7) + raios(x, y, 420 * s, t, 22, 0.5) + g(x, y, s, `<g stroke="#e0b04a" stroke-width="6" stroke-linejoin="round" fill="#fff"><path d="M0 -20 Q-60 ${n1(-90 + S(t * 5) * 22)} -170 ${n1(-70 + S(t * 5) * 30)} Q-120 -10 -20 24Z"/><path d="M0 -20 Q60 ${n1(-90 + S(t * 5) * 22)} 170 ${n1(-70 + S(t * 5) * 30)} Q120 -10 20 24Z"/><path d="M-30 24 L-44 92 L0 76 L44 92 L30 24Z"/><path d="M-32 -18 Q-34 44 0 50 Q34 44 32 -18 Q30 -62 0 -66 Q-30 -62 -32 -18Z"/></g><circle cx="-10" cy="-40" r="4" fill="#3a2413"/><circle cx="10" cy="-40" r="4" fill="#3a2413"/><path d="M-6 -30 L0 -20 L6 -30Z" fill="#e0b04a"/>`);
