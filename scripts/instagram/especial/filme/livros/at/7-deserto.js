// inclui: 7-antigo.js
const sombrio7 = (c, t, n = "tarde") => acampamento(c, t, n) + multiplica("#7a6a8a", 0.32);
const estrelado7 = (c, t) => ret("#141a3f") + estrelas(t, 220, 1500);
const planos = [
  A7("39a1", "Mas os nossos pais não quiseram obedecer a Moisés.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 880);
    return acampamento(c, t, "tarde") + cam(c, E(t, [["moises", 230, 1250, 2.3, { pose: "oferece", cara: "triste", olhar: 0.7 }], ["hebA", 600, 1250, 2.2, { pose: "cruzados", cara: "bravo", olhar: 0.6 }], ["hebE", 860, 1245, 2.15, { pose: "ouvidos7", cara: "bravo", olhar: 0.4 }], ["hebC", 1220, 1240, 2, { dir: -1, pose: "nega", cara: "serio" }], ["hebD", -170, 1240, 2, { pose: "peito", cara: "triste", olhar: 0.7 }]]) + g(365, 1055, 0.95, tabuas(1)));
  }, { tr: "funde", musica: "tenso", som: [[0.3, "vento"]] }),
  A7("39b1", "Eles o rejeitaram,", (t, d) => {
    const c = zum(t, d, 1.04, 1.1, 540, 880), u = t / d;
    return acampamento(c, t, "tarde") + cam(c, E(t, [["moises", 210, 1250, 2.3, { pose: "peito", cara: "triste", olhar: 0.7 }], ["hebA", lerp(520, 600, u), 1250, 2.15, { anda: "anda", pose: "nega", cara: "bravo", olhar: 0.6 }], ["hebB", lerp(790, 900, u), 1245, 2.1, { anda: "anda", cara: "bravo", olhar: 0.6 }], ["hebE", lerp(1130, 1260, u), 1240, 2, { anda: "anda", cara: "bravo", olhar: 0.6 }]]));
  }, { som: [[0.1, "passos"]] }),
  A7("39b2", "e no coração queriam voltar para o Egito.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 840);
    return acampamento(c, t, "noite") + cam(c, clarao(300, 1150, 380, 0.6) + g(560, 1245, 0.9, fogueira2(t)) + quem("hebB", 290, 1250, 2.3, t, { pose: "queixo", cara: "feliz", olhar: 0.5, cima: 0.5 }) + balao(770, 640, 1.5 * pop(t, 0.3), `<path d="M-140 60 L-60 -60 L20 60Z" fill="#ecc27a"/><path d="M-60 -60 L20 60 H-34Z" fill="#c08a45"/><path d="M-20 60 L50 -40 L130 60Z" fill="#e2b56a"/><path d="M50 -40 L130 60 H74Z" fill="#b57f3c"/><rect x="-140" y="58" width="280" height="16" fill="#57a9cf"/>` + g(-90, 60, 0.5, palmeira(t)))) + multiplica("#5a5a90", 0.1);
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  A7("40a1", "Disseram a Aarão:", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, 880);
    return sombrio7(c, t) + cam(c, E(t, [["aarao", 270, 1250, 2.3, { pose: "peito", cara: "surpresa", olhar: 0.7 }], ["hebA", 620, 1250, 2.2, { dir: -1, pose: "um", cara: "bravo", fala: 1, olhar: 0.7 }], ["hebE", 870, 1245, 2.1, { dir: -1, pose: "cruzados", cara: "bravo", olhar: 0.7 }], ["hebB", 1230, 1240, 2, { dir: -1, pose: "ergue7", cara: "bravo" }], ["menino", -160, 1250, 2, { pose: "cobre", cara: "surpresa" }]]));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  A7("40b1", "‘Faze para nós deuses que vão à nossa frente.", (t, d) => {
    const c = zum(t, d, 1.03, 1.11, 540, 820);
    return sombrio7(c, t) + quem("hebA", 370, 1460, 3.2, t, { pose: "mostra", cara: "bravo", fala: 1, olhar: -0.4 }) + quem("hebE", 830, 1440, 3, t, { dir: -1, pose: "ergue7", cara: "bravo", olhar: 0.5 });
  }),
  A7("40b2", "Porque esse Moisés,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, 760);
    return sinai(c, t) + multiplica("#7a6a8a", 0.2) + cam(c, E(t, [["hebB", 280, 1250, 2.25, { pose: "apontaAlto", cara: "serio", olhar: 0.7, cima: 0.7, fala: 1 }], ["aarao", 640, 1250, 2.2, { dir: 1, pose: "ora", cara: "triste", olhar: 0.3, cima: 0.7 }], ["hebC", 1260, 1240, 2, { dir: -1, pose: "queixo", cara: "serio", cima: 0.6 }]]));
  }, { tr: "funde" }),
  A7("40b3", "que nos tirou da terra do Egito,", (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 780, 1.02], x = lerp(560, 820, u);
    return egitoM(c, t, "ouro") + cam(c, gente7Longe(t, x - 60, 9) + quem("moises", x, 1245, 2.1, t, { anda: "anda", pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: "feliz", olhar: 0.7 })) + multiplica("#c9a27a", 0.25);
  }, { tr: "funde", som: [[0.1, "passos"]] }),
  A7("40b4", "não sabemos o que aconteceu com ele.’", (t, d) => {
    const c = zum(t, d, 1.04, 1.1, 540, 880);
    return sinai(c, t) + multiplica("#7a6a8a", 0.2) + cam(c, E(t, [["hebE", 240, 1250, 2.2, { pose: "ombrinhos", cara: "serio", olhar: 0.5 }], ["hebD", 540, 1255, 2.15, { pose: "ombrinhos", cara: "triste", olhar: S(t * 2) * 0.6 }], ["hebA", 850, 1250, 2.2, { dir: -1, pose: "ombrinhos", cara: "serio", olhar: 0.5 }]]) + g(1200, 1245, 1.3, cabra(t, 1, { susto: 1 })) + g(-160, 1240, 1.3, ovelha(t)));
  }, { tr: "funde" }),

  A7("41a1", "Naqueles dias, fizeram a imagem de um bezerro,", (t, d) => {
    const c = zum(t, d, 1, 1.08, 540, 880);
    return acampamento(c, t, "noite") + cam(c, g(540, 1235, 1.5, fogueira2(t)) + E(t, [["hebD", 175, 1250, 2.05, { pose: "oferece", cara: "serio", olhar: 0.7 }], ["hebB", 370, 1265, 2.1, { pose: "pega7", cara: "serio", olhar: 0.6, cima: -0.3 }], ["hebA", 760, 1260, 2.1, { dir: -1, pose: "pega7", cara: "serio", olhar: 0.6, cima: -0.3 }], ["hebE", 980, 1245, 2, { dir: -1, pose: "oferece", cara: "serio", olhar: 0.7 }], ["aarao", -170, 1240, 2, { pose: "nosOlhos", cara: "triste" }], ["miriam", 1230, 1250, 2, { dir: -1, pose: "cobre", cara: "triste" }]])
      + vezes(5, (i) => { const u = ((t * 0.6 + i * 0.2) % 1), l = i % 2 ? 1 : -1; return op(1 - u * u, g(540 + l * lerp(330, 20, u), 960 + 130 * u - 80 * S(PI * u), 0.75, `<circle r="26" fill="none" stroke="#b5924a" stroke-width="11"/>`)); }));
  }, { tr: "funde", som: [[0.3, "porta"], [1, "sombra"]] }),
  A7("41b1", "ofereceram sacrifício ao ídolo", (t, d) => {
    const c = zum(t, d, 1.06, 1, 540, 880);
    return sombrio7(c, t, "noite") + cam(c, g(560, 1120, 1.5, imagemCoberta()) + povo(t, 1210, 1250, 2, 1.1, 1.3, { ...LADOS, k: 9 }) + E(t, [["miriam", 150, 1300, 2, { dir: -1, pose: "cobre", cara: "triste", olhar: 0.6 }], ["josue", -170, 1270, 1.9, { dir: -1, pose: "nosOlhos", cara: "triste" }]])) + multiplica("#3a3560", 0.3);
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  A7("41b2", "e festejaram o que as suas próprias mãos tinham feito.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 860);
    return sombrio7(c, t, "noite") + cam(c, povo(t, 1160, 1190, 2, 1.1, 1.2, { ...LADOS, cada: (j) => ({ bracos: j % 2, pula: 20 }) }) + E(t, [["hebC", 330, 1270, 2.2, { pose: "nosOlhos", cara: "triste", olhar: 0.2 }], ["miriam", 560, 1278, 2.15, { dir: -1, pose: "ora", cara: "triste", olhar: 0.5 }]])) + multiplica("#4a4478", 0.25);
  }, { tr: "funde", som: [[0.2, "passos"]] }),

  A7("42a1", "Mas Deus se afastou deles", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.06, 1);
    return acampamento(c, t, "noite") + luz7(t, lerp(540, 900, u), 1 - 0.55 * u, 0.9 - 0.7 * u) + multiplica("#2f2a50", 0.45 * u) + cam(c, E(t, [["hebA", 330, 1250, 2.15, { pose: "ombrinhos", cara: "triste", olhar: 0.7, cima: 0.6 }], ["hebF", 640, 1250, 2.1, { pose: "peito", cara: "triste", olhar: 0.6, cima: 0.6 }]]));
  }, { tr: "funde", musica: "noite", som: [[0.4, "vento"]] }),
  A7("42a2", "e os abandonou ao culto dos astros do céu,", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return ermo(c, t, "noite") + estrelas(t, 160, 900) + clarao(800, 420, 230, 0.6) + `<circle cx="800" cy="420" r="72" fill="#e9e4d4"/><circle cx="832" cy="404" r="62" fill="#1a2350"/>` + cam(c, fila7(t, ["hebE", "hebB", "hebA", "hebF"], 160, 250, 1270, 2, (i) => ({ dir: 1, ajoelha: 1, pose: "ora", cara: "serio", cima: 0.8, olhar: 0.4 }))) + multiplica("#2f2a50", 0.35);
  }, { tr: "funde" }),
  A7("42a3", "como está escrito no Livro dos Profetas:", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return noite7(c, t) + clarao(540, 700, 640, 0.8) + cam(c, g(540, 640, 2.1, rolo(t, 1, ease((t - 0.1) / 0.9))) + quem("profeta7", 540, 1290, 2.1, t, { pose: "ergue7", cara: "serio", cima: 0.6 }));
  }, { tr: "funde", som: [[0.3, "papel"]] }),
  A7("42b1", "‘Por acaso me oferecestes animais", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 860);
    return ermo(c, t, "tarde") + luz7(t, 540, 0.8, 0.6) + cam(c, g(600, 1230, 1.15, altar7()) + fumo(600, 950, t, 300, 0.35) + E(t, [["hebC", 170, 1260, 2.1, { pose: "queixo", cara: "triste", olhar: 0.7 }], ["hebE", 990, 1260, 2.05, { dir: -1, pose: "peito", cara: "serio", olhar: 0.6 }], ["hebD", -170, 1240, 2, { pose: "ora", cara: "triste" }], ["menino", 1240, 1250, 2, { dir: -1, pose: "maos", cara: "serio" }]]));
  }, { tr: "funde", musica: "tenso" }),
  A7("42b2", "e sacrifícios durante quarenta anos no deserto,", (t, d) => {
    const u = t / d, c = [lerp(440, 640, u), 780, 1.05];
    return ermo(c, t, "ouro") + cam(c, `<path d="M-900 1300 Q100 1130 540 1210 Q980 1290 1900 1120" stroke="#e9c48a" stroke-width="80" fill="none" opacity=".7"/>${vezes(26, (i) => i / 26 < u * 1.2 ? `<ellipse cx="${-180 + i * 58}" cy="${n1(1205 + S(i * 0.35) * 26 + (i % 2) * 22)}" rx="17" ry="9" fill="#a9794a" transform="rotate(-8 ${-180 + i * 58} 1205)"/>` : "")}`) + cam(c, g(lerp(120, 800, u), 1225, 1.35, ovelha(t * 1.6)) + g(lerp(-40, 620, u), 1210, 1.25, ovelha(t * 1.6, 2))) + poeirao(lerp(200, 900, u), 1150, t % 1.2, 0.1, 8, 1.2);
  }, { tr: "funde", som: [[0.2, "passos"], [1, "vento"]] }),
  A7("42b3", "povo de Israel?", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return acampamento(c, t, "tarde") + luz7(t, 540, 0.9, 0.7) + cam(c, povo(t, 1160, 1260, 3, 1, 1.3, { ...LADOS, cada: (j) => ({ olhar: S(j) * 0.4 }) }));
  }, { tr: "funde" }),
  A7("43a1", "Vós recebestes a tenda de Moloc", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 900);
    return ermo(c, t, "noite") + cam(c, g(540, 1190, 1, `<path d="M-270 0 L-190 -330 H190 L270 0Z" fill="#5f5560"/><path d="M-190 -330 L0 -430 L190 -330Z" fill="#4b4350"/><path d="M-70 0 V-210 Q0 -260 70 -210 V0Z" fill="#231d2c"/>`) + E(t, [["hebE", 205, 1255, 2, { pose: "peito", cara: "serio", olhar: 0.7 }], ["miriam", 930, 1260, 2.1, { dir: -1, pose: "cobre", cara: "triste", olhar: 0.7 }]])) + multiplica("#3a3560", 0.35);
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  A7("43a2", "e a estrela do vosso deus Renfã,", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return ermo(c, t, "noite") + estrelas(t, 80, 800) + cam(c, g(540, 560, 3.2, `<path d="M0 -40 L11 -12 L40 -10 L17 9 L25 38 L0 21 L-25 38 L-17 9 L-40 -10 L-11 -12Z" fill="#8f8796"/>`) + `<path d="M540 690 V1230" stroke="#6b5a4a" stroke-width="20"/>` + E(t, [["hebB", 260, 1255, 2.1, { pose: "queixo", cara: "serio", olhar: 0.6, cima: 0.7 }], ["hebF", 820, 1255, 2.05, { dir: -1, pose: "ombrinhos", cara: "serio", olhar: 0.6, cima: 0.7 }]])) + multiplica("#3a3560", 0.4);
  }, { tr: "funde" }),
  A7("43a3", "imagens que fizestes para adorar.", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 900);
    return ermo(c, t, "madrugada") + cam(c, g(420, 1210, 1.1, imagemCoberta(), -14) + g(690, 1225, 1.5, `<path d="M0 -40 L11 -12 L40 -10 L17 9 L25 38 L0 21 L-25 38 L-17 9 L-40 -10 L-11 -12Z" fill="#8f8796"/>`, 30) + vezes(6, (i) => tufo(200 + i * 140, 1250, 0.7, i, t, ["#a08a5a", "#b59c68"])) + g(860, 1240, 1.4, cabra(t, 2, { come: 1 })) + g(420, 985, 0.9, passaro7(t))) + poeira(t, 24, "#e8d2a8");
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  A7("43b1", "Por isso eu vos levarei para além da Babilônia.’", (t, d) => {
    const u = t / d, c = [lerp(460, 620, u), 780, 1.03], x = lerp(200, 460, u);
    return babilonia(c, t, "tarde") + cam(c, fila7(t, ["hebE", "hebD", "menino", "hebC", "hebA"], x - 560, 215, 1250, 2.05, () => ({ anda: "anda", cara: "triste", cima: -0.4, olhar: 0.5 })) + g(x + 520, 1245, 1.35, jumento(t, 1)) + g(x + 500, 1105, 1, trouxa(1.1)));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),

  A7("44a1", "No deserto, os nossos pais tinham", (t, d) => {
    const u = t / d, c = [lerp(420, 640, u), 780, 1.02];
    return acampamento(c, t, "madrugada") + clarao(540, 700, 700, 0.6) + cam(c, E(t, [["menino", 200, 1258, 2.1, { pose: "alegria", cara: "riso" }], ["hebD", 440, 1250, 2.1, { pose: "maos", cara: "riso", olhar: 0.6 }], ["hebA", 760, 1250, 2.15, { dir: -1, pose: "aponta7", cara: "riso", olhar: -0.7 }], ["hebC", 1240, 1240, 2, { dir: -1, pose: "maos", cara: "feliz" }]]) + g(-140, 1240, 1.3, ovelha(t)) + g(980, 1250, 1.3, cabra(t, 1)));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "passaros"]] }),
  A7("44a2", "a tenda do testemunho.", (t, d) => {
    const c = zum(t, d, 1, 1.14, 540, 900);
    return ermo(c, t, "ouro") + clarao(540, 640, 760, 0.9) + cam(c, cerca7() + g(540, 1140, 1.15, tabernaculo(t)) + E(t, [["aarao", 170, 1262, 1.5, { pose: "ora", cara: "reza", olhar: 0.5 }], ["hebF", 910, 1262, 1.5, { dir: -1, pose: "ora", cara: "feliz", cima: 0.5 }]]));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A7("44b1", "Deus tinha mandado Moisés", (t, d) => {
    const c = zum(t, d, 1, 1.09, 540, 840);
    return noSinai7(c, t) + luz7(t, 560, 1.1, 1) + quem("moises", 480, 1470, 3.4, t, { pose: "ora", cara: "feliz", cima: 0.8, olhar: 0.3 });
  }, { tr: "luz" }),
  A7("44b2", "fazer essa tenda conforme o modelo que ele tinha visto.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, 860), u = ease((t - 0.2) / 0.9);
    return noSinai7(c, t) + clarao(720, 640, 640 * u, 0.9) + cam(c, op(0.85 * u, g(730, 800, 0.95, tabernaculo(t))) + quem("moises", 270, 1250, 2.25, t, { ajoelha: 1, pose: "bencao", cara: "riso", cima: 0.7, olhar: 0.7 }));
  }, { tr: "funde", som: [[0.4, "coro"]] }),
  A7("45a1", "Os nossos pais receberam a tenda e,", (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 780, 1.02], x = lerp(420, 640, u);
    return ermo(c, t, "ouro") + clarao(x, 900, 560, 0.7) + cam(c, E(t, [["hebB", x - 330, 1225, 2, { anda: "anda", pose: "leva7", cara: "feliz", olhar: 0.6 }], ["hebE", x + 330, 1225, 2, { anda: "anda", pose: "leva7", cara: "feliz", olhar: 0.6 }]]) + g(x, 1095, 1.12, arca7(t)) + E(t, [["menina2", x + 560, 1262, 2, { anda: "anda", pose: "alegria", cara: "riso" }], ["hebC", x - 580, 1250, 1.95, { anda: "anda", pose: "acena", cara: "riso", olhar: 0.6 }]]));
  }, { tr: "funde", musica: "caminho", som: [[0.1, "passos"], [1, "passos"]] }),
  A7("45a2", "com Josué,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 860);
    return jordao(c, t, "dia") + cam(c, clarao(540, 900, 480, 0.6) + quem("josue", 540, 1250, 2.45, t, { pose: "apontaAlto", cara: "riso", fala: 1, olhar: 0.6 }) + E(t, [["hebA", 180, 1245, 2.05, { pose: "ergue7", cara: "riso", olhar: 0.7 }], ["hebF", 900, 1245, 2.05, { pose: "maos", cara: "riso", olhar: 0.4 }], ["hebD", -170, 1240, 2, { pose: "maos", cara: "riso" }], ["hebB", 1240, 1240, 2, { dir: -1, pose: "ergue7", cara: "riso" }]]));
  }, { tr: "funde", som: [[0.2, "agua"]] }),
  A7("45a3", "a trouxeram para a terra dos gentios.", (t, d) => {
    const u = t / d, c = [lerp(460, 620, u), 780, 1.03], x = lerp(60, 330, u);
    return serra(c, t, "dia") + cam(c, fila7(t, ["hebE", "menino", "hebD", "hebA", "menina2"], x - 420, 200, 1235, 1.95, (i) => ({ anda: "anda", cara: "riso", olhar: 0.7, pose: i % 2 ? "alegria" : undefined })) + quem("josue", x + 620, 1250, 2.15, t, { anda: "anda", pose: "abre", cara: "riso", olhar: 0.6 }) + vezes(8, (i) => g(-300 + i * 230, 1300, 1, flor(t, i, ["#fff", "#f2a0b0", "#f6c95c"][i % 3]))));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "risada"]] }),
  A7("45b1", "Deus expulsou esses povos diante dos nossos pais,", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.07);
    return muralhaM(c, t, "ouro", `<path d="M400 1130 V820 Q540 690 680 820 V1130Z" fill="#fff0c0"/><path d="M${n1(400 - 130 * u)} 1130 V830 L400 850 V1130Z M${n1(680 + 130 * u)} 1130 V830 L680 850 V1130Z" fill="#6b4426"/>`) + luz7(t, 540, 1, 0.8) + cam(c, clarao(540, 960, 420 * u, 0.9) + E(t, [["josue", 270, 1255, 2.2, { ajoelha: 1, pose: "ora", cara: "riso", cima: 0.6, olhar: 0.5 }], ["hebD", 830, 1255, 2.05, { dir: -1, pose: "ora", cara: "riso", cima: 0.6 }], ["hebA", -170, 1245, 2, { pose: "bencao", cara: "riso", cima: 0.6 }], ["hebC", 1240, 1245, 2, { dir: -1, pose: "ora", cara: "riso", cima: 0.6 }]]));
  }, { tr: "luz", som: [[0.3, "porta"], [0.9, "coro"]] }),
  A7("45b2", "e a tenda ficou aqui até os dias de Davi.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 900, 460, 0.7) + quem("davizinho", 540, 1255, 2.5, t, { pose: "bastaoL", mao: g(0, 26, 0.7, cajado2), cara: "riso", olhar: S(t) * 0.6 }) + [[200, 1250, 1.4], [880, 1255, 1.4], [330, 1280, 1.2], [-160, 1240, 1.4], [1240, 1245, 1.4]].map(([x, y, s], i) => g(x, y, s, ovelha(t, i))).join("")) + bando(300 + t * 120, 380, t, 4, "#fff");
  }, { tr: "funde", som: [[0.2, "passaros"], [0.8, "risada"]] }),
  A7("46a1", "Davi agradou a Deus", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860);
    return palacioDavi(c, t) + luz7(t, 540, 1, 0.8) + cam(c, clarao(540, 900, 460, 0.7) + quem("davi", 540, 1250, 2.4, t, { pose: "carrega", cara: "riso", cima: 0.7 }) + g(570, 1065, 1.5, harpa) + g(180, 1240, 0.9, lamparina(t)) + g(900, 1240, 1.2, ovelha(t)));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A7("46a2", "e pediu para fazer uma morada", (t, d) => {
    const c = zum(t, d, 1.02, 1.08, 540, 860), u = pop(t, 0.35);
    return palacioDavi(c, t) + cam(c, clarao(740, 660, 420 * u, 0.7) + quem("davi", 290, 1255, 2.3, t, { ajoelha: 1, pose: "ora", cara: "feliz", cima: 0.7, olhar: 0.6 }) + balao(760, 650, 1.6 * u, g(0, 66, 0.4, tabernaculo(t, 1, { nuvem: 0 }))));
  }, { tr: "funde" }),
  A7("46a3", "para o Deus de Jacó.", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return palacioDavi(c, t) + luz7(t, 540, 1.1, 1) + quem("davi", 540, 1480, 3.4, t, { pose: "peito", cara: "reza", cima: 0.6 }) + poeira(t, 26);
  }, { tr: "luz" }),
  A7("47a1", "Mas foi Salomão", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 860);
    return palacioDavi(c, t) + cam(c, clarao(540, 880, 480, 0.6) + quem("salomao", 540, 1250, 2.45, t, { pose: "tabuinha", cara: "riso", olhar: 0.4, cima: -0.3 }) + g(700, 1040, 0.9, rolo(t, 1, 0.6)) + g(170, 1255, 1.1, gatinho7(t)) + E(t, [["egipcio2", 1230, 1240, 2, { dir: -1, pose: "maos", roupa: { turbante: "#c9a24a" } }], ["idoso", -170, 1240, 2, { pose: "tabuinha" }]]));
  }, { tr: "funde", som: [[0.4, "papel"]] }),
  A7("47a2", "quem construiu a casa de Deus.", (t, d) => {
    const c = zum(t, d, 1.06, 1, 540, 860), u = cl(t / (d * 0.55));
    return ermo(c, t, "ouro") + cam(c, g(540, 1120, [1.7, 1.7 * ease(u)], fachada(1, "ouro")), 0.9) + clarao(540, 700, 640 * u, 0.7) + cam(c, poeirao(540, 1130, t, 0.1, 14, 1.8) + poeirao(540, 1130, t, 0.7, 14, 1.8) + quem("salomao", 170, 1250, 2.1, t, { pose: "apontaAlto", cara: "riso", olhar: 0.7 }) + E(t, [["hebB", 920, 1255, 2, { dir: -1, pose: "bate", cara: "riso", olhar: 0.6 }], ["hebE", 1230, 1245, 2, { dir: -1, pose: "alegria", cara: "riso" }], ["hebD", -170, 1245, 2, { pose: "maos", cara: "riso" }]]));
  }, { tr: "funde", som: [[0.2, "batida"], [0.9, "coro"]], pausa: 0.3 }),

  A7("48a1", "Porém o Altíssimo não mora em casas feitas por mãos humanas,", (t, d) => {
    const u = ease(t / d), c = [540, lerp(860, 560, u), lerp(1.12, 1, u)];
    return ceuMaior(c, t) + cam(c, g(540, 1160, 1.15, fachada(1, "ouro"))) + clarao(540, 360, 900 * (0.5 + 0.5 * u), 0.95) + raios(540, 340, 1500, t, 30, 0.4 * u) + poeira(t, 30);
  }, { tr: "luz", musica: "gloria", som: [[0.3, "coro"]] }),
  A7("48b1", "como diz o profeta:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1, 540, 840);
    return noite7(c, t) + clarao(540, 800, 520, 0.8) + cam(c, quem("profeta7", 430, 1260, 2.4, t, { pose: "mostra", cara: "feliz", fala: 1, cima: 0.4, olhar: 0.4 }) + g(760, 1000, 1.25, rolo(t, 1, ease(t / 0.8))) + g(-120, 1240, 1, lamparina(t)));
  }, { tr: "funde", som: [[0.2, "papel"]] }),
  A7("49a1", "‘O céu é o meu trono,", (t, d) => {
    const u = t / d, c = [540, lerp(760, 640, u), 1.02];
    return visao(t, "#5fa8dc", "#fff", 540, 420, 1000) + clarao(540, 360, 900, 1) + raios(540, 340, 1500, t, 34, 0.55) + cam(c, vezes(7, (i) => nuvem(-460 + i * 310 + S(t * 0.6 + i) * 30, 780 + (i % 3) * 130, 2.1, 0.95, ["#fff", "#fff1c8", "#ffe3b8"][i % 3]))) + bando(lerp(200, 900, u), 620, t, 5, "#fff");
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A7("49a2", "e a terra é o apoio dos meus pés.", (t, d) => {
    const c = zum(t, d, 1.12, 1);
    return serra(c, t, "ouro") + clarao(540, 260, 900, 0.9) + feixe(540, -200, 540, 1320, 160, 900, 0.5) + cam(c, vezes(16, (i) => g(-480 + i * 134, 1230 + (i % 3) * 34, 1.1, flor(t, i, ["#fff", "#f2a0b0", "#f6c95c", "#b9a2ff"][i % 4]))) + g(260, 1220, 1.2, ovelha(t)) + g(820, 1230, 1.3, cabra(t, 2, { come: 1 })) + g(560, 1150, 0.9, borboleta(t))) + bando(700 - t * 90, 420, t, 4, "#fff");
  }, { tr: "funde", som: [[0.3, "passaros"]] }),
  A7("49b1", "Que casa vós fareis para mim, diz o Senhor,", (t, d) => {
    const u = t / d, c = [540, lerp(900, 700, u), lerp(1.2, 1, u)];
    return ceuMaior(c, t) + clarao(540, 300, 900, 0.8) + cam(c, casinha7(540, 1240, 0.9) + E(t, [["hebB", 270, 1250, 1.6, { pose: "queixo", cara: "surpresa", cima: 0.8, olhar: 0.3 }], ["menino", 800, 1255, 1.6, { dir: -1, pose: "apontaAlto", cara: "surpresa", cima: 0.9 }]]));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  A7("49b2", "e qual será o lugar do meu descanso?", (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 700, 1.03];
    return estrelado7(c, t) + clarao(540, 600, 620, 0.5) + cam(c, vezes(40, (i) => { const a = i * 0.55 + t * 0.12, r = 40 + i * 19; return `<circle cx="${n1(540 + C(a) * r)}" cy="${n1(640 + S(a) * r * 0.5)}" r="${n1(4 + sem(i) * 7)}" fill="${["#fff", "#ffe3a3", "#cfd8ff"][i % 3]}" opacity=".9"/>`; }) + clarao(540, 640, 260, 1)) + feixe(540, 640, 540, 1400, 30, 300, 0.2);
  }, { tr: "funde" }),
  A7("50a1", "Não foi a minha mão", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1, 1.08);
    return ret("#101638") + estrelas(t, 160 * u + 20, 1500) + clarao(540, 640, 1000 * u, 1) + raios(540, 640, 1500 * u + 1, t, 32, 0.5) + cam(c, vezes(18, (i) => estrelinha(540 + C(i * 2.4) * (120 + i * 26) * u, 640 + S(i * 2.4) * (120 + i * 30) * u, 1.8 * u, t * 40 + i * 30)));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  A7("50a2", "que fez todas essas coisas?’", (t, d) => {
    const c = zum(t, d, 1.1, 1);
    return jordao(c, t, "ouro") + clarao(540, 300, 900, 0.8) + cam(c, g(170, 1240, 1, girafa(t)) + g(860, 1245, 1.15, elefante(t)) + g(500, 1250, 1.25, leao(t)) + g(-180, 1240, 1.3, camelo7(t, 0, 1, "#b98a5a")) + g(1260, 1240, 1.3, vaca(t)) + g(360, 1275, 1.1, ovelha(t)) + g(660, 1100, 0.9, borboleta(t, "#ff9b54"))) + bando(240 + t * 110, 380, t, 6, "#fff");
  }, { tr: "luz", som: [[0.2, "passaros"], [0.9, "agua"]], pausa: 0.4 }),
];
