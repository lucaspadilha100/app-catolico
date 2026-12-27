// inclui: 4-pecas.js
// os irmãos reunidos na sala de cima
const FUNDO4 = [["m5", -330, 1190, 1.75], ["h3", -110, 1205, 1.8], ["v1", 110, 1190, 1.75], ["tiago", 970, 1205, 1.8], ["m2", 1170, 1190, 1.75], ["andre", 1400, 1205, 1.8]];
const irmaos4 = (t, f = () => ({}), l = FUNDO4) => todos4(t, l, (q, i, x) => ({ dir: x < 540 ? 1 : -1, olhar: 0.6, cara: "feliz", pose: ["ora", "maos", "peito"][i % 3], ...f(q, i, x) }));
const lustre4 = (t, x, a = 3) => g(x, -40, 1, `<path d="M0 0 V330" stroke="#6b4426" stroke-width="8"/>${g(0, 336, 1.1, lamparina(t + x))}`, S(t * 1.7 + x) * a);
const sala4 = (c, t, o = {}) => cenaculo(c, t, { noite: 1, escuro: 0.18, ...o }) + cam(c, clarao(540, 640, 900, 0.55) + lustre4(t, 250, o.bal ?? 2.5) + lustre4(t, 830, o.bal ?? 2.5));
const emSombra4 = (c, cor = "#241a38") => vulto(c, cor);
const planos = [
  A4(31, 23, "Depois de soltos, foram ter com os seus", (t, d) => {
    const u = ease(t / 1), c = zum(t, d, 1.02, 1.08);
    return porta4(c, t, u, { tipo: "noite", ceu: "tarde", luz: 0.9, dentro: at("m2", 445, 1115, 1.3, t, { pose: "ora", cara: "riso", olhar: 0.3 }) + at("andre", 635, 1125, 1.35, t, { pose: "noPeito", cara: "riso", olhar: -0.3 }) }) + cam(c, pedroAt(lerp(-60, 210, u), 1260, 2.2, t, { anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "acolhe", cara: "riso", olhar: 0.7 }) + at("joao", lerp(1150, 880, u), 1255, 2.1, t, { dir: -1, anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "acolhe", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde", musica: "sereno", som: [[0.2, "porta"], [1, "risada"]] }),
  A4(31, 23, "e contaram tudo o que lhes tinham dito", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sala4(c, t) + cam(c, irmaos4(t, (q, i) => ({ cara: i % 2 ? "surpresa" : "serio", pose: ["tapa", "queixo", "maos"][i % 3] })) + pedroAt(400, 1250, 2.2, t, { pose: "prega", fala: 1, cara: "serio", olhar: S(t * 2.2) * 0.8 }) + at("joao", 700, 1250, 2.1, t, { pose: [[0, "maos"], [1, "ombros4"]], cara: "feliz", olhar: S(t * 1.8 + 2) * 0.7 }) + todos4(t, [["c2", 180, 1340, 1.9], ["c1", 910, 1340, 1.9]], (q, i) => ({ dir: i ? -1 : 1, pose: "maos", cara: "surpresa", olhar: 0.7, cima: 0.7 })));
  }, { tr: "funde" }),
  A4(31, 23, "os chefes dos sacerdotes e os anciãos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return sala4([540, 740, 1.25], t) + cam(c, at("joao", 260, 1370, 2.5, t, { pose: [[0, "maos"], [0.5, "umDedo4"]], fala: 1, cara: "serio", olhar: 0.6 })) + balao(790, 600, 1.75, `<clipPath id="ch4b"><rect x="-140" y="-160" width="290" height="240" rx="60"/></clipPath><g clip-path="url(#ch4b)"><rect x="-200" y="-200" width="420" height="320" fill="#8478a0"/>${at("ch1", -82, 150, 0.98, t, { pose: "cruzados", cara: "serio", olhar: 0.5 })}${at("ch2", 92, 150, 0.98, t, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.5 })}${at("caifas", 4, 172, 1.08, t, { pose: "umDedo4", fala: 1, cara: "serio" })}</g>`);
  }, { pausa: 0.6 }),
  A4(32, 24, "Ao ouvirem isto,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sala4([540, 740, 1.25], t) + cam(c, at("m2", 170, 1320, 2.3, t, { pose: [[0, "tapa"], [0.7, "noPeito"]], cara: [[0, "surpresa"], [0.7, "sereno"]], olhar: 0.6, cima: [[0, 0], [0.8, 0.6]] }) + at("tiago", 540, 1330, 2.4, t, { pose: [[0, "queixo"], [0.6, "ora"]], cara: "sereno", olhar: 0.1, cima: [[0, 0], [0.7, 0.7]] }) + at("v1", 910, 1320, 2.3, t, { dir: -1, pose: [[0, "maos"], [0.5, "ora"]], cara: [[0, "surpresa"], [0.6, "reza"]], olhar: 0.6, cima: 0.4 }));
  }, { tr: "funde" }),
  A4(32, 24, "levantaram unânimes a voz a Deus e disseram:", (t, d) => {
    const c = zum(t, d, 1.1, 1), p = (i) => [[0, "maos"], [0.3 + (i % 4) * 0.2, i % 3 === 1 ? "ora" : "ergue"]];
    return sala4(c, t) + doAlto(t, 540, ease((t - 0.3) / 1.2)) + cam(c, irmaos4(t, (q, i) => ({ pose: p(i), cima: 0.8, cara: i % 3 ? "feliz" : "reza" })) + pedroAt(400, 1255, 2.15, t, { pose: p(0), cima: 0.8, cara: "sereno", fala: [[0, 0], [1.2, 1]], olhar: 0.2 }) + at("joao", 700, 1255, 2.05, t, { pose: p(1), cima: 0.8, cara: "reza", olhar: -0.2 }) + at("c2", 210, 1340, 1.8, t, { pose: p(2), cara: "feliz", cima: 0.8 }));
  }, { tr: "funde", som: [[0.5, "coro"]] }),
  A4(33, 24, "“Senhor, tu és o que fizeste o céu e a terra,", (t, d) => {
    const u = ease((t - 0.4) / 1.8), c = zum(t, d, 1.05, 1);
    return cam(c, ceu("breu"), 0.05) + cam(c, estrelas(t, 160, 1300), 0.1) + op(u, cam(c, ceu("madrugada"), 0.05)) + clarao(540, 620, 1100 * u + 120, 1) + raios(540, 620, 1500 * u, t, 32, 0.45) + op(1 - u * 0.5, estrelas(t, 60, 600, 7)) + cam(c, g(0, 700 * (1 - sai((t - 0.6) / 1.5)), 1, monte(880, 90, 0.8, "#8f7aa8") + monte(1000, 60, 2.2, "#6f9a72") + monte(1120, 30, 4, "#5fa55a") + [120, 420, 760, 1010, -200, 1300].map((x, i) => g(x, 1140, (0.6 + (i % 3) * 0.2) * pop(t, 1.4 + i * 0.12, 0.6), i % 2 ? palmeira(t, i) : arvore(t, i))).join("")));
  }, { tr: "luz", musica: "gloria", som: [[0.3, "vento"], [1.2, "coro"]] }),
  A4(33, 24, "o mar e tudo o que neles há.", (t, d) => {
    const c = zum(t, d, 1, 1.06), y = 1040 - 220 * S(cl(t / d) * PI);
    return mar(c, t, { ceu: "dia", atras: g(lerp(300, 760, t / d), y, 1.25, baleia(t), lerp(-24, 24, t / d)), frente: vezes(4, (i) => { const u = ((t * 0.7 + i * 0.27) % 1); return g(120 + i * 270 + u * 120, 1150 - 260 * 4 * u * (1 - u), 0.8, peixe(1, ["#e8a35c", "#7fa8c9", "#d9738a", "#8fc09a"][i]), -50 + u * 110); }) }) + bando(260 + t * 170, 380, t, 6, "#fff");
  }, { som: [[0.3, "agua"], [1, "passaros"]] }),
  A4(34, 25, "Tu disseste pelo Espírito Santo,", (t, d) => {
    const u = ease(t / 1);
    return noiteAntiga(zum(t, d, 1, 1.05), t) + pombaDeLuz(540, lerp(380, 520, u) + S(t * 2) * 8, 1.1, t) + feixe(540, 560, 540, 1300, 50, 260, 0.4 * u) + g(540, 1010, 1.05 * (0.9 + 0.1 * u), rolo(t, 1, 0.3 + 0.7 * u, 5));
  }, { tr: "luz", musica: "noite", som: [[0.2, "vento"]] }),
  A4(34, 25, "pela boca de nosso pai Davi, teu servo:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return noiteAntiga(c, t, { estrela: [800, 330] }) + clarao(520, 820, 620, 0.55) + cam(c, autor("davi", 480, 1270, 2.6, t, { pose: "segura", cara: "sereno", fala: [[0, 0], [1.2, 1]], olhar: 0.3, cima: [[0, 0], [1, 0.6]], mao: g(6, -10, 0.85, harpa()) }) + g(880, 1255, 1, ovelha(t)) + g(170, 1262, 0.9, ovelha(t, 2))) + nome4("Davi", 500, 300, t, 0.3, 110);
  }, { tr: "funde" }),
  A4(35, 25, "‘Por que se enfureceram as nações,", (t, d) => {
    const c = zum(t, d, 1, 1.07), bandeira = (x, i) => g(x, 880, 1, `<path d="M0 330 V-250" stroke="#000" stroke-width="13"/><path d="M0 -246 Q80 ${n1(-270 + S(t * 6 + i) * 22)} 160 ${n1(-234 + S(t * 6 + i) * 26)} V${n1(-130 + S(t * 6 + i) * 26)} Q80 ${n1(-160 + S(t * 6 + i) * 22)} 0 -136Z" fill="#000"/>`);
    return cam(c, ceu("tarde"), 0.06) + multiplica("#8a5a78", 0.55) + cam(c, nuvens15(t, "#4a3a58", 0.95, 300), 0.2) + clarao(540, 960, 820, 0.7) + cam(c, monte(1000, 60, 1.2, "#8a5468"), 0.4) + cam(c, `<path d="M-1200 1140 Q540 1080 2300 1140 V2400 H-1200Z" fill="#2c2036"/>` + emSombra4([["h1", -360, 0], ["h5", -60, 1], ["h2", 210, 0], ["h3", 540, 1], ["h6", 870, 0], ["h1", 1140, 1], ["h2", 1440, 0]].map(([q, x, p], i) => at(q, x, 1225 + (i % 2) * 24, 1.7, t, { dir: x < 540 ? 1 : -1, pose: p ? "ergue" : "apontaAlto" })).join("") + bandeira(60, 1) + bandeira(1000, 3) + bandeira(-220, 5), "#1f1628"));
  }, { tr: "funde", musica: "tenso", som: [[0.2, "trovao"]] }),
  A4(35, 25, "e os povos tramaram projetos vãos?", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), q = cl((t - 1) / 0.9);
    return cam(c, ceu("tempestade"), 0.06) + cam(c, monte(980, 40, 1.2, "#4c5668"), 0.4) + cam(c, `<path d="M-1200 1040 Q540 1000 2300 1040 V2400 H-1200Z" fill="#c9ac78"/>` + `<g opacity="${n1(1 - q)}">${g(540, 1180 + 30 * q, 1, `<path d="M-190 0 L-170 -120 H-120 V-170 H-60 V-120 H-30 V-230 H30 V-120 H60 V-170 H120 V-120 H170 L190 0Z" fill="#a8864e"/><path d="M-26 0 V-60 Q0 -90 26 -60 V0Z" fill="#7d5f34"/>`)}</g>` + at("h5", 200, 1260, 2.2, t, { pose: [[0, "pousa4"], [1.1, "tapa"]], cara: [[0, "serio"], [1.1, "surpresa"]], olhar: 0.7, cima: -0.3 }) + at("h6", 880, 1260, 2.2, t, { dir: -1, pose: [[0, "aponta"], [1.1, "cobre"]], cara: [[0, "serio"], [1.1, "surpresa"]], olhar: 0.7, cima: -0.3 })) + op(cl((t - 0.8) * 2), rajada(t, 12)) + vezes(26, (i) => { const v = (t - 1 - sem(i) * 0.4) / 0.9; return v < 0 || v > 1 ? "" : `<circle cx="${n1(540 - v * (300 + sem(i) * 600))}" cy="${n1(1130 - sem(i + 4) * 200 - v * 120)}" r="${n1(6 + sem(i + 2) * 9)}" fill="#c9a868" opacity="${n1(1 - v)}"/>`; });
  }, { som: [[0.8, "vento"]] }),
  A4(36, 26, "Levantaram-se os reis da terra,", (t, d) => {
    const c = zum(t, d, 1, 1.07), R = [{ tunica: "#3a5f7a", manto: "#5a2f4a", pele: 0, cabelo: "#5a3a22" }, { tunica: "#7a5a2f", manto: "#33503f", pele: 2, cabelo: "#17100a" }, { tunica: "#5f4f86", manto: "#7a3f2f", pele: 3, cabelo: "#d9d2c4", barba: 2 }];
    return palacio(c, t) + multiplica("#5a5a90", 0.4) + cam(c, [150, 540, 930].map((x, i) => { const u = ease((t - 0.2 - i * 0.35) / 0.5); return g(x, 1215, 1.55, trono) + P("rei", x, 1205 + 50 * (1 - u), 1.9 + 0.12 * u, t, { k: i * 3 + 1, dir: i === 2 ? -1 : 1, ajoelha: 1 - u, pose: [[0, "maos"], [0.3 + i * 0.35, ["cruzados", "apontaAlto", "ergue"][i]]], cara: "bravo", olhar: (1 - i) * 0.5, roupa: R[i] }); }).join(""));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  A4(36, 26, "e os príncipes se reuniram em conselho", (t, d) => {
    const c = zum(t, d, 1.1, 1);
    return palacio(c, t) + multiplica("#4a4a86", 0.5) + clarao(540, 1040, 520, 0.8) + cam(c, todos4(t, [["felix", 230, 1180, 2], ["h5", 850, 1180, 2]], (q, i) => ({ dir: i ? -1 : 1, pose: "cochicha", fala: 1, cara: "serio", olhar: 0.8 })) + at("agripa", 540, 1165, 2.05, t, { pose: "queixo", cara: "serio", olhar: S(t * 2) * 0.8 }) + g(540, 1200, 1.1, mesa(400, g(0, -40, 1, vela15(t)) + g(-190, -28, 0.42, rolo(9, 1, 1), 0))));
  }),
  A4(36, 26, "contra o Senhor e contra o seu Cristo?’", (t, d) => {
    const u = ease((t - 0.3) / 1.3), c = zum(t, d, 1, 1.05);
    return cam(c, ceu("tempestade"), 0.06) + clarao(540, 660, 1100 * (0.4 + 0.6 * u), 1) + raios(540, 660, 1500 * u, t, 30, 0.5) + J(540, 1180, 2.5, t, { pose: [[0, "maos"], [0.9, "acolhe"]], cara: "sereno", olhar: 0 }) + cam(c, [-1, 1].map((l) => [0, 1, 2].map((i) => nuvem(540 + l * (430 + i * 90 + 170 * u) - 90 + S(t * 1.3 + i) * 14, 420 + i * 260, 2, 0.96, ["#333d52", "#3f4a61", "#2b3446"][i])).join("")).join("") + `<path d="M-1200 1210 Q540 1150 2300 1210 V2400 H-1200Z" fill="#2f3848"/>`);
  }, { tr: "funde", som: [[0.2, "vento"], [1, "coro"]], pausa: 0.6 }),
  A4(37, 27, "Porque verdadeiramente se uniram nesta cidade", (t, d) => {
    const c = zum(t, d, 1, 1.1);
    return cam(c, ceu("noite"), 0.06) + cam(c, estrelas(t, 80, 700), 0.1) + cam(c, `<circle cx="800" cy="400" r="62" fill="#fdf3cf"/>` + clarao(800, 400, 300, 0.6), 0.12) + cam(c, g(540, 1010, 1.15, cidade15("#5a5f92", "#474c7c", 1)), 0.5) + cam(c, `<path d="M-1200 1000 Q540 960 2300 1010 V2400 H-1200Z" fill="#33406a"/>` + g(160, 1130, 1.8, oliveira15(t, 1, ["#2f3a66", "#3a4676", "#4c598a"])) + vezes(7, (i) => g(lerp(-300, 700, i / 7) + t * 60, 1120 + (i % 2) * 30, 0.7, at(["g0", "g1", "ch1", "g2", "ch3", "g3", "ch4"][i], 0, 0, 1, t, { anda: "anda", cara: "serio" }) + g(70, -190, 0.5, chama(t + i)))));
  }, { tr: "funde", musica: "noite" }),
  A4(37, 27, "contra o teu santo Filho Jesus, a quem ungiste,", (t, d) => {
    const c = zum(t, d, 1.03, 1);
    return cam(c, ceu("ouro"), 0.06) + clarao(540, 420, 1000, 1) + raios(540, 420, 1500, t, 30, 0.45) + feixe(540, -200, 540, 1300, 90, 300, 0.45) + J(540, 1280, 2.35, t, { pose: "ora", cara: [[0, "reza"], [1.6, "sereno"]], olhar: 0, cima: [[0, 0], [1.6, 0.6]] }) + pombaDeLuz(540, lerp(280, 440, ease(t / 1.4)) + S(t * 2) * 8, 0.95, t) + cam(c, rio(t, 1185));
  }, { tr: "luz", som: [[0.3, "agua"], [0.8, "coro"]] }),
  A4(37, 27, "Herodes e Pôncio Pilatos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return palacio([540, 740, 1.25], t) + multiplica("#7a7ab0", 0.35) + cam(c, clarao(540, 860, 560, 0.35) + herodes4(280, 1370, 2.6, t, { pose: "cruzados", olhar: 0.7 }) + pilatos(800, 1370, 2.6, t, { dir: -1, pose: [[0, "maos"], [0.8, "queixo"]], cara: "serio", olhar: 0.7 })) + nome4("Herodes", 280, 440, t, 0.1, 84) + nome4("Pilatos", 800, 440, t, 0.6, 84);
  }, { tr: "funde" }),
  A4(37, 27, "com os gentios e com os povos de Israel,", (t, d) => {
    const c = chaves(t, [[0, 420, 780, 1.08], [d, 660, 780, 1.08]]);
    return patio(c, t, "madrugada") + cam(c, sold(0, -230, 1220, 1.95, t, { olhar: 0.6 }) + sold(1, 20, 1230, 2, t, { olhar: 0.6, pose: "cruzados" }) + sold(3, 270, 1220, 1.95, t, { olhar: 0.6 }) + at("h5", 560, 1240, 2, t, { pose: "ergue", cara: "bravo", olhar: -0.5 }) + at("m1", 800, 1240, 2, t, { dir: -1, pose: "tapa", cara: "triste", lagrima: 1, olhar: 0.5 }) + at("h4", 1040, 1230, 1.95, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.5 }) + at("h1", 1290, 1240, 1.95, t, { dir: -1, pose: "apontaAlto", cara: "serio", olhar: 0.5 }));
  }),
  A4(38, 28, "para fazerem o que o teu poder e o teu conselho", (t, d) => {
    const c = zum(t, d, 1.15, 1.02, 540, 740);
    return calvario(c, t, "madrugada", { luz: [540, 560, 900] }) + cam(c, clarao(540, 640, 760 * ease(t / 1.4), 0.9) + raios(540, 560, 1300, t, 30, 0.35) + crucificado(540, 1010, 1.05, t, {}));
  }, { tr: "funde", musica: "sereno", som: [[0.4, "vento"]] }),
  A4(38, 28, "tinham determinado que se fizesse.", (t, d) => {
    const u = sai((t - 0.1) / 1), c = zum(t, d, 1, 1.07);
    return noPe(c, t, { luz: u }) + cam(c, [90, 860, 1010, -60, 1200].map((x, i) => lirio(x, 1265 + (i % 2) * 44, 1.6 * pop(t, 0.2 + i * 0.14, 0.6))).join("")) + bando(240 + t * 170, 400, t, 5, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"]], pausa: 0.6 }),
  A4(39, 29, "Agora, pois, Senhor, olha para as ameaças deles", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return sala4(c, t, { escuro: 0.4 }) + cam(c, op(0.5 * ease(t / 1), emSombra4(at("caifas", 170, 1120, 2.7, t, { pose: "umDedo4" }) + at("ch1", 900, 1120, 2.6, t, { dir: -1, pose: "aponta" }), "#2a2140"))) + doAlto(t, 540, ease((t - 0.8) / 1)) + cam(c, pedroAt(400, 1290, 2.2, t, { ajoelha: 1, pose: "ora", cara: "sereno", fala: 1, olhar: 0.2, cima: 0.8 }) + at("joao", 690, 1290, 2.1, t, { ajoelha: 1, pose: "ora", cara: "reza", olhar: -0.2, cima: 0.7 }) + todos4(t, [["m2", 150, 1330, 1.95], ["h3", 940, 1330, 1.95], ["v1", -110, 1320, 1.9], ["tiago", 1190, 1320, 1.9]], (q, i, x) => ({ dir: x < 540 ? 1 : -1, ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.5, cima: 0.5 })));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  A4(39, 29, "e concede aos teus servos que anunciem a tua palavra", (t, d) => {
    const x = lerp(330, 600, t / d), c = [x + 60, 780, 1.03];
    return moldura(estrada(c, t, "dia") + cam(c, g(1240, 1120, 1, cidadinha) + g(-80, 1120, 0.9, cidadinha) + pedroAt(x - 130, 1240, 2.15, t, { anda: "anda", pose: "leva", fala: 1, cara: "riso", olhar: 0.6 }) + at("joao", x + 160, 1240, 2.05, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + at("c3", x - 380, 1262, 1.9, t, { anda: "corre", pose: "alegria", cara: "riso" }) + at("m4", 1050, 1230, 1.95, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 })), 0.5);
  }, { tr: "luz", som: [[0.2, "passos"]] }),
  A4(39, 29, "com toda a liberdade,", (t, d) => {
    const c = chaves(t, [[0, 540, 880, 1.2], [d, 540, 640, 1]]);
    return colinas(c, t, "ouro") + cam(c, at("joao", 540, 1250, 2.3, t, { pose: [[0, "maos"], [0.4, "ergue"]], cara: "riso", olhar: 0, cima: 0.8 }) + todos4(t, [["c2", 250, 1270, 2], ["c1", 830, 1270, 2]], (q, i) => ({ dir: i ? -1 : 1, pose: "apontaAlto", cara: "riso", olhar: 0.6, cima: 0.9 })) + vezes(8, (i) => { const u = sai((t - 0.3 - i * 0.06) / 1.6), a = -PI * (0.15 + 0.7 * i / 7); return u <= 0 ? "" : g(540 + C(a) * (240 + 400 * u), 600 + S(a) * (150 + 260 * u), 0.3 + 0.7 * u, ave(t, "#fff", i)); }));
  }, { som: [[0.3, "passaros"]] }),
  A4(40, 30, "estendendo a tua mão para curar as enfermidades", (t, d) => {
    const u = ease((t - 0.4) / 1.2), c = zum(t, d, 1.02, 1.08);
    return casaDentro([540, 740, 1.1], t, { noite: 1 }) + doAlto(t, 560, u, 1.2) + cam(c, leito4("idosa", 550, 1160, 1.45, t, { cara: [[0, "triste"], [1.1, "riso"]], manta: "#b58fb0" }) + at("andre", 130, 1290, 2.1, t, { pose: "ora", cara: "reza", olhar: 0.7 }) + at("c4", 960, 1300, 2.1, t, { dir: -1, pose: [[0, "maos"], [1.2, "alegria"]], cara: [[0, "triste"], [1.2, "riso"]], olhar: 0.7, cima: 0.2 })) + poeira(t, 24);
  }, { tr: "funde", som: [[0.6, "coro"]] }),
  A4(40, 30, "e para que se façam maravilhas e prodígios", (t, d) => {
    const c = zum(t, d, 1, 1.05), k = 1.1;
    return rua4(c, t, "ouro") + cam(c, clarao(420, 860, 640 * ease(t / 1), 0.6) + at("tiago", 140, 1250, 2.1, t, { pose: "leva", cara: "riso", olhar: 0.7 }) + at("h4", 440, 1255, 2.15, t, { pose: [[0, "maos"], [k, "ergue"]], cara: [[0, "surpresa"], [k, "riso"]], olhar: 0.3, cima: [[0, 0], [k, 0.7]] }) + g(560 + 200 * sai((t - k) / 0.5), 1240 - 60 * S(cl((t - k) / 0.5) * PI), 1, `<path d="M0 0 V-250" stroke="#7d5230" stroke-width="16" stroke-linecap="round"/><path d="M-34 -250 H34" stroke="#7d5230" stroke-width="16" stroke-linecap="round"/>`, 80 * sai((t - k) / 0.5)) + at("m5", 860, 1250, 2.05, t, { dir: -1, pose: [[0, "maos"], [k, "tapa"]], cara: [[0, "feliz"], [k, "surpresa"]], olhar: 0.7 }) + at("c1", 1080, 1270, 1.9, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }));
  }, { som: [[1.2, "batida"]] }),
  A4(40, 30, "em nome do teu santo Filho Jesus.”", (t, d) => {
    const u = ease(t / 1.2), c = zum(t, d, 1.05, 1);
    return sala4(c, t, { escuro: 0.1 }) + clarao(540, 500, 1000 * u, 1) + raios(540, 480, 1300 * u, t, 30, 0.5) + jesus(540, 910, 1.75, t, { pose: "acolhe", cara: "feliz", luz: u, olhar: 0 }) + nuvens(t, 930, 8, "#fff3d6", 1.2) + cam(c, [["m2", 90], ["pedro", 330], ["joao", 590], ["h3", 840], ["v1", -170], ["tiago", 1080], ["c2", 1290]].map(([q, x]) => at(q, x, 1340, 2, t, { ajoelha: 1, dir: x < 540 ? 1 : -1, pose: "ora", cara: "riso", olhar: 0.3, cima: 0.9 })).join(""));
  }, { tr: "luz", som: [[0.2, "coro"]], pausa: 0.8 }),
  A4(41, 31, "Quando acabaram de orar,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return sala4([540, 740, 1.2], t) + cam(c, pedroAt(300, 1330, 2.4, t, { pose: "ora", cara: [[0, "reza"], [1, "sereno"]], olhar: 0.3, cima: [[0, 0], [1, 0.4]] }) + at("joao", 690, 1330, 2.3, t, { pose: "ora", cara: [[0, "reza"], [1.2, "feliz"]], olhar: -0.3 }) + at("c1", 960, 1370, 2.1, t, { dir: -1, pose: "ora", cara: "reza", olhar: 0.4 }) + at("v1", -60, 1310, 2.1, t, { pose: "ora", cara: "reza" }));
  }, { tr: "funde" }),
  A4(41, 31, "tremeu o lugar onde estavam reunidos.", (t, d) => {
    const v = t - 0.15, f = v > 0 ? 9 * Math.exp(-v * 0.55) : 0, [dx, dy] = treme(t, f), c = [540 + dx, 760 + dy, 1.03];
    return sala4(c, t, { bal: 15 * Math.exp(-t * 0.3) }) + cam(c, irmaos4(t, (q, i) => ({ pose: [[0, "ora"], [0.2 + (i % 3) * 0.12, i % 2 ? "ergue" : "tapa"]], cara: [[0, "surpresa"], [1.5, "riso"]], cima: 0.6 })) + pedroAt(400, 1255, 2.15, t, { pose: [[0, "ora"], [0.4, "ergue"]], cara: [[0, "surpresa"], [1.2, "riso"]], cima: 0.7, olhar: 0.2 }) + at("joao", 700, 1255, 2.05, t, { pose: [[0, "ora"], [0.5, "noPeito"]], cara: [[0, "surpresa"], [1.2, "riso"]], cima: 0.7, olhar: -0.2 }) + at("c1", 550, 1350, 1.8, t, { pose: [[0, "ora"], [0.3, "alegria"]], cara: [[0, "surpresa"], [1, "riso"]] }) + vezes(14, (i) => { const k = (v - sem(i) * 0.6) / 1.2; return k < 0 || k > 1 ? "" : `<circle cx="${n1(60 + i * 74)}" cy="${n1(260 + 900 * k * k)}" r="6" fill="#d9b98a" opacity="${n1(1 - k)}"/>`; }));
  }, { tr: "funde", musica: "gloria", som: [[0.1, "explosao"]] }),
  A4(41, 31, "Todos ficaram cheios do Espírito Santo", (t, d) => {
    const u = ease(t / 1.1), c = zum(t, d, 1.02, 1.08);
    return cenarioCasa4(c, t, { luz: 0.8 }) + doAlto(t, 540, u, 1.5) + raios(540, 300, 1400 * u, t, 30, 0.5) + cam(c, irmaos4(t, (q, i) => ({ pose: i % 2 ? "ergue" : "noPeito", cara: "riso", cima: 0.8 })) + pedroAt(400, 1255, 2.2, t, { pose: "ergue", cara: "riso", cima: 0.7, olhar: 0.1 }) + at("joao", 700, 1255, 2.1, t, { pose: "noPeito", cara: "riso", cima: 0.7, olhar: -0.1 })) + rajada(t, 6) + poeira(t, 40, "#fff6d0");
  }, { tr: "luz", som: [[0.1, "vento"], [0.8, "coro"]] }),
  A4(41, 31, "e anunciavam com confiança a palavra de Deus.", (t, d) => {
    const c = chaves(t, [[0, 400, 780, 1.08], [d, 680, 780, 1.05]]);
    return rua4(c, t, "dia") + cam(c, todos4(t, [["h1", -260, 1215, 1.85], ["m1", -40, 1230, 1.85], ["h2", 610, 1215, 1.8], ["m3", 1130, 1215, 1.85], ["h5", 1340, 1225, 1.85]], (q, i, x) => ({ dir: [1, 1, -1, -1, -1][i], pose: ["maos", "ora", "peito", "ora", "maos"][i], cara: "feliz", olhar: 0.7 })) + pedroAt(190, 1255, 2.2, t, { pose: "prega", fala: 2, cara: "riso", olhar: S(t * 2) * 0.8 }) + at("joao", 910, 1255, 2.05, t, { pose: "leva", fala: 1, cara: "riso", olhar: S(t * 2.4 + 2) * 0.8 }));
  }, { tr: "desliza", musica: "caminho", som: [[0.3, "passaros"]], pausa: 0.8 }),
];
