// inclui: 6-pecas.js
const redondoSanto = (t, x, y, s = 1, r = 420) => clarao(x, y, r, 1) + raios(x, y, r * 1.25, t, 26, 0.5) + g(x, y, s, azimo(1));
const caliceSanto = (t, x, y, s = 1, r = 420) => clarao(x, y - 60 * s, r, 1) + raios(x, y - 60 * s, r * 1.25, t, 26, 0.45) + g(x, y, s, calice(1));
const ostensorio = (t, s = 1) => g(0, 0, s, `${raios(0, -190, 330, t, 22, 0.5)}${vezes(16, (i) => `<path d="M0 -92 L${i % 2 ? 9 : 14} -${i % 2 ? 128 : 150} L0 -${i % 2 ? 142 : 176} L${i % 2 ? -9 : -14} -${i % 2 ? 128 : 150}Z" fill="${i % 2 ? "#ffe28a" : OURO}" transform="translate(0 -190) rotate(${i * 22.5})"/>`)}<path d="M-13 -90 H13 L18 -14 H-18Z" fill="${OURO}"/><circle cy="-52" r="22" fill="#ffe28a"/><path d="M-82 14 Q-74 -22 0 -26 Q74 -22 82 14Z" fill="${OURO}"/><rect x="-92" y="8" width="184" height="18" rx="8" fill="#c98f2e"/><circle cy="-190" r="104" fill="${OURO}"/><circle cy="-190" r="88" fill="#fffaf0"/>${g(0, -190, 1.25, hostia(1))}`);
// quando alguém segura, a luz fica atrás da pessoa e o rosto continua limpo
const aura = (t, x, y, r = 460) => clarao(x, y, r, 1) + raios(x, y, r * 1.35, t, 28, 0.55);
const nasMaos = (t, x, y, c) => clarao(x, y, 130, 0.9) + c;
// a Comunhão: quem se aproxima, o padre com o Pão consagrado
const comunhao = (c, t, l, o = {}) => igreja(c, t) + cam(c, [250, 830].map((x, i) => g(x, 1090, 1.2, vela(t + i))).join("") + (o.fundo ?? "") + aura(t, o.hx ?? 520, o.hy ?? 935, 460) + P("padre", o.x ?? 760, 1235, 2.35, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.6, cima: -0.5 }) + l + nasMaos(t, o.hx ?? 520, o.hy ?? 935, g(o.hx ?? 520, o.hy ?? 935, 0.78, hostia(1))) + (o.frente ?? ""));
const ceia = (c, t, dentro, frente = "") => salaDaCeia(c, t, 0.3) + clarao(540, 840, 760, 0.75) + cam(c, dentro + toalha(1140) + [-330, -90, 190, 890, 1170, 1420].map((x, i) => g(x, 1132, 1, i % 2 ? chato(1) : lamparina(t + i))).join("") + frente);
const morro = (c, t, n = "madrugada") => cam(c, ceu(n), 0.08) + (n === "noite" ? cam(c, estrelas(t, 90, 900), 0.12) : "") + cam(c, `<path d="M-1200 1180 Q100 1080 540 1010 Q980 1080 2300 1180 V2400 H-1200Z" fill="${n === "ouro" ? "#a98a4a" : "#5f5a72"}"/>`);
const nazare = (c, t, d) => casaDentro(c, t) + cam(c, clarao(540, 950, 520, 0.5) + P("maria", 200, 1230, 2.2, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + `<rect x="380" y="1080" width="420" height="38" rx="8" fill="#a56d3f"/><path d="M420 1118 V1240 M760 1118 V1240" stroke="#7d4f2a" stroke-width="26" stroke-linecap="round"/><rect x="430" y="1050" width="300" height="32" rx="5" fill="#d9a868"/>` + vezes(5, (i) => `<path d="M${440 + i * 70} ${1246 + (i % 2) * 16} q16 -22 32 0 q-6 14 -18 6" stroke="#e8c98a" stroke-width="7" fill="none" stroke-linecap="round"/>`) + P("jose", 860, 1230, 2.3, t, { dir: -1, pose: S(t * 7) > 0 ? "estende" : "oferece", cara: "feliz", olhar: 0.6, cima: -0.5 }) + P("jesusMenino", 560, 1262, 2.3, t, { pose: S(t * 7 + 2) > 0 ? "ergue" : "oferece", cara: "riso", olhar: 0.5, cima: -0.2 }) + g(-160, 1235, 1.6, vaso(1)));

const planos = [
  V6("a", 41, "Os judeus murmuravam contra ele,", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.12], [d, 660, 800, 1.12]]), b = (i) => (Math.floor(t * 4 + i) % 2 ? 1 : 0);
    return sinag(c, t, "tarde") + cam(c, elenco(t, [["homem2", -330, 1235, 2.05, { pose: "cochicha", cara: "surpresa", fala: b(0), olhar: 0.7 }], ["mestre", -90, 1240, 2.2, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["noe", 200, 1240, 2.25, { pose: "cochicha", cara: "surpresa", fala: b(1), olhar: 0.8 }], ["dan", 440, 1240, 2.2, { dir: -1, pose: "queixo", cara: "triste", olhar: 0.7 }], ["mara", 680, 1240, 2.15, { pose: "cochicha", cara: "surpresa", fala: b(2), olhar: 0.8 }], ["eli", 910, 1240, 2.15, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["homem", 1180, 1235, 2.1, { pose: "cochicha", cara: "surpresa", fala: b(1), olhar: 0.8 }], ["idosa", 1400, 1235, 2, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }]]));
  }, { tr: "funde", som: [[0.3, "sombra"]] }),
  V6("a", 41, "porque tinha dito:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return sinag(c, t, "tarde") + cam(c, sentados(t, 1100, 1.5, (i) => ({ cara: i % 2 ? "surpresa" : "triste" }), { vao: [540, 190], k: 2 }) + clarao(540, 840, 520, 0.6) + J(540, 1235, 2.5, t, { pose: "peito", cara: "feliz", olhar: [[0, -0.6], [0.8, 0.6]] }));
  }),
  V6("b", 41, "“Eu sou o pão vivo", (t, d) => fala(t, d, (c) => sinag(c, t, "tarde"), { luz: 0.95, j: { pose: [[0, "peito"], [0.4, "acolhe"]], cara: "feliz", olhar: 0 } }), { tr: "luz", som: [[0.2, "coro"]] }),
  V6("b", 41, "que desceu do céu.”", (t, d) => {
    const c = [540, 780, lerp(1.08, 1.2, ease(t / d))];
    return presepio(c, t) + estrelas(t, 12, 380);
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V6("a", 42, "E diziam:", (t, d) => {
    const c = zum(t, d, 1.08, 1.16);
    return sinag(c, t, "tarde") + cam(c, alas(t, ["homem2", "mulher2", "idosa", "homem"], 1235, 2, { cara: "surpresa", pose: "queixo" }) + elenco(t, [["dan", 220, 1240, 2.35, { pose: "maos", cara: "surpresa", olhar: 0.7 }], ["eli", 860, 1240, 2.3, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["noe", 540, 1250, 2.4, { pose: [[0, "maos"], [0.4, "abraco"]], cara: "surpresa", fala: 1, olhar: 0.6 }]]));
  }, { tr: "funde" }),
  V6("b", 42, "“Este não é Jesus, o filho de José,", (t, d) => nazare(chaves(t, [[0, 580, 800, 1.08], [d, 550, 800, 1.01]]), t, d), { tr: "luz", som: [[0.4, "batida"], [1.3, "batida"]] }),
  V6("b", 42, "cujo pai e mãe nós conhecemos?", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return vila(c, t, "ouro") + cam(c, clarao(540, 900, 520, 0.5) + P("jose", 700, 1230, 2.25, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6, cima: -0.3 }) + P("maria", 380, 1230, 2.2, t, { pose: "maos", cara: "riso", olhar: 0.6, cima: -0.3 }) + P("jesusMenino", 540, 1265, 2.3, t, { pose: "acena", cara: "riso", olhar: S(t * 2) * 0.6 }) + P("idosa", -10, 1220, 1.95, t, { pose: "acena", cara: "riso", olhar: 0.7 }) + quem("dan", 1080, 1220, 2, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.7 }) + P("menina2", -240, 1262, 2.1, t, { pose: "alegria", cara: "riso", olhar: 0.7 }) + g(1300, 1240, 1.3, vira(cabra(t, 1, { come: 1 }))));
  }, { tr: "funde" }),
  V6("b", 42, "Como diz ele, então:", (t, d) => sinag([540, 740, 1.35], t, "tarde") + elenco(t, [["mestre", -200, 1430, 2.7, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["rute", 1290, 1430, 2.7, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }], ["dan", 540, 1500, 3.4, { pose: [[0, "coca"], [0.7, "abre"]], cara: "surpresa", fala: 1, olhar: [[0, -0.4], [0.7, 0.5]] }]]) + pergunta(840, 440, 150, t, 0.5), { tr: "funde" }),
  V6("b", 42, "‘Desci do céu’?”", (t, d) => {
    const c = zum(t, d, 1.04, 1.1), l = [["noe", 160], ["mara", 400], ["eli", 640], ["dan", 880]];
    return sinag(c, t, "tarde") + feixe(540, -200, 540, 1300, 200, 520, 0.4) + cam(c, alas(t, ["homem", "mulher2", "moco", "idosa"], 1240, 2.05, { cara: "surpresa", cima: 0.9 }) + l.map(([n, x], i) => quem(n, x, 1245, 2.25, t, { pose: i % 2 ? "queixo" : "abre", cara: "surpresa", cima: [[0, 0], [0.2 + i * 0.12, 1]], olhar: 0 })).join("") + quem("rapaz", 540, 1300, 2.4, t, { pose: "aponta", cara: "surpresa", cima: 1 }));
  }),
  V6("a", 43, "Jesus lhes respondeu:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return sinag(c, t, "tarde") + cam(c, sentados(t, 1100, 1.5, () => ({}), { vao: [500, 190], para: 500, k: 7 }) + clarao(500, 840, 500, 0.6) + J(500, 1235, 2.5, t, { pose: [[0, "maos"], [0.5, "oferece"]], cara: "feliz", fala: [[0, 0], [0.5, 1]], olhar: [[0, 0.7], [1, -0.4]] }));
  }, { tr: "funde" }),
  V6("b", 43, "“Não murmureis entre vós.", (t, d) => {
    const c = zum(t, d, 1.08, 1.16), h = 0.6;
    return sinag(c, t, "tarde") + cam(c, alas(t, ["homem", "mulher2", "moco", "idosa"], 1235, 2, { cara: "surpresa" }) + clarao(560, 830, 460, 0.6) + quem("noe", 130, 1240, 2.2, t, { pose: [[0, "cochicha"], [h, "maos"]], cara: "surpresa", fala: [[0, 1], [h, 0]], olhar: [[0, -0.6], [h, 0.7]] }) + quem("dan", 990, 1240, 2.2, t, { dir: -1, pose: [[0, "cochicha"], [h, "peito"]], cara: "surpresa", olhar: [[0, -0.6], [h, 0.7]] }) + J(560, 1240, 2.5, t, { pose: [[0, "prega"], [h, "acolhe"]], cara: "feliz", fala: 1, olhar: [[0, -0.6], [1.1, 0.6]] }));
  }),
  V6("b", 44, "Ninguém pode vir a mim,", (t, d) => fala(t, d, (c) => sinag(c, t, "tarde"), { luz: 0.75, j: { pose: [[0, "peito"], [0.6, "prega"]], cara: "serio", olhar: [[0, 0], [0.8, 0.5]] } }), { tr: "funde" }),
  V6("b", 44, "se o Pai, que me enviou, não o trouxer;", (t, d) => {
    const u = ease(t / d), c = [540, 780, 1.03], x = lerp(-60, 420, u);
    return relva(c, t, "tarde", {}) + ceuDoPai(t, 0.8, 540) + feixe(540, -200, x, 1260, 40, 190, 0.7) + cam(c, clarao(x, 1000, 260, 0.8) + clarao(860, 860, 460, 0.7) + J(860, 1230, 2.35, t, { dir: -1, pose: "acolhe", cara: "riso", olhar: 0.7 }) + quem("dan", x, 1240, 2.15, t, { anda: "anda", cara: [[0, "surpresa"], [d * 0.5, "riso"]], olhar: 0.7, cima: [[0, 0.8], [d * 0.6, 0.1]] }) + P("menino2", 1210, 1262, 2.1, t, { dir: -1, pose: "acena", cara: "riso", olhar: 0.7 }) + ap("joao", 1400, 1230, 1.95, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + P("idosa", -330, 1230, 1.9, t, { pose: "ora", cara: "feliz", cima: 0.8 }));
  }, { tr: "luz", som: [[0.3, "coro"], [1, "passos"]] }),
  V6("b", 44, "e eu o ressuscitarei no último dia.", (t, d) => {
    const c = [540, 780, lerp(1, 1.1, ease(t / d))];
    return ouroVivo(c, t, 540, 640, 1200) + cam(c, nuvens6(t, 1100, 9, "#ffeab8") + ["idosa", "dan", "mulher2", "menino2", "homem", "eli", "menina", "noe", "rute", "idoso"].map((n, i) => { const x = i < 5 ? -390 + i * 160 : 830 + (i - 5) * 160, u = pop(t, 0.2 + (i % 5) * 0.12, 0.45); return quem(n, x, 1240 - 20 * u, (TIPOS[n]?.crianca ? 2.2 : 1.9) * Math.max(0.01, u), t, { dir: i < 5 ? 1 : -1, pose: i % 2 ? "alegria" : "ora", cara: "riso", olhar: 0.6, cima: 0.3, roupa: { ...(GENTE[n]?.[1] ?? {}), ...BRANCA } }); }).join("") + J(540, 1235, 2.35, t, { ...alva(), pose: "acolhe", cara: "riso", olhar: 0 }) + nuvens6(t + 2, 1330));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V6("b", 45, "Está escrito nos profetas:", (t, d) => casaDentro([540, 790, 1.15], t, { noite: 1 }) + clarao(560, 880, 700, 0.7) + P("idoso", 540, 1300, 2.9, t, { k: 4, pose: "oferece", cara: "feliz", olhar: S(t * 1.5) * 0.4, cima: -0.7, roupa: { tunica: "#e6d3a4", manto: "#7a3f4a", turbante: "#efe3c8", calvo: 0, cabelo: "#e8e2d4", pele: 1 } }) + g(540, 1150, 1.3, pergaminho(0.95, ease(t / 0.8))) + g(930, 1200, 1.7, lamparina(t)) + quem("rapaz", -170, 1300, 2.6, t, { pose: "maos", cara: "surpresa", olhar: 0.7 }) + quem("mara", 1270, 1290, 2.4, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }), { tr: "funde", som: [[0.2, "sombra"]] }),
  V6("b", 45, "‘E todos serão ensinados por Deus.’", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)];
    return relva(c, t, "ouro", { semArvore: 1 }) + ceuDoPai(t, 1) + cam(c, povo(t, 1050, 1110, 2, 0.9, 1, { ...LADOS, senta: 1.3, olhar: 0 }) + [["mulher2", -340, 1], ["menino2", -160, 1], ["eli", 50, 1], ["menina", 250, 1], ["rute", 440, 1], ["rapaz", 640, -1], ["noe", 830, -1], ["menina2", 1020, -1], ["idosa", 1210, -1], ["moco", 1410, -1]].map(([n, x, e], i) => quem(n, x, 1240 + (i % 2) * 24, TIPOS[n]?.crianca || n === "rapaz" ? 2.4 : 2, t, { dir: e, ajoelha: 1, pose: i % 2 ? "ora" : "peito", cara: "feliz", cima: 0.9, olhar: 0.2 })).join(""));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V6("b", 45, "Assim, todo aquele que ouviu o Pai", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 110, 950), 0.12) + feixe(620, -200, 560, 1250, 60, 260, 0.5) + cam(c, `<path d="M-1200 1200 Q540 1120 2300 1200 V2400 H-1200Z" fill="#33506e"/>` + g(120, 1190, 2, oliveira(t, 2, OLIVA.noite)) + clarao(560, 960, 420, 0.7) + quem("rute", 560, 1235, 2.4, t, { ajoelha: 1, pose: "ouvido", cara: "feliz", cima: 0.8, olhar: 0.4 }) + g(900, 1240, 1.6, vira(ovelha(t))) + quem("menino2", -230, 1262, 2.2, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.5 }) + quem("eli", 1290, 1230, 2, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza" }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V6("b", 45, "e aprendeu dele", (t, d) => {
    const c = zum(t, d, 1.06, 1.14);
    return casaDentro(c, t) + cam(c, clarao(540, 980, 460, 0.45) + P("mulher", 350, 1235, 2.3, t, { ajoelha: 1, pose: "ora", cara: "riso", olhar: 0.7, cima: -0.3, fala: 1 }) + P("menina", 600, 1262, 2.6, t, { dir: -1, ajoelha: 1, pose: "ora", cara: [[0, "feliz"], [0.8, "reza"]], olhar: 0.6, cima: 0.3 }) + P("menino", 830, 1262, 2.4, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.6 }) + P("idosa", -190, 1235, 2.1, t, { ajoelha: 1, pose: "ora", cara: "reza" }) + P("homem", 1280, 1235, 2.15, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7 }));
  }),
  V6("b", 45, "vem a mim.", (t, d) => {
    const c = zum(t, d, 1.04, 1.16), u = sai(t / 0.8);
    return relva(c, t, "tarde") + clarao(700, 840, 640, 0.8) + cam(c, J(720, 1240, 2.5, t, { dir: -1, pose: [[0, "abre"], [0.7, "abraco"]], cara: "riso", olhar: 0.7, cima: -0.3 }) + P("menina", lerp(-60, 480, u), 1270, 2.7, t, { anda: u < 0.97 ? "corre" : 0, pose: u < 0.97 ? undefined : "abraco", cara: "riso", olhar: 0.7, cima: 0.6 }) + quem("rute", lerp(-300, 220, u), 1240, 2.2, t, { anda: u < 0.97 ? "anda" : 0, pose: u < 0.97 ? undefined : "peito", cara: "riso", olhar: 0.7 }) + alas(t, ["", "eli", "idosa", "noe"], 1230, 2));
  }, { tr: "funde", som: [[0.2, "passos"], [0.8, "risada"]] }),
  V6("b", 46, "Não que alguém tenha visto o Pai;", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return cam(c, ceu("ouro"), 0.08) + ceuDoPai(t, 1) + clarao(540, 100, 1100, 1) + cam(c, `<path d="M-1200 1200 Q540 1090 2300 1200 V2400 H-1200Z" fill="#a98a4a"/>` + [["moco", 200, 1], ["mestre", 480, 1], ["mulher2", 770, -1], ["dan", -160, 1], ["idoso", 1050, -1], ["mara", 1330, -1]].map(([n, x, e], i) => quem(n, x, 1240 + (i % 2) * 16, 2.1, t, { dir: e, ajoelha: i % 2, pose: "cobre", cara: i % 2 ? "reza" : "feliz", cima: 0.6, olhar: 0.2 })).join(""));
  }, { tr: "luz", som: [[0.2, "vento"]] }),
  V6("b", 46, "somente aquele que é de Deus,", (t, d) => {
    const u = ease(t / 0.9);
    return cam([540, 780, 1.02], ceu("ouro"), 0.08) + clarao(540, 700, 1200, 1) + raios(540, 700, 1500, t, 34, 0.55 * u) + J(540, 1500, lerp(3.2, 3.5, t / d), t, { ...(t > 0.5 ? alva() : {}), pose: [[0, "peito"], [0.6, "acolhe"]], cara: "feliz", olhar: 0 }) + faiscas(540, 800, t, 0.5, 22, 640);
  }, { tr: "funde", som: [[0.5, "coro"]] }),
  V6("b", 46, "esse é que viu o Pai.", (t, d) => {
    const c = [540, 780, lerp(1.02, 1.1, t / d)];
    return ouroVivo(c, t, 540, 60, 1200) + feixe(540, -200, 540, 1250, 160, 420, 0.6) + cam(c, nuvens6(t, 1240) + J(540, 1230, 2.6, t, { ...alva(), pose: "acolhe", cara: "riso", cima: 1 }) + nuvens6(t + 3, 1330));
  }, { tr: "funde" }),
  V6("b", 47, "Em verdade, em verdade vos digo:", (t, d) => fala(t, d, (c) => sinag(c, t, "tarde"), { j: { pose: [[0, "peito"], [0.7, "um"]], cara: "serio", olhar: [[0, -0.5], [1, 0.4]] } }), { tr: "funde" }),
  V6("b", 47, "quem crê em mim tem a vida eterna.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease((t - 0.7) / 0.8);
    return relva(c, t, "ouro") + clarao(540, 700, 1000 * u, 0.9) + raios(540, 700, 1200, t, 26, 0.4 * u) + cam(c, `<path d="M400 1120 H680 L1000 1500 H80Z" fill="#fff0c4" opacity="${n1(0.3 + 0.5 * u)}"/>` + J(540, 1200, 2.3, t, { pose: "acolhe", cara: "riso", olhar: [[0, -0.5], [1.2, 0.5]] }) + [["idoso", 210, 1], ["menina2", 60, 1], ["mulher", 870, -1], ["menino", 1020, -1], ["homem2", -170, 1], ["idosa", 1260, -1]].map(([n, x, e], i) => P(n, x, 1240 + (i % 2) * 24, TIPOS[n].crianca ? 2.4 : 2.05, t, { dir: e, pose: "ora", cara: [[0, "feliz"], [1, "riso"]], olhar: 0.7, cima: 0.3 })).join(""));
  }, { tr: "luz", som: [[0.8, "coro"]] }),
  V6("b", 48, "Eu sou o pão da vida.", (t, d) => {
    const c = zum(t, d, 1.04, 1.16, 540, 860);
    return ceia(c, t, aura(t, 540, 880, 560) + J(540, 1250, 2.7, t, { pose: "mostra", cara: "feliz", olhar: 0 }) + nasMaos(t, 540, 915, g(540, 915, 1.2, azimo(1))));
  }, { tr: "luz", som: [[0.2, "coro"]], musica: "gloria" }),
  V6("b", 49, "Vossos pais comeram o maná no deserto", (t, d) => {
    const c = vai(t, d, 440, 640, 1.05);
    return acampamento(c, t, "ouro") + cam(c, manaNoChao() + [["homem", 60, 1, { tunica: "#e8c98a", manto: "#8a5a6a" }], ["mulher", 400, 1, { tunica: "#d8e0c0", manto: "#5a7a9a" }], ["menino", 610, -1, null], ["idoso", 820, -1, null], ["mulher2", -240, 1, null], ["homem2", 1160, -1, null], ["menina", 1360, -1, null]].map(([n, x, e, r], i) => P(n, x, 1240 + (i % 2) * 20, TIPOS[n].crianca ? 2.4 : 2.05, t, { dir: e, ajoelha: i % 2 ? 1 : 0, pose: i % 3 === 1 ? "come" : "oferece", cara: "feliz", olhar: 0.5, cima: -0.5, mao: i % 3 === 1 ? `<circle r="12" fill="#fffaf0"/>` : "", k: i * 2, ...(r ? { roupa: r } : {}) })).join("") + g(230, 1260, 1.3, vaso(1, "#c2703f", 1)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V6("b", 49, "e morreram.", (t, d) => {
    const c = [540, 790, lerp(1.08, 1, t / d)];
    return ermo(c, t, "tarde") + multiplica("#7a6a8a", 0.35) + cam(c, [[-300, 1200, 0.7], [-40, 1225, 0.85], [250, 1215, 0.8], [560, 1235, 1], [860, 1215, 0.8], [1150, 1225, 0.85], [1400, 1205, 0.7]].map(([x, y, s]) => g(x, y, s, vezes(6, (i) => `<ellipse cx="${-60 + (i % 3) * 60 + (i > 2 ? 26 : 0)}" cy="${i > 2 ? -44 : -12}" rx="44" ry="30" fill="${["#a89a8a", "#8f8274", "#b8ab9a"][i % 3]}"/>`) + `<ellipse cx="0" cy="-74" rx="36" ry="24" fill="#a89a8a"/>`)).join("") + P("idoso", 420, 1250, 1.9, t, { ajoelha: 1, pose: "ora", cara: "triste", olhar: 0.3, cima: -0.4 })) + vezes(16, (i) => { const v = (t * 0.3 + sem(i)) % 1; return `<circle cx="${n1(-480 + v * 2100)}" cy="${n1(1100 + sem(i + 4) * 160 - 30 * S(v * 6))}" r="5" fill="#e8d3b0" opacity=".6"/>`; });
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  V6("b", 50, "Este é o pão que desceu do céu,", (t, d) => {
    const c = [540, lerp(740, 790, ease(t / d)), 1.04];
    return missa(t, c, [aura(t, 540, 520, 480), nasMaos(t, 540, 520, g(540, 520, 1.15, hostia(1)))]) + feixe(540, -200, 540, 620, 50, 180, 0.6);
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V6("b", 50, "para que todo aquele que dele comer não morra.", (t, d) => {
    const c = zum(t, d, 1.06, 1.14), u = ease(t / d);
    return comunhao(c, t, P("menina", 285, 1290, 2.9, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.7 }) + P("menino2", 0, 1290, 2.6, t, { ajoelha: 1, pose: "ora", cara: "reza" }) + P("idosa", -210, 1245, 2.1, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7 }) + P("homem", 1290, 1245, 2.15, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza" }), { hx: lerp(556, 528, u), hy: 930 });
  }, { tr: "funde" }),
  V6("b", 51, "Eu sou o pão vivo que desceu do céu.", (t, d) => {
    const c = zum(t, d, 1, 1.12), u = ease(t / 1);
    return sinag(c, t, "tarde") + feixe(540, -200, 540, 1300, 110, 420, 0.75 * u) + clarao(540, 760, 900 * u, 0.9) + cam(c, sentados(t, 1100, 1.5, () => ({ cara: "surpresa" }), { vao: [540, 190], k: 4 }) + J(540, 1240, 2.6, t, { pose: [[0, "peito"], [0.6, "acolhe"]], cara: "feliz", fala: 1, olhar: [[0, 0], [1.2, -0.5], [2, 0.5]] }));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V6("b", 51, "Se alguém comer deste pão,", (t, d) => {
    const c = zum(t, d, 1.06, 1.14);
    return comunhao(c, t, P("homem2", 275, 1240, 2.3, t, { ajoelha: 1, pose: "ora", cara: "reza", olhar: 0.7, cima: 0.6 }) + P("mulher", 0, 1240, 2.15, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.3 }) + P("menina2", -190, 1290, 2.4, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7 }) + P("idoso", 1290, 1240, 2.05, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza" }), { hx: 532, hy: 930 });
  }, { tr: "funde" }),
  V6("b", 51, "viverá eternamente.", (t, d) => {
    const c = [540, 780, lerp(1, 1.1, t / d)];
    return ouroVivo(c, t, 540, 660, 1200) + cam(c, nuvens6(t, 1150, 9, "#ffeab8") + [["mulher", 330, 1], ["menina2", 170, 1], ["homem2", 760, -1], ["menino", 910, -1], ["idosa", -40, 1], ["idoso", 1110, -1], ["mulher2", -280, 1], ["homem", 1350, -1]].map(([n, x, e], i) => P(n, x, 1245 + (i % 2) * 16, TIPOS[n].crianca ? 2.4 : 2.1, t, { dir: e, pose: i % 3 ? "peito" : "alegria", cara: "riso", cima: 0.5, olhar: 0.6, roupa: BRANCA })).join("") + J(545, 1200, 2.3, t, { ...alva(), pose: "acolhe", cara: "riso", olhar: S(t * 1.6) * 0.5 }) + nuvens6(t + 2, 1330));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V6("b", 51, "E o pão que eu darei", (t, d) => {
    const u = ease((t - 0.4) / 0.6);
    return salaDaCeia([540, 780, 1.2], t, 0.3) + toalha(1230) + clarao(540, 820, 620, 1) + raios(540, 820, 760, t, 26, 0.45) + (u < 0.05 ? g(540, 830, 2.1, azimo(1)) : [-1, 1].map((l) => g(540 + l * 52 * u, 830 + 6 * u, 2.1, `<clipPath id="me${l + 1}"><path d="${l < 0 ? "M-80 -80 H4 L-8 -34 L10 -8 L-6 24 L6 52 L-4 80 H-80Z" : "M80 -80 H4 L-8 -34 L10 -8 L-6 24 L6 52 L-4 80 H80Z"}"/></clipPath><g clip-path="url(#me${l + 1})">${azimo(1)}</g>`, l * 9 * u)).join("")) + maosDele(540, 870, 1.05, 26 + 50 * u);
  }, { tr: "funde", som: [[0.5, "sombra"]] }),
  V6("b", 51, "é a minha carne,", (t, d) => {
    const c = zum(t, d, 1.06, 1.14, 540, 830);
    return ceia(c, t, aura(t, 640, 900, 480) + ap("andre", -190, 1230, 2, t, { pose: "ora", cara: "feliz", olhar: 0.7 }) + ap("pedro", 90, 1235, 2.15, t, { pose: "ora", cara: "surpresa", olhar: 0.7 }) + ap("joao", 870, 1250, 2.2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.5 }) + ap("tiago", 1110, 1235, 2.05, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + J(460, 1240, 2.5, t, { pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.3 }) + nasMaos(t, lerp(655, 675, t / d), 975, g(lerp(655, 675, t / d), 975, 0.85, azimo(1))));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  V6("b", 51, "para a vida do mundo.”", (t, d) => {
    const c = [540, 790, lerp(1.1, 1, ease(t / d))];
    return morro(c, t, "madrugada") + clarao(540, 700, 1100, 1) + raios(540, 720, 1500, t, 30, 0.5) + cam(c, g(540, 1040, 1.9, cruz(1)) + povo(t, 1130, 1270, 3, 1, 1.35, { ...LADOS, bracos: 1, olhar: 0 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V6("a", 52, "Os judeus discutiam entre si, dizendo:", (t, d) => {
    const c = zum(t, d, 1.04, 1.12), b = (i) => (Math.floor(t * 3.4 + i) % 2 ? 1 : 0);
    return sinag(c, t, "tarde") + cam(c, elenco(t, [["homem2", -300, 1230, 2, { pose: "prega", cara: "surpresa", fala: b(1), olhar: 0.7 }], ["mulher2", -110, 1230, 2, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }], ["noe", 130, 1240, 2.25, { pose: b(0) ? "oferece" : "prega", cara: "surpresa", fala: b(0), olhar: 0.7 }], ["mestre", 400, 1240, 2.2, { dir: -1, pose: b(0) ? "queixo" : "abre", cara: "surpresa", fala: 1 - b(0), olhar: 0.7 }], ["dan", 690, 1240, 2.25, { pose: b(1) ? "coca" : "oferece", cara: "surpresa", fala: b(1), olhar: 0.7 }], ["eli", 950, 1240, 2.2, { dir: -1, pose: "maos", cara: "triste", olhar: 0.7 }], ["moco", 1200, 1230, 2.05, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["mara", 1410, 1230, 2, { dir: -1, pose: "prega", cara: "surpresa", fala: b(0), olhar: 0.7 }]]));
  }, { tr: "funde", som: [[0.4, "sombra"]], musica: "sereno" }),
  V6("b", 52, "“Como pode este nos dar a comer a sua carne?”", (t, d) => sinag([540, 740, 1.35], t, "tarde") + elenco(t, [["dan", -200, 1430, 2.7, { pose: "queixo", cara: "surpresa", olhar: 0.7 }], ["mara", 1290, 1430, 2.7, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6 }], ["mestre", 540, 1500, 3.4, { pose: [[0, "queixo"], [0.8, "abre"]], cara: "surpresa", fala: 1, olhar: [[0, -0.5], [0.9, 0.5], [1.8, 0]] }]]) + pergunta(840, 440, 160, t, 1)),
  V6("a", 53, "Jesus lhes disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return sinag(c, t, "tarde") + cam(c, sentados(t, 1100, 1.5, () => ({ cara: "surpresa" }), { vao: [580, 190], para: 580, k: 9 }) + clarao(580, 840, 560, 0.7) + J(580, 1235, 2.55, t, { dir: -1, pose: [[0, "maos"], [0.4, "peito"]], cara: "feliz", fala: [[0, 0], [0.4, 1]], olhar: [[0, 0.7], [0.8, 0]] }));
  }, { tr: "funde" }),
  V6("b", 53, "“Em verdade, em verdade vos digo:", (t, d) => fala(t, d, (c) => sinag(c, t, "tarde"), { luz: 0.7, j: { pose: [[0, "prega"], [0.8, "peito"]], cara: "serio", olhar: [[0, 0.5], [1, 0]] } })),
  V6("b", 53, "se não comerdes a carne do Filho do Homem", (t, d) => {
    const c = zum(t, d, 1.05, 1.16, 540, 900);
    return salaDaCeia(c, t, 0.3) + clarao(540, 960, 760, 0.9) + cam(c, toalha(1130) + `<ellipse cx="540" cy="1100" rx="230" ry="34" fill="#c9a27a"/><ellipse cx="540" cy="1094" rx="196" ry="24" fill="#b08a62"/>` + [90, 990, -260, 1340].map((x, i) => g(x, 1128, 1.4, lamparina(t + i))).join("")) + redondoSanto(t, 540, 960 + S(t * 2) * 6, 1.9, 520) + poeira(t, 20);
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V6("b", 53, "e não beberdes o seu sangue,", (t, d) => {
    const c = zum(t, d, 1.05, 1.16, 540, 900);
    return salaDaCeia(c, t, 0.3) + clarao(540, 960, 760, 0.9) + cam(c, toalha(1130) + [90, 990, -260, 1340].map((x, i) => g(x, 1128, 1.4, lamparina(t + i))).join("") + caliceSanto(t, 540, 1070, 3, 560)) + poeira(t, 20);
  }, { tr: "desliza" }),
  V6("b", 53, "não tereis vida em vós.", (t, d) => {
    const c = [540, 790, lerp(1, 1.08, t / d)];
    return ermo(c, t, "tarde") + multiplica("#6a5a7a", 0.4) + cam(c, g(660, 1200, 1, `<path d="M-30 0 Q-6 -120 -24 -240 L-130 -350 M-24 -240 Q0 -330 -20 -460 M-14 -180 L110 -330 L90 -420 M110 -330 L190 -370 M-80 -298 L-150 -300" stroke="#4a3a3a" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, S(t * 1.4) * 1) + vezes(9, (i) => `<path d="M${-300 + i * 200} 1250 l40 24 l-20 30 l60 26" stroke="#7a5a4a" stroke-width="7" fill="none" opacity=".6"/>`) + quem("moco", 300, 1240, 2.1, t, { ajoelha: 1, pose: "maos", cara: "triste", olhar: 0.2, cima: -0.7 })) + vezes(4, (i) => { const v = (t * 0.35 + i / 4) % 1; return g(lerp(620, 1500, v), lerp(880, 1220, v) + S(v * 9) * 30, 1, `<path d="M-18 0 Q0 -14 18 0 Q0 14 -18 0Z" fill="#a8743a"/>`, v * 400); });
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V6("b", 54, "Quem come a minha carne", (t, d) => {
    const c = [540, 790, lerp(1.1, 1.2, t / d)];
    return missa(t, c, [aura(t, 540, 520, 480), nasMaos(t, 540, 520, g(540, 520, 1.15, hostia(1)))]);
  }, { tr: "luz", som: [[0.3, "coro"]], musica: "gloria" }),
  V6("b", 54, "e bebe o meu sangue", (t, d) => {
    const c = [540, 790, lerp(1.2, 1.1, t / d)];
    return missa(t, c, [aura(t, 540, 520, 480), nasMaos(t, 540, 520, g(540, 580, 1.15, calice(1)))]);
  }, { som: [[0.2, "coro"]] }),
  V6("b", 54, "tem a vida eterna,", (t, d) => {
    const c = zum(t, d, 1.05, 1.15);
    return casaDentro(c, t, { noite: 1 }) + clarao(620, 700, 760, 0.8) + feixe(620, -200, 520, 1200, 80, 330, 0.5) + cam(c, aura(t, 590, 940, 380) + `<rect x="60" y="1090" width="620" height="60" rx="18" fill="#8a5a34"/><rect x="70" y="1040" width="600" height="64" rx="26" fill="#efe3c8"/>` + P("idosa", 260, 1190, 2.2, t, { pose: "ora", cara: "riso", olhar: 0.7, cima: 0.4 }) + `<path d="M90 1060 Q260 990 660 1060 L680 1180 H70Z" fill="#6f8fc0"/><path d="M90 1060 Q260 990 660 1060 L663 1082 Q260 1014 87 1082Z" fill="#fff" opacity=".45"/>` + P("padre", 850, 1240, 2.4, t, { dir: -1, pose: "oferece", cara: "feliz", olhar: 0.7, cima: -0.4 }) + P("mulher", -130, 1235, 2.1, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7 }) + P("menino", 1230, 1262, 2.3, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza" }) + nasMaos(t, 618, 930, g(618, 930, 0.78, hostia(1))));
  }, { tr: "funde" }),
  V6("b", 54, "e eu o ressuscitarei no último dia.", (t, d) => {
    const u = ease((t - 0.3) / 1.2), c = [540, 790, 1.02], y = lerp(980, 700, u);
    return cam(c, ceu("madrugada"), 0.08) + op(u, cam(c, ceu("ouro"), 0.08)) + clarao(540, y, 1000, 0.95) + raios(540, y, 1300, t, 30, 0.4 * u) + `<circle cx="540" cy="${n1(y)}" r="120" fill="#fff6d0"/>` + cam(c, `<path d="M-1200 1060 Q540 960 2300 1060 V2400 H-1200Z" fill="#8a6a48"/><path d="M-1200 1130 Q540 1050 2300 1130 V2400 H-1200Z" fill="#7a5a3c"/>` + vezes(42, (i) => { const q = cl((t - 0.2 - sem(i) * 0.5) / 1.1); return q <= 0 ? "" : g(-560 + (i % 21) * 108 + (i > 20 ? 50 : 0), 1130 + (i > 20 ? 110 : 0), 1.2 + sem(i + 3) * 0.4, trigo(t, i * 0.6, ease(q), i % 3 ? "#e2ae42" : "#f0c463")); }));
  }, { tr: "luz", som: [[0.4, "coro"]] }),
  V6("b", 55, "Porque a minha carne é verdadeiramente comida,", (t, d) => {
    const c = zum(t, d, 1.04, 1.12, 540, 830);
    return ceia(c, t, aura(t, 540, 880, 560) + ap("mateus", -330, 1225, 1.95, t, { pose: "ora", cara: "feliz", olhar: 0.7 }) + ap("filipe", -110, 1230, 2, t, { pose: "recebe", cara: "feliz", olhar: 0.7, cima: 0.4 }) + ap("andre", 150, 1235, 2.1, t, { pose: "recebe", cara: "feliz", olhar: 0.7, cima: 0.4 }) + ap("joao", 920, 1235, 2.1, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + ap("tome", 1160, 1230, 2, t, { dir: -1, pose: "recebe", cara: "feliz", olhar: 0.7, cima: 0.4 }) + ap("tiago", 1390, 1225, 1.95, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + J(540, 1245, 2.6, t, { pose: "mostra", cara: "feliz", olhar: [[0, -0.5], [1.4, 0.5]] }) + nasMaos(t, 540, 930, g(540, 930, 1.1, azimo(1))));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V6("b", 55, "e o meu sangue é verdadeiramente bebida.", (t, d) => {
    const c = zum(t, d, 1.1, 1.2, 540, 830);
    return ceia(c, t, aura(t, 540, 880, 560) + ap("andre", 120, 1235, 2.1, t, { pose: "ora", cara: "reza", olhar: 0.7 }) + ap("joao", 950, 1235, 2.1, t, { dir: -1, pose: "ora", cara: "reza", olhar: 0.7 }) + ap("filipe", -120, 1230, 2, t, { pose: "ora", cara: "feliz", olhar: 0.7 }) + ap("tome", 1190, 1230, 2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + J(540, 1245, 2.6, t, { pose: "calice", cara: "feliz", olhar: 0, cima: [[0, 0], [1, 0.7]] }) + nasMaos(t, 540, 960, g(540, 1010, 1.05, calice(1))));
  }),
  V6("b", 56, "Quem come a minha carne", (t, d) => {
    const c = zum(t, d, 1.06, 1.14);
    return comunhao(c, t, P("menino", 285, 1290, 2.9, t, { ajoelha: 1, pose: "ora", cara: "reza", cima: 0.7, olhar: 0.7 }) + P("mulher2", 0, 1240, 2.15, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.3 }) + P("homem", -200, 1240, 2.1, t, { ajoelha: 1, pose: "ora", cara: "reza" }) + P("idosa", 1290, 1240, 2.05, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7 }), { hx: 532, hy: 930 });
  }, { tr: "funde" }),
  V6("b", 56, "e bebe o meu sangue", (t, d) => {
    const c = zum(t, d, 1.04, 1.12);
    return casaDentro(c, t, { noite: 1 }) + clarao(540, 880, 700, 0.8) + cam(c, aura(t, 540, 900, 500) + ap("pedro", 540, 1240, 2.4, t, { pose: "calice", cara: "feliz", olhar: 0, cima: 0.6 }) + quem("mara", 230, 1240, 2.15, t, { pose: "ora", cara: "reza", olhar: 0.7 }) + quem("dan", 860, 1240, 2.2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + quem("rapaz", -20, 1275, 2.3, t, { pose: "ora", cara: "feliz", olhar: 0.7 }) + quem("eli", 1120, 1235, 2.1, t, { dir: -1, pose: "ora", cara: "reza" }) + quem("idosa", -260, 1235, 2.05, t, { pose: "ora", cara: "feliz", olhar: 0.7 }) + quem("homem2", 1370, 1235, 2.05, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + nasMaos(t, 540, 975, g(540, 1020, 1, calice(1))) + toalha(1170) + [90, 990, -240, 1310].map((x, i) => g(x, 1164, 1.1, lamparina(t + i))).join("") + g(540, 1158, 1.2, chato(1)));
  }, { tr: "funde", som: [[0.2, "coro"]] }),
  V6("b", 56, "permanece em mim,", (t, d) => {
    const c = zum(t, d, 1.05, 1.15);
    return relva(c, t, "ouro") + clarao(600, 860, 720, 0.85) + cam(c, J(650, 1235, 2.55, t, { dir: -1, pose: "abraco", cara: "riso", olhar: 0.6, cima: -0.4, inclina: 4 }) + P("menina", 440, 1275, 2.9, t, { pose: "peito", cara: [[0, "feliz"], [0.9, "reza"]], olhar: 0.6, cima: 0.3 }) + alas(t, ["idoso", "mulher2", "homem", "menino2"], 1235, 2, { pose: "ora" }));
  }, { tr: "luz" }),
  V6("b", 56, "e eu nele.", (t, d) => {
    const c = zum(t, d, 1.04, 1.14), p = 1 + 0.08 * S(t * 4);
    return igreja(c, t) + multiplica("#8a7a9a", 0.35) + cam(c, [330, 750].map((x, i) => g(x, 1090, 1.3, vela(t + i))).join("") + P("menina", 540, 1300, 3.6, t, { pose: "peito", cara: "reza", cima: 0.3 }) + P("homem2", 40, 1245, 2.2, t, { ajoelha: 1, pose: "ora", cara: "reza" }) + P("mulher", 1050, 1245, 2.2, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza" }) + P("idoso", -240, 1245, 2.1, t, { ajoelha: 1, pose: "ora", cara: "reza" }) + P("menino", 1300, 1280, 2.4, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza" })) + clarao(540, 1050, 420 * p, 1) + raios(540, 1050, 560 * p, t, 22, 0.55);
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V6("b", 57, "Assim como o Pai, que vive, me enviou,", (t, d) => {
    const c = zum(t, d, 1, 1.08), u = ease(t / d);
    return jordao(c, t) + ceuDoPai(t, 1) + clarao(540, lerp(290, 410, u), 330, 1) + cam(c, clarao(540, 900, 620, 0.8) + J(540, 1245, 2.3, t, { pose: "ora", cara: "feliz", cima: 0.8 })) + g(540, lerp(290, 420, u), 1.92, ave(t, "#e8b24a")) + g(540, lerp(290, 420, u), 1.7, ave(t, "#ffffff"));
  }, { tr: "luz", som: [[0.3, "coro"], [1, "agua"]] }),
  V6("b", 57, "e eu vivo pelo Pai,", (t, d) => fala(t, d, (c) => sinag(c, t, "tarde"), { atras: ceuDoPai(t, 0.9), luz: 0.8, j: { pose: "peito", cara: "feliz", cima: [[0, 0], [0.4, 0.9]], olhar: 0 } }), { tr: "funde" }),
  V6("b", 57, "assim também aquele que se alimenta da minha carne", (t, d) => {
    const c = vai(t, d, 470, 610, 1.05), l = [["homem", 290, 2.2], ["menina2", 70, 2.5], ["mulher", -60, 2.05], ["idoso", -270, 2]];
    return comunhao(c, t, l.map(([n, x, s], i) => P(n, x + (i ? 40 * ease(t / d) : 0), 1240 + (TIPOS[n].crianca ? 36 : 0), s, t, { pose: "ora", cara: i % 2 ? "feliz" : "reza", olhar: 0.7, cima: i ? 0.3 : 0.4 })).join("") + P("mulher2", 1270, 1240, 2.05, t, { ajoelha: 1, pose: "ora", cara: "reza" }), { x: 780, hx: 552, hy: 930 });
  }, { tr: "funde" }),
  V6("b", 57, "viverá por mim.", (t, d) => {
    const x = lerp(400, 660, t / d), c = [lerp(480, 600, t / d), 790, 1.05];
    return campo(c, t, "ouro") + clarao(x + 40, 840, 620, 0.7) + cam(c, J(x + 90, 1235, 2.4, t, { anda: "anda", cara: "riso", olhar: -0.5 }) + P("homem", x - 170, 1240, 2.2, t, { anda: "anda", cara: "riso", olhar: 0.7 }) + P("menina2", x - 370, 1270, 2.4, t, { anda: "corre", cara: "riso", olhar: 0.7 }) + P("mulher", x - 580, 1235, 2.05, t, { anda: "anda", cara: "riso", olhar: 0.7 }) + g(1240, 1245, 1.4, vira(ovelha(t))) + g(-300, 1245, 1.3, ovelha(t, 2)));
  }, { tr: "funde", som: [[0.3, "passos"], [1, "passaros"]] }),
  V6("b", 58, "Este é o pão que desceu do céu.", (t, d) => {
    const c = [540, 790, lerp(1.02, 1.12, ease(t / d))];
    return igreja(c, t) + multiplica("#8a7a9a", 0.3) + clarao(540, 760, 820, 1) + cam(c, altar(1080) + [290, 790].map((x, i) => g(x, 1060, 1.2, vela(t + i))).join("") + g(540, 1050, 1.35, ostensorio(t)) + fieis(t, 1275));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  V6("b", 58, "Não é como aconteceu com vossos pais,", (t, d) => {
    const c = chaves(t, [[0, 420, 800, 1.05], [d, 640, 800, 1.05]]), u = t / d;
    return ermo(c, t, "tarde") + cam(c, vezes(2, (r) => vezes(17, (j) => gentinha(-560 + j * 130 + u * 90 + (r % 2) * 60, 1040 + r * 50, 0.62 + r * 0.15, j + r * 17, t, { pula: 8, olhar: 0.8 }))) + [["idoso", 720], ["mulher", 500], ["menino", 330], ["homem", 120], ["idosa", -110], ["homem2", -320]].map(([n, x], i) => P(n, x + 80 * u, 1240 + (i % 2) * 14, TIPOS[n].crianca ? 2.2 : 2, t, { anda: "anda", cara: i % 2 ? "feliz" : "triste", olhar: 0.7, k: i * 2 })).join(""));
  }, { tr: "funde", som: [[0.3, "passos"], [1, "vento"]] }),
  V6("b", 58, "que comeram o maná e morreram.", (t, d) => {
    const c = [540, 780, lerp(1, 1.08, t / d)], u = cl(t / (d * 0.8));
    return cam(c, ceu("noite"), 0.08) + cam(c, estrelas(t, 120, 950), 0.12) + cam(c, `<path d="M-1200 1130 Q-100 1060 640 1110 T2300 1100 V2400 H-1200Z" fill="#4a4668"/>` + [[-300, 1130, 0.9], [90, 1115, 0.8], [900, 1118, 0.8], [1290, 1130, 0.95]].map(([x, y, s]) => tenda(x, y, s, "#6a6488", "#544e72")).join("") + op(1 - u, manaNoChao(1160, 1300, 80)) + P("idoso", 420, 1240, 2.15, t, { ajoelha: 1, pose: "ora", cara: "triste", olhar: 0.3, cima: 0.5 }) + P("mulher", 690, 1240, 2.1, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza" }) + g(200, 1262, 1.2, vaso(1)) + g(560, 1270, 1.3, chama(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  V6("b", 58, "Quem come deste pão", (t, d) => {
    const c = zum(t, d, 1.08, 1.18);
    return comunhao(c, t, P("idosa", 275, 1240, 2.25, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.6, lagrima: 1 }) + P("menino2", 20, 1285, 2.5, t, { ajoelha: 1, pose: "ora", cara: "feliz", olhar: 0.7, cima: 0.3 }) + P("homem2", -180, 1240, 2.1, t, { ajoelha: 1, pose: "ora", cara: "reza" }) + P("mulher", 1280, 1240, 2.05, t, { dir: -1, ajoelha: 1, pose: "ora", cara: "reza" }), { hx: 532, hy: 930 });
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  V6("b", 58, "viverá eternamente.”", (t, d) => {
    const u = ease(t / d), c = [540, lerp(860, 760, u), 1.02];
    return ouroVivo(c, t, 540, 420, 1300) + cam(c, vezes(4, (r) => vezes(19, (j) => gentinha(-620 + j * 124 + (r % 2) * 60, 1090 + r * 56, 0.85 + r * 0.16, j + r * 23, t, { bracos: (j + r) % 3 === 0, pula: 12, olhar: 0 }))) + nuvens6(t, 1330)) + g(270, 520 + S(t * 3) * 14, 1.1, ave(t)) + g(820, 470 + S(t * 3 + 1) * 14, 1.1, vira(ave(t, "#fff", 2)));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  V6("a", 59, "Jesus disse estas coisas", (t, d) => {
    const c = zum(t, d, 1.12, 1);
    return sinag(c, t, "tarde") + cam(c, sentados(t, 1100, 1.5, () => ({}), { vao: [540, 190], k: 6 }) + clarao(540, 840, 520, 0.6) + J(540, 1235, 2.4, t, { pose: [[0, "prega"], [0.8, "maos"]], cara: "feliz", fala: [[0, 1], [1.2, 0]], olhar: [[0, -0.6], [0.8, 0.6]] }));
  }, { tr: "funde", musica: "sereno" }),
  V6("a", 59, "quando ensinava na sinagoga, em Cafarnaum.", (t, d) => {
    const c = [540, 790, lerp(1.1, 1, ease(t / d))];
    return mar(c, t, { ceu: "tarde", atras: "" }) + cam(c, `<path d="M-1200 1070 Q540 1030 2300 1070 V2400 H-1200Z" fill="#c09a72"/>` + g(-330, 1090, 1.25, casa(230, 230, CASAS11.tarde[0], { luz: 0.7 })) + g(-60, 1085, 1.05, casa(210, 200, CASAS11.tarde[1], { luz: 0.7 })) + g(1140, 1085, 1.05, casa(210, 210, CASAS11.tarde[2], { luz: 0.7 })) + g(1410, 1090, 1.25, casa(230, 230, CASAS11.tarde[0], { luz: 0.7 })) + `<rect x="230" y="740" width="620" height="350" fill="#e8c9a0"/><path d="M190 740 L540 580 L890 740Z" fill="#d9b488"/><path d="M190 740 H890" stroke="#b98a62" stroke-width="26"/>${[270, 430, 650, 810].map((x) => `<rect x="${x - 22}" y="760" width="44" height="330" fill="#f5dfbd"/>`).join("")}<path d="M480 1090 V900 Q540 820 600 900 V1090Z" fill="#ffd98a"/><rect x="190" y="1084" width="700" height="26" fill="#b98a62"/>` + clarao(540, 1000, 320, 0.7) + quem("rapaz", 350, 1215, 1.9, t, { anda: "anda", cara: "feliz", olhar: 0.6 }) + P("mulher2", 760, 1205, 1.6, t, { dir: -1, anda: "anda", cara: "feliz", olhar: 0.6 })) + letreiro("Cafarnaum", 540, 430, 130, t, 0.9);
  }, { tr: "funde", som: [[0.4, "passaros"]] }),
];
