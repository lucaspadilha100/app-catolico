// inclui: 10-pecas.js
const FARISEUS = [["fariseu", {}], ["fariseu", { manto: "#7a4a6a", faixa: "#5a344d", cabelo: "#8f8a80", turbante: "#e4d6b4" }], ["homem", { turbante: "#efe3c4", manto: "#3f6f6a", tunica: "#e6dcc0", faixa: "#2f524e", barba: 2 }]];
const far = (i, x, y, s, t, o = {}) => P(FARISEUS[i][0], x, y, s, t, { k: i * 2.6 + 1, cara: "serio", ...o, roupa: FARISEUS[i][1] });
const trouxa = (s = 1) => g(0, 0, s, `<path d="M-52 40 Q-70 -30 -14 -44 H14 Q70 -30 52 40 Q0 58 -52 40Z" fill="#b98a5a"/><path d="M-14 -44 L-40 -74 M14 -44 L38 -76" stroke="#8a5f38" stroke-width="15" stroke-linecap="round"/><path d="M-22 -44 Q0 -34 22 -44" stroke="#8a5f38" stroke-width="10" fill="none"/>`);
const petalas = (t, n = 16) => vezes(n, (i) => { const u = (sem(i) + t * (0.22 + sem(i + 3) * 0.2)) % 1; return `<ellipse cx="${n1(-420 + sem(i + 9) * 1920 + S(t * 2 + i) * 40)}" cy="${n1(180 + u * 1000)}" rx="13" ry="8" fill="${["#ffb3c4", "#fff", "#ffd98a"][i % 3]}" transform="rotate(${n1(t * 90 + i * 50)} ${n1(-420 + sem(i + 9) * 1920 + S(t * 2 + i) * 40)} ${n1(180 + u * 1000)})"/>`; });
const tendaDaFesta = (t, x, y, s = 1) => g(x, y, s, `<path d="M-330 0 V-640 M330 0 V-640" stroke="#8a5a34" stroke-width="26"/><path d="M-370 -620 Q0 -${n1(760 + S(t * 2) * 8)} 370 -620 V-560 Q0 -690 -370 -560Z" fill="#fff6e0"/>${vezes(9, (i) => `<circle cx="${-330 + i * 82}" cy="${n1(-588 - 74 * S((i / 8) * PI))}" r="21" fill="${["#ff9bb0", "#fff1a0", "#fff"][i % 3]}"/>`)}${[-1, 1].map((l) => vezes(5, (i) => `<circle cx="${l * 330 + S(i * 3) * 10}" cy="${-560 + i * 110}" r="19" fill="${["#ff9bb0", "#fff", "#ffd98a"][i % 3]}"/>`)).join("")}`);

const planos = [
  V10(1, 1, "Saindo dali,", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 500, 800, 1.1], [d, 600, 780, 1]]);
    return aldeia(c, t, "madrugada", 0.4) + clarao(1000, 760, 700, 0.8) + cam(c, P("idosa", 60, 1170, 1.8, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + juntos(t, lerp(360, 560, u), 1200, 1.95, [["andre", -170, 10], ["pedro", 20, -10], ["jesus", 250, 10, { olhar: [[0, 0.5], [0.6, -0.6]], cara: "riso" }]]) + P("menino2", lerp(-20, 230, u), 1265, 2.1, t, { anda: "corre", pose: "acena", cara: "riso", olhar: 0.7 }) + g(960, 1270, 1.2, galinha(t, 1, { bica: 1 })));
  }, { tr: "luz", musica: "caminho", som: [[0.2, "passos"], [0.9, "risada"]] }),
  V10(1, 1, "Jesus foi para a região da Judeia,", (t, d) => {
    const x = 260 + 150 * t, c = [x + 270, 780, 1];
    return ermo(c, t, "ouro") + cam(c, caminhoClaro + juntos(t, x, 1200, 1.7, [["filipe", -330, -20], ["tiago", -180, 20], ["joao", -40, -20], ["pedro", 110, 20], ["jesus", 330, 0]]) + g(x + 600, 1235, 1.1, cabra(t, 2, { anda: 1 }))) + letreiro("Judeia", 540, 400, 160, t, 0.4, "#fff");
  }, { tr: "desliza", som: [[0.1, "passos"], [1.1, "passos"]] }),
  V10(1, 1, "do outro lado do Jordão.", (t, d) => {
    const x = lerp(250, 420, t / d), c = [540, 780, 1.04];
    return jordao(c, t) + cam(c, juntos(t, x, 1128, 1.75, [["andre", -230, 0, { pose: "abre", cara: "surpresa" }], ["pedro", 0, 0, { pose: "ergue", cara: "riso", mao: g(-62, -6, 0.9, ovelha(t)) }], ["jesus", 270, 0, { olhar: [[0, 0.4], [0.8, -0.6]], cara: "riso" }]]) + `<path d="M-900 1056 ${vezes(50, (i) => `L${-900 + i * 60} ${n1(1058 + S(i * 1.1 + t * 4) * 6)} `)} V1140 Q700 1128 -900 1150Z" fill="#3f9fd0" opacity=".88"/>${vezes(7, (i) => `<ellipse cx="${n1(x - 240 + i * 95)}" cy="${1072 + (i % 2) * 16}" rx="${n1(42 + 16 * S(t * 6 + i))}" ry="9" fill="none" stroke="#fff" stroke-width="6" opacity=".7"/>`)}` + g(1010, 1210, 1.35, vira(jumento(t)))) + respinga(x + 60, 1050, t % 1, 0.1, 9, 90);
  }, { tr: "desliza", som: [[0.1, "agua"], [1, "agua"]] }),
  V10(2, 1, "As multidões voltaram a se reunir junto dele,", (t, d) => {
    const c = chaves(t, [[0, 540, 860, 1.4], [d, 540, 780, 1]]), u = sai(t / (d * 0.8));
    return ermo(c, t) + cam(c, [-1, 1].map((l) => `<g transform="translate(${n1(l * 1000 * (1 - u))} 0)">${povo(t, 960, 1090, 3, 0.8, 1.15, { de: () => (l < 0 ? -700 : 560), ate: l < 0 ? 520 : 1800, pula: 16, olhar: -l * 0.8, k: l < 0 ? 0 : 60 })}</g>`).join("") + clarao(540, 880, 460, 0.6) + P("jesus", 540, 1190, 2.2, t, { pose: "abre", cara: "riso", olhar: S(t * 2.6) * 0.7 }) + P("mulher", lerp(-420, 175, u), 1225, 1.9, t, { anda: u < 0.96 ? "anda" : 0, cara: "riso", olhar: 0.7, colo: { acordado: 1 } }) + P("homem2", lerp(1500, 890, u), 1225, 1.95, t, { dir: -1, anda: u < 0.96 ? "corre" : 0, cara: "riso", olhar: 0.7 }) + P("menina", lerp(-600, 330, u), 1270, 2, t, { anda: u < 0.96 ? "corre" : 0, cara: "riso", olhar: 0.7 }) + g(lerp(1800, 760, u), 1280, 1.1, vira(cabra(t, 1, { anda: u < 0.96 }))));
  }, { tr: "funde", som: [[0.1, "passos"], [1, "passos"]] }),
  V10(3, 1, "e ele as ensinava outra vez,", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.12, t / d)];
    return ermo(c, t) + cam(c, povo(t, 1000, 1070, 2, 0.8, 1, { de: () => -640, ate: 1760, senta: 1.3, olhar: 0 }) + g(540, 1240, 1.7, pedra()) + clarao(540, 820, 480, 0.55) + P("jesus", 540, 1110, 2.15, t, { ajoelha: 1, pose: "prega", fala: 1, cara: "feliz", olhar: S(t * 2.4) * 0.8 }) + [["idoso", 110, 1], ["menina2", 300, 1], ["menino", 790, -1], ["mulher2", 970, -1]].map(([n, x, e], i) => P(n, x, 1240, TIPOS[n].crianca ? 2.2 : 1.95, t, { dir: e, ajoelha: 1, pose: i % 2 ? "maos" : "peito", cara: i % 2 ? "riso" : "surpresa", olhar: 0.7, cima: 0.5, k: i * 2 })).join(""));
  }, { som: [[0.6, "passaros"]] }),
  V10(3, 1, "como costumava fazer.", (t, d) => {
    const i = Math.min(2, Math.floor((t / d) * 3)), c = [540, 780, 1.04], f = [() => praia(c, t, "ouro"), () => casaDentro(c, t), () => colinas(c, t, "tarde")][i]();
    const g1 = [["homem2", "menina"], ["idosa", "menino2"], ["pastor", "menino"]][i];
    return f + cam(c, clarao(560, 860, 520, 0.5) + P("jesus", 560, 1190, 2.35, t, { pose: "prega", fala: 1, cara: "riso", olhar: [-0.6, 0.6, 0][i] }) + P(g1[0], 180, 1220, 1.95, t, { ajoelha: 1, pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.5 }) + P(g1[1], 900, 1240, 2.2, t, { dir: -1, ajoelha: 1, pose: "maos", cara: "riso", olhar: 0.7, cima: 0.5 }));
  }, { som: [[0.7, "batida"], [1.3, "batida"]] }),

  V10(4, 2, "Os fariseus chegaram", (t, d) => {
    const u = sai(t / (d * 0.75)), c = [540, 780, 1.04];
    return ermo(c, t) + cam(c, povo(t, 1000, 1080, 2, 0.85, 1.05, { de: () => -640, ate: 1760, boca: "a", olhar: 0.5 }) + P("jesus", 860, 1195, 2.2, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + [2, 1, 0].map((i) => far(i, lerp(-560, 0, u) + [420, 240, 70][i], 1205 + (i % 2) * 25, 2.05, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.96 ? undefined : ["maos", "peito", "cruza"][i], olhar: 0.7 })).join("") + g(640, 1285, 1.15, galinha(t, 0, { corre: 1, susto: 1 })));
  }, { tr: "desliza", musica: "tenso", som: [[0.2, "passos"], [0.8, "passos"]] }),
  V10(4, 2, "e, para pôr Jesus à prova, lhe perguntaram:", (t, d) => {
    const h = d * 0.5;
    return ermo([540, 750, 1.35], t) + far(2, 910, 1440, 2.6, t, { dir: -1, pose: "ouvido", cara: "serio", olhar: [[0, 0.8], [h, 0.2]], cima: 0.2, inclina: 6 }) + far(1, 170, 1440, 2.6, t, { pose: "boca", cara: "serio", olhar: 0.8, fala: t < h ? 1 : 0, inclina: 6 }) + far(0, 540, 1470, 3.1, t, { pose: [[0, "queixo"], [h, "estende"]], cara: [[0, "serio"], [h, "feliz"]], fala: [[0, 0], [h, 1]], olhar: [[0, -0.7], [h, 0.7]], inclina: [[0, -5], [h, 5]] });
  }, { som: [[0.2, "sombra"]] }),
  V10(5, 2, "“É permitido ao marido", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.14], [d, 540, 780, 1.02]]);
    return aldeia(c, t, "ouro", 0.3) + cam(c, ele(405, 1210, 2.3, t, { pose: "daMao", cara: [[0, "feliz"], [0.9, "serio"]], olhar: [[0, 0.7], [0.9, -0.3]] }) + ela(845, 1210, 2.2, t, { dir: -1, pose: "daMao", cara: [[0, "feliz"], [1.1, "triste"]], olhar: 0.7 })) + pergunta(625, 480, 230, t, 0.6, "#fff");
  }, { tr: "funde", som: [[0.6, "batida"]] }),
  V10(5, 2, "repudiar a sua mulher?”", (t, d) => {
    const u = ease((t - 0.2) / 0.9), c = [540, 790, lerp(1.1, 1, t / d)], a = 60 + 130 * u;
    return aldeia(c, t, "tarde", 0) + multiplica("#8a7aa8", 0.35 * u) + cam(c, ele(540 - 140 - 130 * u, 1200, 2.2, t, { dir: -1, pose: "desaba", cara: "triste", olhar: 0.4, cima: -0.6 }) + ela(540 + 140 + 130 * u, 1200, 2.1, t, { pose: [[0, "daMao"], [0.4, "carrega"]], cara: "triste", olhar: [[0, -0.7], [1.1, 0.2]], cima: -0.4 }) + (u > 0 ? `<path d="M${n1(540 - a * 0.24)} 1120 L${n1(540 + a * 0.1)} 1170 L${n1(540 - a * 0.4)} 1230 L${n1(540 - a * 0.2)} 1300 L${n1(540 - a * 0.7)} 1500 H${n1(540 + a * 0.7)} L${n1(540 + a * 0.3)} 1310 L${n1(540 + a * 0.5)} 1230 L${n1(540 + a * 0.36)} 1170Z" fill="#6b4a3a"/>` : "")) + folhasAoVento(t, 9);
  }, { tr: "funde", som: [[0.2, "sombra"], [0.6, "vento"]] }),
  V10(6, 3, "Ele lhes respondeu:", (t, d) => ermo([540, 740, lerp(1.35, 1.5, t / d)], t) + clarao(540, 720, 760, 0.5) + far(0, 30, 1420, 2.4, t, { pose: "cruza", olhar: 0.8 }) + far(1, 1070, 1420, 2.4, t, { dir: -1, pose: "cruza", olhar: 0.8 }) + P("jesus", 540, 1490, lerp(3.2, 3.5, ease(t / d)), t, { pose: [[0, "parado"], [0.4, "maos"]], cara: "feliz", olhar: [[0, -0.7], [0.7, 0.6]], fala: [[0, 0], [0.6, 1]] }), { tr: "funde" }),
  V10(6, 3, "“O que Moisés vos mandou?”", (t, d) => {
    const u = ease(t / 0.9), c = [540, 780, lerp(1.12, 1, t / d)];
    return cam(c, ceu("tempestade"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + cam(c, clarao(540, 420, 900 * u, 1) + raios(540, 420, 1100 * u, t, 24, 0.5), 0.3) + cam(c, monte(1000, 60, 1, "#a86a4a"), 0.4) + cam(c, `<path d="M-900 1500 L-100 1190 L250 1110 Q540 1060 830 1110 L1200 1190 L2000 1500 V2400 H-900Z" fill="#8f5a40"/><path d="M250 1110 Q540 1060 830 1110 Q560 1130 250 1110Z" fill="#c98a5f"/>` + povo(t, 1330, 1330, 1, 1.1, 1.1, { de: () => -640, ate: 1760, bracos: 1, pula: 8 }) + P("moises", 540, 1105, 2.1, t, { pose: [[0, "carrega"], [0.4, "alto"]], cara: "feliz", cima: 0.4, mao: tabuas(0.95) }));
  }, { tr: "luz", som: [[0.1, "trovao"]] }),
  V10(7, 4, "Eles responderam:", (t, d) => {
    const u = ease((t - 0.2) / 0.5);
    return ermo([540, 760, 1.3], t) + far(1, 190, 1430, 2.6, t, { pose: "conta", fala: 1, cara: "serio", olhar: 0.7 }) + far(2, 890, 1430, 2.6, t, { dir: -1, pose: "conta", cara: "serio", olhar: 0.7 }) + far(0, 540, 1450, 2.8, t, { pose: "parte1", fala: 1, cara: "feliz", olhar: S(t * 3) * 0.6 }) + g(540, 1100, 1, rolo(t * 1.6, 1, Math.max(0.1, u), 6));
  }, { tr: "funde", som: [[0.3, "batida"]] }),
  V10(7, 4, "“Moisés permitiu escrever uma carta de divórcio", (t, d) => {
    const c = chaves(t, [[0, 540, 800, 1.04], [d, 560, 850, 1.24]]);
    return casaDentro(c, t, { noite: 1 }) + cam(c, ela(935, 1190, 1.95, t, { dir: -1, pose: "ora", cara: "triste", olhar: [[0, 0.6], [1.6, -0.2]], cima: -0.3 }) + ele(430, 1240, 2.35, t, { pose: "escreve", cara: "triste", olhar: 0.3, cima: -0.7, mao: `<path d="M0 10 Q20 -60 60 -100 Q50 -40 10 6Z" fill="#fff"/>` }) + `<path d="M-60 1130 H860 V1170 H-60Z" fill="#a56d3f"/><path d="M0 1170 V1400 M800 1170 V1400" stroke="#6b4426" stroke-width="30"/>` + g(500, 1108, [1.1, 0.42], rolo(t * 1.1, 1, 1, 6)) + g(150, 1112, 1.15, lamparina(t)) + clarao(180, 1060, 460, 0.7));
  }, { tr: "funde", som: [[0.4, "sombra"]] }),
  V10(7, 4, "e mandar a mulher embora.”", (t, d) => {
    const x = lerp(560, 790, t / d), c = [lerp(520, 640, t / d), 790, 1.04], f = ease((t - 0.3) / 0.8);
    return estrada(c, t, "tarde", "#e6bd86") + multiplica("#8a7aa8", 0.32) + cam(c, g(130, 1140, 1.5, casa(330, 380, "#e8cfa6", { luz: 0.8 * (1 - f) })) + g(-240, 1140, 1.7, arvore(t, 1, "#a8904a", "#8a743a")) + ela(x, 1215, 2.25, t, { anda: "anda", pose: "carrega", cara: "triste", olhar: [[0, 0.4], [0.7, -0.6], [1.3, 0.4]], cima: -0.4 }) + g(x + 30, 1090, 1.05, trouxa())) + folhasAoVento(t, 8);
  }, { tr: "funde", som: [[0.4, "porta"], [0.9, "vento"]] }),
  V10(8, 5, "Jesus lhes disse:", (t, d) => {
    const c = chaves(t, [[0, 540, 790, 1.05], [d, 580, 790, 1.2]]);
    return ermo(c, t) + cam(c, povo(t, 1000, 1060, 2, 0.8, 1, { de: () => -640, ate: 1760, boca: "t" }) + clarao(760, 840, 460, 0.55) + P("jesus", 770, 1210, 2.5, t, { dir: -1, pose: [[0, "peito"], [0.5, "oferece"]], fala: [[0, 0], [0.4, 1]], cara: "serio", olhar: 0.7, inclina: 4 }) + far(1, 110, 1190, 2, t, { pose: "maos", olhar: 0.7 }) + far(0, 340, 1220, 2.15, t, { pose: "peito", cara: [[0, "feliz"], [0.8, "surpresa"]], olhar: 0.7 }));
  }, { tr: "funde" }),
  V10(8, 5, "“Foi por causa da dureza do vosso coração", (t, d) => {
    const h = d * 0.3, r = ease((t - h) / 0.8), c = [540, 780, lerp(1, 1.08, t / d)];
    return ret("#4a4058") + cam(c, vezes(14, (i) => `<rect x="${-560 + (i % 5) * 480 + (Math.floor(i / 5) % 2) * 200}" y="${200 + Math.floor(i / 5) * 330}" width="420" height="220" rx="20" fill="#fff" opacity=".03"/>`), 0.6) + cam(c, clarao(540, 740, 720 * r, 0.95) + raios(540, 740, 900 * r, t, 20, 0.45) + g(540, 760 + S(t * 2) * 6, 2.2, coracaoDePedra(1, r * 1.6)) + far(0, 130, 1270, 2, t, { pose: "peito", cara: "triste", olhar: 0.5, cima: 0.5 }) + far(2, 950, 1270, 2, t, { dir: -1, pose: "peito", cara: "triste", olhar: 0.5, cima: 0.5 })) + (t > h ? vezes(7, (i) => { const u = cl((t - h - i * 0.05) / 0.9); return `<circle cx="${n1(540 + (i - 3) * 70 * (0.4 + u))}" cy="${n1(900 + 420 * u * u)}" r="${7 + (i % 3) * 5}" fill="#8f8790" opacity="${(1 - u).toFixed(2)}"/>`; }) : "");
  }, { tr: "funde", som: [[0.2, "batida"], [1.6, "coro"]] }),
  V10(8, 5, "que ele vos deixou escrito esse mandamento.", (t, d) => {
    const c = chaves(t, [[0, 500, 800, 1.16], [d, 560, 780, 1]]);
    return ermo(c, t, "tarde") + cam(c, g(-80, 1120, 1.25, tenda(t, "#b5793f")) + g(1230, 1120, 1.1, tenda(t, "#7a8f6a")) + P("homem2", 790, 1190, 1.9, t, { dir: -1, pose: "cruza", fala: 1, cara: "bravo", olhar: 0.7 }) + P("mulher2", 1000, 1200, 1.85, t, { dir: -1, pose: "ora", cara: "triste", olhar: 0.4, cima: -0.4 }) + g(400, 1235, 1.5, pedra()) + P("moises", 400, 1120, 2.1, t, { ajoelha: 1, pose: "escreve", cara: "triste", olhar: [[0, 0.1], [d * 0.5, 0.8], [d * 0.8, 0.1]], cima: [[0, -0.7], [d * 0.5, 0], [d * 0.8, -0.7]] }) + g(440, 1080, [0.72, 0.42], rolo(t, 1, 1, 6)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),

  V10(9, 6, "Mas, desde o princípio da criação,", (t, d) => {
    const c = [540, 780, lerp(1.2, 1, t / d)], u = ease(t / 0.8), p = (i) => pop(t, 0.6 + i * 0.16, 0.5);
    return ret("#0a0c22") + op(u, jardim(c, t)) + luzViva(540, 430, 60 + 90 * u, t) + cam(c, g(180, 1190, 1.25 * p(0), girafa(t)) + g(890, 1190, 1.15 * p(1), elefante(t)) + g(420, 1235, 1.3 * p(2), leao(t)) + g(660, 1240, 1.15 * p(3), ovelha(t)) + g(-200, 1190, 1.2 * p(2), vira(vaca(t))) + g(1290, 1200, 1.1 * p(1), vira(cabra(t)))) + bando(lerp(100, 900, t / d), 520, t, 5, "#fff");
  }, { tr: "luz", musica: "gloria", som: [[0.1, "coro"], [1, "passaros"]] }),
  V10(9, 6, "Deus os fez homem e mulher.", (t, d) => {
    const c = chaves(t, [[0, 540, 760, 1.04], [d, 540, 800, 1.16]]), u = ease((t - 0.2) / 0.7), z = ease((t - 0.7) / 0.6);
    return jardim(c, t) + cam(c, feixe(540, -200, 540, 1200, 90, 460 * u, 0.85) + clarao(540, 900, 620 * u, 0.9) + adao(lerp(330, 408, z), 1210, 2.2, t, { pose: [[0, "abre"], [0.8, "daMao"]], cara: [[0, "surpresa"], [0.8, "riso"]], olhar: [[0, 0], [0.8, 0.7]], cima: [[0, 0.7], [0.8, 0]] }) + eva(lerp(750, 836, 1 - z) + 0, 1210, 2.1, t, { dir: -1, pose: [[0, "ora"], [0.8, "daMao"]], cara: [[0, "surpresa"], [0.9, "riso"]], olhar: [[0, 0], [0.8, 0.7]], cima: [[0, 0.7], [0.8, 0]] }) + g(130, 1250, 1.2, ovelha(t)) + g(1000, 1250, 1.1, vira(leao(t)))) + faiscas(540, 820, t, 0.3, 22, 460);
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V10(10, 7, "Por isso o homem deixará", (t, d) => {
    const x = lerp(520, 800, ease((t - 0.3) / (d - 0.3))), c = [lerp(480, 620, t / d), 790, 1.03];
    return estrada(c, t, "madrugada") + cam(c, g(60, 1130, 1.6, casa(330, 360, "#f1dcb8", { luz: 1 })) + g(1090, 1140, 1.8, arvore(t, 2)) + ele(x, 1215, 2.25, t, { anda: t > 0.3 ? "anda" : 0, pose: "ombro", cara: "riso", olhar: [[0, -0.8], [0.7, 0.6]], mao: g(-30, -26, 0.85, trouxa()) }) + g(x - 210, 1255, 1.1, ovelha(t * 3))) + bando(300 + 200 * t, 400, t, 4, "#fff");
  }, { tr: "funde", som: [[0.3, "passos"], [1, "passaros"]] }),
  V10(10, 7, "seu pai e sua mãe", (t, d) => {
    const c = [500, 790, 1.12], p = S(t * 10) * 26;
    return estrada(c, t, "madrugada") + cam(c, g(120, 1130, 1.9, casa(400, 380, "#f1dcb8", { luz: 1 })) + P("idoso", 380, 1205, 2.2, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + P("idosa", 640, 1215, 2.1, t, { pose: [[0, "ora"], [0.7, "acena"]], cara: [[0, "triste"], [0.7, "riso"]], olhar: 0.7, mao: t > 0.9 ? g(10, -22, 1, `<path d="M0 0 Q${n1(30 + p)} -50 ${n1(74 + p)} -30 Q${n1(60 + p)} 10 ${n1(84 + p)} 40 Q30 40 0 0Z" fill="#fff"/>`) : "" }) + ele(lerp(980, 1120, t / d), 1180, 1.6, t, { anda: "anda", pose: "acena", cara: "riso", olhar: -0.7 }));
  }, { som: [[0.7, "risada"]] }),
  V10(10, 7, "e se unirá à sua mulher,", (t, d) => {
    const u = ease(t / 0.9), c = chaves(t, [[0, 540, 760, 0.96], [d, 540, 800, 1.14]]);
    return colinas(c, t, "ouro") + cam(c, clarao(540, 760, 800, 0.8) + multidao(t, [-330, -150, 20, 1060, 1230, 1410], 1120, 1.5, ["idoso", "mulher2", "menina", "menino2", "homem2", "idosa"], (i) => ({ pose: "alegria", cara: "riso", dir: i < 3 ? 1 : -1, olhar: 0.6 })) + tendaDaFesta(t, 540, 1150, 1.06) + ele(lerp(180, 338, u), 1210, 2.15, t, { anda: u < 0.96 ? "anda" : 0, pose: u < 0.9 ? undefined : "daMao", cara: "riso", olhar: 0.7 }) + ela(lerp(900, 750, u), 1210, 2.05, t, { dir: -1, anda: u < 0.96 ? "anda" : 0, pose: u < 0.9 ? undefined : "daMao", cara: "riso", olhar: 0.7 })) + petalas(t, 20);
  }, { tr: "luz", som: [[0.3, "coro"], [1, "risada"]] }),
  V10(11, 8, "e os dois serão uma só carne.", (t, d) => {
    const u = ease((t - 0.15) / 1), c = [540, 740, lerp(1, 1.1, t / d)];
    return colinas([540, 700, 1.6], t, "ouro") + multiplica("#ffcf8a", 0.3) + clarao(540, 740, 900 * (0.5 + 0.5 * u), 1) + raios(540, 740, 1200 * u, t, 26, 0.55) + cam(c, aliancas(540, 740 + S(t * 2) * 8, 1.75, u, S(t * 1.3) * 4)) + faiscas(540, 740, t, 0.95, 26, 540) + petalas(t, 14);
  }, { tr: "luz", som: [[0.9, "coro"]] }),
  V10(11, 8, "Assim, já não são dois, mas uma só carne.", (t, d) => {
    const c = chaves(t, [[0, 540, 780, 1.02], [d, 540, 810, 1.18]]), h = d * 0.42;
    return estrada(c, t, "ouro") + cam(c, g(960, 1130, 1.7, casa(330, 330, "#f1dcb8", { luz: 1 })) + g(40, 1140, 1.8, arvore(t, 1)) + clarao(520, 860, 520, 0.75) + ele(390, 1205, 2.35, t, { pose: [[0, "daMao"], [h, "ombro"]], cara: "riso", olhar: 0.6 }) + ela(660, 1215, 2.2, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.5, cima: -0.4, colo: { acordado: 1, manta: "#fff1c9" } }) + g(520, 1260, 0.01 + 1.95 * pop(t, h, 0.5), boneco({ tipo: "menina", roupa: { pele: 1, cabelo: "#3a2413" }, pose: "alegria", cara: "riso", k: 2, cima: 0.5 }, t)) + g(840, 1265, 1, ovelha(t)));
  }, { som: [[1.2, "risada"]] }),
  V10(12, 9, "Portanto, o que Deus uniu,", (t, d) => {
    const u = ease(t / 0.8), c = [540, 760, lerp(1.03, 1.12, t / d)], m = (l, cor) => `<g transform="translate(540 800) scale(${l} 1)"><path d="M-${n1(900 + 260 * (1 - u))} 210 Q-460 150 ${n1(-150 - 260 * (1 - u))} 40" stroke="${cor}" stroke-width="150" stroke-linecap="round" fill="none"/><path d="M${n1(-190 - 260 * (1 - u))} 52 L${n1(-40 - 260 * (1 - u))} 6" stroke="${PELE[1]}" stroke-width="86" stroke-linecap="round"/>${vezes(4, (i) => `<path d="M${n1(-40 - 260 * (1 - u))} ${-34 + i * 24} L${n1(48 - 260 * (1 - u))} ${-42 + i * 27}" stroke="${PELE[1]}" stroke-width="27" stroke-linecap="round"/><path d="M${n1(-30 - 260 * (1 - u))} ${-22 + i * 24} L${n1(40 - 260 * (1 - u))} ${-29 + i * 27}" stroke="#8a5a34" stroke-width="3" stroke-linecap="round" opacity=".5"/>`)}</g>`;
    return colinas([540, 700, 1.6], t, "ouro") + feixe(540, -200, 540, 1000, 130, 420, 0.9) + clarao(540, 780, 800 * u, 1) + raios(540, 780, 1000 * u, t, 24, 0.45) + cam(c, m(-1, ESPOSA.tunica) + m(1, ESPOSO.tunica) + (u > 0.8 ? g(524, 806, pop(t, 0.7, 0.4), `<path d="M-30 -16 Q0 -28 30 -16" stroke="#b5822a" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-30 -16 Q0 -28 30 -16" stroke="${OURO}" stroke-width="14" fill="none" stroke-linecap="round"/>`) : "")) + petalas(t, 10);
  }, { tr: "luz", som: [[0.6, "coro"]] }),
  V10(12, 9, "o homem não separe.”", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.12, t / d)], q = S(t * 7) * 2;
    return ermo(c, t, "tempestade") + chuva(t, 40, 0.35) + cam(c, clarao(540, 880, 560, 0.95) + `<circle cx="540" cy="900" r="${n1(370 + S(t * 4) * 6)}" fill="#ffe9ae" opacity=".2"/><circle cx="540" cy="900" r="${n1(370 + S(t * 4) * 6)}" fill="none" stroke="#ffe9ae" stroke-width="7" opacity=".6"/>` + ele(405, 1200, 2.2, t, { pose: "abraca", cara: "feliz", olhar: 0.6, tomba: q, balanca: 0.4 }) + ela(685, 1205, 2.1, t, { dir: -1, pose: "abraca", cara: "feliz", olhar: 0.6, tomba: -q, balanca: -0.4 })) + rajada(t, 9) + folhasAoVento(t * 2, 9);
  }, { tr: "funde", som: [[0.1, "vento"], [0.8, "vento"]] }),

  V10(13, 10, "Em casa, os discípulos", (t, d) => {
    const c = [lerp(480, 600, t / d), 780, 1.03];
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 1000, 560, 0.7) + P("jesus", 540, 1130, 2.4, t, { ajoelha: 1, pose: "maos", cara: "feliz", olhar: [[0, -0.6], [1, 0.6]] }) + [["tome", -120, 1], ["pedro", 70, 1], ["joao", 260, 1], ["tiago", 820, -1], ["andre", 1010, -1], ["filipe", 1200, -1]].map(([n, x, e], i) => ap(n, x, 1225 + (i % 2) * 20, 1.8, t, { dir: e, ajoelha: 1, pose: ["queixo", "coca", "maos", "peito", "coca", "queixo"][i], cara: i % 2 ? "serio" : "surpresa", olhar: 0.7 })).join("") + g(540, 1255, 1.2, lamparina(t)));
  }, { tr: "funde", musica: "sereno", som: [[0.3, "porta"]] }),
  V10(13, 10, "voltaram a lhe fazer perguntas sobre esse assunto.", (t, d) => {
    const i = Math.min(2, Math.floor((t / d) * 3)), l = [["pedro", 200, 2.7, 1], ["andre", 560, 2.6, 1], ["joao", 890, 2.6, -1]];
    return casaDentro([540, 760, 1.35], t, { noite: 1 }) + clarao(540, 1150, 860, 0.75) + l.map(([n, x, s, e], j) => ap(n, x, 1440 + (j === i ? -26 : 0), s, t, { dir: e, pose: j === i ? "estende" : ["queixo", "maos", "peito"][j], fala: j === i ? 1 : 0, cara: j === i ? "surpresa" : "serio", olhar: j === i ? 0.2 : 0.7, cima: j === i ? 0.3 : 0 })).join("") + l.map(([n, x], j) => pergunta(x, 520, 150, t, (d / 3) * j + 0.1)).join("");
  }, { som: [[0.1, "batida"], [1.1, "batida"], [2.1, "batida"]] }),
  V10(14, 11, "Ele lhes disse:", (t, d) => casaDentro([540, 760, lerp(1.3, 1.45, t / d)], t, { noite: 1 }) + clarao(300, 1120, 800, 0.9) + g(210, 1190, 2, lamparina(t)) + P("jesus", 590, 1500, 3.4, t, { pose: [[0, "maos"], [0.5, "peito"]], fala: [[0, 0], [0.3, 1]], cara: "serio", olhar: [[0, -0.6], [0.8, 0.5]], inclina: 4 })),
  V10(14, 11, "“Quem repudiar a sua mulher e se casar com outra", (t, d) => {
    const u = t / d, c = chaves(t, [[0, 420, 800, 1.12], [d, 560, 780, 1]]), v = lerp(0, 1, ease(u));
    return cam(c, ceu("tarde"), 0.08) + cam(c, clarao(1080, 860, 620, 0.9), 0.4) + cam(c, monte(1000, 50, 1, "#a8705a"), 0.4) + cam(c, `<path d="M-900 1130 Q400 1080 2000 1120 V2400 H-900Z" fill="#8c5f4e"/><path d="M200 1300 Q700 1230 860 1130 H980 Q900 1260 560 1400Z" fill="#c98f6a"/>` + g(900, 1125, 0.62, tendaDaFesta(t, 0, 0)) + `<g style="filter:brightness(0)" opacity=".5">` + P("homem", lerp(500, 810, v), lerp(1190, 1130, v), lerp(1.7, 1.1, v), t, { anda: "anda", cara: "dorme", olhar: 0.4, roupa: { tunica: "#4a3a52", manto: "#4a3a52", faixa: "#4a3a52", pele: 1 } }) + P("mulher", 985, 1130, 1.05, t, { dir: -1, cara: "dorme", roupa: { tunica: "#5a4458", manto: "#5a4458", veu: "#5a4458", faixa: "#5a4458", pele: 1 } }) + `</g>` + multiplica("#8a7ab0", 0.3) + clarao(230, 900, 420, 0.5) + ela(230, 1230, 2.4, t, { pose: "peito", cara: "triste", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.5, "sombra"], [1.8, "vento"]] }),
  V10(14, 11, "comete adultério contra a primeira.", (t, d) => {
    const u = cl((t - 0.3) / 0.7), q = u * u, y = lerp(760, 1130, q) - (u >= 1 ? 60 * S(cl((t - 1) / 0.35) * PI) : 0);
    return aldeia([560, 740, 1.35], t, "tarde", 0) + multiplica("#7a6aa0", 0.45) + clarao(640, 780, 760, 0.7) + ela(660, 1500, 3.3, t, { dir: -1, pose: [[0, "ora"], [0.8, "peito"]], cara: "triste", olhar: [[0, 0.5], [1.4, 0]], cima: [[0, -0.5], [1.5, 0.2]] }) + g(190 + 40 * q, y, 1, anel(1), t * 140 * (u < 1 ? 1 : 0.2)) + folhasAoVento(t, 7);
  }, { tr: "funde", som: [[1, "batida"]] }),
  V10(15, 12, "E, se a mulher repudiar o seu marido", (t, d) => {
    const v = ease(t / d), c = [lerp(480, 560, v), 790, 1.03];
    return estrada(c, t, "tarde", "#dcae84") + multiplica("#8a7ab0", 0.4) + cam(c, g(110, 1135, 1.7, casa(330, 350, "#e8cfa6", { luz: 0.4 })) + ela(lerp(640, 960, v), 1190, lerp(1.95, 1.5, v), t, { anda: "anda", pose: "carrega", cara: "triste", olhar: 0.4, cima: -0.3 }) + ele(330, 1220, 2.3, t, { pose: [[0, "estende"], [1.3, "desaba"]], cara: "triste", olhar: 0.7, cima: [[0, 0], [1.5, -0.5]] }) + P("menina", 510, 1255, 2, t, { pose: "parado", cara: "triste", olhar: 0.7, roupa: { pele: 1, cabelo: "#3a2413" } })) + folhasAoVento(t, 7);
  }, { tr: "funde", som: [[0.4, "passos"], [1.4, "vento"]] }),
  V10(15, 12, "e se casar com outro, comete adultério.”", (t, d) => {
    const u = ease((t - 0.5) / 1.2), c = [560, 800, lerp(1.04, 1.14, t / d)];
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(180, 980, 560, 0.8) + `<rect x="-500" y="1040" width="2100" height="62" rx="20" fill="#a56d3f"/><rect x="-500" y="1092" width="2100" height="700" fill="#6b4426"/>` + g(180, 1024, 1.7, lamparina(t)) + g(470, 934, 1.05, anel()) + g(lerp(640, 850, u), 934, 1.05, anel(), 260 * u) + `<ellipse cx="470" cy="1046" rx="86" ry="9" fill="#000" opacity=".25"/><ellipse cx="${n1(lerp(640, 850, u))}" cy="1046" rx="86" ry="9" fill="#000" opacity=".25"/>`) + multiplica("#5a5a9a", 0.25);
  }, { tr: "funde", som: [[0.6, "sombra"]] }),
];
