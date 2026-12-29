// inclui: 2-pecas.js
const listaRolo = (h) => `<path d="M-120 0 H120 V${n1(h)} H-120Z" fill="#f8ecc9"/>${vezes(14, (i) => (40 + i * 46 < h ? `<path d="M-92 ${36 + i * 46} H${92 - (i % 3) * 38}" stroke="#7d5a38" stroke-width="10" stroke-linecap="round"/>` : ""))}<rect x="-138" y="-20" width="276" height="34" rx="16" fill="#c9a062"/><rect x="-134" y="${n1(h - 14)}" width="268" height="32" rx="16" fill="#c9a062"/>`;
const mesaLista = (t, x, y, s, quemEscreve, o = {}) => quemEscreve + g(x, y, s, mesa(250, `<path d="M-120 -40 H70 V-22 H-120Z" fill="#f8ecc9"/><path d="M-104 -34 H50 M-104 -27 H30" stroke="#7d5a38" stroke-width="4"/>` + g(-10 + S(t * 9) * 26, -52, 0.6, pena, S(t * 9) * 8) + g(130, -30, 0.7, rolinho()) + g(170, -30, 0.6, rolinho("#b5432f"))));
const hospedaria = (t, n = 1) => `<path d="M-330 0 V-560 H330 V0Z" fill="#8a7fa8"/><path d="M-360 -560 H360 V-600 H-360Z" fill="#5a4a3a"/>${[[-200, -420], [0, -420], [200, -420], [-220, -190], [220, -190]].map(([x, y], i) => `<path d="M${x - 62} ${y + 70} V${y - 20} Q${x} ${y - 90} ${x + 62} ${y - 20} V${y + 70}Z" fill="#ffd98a"/>` + `<clipPath id="hj${i}"><path d="M${x - 62} ${y + 70} V${y - 20} Q${x} ${y - 90} ${x + 62} ${y - 20} V${y + 70}Z"/></clipPath><g clip-path="url(#hj${i})">${P(["homem", "mulher2", "mulher", "idoso", "mulher2"][i], x - 24, y + 190, 0.62, t, { cara: ["riso", "feliz", "riso", "reza", "riso"][i], k: i * 2, pose: i === 2 ? "alegria" : "parado" }) + P(["idosa", "homem2", "pastor", "pastor", "homem2"][i], x + 34, y + 196, 0.6, t, { dir: -1, cara: "feliz", k: i * 3 + 1 })}</g>` + `<path d="M${x - 62} ${y + 70} V${y - 20} Q${x} ${y - 90} ${x + 62} ${y - 20} V${y + 70}Z" fill="none" stroke="#5a4a3a" stroke-width="12"/>`).join("")}`;
const trouxa2 = `<path d="M-60 20 Q-74 -46 0 -54 Q74 -46 60 20 Q0 44 -60 20Z" fill="#cfa16a"/><path d="M-22 -50 Q-34 -86 0 -66 Q34 -86 22 -50Z" fill="#cfa16a"/>`;
const portaH = (abre) => `<path d="M-84 0 V-230 Q0 -310 84 -230 V0Z" fill="#ffd98a"/><path d="M-84 0 V-230 Q0 -310 84 -230 V0Z" fill="#7a4a2c" transform="scale(${n1(1 - abre * 0.9)} 1)"/><path d="M-84 0 V-230 Q0 -310 84 -230 V0" fill="none" stroke="#4a2f1e" stroke-width="14"/>`;

const planos = [
  L2("a", 1, "Naqueles dias, saiu um decreto de César Augusto", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return palacio(c, t) + cam(c, P("soldado", 120, 1235, 2.1, t, { pose: "parado", cara: "serio", olhar: 0.4 }) + P("soldado", 960, 1235, 2.1, t, { dir: -1, pose: "parado", cara: "serio", olhar: 0.4, k: 4 }) + augusto(540, 1245, 2.3, t, { pose: [[0, "peito"], [0.6, "ergue7"]], mao: t > 0.6 ? g(0, -10, 1, rolinho("#7a2f86"), 20) : "", fala: 1, olhar: 0.2 })) + nomeL("Augusto", 540, 420, 150, t, 0.6);
  }, { musica: "caminho", tr: "luz", som: [[0.3, "vento"], [0.7, "estouro"]] }),
  L2("a", 1, "que mandava fazer um censo em todo o mundo.", (t, d) => ret("#4f7fae") + clarao(540, 780, 900, 0.7) + g(0, 0, 1, mundo2(540, 860, 320, t, { giro: 14, pose: "peito", cara: "feliz" })) + vezes(5, (i) => { const u = cl((t - 0.2 - i * 0.12) / 0.7), a = -2.6 + i * 0.52; return u > 0 ? g(540 + C(a) * 430 * u, 760 + S(a) * 330 * u, 0.9 * u, rolinho("#7a2f86"), i * 30 - 60) : ""; }), { som: [[0.2, "vento"], [0.6, "passos"]] }),
  L2("a", 2, "Este primeiro censo foi feito quando Quirino era", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return palacioDavi(c, t) + cam(c, mesaLista(t, 540, 1230, 1.6, cirino(540, 1230, 2.3, t, { pose: "escreve", cima: -0.5, olhar: 0.2 })) + P("homem", 180, 1240, 2.05, t, { pose: "leva7", mao: g(-20, 10, 0.8, rolinho()), cara: "feliz", olhar: 0.6 }) + P("soldado", 930, 1240, 2.05, t, { dir: -1, pose: "parado", olhar: 0.5 })) + nomeL("Cirino", 540, 420, 160, t, 0.7);
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L2("a", 2, "governador da Síria.", (t, d) => {
    const c = [540, 780, lerp(1, 1.1, ease(t / d))];
    return cam(c, ceu("ouro"), 0.08) + cam(c, nuvem(160 + t * 12, 330, 1, 0.9) + monte(960, 60, 1, "#c99a6a"), 0.4) + cam(c, cidadezinha(540, 1010, 1.4, "ouro", 0, 2) + `<path d="M-1200 1000 H2300 V2400 H-1200Z" fill="#d9b27a"/>` + [-60, 1140].map((x, i) => g(x, 1090, 1.7, palmeira(t, i))).join("")) + cam(c, `<path d="M240 1140 H840 V1260 H240Z" fill="#e6cfa0"/><path d="M220 1120 H860 V1150 H220Z" fill="#f3e2ba"/>` + cirino(540, 1130, 1.95, t, { pose: "saudaL", cara: "feliz", olhar: 0.4 })) + nomeL("Síria", 540, 400, 150, t, 0.2);
  }, { som: [[0.3, "vento"]] }),
  L2("a", 3, "Todos iam se registrar,", (t, d) => {
    const c = vai(t, d, 450, 630, 1.04), u = 180 * t / d;
    return colinas(c, t, "dia") + cam(c, g(u, 0, 1, quem("dan", 300, 1240, 2.15, t, { anda: "anda", pose: "bastaoL", mao: `<path d="M0 -60 V112" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>`, cara: "riso", olhar: 0.5 }) + quem("mara", 90, 1240, 2.05, t, { anda: "anda", pose: "leva7", mao: g(-30, 30, 0.6, cesto(pao())), cara: "riso", olhar: 0.5 }) + P("menina", 500, 1250, 2.1, t, { anda: "anda", pose: "alegria", cara: "riso", olhar: 0.5 }) + g(740, 1245, 1.5, burrico(t)) + quem("eli", 940, 1240, 2.1, t, { anda: "anda", pose: "peito", cara: "feliz", olhar: 0.5 }) + P("menino2", -90, 1250, 2.1, t, { anda: "anda", cara: "riso", pose: "alegria", olhar: 0.5 }) + quem("noe", -290, 1240, 2.1, t, { anda: "anda", pose: "leva7", mao: g(-30, 30, 0.7, trouxa2), cara: "feliz", olhar: 0.5 })));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.8, "risada"]] }),
  L2("a", 3, "cada um na sua cidade.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return vila(c, t, "dia") + cam(c, quem("dan", 340, 1240, 2.1, t, { pose: "peito", fala: 1, cara: "riso", olhar: 0.7 }) + quem("mara", 140, 1240, 2, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + P("menina", -30, 1250, 2.05, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + quem("viz0", -210, 1240, 2, t, { pose: "cruzados", cara: "feliz", olhar: 0.7 }) + mesaLista(t, 760, 1235, 1.35, P("homem2", 800, 1230, 2.1, t, { dir: -1, pose: "escreve", cima: -0.4, olhar: 0.6 })) + g(1150, 1240, 1.4, burrico(t)));
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  L2("a", 4, "Por isso José também subiu da cidade de Nazaré,", (t, d) => {
    const c = vai(t, d, 470, 610, 1.04), u = t / d;
    return nazare(c, t, "ouro") + cam(c, noBurrinho(t, lerp(330, 480, u), 1235, 1.75, { cara: "riso" }) + jose(lerp(680, 830, u), 1240, 2, t, { anda: "anda", pose: "bastaoL", mao: `<path d="M0 -60 V112" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>`, cara: "feliz", olhar: 0.4 }) + P("idosa", 90, 1240, 1.9, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + P("menino2", -80, 1250, 1.95, t, { pose: "acena", cara: "riso", olhar: 0.7 })) + nomeL("Nazaré", 540, 400, 150, t, 0.6);
  }, { tr: "luz", som: [[0.1, "passos"], [0.8, "passaros"]] }),
  L2("a", 4, "na Galileia, até a cidade de Davi, chamada Belém, na Judeia,", (t, d) => {
    const c = [540, 780, lerp(1, 1.12, ease(t / d))], u = t / d;
    return cam(c, ceu("tarde"), 0.08) + cam(c, monte(980, 70, 1, "#a86a72"), 0.4) + cam(c, `<path d="M-1200 1130 Q100 980 760 860 T2300 960 V2400 H-1200Z" fill="#c98a5a"/>` + cidadezinha(780, 880, 1.05, "tarde", 0.7, 3) + `<path d="M620 890 Q560 960 640 1020 Q760 1090 520 1260 L300 1500 H700 Q900 1110 760 1010 Q690 950 700 890Z" fill="#ecc590"/>`) + cam(c, noBurrinho(t, lerp(290, 380, u), lerp(1240, 1215, u), 1.15, { cima: 0.4 }) + jose(lerp(510, 600, u), lerp(1230, 1200, u), 1.3, t, { anda: "anda", pose: "apontaAlto", cara: "riso", olhar: 0.4, cima: 0.4 })) + nomeL("Belém", 540, 420, 170, t, 0.9);
  }, { tr: "funde", som: [[0.1, "passos"], [0.6, "vento"]] }),
  L2("a", 4, "porque era da casa e da família de Davi.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = pop(t, 0.2, 0.6);
    return serra(c, t, "tarde", { semVila: 1 }) + cam(c, jose(300, 1245, 2.4, t, { pose: "peito", cara: "riso", olhar: 0.5, cima: 0.5 })) + quadro(VISTA[0] ? 880 : 750, 560, 0.95 * u, "davi2", `<rect x="-300" y="-220" width="600" height="440" fill="#c9805a"/>${clarao(0, 0, 340, 0.9)}` + quem("davi", 0, 215, 1.25, t, { pose: "leva7", cara: "riso", mao: g(-30, 30, 0.85, harpa, S(t * 3) * 4) }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L2("a", 5, "Foi se registrar com Maria, sua esposa,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return colinas(c, t, "tarde") + clarao(540, 820, 620, 0.7) + cam(c, maria(360, 1245, 2.4, t, { pose: "ventre", cara: "riso", olhar: 0.7 }) + jose(730, 1245, 2.4, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + g(1080, 1240, 1.6, burrico(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L2("a", 5, "que estava grávida.", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 860);
    return colinas([540, 760, 1.3], t, "tarde") + clarao(540, 900, 820, 0.9) + cam(c, maria(540, 1480, 3.2, t, { pose: "peito", cara: "feliz", cima: -0.6 })) + luzDoVerbo(t, 548, 1160, 0.85, pop(t, 0.2, 0.8));
  }, { som: [[0.3, "coro"]] }),
  L2("a", 6, "Enquanto estavam ali,", (t, d) => {
    const c = vai(t, d, 470, 610, 1.04), u = t / d;
    return vila(c, t, "noite", { luz: 0.9 }) + cam(c, noBurrinho(t, lerp(270, 400, u), 1235, 1.75, { cara: "feliz" }) + jose(lerp(640, 770, u), 1240, 2.05, t, { anda: "anda", pose: "ergue7", mao: g(0, 20, 0.8, lanterna(t)), cara: "feliz", olhar: 0.5 }) + quem("eli", 1100, 1240, 1.95, t, { dir: -1, pose: "acena", cara: "feliz", olhar: 0.5 }) + quem("viz1", -80, 1240, 1.95, t, { pose: "maos", cara: "feliz", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.1, "passos"]] }),
  L2("a", 6, "chegou o dia em que Maria devia dar à luz.", (t, d) => {
    const c = [540, 780, lerp(1, 1.1, ease(t / d))];
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 150, 1000) + estrelaBelem(540, 450, 1 * pop(t, 0.4, 1), t) + cam(c, `<path d="M-1200 1080 Q500 1000 2300 1080 V2400 H-1200Z" fill="#33405f"/>` + g(-150, 1090, 1, cidadezinha(0, 0, 0.8, "noite", 0.8, 1)) + g(1220, 1090, 1, cidadezinha(0, 0, 0.8, "noite", 0.8, 5)) + clarao(540, 1090, 420, 0.8) + `<path d="M300 1230 V960 H780 V1230Z" fill="#6b4426"/><path d="M240 970 L540 800 L840 970 L800 990 L540 846 L280 990Z" fill="#a9793f"/><path d="M330 1230 V990 L540 870 L750 990 V1230Z" fill="#ffd98a"/>` + jose(450, 1228, 0.9, t, { pose: "abre", cara: "feliz", olhar: 0.4 }) + maria(610, 1230, 0.88, t, { dir: -1, pose: "ventre", cara: "feliz", olhar: 0.3 }) + g(860, 1235, 0.95, burrico(t)));
  }, { tr: "funde", som: [[0.5, "coro"]] }),
  L2("a", 7, "E ela deu à luz o seu filho primogênito,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 820), u = ease((t - 0.15) / 0.9);
    return estabulo(c, t) + clarao(540, 900, 1000 * u, 1) + cam(c, raios(540, 900, 900 * u, t, 28, 0.5) + comBebe("maria", 420, 1255, 2.45, t, { santo: 1, acordado: 1 }, { cara: "riso" }) + jose(790, 1250, 2.3, t, { dir: -1, ajoelha: ease((t - 0.6) / 0.6), pose: "ora", cara: "riso", olhar: 0.7, cima: 0 })) + ret("#fff6d8", 0.75 * (1 - ease((t - 0.2) / 0.8)));
  }, { musica: "gloria", tr: "luz", som: [[0.1, "coro"], [1, "risada"]] }),
  L2("a", 7, "envolveu-o em faixas", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 880);
    return estabulo([540, 900, 1.5], t) + clarao(540, 960, 780, 0.9) + cam(c, comBebe("maria", 540, 1430, 3.3, t, { santo: 1, acordado: 1 }, { cara: "feliz", inclina: S(t * 1.8) * 3 }));
  }, { tr: "funde", som: [[0.4, "vento"]] }),
  L2("a", 7, "e o deitou numa manjedoura,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 900);
    return estabulo(c, t) + clarao(540, 1000, 620, 1) + cam(c, raios(540, 1010, 620, t, 22, 0.35) + maria(230, 1240, 2.25, t, { ajoelha: ease(t / 0.8), pose: [[0, "recebe"], [1, "ora"]], cara: "riso", olhar: 0.7, cima: -0.3 }) + jose(860, 1240, 2.25, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7, cima: -0.5 }) + g(540, 1140, 1.75, cocho2(t)));
  }, { som: [[0.3, "coro"]] }),
  L2("a", 7, "porque não havia lugar para eles", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 100, 900) + cam(c, `<path d="M-1200 1120 H2300 V2400 H-1200Z" fill="#4a4468"/>` + g(830, 1130, 1.55, hospedaria(t)) + g(830, 1130, 1.5, portaH(1)) + P("homem2", 860, 1235, 2.15, t, { dir: -1, pose: "ombrinhos", cara: "triste", fala: 1, olhar: 0.7 }) + jose(510, 1245, 2.15, t, { pose: [[0, "abre"], [1, "peito"]], cara: "surpresa", olhar: 0.7 }) + noBurrinho(t, 105, 1240, 1.5, { parado: 1, olhar: 0.6 }));
  }, { tr: "funde", som: [[0.3, "porta"]] }),
  L2("a", 7, "na hospedaria.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 760);
    return cam(c, ceu("noite"), 0.08) + estrelas(t, 100, 900) + cam(c, `<path d="M-1200 1120 H2300 V2400 H-1200Z" fill="#4a4468"/>` + g(-330, 1130, 1, cidadezinha(0, 0, 0.9, "noite", 0.9, 1)) + g(1400, 1130, 1, cidadezinha(0, 0, 0.9, "noite", 0.9, 5)) + g(540, 1130, 1.25, hospedaria(t)) + g(540, 1130, 1.25, portaH(0)) + [230, 860].map((x, i) => g(x, 1240, 1.45, burrico(t + i * 2))).join(""));
  }, { som: [[0.2, "porta"], [0.7, "risada"]] }),
];
