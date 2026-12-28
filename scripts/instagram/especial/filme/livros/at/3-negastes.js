// inclui: 3-pecas.js
const gritam3 = (t, k, o = {}) => turmaA(t, [[POVO_3[k], 20, 1300, 2.1], [POVO_3[k + 1], 250, 1310, 2], [POVO_3[k + 2], 850, 1310, 2], [POVO_3[k + 3], 1080, 1300, 2.1], [POVO_3[k + 4], -220, 1290, 2.05], [POVO_3[(k + 5) % 14], 1310, 1290, 2.05]], o);
const manso3 = (x, y, s, t, o = {}) => P("jesus", x, y, s, t, { cara: "sereno", pose: "maos", ...o });
const caminho3 = (cor = "#f6dfa4") => `<path d="M480 1000 H600 L900 2400 H180Z" fill="${cor}"/>`;
const planos = [
  A3("13a", "O Deus de Abraão, o Deus de Isaac", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 770);
    return deserto3("noite")(c, t) + cam(c, clarao(540, 200, 620, 0.9) + g(960, 1140, 1.15, tenda3("#8a5a4a")) + turmaA(t, [["abraao", 330, 1290, 2.45, { dir: 1, cima: 0.9, cara: "feliz", pose: "maos", olhar: 0.4 }], ["isaac", 690, 1290, 2.3, { dir: -1, cima: 0.9, cara: "riso", pose: "peito", olhar: 0.4 }]]) + g(-120, 1240, 1.2, ovelha(t)) + g(1180, 1270, 1.2, ovelha(t, 1)));
  }, { tr: "luz", musica: "noite", som: [[0.3, "vento"]] }),
  A3("13a", "e o Deus de Jacó, o Deus de nossos pais,", (t, d) => {
    const c = [540, lerp(850, 760, ease(t / d)), 1.04];
    return deserto3("noite")(c, t) + cam(c, clarao(700, 260, 620, 1) + `<path d="M470 1130 L640 200 M760 1130 L760 200" stroke="#ffe9a8" stroke-width="16" stroke-linecap="round" opacity=".9"/>${vezes(12, (i) => { const u = i / 12; return `<path d="M${n1(lerp(486, 636, u))} ${n1(1050 - u * 850)} H760" stroke="#fff3c8" stroke-width="12" opacity=".9"/>`; })}` + [[600, 880, 0.62, 0], [690, 560, 0.5, 1]].map(([x, y, s, k]) => P("anjo", x, y - (t * 16) * (k ? -1 : 1), s, t, { voa: 1, pose: "ora", cara: "feliz", k })).join("") + g(330, 1280, 1.5, `<ellipse cx="60" cy="8" rx="230" ry="20" fill="#000" opacity=".2"/><ellipse cx="-70" cy="-14" rx="74" ry="34" fill="#8f86a8"/>` + g(0, -14, 1, deitado("homem", t, { cara: "dorme", roupa: GENTE_A.jaco[1], manta: "#47698a" }))));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  A3("13a", "glorificou o seu Filho Jesus,", (t, d) => {
    const c = [540, lerp(860, 750, ease(t / d)), 1.05];
    return ceuA("ouro", 540, 560, 1300)(c, t) + cam(c, [[90, 960, 0], [990, 960, 1], [-190, 1080, 2], [1270, 1080, 3]].map(([x, y, i]) => P("anjo", x, y + S(t * 2 + i) * 12, 1.5, t, { voa: 1, dir: x > 540 ? -1 : 1, pose: "ora", cara: "reza", k: i })).join("") + nuvem(-80, 1210, 2.2, 1, "#fff8e6") + nuvem(1160, 1210, 2.2, 1, "#fff8e6") + turmaA(t, [["jesus", 540, 1250, 2.65, { voa: 1, pose: "bencao", cara: "feliz" }]]) + nuvem(540, 1300, 2.4, 1, "#fff8e6"));
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"]] }),
  A3("13a", "a quem vós entregastes", lembraA((t, d) => {
    const c = [lerp(480, 610, ease(t / d)), 790, 1.05];
    return viela(c, t, "tarde") + cam(c, sold(0, 230 + t * 24, 1240, 2, t, { dir: 1, anda: "anda" }) + manso3(530 + t * 24, 1265, 2.15, t, { dir: 1, anda: "anda", cara: "sereno", cima: -0.2 }) + sold(1, 830 + t * 24, 1240, 2, t, { dir: 1, anda: "anda" }) + turmaA(t, [["parente1", -60, 1250, 2, { dir: 1 }], ["parente3", 1130, 1250, 2, { dir: -1 }]], { cara: "serio", olhar: 0.7 }));
  }, 0.85), { tr: "funde", musica: "tenso", som: [[0.2, "passos"]] }),
  A3("13a", "e negastes diante de Pilatos,", lembraA((t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 770);
    return pretorio(c, t, "dia") + cam(c, pilatos(770, 1110, 1.95, t, { dir: -1, pose: "maos", olhar: 0.5, cara: "sereno" }) + manso3(420, 1110, 1.95, t, { dir: 1, cima: -0.2 }) + povoA(t, 1270, 1.7, 16, { bracos: 1 }));
  }, 0.85), { tr: "funde", som: [[0.2, "batida"]] }),
  A3("13a", "quando ele julgava que devia ser solto.", lembraA((t, d) => {
    const c = zum(t, d, 1.03, 1.12, 540, 770);
    return pretorio(c, t, "dia") + cam(c, manso3(310, 1300, 2.4, t, { dir: 1, cima: -0.1 }) + pilatos(760, 1310, 2.5, t, { dir: -1, fala: 1, pose: [[0, "queixo"], [0.8, "maos"]], olhar: [[0, 0.6], [1, -0.4]], cara: "sereno" }) + sold(2, 1150, 1250, 2, t, { dir: -1 }) + sold(3, -90, 1250, 2, t, { dir: 1 }));
  }, 0.85), {}),
  A3("14a", "Vós negastes o santo e o justo,", lembraA((t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 780);
    return pretorio(c, t, "dia") + cam(c, clarao(540, 900, 420, 0.8) + manso3(540, 1115, 2.1, t, { cima: -0.2 }) + gritam3(t, 4, (i, n, x) => ({ dir: x < 540 ? 1 : -1, pose: i % 2 ? "cruzados" : "nega", cara: "serio", olhar: 0.6 })));
  }, 0.85), { tr: "funde", som: [[0.3, "sombra"]] }),
  A3("14a", "e pedistes que vos fosse dado um homem assassino.", lembraA((t, d) => {
    const c = [lerp(480, 600, ease(t / d)), 780, 1.05];
    return pretorio(c, t, "tarde") + cam(c, barrabas(540, 1250, 2.35, t, { pose: "cruzados", olhar: S(t * 1.6) * 0.7 }) + sold(0, 250, 1220, 1.95, t, { dir: 1 }) + sold(1, 830, 1220, 1.95, t, { dir: -1 }) + povoA(t, 1310, 1.75, 15, { bracos: 1, livre: [330, 750] }));
  }, 0.85), { tr: "funde", som: [[0.3, "batida"], [0.9, "vento"]] }),
  A3("15a", "Assim matastes o autor da vida,", (t, d) => {
    const c = [540, lerp(810, 760, ease(t / d)), 1.04];
    return calvario(c, t, "tarde", { luz: [540, 620, 760] }) + cam(c, crucificado(540, 1020, 1, t, { rosto: 1 }) + turmaA(t, [["maria", 290, 1230, 1.75, { pose: "ora", cara: "triste", cima: 0.6 }], ["joao", 780, 1230, 1.75, { pose: "noPeito", cara: "triste", cima: 0.6 }]]) + g(120, 1280, 1.2, flor(t, 0, "#fff")) + g(960, 1280, 1.2, flor(t, 1, "#fff1a0")) + g(1040, 1290, 1, flor(t, 2, "#fff")));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  A3("15a", "a quem Deus ressuscitou dos mortos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 790), u = ease(t / 0.8);
    return horto(c, t, "madrugada", { tumulo: [280, 1140, 1.3, u, u], flor: 1 }) + cam(c, op(ease((t - 0.4) / 0.6), turmaA(t, [["jesus", 700, 1270, 2.5, { pose: "abre", cara: "feliz" }]])) + borboletas(t, 3, 140, 440));
  }, { tr: "luz", musica: "gloria", som: [[0, "batida"], [0.4, "coro"]] }),
  A3("15a", "e disso nós somos testemunhas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.11, 540, 760);
    return patio3("ouro", { x: 600 })(c, t) + cam(c, turmaA(t, [["joao", 850, 1370, 2.75, { dir: -1, cara: "riso", pose: "noPeito", olhar: 0.4 }], ["pedro", 370, 1385, 2.9, { dir: 1, fala: 1, cara: "riso", pose: "noPeito", olhar: 0.3 }]]) + turmaA(t, [["moca1", -190, 1310, 2.3, { dir: 1, olhar: 0.7, cara: "surpresa" }], ["avoh", 1310, 1310, 2.3, { dir: -1, olhar: 0.7, cara: "surpresa" }]]));
  }, { tr: "funde" }),
  A3("16a", "Pela fé no seu nome,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return portico3("ouro", {})(c, t) + cam(c, doAlto(t, 540, 1) + nomeA("Jesus", 540, 420, t, 0.3, 128) + turmaA(t, [["pedro", 210, 1290, 2.2, { dir: 1, pose: "ora", cara: "reza" }], ["joao", 890, 1290, 2.2, { dir: -1, pose: "ora", cara: "reza" }]]) + quemA("coxo", 550, 1310, 2.3, t, { cima: 0.9, cara: "feliz", pose: "ora" }));
  }, { tr: "luz", musica: "sereno", som: [[0.3, "coro"]] }),
  A3("16a", "o seu próprio nome deu firmeza a este homem", (t, d) => {
    const c = [540, lerp(960, 780, ease(t / d)), lerp(1.25, 1.03, ease(t / d))];
    return portico3("ouro")(c, t) + cam(c, clarao(540, 1000, 620, 0.9) + raios(540, 1000, 700, t, 24, 0.35) + quemA("coxo", 540, 1320, 2.75, t, { cara: "riso", pose: "ombros3", olhar: S(t * 2) * 0.4 }) + turmaA(t, [["menina2", -130, 1290, 2.1, { dir: 1, cara: "riso", olhar: 0.7, pose: "maos" }], ["homemA", 1210, 1280, 2.2, { dir: -1, cara: "surpresa", olhar: 0.7 }]]));
  }, { tr: "sobe", som: [[0.4, "batida"]] }),
  A3("16a", "que vós vedes e conheceis.", (t, d) => {
    const c = [lerp(460, 620, ease(t / d)), 790, 1.05];
    return patio3("ouro")(c, t) + cam(c, turmaA(t, [["avo1", 260, 1280, 2.2, { dir: 1, pose: "maos", cara: "riso", olhar: 0.7 }], ["menino", 820, 1300, 2.1, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }], ["parente2", 1050, 1275, 2.15, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["filho3", 10, 1270, 2.15, { dir: 1, pose: "noPeito", cara: "riso", olhar: 0.7 }], ["homemC", -220, 1260, 2.1, { dir: 1, olhar: 0.7 }], ["moca2", 1290, 1265, 2.1, { dir: -1, olhar: 0.7 }]]) + quemA("coxo", 545, 1300, 2.35, t, { cara: "riso", pose: "acena", olhar: S(t * 2.4) * 0.8 }));
  }, { tr: "desliza", som: [[0.4, "risada"]] }),
  A3("16a", "A fé que vem por meio dele", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return ceuA("ouro", 540, 620, 1200)(c, t) + cam(c, nuvem(-150, 1280, 2.2, 1, "#fff8e6") + nuvem(1220, 1280, 2.2, 1, "#fff8e6") + turmaA(t, [["jesus", 770, 1330, 2.75, { dir: -1, cara: "feliz", pose: "leva", olhar: 0.6, cima: -0.3 }]]) + quemA("coxo", 240, 1340, 2.35, t, { dir: 1, ajoelha: 1, cara: "feliz", pose: "ora", olhar: 0.7, cima: 0.7 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A3("16a", "foi a que lhe deu esta saúde perfeita", (t, d) => {
    const c = [lerp(420, 670, ease(t / d)), 790, 1.05], x = 260 + t * 130;
    return portico3("ouro")(c, t) + cam(c, `<ellipse cx="${n1(x)}" cy="1306" rx="96" ry="13" fill="#000" opacity=".15"/>` + quemA("coxo", x, 1300 - pulo3(t, 110, 5), 2.35, t, { voa: 1, cara: "riso", pose: "alegria", inclina: S(t * 5) * 8 }) + turmaA(t, [["menino2", x - 270, 1300, 2, { anda: "corre", dir: 1, cara: "riso", pose: "alegria" }], ["menina", x - 450, 1300, 2, { anda: "corre", dir: 1, cara: "riso" }]]) + g(x + 330, 1306, 1.1, caoA(t, 0, { anda: 1, lingua: 1 })));
  }, { tr: "desliza", som: [[0.2, "risada"], [0.7, "batida"], [1.3, "batida"]] }),
  A3("16a", "diante de todos vós.", (t, d) => {
    const c = [540, 780, lerp(1.12, 1, ease(t / d))];
    return portico3("ouro")(c, t) + cam(c, quemA("coxo", 540, 1200 - pulo3(t, 24, 5), 2, t, { voa: 1, cara: "riso", pose: "abre" }) + turmaA(t, [["pedro", 250, 1190, 1.8, { dir: 1, cara: "riso", pose: "maos" }], ["joao", 830, 1190, 1.8, { dir: -1, cara: "riso", pose: "maos" }]]) + povoA(t, 1300, 1.7, 16, { bracos: 0 }));
  }, { tr: "funde" }),
  A3("17a", "Agora, irmãos, eu sei que o fizestes por ignorância,", (t, d) => {
    const c = zum(t, d, 1.02, 1.11, 540, 780);
    return patio3("tarde", { x: 600 })(c, t) + cam(c, turmaA(t, [["homemB", 330, 1330, 2.4, { dir: 1, cara: "triste", cima: -0.4, pose: "noPeito" }], ["pedro", 760, 1340, 2.6, { dir: -1, fala: 1, cara: "feliz", pose: "pousa3", olhar: 0.6, cima: -0.2 }], ["moca2", 10, 1310, 2.3, { dir: 1, cara: "triste", pose: "tapa" }], ["parente1", -240, 1300, 2.2, { dir: 1, cara: "triste", cima: -0.4 }], ["joao", 1130, 1300, 2.3, { dir: -1, olhar: 0.6, pose: "maos" }]]));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "vento"]] }),
  A3("17a", "como também as vossas autoridades.", (t, d) => {
    const c = [lerp(480, 600, ease(t / d)), 790, 1.05];
    return portico3("tarde")(c, t) + cam(c, [[250, 1250, 2.1, 0], [540, 1260, 2.15, 1], [830, 1250, 2.1, 2], [1100, 1245, 2, 3], [-20, 1245, 2, 4]].map(([x, y, s, i]) => chefe(i, x, y, s, t, { dir: x < 540 ? 1 : -1, cara: i % 2 ? "triste" : "serio", pose: varia(i, ["queixo", "maos", "peito"]), olhar: 0.5, cima: -0.2 })).join(""));
  }, { tr: "funde" }),
  A3("18a", "Mas Deus cumpriu assim o que antes anunciara", (t, d) => {
    const c = [540, lerp(840, 750, ease(t / d)), 1.05], u = ease(t / (d * 0.7));
    return noiteAntiga(c, t, { semArvore: 1 }) + cam(c, clarao(540, 220, 620, 1) + raios(540, 220, 1000, t, 26, 0.35) + `<path d="M${n1(540 - 330 * u)} 660 Q540 620 ${n1(540 + 330 * u)} 660 V980 Q540 940 ${n1(540 - 330 * u)} 980Z" fill="#f4e2b6"/>${vezes(5, (i) => `<path d="M${n1(540 - 270 * u)} ${716 + i * 50} Q540 ${690 + i * 50} ${n1(540 + (i === 4 ? 40 : 270) * u)} ${(i === 4 ? 700 : 716) + i * 50}" stroke="#9a7a4a" stroke-width="10" fill="none" stroke-linecap="round" opacity="${u.toFixed(2)}"/>`)}` + [-1, 1].map((l) => g(540 + l * 340 * u, 820, 1, `<rect x="-24" y="-230" width="48" height="430" rx="20" fill="#8a5a34"/><circle cy="-236" r="26" fill="${OURO}"/><circle cy="206" r="26" fill="${OURO}"/>`)).join("") + turmaA(t, [["samuel", 140, 1330, 1.7, { dir: 1, cima: 0.8, pose: "ora", olhar: 0.5 }]]) + turmaA(t, [["jeremias3", 940, 1330, 1.7, { dir: -1, cima: 0.8, pose: "ora", olhar: 0.5 }]]));
  }, { tr: "luz", musica: "noite", som: [[0.3, "papel"]] }),
  A3("18a", "pela boca de todos os profetas:", (t, d) => {
    const c = [lerp(460, 620, ease(t / d)), 780, 1.05];
    return noiteAntiga(c, t, { estrela: [540, 380] }) + cam(c, clarao(540, 760, 700, 0.6) + turmaA(t, [["isaias3", 280, 1280, 2.25, { fala: 1, pose: "maos", dir: 1 }], ["jeremias3", 560, 1290, 2.25, { fala: 1, pose: "peito" }], ["samuel", 840, 1280, 2.25, { fala: 1, pose: "maos", dir: -1 }], ["elias3", 10, 1270, 2.15, { fala: 1, pose: "ergue" }], ["moises", 1110, 1270, 2.15, { fala: 1, pose: "peito", dir: -1 }]], { cara: "feliz", olhar: 0.4 }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  A3("18a", "que o seu Cristo havia de padecer.", (t, d) => {
    const c = [540, lerp(790, 740, ease(t / d)), 1.04];
    return calvario(c, t, "noite", { luz: [540, 620, 900] }) + cam(c, clarao(540, 700, 480, 0.8) + crucificado(540, 1010, 1.05, t, { rosto: 1 }) + turmaA(t, [["isaias3", 180, 1270, 2, { dir: 1, cima: 0.7, pose: "noPeito", cara: "triste", olhar: 0.6 }]]) + g(900, 1260, 1.25, ovelha(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
];
