// inclui: 1-pecas.js
const andam = (t, ini, dur, x0, x1) => { const u = cl((t - ini) / dur); return { x: lerp(x0, x1, u), a: u > 0 && u < 1 }; };
const planos = [
  L1("a", 1, "Visto que muitos, na verdade,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), w = andam(t, 0, 1.4, 60, 480);
    return estudo(c, t) + cam(c, quem("lucas", w.x, 1235, 2.4, t, { anda: w.a ? "anda" : 0, pose: "leva7", cara: "riso", olhar: 0.5, mao: "" }) + vezes(4, (i) => g(w.x + 60 + (i % 2) * 40, 965 - i * 46 + S(t * 9 + i) * (w.a ? 7 : 1), 1.5, rolinho(["#f3e2b8", "#f8ecc9"][i % 2]), S(t * 6 + i) * 5)));
  }, { tr: "luz", som: [[0.1, "passos"]] }),
  L1("a", 1, "empreenderam pôr em ordem a narração", (t, d) => {
    const c = vai(t, d, 460, 620, 1.05);
    return estudo(c, t, { noite: 1 }) + cam(c, [["noe", 170, 0], ["mestre", 540, 1], ["dan", 910, 2], ["moco", -210, 3], ["eli", 1290, 4]].map(([n, x, i]) => quem(n, x, 1130, 2, t, { pose: "escreve", cara: i % 2 ? "serio" : "feliz", cima: -0.7, olhar: S(t * 2 + i) * 0.4 }) + g(x, 1130, 0.72, mesa(230, "")) + g(x + 20, 1090, 0.62, rolo(t + i * 0.6, 1, 1, 6))).join("") + g(355, 1096, 0.9, lamparina(t)) + g(725, 1096, 0.9, lamparina(t + 1)));
  }, { som: [[0.3, "vento"]] }),
  L1("a", 1, "das coisas que se cumpriram entre nós,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = t / d;
    return relva(c, t, "ouro") + cam(c, clarao(540, 820, 520, 0.8) + J(540, 1235, 2.4, t, { pose: [[0, "oferece"], [1, "acolhe"]], cara: "riso", olhar: [[0, -0.5], [1.4, 0.5]], cima: -0.3 }) + P("menina", lerp(120, 250, sai(u * 2)), 1255, 2.1, t, { anda: u < 0.45 ? "corre" : 0, pose: "alegria", cara: "riso", olhar: 0.6, cima: 0.5 }) + P("menino2", lerp(980, 830, sai(u * 2)), 1255, 2.1, t, { dir: -1, anda: u < 0.45 ? "corre" : 0, pose: "alegria", cara: "riso", olhar: 0.6, cima: 0.5 }) + ap("pedro", -60, 1230, 2, t, { pose: "peito", cara: "riso", olhar: 0.6 }) + ap("joao", -300, 1230, 2, t, { pose: "maos", cara: "feliz", olhar: 0.6 }) + quem("rute", 1150, 1230, 2, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.6 }) + quem("idoso", 1380, 1230, 2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 }));
  }, { tr: "luz", som: [[0.2, "passaros"]] }),
  L1("a", 2, "conforme no-las transmitiram", (t, d) => {
    const c = zum(t, d, 1.02, 1.1);
    return vila(c, t, "tarde") + cam(c, g(300, 1130, 1.1, oliveira(t, 1, OLIVA.tarde)) + ap("pedro", 270, 1235, 2.3, t, { pose: "prega", cara: "riso", fala: 1, olhar: 0.7 }) + ap("joao", 20, 1225, 2.1, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + quem("lucas", 790, 1240, 2.3, t, { dir: -1, pose: "tabuinha", cara: "surpresa", olhar: 0.7 }) + g(752, 985, 1, tabuinha(1, "", 0.3 + t / d)) + quem("idosa", -230, 1225, 2, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + P("menino", 1180, 1240, 2, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.7 }));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L1("a", 2, "os que desde o princípio", (t, d) => {
    const c = vai(t, d, 460, 640, 1.05), u = t / d;
    return relva(c, t, "madrugada") + cam(c, clarao(lerp(720, 860, u), 860, 460, 0.7) + J(lerp(720, 860, u), 1235, 2.2, t, { anda: "anda", pose: "peito", cara: "feliz", olhar: 0.5 }) + ap("joao", lerp(430, 580, u), 1245, 2.05, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + ap("andre", lerp(190, 340, u), 1230, 2, t, { anda: "anda", olhar: 0.6 }) + ap("pedro", lerp(-60, 90, u), 1245, 2, t, { anda: "anda", cara: "riso", olhar: 0.6 }) + ap("tiago", lerp(-310, -170, u), 1230, 1.95, t, { anda: "anda", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.2, "passos"]] }),
  L1("a", 2, "as viram com os próprios olhos", (t, d) => {
    const c = zum(t, d, 1, 1.1, 540, 760);
    return relva(c, t, "ouro") + clarao(1000, 560, 760, 0.9) + raios(1080, 520, 700, t, 20, 0.35) + cam(c, ap("andre", 40, 1440, 3, t, { cara: "surpresa", olhar: 0.7, pose: "peito" }) + ap("joao", 830, 1470, 3.1, t, { cara: [[0, "surpresa"], [1, "riso"]], olhar: 0.6, cima: 0.3, pose: "peito" }) + ap("pedro", 430, 1500, 3.3, t, { cara: "surpresa", olhar: [[0, 0.2], [0.6, 0.8]], cima: 0.3, pose: [[0, "maos"], [0.5, "ombrinhos"]] }));
  }, { som: [[0.3, "estouro"]] }),
  L1("a", 2, "e foram ministros da palavra,", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return vila(c, t, "dia") + cam(c, clarao(540, 800, 460, 0.5) + g(540, 1130, 1, `<rect x="-190" y="-40" width="380" height="60" rx="10" fill="#cbb48e"/><rect x="-150" y="-80" width="300" height="46" rx="10" fill="#dcc7a0"/>`) + ap("pedro", 540, 1060, 2, t, { pose: "prega", cara: "riso", fala: 1, olhar: S(t * 1.8) * 0.8, cima: -0.2 }) + povo(t, 1220, 1290, 2, 1.55, 1.7, { de: () => -440, ate: 1540, cima: 0.6, cara: "feliz" }));
  }, { tr: "desliza", som: [[0.2, "passaros"]] }),
  L1("a", 3, "pareceu-me bem, também a mim,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 740);
    return estudo(c, t, { noite: 1 }) + cam(c, quem("lucas", 500, 1500, 3.4, t, { pose: [[0, "queixo"], [0.8, "peito"]], cara: [[0, "serio"], [0.8, "riso"]], olhar: [[0, -0.5], [0.9, 0]], cima: 0.2 }) + g(930, 1090, 1.6, lamparina(t)));
  }, { tr: "funde", som: [[0.2, "vento"]] }),
  L1("a", 3, "excelentíssimo Teófilo,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return palacioDavi(c, t) + cam(c, quem("teo", 540, 1240, 2.3, t, { pose: [[0, "maos"], [0.6, "acena"]], cara: [[0, "surpresa"], [0.6, "riso"]], olhar: [[0, 0.7], [0.8, 0]] }) + P("menino", 900, 1250, 1.9, t, { dir: -1, pose: "ergue7", mao: g(0, -6, 0.6, rolinho(), 20), cara: "riso", olhar: 0.7, cima: 0.5 })) + letreiro("Teófilo", 540, 375, 150, t, 0.25);
  }, { tr: "luz", som: [[0.3, "estouro"]] }),
  L1("a", 3, "depois de me informar com cuidado", (t, d) => {
    const c = vai(t, d, 600, 480, 1.06);
    return porta(c, t, "ouro") + cam(c, quem("lucas", 300, 1240, 2.3, t, { pose: "tabuinha", cara: "feliz", olhar: 0.7, cima: 0 }) + g(338, 990, 1, tabuinha(1, "", 0.2 + (t / d) * 0.8)) + quem("idosa", 760, 1240, 2.2, t, { dir: -1, pose: "prega", cara: "riso", fala: 1, olhar: 0.7 }) + P("menina", 1010, 1255, 2, t, { dir: -1, pose: "alegria", cara: "riso", fala: fala2(t, 1), olhar: 0.7 }) + g(-160, 1235, 1.25, burrico(t)) + quem("eli", 1270, 1235, 2, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 }));
  }, { tr: "desliza", som: [[0.3, "risada"]] }),
  L1("a", 3, "de como tudo aconteceu", (t, d) => {
    const c = vai(t, d, 440, 640, 1.05), u = t / d;
    return serra(c, t, "dia") + cam(c, quem("lucas", lerp(330, 620, u), 1235, 2.2, t, { anda: "anda", pose: "bastaoL", mao: `<path d="M0 -170 V${240}" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>`, cara: "feliz", olhar: 0.6 }) + g(lerp(330, 620, u) - 88, 1010, 0.8, saco(1, "#b5832f")) + g(1130, 1235, 1.3, ovelha(t)) + g(1330, 1250, 1.3, ovelha(t, 2))) + bando(100 + 500 * u, 380, t, 5, "#fff");
  }, { tr: "desliza", som: [[0.1, "passos"], [0.8, "passaros"]] }),
  L1("a", 3, "desde o princípio,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 640);
    return belem7(c, t, "noite") + cam(c, clarao(560, 420, 420, 0.9) + estrelinha(560, 420, 4 + S(t * 4) * 0.4, t * 20) + quem("lucas", 800, 1240, 2.3, t, { dir: -1, pose: "maos", cara: "surpresa", olhar: 0.6, cima: 0.8 }) + P("pastor", 340, 1240, 2.2, t, { pose: "apontaAlto", cara: "riso", fala: 1, olhar: 0.6, cima: 0.6 }) + g(100, 1240, 1.3, ovelha(t)));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L1("a", 3, "escrever-te por ordem essas coisas,", (t, d) => {
    const u = t / d, l = 0.18 + u * 0.75, k = (l * 6) % 1, i = Math.min(5, Math.floor(l * 6));
    return ret("#6b4a30") + vezes(5, (j) => `<path d="M-600 ${260 + j * 230} H1700" stroke="#5a3c26" stroke-width="10"/>`) + clarao(880, 420, 620, 0.8) + g(540, 720, lerp(1.35, 1.5, u), pergaminho(1, 1, vezes(6, (j) => { const q = cl(l * 6 - j); return q > 0 ? `<path d="M-230 ${-130 + j * 52} H${n1(-230 + 440 * q)}" stroke="#6b4426" stroke-width="11" stroke-linecap="round"/>` : ""; }) + g(-230 + 440 * k, -130 + i * 52, 1, pena, S(t * 14) * 5)), -2) + g(960, 1030, 1.8, lamparina(t)) + (VISTA[0] ? g(-260, 1000, 1.7, rolinho(), 12) + g(-230, 900, 1.7, rolinho("#ead2a0"), -8) + g(1340, 760, 1.7, rolinho(), 60) : "");
  }, { som: [[0.2, "vento"]] }),
  L1("a", 4, "para que conheças a verdade", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760), u = sai(t / 0.8);
    return palacioDavi(c, t) + cam(c, clarao(540, 1010, 560 * u, 0.95) + quem("teo", 540, 1480, 3.3, t, { pose: "maos", cara: [[0, "feliz"], [0.9, "surpresa"], [1.5, "riso"]], cima: -0.6, olhar: S(t * 3) * 0.5 }) + g(540, 1110, 1.6, rolo(t + 0.6, 1, 1, 5)) + raios(540, 1040, 620 * u, t, 18, 0.25));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L1("a", 4, "daquilo em que foste instruído.", (t, d) => {
    const c = zum(t, d, 1.1, 1.01);
    return salaDaCeia(c, t, 0.3) + cam(c, clarao(540, 800, 520, 0.6) + quem("mestre", 540, 1200, 2.3, t, { pose: "prega", cara: "riso", fala: 1, olhar: S(t * 2) * 0.7 }) + quem("teo", 200, 1250, 2.3, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + quem("rute", 890, 1250, 2.2, t, { dir: -1, pose: "ora", cara: "feliz", olhar: 0.7 }) + P("menina", 370, 1275, 2, t, { pose: "ouvido", cara: "riso", olhar: 0.6, cima: 0.4 }) + P("menino2", 720, 1275, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.6, cima: 0.4 }) + alas(t, ["dan", "mara", "eli", "viz0"], 1240, 2.1));
  }, { tr: "funde", som: [[0.6, "risada"]] }),
];
