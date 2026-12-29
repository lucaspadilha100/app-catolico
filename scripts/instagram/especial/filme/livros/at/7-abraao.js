// inclui: 7-antigo.js
const viagem7 = (t, x, o = {}) => quem("abraao", x, 1240, 2.1, t, { anda: "anda", pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: "feliz", olhar: 0.6, cima: 0.2, ...o }) + g(x - 270, 1245, 1.5, jumento(t, 1)) + quem("sara", x - 285, 1078, 1.45, t, { pose: "seguraM", olhar: 0.5, ajoelha: 1, voa: 1 }) + g(x - 545, 1245, 1.25, ovelha(t * 1.6, 1)) + g(x - 700, 1250, 1.2, ovelha(t * 1.6, 2)) + quem("moco", x - 880, 1235, 1.9, t, { anda: "anda", cara: "feliz", olhar: 0.5 });
const planos = [
  A7("2b1", "O Deus da glória apareceu a nosso pai Abraão", (t, d) => {
    const u = ease(t / 1.1), c = zum(t, d, 1.02, 1.1, 540, 800);
    return noite7(c, t) + luz7(t, 540, 0.4 + 0.6 * u, u) + cam(c, clarao(540, 1000, 480 * u, 0.7) + quem("abraao", 540, 1245, 2.4, t, { ajoelha: [[0.8, 0], [1.4, 1]], pose: [[0, "peito"], [0.8, "abre"]], cara: [[0, "surpresa"], [1.5, "riso"]], cima: [[0, 0], [0.6, 1]] }) + g(150, 1250, 1.4, ovelha(t)) + g(960, 1250, 1.4, ovelha(t, 2)));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "vento"], [0.6, "coro"]] }),
  A7("2b2", "quando ele estava na Mesopotâmia,", cenaM(babiloniaDia, [1.1, 1.02], (t, d) => E(t, [["abraao", 340, 1245, 2.3, { pose: "queixo", olhar: 0.6, cima: 0.4 }], ["sara", 720, 1245, 2.15, { dir: -1, pose: "maos", olhar: 0.6 }], ["mercador", -200, 1235, 2, { pose: "oferece" }], ["menina", 1250, 1245, 2, { dir: -1 }]]) + g(lerp(980, 900, t / d), 1255, 1.2, ovelha(t))), { tr: "funde", som: [[0.3, "agua"]] }),
  A7("2b3", "antes de ir morar em Harã,", (t, d) => {
    const u = t / d, c = [lerp(480, 600, u), 780, 1.03];
    return ermo(c, t, "ouro") + cam(c, viagem7(t, lerp(620, 860, u)));
  }, { som: [[0.1, "passos"], [1, "vento"]] }),

  A7("3a1", "e lhe disse:", (t, d) => {
    const c = zum(t, d, 1, 1.05);
    return noite7(c, t) + luz7(t) + quem("abraao", 540, 1520, 3.7, t, { pose: "peito", cara: "surpresa", cima: 0.8, olhar: [[0, -0.3], [0.7, 0.2]] });
  }, { tr: "luz", som: [[0.1, "vento"]] }),
  A7("3a2", "‘Sai da tua terra", (t, d) => {
    const u = ease(t / d), c = [540, 780, lerp(1.12, 1, u)];
    return babiloniaDia(c, t) + luz7(t, 1000, 0.8, 0.7) + cam(c, quem("abraao", lerp(420, 640, u), 1245, 2.2, t, { anda: "anda", pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: "serio", olhar: [[0, -0.8], [1.1, 0.8]] }) + quem("moco", 140, 1235, 2, t, { pose: "acena", cara: "triste", olhar: 0.7 }) + quem("idosa", -160, 1235, 1.9, t, { pose: "acena", cara: "triste", olhar: 0.7 }));
  }, { som: [[0.2, "passos"]] }),
  A7("3a3", "e deixa os teus parentes,", cenaM((c, t) => aldeia7(c, t, "tarde"), [1.02, 1.12, 540, 860], (t) => clarao(540, 900, 480, 0.6) + E(t, [["abraao", 430, 1245, 2.3, { pose: "abracaL", cara: "triste", olhar: 0.6 }], ["idoso", 650, 1245, 2.2, { dir: -1, pose: "abraco", cara: "triste", olhar: 0.6 }], ["mulher", 900, 1240, 2, { dir: -1, pose: "ora", cara: "triste", olhar: 0.7 }], ["menino", 190, 1255, 2.2, { pose: "maos", cara: "triste", olhar: 0.7, cima: 0.4 }], ["homem", 1240, 1235, 1.95, { dir: -1, pose: "peito", cara: "triste" }], ["sara", -60, 1240, 2, { pose: "acena", olhar: 0.7 }]])), { tr: "funde" }),
  A7("3a4", "e vai para a terra que eu te mostrar.’", (t, d) => {
    const u = ease(t / (d * 0.8)), c = zum(t, d, 1.08, 1);
    return ermo(c, t, "madrugada") + clarao(570, 860, 700 * u, 0.9) + raios(570, 900, 900 * u, t, 24, 0.5) + cam(c, caminhoDeLuz(t, u) + E(t, [["abraao", 310, 1260, 2.2, { pose: [[0, "peito"], [0.8, "aponta"]], cara: "riso", olhar: 0.7, cima: 0.3 }], ["sara", 90, 1250, 2.05, { pose: "maos", cara: "riso", olhar: 0.7 }]]) + g(890, 1255, 1.3, ovelha(t))) + bando(200 + t * 180, 430, t, 5, "#fff");
  }, { tr: "luz", som: [[0.3, "coro"]] }),

  A7("4a1", "Então Abraão saiu da terra dos caldeus", (t, d) => {
    const u = t / d, c = [lerp(440, 640, u), 780, 1.02];
    return babilonia(c, t, "tarde", { semRio: 1 }) + cam(c, viagem7(t, lerp(560, 900, u)) + poeirao(300, 1230, t, 0.4, 9, 1));
  }, { tr: "funde", musica: "caminho", som: [[0.1, "passos"], [1.2, "passos"]] }),
  A7("4a2", "e foi morar em Harã.", (t, d) => {
    const c = zum(t, d, 1, 1.06), u = pop(t, 0.2, 0.7);
    return ermo(c, t, "ouro") + cam(c, tenda(760, 1140, 2 * u) + tenda(-160, 1130, 1.6) + tenda(1330, 1130, 1.7, "#d3b08a") + E(t, [["abraao", 330, 1245, 2.2, { pose: [[0, "puxa"], [0.9, "ombrinhos"]], cara: "riso", olhar: 0.5 }], ["sara", 930, 1250, 2.05, { dir: -1, pose: "maos", olhar: 0.5 }]]) + g(560, 1250, 1.3, cabra(t, 1, { come: 1 })));
  }, { som: [[0.3, "porta"], [0.9, "risada"]] }),
  A7("4b1", "Depois que o pai dele morreu,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860);
    return ermo(c, t, "tarde") + cam(c, vezes(9, (i) => g(410 + (i % 5) * 66 + (i > 4 ? 33 : 0), 1176 - (i > 4 ? 26 : 0), 0.26, pedra())) + vezes(5, (i) => g(400 + i * 80, 1240, 0.9, flor(t, i, ["#fff", "#fff1a0", "#b9a2ff"][i % 3]))) + E(t, [["abraao", 230, 1250, 2.25, { pose: "peito", cara: "triste", olhar: 0.7, cima: -0.4, inclina: 10 }], ["sara", 870, 1250, 2.1, { dir: -1, pose: "ora", cara: "reza" }], ["moco", 1180, 1240, 2, { dir: -1, pose: "peito", cara: "triste" }]])) + clarao(540, 1050, 340, 0.5);
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  A7("4b2", "Deus o trouxe de lá para esta terra,", (t, d) => {
    const u = t / d, c = [lerp(480, 620, u), 780, 1.02], x = lerp(560, 860, u);
    return jordao(c, t, "ouro") + clarao(1000, 420, 620, 0.9) + feixe(1000, -200, x + 100, 1290, 90, 320, 0.5) + cam(c, viagem7(t, x, { cara: "riso" }));
  }, { tr: "funde", som: [[0.2, "agua"], [0.8, "passos"]] }),

  A7("5a1", "Deus não deu a Abraão nenhuma propriedade nesta terra,", cenaM((c, t) => serra(c, t, "dia", { semVila: 1 }), [1.1, 1], (t) => E(t, [["abraao", 540, 1245, 2.4, { pose: [[0, "aponta"], [0.9, "ombrinhos"]], cara: [[0, "feliz"], [0.9, "serio"]], olhar: [[0, 0.7], [0.9, 0]] }]]) + g(180, 1250, 1.4, cabra(t, 1, { come: 1 })) + g(930, 1250, 1.4, ovelha(t)) + g(-240, 1240, 1.3, ovelha(t, 1)) + g(1290, 1240, 1.3, ovelha(t, 4))), { tr: "funde", som: [[0.5, "vento"]] }),
  A7("5a2", "nem mesmo o espaço de um pé.", (t, d) => {
    const u = ease((t - 0.3) / 0.7), c = zum(t, d, 1, 1.1, 540, 900);
    return cam(c, ceu("dia"), 0.1) + cam(c, `<path d="M-1200 760 Q540 700 2300 760 V2600 H-1200Z" fill="#dcb67c"/>${vezes(40, (i) => `<ellipse cx="${n1(-480 + sem(i) * 2040)}" cy="${n1(800 + sem(i + 50) * 600)}" rx="${n1(6 + sem(i + 9) * 16)}" ry="${n1(3 + sem(i + 4) * 5)}" fill="${i % 3 ? "#c39a62" : "#eecf9a"}"/>`)}<path d="M250 -200 L330 ${n1(760)} Q540 820 750 760 L830 -200Z" fill="#f0dcb0"/><path d="M250 -200 L330 760 Q400 790 470 792 L450 -200Z" fill="#3f8272"/><path d="M330 742 Q540 800 750 742" stroke="#8a5a2e" stroke-width="16" fill="none"/>` + [-1, 1].map((l) => g(540 + l * 110, 850 - (l > 0 ? 90 * S(PI * u) : 0), 1.5, `<ellipse rx="66" ry="96" cy="20" fill="#7a4f2c"/><path d="M-46 -40 Q0 -70 46 -40 L52 40 Q0 70 -52 40Z" fill="${PELE[1]}"/><path d="M-58 -4 Q0 26 58 -4" stroke="#8a5a34" stroke-width="16" fill="none"/>${[-34, -14, 6, 24, 40].map((q, i) => `<circle cx="${q}" cy="${[84, 90, 90, 84, 74][i]}" r="${[15, 12, 12, 11, 10][i]}" fill="${PELE[1]}"/>`).join("")}`)).join("") + g(lerp(1300, 860, u), 1000, 1, `<ellipse rx="60" ry="44" cy="-30" fill="#8aa05a"/><path d="M-60 -20 H60" stroke="#6b7f42" stroke-width="10"/><circle cx="-76" cy="-26" r="22" fill="#a9bd78"/><circle cx="-84" cy="-32" r="5" fill="${TINTA}"/><path d="M-34 4 v16 M34 4 v16" stroke="#a9bd78" stroke-width="18" stroke-linecap="round"/>`));
  }, { som: [[0.3, "passos"]] }),
  A7("5b1", "Mas prometeu que daria a terra a ele", (t, d) => {
    const c = zum(t, d, 1, 1.06), u = ease(t / (d * 0.8));
    return noite7(c, t) + cam(c, clarao(540, 560, 700, 0.5), 0.2) + vezes(26, (i) => estrelinha(60 + (i * 173) % 980, 250 + ((i * 97) % 380), 1.5 * pop(t, i * 0.06), t * 40 + i * 20)) + cam(c, quem("abraao", 540, 1245, 2.4, t, { pose: [[0, "peito"], [0.6, "abre"]], cara: "riso", cima: 0.9, olhar: S(t) * 0.5 }) + tenda(-160, 1130, 1.7) + tenda(1280, 1130, 1.6, "#d3b08a"));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  A7("5b2", "e aos seus descendentes,", (t, d) => {
    const c = zum(t, d, 1.05, 1), nomes = ["isaac", "jaco", 1, 3, "juda", "hebA", "hebD", "hebB", "menina2", "hebC"];
    return noite7(c, t) + cam(c, clarao(540, 900, 700, 0.6)) + op(0.92, cam(c, fila7(t, [0, 2, 4, 5, 6, 7, 8, 9, 3, 1, 0, 2, 5], -420, 160, 1080, 1.35, (i) => ({ dir: i < 6 ? 1 : -1, cara: "feliz" })) + fila7(t, nomes, -300, 185, 1190, 1.7, (i) => ({ dir: i < 5 ? 1 : -1, cara: i % 2 ? "riso" : "feliz", pose: ["peito", "maos", "alegria"][i % 3] })))) + multiplica("#3a4590", 0.35) + cam(c, quem("abraao", 540, 1300, 2.2, t, { pose: "abre", cara: "riso", cima: 0.4, olhar: S(t * 1.3) * 0.7 })) + estrelas(t, 60, 700);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  A7("5b3", "quando Abraão ainda não tinha nenhum filho.", cenaM((c, t) => casaDentro(c, t, { noite: 1 }), [1.02, 1.1, 540, 860], (t) => clarao(540, 960, 460, 0.6) + g(545, 1240, 1.45, `<path d="M-120 -4 Q0 56 120 -4" stroke="#6b4426" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-124 -120 H124 L102 -4 Q0 22 -102 -4Z" fill="#a56d3f"/><path d="M-124 -120 H124 L120 -98 H-120Z" fill="#c48a55"/><path d="M-100 -118 Q0 -150 100 -118Z" fill="#fff6e0"/>`, S(t * 2) * 3) + E(t, [["abraao", 230, 1245, 2.25, { pose: "peito", cara: "triste", olhar: 0.7, cima: -0.4 }], ["sara", 860, 1245, 2.15, { dir: -1, pose: "ora", cara: "triste", olhar: 0.7, cima: -0.4 }]])), { tr: "funde" }),

  A7("6a1", "Deus lhe disse: ‘Os teus descendentes", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 760);
    return noite7(c, t) + luz7(t, 740) + quem("abraao", 360, 1440, 3.3, t, { pose: "queixo", cara: "serio", cima: 0.6, olhar: 0.7 }) + cam(c, vezes(14, (i) => estrelinha(660 + sem(i) * 330, 640 + sem(i + 9) * 420, (1.2 + sem(i + 3)) * pop(t, 0.2 + i * 0.07), t * 30 + i * 25)));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  A7("6a2", "vão viver como estrangeiros na terra dos outros.", (t, d) => {
    const u = t / d, c = [lerp(460, 600, u), 780, 1.02], x = lerp(180, 420, u);
    return egitoM(c, t, "tarde") + cam(c, E(t, [["hebC", x - 520, 1240, 1.95, { anda: "anda", cara: "triste", olhar: 0.6 }], ["menina2", x - 330, 1255, 2, { anda: "anda", cara: "triste", olhar: 0.6 }], ["hebD", x - 150, 1240, 2.1, { anda: "anda", cara: "triste", olhar: 0.7 }], ["hebA", x + 90, 1245, 2.2, { anda: "anda", pose: "bastaoL", mao: g(0, 26, 0.8, cajado2), cara: "serio", olhar: 0.7 }], ["egipcio", 880, 1240, 2.1, { dir: -1, pose: "cruzados", cara: "serio", olhar: 0.7 }], ["egipcio2", 1230, 1240, 2, { dir: -1, pose: "cochicha", olhar: 0.6 }]]) + g(x + 40, 1130, 0.9, trouxa()));
  }, { tr: "funde", musica: "tenso", som: [[0.1, "passos"], [1.1, "passos"]] }),
  A7("6b1", "Ali serão feitos escravos", (t, d) => {
    const u = t / d, c = zum(t, d, 1.02, 1.08), x = lerp(120, 330, u);
    return olaria(c, t, "tarde") + cam(c, comCarga("hebA", x, 1245, 2.05, t, { k: 1, olhar: 0.4, cima: -0.4 }) + comCarga("hebE", x + 330, 1260, 2.05, t, { k: 3, olhar: 0.4, cima: -0.4 }) + comCarga("hebB", x - 330, 1250, 2, t, { k: 5, olhar: 0.4, cima: -0.4 }) + quem("egipcio", 960, 1240, 2.15, t, { dir: -1, pose: "um", cara: "bravo", fala: 1, olhar: 0.7 }));
  }, { som: [[0.1, "passos"], [0.9, "batida"]] }),
  A7("6b2", "e maltratados", (t, d) => {
    const c = zum(t, d, 1.06, 1.16, 500, 900);
    return olaria(c, t, "tarde") + multiplica("#7a5a7a", 0.3) + cam(c, tijolos7(620, 1255, 3) + E(t, [["hebC", 380, 1255, 2.3, { ajoelha: [[0.2, 0], [0.7, 1]], pose: "joelhos7", cara: "triste", lagrima: 1, olhar: 0.3, cima: -0.5 }], ["hebD", 150, 1250, 2.1, { pose: "toma", cara: "triste", olhar: 0.7, cima: -0.3 }]]) + sombraDe(quem("egipcio", 960, 1250, 2.9, t, { dir: -1, pose: "aponta" }), 0.5, "#3a2430"));
  }, { tr: "funde", som: [[0.2, "sombra"]] }),
  A7("6b3", "durante quatrocentos anos.", (t, d) => {
    const u = t / d, c = [540, 780, 1], dia = Math.floor(t * 1.5) % 2 === 0;
    return egitoM(c, t, dia ? "tarde" : "noite") + (dia ? "" : estrelas(t, 90, 800)) + sombraDe(cam(c, comCarga("hebA", lerp(-100, 300, u), 1230, 1.7, t, { k: 1 }) + comCarga("hebE", lerp(220, 620, u), 1230, 1.7, t, { k: 3 }) + comCarga("hebB", lerp(540, 940, u), 1230, 1.7, t, { k: 5 }) + comCarga("hebA", lerp(860, 1260, u), 1230, 1.7, t, { k: 7 }) + comCarga("hebE", lerp(-420, -20, u), 1230, 1.7, t, { k: 9 })), 0.92, "#3a2430");
  }, { tr: "funde", som: [[0.3, "vento"]] }),

  A7("7a1", "Mas eu julgarei o povo", (t, d) => {
    const c = [540 + S(t * 40) * 4 * cl(1 - Math.abs(t - 1)), 780, lerp(1, 1.06, t / d)];
    return salaoFarao(c, t, { escuro: 1 }) + cam(c, g(540, 1120, 1.6, trono)) + luz7(t, 540, ease(t / 0.7), 0.9) + cam(c, E(t, [["farao2", 250, 1245, 2.3, { pose: [[0, "cruzados"], [0.7, "nosOlhos"]], cara: [[0, "serio"], [0.6, "surpresa"]], olhar: 0.5, cima: 0.7 }], ["egipcio", 880, 1245, 2.1, { dir: -1, pose: [[0, "maos"], [0.7, "esconde"]], cara: "surpresa", cima: 0.7 }]]));
  }, { tr: "luz", som: [[0.3, "trovao"]] }),
  A7("7a2", "que os fizer escravos’, disse o Senhor.", (t, d) => {
    const c = zum(t, d, 1.05, 1.12, 540, 860), cai = ease((t - 0.5) / 0.5);
    return olaria(c, t, "madrugada") + luz7(t, 540, 0.9, 0.8) + cam(c, E(t, [["hebA", 330, 1250, 2.2, { pose: [[0, "carga7"], [0.7, "abre"]], cara: [[0, "triste"], [0.9, "surpresa"]], cima: 0.8 }], ["hebD", 700, 1250, 2.15, { dir: -1, pose: "ora", cara: "surpresa", cima: 0.8 }]]) + g(lerp(330, 480, cai), lerp(560, 1240, cai * cai), 2, tijolo7, cai * 80));
  }, { som: [[0.9, "porta"]] }),
  A7("7a3", "‘Depois disso", (t, d) => noite7([540, 780, 1], t) + luz7(t, 540, lerp(0.9, 1.15, t / d)) + poeira(t, 24) + cam([540, 780, 1], quem("abraao", 540, 1250, 1.7, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.3 })), { tr: "funde", som: [[0.1, "coro"]] }),
  A7("7b1", "eles sairão de lá", (t, d) => {
    const u = t / d, c = [lerp(460, 620, u), 780, 1.02], x = lerp(-80, 260, u);
    return egitoM(c, t, "madrugada") + clarao(1100, 700, 700, 0.9) + cam(c, fila7(t, ["hebC", "menina2", "hebD", "hebE", "menino", "hebA", "hebF", "hebB"], x - 560, 190, 1230, 2, (i) => ({ anda: "anda", cara: "riso", olhar: 0.7, pose: i % 3 === 1 ? "alegria" : undefined })) + g(x + 1020, 1250, 1.3, cabra(t, 1, { anda: 1 })));
  }, { tr: "luz", musica: "caminho", som: [[0.1, "passos"], [0.8, "passos"]] }),
  A7("7b2", "e me adorarão neste lugar.’", (t, d) => {
    const c = zum(t, d, 1, 1.07);
    return serra(c, t, "ouro", { semVila: 1 }) + luz7(t, 540, 1, 0.8) + cam(c, g(540, 1180, 1.15, altar7()) + fumo(540, 900, t, 420, 0.6) + fila7(t, ["hebD", "hebA", "menina2", "menino", "hebB", "hebF"], 30, 204, 1290, 1.85, (i, n, x) => ({ dir: x < 540 ? 1 : -1, ajoelha: 1, pose: i % 2 ? "ora" : "bencao", cara: i % 2 ? "reza" : "riso", cima: 0.6 })) + fila7(t, ["hebC", "hebE"], -330, 170, 1270, 1.85, () => ({ ajoelha: 1, pose: "ora", cara: "reza" })) + fila7(t, ["idosa", "homem"], 1240, 170, 1270, 1.85, () => ({ dir: -1, ajoelha: 1, pose: "ora", cara: "reza" })));
  }, { tr: "funde", som: [[0.3, "coro"]] }),

  A7("8a1", "Então Deus fez com Abraão a aliança da circuncisão.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800), u = ease(t / (d * 0.7));
    return noite7(c, t) + luz7(t, 540, 1, 0.8) + cam(c, `<path d="M-40 1130 A580 640 0 0 1 1120 1130" pathLength="100" stroke-dasharray="${n1(100 * u)} 100" stroke="#ffe9a8" stroke-width="22" fill="none" stroke-linecap="round" opacity=".9"/><path d="M-40 1130 A580 640 0 0 1 1120 1130" pathLength="100" stroke-dasharray="${n1(100 * u)} 100" stroke="${OURO}" stroke-width="60" fill="none" stroke-linecap="round" opacity=".25"/>` + quem("abraao", 540, 1250, 2.4, t, { ajoelha: 1, pose: [[0, "peito"], [0.8, "bencao"]], cara: "riso", cima: 0.8 }));
  }, { tr: "luz", musica: "sereno", som: [[0.2, "coro"]] }),
  A7("8b1", "Assim, Abraão foi pai de Isaac", cenaM((c, t) => acampamento(c, t, "dia"), [1.1, 1.02], (t) => clarao(520, 900, 480, 0.8) + E(t, [["abraao", 330, 1245, 2.35, { pose: "abre", cara: "riso", olhar: 0.6 }]]) + comBebe("sara", 730, 1245, 2.3, t, { acordado: 1, manta: "#e8d3b0", cabelo: "#5a3a1f" }, { dir: -1 }) + g(80, 1250, 1.2, ovelha(t)) + g(1180, 1240, 1.2, ovelha(t, 2)), (t) => placa("Isaac", t, 0.32)), { tr: "funde", som: [[0.2, "passaros"], [0.9, "risada"]] }),
  A7("8b2", "e o circuncidou no oitavo dia.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09, 540, 860);
    return casaDentro(c, t) + cam(c, clarao(540, 900, 520, 0.7) + comBebe("abraao", 430, 1245, 2.3, t, { acordado: 0, manta: "#fffaf0", cabelo: "#5a3a1f" }, { cara: "feliz" }) + E(t, [["sara", 760, 1245, 2.15, { dir: -1, pose: "ora", cara: "reza" }], ["idoso", 90, 1240, 2, { pose: "bencao", cara: "feliz", olhar: 0.7, roupa: { calvo: 0, turbante: "#f3ead2" } }], ["moco", 1060, 1240, 2, { dir: -1, pose: "maos", olhar: 0.7 }]]) + vezes(8, (i) => g(225 + i * 90, 400, 0.7 * pop(t, 0.15 + i * 0.13, 0.35), `<circle r="44" fill="#ffe9a8" stroke="#c98f2e" stroke-width="8"/>${vezes(8, (j) => `<path d="M0 -56 V-70" stroke="#c98f2e" stroke-width="8" stroke-linecap="round" transform="rotate(${j * 45})"/>`)}`)));
  }, { tr: "funde" }),
  A7("8c1", "Isaac foi pai de Jacó,", cenaM((c, t) => colinas(c, t, "ouro"), [1.02, 1.09], (t) => g(850, 1235, 1.35, pocoM(t)) + E(t, [["isaac", 270, 1245, 2.35, { pose: "afaga", cara: "riso", olhar: 0.6, cima: -0.3 }]]) + filho("jaco", 560, 1255, 2.25, t, { dir: -1, pose: "alegria", olhar: 0.6 }) + [-120, 1200, 1350].map((x, i) => g(x, 1245, 1.2, ovelha(t, i))).join(""), (t) => placa("Jacó", t, 0.2)), { som: [[0.2, "risada"]] }),
  A7("8c2", "e Jacó foi pai dos doze patriarcas.", (t, d) => {
    const c = zum(t, d, 1.08, 1.0), xs = DEITADO ? [-290, -110, 70, 1010, 1190, 1370] : [120, 290, 450, 630, 790, 960], ys = DEITADO ? [-200, -10, 1090, 1280] : [90, 250, 830, 990];
    return serra(c, t, "dia", { semVila: 1 }) + cam(c, xs.map((x, i) => irmao7(i, x, 1090 + salto(t, 0.2 + i * 0.16, 40), 1.45, t, { dir: x < 540 ? 1 : -1, cara: "riso", olhar: 0.4, pose: ["peito", "alegria", "maos", "acena"][i % 4] })).join("") + E(t, [["jaco", 470, 1165, 1.95, { pose: "abre", cara: "riso", olhar: 0.4 }]]) + ys.map((x, i) => irmao7(i + 6, x, 1235, 1.55, t, { dir: x < 540 ? 1 : -1, cara: "riso", olhar: 0.4, pose: ["maos", "peito", "acena", "alegria"][i] })).join("") + quem("joseE", 640, 1250, 1.75, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.3 }) + P("menino", 410, 1285, 1.6, t, { pose: "acena", cara: "riso", k: 6, roupa: { tunica: "#e8b9c0", manto: "#e8b9c0", faixa: "#8a4a5a", pele: 1 } }));
  }, { som: [[0.2, "passos"], [0.8, "risada"]] }),
];
