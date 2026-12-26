// inclui: 2-pecas.js
const bast = `<path d="M0 -60 V112" stroke="#7d5230" stroke-width="12" stroke-linecap="round"/>`;
const caravana = (t, dx, l, y = 1245, s = 2) => l.map(([n, x, p, k], i) => quem(n.replace("P:", ""), x + dx, y + (i % 2) * 12, s * (k ?? 1), t, { anda: "anda", pose: p, mao: p === "bastaoL" ? bast : "", cara: "riso", olhar: 0.5, k: i * 2.1 })).join("");
const rodaL = (t, o = {}) => doutores(t, [[0, 190], [2, 890], [1, -60], [3, 1140], [4, -300], [0, 1390]], 1235, 2.1, o);

const planos = [
  L2("a", 41, "Os seus pais iam todos os anos a Jerusalém", (t, d) => {
    const c = vai(t, d, 460, 620, 1.04), u = 160 * t / d;
    return colinas(c, t, "dia") + cam(c, jose(740 + u, 1240, 2.15, t, { anda: "anda", pose: "bastaoL", mao: bast, cara: "riso", olhar: 0.4 }) + maria(290 + u, 1240, 2.1, t, { anda: "anda", pose: "leva7", mao: g(-30, 30, 0.55, cesto(pao())), cara: "riso", olhar: 0.5 }) + pequeno(520 + u, 1245, 2.3, t, { anda: "anda", pose: "alegria", olhar: 0.4 }) + g(20 + u, 1245, 1.5, jumento(t, 1)) + g(-220 + u, 1245, 1.25, ovelha(t))) + bando(200 + 400 * t / d, 420, t, 5, "#fff");
  }, { musica: "caminho", tr: "luz", som: [[0.1, "passos"], [0.8, "passaros"]] }),
  L2("a", 41, "para a festa da Páscoa.", (t, d) => {
    const c = [540, 780, lerp(1, 1.1, ease(t / d))];
    return templo(c, t) + cam(c, povo(t, 1190, 1290, 2, 1.45, 1.65, { de: () => -500, ate: 1580, cima: 0.6, cara: "riso" }) + quem("davizinho", 300, 1262, 1.9, t, { pose: "ergue7", mao: g(0, -10, 0.55, `<path d="M0 60 V-60" stroke="#6b8a3a" stroke-width="10"/><path d="M0 -60 Q-50 -20 -40 40 M0 -60 Q50 -20 40 40 M0 -60 V30" stroke="#7fae4a" stroke-width="18" fill="none" stroke-linecap="round"/>`, S(t * 6) * 14), cara: "riso", cima: 0.6 })) + nomeL("Jerusalém", 540, 400, 140, t, 0.4);
  }, { tr: "funde", som: [[0.3, "coro"], [0.8, "risada"]] }),
  L2("a", 42, "Quando ele completou doze anos,", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), h = 1240 - 2.75 * 0.68 * 255;
    return casaDentro(c, t) + cam(c, `<path d="M390 1240 V560 H420 V1240Z" fill="#8a5a34"/>${vezes(12, (i) => `<path d="M420 ${1130 - i * 32} H${i === 11 ? 470 : 448}" stroke="${i === 11 ? "#b5332f" : "#5a3a20"}" stroke-width="${i === 11 ? 12 : 8}" stroke-linecap="round"/>`)}` + clarao(590, 900, 460, 0.7) + jm(590, 1245, 2.75, t, { pose: "peito", cara: "riso", olhar: 0.2, cima: 0.4 }) + jose(900, 1245, 2.35, t, { dir: -1, pose: "apontaAlto", cara: "riso", olhar: 0.7, cima: -0.1 }) + maria(205, 1245, 2.25, t, { pose: "maos", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.4, "risada"]] }),
  L2("a", 42, "subiram a Jerusalém, segundo o costume da festa.", (t, d) => {
    const c = [540, 780, lerp(1, 1.1, ease(t / d))], u = t / d;
    return cam(c, ceu("ouro"), 0.08) + cam(c, monte(980, 60, 1, "#c9a06a") + g(760, 850, 0.7, fachada(1, "ouro")) + cidadezinha(560, 890, 0.8, "ouro", 0, 2) + cidadezinha(1080, 900, 0.8, "ouro", 0, 5) + `<path d="M-1200 1140 Q200 1000 700 880 T2300 900 V2400 H-1200Z" fill="#c9a062"/><path d="M700 880 Q640 960 720 1020 Q820 1090 560 1240 L300 1520 H760 Q960 1120 820 1010 Q750 950 780 880Z" fill="#f0d49a"/>`) + cam(c, jose(lerp(560, 610, u), 1190, 1.5, t, { anda: "anda", pose: "apontaAlto", cara: "riso", cima: 0.4 }) + jm(lerp(420, 480, u), 1215, 1.75, t, { anda: "anda", pose: "alegria", cima: 0.4 }) + maria(lerp(280, 340, u), 1235, 1.55, t, { anda: "anda", pose: "peito", cara: "riso", cima: 0.4 }) + g(lerp(110, 170, u), 1245, 1.2, jumento(t, 1)) + quem("eli", lerp(-60, 0, u), 1245, 1.55, t, { anda: "anda", pose: "peito", cara: "riso" }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.7, "coro"]] }),
  L2("a", 43, "Terminados os dias da festa, quando voltavam para casa,", (t, d) => {
    const c = vai(t, d, 460, 620, 1.04), u = 150 * t / d;
    return atrio(c, t, "tarde") + cam(c, caravana(t, u, [["dan", 760, "bastaoL"], ["P:menino2", 600, "alegria", 1.05], ["mara", 410, "leva7"], ["viz0", 210, "peito"], ["P:menina", 60, "alegria", 1.05], ["viz1", -130, "peito"], ["eli", -330, "bastaoL"]]) + g(980 + u, 1245, 1.5, jumento(t, 1)));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.7, "risada"]] }),
  L2("a", 43, "o menino Jesus ficou em Jerusalém,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12);
    return templo2(c, t, "ouro") + clarao(540, 820, 700, 0.8) + feixe(540, -200, 540, 1240, 80, 300, 0.45) + cam(c, jm(540, 1245, 2.7, t, { pose: [[0, "maos"], [0.8, "ora"]], cara: "feliz", cima: 0.8 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L2("a", 43, "sem que os seus pais percebessem.", (t, d) => {
    const c = vai(t, d, 480, 600, 1.03), u = 120 * t / d;
    return colinas(c, t, "tarde") + cam(c, maria(210 + u, 1245, 2.15, t, { anda: "anda", pose: "peito", cara: "riso", olhar: -0.6 }) + quem("viz1", -60 + u, 1245, 2.05, t, { anda: "anda", pose: "abre", cara: "riso", fala: 1, olhar: 0.6 }) + quem("mara", -290 + u, 1245, 2.05, t, { anda: "anda", pose: "leva7", cara: "riso", olhar: 0.6 }) + P("menino", 425 + u, 1255, 2.05, t, { anda: "anda", pose: "peito", cara: "riso", olhar: 0.6 }) + jose(640 + u, 1245, 2.2, t, { anda: "anda", pose: "bastaoL", mao: bast, cara: "riso", olhar: 0.6 }) + quem("dan", 910 + u, 1245, 2.1, t, { anda: "anda", dir: 1, pose: "peito", cara: "riso", olhar: -0.6, fala: 1 }) + quem("viz0", 1110 + u, 1245, 2.05, t, { anda: "anda", pose: "peito", cara: "riso", olhar: 0.4 }));
  }, { tr: "funde", som: [[0.1, "passos"], [0.8, "risada"]] }),
  L2("a", 44, "Pensando que ele estivesse na caravana,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = pop(t, 0.4, 0.5);
    return colinas(c, t, "tarde") + cam(c, maria(290, 1245, 2.35, t, { pose: "peito", cara: "riso", olhar: 0.6 }) + jose(800, 1245, 2.35, t, { dir: -1, pose: "leva7", cara: "riso", olhar: 0.6 }) + g(1090, 1245, 1.5, jumento(t))) + balao(540, VISTA[0] ? 400 : 420, 1.25 * u, clarao(0, 0, 150, 0.8) + g(4, 66, 0.72, jm(0, 0, 1, t, { pose: "alegria" }) + quem("davizinho", -106, 0, 0.95, t, { pose: "alegria", cara: "riso" }) + P("menina", 106, 0, 0.95, t, { pose: "alegria", cara: "riso" })));
  }, { tr: "funde", som: [[0.4, "estouro"]] }),
  L2("a", 44, "andaram um dia de caminho", (t, d) => {
    const u = t / d, c = vai(t, d, 460, 620, 1.03), n = u < 0.35 ? "dia" : u < 0.72 ? "tarde" : "noite", a = PI * (0.1 + 0.8 * u);
    return serra(c, t, n) + clarao(540 - C(a) * 460, 860 - S(a) * 460, 300, 0.8) + `<circle cx="${n1(540 - C(a) * 460)}" cy="${n1(860 - S(a) * 460)}" r="70" fill="${n === "noite" ? "#fdf3cf" : "#ffd35c"}"/>` + cam(c, g(140 * u, 0, 1, caravana(t, 0, [["dan", 940, "bastaoL"], ["mara", 760, "leva7"], ["viz0", 0, "peito"], ["eli", -200, "bastaoL"]], 1240, 1.75) + maria(420, 1240, 1.8, t, { anda: "anda", pose: "peito", cara: "feliz", olhar: 0.5 }) + jose(610, 1240, 1.85, t, { anda: "anda", pose: "bastaoL", mao: bast, olhar: 0.5 }) + g(210, 1245, 1.3, jumento(t, 1))));
  }, { som: [[0.1, "passos"], [0.9, "passos"]] }),
  L2("a", 44, "e o procuravam entre os parentes e conhecidos.", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return acampamento(c, t, "noite") + cam(c, g(560, 1235, 0.8, fogueira2(t)) + maria(320, 1245, 2.2, t, { pose: "abre", cara: "surpresa", fala: 1, olhar: S(t * 3) * 0.7 }) + jose(860, 1245, 2.25, t, { dir: -1, pose: "ergue7", mao: g(0, 20, 0.8, lanterna(t)), cara: "surpresa", olhar: S(t * 3 + 1) * 0.7 }) + quem("eli", 10, 1240, 2, t, { pose: "ombrinhos", cara: "surpresa", olhar: 0.6 }) + quem("viz1", 1080, 1240, 2, t, { dir: -1, pose: "nega", cara: "triste", olhar: 0.6 }) + P("menino2", 670, 1255, 1.95, t, { dir: -1, pose: "ombrinhos", cara: "surpresa", olhar: 0.4 }) + quem("dan", -220, 1240, 2, t, { pose: "ombrinhos", cara: "surpresa", olhar: 0.6 }) + quem("viz0", 1290, 1240, 2, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: 0.6 }));
  }, { musica: "tenso", tr: "funde", som: [[0.3, "vento"], [0.8, "passos"]] }),
  L2("a", 45, "Como não o encontraram,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return serra([540, 760, 1.2], t, "noite", { semVila: 1 }) + clarao(540, 760, 620, 0.6) + cam(c, maria(330, 1470, 3, t, { pose: "peito", cara: "triste", olhar: [[0, 0.4], [1, -0.4]], cima: 0.3, lagrima: 1 }) + jose(790, 1470, 3, t, { dir: -1, pose: "estende", cara: "triste", olhar: 0.6 }));
  }, { som: [[0.3, "vento"]] }),
  L2("a", 45, "voltaram a Jerusalém à procura dele.", (t, d) => {
    const c = vai(t, d, 440, 640, 1.04), u = t / d;
    return serra(c, t, "madrugada") + cam(c, jose(lerp(520, 760, u), 1240, 2.15, t, { anda: "corre", pose: "ergue7", mao: g(0, 20, 0.8, lanterna(t)), cara: "surpresa", olhar: 0.6 }) + maria(lerp(250, 490, u), 1240, 2.1, t, { anda: "corre", pose: "maos", cara: "surpresa", olhar: 0.6 }));
  }, { tr: "desliza", som: [[0.1, "passos"], [0.6, "passos"]] }),
  L2("a", 46, "Três dias depois,", (t, d) => {
    const c = zum(t, d, 1.02, 1.07);
    return vila(c, t, "tarde") + vezes(3, (i) => { const p = pop(t, 0.1 + i * 0.3, 0.45), x = 290 + i * 250; return p > 0 ? clarao(x, 470, 190 * p, 0.8) + `<circle cx="${x}" cy="470" r="${n1(66 * p)}" fill="#ffd35c"/>` : ""; }) + cam(c, maria(330, 1245, 2.15, t, { anda: "anda", pose: "abre", cara: "surpresa", olhar: S(t * 4) * 0.8 }) + jose(620, 1245, 2.2, t, { anda: "anda", pose: "procura", cara: "surpresa", olhar: -S(t * 4) * 0.8 }) + P("idosa", 920, 1240, 2, t, { dir: -1, pose: "ombrinhos", cara: "surpresa", olhar: 0.6 }) + g(80, 1245, 1.3, cabra(t)));
  }, { tr: "funde", som: [[0.1, "estouro"], [0.4, "estouro"], [0.7, "estouro"]] }),
  L2("a", 46, "o encontraram no templo,", (t, d) => {
    const c = [lerp(320, 540, ease(t / d)), 780, 1.1];
    return templo2(c, t, "ouro") + clarao(760, 820, 520, 0.9) + cam(c, maria(150, 1245, 2.1, t, { pose: [[0, "maos"], [0.5, "bocaL"]], cara: "surpresa", olhar: 0.8 }) + jose(-60, 1240, 2.15, t, { pose: [[0, "procura"], [0.6, "peito"]], cara: "surpresa", olhar: 0.8 }) + banquinho(790, 1240, 1.4) + jm(790, 1150, 2.3, t, { dir: -1, senta: 1, pose: "prega", cara: "riso", olhar: -0.3 }) + doutores(t, [[2, 560], [0, 1010], [1, 1230]], 1245, 2, { cara: "surpresa" }));
  }, { musica: "gloria", tr: "luz", som: [[0.3, "coro"]] }),
  L2("a", 46, "sentado no meio dos doutores,", (t, d) => {
    const c = [540, 780, lerp(1.1, 1, ease(t / d))];
    return templo2(c, t, "ouro") + clarao(540, 820, 620, 0.9) + cam(c, rodaL(t, (i) => ({ pose: ["queixo", "peito", "maos"][i % 3], cara: i % 2 ? "riso" : "feliz" })) + banquinho(540, 1250, 1.5) + jm(540, 1150, 2.5, t, { senta: 1, pose: "maos", cara: "riso", olhar: S(t * 2) * 0.6 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L2("a", 46, "ouvindo-os e fazendo-lhes perguntas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return templo2(c, t, "ouro") + clarao(400, 860, 520, 0.8) + cam(c, banquinho(340, 1250, 1.5) + jm(340, 1155, 2.6, t, { senta: 1, pose: [[0, "queixo"], [1.1, "apontaAlto"]], cara: [[0, "feliz"], [1.1, "riso"]], fala: [[0, 0], [1.1, 1]], olhar: 0.7, cima: 0.2 }) + doutores(t, [[0, 760], [1, 1000], [4, 1230], [3, 60], [2, -180]], 1240, 2.15, (i) => ({ pose: i === 0 ? "prega" : i === 1 ? "queixo" : "maos", fala: i === 0 ? [[0, 1], [1, 0]] : 0, cara: [[0, "feliz"], [1.4, "surpresa"]], olhar: 0.7 }))) + pergunta(450, 470, 130, t, 1.2);
  }, { som: [[1.2, "estouro"]] }),
  L2("a", 47, "Todos os que o ouviam estavam maravilhados", (t, d) => {
    const c = vai(t, d, 470, 610, 1.05);
    return templo2(c, t, "dia") + cam(c, doutores(t, [[3, 150], [0, 400], [1, 660], [2, 920], [4, -110], [0, 1180]], 1245, 2.25, (i) => ({ pose: ["abre", "bocaL", "peito", "queixo"][i % 4], cara: [[0, "feliz"], [0.2 + i * 0.12, "surpresa"]], olhar: S(t * 2 + i) * 0.6, cima: 0.1 })));
  }, { tr: "funde", som: [[0.4, "estouro"]] }),
  L2("a", 47, "com a sua inteligência e com as suas respostas.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease((t - 0.2) / 0.8);
    return templo2(c, t, "dia") + clarao(540, 760, 800, 0.9) + raios(540, 760, 800, t, 22, 0.25) + cam(c, doutores(t, [[1, 130], [4, 950], [2, -130], [3, 1200]], 1235, 2.05, { pose: "maos", cara: "surpresa" }) + banquinho(540, 1250, 1.5) + jm(540, 1150, 2.6, t, { senta: 1, pose: "oferece", cara: "riso", fala: 1, olhar: S(t * 2) * 0.5 }) + g(540, 1120, 1.05, rolo(t, 1, 0.2 + 0.8 * u, 4)));
  }, { som: [[0.3, "coro"]] }),
  L2("a", 48, "Quando o viram, ficaram admirados,", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 760);
    return templo2([540, 760, 1.25], t, "dia") + clarao(900, 700, 620, 0.8) + cam(c, maria(340, 1470, 3, t, { pose: "peito", cara: [[0, "surpresa"], [1.2, "riso"]], olhar: 0.7, lagrima: 1 }) + jose(790, 1470, 3, t, { pose: [[0, "abre"], [1, "peito"]], cara: [[0, "surpresa"], [1.2, "riso"]], olhar: 0.7 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L2("a", 48, "e sua mãe lhe disse:", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = ease(t / 0.8);
    return templo2(c, t, "dia") + clarao(540, 860, 560, 0.7) + cam(c, maria(lerp(200, 330, u), 1245, 2.35, t, { pose: [[0, "abre"], [0.7, "estende"]], cara: "surpresa", fala: 1, olhar: 0.7, cima: -0.3, lagrima: 1 }) + jm(660, 1250, 2.45, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.4 }) + jose(70, 1240, 2.25, t, { pose: "peito", cara: "feliz", olhar: 0.7 }) + doutores(t, [[0, 930], [2, 1180]], 1235, 2, { pose: "maos", cara: "feliz" }));
  }, { som: [[0.3, "vento"]] }),
  L2("b", 48, "“Filho, por que fizeste isso conosco?", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 860);
    return templo2([540, 780, 1.4], t, "dia") + clarao(540, 860, 700, 0.8) + cam(c, maria(300, 1330, 3, t, { pose: "peito", cara: "surpresa", fala: 1, olhar: 0.7, cima: -0.4, lagrima: 1 }) + jm(790, 1330, 3, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7, cima: 0.5 }));
  }, { som: [[0.2, "vento"]] }),
  L2("a", 48, "Olha que teu pai e eu andávamos à tua procura,", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), u = pop(t, 0.2, 0.5);
    return templo2(c, t, "dia") + cam(c, maria(270, 1245, 2.3, t, { pose: "prega", cara: "feliz", fala: 1, olhar: 0.6 }) + jose(820, 1245, 2.35, t, { dir: -1, pose: "peito", cara: "feliz", olhar: 0.6 }) + jm(550, 1255, 2.2, t, { pose: "maos", cara: "feliz", olhar: -0.4, cima: 0.4 })) + quadro(540, VISTA[0] ? 420 : 400, 0.72 * u, "proc", `<rect x="-300" y="-220" width="600" height="440" fill="#2a3566"/>${estrelas(t, 0, 0)}<path d="M-300 130 Q0 90 300 130 V220 H-300Z" fill="#4a5a86"/>` + jose(80, 200, 1.05, t, { anda: "corre", pose: "ergue7", mao: g(0, 20, 0.8, lanterna(t)), cara: "surpresa" }) + maria(-90, 200, 1.02, t, { anda: "corre", pose: "maos", cara: "surpresa" }), 0);
  }, { tr: "funde", som: [[0.3, "passos"]] }),
  L2("a", 48, "cheios de aflição.”", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800);
    return templo2(c, t, "dia") + clarao(540, 880, 620, 0.8) + cam(c, maria(350, 1250, 2.5, t, { pose: "abracaL", cara: [[0, "triste"], [0.9, "riso"]], olhar: 0.7, cima: -0.4, lagrima: 1 }) + jose(770, 1250, 2.45, t, { dir: -1, pose: "abracaL", cara: [[0, "triste"], [1, "riso"]], olhar: 0.7, cima: -0.4 }) + jm(555, 1262, 2.4, t, { pose: "peito", cara: "feliz", olhar: -0.3, cima: 0.5 }));
  }, { som: [[0.3, "vento"]] }),
  L2("a", 49, "Ele lhes respondeu: “Por que me procuráveis?", (t, d) => {
    const c = zum(t, d, 1.02, 1.12, 540, 780);
    return templo2([540, 760, 1.25], t, "ouro") + clarao(540, 780, 820, 0.8) + cam(c, jm(540, 1400, 4, t, { pose: [[0, "maos"], [0.9, "abre"]], cara: "feliz", fala: 1, olhar: [[0, -0.5], [1, 0.4]], cima: 0.4 }));
  }, { tr: "luz", som: [[0.3, "vento"]] }),
  L2("a", 49, "Não sabíeis que devo ocupar-me das coisas", (t, d) => {
    const c = zum(t, d, 1.02, 1.08);
    return templo2(c, t, "ouro") + clarao(540, 760, 700, 0.9) + cam(c, jm(540, 1250, 2.75, t, { pose: "acolhe", cara: "riso", fala: 1, cima: 0.4 }) + maria(200, 1245, 2.2, t, { pose: "maos", cara: "feliz", olhar: 0.7 }) + jose(890, 1245, 2.25, t, { dir: -1, pose: "maos", cara: "feliz", olhar: 0.7 }) + (VISTA[0] ? g(-260, 1190, 1, candelabro(t)) + g(1340, 1190, 1, candelabro(t, 1, 3)) : ""));
  }, { tr: "funde", som: [[0.3, "coro"]] }),
  L2("a", 49, "que são do serviço de meu Pai?”", (t, d) => {
    const c = [540, lerp(900, 740, ease(t / d)), 1.05];
    return templo2(c, t, "ouro") + ceuDoPai(t, 1) + clarao(540, 420, 900, 1) + cam(c, feixe(540, -400, 540, 1240, 90, 330, 0.6) + jm(540, 1250, 2.8, t, { pose: "eleva7", cara: "riso", fala: 1, cima: 0.9 }));
  }, { tr: "luz", som: [[0.2, "coro"]] }),
  L2("a", 50, "Mas eles não entenderam o que lhes disse.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09);
    return templo2(c, t, "dia") + clarao(540, 860, 480, 0.6) + cam(c, maria(260, 1245, 2.35, t, { pose: "peito", cara: [[0, "surpresa"], [1.2, "feliz"]], olhar: [[0, 0.7], [1.1, 0.3]], cima: 0.1 }) + jose(830, 1245, 2.4, t, { dir: -1, pose: "queixo", cara: "surpresa", olhar: [[0, 0.7], [1.1, 0.2]], cima: 0.3 }) + jm(545, 1258, 2.3, t, { pose: "peito", cara: "feliz", olhar: -0.4, cima: 0.4 }));
  }, { tr: "funde", som: [[0.3, "vento"]] }),
  L2("a", 51, "Então desceu com eles, foi para Nazaré", (t, d) => {
    const c = vai(t, d, 460, 620, 1.03), u = 150 * t / d;
    return nazare(c, t, "ouro") + cam(c, maria(250 + u, 1245, 2.15, t, { anda: "anda", pose: "acolhe", cara: "riso", olhar: 0.5 }) + jm(480 + u, 1250, 2.35, t, { anda: "anda", pose: "acena", olhar: 0.4 }) + jose(710 + u, 1245, 2.2, t, { anda: "anda", pose: "bastaoL", mao: bast, cara: "riso", olhar: -0.4 }) + g(-10 + u, 1245, 1.45, jumento(t, 1)));
  }, { musica: "sereno", tr: "luz", som: [[0.1, "passos"], [0.7, "passaros"]] }),
  L2("a", 51, "e lhes era obediente.", (t, d) => {
    const c = zum(t, d, 1.02, 1.09), u = S(t * 5) * 26;
    return casaDentro(c, t) + cam(c, clarao(420, 900, 460, 0.7) + jm(360, 1215, 2.5, t, { pose: "escreve", cara: "riso", cima: -0.5, olhar: 0.4 }) + jose(710, 1215, 2.25, t, { dir: -1, pose: "estende", cara: "riso", olhar: 0.7, cima: -0.4 }) + g(540, 1235, 1.7, mesa(270, `<path d="M-200 -42 H200 V-24 H-200Z" fill="#e2b97f"/>` + g(-60 + u, -42, 0.9, `<path d="M-50 0 H50 V-26 H-50Z" fill="#8a5a34"/><path d="M-20 -26 V-52 H14 V-26Z" fill="#6b4426"/>`) + vezes(4, (i) => `<path d="M${n1(-120 + i * 60 + u)} ${n1(-50 - S(((t * 1.5 + i * 0.25) % 1) * PI) * 30)} q12 -12 20 2" stroke="#f3dcae" stroke-width="6" fill="none"/>`))) + maria(955, 1240, 2.05, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.6 }));
  }, { tr: "funde", som: [[0.3, "batida"], [0.9, "batida"]] }),
  L2("a", 51, "Sua mãe guardava todas estas palavras no coração.", (t, d) => {
    const c = zum(t, d, 1.02, 1.1, 540, 800), u = pop(t, 0.5, 0.7);
    return quartoM([540, 760, 1.3], t, "noite", { semMoveis: 1 }) + clarao(540, 900, 820, 0.8) + cam(c, maria(540, 1480, 3.2, t, { pose: "peito", cara: [[0, "feliz"], [1.2, "reza"], [2.4, "feliz"]], cima: -0.2 })) + clarao(540, 1130, 260 * u, 0.9) + g(540, 1130, 1.7 * u, coracao(0, 0, 1, t)) + vezes(6, (i) => { const v = (t * 0.35 + i / 6) % 1, a = -PI + i * 0.63; return estrelinha(540 + C(a) * 420 * (1 - v), 1130 + S(a) * 620 * (1 - v), 1.5, t * 60 + i * 30, S(v * PI)); });
  }, { tr: "funde", som: [[0.5, "batida"], [1.2, "batida"]] }),
  L2("a", 52, "E Jesus crescia em sabedoria,", (t, d) => {
    const c = zum(t, d, 1.02, 1.1), u = ease(t / 0.9);
    return sinag(c, t, "ouro") + clarao(540, 820, 620, 0.8) + cam(c, jm(540, 1245, 2.75, t, { pose: "tabuinha", cara: "feliz", cima: -0.6, olhar: S(t * 2) * 0.5 }) + g(540, 1130, 0.95, rolo(t, 1, 0.15 + 0.85 * u, 4)) + P("idoso", 160, 1240, 2.1, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + jose(920, 1240, 2.15, t, { dir: -1, pose: "peito", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "coro"]] }),
  L2("a", 52, "em idade e em graça", (t, d) => {
    const c = zum(t, d, 1.02, 1.08), a = pop(t, 0.05), b = pop(t, 0.4), e = pop(t, 0.75);
    return colinas(c, t, "ouro") + ceuDoPai(t, 0.8) + cam(c, clarao(780, 860, 420 * e, 0.8) + (a > 0 ? pequeno(200, 1245, 2.3 * a, t, { pose: "alegria" }) : "") + (b > 0 ? jm(450, 1248, 2.6 * b, t, { pose: "peito", olhar: 0.3 }) : "") + (e > 0 ? P("jesus", 780, 1250, 2.45 * e, t, { pose: "peito", cara: "riso", olhar: 0, roupa: { barba: 0 } }) : ""));
  }, { tr: "funde", som: [[0.1, "estouro"], [0.4, "estouro"], [0.8, "estouro"]] }),
  L2("a", 52, "diante de Deus e dos homens.", (t, d) => {
    const c = zum(t, d, 1.08, 1);
    return nazare(c, t, "ouro") + ceuDoPai(t, 0.9) + cam(c, clarao(540, 860, 560, 0.9) + P("jesus", 540, 1245, 2.4, t, { pose: "acolhe", cara: "riso", olhar: S(t * 2) * 0.4, roupa: { barba: 0 } }) + maria(230, 1245, 2.1, t, { pose: "maos", cara: "riso", olhar: 0.7 }) + jose(860, 1245, 2.15, t, { dir: -1, pose: "maos", cara: "riso", olhar: 0.7 }) + quem("eli", 10, 1240, 1.95, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + quem("viz1", 1085, 1240, 1.95, t, { dir: -1, pose: "ora", cara: "riso", olhar: 0.7 }) + quem("dan", -180, 1240, 1.95, t, { pose: "peito", cara: "riso", olhar: 0.7 }) + P("menina", 1270, 1250, 2, t, { dir: -1, pose: "alegria", cara: "riso", olhar: 0.7 }));
  }, { tr: "luz", som: [[0.3, "coro"], [0.8, "risada"]] }),
];
