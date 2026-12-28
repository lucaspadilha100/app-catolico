// inclui: 7-pecas.js
// Jesus ensina no Templo, com o povo sentado em volta
const mestreNoTemplo = (t, c, n = "dia", o = {}) => galeriaFesta(c, t, n) + cam(c, clarao(540, 840, 520, 0.6) + (o.atras ?? "") + elenco(t, (o.gente ?? [["mestre", -170, 0], ["rute", 40, 1], ["dan", 245, 0], ["mara", 865, 1], ["eli", 1070, 0], ["homem2", 1260, 1]]).map(([m, x, b], i) => [m, x, 1240 + b * 22, 2, { dir: x < 540 ? 1 : -1, pose: ["maos", "peito", "queixo", "maos", "peito", "queixo"][i % 6], cara: i % 3 === 1 ? "surpresa" : "feliz", olhar: 0.7, cima: 0.2, ...(o.p ?? {}) }])) + J(o.x ?? 545, o.y ?? 1200, o.s ?? 2.45, t, { pose: "prega", cara: "feliz", fala: 1, olhar: [[0, -0.5], [d2(o), 0.5]], ...(o.j ?? {}) }));
const d2 = (o) => o.vira ?? 1;
const rostoNoTemplo = (t, d, n = "dia", o = {}) => fala(t, d, (c) => galeriaFesta(c, t, n, { semLuz: 1 }), o);

const planos = [
  V7("a", 14, "Quando a festa já estava pelo meio,", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, ease(t / d))];
    return atrioFesta(c, t, "dia") + cam(c, povo(t, 1080, 1150, 2, 0.85, 1, LADOS) + [["mulher", 190, 1], ["menino", 400, 1], ["homem2", 640, -1], ["menina2", 860, -1], ["idoso", -60, 1], ["mulher2", 1080, -1], ["homem", -300, 1], ["idosa", 1310, -1]].map(([n, x, e], i) => P(n, x + S(t * 3 + i) * 24, 1262 - Math.abs(S(t * 5 + i)) * 26, TIPOS[n].crianca ? 2.1 : 1.95, t, { dir: e, pose: "ergue7", mao: g(0, -10, 0.62, feixeDeRamos, S(t * 7 + i) * 12), cara: "riso", olhar: 0.5, cima: 0.5, k: i * 1.6 })).join(""));
  }, { tr: "luz", som: [[0.2, "coro"], [0.8, "risada"]], musica: "sereno" }),
  V7("a", 14, "Jesus entrou no Templo e começou a ensinar.", (t, d) => {
    const u = sai(t / 1.4), c = zum(t, d, 1.02, 1.12);
    return mestreNoTemplo(t, c, "dia", { x: lerp(120, 545, u), j: { anda: u < 0.98 ? "anda" : 0, pose: u < 0.98 ? undefined : "prega", fala: t > 1.5 ? 1 : 0, olhar: 0.5 } });
  }, { tr: "desliza", som: [[0.2, "passos"]] }),
  V7("a", 15, "Os judeus se admiravam e diziam:", (t, d) => {
    const c = chaves(t, [[0, 440, 800, 1.07], [d, 640, 800, 1.07]]);
    return galeriaFesta(c, t, "dia") + cam(c, elenco(t, [["ch0", 210, 1240, 2.3, { pose: "maos", cara: "surpresa", olhar: 0.7 }], ["ch2", 480, 1245, 2.25, { dir: -1, pose: "queixo", cara: "surpresa", fala: fala2(t), olhar: 0.7 }], ["ch1", 760, 1240, 2.3, { pose: "peito", cara: "surpresa", olhar: 0.5 }], ["ch3", 1010, 1245, 2.2, { dir: -1, pose: "coca", cara: "surpresa", fala: fala2(t, 1), olhar: 0.6 }], ["mestre", -80, 1240, 2.1, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["eli", -320, 1240, 2, { pose: "maos", cara: "surpresa", olhar: 0.7 }], ["moco", 1270, 1240, 2.1, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }]]));
  }, { tr: "funde" }),
  V7("b", 15, "“Como é que este conhece as letras,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return galeria(c, t, "ouro") + cam(c, clarao(540, 700, 520, 0.7) + g(540, 1010, 1.55, pergaminho(1, ease(t / 0.6), vezes(6, (i) => `<path d="M${240 - (i % 2) * 20} ${-130 + i * 52} h${n1(-cl(t * 2.4 - i * 0.22) * (440 - (i % 3) * 60))}" stroke="#8a6a3e" stroke-width="15" stroke-linecap="round" stroke-dasharray="30 24 14 24 44 24"/>`))) + quem("ch0", 130, 1290, 2.2, t, { pose: "maos", cara: "surpresa", fala: 1, olhar: 0.8 }) + quem("ch3", 955, 1290, 2.2, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.8 }));
  }, { tr: "luz" }),
  V7("b", 15, "sem ter estudado?”", (t, d) => galeriaFesta([540, 740, 1.35], t, "dia", { semLuz: 1 }) + quem("ch2", -200, 1430, 2.7, t, { pose: "queixo", cara: "surpresa", olhar: 0.7 }) + quem("ch3", 1290, 1430, 2.7, t, { dir: -1, pose: "coca", cara: "surpresa", olhar: 0.7 }) + quem("ch0", 540, 1500, lerp(3.2, 3.4, t / d), t, { pose: "ombros", cara: "surpresa", fala: 1, olhar: [[0, -0.6], [0.7, 0.6]] })),
  V7("a", 16, "Jesus lhes respondeu:", (t, d) => mestreNoTemplo(t, zum(t, d, 1.08, 1.17), "dia", { gente: [["ch2", -170, 0], ["ch0", 60, 1], ["rute", 290, 0], ["ch3", 830, 0], ["ch1", 1050, 1], ["noe", 1280, 0]], p: { cara: "surpresa" }, j: { pose: [[0, "peito"], [0.4, "oferece"]], fala: [[0, 0], [0.4, 1]] } }), { tr: "funde" }),
  V7("b", 16, "“A minha doutrina não é minha,", (t, d) => rostoNoTemplo(t, d, "dia", { j: { pose: "peito", olhar: [[0, 0.4], [1, 0]] } })),
  V7("b", 16, "mas daquele que me enviou.", (t, d) => {
    const c = zum(t, d, 1, 1.08);
    return galeriaFesta(c, t, "ouro", { semLuz: 1 }) + ceuDoPai(t, ease(t / 0.8)) + cam(c, clarao(540, 860, 460, 0.8) + J(540, 1235, 2.45, t, { pose: "acolhe", cara: "feliz", olhar: 0, cima: [[0, 0.2], [0.7, 0.9]] }) + elenco(t, [["rute", 190, 1260, 2, { ajoelha: 1, pose: "ora", olhar: 0.6, cima: 0.7 }], ["eli", 890, 1260, 2, { dir: -1, ajoelha: 1, pose: "ora", olhar: 0.6, cima: 0.7 }]]) + alas(t, ["dan", "mara", "curado", "mulher"], 1240, 2, { pose: "maos", cima: 0.7 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V7("b", 17, "Se alguém quiser fazer a vontade de Deus,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), n = "ouro";
    return vila(c, t, n) + clarao(540, 860, 620, 0.5) + cam(c, quem("rute", 340, 1245, 2.35, t, { pose: "leva7", cara: "feliz", olhar: 0.7, cima: -0.2, mao: g(6, 0, 0.62, cesto(g(-20, -34, 0.9, pao()) + g(28, -40, 0.9, pao(), 20))) }) + P("idosa", 700, 1255, 2.2, t, { dir: -1, ajoelha: 1, pose: "recebe", cara: "riso", olhar: 0.6, cima: 0.4 }) + P("menino", 910, 1265, 2.2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6 }) + quem("dan", 80, 1240, 2.1, t, { pose: "ora", cara: "reza" }) + alas(t, ["", "homem2", "eli", "mulher2"], 1240, 2, { pose: "ora", cara: "feliz" }));
  }, { tr: "luz", som: [[0.4, "passaros"]] }),
  V7("b", 17, "reconhecerá se esta doutrina é de Deus", (t, d) => {
    const c = [540, 740, 1.4], u = ease((t - 0.4) / 0.8);
    return galeriaFesta(c, t, "ouro", { semLuz: 1 }) + clarao(540, 300, 900 * u, 0.9) + feixe(540, -200, 540, 1300, 80, 420, 0.5 * u) + quem("dan", -200, 1430, 2.7, t, { pose: "ora", cara: "feliz", olhar: 0.6, cima: 0.5 }) + quem("eli", 1290, 1430, 2.7, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6, cima: 0.5 }) + quem("rute", 540, 1500, lerp(3.2, 3.4, t / d), t, { pose: [[0, "queixo"], [0.8, "peito"]], cara: [[0, "surpresa"], [0.8, "riso"]], olhar: 0.2, cima: [[0, 0], [0.8, 0.6]] });
  }, { tr: "funde" }),
  V7("b", 17, "ou se eu falo por mim mesmo.", (t, d) => mestreNoTemplo(t, zum(t, d, 1.14, 1.04), "dia", { j: { pose: "maos", olhar: [[0, 0.5], [0.9, -0.5]] } }), { tr: "funde" }),
  V7("b", 18, "Quem fala por si mesmo", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return mercado(c, t) + cam(c, g(540, 1290, 1.4, `<rect x="-150" y="-110" width="300" height="110" fill="#8a5a34"/><rect x="-168" y="-128" width="336" height="30" rx="8" fill="#a8713f"/>`) + quem("par1", 540, 1125, 2, t, { pose: "brado", cara: "feliz", fala: 1, olhar: [[0, -0.6], [0.8, 0.6]], roupa: { manto: "#a8407a", turbante: "#e9c0d8", tunica: "#f0dcb0" } }) + P("menino2", 200, 1265, 2.2, t, { pose: "coca", cara: "surpresa", olhar: 0.7, cima: 0.5 }) + P("mulher", 890, 1250, 2.1, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7, cima: 0.4 }) + alas(t, ["homem", "idoso", "homem2", "mulher2"], 1240, 2, { cara: "surpresa", cima: 0.3 }));
  }, { tr: "desliza", som: [[0.2, "batida"]] }),
  V7("b", 18, "busca a própria glória;", (t, d) => casaDentro([540, 760, 1.25], t) + clarao(760, 780, 520, 0.6) + g(850, 830, 1.5, `<ellipse rx="150" ry="205" fill="${OURO}"/><ellipse rx="126" ry="180" fill="#e6eef0"/><path d="M-70 -110 L-20 -150 M-90 -40 L30 -140" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M0 205 V330" stroke="#b5822a" stroke-width="34"/>`) + `<clipPath id="esp7"><ellipse cx="850" cy="830" rx="186" ry="266"/></clipPath><g clip-path="url(#esp7)" opacity=".85">` + quem("par1", 850, 1240, 1.9, t, { dir: -1, pose: "coca", cara: "riso", olhar: 0.4, roupa: { manto: "#a8407a", turbante: "#e9c0d8", tunica: "#f0dcb0" } }) + `</g>` + quem("par1", 330, 1470, 3, t, { pose: [[0, "maos"], [0.5, "coca"]], cara: "riso", olhar: 0.7, roupa: { manto: "#a8407a", turbante: "#e9c0d8", tunica: "#f0dcb0" } }), { som: [[0.6, "risada"]] }),
  V7("b", 18, "mas quem busca a glória", (t, d) => {
    const u = ease(t / d), c = zum(t, d, 1.02, 1.1);
    return galeriaFesta(c, t, "ouro", { semLuz: 1 }) + cam(c, clarao(540, 840, 700, 0.95) + raios(540, 820, 900, t, 26, 0.35) + J(540, 1240, 2.55, t, { pose: "ora", cara: "feliz", olhar: 0, cima: 0.8 }) + alas(t, ["rute", "eli", "mara", "dan"], 1245, 2, { pose: "ora", cima: 0.5 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V7("b", 18, "daquele que o enviou,", (t, d) => {
    const c = [540, lerp(860, 700, ease(t / d)), 1.05];
    return cam(c, ceu("ouro"), 0.08) + nuvens6(t, 980, 9) + clarao(540, 260, 1200, 1) + raios(540, 240, 1500, t, 32, 0.55) + feixe(540, -200, 540, 1300, 130, 420, 0.55) + bando(200 + 300 * (t / d), 700, t, 5, "#fff") + nuvens6(t + 4, 1180, 9, "#ffffff");
  }, { tr: "funde" }),
  V7("b", 18, "esse é verdadeiro,", (t, d) => rostoNoTemplo(t, d, "ouro", { luz: 0.9, j: { pose: "peito", olhar: 0 } }), { tr: "funde" }),
  V7("b", 18, "e nele não há injustiça.", (t, d) => {
    const c = zum(t, d, 1.04, 1.14);
    return atrioFesta(c, t, "ouro") + cam(c, clarao(540, 880, 560, 0.8) + J(560, 1235, 2.4, t, { pose: "abraco", cara: "riso", olhar: [[0, -0.6], [1, 0.4]], cima: -0.3 }) + P("menina", 390, 1265, 2.4, t, { pose: "peito", cara: "riso", olhar: 0.7, cima: 0.5 }) + P("menino2", 760, 1265, 2.35, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7, cima: 0.5 }) + P("idosa", 150, 1245, 2.1, t, { pose: "ora", cara: "riso", olhar: 0.7 }) + quem("curado", 980, 1245, 2.15, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + alas(t, ["homem2", "", "", "mulher2"], 1240, 2, { cara: "riso" }) + quem("eli", 1230, 1240, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + P("mulher", -110, 1240, 2, t, { pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz" }),
  V7("b", 19, "Não foi Moisés quem vos deu a Lei?", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return sinai(c, t, "tarde") + cam(c, clarao(540, 880, 520, 0.8) + moises(540, 1235, 2.6, t, { pose: "mostra", mao: "", cara: "feliz", olhar: [[0, 0], [1, 0.4]] }) + g(540, 940, 1.5, tabuas(1)) + [["idoso", 160, 1], ["mulher", -60, 1], ["homem", -290, 1], ["mulher2", 920, -1], ["homem2", 1140, -1], ["idosa", 1370, -1]].map(([n, x, e], i) => P(n, x, 1265 + (i % 2) * 14, 1.95, t, { dir: e, ajoelha: 1, pose: "ora", cara: i % 2 ? "reza" : "feliz", olhar: 0.7, cima: 0.7, k: i })).join(""));
  }, { tr: "luz", som: [[0.2, "trovao"]] }),
  V7("b", 19, "E, no entanto, nenhum de vós cumpre a Lei.", (t, d) => mestreNoTemplo(t, zum(t, d, 1.04, 1.13), "tarde", { gente: [["ch2", -170, 0], ["ch0", 60, 1], ["ch1", 285, 0], ["ch3", 830, 0], ["mestre", 1050, 1], ["noe", 1280, 0]], p: { cara: "triste", cima: -0.4, olhar: 0.3 }, j: { cara: "serio", pose: "peito", olhar: [[0, -0.6], [1.4, 0.6]] } }), { tr: "funde" }),
  V7("b", 19, "Por que procurais matar-me?”", (t, d) => rostoNoTemplo(t, d, "tarde", { luz: 0.7, j: { pose: [[0, "peito"], [0.6, "maos"]], cara: "triste", olhar: [[0, 0.5], [1, 0]] } }), { som: [[0.3, "sombra"]] }),
  V7("a", 20, "O povo respondeu:", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return galeriaFesta(c, t, "tarde") + cam(c, povo(t, 1100, 1140, 2, 0.9, 1.05, LADOS) + elenco(t, [["moco", 220, 1245, 2.25, { pose: "maos", cara: "surpresa", fala: fala2(t), olhar: 0.6 }], ["mulher2", 500, 1250, 2.25, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.6 }], ["homem2", 790, 1245, 2.25, { pose: "maos", cara: "surpresa", fala: fala2(t, 1), olhar: 0.6 }], ["idoso", 1020, 1250, 2.1, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }], ["mulher", -70, 1245, 2.1, { pose: "queixo", cara: "surpresa", olhar: 0.6 }], ["homem", -310, 1245, 2, { pose: "maos", cara: "surpresa", olhar: 0.6 }], ["mara", 1280, 1245, 2.05, { dir: -1, pose: "peito", cara: "surpresa", olhar: 0.6 }]]));
  }, { tr: "desliza", som: [[0.2, "batida"]], musica: "tenso" }),
  V7("b", 20, "“Estás possuído pelo demônio!", (t, d) => galeriaFesta([540, 740, 1.35], t, "tarde", { semLuz: 1 }) + multiplica("#5a4a78", 0.35) + P("mulher", -200, 1430, 2.7, t, { pose: "boca", cara: "surpresa", olhar: 0.7 }) + P("idoso", 1290, 1430, 2.7, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + quem("moco", 540, 1500, lerp(3.2, 3.45, t / d), t, { pose: "nega", cara: "triste", fala: 1, olhar: 0.6 }), { som: [[0.3, "sombra"]] }),
  V7("b", 20, "Quem é que procura matar-te?”", (t, d) => {
    const c = zum(t, d, 1.05, 1.13);
    return galeriaFesta(c, t, "tarde") + cam(c, elenco(t, [["homem2", 330, 1245, 2.4, { pose: "coca", cara: "surpresa", fala: 1, olhar: [[0, 0.7], [0.8, -0.6]] }], ["mulher2", 700, 1250, 2.35, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["ch1", 985, 1245, 2.2, { pose: "maos", cara: "triste", olhar: 0.7, cima: -0.3 }], ["ch0", 1230, 1240, 2.1, { pose: "peito", cara: "triste", olhar: 0.7, cima: -0.3 }], ["moco", 40, 1245, 2.15, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["mara", -210, 1240, 2.05, { pose: "maos", cara: "surpresa", olhar: 0.7 }]]));
  }),
  V7("a", 21, "Jesus lhes respondeu:", (t, d) => mestreNoTemplo(t, zum(t, d, 1.1, 1.2), "ouro", { p: { cara: "surpresa" }, j: { pose: [[0, "maos"], [0.4, "oferece"]], fala: [[0, 0], [0.4, 1]], olhar: [[0, 0], [0.5, 0.5]] } }), { tr: "funde", musica: "sereno" }),
  V7("b", 21, "“Fiz uma só obra,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.5) / 0.6);
    return atrio(c, t, "ouro") + cam(c, `<path d="M-800 1130 H1900 V1190 H-800Z" fill="#5fc0ea"/>` + reflexos(t, 1138, 1182, 14, 0.7) + `<path d="M-800 1186 H1900 V1214 H-800Z" fill="#e6d3a2"/>` + clarao(620, 1000, 520 * u, 0.95) + J(330, 1245, 2.45, t, { pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.4 }) + quem("curado", 740, 1250, 2.35, t, { dir: -1, ajoelha: [[0.3, 1], [1, 0]], pose: [[0, "maos"], [0.9, "alegria"]], cara: [[0, "triste"], [0.8, "riso"]], olhar: 0.7, cima: 0.5 }) + g(990, 1255, 1.15, esteira7) + alas(t, ["homem2", "idosa", "mulher", "idoso"], 1250, 2, { cara: "surpresa" })) + faiscas(640, 900, t, 0.7, 20, 420);
  }, { tr: "luz", som: [[0.6, "coro"]] }),
  V7("b", 21, "e todos vós estais admirados por isso.", (t, d) => {
    const c = chaves(t, [[0, 430, 800, 1.05], [d, 650, 800, 1.05]]);
    return atrioFesta(c, t, "ouro") + cam(c, elenco(t, [["ch3", -300, 1235, 2, { pose: "queixo" }], ["idosa", -90, 1245, 2.05, { pose: "ora" }], ["homem2", 150, 1240, 2.2, { pose: "coca" }], ["ch0", 400, 1245, 2.2, { pose: "maos" }], ["mulher2", 660, 1240, 2.2, { dir: -1, pose: "peito" }], ["ch1", 910, 1245, 2.2, { dir: -1, pose: "queixo" }], ["dan", 1150, 1240, 2.05, { dir: -1, pose: "maos" }], ["mulher", 1370, 1240, 2, { dir: -1, pose: "peito" }]].map((q) => [...q.slice(0, 4), { cara: "surpresa", olhar: 0.6, ...q[4] }])));
  }, { tr: "funde" }),
  V7("b", 22, "Entretanto, porque Moisés vos ordenou a circuncisão", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return acampamento(c, t, "tarde") + cam(c, clarao(330, 860, 460, 0.7) + moises(300, 1240, 2.5, t, { pose: "cajado", cara: "feliz", fala: 1, olhar: 0.7 }) + P("mulher", 730, 1245, 2.25, t, { dir: -1, pose: "carrega", colo: { acordado: 1, manta: "#dfeaf2" }, cara: "feliz", olhar: 0.6, cima: -0.2 }) + P("homem", 980, 1240, 2.25, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7 }) + alas(t, ["idoso", "homem2", "mulher2", "idosa"], 1240, 1.95, { cara: "feliz" }));
  }, { tr: "luz" }),
  V7("b", 22, "(embora ela não venha de Moisés,", (t, d) => mestreNoTemplo(t, zum(t, d, 1.05, 1.12), "ouro", { j: { pose: "fala7", olhar: [[0, -0.5], [0.9, 0.5]] } }), { tr: "funde" }),
  V7("b", 22, "mas dos patriarcas),", (t, d) => {
    const c = [540, 780, lerp(1.06, 1, t / d)];
    return ermo(c, t, "noite") + cam(c, estrelas(t + 3, 90, 760, 4), 0.1) + cam(c, tenda(930, 1140, 2.3, "#a8553a", "#8a4430") + clarao(400, 860, 480, 0.6) + quem("abraao", 360, 1240, 2.5, t, { pose: "carrega", colo: { acordado: 1, manta: "#ffe3a3" }, cara: "riso", olhar: 0.4, cima: 0.4 }) + P("idosa", 680, 1245, 2.2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + g(60, 1250, 1.3, ovelha(t)) + g(-240, 1250, 1.2, ovelha(t, 2)));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V7("b", 22, "vós circuncidais um homem até no sábado.", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return casaDentro(c, t, { noite: 1 }) + cam(c, clarao(540, 900, 620, 0.75) + quem("sacer", 300, 1240, 2.35, t, { pose: "carrega", colo: { acordado: 1, manta: "#ffffff" }, cara: "feliz", olhar: 0.2, cima: -0.3 }) + P("mulher", 640, 1245, 2.2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + P("homem", 890, 1240, 2.25, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + `<rect x="-420" y="1130" width="300" height="24" rx="8" fill="#a56d3f"/><path d="M-390 1150 V1290 M-150 1150 V1290" stroke="#6b4426" stroke-width="24"/>` + g(-330, 1128, 1.1, vela(t)) + g(-210, 1128, 1.1, vela(t + 2)) + P("idoso", 40, 1250, 2.05, t, { pose: "ora", cara: "reza" }) + P("idosa", 1160, 1245, 2.05, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }) + P("menina", 1360, 1262, 2.1, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }));
  }, { tr: "funde" }),
  V7("b", 23, "Se um homem é circuncidado no sábado", (t, d) => casaDentro([540, 740, 1.35], t, { noite: 1 }) + clarao(540, 840, 700, 0.75) + g(-170, 900, 2, vela(t)) + g(-60, 900, 2, vela(t + 2)) + `<rect x="-400" y="900" width="480" height="40" rx="10" fill="#a56d3f"/>` + P("homem", 1240, 1430, 2.8, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7, cima: -0.2 }) + P("mulher", 540, 1490, lerp(3.2, 3.4, t / d), t, { pose: "carrega", colo: { acordado: 1, manta: "#dfeaf2" }, cara: "feliz", olhar: [[0, 0.2], [1.2, -0.2]], cima: -0.5 })),
  V7("b", 23, "para que não se viole a Lei de Moisés,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return galeriaFesta(c, t, "ouro", { semLuz: 1 }) + cam(c, clarao(540, 820, 620, 0.8) + raios(540, 800, 700, t, 22, 0.25) + g(540, 860 + S(t * 1.6) * 6, 3, tabuas(1)) + `<rect x="330" y="1030" width="420" height="36" rx="8" fill="#e8d3ac"/><path d="M380 1064 H700 L670 1260 H410Z" fill="#d3b98c"/>` + quem("ch0", 130, 1250, 2.2, t, { pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.3 }) + quem("ch2", 950, 1250, 2.2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.7, cima: 0.3 }) + alas(t, ["mestre", "eli", "ch1", "ch3"], 1245, 2, { pose: "ora" }));
  }, { tr: "luz" }),
  V7("b", 23, "por que vos indignais contra mim,", (t, d) => rostoNoTemplo(t, d, "tarde", { j: { pose: "oferece", cara: "triste", olhar: [[0, -0.5], [0.8, 0.5]] } }), { tr: "funde" }),
  V7("b", 23, "porque curei um homem por inteiro no sábado?", (t, d) => {
    const c = vai(t, d, 470, 610, 1.06), u = t / d;
    return ruaDaFesta(c, t, "ouro") + cam(c, clarao(lerp(420, 640, u), 900, 460, 0.7) + quem("curado", lerp(400, 640, u), 1240 - Math.abs(S(t * 5)) * 30, 2.45, t, { anda: "corre", pose: "leva7", cara: "riso", olhar: 0.4, cima: 0.4, mao: g(6, -10, 1, esteira7, -10) }) + P("menino", lerp(110, 330, u), 1262, 2.2, t, { anda: "corre", pose: "alegria", cara: "riso", olhar: 0.7 }) + P("mulher2", 1000, 1245, 2.1, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + P("idoso", 1220, 1240, 2.05, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + P("mulher", -160, 1240, 2, t, { pose: "acena", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.2, "passos"], [0.8, "risada"]] }),
  V7("b", 24, "Não julgueis pela aparência,", (t, d) => {
    const c = zum(t, d, 1.03, 1.1);
    return vila(c, t, "tarde") + cam(c, P("homem2", 540, 1262, 2.3, t, { ajoelha: 1, pose: "recebe", cara: "triste", olhar: 0.3, cima: 0.5, roupa: { tunica: "#a59a88", manto: "#7f7466", faixa: "#5a5046" } }) + quem("ch1", 200, 1240, 2.3, t, { dir: -1, pose: "cruzados", cara: "triste", olhar: -0.4, cima: 0.2 }) + quem("ch0", 890, 1240, 2.3, t, { dir: 1, pose: "nega", cara: "triste", olhar: -0.4, cima: 0.2 }) + alas(t, ["homem", "mulher", "mara", "eli"], 1240, 2, { cara: "surpresa" }));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V7("b", 24, "mas julgai segundo a reta justiça.”", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return vila(c, t, "ouro") + cam(c, clarao(520, 900, 560, 0.85) + J(330, 1240, 2.45, t, { pose: "oferece", cara: "feliz", fala: 1, olhar: 0.7, cima: -0.2 }) + P("homem2", 690, 1245, 2.3, t, { dir: -1, ajoelha: [[0.4, 1], [1.2, 0]], pose: "recebe", cara: [[0, "surpresa"], [0.9, "riso"]], olhar: 0.7, cima: 0.4, roupa: { tunica: "#a59a88", manto: "#7f7466", faixa: "#5a5046" } }) + quem("ch0", 990, 1240, 2.15, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }) + quem("rute", 60, 1245, 2.1, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + alas(t, ["dan", "", "", "eli"], 1240, 2) + quem("ch1", 1220, 1240, 2.05, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }) + P("mulher", -160, 1240, 2, t, { pose: "ora", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
];
